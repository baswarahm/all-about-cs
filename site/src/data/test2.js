// Six reproducible papers. Variants reuse methods and change inputs.
import { theory } from './test2-theory.js';
export function questions(v, mixed=true) {
  const n=v+3, x=n+8, y=n*3+10, k=v+1;
  const a=Array.from({length:10},(_,i)=>x+3*i);
  const array=`int a[] = {${a.join(', ')}};\n`;
  const q=[];
  // The first option is the key before the deterministic paper shuffle.
  function ask(prompt,code,options,why){
    const choices=options.map(String);
    const correct=choices[0];
    for(let i=3;i>0;i--){
      const j=random(i+1);
      [choices[i],choices[j]]=[choices[j],choices[i]];
    }
    q.push({prompt,code,choices,correct,why});
  }
  let seed=92371+k*717;
  function random(limit){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return (seed>>>12)%limit;
  }
  const out="What is printed?";
  const type=['int','double','char','long','float','short'][v];
  ask(`Which declaration makes p point to ${type} variable value?`,`${type} value = ${n};`,
    [`${type} *p = &value;`,`${type} *p = value;`,`${type} p = &value;`,`${type} *p = *value;`],
    `&value produces the address. Its type is ${type}*, which matches p.`);
  ask(out,`int x = ${x}, y = ${y};\nint *p = &x;\n*p += ${k};\np = &y;\n*p -= 2;\ncout << x << " " << y;`,
    [`${x+k} ${y-2}`,`${x} ${y-2}`,`${x+k-2} ${y}`,`${x+k} ${y}`],
    `The first write changes x to ${x+k}. Reassigning p redirects the second write to y.`);
  const addr=0x1200+32*v;
  const hex=i=>'0x'+i.toString(16).toUpperCase();
  ask('Assume a flat byte-addressed machine and 4-byte ints. What address does p hold afterwards?',
    `int a[20];\nint *p = a; // ${hex(addr)}\np += ${n};`,
    [4*n,n,4*(n-1),4*(n+1)].map(i=>hex(addr+i)),
    `Add ${n} × 4 = ${4*n} bytes to the starting address.`);
  ask(out,array+`int *p = a + ${k};\ncout << *(p + 2);`,[a[k+2],a[k],a[0],a[k]+2],
    `Start at index ${k}. Move two elements to index ${k+2} before reading.`);
  ask(out,array+`int *p = &a[${n}];\ncout << *p${v%2?'--':'++'} << " ";\ncout << *p;`,
    [`${a[n]} ${a[n+(v%2?-1:1)]}`,`${a[n]} ${a[n]}`,`${a[n]} ${a[n]+(v%2?-1:1)}`,`${a[n-1]} ${a[n+1]}`],
    `Postfix applies to p. Read the old element, then move the pointer one position ${v%2?'left':'right'}.`);
  ask('Which statement is ill-formed in standard C++?',`int a[30];\nint *p = a + ${n};`,
    [['p *= 2;','p /= 2;','p = p + p;','p %= 2;','p = 5;','p = &p;'][v],'--p;',`p += ${k};`,'*p = 0;'],
    'Increment, decrement and integer offsets work within this array. Writing zero through p changes an element. The remaining expression has incompatible operand types.');
  ask(out,`void change(int *p, int y) {\n  *p += y;\n  y = 0;\n}\n// in main\nint a = ${n}, b = ${x};\nchange(&a, b);\ncout << a << " " << b;`,
    [`${n+x} ${x}`,`${n+x} 0`,`${n} 0`,`${n} ${x}`],
    'The pointer reaches a, but y holds a copy of b. Setting y to zero leaves b unchanged.');
  ask('Which expression reads the same element as the final line?',`int data[20] = {};\nint *p = &data[${k}];\ndata[${n}];`,
    ['*(p + 2)','*p + 2',`*(p + ${n})`,'&p[2]'],
    `p starts at index ${k}. Dereference after adding ${n} − ${k} = 2. &p[2] gives an address.`);
  ask(out,`int a[20];\nint *p = a + ${k};\nint *q = a + ${k+n};\ncout << q - p;`,
    [n,-n,4*n,k+n],`Subtract the indices, ${k+n} − ${k}. Pointer subtraction counts elements.`);
  ask('Which single statement correctly releases this allocation?',`${type} *p = new ${type}[${n}];`,
    ['delete[] p;','delete p;','delete[] &p;','p = nullptr;'],
    'Pair new[] with delete[]. Clearing a pointer alone loses access to the allocation.');
  const r=n,c=n+2;
  const decl=`int m[${r}][${c}] = {};`;
  ask('How many integers does m hold?',decl,[r*c,r+c,r*(c-1),r*c*4],
    `Each of the ${r} rows holds ${c} integers. Count elements, not bytes.`);
  ask('Which assignment sets the last cell?',decl,
    [[r-1,c-1],[r,c],[c-1,r-1],[r-1,c]].map(([i,j])=>`m[${i}][${j}] = 72;`),
    `Both indices start at zero. Subtract one from each dimension.`);
  const matrix=`int m[3][3] = {\n  {${x}, 2, 3}, {4, ${y}, 6}, {7, 8, ${n}}\n};\n`;
  ask(out,matrix+`int s = 0;\nfor (int i=0; i<3; ++i)\n  s += m[i][${v%2?'2-i':'i'}];\ncout << s;`,
    [v%2?y+10:x+y+n,v%2?x+y+n:y+10,y+10+x+n+20,y],
    v%2?`The other diagonal runs top right to bottom left. Add 3 + ${y} + 7.`:`Equal indices trace the main diagonal. Add ${x} + ${y} + ${n}.`);
  ask(out,matrix+`int total = 0;\nfor (int i=0; i<3; ++i)\n  total += m${v%2?'[0][i]':'[i][1]'};\ncout << total;`,
    [v%2?x+5:y+10,v%2?y+10:x+5,n+15,y],
    v%2?`The row stays at zero. Add ${x}, 2 and 3.`:`The column stays at one. Add 2, ${y} and 8.`);
  ask('Which parameter accepts m without copying it?',decl,
    [`int a[][${c}]`,`int a[][${r}]`,'int **a','int a[][]'],
    `Each row contains ${c} ints. The compiler needs that width to find the next row.`);
  ask(out,`int b[2][3] = {{${x}, ${k}}, {${y}}};\ncout << b[0][2] + b[1][0];`,
    [y,x+y,k+y,'Undefined behaviour'],`Missing entries in this initializer become zero. Add 0 + ${y}.`);
  ask('How many border cells are printed, counting each corner once?',decl+`\nfor (int i=0; i<${r}; ++i)\n  for (int j=0; j<${c}; ++j)\n    if (i==0 || j==0 || i==${r-1} || j==${c-1})\n      cout << m[i][j];`,
    [2*(r+c)-4,2*(r+c),r*c,2*(r+c)-2],
    `Two complete rows give ${2*c}. Two sides add ${2*(r-2)} more after excluding the corners.`);
  ask(out,matrix+`int best = m[0][${v%2?2:0}];\nfor (int i=1; i<3; ++i)\n  if (m[i][${v%2?2:0}] > best) best = m[i][${v%2?2:0}];\ncout << best;`,
    [v%2?Math.max(6,n):x,y,3,4],
    v%2?`Compare 3, 6 and ${n} in the last column.`:`Compare ${x}, 4 and 7 in the first column.`);
  ask(out,`void bump(int a[], int n) {\n  for (int i=0; i<n; i+=2) a[i] += ${k};\n}\n// in main\nint a[] = {${x}, 2, ${y}};\nbump(a, 3);\ncout << a[1] + a[2];`,
    [2+y+k,2+y,2+y+2*k,x+y+2*k],
    `Indices 0 and 2 change in the caller. The output adds 2 to ${y+k}.`);
  ask('Which replacement returns the arithmetic mean without truncation for any nonempty array with a sum fitting in int?',
    `double mean(const int a[], int n) {\n  int s = 0;\n  for (int i=0; i<n; ++i) s += a[i];\n  return /* replace */;\n}\n// Example input: {${x}, ${x+1}}`,
    ['double(s) / n','double(s / n)','s / n','s / (n + 1.0)'],
    `Convert before dividing. The example mean is ${x+0.5}. Converting an integer quotient afterwards loses the fraction.`);
  // Shuffle after the original set so existing attempts keep their choice order.
  if(mixed){
    for(const [slot,[concept,variants]] of Object.entries(theory)){
      const [prompt,key,b,c,d,why]=variants[v];
      ask(prompt,'',[key,b,c,d],why);
      q[slot]={...q.pop(),concept};
    }
  }
  return q;
}

