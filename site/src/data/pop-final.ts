// Past final exam, CCA101 / CPT111, first semester 2025/2026. The questions are reworded; the code is as in the paper.
// The answers are ours, not an official marking scheme. Every program here is compiled and run by scripts/check-final.mjs.
export interface Part {
  id: string; label: string; marks: number; topic: string; notes: string;
  q: string; code?: string; data?: { name: string; text: string }[];
  /** short answer first, then the reasons */
  answer: string; sol?: string; why: string;
  /** a complete program the reader can run */
  run?: { code: string; stdin?: string };
  /** a coding question on the site that goes with this part */
  more?: { href: string; label: string };
}
export interface Question { n: number; title: string; intro?: string; parts: Part[] }

export const ARMSTRONG = `#include <iostream>
using namespace std;

int main() {
    int num;

    cout << "Enter a number: ";
    cin >> num;

    // 1. count the digits
    int digits = 0;
    int temp = num;
    while (temp > 0) {
        digits++;
        temp /= 10;
    }

    // 2. add each digit raised to the power of digits
    int sum = 0;
    temp = num;
    while (temp > 0) {
        int digit = temp % 10;
        int power = 1;
        for (int i = 1; i <= digits; i++)
            power *= digit;
        sum += power;
        temp /= 10;
    }

    // 3. compare with the original number
    if (num <= 0)
        cout << "Please enter a positive integer." << endl;
    else if (sum == num)
        cout << num << " is an Armstrong number." << endl;
    else
        cout << num << " is not an Armstrong number." << endl;

    return 0;
}`;

export const ADD_REVIEW = `void addReview() {
    string userID, review, hotel;
    int rating;

    cout << "User ID: ";
    getline(cin, userID);

    cout << "Rating (1-5): ";
    cin >> rating;
    while (rating < 1 || rating > 5) {
        cout << "Rating must be 1 to 5: ";
        cin >> rating;
    }
    cin.ignore();                 // remove the newline left by cin >>

    cout << "Review: ";
    getline(cin, review);
    cout << "Hotel name: ";
    getline(cin, hotel);

    ofstream outFile(REVIEWS_FILE, ios::app);   // append, keep the old reviews
    if (!outFile) {
        cout << "Cannot open the file." << endl;
        return;
    }
    outFile << userID << '\\t' << rating << '\\t' << review << '\\t' << hotel << endl;
    outFile.close();

    cout << "Review added." << endl;
}`;

export const TOP_THREE = `// helper: reads the whole file and returns the average rating of one hotel
double averageRating(string wanted) {
    ifstream inFile(REVIEWS_FILE);
    string userID, review, hotel;
    int rating, count = 0;
    double total = 0;

    while (getline(inFile, userID, '\\t') && inFile >> rating) {
        inFile.ignore();                  // skip the tab after the rating
        getline(inFile, review, '\\t');
        getline(inFile, hotel);
        if (hotel == wanted) {
            total += rating;
            count++;
        }
    }
    inFile.close();

    if (count == 0) return 0;
    return total / count;
}

void topThreeHotels() {
    ifstream inFile(REVIEWS_FILE);
    if (!inFile) {
        cout << "Cannot open the file." << endl;
        return;
    }

    string userID, review, hotel;
    int rating;
    string first = "", second = "", third = "";
    double avg1 = 0, avg2 = 0, avg3 = 0;

    while (getline(inFile, userID, '\\t') && inFile >> rating) {
        inFile.ignore();
        getline(inFile, review, '\\t');
        getline(inFile, hotel);

        // already in the top three: do not count it twice
        if (hotel == first || hotel == second || hotel == third)
            continue;

        double avg = averageRating(hotel);

        if (avg > avg1) {
            third = second;   avg3 = avg2;
            second = first;   avg2 = avg1;
            first = hotel;    avg1 = avg;
        } else if (avg > avg2) {
            third = second;   avg3 = avg2;
            second = hotel;   avg2 = avg;
        } else if (avg > avg3) {
            third = hotel;    avg3 = avg;
        }
    }
    inFile.close();

    cout << "Top 3 hotels by average rating:" << endl;
    if (first != "")  cout << "1. " << first << " (" << avg1 << ")" << endl;
    if (second != "") cout << "2. " << second << " (" << avg2 << ")" << endl;
    if (third != "")  cout << "3. " << third << " (" << avg3 << ")" << endl;
}`;

