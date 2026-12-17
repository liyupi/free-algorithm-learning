# Bit Manipulation (位运算技巧)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bit Manipulation — Leverage XOR cancellation, lowbit, n & (n - 1), and bitmasks for blazing-fast O(1) space solutions. It runs in O(1) / O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(1) / O(n)` | `O(1)` | `O(1) / O(n)` |

## Packing Four Switches Into One Number

Suppose Yupi is building permission flags for an online study platform with four toggles, viewing solutions, posting notes, downloading offline packs, and using AI tutoring.

Storing four separate booleans adds columns fast. Since computers already speak in `0`s and `1`s, packing those four flags into one 4-bit integer like `1011` lets the CPU inspect or toggle permissions in a single $O(1)$ instruction.

## Three Core Bitwise Patterns

Consider a classic puzzle. Every number in `[4, 1, 2, 1, 2]` appears twice except one single number. Counting with a hash map works in $O(n)$ time yet consumes $O(n)$ extra memory. Bit manipulation solves it in $O(1)$ space.

1. **XOR cancellation (`^`)** relies on two laws. `a ^ a = 0` and `a ^ 0 = a`, regardless of order. XORing every number cancels all pairs to zero, leaving the lone survivor.
2. **Clearing the lowest set bit with `n & (n - 1)`** strips the rightmost `1` bit in one shot. Count how many rounds reach zero to find the Hamming weight, or test `n > 0 && (n & (n - 1)) == 0` to check powers of two.
3. **Bitmasks** use `1 << k` to address bit `k`. Turn a flag on with `|`, test it with `&`, and clear it with `& ~mask`.

## Step-by-Step Hand Trace

Here is XOR scanning `[4, 1, 2, 1, 2]` starting at `ans = 0`.

| Step | Current Number | Binary XOR | Updated `ans` |
| --- | --- | --- | --- |
| 1 | `4` (`100`) | `000 ^ 100` | `4` (`100`) |
| 2 | `1` (`001`) | `100 ^ 001` | `5` (`101`) |
| 3 | `2` (`010`) | `101 ^ 010` | `7` (`111`) |
| 4 | `1` (`001`) | `111 ^ 001` | `6` (`110`) |
| 5 | `2` (`010`) | `110 ^ 010` | `4` (`100`) |

For `n = 12` (`1100`), `1100 & 1011 = 1000` and `1000 & 0111 = 0000`. Two steps hit zero, confirming two `1` bits. Single bit operations take $O(1)$ time, and linear scans finish in $O(n)$ time and $O(1)$ space.

## When to Use It and Common Pitfalls

Reach for bitwise techniques in permission systems, subset bitmask DP, parity checks, power-of-two tests, and single-number puzzles.

Watch three classic traps. First, bitwise operators have lower precedence than `==` and `!=`, so always parenthesize expressions like `(n & 1) == 0`. Second, guard `n > 0` before testing powers of two since `0` also passes `n & (n - 1) == 0`. Third, beware signed overflow when shifting `1 << 31` in 32-bit integers.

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

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Bit Manipulation over alternatives?**

Leverage XOR cancellation, lowbit, n & (n - 1), and bitmasks for blazing-fast O(1) space solutions. Inside Interview Patterns workflows, reach for Bit Manipulation whenever you see 位运算技巧, Bit Manipulation, bitManipulation requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Bit Manipulation?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Bit Manipulation actually used in real-world software engineering?**

As a core building block of Interview Patterns, Bit Manipulation powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Bit Manipulation?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Interview Patterns, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
