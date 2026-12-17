# Binary Tree Traversals (二叉树遍历专题)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Tree Traversals — Master Preorder, Inorder, Postorder (recursive, iterative stack, Morris O(1)) and BFS Level-Order. Typical complexities: Access O(n), Search O(n), Insert O(n), Delete O(n), Space O(h). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(n)` | `O(h)` | `O(n)` |

## Four Systematic Ways to Visit Every Node

An array has one obvious direction from index `0` to `n - 1`. A binary tree forks at every node, so visiting every node exactly once requires a clear rule. All four standard traversals run in $O(n)$ time and up to $O(n)$ space.

## DFS Trio Versus Level-Order BFS

**Depth-First Search (DFS)** dives all the way down one branch before backtracking, differing only in when you process the current node:
1. **Pre-order (Root -> Left -> Right)**: process the node on arrival; great for cloning trees or printing directory outlines.
2. **In-order (Left -> Root -> Right)**: visit left first, then root, then right; on a Binary Search Tree this outputs keys in sorted ascending order.
3. **Post-order (Left -> Right -> Root)**: process children before the parent; ideal for computing height, summing subtrees, or freeing tree memory safely.

**Breadth-First Search (BFS / Level-Order)** uses a queue to sweep layer by layer from top to bottom, left to right. Reach for it whenever a problem asks for minimum depth, level averages, or zigzag row printing.

## Comparing All Four on One 5-Node Tree

```text
    1
   / \
  2   3
 / \
4   5
```

- **Pre-order**: `[1, 2, 4, 5, 3]`
- **In-order**: `[4, 2, 5, 1, 3]`
- **Post-order**: `[4, 5, 2, 3, 1]`
- **Level-order**: `[[1], [2, 3], [4, 5]]` (queue starts `[1]`, expands to `[2, 3]`, then `[4, 5]`).

## Three Classic Coding Pitfalls

First, when grouping BFS by level, always snapshot `size = queue.length` *before* the inner loop; reading `queue.length` live mixes next-level children into the current layer.

Second, in an iterative stack-based pre-order traversal, push the **right** child before the **left** child so LIFO pops left first.

Third, uniquely reconstructing a general binary tree requires **In-order** paired with either Pre-order or Post-order; Pre-order plus Post-order alone cannot tell a lone left child apart from a lone right child.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def inorder_traversal(root) -> list[int]:
    res, st, cur = [], [], root
    while cur or st:
        while cur:
            st.append(cur); cur = cur.left
        cur = st.pop()
        res.append(cur.val)
        cur = cur.right
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 迭代中序遍历 + 层序遍历
function inorderTraversal(root) {
  const res = [], st = [];
  let cur = root;
  while (cur || st.length) {
    while (cur) { st.push(cur); cur = cur.left; }
    cur = st.pop();
    res.push(cur.val);
    cur = cur.right;
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Binary Tree Traversals
// 迭代中序遍历 + 层序遍历
function inorderTraversal(root) {
  const res = [], st = [];
  let cur = root;
  while (cur || st.length) {
    while (cur) { st.push(cur); cur = cur.left; }
    cur = st.pop();
    res.push(cur.val);
    cur = cur.right;
  }
  return res;
}
```

</details>

## Curated LeetCode Practice

- [#94 Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/) (Easy)
- [#102 Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) (Medium)
- [#144 Binary Tree Preorder Traversal](https://leetcode.com/problems/binary-tree-preorder-traversal/) (Easy)

## Frequently Asked Questions

**Q: What are the time and space complexities of Binary Tree Traversals?**

Binary Tree Traversals operates in O(n) time and O(h) space.

**Q: What is the fastest way for beginners to master Binary Tree Traversals?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Binary Tree Traversals over alternatives?**

Master Preorder, Inorder, Postorder (recursive, iterative stack, Morris O(1)) and BFS Level-Order. Inside Tree Data Structures workflows, reach for Binary Tree Traversals whenever you see 二叉树遍历专题, Binary Tree Traversals, binaryTreeTraversal requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Binary Tree Traversals?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Binary Tree Traversals actually used in real-world software engineering?**

As a core building block of Tree Data Structures, Binary Tree Traversals powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Binary Tree Traversals?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Tree Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
