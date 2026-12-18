# Euclidean GCD (欧几里得算法（GCD）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The Euclidean Algorithm computes the Greatest Common Divisor (GCD) of two integers in $O(\log \min(a, b))$ time and $O(1)$ space by repeatedly replacing the larger number with its remainder modulo the smaller number, directly unlocking Least Common Multiple (LCM) and the Extended Euclidean Algorithm.

Its strength is extreme logarithmic speed without expensive prime factorization—even 64-bit integers near $10^{18}$ finish in under 90 remainder steps. Key habits are dividing before multiplying in LCM to avoid overflow and taking absolute values for negative inputs.

In production systems, Euclidean GCD and Extended GCD power RSA key generation, audio/video sample-rate ratios, periodic job alignment, and in-place cyclic array rotation. The #1 beginner intuition is remainder invariance: taking a remainder never changes the set of common divisors, shrinking the numbers until one hits zero.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Number Theory | `O(log min(a,b))` | `O(1)` | `O(log min(a,b))` |

![Euclidean GCD Whiteboard Diagram](../../../../assets/whiteboard/gcd-en.jpg)

## Understanding Euclidean GCD by Tiling a Floor

Imagine tiling a rectangular storage room that is 48 dm long and 18 dm wide using identical square tiles—no cutting allowed—and you want the **largest possible tile size**.

Testing every candidate integer downward from 18 works for small rooms, yet blows up immediately on billion-scale inputs. Over 2,000 years ago, Euclid turned this problem into a crisp geometric reduction.

Start by laying as many 18×18 square tiles as fit inside the 48×18 rectangle. Two 18×18 squares fit cleanly, leaving a 18×12 leftover strip on the right. Any square tile that covers the original 48×18 room seamlessly must also tile those two 18×18 squares—and therefore must tile the leftover 18×12 strip! Conversely, any tile covering 18×12 and 18×18 covers the full 48×18 floor.

So the problem immediately shrinks to tiling 18×12. Laying one 12×12 square leaves 12×6; laying two 6×6 squares covers 12×6 with zero remainder! That exact side length `6` is the **Greatest Common Divisor (GCD)** of 48 and 18.

Algebraically, write $a = q \cdot b + r$ with $r = a \bmod b$. Any divisor $d$ of both $a$ and $b$ also divides $r = a - qb$, and any divisor $d$ of both $b$ and $r$ divides $a = qb + r$. Because both pairs share the exact same set of common divisors, their greatest common divisor is invariant:

$$\gcd(a, b) = \gcd(b, a \bmod b)$$

**Replacing the larger number with the remainder never alters the common divisors—repeat until one side reaches zero, and the surviving non-zero value is the GCD.**

## Hand Trace and the Fibonacci Worst Case

Let's trace `gcd(48, 18)` iteration by iteration:

![Step-by-step square tiling of a 48x18 floor visualizing remainder invariance gcd(a, b) = gcd(b, a % b)](../../../../assets/whiteboard/gcd-tiling-invariance-en.jpg)

| Step | Current `a` | Current `b` | Quotient `q = a / b` | Remainder `r = a % b` | Next Subproblem |
| --- | --- | --- | --- | --- | --- |
| 1 | `48` | `18` | `2` | `12` | `gcd(18, 12)` |
| 2 | `18` | `12` | `1` | `6` | `gcd(12, 6)` |
| 3 | `12` | `6` | `2` | `0` | `gcd(6, 0)` |
| Done | `6` | `0` | Loop ends | Base case hit | Return `6` |

What if the caller passes the smaller value first, like `gcd(18, 48)`? No manual swap is needed: the first step computes `18 % 48 = 18`, automatically flipping the pair to `gcd(48, 18)` in one cheap step.

Why does Euclidean GCD always finish in $O(\log \min(a, b))$ time? Check the **two-step halving invariant** when $a \ge b$. If $b \le a / 2$, then $a \bmod b < b \le a / 2$. If $b > a / 2$, then $a \bmod b = a - b < a / 2$. Either way, a single remainder cuts the larger argument by more than half, so every two iterations shrink both numbers by at least a factor of 2.

