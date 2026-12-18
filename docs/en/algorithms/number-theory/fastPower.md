# Binary Exponentiation (快速幂（二进制幂）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Exponentiation (Fast Power) decomposes an exponent into binary bits and repeatedly squares the base, slashing $O(n)$ repeated multiplication down to $O(\log n)$ time and $O(1)$ space—even $a^{10^{18}} \bmod m$ takes only ~60 multiplications.

Because it relies purely on associativity, the exact same square-and-multiply loop generalizes from modular integers and floating-point powers straight to matrices, jumping to the $10^{18}$-th Fibonacci number in $O(k^3 \log n)$. Production implementations must guard against `INT_MIN` negation overflow and intermediate product overflow before applying modulo.

In real systems, Binary Exponentiation drives RSA encryption and TLS signatures, Diffie-Hellman key exchange, Miller-Rabin primality testing, and large-step Markov transitions. The #1 beginner intuition is scanning the exponent's binary bits: square the base every step, and multiply into the answer whenever the current bit is 1.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Number Theory | `O(log n)` | `O(1)` | `O(log n)` |

![Binary Exponentiation Whiteboard Diagram](../../../../assets/whiteboard/fastPower-en.jpg)

## Understanding Binary Exponentiation by Doubling Powers

Suppose you need $3^{13} \bmod 1000$. Multiplying `3` by itself 13 times works fine for tiny exponents, yet collapses completely when an algorithm or cryptosystem asks for an exponent near $10^{18}$.

Instead of stepping one power at a time, double powers repeatedly: $3^1 = 3$, $3^2 = 9$, $3^4 = 81$, $3^8 = 6561$. Now look at the exponent `13` in binary: $(1101)_2 = 8 + 4 + 1$. Simply multiply together the power-of-two terms whose bit is `1` and skip the ones whose bit is `0`:

$$3^{13} = 3^{8 + 4 + 1} = 3^8 \times 3^4 \times 3^1 = 6561 \times 81 \times 3 = 1{,}594{,}323$$

That square-and-multiply pattern is **Binary Exponentiation (Fast Power)**. Because any positive integer $n$ has only $\lfloor \log_2 n \rfloor + 1$ binary bits, even $n = 10^{18}$ needs only ~60 loop iterations!

## Bit-by-Bit Trace and Logarithmic Complexity

Tracing `modPow(3, 13, 1000)` with `ans = 1`, `base = 3`, `exp = 13 (1101_2)`:

![Binary bits of 13 = (1101)_2 guiding repeated squaring and selective multiplication into ans](../../../../assets/whiteboard/fastPower-binary-bits-en.jpg)

| Round | `exp` (binary) | Low bit `exp & 1` | Multiply `ans`? | Updated `ans` | Squared `base = base² % 1000` | Next `exp >> 1` |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `13` (`1101`) | `1` | Yes (`* 3`) | `3` | `9` | `6` (`110`) |
| 2 | `6` (`110`) | `0` | Skip | `3` | `81` | `3` (`11`) |
| 3 | `3` (`11`) | `1` | Yes (`* 81`) | `243` | `561` | `1` (`1`) |
| 4 | `1` (`1`) | `1` | Yes (`* 561`) | `323` | `721` | `0` (stop) |

Notice the steady cadence: **every** round squares `base` and shifts `exp` right by 1 bit, while `ans` multiplies by `base` only when the lowest bit is `1`. Checking against $3^{13} = 1{,}594{,}323$: modulo 1000 is indeed `323`.

| Variant | Time Complexity | Space Complexity | Notes |
| --- | --- | --- | --- |
| Naive Loop | $O(n)$ | $O(1)$ | Times out around $n = 10^8$ |
| Recursive Fast Power | $O(\log n)$ | $O(\log n)$ | Clean divide-and-conquer, uses call stack |
| Iterative Binary Fast Power | $O(\log n)$ | $O(1)$ | Gold standard for production and interviews |
| $k \times k$ Matrix Fast Power | $O(k^3 \log n)$ | $O(k^2)$ | Jumps huge steps in linear recurrences and graphs |

## Negative Exponents and Large-Modulus Overflow Safety

Two overflow bugs trip up developers even after mastering the 8-line loop.

First is **negative exponent `INT_MIN` overflow** (LeetCode 50 `Pow(x, n)`). Flipping `n = -2147483648` inside a 32-bit signed `int` overflows immediately because `INT_MAX` is `2147483647`. Promote `n` to 64-bit (`long` / `long long`) before negating, and in JavaScript divide with `Math.floor(e / 2)` rather than `>> 1`, since JS bitwise shifts truncate operands to 32-bit signed integers!

