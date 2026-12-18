# 快速幂（二进制幂） (Binary Exponentiation)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

快速幂（二进制幂，Binary Exponentiation）通过把指数拆成二进制位，配合底数反复平方，把原本需要 $O(n)$ 次连乘的幂运算一举压到 $O(\log n)$ 时间与 $O(1)$ 空间，哪怕指数高达 $10^{18}$ 也只需大约 60 次乘法。

它不仅适用于整数取模幂运算和浮点负指数求幂，只要运算满足结合律，还能无缝推广到矩阵乘法，在 $O(k^3 \log n)$ 内秒算超大步长的斐波那契数列和状态转移。编码时务必防住负指数 INT_MIN 溢出以及大模数相乘前的中间溢出。

在真实工程里，HTTPS 的 RSA 加密验签、Diffie-Hellman 密钥交换、Miller-Rabin 素性检测和图上定长路径统计全都重度依赖快速幂。新手最先要建立的核心直觉，是「按指数的二进制位挑出需要乘进答案的 2 次幂组件」，让底数每轮自乘翻倍、指数每轮右移减半。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(log n)` | `O(1)` | `O(log n)` |

![快速幂（二进制幂） Whiteboard Diagram](../../../../assets/whiteboard/fastPower-zh.jpg)

## 用翻倍合成看懂二进制快速幂

鱼皮在给「面试鸭」后台写一道组合计数校验脚本时，需要计算 $3^{13} \bmod 1000$。最朴素的想法是写个循环把 `3` 连乘 13 遍。指数才 13 当然毫秒出结果，可要是业务或加密算法丢给你一个 $10^{18}$ 级别的指数，连乘循环跑上几十年都算不完！

换个玩游戏合成装备的思路，事情立刻就不一样了。你手里有一把基础攻击力 `3` 的武器，两把自乘合成 $3^2 = 9$，再自乘合成 $3^4 = 81$，再自乘合成 $3^8 = 6561$。短短 3 次平方，威力就已经飙升到 8 次方。

现在回头看指数 `13`，把它写成二进制是 $(1101)_2$，拆成 2 的幂次相加就是 `13 = 8 + 4 + 1`。根据指数加法变乘法的性质，直接挑出二进制位为 `1` 的那几件装备乘在一起就行，二进制位为 `0` 的 $3^2$ 压根不用往结果里乘！

$$3^{13} = 3^{8 + 4 + 1} = 3^8 \times 3^4 \times 3^1 = 6561 \times 81 \times 3 = 1{,}594{,}323$$

像这样把指数拆成二进制位、让底数每轮自己乘自己倍增的算法，就是**快速幂（Binary Exponentiation）**。任何正整数 $n$ 的二进制表示都只有 $\lfloor \log_2 n \rfloor + 1$ 位，哪怕 $n = 10^{18}$，二进制也不过短短 60 位，最多 60 次平方加 60 次乘法就能瞬间收工。

## 手算推演与复杂度优势分析

为了把位运算循环彻底看透，我们拿 `modPow(3, 13, 1000)` 一步步手算一遍。初始化答案 `ans = 1`，当前倍增底数 `base = 3 % 1000 = 3`，指数 `exp = 13`（二进制 `1101`）。

![指数 13 的二进制位 (1101)₂ 控制底数自乘与按位累乘进答案](../../../../assets/whiteboard/fastPower-binary-bits-zh.jpg)

| 轮次 | 当前 `exp`（二进制） | 最低位 `exp & 1` | 是否乘进 `ans` | 更新后 `ans` | 底数自乘 `base = base² % 1000` | 右移 `exp >> 1` |
| --- | --- | --- | --- | --- | --- | --- |
| 第 1 轮 | `13`（`1101`） | `1` | 乘 `3` | `1 * 3 = 3` | `3 * 3 = 9` | `6`（`110`） |
| 第 2 轮 | `6`（`110`） | `0` | 跳过 | `3` | `9 * 9 = 81` | `3`（`11`） |
| 第 3 轮 | `3`（`11`） | `1` | 乘 `81` | `3 * 81 = 243` | `81 * 81 % 1000 = 561` | `1`（`1`） |
| 第 4 轮 | `1`（`1`） | `1` | 乘 `561` | `243 * 561 % 1000 = 323` | `561 * 561 % 1000 = 721` | `0`（循环结束） |

核对一下真实结果 $3^{13} = 1{,}594{,}323$，对 1000 取模刚好就是 `323`！注意看表格里每轮的节奏，无论最低位是不是 `1`，底数每一轮都要稳定自乘翻倍准备下一位，同时指数右移一位扔掉处理完的最低位，只有最低位是 `1` 时才把当前 `base` 乘进 `ans`。

| 实现方式 | 时间复杂度 | 空间复杂度 | 核心特点 |
| --- | --- | --- | --- |
| 朴素循环连乘 | $O(n)$ | $O(1)$ | 指数超 $10^8$ 即超时，无法胜任密码学与竞赛 |
| 递归版快速幂 | $O(\log n)$ | $O(\log n)$ | 按 `n/2` 分治好理解，存在递归栈帧开销 |
| 迭代二进制快速幂 | $O(\log n)$ | $O(1)$ | 工程与面试黄金模板，零栈开销且位运算极快 |
| $k \times k$ 矩阵快速幂 | $O(k^3 \log n)$ | $O(k^2)$ | 一口跨越线性递推和图路径的超大步数 |

## 负指数溢出与大模数安全防线

快速幂骨架只有七八行，但在大厂面试和真实后端系统里，八成以上的翻车都栽在**整数溢出**上。这里必须把两道防线彻底焊牢。

第一道防线针对**负指数与 32 位最小整数 `INT_MIN`**（LeetCode 50 `Pow(x, n)` 经典坑）。遇到负指数时，直觉上会把 `x` 变成 `1 / x`、把 `n` 变成 `-n`。可一旦测试用例塞进 32 位有符号整数最小值 $n = -2^{31} = -2147483648$，直接写 `n = -n` 立刻溢出！因为 32 位正数上限只有 $2^{31} - 1 = 2147483647$。正确做法是在 C++、Java 里先把 `n` 提升成 64 位 `long long` / `long` 再取反，在 JavaScript 里则直接用浮点 `Number`（安全覆盖到 $2^{53} - 1$）并用 `Math.floor(exp / 2)` 替代 32 位右移 `>>`，因为 JS 的 `>>` 会把数字强截成 32 位有符号整数！

第二道防线针对**大模数相乘前的中间溢出**。写取模快速幂 `(a * b) % mod` 时，即便 `a` 和 `b` 都已经小于 `mod`，它俩一相乘最大能冲到 `mod²`。

这个坑在 JavaScript 里隐蔽到离谱！JS 的普通 `Number` 只能精确表示到 $2^{53} - 1 \approx 9 \times 10^{15}$。面对刷题最常见的模数 $10^9 + 7$，两个接近 $10^9$ 的数相乘直接达到 $10^{18}$，远远超过 $2^{53}$，JS 不会报错，只会静悄悄丢掉低位精度让你怎么查都找不出 Bug！**所以在 JS 和 TypeScript 里做大模数乘法，务必统一切换为 `BigInt`。**

在 C++ 里，如果 `mod <= 10^9 + 7`，64 位 `long long`（上限约 $9.2 \times 10^{18}$）刚好兜得住 `mod²`；可一旦 `mod` 本身达到 $10^{18}$（比如 64 位 Miller-Rabin 素性测试），就需要用 `(__int128)a * b % mod`，或者用纯加法的「龟速乘（二进制乘法）」来保平安。

## 从标量升级到矩阵快速幂

理解了「快速幂只依赖乘法结合律」这个本质后，一扇超级宽广的大门就打开了。既然矩阵乘法同样满足结合律，把普通数字替换成方阵、把初值 `1` 替换成单位矩阵 $I$，整套循环一行结构都不用改！

![2×2 斐波那契转移矩阵 M 反复平方实现 O(log n) 跨越式状态转移](../../../../assets/whiteboard/fastPower-matrix-fib-zh.jpg)

来看最经典的降维打击案例，在 [斐波那契与 DP 入门](https://algo.codefather.cn/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里，普通动态规划需要 $O(n)$ 一步步递推。可如果题目让你求第 $n = 10^{18}$ 项斐波那契数对 $10^9 + 7$ 取模，$O(n)$ 直接超时。我们把递推式 $F(n+1) = F(n) + F(n-1)$ 装进一个 $2 \times 2$ 转移矩阵里。

$$\begin{pmatrix} F(n+1) \\ F(n) \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} \begin{pmatrix} F(n) \\ F(n-1) \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}^n \begin{pmatrix} 1 \\ 0 \end{pmatrix}$$

把 $2 \times 2$ 矩阵 $M$ 做一次快速幂 $M^n$，只需要约 60 次微型矩阵乘法，就能瞬间跨越 $10^{18}$ 步拿到精确结果！凡是固定阶数的线性递推（比如爬楼梯一次走 1/2/3 步、泰波那契数列、状态数不多的自动机计数 DP），全部能用矩阵快速幂把 $O(n)$ 碾压成 $O(k^3 \log n)$。

## 真实工程里快速幂都在干什么

快速幂绝对是数论算法里在现代互联网基础设施中出场率最高的一位，每天你打开浏览器就已经调用过成千上万次。

第一个核心战场是 **RSA 加密解密与 TLS 数字签名**。每次访问 HTTPS 网站建立安全连接，客户端和服务器都需要计算类似 $c = m^e \bmod N$ 与 $m = c^d \bmod N$ 的 2048 位大整数模幂运算。如果没有快速幂，哪怕动用全球所有超算也算不完一次连乘；靠着二进制快速幂，手机 CPU 几毫秒内就能完成整套加解密与证书验签。

第二个战场是 **Diffie-Hellman（DH / ECDHE）密钥交换协议**。双方在公开网络上各自选定私钥 $a$、$b$，通过快速幂公开交换 $g^a \bmod p$ 和 $g^b \bmod p$，最终在不暴露私钥的前提下共同算出共享会话密钥 $g^{ab} \bmod p$。现在更流行的椭圆曲线密钥交换（ECDHE），底层「倍点加（Double-and-Add）」也是把快速幂里的平方和乘法平移成了椭圆曲线上的倍点和点加。

第三个战场是 **大质数生成与 Miller-Rabin 素性检测**。密码库（如 OpenSSL）生成 1024 位以上随机质数时，没法靠试除法验证，直接借助费马与二次探测原理反复计算 $a^d \bmod n$，靠毫秒级快速幂把伪质数瞬间筛出去。

第四个战场是 **马尔可夫链长期稳态与图上 $k$ 步路径统计**。在推荐系统用户状态迁移预测、随机游走概率仿真以及图论里统计「从节点 $u$ 恰好走 $T$ 步到达节点 $v$ 的方案数」时，把转移矩阵或邻接矩阵拿去做快速幂 $A^T$，一步就能跨过百万级时间步。

## 容易搞混的求幂方案怎么选

很多刚学编程的同学会纳闷，编程语言自带的 `Math.pow(a, n)` 或 `**` 运算符不是一行就能搞定吗，为什么还要专门手写快速幂？

关键差别在于**精度上限与中途取模能力**。`Math.pow` 返回的是 IEEE 754 双精度浮点数，只要结果超过 $2^{53}$ 就会悄悄丢掉个位数精度，超过 $2^{1024}$ 直接炸成 `Infinity`，根本无法在每一步乘法后及时 `% mod`。举个例子，想算 $2^{100000} \bmod (10^9 + 7)$，`Math.pow` 当场返回 `NaN`，而手写模幂几十纳秒就给准答案。只有 Python 内置的三参数 `pow(base, exp, mod)` 在底层用 C 实现了大整数快速幂，在 Python 工程里可以直接放心调用。

## 动手实现安全模幂与矩阵快速幂

下面我们分两步把快速幂的两大核心形态全部敲透。先写兼容 `BigInt` 防溢出取模与浮点负指数的基础版，再升级成 $2 \times 2$ 矩阵快速幂。

### 1、先写 BigInt 防溢出的快速幂与负指数求幂

请重点留意两个细节。在 JavaScript 的 `modPow` 里全程使用 `BigInt`，彻底避开 $10^{18} > 2^{53}$ 的隐性精度丢失；在浮点版 `myPow` 里先处理负指数，并且用 `Math.floor(e / 2)` 规避 JS 32 位位运算截断陷阱。

#### 💻 BigInt 安全模幂与负指数快速幂（Pow）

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


把标量快速幂吃透之后，只要把「数字相乘」替换成「矩阵相乘」，把初始值 `1` 替换成「对角线全 1 的单位矩阵」，你立刻就解锁了降维打击超大步长线性递推的能力。

### 2、再升级成计算第 N 项斐波那契的矩阵快速幂

下面这份代码用完全相同的二进制拆解框架，在不到 60 次 $2 \times 2$ 矩阵乘法内算出 $F(10^{18}) \bmod (10^9 + 7)$，欢迎点击「运行代码」亲自感受对数级跨越的速度。

#### 💻 2×2 矩阵快速幂 O(log n) 算超大斐波那契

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


## 常见变种与高阶推广

快速幂的「按二进制位翻倍跳步」思想极有生命力，衍生出好几个大厂高频高阶用法。

第一种是**密码学常量时间蒙哥马利阶梯（Montgomery Ladder）**。普通快速幂只在比特位为 `1` 时才做额外乘法，黑客可以通过精密监测芯片功耗或耗时猜出私钥的二进制位（侧信道攻击）。硬件安全库会改用每轮固定同时执行一次乘法和一次平方的蒙哥马利阶梯，让比特 `0` 和比特 `1` 的执行轨迹完全一致。

第二种是**费马小定理求 [模逆元](https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**。当模数 $p$ 为质数时，直接调用 `modPow(a, p - 2, p)` 一行代码就能拿到乘法逆元，把模运算除法变成乘法。

第三种是**树上倍增算法**。在求二叉树或多叉树的 [最近公共祖先（LCA）](https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与静态区间最值的 [稀疏表（ST 表）](https://algo.codefather.cn/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里，预处理出每个节点往上跳 $2^0, 2^1, 2^2, \dots$ 步到达的位置，再按距离的二进制位组合跳步，底层逻辑和快速幂如出一辙！

## 学完快速幂后推荐继续学什么

手写完标量快速幂和矩阵快速幂，你的数论功底已经上了一个大台阶，推荐顺着下面三条线继续推进。

第一步立刻去学 [模逆元](https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲眼看看 `modPow(a, p - 2, p)` 怎么在组合数和取模除法里大放异彩。

第二步复习 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [分治算法思想](https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把按位拆解和减治思想打通成体系。

第三步趁热打铁刷题巩固。先拿站内的 [爬楼梯](https://algo.codefather.cn/problems/70-climbing-stairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 试着用刚写的矩阵快速幂挑战 $n = 10^{18}$ 的进阶版本，再去刷下方推荐的 LeetCode 50「Pow(x, n)」、LeetCode 372「超级次方」和 LeetCode 1922「统计好数字的数目」。

## 配套 LeetCode 真题

- [#50 Pow(x, n)](https://leetcode.cn/problems/powx-n/) (Medium)
- [#372 超级次方](https://leetcode.cn/problems/super-pow/) (Medium)
- [#1922 统计好数字的数目](https://leetcode.cn/problems/count-good-numbers/) (Medium)
- [#70 爬楼梯](https://leetcode.cn/problems/climbing-stairs/) (Easy)
- [#1137 第 N 个泰波那契数](https://leetcode.cn/problems/n-th-tribonacci-number/) (Easy)

## 常见问题 (FAQ)

**Q: 快速幂为什么能把 O(n) 降到 O(log n)，递归版和迭代版该选哪一个？**

每轮循环指数都会通过右移减半（从 n 变到 n/2），最多 log2(n) + 1 轮就能降到 0。工程和面试都更推荐迭代版，因为它空间复杂度严格是 O(1)，没有递归调用栈开销，代码也只有七八行。

**Q: C++ 计算 64 位大模数（如 mod = 10^18）的快速幂时，long long 也会溢出怎么办？**

在 64 位 GCC/Clang 环境下可以直接强转成 128 位整数 (__int128)a * b % mod，既快又简洁；如果在不支持 __int128 的编译器上，可以把乘法拆成二进制加法形式的「龟速乘（mulMod）」，用 O(log mod) 次加法安全完成单次模乘。

**Q: 指数超级大（比如以数组形式给出 1000 位十进制数，像 LeetCode 372）怎么求模幂？**

有两种经典办法。一是逐位十进制秦九韶拆解，从高位到低位迭代 ans = modPow(ans, 10, m) * modPow(a, digit, m) % m；二是在底数和模数互质时利用欧拉定理把超大指数先对 φ(m) 取模降维，再跑一次普通快速幂即可。

**Q: 什么样的递推问题能用矩阵快速幂加速？**

只要第 n 项状态可以表示成前面固定 k 项的常系数线性组合（如斐波那契、爬楼梯、固定状态数的计数 DP，以及图上走 T 步的路径数或最短路热带半环变体），而且 k 较小（通常 k <= 100）但步数 n 极大（如 10^9 到 10^18），就能用矩阵快速幂把 O(k²n) 降到 O(k³ log n)。

**Q: 为什么密码学里的快速幂还要区分「普通二进制法」和「蒙哥马利阶梯」？**

普通二进制快速幂只在私钥比特位为 1 时才执行乘法分支，攻击者通过测量耗时差异或电磁功耗波形就能反推出私钥的每一位。蒙哥马利阶梯无论比特是 0 还是 1 都执行完全相同的操作序列，实现常量时间防护侧信道泄漏。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
