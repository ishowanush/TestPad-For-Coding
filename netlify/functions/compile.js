const https = require('https');

// Language compiler map for Wandbox (real GCC & official runtimes)
const COMPILERS = {
  c: 'gcc-13.2.0-c',
  cpp: 'gcc-13.2.0',
  python: 'cpython-3.10.13',
  java: 'openjdk-jdk-17.0.3+7',
  javascript: 'nodejs-20.10.0'
};

function executeWandbox(compiler, code, stdin) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      code: code,
      compiler: compiler,
      stdin: stdin || ''
    });

    const options = {
      hostname: 'wandbox.org',
      port: 443,
      path: '/api/compile.json',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
        'User-Agent': 'TestPad-Netlify-GCC-Runner'
      },
      timeout: 10000
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve(parsed);
        } catch (e) {
          reject(new Error('Invalid response from compiler backend: ' + data));
        }
      });
    });

    req.on('error', err => reject(err));
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Compilation timed out (10s limit)'));
    });

    req.write(payload);
    req.end();
  });
}

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  }

  try {
    const { code, language = 'c', stdin = '' } = JSON.parse(event.body || '{}');

    if (!code || typeof code !== 'string') {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Source code is required.' })
      };
    }

    const compiler = COMPILERS[language.toLowerCase()] || COMPILERS.c;
    const result = await executeWandbox(compiler, code, stdin);

    // Parse status and compiler messages
    const isCompileError = result.status !== "0" && (result.compiler_error || result.compiler_message);
    const compileMsg = result.compiler_error || result.compiler_message || '';
    const stdout = (result.program_output || result.stdout || '').replace(/\r\n/g, '\n').replace(/\n+$/, '');
    const stderr = (result.program_error || result.stderr || '').trim();
    const exitCode = parseInt(result.status || '0', 10);
    const signal = result.signal || '';

    // Runtime Error detection
    const isRuntimeError = !isCompileError && (exitCode !== 0 || signal !== '' || stderr.includes('core dumped') || stderr.includes('Segmentation fault') || stderr.includes('Floating point'));
    const runtimeMsg = isRuntimeError ? (stderr || `Process terminated by signal ${signal || 'SIGSEGV'} (exit code ${exitCode})`) : null;

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: !isCompileError && !isRuntimeError,
        isRuntimeError: isRuntimeError,
        runtimeError: runtimeMsg,
        compileError: isCompileError ? compileMsg : null,
        stdout: stdout,
        stderr: stderr,
        exitCode: exitCode,
        compiler: compiler
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        compileError: `[Compiler Service Error]: ${error.message}`
      })
    };
  }
};
