# 欧几里得算法（GCD） (Euclidean GCD)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

欧几里得算法（辗转相除法）通过反复用较大数对较小数取余，在 $O(\log \min(a, b))$ 时间和 $O(1)$ 空间内算出两个整数的最大公约数（GCD），顺带还能推导出最小公倍数（LCM）和求解贝祖等式的扩展欧几里得算法。

它的核心优势是迭代步数增长极慢，哪怕面对 $10^{18}$ 级别的 64 位整数也只需不到 90 次取余，同时完全不依赖昂贵的质因数分解。唯一要注意的是计算 LCM 必须先除后乘防溢出，遇到负数先取绝对值。

在真实工程里，RSA 密钥生成里的互质校验与私钥求解、音视频采样率分数化简、定时任务周期对齐以及数组原地轮转都在用到它。新手最先要刻进脑子里的核心直觉，是「余数不改变公约数集合」，每做一次取余问题规模就会骤降，直到余数归零得出答案。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(log min(a,b))` | `O(1)` | `O(log min(a,b))` |

![欧几里得算法（GCD） Whiteboard Diagram](../../../../assets/whiteboard/gcd-zh.jpg)

## 从办公室铺方砖看懂辗转相除

鱼皮最近给「鱼厂」新租的办公室装修，储藏室地面是个长 48 分米、宽 18 分米的长方形。装修师傅问鱼皮，想用同一种尺寸的正方形瓷砖严丝合缝铺满整块地板，一片都不切碎，而且瓷砖边长要尽可能大，该买多大尺寸的砖？

如果你从 18 分米往下逐个数字试着去整除 48 和 18，数字小还能凑合，要是换成 10 亿级别的整数，暴力遍历早就跑超时了。两千多年前的古希腊数学家欧几里得，用铺地砖一样的画面感给出了极速解法。

既然地面宽 18 分米，我们先拿 18×18 的大正方形瓷砖往里铺。48 里面正好能严丝合缝塞下 2 块，只剩下右边一条 18×12 的长方形空地。

仔细想想，任何能把原来 48×18 大地板严丝合缝铺满的小方砖，肯定也能刚好铺满前面那两块 18×18 的区域，顺理成章也一定能严丝合缝铺满剩下的 18×12 空地！反过来，能铺满 18×12 空地和 18×18 区域的方砖，自然也能铺满整块 48×18 地板。

所以原问题瞬间缩小成了「给 18×12 铺最大方砖」。顺着同一套办法继续铺，18×12 里铺下 1 块 12×12 后剩 12×6；接着在 12×6 里正好严丝合缝塞进 2 块 6×6 的方砖，再也没有余料！

这块正好卡住的边长 6，就是 48 和 18 的**最大公约数（Greatest Common Divisor，简称 GCD）**。把刚才的几何直觉写成严谨代数证明，干净利落到让人拍案。设 $a = q \cdot b + r$（其中 $r = a \bmod b$），任意同时整除 $a$ 和 $b$ 的整数 $d$，必然整除线性组合 $r = a - q \cdot b$；反之，任意同时整除 $b$ 和 $r$ 的整数 $d$，也必然整除 $a = q \cdot b + r$。两组数的公约数集合完全一致，最大公约数自然相等。

$$\gcd(a, b) = \gcd(b, a \bmod b)$$

**只要反复用余数替换较大数，公约数集合纹丝不动，直到其中一个数归零，剩下的非零数就是最大公约数。**

## 手算推演与斐波那契最坏步数

为了看清每一步变量怎么流转，我们把 `gcd(48, 18)` 的完整迭代过程拆进一张推演表里。

![48×18 矩形逐步切出 18×18、12×12 与 6×6 方砖直观展示余数不变量](../../../../assets/whiteboard/gcd-tiling-invariance-zh.jpg)

| 轮次 | 当前 `a` | 当前 `b` | 商 `q = a / b` | 余数 `r = a % b` | 下一轮问题 |
| --- | --- | --- | --- | --- | --- |
| 第 1 轮 | `48` | `18` | `2` | `12` | `gcd(18, 12)` |
| 第 2 轮 | `18` | `12` | `1` | `6` | `gcd(12, 6)` |
| 第 3 轮 | `12` | `6` | `2` | `0` | `gcd(6, 0)` |
| 终止 | `6` | `0` | 循环结束 | 命中基准 | 返回 `6` |

刚接触的同学常常会好奇，如果一开始传入的是较小数在前、较大数在后，比如 `gcd(18, 48)`，需要提前手动交换大小吗？完全不用！第 1 轮计算 `18 % 48 = 18`，下一轮会自动变成 `gcd(48, 18)`，只多花一次微不足道的取余就自动纠偏了。

那辗转相除法为什么能跑出 $O(\log \min(a, b))$ 的惊人速度呢？这里藏着一个非常漂亮的「两步减半」性质。

当 $a \ge b$ 时，我们分两种情况看余数 $r = a \bmod b$ 的大小。如果 $b \le a / 2$，由于余数严格小于除数，直接满足 $r < b \le a / 2$；如果 $b > a / 2$，那么商一定是 $1$，余数 $r = a - b < a / 2$。无论哪种情况，**每做一次有效取余，原本较大的数 $a$ 至少缩小一半以上！** 每隔两轮，一对数字就会双双砍半，因此总迭代次数被牢牢封死在对数级别。

数学史上著名的拉梅定理（Lamé's Theorem）甚至找出了最难缠的最坏输入，那就是**相邻的两个斐波那契数**，比如 `gcd(89, 55)`。因为相邻斐波那契数每一轮相除的商永远都是最小的正整数 `1`，缩小得最慢。但即便把这种最坏输入拉到 64 位整数上限 $10^{18}$ 左右，由于第 92 项斐波那契数就已经冲破了 $2^{63}$，整个循环在极端情况下也绝不会超过 90 轮！

顺带白捡一个高频公式，拿最大公约数可以瞬间算出**最小公倍数（Least Common Multiple，简称 LCM）**。由于两数乘积等于最大公约数与最小公倍数之积，写成代码时一定要记住**先除后乘**。

$$\text{lcm}(a, b) = \frac{a}{\gcd(a, b)} \times b$$

千万别顺手写成 `(a * b) / gcd(a, b)`，在 C++、Java 或 Go 里，`a * b` 还没来得及除就可能冲破 64 位整数上限直接溢出变成负数。

| 算法与操作 | 时间复杂度 | 空间复杂度 | 核心说明 |
| --- | --- | --- | --- |
| 欧几里得算法（迭代版） | $O(\log \min(a, b))$ | $O(1)$ | 工程与面试默认首选，零栈帧开销 |
| 欧几里得算法（递归版） | $O(\log \min(a, b))$ | $O(\log \min(a, b))$ | 代码三行极简，依赖系统调用栈 |
| 最小公倍数（先除后乘） | $O(\log \min(a, b))$ | $O(1)$ | 需特判 `a == 0` 或 `b == 0` 返回 `0` |
| 扩展欧几里得（exgcd） | $O(\log \min(a, b))$ | $O(\log \min(a, b))$ | 同时求出 `g` 与贝祖系数 `(x, y)` |

## 贝祖定理与扩展欧几里得算法

光会算最大公约数只发挥了欧几里得一半的功力。把视野稍微抬高一层，就会遇见数论里极其重要的**贝祖定理（Bézout's Identity）**。

![扩展欧几里得递归下探与回代更新贝祖系数 (x, y) 完整路径](../../../../assets/whiteboard/gcd-exgcd-backtrack-zh.jpg)

定理说得非常直白，对于任意不全为零的整数 $a$ 和 $b$，一定存在一对整数 $x$ 和 $y$，满足下面这条线性等式。

$$a \cdot x + b \cdot y = \gcd(a, b)$$

换句话说，给你一个 48 升的大水壶和一个 18 升的小水壶（经典面试题 LeetCode 365「水壶问题」），通过反复灌满、倒掉和互相倾倒，你能量出的所有水量必然都是 $\gcd(48, 18) = 6$ 升的整数倍！一般地，不定方程 $ax + by = c$ 存在整数解的充要条件，就是 $\gcd(a, b)$ 能够整除 $c$。

怎么把具体的整数系数 $(x, y)$ 算出来呢？顺着辗转相除的递归路径走到终点再往回倒推，就能得到大名鼎鼎的**扩展欧几里得算法（Extended GCD，简称 exgcd）**。

当递归走到最底层 `b == 0` 时，等式变成 $a \cdot x + 0 \cdot y = a$，显然直接返回一组特解 $x = 1, y = 0$。

回到上一层时，子问题 `exgcd(b, a % b)` 已经帮我们算出了满足下面等式的 $(g, x_1, y_1)$。

$$b \cdot x_1 + (a \bmod b) \cdot y_1 = g$$

把余数拆回整除表达式 $a \bmod b = a - \lfloor a / b \rfloor \cdot b$ 代进去整理同类项，神奇的递推式立刻浮出水面。

$$b \cdot x_1 + \left(a - \left\lfloor \frac{a}{b} \right\rfloor b\right) y_1 = a \cdot y_1 + b \cdot \left(x_1 - \left\lfloor \frac{a}{b} \right\rfloor y_1\right) = g$$

对照目标式 $ax + by = g$ 的系数，当前层答案一行就能算出，也就是 $x = y_1$ 且 $y = x_1 - \lfloor a / b \rfloor \cdot y_1$。

我们拿刚才的 `exgcd(48, 18)` 完整回代一次，亲眼验算它有多准。

| 回代层级 | 当前 `(a, b)` | 商 `q = floor(a / b)` | 子层返回 `(x1, y1)` | 当前计算 `(x, y)` | 等式验算 |
| --- | --- | --- | --- | --- | --- |
| 触底基准 | `(6, 0)` | 无 | 触底直接返回 | `(1, 0)` | `6 * 1 + 0 * 0 = 6` |
| 回代第 1 步 | `(12, 6)` | `2` | `(1, 0)` | `x = 0, y = 1 - 2 * 0 = 1` | `12 * 0 + 6 * 1 = 6` |
| 回代第 2 步 | `(18, 12)` | `1` | `(0, 1)` | `x = 1, y = 0 - 1 * 1 = -1` | `18 * 1 + 12 * (-1) = 6` |
| 回代收尾 | `(48, 18)` | `2` | `(1, -1)` | `x = -1, y = 1 - 2 * (-1) = 3` | `48 * (-1) + 18 * 3 = 6` |

你看，`48 × (-1) + 18 × 3 = -48 + 54 = 6`，丝毫不差！这套算法正是后续计算通用 [模逆元](https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 RSA 私钥的底层发动机。

## 真实工程里欧几里得都在干什么

别把欧几里得算法当成小学数学课的专属回忆，它在现代密码学、音视频处理、分布式调度和底层算法库里天天都在默默运转。

第一个核心战场是 **RSA 与非对称密码学密钥生成**。当你用 HTTPS 访问网站时，服务端生成 RSA 密钥对需要挑选公钥指数 $e$，让它和欧拉函数 $\varphi(N)$ 满足互质条件 $\gcd(e, \varphi(N)) = 1$，接着直接调用扩展欧几里得算法解出 $e \cdot d + \varphi(N) \cdot k = 1$，把拿到的正整数 $d$ 当成绝对保密的私钥指数。

第二个战场是 **音视频重采样与定时任务同步**。播放器把 44.1 kHz 的音乐转成 48 kHz 输出时，底层重采样滤波器会先算出 $\gcd(44100, 48000) = 300$，把比例化简为精准的最简整数比 `147 : 160`，避免浮点数累计漂移导致音画不同步。像「编程导航」后台做多路定时监控巡检时，多个不同间隔周期的心跳任务何时会在同一时刻撞车触发峰值负载，也是拿 `lcm` 提前算清对齐周期的。

第三个战场是 **图形渲染宽高比与精确有理数运算**。视频剪辑工具和前端响应式布局在识别 `3840 × 2160` 屏幕时，同除以 $\gcd(3840, 2160) = 240$ 瞬间得到标准的 `16 : 9` 比例。金融计费系统或 CAD 几何引擎为了避开二进制浮点数误差，常用分子分母组成有理数类，每次加减乘除完顺手拿 GCD 约分，彻底防止数值膨胀溢出。

第四个战场是 **数组原地轮转与开放寻址步长校验**。把长度为 $n$ 的数组向右轮转 $k$ 格（LeetCode 189）且只用 $O(1)$ 额外空间时，按步长 $k$ 跳着搬移元素，整个数组会天然拆成恰好 $\gcd(n, k)$ 条互不相交的循环链。同理，在 [开放寻址哈希表](https://algo.codefather.cn/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的双重哈希探测里，只有探测步长与桶总数互质（$\gcd(\text{step}, m) = 1$），探测序列才能不重不漏扫遍全部槽位。

## 容易搞混的三种求公约数写法

面试和实际编码时，除了标准取余版欧几里得算法，还有两种近亲写法经常被拿来一起讨论，分清它们的边界能帮你避免踩坑。

| 算法版本 | 核心操作 | 最坏时间复杂度 | 典型痛点与适用场景 |
| --- | --- | --- | --- |
| 朴素枚举法 | 从 `min(a, b)` 往下逐个试除 | $O(\min(a, b))$ | 数值超 $10^7$ 立刻超时，仅作概念对照 |
| 更相减损术（纯减法） | 反复用大数减小数 `gcd(a - b, b)` | $O(\max(a, b))$ | 遇 `gcd(10^9, 1)` 会循环十亿次退化 |
| 欧几里得取余版 | 反复取模 `gcd(b, a % b)` | $O(\log \min(a, b))$ | 代码短、速度稳，通用业务与面试首选 |
| Stein 二进制 GCD | 全程用移位与减法消除因子 2 | $O(\log \min(a, b))$ | 规避昂贵硬件除法，适合大整数库与嵌入式 |

你看表格就明白，我国古代《九章算术》记载的「更相减损术」虽然原理等价，但每次只减一次除数，遇上 `a` 很大而 `b = 1` 时会退化成线性遍历；欧几里得取余相当于一口气把多次相同减法合并成一次取模。至于 **Stein 二进制算法**，则在无法快速执行硬件整数除法的超长高精度大整数（BigInt 底层如 GMP 库）场景下大显身手，只靠 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 右移和减法就能跑出同等对数复杂度。

## 动手实现迭代版与扩展欧几里得

理论吃透之后，我们分两步把这套数论基石落到代码里。第一步写出零递归栈、负数安全且防 LCM 溢出的迭代版 GCD 工具箱；第二步顺势升级成能解线性不定方程的扩展欧几里得算法。

### 1、先写防溢出的迭代 GCD 与 LCM

编写基础版时盯紧三个细节，入参先取绝对值避免不同语言负数取余符号差异，`lcm` 严格先除后乘，并且把 `a === 0 || b === 0` 提前兜底返回 `0`。下面代码支持切换六种主流语言，在 JavaScript 标签页点击「运行代码」即可现场验证全部边界用例。

#### 💻 迭代版欧几里得 GCD 与防溢出 LCM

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


把基础版跑通之后，再想一步。如果题目问你「给你 48 升和 18 升两个壶，怎么通过整数次倒水恰好凑出 6 升甚至 12 升」，单靠 `gcd` 只能回答「能不能凑出来」，却给不出具体操作次数。

### 2、再升级成求解贝祖等式的扩展欧几里得

这时候扩展欧几里得 `exgcd` 就派上用场了。只需在递归返回时顺手按 `x = y1`、`y = x1 - floor(a / b) * y1` 更新一对系数，就能同步拿到最大公约数 `g` 和贝祖特解 `(x, y)`，再把特解整体放大 `c / g` 倍即可解出任意合法的线性不定方程 $ax + by = c$。

#### 💻 扩展欧几里得（exgcd）与线性不定方程求解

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


你可以点击「编辑代码」，把 `exgcd(48, 18)` 换成 `exgcd(17, 3120)`（这正是一组迷你 RSA 公钥与欧拉函数参数），亲眼看看算出来的 `x` 归一化后是不是瞬间得到了 RSA 私钥指数 `2753`！

## 常见衍生变种与工程延伸

打通标准 GCD 和扩展欧几里得后，你会发现它们在数据结构和竞赛工程里衍生出了好几种高频组合。

第一种是**多元素最大公约数**。由于 GCD 满足结合律，求整个数组的最大公约数只需拿前缀结果依次迭代 `g = gcd(g, nums[i])`，只要中途 `g` 已经降到 `1`，就能立刻提前剪枝退出循环，大幅省时。

第二种是**区间静态与动态 GCD 查询**。因为 `gcd(x, x) = x` 具备幂等性（重叠区间重复计算不影响结果），针对静态数组的任意区间 `[L, R]` 求 GCD，可以配合 [稀疏表（ST 表）](https://algo.codefather.cn/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 实现 $O(1)$ 毫秒级响应；如果数组元素会动态修改，则换成 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 在 $O(\log n)$ 内实时维护。

第三种是**中国剩余定理（CRT）与同余方程组**。当密码学或调度系统需要同时满足多组不同模数的余数约束时，底层正是反复调用 `exgcd` 把两条同余方程两两合并求解。

## 学完欧几里得后推荐继续学什么

趁着对辗转相除和贝祖定理的手感正热，建议沿着下面这条清晰路线把数论全家桶串起来。

第一步直接攻克 [模逆元](https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，你会立刻看到刚才写的 `exgcd` 怎么优雅解决「取模世界里的除法难题」，顺便把 RSA 私钥推导的拼图彻底补全。

第二步联动学习 [快速幂](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [埃拉托斯特尼筛法](https://algo.codefather.cn/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把数论面试最常考的求幂、筛质数、求公约数三板斧全部打通。

第三步马上找真题验证手感。你可以先去站内刷 [轮转数组](https://algo.codefather.cn/problems/189-rotate-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 亲手体会 `gcd(n, k)` 决定原地环数的妙处，再把下方关联的 LeetCode 1071「字符串的最大公因子」和 LeetCode 365「水壶问题」一举拿下。

## 配套 LeetCode 真题

- [#1071 字符串的最大公因子](https://leetcode.cn/problems/greatest-common-divisor-of-strings/) (Easy)
- [#1979 找出数组的最大公约数](https://leetcode.cn/problems/find-greatest-common-divisor-of-array/) (Easy)
- [#365 水壶问题](https://leetcode.cn/problems/water-and-jug-problem/) (Medium)
- [#914 卡牌分组](https://leetcode.cn/problems/x-of-a-kind-in-a-deck-of-cards/) (Easy)
- [#1250 检查好数组](https://leetcode.cn/problems/check-if-it-is-a-good-array/) (Hard)

## 常见问题 (FAQ)

**Q: 为什么欧几里得算法计算 gcd(a, b) 时，不需要提前判断 a 和 b 谁大谁小？**

当 a 小于 b 且都是正整数时，第一轮取余 a % b 的结果恰好就是 a 本身，赋值 (a, b) = (b, a % b) 后立刻自动交换成 (b, a)。算法只需多花一步取余就能自行摆正顺序，代码也更简洁。

**Q: 欧几里得算法和更相减损术有什么区别，工程里为什么几乎都选取余版？**

更相减损术每次只做一次减法 gcd(a - b, b)，当两数相差极其悬殊（比如 10^9 和 1）时需要减十亿次退化成 O(max(a, b))；取余版把连续多次减法直接合并成一次取模，严格保证 O(log min(a, b)) 对数级耗时。

**Q: 怎么一次求出整个数组里所有数字的最大公约数和最小公倍数？**

因为 GCD 和 LCM 都满足结合律，可以从第一个元素出发依次向后累算 g = gcd(g, nums[i])。求数组 GCD 时只要中途 g 降到 1 就能立刻提前返回；求数组 LCM 时则要注意数值增长很快，大数组场景需改用 BigInt 或对质因子最高次幂取模。

**Q: 扩展欧几里得算法算出来的特解 (x0, y0) 怎么变成通解，或者求最小正整数解？**

设 g = gcd(a, b)，若 (x0, y0) 是 ax + by = c 的一组特解，则全部整数通解为 x = x0 + k * (b / g)、y = y0 - k * (a / g)（k 为任意整数）。想求最小非负整数 x，只需记步长 step = |b / g|，计算 ((x0 % step) + step) % step 即可一步拿到。

**Q: 欧几里得算法在现代 CPU 上会遇到除法慢的问题吗，Stein 二进制算法什么时候更优？**

对于 32 位和 64 位原生机器整数，现代 CPU 的硬件除法已经很快，标准取余版代码短、分支少，实战表现非常出色。只有在几千位的高精度大整数库（如 GMP）或无硬件除法指令的极简嵌入式芯片里，纯移位和减法的 Stein 算法才能显著拉开速度优势。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
