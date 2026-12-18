// Pointers problems (set 'pointers', Chapter 9: Weeks 10, 12 and 14 of the planner, Lab Week 14).
// CodeRunner "write a function" style: your function(s) go above main; each test is a few lines of main
// that call them. Expected outputs (bottom) come from g++.
(function () {
  var HEAD = '#include <iostream>\n#include <iomanip>\nusing namespace std;\n\n';
  function T() {
    return HEAD + '//type in your answer in the answer box: your function(s) go here, above main\n{{ANSWER}}\n\n' +
      'int main() {\n{{VARS}}\n    return 0;\n}';
  }
  function P(p) { p.set = 'pointers'; p.topic = 'Pointers (Weeks 10–14)'; p.template = T(); return p; }
  function c(lines) { return { vars: lines.split('\n').map(function (l) { return '    ' + l; }).join('\n') }; }
  function hide(list) { return list.map(function (t, i) { t.hidden = i >= 2; return t; }); }

  window.PROBLEMS.push(
P({
  id: 'ptr-triple', title: 'void triple(int *p)', level: 1,
  desc: `<p>Write <code>triple</code>, which gets the <b>address</b> of an int and multiplies the int it points to by 3. Use the indirection operator <code>*</code>.</p>
<pre class="formula">int n = 7;   triple(&amp;n);   // n is now 21</pre>`,
  tests: hide([c('int n = 7;\ntriple(&n);\ncout << n << endl;'), c('int n = -4;\ntriple(&n);\ntriple(&n);\ncout << n << endl;'),
    c('int a = 0, b = 5;\ntriple(&a);\ntriple(&b);\ncout << a << " " << b << endl;'), c('int arr[3] = {1, 2, 3};\ntriple(&arr[1]);\ntriple(arr + 2);\ncout << arr[0] << arr[1] << arr[2] << endl;')]),
  solution: `void triple(int *p)
{
    *p = *p * 3;
}`,
}),
P({
  id: 'ptr-swap', title: 'void swapValues(int *x, int *y)', level: 1,
  desc: `<p>Write <code>swapValues</code>, which swaps the two ints that <code>x</code> and <code>y</code> point to (the pointer version of the swap in the Pointers slides).</p>
<pre class="formula">int a = 2, b = -3;   swapValues(&amp;a, &amp;b);   // a = -3, b = 2</pre>`,
  tests: hide([c('int a = 2, b = -3;\nswapValues(&a, &b);\ncout << a << " " << b << endl;'), c('int a = 10, b = 10;\nswapValues(&a, &b);\ncout << a << " " << b << endl;'),
    c('int v[4] = {1, 2, 3, 4};\nswapValues(&v[0], &v[3]);\nswapValues(v + 1, v + 2);\nfor (int i = 0; i < 4; i++) cout << v[i] << " ";\ncout << endl;'), c('int a = 5, b = 9;\nswapValues(&a, &b);\nswapValues(&a, &b);\ncout << a << " " << b << endl;')]),
  solution: `void swapValues(int *x, int *y)
{
    int temp = *x;
    *x = *y;
    *y = temp;
}`,
}),
P({
  id: 'ptr-do-something', title: 'int doSomething(int *x, int *y)', level: 1,
  desc: `<p>Lab Week 14 Q11: rewrite this function so it uses <b>pointers</b> instead of reference variables. It must do the same thing.</p>
<pre class="code">int doSomething(int &amp;x, int &amp;y)
{
    int temp = x;
    x = y * 10;
    y = temp * 10;
    return x + y;
}</pre>
<p>It is called as <code>doSomething(&amp;a, &amp;b)</code>.</p>`,
  tests: hide([c('int a = 1, b = 2;\nint r = doSomething(&a, &b);\ncout << a << " " << b << " " << r << endl;'), c('int a = -3, b = 4;\nint r = doSomething(&a, &b);\ncout << a << " " << b << " " << r << endl;'),
    c('int a = 0, b = 0;\ncout << doSomething(&a, &b) << endl;'), c('int a = 5, b = 7;\ndoSomething(&a, &b);\ncout << doSomething(&a, &b) << " " << a << " " << b << endl;')]),
  solution: `int doSomething(int *x, int *y)
{
    int temp = *x;
    *x = *y * 10;
    *y = temp * 10;
    return *x + *y;
}`,
}),
P({
  id: 'ptr-sum-notation', title: 'int sumArray(const int *arr, int size)', level: 1,
  desc: `<p>Write <code>sumArray</code>, which returns the sum of the array. Use <b>pointer notation</b> <code>*(arr + i)</code>, not <code>arr[i]</code> (Lab Q6 idea).</p>
<pre class="formula">{4, 7, 11}   →   22</pre>`,
  tests: hide([c('int vals[3] = {4, 7, 11};\ncout << sumArray(vals, 3) << endl;'), c('int v[5] = {-2, -2, 5, 0, 1};\ncout << sumArray(v, 5) << endl;'),
    c('int v[1] = {42};\ncout << sumArray(v, 1) << endl;'), c('int v[6] = {1, 2, 3, 4, 5, 6};\ncout << sumArray(v + 2, 4) << endl;')]),
  solution: `int sumArray(const int *arr, int size)
{
    int total = 0;
    for (int i = 0; i < size; i++)
        total += *(arr + i);
    return total;
}`,
}),
P({
  id: 'ptr-sum-avg', title: 'void sumAndAverage(const int *arr, int size, int *sum, double *avg)', level: 2,
  desc: `<p>Write <code>sumAndAverage</code>. It gives back <b>two</b> results through the pointer parameters: the sum in <code>*sum</code> and the average in <code>*avg</code>.</p>
<pre class="formula">{2, 4, 6, 9}   →   *sum = 21, *avg = 5.25</pre>`,
  tests: hide([c('int v[4] = {2, 4, 6, 9}, s;\ndouble a;\nsumAndAverage(v, 4, &s, &a);\ncout << s << " " << a << endl;'), c('int v[3] = {-1, -2, 4}, s;\ndouble a;\nsumAndAverage(v, 3, &s, &a);\ncout << s << " " << fixed << setprecision(2) << a << endl;'),
    c('int v[1] = {10}, s;\ndouble a;\nsumAndAverage(v, 1, &s, &a);\ncout << s << " " << a << endl;'), c('int v[5] = {1, 1, 1, 1, 2}, s = 99;\ndouble a = 99;\nsumAndAverage(v, 5, &s, &a);\ncout << s << " " << a << endl;')]),
  solution: `void sumAndAverage(const int *arr, int size, int *sum, double *avg)
{
    *sum = 0;
    for (int i = 0; i < size; i++)
        *sum += *(arr + i);
    *avg = static_cast<double>(*sum) / size;
}`,
}),
P({
  id: 'ptr-find-max', title: 'int *findMax(int *arr, int size)', level: 2,
  desc: `<p>Write <code>findMax</code>, which returns a <b>pointer to</b> the largest element (the first one if there is a tie). <code>main</code> uses pointer subtraction to get its index: <code>p - arr</code>.</p>
<pre class="formula">{3, 9, 2, 9}   →   points at arr[1]   (value 9, index 1)</pre>`,
  tests: hide([c('int v[4] = {3, 9, 2, 9};\nint *p = findMax(v, 4);\ncout << *p << " at index " << p - v << endl;'), c('int v[3] = {-5, -1, -9};\nint *p = findMax(v, 3);\ncout << *p << " at index " << p - v << endl;'),
    c('int v[5] = {1, 2, 3, 4, 5};\n*findMax(v, 5) = 0;\nfor (int i = 0; i < 5; i++) cout << v[i] << " ";\ncout << endl;'), c('int v[1] = {7};\ncout << (findMax(v, 1) == v) << endl;')]),
  solution: `int *findMax(int *arr, int size)
{
    int *best = arr;
    for (int *p = arr + 1; p < arr + size; p++)
        if (*p > *best)
            best = p;
    return best;
}`,
}),
P({
  id: 'ptr-reverse', title: 'void reverseArray(int *arr, int size)', level: 2,
  desc: `<p>Write <code>reverseArray</code> using <b>two pointers</b>: one starting at the first element, one at the last. Swap what they point to and move them towards each other until they meet.</p>
<pre class="formula">{1, 2, 3, 4, 5}   →   {5, 4, 3, 2, 1}</pre>`,
  tests: hide([c('int v[5] = {1, 2, 3, 4, 5};\nreverseArray(v, 5);\nfor (int i = 0; i < 5; i++) cout << v[i] << " ";\ncout << endl;'), c('int v[4] = {8, -1, 6, 0};\nreverseArray(v, 4);\nfor (int i = 0; i < 4; i++) cout << v[i] << " ";\ncout << endl;'),
    c('int v[1] = {3};\nreverseArray(v, 1);\ncout << v[0] << endl;'), c('int v[6] = {1, 2, 3, 4, 5, 6};\nreverseArray(v + 1, 4);\nfor (int i = 0; i < 6; i++) cout << v[i];\ncout << endl;')]),
  solution: `void reverseArray(int *arr, int size)
{
    int *left = arr;
    int *right = arr + size - 1;
    while (left < right)
    {
        int temp = *left;
        *left = *right;
        *right = temp;
        left++;
        right--;
    }
}`,
}),
P({
  id: 'ptr-make-array', title: 'int *makeSquares(int n)', level: 2,
  desc: `<p>Lab Q12 idea: write <code>makeSquares</code>, which <b>dynamically allocates</b> an array of <code>n</code> ints with <code>new</code>, fills element i with (i + 1)², and returns the pointer. <code>main</code> uses it and then frees it with <code>delete []</code>.</p>
<pre class="formula">makeSquares(4)   →   {1, 4, 9, 16}</pre>`,
  tests: hide([c('int *p = makeSquares(4);\nfor (int i = 0; i < 4; i++) cout << p[i] << " ";\ncout << endl;\ndelete [] p;'), c('int *p = makeSquares(1);\ncout << *p << endl;\ndelete [] p;'),
    c('int n = 10;\nint *p = makeSquares(n);\ncout << *(p + n - 1) << " " << p[4] << endl;\ndelete [] p;\np = nullptr;'), c('int *a = makeSquares(3), *b = makeSquares(3);\ncout << (a != b) << " " << a[2] + b[2] << endl;\ndelete [] a;\ndelete [] b;')]),
  solution: `int *makeSquares(int n)
{
    int *arr = new int[n];
    for (int i = 0; i < n; i++)
        arr[i] = (i + 1) * (i + 1);
    return arr;
}`,
}),
P({
  id: 'ptr-sort-scores', title: 'void sortScores(int *scores, int size)', level: 3,
  desc: `<p>Lab Q13: sort the scores in <b>ascending</b> order. Use pointer notation <code>*(scores + i)</code> wherever you can (any simple sort: selection or bubble).</p>
<pre class="formula">{88, 52, 97, 70}   →   {52, 70, 88, 97}</pre>`,
  tests: hide([c('int s[4] = {88, 52, 97, 70};\nsortScores(s, 4);\nfor (int i = 0; i < 4; i++) cout << s[i] << " ";\ncout << endl;'), c('int s[5] = {5, 4, 3, 2, 1};\nsortScores(s, 5);\nfor (int i = 0; i < 5; i++) cout << s[i] << " ";\ncout << endl;'),
    c('int s[6] = {7, 7, 0, 100, 7, 3};\nsortScores(s, 6);\nfor (int i = 0; i < 6; i++) cout << s[i] << " ";\ncout << endl;'), c('int *s = new int[3];\ns[0] = 60; s[1] = 40; s[2] = 50;\nsortScores(s, 3);\ncout << *s << " " << *(s + 2) << endl;\ndelete [] s;')]),
  solution: `void sortScores(int *scores, int size)
{
    for (int start = 0; start < size - 1; start++)
    {
        int minIndex = start;
        for (int i = start + 1; i < size; i++)
            if (*(scores + i) < *(scores + minIndex))
                minIndex = i;
        int temp = *(scores + start);
        *(scores + start) = *(scores + minIndex);
        *(scores + minIndex) = temp;
    }
}`,
}),
P({
  id: 'ptr-drop-lowest', title: 'double averageDropLowest(const int *scores, int size)', level: 3,
  desc: `<p>Lab Q14: return the average of the scores <b>without the lowest one</b> (drop only one copy if the lowest appears twice). The array is <b>not</b> sorted. Assume size ≥ 2.</p>
<pre class="formula">{80, 50, 90, 70}   →   (80 + 90 + 70) / 3 = 80</pre>`,
  tests: hide([c('int s[4] = {80, 50, 90, 70};\ncout << averageDropLowest(s, 4) << endl;'), c('int s[3] = {40, 40, 100};\ncout << averageDropLowest(s, 3) << endl;'),
    c('int s[2] = {0, 75};\ncout << averageDropLowest(s, 2) << endl;'), c('int s[5] = {61, 72, 55, 90, 88};\ncout << fixed << setprecision(2) << averageDropLowest(s, 5) << endl;')]),
  solution: `double averageDropLowest(const int *scores, int size)
{
    int total = 0, lowest = *scores;
    for (int i = 0; i < size; i++)
    {
        total += *(scores + i);
        if (*(scores + i) < lowest)
            lowest = *(scores + i);
    }
    return static_cast<double>(total - lowest) / (size - 1);
}`,
})
  );

  var EXP = {
   "ptr-triple": [
    "21\n",
    "-36\n",
    "0 15\n",
    "169\n"
   ],
   "ptr-swap": [
    "-3 2\n",
    "10 10\n",
    "4 3 2 1 \n",
    "5 9\n"
   ],
   "ptr-do-something": [
    "20 10 30\n",
    "40 -30 10\n",
    "0\n",
    "1200 500 700\n"
   ],
   "ptr-sum-notation": [
    "22\n",
    "2\n",
    "42\n",
    "18\n"
   ],
   "ptr-sum-avg": [
    "21 5.25\n",
    "1 0.33\n",
    "10 10\n",
    "6 1.2\n"
   ],
   "ptr-find-max": [
    "9 at index 1\n",
    "-1 at index 1\n",
    "1 2 3 4 0 \n",
    "1\n"
   ],
   "ptr-reverse": [
    "5 4 3 2 1 \n",
    "0 6 -1 8 \n",
    "3\n",
    "154326\n"
   ],
   "ptr-make-array": [
    "1 4 9 16 \n",
    "1\n",
    "100 25\n",
    "1 18\n"
   ],
   "ptr-sort-scores": [
    "52 70 88 97 \n",
    "1 2 3 4 5 \n",
    "0 3 7 7 7 100 \n",
    "40 60\n"
   ],
   "ptr-drop-lowest": [
    "80\n",
    "70\n",
    "75\n",
    "77.75\n"
   ]
  };
  window.PROBLEM_EXPECTED = window.PROBLEM_EXPECTED || {};
  for (var id in EXP) window.PROBLEM_EXPECTED[id] = EXP[id];
})();
