# Quickselect (Top-K) (快速选择（Top-K）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Quickselect (Top-K) — Reuse Quick Sort's partition to recurse on only one side, finding the Kth largest element in O(n) avg time. It runs in O(n) time and O(1) space and is unstable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n)` | `O(1)` | `O(n²)` |

## Picking One Winner Without Ranking Everyone

Suppose 6 learners in Yupi's coding challenge score `[32, 15, 48, 20, 55, 28]`, and you only need the **2nd highest score** to award the silver prize.

Sorting the entire array first works on 6 entries, yet with 1 million players spending $O(n \log n)$ time to rank player #500,000 against player #500,001 is wasted effort when you only care about rank 2.

## Reusing Quick Sort's Partition on One Side Only

Quickselect borrows Quick Sort's partition step. Pick a `pivot`, move values `<= pivot` to its left and values `> pivot` to its right, locking the pivot at its final sorted index `p`.

Convert "Kth largest" into the 0-based ascending target index `target = n - k`, then compare `p` against `target`.

- If `p == target`, return `arr[p]` immediately.
- If `p < target`, discard the entire left half and search `[p + 1, right]`.
- If `p > target`, discard the entire right half and search `[left, p - 1]`.

Because you follow only one branch instead of both, the total work forms a shrinking series $n + n/2 + n/4 + \dots \approx 2n$, giving **$O(n)$ average time** and $O(1)$ space with an iterative loop.

## Step-by-Step Hand Trace

Find the 2nd largest score in `[32, 15, 48, 20, 55, 28]` (`n = 6`, so `target = 6 - 2 = 4`).

| Round | Active Range | Pivot | Array After Partition | Pivot Index `p` | Next Step |
| --- | --- | --- | --- | --- | --- |
| 1 | `[0..5]` | `28` | `[15, 20, 28, 32, 55, 48]` | `2` | `2 < 4`, search `[3..5]` |
| 2 | `[3..5]` | `48` | `[15, 20, 28, 32, 48, 55]` | `4` | `4 == 4`, return `48` |

## When to Use It and Common Traps

Reach for Quickselect for in-memory Top-K, Kth largest, or median queries. If data arrives as an unbounded stream that does not fit in memory, use a size-`k` min-heap instead.

Always double-check `n - k` (Kth largest) versus `k - 1` (Kth smallest). Always randomize the pivot before partitioning so sorted inputs cannot trigger the $O(n^2)$ worst case. And consider 3-way partitioning when inputs contain heavy duplicates.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
import random

def find_kth_largest(nums: list[int], k: int) -> int:
    target = len(nums) - k
    l, r = 0, len(nums) - 1
    while l <= r:
        ri = random.randint(l, r)
        nums[ri], nums[r] = nums[r], nums[ri]
        pivot, i = nums[r], l
        for j in range(l, r):
            if nums[j] <= pivot:
                nums[i], nums[j] = nums[j], nums[i]
                i += 1
        nums[i], nums[r] = nums[r], nums[i]
        if i == target: return nums[i]
        if i < target: l = i + 1
        else: r = i - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 215: 数组中的第 K 个最大元素 — 平均 O(n) 快速选择
function findKthLargest(nums, k) {
  const target = nums.length - k;
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const rand = l + Math.floor(Math.random() * (r - l + 1));
    [nums[rand], nums[r]] = [nums[r], nums[rand]];
    const pivot = nums[r];
    let i = l;
    for (let j = l; j < r; j++) {
      if (nums[j] <= pivot) { [nums[i], nums[j]] = [nums[j], nums[i]]; i++; }
    }
    [nums[i], nums[r]] = [nums[r], nums[i]];
    if (i === target) return nums[i];
    if (i < target) l = i + 1;
    else r = i - 1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Quickselect (Top-K)
// LC 215: 数组中的第 K 个最大元素 — 平均 O(n) 快速选择
function findKthLargest(nums, k) {
  const target = nums.length - k;
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const rand = l + Math.floor(Math.random() * (r - l + 1));
    [nums[rand], nums[r]] = [nums[r], nums[rand]];
    const pivot = nums[r];
    let i = l;
    for (let j = l; j < r; j++) {
      if (nums[j] <= pivot) { [nums[i], nums[j]] = [nums[j], nums[i]]; i++; }
    }
    [nums[i], nums[r]] = [nums[r], nums[i]];
    if (i === target) return nums[i];
    if (i < target) l = i + 1;
    else r = i - 1;
  }
  return -1;
}
```

</details>

## Curated LeetCode Practice

- [#215 Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) (Medium)
- [#973 K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Quickselect (Top-K)?**

Quickselect (Top-K) operates in O(n) time and O(1) space. Worst-case time can reach O(n²), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Quickselect (Top-K)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Quickselect (Top-K) over alternatives?**

Reuse Quick Sort's partition to recurse on only one side, finding the Kth largest element in O(n) avg time. Inside Sorting Algorithms workflows, reach for Quickselect (Top-K) whenever you see 快速选择（Top-K）, Quickselect (Top-K), quickSelect requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Quickselect (Top-K)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Quickselect (Top-K) actually used in real-world software engineering?**

As a core building block of Sorting Algorithms, Quickselect (Top-K) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Quickselect (Top-K)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Sorting Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
