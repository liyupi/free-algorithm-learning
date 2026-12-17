# Jump Game (跳跃游戏)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/greedy/jumpGame?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/jumpGame?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Jump Game — Track the farthest reachable index in one linear pass to determine reachability or minimum jumps in O(n). It runs in O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(n)` | `O(1)` | `O(n)` |

## Intuition First

**Jump Game** is a foundational pillar of **Greedy Algorithms**. In plain English: Track the farthest reachable index in one linear pass to determine reachability or minimum jumps in O(n).

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n)` | Core asymptotic runtime |
| Space | `O(1)` | Auxiliary buffers or recursion call stack |


## When to Reach for Jump Game

Whenever a problem mentions cues like 跳跃游戏, Jump Game, jumpGame, 跳跃游戏II, or your brute-force draft risks Time Limit Exceeded, check whether **Jump Game** eliminates the bottleneck.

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

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Jump Game over alternatives?**

Track the farthest reachable index in one linear pass to determine reachability or minimum jumps in O(n). Reach for it whenever you encounter 跳跃游戏, Jump Game, jumpGame requirements.

**Q: What is the #1 interview pitfall with Jump Game?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
