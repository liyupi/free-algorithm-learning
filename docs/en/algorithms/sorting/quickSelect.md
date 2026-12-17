# Quickselect (Top-K) (快速选择（Top-K）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Quickselect (Top-K) — Reuse Quick Sort's partition to recurse on only one side, finding the Kth largest element in O(n) avg time. It runs in O(n) time and O(1) space and is unstable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n)` | `O(1)` | `O(n²)` |

## Intuition First

**Quickselect (Top-K)** is a foundational pillar of **Sorting Algorithms**. In plain English: Reuse Quick Sort's partition to recurse on only one side, finding the Kth largest element in O(n) avg time.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n)` | Best O(n), Worst O(n²) |
| Space | `O(1)` | Auxiliary buffers or recursion call stack |
| Stability | Unstable | Preserves relative order of equal keys |

## When to Reach for Quickselect (Top-K)

Whenever a problem mentions cues like 快速选择（Top-K）, Quickselect (Top-K), quickSelect, 第K大元素, or your brute-force draft risks Time Limit Exceeded, check whether **Quickselect (Top-K)** eliminates the bottleneck.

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
