// Past ProgrAss 2 questions (set 'pa2past'), rebuilt from the past paper: same wording, same example tests,
// plus hidden tests. Expected outputs (bottom) come from g++.
(function () {
  var HEAD = '#include <iostream>\n#include <iomanip>\nusing namespace std;\n\n';
  function T(top) {
    return HEAD + (top ? top + '\n\n' : '') + '//type in your answer in the answer box: your function(s) go here, above main\n{{ANSWER}}\n\n' +
      'int main() {\n{{VARS}}\n    return 0;\n}';
  }
  function P(p, top) { p.set = 'pa2past'; p.topic = 'Past ProgrAss 2'; p.template = T(top); return p; }
  function c(lines) { return { vars: lines.split('\n').map(function (l) { return '    ' + l; }).join('\n') }; }
  function hide(list) { return list.map(function (t, i) { t.hidden = i >= 2; return t; }); }
  function odd(arr) {
    return c('int array1[ROWS][COLS] = ' + arr + ';\nint *OddArray;\nOddArray = findOddEven(array1);\ncout << "The Odd values in the array are:" << endl;\n' +
      'for (int i = 0; i < ROWS * COLS; i++)\n    cout << OddArray[i] << endl;\ndelete [] OddArray;');
  }
  function sw(a, b, ptr) {
    return c('int a = ' + a + ', b = ' + b + ';\ncout << "Before swapping" << endl;\ncout << "a = " << a << endl;\ncout << "b = " << b << endl;\n' +
      (ptr ? 'swap(&a, &b);' : 'swap(a, b);') + '\ncout << "\\nAfter swapping" << endl;\ncout << "a = " << a << endl;\ncout << "b = " << b << endl;');
  }

  window.PROBLEMS.push(
P({
  id: 'pa2p-odd-even', title: 'int *findOddEven(int [][COLS])', level: 3,
  desc: `<p>Implement a function <code>findOddEven</code> that accepts a 2D array and tests each of the elements in the array for odd values. Every time it finds an odd value, it puts it into a 1D <b>dynamic array of size 12</b> from the <b>front</b>. When it finds an even value, it puts it in from the <b>back</b>. It then returns the pointer of this dynamic array to main.</p>
<p>Note: COLS and ROWS are global constant variables (3 × 4).</p>
<pre class="formula">int *findOddEven(int [][COLS]);</pre>
<p>Example: <code>{{10, 3, 2, 5}, {1, 7, 8, 12}, {33, 57, 49, 137}}</code> gives 3 5 1 7 33 57 49 137 12 8 2 10 (one per line).</p>`,
  tests: hide([odd('{{10, 3, 2, 5}, {1, 7, 8, 12}, {33, 57, 49, 137}}'), odd('{{2, 4, 6, 8}, {1, 3, 5, 7}, {45, 3, 67, 8}}'),
    odd('{{1, 3, 5, 7}, {9, 11, 13, 15}, {17, 19, 21, 23}}'), odd('{{2, 4, 6, 8}, {10, 12, 14, 16}, {18, 20, 22, 24}}'),
    odd('{{0, -3, 4, -6}, {-7, 100, 99, 1}, {12, 13, 14, 15}}')]),
  solution: `int *findOddEven(int arr[][COLS])
{
    int *result = new int[ROWS * COLS];   // 12 elements
    int front = 0, back = ROWS * COLS - 1;
    for (int i = 0; i < ROWS; i++)
        for (int j = 0; j < COLS; j++)
        {
            if (arr[i][j] % 2 != 0)        // odd (also works for negative numbers)
                result[front++] = arr[i][j];
            else
                result[back--] = arr[i][j];
        }
    return result;
}`,
}, 'const int ROWS = 3, COLS = 4;'),
P({
  id: 'pa2p-init-transpose', title: 'initialized_array and transpose_array', level: 2,
  desc: `<p>You need to implement two functions.</p>
<ul><li><code>initialized_array</code> accepts a 3×4 2D array and initialises each element with the <b>odd numbers between 1 and 100 in ascending order</b> (1, 3, 5, …). When it has finished, it prints the array by rows and columns.</li>
<li><code>transpose_array</code> accepts the 2D array and prints it as a <b>transpose</b> (row becomes column and vice versa).</li></ul>
<pre class="formula">void transpose_array(int [][COLS], int);
void initialized_array(int [][COLS], int);</pre>
<p>Note: COLS is a global constant. Print each value followed by a space, one row per line.</p>`,
  tests: hide([c('int arr[3][COLS];\ninitialized_array(arr, 3);'), c('int arr[3][COLS];\ninitialized_array(arr, 3);\ncout << endl;\ntranspose_array(arr, 3);'),
    c('int arr[3][COLS] = {{4, 8, 15, 16}, {23, 42, 0, -1}, {7, 7, 7, 7}};\ntranspose_array(arr, 3);'), c('int arr[2][COLS] = {{1, 2, 3, 4}, {5, 6, 7, 8}};\ntranspose_array(arr, 2);'),
    c('int arr[3][COLS];\ninitialized_array(arr, 3);\ncout << arr[2][3] + arr[0][0] << endl;')]),
  solution: `void initialized_array(int arr[][COLS], int rows)
{
    int odd = 1;
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < COLS; j++)
        {
            arr[i][j] = odd;
            odd += 2;
        }
    for (int i = 0; i < rows; i++)
    {
        for (int j = 0; j < COLS; j++)
            cout << arr[i][j] << " ";
        cout << endl;
    }
}

void transpose_array(int arr[][COLS], int rows)
{
    for (int j = 0; j < COLS; j++)       // each column becomes a row
    {
        for (int i = 0; i < rows; i++)
            cout << arr[i][j] << " ";
        cout << endl;
    }
}`,
}, 'const int COLS = 4;'),
P({
  id: 'pa2p-power', title: 'bool funcEx14(double, double, double)', level: 2,
  desc: `<p>Write the definition of a function that takes as input three numbers. The function returns <b>true</b> if the first number to the power of the second number equals the third number; otherwise, it returns false. (Assume that the three numbers are of type <b>double</b>.)</p>
<p>All test cases must pass to get the marks. Example: <code>cout &lt;&lt; funcEx14(3,2,9) &lt;&lt; endl;</code> prints <code>1</code>.</p>
<p class="muted small">Watch out: with <code>int</code> parameters, funcEx14(1.5, 2, 2.25) becomes funcEx14(1, 2, 2) and gives the wrong answer.</p>`,
  tests: hide([c('cout << funcEx14(3, 2, 9) << endl;'), c('cout << funcEx14(2, 3, 9) << endl;'), c('cout << funcEx14(1.5, 2, 2.25) << endl;'), c('cout << funcEx14(2, 10, 1024) << endl;'),
    c('cout << funcEx14(5, 0, 1) << endl;'), c('cout << funcEx14(-2, 3, -8) << endl;'), c('cout << funcEx14(0.5, 3, 0.125) << funcEx14(2.5, 2, 6) << endl;')]),
  solution: `bool funcEx14(double a, double b, double c)
{
    double result = 1;
    for (int i = 0; i < b; i++)   // b is a whole number
        result *= a;
    return result == c;
}`,
}),
P({
  id: 'pa2p-swap-ref', title: 'void swap(int &a, int &b)', level: 1,
  desc: `<p>Write a definition for function <code>swap</code> that swaps two numbers that are stored in two different variables, e.g. a and b. This function passes its arguments <b>by reference</b>.</p>`,
  tests: hide([sw(2, 3, false), sw(-7, 10, false), sw(5, 5, false), sw(0, 123, false)]),
  solution: `void swap(int &a, int &b)
{
    int temp = a;
    a = b;
    b = temp;
}`,
}),
P({
  id: 'pa2p-swap-ptr', title: 'void swap(int *a, int *b)', level: 1,
  desc: `<p>Write a definition for function <code>swap</code> that swaps two numbers that are stored in two different variables, e.g. a and b. This function passes its arguments <b>using pointers</b>.</p>`,
  tests: hide([sw(2, 3, true), sw(-7, 10, true), sw(5, 5, true), sw(0, 123, true)]),
  solution: `void swap(int *a, int *b)
{
    int temp = *a;
    *a = *b;
    *b = temp;
}`,
})
  );

  var EXP = {
 "pa2p-odd-even": [
  "The Odd values in the array are:\n3\n5\n1\n7\n33\n57\n49\n137\n12\n8\n2\n10\n",
  "The Odd values in the array are:\n1\n3\n5\n7\n45\n3\n67\n8\n8\n6\n4\n2\n",
  "The Odd values in the array are:\n1\n3\n5\n7\n9\n11\n13\n15\n17\n19\n21\n23\n",
  "The Odd values in the array are:\n24\n22\n20\n18\n16\n14\n12\n10\n8\n6\n4\n2\n",
  "The Odd values in the array are:\n-3\n-7\n99\n1\n13\n15\n14\n12\n100\n-6\n4\n0\n"
 ],
 "pa2p-init-transpose": [
  "1 3 5 7 \n9 11 13 15 \n17 19 21 23 \n",
  "1 3 5 7 \n9 11 13 15 \n17 19 21 23 \n\n1 9 17 \n3 11 19 \n5 13 21 \n7 15 23 \n",
  "4 23 7 \n8 42 7 \n15 0 7 \n16 -1 7 \n",
  "1 5 \n2 6 \n3 7 \n4 8 \n",
  "1 3 5 7 \n9 11 13 15 \n17 19 21 23 \n24\n"
 ],
 "pa2p-power": [
  "1\n",
  "0\n",
  "1\n",
  "1\n",
  "1\n",
  "1\n",
  "10\n"
 ],
 "pa2p-swap-ref": [
  "Before swapping\na = 2\nb = 3\n\nAfter swapping\na = 3\nb = 2\n",
  "Before swapping\na = -7\nb = 10\n\nAfter swapping\na = 10\nb = -7\n",
  "Before swapping\na = 5\nb = 5\n\nAfter swapping\na = 5\nb = 5\n",
  "Before swapping\na = 0\nb = 123\n\nAfter swapping\na = 123\nb = 0\n"
 ],
 "pa2p-swap-ptr": [
  "Before swapping\na = 2\nb = 3\n\nAfter swapping\na = 3\nb = 2\n",
  "Before swapping\na = -7\nb = 10\n\nAfter swapping\na = 10\nb = -7\n",
  "Before swapping\na = 5\nb = 5\n\nAfter swapping\na = 5\nb = 5\n",
  "Before swapping\na = 0\nb = 123\n\nAfter swapping\na = 123\nb = 0\n"
 ]
};
  window.PROBLEM_EXPECTED = window.PROBLEM_EXPECTED || {};
  for (var id in EXP) window.PROBLEM_EXPECTED[id] = EXP[id];
})();
