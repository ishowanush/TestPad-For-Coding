// Structured Programming Concepts (26CSE0105) — Complete Question Bank
// 5 Topics x 22 Questions = 110 Verified Multiple-Choice Questions

window.TESTPAD_TOPICS = [
  {
    id: "c-fundamentals",
    code: "UNIT 01",
    title: "Algorithms, Flowcharts & C Fundamentals",
    description: "Problem-solving strategies, flowchart symbols, compilation flow, C tokens, data types, I/O formatting, and preprocessor directives.",
    difficulty: "Easy",
    syllabusRef: "Lectures 1–7 (CO1, CO2)",
    estimatedMinutes: 18
  },
  {
    id: "operators-decisions",
    code: "UNIT 02",
    title: "Operators, Expressions & Decision Making",
    description: "Arithmetic, relational, logical, bitwise, and ternary operators, precedence rules, type casting, if-else ladders, and switch statements.",
    difficulty: "Medium",
    syllabusRef: "Lectures 8–15 (CO2, CO3)",
    estimatedMinutes: 22
  },
  {
    id: "loops-patterns",
    code: "UNIT 03",
    title: "Iterative Statements & Loops",
    description: "Entry-controlled and exit-controlled loops (for, while, do-while), nested iterations, break/continue/goto, and pattern logic.",
    difficulty: "Medium",
    syllabusRef: "Lectures 16–20 (CO3)",
    estimatedMinutes: 25
  },
  {
    id: "functions-scope",
    code: "UNIT 04",
    title: "Functions, Recursion & Storage Classes",
    description: "Modular programming, function prototypes, parameter passing, recursion stack frames, variable scope, and auto/static/extern/register.",
    difficulty: "Hard",
    syllabusRef: "Lectures 21–22, 26 (CO4)",
    estimatedMinutes: 25
  },
  {
    id: "arrays-strings-structs",
    code: "UNIT 05",
    title: "Arrays, Strings & Structures",
    description: "1D & 2D arrays, linear/binary search, matrix operations, null-terminated strings, string.h functions, struct, and typedef.",
    difficulty: "Hard",
    syllabusRef: "Lectures 23–30 (CO5, CO6)",
    estimatedMinutes: 25
  }
];