Second is **intermediate product overflow under large moduli**. Even when `a < mod` and `b < mod`, the product `a * b` reaches `mod²` before modulo runs:
- In **JavaScript/TypeScript**, `Number.MAX_SAFE_INTEGER` is $2^{53} - 1 \approx 9 \times 10^{15}$. Multiplying two numbers modulo $10^9 + 7$ reaches $10^{18} > 2^{53}$ and silently loses low-bit accuracy! Always use **`BigInt`** for modular multiplication in JS/TS.
- In **C++**, `long long` safely holds $(10^9 + 7)^2$, while 64-bit moduli near $10^{18}$ require `__int128` or binary modular addition.

## Scaling Up to Matrix Exponentiation

Because Binary Exponentiation needs only **associativity**, replacing numbers with $k \times k$ matrices and replacing `1` with the identity matrix $I$ works with zero structural changes.

![Repeated squaring of the 2x2 Fibonacci transition matrix M leaping to F(n) in O(log n) steps](../../../../assets/whiteboard/fastPower-matrix-fib-en.jpg)

Take Fibonacci from [Fibonacci & DP Intro](https://algo.codefather.cn/en/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Computing $F(10^{18}) \bmod (10^9 + 7)$ is hopeless in $O(n)$, yet rewriting the transition as a $2 \times 2$ matrix solves it in ~60 tiny matrix multiplies:

$$\begin{pmatrix} F(n+1) \\ F(n) \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}^n \begin{pmatrix} 1 \\ 0 \end{pmatrix}$$

Any fixed-order linear recurrence or small-state automaton DP accelerates from $O(n)$ straight down to $O(k^3 \log n)$.

## Four Production Engineering Use Cases

1. **RSA Encryption & TLS Signatures**: Every HTTPS handshake computes 2048-bit modular powers $c = m^e \bmod N$ and $m = c^d \bmod N$ in milliseconds thanks to binary exponentiation.
2. **Diffie-Hellman Key Exchange (DH / ECDHE)**: Peers compute $g^a \bmod p$, $g^b \bmod p$, and shared secret $g^{ab} \bmod p$ over open networks; elliptic-curve scalar multiplication uses the identical "double-and-add" algorithm.
3. **Miller-Rabin Primality Testing**: Cryptographic key generators test random 1024-bit prime candidates by computing $a^d \bmod n$ rapidly to reject composites before building RSA keys.
4. **Markov Chains & $k$-Step Graph Walks**: Raising a transition or adjacency matrix to power $T$ computes $T$-step state distributions or exact walk counts in $O(V^3 \log T)$.

## Binary Exponentiation vs. Naive Loop and Built-in Math.pow

Why not just call `Math.pow(a, n) % mod`? Floating-point `Math.pow` loses exact integer precision past $2^{53}$ and overflows to `Infinity` at $2^{1024}$, making it useless for exact modular arithmetic. Write explicit modular fast power in JS/TS/Java/C++/Go—or use Python's C-backed 3-argument built-in `pow(base, exp, mod)`.

## Build Safe Modular Fast Power, Then Upgrade to Matrix Fast Power

Let's implement both layers cleanly across 6 languages.

### 1. Start With Overflow-Safe Modular Fast Power and Pow(x, n)

Notice how `modPow` uses `BigInt` in JavaScript to keep $(10^9 + 7)^2$ exact, while `myPow` handles negative exponents including `-2147483648` cleanly without 32-bit shift truncation.

#### 💻 Overflow-Safe Modular Fast Power & Pow(x, n)

<details open>
<summary><b>Python</b></summary>

