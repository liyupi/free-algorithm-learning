# Tree DP (树形 DP)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Tree DP — Combine post-order DFS with child-to-parent state transitions for House Robber III & Max Path Sum. It runs in O(n) time and O(h) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n)` | `O(h)` | `O(n)` |

## Intuition First

**Tree DP** is a foundational pillar of **Dynamic Programming**. In plain English: Combine post-order DFS with child-to-parent state transitions for House Robber III & Max Path Sum.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n)` | Core asymptotic runtime |
| Space | `O(h)` | Auxiliary buffers or recursion call stack |


## When to Reach for Tree DP

Whenever a problem mentions cues like 树形 DP, Tree DP, treeDp, 打家劫舍III, or your brute-force draft risks Time Limit Exceeded, check whether **Tree DP** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def rob_tree(root) -> int:
    def dfs(node):
        if not node:
            return (0, 0)
        ls, lt = dfs(node.left)
        rs, rt = dfs(node.right)
        return (max(ls, lt) + max(rs, rt), node.val + ls + rs)
    return max(dfs(root))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 337: 打家劫舍 III — 后序遍历返回 [不偷当前, 偷当前]
function robTree(root) {
  function dfs(node) {
    if (!node) return [0, 0];
    const [lSkip, lTake] = dfs(node.left);
    const [rSkip, rTake] = dfs(node.right);
    const skip = Math.max(lSkip, lTake) + Math.max(rSkip, rTake);
    const take = node.val + lSkip + rSkip;
    return [skip, take];
  }
  return Math.max(...dfs(root));
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Tree DP
// LC 337: 打家劫舍 III — 后序遍历返回 [不偷当前, 偷当前]
function robTree(root) {
  function dfs(node) {
    if (!node) return [0, 0];
    const [lSkip, lTake] = dfs(node.left);
    const [rSkip, rTake] = dfs(node.right);
    const skip = Math.max(lSkip, lTake) + Math.max(rSkip, rTake);
    const take = node.val + lSkip + rSkip;
    return [skip, take];
  }
  return Math.max(...dfs(root));
}
```

</details>

## Curated LeetCode Practice

- [#337 House Robber III](https://leetcode.com/problems/house-robber-iii/) (Medium)
- [#124 Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Tree DP?**

Tree DP operates in O(n) time and O(h) space.

**Q: What is the fastest way for beginners to master Tree DP?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Tree DP over alternatives?**

Combine post-order DFS with child-to-parent state transitions for House Robber III & Max Path Sum. Inside Dynamic Programming workflows, reach for Tree DP whenever you see 树形 DP, Tree DP, treeDp requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Tree DP?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Tree DP actually used in real-world software engineering?**

As a core building block of Dynamic Programming, Tree DP powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Tree DP?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Dynamic Programming, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
