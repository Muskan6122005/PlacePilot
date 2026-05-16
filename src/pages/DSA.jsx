import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Check, Code2, Layers, ChevronRight, Terminal, BookOpen, Brain, Star, Clock } from 'lucide-react';
import clsx from 'clsx';

const topics = [
  { 
    id: 'arrays', 
    name: 'Arrays & Hashing', 
    total: 25, 
    solved: 12, 
    difficulty: 'Easy',
    problems: [
      { name: 'Two Sum', link: 'https://leetcode.com/problems/two-sum/', status: 'completed' },
      { name: 'Contains Duplicate', link: 'https://leetcode.com/problems/contains-duplicate/', status: 'completed' },
      { name: 'Valid Anagram', link: 'https://leetcode.com/problems/valid-anagram/', status: 'completed' },
      { name: 'Group Anagrams', link: 'https://leetcode.com/problems/group-anagrams/', status: 'in-progress' },
      { name: 'Top K Frequent Elements', link: 'https://leetcode.com/problems/top-k-frequent-elements/', status: 'pending' },
      { name: 'Product of Array Except Self', link: 'https://leetcode.com/problems/product-of-array-except-self/', status: 'pending' },
      { name: 'Valid Sudoku', link: 'https://leetcode.com/problems/valid-sudoku/', status: 'pending' },
      { name: 'Longest Consecutive Sequence', link: 'https://leetcode.com/problems/longest-consecutive-sequence/', status: 'pending' },
      { name: 'Encode and Decode Strings', link: 'https://leetcode.com/problems/encode-and-decode-strings/', status: 'pending' },
    ]
  },
  { 
    id: 'pointers', 
    name: 'Two Pointers', 
    total: 15, 
    solved: 5, 
    difficulty: 'Medium',
    problems: [
      { name: 'Valid Palindrome', link: 'https://leetcode.com/problems/valid-palindrome/', status: 'completed' },
      { name: 'Two Sum II', link: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/', status: 'completed' },
      { name: '3Sum', link: 'https://leetcode.com/problems/3sum/', status: 'pending' },
      { name: 'Container With Most Water', link: 'https://leetcode.com/problems/container-with-most-water/', status: 'pending' },
      { name: 'Trapping Rain Water', link: 'https://leetcode.com/problems/trapping-rain-water/', status: 'pending' },
      { name: 'Remove Element', link: 'https://leetcode.com/problems/remove-element/', status: 'pending' },
    ]
  },
  { 
    id: 'window', 
    name: 'Sliding Window', 
    total: 12, 
    solved: 3, 
    difficulty: 'Medium',
    problems: [
      { name: 'Best Time to Buy/Sell Stock', link: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/', status: 'completed' },
      { name: 'Longest Substring Without Repeating Characters', link: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', status: 'pending' },
      { name: 'Longest Repeating Character Replacement', link: 'https://leetcode.com/problems/longest-repeating-character-replacement/', status: 'pending' },
      { name: 'Permutation in String', link: 'https://leetcode.com/problems/permutation-in-string/', status: 'pending' },
      { name: 'Minimum Window Substring', link: 'https://leetcode.com/problems/minimum-window-substring/', status: 'pending' },
      { name: 'Sliding Window Maximum', link: 'https://leetcode.com/problems/sliding-window-maximum/', status: 'pending' },
    ]
  },
  { 
    id: 'stack', 
    name: 'Stack', 
    total: 10, 
    solved: 4, 
    difficulty: 'Medium',
    problems: [
      { name: 'Valid Parentheses', link: 'https://leetcode.com/problems/valid-parentheses/', status: 'completed' },
      { name: 'Min Stack', link: 'https://leetcode.com/problems/min-stack/', status: 'completed' },
      { name: 'Evaluate Reverse Polish Notation', link: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/', status: 'pending' },
      { name: 'Generate Parentheses', link: 'https://leetcode.com/problems/generate-parentheses/', status: 'pending' },
      { name: 'Daily Temperatures', link: 'https://leetcode.com/problems/daily-temperatures/', status: 'pending' },
      { name: 'Car Fleet', link: 'https://leetcode.com/problems/car-fleet/', status: 'pending' },
      { name: 'Largest Rectangle in Histogram', link: 'https://leetcode.com/problems/largest-rectangle-in-histogram/', status: 'pending' },
    ]
  },
  { 
    id: 'binary-search', 
    name: 'Binary Search', 
    total: 15, 
    solved: 2, 
    difficulty: 'Medium',
    problems: [
      { name: 'Binary Search', link: 'https://leetcode.com/problems/binary-search/', status: 'completed' },
      { name: 'Search a 2D Matrix', link: 'https://leetcode.com/problems/search-a-2d-matrix/', status: 'pending' },
      { name: 'Koko Eating Bananas', link: 'https://leetcode.com/problems/koko-eating-bananas/', status: 'pending' },
      { name: 'Search in Rotated Sorted Array', link: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/', status: 'pending' },
      { name: 'Find Minimum in Rotated Sorted Array', link: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/', status: 'pending' },
      { name: 'Median of Two Sorted Arrays', link: 'https://leetcode.com/problems/median-of-two-sorted-arrays/', status: 'pending' },
    ]
  },
  { 
    id: 'trees', 
    name: 'Trees & Graphs', 
    total: 40, 
    solved: 2, 
    difficulty: 'Hard',
    problems: [
      { name: 'Invert Binary Tree', link: 'https://leetcode.com/problems/invert-binary-tree/', status: 'completed' },
      { name: 'Maximum Depth of Binary Tree', link: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/', status: 'completed' },
      { name: 'Binary Tree Level Order Traversal', link: 'https://leetcode.com/problems/binary-tree-level-order-traversal/', status: 'pending' },
      { name: 'Subtree of Another Tree', link: 'https://leetcode.com/problems/subtree-of-another-tree/', status: 'pending' },
      { name: 'Diameter of Binary Tree', link: 'https://leetcode.com/problems/diameter-of-binary-tree/', status: 'pending' },
      { name: 'Balanced Binary Tree', link: 'https://leetcode.com/problems/balanced-binary-tree/', status: 'pending' },
      { name: 'Same Tree', link: 'https://leetcode.com/problems/same-tree/', status: 'pending' },
      { name: 'Lowest Common Ancestor of a BST', link: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/', status: 'pending' },
      { name: 'Binary Tree Right Side View', link: 'https://leetcode.com/problems/binary-tree-right-side-view/', status: 'pending' },
      { name: 'Kth Smallest Element in a BST', link: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/', status: 'pending' },
      { name: 'Word Ladder', link: 'https://leetcode.com/problems/word-ladder/', status: 'pending' },
    ]
  },
  { 
    id: 'dp', 
    name: 'Dynamic Programming', 
    total: 35, 
    solved: 0, 
    difficulty: 'Hard',
    problems: [
      { name: 'Climbing Stairs', link: 'https://leetcode.com/problems/climbing-stairs/', status: 'pending' },
      { name: 'Min Cost Climbing Stairs', link: 'https://leetcode.com/problems/min-cost-climbing-stairs/', status: 'pending' },
      { name: 'House Robber', link: 'https://leetcode.com/problems/house-robber/', status: 'pending' },
      { name: 'House Robber II', link: 'https://leetcode.com/problems/house-robber-ii/', status: 'pending' },
      { name: 'Longest Palindromic Substring', link: 'https://leetcode.com/problems/longest-palindromic-substring/', status: 'pending' },
      { name: 'Palindromic Substrings', link: 'https://leetcode.com/problems/palindromic-substrings/', status: 'pending' },
      { name: 'Decode Ways', link: 'https://leetcode.com/problems/decode-ways/', status: 'pending' },
      { name: 'Coin Change', link: 'https://leetcode.com/problems/coin-change/', status: 'pending' },
      { name: 'Maximum Product Subarray', link: 'https://leetcode.com/problems/maximum-product-subarray/', status: 'pending' },
      { name: 'Word Break', link: 'https://leetcode.com/problems/word-break/', status: 'pending' },
      { name: 'Longest Increasing Subsequence', link: 'https://leetcode.com/problems/longest-increasing-subsequence/', status: 'pending' },
    ]
  },
  { 
    id: 'bit', 
    name: 'Bit Manipulation', 
    total: 8, 
    solved: 0, 
    difficulty: 'Medium',
    problems: [
      { name: 'Single Number', link: 'https://leetcode.com/problems/single-number/', status: 'pending' },
      { name: 'Number of 1 Bits', link: 'https://leetcode.com/problems/number-of-1-bits/', status: 'pending' },
      { name: 'Counting Bits', link: 'https://leetcode.com/problems/counting-bits/', status: 'pending' },
      { name: 'Reverse Bits', link: 'https://leetcode.com/problems/reverse-bits/', status: 'pending' },
      { name: 'Missing Number', link: 'https://leetcode.com/problems/missing-number/', status: 'pending' },
      { name: 'Sum of Two Integers', link: 'https://leetcode.com/problems/sum-of-two-integers/', status: 'pending' },
    ]
  }
];

const platforms = [
  { name: 'LeetCode', url: 'https://leetcode.com', color: 'hover:text-yellow-500 hover:border-yellow-500/50' },
  { name: 'HackerRank', url: 'https://hackerrank.com', color: 'hover:text-green-500 hover:border-green-500/50' },
  { name: 'CodeStudio', url: 'https://codingninjas.com/codestudio', color: 'hover:text-orange-500 hover:border-orange-500/50' },
  { name: 'NeetCode', url: 'https://neetcode.io', color: 'hover:text-blue-500 hover:border-blue-500/50' },
];

export default function DSA() {
  const [activeTab, setActiveTab] = useState('roadmap');
  const [expandedTopic, setExpandedTopic] = useState(null);
  const [syncing, setSyncing] = useState(false);

  const toggleTopic = (id) => {
    setExpandedTopic(expandedTopic === id ? null : id);
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => setSyncing(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-serif text-academia-gold flex items-center gap-3">
            <Code2 className="w-8 h-8 text-future-cyan" />
            DSA Tracker
          </h1>
          <p className="text-academia-parchment/60 font-mono mt-2">Master algorithms, conquer interviews.</p>
        </div>
        <button 
          onClick={handleSync}
          disabled={syncing}
          className="btn-cyber flex items-center gap-2 text-xs py-2 group"
        >
          <div className={clsx("w-4 h-4 rounded-full border border-future-cyan flex items-center justify-center", syncing && "animate-spin")}>
            <Terminal className="w-2 h-2" />
          </div>
          {syncing ? 'Syncing Progress...' : 'Sync with External APIs'}
        </button>
      </div>

      <div className="flex gap-4 border-b border-white/10 pb-4 overflow-x-auto custom-scrollbar">
        {['roadmap', 'platforms', 'daily', 'resources'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={clsx(
              "px-6 py-2 font-mono text-sm capitalize transition-all rounded-md whitespace-nowrap border",
              activeTab === tab 
                ? "bg-future-cyan/10 text-future-cyan border-future-cyan/30 shadow-[0_0_15px_rgba(0,240,255,0.1)]" 
                : "text-academia-parchment/60 border-transparent hover:text-white hover:bg-white/5"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'roadmap' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((topic, i) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={clsx(
                "glass-panel transition-all duration-300 overflow-hidden group",
                expandedTopic === topic.id ? "ring-2 ring-future-cyan/30 h-auto" : "h-fit hover:border-future-cyan/20"
              )}
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-serif text-white group-hover:text-future-cyan transition-colors">{topic.name}</h3>
                  <span className={clsx(
                    "text-[10px] font-mono px-2 py-0.5 rounded border",
                    topic.difficulty === 'Easy' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                    topic.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                    'bg-red-500/10 text-red-400 border-red-500/20'
                  )}>
                    {topic.difficulty}
                  </span>
                </div>
                
                <div className="mb-2 flex justify-between text-[10px] font-mono text-academia-parchment/40 uppercase tracking-widest">
                  <span>Knowledge Depth</span>
                  <span className="text-academia-parchment/80">{topic.solved} / {topic.total} Completed</span>
                </div>
                <div className="w-full bg-dark-900 rounded-full h-1.5 overflow-hidden mb-4 border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(topic.solved / topic.total) * 100}%` }}
                    className="bg-gradient-to-r from-future-cyan to-future-neonPurple h-full shadow-[0_0_10px_rgba(0,240,255,0.5)]" 
                  />
                </div>

                <button 
                  onClick={() => toggleTopic(topic.id)}
                  className={clsx(
                    "w-full btn-cyber text-[10px] uppercase tracking-[0.2em] py-2 flex justify-center items-center gap-2 transition-all",
                    expandedTopic === topic.id ? "bg-future-cyan text-dark-950 border-future-cyan" : "group-hover:border-future-cyan/50"
                  )}
                >
                  <Terminal className={clsx("w-3 h-3", expandedTopic === topic.id ? "animate-pulse" : "")} /> 
                  {expandedTopic === topic.id ? 'Close Archive' : 'Open Archive'}
                </button>
              </div>

              <AnimatePresence>
                {expandedTopic === topic.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6 border-t border-white/5 bg-white/[0.02]"
                  >
                    <div className="pt-4 space-y-2">
                      <p className="text-[10px] font-mono text-academia-gold uppercase tracking-[0.2em] mb-3">Priority Problem Sets:</p>
                      {topic.problems.map((prob, idx) => (
                        <div key={idx} className="flex items-center justify-between group/prob p-2 hover:bg-white/5 rounded-lg transition-all">
                          <div className="flex items-center gap-3">
                            {prob.status === 'completed' ? (
                              <div className="w-4 h-4 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center">
                                <Check className="w-2.5 h-2.5 text-green-400" />
                              </div>
                            ) : prob.status === 'in-progress' ? (
                              <div className="w-4 h-4 rounded-full border-2 border-yellow-400 border-t-transparent animate-spin" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border border-white/10 group-hover/prob:border-future-cyan/50 transition-colors" />
                            )}
                            <span className={clsx(
                              "text-sm font-mono transition-colors",
                              prob.status === 'completed' ? "text-academia-parchment/40" : "text-academia-parchment/80 group-hover/prob:text-white"
                            )}>{prob.name}</span>
                          </div>
                          <a 
                            href={prob.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-1.5 hover:bg-future-cyan/10 rounded-full transition-all opacity-0 group-hover/prob:opacity-100"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-future-cyan" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'platforms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((platform, i) => (
            <motion.a
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              key={platform.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-panel p-8 flex flex-col items-center justify-center gap-4 transition-all duration-300 border border-white/5 hover:-translate-y-2 group ${platform.color}`}
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Code2 className="w-6 h-6" />
              </div>
              <span className="text-xl font-serif">{platform.name}</span>
              <div className="flex items-center gap-1 text-[10px] font-mono opacity-40 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
                External Link <ExternalLink className="w-3 h-3" />
              </div>
            </motion.a>
          ))}
        </div>
      )}

      {activeTab === 'daily' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-10 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-future-cyan to-transparent opacity-30" />
          
          <div className="w-20 h-20 bg-future-cyan/5 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-future-cyan/20 group hover:rotate-12 transition-transform">
            <Terminal className="w-10 h-10 text-future-cyan" />
          </div>
          
          <h2 className="text-3xl font-serif text-academia-gold mb-4">Daily Neural Sync</h2>
          <p className="text-academia-parchment/60 mb-10 max-w-lg mx-auto font-mono text-sm">
            Accessing current market patterns. Today's protocol focuses on high-frequency algorithmic structures.
          </p>

          <div className="inline-block p-8 border border-future-cyan/20 rounded-2xl bg-future-cyan/[0.03] mb-8 relative group hover:border-future-cyan/40 transition-all max-w-xl w-full">
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <span className="px-2 py-0.5 bg-future-emerald/10 text-future-emerald text-[10px] font-mono rounded border border-future-emerald/20">Active Now</span>
            </div>
            
            <div className="flex flex-col items-start text-left gap-4">
               <div className="flex gap-2">
                  <span className="px-3 py-1 bg-yellow-500/10 text-yellow-400 text-[10px] font-mono rounded border border-yellow-500/20 uppercase tracking-widest flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Medium
                  </span>
                  <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-mono rounded border border-blue-500/20 uppercase tracking-widest flex items-center gap-1">
                    <Brain className="w-3 h-3" /> DP
                  </span>
               </div>
               <div>
                  <h3 className="text-2xl font-serif text-white mb-2">Longest Palindromic Substring</h3>
                  <p className="text-sm text-academia-parchment/40 font-mono">Top asked at Google, Meta, and Amazon.</p>
               </div>
               <div className="w-full flex justify-between items-center pt-4 border-t border-white/5">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full bg-dark-900 border border-white/10 flex items-center justify-center">
                        <Check className="w-3 h-3 text-future-cyan/50" />
                      </div>
                    ))}
                    <div className="text-[10px] font-mono text-academia-parchment/40 ml-4">+42 Scholars solving</div>
                  </div>
                  <button className="btn-primary py-2 px-6 flex items-center gap-2">
                    Initialize <ChevronRight className="w-4 h-4" />
                  </button>
               </div>
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'resources' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
          {[
            { title: 'Big O Cheat Sheet', icon: BookOpen, desc: 'Critical reference for time and space complexities. Essential for onsite rounds.', link: '#' },
            { title: 'STL Mastery Guide', icon: Layers, desc: 'How to use C++ Containers, Iterators and Algorithms with 100% efficiency.', link: '#' },
            { title: 'Pattern Recognition', icon: Terminal, desc: 'Template based approaches for Sliding Window, DFS/BFS and Backtracking.', link: '#' }
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-8 group cursor-pointer hover:border-future-cyan/30 transition-all flex flex-col"
            >
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-future-cyan/10 transition-all">
                <item.icon className="w-7 h-7 text-future-cyan group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-xl font-serif text-white mb-3 flex items-center gap-2">
                {item.title} <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
              </h3>
              <p className="text-sm text-academia-parchment/60 leading-relaxed flex-grow">{item.desc}</p>
              <button className="mt-6 text-[10px] font-mono text-future-cyan uppercase tracking-widest flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                Access PDF <Download className="w-3 h-3" />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

const ArrowUpRight = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
);

const Download = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
);


