# Jump Game (跳跃游戏)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/greedy/jumpGame?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/jumpGame?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Jump Game — Track the farthest reachable index in one linear pass to determine reachability or minimum jumps in O(n). It runs in O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(n)` | `O(1)` | `O(n)` |

## Start with a Stepping-Stone Game

Picture a row of numbered tiles such as `[2, 3, 1, 1, 4]`. You start on index `0`, and each number tells you the **maximum** number of steps forward you can jump from that tile (you may jump less if you want). Two classic questions arise: can you reach the final tile at all, and if so, what is the minimum number of jumps required?

## Why O(n²) DP Overcomplicates It

A straightforward dynamic programming draft checks every previous tile to see if it can jump into tile `i`, burning `O(n²)` time. When there are tens of thousands of tiles, that nested loop slows down sharply. You do not actually need to remember which specific tile you landed on.

## Track Only the Farthest Reachable Boundary

Shift your focus to a single running variable: **`maxReach`**, the farthest index reachable so far.

Walk through the array from left to right. At each index `i`:

1. If `i > maxReach`, you cannot even step onto tile `i`, meaning the path is broken; return `false`.
2. Otherwise update `maxReach = Math.max(maxReach, i + nums[i])`.
3. Once `maxReach >= n - 1`, you can definitely reach the finish; return `true`.

To find the **minimum number of jumps** (Jump Game II), keep two boundary markers: `curEnd` (how far your current jump reaches) and `nextReach` (the farthest point discovered while scanning inside `curEnd`). Keep extending `nextReach` as you walk; only when `i === curEnd` are you forced to spend another jump, incrementing `steps` and advancing `curEnd = nextReach`.

## Hand Trace on Two Boards

On `[2, 3, 1, 1, 4]` (target index `4`):

1. `i = 0` (value `2`): `maxReach = 2`.
2. `i = 1` (value `3`): `maxReach = max(2, 1 + 3) = 4`, immediately hitting the finish -> `true`.

On `[3, 2, 1, 0, 4]`: indices `0, 1, 2, 3` all cap `maxReach` at `3`. Reaching `i = 4` triggers `4 > 3`, immediately returning `false`. Both versions run in strict `O(n)` time and `O(1)` space.

## When to Reach for It

Beyond LeetCode 55 and 45, this exact greedy frontier solves range-covering problems like LeetCode 1024 (Video Stitching) and LeetCode 1326 (Minimum Taps to Water a Garden).

## Common Coding Pitfalls

In Jump Game II, loop only up to `n - 2` (not `n - 1`), or landing on the final index when `curEnd === n - 1` will erroneously trigger an extra jump. Also verify single-element inputs like `[0]`: you already start at the finish, so reachability is `true` and minimum jumps is `0`.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def min_jumps(nums: list[int]) -> int:
    jumps = cur_end = farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == cur_end:
            jumps += 1
            cur_end = farthest
    return jumps
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 45: 跳跃游戏 II — 贪心维护当前边界与最远覆盖
function minJumps(nums) {
  let jumps = 0, curEnd = 0, farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === curEnd) { jumps++; curEnd = farthest; }
  }
  return jumps;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Jump Game
// LC 45: 跳跃游戏 II — 贪心维护当前边界与最远覆盖
function minJumps(nums) {
  let jumps = 0, curEnd = 0, farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === curEnd) { jumps++; curEnd = farthest; }
  }
  return jumps;
}
```

</details>

## Curated LeetCode Practice

- [#55 Jump Game](https://leetcode.com/problems/jump-game/) (Medium)
- [#45 Jump Game II](https://leetcode.com/problems/jump-game-ii/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Jump Game?**

Jump Game operates in O(n) time and O(1) space.

**Q: What is the fastest way for beginners to master Jump Game?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Jump Game over alternatives?**

Track the farthest reachable index in one linear pass to determine reachability or minimum jumps in O(n). Inside Greedy Algorithms workflows, reach for Jump Game whenever you see 跳跃游戏, Jump Game, jumpGame requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Jump Game?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Jump Game actually used in real-world software engineering?**

As a core building block of Greedy Algorithms, Jump Game powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Jump Game?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Greedy Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
