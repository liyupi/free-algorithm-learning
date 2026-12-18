# Modular Inverse (模逆元)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The Modular Multiplicative Inverse is the integer substitute for division under modulo arithmetic: finding $x$ such that $a \cdot x \equiv 1 \pmod m$ lets you safely replace dividing by $a$ with multiplying by $x \bmod m$.

An inverse exists if and only if $a$ and $m$ are coprime ($\gcd(a, m) = 1$). When $m$ is prime, Fermat's Little Theorem computes it in $O(\log m)$ via binary exponentiation; when $m$ is composite (such as RSA's $\varphi(N)$), Extended GCD is required; and batch inverses for $1..n$ or factorials run in linear $O(n)$ time.

In production systems, modular inverses power RSA private keys, elliptic-curve cryptography slopes, Reed-Solomon erasure coding in distributed storage, and $O(1)$ combinatorics $C(n, k) \bmod (10^9 + 7)$. The #1 beginner intuition is simple: modulo preserves addition, subtraction, and multiplication, never raw division—multiply by the inverse instead.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Number Theory | `O(log m)` | `O(1)` | `O(log m)` |

![Modular Inverse Whiteboard Diagram](../../../../assets/whiteboard/modularInverse-en.jpg)

## Why Direct Division Breaks Under Modulo Arithmetic

Addition, subtraction, and multiplication all play nicely with modulo: you can reduce intermediate results modulo $10^9 + 7$ at every step and get the exact right answer. The moment you hit division—such as $C(n, k) = \frac{n!}{k!(n-k)!}$—taking modulo on numerator and denominator separately collapses completely!

Test a tiny concrete counterexample: `(12 / 4) % 5 = 3`, yet `(12 % 5) / (4 % 5) = 2 / 4 = 0.5`, which is not even an integer!

To divide safely inside modulo arithmetic, we find an integer **multiplicative substitute** $x$ (called the **Modular Multiplicative Inverse**, written $a^{-1}$) such that:

$$a \cdot x \equiv 1 \pmod m$$

Once you have $a^{-1}$, dividing by $a$ modulo $m$ becomes simply multiplying by $a^{-1}$ modulo $m$! Back to our example: modulo `5`, `4 * 4 = 16 ≡ 1 (mod 5)`, so $4^{-1} = 4$. Thus `((12 % 5) * 4) % 5 = 8 % 5 = 3`—an exact match!

**Existence condition**: $a \cdot x \equiv 1 \pmod m$ is equivalent to the Bézout equation $a \cdot x + m \cdot y = 1$. By Bézout's Identity from [Euclidean GCD](https://algo.codefather.cn/en/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), an inverse exists **if and only if $\gcd(a, m) = 1$** ($a$ and $m$ are coprime). For instance, `2` has no inverse modulo `6` because `2x % 6` is always even (`0, 2, 4`) and can never equal `1`.

## Two Core Methods for a Single Modular Inverse

![Decision fork for single modular inverse: verify gcd(a, m) == 1, use Fermat for prime m or exgcd for composite m](../../../../assets/whiteboard/modularInverse-fermat-vs-exgcd-en.jpg)

### Method 1 Fermat's Little Theorem (Prime Moduli Only)

Whenever modulus $p$ is **prime** (such as $10^9 + 7$ or $998244353$) and $p \nmid a$, Fermat's Little Theorem guarantees:

$$a^{p-1} \equiv 1 \pmod p \implies a^{-1} \equiv a^{p-2} \pmod p$$

One call to `modPow(a, p - 2, p)` from [Binary Exponentiation](https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) computes it in $O(\log p)$ time and $O(1)$ space. **Critical trap**: never apply Fermat's formula when $m$ is composite—it silently returns wrong answers!

### Method 2 Extended Euclidean Algorithm (Any Coprime Modulus)

