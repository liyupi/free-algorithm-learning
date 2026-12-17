# Difference Array (差分数组)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Difference Array — Inverse of Prefix Sum: apply range additions [L, R] += v in O(1) by marking just two endpoints. It runs in O(1) / O(n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## Intuition First

**Difference Array** is a foundational pillar of **Interview Patterns**. In plain English: Inverse of Prefix Sum: apply range additions [L, R] += v in O(1) by marking just two endpoints.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(1) / O(n)` | Core asymptotic runtime |
| Space | `O(n)` | Auxiliary buffers or recursion call stack |


## When to Reach for Difference Array

Whenever a problem mentions cues like 差分数组, Difference Array, differenceArray, 区间增减, or your brute-force draft risks Time Limit Exceeded, check whether **Difference Array** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def corp_flight_bookings(bookings: list[list[int]], n: int) -> list[int]:
    diff = [0] * (n + 1)
    for first, last, seats in bookings:
        diff[first - 1] += seats
        diff[last] -= seats
    ans, cur = [], 0
    for i in range(n):
        cur += diff[i]
        ans.append(cur)
    return ans
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 1109: 航班预订统计 — 差分数组 O(1) 区间修改
function corpFlightBookings(bookings, n) {
  const diff = new Array(n + 1).fill(0);
  for (const [first, last, seats] of bookings) {
    diff[first - 1] += seats;
    diff[last] -= seats;
  }
  const ans = new Array(n);
  let cur = 0;
  for (let i = 0; i < n; i++) {
    cur += diff[i];
    ans[i] = cur;
  }
  return ans;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Difference Array
// LC 1109: 航班预订统计 — 差分数组 O(1) 区间修改
function corpFlightBookings(bookings, n) {
  const diff = new Array(n + 1).fill(0);
  for (const [first, last, seats] of bookings) {
    diff[first - 1] += seats;
    diff[last] -= seats;
  }
  const ans = new Array(n);
  let cur = 0;
  for (let i = 0; i < n; i++) {
    cur += diff[i];
    ans[i] = cur;
  }
  return ans;
}
```

</details>

## Curated LeetCode Practice

- [#1109 Corporate Flight Bookings](https://leetcode.com/problems/corporate-flight-bookings/) (Medium)
- [#1094 Car Pooling](https://leetcode.com/problems/car-pooling/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Difference Array?**

Difference Array operates in O(1) / O(n) time and O(n) space.

**Q: What is the fastest way for beginners to master Difference Array?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Difference Array over alternatives?**

Inverse of Prefix Sum: apply range additions [L, R] += v in O(1) by marking just two endpoints. Inside Interview Patterns workflows, reach for Difference Array whenever you see 差分数组, Difference Array, differenceArray requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Difference Array?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Difference Array actually used in real-world software engineering?**

As a core building block of Interview Patterns, Difference Array powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Difference Array?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Interview Patterns, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
