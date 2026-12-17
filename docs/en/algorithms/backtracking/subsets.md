# Subsets (Power Set) (子集与去重子集)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Subsets (Power Set) — Collect every node in the backtracking tree to enumerate all 2^n subsets, with level-dedup for duplicates. It runs in O(n · 2ⁿ) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(n · 2ⁿ)` | `O(n)` | `O(n · 2ⁿ)` |

## Start with Milk Tea Toppings

Imagine ordering milk tea with three optional toppings: boba, jelly, and pudding. For each topping you either include it or skip it, and drinking plain tea with zero toppings (`[]`) counts too. Listing all `2³ = 8` possible combinations is the **Subsets** (or Power Set) problem.

## Why Looping Over Every Length Is Wasteful

After learning Combinations, many beginners solve Subsets by writing an outer loop that asks for combinations of size `0`, then size `1`, then `2`, and so on. That works, but it retraces the same search tree over and over. Subsets and Combinations share the exact same backtracking tree; the only difference is where you collect answers.

## Collect at Every Node, Not Just Leaves

In Combinations, you save `path` only when it reaches length `k`. In Subsets, **every single node in the tree is already a valid subset**. The moment you enter the recursive function, push a copy of `path` into `result`, then loop from `startIndex` to extend it further.

When the input has duplicates such as `[1, 2, 2]`, you need **level deduplication**:

1. Sort the input array first so equal values sit side by side.
2. Inside the `for` loop, if `i > startIndex` and `nums[i] === nums[i - 1]`, skip it.

Why `i > startIndex`? Moving **down** a branch passes a fresh `startIndex = i + 1`, so the second `2` is allowed right below the first `2` to build `[2, 2]`. Moving **across** the same tree level has `i > startIndex`, which blocks starting a second identical branch `[2]`.

## Hand Trace on `[1, 2, 3]` and `[1, 2, 2]`

On `[1, 2, 3]`, the visit order records `[]`, `[1]`, `[1, 2]`, `[1, 2, 3]`, then backtracks to `[1, 3]`, then `[2]`, `[2, 3]`, and finally `[3]`, producing all 8 subsets cleanly in `O(n * 2ⁿ)` time.

On sorted `[1, 2, 2]`, picking index `1` (`2`) explores `[2]` and `[2, 2]`. Once recursion returns to the root (`startIndex = 0`), index `2` triggers `i > startIndex && nums[2] === nums[1]` and skips, preventing a duplicate `[2]`.

## When to Reach for It

Use this pattern for product option matrices, feature-flag combinations, and LeetCode 78 / 90 whenever `n` is small (around 20 or less).

## Common Coding Pitfalls

Never write `i > 0` instead of `i > startIndex` when deduplicating, or you will accidentally delete valid multi-copy subsets like `[2, 2]`. Always sort the input before deduplicating, and always copy `path` when saving each subset.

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

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Subsets (Power Set) over alternatives?**

Collect every node in the backtracking tree to enumerate all 2^n subsets, with level-dedup for duplicates. Inside Backtracking workflows, reach for Subsets (Power Set) whenever you see 子集与去重子集, Subsets (Power Set), subsets requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Subsets (Power Set)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Subsets (Power Set) actually used in real-world software engineering?**

As a core building block of Backtracking, Subsets (Power Set) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Subsets (Power Set)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Backtracking, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
