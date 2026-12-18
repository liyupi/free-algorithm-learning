# Sieve of Eratosthenes (埃拉托斯特尼筛法)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The Sieve of Eratosthenes finds all prime numbers up to n in near-linear $O(n \log \log n)$ time by eliminating multiples of each discovered prime starting from $p^2$, completely outperforming $O(n \sqrt{n})$ trial division.

Its strengths are tiny, bug-resistant code and regular strided memory writes that pair exceptionally well with odd-only bitsets and L1-cache segmented blocks in production. Its trade-offs are marking some composites (such as 12 and 30) multiple times and requiring $O(n)$ memory in its basic form.

In real engineering, it powers hash-table prime sizing, cryptographic small-prime pre-screening before Miller-Rabin, and rolling-hash modulus generation. The #1 beginner intuition is twofold: start crossing off multiples at $p^2$ (smaller multiples are already dead) and stop the outer loop at $\sqrt{n}$.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Number Theory | `O(n log log n)` | `O(n)` | `O(n log log n)` |

![Sieve of Eratosthenes Whiteboard Diagram](../../../../assets/whiteboard/primeSieve-en.jpg)

## Understanding the Sieve of Eratosthenes by Crossing Out Multiples

Suppose you want every prime number between `1` and `30`. Checking each candidate $x$ one by one with trial division up to $\sqrt{x}$ works for 30 numbers, yet slows to $O(n \sqrt{n})$ and crawls at $n = 10^7$.

Eratosthenes flipped the question upside down: instead of proving each number prime, **eliminate all composites in bulk** and keep whatever survives! Cross out `0` and `1`. The first surviving value `2` is prime—cross out all of its multiples (`4, 6, 8, ..., 30`). The next survivor `3` is prime—cross out its multiples. Skip `4` (already eliminated), then cross out multiples of `5`, and so on.

Tracing `n = 30` step by step:

| Round | Prime `p` | Start `p²` | Newly Crossed-Out Composites | Notes |
| --- | --- | --- | --- | --- |
| Init | — | — | Exclude `0, 1` | Mark `2..30` initially prime |
| 1 | `2` | `4` | `4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30` | Eliminates every even composite |
| 2 | `3` | `9` | `9, 15, 21, 27` (`12, 18, 24, 30` already dead) | `6 = 2×3` is already gone |
| 3 | `5` | `25` | `25` (`30` already dead) | `10, 15, 20` were killed by 2 & 3 |
| Stop | `7` | `49 > 30` | Outer loop stops (`p * p > n`) | Remaining 10 values are all primes |

The 10 survivors—`[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]`—are every prime up to 30!

## Why Marking Starts at p² and the O(n log log n) Proof

Two sharp cuts give the sieve its punch.

![When processing prime p = 5, multiples 10, 15, and 20 are already eliminated—marking starts cleanly at 5² = 25](../../../../assets/whiteboard/primeSieve-p-squared-en.jpg)

**First, start marking multiples at $p^2$, never $2p$.** Any smaller multiple $k \cdot p$ with $2 \le k < p$ has a prime factor $q \le k < p$, meaning it was already crossed out earlier when the outer loop processed $q$. When `p = 5`, `10`, `15`, and `20` are already eliminated—the very first unvisited composite is $5^2 = 25$.

**Second, stop the outer loop at $p \cdot p \le n$ ($\sqrt{n}$).** Every composite $x \le n$ has at least one prime factor $\le \sqrt{n}$ (two factors strictly greater than $\sqrt{n}$ would multiply past $n$). Once every prime up to $\sqrt{n}$ has marked its multiples, every remaining unmarked slot up to $n$ is guaranteed prime.

Why is the time complexity $O(n \log \log n)$? Each prime $p \le n$ touches roughly $n / p$ slots, giving the harmonic sum of primes:

$$T(n) \approx \sum_{p \le n,\, p\text{ prime}} \frac{n}{p} = n \left(\frac{1}{2} + \frac{1}{3} + \frac{1}{5} + \frac{1}{7} + \cdots\right)$$

By **Mertens' Second Theorem**, the sum of reciprocals of primes up to $n$ grows as $\ln(\ln n) + M$ ($M \approx 0.2615$). Even at $n = 10^9$, $\ln(\ln 10^9) \approx 3.03$—virtually a tiny constant!

