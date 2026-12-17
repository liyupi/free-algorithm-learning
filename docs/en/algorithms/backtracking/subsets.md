# Subsets (Power Set) (子集与去重子集)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Subsets (Power Set) — Collect every node in the backtracking tree to enumerate all 2^n subsets, with level-dedup for duplicates. It runs in O(n · 2ⁿ) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(n · 2ⁿ)` | `O(n)` | `O(n · 2ⁿ)` |

## Intuition First

**Subsets (Power Set)** is a foundational pillar of **Backtracking**. In plain English: Collect every node in the backtracking tree to enumerate all 2^n subsets, with level-dedup for duplicates.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n · 2ⁿ)` | Core asymptotic runtime |
| Space | `O(n)` | Auxiliary buffers or recursion call stack |


## When to Reach for Subsets (Power Set)

Whenever a problem mentions cues like 子集与去重子集, Subsets (Power Set), subsets, 幂集, or your brute-force draft risks Time Limit Exceeded, check whether **Subsets (Power Set)** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def subsets(nums: list[int]) -> list[list[int]]:
    res, path = [], []
    def dfs(start: int):
        res.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            dfs(i + 1)
            path.pop()
    dfs(0)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function subsets(nums) {
  const res = [], path = [];
  function backtrack(start) {
    res.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }
  backtrack(0);
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Subsets (Power Set)
function subsets(nums) {
  const res = [], path = [];
  function backtrack(start) {
    res.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }
  backtrack(0);
  return res;
}
```

</details>

## Curated LeetCode Practice

- [#78 Subsets](https://leetcode.com/problems/subsets/) (Medium)
- [#90 Subsets II](https://leetcode.com/problems/subsets-ii/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Subsets (Power Set)?**

Subsets (Power Set) operates in O(n · 2ⁿ) time and O(n) space.

**Q: What is the fastest way for beginners to master Subsets (Power Set)?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Subsets (Power Set) over alternatives?**

Collect every node in the backtracking tree to enumerate all 2^n subsets, with level-dedup for duplicates. Reach for it whenever you encounter 子集与去重子集, Subsets (Power Set), subsets requirements.

**Q: What is the #1 interview pitfall with Subsets (Power Set)?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
