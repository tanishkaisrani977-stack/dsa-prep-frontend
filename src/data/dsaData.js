export const questions = [
  { name: 'Two Sum', platform: 'LeetCode', topic: 'Array, Hashing', difficulty: 'Easy', company: 'Amazon, Google', done: true },
  { name: 'Contains Duplicate', platform: 'LeetCode', topic: 'Hashing', difficulty: 'Easy', company: 'Amazon, Meta', done: true },
  { name: 'Valid Anagram', platform: 'LeetCode', topic: 'String', difficulty: 'Easy', company: 'Google, Amazon', done: true },
  { name: 'Valid Parentheses', platform: 'LeetCode', topic: 'Stack', difficulty: 'Easy', company: 'Amazon, Meta', done: false },
  { name: 'Merge Sorted Array', platform: 'LeetCode', topic: 'Array', difficulty: 'Easy', company: 'Microsoft, Adobe', done: false },
  { name: 'Number of Islands', platform: 'LeetCode', topic: 'Graph', difficulty: 'Medium', company: 'Amazon, Meta', done: false },
  { name: 'LRU Cache', platform: 'LeetCode', topic: 'Design', difficulty: 'Medium', company: 'Amazon, Microsoft', done: false },
  { name: '3Sum', platform: 'LeetCode', topic: 'Two Pointers', difficulty: 'Medium', company: 'Google', done: false },
  { name: 'Coin Change', platform: 'LeetCode', topic: 'DP', difficulty: 'Medium', company: 'Google', done: false },
  { name: 'Search in Rotated Sorted Array', platform: 'LeetCode', topic: 'Binary Search', difficulty: 'Medium', company: 'Google', done: false },
  { name: 'Word Ladder', platform: 'LeetCode', topic: 'Graph', difficulty: 'Hard', company: 'Amazon, Google', done: false },
  { name: 'Merge K Sorted Lists', platform: 'LeetCode', topic: 'Heap', difficulty: 'Hard', company: 'Amazon, Microsoft', done: false },
  { name: 'Median of Two Sorted Arrays', platform: 'LeetCode', topic: 'Binary Search', difficulty: 'Hard', company: 'Google, Apple', done: false },
  { name: 'Serialize and Deserialize Binary Tree', platform: 'LeetCode', topic: 'Trees', difficulty: 'Hard', company: 'Meta', done: false },
  { name: 'Burst Balloons', platform: 'LeetCode', topic: 'DP', difficulty: 'Hard', company: 'Google', done: false },
];

export const roadmap = [
  {
    icon: '◈',
    title: 'Beginner Foundations',
    subtitle: 'Arrays, Strings, Mathematics, Recursion',
    solved: 9,
    total: 18,
    questions: questions.slice(0, 5),
  },
  {
    icon: '≡',
    title: 'Intermediate Structures',
    subtitle: 'Linked List, Stack, Queue, Hashing, Binary Search, Trees, BST',
    solved: 6,
    total: 28,
    questions: questions.slice(5, 10),
  },
  {
    icon: '▦',
    title: 'Advanced Interview Track',
    subtitle: 'Graphs, Dynamic Programming, Greedy, Tries, Segment Trees',
    solved: 5,
    total: 56,
    questions: questions.slice(10),
  },
  {
    icon: '⌕',
    title: 'AI Mock Interview',
    subtitle: 'User selects topic, AI asks, evaluates, and gives optimization feedback',
    solved: 0,
    total: 5,
    locked: true,
    questions: [],
  },
];

export const revisionSheets = [
  'Arrays',
  'Strings',
  'Hashing',
  'Linked List',
  'Stack',
  'Queue',
  'Binary Search',
  'Recursion & Backtracking',
  'Trees',
  'BST',
  'Heap',
  'Graph',
  'Greedy',
  'Dynamic Programming',
  'Trie & Segment Tree',
];

export const platformStats = [
  { label: 'LeetCode', value: 102 },
  { label: 'Codeforces', value: 28 },
  { label: 'GFG', value: 30 },
  { label: 'CodeChef', value: 12 },
  { label: 'HackerRank', value: 14 },
];
