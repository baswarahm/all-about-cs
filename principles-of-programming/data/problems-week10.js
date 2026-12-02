// Week 10 problems: Functions II (set 'week10'): reference parameters, static locals, default arguments,
// overloading and global constants. CodeRunner "write a function" style: your function(s) go above main;
// each test is a few lines of main that call them. Expected outputs (bottom) come from g++ 13.
(function () {
  function T(mainBody) {
    return '#include <iostream>\n#include <iomanip>\n#include <cmath>\n#include <string>\nusing namespace std;\n\n' +
      '//type in your answer in the answer box: your function(s) go here, above main\n{{ANSWER}}\n\n' +
      'int main() {\n' + (mainBody || '{{VARS}}') + '\n    return 0;\n}';
  }
  function F(p) { p.set = 'week10'; p.topic = 'Functions (Week 10)'; p.template = p.template || T(); return p; }
  function c(lines) { return { vars: lines.split('\n').map(function (l) { return '    ' + l; }).join('\n') }; }
  function hide(list) { return list.map(function (t, i) { t.hidden = i >= 2; return t; }); }

  window.PROBLEMS.push(
F({
  id: 'w10-swap', title: 'void swapValues(int &a, int &b)', level: 1,
  desc: `<p>Write <code>swapValues</code>, which swaps the values of its two <code>int</code> arguments. Use <b>reference parameters</b> so the caller's variables change.</p>
<pre class="formula">int x = 3, y = 8;  swapValues(x, y);   →   x is 8, y is 3</pre>`,
  tests: hide([c('int x = 3, y = 8;\nswapValues(x, y);\ncout << x << " " << y << endl;'), c('int a = -5, b = 5;\nswapValues(a, b);\nswapValues(a, b);\ncout << a << " " << b << endl;'),
    c('int p = 7, q = 7;\nswapValues(p, q);\ncout << p << " " << q << endl;'), c('int m = 0, n = 100;\nswapValues(m, n);\ncout << m << " " << n << endl;'),
    c('int v[3] = {1, 2, 3};\nswapValues(v[0], v[2]);\ncout << v[0] << v[1] << v[2] << endl;')]),
  solution: `void swapValues(int &a, int &b)
{
    int temp = a;
    a = b;
    b = temp;
}`,
}),
F({
  id: 'w10-getsum-default', title: 'Default arguments: int getSum(int a, int b = 0, int c = 0)', level: 1,
  desc: `<p>Write <code>getSum</code>, which returns the sum of up to three integers. The second and third parameters have the <b>default argument</b> 0, so it can be called with 1, 2 or 3 arguments.</p>
<pre class="formula">getSum(5) → 5      getSum(5, 2) → 7      getSum(5, 2, 1) → 8</pre>`,
  tests: hide([c('cout << getSum(5) << endl;'), c('cout << getSum(5, 2) << " " << getSum(5, 2, 1) << endl;'), c('cout << getSum(-3, 3) << endl;'),
    c('cout << getSum(0) + getSum(1, 1) + getSum(1, 1, 1) << endl;'), c('cout << getSum(100, -50, -50) << endl;')]),
  solution: `int getSum(int a, int b = 0, int c = 0)
{
    return a + b + c;
}`,
}),
F({
  id: 'w10-static-ticket', title: 'Static local: int nextTicket()', level: 2,
  desc: `<p>Write <code>nextTicket</code> with no parameters. The first call returns <b>101</b>, the next 102, then 103, and so on. Use a <b>static local variable</b>, so its value is kept between calls (no global variables).</p>
<pre class="formula">nextTicket() → 101, nextTicket() → 102, nextTicket() → 103</pre>`,
  tests: hide([c('cout << nextTicket() << endl;'), c('cout << nextTicket() << " ";\ncout << nextTicket() << " ";\ncout << nextTicket() << endl;'),
    c('for (int i = 0; i < 5; i++)\n    nextTicket();\ncout << nextTicket() << endl;'), c('int a = nextTicket();\nint b = nextTicket();\ncout << b - a << endl;')]),
  solution: `int nextTicket()
{
    static int number = 100;   // created and set to 100 only once
    number++;
    return number;
}`,
}),
F({
  id: 'w10-minmax-ref', title: 'Return two values: void minMax(int a, int b, int c, int &smallest, int &largest)', level: 2,
  desc: `<p>A function can only <code>return</code> one value, but reference parameters let it send back more. Write <code>minMax</code>: it puts the smallest of <code>a</code>, <code>b</code>, <code>c</code> into <code>smallest</code> and the largest into <code>largest</code>.</p>
<pre class="formula">minMax(4, 9, 2, lo, hi);   →   lo is 2, hi is 9</pre>`,
  tests: hide([c('int lo, hi;\nminMax(4, 9, 2, lo, hi);\ncout << lo << " " << hi << endl;'), c('int lo, hi;\nminMax(-1, -5, -3, lo, hi);\ncout << lo << " " << hi << endl;'),
    c('int lo, hi;\nminMax(7, 7, 7, lo, hi);\ncout << lo << " " << hi << endl;'), c('int lo, hi;\nminMax(1, 2, 3, lo, hi);\ncout << lo << " " << hi << endl;'),
    c('int lo, hi;\nminMax(3, 2, 1, lo, hi);\ncout << lo << " " << hi << endl;'), c('int lo = 0, hi = 0;\nminMax(100, -100, 0, lo, hi);\ncout << hi - lo << endl;')]),
  solution: `void minMax(int a, int b, int c, int &smallest, int &largest)
{
    smallest = a;
    largest = a;
    if (b < smallest) smallest = b;
    if (c < smallest) smallest = c;
    if (b > largest) largest = b;
    if (c > largest) largest = c;
}`,
}),
F({
  id: 'w10-split-time', title: 'void splitTime(int total, int &hours, int &minutes, int &seconds)', level: 2,
  desc: `<p>Write <code>splitTime</code>, which splits a number of seconds into hours, minutes and seconds, using reference parameters.</p>
<pre class="formula">splitTime(3725, h, m, s);   →   1 h 2 min 5 s</pre>`,
  tests: hide([c('int h, m, s;\nsplitTime(3725, h, m, s);\ncout << h << " h " << m << " min " << s << " s" << endl;'), c('int h, m, s;\nsplitTime(59, h, m, s);\ncout << h << " h " << m << " min " << s << " s" << endl;'),
    c('int h, m, s;\nsplitTime(0, h, m, s);\ncout << h << " h " << m << " min " << s << " s" << endl;'), c('int h, m, s;\nsplitTime(86399, h, m, s);\ncout << h << " h " << m << " min " << s << " s" << endl;'),
    c('int h, m, s;\nsplitTime(7200, h, m, s);\ncout << h << " h " << m << " min " << s << " s" << endl;')]),
  solution: `void splitTime(int total, int &hours, int &minutes, int &seconds)
{
    hours = total / 3600;
    minutes = total % 3600 / 60;
    seconds = total % 60;
}`,
}),
F({
  id: 'w10-value-vs-ref', title: 'By value vs by reference: doubleByValue and doubleByRef', level: 2,
  desc: `<p>Write two functions that double an <code>int</code>:</p>
<ul><li><code>void doubleByValue(int x)</code>: doubles its <b>copy</b> and prints <code>inside: </code> and the new value.</li>
<li><code>void doubleByRef(int &x)</code>: doubles the <b>caller's variable</b> and prints <code>inside: </code> and the new value.</li></ul>
<p>The test code prints the variable after each call, so you see the difference.</p>`,
  tests: hide([c('int n = 5;\ndoubleByValue(n);\ncout << "after by value: " << n << endl;\ndoubleByRef(n);\ncout << "after by reference: " << n << endl;'),
    c('int n = -2;\ndoubleByRef(n);\ndoubleByRef(n);\ncout << n << endl;'), c('int n = 7;\ndoubleByValue(n);\ndoubleByValue(n);\ncout << n << endl;'),
    c('int n = 1;\nfor (int i = 0; i < 4; i++)\n    doubleByRef(n);\ncout << n << endl;')]),
  solution: `void doubleByValue(int x)
{
    x = x * 2;
    cout << "inside: " << x << endl;
}

void doubleByRef(int &x)
{
    x = x * 2;
    cout << "inside: " << x << endl;
}`,
}),
F({
  id: 'w10-overload-area', title: 'Overloading: double area(…) for a circle and a rectangle', level: 2,
  desc: `<p>Write two <b>overloaded</b> functions with the same name <code>area</code>:</p>
<ul><li><code>double area(double radius)</code>: 3.14159 × radius × radius</li>
<li><code>double area(double length, double width)</code>: length × width</li></ul>
<p>The compiler picks the version from the number of arguments. The test code prints with 2 decimal places.</p>`,
  tests: hide([c('cout << fixed << setprecision(2) << area(2.0) << endl;'), c('cout << fixed << setprecision(2) << area(3.0, 4.5) << endl;'),
    c('cout << fixed << setprecision(2) << area(1.0) + area(1.0, 1.0) << endl;'), c('cout << fixed << setprecision(2) << area(0.5) << " " << area(10.0, 0.1) << endl;'),
    c('cout << fixed << setprecision(2) << area(10.0) << endl;')]),
  solution: `double area(double radius)
{
    return 3.14159 * radius * radius;
}

double area(double length, double width)
{
    return length * width;
}`,
}),
F({
  id: 'w10-overload-max', title: 'Overloading by type: maxOf for int, double and char', level: 2,
  desc: `<p>Write three overloaded functions named <code>maxOf</code> that return the larger of two values: one for <code>int</code>, one for <code>double</code> and one for <code>char</code>.</p>
<pre class="formula">maxOf(3, 9) → 9      maxOf(2.5, 1.5) → 2.5      maxOf('a', 'z') → z</pre>`,
  tests: hide([c('cout << maxOf(3, 9) << endl;'), c('cout << maxOf(2.5, 1.5) << " " << maxOf(\'a\', \'z\') << endl;'), c('cout << maxOf(-4, -9) << endl;'),
    c('cout << maxOf(\'Q\', \'B\') << endl;'), c('cout << maxOf(0.1, 0.25) << endl;'), c('cout << maxOf(maxOf(1, 7), 4) << endl;')]),
  solution: `int maxOf(int a, int b)
{
    return a > b ? a : b;
}

double maxOf(double a, double b)
{
    return a > b ? a : b;
}

char maxOf(char a, char b)
{
    return a > b ? a : b;
}`,
}),
F({
  id: 'w10-global-const', title: 'Global constant: TAX_RATE and priceWithTax', level: 1,
  desc: `<p>Declare a <b>global constant</b> <code>TAX_RATE</code> equal to <code>0.06</code> (6%), and write <code>double priceWithTax(double price)</code> that returns the price plus the tax. The test code uses both.</p>
<pre class="formula">priceWithTax(100) → 106.00</pre>`,
  tests: hide([c('cout << fixed << setprecision(2) << priceWithTax(100) << endl;'), c('cout << fixed << setprecision(2) << TAX_RATE * 100 << "%" << endl;'),
    c('cout << fixed << setprecision(2) << priceWithTax(0) << endl;'), c('cout << fixed << setprecision(2) << priceWithTax(19.99) << endl;'),
    c('double total = priceWithTax(10) + priceWithTax(20);\ncout << fixed << setprecision(2) << total << endl;')]),
  solution: `const double TAX_RATE = 0.06;   // global constant: visible to every function below

double priceWithTax(double price)
{
    return price + price * TAX_RATE;
}`,
}),
F({
  id: 'w10-running-average', title: 'Static locals: double addScore(double score)', level: 3,
  desc: `<p>Write <code>addScore</code>. Each call adds one score and <b>returns the average of all the scores added so far</b>. Keep the total and the count in <b>static local variables</b>.</p>
<pre class="formula">addScore(80) → 80     addScore(90) → 85     addScore(70) → 80</pre>`,
  tests: hide([c('cout << addScore(80) << endl;\ncout << addScore(90) << endl;\ncout << addScore(70) << endl;'), c('cout << fixed << setprecision(2) << addScore(1) << " " << addScore(2) << endl;'),
    c('double a = 0;\nfor (int i = 1; i <= 10; i++)\n    a = addScore(i);\ncout << a << endl;'), c('addScore(100);\naddScore(0);\ncout << addScore(50) << endl;')]),
  solution: `double addScore(double score)
{
    static double total = 0;
    static int count = 0;
    total += score;
    count++;
    return total / count;
}`,
})
  );

  var EXP = {
    "w10-swap": ["8 3\n","-5 5\n","7 7\n","100 0\n","321\n"],
    "w10-getsum-default": ["5\n","7 8\n","0\n","5\n","0\n"],
    "w10-static-ticket": ["101\n","101 102 103\n","106\n","1\n"],
    "w10-minmax-ref": ["2 9\n","-5 -1\n","7 7\n","1 3\n","1 3\n","200\n"],
    "w10-split-time": ["1 h 2 min 5 s\n","0 h 0 min 59 s\n","0 h 0 min 0 s\n","23 h 59 min 59 s\n","2 h 0 min 0 s\n"],
    "w10-value-vs-ref": ["inside: 10\nafter by value: 5\ninside: 10\nafter by reference: 10\n","inside: -4\ninside: -8\n-8\n","inside: 14\ninside: 14\n7\n","inside: 2\ninside: 4\ninside: 8\ninside: 16\n16\n"],
    "w10-overload-area": ["12.57\n","13.50\n","4.14\n","0.79 1.00\n","314.16\n"],
    "w10-overload-max": ["9\n","2.5 z\n","-4\n","Q\n","0.25\n","7\n"],
    "w10-global-const": ["106.00\n","6.00%\n","0.00\n","21.19\n","31.80\n"],
    "w10-running-average": ["80\n85\n80\n","1.00 1.50\n","5.5\n","50\n"]
  };
  window.PROBLEM_EXPECTED = window.PROBLEM_EXPECTED || {};
  for (var id in EXP) window.PROBLEM_EXPECTED[id] = EXP[id];
})();
