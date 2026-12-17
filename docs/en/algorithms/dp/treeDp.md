# Tree DP (树形 DP)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Tree DP — Combine post-order DFS with child-to-parent state transitions for House Robber III & Max Path Sum. It runs in O(n) time and O(h) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n)` | `O(h)` | `O(n)` |

## Picking Guests for a Company Party

Yupi's company is throwing a party, and the org chart forms a tree. To keep the vibe relaxed, **no employee and their direct manager may attend together**.

Each person brings an energy score, and we want the highest possible total score. This is textbook **Tree DP**, the exact same model behind LeetCode's House Robber III.

## Why Alternating Levels Fails

Many beginners try picking either all odd levels or all even levels and taking whichever sums higher. That heuristic breaks quickly on trees.

Consider a 5-person tree where root `A` (score 6) manages `B` (4) and `C` (7), while `B` manages `D` (3) and `E` (2). Odd levels `A + D + E` total `6 + 3 + 2 = 11`, and even levels `B + C` also total `4 + 7 = 11`.

Yet skipping both `A` and `B` lets us invite `C` (level 2) alongside `D` and `E` (level 3) with zero direct conflicts, reaching `7 + 3 + 2 = 12`.

## Bottom-Up Post-Order Transitions

Tree DP relies on **post-order DFS**, computing every child subtree before combining answers at the parent.

For each node `u`, return a pair `[skip, take]`.
- `dp[u][0]` (skip `u`) leaves every child `v` free to attend or stay home, giving `sum(max(dp[v][0], dp[v][1]))`.
- `dp[u][1]` (take `u`) forbids every direct child `v`, giving `score[u] + sum(dp[v][0])`.

Let us evaluate the 5-person tree from leaves to root.

1. Leaves report `dp[D] = [0, 3]`, `dp[E] = [0, 2]`, and `dp[C] = [0, 7]`.
2. Node `B` (4) computes `skip = 3 + 2 = 5` and `take = 4 + 0 + 0 = 4`, so `dp[B] = [5, 4]`.
3. Root `A` (6) computes `skip = max(5, 4) + max(0, 7) = 12` and `take = 6 + 5 + 0 = 11`, giving `max(12, 11) = 12`.

Every node is visited once, yielding $O(n)$ time and $O(h)$ recursion stack space.

## When to Reach for Tree DP

Any optimization problem defined on a tree or acyclic network where a parent aggregates child states (Binary Tree Maximum Path Sum, Tree Diameter, Binary Tree Cameras) fits this post-order pattern cleanly.

## Pitfalls to Watch Out For

Skipping a parent does not force you to pick its child, so always use `max(dp[v][0], dp[v][1])` inside `dp[u][0]`. On general trees stored as undirected adjacency lists, pass `parent` into DFS and skip revisiting it so recursion never loops back upward.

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
