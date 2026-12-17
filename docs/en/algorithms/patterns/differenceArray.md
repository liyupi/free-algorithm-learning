# Difference Array (差分数组)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Difference Array — Inverse of Prefix Sum: apply range additions [L, R] += v in O(1) by marking just two endpoints. It runs in O(1) / O(n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## An Everyday Budget Scenario

Imagine Yupi is managing snack budgets for a 5-day coding bootcamp, starting at `[0, 0, 0, 0, 0]` for days `0` through `4`.

Three batch updates arrive. Days `0` to `2` each get `+50`, days `1` to `4` each get `+30`, and days `0` to `1` get `-20` after a sponsor covers part of the cost. How do we compute the final daily totals cleanly?

## Why Naive Range Loops Fall Behind

Looping through every index from `L` to `R` on each update feels natural, yet `q` updates over an array of size `n` take $O(qn)$ time. With 100,000 bookings across 100,000 stations, brute force times out fast.

## Marking Only Two Endpoints

A difference array is the exact inverse of a prefix sum. Each slot `diff[i]` stores how much `arr[i]` changes compared to `arr[i - 1]`. Taking a left-to-right running sum of `diff` reconstructs the entire array.

To add `v` to every slot in `[L, R]`, you touch only two indices. Add `v` at `diff[L]` so the running sum rises by `v` starting at `L`, and subtract `v` at `diff[R + 1]` so that extra `v` disappears right after `R`.

**A range update of any length drops from $O(n)$ down to $O(1)$.**

## Step-by-Step Hand Trace

Starting from `diff = [0, 0, 0, 0, 0]`, apply all three updates.

| Range Update | Two Endpoint Edits | Resulting `diff` |
| --- | --- | --- |
| `[0, 2] += 50` | `diff[0] += 50`, `diff[3] -= 50` | `[50, 0, 0, -50, 0]` |
| `[1, 4] += 30` | `diff[1] += 30` (`R + 1 = 5` out of bounds) | `[50, 30, 0, -50, 0]` |
| `[0, 1] -= 20` | `diff[0] -= 20`, `diff[2] += 20` | `[30, 30, 20, -50, 0]` |

Now take one prefix-sum pass over `[30, 30, 20, -50, 0]` to recover `[30, 60, 80, 30, 30]`. Total time across `q` updates and one final rebuild is $O(q + n)$, with $O(n)$ space.

## When to Reach for It and Common Traps

Use a difference array whenever you batch many range additions and read the results afterward, such as carpooling capacity checks, flight bookings, or event traffic timelines.

Watch out for three common mistakes. Guard `R + 1 < n` (or allocate size `n + 1`) so the right marker never overflows. Initialize `diff[i] = arr[i] - arr[i - 1]` if the starting array is non-zero. And if updates and point queries arrive interleaved online, switch to a Fenwick Tree or Segment Tree instead.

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