export const HEIGHTS = `#include <iostream>
using namespace std;

double sum(double values[], int size);   // function prototype

int main() {
    double heights[10] = {5.2, 6.3, 5.8, 4.9, 5.2, 5.7, 6.7, 7.1, 5.10, 6.0};

    cout << "Sum of heights = " << sum(heights, 10) << endl;

    return 0;
}

double sum(double values[], int size) {
    double total = 0;
    for (int i = 0; i < size; i++)
        total += values[i];
    return total;
}`;

export const TEMP = `int temp[3][4] = { {6, 8, 12, 9},
                   {17, 5, 10, 6},
                   {14, 13, 16, 20} };`;

export const DIVIDE = `void divide(double first, double second) {
    if (first != 0)
        cout << second / first << endl;
    else
        cout << "The second number cannot be divided by the first number "
             << "because the first number is 0." << endl;
}`;

export const FINAL_FN = `int compute(int first, int second) {
    int final = first * 2 + second;
    return final;
}`;

export const NUMPTR = `numptr = &num;   // numptr now holds the address of num
*numptr = 10;    // change the value at that address`;

export const POINTERS = `#include <iostream>
using namespace std;

int main() {
    int x;
    int y;
    int *p = &x;
    int *q = &y;
    x = 35;
    y = 46;
    p = q;
    *p = 27;
    cout << x << " " << y << endl;
    cout << *p << " " << *q << endl;
    return 0;
}`;

export const TRACE = `#include <iostream>
using namespace std;

int main() {
    int total = 0;

    for (int x = 1; x <= 8; x++) {
        if (x % 3 == 0) continue;

        total += x;
        cout << "Processing " << x << ", total = " << total << endl;

        if (total > 15) {
            cout << "Threshold reached." << endl;
            break;
        }
    }
    cout << "Final total = " << total << endl;
    return 0;
}`;

export const DISTANCE = `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    float distance;

    distance = 1.495979E11;
    cout << "The Sun is " << distance << " meters away.\\n";
    cout << fixed << setprecision(0);
    cout << "The Sun is " << distance << " meters away.\\n";
    return 0;
}`;

export const REVIEWS = `U101\t5\tExcellent service and clean room\tGrand Imperial Hotel
U101\t5\tLoved the facilities and friendly staff\tSeaview Resort
U102\t4\tComfortable stay and good WiFi\tCityView Hotel
U102\t3\tAverage experience, room was small\tCityView Hotel
U102\t5\tSuperb hospitality\tSunrise Deluxe Hotel
U103\t5\tRoom was spacious and modern\tUrban Heights Hotel
U103\t4\tGood value for money\tUrban Heights Hotel
U103\t2\tAircond not cold, slow service\tBayfront Lodge
U101\t3\tDecent hotel, nothing special\tBayfront Lodge
`;

