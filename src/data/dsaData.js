export const questions = [
  { id: 'two-sum', name: 'Two Sum', platform: 'LeetCode', topic: 'Array, Hashing', difficulty: 'Easy', company: 'Amazon, Google', done: true },
  { id: 'contains-duplicate', name: 'Contains Duplicate', platform: 'LeetCode', topic: 'Hashing', difficulty: 'Easy', company: 'Amazon, Meta', done: true },
  { id: 'valid-anagram', name: 'Valid Anagram', platform: 'LeetCode', topic: 'String', difficulty: 'Easy', company: 'Google, Amazon', done: true },
  { id: 'valid-parentheses', name: 'Valid Parentheses', platform: 'LeetCode', topic: 'Stack', difficulty: 'Easy', company: 'Amazon, Meta', done: false },
  { id: 'merge-sorted-array', name: 'Merge Sorted Array', platform: 'LeetCode', topic: 'Array', difficulty: 'Easy', company: 'Microsoft, Adobe', done: false },
  { id: 'number-of-islands', name: 'Number of Islands', platform: 'LeetCode', topic: 'Graph', difficulty: 'Medium', company: 'Amazon, Meta', done: false },
  { id: 'lru-cache', name: 'LRU Cache', platform: 'LeetCode', topic: 'Design', difficulty: 'Medium', company: 'Amazon, Microsoft', done: false },
  { id: 'three-sum', name: '3Sum', platform: 'LeetCode', topic: 'Two Pointers', difficulty: 'Medium', company: 'Google', done: false },
  { id: 'coin-change', name: 'Coin Change', platform: 'LeetCode', topic: 'DP', difficulty: 'Medium', company: 'Google', done: false },
  { id: 'search-rotated-sorted-array', name: 'Search in Rotated Sorted Array', platform: 'LeetCode', topic: 'Binary Search', difficulty: 'Medium', company: 'Google', done: false },
  { id: 'word-ladder', name: 'Word Ladder', platform: 'LeetCode', topic: 'Graph', difficulty: 'Hard', company: 'Amazon, Google', done: false },
  { id: 'merge-k-sorted-lists', name: 'Merge K Sorted Lists', platform: 'LeetCode', topic: 'Heap', difficulty: 'Hard', company: 'Amazon, Microsoft', done: false },
  { id: 'median-two-sorted-arrays', name: 'Median of Two Sorted Arrays', platform: 'LeetCode', topic: 'Binary Search', difficulty: 'Hard', company: 'Google, Apple', done: false },
  { id: 'serialize-deserialize-binary-tree', name: 'Serialize and Deserialize Binary Tree', platform: 'LeetCode', topic: 'Trees', difficulty: 'Hard', company: 'Meta', done: false },
  { id: 'burst-balloons', name: 'Burst Balloons', platform: 'LeetCode', topic: 'DP', difficulty: 'Hard', company: 'Google', done: false },
];

export const roadmapSections = [
  {
    icon: '◈',
    title: 'Beginner Foundations',
    subtitle: 'Arrays, Strings, Mathematics, Recursion',
    questionIds: ['two-sum', 'contains-duplicate', 'valid-anagram', 'valid-parentheses', 'merge-sorted-array'],
  },
  {
    icon: '≡',
    title: 'Intermediate Structures',
    subtitle: 'Linked List, Stack, Queue, Hashing, Binary Search, Trees, BST',
    questionIds: ['number-of-islands', 'lru-cache', 'three-sum', 'coin-change', 'search-rotated-sorted-array'],
  },
  {
    icon: '▦',
    title: 'Advanced Interview Track',
    subtitle: 'Graphs, Dynamic Programming, Greedy, Tries, Segment Trees',
    questionIds: [
      'word-ladder',
      'merge-k-sorted-lists',
      'median-two-sorted-arrays',
      'serialize-deserialize-binary-tree',
      'burst-balloons',
    ],
  },
  {
    icon: '⌕',
    title: 'AI Mock Interview',
    subtitle: 'User selects topic, AI asks, evaluates, and gives optimization feedback',
    questionIds: [],
    locked: true,
  },
];

/** @deprecated Use buildRoadmap() from progressUtils instead */
export const roadmap = roadmapSections;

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
