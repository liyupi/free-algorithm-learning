# Euler Linear Sieve (欧拉线性筛)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The Euler Linear Sieve guarantees strict $O(n)$ time and $O(n)$ space when finding all primes up to n by ensuring every composite number is crossed out **exactly once**—specifically by its smallest prime factor.

Its true superpower goes beyond prime counting: in the exact same $O(n)$ sweep, it populates a Smallest Prime Factor (SPF) table along with multiplicative functions such as Euler's totient φ(n) and the Möbius function, accelerating subsequent prime factorizations down to $O(\log x)$.

In engineering and algorithmic systems, it powers batch $O(\log x)$ prime factorization, number-theoretic analytics, RSA totient theory, and Union-Find common-factor clustering. The #1 intuition for beginners is the single line if (i % p == 0) break—the exact guard preventing any composite from being marked by a non-smallest prime factor.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Number Theory | `O(n)` | `O(n)` | `O(n)` |

![Euler Linear Sieve Whiteboard Diagram](../../../../assets/whiteboard/eulerSieve-en.jpg)

## Ensuring Every Composite Is Marked Exactly Once

In the [Sieve of Eratosthenes](https://algo.codefather.cn/en/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), composites with multiple distinct prime factors get crossed out repeatedly—`12` is hit twice (`2×6` and `3×4`), and `30` is hit three times (`2×15`, `3×10`, `5×6`).

The **Euler Linear Sieve** eliminates every duplicate write by enforcing one golden rule: **every composite number is crossed out exclusively by its Smallest Prime Factor (SPF)**. Thus `12` is marked only as `6 × 2` (never `4 × 3`), and `30` is marked only as `15 × 2`. Since every composite up to $n$ is touched once, total runtime locks into strict **$O(n)$**!

For each `i` from `2` to `n`, append `i` to `primes` if unmarked. Then iterate discovered primes `p` in ascending order while `i * p <= n`: mark `i * p` composite, and execute **`if (i % p === 0) break;`** right after marking.

## Proving Why if (i % p == 0) break Guarantees Strict O(n)

Let's trace `n = 20` to watch that single `break` in action:

![At i = 4, breaking on 4 % 2 == 0 skips 4*3 = 12 so i = 6 marks 6*2 = 12 uniquely by its SPF 2](../../../../assets/whiteboard/eulerSieve-break-rule-en.jpg)

| Outer `i` | `primes` before inner loop | Inner `p` & marked `i * p` | Does `i % p == 0` break? | Key Observation |
| --- | --- | --- | --- | --- |
| `2` | `[2]` | `p = 2` marks `4` | Yes (`2 % 2 == 0`) | SPF of `4` is `2` |
| `3` | `[2, 3]` | `p = 2` marks `6`; `p = 3` marks `9` | Yes (`3 % 3 == 0`) | Both marked by their SPF |
| `4` | `[2, 3]` | `p = 2` marks `8` | Yes (`4 % 2 == 0`)! | **Skips `4 × 3 = 12` so `3` never intrudes!** |
| `5` | `[2, 3, 5]` | `p = 2` marks `10`; `p = 3` marks `15` | Stops at `5×5 > 20` | Marked by SPFs `2` and `3` |
| `6` | `[2, 3, 5]` | `p = 2` marks `12` | Yes (`6 % 2 == 0`)! | **`12` is now marked cleanly by its true SPF `2`!** |
| `7` | `[2, 3, 5, 7]` | `p = 2` marks `14` | Stops at `7×3 > 20` | Marked once by `2` |
| `8..10` | `[2, 3, 5, 7]` | Marks `16`, `18`, `20` | Breaks at `2` for `8, 10` | All 11 composites up to 20 marked once each! |

Why does this single `break` guarantee **zero duplicates** and **zero misses**?

1. **At most once (No duplicates)**: When `i % p == 0`, we can write $i = k \cdot p$. If we did NOT break and tried any larger prime $p' > p$, we would mark $x = i \cdot p' = (k \cdot p') \cdot p$. Clearly $p < p'$ already divides $x$, so $p'$ is NOT the smallest prime factor of $x$! Breaking guarantees we only ever mark `i * p` when `p` is strictly its smallest prime factor.
2. **At least once (No misses)**: Take any composite $x \le n$ with smallest prime factor $p$, and set $i = x / p$. Because $p$ is $x$'s smallest prime factor, every prime factor of $i$ is $\ge p$, and $p \le i$ is already stored in `primes`. When the outer loop reaches $i$, no prime $q < p$ divides $i$, so the loop never breaks early—it is guaranteed to reach $p$ and mark $x = i \cdot p$!

Every composite is marked once and every prime is pushed once, giving strict **$O(n)$ time** and **$O(n)$ space**.

## Computing Smallest Prime Factor and Euler's Totient in One O(n) Pass

The biggest engineering payoff of Euler Linear Sieve is computing rich arithmetic tables in the exact same $O(n)$ pass:

![Using the precomputed spf() table to factorize 60 in 4 constant-time hops (O(log x))](../../../../assets/whiteboard/eulerSieve-spf-factor-en.jpg)

1. **Smallest Prime Factor (`spf[x]`)**: Record `spf[i * p] = p` at the exact moment `i * p` is marked! Thereafter, factorizing ANY integer $x \le n$ takes just **$O(\log x)$** hops (`while (x > 1) { factor = spf[x]; x /= factor; }`) instead of $O(\sqrt{x})$ trial division. For example, `60 -> /2 -> 30 -> /2 -> 15 -> /3 -> 5 -> /5 -> 1`.
2. **Euler's Totient Function $\varphi(n)$** (count of integers in $1..n$ coprime to $n$):
   - Prime $i$: $\varphi(i) = i - 1$.
   - When $p \nmid i$ (`i % p !== 0`): by multiplicativity, $\varphi(i \cdot p) = \varphi(i) \cdot (p - 1)$.
   - When $p \mid i$ (`i % p === 0`): $p$ is already among $i$'s distinct prime factors, so $\varphi(i \cdot p) = \varphi(i) \cdot p$.

Notice how the `i % p == 0` split naturally separates the two mathematical cases of every multiplicative function!

## Four Production Engineering Use Cases

1. **Batch $O(\log x)$ Factorization & Common-Factor Clustering**: Factorizing hundreds of thousands of IDs or array weights (such as LeetCode 952 and 1998) by pairing `spf[]` with [Union-Find](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) replaces $O(n^2)$ pairwise GCD checks with near-linear clustering.
2. **Euler's Totient Tables & Modular Exponent Reduction**: Precomputing $\varphi(m)$ enables $O(1)$ lookup for Euler's theorem exponent reduction ($a^b \equiv a^{b \bmod \varphi(m)} \pmod m$) and cyclic-group analytics.
3. **Multiplicative Arithmetic Precomputation**: Computing Möbius $\mu(n)$, divisor counts $d(n)$, and divisor sums $\sigma(n)$ in one $O(n)$ pass for inclusion-exclusion and coprime-pair counting.
4. **Unified Startup Prime & Factor Metadata**: Initializing prime lists, primality flags, and factor lookups together in one deterministic linear pass.

## Euler Linear Sieve vs. Sieve of Eratosthenes

| Dimension | Euler Linear Sieve | [Sieve of Eratosthenes](https://algo.codefather.cn/en/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) |
| --- | --- | --- |
| Theoretical Time | Strict $O(n)$ | $O(n \log \log n)$ |
| Redundant Marks | Zero (strictly 1 per composite) | Multiple (e.g., `12` twice, `30` thrice) |
| Memory Footprint | Needs mark array + `primes[]` list | Compact byte array or 1-bit odd bitset |
| CPU Cache Locality | Lower (random `i * p` jumps) | Higher (strided `j += p`, L1 segmented blocks) |
| Built-in SPF / $\varphi(n)$ | Native in the same $O(n)$ pass | Awkward to track coprime vs. repeated factor |

**Rule of thumb**: Pick a segmented odd-bitset Eratosthenes sieve if you only want raw primes up to $10^8$ or over a huge interval $[L, R]$; pick **Euler Linear Sieve** whenever you need `spf[]` for $O(\log x)$ factorization, $\varphi(n)$, $\mu(n)$, or a strict $O(n)$ guarantee.

## Build Classic Euler Sieve, Then Upgrade to SPF and Totient Sieve

Let's write both implementations across 6 languages.

### 1. Start With the Classic Euler Linear Sieve

Always mark `isComp[i * p] = 1` **before** checking `if (i % p === 0) break;`—putting `break` first would skip prime-power multiples such as `2×2 = 4` and `4×2 = 8`!

#### 💻 Classic Euler Linear Sieve (With Exact-Once Check)

<details open>
<summary><b>Python</b></summary>

```python
def euler_sieve(n: int) -> list[int]:
    if n < 2:
        return []
    is_comp = bytearray(n + 1)
    primes: list[int] = []
    for i in range(2, n + 1):
        if not is_comp[i]:
            primes.append(i)
        for p in primes:
            if i * p > n:
                break
            is_comp[i * p] = 1
            if i % p == 0:
                break
    return primes


if __name__ == "__main__":
    assert euler_sieve(20) == [2, 3, 5, 7, 11, 13, 17, 19]
    assert len(euler_sieve(1000)) == 168
    print("OK:", euler_sieve(20))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function eulerSieve(n) {
  if (n < 2) return { primes: [], markCount: 0 };
  const isComposite = new Uint8Array(n + 1);
  const primes = [];
  let markCount = 0;

  for (let i = 2; i <= n; i++) {
    if (isComposite[i] === 0) {
      primes.push(i);
    }
    for (let j = 0; j < primes.length; j++) {
      const p = primes[j];
      if (i * p > n) break;
      isComposite[i * p] = 1;
      markCount++;
      // 核心铁律：i 已被 p 整除，后续更大质数不再是最小质因子，立刻跳出
      if (i % p === 0) break;
    }
  }
  return { primes, markCount };
}

const r20 = eulerSieve(20);
const r1000 = eulerSieve(1000);
const compositesIn1000 = 1000 - 1 - r1000.primes.length; // 排除 1 与全部质数
console.log("20 以内质数:", r20.primes);
console.log("1000 以内质数:", r1000.primes.length, "合数:", compositesIn1000, "实际标记次数:", r1000.markCount);
const ok =
  r20.primes.join(",") === "2,3,5,7,11,13,17,19" &&
  r1000.primes.length === 168 &&
  r1000.markCount === compositesIn1000;
console.log(ok ? "✅ 欧拉线性筛零重复标记自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function eulerSieve(n: number): number[] {
  if (n < 2) return [];
  const isComposite = new Uint8Array(n + 1);
  const primes: number[] = [];

  for (let i = 2; i <= n; i++) {
    if (isComposite[i] === 0) primes.push(i);
    for (let j = 0; j < primes.length; j++) {
      const p = primes[j];
      if (i * p > n) break;
      isComposite[i * p] = 1;
      if (i % p === 0) break;
    }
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

public class EulerSieve {
    public static List<Integer> eulerSieve(int n) {
        List<Integer> primes = new ArrayList<>();
        if (n < 2) return primes;
        boolean[] isComp = new boolean[n + 1];
        for (int i = 2; i <= n; i++) {
            if (!isComp[i]) primes.add(i);
            for (int p : primes) {
                if (p > n / i) break; // 防 32 位 int 溢出
                isComp[i * p] = true;
                if (i % p == 0) break;
            }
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

std::vector<int> eulerSieve(int n) {
    if (n < 2) return {};
    std::vector<uint8_t> isComp(n + 1, 0);
    std::vector<int> primes;
    for (int i = 2; i <= n; ++i) {
        if (!isComp[i]) primes.push_back(i);
        for (int p : primes) {
            if (p > n / i) break;
            isComp[i * p] = 1;
            if (i % p == 0) break;
        }
    }
    return primes;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

func EulerSieve(n int) []int {
	if n < 2 {
		return nil
	}
	isComp := make([]bool, n+1)
	primes := make([]int, 0)
	for i := 2; i <= n; i++ {
		if !isComp[i] {
			primes = append(primes, i)
		}
		for _, p := range primes {
			if p > n/i {
				break
			}
			isComp[i*p] = true
			if i%p == 0 {
				break
			}
		}
	}
	return primes
}
```

</details>


### 2. Upgrade to SPF, Euler's Totient, and O(log x) Factorization

Piggybacking `spf[]` and `phi[]` on the exact same loop unlocks instant totient lookups and $O(\log x)$ factorization:

#### 💻 Linear Sieve for SPF, Euler's Totient & O(log x) Factorization

<details open>
<summary><b>Python</b></summary>

```python
def linear_sieve_spf_phi(n: int) -> tuple[list[int], list[int], list[int]]:
    spf = [0] * (n + 1)
    phi = [0] * (n + 1)
    primes: list[int] = []
    if n >= 1:
        phi[1] = 1

    for i in range(2, n + 1):
        if spf[i] == 0:
            spf[i] = i
            phi[i] = i - 1
            primes.append(i)
        for p in primes:
            nxt = i * p
            if nxt > n:
                break
            spf[nxt] = p
            if i % p == 0:
                phi[nxt] = phi[i] * p
                break
            phi[nxt] = phi[i] * (p - 1)
    return primes, spf, phi


def factorize(x: int, spf: list[int]) -> list[int]:
    factors: list[int] = []
    while x > 1:
        p = spf[x]
        factors.append(p)
        x //= p
    return factors


if __name__ == "__main__":
    _, spf, phi = linear_sieve_spf_phi(100)
    assert factorize(60, spf) == [2, 2, 3, 5]
    assert phi[12] == 4 and phi[36] == 12 and phi[97] == 96
    print("OK:", factorize(60, spf), phi[36])
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 一趟 O(n) 同步构建：质数表 primes、最小质因子 spf[]、欧拉函数 phi[]
function linearSieveSpfPhi(n) {
  const spf = new Int32Array(n + 1);
  const phi = new Int32Array(n + 1);
  const primes = [];
  if (n >= 1) phi[1] = 1;

  for (let i = 2; i <= n; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      phi[i] = i - 1;
      primes.push(i);
    }
    for (let j = 0; j < primes.length; j++) {
      const p = primes[j];
      const next = i * p;
      if (next > n) break;
      spf[next] = p;
      if (i % p === 0) {
        // p 已是 i 的质因子，不引入新质因子
        phi[next] = phi[i] * p;
        break;
      } else {
        // i 与 p 互质，直接套用积性函数性质
        phi[next] = phi[i] * (p - 1);
      }
    }
  }
  return { primes, spf, phi };
}

// 借助 spf 表在 O(log x) 内完成质因数分解
function factorize(x, spf) {
  const factors = [];
  while (x > 1) {
    const p = spf[x];
    factors.push(p);
    x = Math.floor(x / p);
  }
  return factors;
}

const { spf, phi } = linearSieveSpfPhi(100);
const f60 = factorize(60, spf);
const f84 = factorize(84, spf);
console.log("60 质因数分解:", f60, "| 84 质因数分解:", f84);
console.log("phi(12) =", phi[12], "| phi(36) =", phi[36], "| phi(97) =", phi[97]);
const ok =
  f60.join("*") === "2*2*3*5" &&
  f84.join("*") === "2*2*3*7" &&
  phi[1] === 1 &&
  phi[12] === 4 &&
  phi[36] === 12 &&
  phi[97] === 96;
console.log(ok ? "✅ SPF 极速分解与欧拉函数线性筛自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface LinearSieveResult {
  primes: number[];
  spf: Int32Array;
  phi: Int32Array;
}

export function linearSieveSpfPhi(n: number): LinearSieveResult {
  const spf = new Int32Array(n + 1);
  const phi = new Int32Array(n + 1);
  const primes: number[] = [];
  if (n >= 1) phi[1] = 1;

  for (let i = 2; i <= n; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      phi[i] = i - 1;
      primes.push(i);
    }
    for (let j = 0; j < primes.length; j++) {
      const p = primes[j];
      const next = i * p;
      if (next > n) break;
      spf[next] = p;
      if (i % p === 0) {
        phi[next] = phi[i] * p;
        break;
      }
      phi[next] = phi[i] * (p - 1);
    }
  }
  return { primes, spf, phi };
}

export function factorize(x: number, spf: Int32Array): number[] {
  const factors: number[] = [];
  while (x > 1) {
    const p = spf[x];
    factors.push(p);
    x = Math.floor(x / p);
  }
  return factors;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class LinearSieveSpfPhi {
    public final int[] spf;
    public final int[] phi;
    public final List<Integer> primes = new ArrayList<>();

    public LinearSieveSpfPhi(int n) {
        spf = new int[n + 1];
        phi = new int[n + 1];
        if (n >= 1) phi[1] = 1;
        for (int i = 2; i <= n; i++) {
            if (spf[i] == 0) {
                spf[i] = i;
                phi[i] = i - 1;
                primes.add(i);
            }
            for (int p : primes) {
                if (p > n / i) break;
                int next = i * p;
                spf[next] = p;
                if (i % p == 0) {
                    phi[next] = phi[i] * p;
                    break;
                }
                phi[next] = phi[i] * (p - 1);
            }
        }
    }

    public List<Integer> factorize(int x) {
        List<Integer> res = new ArrayList<>();
        while (x > 1) {
            int p = spf[x];
            res.add(p);
            x /= p;
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

struct LinearSieve {
    std::vector<int> primes, spf, phi;

    explicit LinearSieve(int n) : spf(n + 1, 0), phi(n + 1, 0) {
        if (n >= 1) phi[1] = 1;
        for (int i = 2; i <= n; ++i) {
            if (spf[i] == 0) {
                spf[i] = i;
                phi[i] = i - 1;
                primes.push_back(i);
            }
            for (int p : primes) {
                if (p > n / i) break;
                int nxt = i * p;
                spf[nxt] = p;
                if (i % p == 0) {
                    phi[nxt] = phi[i] * p;
                    break;
                }
                phi[nxt] = phi[i] * (p - 1);
            }
        }
    }

    std::vector<int> factorize(int x) const {
        std::vector<int> res;
        while (x > 1) {
            int p = spf[x];
            res.push_back(p);
            x /= p;
        }
        return res;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

type LinearSieveTables struct {
	Primes []int
	Spf    []int
	Phi    []int
}

func BuildLinearSieve(n int) *LinearSieveTables {
	spf := make([]int, n+1)
	phi := make([]int, n+1)
	primes := make([]int, 0)
	if n >= 1 {
		phi[1] = 1
	}
	for i := 2; i <= n; i++ {
		if spf[i] == 0 {
			spf[i] = i
			phi[i] = i - 1
			primes = append(primes, i)
		}
		for _, p := range primes {
			if p > n/i {
				break
			}
			nxt := i * p
			spf[nxt] = p
			if i%p == 0 {
				phi[nxt] = phi[i] * p
				break
			}
			phi[nxt] = phi[i] * (p - 1)
		}
	}
	return &LinearSieveTables{Primes: primes, Spf: spf, Phi: phi}
}

func (t *LinearSieveTables) Factorize(x int) []int {
	var factors []int
	for x > 1 {
		p := t.Spf[x]
		factors = append(factors, p)
		x /= p
	}
	return factors
}
```

</details>


## Variants and Algorithmic Combinations

- **Linear Möbius Sieve $\mu(n)$**: Set `mu[p] = -1`, `mu[i*p] = -mu[i]` when `i % p != 0`, and `mu[i*p] = 0` right before breaking when `i % p == 0`.
- **SPF + [Union-Find](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**: Factor each array value in $O(\log V)$ via `spf` and union it with its prime factors to solve LC 952 and LC 1998 cleanly.
- **Linear Batch [Modular Inverse](https://algo.codefather.cn/en/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**: Another staple $O(n)$ number-theory precomputation.

## What to Learn Next

1. Re-compare against [Sieve of Eratosthenes](https://algo.codefather.cn/en/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) so the cache-locality vs. strict-linear trade-off is crystal clear.
2. Advance to [Modular Inverse](https://algo.codefather.cn/en/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and review [Union-Find](https://algo.codefather.cn/en/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for SPF graph connectivity.
3. Practice with LC 204, LC 2521, and the SPF + Union-Find classics LC 952 and LC 1998 below.

## Curated LeetCode Practice

- [#204 Count Primes](https://leetcode.com/problems/count-primes/) (Medium)
- [#2521 Distinct Prime Factors of Product of Array](https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/) (Medium)
- [#952 Largest Component Size by Common Factor](https://leetcode.com/problems/largest-component-size-by-common-factor/) (Hard)
- [#1998 GCD Sort of an Array](https://leetcode.com/problems/gcd-sort-of-an-array/) (Hard)

## Frequently Asked Questions

**Q: What is the cleanest one-sentence intuition to remember if (i % p == 0) break?**

Once p divides i, p is already a factor of i * p' for any larger prime p' > p, so p' is not the smallest prime factor of i * p'—mark i * p first, then break immediately.

**Q: Is Euler Linear Sieve truly strict O(n) with zero hidden log factors?**

Yes—strictly O(n) with zero log factor. The outer loop runs n - 1 steps, and every inner-loop step marks a unique composite for the first and only time, bounding total operations under 2n.

**Q: Why does phi[i * p] multiply by p when i % p == 0, versus (p - 1) when i % p != 0?**

From φ(x) = x * Π(1 - 1/q) over distinct prime factors q: if p already divides i, no new prime factor is added so φ scales purely by p; if p does not divide i, scaling by p * (1 - 1/p) = (p - 1) accounts for the new prime factor.

**Q: When should I build an SPF linear sieve vs. using direct O(√x) trial division for factorization?**

Check max value V vs. query count Q. If V <= 10^6 and you factor thousands of numbers, O(V) SPF precomputation + O(Q log V) queries flies. For only a few numbers or values > 10^7, O(√x) trial division avoids huge memory.

**Q: Can Euler Linear Sieve be adapted into a segmented sieve for [10^12, 10^12 + 10^5] like Eratosthenes?**

Not practically—Euler Sieve depends on iterating every quotient i = x / p consecutively, whereas quotients for [10^12, 10^12 + 10^5] are scattered across lower ranges. Use a Segmented Sieve of Eratosthenes for large-offset intervals.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