By **Lamé's Theorem**, the absolute worst-case inputs are consecutive Fibonacci numbers such as `gcd(89, 55)`, where every quotient equals `1`. Yet even near the 64-bit limit ($10^{18}$), Fibonacci numbers surpass $2^{63}$ around index 92, guaranteeing fewer than 90 iterations!

From GCD you also get the **Least Common Multiple (LCM)** immediately—just remember to **divide before multiplying** so `a * b` never overflows fixed-width integers:

$$\text{lcm}(a, b) = \frac{a}{\gcd(a, b)} \times b$$

| Algorithm / Operation | Time Complexity | Space Complexity | Engineering Notes |
| --- | --- | --- | --- |
| Iterative Euclidean GCD | $O(\log \min(a, b))$ | $O(1)$ | Default choice for interviews and production |
| Recursive Euclidean GCD | $O(\log \min(a, b))$ | $O(\log \min(a, b))$ | Clean 3-line version using call stack |
| Overflow-Safe LCM | $O(\log \min(a, b))$ | $O(1)$ | Guard `a == 0 || b == 0` to return `0` |
| Extended GCD (`exgcd`) | $O(\log \min(a, b))$ | $O(\log \min(a, b))$ | Solves `ax + by = gcd(a, b)` simultaneously |

## Bezout's Identity and the Extended Euclidean Algorithm

Computing the divisor alone is only half the story. **Bézout's Identity** states that for any integers $a, b$ not both zero, there always exist integers $x, y$ satisfying:

![Extended GCD recursive descent and upward back-substitution yielding 48*(-1) + 18*3 = 6](../../../../assets/whiteboard/gcd-exgcd-backtrack-en.jpg)

$$a \cdot x + b \cdot y = \gcd(a, b)$$

Consequently, the linear Diophantine equation $ax + by = c$ has integer solutions if and only if $\gcd(a, b) \mid c$ (the exact mathematical backbone of LeetCode 365 Water and Jug Problem).

The **Extended Euclidean Algorithm (`exgcd`)** finds $(g, x, y)$ by walking back up the Euclidean recursion. At the base case `b == 0`, $a \cdot 1 + 0 \cdot 0 = a$, so we return $(a, 1, 0)$. On unwind, the child call `exgcd(b, a % b)` returns $(g, x_1, y_1)$ satisfying:

$$b \cdot x_1 + (a \bmod b) \cdot y_1 = g$$

Substituting $a \bmod b = a - \lfloor a / b \rfloor \cdot b$ and grouping by $a$ and $b$ yields:

$$a \cdot y_1 + b \cdot \left(x_1 - \left\lfloor \frac{a}{b} \right\rfloor y_1\right) = g$$

Thus $x = y_1$ and $y = x_1 - \lfloor a / b \rfloor \cdot y_1$. Tracing `exgcd(48, 18)` bottom-up:

| Unwind Level | `(a, b)` | `q = floor(a / b)` | Child `(x1, y1)` | Updated `(x, y)` | Verification |
| --- | --- | --- | --- | --- | --- |
| Base | `(6, 0)` | — | Base return | `(1, 0)` | `6 * 1 + 0 * 0 = 6` |
| Step 1 | `(12, 6)` | `2` | `(1, 0)` | `x = 0, y = 1 - 2*0 = 1` | `12 * 0 + 6 * 1 = 6` |
| Step 2 | `(18, 12)` | `1` | `(0, 1)` | `x = 1, y = 0 - 1*1 = -1` | `18 * 1 + 12 * (-1) = 6` |
| Root | `(48, 18)` | `2` | `(1, -1)` | `x = -1, y = 1 - 2*(-1) = 3` | `48 * (-1) + 18 * 3 = 6` |

