# Bit Manipulation (位运算技巧)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bit Manipulation — Leverage XOR cancellation, lowbit, n & (n - 1), and bitmasks for blazing-fast O(1) space solutions. It runs in O(1) / O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(1) / O(n)` | `O(1)` | `O(1) / O(n)` |

## Intuition First

**Bit Manipulation** is a foundational pillar of **Interview Patterns**. In plain English: Leverage XOR cancellation, lowbit, n & (n - 1), and bitmasks for blazing-fast O(1) space solutions.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(1) / O(n)` | Core asymptotic runtime |
| Space | `O(1)` | Auxiliary buffers or recursion call stack |


## When to Reach for Bit Manipulation

Whenever a problem mentions cues like 位运算技巧, Bit Manipulation, bitManipulation, 异或, or your brute-force draft risks Time Limit Exceeded, check whether **Bit Manipulation** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def single_number(nums: list[int]) -> int:
    ans = 0
    for x in nums:
        ans ^= x
    return ans

def hamming_weight(n: int) -> int:
    cnt = 0
    while n:
        n &= n - 1
        cnt += 1
    return cnt
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1. 异或找唯一只出现一次的数 (LC 136)
function singleNumber(nums) {
  return nums.reduce((acc, x) => acc ^ x, 0);
}

// 2. Brian Kernighan 消除最低位 1，统计汉明重量 (LC 191)
function hammingWeight(n) {
  let count = 0;
  while (n !== 0) {
    n &= n - 1;
    count++;
  }
  return count;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Bit Manipulation
// 1. 异或找唯一只出现一次的数 (LC 136)
function singleNumber(nums) {
  return nums.reduce((acc, x) => acc ^ x, 0);
}

// 2. Brian Kernighan 消除最低位 1，统计汉明重量 (LC 191)
function hammingWeight(n) {
  let count = 0;
  while (n !== 0) {
    n &= n - 1;
    count++;
  }
  return count;
}
```

</details>

## Curated LeetCode Practice

- [#136 Single Number](https://leetcode.com/problems/single-number/) (Easy)
- [#191 Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/) (Easy)
- [#338 Counting Bits](https://leetcode.com/problems/counting-bits/) (Easy)

## Frequently Asked Questions

**Q: What are the time and space complexities of Bit Manipulation?**

Bit Manipulation operates in O(1) / O(n) time and O(1) space.

**Q: What is the fastest way for beginners to master Bit Manipulation?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Bit Manipulation over alternatives?**

Leverage XOR cancellation, lowbit, n & (n - 1), and bitmasks for blazing-fast O(1) space solutions. Reach for it whenever you encounter 位运算技巧, Bit Manipulation, bitManipulation requirements.

**Q: What is the #1 interview pitfall with Bit Manipulation?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