```python
def mod_pow(base: int, exp: int, mod: int) -> int:
    if mod == 1:
        return 0
    b = base % mod
    ans = 1
    while exp > 0:
        if exp & 1:
            ans = (ans * b) % mod
        b = (b * b) % mod
        exp >>= 1
    return ans


def my_pow(x: float, n: int) -> float:
    if n < 0:
        x = 1.0 / x
        n = -n
    ans = 1.0
    while n > 0:
        if n & 1:
            ans *= x
        x *= x
        n >>= 1
    return ans


if __name__ == "__main__":
    MOD = 10**9 + 7
    assert mod_pow(3, 13, 1000) == 323
    assert mod_pow(2, 100, MOD) == pow(2, 100, MOD)
    assert abs(my_pow(2.0, -10) - 1 / 1024) < 1e-12
    print("OK:", mod_pow(3, 13, 1000), mod_pow(2, 100, MOD))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 大模数安全快速幂：全程使用 BigInt，杜绝 10^18 > 2^53 精度丢失
function modPow(base, exp, mod) {
  let b = BigInt(base);
  let e = BigInt(exp);
  const m = BigInt(mod);
  if (m === 1n) return 0n;
  b = ((b % m) + m) % m;
  let ans = 1n;
  while (e > 0n) {
    if ((e & 1n) === 1n) ans = (ans * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return ans;
}

// 浮点快速幂（LC 50 Pow(x, n)）：安全支持负指数与 -2147483648
function myPow(x, n) {
  let e = n;
  let base = x;
  if (e < 0) {
    base = 1 / base;
    e = -e;
  }
  let ans = 1;
  while (e > 0) {
    if (e % 2 === 1) ans *= base;
    base *= base;
    e = Math.floor(e / 2); // 不用 >> 1，防止 >= 2^31 截断成负数
  }
  return ans;
}

const MOD = 1000000007n;
console.log("3^13 mod 1000 =", modPow(3, 13, 1000).toString());
console.log("2^100 mod (10^9+7) =", modPow(2, 100, MOD).toString());
console.log("myPow(2, -10) =", myPow(2, -10));
const ok =
  modPow(3, 13, 1000) === 323n &&
  modPow(2, 100, MOD) === 976371285n &&
  modPow(5, 0, 1) === 0n &&
  Math.abs(myPow(2, -10) - 1 / 1024) < 1e-12 &&
  myPow(1, -2147483648) === 1;
console.log(ok ? "✅ 安全模幂与负指数快速幂自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
  if (mod === 1n) return 0n;
  let b = ((base % mod) + mod) % mod;
  let e = exp;
  let ans = 1n;
  while (e > 0n) {
    if ((e & 1n) === 1n) ans = (ans * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return ans;
}

export function myPow(x: number, n: number): number {
  let e = n;
  let base = x;
  if (e < 0) {
    base = 1 / base;
    e = -e;
  }
  let ans = 1;
  while (e > 0) {
    if (e % 2 === 1) ans *= base;
    base *= base;
    e = Math.floor(e / 2);
  }
  return ans;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class FastPower {
    // 适用于 mod <= 3e9（64 位 long 不会在平方时溢出）
    public static long modPow(long base, long exp, long mod) {
        if (mod == 1) return 0;
        long b = ((base % mod) + mod) % mod;
        long ans = 1;
        while (exp > 0) {
            if ((exp & 1L) == 1L) ans = (ans * b) % mod;
            b = (b * b) % mod;
            exp >>= 1;
        }
        return ans;
    }

    public static double myPow(double x, int n) {
        long e = n; // 升级为 long，防止 -Integer.MIN_VALUE 溢出
        if (e < 0) {
            x = 1.0 / x;
            e = -e;
        }
        double ans = 1.0;
        while (e > 0) {
            if ((e & 1L) == 1L) ans *= x;
            x *= x;
            e >>= 1;
        }
        return ans;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cstdint>

// 使用 __int128 彻底支持到 10^18 级大模数防溢出
long long modPow(long long base, long long exp, long long mod) {
    if (mod == 1) return 0;
    long long b = ((base % mod) + mod) % mod;
    long long ans = 1;
    while (exp > 0) {
        if (exp & 1LL) ans = static_cast<long long>((__int128)ans * b % mod);
        b = static_cast<long long>((__int128)b * b % mod);
        exp >>= 1;
    }
    return ans;
}

double myPow(double x, int n) {
    long long e = n; // 防止 -INT_MIN 溢出
    if (e < 0) {
        x = 1.0 / x;
        e = -e;
    }
    double ans = 1.0;
    while (e > 0) {
        if (e & 1LL) ans *= x;
        x *= x;
        e >>= 1;
    }
    return ans;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

func ModPow(base, exp, mod int64) int64 {
	if mod == 1 {
		return 0
	}
	b := ((base % mod) + mod) % mod
	var ans int64 = 1
	for exp > 0 {
		if exp&1 == 1 {
			ans = (ans * b) % mod
		}
		b = (b * b) % mod
		exp >>= 1
	}
	return ans
}

func MyPow(x float64, n int) float64 {
	e := int64(n)
	if e < 0 {
		x = 1.0 / x
		e = -e
	}
	ans := 1.0
	for e > 0 {
		if e&1 == 1 {
			ans *= x
		}
		x *= x
		e >>= 1
	}
	return ans
}
```

</details>


### 2. Upgrade to 2x2 Matrix Fast Power for Huge Fibonacci Numbers

Drop $2 \times 2$ matrix multiplication into the exact same square-and-multiply skeleton to compute $F(10^{18}) \bmod (10^9 + 7)$ instantaneously:

