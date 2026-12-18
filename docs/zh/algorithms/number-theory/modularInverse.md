# 模逆元 (Modular Inverse)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

模逆元（Modular Inverse，乘法逆元）是模运算世界里用来替代「除法」的乘法替身，满足 $a \cdot x \equiv 1 \pmod m$，从此所有「除以 a 再取模」都能安全转化为「乘以 a 的逆元再取模」。

模逆元存在的充要条件是 a 与模数 m 互质，也就是 $\gcd(a, m) = 1$。模数为质数时可直接用费马小定理加快速幂在 $O(\log m)$ 内算出，模数为合数时必须换用扩展欧几里得算法，批量求 1 到 n 的逆元和阶乘逆元则能压到线性 $O(n)$。

在真实工程里，RSA 私钥生成、椭圆曲线密码点加斜率计算、分布式存储纠删码恢复以及大数组合数 C(n, k) 对 10^9 + 7 取模都离不开模逆元。新手最先要记住的核心直觉，是「取模运算对加减乘封闭、唯独对除法不封闭」，一旦公式里出现分母就立刻请出模逆元。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(log m)` | `O(1)` | `O(log m)` |

![模逆元 Whiteboard Diagram](../../../../assets/whiteboard/modularInverse-zh.jpg)

## 为什么取模不能直接做除法

鱼皮在给「面试鸭」写一道组合数计数题的参考代码时，算出来的结果动辄几百位，题目要求对大质数 $10^9 + 7$ 取模。写加法、减法和乘法的时候顺风顺水，每算一步顺手取一次模，答案纹丝不动完全正确。

可一写到组合数公式 $C(n, k) = \frac{n!}{k!(n-k)!}$，直接拿取完模的分子除以取完模的分母，跑出来的答案瞬间崩得面目全非！

拿一个小学生都能口算的小例子一试就明白。真实算式 `(12 / 4) % 5` 显然等于 `3 % 5 = 3`。可你要是先各自对 `5` 取模再相除，式子就变成了 `(12 % 5) / (4 % 5) = 2 / 4 = 0.5`，连整数都不是！

原因出在模运算的代数性质上。整数取模对加法、减法、乘法都保持分配律，**唯独对除法彻底失效**。为了在取模世界里安全做除法，我们需要给除数 $a$ 找一个等价的「乘法替身」$x$，满足下面这条同余式。

$$a \cdot x \equiv 1 \pmod m$$

这个落在 `1` 到 `m - 1` 之间的整数 $x$，就是 $a$ 在模 $m$ 意义下的**模逆元（Modular Multiplicative Inverse）**，通常记作 $a^{-1}$。有了它，任何「除以 $a$ 再取模」的运算都能堂堂正正替换成「乘以 $a^{-1}$ 再取模」！

回头验算刚才的 `(12 / 4) % 5`。在模 `5` 的世界里，`4 × 4 = 16 ≡ 1 (mod 5)`，所以 `4` 的模逆元恰好是 `4`。把除法换成乘逆元来算，`((12 % 5) * 4) % 5 = (2 * 4) % 5 = 8 % 5 = 3`，和真实答案丝毫不差！

不过别急着给每个数都找替身，模逆元可并不总是存在。将 $a \cdot x \equiv 1 \pmod m$ 改写成整数方程，正好等价于贝祖等式 $a \cdot x + m \cdot y = 1$。根据在 [欧几里得算法](https://algo.codefather.cn/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里学过的贝祖定理，这个方程有整数解的**充要条件是 $\gcd(a, m) = 1$**，也就是 $a$ 和模数 $m$ 必须互质！比如模 `6` 时 `2` 就没有逆元，因为无论 `2` 乘以任何整数再对 `6` 取模，结果永远是偶数 `0, 2, 4`，一辈子也凑不出 `1`。

## 求单个逆元的两种核心方法

搞清定义和存在前提后，求单个数字的模逆元主要有两把趁手武器，分别对应「模数是质数」和「模数是任意整数」两种场景。

![求单个模逆元决策树：先查互质 gcd(a, m) == 1，质数走费马小定理，合数走扩展欧几里得](../../../../assets/whiteboard/modularInverse-fermat-vs-exgcd-zh.jpg)

### 方法一 费马小定理配快速幂（仅限质数模数）

当模数 $p$ 是一个**质数**（比如刷题最常见的 $10^9 + 7$ 或 $998244353$），且 $a$ 不是 $p$ 的倍数时，数论里的**费马小定理（Fermat's Little Theorem）**给出了一条优雅无比的恒等式。

$$a^{p-1} \equiv 1 \pmod p$$

把左边拆出一个 $a$ 来，瞬间变成 $a \cdot a^{p-2} \equiv 1 \pmod p$！对照逆元定义，答案呼之欲出。

$$a^{-1} \equiv a^{p-2} \pmod p$$

直接调用在 [快速幂](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里写好的 `modPow(a, p - 2, p)`，一行代码就能在 $O(\log p)$ 时间和 $O(1)$ 空间内稳稳拿到逆元！唯一红线千万记牢，**模数 $p$ 必须是质数**，一旦 $m$ 是合数（哪怕 $\gcd(a, m) = 1$），费马小定理就会静默算出错误答案。

### 方法二 扩展欧几里得算法（通杀所有互质模数）

当模数 $m$ 是合数时（比如 `m = 10`，或者 RSA 里永远是偶数的欧拉函数 $\varphi(N) = (p - 1)(q - 1)$），费马小定理彻底失灵，必须请出 [欧几里得算法](https://algo.codefather.cn/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里的**扩展欧几里得 `exgcd(a, m)`**。

调用 `exgcd(a, m)` 解出 $a \cdot x + m \cdot y = g$。如果返回的 $g \neq 1$，说明两者不互质、逆元压根不存在；如果 $g = 1$，两边同时对 $m$ 取模后 $m \cdot y$ 直接消失，恰好剩下 $a \cdot x \equiv 1 \pmod m$！由于 `exgcd` 算出来的 $x$ 可能是负数，收尾统一做一次规范化 `((x % m) + m) % m` 就能得到标准正逆元。

我们拿三组典型输入手算对比一遍，把两种方法的适用边界看个明明白白。

| 求逆元目标 | 模数性质与互质检查 | 费马小定理结果 | 扩展欧几里得 `exgcd` 结果 | 最终验算 |
| --- | --- | --- | --- | --- |
| $3^{-1} \bmod 11$ | `11` 是质数，`gcd(3, 11) = 1` | $3^9 \bmod 11 = 4$ | `3*4 + 11*(-1) = 1` → `4` | `3 × 4 = 12 ≡ 1 (mod 11)` |
| $3^{-1} \bmod 10$ | `10` 是合数，`gcd(3, 10) = 1` | $3^8 \bmod 10 = 1$（**错！**） | `3*(-3) + 10*1 = 1` → `7` | `3 × 7 = 21 ≡ 1 (mod 10)` |
| $2^{-1} \bmod 6$ | `gcd(2, 6) = 2 != 1`（不互质） | 不适用 | 返回 `g = 2 != 1`，明确无解 | 偶数模 6 永不等于 1 |

## 线性 O(n) 批量逆元与大数组合数

如果题目需要一口气算出 `1, 2, ..., n` 这 $n$ 个数在质数模 $p$ 下的全部逆元，逐个跑费马快速幂要花 $O(n \log p)$ 时间，当 $n = 10^6$ 时容易卡常超时。数论里藏着两条能把复杂度直接压进严格 **$O(n)$** 的神仙递推！

![顺推阶乘数组、顶端仅用 1 次快速幂再倒推整张阶乘逆元表，实现 O(1) 查询组合数](../../../../assets/whiteboard/modularInverse-comb-batch-zh.jpg)

### 第一条 线性递推单值逆元数组 inv

对于任意整数 $i$（$2 \le i < p$），拿质数 $p$ 除以 $i$ 写成带余除法 $p = k \cdot i + r$，其中商 $k = \lfloor p / i \rfloor$、余数 $r = p \bmod i$（显然满足 $1 \le r < i$）。把这条式子放进模 $p$ 世界里。

$$k \cdot i + r \equiv 0 \pmod p$$

等式两边同时乘以 $i^{-1} \cdot r^{-1}$，神奇的化简瞬间发生，得到 $k \cdot r^{-1} + i^{-1} \equiv 0 \pmod p$。把第一项移到右边，再补上一个 $p$ 保证非负，就是大名鼎鼎的线性逆元递推式！

$$\text{inv}[i] = \left(p - \left\lfloor \frac{p}{i} \right\rfloor\right) \times \text{inv}[p \bmod i] \bmod p$$

因为 $p \bmod i$ 严格小于 $i$，数组里的 `inv[p % i]` 早就已经算好了！初始化 `inv[1] = 1` 后一个简单循环扫到 `n`，严格 $O(n)$ 搞定全部逆元。

### 第二条 阶乘逆元倒推秒算 O(1) 组合数

在面试和竞赛里，你碰到模逆元十次有八次是为了算大数组合数 $C(n, k) \bmod (10^9 + 7)$。其实连上面的递推都还能更省事！

只需要走三步。第一步从 `1` 顺推到 `N` 算出阶乘表 `fact[i] = fact[i - 1] * i % MOD`（耗时 $O(N)$）。第二步**只调用一次快速幂**，算出顶端的阶乘逆元 `invFact[N] = modPow(fact[N], MOD - 2, MOD)`（耗时 $O(\log \text{MOD})$）。第三步从 `N` 倒着推回 `0`，利用恒等式 $\frac{1}{(i - 1)!} = \frac{1}{i!} \times i$，一行就能还原整张逆元表 `invFact[i - 1] = invFact[i] * i % MOD`！

整套预处理只花了 $O(N + \log \text{MOD})$ 时间，之后任意十万次组合数查询全都是三次 $O(1)$ 查表相乘。

$$C(n, k) \bmod p = \text{fact}[n] \times \text{invFact}[k] \bmod p \times \text{invFact}[n - k] \bmod p$$

## 真实工程里模逆元都在干什么

别以为模逆元只出现在算法竞赛的组合数题里，它其实是现代密码学、分布式存储和在线评测后端的核心齿轮。

第一个核心战场是 **RSA 私钥指数求解**。生成 RSA 密钥对时，模数 $N = p \cdot q$ 对应的欧拉函数 $\varphi(N) = (p - 1)(q - 1)$ 必然是偶数（合数），因此 OpenSSL 绝不能套用费马小定理，必须严格通过扩展欧几里得算法计算 $d \equiv e^{-1} \pmod{\varphi(N)}$，确保加密后的密文用私钥 $d$ 做一次模幂就能精准还原原文。

第二个战场是 **椭圆曲线密码（ECC / secp256k1 / Ed25519）**。比特币签名和现代 HTTPS 广泛采用的椭圆曲线运算定义在大质数有限域 $\mathbb{F}_p$ 上。计算曲线上两点相加的斜率 $\lambda = (y_2 - y_1)(x_2 - x_1)^{-1} \bmod p$ 时，核心一步正是求分母差值的模逆元。为了加速批量验签，密码库还会用后面提到的蒙哥马利批量求逆把几十次逆元合并成一次。

第三个战场是 **分布式存储纠删码（Reed-Solomon）与门限密钥共享**。像 Ceph、HDFS、MinIO 这类大规模对象存储为了用更低的冗余成本扛住多块硬盘同时损坏，会把数据切片放进有限域里乘以编码矩阵生成校验块；硬盘损毁重建数据时，引擎必须在有限域里对矩阵求逆，底层依赖的正是乘法逆元。Shamir 秘密共享拆分恢复主密钥时做拉格朗日插值，同样步步离不开模逆元。

第四个战场是 **大数组合计数与精确分数概率评测**。算法平台和统计引擎遇到答案是有理分数 $P / Q$ 的概率期望题时，为了避开浮点数精度误差，行业惯例是要求提交精确整数 $P \cdot Q^{-1} \bmod (10^9 + 7)$，例如在 [网格路径 DP](https://algo.codefather.cn/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里遇到超大网格求路径数，直接套用阶乘逆元秒出精确结果。

## 三种求逆元方案全面对比

把单点双方法和线性批量法并排对比，写代码前花三秒选出最匹配当前模数和查询规模的方案。

| 求解方法 | 模数要求 | 单次 / 批量时间复杂度 | 额外空间 | 最佳适用场景 |
| --- | --- | --- | --- | --- |
| 费马小定理 + 快速幂 | 仅限质数模数 $p$ | 单次 $O(\log p)$ | $O(1)$ | 模数为 $10^9 + 7$ 或 $998244353$ 的单次逆元 |
| 扩展欧几里得 `exgcd` | 任意与 $a$ 互质的整数 $m$ | 单次 $O(\log m)$ | $O(\log m)$ | 模数为合数（如 RSA 的 $\varphi(N)$）或需检测无解 |
| 线性递推 `inv[]` | 质数模数 $p$ | 批量 `1..n` 严格 $O(n)$ | $O(n)$ | 需要频繁读取 `1..n` 任意小整数逆元 |
| 阶乘倒推 `invFact[]` | 质数模数 $p$（且 $n < p$） | 预处理 $O(n + \log p)$，单查 $O(1)$ | $O(n)$ | 高频查询大数组合数 $C(n, k) \bmod p$ |

## 动手实现单点双解法与组合数批量逆元

下面我们依然分两步亲手实现全套工具箱。第一步把费马小定理和扩展欧几里得两种单点求逆元写成清晰对照；第二步升级成线性批量逆元与 $O(1)$ 组合数查询表。

### 1、先写费马小定理与扩展欧几里得双解法

重点留意两个易错点。在 JavaScript 中大模数乘法依然要坚持使用 `BigInt` 防止中间溢出；在 `modInvExgcd` 中拿到解后必须检查 `g === 1` 确认互质，并用 `((x % m) + m) % m` 把负数结果修正进 `[0, m - 1]`。

#### 💻 费马小定理与扩展欧几里得双解法求模逆元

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


单点求逆元跑通后，面对一次需要算几十万个组合数的面试题或统计任务，我们马上用线性批量递推把性能拉满。

### 2、再升级成线性批量逆元与 O(1) 组合数表

下面这份代码同时展示了「`1..n` 线性逆元递推」和「一次快速幂加倒推阶乘逆元」，在 JavaScript 标签页点击「运行代码」即可验算 $C(10, 3) = 120$、$C(100, 50) \bmod (10^9 + 7)$ 等多个经典组合数结果。

#### 💻 线性 O(n) 批量逆元与 O(1) 组合数 C(n, k) mod 10^9+7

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


## 常见变种与高阶技巧

掌握上面两份代码已经能打通九成九的面试与工程需求，再补充三个极其出彩的高阶延伸。

第一种是**任意数组 $O(n + \log p)$ 批量求逆（蒙哥马利技巧）**。假如你手里有一组杂乱无章的大整数 `a[1..n]`（并非连续的 `1..n`），想全部算出它们的模逆元，压根不用调 $n$ 次快速幂！先扫一遍算前缀积 `s[i] = s[i - 1] * a[i] % p`，只用**唯一一次快速幂**算出总积的逆元 `invS[n] = modPow(s[n], p - 2, p)`，接着倒着推回去，每一步同时拿到单个逆元 `invA[i] = invS[i] * s[i - 1] % p` 并更新 `invS[i - 1] = invS[i] * a[i] % p`。这套技巧正是区块链和零知识证明（ZK-SNARK）批量加速有限域除法的看家秘籍。

第二种是**卢卡斯定理（Lucas's Theorem）**。普通阶乘逆元要求 $n < p$，因为一旦 $n \ge p$，阶乘 `n!` 里混进了模数 $p$ 的因子，取模变成 `0` 就再也找不到逆元了。遇到模数 $p$ 很小但 $n$ 很大时，卢卡斯定理把 $n$ 和 $k$ 写成 $p$ 进制按位拆分，把大组合数拆成若干个小于 $p$ 的小组合数相乘。

第三种可以回头对照数组经典题 [除自身以外数组的乘积](https://algo.codefather.cn/problems/238-product-of-array-except-self?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。当数组里可能出现 `0` 导致无法做除法（也不存在模逆元）时，用「前缀积乘以后缀积」完全绕开除法，和刚才的蒙哥马利前缀积思想异曲同工！

## 学完模逆元后推荐继续学什么

拿下模逆元之后，数论专题里的五大基石就彻底合拢成了一张完整的知识网！

第一步回头串联复习 [欧几里得算法](https://algo.codefather.cn/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[快速幂](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [欧拉线性筛](https://algo.codefather.cn/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，你会惊喜地发现它们环环相扣，共同撑起了密码学和数论算法的大厦。

第二步把模运算视角延伸到字符串和动态规划专题，去看 [Rabin-Karp 滚动哈希](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（子串哈希移位和逆元抵消）以及 [网格路径 DP](https://algo.codefather.cn/algorithms/dp/gridDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第三步动手用真题封神。先打开站内的 [不同路径](https://algo.codefather.cn/problems/62-unique-paths?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [杨辉三角](https://algo.codefather.cn/problems/118-pascals-triangle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 试着用刚写的组合数逆元解法对照 DP 思路，再去挑战下方推荐的 LeetCode 1622「奇妙序列」和 LeetCode 1916「统计为蚁群构筑房间的不同顺序」！

## 配套 LeetCode 真题

- [#62 不同路径](https://leetcode.cn/problems/unique-paths/) (Medium)
- [#1622 奇妙序列](https://leetcode.cn/problems/fancy-sequence/) (Hard)
- [#1916 统计为蚁群构筑房间的不同顺序](https://leetcode.cn/problems/count-ways-to-build-rooms-in-an-ant-colony/) (Hard)
- [#1830 使字符串有序的最少操作次数](https://leetcode.cn/problems/minimum-number-of-operations-to-make-string-sorted/) (Hard)
- [#2338 统计理想数组的数目](https://leetcode.cn/problems/count-the-number-of-ideal-arrays/) (Hard)

## 常见问题 (FAQ)

**Q: 为什么取模运算里 (a / b) % m 不能直接写成 ((a % m) / (b % m)) % m？**

因为取模丢掉了商的倍数部分，加减乘运算可以把模数倍数自动消掉，但除法会把模数倍数除以 b 变成非整数余项。比如 (12 / 4) % 5 = 3，但 (12 % 5) / (4 % 5) = 2 / 4 = 0.5，必须改用乘以 b 的模逆元来保持同余。

**Q: 费马小定理和扩展欧几里得求模逆元有什么区别，面试时该背哪一个？**

费马小定理只需要调一次快速幂 modPow(a, p - 2, p)，代码极短但严格要求模数 p 是质数（如 10^9 + 7）；扩展欧几里得解 ax + my = 1 对任意与 a 互质的合数模数都成立，还能直接检测逆元存不存在。两个都不长，建议面试前全部掌握。

**Q: 算大数组合数 C(n, k) mod (10^9 + 7) 时，为什么阶乘逆元比杨辉三角二维 DP 更实用？**

杨辉三角 DP 需要 O(n²) 的时间和空间，n 超过 5000 就会爆内存或超时；而「顺推阶乘 + 一次快速幂 + 倒推阶乘逆元」仅需 O(n) 时间与 O(n) 空间，哪怕 n = 10^6 也能几十毫秒预处理完并以 O(1) 回答任意查询。

**Q: 当题目给的质数模数 p 比组合数里的 n 还小（n >= p）时，阶乘逆元失效怎么办？**

当 n >= p 时，n! 中包含因子 p，取模后变成 0 无法直接求逆元。此时应使用卢卡斯定理（Lucas's Theorem），递归计算 C(n, k) ≡ C(n % p, k % p) * C(floor(n / p), floor(k / p)) (mod p)，只对小于 p 的部分查阶乘逆元表即可。

**Q: 如果有一组互不连续的大整数数组 [a1, a2, ..., an] 都要对质数 p 求逆元，怎么做到只用一次快速幂？**

使用蒙哥马利批量求逆技巧。先算前缀积 s[i] = a1 * ... * ai mod p，调用一次快速幂算出总积逆元 invS = modPow(s[n], p - 2, p)，再从右往左倒推 invA[i] = invS * s[i - 1] % p 并更新 invS = invS * a[i] % p，总复杂度仅 O(n + log p)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