When $m$ is composite (such as `m = 10` or RSA's even totient $\varphi(N) = (p-1)(q-1)$), run `exgcd(a, m)` to solve $ax + my = g$. If $g \neq 1$, no inverse exists; if $g = 1$, normalize the possibly negative `x` via `((x % m) + m) % m` to obtain the exact inverse in $O(\log m)$.

| Target | Modulus & Coprimality | Fermat Result | Extended GCD Result | Check |
| --- | --- | --- | --- | --- |
| $3^{-1} \bmod 11$ | Prime `11`, `gcd(3, 11) = 1` | $3^9 \bmod 11 = 4$ | `3*4 + 11*(-1) = 1` → `4` | `3 * 4 = 12 ≡ 1 (mod 11)` |
| $3^{-1} \bmod 10$ | Composite `10`, `gcd(3, 10) = 1` | $3^8 \bmod 10 = 1$ (**WRONG!**) | `3*(-3) + 10*1 = 1` → `7` | `3 * 7 = 21 ≡ 1 (mod 10)` |
| $2^{-1} \bmod 6$ | `gcd(2, 6) = 2 != 1` | Invalid | Detects `g = 2 != 1` (no inverse) | Even mod 6 is never 1 |

## Linear O(n) Batch Inverses and O(1) Combinatorics

Calling Fermat $n$ times to invert `1..n` modulo prime $p$ costs $O(n \log p)$. Two classic linear tricks bring it down to **$O(n)$**!

![Forward fact() pass, a single modPow at invFact(n), and a backward O(n) cascade enabling O(1) nCr queries](../../../../assets/whiteboard/modularInverse-comb-batch-en.jpg)

### Linear Recurrence for inv[1..n]

Divide prime $p$ by $i$: let $k = \lfloor p / i \rfloor$ and $r = p \bmod i$ ($1 \le r < i$), so $k \cdot i + r = p \equiv 0 \pmod p$. Multiplying both sides by $i^{-1} \cdot r^{-1} \pmod p$ yields $k \cdot r^{-1} + i^{-1} \equiv 0 \pmod p$, and adding $p$ keeps it non-negative:

$$\text{inv}[i] = \left(p - \left\lfloor \frac{p}{i} \right\rfloor\right) \times \text{inv}[p \bmod i] \bmod p$$

Because $p \bmod i < i$, `inv[p % i]` is already computed! Starting from `inv[1] = 1`, a single loop fills `inv[1..n]` in strict $O(n)$.

### Single-Fast-Power Factorial Inverse Cascade for O(1) nCr

For high-volume combinatorics $C(n, k) \bmod (10^9 + 7)$:
1. Build factorials forward: `fact[i] = fact[i - 1] * i % MOD` in $O(n)$.
2. Run **just ONE** `modPow` at the top: `invFact[n] = modPow(fact[n], MOD - 2, MOD)`.
3. Walk backward: `invFact[i - 1] = invFact[i] * i % MOD` (since $\frac{1}{(i-1)!} = \frac{1}{i!} \cdot i$).

Every $C(n, k)$ query then executes in strict **$O(1)$**:

$$C(n, k) \bmod p = \text{fact}[n] \times \text{invFact}[k] \bmod p \times \text{invFact}[n - k] \bmod p$$

## Four Production Engineering Use Cases

1. **RSA Private Key Computation**: Since $\varphi(N) = (p-1)(q-1)$ is always even (composite), OpenSSL strictly uses Extended GCD to compute $d \equiv e^{-1} \pmod{\varphi(N)}$.
2. **Elliptic Curve Cryptography (ECC / secp256k1 / Ed25519)**: Point addition over prime field $\mathbb{F}_p$ computes slope $\lambda = (y_2 - y_1)(x_2 - x_1)^{-1} \bmod p$ via modular inverse (accelerated via Montgomery batch inversion in TLS and blockchains).
3. **Reed-Solomon Erasure Coding & Shamir Secret Sharing**: Distributed storage engines (Ceph, HDFS, MinIO) invert finite-field coding matrices to rebuild lost disk shards, and Shamir threshold recovery performs Lagrange interpolation using modular inverses.
4. **Combinatorics $C(n, k) \bmod (10^9 + 7)$ & Exact Rational Probabilities**: Online judges and statistical backends output exact rational answers $P / Q$ as $P \cdot Q^{-1} \bmod (10^9 + 7)$ rather than error-prone floating-point approximations.

## Comparing All Three Modular Inverse Methods

| Method | Modulus Requirement | Time Complexity | Space | Best Use Case |
| --- | --- | --- | --- | --- |
| Fermat + Fast Power | Prime modulus $p$ only | $O(\log p)$ per query | $O(1)$ | Single inverse mod $10^9+7$ or $998244353$ |
| Extended GCD (`exgcd`) | Any coprime $m$ ($\gcd(a,m)=1$) | $O(\log m)$ per query | $O(\log m)$ | Composite moduli (RSA $\varphi(N)$) & existence checks |
| Linear `inv[]` Recurrence | Prime modulus $p$ | $O(n)$ for all `1..n` | $O(n)$ | Dense inverse lookups over `1..n` |
| Factorial `invFact[]` Cascade | Prime $p$ with $n < p$ | $O(n + \log p)$ build, $O(1)$ query | $O(n)$ | Massive $C(n, k) \bmod p$ combinatorics queries |

## Build Single-Value Inverses, Then Upgrade to Linear Batch Combinatorics

Let's implement both layers cleanly across 6 languages.

### 1. Start With Fermat and Extended GCD Single Inverses

Notice how JavaScript uses `BigInt` to prevent intermediate product precision loss on $10^9 + 7$, while `modInvExgcd` explicitly verifies `g === 1` and normalizes negative `x` via `((x % m) + m) % m`.

#### 💻 Single Modular Inverse via Fermat & Extended GCD

<details open>
<summary><b>Python</b></summary>

```python
def mod_inv_fermat(a: int, p: int) -> int | None:
    """Prime modulus p only."""
    a %= p
    if a == 0:
        return None
    return pow(a, p - 2, p)


def exgcd(a: int, b: int) -> tuple[int, int, int]:
    if b == 0:
        return a, 1, 0
    g, x1, y1 = exgcd(b, a % b)
    return g, y1, x1 - (a // b) * y1


def mod_inv_exgcd(a: int, m: int) -> int | None:
    """Works for any coprime modulus m (including composite RSA phi(N))."""
    g, x, _ = exgcd(a % m, m)
    if g != 1:
        return None
    return x % m


if __name__ == "__main__":
    assert mod_inv_fermat(3, 11) == 4
    assert mod_inv_exgcd(3, 10) == 7
    assert mod_inv_exgcd(17, 3120) == 2753
    assert mod_inv_exgcd(2, 6) is None
    print("OK:", mod_inv_fermat(3, 11), mod_inv_exgcd(17, 3120))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function modPow(base, exp, mod) {
  let b = ((BigInt(base) % BigInt(mod)) + BigInt(mod)) % BigInt(mod);
  let e = BigInt(exp);
  const m = BigInt(mod);
  if (m === 1n) return 0n;
  let ans = 1n;
  while (e > 0n) {
    if ((e & 1n) === 1n) ans = (ans * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return ans;
}

// 方法一：费马小定理（仅当 p 为质数且 p 不整除 a 时有效）
function modInvFermat(a, p) {
  const A = ((BigInt(a) % BigInt(p)) + BigInt(p)) % BigInt(p);
  if (A === 0n) return null;
  return modPow(A, BigInt(p) - 2n, BigInt(p));
}

// 方法二：扩展欧几里得（支持任意互质模数 m，含合数模数如 RSA 的 phi(N)）
function exgcdBig(a, b) {
  if (b === 0n) return [a, 1n, 0n];
  const [g, x1, y1] = exgcdBig(b, a % b);
  return [g, y1, x1 - (a / b) * y1];
}

function modInvExgcd(a, m) {
  const M = BigInt(m);
  const A = ((BigInt(a) % M) + M) % M;
  const [g, x] = exgcdBig(A, M);
  if (g !== 1n) return null; // 不互质，逆元不存在
  return ((x % M) + M) % M;
}

const invPrime = modInvFermat(3, 11);
const invComp = modInvExgcd(3, 10);
const invRsa = modInvExgcd(17, 3120); // 经典迷你 RSA：e=17, phi(N)=3120 -> d=2753
const invNone = modInvExgcd(2, 6);
console.log("3^-1 mod 11 (Fermat) =", invPrime.toString());
console.log("3^-1 mod 10 (exgcd)  =", invComp.toString());
console.log("RSA 17^-1 mod 3120   =", invRsa.toString(), "| 2^-1 mod 6 =", invNone);
const ok =
  invPrime === 4n &&
  invComp === 7n &&
  invRsa === 2753n &&
  (17n * invRsa) % 3120n === 1n &&
  invNone === null;
console.log(ok ? "✅ 费马小定理与扩展欧几里得单点求逆元自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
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

export function modInvFermat(a: bigint, p: bigint): bigint | null {
  const A = ((a % p) + p) % p;
  if (A === 0n) return null;
  return modPow(A, p - 2n, p);
}

function exgcdBig(a: bigint, b: bigint): [bigint, bigint, bigint] {
  if (b === 0n) return [a, 1n, 0n];
  const [g, x1, y1] = exgcdBig(b, a % b);
  return [g, y1, x1 - (a / b) * y1];
}

export function modInvExgcd(a: bigint, m: bigint): bigint | null {
  const A = ((a % m) + m) % m;
  const [g, x] = exgcdBig(A, m);
  if (g !== 1n) return null;
  return ((x % m) + m) % m;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class ModularInverse {
    public static long modPow(long base, long exp, long mod) {
        long b = ((base % mod) + mod) % mod;
        long ans = 1;
        while (exp > 0) {
            if ((exp & 1L) == 1L) ans = (ans * b) % mod;
            b = (b * b) % mod;
            exp >>= 1;
        }
        return ans;
    }

    public static long modInvFermat(long a, long p) {
        return modPow(a, p - 2, p);
    }

    private static long[] exgcd(long a, long b) {
        if (b == 0) return new long[]{a, 1, 0};
        long[] sub = exgcd(b, a % b);
        return new long[]{sub[0], sub[2], sub[1] - (a / b) * sub[2]};
    }

    public static long modInvExgcd(long a, long m) {
        long[] res = exgcd(((a % m) + m) % m, m);
        if (res[0] != 1) return -1; // 无解返回 -1
        return ((res[1] % m) + m) % m;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <optional>
#include <tuple>

long long modPow(long long base, long long exp, long long mod) {
    long long b = ((base % mod) + mod) % mod;
    long long ans = 1;
    while (exp > 0) {
        if (exp & 1LL) ans = static_cast<long long>((__int128)ans * b % mod);
        b = static_cast<long long>((__int128)b * b % mod);
        exp >>= 1;
    }
    return ans;
}

long long modInvFermat(long long a, long long p) {
    return modPow(a, p - 2, p);
}

std::tuple<long long, long long, long long> exgcd(long long a, long long b) {
    if (b == 0) return {a, 1, 0};
    auto [g, x1, y1] = exgcd(b, a % b);
    return {g, y1, x1 - (a / b) * y1};
}

std::optional<long long> modInvExgcd(long long a, long long m) {
    auto [g, x, y] = exgcd(((a % m) + m) % m, m);
    if (g != 1) return std::nullopt;
    return ((x % m) + m) % m;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

func modPow64(base, exp, mod int64) int64 {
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

func ModInvFermat(a, p int64) int64 {
	return modPow64(a, p-2, p)
}

func exgcd64(a, b int64) (int64, int64, int64) {
	if b == 0 {
		return a, 1, 0
	}
	g, x1, y1 := exgcd64(b, a%b)
	return g, y1, x1 - (a/b)*y1
}

func ModInvExgcd(a, m int64) (int64, bool) {
	g, x, _ := exgcd64(((a%m)+m)%m, m)
	if g != 1 {
		return 0, false
	}
	return ((x % m) + m) % m, true
}
```

</details>


### 2. Upgrade to O(n) Batch Inverses and O(1) nCr Table

Combine the linear `inv[1..n]` recurrence with the backward factorial-inverse cascade to answer arbitrary $C(n, k) \bmod (10^9 + 7)$ queries in strict $O(1)$:

#### 💻 Linear O(n) Batch Inverses & O(1) Combinatorics Mod 10^9+7

<details open>
<summary><b>Python</b></summary>

```python
MOD = 10**9 + 7


def batch_mod_inv(n: int, p: int = MOD) -> list[int]:
    inv = [0] * (n + 1)
    if n >= 1:
        inv[1] = 1
    for i in range(2, n + 1):
        inv[i] = (p - p // i) * inv[p % i] % p
    return inv


class CombTable:
    def __init__(self, max_n: int, mod: int = MOD):
        self.mod = mod
        self.fact = [1] * (max_n + 1)
        for i in range(1, max_n + 1):
            self.fact[i] = self.fact[i - 1] * i % mod
        self.inv_fact = [1] * (max_n + 1)
        self.inv_fact[max_n] = pow(self.fact[max_n], mod - 2, mod)
        for i in range(max_n, 0, -1):
            self.inv_fact[i - 1] = self.inv_fact[i] * i % mod

    def ncr(self, n: int, k: int) -> int:
        if k < 0 or k > n:
            return 0
        return self.fact[n] * self.inv_fact[k] % self.mod * self.inv_fact[n - k] % self.mod


if __name__ == "__main__":
    inv11 = batch_mod_inv(10, 11)
    assert all((i * inv11[i]) % 11 == 1 for i in range(1, 11))
    comb = CombTable(100)
    assert comb.ncr(10, 3) == 120
    assert comb.ncr(100, 50) == 538992043
    print("OK:", comb.ncr(10, 3), comb.ncr(100, 50))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
const MOD = 1000000007n;

function modPow(base, exp, mod = MOD) {
  let b = base % mod;
  let e = exp;
  let ans = 1n;
  while (e > 0n) {
    if ((e & 1n) === 1n) ans = (ans * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return ans;
}

// 1) 线性 O(n) 递推求 1..n 全部模逆元（p 为质数）
function batchModInv(n, p = MOD) {
  const inv = new Array(n + 1).fill(0n);
  inv[1] = 1n;
  for (let i = 2; i <= n; i++) {
    const bi = BigInt(i);
    inv[i] = ((p - p / bi) * inv[Number(p % bi)]) % p;
  }
  return inv;
}

// 2) 阶乘 + 倒推阶乘逆元，支持 O(1) 查询任意组合数 C(n, k) mod MOD
class CombTable {
  constructor(maxN, mod = MOD) {
    this.mod = mod;
    this.fact = new Array(maxN + 1).fill(1n);
    this.invFact = new Array(maxN + 1).fill(1n);
    for (let i = 1; i <= maxN; i++) {
      this.fact[i] = (this.fact[i - 1] * BigInt(i)) % mod;
    }
    // 仅调用 1 次快速幂，随后倒推全表
    this.invFact[maxN] = modPow(this.fact[maxN], mod - 2n, mod);
    for (let i = maxN; i >= 1; i--) {
      this.invFact[i - 1] = (this.invFact[i] * BigInt(i)) % mod;
    }
  }

  nCr(n, k) {
    if (k < 0 || k > n) return 0n;
    return (((this.fact[n] * this.invFact[k]) % this.mod) * this.invFact[n - k]) % this.mod;
  }
}

const inv10 = batchModInv(10, 11n);
const comb = new CombTable(100);
console.log("模 11 下 1..10 逆元:", inv10.slice(1).map((v) => v.toString()));
console.log("C(10, 3) =", comb.nCr(10, 3).toString(), "| C(100, 50) mod 1e9+7 =", comb.nCr(100, 50).toString());
const batchOk = inv10.slice(1).every((v, idx) => (BigInt(idx + 1) * v) % 11n === 1n);
const ok =
  batchOk &&
  comb.nCr(10, 3) === 120n &&
  comb.nCr(10, 0) === 1n &&
  comb.nCr(5, 8) === 0n &&
  comb.nCr(100, 50) === 538992043n;
console.log(ok ? "✅ 线性批量逆元与 O(1) 组合数表自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
const MOD = 1000000007n;

function modPow(base: bigint, exp: bigint, mod = MOD): bigint {
  let b = base % mod;
  let e = exp;
  let ans = 1n;
  while (e > 0n) {
    if ((e & 1n) === 1n) ans = (ans * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return ans;
}

export function batchModInv(n: number, p = MOD): bigint[] {
  const inv = new Array<bigint>(n + 1).fill(0n);
  inv[1] = 1n;
  for (let i = 2; i <= n; i++) {
    const bi = BigInt(i);
    inv[i] = ((p - p / bi) * inv[Number(p % bi)]) % p;
  }
  return inv;
}

export class CombTable {
  private fact: bigint[];
  private invFact: bigint[];

  constructor(maxN: number, private readonly mod = MOD) {
    this.fact = new Array<bigint>(maxN + 1).fill(1n);
    this.invFact = new Array<bigint>(maxN + 1).fill(1n);
    for (let i = 1; i <= maxN; i++) {
      this.fact[i] = (this.fact[i - 1] * BigInt(i)) % mod;
    }
    this.invFact[maxN] = modPow(this.fact[maxN], mod - 2n, mod);
    for (let i = maxN; i >= 1; i--) {
      this.invFact[i - 1] = (this.invFact[i] * BigInt(i)) % mod;
    }
  }

  nCr(n: number, k: number): bigint {
    if (k < 0 || k > n) return 0n;
    return (((this.fact[n] * this.invFact[k]) % this.mod) * this.invFact[n - k]) % this.mod;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class CombTable {
    private static final long MOD = 1_000_000_007L;
    private final long[] fact;
    private final long[] invFact;

    public static long[] batchModInv(int n, long p) {
        long[] inv = new long[n + 1];
        if (n >= 1) inv[1] = 1;
        for (int i = 2; i <= n; i++) {
            inv[i] = (p - p / i) * inv[(int) (p % i)] % p;
        }
        return inv;
    }

    private static long modPow(long b, long e) {
        long ans = 1;
        b %= MOD;
        while (e > 0) {
            if ((e & 1L) == 1L) ans = (ans * b) % MOD;
            b = (b * b) % MOD;
            e >>= 1;
        }
        return ans;
    }

    public CombTable(int maxN) {
        fact = new long[maxN + 1];
        invFact = new long[maxN + 1];
        fact[0] = 1;
        for (int i = 1; i <= maxN; i++) fact[i] = fact[i - 1] * i % MOD;
        invFact[maxN] = modPow(fact[maxN], MOD - 2);
        for (int i = maxN; i >= 1; i--) invFact[i - 1] = invFact[i] * i % MOD;
    }

    public long nCr(int n, int k) {
        if (k < 0 || k > n) return 0;
        return fact[n] * invFact[k] % MOD * invFact[n - k] % MOD;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

constexpr long long MOD = 1'000'000'007LL;

std::vector<long long> batchModInv(int n, long long p = MOD) {
    std::vector<long long> inv(n + 1, 0);
    if (n >= 1) inv[1] = 1;
    for (int i = 2; i <= n; ++i) {
        inv[i] = (p - p / i) * inv[p % i] % p;
    }
    return inv;
}

long long modPow(long long b, long long e, long long mod = MOD) {
    long long ans = 1;
    b %= mod;
    while (e > 0) {
        if (e & 1LL) ans = ans * b % mod;
        b = b * b % mod;
        e >>= 1;
    }
    return ans;
}

struct CombTable {
    std::vector<long long> fact, invFact;
    explicit CombTable(int maxN) : fact(maxN + 1, 1), invFact(maxN + 1, 1) {
        for (int i = 1; i <= maxN; ++i) fact[i] = fact[i - 1] * i % MOD;
        invFact[maxN] = modPow(fact[maxN], MOD - 2);
        for (int i = maxN; i >= 1; --i) invFact[i - 1] = invFact[i] * i % MOD;
    }
    long long nCr(int n, int k) const {
        if (k < 0 || k > n) return 0;
        return fact[n] * invFact[k] % MOD * invFact[n - k] % MOD;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

const modComb int64 = 1_000_000_007

func BatchModInv(n int, p int64) []int64 {
	inv := make([]int64, n+1)
	if n >= 1 {
		inv[1] = 1
	}
	for i := 2; i <= n; i++ {
		inv[i] = (p - p/int64(i)) * inv[int(p%int64(i))] % p
	}
	return inv
}

func modPowComb(b, e int64) int64 {
	var ans int64 = 1
	b %= modComb
	for e > 0 {
		if e&1 == 1 {
			ans = (ans * b) % modComb
		}
		b = (b * b) % modComb
		e >>= 1
	}
	return ans
}

type CombTable struct {
	fact    []int64
	invFact []int64
}

func NewCombTable(maxN int) *CombTable {
	fact := make([]int64, maxN+1)
	invFact := make([]int64, maxN+1)
	fact[0] = 1
	for i := 1; i <= maxN; i++ {
		fact[i] = fact[i-1] * int64(i) % modComb
	}
	invFact[maxN] = modPowComb(fact[maxN], modComb-2)
	for i := maxN; i >= 1; i-- {
		invFact[i-1] = invFact[i] * int64(i) % modComb
	}
	return &CombTable{fact: fact, invFact: invFact}
}

func (c *CombTable) NCr(n, k int) int64 {
	if k < 0 || k > n {
		return 0
	}
	return c.fact[n] * c.invFact[k] % modComb * c.invFact[n-k] % modComb
}
```

</details>


## Variants and Advanced Techniques

- **Montgomery's Batch Inversion Trick**: To invert $n$ arbitrary values $a_1, \dots, a_n$ modulo prime $p$ using only **one** `modPow`, compute prefix products $s_i = a_1 \cdots a_i \bmod p$, invert $s_n^{-1}$ once, and peel back $a_i^{-1} = s_{i-1} \cdot s_i^{-1}$ in $O(n + \log p)$—widely used in ECC and ZK-SNARK provers.
- **Lucas's Theorem**: Handles $C(n, k) \bmod p$ when $n \ge p$ (where $n! \equiv 0 \pmod p$ breaks direct factorial inverses) by decomposing $n$ and $k$ in base $p$.
- **Prefix × Suffix Product Fallback**: Contrast with [Product of Array Except Self](https://algo.codefather.cn/en/problems/238-product-of-array-except-self?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—when `0` appears and no inverse exists, prefix × suffix products dodge division entirely.

## What to Learn Next

1. Review the unified number-theory pillar: [Euclidean GCD](https://algo.codefather.cn/en/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Binary Exponentiation](https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Euler Linear Sieve](https://algo.codefather.cn/en/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Connect modular arithmetic to [Rabin-Karp Rolling Hash](https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Grid Path DP](https://algo.codefather.cn/en/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Solve [Unique Paths](https://algo.codefather.cn/en/problems/62-unique-paths?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Pascal's Triangle](https://algo.codefather.cn/en/problems/118-pascals-triangle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) via combinatorics + modular inverse, then tackle LC 1622 and LC 1916 below.

## Curated LeetCode Practice

- [#62 Unique Paths](https://leetcode.com/problems/unique-paths/) (Medium)
- [#1622 Fancy Sequence](https://leetcode.com/problems/fancy-sequence/) (Hard)
- [#1916 Count Ways to Build Rooms in an Ant Colony](https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/) (Hard)
- [#1830 Minimum Number of Operations to Make String Sorted](https://leetcode.com/problems/minimum-number-of-operations-to-make-string-sorted/) (Hard)
- [#2338 Count the Number of Ideal Arrays](https://leetcode.com/problems/count-the-number-of-ideal-arrays/) (Hard)

## Frequently Asked Questions

**Q: Why can't (a / b) % m be evaluated as ((a % m) / (b % m)) % m?**

Modulo discards multiples of m; addition, subtraction, and multiplication preserve multiples of m, whereas dividing by b breaks them into fractions. For example, (12 / 4) % 5 = 3, yet (12 % 5) / (4 % 5) = 0.5.

**Q: What is the difference between Fermat's Little Theorem and Extended GCD for modular inverses?**

Fermat's modPow(a, p - 2, p) is a concise one-liner requiring a prime modulus p; Extended GCD handles any coprime composite modulus (such as RSA's phi(N)) and explicitly reports when no inverse exists.

**Q: Why are factorial modular inverses preferred over Pascal's Triangle DP for large C(n, k) mod (10^9 + 7)?**

Pascal's Triangle DP takes O(n²) time and memory (breaking past n ~ 5000), whereas factorial + inverse-factorial tables take O(n) time/space and handle n = 10^6 with O(1) queries.

**Q: What if the prime modulus p is smaller than n in C(n, k) mod p?**

When n >= p, n! is divisible by p so fact[n] ≡ 0 has no inverse. Switch to Lucas's Theorem: C(n, k) ≡ C(n % p, k % p) * C(n // p, k // p) (mod p), querying factorials only up to p - 1.

**Q: How can you invert an array of n arbitrary integers modulo prime p using only one fast power call?**

Use Montgomery's batch inversion: build prefix products s[i], invert s[n] once via modPow, then sweep backward extracting invA[i] = invS * s[i - 1] % p and updating invS = invS * a[i] % p in O(n + log p).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