Indeed, `48 * (-1) + 18 * 3 = 6`! This exact recurrence powers [Modular Inverse](https://algo.codefather.cn/en/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and RSA private keys.

## Four Production Engineering Use Cases

1. **RSA Cryptography Key Generation**: TLS/SSH key generators verify coprimality $\gcd(e, \varphi(N)) = 1$ and solve $e \cdot d + \varphi(N) \cdot k = 1$ with `exgcd` to derive the secret decryption exponent $d$.
2. **Audio/Video Sample-Rate Ratios & Cron Alignment**: Resampling audio from 44.1 kHz to 48 kHz divides by $\gcd(44100, 48000) = 300$ to get the exact integer ratio `147 : 160`, preventing floating-point drift; backend schedulers use `lcm` to predict when staggered cron jobs collide.
3. **Aspect Ratios & Exact Rational Math**: Media tools reduce `3840 × 2160` by $\gcd = 240$ straight to `16 : 9`, while financial and CAD engines simplify exact rational fractions after every operation to stop numerator/denominator blowup.
4. **In-Place Cyclic Rotation & Hash Probing**: Rotating an $n$-element array by $k$ slots in $O(1)$ space decomposes indices into exactly $\gcd(n, k)$ disjoint cycles (LeetCode 189). Likewise, double hashing in an [Open-Addressing Hash Table](https://algo.codefather.cn/en/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) requires $\gcd(\text{step}, m) = 1$ so every slot is reachable.

## Euclidean GCD vs. Brute Force and Stein's Binary GCD

| Method | Core Operation | Worst-Case Time | When to Choose |
| --- | --- | --- | --- |
| Brute-Force Scan | Trial-divide from `min(a, b)` down | $O(\min(a, b))$ | Teaching contrast only; times out past $10^7$ |
| Subtraction-Only | Repeatedly replace `a` with `a - b` | $O(\max(a, b))$ | Degrades to $10^9$ steps on `gcd(10^9, 1)` |
| Modulo Euclidean | Repeated `gcd(b, a % b)` | $O(\log \min(a, b))$ | Cleanest and fastest general-purpose choice |
| Stein's Binary GCD | Bit shifts and subtraction only | $O(\log \min(a, b))$ | Avoids hardware division in big-int libraries (GMP) |

Modulo Euclidean collapses repeated subtractions into one remainder. When working with multi-thousand-bit big integers where division is costly, **Stein's Binary GCD** replaces division with right shifts from [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Iterative GCD and Upgrade to Extended GCD

Let's build both layers cleanly so you can run and edit them across 6 languages.

### 1. Start With Iterative GCD and Overflow-Safe LCM

Take absolute values up front so negative inputs behave identically across languages, divide before multiplying in `lcm`, and guard `0` inputs cleanly.

#### 💻 Iterative Euclidean GCD & Overflow-Safe LCM

<details open>
<summary><b>Python</b></summary>

```python
def gcd(a: int, b: int) -> int:
    a, b = abs(a), abs(b)
    while b != 0:
        a, b = b, a % b
    return a


def lcm(a: int, b: int) -> int:
    if a == 0 or b == 0:
        return 0
    return abs((a // gcd(a, b)) * b)


def gcd_array(nums: list[int]) -> int:
    g = 0
    for x in nums:
        g = gcd(g, x)
        if g == 1:
            return 1
    return g


if __name__ == "__main__":
    assert gcd(48, 18) == 6
    assert gcd(89, 55) == 1
    assert lcm(48, 18) == 144
    assert gcd_array([-24, 36, 60]) == 12
    print("OK:", gcd(48, 18), lcm(48, 18))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  // 先除后乘，防止 a * b 中间溢出
  return Math.abs((a / gcd(a, b)) * b);
}

function gcdArray(nums) {
  let g = 0;
  for (const x of nums) {
    g = gcd(g, x);
    if (g === 1) return 1; // 剪枝：公约数已降到 1
  }
  return g;
}

console.log("gcd(48, 18) =", gcd(48, 18));
console.log("lcm(48, 18) =", lcm(48, 18));
console.log("gcd([-24, 36, 60]) =", gcdArray([-24, 36, 60]));
const ok =
  gcd(48, 18) === 6 &&
  gcd(18, 48) === 6 &&
  gcd(89, 55) === 1 &&
  gcd(0, 7) === 7 &&
  lcm(48, 18) === 144 &&
  lcm(0, 5) === 0 &&
  gcdArray([-24, 36, 60]) === 12;
console.log(ok ? "✅ 迭代 GCD 与防溢出 LCM 全部自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

export function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs((a / gcd(a, b)) * b);
}

export function gcdArray(nums: number[]): number {
  let g = 0;
  for (const x of nums) {
    g = gcd(g, x);
    if (g === 1) return 1;
  }
  return g;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class EuclideanGcd {
    public static long gcd(long a, long b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    public static long lcm(long a, long b) {
        if (a == 0 || b == 0) return 0;
        return Math.abs((a / gcd(a, b)) * b);
    }

    public static long gcdArray(long[] nums) {
        long g = 0;
        for (long x : nums) {
            g = gcd(g, x);
            if (g == 1) return 1;
        }
        return g;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cmath>
#include <cstdlib>
#include <vector>

long long gcd(long long a, long long b) {
    a = std::llabs(a);
    b = std::llabs(b);
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

long long lcm(long long a, long long b) {
    if (a == 0 || b == 0) return 0;
    return std::llabs((a / gcd(a, b)) * b);
}

long long gcdArray(const std::vector<long long>& nums) {
    long long g = 0;
    for (long long x : nums) {
        g = gcd(g, x);
        if (g == 1) return 1;
    }
    return g;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

func abs64(x int64) int64 {
	if x < 0 {
		return -x
	}
	return x
}

func Gcd(a, b int64) int64 {
	a, b = abs64(a), abs64(b)
	for b != 0 {
		a, b = b, a%b
	}
	return a
}

func Lcm(a, b int64) int64 {
	if a == 0 || b == 0 {
		return 0
	}
	return abs64((a / Gcd(a, b)) * b)
}

func GcdSlice(nums []int64) int64 {
	var g int64
	for _, x := range nums {
		g = Gcd(g, x)
		if g == 1 {
			return 1
		}
	}
	return g
}
```

</details>


### 2. Upgrade to Extended Euclidean Algorithm and Linear Diophantine Solver

Adding two lines on recursive unwind computes Bézout coefficients $(x, y)$ alongside `g`, and scaling by `c / g` solves any feasible linear Diophantine equation $ax + by = c$.

#### 💻 Extended GCD (exgcd) & Linear Diophantine Solver

<details open>
<summary><b>Python</b></summary>

```python
def exgcd(a: int, b: int) -> tuple[int, int, int]:
    """Return (g, x, y) such that a * x + b * y == g == gcd(a, b)."""
    if b == 0:
        return a, 1, 0
    g, x1, y1 = exgcd(b, a % b)
    return g, y1, x1 - (a // b) * y1


def solve_diophantine(a: int, b: int, c: int) -> tuple[int, int] | None:
    g, x0, y0 = exgcd(a, b)
    if c % g != 0:
        return None
    scale = c // g
    step_x, step_y = b // g, a // g
    x, y = x0 * scale, y0 * scale
    k = x // step_x
    x -= k * step_x
    y += k * step_y
    return x, y


if __name__ == "__main__":
    g, x, y = exgcd(48, 18)
    assert g == 6 and 48 * x + 18 * y == 6
    sol = solve_diophantine(48, 18, 12)
    assert sol is not None and 48 * sol[0] + 18 * sol[1] == 12
    assert solve_diophantine(48, 18, 10) is None
    print("OK:", (g, x, y), sol)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 返回 [g, x, y]，满足 a * x + b * y === g === gcd(a, b)（a, b >= 0）
function exgcd(a, b) {
  if (b === 0) return [a, 1, 0];
  const [g, x1, y1] = exgcd(b, a % b);
  const x = y1;
  const y = x1 - Math.floor(a / b) * y1;
  return [g, x, y];
}

// 求解 ax + by = c（a, b > 0），若无整数解返回 null，否则返回最小非负 x 对应的 [x, y]
function solveDiophantine(a, b, c) {
  const [g, x0, y0] = exgcd(a, b);
  if (c % g !== 0) return null;
  const scale = c / g;
  const stepX = b / g;
  const stepY = a / g;
  let x = x0 * scale;
  let y = y0 * scale;
  // 把 x 调整到最小非负整数
  const shift = Math.floor(x / stepX);
  x -= shift * stepX;
  y += shift * stepY;
  if (x < 0) {
    x += stepX;
    y -= stepY;
  }
  return [x, y];
}

const [g, x, y] = exgcd(48, 18);
console.log("exgcd(48, 18) -> g =", g, "x =", x, "y =", y, "| 验算:", 48 * x + 18 * y);
const sol = solveDiophantine(48, 18, 12);
const noSol = solveDiophantine(48, 18, 10);
console.log("48x + 18y = 12 最小非负 x 解:", sol, "| 48x + 18y = 10:", noSol);
const ok =
  g === 6 &&
  48 * x + 18 * y === 6 &&
  sol !== null &&
  sol[0] >= 0 &&
  48 * sol[0] + 18 * sol[1] === 12 &&
  noSol === null;
console.log(ok ? "✅ 扩展欧几里得与不定方程自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function exgcd(a: number, b: number): [number, number, number] {
  if (b === 0) return [a, 1, 0];
  const [g, x1, y1] = exgcd(b, a % b);
  const x = y1;
  const y = x1 - Math.floor(a / b) * y1;
  return [g, x, y];
}

export function solveDiophantine(a: number, b: number, c: number): [number, number] | null {
  const [g, x0, y0] = exgcd(a, b);
  if (c % g !== 0) return null;
  const scale = c / g;
  const stepX = b / g;
  const stepY = a / g;
  let x = x0 * scale;
  let y = y0 * scale;
  const shift = Math.floor(x / stepX);
  x -= shift * stepX;
  y += shift * stepY;
  if (x < 0) {
    x += stepX;
    y -= stepY;
  }
  return [x, y];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class ExtendedGcd {
    // 返回 long[]{g, x, y}，满足 a * x + b * y == g
    public static long[] exgcd(long a, long b) {
        if (b == 0) return new long[]{a, 1, 0};
        long[] sub = exgcd(b, a % b);
        long g = sub[0], x1 = sub[1], y1 = sub[2];
        long x = y1;
        long y = x1 - (a / b) * y1;
        return new long[]{g, x, y};
    }

    public static long[] solveDiophantine(long a, long b, long c) {
        long[] res = exgcd(a, b);
        long g = res[0];
        if (c % g != 0) return null;
        long scale = c / g;
        long stepX = b / g, stepY = a / g;
        long x = res[1] * scale, y = res[2] * scale;
        long shift = Math.floorDiv(x, stepX);
        x -= shift * stepX;
        y += shift * stepY;
        return new long[]{x, y};
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <optional>
#include <tuple>

std::tuple<long long, long long, long long> exgcd(long long a, long long b) {
    if (b == 0) return {a, 1, 0};
    auto [g, x1, y1] = exgcd(b, a % b);
    return {g, y1, x1 - (a / b) * y1};
}

std::optional<std::pair<long long, long long>> solveDiophantine(
    long long a, long long b, long long c
) {
    auto [g, x0, y0] = exgcd(a, b);
    if (c % g != 0) return std::nullopt;
    long long scale = c / g;
    long long stepX = b / g, stepY = a / g;
    long long x = x0 * scale, y = y0 * scale;
    long long rem = ((x % stepX) + stepX) % stepX;
    long long shift = (x - rem) / stepX;
    return std::make_pair(rem, y + shift * stepY);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

func Exgcd(a, b int64) (int64, int64, int64) {
	if b == 0 {
		return a, 1, 0
	}
	g, x1, y1 := Exgcd(b, a%b)
	return g, y1, x1 - (a/b)*y1
}

func SolveDiophantine(a, b, c int64) (int64, int64, bool) {
	g, x0, y0 := Exgcd(a, b)
	if c%g != 0 {
		return 0, 0, false
	}
	scale := c / g
	stepX, stepY := b/g, a/g
	x, y := x0*scale, y0*scale
	rem := ((x % stepX) + stepX) % stepX
	shift := (x - rem) / stepX
	return rem, y + shift*stepY, true
}
```

</details>


## Variants and Algorithmic Extensions

- **Array GCD with Early Exit**: Fold left across elements and break immediately whenever `g === 1`.
- **Range GCD Queries**: Because `gcd(x, x) = x` is idempotent, static range GCD queries run in strict $O(1)$ with a [Sparse Table](https://algo.codefather.cn/en/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), while dynamic updates use a [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) in $O(\log n)$.
- **Chinese Remainder Theorem (CRT)**: Merges systems of modular congruences by invoking `exgcd` pairwise.

## What to Learn Next

1. Jump straight to [Modular Inverse](https://algo.codefather.cn/en/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to watch `exgcd` solve modular division and RSA private keys.
2. Round out your number-theory toolkit with [Binary Exponentiation](https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Sieve of Eratosthenes](https://algo.codefather.cn/en/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice cyclic `gcd(n, k)` structure in [Rotate Array](https://algo.codefather.cn/en/problems/189-rotate-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), plus LC 1071 and LC 365 linked below.

## Curated LeetCode Practice

- [#1071 Greatest Common Divisor of Strings](https://leetcode.com/problems/greatest-common-divisor-of-strings/) (Easy)
- [#1979 Find Greatest Common Divisor of Array](https://leetcode.com/problems/find-greatest-common-divisor-of-array/) (Easy)
- [#365 Water and Jug Problem](https://leetcode.com/problems/water-and-jug-problem/) (Medium)
- [#914 X of a Kind in a Deck of Cards](https://leetcode.com/problems/x-of-a-kind-in-a-deck-of-cards/) (Easy)
- [#1250 Check If It Is a Good Array](https://leetcode.com/problems/check-if-it-is-a-good-array/) (Hard)

## Frequently Asked Questions

**Q: Why don't we need to swap a and b if a < b before running Euclidean GCD?**

When 0 < a < b, the first remainder a % b equals a itself, so the step (a, b) = (b, a % b) automatically swaps them into (b, a) in one cheap iteration.

**Q: How does modulo Euclidean GCD differ from subtraction-based GCD?**

Subtraction-only GCD shrinks one copy of b per step, degrading to O(max(a, b)) on skewed inputs like (10^9, 1). Modulo collapses all repeated subtractions into one remainder, guaranteeing O(log min(a, b)).

**Q: How do you compute the GCD and LCM of an entire array of numbers?**

Fold across the array iteratively since both GCD and LCM are associative. For array GCD you can exit early as soon as g == 1; for array LCM watch for rapid growth and use BigInt or prime-power factoring when values get huge.

**Q: How do you turn one Extended GCD solution (x0, y0) into all integer solutions or the smallest positive x?**

Given g = gcd(a, b) and one solution (x0, y0) to ax + by = c, all solutions are x = x0 + k*(b/g), y = y0 - k*(a/g). For the smallest non-negative x, let step = |b/g| and compute ((x0 % step) + step) % step.

**Q: When does Stein's Binary GCD beat standard modulo Euclidean GCD?**

For native 32-bit and 64-bit integers, standard modulo Euclidean is tiny and fast on modern CPUs. Stein's Binary GCD shines mainly in arbitrary-precision big-int libraries (like GMP) or tiny microcontrollers lacking hardware division.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