const box = (x: number, y: number, w: number, t: string) => `<rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="40"/><text x="${x}" y="${y + 5}">${t}</text>`;
const io = (x: number, y: number, w: number, t: string) => `<path d="M${x - w / 2 + 14} ${y - 20}H${x + w / 2}L${x + w / 2 - 14} ${y + 20}H${x - w / 2}Z"/><text x="${x}" y="${y + 5}">${t}</text>`;
const dia = (x: number, y: number, t: string) => `<path d="M${x} ${y - 40}L${x + 100} ${y}L${x} ${y + 40}L${x - 100} ${y}Z"/><text x="${x}" y="${y + 5}">${t}</text>`;
const oval = (x: number, y: number, t: string) => `<rect x="${x - 50}" y="${y - 18}" width="100" height="36" rx="18"/><text x="${x}" y="${y + 5}">${t}</text>`;
const arrow = (d: string) => `<path class="line" d="${d}" marker-end="url(#ah)"/>`;
const lab = (x: number, y: number, t: string) => `<text class="lab" x="${x}" y="${y}">${t}</text>`;
const FLOWCHART = `<div class="table-wrap"><svg class="flow" viewBox="0 0 640 790" role="img" aria-label="Flowchart: start, set total to 0 and x to 1, then loop while x is at most 8. If x divides by 3, go straight to x plus 1. Otherwise add x to total and print. If total is above 15, print Threshold reached and leave the loop. Otherwise x plus 1 and test again. At the end print Final total and stop.">
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path class="head" d="M0 0L10 5L0 10Z"/></marker></defs>
${oval(260, 30, 'Start')}${arrow('M260 48V73')}${box(260, 95, 200, 'total = 0, x = 1')}${arrow('M260 115V138')}
${dia(260, 180, 'x &lt;= 8?')}${arrow('M260 220V248')}${lab(278, 238, 'Yes')}${arrow('M360 180H520V643')}${lab(380, 172, 'No')}
${dia(260, 290, 'x % 3 == 0?')}${arrow('M260 330V373')}${lab(278, 352, 'No')}${arrow('M160 290H75V408')}${lab(138, 282, 'Yes')}${lab(112, 345, 'continue')}
${box(260, 395, 200, 'total = total + x')}${arrow('M260 415V443')}${io(260, 465, 200, 'Print x and total')}${arrow('M260 485V518')}
${dia(260, 560, 'total &gt; 15?')}${arrow('M160 560H75V452')}${lab(138, 552, 'No')}${arrow('M260 600V643')}${lab(278, 624, 'Yes')}
${box(75, 430, 104, 'x = x + 1')}${arrow('M23 430H8V180H158')}
${io(260, 665, 200, 'Print "Threshold reached."')}${arrow('M353 665H425')}${lab(388, 655, 'break')}
${io(520, 665, 200, 'Print "Final total"')}${arrow('M520 685V728')}${oval(520, 748, 'End')}</svg></div>`;

