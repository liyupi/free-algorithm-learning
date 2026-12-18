# Bit Manipulation (位运算技巧)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bit Manipulation operates directly on the binary 0 and 1 bits of integers using AND, OR, XOR, NOT, and bit shifts to deliver O(1)-space, single-cycle solutions for cancellation, bit-counting, and compact state encoding.

It underpins Unix permission bitflags, Twitter Snowflake 64-bit IDs, Redis Bitmap attendance tracking, and HashMap power-of-two bucket indexing.

Master four building blocks first—XOR pair cancellation, n & (n - 1) to clear the lowest set bit, n & (-n) to isolate the lowest set bit, and bitmasks to pack boolean flags—and nearly every bit-manipulation question opens up immediately.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(1) / O(n)` | `O(1)` | `O(1) / O(n)` |

![Bit Manipulation Whiteboard Diagram](../../../../assets/whiteboard/bitManipulation-en.jpg)

## Packing 8 Feature Flags Into a Single Byte

Imagine building a permission system that tracks 8 independent user capabilities—create posts, delete comments, pin topics, export analytics, and so on. Storing 8 separate 32-bit integers burns `8 × 4 = 32` bytes per user, bloating memory by gigabytes across tens of millions of accounts.

Wire those 8 switches into 8 bits of a single byte instead (`1` for on, `0` for off), and memory drops **32×** overnight.

![BitSet packs 8 boolean flags into 1 byte compared to 32 bytes in an int32 array](../../../../assets/whiteboard/array-bitset-en.jpg)

Inside every CPU, the ALU speaks native binary gates. **Bit Manipulation** works straight on those `0`s and `1`s—delivering single-cycle speed and $O(1)$ space tricks that high-level collections cannot match.

## Six Core Operators and Four Must-Know Bit Tricks

![Bit-aligned breakdown of n & (n - 1) clearing the lowest 1 vs. n & (-n) isolating lowbit for n = 12 (1100)](../../../../assets/whiteboard/bitManipulation-kernighan-lowbit-en.jpg)

| Operator | Rule | Idiomatic Pattern | Typical Use |
| --- | --- | --- | --- |
| `&` | Bitwise AND (1 only if both are 1) | `(x & 1) === 0`, `mask & (1 << k)` | Parity, masking, power-of-2 modulo |
| `\|` | Bitwise OR (1 if either is 1) | `mask \| (1 << k)` | Set flag bit `k`, union bitsets |
| `^` | Bitwise XOR (1 if bits differ) | `a ^ a = 0`, `a ^ 0 = a` | Pair cancellation, bit toggling, carryless sum |
| `~` | Bitwise NOT (flips every bit) | `mask & ~(1 << k)` | Clear flag bit `k` |
| `<<` | Left shift (fill low bits with 0) | `1 << k` | Multiply by $2^k$, build bitmasks |
| `>>` / `>>>` | Arithmetic / logical right shift | `(mask >> k) & 1` | Divide by $2^k$, unsigned bit scans |

Four signature tricks unlock almost every interview problem:

**1. XOR Pair Cancellation**: Since XOR is commutative, associative, and satisfies `a ^ a = 0`, XORing all elements of `[4, 1, 2, 1, 2]` cancels every duplicate pair and leaves `4` in $O(1)$ space (LC 136).

**2. Brian Kernighan's `n & (n - 1)`**: Clears the **lowest set `1` bit** in one step. Trace `n = 12 (1100₂)`:

| Step | Decimal `n` | Binary `n` | Binary `n - 1` | `n & (n - 1)` | Set bits cleared |
| --- | --- | --- | --- | --- | --- |
| 1 | `12` | `1100` | `1011` | `1000` (`8`) | `1` |
| 2 | `8` | `1000` | `0111` | `0000` (`0`) | `2` (done) |

This simultaneously counts set bits in $O(\text{popcount})$ (LC 191) and tests powers of two in one expression: `n > 0 && (n & (n - 1)) === 0` (LC 231).

**3. Lowbit Isolation `n & (-n)`**: In two's complement, `-n = ~n + 1`. ANDing `n` with `-n` isolates the exact value of the rightmost `1` bit (`12 & -12 = 4`)—the engine behind [Fenwick Trees](https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and partition XOR (LC 260).

**4. Bitmask State Encoding**: Encode subsets of size $n \le 20$ as integers in `0 .. (1 << n) - 1`, enabling loop-based subset enumeration and [Bitmask DP](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Where Bit Manipulation Powers Real-World Engineering

**Unix Permissions & RBAC Bitflags** pack read (`4`), write (`2`), and execute (`1`) or feature toggles into one integer so authorization executes in one instruction: `(userMask & NEED) === NEED`.

![64-bit Snowflake distributed ID assembling timestamp, worker ID, and sequence via << and |](../../../../assets/whiteboard/bitManipulation-snowflake-en.jpg)

**Twitter Snowflake Distributed IDs** pack a 41-bit timestamp, 10-bit worker ID, and 12-bit sequence into a single sortable 64-bit integer via `(ts << 22) | (worker << 12) | seq`. **Redis Bitmaps & [Bloom Filters](https://algo.codefather.cn/en/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)** track 100 million daily active users in ~12 MB instead of gigabytes, while **Java `HashMap`** enforces power-of-two bucket capacities so slow modulo `hash % cap` turns into `hash & (cap - 1)` paired with `h ^ (h >>> 16)` bit mixing.

## Readability Trade-Offs and Cross-Language Pitfalls

Do not obscure ordinary business code with clever bit hacks when readable booleans suffice—reserve bit tricks for high-throughput auth flags, bitmaps, binary protocols, and strict $O(1)$-space algorithms. Watch two universal traps: **operator precedence** (`&`, `|`, `^` bind *looser* than `===` and `!=`, so always parenthesize `(n & 1) === 0`) and **signed shifts / 32-bit JS truncation** (use `>>>` for unsigned shifts on negative 32-bit numbers, and `BigInt` in JS beyond 31 bits).

## Hands-On: Essential Bit Toolkit and Partition XOR (LC 260)

### 1. Core Bit-Manipulation Toolkit

#### 💻 Bit Manipulation Toolkit: XOR, Popcount, Lowbit & Bitflags

<details open>
<summary><b>Python</b></summary>

```python
def single_number(nums: list[int]) -> int:
    ans = 0
    for x in nums:
        ans ^= x
    return ans

