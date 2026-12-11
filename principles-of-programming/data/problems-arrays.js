// Weeks 11–12 problems: Arrays I (set 'week11', one-dimensional arrays, parallel arrays, arrays as function
// arguments) and Arrays II (set 'week12', two-dimensional arrays). CodeRunner "write a function" style: your
// function(s) go above main; each test is a few lines of main that call them. Expected outputs (bottom) come from g++.
(function () {
  var HEAD = '#include <iostream>\n#include <iomanip>\n#include <string>\nusing namespace std;\n\n';
  function T(mainBody) {
    return HEAD + '//type in your answer in the answer box: your function(s) go here, above main\n{{ANSWER}}\n\n' +
      'int main() {\n' + (mainBody || '{{VARS}}') + '\n    return 0;\n}';
  }
  function T2() {
    return HEAD + 'const int COLS = 4;   // every 2D array in these tests has 4 columns\n\n' +
      '//type in your answer in the answer box: your function(s) go here, above main\n{{ANSWER}}\n\n' +
      'int main() {\n{{VARS}}\n    return 0;\n}';
  }
  function A(p) { p.set = 'week11'; p.topic = 'Arrays (Week 11)'; p.template = p.template || T(); return p; }
  function B(p) { p.set = 'week12'; p.topic = 'Arrays (Week 12, 2D)'; p.template = T2(); return p; }
  function c(lines) { return { vars: lines.split('\n').map(function (l) { return '    ' + l; }).join('\n') }; }
  function hide(list) { return list.map(function (t, i) { t.hidden = i >= 2; return t; }); }

  window.PROBLEMS.push(
A({
  id: 'w11-average', title: 'double avgArray(const int arr[], int size)', level: 1,
  desc: `<p>Write <code>avgArray</code>, which returns the <b>average</b> of the first <code>size</code> elements of an <code>int</code> array as a <code>double</code> (Lab Week 11 Q17).</p>
<pre class="formula">int a[4] = {2, 4, 6, 9};   avgArray(a, 4) → 5.25</pre>`,
  tests: hide([c('int a[4] = {2, 4, 6, 9};\ncout << avgArray(a, 4) << endl;'), c('int b[1] = {-7};\ncout << avgArray(b, 1) << endl;'),
    c('int c[10] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};\ncout << avgArray(c, 10) << endl;'), c('int d[5] = {3, 3, 4, 0, 0};\ncout << avgArray(d, 3) << endl;'),
    c('int e[3] = {-1, -2, 4};\ncout << fixed << setprecision(2) << avgArray(e, 3) << endl;')]),
  solution: `double avgArray(const int arr[], int size)
{
    double total = 0;
    for (int i = 0; i < size; i++)
        total += arr[i];
    return total / size;
}`,
}),
A({
  id: 'w11-min-max', title: 'void findMinMax(const int arr[], int size, int &lo, int &hi)', level: 1,
  desc: `<p>Write <code>findMinMax</code>, which stores the <b>smallest</b> value of the array in <code>lo</code> and the <b>largest</b> in <code>hi</code> (Lab Q18). Start both from <code>arr[0]</code>, not from 0.</p>
<pre class="formula">{5, -2, 9, 0}   →   lo = -2, hi = 9</pre>`,
  tests: hide([c('int a[4] = {5, -2, 9, 0}, lo, hi;\nfindMinMax(a, 4, lo, hi);\ncout << lo << " " << hi << endl;'), c('int a[3] = {-8, -3, -5}, lo, hi;\nfindMinMax(a, 3, lo, hi);\ncout << lo << " " << hi << endl;'),
    c('int a[1] = {42}, lo, hi;\nfindMinMax(a, 1, lo, hi);\ncout << lo << " " << hi << endl;'), c('int a[6] = {7, 7, 7, 7, 7, 7}, lo, hi;\nfindMinMax(a, 6, lo, hi);\ncout << lo << " " << hi << endl;'),
    c('int a[10] = {3, 1, 4, 1, 5, 9, 2, 6, 5, 3}, lo, hi;\nfindMinMax(a, 10, lo, hi);\ncout << hi - lo << endl;')]),
  solution: `void findMinMax(const int arr[], int size, int &lo, int &hi)
{
    lo = arr[0];
    hi = arr[0];
    for (int i = 1; i < size; i++)
    {
        if (arr[i] < lo) lo = arr[i];
        if (arr[i] > hi) hi = arr[i];
    }
}`,
}),
A({
  id: 'w11-show-greater', title: 'void showGreater(const int arr[], int size, int n)', level: 1,
  desc: `<p>Write <code>showGreater</code>, which displays every number in the array that is <b>greater than n</b>, each followed by a space, then ends the line (Lab Q22). If no number is greater, it prints just the newline.</p>
<pre class="formula">{4, 10, 2, 15, 7}, n = 6   →   10 15 7 </pre>`,
  tests: hide([c('int a[5] = {4, 10, 2, 15, 7};\nshowGreater(a, 5, 6);'), c('int a[3] = {1, 2, 3};\nshowGreater(a, 3, 3);\ncout << "end" << endl;'),
    c('int a[4] = {-5, -1, 0, 1};\nshowGreater(a, 4, -2);'), c('int a[6] = {9, 9, 9, 9, 9, 9};\nshowGreater(a, 6, 8);'), c('int a[5] = {5, 6, 7, 8, 9};\nshowGreater(a, 3, 5);')]),
  solution: `void showGreater(const int arr[], int size, int n)
{
    for (int i = 0; i < size; i++)
        if (arr[i] > n)
            cout << arr[i] << " ";
    cout << endl;
}`,
}),
A({
  id: 'w11-pos-neg', title: 'countPositiveNum and countNegativeNumb', level: 1,
  desc: `<p>Write two functions (Lab Q23):</p><ul><li><code>int countPositiveNum(const int arr[], int size)</code> returns how many elements are <b>greater than 0</b>.</li><li><code>int countNegativeNumb(const int arr[], int size)</code> returns how many are <b>less than 0</b>.</li></ul><p>Zero is neither.</p>
<pre class="formula">{-1, 3, 0, -7, 8, 2}   →   positive 3, negative 2</pre>`,
  tests: hide([c('int a[6] = {-1, 3, 0, -7, 8, 2};\ncout << countPositiveNum(a, 6) << " " << countNegativeNumb(a, 6) << endl;'), c('int a[3] = {0, 0, 0};\ncout << countPositiveNum(a, 3) << " " << countNegativeNumb(a, 3) << endl;'),
    c('int a[4] = {-2, -4, -6, -8};\ncout << countPositiveNum(a, 4) << " " << countNegativeNumb(a, 4) << endl;'), c('int a[5] = {1, -1, 1, -1, 1};\ncout << countPositiveNum(a, 5) - countNegativeNumb(a, 5) << endl;')]),
  solution: `int countPositiveNum(const int arr[], int size)
{
    int count = 0;
    for (int i = 0; i < size; i++)
        if (arr[i] > 0) count++;
    return count;
}

int countNegativeNumb(const int arr[], int size)
{
    int count = 0;
    for (int i = 0; i < size; i++)
        if (arr[i] < 0) count++;
    return count;
}`,
}),
A({
  id: 'w11-reverse', title: 'void reverseArray(int arr[], int size)', level: 2,
  desc: `<p>Write <code>reverseArray</code>, which reverses the array <b>in place</b>. Arrays are passed like references, so the caller's array changes. Swap the first and last, the second and second-last, and so on.</p>
<pre class="formula">{1, 2, 3, 4, 5}   →   {5, 4, 3, 2, 1}</pre>`,
  tests: hide([c('int a[5] = {1, 2, 3, 4, 5};\nreverseArray(a, 5);\nfor (int x : a) cout << x << " ";\ncout << endl;'), c('int a[4] = {10, 20, 30, 40};\nreverseArray(a, 4);\nfor (int x : a) cout << x << " ";\ncout << endl;'),
    c('int a[1] = {9};\nreverseArray(a, 1);\ncout << a[0] << endl;'), c('int a[6] = {1, 2, 3, 4, 5, 6};\nreverseArray(a, 6);\nreverseArray(a, 6);\nfor (int x : a) cout << x;\ncout << endl;'),
    c('int a[5] = {1, 2, 3, 4, 5};\nreverseArray(a, 3);\nfor (int x : a) cout << x;\ncout << endl;')]),
  solution: `void reverseArray(int arr[], int size)
{
    for (int i = 0; i < size / 2; i++)
    {
        int temp = arr[i];
        arr[i] = arr[size - 1 - i];
        arr[size - 1 - i] = temp;
    }
}`,
}),
A({
  id: 'w11-find-index', title: 'int findIndex(const int arr[], int size, int target)', level: 2,
  desc: `<p>Write <code>findIndex</code>, a <b>linear search</b>: return the subscript of the <b>first</b> element equal to <code>target</code>, or <code>-1</code> if it is not in the array.</p>
<pre class="formula">{8, 3, 5, 3}, target 3 → 1      target 7 → -1</pre>`,
  tests: hide([c('int a[4] = {8, 3, 5, 3};\ncout << findIndex(a, 4, 3) << " " << findIndex(a, 4, 7) << endl;'), c('int a[3] = {5, 6, 7};\ncout << findIndex(a, 3, 5) << " " << findIndex(a, 3, 7) << endl;'),
    c('int a[5] = {0, 0, 0, 0, 1};\ncout << findIndex(a, 5, 1) << endl;'), c('int a[5] = {1, 2, 3, 4, 5};\ncout << findIndex(a, 3, 5) << endl;')]),
  solution: `int findIndex(const int arr[], int size, int target)
{
    for (int i = 0; i < size; i++)
        if (arr[i] == target)
            return i;
    return -1;
}`,
}),
A({
  id: 'w11-same-arrays', title: 'bool sameArrays(const int a[], const int b[], int size)', level: 2,
  desc: `<p><code>a == b</code> compares the <b>addresses</b> of two arrays, not their contents. Write <code>sameArrays</code>, which compares them <b>element by element</b> and returns <code>true</code> only if every element matches.</p>`,
  tests: hide([c('int a[3] = {1, 2, 3}, b[3] = {1, 2, 3};\ncout << boolalpha << sameArrays(a, b, 3) << endl;'), c('int a[3] = {1, 2, 3}, b[3] = {1, 2, 4};\ncout << boolalpha << sameArrays(a, b, 3) << endl;'),
    c('int a[4] = {9, 8, 7, 6}, b[4] = {0, 8, 7, 6};\ncout << boolalpha << sameArrays(a, b, 4) << endl;'), c('int a[4] = {5, 5, 1, 2}, b[4] = {5, 5, 9, 9};\ncout << boolalpha << sameArrays(a, b, 2) << endl;')]),
  solution: `bool sameArrays(const int a[], const int b[], int size)
{
    for (int i = 0; i < size; i++)
        if (a[i] != b[i])
            return false;
    return true;
}`,
}),
A({
  id: 'w11-rain-month', title: 'Rainfall: int wettestMonth(const double rain[], int size)', level: 2,
  desc: `<p>Write <code>wettestMonth</code>, which returns the <b>month number</b> (1 to 12, not the subscript) with the highest rainfall (Lab Q20 / Tutorial W12 Q4). If two months tie, return the earlier one.</p>
<pre class="formula">{30.5, 80.0, 12.1}   →   2</pre>`,
  tests: hide([c('double r[3] = {30.5, 80.0, 12.1};\ncout << wettestMonth(r, 3) << endl;'), c('double r[12] = {5, 1, 2, 3, 4, 9.5, 9.5, 0, 1, 2, 3, 4};\ncout << wettestMonth(r, 12) << endl;'),
    c('double r[4] = {100, 50, 25, 12.5};\ncout << wettestMonth(r, 4) << endl;'), c('double r[5] = {0, 0, 0, 0, 0.1};\ncout << wettestMonth(r, 5) << endl;')]),
  solution: `int wettestMonth(const double rain[], int size)
{
    int best = 0;
    for (int i = 1; i < size; i++)
        if (rain[i] > rain[best])
            best = i;
    return best + 1;
}`,
}),
A({
  id: 'w11-salsa', title: 'Parallel arrays: string bestSeller(const string names[], const int sold[], int size)', level: 3,
  desc: `<p>The salsa maker keeps two <b>parallel arrays</b>: <code>names[i]</code> and <code>sold[i]</code> describe the same product (Lab Q21). Write <code>bestSeller</code>, which returns the <b>name</b> of the product that sold the most jars (the first one if there is a tie).</p>
<pre class="formula">names {"mild", "medium", "hot"}, sold {10, 25, 7}   →   medium</pre>`,
  tests: hide([c('string n[3] = {"mild", "medium", "hot"};\nint s[3] = {10, 25, 7};\ncout << bestSeller(n, s, 3) << endl;'), c('string n[5] = {"mild", "medium", "sweet", "hot", "zesty"};\nint s[5] = {4, 4, 4, 9, 9};\ncout << bestSeller(n, s, 5) << endl;'),
    c('string n[1] = {"only"};\nint s[1] = {0};\ncout << bestSeller(n, s, 1) << endl;'), c('string n[4] = {"a", "b", "c", "d"};\nint s[4] = {50, 1, 2, 3};\ncout << bestSeller(n, s, 4) << endl;')]),
  solution: `string bestSeller(const string names[], const int sold[], int size)
{
    int best = 0;
    for (int i = 1; i < size; i++)
        if (sold[i] > sold[best])
            best = i;
    return names[best];
}`,
}),
A({
  id: 'w11-two-largest-even', title: 'Largest and second largest even numbers', level: 3,
  desc: `<p>Write <code>void twoLargestEven(const int arr[], int size, int &first, int &second)</code> (Lab Q19). <code>first</code> gets the largest <b>even</b> number and <code>second</code> the second largest even number. Odd numbers are ignored. If there are not enough even numbers, set the missing result(s) to <code>-1</code>. Repeated values count separately, so {8, 8} gives 8 and 8.</p>
<pre class="formula">{3, 10, 7, 4, 12, 9}   →   first 12, second 10</pre>`,
  tests: hide([c('int a[6] = {3, 10, 7, 4, 12, 9}, f, s;\ntwoLargestEven(a, 6, f, s);\ncout << f << " " << s << endl;'), c('int a[4] = {1, 3, 5, 6}, f, s;\ntwoLargestEven(a, 4, f, s);\ncout << f << " " << s << endl;'),
    c('int a[3] = {1, 3, 5}, f, s;\ntwoLargestEven(a, 3, f, s);\ncout << f << " " << s << endl;'), c('int a[5] = {8, 2, 8, 6, 4}, f, s;\ntwoLargestEven(a, 5, f, s);\ncout << f << " " << s << endl;'),
    c('int a[6] = {2, 40, 18, 40, 7, 30}, f, s;\ntwoLargestEven(a, 6, f, s);\ncout << f + s << endl;')]),
  solution: `void twoLargestEven(const int arr[], int size, int &first, int &second)
{
    first = -1;
    second = -1;
    for (int i = 0; i < size; i++)
    {
        if (arr[i] % 2 != 0) continue;
        if (first == -1 || arr[i] > first)
        {
            second = first;
            first = arr[i];
        }
        else if (second == -1 || arr[i] > second)
            second = arr[i];
    }
}`,
}),
B({
  id: 'w12-sum-all', title: '2D: int sumAll(const int a[][COLS], int rows)', level: 1,
  desc: `<p><code>COLS</code> is already defined as 4 above your code. Write <code>sumAll</code>, which returns the sum of <b>every element</b> of a 2D array with <code>rows</code> rows. Use a nested loop: rows outside, columns inside.</p>`,
  tests: hide([c('int a[2][COLS] = {{1, 2, 3, 4}, {5, 6, 7, 8}};\ncout << sumAll(a, 2) << endl;'), c('int a[1][COLS] = {{-1, 1, -1, 1}};\ncout << sumAll(a, 1) << endl;'),
    c('int a[3][COLS] = {{10}, {20}, {30}};\ncout << sumAll(a, 3) << endl;'), c('int a[3][COLS] = {{1, 1, 1, 1}, {2, 2, 2, 2}, {3, 3, 3, 3}};\ncout << sumAll(a, 2) << endl;')]),
  solution: `int sumAll(const int a[][COLS], int rows)
{
    int total = 0;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < COLS; c++)
            total += a[r][c];
    return total;
}`,
}),
B({
  id: 'w12-row-average', title: '2D: void rowAverages(const int a[][COLS], int rows, double avg[])', level: 2,
  desc: `<p>Each row holds one student's 4 test scores. Write <code>rowAverages</code>, which stores the average of row <code>r</code> in <code>avg[r]</code> (summing the rows, as in the Arrays II slides).</p>
<pre class="formula">{{80, 90, 70, 60}, {100, 100, 90, 90}}   →   avg = {75, 95}</pre>`,
  tests: hide([c('int a[2][COLS] = {{80, 90, 70, 60}, {100, 100, 90, 90}};\ndouble avg[2];\nrowAverages(a, 2, avg);\ncout << avg[0] << " " << avg[1] << endl;'), c('int a[1][COLS] = {{1, 2, 3, 5}};\ndouble avg[1];\nrowAverages(a, 1, avg);\ncout << avg[0] << endl;'),
    c('int a[3][COLS] = {{0, 0, 0, 0}, {4, 4, 4, 4}, {1, 2, 3, 4}};\ndouble avg[3];\nrowAverages(a, 3, avg);\nfor (double x : avg) cout << x << " ";\ncout << endl;')]),
  solution: `void rowAverages(const int a[][COLS], int rows, double avg[])
{
    for (int r = 0; r < rows; r++)
    {
        double total = 0;
        for (int c = 0; c < COLS; c++)
            total += a[r][c];
        avg[r] = total / COLS;
    }
}`,
}),
B({
  id: 'w12-col-total', title: '2D: int columnTotal(const int a[][COLS], int rows, int col)', level: 2,
  desc: `<p>Write <code>columnTotal</code>, which returns the sum of column <code>col</code> (0 to 3). This time the <b>column is fixed</b> and the row changes.</p>
<pre class="formula">{{1, 2, 3, 4}, {5, 6, 7, 8}}, col 2   →   10</pre>`,
  tests: hide([c('int a[2][COLS] = {{1, 2, 3, 4}, {5, 6, 7, 8}};\ncout << columnTotal(a, 2, 2) << endl;'), c('int a[3][COLS] = {{1, 0, 0, 9}, {1, 0, 0, 9}, {1, 0, 0, 9}};\ncout << columnTotal(a, 3, 0) << " " << columnTotal(a, 3, 3) << endl;'),
    c('int a[1][COLS] = {{4, -4, 4, -4}};\ncout << columnTotal(a, 1, 1) << endl;'), c('int a[4][COLS] = {{1, 2, 3, 4}, {1, 2, 3, 4}, {1, 2, 3, 4}, {1, 2, 3, 4}};\nfor (int c = 0; c < COLS; c++) cout << columnTotal(a, 4, c) << " ";\ncout << endl;')]),
  solution: `int columnTotal(const int a[][COLS], int rows, int col)
{
    int total = 0;
    for (int r = 0; r < rows; r++)
        total += a[r][col];
    return total;
}`,
}),
B({
  id: 'w12-find-max', title: '2D: largest value and where it is', level: 2,
  desc: `<p>Write <code>void findMax(const int a[][COLS], int rows, int &maxRow, int &maxCol)</code>, which stores the row and column of the <b>largest</b> element (the first one found, reading row by row, if there is a tie).</p>
<pre class="formula">{{3, 8, 1, 0}, {9, 2, 9, 4}}   →   row 1, column 0</pre>`,
  tests: hide([c('int a[2][COLS] = {{3, 8, 1, 0}, {9, 2, 9, 4}};\nint r, c;\nfindMax(a, 2, r, c);\ncout << r << " " << c << endl;'), c('int a[1][COLS] = {{-5, -2, -9, -3}};\nint r, c;\nfindMax(a, 1, r, c);\ncout << r << " " << c << endl;'),
    c('int a[3][COLS] = {{0, 0, 0, 0}, {0, 0, 0, 0}, {0, 0, 0, 1}};\nint r, c;\nfindMax(a, 3, r, c);\ncout << r << " " << c << " " << a[r][c] << endl;'), c('int a[2][COLS] = {{7, 7, 7, 7}, {7, 7, 7, 7}};\nint r, c;\nfindMax(a, 2, r, c);\ncout << r << c << endl;')]),
  solution: `void findMax(const int a[][COLS], int rows, int &maxRow, int &maxCol)
{
    maxRow = 0;
    maxCol = 0;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < COLS; c++)
            if (a[r][c] > a[maxRow][maxCol])
            {
                maxRow = r;
                maxCol = c;
            }
}`,
}),
B({
  id: 'w12-diagonal', title: '2D: int diagonalSum(const int m[][COLS])', level: 3,
  desc: `<p><code>m</code> is a 4 × 4 matrix. Write <code>diagonalSum</code>, which returns the sum of <b>both diagonals</b>: m[0][0], m[1][1], m[2][2], m[3][3] and m[0][3], m[1][2], m[2][1], m[3][0]. (With 4 columns the diagonals do not share any element.)</p>`,
  tests: hide([c('int m[4][COLS] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}, {13, 14, 15, 16}};\ncout << diagonalSum(m) << endl;'), c('int m[4][COLS] = {{1, 0, 0, 1}, {0, 1, 1, 0}, {0, 1, 1, 0}, {1, 0, 0, 1}};\ncout << diagonalSum(m) << endl;'),
    c('int m[4][COLS] = {{0}};\ncout << diagonalSum(m) << endl;'), c('int m[4][COLS] = {{2, 0, 0, 0}, {0, 2, 0, 0}, {0, 0, 2, 0}, {0, 0, 0, 2}};\ncout << diagonalSum(m) << endl;')]),
  solution: `int diagonalSum(const int m[][COLS])
{
    int total = 0;
    for (int i = 0; i < COLS; i++)
        total += m[i][i] + m[i][COLS - 1 - i];
    return total;
}`,
}),
B({
  id: 'w12-print-table', title: '2D: void printTable(const int a[][COLS], int rows)', level: 1,
  desc: `<p>Write <code>printTable</code>, which prints the 2D array as a table: each value with <code>setw(4)</code>, and one row per line.</p>
<pre class="formula">{{1, 20, 3, 400}}   →   "   1  20   3 400"</pre>`,
  tests: hide([c('int a[2][COLS] = {{1, 20, 3, 400}, {5, 6, 7, 8}};\nprintTable(a, 2);'), c('int a[1][COLS] = {{-1, -22, 0, 9}};\nprintTable(a, 1);'),
    c('int a[3][COLS] = {{1, 1, 1, 1}, {2, 2, 2, 2}, {3, 3, 3, 3}};\nprintTable(a, 3);')]),
  solution: `void printTable(const int a[][COLS], int rows)
{
    for (int r = 0; r < rows; r++)
    {
        for (int c = 0; c < COLS; c++)
            cout << setw(4) << a[r][c];
        cout << endl;
    }
}`,
})
  );

  var EXP = {
    "w11-average": ["5.25\n","-7\n","5.5\n","3.33333\n","0.33\n"],
    "w11-min-max": ["-2 9\n","-8 -3\n","42 42\n","7 7\n","8\n"],
    "w11-show-greater": ["10 15 7 \n","\nend\n","-1 0 1 \n","9 9 9 9 9 9 \n","6 7 \n"],
    "w11-pos-neg": ["3 2\n","0 0\n","0 4\n","1\n"],
    "w11-reverse": ["5 4 3 2 1 \n","40 30 20 10 \n","9\n","123456\n","32145\n"],
    "w11-find-index": ["1 -1\n","0 2\n","4\n","-1\n"],
    "w11-same-arrays": ["true\n","false\n","false\n","true\n"],
    "w11-rain-month": ["2\n","6\n","1\n","5\n"],
    "w11-salsa": ["medium\n","hot\n","only\n","a\n"],
    "w11-two-largest-even": ["12 10\n","6 -1\n","-1 -1\n","8 8\n","80\n"],
    "w12-sum-all": ["36\n","0\n","60\n","12\n"],
    "w12-row-average": ["75 95\n","2.75\n","0 4 2.5 \n"],
    "w12-col-total": ["10\n","3 27\n","-4\n","4 8 12 16 \n"],
    "w12-find-max": ["1 0\n","0 1\n","2 3 1\n","00\n"],
    "w12-diagonal": ["68\n","8\n","0\n","8\n"],
    "w12-print-table": ["   1  20   3 400\n   5   6   7   8\n","  -1 -22   0   9\n","   1   1   1   1\n   2   2   2   2\n   3   3   3   3\n"]
  };
  window.PROBLEM_EXPECTED = window.PROBLEM_EXPECTED || {};
  for (var id in EXP) window.PROBLEM_EXPECTED[id] = EXP[id];
})();
