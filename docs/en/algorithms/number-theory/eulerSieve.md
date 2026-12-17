# Euler Linear Sieve (欧拉线性筛)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Euler Linear Sieve — Ensure every composite number is crossed out exactly once by its smallest prime factor for strict O(n). It runs in O(n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Number Theory | `O(n)` | `O(n)` | `O(n)` |

## The Small Waste Left Inside Eratosthenes

If you watched the Sieve of Eratosthenes carefully, you noticed duplicate work: `12` gets crossed out by `2` and again by `3`, while `30` gets hit by `2`, `3`, and `5`. At tens of millions, those repeated writes keep Eratosthenes at $O(n \log \log n)$.

## Every Composite Hit Once by Its Smallest Prime Factor

Euler's Linear Sieve fixes that redundancy with one strict invariant: **every composite number is marked exactly once, using its smallest prime factor.**

Alongside `isComposite`, maintain a growing list `primes` of discovered primes. Loop `i` from `2` to `n`:
1. If `i` is unmarked, append `i` to `primes`.
2. Regardless of whether `i` is prime or composite, iterate over each `p` in `primes` while `p <= n / i`, mark `i * p` as composite, and then immediately check `if (i % p == 0) break`.

Why stop at `i % p == 0`? Because `i` already contains factor `p` (`i = p * k`). Continuing to the next larger prime `q` would mark `i * q = p * (k * q)` using `q`, even though its true smallest prime factor is `p`. Breaking early guarantees that `p * (k * q)` waits until the outer loop reaches `k * q`, where `p` marks it cleanly.

Every composite is touched once, delivering strict $O(n)$ time and $O(n)$ space.

## Zero-Duplicate Trace Up to n = 12

1. `i = 2` (prime): `primes = [2]`. Mark `4`. `2 % 2 == 0`, break.
2. `i = 3` (prime): `primes = [2, 3]`. Mark `6`, mark `9`. `3 % 3 == 0`, break.
3. `i = 4` (composite): mark `4 * 2 = 8`. `4 % 2 == 0`, break! Notice `4 * 3 = 12` is intentionally skipped.
4. `i = 5` (prime): `primes = [2, 3, 5]`. Mark `10`. Next `5 * 3 > 12`, stop.
5. `i = 6` (composite): mark `6 * 2 = 12` right here by its smallest prime factor `2`! `6 % 2 == 0`, break.
6. `i = 7` and `i = 11` join `primes`; no multiples remain within `12`.

All six composites (`4, 6, 8, 9, 10, 12`) were marked once and never duplicated.

## Best Uses and Pitfalls

Euler's Sieve shines in competitive programming and whenever you want to compute multiplicative functions (such as smallest prime factor or Euler's totient $\varphi(n)$) during the same $O(n)$ pass.

Avoid three classic bugs: always mark `i * p` *before* checking `if (i % p == 0) break`, never skip the inner loop when `i` is composite, and check `p <= n / i` to avoid integer overflow.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def euler_sieve(n: int) -> list[int]:
    is_composite = bytearray(n + 1)
    primes: list[int] = []
    for i in range(2, n + 1):
        if not is_composite[i]:
            primes.append(i)
        for p in primes:
            if i * p > n:
                break
            is_composite[i * p] = 1
            if i % p == 0:
                break
    return primes
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 欧拉线性筛：每个合数只会被其最小质因子筛掉一次，严格 O(n)
function eulerSieve(n) {
  const isComposite = new Uint8Array(n + 1);
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (!isComposite[i]) primes.push(i);
    for (const p of primes) {
      if (i * p > n) break;
      isComposite[i * p] = 1;
      if (i % p === 0) break; // 关键：保证每个合数仅由最小质因子筛除
    }
  }
  return primes;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function eulerSieve(n: number): number[] {
  const isComposite = new Uint8Array(n + 1);
  const primes: number[] = [];
  for (let i = 2; i <= n; i++) {
    if (!isComposite[i]) primes.push(i);
    for (const p of primes) {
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
import java.util.*;

public class EulerSieve {
    public static List<Integer> sieve(int n) {
        boolean[] comp = new boolean[n + 1];
        List<Integer> primes = new ArrayList<>();
        for (int i = 2; i <= n; i++) {
            if (!comp[i]) primes.add(i);
            for (int p : primes) {
                if ((long) i * p > n) break;
                comp[i * p] = true;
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
#include <vector>

std::vector<int> eulerSieve(int n) {
    std::vector<bool> comp(n + 1, false);
    std::vector<int> primes;
    for (int i = 2; i <= n; ++i) {
        if (!comp[i]) primes.push_back(i);
        for (int p : primes) {
            if (1LL * i * p > n) break;
            comp[i * p] = true;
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
	comp := make([]bool, n+1)
	var primes []int
	for i := 2; i <= n; i++ {
		if !comp[i] {
			primes = append(primes, i)
		}
		for _, p := range primes {
			if i*p > n {
				break
			}
			comp[i*p] = true
			if i%p == 0 {
				break
			}
		}
	}
	return primes
}
```

</details>

## Curated LeetCode Practice

- [#204 Count Primes](https://leetcode.com/problems/count-primes/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Euler Linear Sieve?**

Euler Linear Sieve operates in O(n) time and O(n) space.

**Q: What is the fastest way for beginners to master Euler Linear Sieve?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Euler Linear Sieve over alternatives?**

Ensure every composite number is crossed out exactly once by its smallest prime factor for strict O(n). Inside Number Theory workflows, reach for Euler Linear Sieve whenever you see 欧拉线性筛, Euler Linear Sieve, eulerSieve requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Euler Linear Sieve?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Euler Linear Sieve actually used in real-world software engineering?**

As a core building block of Number Theory, Euler Linear Sieve powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Euler Linear Sieve?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Number Theory, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