def hamming_weight(n: int) -> int:
    count = 0
    x = n & 0xFFFFFFFF  # 约束为 32 位无符号整数
    while x:
        x &= x - 1
        count += 1
    return count

def is_power_of_two(n: int) -> bool:
    return n > 0 and (n & (n - 1)) == 0

def lowbit(n: int) -> int:
    return n & -n
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1. 异或找只出现一次的数字（LC 136）
function singleNumber(nums) {
  let ans = 0;
  for (const x of nums) ans ^= x;
  return ans;
}

// 2. Brian Kernighan n & (n - 1) 统计 1 的个数（LC 191）
function hammingWeight(n) {
  let count = 0;
  let x = n >>> 0; // 转为无符号 32 位，防止负数死循环
  while (x !== 0) {
    x &= x - 1;
    count++;
  }
  return count;
}

// 3. O(1) 判断 2 的幂（LC 231）
function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}

// 4. Lowbit 提取最低位 1 的权值
function lowbit(n) {
  return n & -n;
}

// 5. RBAC 权限位掩码演示（1 << k）
const READ = 1 << 0;  // 001 (1)
const WRITE = 1 << 1; // 010 (2)
const ADMIN = 1 << 2; // 100 (4)
let perm = 0;
perm |= READ | WRITE;            // 授予读 + 写权限
const canWrite = (perm & WRITE) !== 0;
perm &= ~WRITE;                  // 撤销写权限
const canWriteAfter = (perm & WRITE) !== 0;

// 运行全套自测
const ok =
  singleNumber([4, 1, 2, 1, 2]) === 4 &&
  hammingWeight(12) === 2 &&
  hammingWeight(11) === 3 &&
  isPowerOfTwo(16) === true &&
  isPowerOfTwo(0) === false &&
  lowbit(12) === 4 &&
  canWrite === true &&
  canWriteAfter === false;