export function written(v){
  const tasks=[];
  function pair(title,first,second){
    tasks.push({title,parts:[first,second]});
  }
  const read=['Write void read(int a[], int n) to read n integers. Keep asking for each value until it is in [0, 9]. Assume numeric input.',
`void read(int a[], int n) {
  for (int i = 0; i < n; ++i) {
    do { cin >> a[i]; }
    while (a[i] < 0 || a[i] > 9);
  }
}`,['Correct header','Visit all n positions','Read into the current position','Repeat for both invalid ranges']];
  const mean=['Write double mean(const int a[], int n) for n > 0. Keep fractional results.',
`double mean(const int a[], int n) {
  double sum = 0;
  for (int i = 0; i < n; ++i)
    sum += a[i];
  return sum / n;
}`,['Correct header','Start a floating total at zero','Visit and add all n values','Return the average']];
  const high=['Write int top(const int a[], int n) to return the index of the first maximum. Assume n > 0. Negative values are possible.',
`int top(const int a[], int n) {
  int best = 0;
  for (int i = 1; i < n; ++i)
    if (a[i] > a[best]) best = i;
  return best;
}`,['Correct header','Start with a valid index','Scan and update on strict increase','Return the index']];
  const bars=(symbol,desc)=>[`Write a complete program using part (a). Read five validated row widths, then call void draw(const int a[], int n). Define draw to print ${desc}, one line per entry. A zero width gives a blank line. For 3 1 0 2 4 the output is\n${[3,1,0,2,4].map(w=>symbol.repeat(w)).join('\n')}`,
`void draw(const int a[], int n) {
  for (int i = 0; i < n; ++i) {
    for (int j = 0; j < a[i]; ++j)
      cout << '${symbol}';
    cout << '\\n';
  }
}
int main() {
  int a[5];
  read(a, 5);
  draw(a, 5);
}`,['Declare the array and call both functions','Correct draw header and row loop','Print exactly the requested width','End every row, including empty rows']];
  const grid=(cols,diagonal)=>[
    [`Write int ${diagonal?'diagonal':'border'}(const int m[][${cols}]) to sum the ${diagonal?'main diagonal':'outer border, counting corners once'} of a ${cols} × ${cols} matrix.`,
`int ${diagonal?'diagonal':'border'}(const int m[][${cols}]) {
  int sum = 0;
  for (int i = 0; i < ${cols}; ++i)
${diagonal?'    sum += m[i][i];':`    for (int j = 0; j < ${cols}; ++j)
      if (i == 0 || j == 0 || i == ${cols-1} || j == ${cols-1})
        sum += m[i][j];`}
  return sum;
}`,['Correct fixed width','Initialize and loop within bounds','Include exactly the required entries','Return the sum']],
    [`Write void report(const int m[][${cols}]) to print the maximum in each column, one per line. Write main to read the square matrix row by row, print the result of (a) on its own line and call report. Values may all be negative.`,
`void report(const int m[][${cols}]) {
  for (int j = 0; j < ${cols}; ++j) {
    int best = m[0][j];
    for (int i = 1; i < ${cols}; ++i)
      if (m[i][j] > best) best = m[i][j];
    cout << best << '\\n';
  }
}
int main() {
  int m[${cols}][${cols}];
  for (auto &row : m)
    for (int &x : row) cin >> x;
  cout << ${diagonal?'diagonal':'border'}(m) << '\\n';
  report(m);
}`,['Correct function and column loop','Reset best from each column','Scan rows and print each maximum','Read matrix and call both functions']]
  ];
  const sales=['Four stalls',['Red','Blue','Gold','Mint']];
  const names=(labels)=>[`Use parallel arrays for ${labels.join(', ')} and their four integer scores. Write main to read the scores, display each name beside its score, then use top to print the winning name. For 2 7 7 1 the winner is ${labels[1]}.`,
`int main() {
  string names[] = {${labels.map(s=>`"${s}"`).join(', ')}};
  int scores[4];
  for (int &x : scores) cin >> x;
  for (int i = 0; i < 4; ++i)
    cout << names[i] << " " << scores[i] << '\\n';
  cout << names[top(scores, 4)] << '\\n';
}`,['Parallel arrays in matching order','Read all four scores','Display paired entries','Use the returned index for the name']];
  const filter=(n)=>[`Write void above(const int a[], int n, double limit) to print every value strictly above limit in input order. Write main to read ${n} integers, print their mean on its own line using (a), then call above with that mean.`,
`void above(const int a[], int n, double limit) {
  for (int i = 0; i < n; ++i)
    if (a[i] > limit) cout << a[i] << '\\n';
}
int main() {
  int a[${n}];
  for (int &x : a) cin >> x;
  double avg = mean(a, ${n});
  cout << avg << '\\n';
  above(a, ${n}, avg);
}`,['Correct header and loop','Strict comparison and ordered output','Declare and read all values','Call mean, display it and pass it to above']];
  const signs=['Write int countSign(const int a[], int n, bool positive). Count strictly positive entries if positive is true, otherwise strictly negative entries. Exclude zero.',
`int countSign(const int a[], int n, bool positive) {
  int count = 0;
  for (int i = 0; i < n; ++i)
    if (positive ? a[i] > 0 : a[i] < 0) ++count;
  return count;
}`,['Header and initialization','Process n elements','Handle both signs and skip zeros','Return count']];
  const signReport=['Write main to read six changes in temperature, call countSign twice and display positive, negative and zero counts in that order. For 0 −3 2 5 0 1 print 3 1 2.',
`int main() {
  int a[6];
  for (int &x : a) cin >> x;
  int pos = countSign(a, 6, true);
  int neg = countSign(a, 6, false);
  cout << pos << " " << neg << " " << 6-pos-neg;
}`,['Read six changes','Call both modes correctly','Derive the zero count','Print all counts in order']];
  switch(v){
    case 0: pair('Print a star pattern',read,bars('*','left-aligned stars')); pair('Daily readings',mean,filter(6)); break;
    case 1: pair(sales[0],high,names(sales[1])); pair('Sensor grid',...grid(4,false)); break;
    case 2: pair('Temperature changes',signs,signReport); pair('Square table',...grid(3,true)); break;
    case 3: pair('Training scores',mean,filter(10)); pair('Team rankings',high,names(['Owls','Hawks','Bees','Rays'])); break;
    case 4: pair('Print a histogram',read,bars('#','one # per unit')); pair('Weather station',...grid(5,true)); break;
    case 5:
      pair('Two largest distinct even numbers',
        ['Write int largestEven(const int a[], int n, int limit). Return the largest nonnegative even entry strictly below limit, or −1 if none exists.',
`int largestEven(const int a[], int n, int limit) {
  int best = -1;
  for (int i = 0; i < n; ++i)
    if (a[i] % 2 == 0 && a[i] < limit && a[i] > best)
      best = a[i];
  return best;
}`,['Correct header','Initialize and return the sentinel if needed','Check evenness and the strict limit','Scan all entries and keep the maximum']],
        ['Write main to read eight integers from 0 to 100 inclusive. Use (a) twice to print the two largest distinct even values in descending order. Print −1 for a missing value. For 8 8 3 4 2 1 0 5 print 8 4.',
`int main() {
  int a[8];
  for (int &x : a) cin >> x;
  int first = largestEven(a, 8, 101);
  int second = largestEven(a, 8, first);
  cout << first << " " << second;
}`,['Read all eight values','Allow 100 in the first search','Exclude duplicates using the first result','Print both results including missing values']]);
      pair('Seating grid',...grid(3,false));
      break;
  }
  return tasks;
}