window.TESTPAD_QUESTIONS = [
  // ==================== TOPIC 1: C FUNDAMENTALS (22) ====================
  {
    id: "cf-01",
    topicId: "c-fundamentals",
    difficulty: "Easy",
    question: "In a standard flowchart, which symbol represents a decision or branching condition (such as an if-statement)?",
    options: ["Rectangle", "Diamond", "Parallelogram", "Oval"],
    correctAnswer: "Diamond",
    explanation: "A diamond represents a decision point with True/False branches; rectangles represent processes, parallelograms represent I/O, and ovals represent Start/Stop."
  },
  {
    id: "cf-02",
    topicId: "c-fundamentals",
    difficulty: "Easy",
    question: "Which stage of the C compilation pipeline expands #include and #define directives before actual compilation begins?",
    options: ["Linker", "Assembler", "Preprocessor", "Loader"],
    correctAnswer: "Preprocessor",
    explanation: "The C preprocessor handles directives starting with '#' (such as #include and #define) and strips comments before passing the translation unit to the compiler."
  },
  {
    id: "cf-03",
    topicId: "c-fundamentals",
    difficulty: "Easy",
    question: "Which of the following is NOT a valid identifier in C?",
    options: ["_totalMarks", "student_2", "2ndValue", "maxScore"],
    correctAnswer: "2ndValue",
    explanation: "C identifiers must begin with a letter (A-Z, a-z) or an underscore (_); they cannot start with a digit."
  },
  {
    id: "cf-04",
    topicId: "c-fundamentals",
    difficulty: "Easy",
    question: "How many keywords are defined in the ANSI C89/C90 standard?",
    options: ["28", "32", "44", "64"],
    correctAnswer: "32",
    explanation: "ANSI C (C89/C90) defines 32 reserved keywords such as int, float, if, else, while, return, and struct."
  },
  {
    id: "cf-05",
    topicId: "c-fundamentals",
    difficulty: "Easy",
    question: "What is the role of the linker in building a C executable?",
    options: [
      "Translates C source code into assembly language",
      "Resolves external library references like printf and combines object files",
      "Checks syntax errors in header files only",
      "Loads the executable from disk into RAM"
    ],
    correctAnswer: "Resolves external library references like printf and combines object files",
    explanation: "The linker merges compiled object (.o/.obj) files with standard library implementations (like libc's printf) to produce the final executable."
  },
  {
    id: "cf-06",
    topicId: "c-fundamentals",
    difficulty: "Easy",
    question: "Which escape sequence moves the cursor to the beginning of the current line without advancing to the next line?",
    options: ["\\n", "\\t", "\\r", "\\b"],
    correctAnswer: "\\r",
    explanation: "\\r is the carriage return escape sequence, returning the cursor to column 0 of the current line."
  },
  {
    id: "cf-07",
    topicId: "c-fundamentals",
    difficulty: "Easy",
    question: "Which format specifier is used in printf/scanf to read or print an unsigned int?",
    options: ["%d", "%u", "%i", "%ld"],
    correctAnswer: "%u",
    explanation: "%u formats an unsigned decimal integer, whereas %d and %i are for signed decimal integers."
  },
  {
    id: "cf-08",
    topicId: "c-fundamentals",
    difficulty: "Medium",
    question: "What does printf(\"%05d\", 42); output?",
    options: ["42   ", "   42", "00042", "42000"],
    correctAnswer: "00042",
    explanation: "The '0' flag pads with leading zeros to reach the minimum field width of 5 characters."
  },
  {
    id: "cf-09",
    topicId: "c-fundamentals",
    difficulty: "Medium",
    question: "What is the return value of printf(\"Hello\") in C?",
    options: ["0", "5", "6", "void (nothing)"],
    correctAnswer: "5",
    explanation: "printf returns an int equal to the total number of characters successfully printed (5 for \"Hello\")."
  },
  {
    id: "cf-10",
    topicId: "c-fundamentals",
    difficulty: "Medium",
    question: "Which header file declares mathematical functions like sqrt(), pow(), and ceil()?",
    options: ["<stdlib.h>", "<ctype.h>", "<math.h>", "<stdio.h>"],
    correctAnswer: "<math.h>",
    explanation: "<math.h> provides declarations for floating-point math functions including sqrt, pow, fabs, ceil, and floor."
  },
  {
    id: "cf-11",
    topicId: "c-fundamentals",
    difficulty: "Medium",
    question: "What happens if a #define macro is defined as `#define SQ(x) x * x` and called as `SQ(2 + 3)`?",
    options: ["Evaluates to 25", "Evaluates to 11", "Compilation error", "Evaluates to 13"],
    correctAnswer: "Evaluates to 11",
    explanation: "Macros perform pure text substitution: SQ(2 + 3) expands to 2 + 3 * 2 + 3 = 2 + 6 + 3 = 11."
  },
  {
    id: "cf-12",
    topicId: "c-fundamentals",
    difficulty: "Easy",
    question: "Which symbol in a flowchart represents Input or Output operations such as scanf and printf?",
    options: ["Circle", "Parallelogram", "Hexagon", "Rectangle"],
    correctAnswer: "Parallelogram",
    explanation: "In standard flowcharting, a parallelogram denotes input/output operations."
  },
  {
    id: "cf-13",
    topicId: "c-fundamentals",
    difficulty: "Medium",
    question: "What is the range of a signed 8-bit char in two's complement representation?",
    options: ["0 to 255", "-127 to 127", "-128 to 127", "-256 to 255"],
    correctAnswer: "-128 to 127",
    explanation: "An 8-bit signed integer in two's complement spans from -2^7 (-128) to 2^7 - 1 (127)."
  },
  {
    id: "cf-14",
    topicId: "c-fundamentals",
    difficulty: "Medium",
    question: "What does scanf(\"%d %d\", &a, &b) return when the user enters `10 20`?",
    options: ["10", "20", "2", "0"],
    correctAnswer: "2",
    explanation: "scanf returns the count of input items successfully matched and assigned (2 in this case)."
  },
  {
    id: "cf-15",
    topicId: "c-fundamentals",
    difficulty: "Medium",
    question: "In C, what is the type of the character literal 'A' (single quotes)?",
    options: ["char (1 byte)", "int (typically 4 bytes)", "unsigned char", "char*"],
    correctAnswer: "int (typically 4 bytes)",
    explanation: "In C (unlike C++), character constants like 'A' have type int, so sizeof('A') equals sizeof(int)."
  },
  {
    id: "cf-16",
    topicId: "c-fundamentals",
    difficulty: "Hard",
    question: "What is the output of `printf(\"%d\", sizeof(3.14f));` on a standard 64-bit platform?",
    options: ["2", "4", "8", "16"],
    correctAnswer: "4",
    explanation: "The 'f' suffix makes 3.14f a float (4 bytes), whereas an unsuffixed 3.14 is a double (8 bytes)."
  },
  {
    id: "cf-17",
    topicId: "c-fundamentals",
    difficulty: "Medium",
    question: "Which error type occurs when a program compiles cleanly but crashes on division by zero at execution time?",
    options: ["Syntax Error", "Linker Error", "Runtime Error", "Preprocessor Error"],
    correctAnswer: "Runtime Error",
    explanation: "Division by zero cannot always be caught at compile time; it triggers a floating-point exception (SIGFPE) at runtime."
  },
  {
    id: "cf-18",
    topicId: "c-fundamentals",
    difficulty: "Easy",
    question: "Which standard header provides `isalpha()`, `isdigit()`, and `toupper()`?",
    options: ["<string.h>", "<ctype.h>", "<stdlib.h>", "<stdio.h>"],
    correctAnswer: "<ctype.h>",
    explanation: "<ctype.h> contains character classification and case-conversion functions."
  },
  {
    id: "cf-19",
    topicId: "c-fundamentals",
    difficulty: "Medium",
    question: "What is the difference between `#include <stdio.h>` and `#include \"myheader.h\"`?",
    options: [
      "Angle brackets search system directories first; quotes search the current/local directory first",
      "Quotes are only for C++ headers",
      "Angle brackets prevent macro expansion",
      "There is no difference in search order"
    ],
    correctAnswer: "Angle brackets search system directories first; quotes search the current/local directory first",
    explanation: "<...> searches standard compiler include paths, while \"...\" searches the local source directory before falling back to system paths."
  },
  {
    id: "cf-20",
    topicId: "c-fundamentals",
    difficulty: "Hard",
    question: "What will `printf(\"%.2f\", 3.1459);` print?",
    options: ["3.14", "3.15", "3.145", "3.1"],
    correctAnswer: "3.15",
    explanation: "%.2f rounds to 2 decimal places; since the third digit is 5 followed by 9, 3.1459 rounds up to 3.15."
  },
  {
    id: "cf-21",
    topicId: "c-fundamentals",
    difficulty: "Easy",
    question: "Which keyword is used to declare a read-only variable whose value cannot be modified after initialization?",
    options: ["static", "final", "const", "immutable"],
    correctAnswer: "const",
    explanation: "The const qualifier marks a variable as read-only in C (final and immutable are not C keywords)."
  },
  {
    id: "cf-22",
    topicId: "c-fundamentals",
    difficulty: "Hard",
    question: "What happens if you pass a variable without `&` to `scanf(\"%d\", x);` where `int x = 5;`?",
    options: [
      "x is updated normally",
      "Compiler converts x to an address automatically",
      "Undefined behavior / Segmentation fault (SIGSEGV) due to invalid memory address",
      "scanf skips reading input and returns 1"
    ],
    correctAnswer: "Undefined behavior / Segmentation fault (SIGSEGV) due to invalid memory address",
    explanation: "scanf expects a pointer (address). Passing the integer value 5 causes scanf to write to memory address 0x5, triggering a segfault."
  },

  // ==================== TOPIC 2: OPERATORS & DECISIONS (22) ====================
  {
    id: "od-01",
    topicId: "operators-decisions",
    difficulty: "Easy",
    question: "What is the result of the integer expression `17 / 5 + 17 % 5` in C?",
    options: ["5", "6", "5.4", "7"],
    correctAnswer: "5",
    explanation: "Integer division 17 / 5 equals 3, and 17 % 5 equals 2. Their sum is 3 + 2 = 5."
  },
  {
    id: "od-02",
    topicId: "operators-decisions",
    difficulty: "Easy",
    question: "Which operator has the highest precedence among the following in C?",
    options: ["Logical AND (&&)", "Assignment (=)", "Postfix increment (x++)", "Addition (+)"],
    correctAnswer: "Postfix increment (x++)",
    explanation: "Postfix operators (++, --, (), []) have the highest precedence in C, above unary, arithmetic, logical, and assignment operators."
  },
  {
    id: "od-03",
    topicId: "operators-decisions",
    difficulty: "Medium",
    question: "What is the output of:\n`int a = 5, b = 0; int c = (b != 0) && (a / b > 1); printf(\"%d\", c);`",
    options: ["Runtime error (SIGFPE)", "0", "1", "Undefined"],
    correctAnswer: "0",
    explanation: "Because of short-circuit evaluation of &&, (b != 0) is false (0), so (a / b > 1) is never evaluated and no division by zero occurs."
  },
  {
    id: "od-04",
    topicId: "operators-decisions",
    difficulty: "Medium",
    question: "What does `5 & 3` evaluate to in C?",
    options: ["7", "1", "6", "0"],
    correctAnswer: "1",
    explanation: "In binary, 5 is 0101 and 3 is 0011. Bitwise AND gives 0001, which is 1."
  },
  {
    id: "od-05",
    topicId: "operators-decisions",
    difficulty: "Medium",
    question: "What is the value of `1 << 4` in C?",
    options: ["4", "8", "16", "32"],
    correctAnswer: "16",
    explanation: "Left-shifting 1 by 4 bits multiplies by 2^4, producing 16 (binary 10000)."
  },
  {
    id: "od-06",
    topicId: "operators-decisions",
    difficulty: "Medium",
    question: "How do you toggle (flip) the k-th bit (0-indexed) of an integer `reg`?",
    options: ["reg & (1 << k)", "reg | (1 << k)", "reg ^ (1 << k)", "reg >> k"],
    correctAnswer: "reg ^ (1 << k)",
    explanation: "XOR (^) with a 1 bit flips that bit (0->1, 1->0) while leaving all other bits unchanged."
  },
  {
    id: "od-07",
    topicId: "operators-decisions",
    difficulty: "Medium",
    question: "What is the output of:\n`int x = 5; printf(\"%d %d\", x++, ++x);` or why should it be avoided?",
    options: [
      "Always prints 5 7",
      "Always prints 6 6",
      "Undefined behavior because x is modified twice without a sequence point",
      "Compilation error"
    ],
    correctAnswer: "Undefined behavior because x is modified twice without a sequence point",
    explanation: "Modifying a scalar variable more than once between sequence points (like function arguments) causes undefined behavior in C."
  },
  {
    id: "od-08",
    topicId: "operators-decisions",
    difficulty: "Easy",
    question: "What is the associativity of the assignment operator `=` in C?",
    options: ["Left-to-right", "Right-to-left", "Non-associative", "Depends on compiler"],
    correctAnswer: "Right-to-left",
    explanation: "Assignment operators associate right-to-left, allowing chained assignments like a = b = c = 0;."
  },
  {
    id: "od-09",
    topicId: "operators-decisions",
    difficulty: "Medium",
    question: "What is the value of `result` after: `int a = 10, b = 20; int result = (a > b) ? a : b;`",
    options: ["10", "20", "0", "1"],
    correctAnswer: "20",
    explanation: "Since (10 > 20) is false, the ternary operator evaluates and returns the third operand, b (20)."
  },
  {
    id: "od-10",
    topicId: "operators-decisions",
    difficulty: "Medium",
    question: "What is the value of `float f = 5 / 2;` in C?",
    options: ["2.5", "2.0", "3.0", "2"],
    correctAnswer: "2.0",
    explanation: "Both 5 and 2 are integers, so 5 / 2 performs integer division yielding 2, which is then converted to 2.0f."
  },
  {
    id: "od-11",
    topicId: "operators-decisions",
    difficulty: "Easy",
    question: "Which expression correctly casts `total` (an int) before dividing by `count` (an int) to preserve decimals?",
    options: ["(float)(total / count)", "(float)total / count", "float(total) / count", "total / count * 1"],
    correctAnswer: "(float)total / count",
    explanation: "Casting total to float first promotes count to float for floating-point division; (float)(total/count) casts after integer truncation."
  },
  {
    id: "od-12",
    topicId: "operators-decisions",
    difficulty: "Medium",
    question: "In a `switch(expr)` statement, which data types are allowed for `expr` in C?",
    options: [
      "float and double only",
      "Any type including strings",
      "Integral types (int, char, short, long, enum)",
      "Only int and float"
    ],
    correctAnswer: "Integral types (int, char, short, long, enum)",
    explanation: "C switch expressions must evaluate to an integer or character/enum constant; floating-point and string types are invalid."
  },
  {
    id: "od-13",
    topicId: "operators-decisions",
    difficulty: "Medium",
    question: "What happens if you omit the `break;` statement at the end of a `case` block in a `switch` statement?",
    options: [
      "Compilation error",
      "Execution falls through into the next case block(s) until a break or closing brace",
      "The switch exits automatically",
      "Runtime exception is thrown"
    ],
    correctAnswer: "Execution falls through into the next case block(s) until a break or closing brace",
    explanation: "C switch cases fall through by default unless terminated with break, return, or another jump."
  },
  {
    id: "od-14",
    topicId: "operators-decisions",
    difficulty: "Hard",
    question: "What does `int x = 10; if (x = 0) printf(\"A\"); else printf(\"B\");` print?",
    options: ["A", "B", "AB", "Compilation error"],
    correctAnswer: "B",
    explanation: "x = 0 is assignment, not comparison (==). The expression assigns 0 to x and evaluates to 0 (false), so the else branch runs and prints B."
  },
  {
    id: "od-15",
    topicId: "operators-decisions",
    difficulty: "Hard",
    question: "In the dangling-else problem:\n`if (a) if (b) x=1; else x=2;`\nWhich `if` does the `else` belong to?",
    options: ["The outer `if (a)`", "The inner `if (b)`", "Both", "Compilation error"],
    correctAnswer: "The inner `if (b)`",
    explanation: "In C, an else always binds to the nearest preceding unmatched if statement."
  },
  {
    id: "od-16",
    topicId: "operators-decisions",
    difficulty: "Medium",
    question: "What is the result of `~0` (bitwise NOT of 0) for a 32-bit signed int in two's complement?",
    options: ["0", "1", "-1", "2147483647"],
    correctAnswer: "-1",
    explanation: "Flipping all 32 bits of 0 gives 0xFFFFFFFF, which in two's complement signed int is -1."
  },
  {
    id: "od-17",
    topicId: "operators-decisions",
    difficulty: "Hard",
    question: "What is the output of `int x = (1, 2, 3); printf(\"%d\", x);`?",
    options: ["1", "2", "3", "Compilation error"],
    correctAnswer: "3",
    explanation: "The comma operator evaluates its operands left-to-right and returns the value of the rightmost operand (3)."
  },
  {
    id: "od-18",
    topicId: "operators-decisions",
    difficulty: "Medium",
    question: "What does `sizeof(a++)` do to `a` if `int a = 5;`?",
    options: [
      "Increments a to 6",
      "Does NOT increment a because sizeof is evaluated at compile time",
      "Decrements a to 4",
      "Causes a runtime error"
    ],
    correctAnswer: "Does NOT increment a because sizeof is evaluated at compile time",
    explanation: "For non-VLA types, sizeof inspects the expression's type at compile time without evaluating side effects."
  },
  {
    id: "od-19",
    topicId: "operators-decisions",
    difficulty: "Easy",
    question: "Which operator checks whether two integers `a` and `b` are NOT equal?",
    options: ["<>", "!=", "~=", "=!"],
    correctAnswer: "!=",
    explanation: "In C, != is the inequality relational operator."
  },
  {
    id: "od-20",
    topicId: "operators-decisions",
    difficulty: "Hard",
    question: "What is the value of `5 ^ 5` in C?",
    options: ["25", "10", "0", "1"],
    correctAnswer: "0",
    explanation: "Any integer XORed with itself yields 0 because identical bits produce 0."
  },
  {
    id: "od-21",
    topicId: "operators-decisions",
    difficulty: "Medium",
    question: "In `if (5 < x < 10)` when `x = 20`, what does C evaluate it to?",
    options: ["0 (false)", "1 (true)", "Syntax error", "20"],
    correctAnswer: "1 (true)",
    explanation: "Relational operators associate left-to-right: (5 < 20) evaluates to 1, and then (1 < 10) evaluates to 1 (true). Use (x > 5 && x < 10) instead."
  },
  {
    id: "od-22",
    topicId: "operators-decisions",
    difficulty: "Hard",
    question: "Which nested ternary expression correctly finds the maximum of three numbers `a`, `b`, `c`?",
    options: [
      "(a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c)",
      "(a > b) ? a : (b > c) ? b : c",
      "(a > b && a > c) ? b : c",
      "(a < b) ? a : c"
    ],
    correctAnswer: "(a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c)",
    explanation: "First compare a and b; if a > b compare a with c, otherwise compare b with c."
  },

  // ==================== TOPIC 3: LOOPS & PATTERNS (22) ====================
  {
    id: "lp-01",
    topicId: "loops-patterns",
    difficulty: "Easy",
    question: "Which loop in C is guaranteed to execute its body at least once even if the condition is initially false?",
    options: ["for loop", "while loop", "do-while loop", "None of these"],
    correctAnswer: "do-while loop",
    explanation: "do-while is an exit-controlled loop: it executes the body first and tests the condition at the end."
  },
  {
    id: "lp-02",
    topicId: "loops-patterns",
    difficulty: "Easy",
    question: "How many times does `for (int i = 0; i < 5; i++)` execute?",
    options: ["4", "5", "6", "Infinite"],
    correctAnswer: "5",
    explanation: "i takes values 0, 1, 2, 3, and 4 — a total of 5 iterations."
  },
  {
    id: "lp-03",
    topicId: "loops-patterns",
    difficulty: "Medium",
    question: "What does the `continue;` statement do inside a `for` loop?",
    options: [
      "Terminates the entire loop immediately",
      "Skips the remaining body of the current iteration and jumps to the update step",
      "Restarts the program from main()",
      "Exits only if inside an if-block"
    ],
    correctAnswer: "Skips the remaining body of the current iteration and jumps to the update step",
    explanation: "In a for loop, continue skips the rest of the loop body and proceeds directly to the increment/update expression."
  },
  {
    id: "lp-04",
    topicId: "loops-patterns",
    difficulty: "Medium",
    question: "What is the output of:\n`int i = 1; while (i <= 5); { printf(\"%d\", i); i++; }`",
    options: ["12345", "1", "Infinite loop (prints nothing)", "Compilation error"],
    correctAnswer: "Infinite loop (prints nothing)",
    explanation: "The semicolon right after while (i <= 5); creates an empty loop body. Since i stays 1, the condition remains true forever."
  },
  {
    id: "lp-05",
    topicId: "loops-patterns",
    difficulty: "Medium",
    question: "Which expression extracts the last digit of a positive integer `n` and then removes it?",
    options: [
      "d = n / 10; n = n % 10;",
      "d = n % 10; n = n / 10;",
      "d = n % 2; n = n / 2;",
      "d = n - 10; n = n / 10;"
    ],
    correctAnswer: "d = n % 10; n = n / 10;",
    explanation: "n % 10 gives the units digit, and integer division n / 10 shifts all remaining digits right by one place."
  },
  {
    id: "lp-06",
    topicId: "loops-patterns",
    difficulty: "Medium",
    question: "What is the digital root (repeated digit sum) of `9875`?",
    options: ["1", "2", "5", "9"],
    correctAnswer: "2",
    explanation: "9+8+7+5 = 29 -> 2+9 = 11 -> 1+1 = 2."
  },
  {
    id: "lp-07",
    topicId: "loops-patterns",
    difficulty: "Easy",
    question: "Which `for` loop header represents an unconditional infinite loop in C?",
    options: ["for (0; 0; 0)", "for (;;)", "for (int i=0; ; i++)", "Both for (;;) and for (int i=0; ; i++)"],
    correctAnswer: "Both for (;;) and for (int i=0; ; i++)",
    explanation: "An omitted condition expression in a for loop defaults to true (non-zero), creating an infinite loop unless broken."
  },
  {
    id: "lp-08",
    topicId: "loops-patterns",
    difficulty: "Medium",
    question: "What happens when `break;` is executed inside an inner nested loop?",
    options: [
      "Exits both inner and outer loops",
      "Exits only the innermost enclosing loop",
      "Skips to the next iteration of the outer loop",
      "Terminates the function"
    ],
    correctAnswer: "Exits only the innermost enclosing loop",
    explanation: "break only exits the single innermost loop (or switch) in which it appears."
  },
  {
    id: "lp-09",
    topicId: "loops-patterns",
    difficulty: "Medium",
    question: "How many stars `*` are printed by:\n`for (int i = 1; i <= 4; i++) for (int j = 1; j <= i; j++) printf(\"*\");`",
    options: ["4", "8", "10", "16"],
    correctAnswer: "10",
    explanation: "It prints 1 + 2 + 3 + 4 = 10 stars in total."
  },
  {
    id: "lp-10",
    topicId: "loops-patterns",
    difficulty: "Hard",
    question: "Why is `1` NOT considered a prime number?",
    options: [
      "Because it is odd",
      "Because a prime must have exactly two distinct positive divisors (1 and itself)",
      "Because it is divisible by 0",
      "Because it is negative"
    ],
    correctAnswer: "Because a prime must have exactly two distinct positive divisors (1 and itself)",
    explanation: "1 has only one positive divisor (1 itself), whereas primes require exactly two distinct positive factors."
  },
  {
    id: "lp-11",
    topicId: "loops-patterns",
    difficulty: "Medium",
    question: "What is the time complexity of checking if `N` is prime by testing divisors from `2` up to `sqrt(N)`?",
    options: ["O(1)", "O(log N)", "O(sqrt(N))", "O(N^2)"],
    correctAnswer: "O(sqrt(N))",
    explanation: "If N has a factor greater than sqrt(N), it must also have a paired factor <= sqrt(N), so looping to i*i <= N takes O(sqrt(N))."
  },
  {
    id: "lp-12",
    topicId: "loops-patterns",
    difficulty: "Medium",
    question: "Which of the following is an Armstrong number?",
    options: ["123", "153", "200", "372"],
    correctAnswer: "153",
    explanation: "1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153."
  },
  {
    id: "lp-13",
    topicId: "loops-patterns",
    difficulty: "Medium",
    question: "A Strong number is one where the sum of factorials of its digits equals the number. Which is a Strong number?",
    options: ["125", "145", "155", "240"],
    correctAnswer: "145",
    explanation: "1! + 4! + 5! = 1 + 24 + 120 = 145."
  },
  {
    id: "lp-14",
    topicId: "loops-patterns",
    difficulty: "Hard",
    question: "What is printed by:\n`int n = 0, count = 0; do { count++; n /= 10; } while (n > 0); printf(\"%d\", count);`",
    options: ["0", "1", "Infinite loop", "Compilation error"],
    correctAnswer: "1",
    explanation: "Using do-while ensures even n = 0 executes once, correctly counting 1 digit for the number 0."
  },
  {
    id: "lp-15",
    topicId: "loops-patterns",
    difficulty: "Medium",
    question: "In a hollow rectangle of `R` rows and `C` columns (0-indexed `i`, `j`), which condition prints `*`?",
    options: [
      "i == j",
      "i == 0 || i == R - 1 || j == 0 || j == C - 1",
      "i > 0 && j > 0",
      "i + j == R"
    ],
    correctAnswer: "i == 0 || i == R - 1 || j == 0 || j == C - 1",
    explanation: "Boundary cells lie on the first/last row (i==0 or i==R-1) or first/last column (j==0 or j==C-1)."
  },
  {
    id: "lp-16",
    topicId: "loops-patterns",
    difficulty: "Hard",
    question: "What is the output of:\n`for (int i = 1; i <= 5; i++) { if (i == 3) continue; if (i == 5) break; printf(\"%d \", i); }`",
    options: ["1 2 3 4 5", "1 2 4", "1 2 4 5", "1 2"],
    correctAnswer: "1 2 4",
    explanation: "i=3 is skipped by continue, and i=5 exits the loop via break before printf runs."
  },
  {
    id: "lp-17",
    topicId: "loops-patterns",
    difficulty: "Medium",
    question: "When reversing an integer `n` in a loop, which update builds `rev`?",
    options: [
      "rev = rev + (n % 10);",
      "rev = rev * 10 + (n % 10);",
      "rev = rev * 10 + (n / 10);",
      "rev = (n % 10) * 10;"
    ],
    correctAnswer: "rev = rev * 10 + (n % 10);",
    explanation: "Multiplying rev by 10 shifts existing digits left so the next extracted digit (n % 10) appends at the units place."
  },
  {
    id: "lp-18",
    topicId: "loops-patterns",
    difficulty: "Hard",
    question: "Why can `pow(digit, count)` from `<math.h>` sometimes give wrong results for Armstrong numbers in C?",
    options: [
      "pow() only accepts int arguments",
      "pow() uses floating-point arithmetic, which can truncate e.g. 124.999999 to 124 when cast to int",
      "pow() always returns 0 for odd digits",
      "pow() modifies the input variable"
    ],
    correctAnswer: "pow() uses floating-point arithmetic, which can truncate e.g. 124.999999 to 124 when cast to int",
    explanation: "Floating-point inaccuracy in pow(5, 3) can yield 124.999999, which truncates to 124 on integer cast; an integer multiplication loop is exact."
  },
  {
    id: "lp-19",
    topicId: "loops-patterns",
    difficulty: "Easy",
    question: "Which loop construct is best suited for a menu-driven program that runs until the user enters choice 5?",
    options: ["for loop", "do-while loop with switch", "goto only", "Nested if without loop"],
    correctAnswer: "do-while loop with switch",
    explanation: "do-while naturally displays/processes the menu at least once and repeats while (choice != 5)."
  },
  {
    id: "lp-20",
    topicId: "loops-patterns",
    difficulty: "Medium",
    question: "What is the classification of `6` based on the sum of its proper divisors?",
    options: ["DEFICIENT", "PERFECT", "ABUNDANT", "PRIME"],
    correctAnswer: "PERFECT",
    explanation: "Proper divisors of 6 are 1, 2, 3, and 1 + 2 + 3 = 6, so 6 is PERFECT."
  },
  {
    id: "lp-21",
    topicId: "loops-patterns",
    difficulty: "Hard",
    question: "In prime factorization of `N`, why do we use `while (N % i == 0)` instead of `if (N % i == 0)`?",
    options: [
      "To skip composite factors automatically and print repeated prime multiplicity",
      "Because if-statements are illegal inside for-loops",
      "To reverse the order of factors",
      "To avoid using % operator"
    ],
    correctAnswer: "To skip composite factors automatically and print repeated prime multiplicity",
    explanation: "Dividing out all powers of i (e.g. all 2s before 3) guarantees that any later divisor i is prime and prints multiplicity."
  },
  {
    id: "lp-22",
    topicId: "loops-patterns",
    difficulty: "Hard",
    question: "What is the output of:\n`int x = 10; while (x > 0) { x -= 3; } printf(\"%d\", x);`",
    options: ["1", "0", "-2", "-3"],
    correctAnswer: "-2",
    explanation: "x steps: 10 -> 7 -> 4 -> 1 -> -2. When x becomes -2, (x > 0) is false and the loop stops, printing -2."
  },

  // ==================== TOPIC 4: FUNCTIONS & SCOPE (22) ====================
  {
    id: "fs-01",
    topicId: "functions-scope",
    difficulty: "Easy",
    question: "What is the purpose of a function prototype before `main()` in C?",
    options: [
      "Allocates heap memory for the function",
      "Informs the compiler of the function's name, return type, and parameter types before it is called",
      "Executes the function automatically at startup",
      "Makes all local variables global"
    ],
    correctAnswer: "Informs the compiler of the function's name, return type, and parameter types before it is called",
    explanation: "A prototype lets the compiler type-check calls to a function that is defined later in the file or in another file."
  },
  {
    id: "fs-02",
    topicId: "functions-scope",
    difficulty: "Easy",
    question: "What is the default parameter-passing mechanism in C?",
    options: ["Call by Reference", "Call by Value", "Call by Name", "Call by Macro"],
    correctAnswer: "Call by Value",
    explanation: "C passes copies of argument values to parameters by default; modifying a parameter does not change the caller's variable."
  },
  {
    id: "fs-03",
    topicId: "functions-scope",
    difficulty: "Medium",
    question: "How can a `swap(a, b)` function in C permanently swap two `int` variables in `main()`?",
    options: [
      "Pass a and b by value",
      "Pass pointers &a and &b and dereference them inside swap",
      "Use auto variables inside swap",
      "Return two integers separated by a comma"
    ],
    correctAnswer: "Pass pointers &a and &b and dereference them inside swap",
    explanation: "Passing addresses (&a, &b) to pointer parameters (int *x, int *y) lets the function modify the caller's original variables."
  },
  {
    id: "fs-04",
    topicId: "functions-scope",
    difficulty: "Easy",
    question: "What does a `void` return type indicate in a function declaration?",
    options: [
      "The function returns 0",
      "The function does not return a value",
      "The function takes no parameters",
      "The function is recursive"
    ],
    correctAnswer: "The function does not return a value",
    explanation: "void as a return type means the function performs an action without returning a value to the caller."
  },
  {
    id: "fs-05",
    topicId: "functions-scope",
    difficulty: "Medium",
    question: "What is the default storage class for a local variable declared inside a function?",
    options: ["static", "extern", "auto", "register"],
    correctAnswer: "auto",
    explanation: "Local variables without an explicit storage-class specifier default to automatic (auto) storage duration."
  },
  {
    id: "fs-06",
    topicId: "functions-scope",
    difficulty: "Medium",
    question: "What is the default initial value of an uninitialized `static` local variable in C?",
    options: ["Garbage value", "0", "-1", "Compilation error"],
    correctAnswer: "0",
    explanation: "Static and global variables are zero-initialized by default if no explicit initializer is provided, unlike auto variables."
  },
  {
    id: "fs-07",
    topicId: "functions-scope",
    difficulty: "Medium",
    question: "What does `static` do when applied to a local variable inside a function?",
    options: [
      "Makes it accessible from other files",
      "Preserves its value across multiple calls to that function",
      "Stores it in a CPU register",
      "Makes it read-only"
    ],
    correctAnswer: "Preserves its value across multiple calls to that function",
    explanation: "A static local variable has block scope but static lifetime, retaining its value between function invocations."
  },
  {
    id: "fs-08",
    topicId: "functions-scope",
    difficulty: "Medium",
    question: "What is the output of calling `void f() { static int c = 0; c++; printf(\"%d \", c); }` three times?",
    options: ["1 1 1", "1 2 3", "0 1 2", "Garbage values"],
    correctAnswer: "1 2 3",
    explanation: "Because c is static, it is initialized to 0 once and increments across calls: 1, then 2, then 3."
  },
  {
    id: "fs-09",
    topicId: "functions-scope",
    difficulty: "Medium",
    question: "Which storage class keyword declares a global variable defined in another source file without allocating new memory?",
    options: ["auto", "static", "extern", "register"],
    correctAnswer: "extern",
    explanation: "extern gives external linkage and declares that the variable is defined elsewhere."
  },
  {
    id: "fs-10",
    topicId: "functions-scope",
    difficulty: "Hard",
    question: "Why is it a compile-time error to apply the `&` (address-of) operator to a `register` variable in C?",
    options: [
      "register variables are always constants",
      "register variables may be kept in a CPU register rather than addressable RAM",
      "register variables are global",
      "C does not have a register keyword"
    ],
    correctAnswer: "register variables may be kept in a CPU register rather than addressable RAM",
    explanation: "CPU registers do not have memory addresses, so C forbids taking the address (&) of a register variable."
  },
  {
    id: "fs-11",
    topicId: "functions-scope",
    difficulty: "Medium",
    question: "In recursion, what happens if the base case is missing or never reached?",
    options: [
      "The compiler automatically stops after 100 calls",
      "Stack overflow (Segmentation Fault) due to unbounded call stack growth",
      "It converts into a for-loop automatically",
      "Returns 0 immediately"
    ],
    correctAnswer: "Stack overflow (Segmentation Fault) due to unbounded call stack growth",
    explanation: "Each recursive call pushes a new stack frame; without a reachable base case, the call stack overflows."
  },
  {
    id: "fs-12",
    topicId: "functions-scope",
    difficulty: "Medium",
    question: "What does `int fact(int n) { return (n <= 1) ? 1 : n * fact(n - 1); }` return for `fact(4)`?",
    options: ["4", "10", "24", "120"],
    correctAnswer: "24",
    explanation: "fact(4) = 4 * 3 * 2 * 1 = 24."
  },
  {
    id: "fs-13",
    topicId: "functions-scope",
    difficulty: "Hard",
    question: "If a global variable `int x = 10;` exists and a function defines `int x = 25;`, which `x` is printed inside that function?",
    options: ["10", "25", "Compilation error (redeclaration)", "35"],
    correctAnswer: "25",
    explanation: "A local variable shadows (hides) a global variable of the same name within its block scope."
  },
  {
    id: "fs-14",
    topicId: "functions-scope",
    difficulty: "Medium",
    question: "What is the role of `static` on a global variable or function at file scope?",
    options: [
      "Allows all files to access it",
      "Restricts its linkage/visibility to the current source file only",
      "Deletes it after main() starts",
      "Stores it on the heap"
    ],
    correctAnswer: "Restricts its linkage/visibility to the current source file only",
    explanation: "File-scope static gives internal linkage, hiding the symbol from other translation units."
  },
  {
    id: "fs-15",
    topicId: "functions-scope",
    difficulty: "Hard",
    question: "How many times is `fib(1)` called when computing `fib(4)` using naive recursion `fib(n) = fib(n-1) + fib(n-2)` with base `fib(0)=0, fib(1)=1`?",
    options: ["1", "2", "3", "4"],
    correctAnswer: "3",
    explanation: "fib(4) -> fib(3)+fib(2); fib(3) -> fib(2)+fib(1); each fib(2) -> fib(1)+fib(0), giving 3 calls to fib(1)."
  },
  {
    id: "fs-16",
    topicId: "functions-scope",
    difficulty: "Easy",
    question: "Where are `auto` local variables typically stored during execution?",
    options: ["Data segment", "Code/Text segment", "Call Stack", "ROM"],
    correctAnswer: "Call Stack",
    explanation: "Automatic local variables are allocated on the function's call stack frame and freed when the function returns."
  },
  {
    id: "fs-17",
    topicId: "functions-scope",
    difficulty: "Hard",
    question: "What happens if a non-`void` function finishes without executing a `return` statement and the caller uses the result?",
    options: [
      "Always returns 0",
      "Undefined behavior",
      "Guaranteed syntax error in C89",
      "Returns the last variable declared"
    ],
    correctAnswer: "Undefined behavior",
    explanation: "Flowing off the end of a value-returning function and using the returned value causes undefined behavior in C."
  },
  {
    id: "fs-18",
    topicId: "functions-scope",
    difficulty: "Medium",
    question: "What is the difference between formal parameters and actual arguments?",
    options: [
      "Formal parameters are in the function definition; actual arguments are values passed in the function call",
      "Actual arguments are only pointers",
      "Formal parameters must be global",
      "There is no difference"
    ],
    correctAnswer: "Formal parameters are in the function definition; actual arguments are values passed in the function call",
    explanation: "Formal parameters receive copies of the actual arguments supplied at the call site."
  },
  {
    id: "fs-19",
    topicId: "functions-scope",
    difficulty: "Hard",
    question: "What does `void fun(int n) { if (n == 0) return; printf(\"%d \", n); fun(n - 1); }` print for `fun(3)`?",
    options: ["1 2 3", "3 2 1", "3 2 1 0", "0 1 2 3"],
    correctAnswer: "3 2 1",
    explanation: "printf runs before the recursive call (tail-like order), so it prints 3, then 2, then 1."
  },
  {
    id: "fs-20",
    topicId: "functions-scope",
    difficulty: "Hard",
    question: "What does `void fun(int n) { if (n == 0) return; fun(n - 1); printf(\"%d \", n); }` print for `fun(3)`?",
    options: ["3 2 1", "1 2 3", "0 1 2 3", "3 2 1 0"],
    correctAnswer: "1 2 3",
    explanation: "printf runs after the recursive call unwinds, printing 1, then 2, then 3."
  },
  {
    id: "fs-21",
    topicId: "functions-scope",
    difficulty: "Medium",
    question: "Can a C function return multiple values directly using `return a, b;`?",
    options: [
      "Yes, it returns a tuple",
      "No, `return a, b;` uses the comma operator and only returns `b`",
      "Yes, if both are ints",
      "Compilation error"
    ],
    correctAnswer: "No, `return a, b;` uses the comma operator and only returns `b`",
    explanation: "A C function returns at most one value; return a, b; evaluates a, discards it, and returns b. Use pointers or a struct for multiple outputs."
  },
  {
    id: "fs-22",
    topicId: "functions-scope",
    difficulty: "Hard",
    question: "Which storage class cannot be used for function parameters in C?",
    options: ["register", "static", "None — both are allowed", "Both auto and register"],
    correctAnswer: "static",
    explanation: "Function parameters can only use the register storage class (or none); static and extern are illegal on parameters."
  },

  // ==================== TOPIC 5: ARRAYS, STRINGS & STRUCTURES (22) ====================
  {
    id: "as-01",
    topicId: "arrays-strings-structs",
    difficulty: "Easy",
    question: "What is the index range of an array declared as `int arr[10];` in C?",
    options: ["1 to 10", "0 to 9", "0 to 10", "1 to 9"],
    correctAnswer: "0 to 9",
    explanation: "C arrays are zero-indexed, so an array of size N has valid indices 0 through N-1."
  },
  {
    id: "as-02",
    topicId: "arrays-strings-structs",
    difficulty: "Easy",
    question: "If `int a[5] = {10, 20};`, what are the values of `a[2]`, `a[3]`, and `a[4]`?",
    options: ["Garbage values", "0, 0, 0", "20, 20, 20", "Compilation error"],
    correctAnswer: "0, 0, 0",
    explanation: "When an array is partially initialized, all remaining elements are automatically zero-initialized."
  },
  {
    id: "as-03",
    topicId: "arrays-strings-structs",
    difficulty: "Medium",
    question: "How are 2D arrays stored in memory in C?",
    options: ["Column-major order", "Row-major order", "Linked list", "Randomly"],
    correctAnswer: "Row-major order",
    explanation: "C stores 2D arrays in row-major order: all elements of row 0 are contiguous, followed by row 1, and so on."
  },
  {
    id: "as-04",
    topicId: "arrays-strings-structs",
    difficulty: "Medium",
    question: "What condition is required for Binary Search to work correctly on a 1D array?",
    options: [
      "The array size must be a power of 2",
      "The array must be sorted",
      "All elements must be positive",
      "The array must have no duplicates"
    ],
    correctAnswer: "The array must be sorted",
    explanation: "Binary search repeatedly halves the search interval by comparing the middle element, which only works on sorted data."
  },
  {
    id: "as-05",
    topicId: "arrays-strings-structs",
    difficulty: "Medium",
    question: "What is the condition to multiply Matrix A (`m x n`) by Matrix B (`p x q`)?",
    options: ["m == p", "n == p", "n == q", "m == q"],
    correctAnswer: "n == p",
    explanation: "The number of columns of A (n) must equal the number of rows of B (p); the resulting matrix has dimensions m x q."
  },
  {
    id: "as-06",
    topicId: "arrays-strings-structs",
    difficulty: "Easy",
    question: "Which character marks the end of every valid C string?",
    options: ["'\\n'", "' '", "'\\0'", "EOF"],
    correctAnswer: "'\\0'",
    explanation: "C strings are null-terminated character arrays ending with the NUL character '\\0' (ASCII 0)."
  },
  {
    id: "as-07",
    topicId: "arrays-strings-structs",
    difficulty: "Medium",
    question: "What does `sizeof(\"Cat\")` evaluate to in C?",
    options: ["3", "4", "1", "8"],
    correctAnswer: "4",
    explanation: "The string literal \"Cat\" contains 'C', 'a', 't', and the implicit null terminator '\\0', totaling 4 bytes."
  },
  {
    id: "as-08",
    topicId: "arrays-strings-structs",
    difficulty: "Medium",
    question: "What does `strlen(\"Cat\")` return?",
    options: ["2", "3", "4", "0"],
    correctAnswer: "3",
    explanation: "strlen counts characters up to (but not including) the null terminator '\\0', returning 3."
  },
  {
    id: "as-09",
    topicId: "arrays-strings-structs",
    difficulty: "Medium",
    question: "What does `strcmp(\"apple\", \"banana\")` return?",
    options: ["0", "A negative integer (< 0)", "A positive integer (> 0)", "1"],
    correctAnswer: "A negative integer (< 0)",
    explanation: "strcmp compares lexicographically; since 'a' < 'b', it returns a negative value (0 only when strings are equal)."
  },
  {
    id: "as-10",
    topicId: "arrays-strings-structs",
    difficulty: "Medium",
    question: "Which function safely copies string `src` into `dest`?",
    options: ["dest = src;", "strcpy(dest, src);", "strcmp(dest, src);", "strcat(src, dest);"],
    correctAnswer: "strcpy(dest, src);",
    explanation: "Arrays cannot be assigned directly with = in C; strcpy(dest, src) (or strncpy) copies the string contents."
  },
  {
    id: "as-11",
    topicId: "arrays-strings-structs",
    difficulty: "Hard",
    question: "Why is `gets()` unsafe and removed from C11?",
    options: [
      "It cannot read spaces",
      "It performs no bounds checking on the destination buffer, risking buffer overflow",
      "It only reads integers",
      "It reverses the input string"
    ],
    correctAnswer: "It performs no bounds checking on the destination buffer, risking buffer overflow",
    explanation: "gets() does not know the buffer size and can overwrite adjacent memory; fgets(buf, sizeof(buf), stdin) is the safe alternative."
  },
  {
    id: "as-12",
    topicId: "arrays-strings-structs",
    difficulty: "Easy",
    question: "Which operator accesses a member of a `struct` variable directly (e.g. `s1` of type `struct Student`)?",
    options: ["->", ".", "::", "&"],
    correctAnswer: ".",
    explanation: "The dot operator (s1.marks) accesses members of a struct variable; -> is used with a pointer to a struct."
  },
  {
    id: "as-13",
    topicId: "arrays-strings-structs",
    difficulty: "Medium",
    question: "What is the key difference between a `struct` and a `union` in C?",
    options: [
      "struct members share the same memory; union members have separate memory",
      "struct gives each member its own memory; union members share the same memory location",
      "union cannot contain int members",
      "struct cannot be nested"
    ],
    correctAnswer: "struct gives each member its own memory; union members share the same memory location",
    explanation: "A struct's size is at least the sum of its members (plus padding), whereas a union's size equals its largest member because all members overlap."
  },
  {
    id: "as-14",
    topicId: "arrays-strings-structs",
    difficulty: "Medium",
    question: "What does `typedef struct { int x; int y; } Point;` allow you to do?",
    options: [
      "Declare variables simply as `Point p1;` without writing `struct`",
      "Allocate dynamic arrays automatically",
      "Inherit from another struct",
      "Hide x and y as private fields"
    ],
    correctAnswer: "Declare variables simply as `Point p1;` without writing `struct`",
    explanation: "typedef creates a type alias Point so you don't have to prefix every declaration with struct."
  },
  {
    id: "as-15",
    topicId: "arrays-strings-structs",
    difficulty: "Hard",
    question: "When you pass a 1D array `arr` to a function `void f(int a[], int n)`, how is it passed?",
    options: [
      "A full copy of all n elements is pushed onto the stack",
      "It decays to a pointer to its first element, so changes to `a[i]` modify `arr[i]`",
      "It is read-only inside f",
      "sizeof(a) inside f equals sizeof(arr)"
    ],
    correctAnswer: "It decays to a pointer to its first element, so changes to `a[i]` modify `arr[i]`",
    explanation: "Array parameters decay to pointers, which is why modifying elements inside f mutates the original array and why size n must be passed separately."
  },
  {
    id: "as-16",
    topicId: "arrays-strings-structs",
    difficulty: "Medium",
    question: "When finding the transpose of a matrix `A[R][C]` into `T[C][R]`, which assignment is used?",
    options: ["T[i][j] = A[i][j];", "T[j][i] = A[i][j];", "T[i][j] = A[R-i][C-j];", "T[i][i] = A[j][j];"],
    correctAnswer: "T[j][i] = A[i][j];",
    explanation: "Transposing swaps row and column indices: element at (i, j) moves to (j, i)."
  },
  {
    id: "as-17",
    topicId: "arrays-strings-structs",
    difficulty: "Hard",
    question: "In `struct Emp { int id; struct Date { int d, m, y; } dob; } e;`, how do you access the year `y`?",
    options: ["e.y", "e.Date.y", "e.dob.y", "e->dob->y"],
    correctAnswer: "e.dob.y",
    explanation: "For nested structures, chain the dot operator through each member name: e.dob.y."
  },
  {
    id: "as-18",
    topicId: "arrays-strings-structs",
    difficulty: "Hard",
    question: "What does `strcat(s1, s2)` require for `s1`?",
    options: [
      "s1 must be a string literal",
      "s1 must be a mutable char array large enough to hold both s1 and s2 plus '\\0'",
      "s1 must be empty",
      "s1 and s2 must have identical lengths"
    ],
    correctAnswer: "s1 must be a mutable char array large enough to hold both s1 and s2 plus '\\0'",
    explanation: "strcat appends s2 onto the end of s1 in-place, so s1 must have enough allocated capacity."
  },
  {
    id: "as-19",
    topicId: "arrays-strings-structs",
    difficulty: "Medium",
    question: "In Bubble Sort on an array of `N` elements, how many passes (outer iterations) are needed in the worst case?",
    options: ["N", "N - 1", "N / 2", "log2(N)"],
    correctAnswer: "N - 1",
    explanation: "After N - 1 passes, N - 1 largest elements are in their final positions, leaving the smallest element in place."
  },
  {
    id: "as-20",
    topicId: "arrays-strings-structs",
    difficulty: "Hard",
    question: "What does `2[arr]` evaluate to in C if `int arr[] = {10, 20, 30, 40};`?",
    options: ["Syntax error", "30", "20", "Address of arr + 2"],
    correctAnswer: "30",
    explanation: "In C, arr[2] is defined as *(arr + 2), which equals *(2 + arr), so 2[arr] also evaluates to 30."
  },
  {
    id: "as-21",
    topicId: "arrays-strings-structs",
    difficulty: "Medium",
    question: "How do you declare an array of 5 `struct Student` records?",
    options: ["struct Student[5] s;", "struct Student s[5];", "array<Student, 5> s;", "Student struct s[5];"],
    correctAnswer: "struct Student s[5];",
    explanation: "An array of structures places the bracket size after the variable name: struct Student s[5];."
  },
  {
    id: "as-22",
    topicId: "arrays-strings-structs",
    difficulty: "Hard",
    question: "If a `struct` contains `char a; int b;`, why is `sizeof(struct)` often 8 bytes instead of 5 bytes?",
    options: [
      "Because char takes 4 bytes inside structs",
      "Due to structure memory alignment / padding added by the compiler",
      "Because structs include a hidden pointer",
      "Because int is 7 bytes"
    ],
    correctAnswer: "Due to structure memory alignment / padding added by the compiler",
    explanation: "Compilers insert padding bytes after char a so that the 4-byte int b is aligned on a 4-byte boundary."
  }
];