console.log("唯一数:", singleNumber([4, 1, 2, 1, 2]), "| 12 的 1 位数:", hammingWeight(12), "| lowbit(12):", lowbit(12));
console.log(ok ? "✅ 位运算高频工具箱自测全部通过" : "❌ 请检查位运算掩码逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function singleNumber(nums: number[]): number {
  let ans = 0;
  for (const x of nums) ans ^= x;
  return ans;
}

export function hammingWeight(n: number): number {
  let count = 0;
  let x = n >>> 0;
  while (x !== 0) {
    x &= x - 1;
    count++;
  }
  return count;
}

export function isPowerOfTwo(n: number): boolean {
  return n > 0 && (n & (n - 1)) === 0;
}

export function lowbit(n: number): number {
  return n & -n;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BitEssentials {
    public static int singleNumber(int[] nums) {
        int ans = 0;
        for (int x : nums) ans ^= x;
        return ans;
    }

    public static int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n &= (n - 1);
            count++;
        }
        return count;
    }

    public static boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }

    public static int lowbit(int n) {
        return n & -n;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cstdint>
#include <vector>

int singleNumber(const std::vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}

int hammingWeight(uint32_t n) {
    int count = 0;
    while (n != 0) {
        n &= (n - 1);
        ++count;
    }
    return count;
}

bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}

