# Lowest Common Ancestor (LCA) (最近公共祖先（LCA）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Lowest Common Ancestor (LCA) — Find the lowest shared ancestor of two nodes via crisp post-order recursion (or O(log n) binary lifting). Typical complexities: Access O(n), Search O(n), Insert —, Delete —, Space O(h). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(n)` | `O(h)` | `O(n)` |

## Finding the Shared Branch Point Like Git

When Yupi merges two Git branches, Git first walks backward to locate the exact commit where the two histories split. In a binary tree, given two nodes `p` and `q`, finding the deepest node that is an ancestor of both (a node may be its own ancestor) is the **Lowest Common Ancestor (LCA)** problem.

Recording the full root-to-`p` and root-to-`q` paths into two arrays and scanning for the last common node works, yet a bottom-up post-order recursion solves it cleanly in under 10 lines.

## Letting Left and Right Subtrees Report Back

Give `findLCA(root, p, q)` one clear contract: return `p`, `q`, or their LCA if present in this subtree, otherwise return `null`.

1. If `root` is `null`, `p`, or `q`, return `root` immediately.
2. Query both sides: `left = findLCA(root.left, p, q)` and `right = findLCA(root.right, p, q)`.
3. **If both `left` and `right` are non-null, `p` and `q` split across both sides, so `root` itself is their LCA.** Otherwise propagate whichever side is non-null upward.

Every node is visited at most once, running in $O(n)$ time and $O(h)$ stack space.

## Tracing a 6-Node Tree

```text
      3
     / \
    5   1
   / \   \
  6   2   8
```

- **Find `LCA(6, 2)`**: `6` returns `6`, `2` returns `2`. At node `5`, both `left = 6` and `right = 2` are non-null, so `5` identifies itself as the LCA and bubbles `5` upward. Right subtree `1` returns `null`, and root `3` propagates `5` as the final answer.
- **Find `LCA(5, 6)`**: node `5` matches `p` and returns `5` right away; right subtree `1` returns `null`, so root `3` still returns `5`.

## Speedups and Common Pitfalls

On a Binary Search Tree (LC 235), compare values directly to walk left or right in $O(h)$ time. For hundreds of thousands of online queries on a static tree, **Binary Lifting** precomputes $2^k$-th ancestors to answer each query in $O(\log n)$.

Watch one crucial caveat on LC 236: the early-return template assumes both `p` and `q` definitely exist in the tree. If either node might be missing, traverse the full tree and verify both were found before returning an answer.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def lowest_common_ancestor(root, p, q):
    if not root or root is p or root is q:
        return root
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    return root if left and right else (left or right)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 236: 二叉树的最近公共祖先 — 6 行后序递归巅峰之作
function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root; // p 和 q 分居左右子树，当前节点即 LCA
  return left || right;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Lowest Common Ancestor (LCA)
// LC 236: 二叉树的最近公共祖先 — 6 行后序递归巅峰之作
function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root; // p 和 q 分居左右子树，当前节点即 LCA
  return left || right;
}
```

</details>

## Curated LeetCode Practice

- [#236 Lowest Common Ancestor of a Binary Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) (Medium)
- [#235 Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Lowest Common Ancestor (LCA)?**

Lowest Common Ancestor (LCA) operates in O(n) time and O(h) space.

**Q: What is the fastest way for beginners to master Lowest Common Ancestor (LCA)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Lowest Common Ancestor (LCA) over alternatives?**

Find the lowest shared ancestor of two nodes via crisp post-order recursion (or O(log n) binary lifting). Inside Tree Data Structures workflows, reach for Lowest Common Ancestor (LCA) whenever you see 最近公共祖先（LCA）, Lowest Common Ancestor (LCA), lca requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Lowest Common Ancestor (LCA)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Lowest Common Ancestor (LCA) actually used in real-world software engineering?**

As a core building block of Tree Data Structures, Lowest Common Ancestor (LCA) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Lowest Common Ancestor (LCA)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Tree Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
