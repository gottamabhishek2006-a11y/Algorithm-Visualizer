// src/algorithms.ts
export const ALGORITHMS: Record<string, any> = {
  'bubble-sort': {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    pseudocode: [
      'for i = 0 .. n-2:',
      '  for j = 0 .. n-i-2:',
      '    if a[j] > a[j+1]: swap',
      'return a'
    ],
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    js: `function run(input, emit){
      const a = input.array.slice();
      const n = a.length;
      for (let i = 0; i < n-1; i++){
        for (let j = 0; j < n-i-1; j++){
          emit({line:1, snapshot: a.slice(), vars:{i,j}, event:'compare'});
          if (a[j] > a[j+1]){
            [a[j], a[j+1]] = [a[j+1], a[j]];
            emit({line:2, snapshot: a.slice(), vars:{i,j}, event:'swap'});
          }
        }
      }
      emit({line:3, snapshot: a.slice(), event:'done'});
      return a;
    }`
  },

  'selection-sort': {
    id: 'selection-sort',
    name: 'Selection Sort',
    pseudocode: [
      'for i = 0 .. n-2:',
      '  minIndex = i',
      '  for j = i+1 .. n-1:',
      '    if a[j] < a[minIndex]: minIndex = j',
      '  swap a[i] and a[minIndex]',
      'return a'
    ],
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    js: `function run(input, emit){
      const a = input.array.slice();
      const n = a.length;
      for(let i=0;i<n-1;i++){
        let minIndex = i;
        for(let j=i+1;j<n;j++){
          emit({line:2,snapshot:a.slice(), vars:{i,j,minIndex}, event:'compare'});
          if(a[j]<a[minIndex]) minIndex=j;
        }
        if(minIndex!==i){
          [a[i], a[minIndex]]=[a[minIndex], a[i]];
          emit({line:4, snapshot:a.slice(), vars:{i,minIndex}, event:'swap'});
        }
      }
      emit({line:5, snapshot:a.slice(), event:'done'});
      return a;
    }`
  },

  'insertion-sort': {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    pseudocode: [
      'for i = 1 .. n-1:',
      '  key = a[i]',
      '  j = i-1',
      '  while j >= 0 and a[j] > key:',
      '    a[j+1] = a[j]',
      '    j = j-1',
      '  a[j+1] = key',
      'return a'
    ],
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    js: `function run(input, emit){
      const a = input.array.slice();
      const n = a.length;
      for(let i=1;i<n;i++){
        const key = a[i]; let j=i-1;
        emit({line:2, snapshot:a.slice(), vars:{i,j,key}, event:'select'});
        while(j>=0 && a[j]>key){
          a[j+1]=a[j];
          emit({line:4, snapshot:a.slice(), vars:{i,j,key}, event:'shift'});
          j--;
        }
        a[j+1]=key;
        emit({line:6, snapshot:a.slice(), vars:{i,j,key}, event:'insert'});
      }
      emit({line:7, snapshot:a.slice(), event:'done'});
      return a;
    }`
  },

  'linear-search': {
    id:'linear-search',
    name:'Linear Search',
    pseudocode:[
      'for i = 0 .. n-1:',
      '  if a[i] == target: return i',
      'return -1'
    ],
    timeComplexity:'O(n)',
    spaceComplexity:'O(1)',
    js:`function run(input, emit){
      const a=input.array.slice();
      const target=input.target;
      for(let i=0;i<a.length;i++){
        emit({line:1, snapshot:a.slice(), vars:{i,target}, event:'compare'});
        if(a[i]===target){
          emit({line:2, snapshot:a.slice(), vars:{i,target}, event:'found'});
          return [i];
        }
      }
      emit({line:3, snapshot:a.slice(), event:'not found'});
      return [-1];
    }`
  },

  'binary-search': {
    id:'binary-search',
    name:'Binary Search',
    pseudocode:[
      'l=0; r=n-1',
      'while l<=r:',
      '  mid=(l+r)//2',
      '  if a[mid]==target: return mid',
      '  else if a[mid]<target: l=mid+1',
      '  else: r=mid-1',
      'return -1'
    ],
    timeComplexity:'O(log n)',
    spaceComplexity:'O(1)',
    js:`function run(input, emit){
      const a=input.array.slice().sort((x,y)=>x-y);
      const target=input.target;
      let l=0,r=a.length-1;
      while(l<=r){
        let mid=Math.floor((l+r)/2);
        emit({line:3, snapshot:a.slice(), vars:{l,r,mid,target}, event:'compare'});
        if(a[mid]===target){
          emit({line:4, snapshot:a.slice(), vars:{mid,target}, event:'found'});
          return [mid];
        }else if(a[mid]<target) l=mid+1;
        else r=mid-1;
      }
      emit({line:7, snapshot:a.slice(), event:'not found'});
      return [-1];
    }`
  },

  'fibonacci': {
    id:'fibonacci',
    name:'Fibonacci',
    pseudocode:['fib(0)=0','fib(1)=1','fib(n)=fib(n-1)+fib(n-2)'],
    timeComplexity:'O(n)',
    spaceComplexity:'O(n)',
    js:`function run(input, emit){
      const n = input.n||10;
      const fib=[0,1];
      emit({line:1, snapshot:fib.slice(), event:'start'});
      for(let i=2;i<n;i++){
        fib[i]=fib[i-1]+fib[i-2];
        emit({line:2, snapshot:fib.slice(), vars:{i}, event:'compute'});
      }
      emit({line:3, snapshot:fib.slice(), event:'done'});
      return fib;
    }`
  },

  'palindrome': {
    id:'palindrome',
    name:'Palindrome Check',
    pseudocode:['check if string == reversed string'],
    timeComplexity:'O(n)',
    spaceComplexity:'O(n)',
    js:`function run(input, emit){
      const s=input.str||'racecar';
      const arr=s.split('');
      const rev=arr.slice().reverse();
      emit({line:1, snapshot:arr, event:'start'});
      const res = arr.join('')===rev.join('');
      emit({line:2, snapshot:arr, event:'done', note:res?'Palindrome':'Not Palindrome'});
      return [res];
    }`
  },

  'bfs': {
    id:'bfs',
    name:'BFS',
    pseudocode:[
      'enqueue root',
      'while queue not empty:',
      '  node = dequeue',
      '  for each neighbor: if not visited enqueue'
    ],
    timeComplexity:'O(V+E)',
    spaceComplexity:'O(V)',
    js:`function run(input, emit){
      const graph=input.graph||{0:[1,2],1:[2],2:[0,3],3:[3]};
      const start=input.start||0;
      const visited=[];
      const q=[start];
      emit({line:1, snapshot:q.slice(), event:'start'});
      while(q.length){
        const node=q.shift();
        if(visited.includes(node)) continue;
        visited.push(node);
        emit({line:2, snapshot:visited.slice(), vars:{node}, event:'visit'});
        (graph[node]||[]).forEach(n=>{
          if(!visited.includes(n)) q.push(n);
        });
      }
      emit({line:3, snapshot:visited.slice(), event:'done'});
      return visited;
    }`
  },

  // More algorithms like DFS, Quick Sort, Towers of Hanoi, Tree Traversals, AVL, Dijkstra
  // can be appended here following the same structure
};