uint32_t lowbit(uint32_t n) {
    return n & (~n + 1);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func SingleNumber(nums []int) int {
	ans := 0
	for _, x := range nums {
		ans ^= x
	}
	return ans
}

func HammingWeight(n uint32) int {
	count := 0
	for n != 0 {
		n &= n - 1
		count++
	}
	return count
}

func IsPowerOfTwo(n int) bool {
	return n > 0 && (n&(n-1)) == 0
}

func Lowbit(n int) int {
	return n & -n
}
```

</details>


### 2. Partition XOR: Finding Two Unique Numbers (LC 260)

XOR every element to get `xorAll = a ^ b`. Extract a differing bit with `diffBit = xorAll & -xorAll` and partition all numbers by whether `(x & diffBit) === 0`: identical pairs land in the same bucket and cancel, while `a` and `b` split cleanly into separate buckets!

#### 💻 Partition XOR: Two Unique Numbers (LC 260) & Bitmask Subsets

<details open>
<summary><b>Python</b></summary>

```python
def single_number_two(nums: list[int]) -> list[int]:
    xor_all = 0
    for x in nums:
        xor_all ^= x

    diff_bit = xor_all & -xor_all
    a, b = 0, 0
    for x in nums:
        if (x & diff_bit) == 0:
            a ^= x
        else:
            b ^= x
    return sorted([a, b])
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function singleNumberTwo(nums) {
  let xorAll = 0;
  for (const x of nums) xorAll ^= x;

  // 提取最低位的不同比特：a 和 b 在该位上必为一 0 一 1
  const diffBit = xorAll & -xorAll;
  let a = 0;
  let b = 0;
  for (const x of nums) {
    if ((x & diffBit) === 0) a ^= x;
    else b ^= x;
  }
  return a < b ? [a, b] : [b, a];
}

// 位掩码无递归枚举全部子集（LC 78 思路）
function subsetsByBitmask(nums) {
  const n = nums.length;
  const res = [];
  for (let mask = 0; mask < (1 << n); mask++) {
    const sub = [];
    for (let i = 0; i < n; i++) {
      if ((mask & (1 << i)) !== 0) sub.push(nums[i]);
    }
    res.push(sub);
  }
  return res;
}

// 运行自测
const pair = singleNumberTwo([1, 2, 1, 3, 2, 5]);
const subs = subsetsByBitmask([1, 2, 3]);
console.log("两个唯一数:", JSON.stringify(pair), "| 子集总数:", subs.length);
const ok = JSON.stringify(pair) === "[3,5]" && subs.length === 8;
console.log(ok ? "✅ 分组异或与位掩码子集自测通过" : "❌ 请检查分组位与掩码判断");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function singleNumberTwo(nums: number[]): [number, number] {
  let xorAll = 0;
  for (const x of nums) xorAll ^= x;

  const diffBit = xorAll & -xorAll;
  let a = 0;
  let b = 0;
  for (const x of nums) {
    if ((x & diffBit) === 0) a ^= x;
    else b ^= x;
  }
  return a < b ? [a, b] : [b, a];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SingleNumberIII {
    public static int[] singleNumber(int[] nums) {
        int xorAll = 0;
        for (int x : nums) xorAll ^= x;

        // 防止 xorAll 为 Integer.MIN_VALUE 时 -xorAll 溢出，用按位与直接取最低位 1
        int diffBit = xorAll == Integer.MIN_VALUE ? xorAll : (xorAll & -xorAll);
        int a = 0, b = 0;
        for (int x : nums) {
            if ((x & diffBit) == 0) a ^= x;
            else b ^= x;
        }
        return a < b ? new int[]{a, b} : new int[]{b, a};
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cstdint>
#include <vector>

std::vector<int> singleNumber(const std::vector<int>& nums) {
    uint32_t xorAll = 0;
    for (int x : nums) xorAll ^= static_cast<uint32_t>(x);

    uint32_t diffBit = xorAll & (~xorAll + 1);
    int a = 0, b = 0;
    for (int x : nums) {
        if ((static_cast<uint32_t>(x) & diffBit) == 0) a ^= x;
        else b ^= x;
    }
    return a < b ? std::vector<int>{a, b} : std::vector<int>{b, a};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func SingleNumberTwo(nums []int) []int {
	xorAll := 0
	for _, x := range nums {
		xorAll ^= x
	}
	diffBit := xorAll & -xorAll
	a, b := 0, 0
	for _, x := range nums {
		if (x & diffBit) == 0 {
			a ^= x
		} else {
			b ^= x
		}
	}
	if a > b {
		return []int{b, a}
	}
	return []int{a, b}
}
```

</details>


## Variants and What to Learn Next

Four major algorithms build directly on bit manipulation: [Fast Power](https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (binary exponentiation via `n & 1` and `n >>= 1`), [Fenwick Tree](https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (`i += i & -i`), [Bitmask DP](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for TSP and subset transitions, and carry-propagation binary addition (`a ^ b` + `(a & b) << 1`).

Explore [Fenwick Tree](https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Bloom Filter](https://algo.codefather.cn/en/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Bitmask DP](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then practice [Single Number](https://algo.codefather.cn/en/problems/136-single-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and bitmask [Subsets](https://algo.codefather.cn/en/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#136 Single Number](https://leetcode.com/problems/single-number/) (Easy)
- [#191 Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/) (Easy)
- [#338 Counting Bits](https://leetcode.com/problems/counting-bits/) (Easy)
- [#231 Power of Two](https://leetcode.com/problems/power-of-two/) (Easy)
- [#260 Single Number III](https://leetcode.com/problems/single-number-iii/) (Medium)

## Frequently Asked Questions

**Q: Why does n & (-n) isolate the lowest set bit of an integer?**

Under two's complement, -n = ~n + 1. Flipping all bits turns trailing 0s into 1s and the lowest 1 into 0; adding 1 carries back through those trailing bits so only the lowest set bit matches n while all higher bits are inverted and cancel under AND.

**Q: Is the XOR swap trick (a ^= b; b ^= a; a ^= b) recommended in production or interviews?**

Know how it works, but avoid it in production: if a and b alias the same memory slot (like swapping arr[i] with itself), XOR swap zeroes out the value, and modern compilers optimize a normal temporary-variable swap just as fast.

**Q: How can you check whether two signed integers have opposite signs using bitwise operators?**

Check (a ^ b) < 0: the sign bit (MSB) is 0 for non-negative numbers and 1 for negative numbers, so XOR produces a negative result iff their sign bits differ (note 0 has sign bit 0).

**Q: How does Counting Bits (LC 338) compute popcounts for 0..n in O(n) using bit manipulation?**

Two crisp O(n) DP recurrences work: dp[i] = dp[i & (i - 1)] + 1 (since clearing the lowest 1 bit lands on an already computed smaller number) or dp[i] = dp[i >> 1] + (i & 1).

**Q: Why does Java's HashMap require its bucket array capacity to be a power of two?**

When M is a power of two, M - 1 is a solid mask of low 1 bits (e.g. 15 = 1111₂), making hash & (M - 1) mathematically identical to hash % M while replacing costly division with a single-cycle bitwise AND.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