#### 💻 2x2 Matrix Fast Power for O(log n) Fibonacci

<details open>
<summary><b>Python</b></summary>

```python
MOD = 10**9 + 7


def mat_mul2(a: list[list[int]], b: list[list[int]], mod: int = MOD) -> list[list[int]]:
    return [
        [
            (a[0][0] * b[0][0] + a[0][1] * b[1][0]) % mod,
            (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % mod,
        ],
        [
            (a[1][0] * b[0][0] + a[1][1] * b[1][0]) % mod,
            (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % mod,
        ],
    ]


def fib_mod(n: int, mod: int = MOD) -> int:
    if n == 0:
        return 0
    ans = [[1, 0], [0, 1]]
    base = [[1, 1], [1, 0]]
    while n > 0:
        if n & 1:
            ans = mat_mul2(ans, base, mod)
        base = mat_mul2(base, base, mod)
        n >>= 1
    return ans[0][1]


if __name__ == "__main__":
    assert fib_mod(10) == 55
    assert fib_mod(50) == 586268941
    assert fib_mod(10**18) == 209783453
    print("OK:", fib_mod(10), fib_mod(10**18))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
const MOD = 1000000007n;

function matMul2(a, b, mod = MOD) {
  return [
    [
      (a[0][0] * b[0][0] + a[0][1] * b[1][0]) % mod,
      (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % mod,
    ],
    [
      (a[1][0] * b[0][0] + a[1][1] * b[1][0]) % mod,
      (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % mod,
    ],
  ];
}

// 计算 F(n) mod MOD，约定 F(0) = 0, F(1) = 1
function fibMod(n, mod = MOD) {
  let e = BigInt(n);
  if (e === 0n) return 0n;
  let ans = [[1n, 0n], [0n, 1n]]; // 单位矩阵 I
  let base = [[1n, 1n], [1n, 0n]]; // 转移矩阵 M
  while (e > 0n) {
    if ((e & 1n) === 1n) ans = matMul2(ans, base, mod);
    base = matMul2(base, base, mod);
    e >>= 1n;
  }
  return ans[0][1];
}

console.log("F(10) =", fibMod(10).toString());
console.log("F(50) mod 1e9+7 =", fibMod(50).toString());
console.log("F(10^18) mod 1e9+7 =", fibMod(1000000000000000000n).toString());
const ok =
  fibMod(0) === 0n &&
  fibMod(1) === 1n &&
  fibMod(10) === 55n &&
  fibMod(50) === 586268941n &&
  fibMod(1000000000000000000n) === 209783453n;
console.log(ok ? "✅ 矩阵快速幂计算超大斐波那契自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
type Mat2 = [[bigint, bigint], [bigint, bigint]];

const MOD = 1000000007n;

function matMul2(a: Mat2, b: Mat2, mod = MOD): Mat2 {
  return [
    [
      (a[0][0] * b[0][0] + a[0][1] * b[1][0]) % mod,
      (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % mod,
    ],
    [
      (a[1][0] * b[0][0] + a[1][1] * b[1][0]) % mod,
      (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % mod,
    ],
  ];
}

export function fibMod(n: bigint, mod = MOD): bigint {
  if (n === 0n) return 0n;
  let ans: Mat2 = [[1n, 0n], [0n, 1n]];
  let base: Mat2 = [[1n, 1n], [1n, 0n]];
  let e = n;
  while (e > 0n) {
    if ((e & 1n) === 1n) ans = matMul2(ans, base, mod);
    base = matMul2(base, base, mod);
    e >>= 1n;
  }
  return ans[0][1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MatrixFastPower {
    private static final long MOD = 1_000_000_007L;

    private static long[][] matMul2(long[][] a, long[][] b) {
        return new long[][]{
            {
                (a[0][0] * b[0][0] + a[0][1] * b[1][0]) % MOD,
                (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % MOD
            },
            {
                (a[1][0] * b[0][0] + a[1][1] * b[1][0]) % MOD,
                (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % MOD
            }
        };
    }

    public static long fibMod(long n) {
        if (n == 0) return 0;
        long[][] ans = {{1, 0}, {0, 1}};
        long[][] base = {{1, 1}, {1, 0}};
        while (n > 0) {
            if ((n & 1L) == 1L) ans = matMul2(ans, base);
            base = matMul2(base, base);
            n >>= 1;
        }
        return ans[0][1];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <array>

using Mat2 = std::array<std::array<long long, 2>, 2>;
constexpr long long MOD = 1'000'000'007LL;

Mat2 matMul2(const Mat2& a, const Mat2& b) {
    return {{
        {
            (a[0][0] * b[0][0] + a[0][1] * b[1][0]) % MOD,
            (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % MOD
        },
        {
            (a[1][0] * b[0][0] + a[1][1] * b[1][0]) % MOD,
            (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % MOD
        }
    }};
}

long long fibMod(long long n) {
    if (n == 0) return 0;
    Mat2 ans = {{{1, 0}, {0, 1}}};
    Mat2 base = {{{1, 1}, {1, 0}}};
    while (n > 0) {
        if (n & 1LL) ans = matMul2(ans, base);
        base = matMul2(base, base);
        n >>= 1;
    }
    return ans[0][1];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

const modFib int64 = 1_000_000_007

type mat2 [2][2]int64

func mulMat2(a, b mat2) mat2 {
	return mat2{
		{
			(a[0][0]*b[0][0] + a[0][1]*b[1][0]) % modFib,
			(a[0][0]*b[0][1] + a[0][1]*b[1][1]) % modFib,
		},
		{
			(a[1][0]*b[0][0] + a[1][1]*b[1][0]) % modFib,
			(a[1][0]*b[0][1] + a[1][1]*b[1][1]) % modFib,
		},
	}
}

func FibMod(n int64) int64 {
	if n == 0 {
		return 0
	}
	ans := mat2{{1, 0}, {0, 1}}
	base := mat2{{1, 1}, {1, 0}}
	for n > 0 {
		if n&1 == 1 {
			ans = mulMat2(ans, base)
		}
		base = mulMat2(base, base)
		n >>= 1
	}
	return ans[0][1]
}
```