| Approach | Time for `1..n` | Extra Space | Best Use Case |
| --- | --- | --- | --- |
| Repeated Trial Division | $O(n \sqrt{n})$ | $O(1)$ | Single-number primality checks only |
| Classic $p^2$ Eratosthenes | $O(n \log \log n)$ | $O(n)$ | Cleanest sieve; LeetCode 204 standard |
| Segmented Eratosthenes | $O((R - L + 1) \log \log R)$ | $O(\sqrt{R} + S)$ | Fits CPU L1 cache; handles huge ranges $[L, R]$ |
| [Euler Linear Sieve](https://algo.codefather.cn/en/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Strict $O(n)$ | $O(n)$ | Zero redundant marks + computes SPF and $\varphi(n)$ |

## Cache-Friendly Odd Bitsets and the Segmented Sieve

At $n = 10^8$, a 100 MB boolean array spills far outside CPU caches, turning strided writes `j += p` into cache misses. Two classic upgrades make Eratosthenes blaze past naive linear sieves in real benchmarks:

![Segmented Sieve reuses base primes up to √R to sweep cache-sized local windows across (L, R)](../../../../assets/whiteboard/primeSieve-segmented-window-en.jpg)

1. **Odd-Only Bitset**: Skip all even numbers except `2` and pack 8 flags per byte, slashing memory by 16×.
2. **Segmented Sieve**: Pre-sieve base primes up to $\sqrt{R}$ once, then sweep a compact L1-sized block (e.g., 32 KB) across $[L, R]$. For each base prime $p$, its first composite inside $[L, R]$ starts at:

$$\text{start} = \max\left(p^2,\; \left\lceil \frac{L}{p} \right\rceil \times p\right)$$

This lets you sieve intervals like $[10^{12}, 10^{12} + 10^6]$ where allocating an array of length $R$ would crash with OOM immediately.

## Four Production Engineering Use Cases

1. **Hash-Table Prime Capacity Sizing**: Modulo-bucketed and double-hashed tables (such as [Open-Addressing Hash Tables](https://algo.codefather.cn/en/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)) choose prime capacities from sieved tables so structured keys (multiples of 4 or 8) spread evenly.
2. **Cryptographic Small-Prime Pre-Screening**: OpenSSL/BoringSSL sieve thousands of small primes at startup to discard >85% of random odd RSA candidates cheaply before running [Binary Exponentiation](https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)-backed Miller-Rabin tests.
3. **Rolling-Hash & Bloom Filter Tuning**: Selecting collision-resistant prime moduli for [Rabin-Karp Rolling Hash](https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and seed families for [Bloom Filters](https://algo.codefather.cn/en/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
4. **O(1) Startup Prime Lookup Tables**: Analytics and competitive engines pre-sieve a compact `Uint8Array` once at initialization to answer millions of primality checks in $O(1)$.

## Sieve of Eratosthenes vs. Euler Linear Sieve and Trial Division

Choose **Eratosthenes (or Segmented Eratosthenes)** whenever you simply need all primes up to $n$ or inside a huge range $[L, R]$—its sequential strided writes and bitset friendliness deliver outstanding real-world CPU throughput. Switch to [Euler Linear Sieve](https://algo.codefather.cn/en/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when you also want a Smallest Prime Factor (`spf[]`) table or multiplicative functions like $\varphi(n)$ in the exact same $O(n)$ sweep.

## Build Classic Eratosthenes Sieve, Then Upgrade to Segmented Sieve

Let's code both versions cleanly across 6 languages.

### 1. Start With the Classic p² Sieve of Eratosthenes

Use a compact byte array (`Uint8Array` in JS/TS), bound the outer loop with `i <= n / i` in 32-bit languages to prevent `i * i` overflow, and begin marking at `i * i`.

#### 💻 Classic p² Sieve of Eratosthenes (Compact Byte Array)

<details open>
<summary><b>Python</b></summary>

```python
def sieve_primes(n: int) -> list[int]:
    if n < 2:
        return []
    is_prime = bytearray(b"\x01") * (n + 1)
    is_prime[0] = is_prime[1] = 0
    limit = int(n**0.5)
    for p in range(2, limit + 1):
        if is_prime[p]:
            # Python 切片批量赋值在 C 层执行，极快
            start = p * p
            is_prime[start : n + 1 : p] = bytes(((n - start) // p) + 1)
    return [i for i in range(2, n + 1) if is_prime[i]]


if __name__ == "__main__":
    assert sieve_primes(30) == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
    assert len(sieve_primes(10000)) == 1229
    print("OK:", len(sieve_primes(10000)))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 返回所有 <= n 的质数列表（若需严格 < n，传入 n - 1 即可）
function sievePrimes(n) {
  if (n < 2) return [];
  const isComposite = new Uint8Array(n + 1); // 0 表示质数，1 表示合数
  isComposite[0] = 1;
  isComposite[1] = 1;
  for (let i = 2; i * i <= n; i++) {
    if (isComposite[i] === 0) {
      // 从 i * i 起步，小于 i * i 的倍数早已被更小质因子划掉
      for (let j = i * i; j <= n; j += i) {
        isComposite[j] = 1;
      }
    }
  }
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (isComposite[i] === 0) primes.push(i);
  }
  return primes;
}

const p30 = sievePrimes(30);
const count10k = sievePrimes(10000).length;
console.log("30 以内质数:", p30);
console.log("10000 以内质数个数:", count10k);
const ok =
  p30.join(",") === "2,3,5,7,11,13,17,19,23,29" &&
  sievePrimes(1).length === 0 &&
  sievePrimes(2).length === 1 &&
  count10k === 1229;
console.log(ok ? "✅ 经典埃拉托斯特尼筛法自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function sievePrimes(n: number): number[] {
  if (n < 2) return [];
  const isComposite = new Uint8Array(n + 1);
  isComposite[0] = 1;
  isComposite[1] = 1;
  for (let i = 2; i * i <= n; i++) {
    if (isComposite[i] === 0) {
      for (let j = i * i; j <= n; j += i) {
        isComposite[j] = 1;
      }
    }
  }
  const primes: number[] = [];
  for (let i = 2; i <= n; i++) {
    if (isComposite[i] === 0) primes.push(i);
  }
  return primes;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class SieveOfEratosthenes {
    public static List<Integer> sievePrimes(int n) {
        List<Integer> primes = new ArrayList<>();
        if (n < 2) return primes;
        boolean[] isComposite = new boolean[n + 1];
        for (int i = 2; i <= n / i; i++) { // 用 i <= n / i 防止 i * i 溢出 int
            if (!isComposite[i]) {
                for (int j = i * i; j <= n; j += i) {
                    isComposite[j] = true;
                }
            }
        }
        for (int i = 2; i <= n; i++) {
            if (!isComposite[i]) primes.add(i);
        }
        return primes;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cstdint>
#include <vector>

std::vector<int> sievePrimes(int n) {
    if (n < 2) return {};
    std::vector<uint8_t> isComposite(n + 1, 0);
    for (int i = 2; i <= n / i; ++i) {
        if (!isComposite[i]) {
            for (long long j = 1LL * i * i; j <= n; j += i) {
                isComposite[j] = 1;
            }
        }
    }
    std::vector<int> primes;
    for (int i = 2; i <= n; ++i) {
        if (!isComposite[i]) primes.push_back(i);
    }
    return primes;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

func SievePrimes(n int) []int {
	if n < 2 {
		return nil
	}
	isComposite := make([]bool, n+1)
	for i := 2; i <= n/i; i++ {
		if !isComposite[i] {
			for j := i * i; j <= n; j += i {
				isComposite[j] = true
			}
		}
	}
	primes := make([]int, 0)
	for i := 2; i <= n; i++ {
		if !isComposite[i] {
			primes = append(primes, i)
		}
	}
	return primes
}
```

</details>


### 2. Upgrade to Segmented Sieve for Huge Ranges [L, R]

Precompute base primes up to $\sqrt{R}$, allocate only `R - L + 1` bytes for the target window, and compute each prime's exact first landing slot via `Math.max(p * p, Math.ceil(L / p) * p)`.

#### 💻 Segmented Sieve for Arbitrary Large Ranges [L, R]

<details open>
<summary><b>Python</b></summary>

```python
import math


def segmented_sieve(low: int, high: int) -> list[int]:
    if high < 2 or low > high:
        return []
    low = max(2, low)
    limit = math.isqrt(high)
    base_mark = bytearray(b"\x01") * (limit + 1)
    base_primes: list[int] = []
    for p in range(2, limit + 1):
        if base_mark[p]:
            base_primes.append(p)
            for m in range(p * p, limit + 1, p):
                base_mark[m] = 0

    seg = bytearray(b"\x01") * (high - low + 1)
    for p in base_primes:
        start = max(p * p, ((low + p - 1) // p) * p)
        for x in range(start, high + 1, p):
            seg[x - low] = 0
    return [low + i for i, flag in enumerate(seg) if flag]


if __name__ == "__main__":
    assert segmented_sieve(1, 30) == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
    assert segmented_sieve(10**9, 10**9 + 50) == [
        1000000007,
        1000000009,
        1000000021,
        1000000033,
    ]
    print("OK:", segmented_sieve(10**9, 10**9 + 50))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function simpleSieve(limit) {
  const isComp = new Uint8Array(limit + 1);
  const primes = [];
  for (let i = 2; i * i <= limit; i++) {
    if (!isComp[i]) {
      for (let j = i * i; j <= limit; j += i) isComp[j] = 1;
    }
  }
  for (let i = 2; i <= limit; i++) {
    if (!isComp[i]) primes.push(i);
  }
  return primes;
}

// 筛选闭区间 [L, R] 内全部质数（支持 R 高达 10^12，仅需 O(sqrt(R) + (R - L)) 空间）
function segmentedSieve(L, R) {
  if (R < 2 || L > R) return [];
  const low = Math.max(2, L);
  const limit = Math.floor(Math.sqrt(R));
  const basePrimes = simpleSieve(limit);
  const len = R - low + 1;
  const isComp = new Uint8Array(len);

  for (const p of basePrimes) {
    // 区间内 >= p*p 的第一个 p 的倍数
    let start = Math.ceil(low / p) * p;
    if (start < p * p) start = p * p;
    for (let x = start; x <= R; x += p) {
      isComp[x - low] = 1;
    }
  }

  const res = [];
  for (let i = 0; i < len; i++) {
    if (isComp[i] === 0) res.push(low + i);
  }
  return res;
}

const small = segmentedSieve(1, 30);
const huge = segmentedSieve(1000000000, 1000000050);
console.log("[1, 30] 分段筛:", small);
console.log("[10^9, 10^9 + 50] 内质数:", huge);
const ok =
  small.join(",") === "2,3,5,7,11,13,17,19,23,29" &&
  huge.join(",") === "1000000007,1000000009,1000000021,1000000033";
console.log(ok ? "✅ 大区间分段筛自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function simpleSieve(limit: number): number[] {
  const isComp = new Uint8Array(limit + 1);
  const primes: number[] = [];
  for (let i = 2; i * i <= limit; i++) {
    if (!isComp[i]) {
      for (let j = i * i; j <= limit; j += i) isComp[j] = 1;
    }
  }
  for (let i = 2; i <= limit; i++) {
    if (!isComp[i]) primes.push(i);
  }
  return primes;
}

export function segmentedSieve(L: number, R: number): number[] {
  if (R < 2 || L > R) return [];
  const low = Math.max(2, L);
  const basePrimes = simpleSieve(Math.floor(Math.sqrt(R)));
  const len = R - low + 1;
  const isComp = new Uint8Array(len);

  for (const p of basePrimes) {
    let start = Math.ceil(low / p) * p;
    if (start < p * p) start = p * p;
    for (let x = start; x <= R; x += p) {
      isComp[x - low] = 1;
    }
  }

  const res: number[] = [];
  for (let i = 0; i < len; i++) {
    if (isComp[i] === 0) res.push(low + i);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class SegmentedSieve {
    public static List<Long> segmentedSieve(long L, long R) {
        List<Long> res = new ArrayList<>();
        if (R < 2 || L > R) return res;
        long low = Math.max(2L, L);
        int limit = (int) Math.sqrt(R);
        boolean[] baseComp = new boolean[limit + 1];
        List<Integer> basePrimes = new ArrayList<>();
        for (int i = 2; i <= limit; i++) {
            if (!baseComp[i]) {
                basePrimes.add(i);
                for (long j = 1L * i * i; j <= limit; j += i) baseComp[(int) j] = true;
            }
        }
        int len = (int) (R - low + 1);
        boolean[] segComp = new boolean[len];
        for (int p : basePrimes) {
            long start = Math.max(1L * p * p, ((low + p - 1) / p) * p);
            for (long x = start; x <= R; x += p) {
                segComp[(int) (x - low)] = true;
            }
        }
        for (int i = 0; i < len; i++) {
            if (!segComp[i]) res.add(low + i);
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <vector>

std::vector<long long> segmentedSieve(long long L, long long R) {
    if (R < 2 || L > R) return {};
    long long low = std::max(2LL, L);
    long long limit = static_cast<long long>(std::sqrt((long double)R));
    std::vector<uint8_t> baseComp(limit + 1, 0);
    std::vector<long long> basePrimes;
    for (long long i = 2; i <= limit; ++i) {
        if (!baseComp[i]) {
            basePrimes.push_back(i);
            for (long long j = i * i; j <= limit; j += i) baseComp[j] = 1;
        }
    }
    std::vector<uint8_t> segComp(R - low + 1, 0);
    for (long long p : basePrimes) {
        long long start = std::max(p * p, ((low + p - 1) / p) * p);
        for (long long x = start; x <= R; x += p) {
            segComp[x - low] = 1;
        }
    }
    std::vector<long long> res;
    for (long long i = 0; i <= R - low; ++i) {
        if (!segComp[i]) res.push_back(low + i);
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

import "math"

func SegmentedSieve(L, R int64) []int64 {
	if R < 2 || L > R {
		return nil
	}
	low := L
	if low < 2 {
		low = 2
	}
	limit := int64(math.Sqrt(float64(R)))
	baseComp := make([]bool, limit+1)
	var basePrimes []int64
	for i := int64(2); i <= limit; i++ {
		if !baseComp[i] {
			basePrimes = append(basePrimes, i)
			for j := i * i; j <= limit; j += i {
				baseComp[j] = true
			}
		}
	}
	segComp := make([]bool, R-low+1)
	for _, p := range basePrimes {
		start := ((low + p - 1) / p) * p
		if start < p*p {
			start = p * p
		}
		for x := start; x <= R; x += p {
			segComp[x-low] = true
		}
	}
	res := make([]int64, 0)
	for i := int64(0); i <= R-low; i++ {
		if !segComp[i] {
			res = append(res, low+i)
		}
	}
	return res
}
```

</details>


## Variants and Practical Optimizations

- **Wheel Factorization**: Skipping multiples of 2, 3, and 5 (a mod-30 wheel) eliminates >73% of candidates up front—the engine behind industrial libraries like `primesieve`.
- **Bitset Packing**: Combining odd-only indexing with [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) shrinks RAM usage by 16× so far larger chunks stay hot in L1/L2 cache.
- **Zero-Redundancy Linear Sieve**: Upgrade to [Euler Linear Sieve](https://algo.codefather.cn/en/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to mark every composite strictly once.

## What to Learn Next

1. Continue immediately to [Euler Linear Sieve](https://algo.codefather.cn/en/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to eliminate duplicate marks and unlock $O(\log x)$ factorization.
2. See prime numbers in systems practice inside [Rabin-Karp Rolling Hash](https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Open-Addressing Hash Tables](https://algo.codefather.cn/en/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Solve LC 204 `Count Primes` (watch the strictly-less-than `n` rule!), LC 2523, and [Perfect Squares](https://algo.codefather.cn/en/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#204 Count Primes](https://leetcode.com/problems/count-primes/) (Medium)
- [#2523 Closest Prime Numbers in Range](https://leetcode.com/problems/closest-prime-numbers-in-range/) (Medium)
- [#2601 Prime Subtraction Operation](https://leetcode.com/problems/prime-subtraction-operation/) (Medium)
- [#2761 Prime Pairs With Target Sum](https://leetcode.com/problems/prime-pairs-with-target-sum/) (Medium)

## Frequently Asked Questions

**Q: Why does the outer loop of the Sieve of Eratosthenes stop at √n?**

For any prime p > √n, its first unmarked multiple p² already exceeds n. Every composite <= n must have a prime factor <= √n, so all composites are eliminated before p passes √n.

**Q: Why is an optimized Sieve of Eratosthenes often faster in practice than the O(n) Euler Linear Sieve?**

At n = 10^8, ln(ln n) is only ~2.9, while a segmented odd-bitset Eratosthenes stays inside CPU L1 cache with zero modulo divisions and predictable strided writes—beating Euler Sieve's random i * p memory jumps.

**Q: How should I handle boundaries for LeetCode 204 (strictly less than n) without off-by-one bugs?**

Return 0 if n <= 2. Allocate size n (indices 0..n-1), loop outer i * i < n and inner j = i * i; j < n; j += i, then count unmarked indices in [2, n - 1].

**Q: Why must a segmented sieve start marking at max(p * p, ceil(L / p) * p) instead of just ceil(L / p) * p?**

When L <= p, ceil(L / p) * p equals p itself, which would wrongly cross out the prime p as composite! Taking max with p * p protects p itself and preserves the p² optimization.

**Q: Should I use the Sieve of Eratosthenes to check if a single huge number like 10^12 is prime?**

No—for one number up to ~10^12, simple O(√x) trial division takes ~10^6 steps with O(1) space. For 64-bit (10^18) or cryptographic integers, use Miller-Rabin primality testing.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