export const FINAL: Question[] = [
  { n: 1, title: 'Reading code and loops', parts: [
    { id: 'q1a', label: '1(a)', marks: 3, topic: 'Loops', notes: 'loops',
      q: '<p>What must be true about <code>num</code> for this function to return true?</p>',
      code: `bool checkNumber(int num) {
    int r = 0, temp = num;
    while (temp > 0) {
        r = r * 10 + (temp % 10);
        temp /= 10;
    }
    return (num == r);
}`,
      answer: '<p>It returns true when <code>num</code> is a <b>palindrome</b>: the number is the same when its digits are reversed, for example 121 or 1331.</p>',
      why: `<p>Follow one number through the loop. <code>temp % 10</code> takes the last digit, <code>r * 10 + digit</code> puts it at the end of <code>r</code>, and <code>temp /= 10</code> removes it from <code>temp</code>. So <code>r</code> becomes the reverse of <code>num</code>.</p>
<table><thead><tr><th>temp</th><th>temp % 10</th><th>r after the line</th></tr></thead><tbody><tr><td>123</td><td>3</td><td>3</td></tr><tr><td>12</td><td>2</td><td>32</td></tr><tr><td>1</td><td>1</td><td>321</td></tr></tbody></table>
<p>At the end 123 is not equal to 321, so the result is false. With 121 the reverse is also 121, so it is true.</p>
<p>For 3 marks, say what the loop does (reverses the digits), what is compared (the original and the reverse), and the name (palindrome).</p>` },
    { id: 'q1b', label: '1(b)', marks: 3, topic: 'Loops', notes: 'loops',
      q: '<p>Describe the pattern of the values this program prints.</p>',
      code: `cin >> n;
int p = 0, q = 1, r;

for (int i = 1; i <= n; i++) {
    cout << p << " ";
    r = p + q;
    p = q;
    q = r;
}`,
      answer: '<p>It prints the first <code>n</code> numbers of the <b>Fibonacci sequence</b>, starting from 0. Each number is the sum of the two before it: 0 1 1 2 3 5 8 …</p>',
      why: `<p><code>p</code> is the number to print now and <code>q</code> is the next one. Each time, <code>r</code> gets their sum, then both variables move one step forward.</p>
<table><thead><tr><th>i</th><th>printed (p)</th><th>r = p + q</th><th>new p</th><th>new q</th></tr></thead><tbody><tr><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>2</td><td>1</td><td>2</td><td>1</td><td>2</td></tr><tr><td>3</td><td>1</td><td>3</td><td>2</td><td>3</td></tr><tr><td>4</td><td>2</td><td>5</td><td>3</td><td>5</td></tr><tr><td>5</td><td>3</td><td>8</td><td>5</td><td>8</td></tr></tbody></table>
<p>A full answer says three things: the name, the rule (sum of the previous two), and that there are <code>n</code> values.</p>` },
    { id: 'q1c', label: '1(c)', marks: 3, topic: 'Loops', notes: 'loops',
      q: '<p>Which numbers are added to <code>sum</code>?</p>',
      code: `int sum = 0;
for (int i = 1; i <= 20; i++) {
    if (i % 2 == 0) continue; // Skip even numbers
    sum += i;
}`,
      answer: '<p>The <b>odd numbers from 1 to 20</b>: 1, 3, 5, …, 19. The final value of <code>sum</code> is 100.</p>',
      why: `<p><code>i % 2 == 0</code> is true for even numbers. <code>continue</code> then skips the rest of the loop body and goes to <code>i++</code>, so <code>sum += i</code> runs only for odd numbers.</p>
<p>There are 10 odd numbers from 1 to 19. The sum of the first k odd numbers is k², so the sum is 10² = 100.</p>
<p><code>continue</code> does not end the loop. That is <code>break</code>. Mixing them up is the common mistake here.</p>` },
    { id: 'q1d', label: '1(d)', marks: 3, topic: 'Loops', notes: 'loops',
      q: '<p>Explain the output of this program.</p>',
      code: `cout << "Enter a positive integer: ";
cin >> num;

for (int i = 1; i <= 12; i++) {
    cout << num << " x " << i << " = " << num * i << endl;
}`,
      answer: '<p>It prints the <b>multiplication table</b> of the number the user enters, from 1 to 12, one line for each.</p>',
      why: `<p>If the user enters 7, the output starts and ends like this:</p>
<pre class="code">7 x 1 = 7
7 x 2 = 14
...
7 x 12 = 84</pre>
<p><code>num</code> stays the same and <code>i</code> goes from 1 to 12, so there are 12 lines. Give a small example like this in your answer. It shows the format as well as the idea.</p>` },
    { id: 'q1ei', label: '1(e)(i)', marks: 4, topic: 'Loops', notes: 'loops',
      q: '<p>Trace this program step by step in a table. Show how the variables change, and exactly when <code>continue</code> and <code>break</code> run. The next three parts use the same program.</p>',
      code: `int total = 0;

for (int x = 1; x <= 8; x++) {
    if (x % 3 == 0) continue;

    total += x;
    cout << "Processing " << x << ", total = " << total << endl;

    if (total > 15) {
        cout << "Threshold reached." << endl;
        break;
    }
}
cout << "Final total = " << total << endl;`,
      answer: `<table><thead><tr><th>x</th><th>x % 3 == 0?</th><th>total</th><th>total &gt; 15?</th><th>What happens</th></tr></thead><tbody>
<tr><td>1</td><td>no</td><td>1</td><td>no</td><td>prints Processing 1, total = 1</td></tr>
<tr><td>2</td><td>no</td><td>3</td><td>no</td><td>prints Processing 2, total = 3</td></tr>
<tr><td>3</td><td><b>yes</b></td><td>3</td><td>not tested</td><td><b>continue</b>, nothing printed</td></tr>
<tr><td>4</td><td>no</td><td>7</td><td>no</td><td>prints Processing 4, total = 7</td></tr>
<tr><td>5</td><td>no</td><td>12</td><td>no</td><td>prints Processing 5, total = 12</td></tr>
<tr><td>6</td><td><b>yes</b></td><td>12</td><td>not tested</td><td><b>continue</b>, nothing printed</td></tr>
<tr><td>7</td><td>no</td><td>19</td><td><b>yes</b></td><td>prints Processing 7, total = 19, then Threshold reached., then <b>break</b></td></tr></tbody></table>`,
      why: `<p>Use one row for each value of <code>x</code> and one column for each condition. That makes the <code>continue</code> and <code>break</code> rows easy to see.</p>
<p><code>continue</code> runs at x = 3 and x = 6. <code>break</code> runs at x = 7. There is no row for x = 8, because the loop has already ended.</p>`, run: { code: TRACE } },
    { id: 'q1eii', label: '1(e)(ii)', marks: 2, topic: 'Loops', notes: 'loops',
      q: '<p>What is the final value of <code>total</code>?</p>',
      answer: '<p><b>19</b></p>',
      why: '<p>1 + 2 + 4 + 5 + 7 = 19. The values 3 and 6 are skipped, and 8 is never reached. The last line printed is <code>Final total = 19</code>.</p>' },
    { id: 'q1eiii', label: '1(e)(iii)', marks: 2, topic: 'Loops', notes: 'loops',
      q: '<p>What is the program made to do?</p>',
      answer: '<p>It adds the numbers from 1 to 8 that are <b>not multiples of 3</b>, and stops early once the total is <b>more than 15</b>.</p>',
      why: '<p>Describe the purpose, not each line. One mark is likely for the skipping rule and one for the stopping rule, so write both.</p>' },
    { id: 'q1eiv', label: '1(e)(iv)', marks: 5, topic: 'Flowcharts', notes: 'psm',
      q: '<p>Draw a flowchart of the program.</p>',
      answer: FLOWCHART,
      why: `<p>Use the right shapes: oval for start and end, rectangle for a calculation, parallelogram for input or output, diamond for a decision.</p>
<p>There are three decisions, and every diamond needs two arrows with Yes and No. Check these three paths, because marks are easy to lose there:</p>
<ul><li>The <code>continue</code> path goes to <code>x = x + 1</code>, not straight to <code>x &lt;= 8</code>.</li><li>The <code>break</code> path leaves the loop and goes to "Final total".</li><li>The normal path goes to <code>x = x + 1</code> and back to <code>x &lt;= 8</code>.</li></ul>` },
  ] },
  { n: 2, title: 'Output format, a full program and files', parts: [
    { id: 'q2ai', label: '2(a)(i)', marks: 1, topic: 'Output format', notes: 'expressions',
      q: '<p>What does this code print?</p>',
      code: `float distance;

distance = 1.495979E11;
cout << "The Sun is " << distance << " meters away.\\n";`,
      answer: '<pre class="code">The Sun is 1.49598e+11 meters away.</pre>',
      why: '<p><code>cout</code> shows 6 significant digits by default. The number is too big for 6 digits, so C++ uses exponential notation. 1.495979 rounded to 6 digits is 1.49598.</p>', run: { code: DISTANCE } },
    { id: 'q2aii', label: '2(a)(ii)', marks: 2, topic: 'Output format', notes: 'expressions',
      q: '<p>How can you display <code>distance</code> in full, without the exponent?</p>',
      answer: '<p>Use the <code>fixed</code> manipulator, with <code>setprecision(0)</code> to remove the decimal places:</p>',
      sol: `#include <iomanip>

cout << fixed << setprecision(0) << distance;`,
      why: '<p><code>fixed</code> turns off exponential notation. After <code>fixed</code>, <code>setprecision(n)</code> means n digits after the decimal point. Without <code>setprecision(0)</code> you get 149597896704.000000. <code>setprecision</code> needs <code>#include &lt;iomanip&gt;</code>.</p>' },
    { id: 'q2aiii', label: '2(a)(iii)', marks: 2, topic: 'Data types', notes: 'cpp-intro',
      q: '<p>After that change the output is 149597896704, not 149597900000. Why?</p>',
      answer: '<p>A <code>float</code> has only about <b>7 significant digits</b> of precision. 149597900000 cannot be stored exactly, so the computer stores the <b>nearest value a float can hold</b>, which is 149597896704.</p>',
      why: `<p>A float uses 32 bits, and only 24 of them hold the digits of the number. At this size, two neighbouring float values are 16384 apart, so most whole numbers are missing.</p>
<p><code>fixed</code> did not cause the error. The value was already stored that way, and <code>fixed</code> only shows all its digits. A <code>double</code> has about 15 digits, so it shows 149597900000.</p>` },
    { id: 'q2b', label: '2(b)', marks: 5, topic: 'Loops', notes: 'loops',
      q: `<p>Complete the program. It asks for a positive integer and checks whether it is an <b>Armstrong number</b>: a number equal to the sum of its digits, each raised to the power of the number of digits.</p>
<p>Examples: 153 = 1³ + 5³ + 3³, and 1634 = 1⁴ + 6⁴ + 3⁴ + 4⁴. Every one-digit number is an Armstrong number too.</p>`,
      code: `#include <iostream>
using namespace std;

int main() {
    int num;

    cout << "Enter a number: ";
    cin >> num;...`,
      answer: '<p>Count the digits first, then add the powers, then compare:</p>', sol: ARMSTRONG,
      why: `<p>You need the number of digits before you can calculate any power, so there are two loops. Each loop makes <code>temp</code> smaller, so copy <code>num</code> into <code>temp</code> again before the second one.</p>
<ul><li>Do not change <code>num</code> itself. You need it for the last comparison.</li><li>Do not write the power as 3. That works for 153 but not for 1634.</li><li><code>pow()</code> returns a <code>double</code>, which can give a wrong last digit when you store it in an <code>int</code>. A small loop is safer.</li></ul>`,
      run: { code: ARMSTRONG, stdin: '1634' }, more: { href: 'pop/practice/armstrong/', label: 'Write it yourself and check it' } },
    { id: 'q2ci', label: '2(c)(i)', marks: 5, topic: 'Files', notes: 'files',
      q: `<p>A hotel review system uses two text files with a <b>tab</b> between the fields. <code>users.txt</code> has the user ID, name, country, state, membership and points. <code>reviews.txt</code> has the user ID, a rating from 1 to 5, the review and the hotel name. A menu in <code>main</code> reads the choice, calls <code>cin.ignore()</code>, and then calls the function for that choice.</p>
<p>The file names are global: <code>string USERS_FILE = "users.txt";</code> and <code>string REVIEWS_FILE = "reviews.txt";</code></p>
<p>Write <code>addReview()</code>. It asks the user for a review and writes it into the file. Arrays are not allowed.</p>`,
      data: [{ name: 'reviews.txt', text: REVIEWS }],
      answer: '<p>Read the four values, open the file in <b>append</b> mode, and write one line with tabs:</p>', sol: ADD_REVIEW,
      why: `<ul><li><code>ios::app</code> is the most important part. Without it, <code>ofstream</code> deletes all the old reviews.</li>
<li>The review and the hotel name have spaces, so use <code>getline</code>. <code>cin &gt;&gt;</code> stops at the first space.</li>
<li><code>cin &gt;&gt; rating</code> leaves a newline behind. Without <code>cin.ignore()</code>, the next <code>getline</code> reads an empty line.</li>
<li>Keep the same order and the same tabs as the file, or the other functions cannot read the new line.</li>
<li>Checking 1 to 5 is not asked for directly, but the paper says ratings are from 1 to 5, so it is good to include.</li></ul>`,
      more: { href: 'pop/practice/?topic=Files', label: 'More file questions' } },
    { id: 'q2cii', label: '2(c)(ii)', marks: 10, topic: 'Files', notes: 'files',
      q: '<p>Write <code>topThreeHotels()</code>. It reads <code>reviews.txt</code> and finds the three hotels with the highest <b>average</b> rating. Arrays are not allowed. You may add helper functions.</p>',
      answer: '<p>Use a helper that reads the file and returns the average of <b>one</b> hotel. The main function goes through the file and keeps the best three in ordinary variables:</p>', sol: TOP_THREE,
      why: `<p>Without arrays you cannot store every hotel. You can read the file again as many times as you need, so split the problem in two: "what is the average of this hotel?" and "is it in the best three?".</p>
<p>When a new average is the best, the old first becomes second and the old second becomes third. Move them <b>from the bottom up</b> (third, then second, then first), or you lose a value.</p>
<p>With the file above, the averages are:</p>
<table><thead><tr><th>Hotel</th><th>Ratings</th><th>Average</th></tr></thead><tbody><tr><td>Grand Imperial Hotel</td><td>5</td><td>5</td></tr><tr><td>Seaview Resort</td><td>5</td><td>5</td></tr><tr><td>CityView Hotel</td><td>4, 3</td><td>3.5</td></tr><tr><td>Sunrise Deluxe Hotel</td><td>5</td><td>5</td></tr><tr><td>Urban Heights Hotel</td><td>5, 4</td><td>4.5</td></tr><tr><td>Bayfront Lodge</td><td>2, 3</td><td>2.5</td></tr></tbody></table>
<p>So it prints Grand Imperial Hotel, Seaview Resort and Sunrise Deluxe Hotel. Hotels with the same average stay in file order, because the code uses <code>&gt;</code> and not <code>&gt;=</code>.</p>
<ul><li>A hotel appears on many lines. Skip it if it is already in the top three, or it takes two places.</li><li>Make <code>total</code> a <code>double</code>. With two <code>int</code> values, 7 / 2 gives 3 and not 3.5.</li><li>This is worth 10 marks. If you run out of time, still write the file reading loop and the helper, because they can earn part of the marks.</li></ul>` },
  ] },
  { n: 3, title: 'Functions and arrays', parts: [
    { id: 'q3a', label: '3(a)', marks: 15, topic: 'Arrays', notes: 'arrays-fn',
      q: `<p>An array <code>heights</code> of 10 <code>double</code> values is passed to a function named <code>sum</code>. The function takes the array and an integer for its size, and returns the sum of the values. The values are 5.2, 6.3, 5.8, 4.9, 5.2, 5.7, 6.7, 7.1, 5.10, 6.0.</p>
<p>Write the complete program with <code>main</code> and <code>sum</code> that calculates and displays the sum.</p>`,
      answer: '<p>The program prints <code>Sum of heights = 58</code>.</p>', sol: HEIGHTS,
      why: `<p>This is 15 marks for a short program, so write every part: <code>#include</code>, <code>using namespace std</code>, the prototype, the array with its values, the call, the output, and the function definition.</p>
<ul><li>In the call, write only the array name: <code>sum(heights, 10)</code>. Writing <code>heights[]</code> or <code>heights[10]</code> there is wrong.</li><li>Return type <code>double</code>, and <code>total</code> also <code>double</code>. An <code>int</code> total loses the decimal part each time.</li><li>Set <code>total</code> to 0 before the loop.</li><li>Use <code>i &lt; size</code>, not <code>i &lt;= size</code>. The last index is 9.</li></ul>`,
      run: { code: HEIGHTS }, more: { href: 'pop/practice/?topic=Arrays', label: 'More array questions' } },
    { id: 'q3b', label: '3(b)', marks: 5, topic: '2D arrays', notes: 'week12',
      q: '<p>Declare a two-dimensional <code>int</code> array <code>temp</code> with three rows and four columns. Row 1 is 6, 8, 12, 9. Row 2 is 17, 5, 10, 6. Row 3 is 14, 13, 16, 20.</p>',
      answer: '', sol: TEMP,
      why: '<p>The order is always <code>[rows][columns]</code>, so three rows and four columns is <code>[3][4]</code>. Each row has its own braces, with a comma between rows and a semicolon at the end. <code>int temp[][4]</code> is also correct, because C++ can count the rows, but the number of columns must be written.</p>' },
    { id: 'q3c', label: '3(c)', marks: 5, topic: 'Functions', notes: 'week9',
      q: '<p>Work out the result of <code>double x3 = k(g(2) + h(2));</code> and show your steps.</p>',
      code: `double f (double x) {return g(x) + sqrt (h(x));}
double g (double x) {return 4 * h(x);}
double h (double x) {return x * x + k(x) - 1;}
double k (double x) {return 2 * (x + 1);}`,
      answer: `<p><b>x3 = 92</b></p>
<pre class="code">k(2) = 2 * (2 + 1)     = 6
h(2) = 2 * 2 + k(2) - 1 = 4 + 6 - 1 = 9
g(2) = 4 * h(2)        = 4 * 9 = 36
g(2) + h(2)            = 36 + 9 = 45
k(45) = 2 * (45 + 1)   = 92</pre>`,
      why: '<p>Start with the function that calls no other function. Here that is <code>k</code>. Then do <code>h</code>, then <code>g</code>. The value inside the brackets must be finished before the outer <code>k</code> can run.</p><p><code>f</code> is not used at all. It is there to distract you, so do not spend time on it.</p>',
      more: { href: 'pop/practice/?topic=' + encodeURIComponent('Week 9 functions'), label: 'More function questions' } },
  ] },
  { n: 4, title: 'Writing functions, and pointers', parts: [
    { id: 'q4a', label: '4(a)', marks: 7, topic: 'Functions', notes: 'week9',
      q: '<p>Write a <code>void</code> function that takes two decimal numbers. If the first is not zero, it prints the second divided by the first. Otherwise it prints a message that the second number cannot be divided by the first because the first is 0.</p>',
      answer: '', sol: DIVIDE,
      why: `<ul><li>Read the order carefully: it is <b>second / first</b>, not first / second.</li><li>"Decimal numbers" means <code>double</code> parameters.</li><li>A <code>void</code> function prints the result itself. It does not return a value.</li><li>Only the function definition is asked for, so <code>main</code> is not needed.</li></ul>`,
      run: { code: `#include <iostream>\nusing namespace std;\n\n${DIVIDE}\n\nint main() {\n    divide(4, 10);\n    divide(0, 10);\n    return 0;\n}` } },
    { id: 'q4b', label: '4(b)', marks: 9, topic: 'Functions', notes: 'week9',
      q: '<p>Write an <code>int</code> function with two <code>int</code> parameters. It multiplies the first by two, adds the second, and stores the result in a local variable called <code>final</code>. Then it returns <code>final</code>.</p>',
      answer: '', sol: FINAL_FN,
      why: `<p>For 9 marks, check each part: return type <code>int</code>, a function name, two parameters each with its own type, the local variable <code>final</code>, the calculation, and <code>return</code>.</p>
<ul><li><code>int first, second</code> is wrong in a parameter list. Write <code>int first, int second</code>.</li><li>Do not print inside the function. The question says to return the value to the caller.</li><li><code>final</code> has a special meaning in classes, but C++ still allows it as a variable name.</li></ul>
<p>Example: <code>compute(5, 3)</code> returns 5 × 2 + 3 = 13.</p>`,
      run: { code: `#include <iostream>\nusing namespace std;\n\n${FINAL_FN}\n\nint main() {\n    cout << compute(5, 3) << endl;\n    return 0;\n}` } },
    { id: 'q4c', label: '4(c)', marks: 5, topic: 'Pointers', notes: 'pointers',
      q: '<p>Write C++ statements that use <code>numptr</code> to change the value of <code>num</code> to 10.</p>',
      code: `int num;
int *numptr;`,
      answer: '', sol: NUMPTR,
      why: `<p>There are two steps. The <b>address operator</b> <code>&amp;</code> gives the address of <code>num</code>, and the <b>indirection operator</b> <code>*</code> reaches the variable at that address.</p>
<ul><li><code>numptr = 10;</code> is wrong. It tries to store 10 as an address.</li><li><code>*numptr = 10;</code> without the first line is also wrong, because the pointer does not point to anything yet.</li><li><code>num = 10;</code> gives the right value, but the question says to use <code>numptr</code>.</li></ul>` },
    { id: 'q4d', label: '4(d)', marks: 4, topic: 'Pointers', notes: 'pointers',
      q: '<p>What does this code print?</p>',
      code: `int x;
int y;
int *p = &x;
int *q = &y;
x = 35;
y = 46;
p = q;
*p = 27;
cout << x << " " << y << endl;
cout << *p << " " << *q << endl;`,
      answer: '<pre class="code">35 27\n27 27</pre>',
      why: `<p>The important line is <code>p = q;</code>. It copies the <b>address</b>, so now both pointers point to <code>y</code>. Then <code>*p = 27</code> changes <code>y</code>, not <code>x</code>.</p>
<table><thead><tr><th>After this line</th><th>x</th><th>y</th><th>p points to</th><th>q points to</th></tr></thead><tbody><tr><td><code>y = 46;</code></td><td>35</td><td>46</td><td>x</td><td>y</td></tr><tr><td><code>p = q;</code></td><td>35</td><td>46</td><td><b>y</b></td><td>y</td></tr><tr><td><code>*p = 27;</code></td><td>35</td><td><b>27</b></td><td>y</td><td>y</td></tr></tbody></table>
<p>If the line were <code>*p = *q;</code>, it would copy the value 46 into <code>x</code> instead. In the printed paper the semicolon after <code>*p = 27</code> is missing. That looks like a typing mistake, so it is added here.</p>`,
      run: { code: POINTERS }, more: { href: 'pop/practice/?topic=Pointers', label: 'More pointer questions' } },
  ] },
];
