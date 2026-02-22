// A curated list of 75 essential problems for DSA mastery, grouped by topic and split into days.
const dsaData = [
    {
        topic: 'Arrays & Hashing (Days 1 - 9)',
        problems: [
            { id: 'd01', day: 'Day 1', title: 'Two Sum', difficulty: 'Easy', link: 'https://leetcode.com/problems/two-sum/' },
            { id: 'd02', day: 'Day 2', title: 'Valid Anagram', difficulty: 'Easy', link: 'https://leetcode.com/problems/valid-anagram/' },
            { id: 'd03', day: 'Day 3', title: 'Contains Duplicate', difficulty: 'Easy', link: 'https://leetcode.com/problems/contains-duplicate/' },
            { id: 'd04', day: 'Day 4', title: 'Group Anagrams', difficulty: 'Medium', link: 'https://leetcode.com/problems/group-anagrams/' },
            { id: 'd05', day: 'Day 5', title: 'Top K Frequent Elements', difficulty: 'Medium', link: 'https://leetcode.com/problems/top-k-frequent-elements/' },
            { id: 'd06', day: 'Day 6', title: 'Product of Array Except Self', difficulty: 'Medium', link: 'https://leetcode.com/problems/product-of-array-except-self/' },
            { id: 'd07', day: 'Day 7', title: 'Valid Sudoku', difficulty: 'Medium', link: 'https://leetcode.com/problems/valid-sudoku/' },
            { id: 'd08', day: 'Day 8', title: 'Encode and Decode Strings', difficulty: 'Medium', link: 'https://leetcode.com/problems/encode-and-decode-strings/' },
            { id: 'd09', day: 'Day 9', title: 'Longest Consecutive Sequence', difficulty: 'Medium', link: 'https://leetcode.com/problems/longest-consecutive-sequence/' }
        ]
    },
    {
        topic: 'Two Pointers (Days 10 - 14)',
        problems: [
            { id: 'd10', day: 'Day 10', title: 'Valid Palindrome', difficulty: 'Easy', link: 'https://leetcode.com/problems/valid-palindrome/' },
            { id: 'd11', day: 'Day 11', title: 'Two Sum II', difficulty: 'Medium', link: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
            { id: 'd12', day: 'Day 12', title: '3Sum', difficulty: 'Medium', link: 'https://leetcode.com/problems/3sum/' },
            { id: 'd13', day: 'Day 13', title: 'Container With Most Water', difficulty: 'Medium', link: 'https://leetcode.com/problems/container-with-most-water/' },
            { id: 'd14', day: 'Day 14', title: 'Trapping Rain Water', difficulty: 'Hard', link: 'https://leetcode.com/problems/trapping-rain-water/' }
        ]
    },
    {
        topic: 'Sliding Window (Days 15 - 20)',
        problems: [
            { id: 'd15', day: 'Day 15', title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', link: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
            { id: 'd16', day: 'Day 16', title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', link: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
            { id: 'd17', day: 'Day 17', title: 'Longest Repeating Character Replacement', difficulty: 'Medium', link: 'https://leetcode.com/problems/longest-repeating-character-replacement/' },
            { id: 'd18', day: 'Day 18', title: 'Permutation in String', difficulty: 'Medium', link: 'https://leetcode.com/problems/permutation-in-string/' },
            { id: 'd19', day: 'Day 19', title: 'Minimum Window Substring', difficulty: 'Hard', link: 'https://leetcode.com/problems/minimum-window-substring/' },
            { id: 'd20', day: 'Day 20', title: 'Sliding Window Maximum', difficulty: 'Hard', link: 'https://leetcode.com/problems/sliding-window-maximum/' }
        ]
    },
    {
        topic: 'Stack & Queue (Days 21 - 27)',
        problems: [
            { id: 'd21', day: 'Day 21', title: 'Valid Parentheses', difficulty: 'Easy', link: 'https://leetcode.com/problems/valid-parentheses/' },
            { id: 'd22', day: 'Day 22', title: 'Min Stack', difficulty: 'Medium', link: 'https://leetcode.com/problems/min-stack/' },
            { id: 'd23', day: 'Day 23', title: 'Evaluate Reverse Polish Notation', difficulty: 'Medium', link: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/' },
            { id: 'd24', day: 'Day 24', title: 'Generate Parentheses', difficulty: 'Medium', link: 'https://leetcode.com/problems/generate-parentheses/' },
            { id: 'd25', day: 'Day 25', title: 'Daily Temperatures', difficulty: 'Medium', link: 'https://leetcode.com/problems/daily-temperatures/' },
            { id: 'd26', day: 'Day 26', title: 'Car Fleet', difficulty: 'Medium', link: 'https://leetcode.com/problems/car-fleet/' },
            { id: 'd27', day: 'Day 27', title: 'Largest Rectangle in Histogram', difficulty: 'Hard', link: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' }
        ]
    },
    {
        topic: 'Binary Search (Days 28 - 34)',
        problems: [
            { id: 'd28', day: 'Day 28', title: 'Binary Search', difficulty: 'Easy', link: 'https://leetcode.com/problems/binary-search/' },
            { id: 'd29', day: 'Day 29', title: 'Search a 2D Matrix', difficulty: 'Medium', link: 'https://leetcode.com/problems/search-a-2d-matrix/' },
            { id: 'd30', day: 'Day 30', title: 'Koko Eating Bananas', difficulty: 'Medium', link: 'https://leetcode.com/problems/koko-eating-bananas/' },
            { id: 'd31', day: 'Day 31', title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', link: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
            { id: 'd32', day: 'Day 32', title: 'Search in Rotated Sorted Array', difficulty: 'Medium', link: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
            { id: 'd33', day: 'Day 33', title: 'Time Based Key-Value Store', difficulty: 'Medium', link: 'https://leetcode.com/problems/time-based-key-value-store/' },
            { id: 'd34', day: 'Day 34', title: 'Median of Two Sorted Arrays', difficulty: 'Hard', link: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' }
        ]
    },
    {
        topic: 'Linked Lists (Days 35 - 42)',
        problems: [
            { id: 'd35', day: 'Day 35', title: 'Reverse Linked List', difficulty: 'Easy', link: 'https://leetcode.com/problems/reverse-linked-list/' },
            { id: 'd36', day: 'Day 36', title: 'Merge Two Sorted Lists', difficulty: 'Easy', link: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
            { id: 'd37', day: 'Day 37', title: 'Reorder List', difficulty: 'Medium', link: 'https://leetcode.com/problems/reorder-list/' },
            { id: 'd38', day: 'Day 38', title: 'Remove Nth Node From End of List', difficulty: 'Medium', link: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/' },
            { id: 'd39', day: 'Day 39', title: 'Copy List with Random Pointer', difficulty: 'Medium', link: 'https://leetcode.com/problems/copy-list-with-random-pointer/' },
            { id: 'd40', day: 'Day 40', title: 'Add Two Numbers', difficulty: 'Medium', link: 'https://leetcode.com/problems/add-two-numbers/' },
            { id: 'd41', day: 'Day 41', title: 'Linked List Cycle', difficulty: 'Easy', link: 'https://leetcode.com/problems/linked-list-cycle/' },
            { id: 'd42', day: 'Day 42', title: 'Merge k Sorted Lists', difficulty: 'Hard', link: 'https://leetcode.com/problems/merge-k-sorted-lists/' }
        ]
    },
    {
        topic: 'Trees (Days 43 - 54)',
        problems: [
            { id: 'd43', day: 'Day 43', title: 'Invert Binary Tree', difficulty: 'Easy', link: 'https://leetcode.com/problems/invert-binary-tree/' },
            { id: 'd44', day: 'Day 44', title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', link: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
            { id: 'd45', day: 'Day 45', title: 'Diameter of Binary Tree', difficulty: 'Easy', link: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
            { id: 'd46', day: 'Day 46', title: 'Balanced Binary Tree', difficulty: 'Easy', link: 'https://leetcode.com/problems/balanced-binary-tree/' },
            { id: 'd47', day: 'Day 47', title: 'Same Tree', difficulty: 'Easy', link: 'https://leetcode.com/problems/same-tree/' },
            { id: 'd48', day: 'Day 48', title: 'Subtree of Another Tree', difficulty: 'Easy', link: 'https://leetcode.com/problems/subtree-of-another-tree/' },
            { id: 'd49', day: 'Day 49', title: 'Lowest Common Ancestor of a BST', difficulty: 'Medium', link: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/' },
            { id: 'd50', day: 'Day 50', title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', link: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
            { id: 'd51', day: 'Day 51', title: 'Binary Tree Right Side View', difficulty: 'Medium', link: 'https://leetcode.com/problems/binary-tree-right-side-view/' },
            { id: 'd52', day: 'Day 52', title: 'Count Good Nodes in Binary Tree', difficulty: 'Medium', link: 'https://leetcode.com/problems/count-good-nodes-in-binary-tree/' },
            { id: 'd53', day: 'Day 53', title: 'Validate Binary Search Tree', difficulty: 'Medium', link: 'https://leetcode.com/problems/validate-binary-search-tree/' },
            { id: 'd54', day: 'Day 54', title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', link: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/' }
        ]
    },
    {
        topic: 'Tries & Heap/Priority Queue (Days 55 - 61)',
        problems: [
            { id: 'd55', day: 'Day 55', title: 'Implement Trie (Prefix Tree)', difficulty: 'Medium', link: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
            { id: 'd56', day: 'Day 56', title: 'Design Add and Search Words Data Structure', difficulty: 'Medium', link: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' },
            { id: 'd57', day: 'Day 57', title: 'Word Search II', difficulty: 'Hard', link: 'https://leetcode.com/problems/word-search-ii/' },
            { id: 'd58', day: 'Day 58', title: 'Kth Largest Element in a Stream', difficulty: 'Easy', link: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/' },
            { id: 'd59', day: 'Day 59', title: 'Last Stone Weight', difficulty: 'Easy', link: 'https://leetcode.com/problems/last-stone-weight/' },
            { id: 'd60', day: 'Day 60', title: 'K Closest Points to Origin', difficulty: 'Medium', link: 'https://leetcode.com/problems/k-closest-points-to-origin/' },
            { id: 'd61', day: 'Day 61', title: 'Kth Largest Element in an Array', difficulty: 'Medium', link: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' }
        ]
    },
    {
        topic: 'Graphs (Days 62 - 68)',
        problems: [
            { id: 'd62', day: 'Day 62', title: 'Number of Islands', difficulty: 'Medium', link: 'https://leetcode.com/problems/number-of-islands/' },
            { id: 'd63', day: 'Day 63', title: 'Max Area of Island', difficulty: 'Medium', link: 'https://leetcode.com/problems/max-area-of-island/' },
            { id: 'd64', day: 'Day 64', title: 'Clone Graph', difficulty: 'Medium', link: 'https://leetcode.com/problems/clone-graph/' },
            { id: 'd65', day: 'Day 65', title: 'Course Schedule', difficulty: 'Medium', link: 'https://leetcode.com/problems/course-schedule/' },
            { id: 'd66', day: 'Day 66', title: 'Course Schedule II', difficulty: 'Medium', link: 'https://leetcode.com/problems/course-schedule-ii/' },
            { id: 'd67', day: 'Day 67', title: 'Redundant Connection', difficulty: 'Medium', link: 'https://leetcode.com/problems/redundant-connection/' },
            { id: 'd68', day: 'Day 68', title: 'Word Ladder', difficulty: 'Hard', link: 'https://leetcode.com/problems/word-ladder/' }
        ]
    },
    {
        topic: 'Dynamic Programming (Days 69 - 75)',
        problems: [
            { id: 'd69', day: 'Day 69', title: 'Climbing Stairs', difficulty: 'Easy', link: 'https://leetcode.com/problems/climbing-stairs/' },
            { id: 'd70', day: 'Day 70', title: 'Min Cost Climbing Stairs', difficulty: 'Easy', link: 'https://leetcode.com/problems/min-cost-climbing-stairs/' },
            { id: 'd71', day: 'Day 71', title: 'House Robber', difficulty: 'Medium', link: 'https://leetcode.com/problems/house-robber/' },
            { id: 'd72', day: 'Day 72', title: 'House Robber II', difficulty: 'Medium', link: 'https://leetcode.com/problems/house-robber-ii/' },
            { id: 'd73', day: 'Day 73', title: 'Longest Palindromic Substring', difficulty: 'Medium', link: 'https://leetcode.com/problems/longest-palindromic-substring/' },
            { id: 'd74', day: 'Day 74', title: 'Palindromic Substrings', difficulty: 'Medium', link: 'https://leetcode.com/problems/palindromic-substrings/' },
            { id: 'd75', day: 'Day 75', title: 'Decode Ways', difficulty: 'Medium', link: 'https://leetcode.com/problems/decode-ways/' }
        ]
    }
];
