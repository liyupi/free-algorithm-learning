# Lowest Common Ancestor (LCA) (最近公共祖先（LCA）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Lowest Common Ancestor (LCA) — Find the lowest shared ancestor of two nodes via crisp post-order recursion (or O(log n) binary lifting). Typical complexities: Access O(n), Search O(n), Insert —, Delete —, Space O(h). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(n)` | `O(h)` | `O(n)` |

## Intuition First

**Lowest Common Ancestor (LCA)** is a foundational pillar of **Tree Data Structures**. In plain English: Find the lowest shared ancestor of two nodes via crisp post-order recursion (or O(log n) binary lifting).

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(n)` | Read an element by position or key |
| Search | `O(n)` | Check membership or locate a target |
| Insert | `—` | Add an item while preserving invariants |
| Delete | `—` | Remove an item and restore structure |
| Space | `O(h)` | Total memory footprint |

## When to Reach for Lowest Common Ancestor (LCA)

Whenever a problem mentions cues like 最近公共祖先（LCA）, Lowest Common Ancestor (LCA), lca, 最近公共祖先, or your brute-force draft risks Time Limit Exceeded, check whether **Lowest Common Ancestor (LCA)** eliminates the bottleneck.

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