</details>


## Variants and Higher-Order Generalizations

- **Constant-Time Montgomery Ladder**: Cryptographic libraries execute both a multiply and a square on every bit to defend against timing and power side-channel attacks.
- **Fermat Modular Inverse**: When $p$ is prime, `modPow(a, p - 2, p)` yields $a^{-1} \bmod p$ in one call—see [Modular Inverse](https://algo.codefather.cn/en/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
- **Binary Lifting**: Jumping $2^k$ ancestors at a time in [Lowest Common Ancestor (LCA)](https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Sparse Table](https://algo.codefather.cn/en/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) applies the exact same power-of-two bit decomposition.

## What to Learn Next

1. Apply `modPow` immediately inside [Modular Inverse](https://algo.codefather.cn/en/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Reinforce bit-level and halving intuition in [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Divide and Conquer](https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Revisit [Climbing Stairs](https://algo.codefather.cn/en/problems/70-climbing-stairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) with $O(\log n)$ matrix exponentiation, then drill LC 50, LC 372, and LC 1922 below.

## Curated LeetCode Practice

- [#50 Pow(x, n)](https://leetcode.com/problems/powx-n/) (Medium)
- [#372 Super Pow](https://leetcode.com/problems/super-pow/) (Medium)
- [#1922 Count Good Numbers](https://leetcode.com/problems/count-good-numbers/) (Medium)
- [#70 Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) (Easy)
- [#1137 N-th Tribonacci Number](https://leetcode.com/problems/n-th-tribonacci-number/) (Easy)

## Frequently Asked Questions

**Q: Why does Fast Power run in O(log n), and should I write the iterative or recursive version?**

Halving the exponent each round finishes in at most log2(n) + 1 steps. Prefer the iterative version in interviews and production: it uses strict O(1) space with zero recursion overhead.

**Q: How do you avoid overflow in C++ modular fast power when the modulus itself is near 10^18?**

On 64-bit GCC/Clang, cast to (__int128)a * b % mod; on compilers without __int128, use binary modular multiplication (Russian Peasant addition) to keep every intermediate sum under 2 * mod.

**Q: How do you compute a^b mod m when exponent b has thousands of digits (like LC 372)?**

Either fold decimal digits left-to-right via ans = modPow(ans, 10, m) * modPow(a, d, m) % m, or reduce the exponent modulo Euler's totient phi(m) when gcd(a, m) == 1.

**Q: Which recurrence problems can be accelerated with Matrix Fast Power?**

Any fixed-order constant-coefficient linear recurrence (Fibonacci, small-state counting DP, k-step graph walks) where state dimension k is modest (<= ~100) and step count n is huge (10^9–10^18).

**Q: Why do cryptographic libraries use Montgomery Ladder instead of textbook binary exponentiation?**

Textbook binary exponentiation branches on secret exponent bits, leaking private keys via timing or power side-channels. The Montgomery Ladder performs identical arithmetic for both 0 and 1 bits to stay constant-time.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
