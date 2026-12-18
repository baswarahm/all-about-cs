// Study notes, condensed from the CCA101 lecture slides.
// Each topic: { id, week, title, test: which assessments it appears in, sections: [{ h, html }] }
// Code inside <pre class="code"> gets a "Try it" button that opens it in the playground.
// To add Week 7 material, append a topic object at the end.

window.MATERIAL = [
{
  id: 'ct',
  week: 'Week 1',
  title: 'Computational Thinking',
  test: ['Test 1'],
  sections: [
    { h: 'What is computational thinking?', html: `
<p>Computational thinking (CT) is <b>the thought process involved in formulating problems and their solutions</b> so that the solutions can be carried out by an information-processing agent (a human, a machine, or both). Wing (2010) called it <i>the new literacy of the 21st century</i>.</p>
<p>Why it matters: computers are expected to displace humans in many current jobs, and most unfilled jobs are in computer science, so CT skills bridge that gap.</p>` },
    { h: 'The six concepts', html: `
<table class="mini">
<tr><th>Concept</th><th>Meaning</th><th>Remember it as</th></tr>
<tr><td><b>Decomposition</b></td><td>Break a large task into small, manageable details. Lets you explain a process clearly to a person or a computer.</td><td>Brushing teeth → which brush, how long, how hard, which paste</td></tr>
<tr><td><b>Patterns</b></td><td>Notice similarities or common differences that help us make predictions or find shortcuts. Basis for designing algorithms. Lets us <b>generalise</b> from problems we solved before.</td><td>All cats have eyes, tails, fur</td></tr>
<tr><td><b>Abstraction</b></td><td>Filter out information that is not needed and generalise what is needed. Represent ideas in general terms (variables) so the solution can be reused.</td><td>Basic cake ingredients: flour, butter, egg, sugar</td></tr>
<tr><td><b>Algorithms</b></td><td>Develop a <b>step-by-step strategy</b> for solving a problem. Often built from decomposition + patterns; written with variables instead of specific numbers.</td><td>The recipe</td></tr>
<tr><td><b>Logical reasoning</b></td><td>Reason and make deductions from the information you have; <b>predict</b> what will happen when a decision or approach is made; debug by explaining what code actually does.</td><td>Why each step of the recipe is there</td></tr>
<tr><td><b>Evaluation</b></td><td>Make sure the solution does the job it was designed for, and think about how to improve it.</td><td>Taste the cake</td></tr>
</table>` },
    { h: 'Evaluating an algorithm', html: `
<p>Check that the algorithm:</p>
<ul>
<li>is <b>easily understood</b>: is it fully decomposed?</li>
<li>is <b>complete</b>: does it solve every aspect of the problem?</li>
<li>is <b>efficient</b>: does it make the best use of resources (fast, little space, little power)?</li>
<li><b>meets the design criteria</b> it was given.</li>
</ul>
<p>Other criteria: <b>correctness</b> (right answer, and does it produce an answer at all?), plus the "-ilities": simplicity and elegance, usability, modifiability, maintainability, cost.</p>
<div class="callout warn"><b>Exam trap:</b> CT is <i>not</i> "breaking a large problem to micro-manage people". Decomposition is about the <i>task</i>, not about managing people.</div>` },
  ],
},
{
  id: 'psm',
  week: 'Week 2',
  title: 'Problem Solving Method',
  test: ['Test 1'],
  sections: [
    { h: 'The 5 steps', html: `
<ol>
<li><b>Problem analysis</b>: identify the requirements: <b>input & output</b>, <b>process + formula</b>, <b>constraints</b>. <span class="tag">Decompose · Patterns · Abstraction</span></li>
<li><b>Design the solution (algorithm)</b>: pseudocode or flowchart. <span class="tag">Algorithm</span></li>
<li><b>Implement the algorithm</b>: write the program. <span class="tag">Logical reasoning</span></li>
<li><b>Testing & verification</b>. <span class="tag">Evaluation</span></li>
<li><b>Documentation</b>.</li>
</ol>` },
    { h: 'Pseudocode vs flowchart', html: `
<ul>
<li><b>Pseudocode</b>: a step-by-step description of the solution. It is <b>NOT code</b>. It uses logic & arithmetic operators and control structures.</li>
<li><b>Flowchart</b>: a graphical representation using geometric symbols, each with a specific meaning (oval = start/end, parallelogram = input/output, rectangle = process, diamond = decision).</li>
<li>Never copy pseudocode straight into a programming language: identify the structure, then translate.</li>
</ul>
<p>Every algorithm is built from just three <b>control structures</b>: <b>sequence</b>, <b>selection</b> (decision) and <b>repetition</b> (iteration).</p>` },
    { h: 'Three types of errors', html: `
<table class="mini">
<tr><th>Error</th><th>Also called</th><th>Detected by</th><th>Example</th></tr>
<tr><td><b>Syntax error</b></td><td>-</td><td>The <b>compiler</b></td><td>Missing <code>;</code>, misspelt keyword</td></tr>
<tr><td><b>Design error</b></td><td>Logic / semantic error</td><td>Hard to detect, compiler cannot find it. Happens in analysis & design.</td><td>Wrong formula, <code>&lt;</code> instead of <code>&lt;=</code></td></tr>
<tr><td><b>Execution error</b></td><td>Runtime error</td><td>Happens while running</td><td>Divide by zero</td></tr>
</table>` },
    { h: 'Documentation', html: `
<p>Documentation is the reference for the next programmer and the blueprint for maintaining the program. It includes: requirements specification, input/output/constraints/formulas, pseudocode/flowchart, source code, user manual.</p>
<p>Code documentation: a <b>header</b> (programmer name, date created/updated, purpose), meaningful variable names, and meaningful comments, though <i>not</i> on every single line.</p>` },
    { h: 'Worked example: sales tax', html: `
<p>State tax 4%, city tax 1.5%, luxury tax 10% if the item costs over $100,000.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    double salePrice = 120000;
    double stateTax = salePrice * 0.04;
    double cityTax = salePrice * 0.015;
    double luxTax = 0;
    if (salePrice > 100000)
        luxTax = salePrice * 0.1;
    double salesTax = stateTax + cityTax + luxTax;
    double finalPrice = salePrice + salesTax;
    cout << "Sales tax: " << salesTax << endl;
    cout << "Final price: " << finalPrice << endl;
    return 0;
}</pre>` },
  ],
},
{
  id: 'computers',
  week: 'Week 2-3',
  title: 'Computers, Hardware & Programs',
  test: ['Test 1'],
  sections: [
    { h: 'Why program?', html: `
<p><b>Computer</b>: a programmable machine designed to follow instructions. <b>Program</b>: instructions in memory that make it do something. <b>Programmer</b>: the person who writes them. Without programs, a computer cannot do anything.</p>` },
    { h: 'Hardware: 5 main categories', html: `
<ol>
<li><b>CPU</b>: made of the <b>Control Unit</b> (retrieves & decodes instructions, coordinates all other parts) and the <b>ALU</b> (arithmetic + true/false comparisons).</li>
<li><b>Main memory (RAM)</b>: <b>volatile</b>, erased when the program ends or power goes off. Organised in <b>bits</b> (0/1, smallest unit) and <b>bytes</b> (8 bits). Each byte has a unique <b>address</b>.</li>
<li><b>Secondary storage</b>: <b>non-volatile</b>. Magnetic (hard disk with moving arm), solid-state (chips, no moving parts), optical (CD/DVD), flash drives.</li>
<li><b>Input devices</b>: keyboard, mouse, touchscreen, scanner, camera, microphone, disk drives.</li>
<li><b>Output devices</b>: monitor, printer, speakers, disk drives.</li>
</ol>` },
    { h: 'System unit components (additional reading)', html: `
<ul>
<li><b>Motherboard</b>: the main circuit board. A chip contains integrated circuits.</li>
<li><b>Machine cycle</b>: 4 basic operations for every instruction: <b>fetch → decode → execute → store</b>. <b>Pipelining</b>: start fetching the next instruction before finishing the current one.</li>
<li><b>Registers</b>: temporary storage inside the processor. <b>System clock</b> sets the pace; clock speed is measured in <b>GHz</b>.</li>
<li><b>Multi-core</b>: dual-core, quad-core processors. <b>Parallel processing</b>: several processors on one task.</li>
<li>Cooling: heat sinks, liquid cooling.</li>
<li><b>Volatile</b> memory loses contents without power (RAM). <b>Non-volatile</b> keeps them (ROM, flash, CMOS).</li>
<li>RAM types: DRAM, SRAM, MRAM.</li>
<li><b>Cache</b> speeds up the computer by storing frequently used instructions and data. L1 is built into the processor (fastest, smallest), then L2, then L3. Cache is faster than RAM.</li>
<li><b>ROM</b> holds permanent data (firmware). PROM can be written once; EEPROM can be erased. <b>Flash memory</b> can be erased electronically and rewritten.</li>
<li><b>Access time</b> is measured in nanoseconds.</li>
<li><b>Port</b>: where a peripheral attaches. <b>Connector</b>: joins a cable to a port. A USB port can connect up to <b>127</b> devices.</li>
<li><b>Bus</b>: lets devices communicate. Data bus + address bus. <b>Word size</b> = bits the processor can handle at one time.</li>
<li><b>Power supply</b>: converts AC from the wall into DC.</li>
</ul>
<div class="callout"><b>Memory speed order (fastest → slowest):</b> registers → L1 → L2 → L3 cache → RAM → secondary storage. Among the <i>volatile</i> memories, RAM is the slowest.</div>` },
    { h: 'Software', html: `
<ul>
<li><b>System software</b>: manages the hardware: operating systems, utility programs, software development tools.</li>
<li><b>Application software</b>: provides services to the user: word processors, games, specific problem solvers.</li>
</ul>` },
    { h: 'From source code to executable', html: `
<ol>
<li>Write the <b>source file</b> in a text editor.</li>
<li><b>Preprocessor</b> converts directives (<code>#include</code>) into source code.</li>
<li><b>Compiler</b> translates the source into <b>machine language</b> (object code).</li>
<li><b>Linker</b> connects library/hardware-specific code to the object code, producing the <b>executable</b>.</li>
</ol>
<p>Order: preprocessor → compiler → linker. An error at one step stops the following steps. An <b>IDE</b> (e.g. Dev-C++, Visual C++) bundles editor, compiler and debugger in one application.</p>
<p><b>Low-level</b> languages are close to hardware (binary machine code). <b>High-level</b> languages are closer to human language (C++, Java, Python).</p>
<div class="callout warn"><b>Exam trap:</b> the compiler is called <i>before</i> the linker, and the linker does <i>not</i> "call the monitor". The compiler translates to machine-readable instructions.</div>` },
    { h: 'What a program is made of', html: `
<ul>
<li><b>Key words</b> (reserved words): <code>int, double, return, using, namespace</code>…, cannot be used as names.</li>
<li><b>Programmer-defined identifiers</b>: names you create (<code>hours, rate, pay</code>).</li>
<li><b>Operators</b>: <code>+ - * / = &lt;&lt; &gt;&gt;</code></li>
<li><b>Punctuation</b>: <code>;</code> and <code>,</code></li>
<li><b>Syntax</b>: the grammar rules of the language.</li>
</ul>
<p>Programs typically do <b>input → processing → output</b>. <b>Procedural</b> programming focuses on processes/functions; <b>object-oriented</b> programming focuses on objects holding data and the functions that work on it.</p>` },
  ],
},
{
  id: 'cpp-intro',
  week: 'Week 2-3',
  title: 'Introduction to C++',
  test: ['Test 1', 'ProgrAss 1'],
  sections: [
    { h: 'Parts of a program', html: `
<pre class="code">// sample C++ program        &lt;- comment
#include &lt;iostream&gt;         // preprocessor directive (no semicolon!)
using namespace std;        // which namespace to use

int main()                  // beginning of function main
{
    cout << "Hello, there!" << endl;   // output statement
    return 0;               // send 0 to the operating system
}</pre>
<table class="mini">
<tr><th>Char</th><th>Meaning</th></tr>
<tr><td><code>//</code></td><td>start of a comment</td></tr>
<tr><td><code>#</code></td><td>start of a preprocessor directive</td></tr>
<tr><td><code>&lt; &gt;</code></td><td>enclose file name in #include</td></tr>
<tr><td><code>( )</code></td><td>used when naming a function</td></tr>
<tr><td><code>{ }</code></td><td>enclose a group of statements (a block)</td></tr>
<tr><td><code>" "</code></td><td>enclose a string literal</td></tr>
<tr><td><code>;</code></td><td>end of a statement</td></tr>
</table>` },
    { h: 'cout, endl and \\n', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    cout << "Programming is ";
    cout << "fun!" << endl;          // endl: lowercase L, no quotes
    cout << "Line two\\nLine three\\n"; // \\n goes INSIDE the string
    return 0;
}</pre>` },
    { h: 'Identifiers', html: `
<ul>
<li>First character: a letter or underscore <code>_</code>. After that: letters, digits, underscores.</li>
<li>Case-sensitive: <code>total</code> and <code>Total</code> are different.</li>
<li>Cannot be a key word.</li>
</ul>
<p>Valid: <code>totalSales, total_Sales, _x</code> · Invalid: <code>total.Sales</code> (dot), <code>4thQtrSales</code> (starts with digit), <code>totalSale$</code> ($), <code>int</code> (key word)</p>` },
    { h: 'Data types & literals', html: `
<table class="mini">
<tr><th>Type</th><th>Holds</th><th>Literal examples</th></tr>
<tr><td><code>int, short, long, long long</code> (+ <code>unsigned</code>)</td><td>whole numbers</td><td><code>12, -99, 1234L, 324LL, 075</code> (octal), <code>0x75A</code> (hex)</td></tr>
<tr><td><code>char</code></td><td>one character (stored as its ASCII number, 1 byte)</td><td><code>'C'</code> = 67, <code>'A'</code> = 65, <code>'a'</code> = 97</td></tr>
<tr><td><code>string</code> (needs <code>#include &lt;string&gt;</code>)</td><td>text</td><td><code>"Hello"</code>, stored with a null terminator <code>\\0</code></td></tr>
<tr><td><code>float, double, long double</code></td><td>real numbers (always signed)</td><td><code>31.4159, 3.14159E1, 6.25e-5</code>. Double by default; <code>3.14f</code> is float</td></tr>
<tr><td><code>bool</code></td><td>true / false (stored as 1 / 0)</td><td><code>true, false</code></td></tr>
</table>
<ul>
<li><code>sizeof(double)</code> gives the size in bytes.</li>
<li>Initialization: <code>int length = 12, width = 5, area;</code></li>
<li><code>auto amount = 100;</code> lets the compiler pick the type from the value (C++11).</li>
<li>Assignment: the variable must be on the left: <code>12 = item;</code> is an error.</li>
<li><b>Scope</b>: a variable cannot be used before it is defined, and only inside its block.</li>
<li>Named constant: <code>const double TAX_RATE = 0.0675;</code> (cannot change, usually UPPERCASE).</li>
</ul>` },
    { h: 'Arithmetic operators', html: `
<p>Unary (1 operand) <code>-5</code> · Binary (2 operands) <code>13 - 7</code> · Ternary (3 operands) <code>a ? b : c</code></p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    cout << 7 / 3 << endl;     // 2   integer division (both ints)
    cout << 7 % 3 << endl;     // 1   remainder
    cout << 13 / 5.0 << endl;  // 2.6 one operand is floating point
    cout << 91.0 / 7 << endl;  // 13
    // cout << 13 % 5.0;       // ERROR: % needs two integers
    return 0;
}</pre>` },
    { h: 'Comments', html: `<p>Single line: <code>// ...</code> · Multi-line: <code>/* ... */</code>. Ignored by the compiler; used to explain the purpose of the program, the variables, and complex code.</p>` },
  ],
},
{
  id: 'expressions',
  week: 'Week 3',
  title: 'Expressions & Interactivity',
  test: ['Test 1', 'ProgrAss 1'],
  sections: [
    { h: 'cin', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int height, width;
    cout << "Enter height and width: ";   // always prompt first
    cin >> height >> width;              // separated by spaces, in order
    cout << "Area: " << height * width << endl;
    return 0;
}</pre>
<p>cin converts the input to the variable's type. Put input in the <b>stdin</b> box of the playground.</p>` },
    { h: 'Order of operations', html: `
<ol>
<li><code>-</code> unary negation (right to left)</li>
<li><code>* / %</code> left to right</li>
<li><code>+ -</code> left to right</li>
</ol>
<p><code>2 + 2 * 2 - 2</code> = 4 · <code>(2 + 2) * 2 - 2</code> = 6 · <code>2 + 2 * (2 - 2)</code> = 2</p>
<p>No exponent operator: write <code>pow(s, 2)</code> (needs <code>&lt;cmath&gt;</code>). Multiplication must be written: <code>area = l * w;</code></p>` },
    { h: 'Type conversion', html: `
<p>Hierarchy (highest → lowest): <code>long double, double, float, unsigned long, long, unsigned int, int</code></p>
<ol>
<li><code>char, short, unsigned short</code> are automatically promoted to <code>int</code>.</li>
<li>With two different types, the lower one is <b>promoted</b> to the higher one.</li>
<li>With <code>=</code>, the right side is converted to the type of the variable on the left (can be a <b>demotion</b>: <code>int x = 3.9;</code> stores 3).</li>
</ol>
<p><b>Overflow / underflow</b>: a value too large/small for the variable "wraps around".</p>` },
    { h: 'Type casting', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int y2 = 7, y1 = 2, x2 = 4, x1 = 2;
    double m = static_cast&lt;double&gt;(y2 - y1) / (x2 - x1);  // 2.5 not 2
    char ch = 'C';
    cout << m << endl;
    cout << ch << " is " << static_cast&lt;int&gt;(ch) << endl;  // C is 67
    cout << (int)ch << " " << int(ch) << endl;  // C-style and prestandard casts
    return 0;
}</pre>
<div class="callout warn"><b>Float trap (ProgrAss!):</b> <code>float t = 14.15;</code> then <code>static_cast&lt;int&gt;((t - 14) * 100)</code> gives <b>14</b>, not 15, because 14.15 cannot be stored exactly. Round first: <code>static_cast&lt;int&gt;(t * 100 + 0.5) % 100</code>.</div>` },
    { h: 'Multiple & combined assignment', html: `
<p><code>x = y = z = 5;</code> works right to left. Combined: <code>sum += 1;</code> <code>x -= 2;</code> <code>x *= 3;</code> <code>x /= 2;</code> <code>x %= 4;</code></p>
<p><code>x *= a + b;</code> means <code>x = x * (a + b);</code></p>` },
    { h: 'Formatting output (iomanip)', html: `
<ul>
<li><code>setw(x)</code>: field at least x wide; affects <b>only the next</b> value.</li>
<li><code>fixed</code>: decimal notation; stays until changed.</li>
<li><code>setprecision(x)</code>: with fixed = x digits <b>after the decimal point</b>; without fixed = x <b>significant digits</b>.</li>
<li><code>showpoint</code>: always show the decimal point.</li>
</ul>
<pre class="code">#include &lt;iostream&gt;
#include &lt;iomanip&gt;
using namespace std;

int main() {
    double v = 3.14159;
    cout << setprecision(3) << v << endl;          // 3.14  (3 significant digits)
    cout << fixed << setprecision(3) << v << endl; // 3.142 (3 after the point)
    cout << setw(8) << 42 << "|" << endl;          // "      42|"
    return 0;
}</pre>` },
    { h: 'Characters and strings', html: `
<ul>
<li><code>cin &gt;&gt;</code> skips leading whitespace and stops at a space, so use <code>getline(cin, name);</code> for a full line.</li>
<li><code>cin.get(ch);</code> reads the next character <i>including</i> whitespace.</li>
<li><code>cin.ignore();</code> skips one character; <code>cin.ignore(10, '\\n');</code> skips up to 10 chars or until a newline. Use it when mixing <code>cin &gt;&gt;</code> with getline/get.</li>
<li><code>s.length()</code> gives the length; <code>+</code> or <code>+=</code> joins strings.</li>
</ul>` },
    { h: 'Math library', html: `
<p><code>&lt;cmath&gt;</code>: <code>sqrt, pow, sin, cos, tan, log</code> (natural log), <code>abs</code>. These take and return double.</p>
<p><code>&lt;cstdlib&gt;</code>: <code>rand()</code> returns a random int (same sequence every run); <code>srand(x)</code> seeds it.<br>
<code>&lt;random&gt;</code>: <code>random_device myEngine; uniform_int_distribution&lt;int&gt; randomInt(0, 100); int n = randomInt(myEngine);</code></p>
<p><b>Hand tracing</b>: act as the computer, executing one statement at a time and recording variable values in a table. Useful to find logic errors.</p>` },
  ],
},
{
  id: 'selection',
  week: 'Week 4',
  title: 'Making Decisions (Selection)',
  test: ['Test 1', 'ProgrAss 1'],
  sections: [
    { h: 'Relational operators', html: `
<p><code>&gt; &lt; &gt;= &lt;= == !=</code>. Each gives true (1) or false (0). <code>result = x &lt;= y;</code> stores 0 or 1.</p>
<div class="callout warn">Do not confuse <code>=</code> (assignment) with <code>==</code> (comparison). <code>if (x = 5)</code> assigns 5 and is always true.</div>
<p>Why we need them: to make decisions, control program flow, and validate data & conditions.</p>` },
    { h: 'if / if-else / if-else-if', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int x = -4;
    if (x > 0)
        cout << "Positive" << endl;
    else if (x < 0)
        cout << "Negative" << endl;
    else
        cout << "Zero" << endl;   // trailing else catches everything else
    return 0;
}</pre>
<ul>
<li>No <code>;</code> after <code>if (expression)</code>.</li>
<li>More than one statement → use <code>{ }</code> to make a block.</li>
<li>0 is false; any other value is true.</li>
<li>Be careful testing floats/doubles for equality.</li>
<li>C++17: <code>if (int len = pw.length(); len &lt; 8) { ... }</code> (if with initialization).</li>
</ul>` },
    { h: 'Nested if', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int score = 72;
    if (score >= 50) {
        cout << "You passed!" << endl;
        if (score >= 80) cout << "Grade: A" << endl;
        else if (score >= 65) cout << "Grade: B" << endl;
        else cout << "Grade: C" << endl;
    } else {
        cout << "You failed. Grade: F" << endl;
    }
    return 0;
}</pre>` },
    { h: 'Flags', html: `
<p>A <b>flag</b> is a variable (usually <code>bool</code>) that signals a condition. It must be initialised before use. Why: to remember a condition's result, to control the program's decisions, and to simplify complex logic.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int password = 1234;
    bool loginSuccess = false;
    if (password == 1234) loginSuccess = true;
    if (loginSuccess) cout << "Welcome!" << endl;
    else cout << "Access denied." << endl;
    return 0;
}</pre>` },
    { h: 'Logical operators', html: `
<table class="mini">
<tr><th>Op</th><th>True when</th></tr>
<tr><td><code>&amp;&amp;</code> AND</td><td>both sides are true</td></tr>
<tr><td><code>||</code> OR</td><td>either side is true</td></tr>
<tr><td><code>!</code> NOT</td><td>reverses the value</td></tr>
</table>
<p>Precedence: <code>!</code> → <code>&amp;&amp;</code> → <code>||</code>. <b>Short-circuit evaluation</b>: if the left side already decides the result, the right side is not evaluated.</p>
<p>With x = 12, y = 5, z = -4: <code>(x &gt; y) &amp;&amp; (y &gt; z)</code> true · <code>(x &gt; y) &amp;&amp; (z &gt; y)</code> false · <code>(x &lt;= z) || (y == z)</code> false · <code>(x &lt;= z) || (y != z)</code> true · <code>!(x &gt;= z)</code> false</p>
<p>Range check: <code>if (grade &gt;= 0 &amp;&amp; grade &lt;= 100)</code>. <b><code>if (0 &lt;= grade &lt;= 100)</code> does NOT work.</b></p>
<p>Why: combine multiple conditions, simplify nested ifs, improve readability and efficiency.</p>` },
    { h: 'Menus, validation, comparing chars/strings', html: `
<ul>
<li><b>Menu-driven program</b>: display choices, read the selection, test it with if/else-if or switch.</li>
<li><b>Input validation</b> tests: range, reasonableness, valid menu choice, divide by zero.</li>
<li>Characters compare by ASCII: <code>'A'</code>(65) &lt; <code>'B'</code>(66), <code>'1'</code>(49) &lt; <code>'2'</code>(50), lowercase &gt; uppercase so <code>'a' &gt; 'Z'</code>.</li>
<li>Strings compare character by character: <code>"Mary" &gt; "Mark"</code> is true (y &gt; k); <code>"Mary" &lt; "Mary Jane"</code> is true.</li>
</ul>` },
    { h: 'Conditional (ternary) operator', html: `
<p><code>expr1 ? expr2 : expr3</code>. If expr1 is true the value is expr2, otherwise expr3.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int a = 7, b = 12;
    int bigger = (a > b) ? a : b;
    int num = -9;
    int absolute = (num < 0) ? -num : num;
    cout << bigger << " " << absolute << endl;
    cout << (num % 2 == 0 ? "even" : "odd") << endl;
    return 0;
}</pre>` },
    { h: 'switch', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    char grade = 'B';
    switch (grade) {
        case 'A': cout << "Excellent" << endl; break;
        case 'B':
        case 'b': cout << "Good" << endl; break;   // two cases share code
        default:  cout << "Invalid grade" << endl;
    }
    return 0;
}</pre>
<ol>
<li>The switch expression must be an <b>integer</b> (char counts, string and double do not).</li>
<li>Case labels must be <b>constant</b> integer expressions or literals, and <b>unique</b>.</li>
<li><code>default</code> is optional but recommended.</li>
<li>Without <code>break</code> execution <b>falls through</b> into the following cases.</li>
</ol>` },
    { h: 'Blocks & scope', html: `<p>A variable's scope is the block it is defined in, from its definition to the closing <code>}</code>. An inner block may define a variable with the same name as an outer one (it hides the outer one, which is not a good idea).</p>` },
  ],
},
{
  id: 'loops',
  week: 'Week 5',
  title: 'Loops (Repetition)',
  test: ['Test 1', 'ProgrAss 1'],
  sections: [
    { h: 'Increment & decrement', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int num, val = 12;
    cout << val++ << endl;   // displays 12, val is now 13
    cout << ++val << endl;   // val becomes 14, displays 14
    num = --val;             // val 13, num 13
    num = val--;             // num 13, val 12
    cout << num << " " << val << endl;
    return 0;
}</pre>
<p><b>Prefix</b> (<code>++val</code>): change first, then use. <b>Postfix</b> (<code>val++</code>): use first, then change. <code>(a + b)++</code> is illegal (needs a memory location).</p>` },
    { h: 'while: pretest loop', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int number = 1;
    while (number <= 5) {
        cout << "Hello " << number << endl;
        number++;            // without this: infinite loop
    }
    return 0;
}</pre>
<p>The condition is tested <b>before</b> each iteration, so the body may run <b>zero</b> times. Good for <b>input validation</b> and sentinel-terminated input.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int number;
    cout << "Enter a number less than 10: ";
    cin >> number;
    while (number >= 10) {
        cout << "Invalid Entry! Enter a number less than 10: ";
        cin >> number;
    }
    cout << "You entered " << number << endl;
    return 0;
}</pre>` },
    { h: 'do-while: posttest loop', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int x = 1;
    do {
        cout << x << endl;   // runs once even though x < 0 is false
    } while (x < 0);         // semicolon required!
    return 0;
}</pre>
<p>Always runs <b>at least once</b>. Useful for <b>repeating a menu</b>.</p>` },
    { h: 'for: counter-controlled pretest loop', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    for (int count = 1; count <= 5; count++)
        cout << "Hello" << endl;

    int x, y;
    for (x = 1, y = 1; x <= 5; x++, y++)   // commas allowed
        cout << x << " plus " << y << " equals " << x + y << endl;
    return 0;
}</pre>
<p>Order: initialization (once) → test → body → update → test → … No semicolon after <code>)</code>. Any part can be omitted: <code>for (; num &lt;= 10; num++)</code>. A variable declared in the initialization only exists inside the loop. Use it when the number of iterations is known.</p>` },
    { h: 'Counters, running totals, sentinels', html: `
<ul>
<li><b>Counter</b>: incremented/decremented each iteration; must be initialised. Can be the <b>loop control variable</b>.</li>
<li><b>Accumulator</b>: holds a <b>running total</b>; initialise to 0 before the loop.</li>
<li><b>Sentinel</b>: special value (e.g. -1, -999) that marks the end of data and cannot be confused with valid data. Used when the user does not know how many values there are.</li>
</ul>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int points, total = 0;
    cin >> points;               // try stdin: 10 20 30 -1
    while (points != -1) {
        total += points;
        cin >> points;
    }
    cout << "Total points: " << total << endl;
    return 0;
}</pre>` },
    { h: 'Choosing a loop', html: `
<table class="mini">
<tr><th>Loop</th><th>Type</th><th>Use for</th></tr>
<tr><td>while</td><td>conditional pretest</td><td>validating input, sentinel lists</td></tr>
<tr><td>do-while</td><td>conditional posttest (≥ 1 time)</td><td>repeating a menu</td></tr>
<tr><td>for</td><td>pretest with init/test/update built in</td><td>known number of iterations</td></tr>
</table>` },
    { h: 'Nested loops', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    for (int row = 1; row <= 3; row++) {        // outer
        for (int col = 1; col <= 4; col++)      // inner
            cout << row * col << "\\t";
        cout << endl;
    }
    return 0;
}</pre>
<p>The inner loop completes all its iterations for <b>each</b> iteration of the outer loop. Total inner iterations = outer × inner (3 × 4 = 12 here).</p>` },
    { h: 'break and continue', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) continue;   // skip the rest, go to update i++
        if (i > 7) break;           // leave the loop completely
        cout << i << " ";
    }
    cout << endl;                   // prints 1 3 5 7
    return 0;
}</pre>
<p><code>break</code> inside an inner loop only exits <b>that</b> inner loop. <code>continue</code>: in while/do-while jump to the test; in for, do the update then the test. Use both sparingly.</p>` },
  ],
},
{
  id: 'files',
  week: 'Week 3 & 6–7',
  title: 'Random Numbers & Files',
  test: ['Test 1'],
  sections: [
    { h: 'Random numbers: rand() and srand()', html: `
<p><code>rand()</code> (header <code>&lt;cstdlib&gt;</code>) returns a <b>pseudo-random</b> int from 0 up to the largest int the computer holds.
Without <code>srand()</code> it gives the <b>same sequence every time</b> the program runs.</p>
<p><code>srand(x)</code> <b>seeds</b> the generator with an unsigned int <code>x</code>. Using the time as the seed gives a different sequence on every run:</p>
<pre class="code">#include &lt;iostream&gt;
#include &lt;cstdlib&gt;
#include &lt;ctime&gt;
using namespace std;

int main() {
    unsigned seed = time(0);   // get the system time
    srand(seed);               // seed the random number generator
    int dice = rand() % 6 + 1; // 1 to 6
    cout &lt;&lt; "You rolled " &lt;&lt; dice &lt;&lt; endl;
    return 0;
}</pre>
<p><code>seed</code> is <b>just a variable</b>; any unsigned value works. Range formula: <code>rand() % (max - min + 1) + min</code>.</p>
<p>The addendum slides also show the C++11 way: <code>#include &lt;random&gt;</code>, a <code>random_device</code> engine and a <code>uniform_int_distribution&lt;int&gt; randomInt(0, 100);</code> object.</p>` },
    { h: 'Files: why and how (slides 5.11)', html: `
<p>A program can use <b>files</b> instead of the keyboard and screen for input and output. Data in a file is <b>kept between program runs</b>.</p>
<p>Three steps, every time: <b>open</b> the file → <b>use</b> it (read from it, write to it, or both) → <b>close</b> it.</p>
<table class="mini"><tr><th>What you need</th><th>Meaning</th></tr>
<tr><td><code>#include &lt;fstream&gt;</code></td><td>the header for file access</td></tr>
<tr><td><code>ifstream</code></td><td>input file stream: read <b>from</b> a file</td></tr>
<tr><td><code>ofstream</code></td><td>output file stream: write <b>to</b> a file</td></tr>
<tr><td><code>fstream</code></td><td>input from or output to a file</td></tr></table>
<p>Define stream objects like variables: <code>ifstream infile;</code> and <code>ofstream outfile;</code></p>` },
    { h: 'Opening a file and testing for errors', html: `
<p><code>open</code> links a file name (outside the program) to a stream object (inside the program):</p>
<pre class="code">infile.open("inventory.dat");
outfile.open("report.txt");</pre>
<ul>
<li>The file name may include a drive and path.</li>
<li>An <b>output</b> file is <b>created</b> if needed. If it already exists, it is <b>erased first</b>.</li>
<li>An <b>input</b> file <b>must already exist</b>, or the open fails.</li>
</ul>
<p>Always test whether the open worked. Test the stream object itself, or use its <code>fail()</code> member function:</p>
<pre class="code">#include &lt;iostream&gt;
#include &lt;fstream&gt;
using namespace std;

int main() {
    ifstream infile;
    infile.open("test.txt");      // this file does not exist
    if (!infile)                  // same as: if (infile.fail())
        cout &lt;&lt; "File open failure!" &lt;&lt; endl;
    else
        cout &lt;&lt; "Opened test.txt" &lt;&lt; endl;
    return 0;
}</pre>` },
    { h: 'Writing to a file, then reading it back', html: `
<p>Use <code>&lt;&lt;</code> with an output file object (like <code>cout</code>) and <code>&gt;&gt;</code> with an input file object (like <code>cin</code>):</p>
<pre class="code">#include &lt;iostream&gt;
#include &lt;fstream&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    ofstream outputFile;
    outputFile.open("demofile.txt");   // created, or erased if it exists
    outputFile &lt;&lt; "Bach" &lt;&lt; endl;
    outputFile &lt;&lt; "Beethoven" &lt;&lt; endl;
    outputFile &lt;&lt; "Mozart" &lt;&lt; endl;
    outputFile.close();                // writes everything out
    cout &lt;&lt; "Data written to demofile.txt" &lt;&lt; endl;

    ifstream inputFile;
    string name;
    inputFile.open("demofile.txt");
    inputFile &gt;&gt; name;                 // reads one word, like cin
    cout &lt;&lt; name &lt;&lt; endl;
    inputFile &gt;&gt; name;
    cout &lt;&lt; name &lt;&lt; endl;
    inputFile.close();
    return 0;
}</pre>
<p><code>&gt;&gt;</code> skips spaces and newlines and reads one value at a time. To read a whole line (with spaces), use <code>getline(inputFile, line)</code>.</p>` },
    { h: 'Using loops to process files', html: `
<p><code>inputFile &gt;&gt; number</code> gives <b>true</b> when a value was read and <b>false</b> otherwise (for example at the end of the file). So it can be the condition of a <code>while</code> loop:</p>
<pre class="code">#include &lt;iostream&gt;
#include &lt;fstream&gt;
using namespace std;

int main() {
    ofstream out("numbers.txt");       // make a file to read (open in one step)
    out &lt;&lt; "2 3 5 7 11" &lt;&lt; endl;
    out.close();

    ifstream inputFile;
    int number, total = 0, count = 0;
    inputFile.open("numbers.txt");
    while (inputFile &gt;&gt; number) {      // stops when no more numbers
        total += number;
        count++;
    }
    inputFile.close();
    cout &lt;&lt; count &lt;&lt; " numbers, total " &lt;&lt; total &lt;&lt; endl;
    return 0;
}</pre>
<p>This one loop pattern answers most lab questions: total (accumulator), count (counter), largest (start from the first value), average (total / count, but check count is not 0), copy only some values (an <code>if</code> inside the loop).</p>
<div class="callout"><b>Read a file line by line:</b> <code>while (getline(inFile, line)) { ... }</code>. Copying a file is this loop with <code>outFile &lt;&lt; line &lt;&lt; endl;</code> inside.</div>` },
    { h: 'Closing files', html: `
<pre class="code">infile.close();
outfile.close();</pre>
<p>Do not wait for the operating system to close files when the program ends: there may be a <b>limit on the number of open files</b>, and there may be <b>buffered output data</b> still waiting to be sent to the file.</p>` },
    { h: 'Letting the user choose the file name', html: `
<p>Since <b>C++11</b> you can pass a <code>string</code> object straight to <code>open</code>:</p>
<pre class="code">#include &lt;iostream&gt;
#include &lt;fstream&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    string filename, line;
    ifstream inputFile;
    cout &lt;&lt; "Enter the filename: ";
    cin &gt;&gt; filename;                    // try stdin: notes.txt
    inputFile.open(filename);
    if (inputFile) {
        while (getline(inputFile, line))
            cout &lt;&lt; line &lt;&lt; endl;
        inputFile.close();
    } else {
        cout &lt;&lt; "Error opening the file." &lt;&lt; endl;
    }
    return 0;
}</pre>
<p><b>Older C++ (before C++11):</b> <code>open</code> needs a <b>C-string</b> (a null-terminated string). String literals are stored as C-strings, but <code>string</code> objects are not. Use the <code>c_str()</code> member function, which returns the contents as a C-string:</p>
<pre class="code">inputFile.open(filename.c_str());</pre>` },
    { h: 'File access flags (past Test 1)', html: `
<table class="mini"><tr><th>Flag</th><th>Meaning</th></tr>
<tr><td><code>ios::in</code></td><td>open for input (reading)</td></tr>
<tr><td><code>ios::out</code></td><td>open for output (writing); on its own an existing file's contents are <b>wiped out</b></td></tr>
<tr><td><code>ios::app</code></td><td>append: new data is written at the <b>end</b>, the old content is kept</td></tr>
<tr><td><code>ios::trunc</code></td><td>if the file exists, delete its contents</td></tr>
<tr><td><code>ios::binary</code></td><td>binary mode (not text)</td></tr></table>
<p>Combine flags with <code>|</code>. For a file that must be <b>read from and written to</b> without losing what is in it, the past Test 1 answer was
<code>myFile.open("inout.txt", ios::in | ios::app);</code> (its feedback: <i>ios::out will wipe out the existing content</i>). The flags are not in the Week 6 slides, but they were in the past test.</p>
<div class="callout"><b>Practise:</b> the ProgrAss practice page (open it from the <a href="#/archive">ProgrAss 1 archive</a>) has the 10 file-processing lab questions (filter <b>Files</b>). The checker creates the input files for you and shows the files your program writes.</div>` },
  ],
},
{
  id: 'week6',
  week: 'Week 6',
  title: 'Loops Part 2',
  test: ['Test 1', 'ProgrAss 1'],
  sections: [
    { h: 'One loop, three ways', html: `
<p>The Week 6 lab asks you to redo the Week 5 questions with a <code>while</code> loop, then a <code>do-while</code> loop. The same count from 1 to 5:</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    for (int i = 1; i &lt;= 5; i++)        // for: init; test; update in one line
        cout &lt;&lt; i &lt;&lt; " ";
    cout &lt;&lt; endl;

    int j = 1;                          // while: init before the loop
    while (j &lt;= 5) {                    // test
        cout &lt;&lt; j &lt;&lt; " ";
        j++;                            // update at the end of the body
    }
    cout &lt;&lt; endl;

    int k = 1;                          // do-while: same pieces
    do {
        cout &lt;&lt; k &lt;&lt; " ";
        k++;
    } while (k &lt;= 5);                   // test at the end, semicolon!
    cout &lt;&lt; endl;
    return 0;
}</pre>
<table class="mini"><tr><th>Change</th><th>What to do</th></tr>
<tr><td>for → while</td><td>Move the <b>initialisation</b> above the loop and the <b>update</b> to the end of the body; keep the test. Small change, but do not forget the update (infinite loop).</td></tr>
<tr><td>while → do-while</td><td>Move the test to the end: <code>do { … } while (test);</code>. The body now runs <b>at least once</b>, so check the first value still makes sense.</td></tr></table>` },
    { h: 'Prime numbers', html: `
<p>Lab hint: an even number is prime only if it is 2. An odd number is prime if no odd number from 3 up to its square root divides it. Testing up to the square root is enough: if n = a × b, one of a and b is at most √n.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int n;
    cout &lt;&lt; "Enter a positive integer: ";
    cin &gt;&gt; n;                            // try stdin: 91
    bool prime = n &gt;= 2;
    if (n &gt; 2 &amp;&amp; n % 2 == 0)
        prime = false;
    for (int d = 3; d * d &lt;= n &amp;&amp; prime; d += 2)   // d * d &lt;= n means d &lt;= sqrt(n)
        if (n % d == 0)
            prime = false;
    if (prime)
        cout &lt;&lt; n &lt;&lt; " is a prime number." &lt;&lt; endl;
    else
        cout &lt;&lt; n &lt;&lt; " is not a prime number." &lt;&lt; endl;
    return 0;
}</pre>
<p>The <code>bool</code> variable is a <b>flag</b>: start by assuming "prime", and switch it off as soon as a divisor is found. Putting <code>&amp;&amp; prime</code> in the test stops the loop early.</p>` },
    { h: 'Patterns with nested loops', html: `
<p>Every pattern question is the same plan: the <b>outer loop</b> counts the rows, and for each row the <b>inner loops</b> print the spaces and then the symbols. Work out a formula for each row first.</p>
<table class="mini"><tr><th>Pattern (row i of n)</th><th>spaces</th><th>symbols</th></tr>
<tr><td>Growing triangle</td><td>0</td><td>i</td></tr>
<tr><td>Shrinking triangle</td><td>0</td><td>n − i + 1</td></tr>
<tr><td>Right-aligned triangle</td><td>n − i</td><td>i</td></tr>
<tr><td>Centred (diamond top half, "* * *")</td><td>n − i</td><td>i stars with a space between</td></tr></table>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int rows = 4;
    for (int i = 1; i &lt;= rows; i++) {          // top half of a diamond
        for (int s = 0; s &lt; rows - i; s++)
            cout &lt;&lt; " ";
        for (int k = 1; k &lt;= i; k++)
            cout &lt;&lt; (k &gt; 1 ? " *" : "*");
        cout &lt;&lt; endl;
    }
    for (int i = rows - 1; i &gt;= 1; i--) {      // bottom half: the same rows backwards
        for (int s = 0; s &lt; rows - i; s++)
            cout &lt;&lt; " ";
        for (int k = 1; k &lt;= i; k++)
            cout &lt;&lt; (k &gt; 1 ? " *" : "*");
        cout &lt;&lt; endl;
    }
    return 0;
}</pre>
<p>Two shapes one after the other (like the past assessment's + triangle then * triangle) are just two separate nested loops in a row.</p>` },
    { h: 'Input validation with a loop', html: `
<p>Keep asking until the input is valid (lab question 5: n must be within 10 to 20):</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int n;
    cout &lt;&lt; "Enter n (10 to 20): ";
    cin &gt;&gt; n;                                  // try stdin: 5 25 12
    while (n &lt; 10 || n &gt; 20) {
        cout &lt;&lt; "Invalid. Enter n (10 to 20): ";
        cin &gt;&gt; n;
    }
    cout &lt;&lt; "OK, n = " &lt;&lt; n &lt;&lt; endl;
    return 0;
}</pre>
<p>Note the <b>||</b>: n is invalid if it is too small <i>or</i> too big. With <b>&amp;&amp;</b> the condition could never be true.</p>` },
    { h: 'break vs continue (lab question 6)', html: `
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main() {
    int x, sum = 0;
    for (int i = 1; i &lt;= 10; i++) {
        cin &gt;&gt; x;                     // try stdin: -2 -5 4 -1 -1 -1 -1 -1 -1 -1
        if (x &gt;= 0)
            break;                    // change to continue and compare
        sum += x;
    }
    cout &lt;&lt; "Sum: " &lt;&lt; sum &lt;&lt; endl;
    return 0;
}</pre>
<ul>
<li>With <code>break</code>: the first number that is not negative <b>ends the loop</b>. Sum = −7.</li>
<li>With <code>continue</code>: that number is <b>skipped</b>, and the loop goes on to read all ten. Sum = −14.</li>
</ul>
<p>Conclusion: <code>continue</code> skips the rest of the current iteration only; in a <code>for</code> loop it jumps to the update (<code>i++</code>) and then the test.</p>` },
    { h: 'Random symbol guessing game', html: `
<p>Past assessment questions 3 and 4. A random printable symbol is ASCII 33 (<code>!</code>) to 126 (<code>~</code>), so use <code>rand() % 94 + 33</code>. Comparing two <code>char</code> values compares their ASCII numbers.</p>
<pre class="code">#include &lt;iostream&gt;
#include &lt;cstdlib&gt;
#include &lt;ctime&gt;
using namespace std;

int main() {
    srand(time(0));
    char secret = static_cast&lt;char&gt;(rand() % 94 + 33);
    char guess = ' ';
    int guesses = 0;
    do {
        cout &lt;&lt; "Guess the symbol: ";
        cin &gt;&gt; guess;
        guesses++;
        if (guess &gt; secret)
            cout &lt;&lt; "Symbol ASCII too high, try again." &lt;&lt; endl;
        else if (guess &lt; secret)
            cout &lt;&lt; "Symbol's ASCII too low, try again." &lt;&lt; endl;
    } while (guess != secret &amp;&amp; cin);   // cin is false when the input runs out
    if (guess == secret)
        cout &lt;&lt; "Correct! You needed " &lt;&lt; guesses &lt;&lt; " guesses." &lt;&lt; endl;
    return 0;
}</pre>
<p>A <code>do-while</code> fits well: the user must guess at least once. It is best in your own IDE (for example Visual Studio), where you can react to each hint. The "Try it" box sends all its input at once, so the <code>&amp;&amp; cin</code> part stops the loop when your typed guesses run out. The ProgrAss version of this question gives you the secret symbol so it can be tested.</p>` },
  ],
},
{
  id: 'week7',
  week: 'Week 7',
  title: 'Advanced File Processing',
  test: ['Week 7 lab'],
  sections: [
    { h: 'Ask for the file name, then check it opened', html: `
<p>Most Week 7 lab questions start the same way: ask the user for a file name, open it, and stop with an error if it is not there.</p>
<pre class="code">string name;
getline(cin, name);            // getline: file names can contain spaces
ifstream inFile(name);         // open while declaring (C++11)
// older compilers: inFile.open(name.c_str());
if (!inFile) {                 // true when the file could not be opened
    cout &lt;&lt; "Error: cannot open " &lt;&lt; name &lt;&lt; "." &lt;&lt; endl;
} else {
    // ... read the file ...
    inFile.close();
}</pre>
<p><code>if (!inFile)</code> and <code>if (inFile.fail())</code> mean the same thing. Always <b>close</b> a file when you are done.</p>` },
    { h: 'Three ways to read: word, line, character', html: `
<table class="tbl"><tr><th>Read</th><th>Code</th><th>Good for</th></tr>
<tr><td>a word or number</td><td><code>while (inFile &gt;&gt; word)</code></td><td>counting words, reading numbers (Q4, Q6, Q10, Q11)</td></tr>
<tr><td>a whole line</td><td><code>while (getline(inFile, line))</code></td><td>showing lines, line numbers (Q1, Q2, Q5)</td></tr>
<tr><td>one character</td><td><code>while (inFile.get(c))</code></td><td>copying or changing every character, even spaces and newlines (Q7, Q8)</td></tr></table>
<p>Write one character with <code>outFile.put(c);</code>. <code>&gt;&gt;</code> <b>skips</b> spaces and newlines; <code>get</code> does not.</p>
<p>Each loop stops by itself at the end of the file, because the read fails. Do not write <code>while (!inFile.eof())</code>: it runs one time too many.</p>` },
    { h: 'Counting patterns', html: `
<pre class="code">int n = 0;
while (getline(inFile, line)) {
    n++;                                   // line number, starting at 1
    if (n % 2 == 1)                        // only lines 1, 3, 5, ...
        cout &lt;&lt; n &lt;&lt; ": " &lt;&lt; line &lt;&lt; endl;
}</pre>
<p><b>Pause every 24 lines</b> (Q2, Q5): before printing a line, if 24, 48, … lines are already shown, wait for Enter:</p>
<pre class="code">if (count &gt; 0 &amp;&amp; count % 24 == 0) {
    cout &lt;&lt; "-- Press Enter to see more --" &lt;&lt; endl;
    cin.get();                             // waits for a key (Enter)
}</pre>
<p><b>Sentences</b> (Q4): count the <code>'.'</code> characters inside each word. <b>Word length</b> (Q6): <code>word.length()</code>.</p>` },
    { h: 'Random access: seekg and tellg', html: `
<p>A file has a <b>read position</b> (the "get" pointer) and a <b>write position</b> (the "put" pointer). You can move them:</p>
<table class="tbl"><tr><th>Code</th><th>Meaning</th></tr>
<tr><td><code>inFile.seekg(10, ios::beg)</code></td><td>go to byte 10 from the <b>beginning</b></td></tr>
<tr><td><code>inFile.seekg(-1, ios::end)</code></td><td>go to the <b>last</b> character</td></tr>
<tr><td><code>inFile.seekg(5, ios::cur)</code></td><td>move 5 bytes forward from where you are</td></tr>
<tr><td><code>inFile.tellg()</code></td><td>the current read position (a number)</td></tr>
<tr><td><code>outFile.seekp(…)</code> / <code>tellp()</code></td><td>the same for the write position</td></tr></table>
<p><b>Last line of a file</b> (Q3): go to the end, then back up one character at a time until the character before you is <code>'\\n'</code>:</p>
<pre class="code">char c;
punch.seekg(-1, ios::end);             // the last character
punch.get(c);
long pos = (long)punch.tellg() - 1;    // its position
if (c == '\\n') pos--;                  // skip a final newline
while (pos &gt; 0) {
    punch.seekg(pos - 1);
    punch.get(c);
    if (c == '\\n') break;              // found the start of the last line
    pos--;
}
punch.seekg(pos);
getline(punch, line);</pre>
<p>If the file already hit the end (the end-of-file flag is set), call <code>inFile.clear();</code> before <code>seekg</code>, or the move is ignored.</p>` },
    { h: 'A file filter: simple encryption', html: `
<p>A <b>filter</b> reads one file, changes the data, and writes another file (Q7, Q8). Read and write one character at a time so nothing is lost:</p>
<pre class="code">ifstream in("plain.txt");
ofstream out("coded.txt");
char c;
while (in.get(c)) {
    if (c &gt;= 'a' &amp;&amp; c &lt;= 'z')
        c = (c - 'a' + 10) % 26 + 'a';   // a→k ... q→a
    out.put(c);
}</pre>
<p>To decrypt, move the other way: <code>(c - 'a' + 16) % 26 + 'a'</code> (16 = 26 − 10, so <code>%</code> never sees a negative number). The lab's simplest idea, <code>c + 10</code> on every character, also works as long as the decrypter does <code>c - 10</code>.</p>` },
    { h: 'Formatted output to a file', html: `
<p><code>fixed</code> and <code>setprecision</code> (header <code>&lt;iomanip&gt;</code>) work on an <code>ofstream</code> exactly like on <code>cout</code> (Q9, Q11):</p>
<pre class="code">outFile &lt;&lt; fixed &lt;&lt; setprecision(2);
outFile &lt;&lt; "Paycheck: $" &lt;&lt; salary * (1 + bonus / 100) * (1 - tax / 100) &lt;&lt; endl;</pre>
<p>Read numbers in the order they appear: <code>inFile &gt;&gt; first &gt;&gt; last &gt;&gt; dept;</code> then <code>inFile &gt;&gt; salary &gt;&gt; bonus &gt;&gt; tax;</code>. Line breaks in the file do not matter to <code>&gt;&gt;</code>.</p>
<p>Reading pairs until the file ends (Q10): <code>while (inFile &gt;&gt; price &gt;&gt; sold) { … }</code>.</p>` },
    { h: 'Common mistakes', html: `
<ul>
<li>Using <code>cin &gt;&gt; name</code> for a file name with spaces. Use <code>getline</code>.</li>
<li>Forgetting <code>if (!inFile)</code>, so a missing file prints nothing and gives no error.</li>
<li><code>while (!inFile.eof())</code>: the last value is processed twice.</li>
<li>Using <code>&gt;&gt;</code> in a copy or encryption program: spaces and newlines disappear. Use <code>get</code> and <code>put</code>.</li>
<li>Opening an output file you also need to read: <code>ofstream</code> (or <code>ios::out</code>) <b>wipes</b> it first.</li>
<li><code>seekg</code> after reaching the end without <code>clear()</code>.</li>
</ul>
<div class="callout"><b>Practise:</b> all 11 Week 7 lab questions are in the <a href="#/progass">problem bank</a> (filter <b>Week 7 lab</b>), with test files and automatic checking.</div>` },
  ],
},
{
  id: 'week9',
  week: 'Week 9',
  title: 'Functions I',
  test: ['Test 2', 'ProgrAss 2'],
  sections: [
    { h: 'Modular programming', html: `
<p><b>Modular programming</b> means breaking a program into smaller, manageable <b>functions</b> (modules). A <b>function</b> is a collection of statements that performs one task.</p>
<p>Why: the program is <b>easier to maintain</b> (fix one function without touching the rest) and <b>easier to write</b> (solve one small task at a time, and reuse it). Instead of one long <code>main</code>, <code>main</code> calls a few well-named functions.</p>` },
    { h: 'Defining and calling a function', html: `
<p>A <b>function definition</b> is the statements that make up the function. A <b>function call</b> is the statement that makes it run.</p>
<table class="tbl"><tr><th>Part</th><th>Meaning</th><th>In <code>int sum(int a, int b)</code></th></tr>
<tr><td>return type</td><td>type of the value sent back; <code>void</code> if nothing is returned</td><td><code>int</code></td></tr>
<tr><td>name</td><td>same rules as variable names</td><td><code>sum</code></td></tr>
<tr><td>parameter list</td><td>variables that receive the values passed in</td><td><code>(int a, int b)</code></td></tr>
<tr><td>body</td><td>the statements, inside <code>{ }</code></td><td><code>{ return a + b; }</code></td></tr></table>
<p>The first line (return type, name, parameter list) is the <b>function header</b>. <code>int main()</code> is a function header too.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

void printHeading()            // void: returns nothing
{
    cout &lt;&lt; "Monthly Sales" &lt;&lt; endl;
}

int main()
{
    cout &lt;&lt; "Start of main" &lt;&lt; endl;
    printHeading();             // call: name, (), ;
    cout &lt;&lt; "Back in main" &lt;&lt; endl;
    return 0;
}</pre>
<p><b>Flow of control:</b> at the call, the program jumps into the function and runs its body. When the function ends, execution <b>resumes in the caller, right after the call</b>. <code>main</code> can call any number of functions, and functions can call other functions.</p>` },
    { h: 'Function prototypes', html: `
<p>The compiler must know a function's <b>name, return type, number of parameters and the type of each parameter</b> before the function is called. Two ways:</p>
<ol><li>Put the whole function definition <b>above</b> the function that calls it, or</li>
<li>Put a <b>prototype</b> (function declaration) near the top: the header with a semicolon and no body.</li></ol>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

void evenOrOdd(int);           // prototype: parameter names are optional

int main()
{
    int val = 7;
    evenOrOdd(val);            // call: the argument is val
    return 0;
}

void evenOrOdd(int num)        // header: must name each parameter
{
    if (num % 2 == 0)
        cout &lt;&lt; num &lt;&lt; " is even." &lt;&lt; endl;
    else
        cout &lt;&lt; num &lt;&lt; " is odd." &lt;&lt; endl;
}</pre>
<p>With prototypes, the definitions can go in any order. Without a prototype or an earlier definition, calling the function is a <b>compiler error</b>.</p>` },
    { h: 'Arguments and parameters', html: `
<p>Values passed in a call are <b>arguments</b> (also called <i>actual</i> parameters or arguments). The variables in the function that receive them are <b>parameters</b> (also called <i>formal</i> parameters or arguments). In <code>c = pow(a, b);</code>, a and b are arguments.</p>
<ul><li>A parameter's <b>scope</b> is its function: it does not exist outside it.</li>
<li>With several parameters, the number of arguments must match, and they are matched <b>by position</b>: the first argument goes to the first parameter, the second to the second, and so on.</li>
<li>Arguments are <b>promoted or demoted</b> to the parameter type: passing <code>4.7</code> to an <code>int</code> parameter gives <code>4</code>.</li></ul>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

void showSum(int num1, int num2, int num3)
{
    cout &lt;&lt; num1 + num2 + num3 &lt;&lt; endl;
}

int main()
{
    int value1 = 2, value2 = 4, value3 = 6;
    showSum(value1, value2, value3);   // 12
    showSum(1, 2, 3.9);                // 3.9 is demoted to 3, so 6
    return 0;
}</pre>` },
    { h: 'Passing by value', html: `
<p><b>Pass by value:</b> the argument's <b>value is copied</b> into the parameter. Changing the parameter inside the function does <b>not</b> change the argument.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

void changeMe(int num)
{
    num = 0;                       // changes the copy only
    cout &lt;&lt; "Inside: " &lt;&lt; num &lt;&lt; endl;
}

int main()
{
    int val = 5;
    changeMe(val);
    cout &lt;&lt; "After: " &lt;&lt; val &lt;&lt; endl;   // still 5
    return 0;
}</pre>
<p>Output: <code>Inside: 0</code> then <code>After: 5</code>. (Week 10 shows reference parameters, which <i>can</i> change the argument.)</p>` },
    { h: 'Functions in menu-driven programs', html: `
<p>In a menu program, each choice can call its own function, and those functions can call shared general-purpose functions. This keeps <code>main</code> short and avoids repeating code.</p>
<pre class="code">#include &lt;iostream&gt;
#include &lt;iomanip&gt;
using namespace std;

void showMenu()
{
    cout &lt;&lt; "1. Circle  2. Rectangle  3. Quit" &lt;&lt; endl;
}
double circleArea(double r) { return 3.14159 * r * r; }
double rectArea(double l, double w) { return l * w; }

int main()
{
    int choice;
    double a, b;
    cout &lt;&lt; fixed &lt;&lt; setprecision(2);
    do {
        showMenu();
        cin &gt;&gt; choice;
        if (choice == 1 &amp;&amp; cin &gt;&gt; a)
            cout &lt;&lt; "Area: " &lt;&lt; circleArea(a) &lt;&lt; endl;
        else if (choice == 2 &amp;&amp; cin &gt;&gt; a &gt;&gt; b)
            cout &lt;&lt; "Area: " &lt;&lt; rectArea(a, b) &lt;&lt; endl;
    } while (choice != 3 &amp;&amp; cin);
    return 0;
}</pre>` },
    { h: 'The return statement', html: `
<p><code>return</code> ends the function straight away. It can be anywhere in the function; the statements after it do not run. A <code>void</code> function without <code>return</code> ends at its closing <code>}</code>.</p>
<p>Use an early <code>return</code> to stop bad input, for example dividing by zero:</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

void divide(double a, double b)
{
    if (b == 0) {
        cout &lt;&lt; "Sorry, I cannot divide by zero." &lt;&lt; endl;
        return;                    // leave now
    }
    cout &lt;&lt; a &lt;&lt; " / " &lt;&lt; b &lt;&lt; " = " &lt;&lt; a / b &lt;&lt; endl;
}

int main()
{
    divide(12, 4);
    divide(5, 0);
    return 0;
}</pre>` },
    { h: 'Returning a value', html: `
<p>A <b>value-returning function</b> sends one value back to the point of call, like <code>pow(2.0, 10.0)</code> does. Its prototype and header give the return type (not <code>void</code>).</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int sum(int num1, int num2)
{
    return num1 + num2;            // can return an expression
}

int main()
{
    int total = sum(20, 40);       // 1. assign it to a variable
    cout &lt;&lt; total &lt;&lt; endl;
    cout &lt;&lt; sum(1, 2) &lt;&lt; endl;     // 2. send it to cout
    cout &lt;&lt; sum(3, 4) * 2 &lt;&lt; endl; // 3. use it in an expression
    return 0;
}</pre>
<p>The caller should use the returned value; calling <code>sum(1, 2);</code> on its own line throws the result away.</p>
<div class="callout"><b>Note on the slides:</b> the slide example declares <code>double result;</code> inside <code>int sum(...)</code>. It compiles (the double is converted back to int when returned), but the types should match: use <code>int result;</code> or just <code>return num1 + num2;</code>.</div>` },
    { h: 'Returning a Boolean value', html: `
<p>A function can return <code>true</code> or <code>false</code>: declare the return type as <code>bool</code> and make every path return a value. The caller can use the call directly as a condition.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

bool isEven(int number)
{
    return number % 2 == 0;       // same as: if (...) return true; else return false;
}

int main()
{
    int n = 7;
    if (isEven(n))
        cout &lt;&lt; n &lt;&lt; " is even." &lt;&lt; endl;
    else
        cout &lt;&lt; n &lt;&lt; " is odd." &lt;&lt; endl;
    return 0;
}</pre>` },
    { h: 'Week 9 lab: worked answers', html: `
<p>Try each lab question first, then open the answer. Questions 4, 6, 10, 17 and 18 are also in the <a href="#/progass/f:Week 9 functions">problem bank</a> with automatic checking.</p>
<details class="lab"><summary>Q1–Q2. Header or call? <code>calcTotal();</code> and <code>void showResults()</code></summary>
<p><code>calcTotal();</code> is a <b>function call</b> (name, brackets, semicolon, no return type). <code>void showResults()</code> is a <b>function header</b> (it starts with the return type and has no semicolon).</p></details>
<details class="lab"><summary>Q3. Output when the user enters 10 (func1 prints "Able was I", func2 prints "I saw Elba")</summary>
<p>10 &lt; 10 is false, so the <code>else</code> part runs: func2 first, then func1.</p>
<pre class="code">Enter a number: I saw Elba
Able was I</pre></details>
<details class="lab"><summary>Q4. Write qualify and noQualify (credit card program)</summary>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

void qualify();        // prototypes, because the definitions come after main
void noQualify();

int main() { /* ... given in the lab ... */ }

void qualify()
{
    cout &lt;&lt; "Congratulations! You qualify for our credit card." &lt;&lt; endl;
    cout &lt;&lt; "The annual interest rate is 12%." &lt;&lt; endl;
}

void noQualify()
{
    cout &lt;&lt; "Sorry, you do not qualify for our credit card." &lt;&lt; endl;
    cout &lt;&lt; "You need at least 2 years at your current job and a salary of at least $17,000." &lt;&lt; endl;
}</pre></details>
<details class="lab"><summary>Q5. Prototype, header or call? <code>void showNum(double num)</code>, <code>void showNum(double);</code>, <code>showNum(45.67);</code></summary>
<p><code>void showNum(double num)</code> is the <b>header</b>; <code>void showNum(double);</code> is the <b>prototype</b> (semicolon, parameter name optional); <code>showNum(45.67);</code> is the <b>call</b>.</p></details>
<details class="lab"><summary>Q6–Q7. Definition and prototype of timesTen</summary>
<pre class="code">void timesTen(int number)      // Q6: definition
{
    cout &lt;&lt; number * 10 &lt;&lt; endl;
}

void timesTen(int);            // Q7: prototype</pre></details>
<details class="lab"><summary>Q8. Output of the showDouble loop (num from 0 to 9)</summary>
<p>Each call prints the value, a tab, and the value times 2:</p>
<pre class="code">0	0
1	2
2	4
3	6
4	8
5	10
6	12
7	14
8	16
9	18</pre></details>
<details class="lab"><summary>Q9. Output of func1(y, x) with x = 0 and y = 1.5</summary>
<pre class="code">0 1.5
1.5 0
0 10
0 1.5</pre>
<p>Line 2: a = 1.5 and b = 0 are copies of y and x. Line 3: func1 changes its copies. Line 4: x and y in main are unchanged, because they were <b>passed by value</b>.</p></details>
<details class="lab"><summary>Q10. Definition of showDollars</summary>
<pre class="code">void showDollars(double pay)   // needs #include &lt;iomanip&gt;
{
    cout &lt;&lt; fixed &lt;&lt; showpoint &lt;&lt; setprecision(2);
    cout &lt;&lt; "Your wages are RM" &lt;&lt; pay &lt;&lt; endl;
}</pre></details>
<details class="lab"><summary>Q11. How many return values may a function have?</summary>
<p><b>One.</b> A function can have several <code>return</code> statements, but each call sends back at most one value (a <code>void</code> function sends back none).</p></details>
<details class="lab"><summary>Q12–Q15. Headers for distance, days, getKey and lightYears</summary>
<pre class="code">double distance(double rate, double time)
int days(int years, int months, int weeks)
char getKey()
long lightYears(long miles)</pre></details>
<details class="lab"><summary>Q16. Coin toss</summary>
<pre class="code">#include &lt;iostream&gt;
#include &lt;cstdlib&gt;
#include &lt;ctime&gt;
using namespace std;

void coinToss()
{
    int side = rand() % 2 + 1;     // 1 or 2
    if (side == 1)
        cout &lt;&lt; "heads" &lt;&lt; endl;
    else
        cout &lt;&lt; "tails" &lt;&lt; endl;
}

int main()
{
    int times;
    srand(time(0));                // seed once, in main
    cout &lt;&lt; "How many times should the coin be tossed? ";
    cin &gt;&gt; times;
    for (int i = 0; i &lt; times; i++)
        coinToss();
    return 0;
}</pre>
<p>Call <code>srand</code> once in <code>main</code>, not inside <code>coinToss</code>: seeding again with the same time on every call can give the same result each time.</p></details>
<details class="lab"><summary>Q17. celsius function</summary>
<pre class="code">double celsius(double fahrenheit)
{
    return 5.0 / 9 * (fahrenheit - 32);   // 5 / 9 would be integer division = 0
}</pre>
<p>For the table, loop F from 0 to 20 in <code>main</code> and print <code>celsius(f)</code> next to each F.</p></details>
<details class="lab"><summary>Q18. Rectangle area with getLength, getWidth, getArea and displayData</summary>
<pre class="code">#include &lt;iostream&gt;
#include &lt;iomanip&gt;
using namespace std;

double getLength();
double getWidth();
double getArea(double, double);
void displayData(double, double, double);

int main()
{
    double length = getLength();
    double width = getWidth();
    double area = getArea(length, width);
    displayData(length, width, area);
    return 0;
}

double getLength()
{
    double length;
    cout &lt;&lt; "Enter the rectangle's length: ";
    cin &gt;&gt; length;
    return length;
}

double getWidth()
{
    double width;
    cout &lt;&lt; "Enter the rectangle's width: ";
    cin &gt;&gt; width;
    return width;
}

double getArea(double length, double width)
{
    return length * width;
}

void displayData(double length, double width, double area)
{
    cout &lt;&lt; fixed &lt;&lt; setprecision(2);
    cout &lt;&lt; "Length: " &lt;&lt; length &lt;&lt; endl;
    cout &lt;&lt; "Width: " &lt;&lt; width &lt;&lt; endl;
    cout &lt;&lt; "Area: " &lt;&lt; area &lt;&lt; endl;
}</pre></details>` },
    { h: 'Common mistakes', html: `
<ul>
<li>Calling a function before its prototype or definition: compiler error.</li>
<li>Forgetting the semicolon after a prototype, or adding one after a function header.</li>
<li>A prototype that does not match the header (different parameter types or return type).</li>
<li>Arguments in the wrong order: they are matched by position, not by name.</li>
<li>Expecting a pass-by-value parameter to change the caller's variable.</li>
<li>A value-returning function where some path has no <code>return</code>.</li>
<li>Writing <code>return</code> in a <code>void</code> function with a value, like <code>return 0;</code>.</li>
<li>Printing inside the function when the question asks you to <b>return</b> the value (CodeRunner checks the caller's output).</li>
</ul>
<div class="callout"><b>Practise:</b> 15 function-writing questions (10 practice and 5 from the lab) are in the <a href="#/progass/f:Week 9 functions">problem bank</a> (filter <b>Week 9 functions</b>). You write the function above <code>main</code>; the checker calls it with many values.</div>` },
  ],
},
{
  id: 'week10',
  week: 'Week 10',
  title: 'Functions II',
  test: ['Test 2', 'ProgrAss 2'],
  sections: [
    { h: 'Local and global variables', html: `
<p>A <b>local variable</b> is defined inside a function. It is <b>hidden</b> from the other functions, so two functions can each have their own variable with the same name.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

void anotherFunction()
{
    int num = 20;              // a different num, local to anotherFunction
    cout &lt;&lt; "In anotherFunction, num is " &lt;&lt; num &lt;&lt; endl;
}

int main()
{
    int num = 1;               // local to main
    cout &lt;&lt; "In main, num is " &lt;&lt; num &lt;&lt; endl;
    anotherFunction();
    cout &lt;&lt; "Back in main, num is still " &lt;&lt; num &lt;&lt; endl;
    return 0;
}</pre>
<p><b>Lifetime:</b> local variables and parameters are <b>created when the function starts</b> and <b>destroyed when it ends</b>, so their values are lost between calls.</p>
<p>A <b>global variable</b> is defined outside all functions. Its scope runs from its definition to the end of the file, so every function after it can use it. <b>Avoid global variables</b>: any function can change them, which makes bugs hard to find. Use <b>global constants</b> instead for values that never change.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

const double PI = 3.14159;           // global constant: safe to share
const int MAX_STUDENTS = 40;

double circleArea(double r) { return PI * r * r; }

int main()
{
    cout &lt;&lt; circleArea(2) &lt;&lt; " " &lt;&lt; MAX_STUDENTS &lt;&lt; endl;
    return 0;
}</pre>
<p><b>Initial values:</b> local variables are <b>not</b> set automatically (they hold garbage until you assign them). Global (non-constant) variables are set to 0 automatically (a <code>char</code> becomes the null character <code>'\\0'</code>).</p>` },
    { h: 'Static local variables', html: `
<p>A <code>static</code> local variable <b>keeps its value between calls</b>. It is created and initialised only the <b>first</b> time the function runs (0 by default).</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

void showLocal()
{
    int localNum = 5;              // re-created as 5 on every call
    cout &lt;&lt; "localNum is " &lt;&lt; localNum &lt;&lt; endl;
    localNum = 99;                 // lost when the function ends
}

void showStatic()
{
    static int statNum;            // 0 the first time, then kept
    cout &lt;&lt; "statNum is " &lt;&lt; statNum &lt;&lt; endl;
    statNum++;
}

int main()
{
    for (int i = 0; i &lt; 3; i++) {
        showLocal();
        showStatic();
    }
    return 0;
}</pre>
<p>Output: localNum is 5 every time, while statNum goes 0, 1, 2. If you write <code>static int statNum = 5;</code>, the <code>= 5</code> happens only once.</p>` },
    { h: 'Default arguments', html: `
<p>A <b>default argument</b> is passed automatically when the call leaves that argument out. It must be a constant, and it goes in the <b>prototype</b> (or in the header if there is no prototype).</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int getSum(int, int = 0, int = 0);     // defaults in the prototype

int main()
{
    cout &lt;&lt; getSum(5) &lt;&lt; endl;          // 5 + 0 + 0 = 5
    cout &lt;&lt; getSum(5, 2) &lt;&lt; endl;       // 5 + 2 + 0 = 7
    cout &lt;&lt; getSum(5, 2, 1) &lt;&lt; endl;    // 8
    return 0;
}

int getSum(int a, int b, int c)       // no defaults repeated here
{
    return a + b + c;
}</pre>
<table class="tbl"><tr><th>Rule</th><th>OK</th><th>Not allowed</th></tr>
<tr><td>Parameters without defaults come first</td><td><code>int getSum(int, int=0, int=0);</code></td><td><code>int getSum(int, int=0, int);</code></td></tr>
<tr><td>If you leave out an argument, leave out all after it</td><td><code>getSum(num1, num2);</code></td><td><code>getSum(num1, , num3);</code></td></tr></table>` },
    { h: 'Reference parameters (pass by reference)', html: `
<p>A <b>reference variable</b> is another name (an <b>alias</b>) for an existing variable, written with <code>&amp;</code>. A reference parameter lets the function work on the <b>caller's original variable</b>, not a copy, so it can change it, and can "return" more than one value.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

void doubleNum(int &amp;);                // &amp; in the prototype

int main()
{
    int value = 4;
    doubleNum(value);
    cout &lt;&lt; value &lt;&lt; endl;            // 8: the function changed it
    return 0;
}

void doubleNum(int &amp;refVar)           // &amp; in the header too
{
    refVar *= 2;
}</pre>
<ul><li>Every reference parameter needs its own <code>&amp;</code>, in <b>both</b> the prototype and the header. The space before or after <code>&amp;</code> does not matter.</li>
<li>The argument must be a <b>variable</b>, not a constant or an expression: <code>doubleNum(5)</code> and <code>doubleNum(x + 1)</code> do not compile.</li>
<li>Use it only when the function must change the argument or send back more than one value. Otherwise pass by value, or return one value.</li></ul>
<pre class="code">void getDimensions(int &amp;length, int &amp;width)   // sends back two values
{
    cout &lt;&lt; "Enter the length and width: ";
    cin &gt;&gt; length &gt;&gt; width;
}</pre>` },
    { h: 'Overloading functions', html: `
<p><b>Overloaded functions</b> have the <b>same name</b> but <b>different parameter lists</b> (a different number of parameters or different types). The compiler picks the version that matches the arguments.</p>
<pre class="code">void getDimensions(int);              // 1
void getDimensions(int, int);         // 2
void getDimensions(int, double);      // 3
void getDimensions(double, double);   // 4

int length, width;
double base, height;
getDimensions(length);                // calls 1
getDimensions(length, width);         // calls 2
getDimensions(length, height);        // calls 3
getDimensions(height, base);          // calls 4</pre>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int square(int n) { return n * n; }
double square(double n) { return n * n; }

int main()
{
    cout &lt;&lt; square(4) &lt;&lt; " " &lt;&lt; square(1.5) &lt;&lt; endl;   // 16 2.25
    return 0;
}</pre>
<p>A different <b>return type alone</b> is not enough: <code>int f(int)</code> and <code>double f(int)</code> cannot both exist.</p>` },
    { h: 'Common mistakes', html: `
<ul>
<li>Expecting a local variable to keep its value between calls. Make it <code>static</code>.</li>
<li>Using global variables to share data. Pass parameters instead; keep globals for constants.</li>
<li>Using a local variable before giving it a value (it holds garbage).</li>
<li>Putting the default values in both the prototype and the header (compiler error); put them in the prototype.</li>
<li>A parameter without a default after one with a default.</li>
<li>Forgetting <code>&amp;</code> in the prototype or the header, so the function changes only a copy.</li>
<li>Passing a constant or an expression to a reference parameter.</li>
<li>Overloading by return type only.</li>
</ul>
<div class="callout"><b>Practise:</b> 10 Week 10 questions (swap, default arguments, static counters, returning two values, overloading, global constants) are in the <a href="#/progass/f:Week 10 functions">problem bank</a> (filter <b>Week 10 functions</b>).</div>` },
  ],
},
{
  id: 'week11',
  week: 'Week 11',
  title: 'Arrays I',
  test: ['Test 2', 'ProgrAss 2'],
  sections: [
    { h: 'An array holds many values', html: `
<p>An <b>array</b> is one variable that stores <b>many values of the same type</b> in adjacent memory.</p>
<pre class="code">const int SIZE = 5;    // named constant as the size declarator
int tests[SIZE];       // 5 ints: tests[0] … tests[4]</pre>
<ul>
<li><code>int</code> is the element type, <code>tests</code> the name, <code>5</code> the <b>size declarator</b> (number of elements). It must be a constant integer above 0, so <code>int a[-1];</code>, <code>float m[4.5];</code> and <code>int size; string names[size];</code> are all errors.</li>
<li>Memory used = number of elements × bytes per element: <code>int tests[5]</code> with 4-byte ints uses 20 bytes.</li>
<li>Using a named constant (<code>SIZE</code>) makes the program easy to change later.</li>
</ul>` },
    { h: 'Accessing the elements', html: `
<p>Each element has a <b>subscript</b> starting at <b>0</b>. The last subscript is <b>size − 1</b>. An element works like a normal variable.</p>
<pre class="code">tests[0] = 79;
cin &gt;&gt; tests[1];
tests[4] = tests[0] + tests[1];

for (int i = 0; i &lt; SIZE; i++)   // a loop steps through every element
    cout &lt;&lt; tests[i] &lt;&lt; endl;</pre>
<p>The subscript can be any integer expression: <code>tests[i + 1]</code>. Watch prefix and postfix: <code>++values[0]</code> adds 1 to the element and shows the new value; <code>values[1]++</code> shows the old value, then adds 1; <code>values[++x]</code> changes <code>x</code> first and then uses it as the subscript.</p>` },
    { h: 'Initialising arrays', html: `
<pre class="code">int ages[10] = {5, 7, 9, 14, 15, 17, 18, 19, 21, 23};
char alpha[8] = {'J', 'B', 'L', 'A', '*', '$', 'H', 'M'};
int nums[5] = {1, 2, 3};          // partial: nums[3] and nums[4] are 0
int quizzes[] = {12, 17, 15, 11}; // implicit size: 4 elements</pre>
<ul>
<li>A <b>global</b> array starts with all 0s; a <b>local</b> array starts with garbage unless you initialise it.</li>
<li>Too many values (<code>int m[5] = {1, 2, 3, 4, 5, 6, 7};</code>) is an error.</li>
<li>You cannot skip values: <code>{2, , , 27}</code> is an error.</li>
<li><code>int blanks[];</code> is an error: give a size or an initialisation list.</li>
</ul>` },
    { h: 'No bounds checking', html: `
<p>C++ does <b>not</b> check that a subscript is valid. Writing <code>a[5]</code> in a 3-element array overwrites other memory: wrong values, a crash, or nothing visible (yet).</p>
<pre class="code">int a[3];
for (int i = 1; i &lt;= 3; i++)   // off-by-one: uses a[3], skips a[0]
    a[i] = 0;</pre>
<p>Use <code>i = 0</code> and <code>i &lt; SIZE</code> to stay inside the array.</p>` },
    { h: 'The range-based for loop', html: `
<pre class="code">int numbers[] = {3, 6, 9};
for (int val : numbers)        // val is a COPY of each element
    cout &lt;&lt; val &lt;&lt; endl;

for (int &amp;val : numbers)       // reference: changes the array
    cin &gt;&gt; val;</pre>
<p>It visits every element, so you do not need the size. Use a normal <code>for</code> loop when you need the <b>subscript</b> (e.g. "month 3"), only part of the array, or two arrays at once. <code>auto</code> also works: <code>for (auto &amp;val : numbers)</code>.</p>` },
    { h: 'Processing array contents', html: `
<pre class="code">// copy: newTests = tests; does NOT work; copy element by element
for (int i = 0; i &lt; SIZE; i++)
    newTests[i] = tests[i];

// sum and average
double total = 0;
for (int i = 0; i &lt; SIZE; i++)
    total += tests[i];
double average = total / SIZE;

// highest (lowest is the same with &lt;)
int highest = tests[0];        // start from the first element, not 0
for (int i = 1; i &lt; SIZE; i++)
    if (tests[i] &gt; highest)
        highest = tests[i];</pre>
<ul>
<li><b>Printing:</b> <code>cout &lt;&lt; tests;</code> prints an address; print element by element. (A <code>char</code> array holding a string can be printed by name.)</li>
<li><b>Comparing:</b> <code>a == b</code> compares addresses; compare element by element.</li>
<li><b>Partially filled array:</b> make it big enough for the most data and keep a <code>count</code> of how many elements are used.</li>
</ul>` },
    { h: 'Parallel arrays', html: `
<p><b>Parallel arrays</b> are two or more arrays whose elements with the <b>same subscript</b> belong together.</p>
<pre class="code">string name[5] = {"mild", "medium", "sweet", "hot", "zesty"};
int sold[5];
for (int i = 0; i &lt; 5; i++)
{
    cout &lt;&lt; "Jars of " &lt;&lt; name[i] &lt;&lt; " sold: ";
    cin &gt;&gt; sold[i];
    while (sold[i] &lt; 0)       // input validation
    {
        cout &lt;&lt; "Cannot be negative. Again: ";
        cin &gt;&gt; sold[i];
    }
}</pre>
<p>The highest seller is <code>name[best]</code>, where <code>best</code> is the subscript of the largest value in <code>sold</code>.</p>` },
    { h: 'Arrays as function arguments', html: `
<pre class="code">double avgArray(const int arr[], int size);   // prototype

double avgArray(const int arr[], int size)    // header: empty []
{
    double total = 0;
    for (int i = 0; i &lt; size; i++)
        total += arr[i];
    return total / size;
}

cout &lt;&lt; avgArray(userNums, SIZE);           // call: just the name</pre>
<ul>
<li>The function receives the <b>address</b> of the first element, not a copy. So arrays are <b>not</b> passed by value: changes inside the function change the caller's array (like a reference).</li>
<li>Pass the size as a separate argument; the function cannot find it.</li>
<li>Use <code>const</code> when the function must not change the array.</li>
</ul>` },
    { h: 'Common mistakes', html: `
<ul>
<li>Using subscript <code>size</code> (one past the end), or starting at 1.</li>
<li>Assigning or comparing whole arrays with <code>=</code> or <code>==</code>.</li>
<li>Starting the highest/lowest at 0 instead of the first element (fails for all-negative data).</li>
<li>Using a variable as the size declarator.</li>
<li>Forgetting the size parameter when passing an array.</li>
<li>Forgetting <code>&amp;</code> in a range-based loop that should change the array.</li>
</ul>
<div class="callout"><b>Practise:</b> 10 Week 11 write-a-function questions (average, min/max, search, reverse, parallel arrays, second largest even) are in <a href="#/progass/f:Week 11 arrays">ProgrAss practice → Week 11 arrays</a>, checked by g++.</div>` },
  ],
},
{
  id: 'week12',
  week: 'Week 12',
  title: 'Arrays II (2D arrays)',
  test: ['Test 2', 'ProgrAss 2'],
  sections: [
    { h: 'Two-dimensional arrays', html: `
<p>A <b>2D array</b> is like a table: <b>rows</b> and <b>columns</b>. It needs two size declarators and two subscripts.</p>
<pre class="code">const int ROWS = 4, COLS = 3;
int exams[ROWS][COLS];      // 4 rows × 3 columns = 12 ints

exams[2][1] = 86;           // row 2, column 1
cout &lt;&lt; exams[0][2];</pre>
<p>Use <b>nested loops</b>: the outer loop goes through the rows, the inner loop through the columns of that row.</p>
<pre class="code">for (int r = 0; r &lt; ROWS; r++)
{
    for (int c = 0; c &lt; COLS; c++)
        cout &lt;&lt; setw(5) &lt;&lt; exams[r][c];
    cout &lt;&lt; endl;
}</pre>` },
    { h: 'Initialising a 2D array', html: `
<p>Initialise <b>row by row</b>; inner braces make it clear and are needed when a row is only partly filled.</p>
<pre class="code">int exams[2][2] = { {84, 78},
                    {92, 97} };
int table[3][2] = { {1}, {3, 4}, {5} };   // missing values are 0</pre>` },
    { h: '2D arrays as function arguments', html: `
<p>The number of <b>columns must be given</b> in the parameter; the rows can be empty. Pass the number of rows as another argument.</p>
<pre class="code">const int COLS = 4;
void showArray(const int arr[][COLS], int rows);   // prototype

void showArray(const int arr[][COLS], int rows)
{
    for (int r = 0; r &lt; rows; r++)
    {
        for (int c = 0; c &lt; COLS; c++)
            cout &lt;&lt; setw(4) &lt;&lt; arr[r][c] &lt;&lt; " ";
        cout &lt;&lt; endl;
    }
}

showArray(table, 3);    // call with the array name</pre>` },
    { h: 'Summing all elements, rows and columns', html: `
<pre class="code">// all elements
int total = 0;
for (int r = 0; r &lt; NUM_ROWS; r++)
    for (int c = 0; c &lt; NUM_COLS; c++)
        total += numbers[r][c];

// each row (one student's average)
for (int r = 0; r &lt; NUM_STUDENTS; r++)
{
    double sum = 0;                         // reset for every row
    for (int c = 0; c &lt; NUM_SCORES; c++)
        sum += scores[r][c];
    cout &lt;&lt; "Student " &lt;&lt; r + 1 &lt;&lt; ": " &lt;&lt; sum / NUM_SCORES &lt;&lt; endl;
}

// each column (the class average of one test): swap the loops
for (int c = 0; c &lt; NUM_SCORES; c++)
{
    double sum = 0;
    for (int r = 0; r &lt; NUM_STUDENTS; r++)
        sum += scores[r][c];
    cout &lt;&lt; "Test " &lt;&lt; c + 1 &lt;&lt; ": " &lt;&lt; sum / NUM_STUDENTS &lt;&lt; endl;
}</pre>
<p>The rule: the loop on the <b>outside</b> is the thing you report once per line (a row total → rows outside; a column total → columns outside). Reset the sum inside the outer loop.</p>` },
    { h: 'Common mistakes', html: `
<ul>
<li>Writing <code>a[r, c]</code> instead of <code>a[r][c]</code>.</li>
<li>Leaving out the column size in a function parameter: <code>int a[][]</code> is an error.</li>
<li>Mixing up rows and columns in the loop limits.</li>
<li>Forgetting to reset the row/column sum inside the outer loop.</li>
</ul>
<div class="callout"><b>Practise:</b> 6 Week 12 questions on 2D arrays (sum, row averages, column totals, largest element, diagonals, printing a table) are in <a href="#/progass/f:Week 12 2D arrays">ProgrAss practice → Week 12 2D arrays</a>.</div>` },
  ],
},
{
  id: 'arrays-fn',
  week: 'ProgrAss 2',
  title: 'Arrays + functions and array[][]',
  test: ['Test 2', 'ProgrAss 2'],
  sections: [
    { h: 'The ProgrAss 2 question style', html: `
<p>In ProgrAss 2, arrays and functions come <b>together</b>. The lecturer gives you the <b>prototypes</b>, a <b>size constant</b> and the whole of <code>main</code>. You write only the <b>function definitions</b>. Each test changes the values in the array.</p>
<pre class="code">#include &lt;iostream&gt;
#include &lt;cmath&gt;
using namespace std;

double calcAve(double []);
double calcStdev(double, double []);

const int NUMSTUDENTS = 10;

int main() {
    double height[NUMSTUDENTS] = {100.5, 121.6, 130.7, 99.8, 76.3,
                                  103.7, 98.8, 78.7, 64.5, 100.9};
    double average = calcAve(height);
    double stdev = calcStdev(average, height);
    cout &lt;&lt; "The average height is " &lt;&lt; average &lt;&lt; "cm while the standard deviation is "
         &lt;&lt; stdev &lt;&lt; "cm." &lt;&lt; endl;
    return 0;
}

// ↓ YOUR ANSWER: only these two definitions (explained in the next section)
double calcAve(double height[])
{
    double total = 0.0;
    for (int i = 0; i &lt; NUMSTUDENTS; i++)
        total += height[i];
    return total / NUMSTUDENTS;
}

double calcStdev(double average, double height[])
{
    double total = 0.0;
    for (int i = 0; i &lt; NUMSTUDENTS; i++)
        total += (height[i] - average) * (height[i] - average);
    return sqrt(total / NUMSTUDENTS);
}</pre>
<p>Steps: (1) read each prototype: the return type, the parameter types and their order; (2) see how <code>main</code> calls it; (3) write a definition with the <b>same</b> types and order and give the parameters names.</p>` },
    { h: 'Worked example: average and standard deviation', html: `
<pre class="formula">SD = sqrt( Σ (x − μ)² / N )      μ = average, N = number of values</pre>
<pre class="code">double calcAve(double height[])
{
    double total = 0.0;
    for (int i = 0; i &lt; NUMSTUDENTS; i++)
        total += height[i];
    return total / NUMSTUDENTS;
}

double calcStdev(double average, double height[])
{
    double total = 0.0;
    for (int i = 0; i &lt; NUMSTUDENTS; i++)
        total += (height[i] - average) * (height[i] - average);   // (x − μ)²
    return sqrt(total / NUMSTUDENTS);                              // needs &lt;cmath&gt;
}</pre>
<ul>
<li>The prototype has no size parameter, so the loop uses the global constant <code>NUMSTUDENTS</code>.</li>
<li>The order of parameters follows the prototype: <code>(double, double [])</code> means the average first, then the array.</li>
<li><code>total</code> is a <code>double</code> and starts at <code>0.0</code>. Reset it in every function.</li>
<li>Do not change the formula: divide by N (not N − 1) because that is what the question gives.</li>
</ul>` },
    { h: 'Passing a 1D array to a function', html: `
<table class="mini"><tr><th>Where</th><th>How to write it</th></tr>
<tr><td>Prototype</td><td><code>int countAbove(const int [], int, int);</code></td></tr>
<tr><td>Definition</td><td><code>int countAbove(const int arr[], int size, int limit) { … }</code></td></tr>
<tr><td>Call</td><td><code>countAbove(marks, SIZE, 50)</code> (only the name, no <code>[]</code>)</td></tr>
</table>
<ul>
<li>The array is <b>not copied</b>. The function works on the same array, so if it changes <code>arr[i]</code>, <code>main</code> sees the change.</li>
<li>Write <code>const</code> when the function only reads the array (print, sum, search). Leave it out when the function must change it (sort, reverse, fill).</li>
<li>The function does not know the array size. Pass it as a parameter, or use the global constant.</li>
</ul>` },
    { h: 'Three ways to give results back', html: `
<pre class="code">// 1. return ONE value
double average(const int a[], int n);

// 2. reference parameters for TWO or more values
void findMinMax(const int a[], int n, int &amp;lo, int &amp;hi);

// 3. fill another array (arrays are never copied, so no &amp; is needed)
void rowTotals(const int a[][COLS], int rows, int total[]);</pre>
<p>A function cannot return an array. Use way 3 instead.</p>` },
    { h: 'array[][] as a parameter', html: `
<p>For a 2D array, the parameter must give the <b>number of columns</b>. The rows can be left empty, and the number of rows is passed as another argument.</p>
<pre class="code">const int ROWS = 3, COLS = 4;          // must come BEFORE the prototype

int total(const int [][COLS], int);   // prototype

int total(const int a[][COLS], int rows)
{
    int sum = 0;
    for (int r = 0; r &lt; rows; r++)
        for (int c = 0; c &lt; COLS; c++)
            sum += a[r][c];
    return sum;
}

// call:  total(sales, ROWS)</pre>
<p>Why the columns? The array is stored row after row in memory, so to find <code>a[r][c]</code> the computer needs to know how long one row is: position = r × COLS + c.</p>` },
    { h: 'Five 2D patterns to know', html: `
<pre class="code">// one row r (row fixed, column changes)
for (int c = 0; c &lt; COLS; c++) sum += a[r][c];

// one column c (column fixed, row changes)
for (int r = 0; r &lt; rows; r++) sum += a[r][c];

// main diagonal of a square array: a[0][0], a[1][1], ...
for (int i = 0; i &lt; n; i++) sum += a[i][i];

// other diagonal: top-right to bottom-left
for (int i = 0; i &lt; n; i++) sum += a[i][n - 1 - i];

// position of the largest element
int br = 0, bc = 0;
for (int r = 0; r &lt; rows; r++)
    for (int c = 0; c &lt; COLS; c++)
        if (a[r][c] &gt; a[br][bc]) { br = r; bc = c; }</pre>
<p>To report <b>every</b> row (or every column), put the one-row loop inside an outer loop and <b>reset the sum</b> at the start of the outer loop.</p>` },
    { h: 'Checklist before you submit', html: `
<ul>
<li>The definition header matches the prototype: same return type, same parameter types in the same order.</li>
<li>Calls use the array name only: <code>calcAve(height)</code>, not <code>calcAve(height[])</code> or <code>calcAve(height[10])</code>.</li>
<li>Loops run from <code>0</code> to <code>size - 1</code>: use <code>i &lt; size</code>, never <code>i &lt;= size</code>.</li>
<li>Max/min start from the first element, not from 0.</li>
<li>Averages: make sure one side is a <code>double</code>, or you get integer division.</li>
<li>2D parameter: <code>[][COLS]</code>, never <code>[][]</code>.</li>
<li>Do not print anything that <code>main</code> already prints. Match spaces and full stops exactly.</li>
</ul>
<div class="callout"><b>Practise:</b> the <a href="#/generator">question generator</a> now has an <b>Arrays</b> topic with 6 types in this style (statistics, search, change an array, parallel arrays, sorting + median and 2D array functions). Every question is new and checked by g++. There are also 16 fixed questions in <a href="#/progass/f:Arrays">ProgrAss practice → Arrays</a>.</div>` },
  ],
},
{
  id: 'pointers',
  week: 'Weeks 10, 12, 14',
  title: 'Pointers',
  test: ['Test 2'],
  sections: [
    { h: 'Addresses and pointer variables', html: `
<p>Every variable is stored at a unique <b>address</b> in memory. The <b>address operator</b> <code>&amp;</code> gives it (printed in hexadecimal).</p>
<p>A <b>pointer</b> is a variable that holds an address: it "points" to the data. <code>int *intptr;</code> reads as "intptr can hold the address of an int". The spacing does not matter: <code>int* p</code>, <code>int *p</code> and <code>int * p</code> are the same.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main()
{
    int num = 25;
    int *intptr = nullptr;   // C++11: nullptr means "points nowhere" (address 0)
    intptr = &amp;num;           // &amp; = "address of"

    cout &lt;&lt; "num    = " &lt;&lt; num &lt;&lt; endl;
    cout &lt;&lt; "*intptr = " &lt;&lt; *intptr &lt;&lt; endl;   // * = "the thing it points to"
    *intptr = 100;                               // changes num!
    cout &lt;&lt; "num is now " &lt;&lt; num &lt;&lt; endl;
    return 0;
}</pre>
<table class="mini"><tr><th>Write</th><th>Means</th></tr>
<tr><td><code>&amp;num</code></td><td>the address of num</td></tr>
<tr><td><code>int *p</code> (in a definition)</td><td>p is a pointer to an int</td></tr>
<tr><td><code>*p</code> (in a statement)</td><td>the int that p points to (<b>indirection</b> / dereference)</td></tr>
<tr><td><code>p</code> alone</td><td>the address stored in p (cout prints it in hex)</td></tr></table>
<p>You already used things like pointers: an <b>array argument</b> passes the array's address, and a <b>reference parameter</b> stores the variable's address automatically. Pointers are lower level: you must get the address and use it correctly yourself.</p>` },
    { h: 'Arrays and pointers', html: `
<p>An <b>array name is the starting address</b> of the array, so it can be used like a constant pointer, and a pointer can be used like an array name.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main()
{
    int vals[] = {4, 7, 11};
    int *valptr = vals;              // no &amp; needed: vals is already an address

    cout &lt;&lt; *vals &lt;&lt; endl;           // 4
    cout &lt;&lt; valptr[1] &lt;&lt; endl;       // 7
    cout &lt;&lt; *(valptr + 2) &lt;&lt; endl;   // 11  (the brackets are needed)
    cout &lt;&lt; *valptr + 2 &lt;&lt; endl;     // 6   (4 + 2, not the third element!)
    return 0;
}</pre>
<p><b>vals[i] is the same as *(vals + i).</b> There are four ways to reach an element: <code>vals[2]</code>, <code>valptr[2]</code>, <code>*(vals + 2)</code>, <code>*(valptr + 2)</code>. There is <b>no bounds checking</b> either way.</p>` },
    { h: 'Pointer arithmetic', html: `
<p><code>valptr + 1</code> does not add 1 byte: it adds <b>1 × the size of an int</b>, so it points at the next element. With 4-byte ints, a pointer holding 0x6ffe14 after <code>ptr += 10;</code> holds 0x6ffe14 + 40 = <b>0x6ffe3c</b>.</p>
<table class="mini"><tr><th>Allowed</th><th>Example (int vals[] = {4, 7, 11}; int *p = vals;)</th></tr>
<tr><td><code>++</code>, <code>--</code></td><td><code>p++;</code> now points at 7</td></tr>
<tr><td>pointer <code>+</code> / <code>-</code> int</td><td><code>*(p + 2)</code> is 11</td></tr>
<tr><td><code>+=</code>, <code>-=</code> an int</td><td><code>p += 2;</code> points at 11</td></tr>
<tr><td>pointer − pointer</td><td><code>p - vals</code> = number of ints between them</td></tr></table>
<p><b>Not allowed:</b> <code>p *= 4</code>, <code>p /= 2</code> (no multiplying or dividing pointers), adding two pointers.</p>
<pre class="code">// walk an array with a pointer instead of a subscript
for (int *p = vals; p &lt; vals + 3; p++)
    cout &lt;&lt; *p &lt;&lt; " ";</pre>` },
    { h: 'Initialising and comparing pointers', html: `
<pre class="code">int num, *numptr = &amp;num;      // OK: num is defined first
int val[3], *valptr = val;    // OK: array name is an address
double cost;
int *ptr = &amp;cost;             // ERROR: an int pointer cannot hold a double's address
int *iptr = &amp;ivar;  int ivar; // ERROR: ivar is not defined yet</pre>
<p>Start pointers at <code>nullptr</code> if there is no address yet. <code>if (!ptr)</code> tests for a null pointer.</p>
<p>Comparing: <code>ptr1 == ptr2</code> compares the <b>addresses</b> (same place?); <code>*ptr1 == *ptr2</code> compares the <b>values</b> they point to. Relational operators (<code>&lt;</code>, <code>&gt;=</code>) work on addresses too, e.g. inside one array.</p>` },
    { h: 'Pointers as function parameters', html: `
<p>A pointer parameter lets a function <b>change the caller's variable</b>, like a reference parameter. Three things are needed:</p>
<ol><li><code>*</code> on the parameter in the prototype and the header: <code>void getNum(int *ptr);</code></li>
<li><code>*</code> in the body to reach the value: <code>cin &gt;&gt; *ptr;</code></li>
<li>an <b>address</b> as the argument: <code>getNum(&amp;num);</code></li></ol>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

void swapPtr(int *x, int *y)     // pointer version
{
    int temp = *x;
    *x = *y;
    *y = temp;
}

void swapRef(int &amp;x, int &amp;y)     // reference version: same job
{
    int temp = x;
    x = y;
    y = temp;
}

int main()
{
    int num1 = 2, num2 = -3;
    swapPtr(&amp;num1, &amp;num2);         // pass addresses
    cout &lt;&lt; num1 &lt;&lt; " " &lt;&lt; num2 &lt;&lt; endl;   // -3 2
    swapRef(num1, num2);           // pass the variables
    cout &lt;&lt; num1 &lt;&lt; " " &lt;&lt; num2 &lt;&lt; endl;   // 2 -3
    return 0;
}</pre>
<p>An array parameter can be written either way: <code>int arr[]</code> and <code>int *arr</code> mean the same in a parameter list. Add <code>const</code> (<code>const int *arr</code>) when the function must not change the values.</p>` },
    { h: 'Dynamic memory: new and delete', html: `
<p><code>new</code> allocates memory <b>while the program runs</b> and returns its address. This lets the user choose the array size.</p>
<pre class="code">#include &lt;iostream&gt;
using namespace std;

int main()
{
    int n;
    cout &lt;&lt; "How many scores? ";
    cin &gt;&gt; n;

    int *scores = new int[n];          // dynamic array of n ints
    for (int i = 0; i &lt; n; i++)
        *(scores + i) = (i + 1) * 10;  // or scores[i]

    for (int i = 0; i &lt; n; i++)
        cout &lt;&lt; scores[i] &lt;&lt; " ";
    cout &lt;&lt; endl;

    delete [] scores;                  // [] because it was an array
    scores = nullptr;                  // good habit: delete on nullptr does nothing
    return 0;
}</pre>
<ul><li>One value: <code>double *d = new double;</code> … <code>delete d;</code></li>
<li>An array: <code>new int[n]</code> … <code>delete [] p;</code></li>
<li>Only <code>delete</code> memory that came from <code>new</code>. If there is not enough memory, the program stops.</li>
<li>A function may <b>return a pointer</b> to memory it made with <code>new</code> (Lab Q12), but never the address of its own local variable: that variable is gone when the function ends.</li></ul>` },
    { h: 'Common mistakes and exam traps', html: `
<ul>
<li><code>*valptr + 1</code> is the value plus 1; <code>*(valptr + 1)</code> is the next element.</li>
<li>Calling <code>getNum(num)</code> when the parameter is <code>int *</code>: you must pass <code>&amp;num</code>.</li>
<li>Using <code>*p</code> before p points anywhere (or when it is <code>nullptr</code>): crash or garbage.</li>
<li>Forgetting <code>delete []</code> (memory leak), or using <code>delete</code> without <code>[]</code> on an array.</li>
<li>Mixing types: an <code>int *</code> cannot hold the address of a <code>float</code>.</li>
<li>Trace questions: follow which variable the pointer points to <b>at that moment</b>. Example: <code>x = 50, y = 60, z = 70; ptr = &amp;x; *ptr *= 10; ptr = &amp;y; *ptr *= 5; ptr = &amp;z; *ptr *= 2;</code> → <b>500 300 140</b>.</li>
</ul>
<div class="callout"><b>Practise:</b> 10 pointer questions (triple, swap, the Lab Q11 rewrite, pointer notation, two results through pointers, returning a pointer, two-pointer reverse, new/delete, sorting and drop-the-lowest from Lab Q13–14) are in <a href="#/progass/f:Pointers">ProgrAss practice → Pointers</a>, checked by g++.</div>` },
  ],
},
];
