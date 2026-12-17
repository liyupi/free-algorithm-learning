# Euler Linear Sieve (欧拉线性筛)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Euler Linear Sieve — Ensure every composite number is crossed out exactly once by its smallest prime factor for strict O(n). It runs in O(n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Number Theory | `O(n)` | `O(n)` | `O(n)` |

## Intuition First

**Euler Linear Sieve** is a foundational pillar of **Number Theory**. In plain English: Ensure every composite number is crossed out exactly once by its smallest prime factor for strict O(n).

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n)` | Core asymptotic runtime |
| Space | `O(n)` | Auxiliary buffers or recursion call stack |


## When to Reach for Euler Linear Sieve

Whenever a problem mentions cues like 欧拉线性筛, Euler Linear Sieve, eulerSieve, 线性筛, or your brute-force draft risks Time Limit Exceeded, check whether **Euler Linear Sieve** eliminates the bottleneck.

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
