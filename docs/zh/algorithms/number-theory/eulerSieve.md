# 欧拉线性筛 (Euler Linear Sieve)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

欧拉线性筛（Euler Linear Sieve）通过强制规定「每个合数只能由它的最小质因子划掉一次」，彻底消除埃氏筛里的重复标记，把筛选 1 到 n 全部质数的时间复杂度压到严格的 $O(n)$，空间复杂度为 $O(n)$。

它的真正威力不仅在于理论严格线性，更在于能在同一趟 $O(n)$ 扫描里顺手打表算出最小质因子数组（SPF）、欧拉函数 φ(n) 和莫比乌斯函数等积性函数，随后把任意单次质因数分解加速到 $O(\log x)$。

在真实工程与算法实战里，海量整数极速质因数分解、密码学欧拉函数计算以及结合并查集的公因数连通块聚类都高度依赖它。新手最先要彻底吃透的灵魂只有一句代码，那就是内层循环里的 if (i % p == 0) break，正是这一行断开了所有非最小质因子的重复越权标记。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(n)` | `O(n)` | `O(n)` |

![欧拉线性筛 Whiteboard Diagram](../../../../assets/whiteboard/eulerSieve-zh.jpg)

## 让每个合数只被划掉一次

学完 [埃拉托斯特尼筛法](https://algo.codefather.cn/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 后，敏锐的同学肯定发现了一个浪费干活的小瑕疵。拿合数 `12` 举例，它在质数 `2` 那一轮被按 `2 × 6` 划掉了一次，到了质数 `3` 那一轮又被按 `3 × 4` 再划了一次；换成 `30` 更夸张，`2`、`3`、`5` 三个质数轮番上阵把它反复划了整整三遍！

鱼皮平时在「鱼厂」分工时最讨厌这种重复返工。既然每个大于 1 的合数都拥有**唯一一个最小质因子**，只要立一条铁规矩，那就是**每个合数只准由它的「最小质因子」亲手划掉一次，其余更大的质因子一律不准越权动手！**

按这条规矩重新派活，合数 `12` 的最小质因子是 `2`，所以它只能作为 `6 × 2` 被划掉，绝不允许在 `4 × 3` 时提前下手；合数 `30` 只能作为 `15 × 2` 被划掉一次，`10 × 3` 和 `6 × 5` 全都跳过。既然 `2..n` 里的每个合数从头到尾只被精确划掉 1 次，整个算法的总操作次数就被稳稳焊死在严格 $O(n)$！

这就是大名鼎鼎的**欧拉线性筛（Euler Linear Sieve）**。外层循环让 `i` 从 `2` 走到 `n`，如果 `i` 还没被标记成合数，就把它收进已发现的质数数组 `primes` 里。紧接着内层循环按从小到大顺序取出已有质数 `p`，只要 `i * p <= n` 就把 `i * p` 标为合数，并且在发现 `i % p === 0` 的那一瞬间立刻 `break`！

## 彻底讲透那一行神奇的 break

整个欧拉线性筛最让初学者抓耳挠腮的，就是这短短一行 `if (i % p === 0) break;`。死记硬背过三天就忘，我们拿 `n = 20` 先完整手算一遍，再用两步大白话证明把它彻底焊进脑子里。

![i = 4 遇 4 % 2 == 0 立刻 break 放过 4×3 = 12，留给后续 i = 6 用最小质因子 2 唯一划掉](../../../../assets/whiteboard/eulerSieve-break-rule-zh.jpg)

| 外层 `i` | 进内层前 `primes` 列表 | 内层依次取 `p` 与标记 `i * p` | 是否触发 `i % p == 0` 跳出 | 关键观察 |
| --- | --- | --- | --- | --- |
| `2` | `[2]` | `p = 2` 划掉 `4` | `2 % 2 == 0`，立刻 `break` | `4` 的最小质因子正是 `2` |
| `3` | `[2, 3]` | `p = 2` 划 `6`；`p = 3` 划 `9` | `3 % 3 == 0`，立刻 `break` | `6` 与 `9` 均按最小质因子划掉 |
| `4` | `[2, 3]` | `p = 2` 划 `8` | `4 % 2 == 0`，立刻 `break`！ | **放过 `4 × 3 = 12`，绝不让 `3` 越权！** |
| `5` | `[2, 3, 5]` | `p = 2` 划 `10`；`p = 3` 划 `15` | `5 × 5 = 25 > 20` 越界停止 | 两个合数分别由 `2` 和 `3` 划掉 |
| `6` | `[2, 3, 5]` | `p = 2` 划 `12` | `6 % 2 == 0`，立刻 `break`！ | **`12` 终于由真正最小质因子 `2` 划掉！** |
| `7` | `[2, 3, 5, 7]` | `p = 2` 划 `14`（`7×3=21>20` 停） | 越界停止 | `14` 仅由 `2` 划掉 |
| `8` | `[2, 3, 5, 7]` | `p = 2` 划 `16` | `8 % 2 == 0`，立刻 `break` | 放过 `8 × 3 = 24` |
| `9` | `[2, 3, 5, 7]` | `p = 2` 划 `18`；`p = 3` 越界 | `9 × 3 = 27 > 20` 停 | `18` 由 `2` 划掉 |
| `10` | `[2, 3, 5, 7]` | `p = 2` 划 `20` | `10 % 2 == 0`，立刻 `break` | 20 以内全部 11 个合数各划恰好 1 次！ |

盯紧表格里 `i = 4` 和 `i = 6` 这两行，玄机瞬间就破案了！严格证明它「既不重复、也不遗漏」只需要两小段逻辑。

**第一段证明「绝不重复（每个合数最多被划 1 次）」**。假设循环中遇到 `i % p == 0`，说明 `i` 自身已经可以写成 $i = k \cdot p$。如果此时不 `break`，继续拿下一个更大的质数 $p' > p$ 去划掉合数 $x = i \cdot p' = (k \cdot p') \cdot p$，你看它的因子里已经躺着更小的质数 $p$，说明 $p'$ 压根不是 $x$ 的最小质因子！等后面外层走到更大的 $i' = k \cdot p'$ 时，会顺着从小到大的质数列表先撞见 $p$，再名正言顺把 $x = i' \cdot p$ 划掉。所以在 `i % p == 0` 时果断停步，保证划掉的每一个 `i * p` 里 `p` 都是如假包换的最小质因子。

**第二段证明「绝不遗漏（每个合数至少被划 1 次）」**。任取一个不超过 $n$ 的合数 $x$，记它的最小质因子是 $p$，令 $i = x / p$（显然 $2 \le i < x$）。因为 $p$ 已经是 $x$ 的最小质因子，所以商 $i$ 绝不可能包含任何比 $p$ 更小的质因子，而且 $p \le i$（早就已经加进 `primes` 数组了）。于是当外层循环走到 `i` 时，内层遍历所有比 $p$ 小的质数都不会整除 `i`，也就绝不会提前触发 `break`，一定能稳稳走到 $p$ 并把 $x = i \cdot p$ 精准划掉！

不重复、不遗漏，所有合数各执行 1 次赋值，所有质数各入队 1 次，时间复杂度严格是 **$O(n)$**，额外空间复杂度也是 **$O(n)$**。

## 顺手白嫖最小质因子与欧拉函数

如果只为了数 `n` 以内有几个质数，大费周章写线性筛其实还没发挥出它一半的威力。欧拉线性筛在算法竞赛和后端数论引擎里真正的王牌，是**在同一趟 $O(n)$ 遍历里顺手算出最小质因子表和任意积性函数**！

![借助最小质因子表 spf() 对 60 连续查表除因子，4 步 O(log x) 完成分解](../../../../assets/whiteboard/eulerSieve-spf-factor-zh.jpg)

第一个白嫖的神器叫 **最小质因子数组 `spf[x]`（Smallest Prime Factor）**。既然线性筛每划掉一个合数 `i * p` 时，`p` 百分之百就是它的最小质因子，顺手加一行 `spf[i * p] = p`（质数自身 `spf[i] = i`），就能以 $O(n)$ 建出一张万能分解表。

拿到 `spf[]` 之后，想对任意整数 $x \le n$ 做完整质因数分解，再也不用跑 $O(\sqrt{x})$ 的试除了！只要写三行循环，每次取出 `p = spf[x]` 再把 `x` 除以 `p` 直到变成 `1`。因为每次除法至少把 `x` 缩小一半，单次完整分解只需要 **$O(\log x)$**！举个例子，分解 `60` 就是 `60 -> /2 -> 30 -> /2 -> 15 -> /3 -> 5 -> /5 -> 1`，短短四步瞬间拆完。

第二个白嫖的神器是 **欧拉函数 $\varphi(n)$**（即 `1..n` 中与 `n` 互质的正整数个数，RSA 加密与欧拉定理的核心指标）。顺着线性筛的分支就能写出三条零开销递推公式。

- 当 `i` 是质数时，`1` 到 `i - 1` 全与它互质，直接有 $\varphi(i) = i - 1$。
- 当 `i % p !== 0` 时，`i` 和质数 `p` 互质，由欧拉函数的积性直接得到 $\varphi(i \cdot p) = \varphi(i) \cdot (p - 1)$。
- 当 `i % p === 0` 时，质数 `p` 本身已经是 `i` 的质因子了，根据通项公式 $\varphi(x) = x \prod (1 - 1/q)$，多乘一个已有质因子不改变后面的连乘因子，因此直接得到 $\varphi(i \cdot p) = \varphi(i) \cdot p$！

你看，原本在 `break` 处看似只是用来防重复的条件判断，恰好完美把「互质」和「含相同质因子」两种数学分支劈得清清楚楚！

## 真实工程里线性筛都在干什么

当你把最小质因子和积性函数装进线性筛之后，它的实战场景立刻宽广了起来。

第一个核心战场是 **海量数据的 $O(\log x)$ 批量质因数分解与公因数聚类**。比如给几十万条商品或图节点权重做「只要两个数有大于 1 的公因数就把它们连成同一组」的聚类分析（对应 LeetCode 952 和 1998 经典 Hard 题）。如果对每条数据跑 $O(\sqrt{V})$ 分解再两两求 GCD 会直接超时，用线性筛预处理 `spf[]` 后，每个数花 $O(\log V)$ 拆出所有质因子直接和 [并查集](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 合并，轻松把平方级算法压进近似线性时间。

第二个战场是 **欧拉函数表与密码学欧拉定理降幂**。数论协议和组合计数后端经常需要查询大批整数的 $\varphi(m)$ 来执行欧拉定理降幂 $a^b \equiv a^{b \bmod \varphi(m)} \pmod m$（当 $\gcd(a, m) = 1$）或分析循环群阶数，用线性筛一次打表后单次查询只要 $O(1)$。

第三个战场是 **积性函数批处理引擎**。在概率统计、组合数容斥计算和信号处理相关的数论变换里，需要批量计算莫比乌斯函数 $\mu(n)$（统计互质数对个数）、约数个数 $d(n)$ 与约数和 $\sigma(n)$，全都只需在欧拉线性筛的两条分支里补上三行递推即可 $O(n)$ 一步到位。

第四个战场是 **严格线性预算下的质数及元信息预热**。对于追求可预测最坏延迟、同时需要「质数列表 + 质性标记 + 最小因子」三合一元数据的服务初始化阶段，一趟欧拉线性筛比分别跑筛法和分解省下大量重复计算。

## 欧拉线性筛和埃氏筛深度对比

学完两大素数筛法之后，把它们并排摆在桌面上看清各自的绝对强项，面试官再怎么追问你都能游刃有余。

| 对比维度 | 欧拉线性筛 | [埃拉托斯特尼筛法](https://algo.codefather.cn/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) |
| --- | --- | --- |
| 理论时间复杂度 | 严格 $O(n)$ | $O(n \log \log n)$ |
| 合数重复标记次数 | 严格 0 次（每合数仅划 1 次） | 存在重复（如 `12` 被划 2 次、`30` 被划 3 次） |
| 额外空间开销 | 需同时存标记数组与 `primes[]` 列表 | 基础只需标记数组，易压成奇数位图 |
| CPU 缓存局部性 | 较弱（内层 `i * p` 跨大步随机跳写） | 极强（顺序步长 `j += p`，极适合 L1 分块） |
| 顺带求 SPF 与 $\varphi(n)$ | 原生支持，同一趟 $O(n)$ 顺手算完 | 较别扭，无法自然区分 `p \mid i` 分支 |

给出一条不绕弯的工程选型建议。**如果题目或业务只需要纯质数列表，或者要筛 $10^8$ 乃至大区间 `[L, R]`，优先选分段奇数位图埃氏筛；一旦需要快速质因数分解 `spf[]`、欧拉函数 $\varphi(n)$ 或严格线性复杂度保证，欧拉线性筛就是无可替代的首选。**

## 动手实现基础线性筛与 SPF 欧拉函数版

下面我们分两步把欧拉线性筛敲透。先写干净的经典基础版，并顺手加一个计数器亲自验明「每个合数真的只被标记了恰好 1 次」；再升级成同时产出 `spf[]`、`phi[]` 和 $O(\log x)$ 分解器的全能版。

### 1、先写带 break 铁律的欧拉线性筛

编码时请盯紧内层循环的两个条件，`i * p <= n` 写在前面防越界，标记完合数后再判断 `if (i % p === 0) break;`。注意绝不能把 `break` 放到标记之前，否则像 `4 = 2 × 2`、`8 = 4 × 2` 这类含平方因子的合数就会漏筛！

#### 💻 经典欧拉线性筛（含零重复标记校验）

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


跑完上面的自测你会看到，`2..1000` 里总共有 831 个合数，代码里的 `markCount` 打印出来的数字不偏不倚正好就是 `831`，一次多余操作都没有！

### 2、再升级成一步算出 SPF、欧拉函数与极速分解版

在基础线性筛骨架上多加两个数组 `spf` 和 `phi`，按刚才推出来的三条分支顺手赋值，就能免费解锁 $O(1)$ 查欧拉函数和 $O(\log x)$ 拆解任意数字的超级工具箱。

#### 💻 线性筛同步求最小质因子（SPF）、欧拉函数与 O(log x) 分解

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


## 常见衍生变种与联动组合

掌握欧拉线性筛的分支套路后，你可以把任何满足「互质相乘」规律的积性函数直接塞进同一套模板里。

第一种是**线性筛莫比乌斯函数 $\mu(n)$**。质数处设 `mu[i] = -1`；遇到 `i % p !== 0` 设 `mu[i * p] = -mu[i]`；一旦 `i % p === 0` 说明 `i * p` 含有平方质因子 $p^2$，直接设 `mu[i * p] = 0` 并 `break`，几行代码就能支撑莫比乌斯反演。

第二种是**SPF 加 [并查集](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 黄金组合**。面对「数组里只要两数最大公约数大于 1 就可以互相连通或交换位置」这类高难面试题（LeetCode 952 和 1998），先用欧拉线性筛 $O(V)$ 造好 `spf` 表，再把每个数在 $O(\log V)$ 内拆成质因子依次和自己 `union` 进同一个集合，瞬间化繁为简。

第三种是配合 [模逆元](https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里的线性批量逆元技巧，两者都是把数论预处理压进严格 $O(n)$ 的代表作。

## 学完欧拉线性筛后推荐继续学什么

把欧拉线性筛的 `break` 证明和 `spf` 极速分解吃透之后，数论筛法这一块你已经算彻底通关了。

第一步回头对照一遍 [埃拉托斯特尼筛法](https://algo.codefather.cn/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把理论严格 $O(n)$ 与 CPU 缓存分块优化之间的工程权衡彻底记牢。

第二步进军数论专题的压轴核心 [模逆元](https://algo.codefather.cn/algorithms/number-theory/modularInverse?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看欧拉函数和费马小定理怎么帮我们解决大数组合数取模除法；也别忘了联动复习 [并查集](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第三步直接用下方推荐的真题验收战果。先拿 LeetCode 204「计数质数」练熟基础线性筛，再用 LeetCode 2521「数组乘积中的不同质因数数目」验证 `spf` 极速分解，有余力就去单挑 LeetCode 952「按公因数计算最大组件大小」体验一把 Hard 题秒杀的爽感！

## 配套 LeetCode 真题

- [#204 计数质数](https://leetcode.cn/problems/count-primes/) (Medium)
- [#2521 数组乘积中的不同质因数数目](https://leetcode.cn/problems/distinct-prime-factors-of-product-of-array/) (Medium)
- [#952 按公因数计算最大组件大小](https://leetcode.cn/problems/largest-component-size-by-common-factor/) (Hard)
- [#1998 数组的最大公因数排序](https://leetcode.cn/problems/gcd-sort-of-an-array/) (Hard)

## 常见问题 (FAQ)

**Q: 欧拉线性筛里的 if (i % p == 0) break 到底怎么用一句话记牢不写错？**

记住「p 整除 i 意味着 p 已经是 i 的最小质因子了，再乘更大的质数 p' 得到的新合数最小质因子依然是 p，轮不到 p' 来划，所以立刻停手」，并且牢记先标合数再 break。

**Q: 欧拉线性筛真的是严格 O(n) 吗，有没有隐藏的对数因子？**

是的，严格 O(n) 没有任何隐藏对数。外层循环固定走 n - 1 次；内层循环体每执行一次就唯一划掉一个从未被划过的合数，而 n 以内合数总数严格少于 n，因此内外层总执行次数严格不超过 2n。

**Q: 为什么欧拉线性筛里计算欧拉函数 φ(i * p) 时，i % p == 0 分支要乘以 p，而互质分支要乘以 p - 1？**

由欧拉函数通项公式 φ(x) = x · Π(1 - 1/q)（q 遍历 x 的所有不同质因子）。若 p 已经整除 i，乘以 p 不会增加新的不同质因子，公式里只有前面的系数 x 变成 p 倍，所以 φ(i·p) = φ(i)·p；若 p 不整除 i，则多了一个新质因子 p，连乘项多出 (1 - 1/p)，合并 p·(1 - 1/p) 正好就是乘以 (p - 1)。

**Q: 刷题做批量质因数分解时，什么时候该建 SPF 线性筛，什么时候直接 O(√x) 试除？**

看数值上限 V 和查询次数 Q。如果最大数值 V <= 10^6 且需要分解几万甚至几十万个数（如数组所有元素），花 O(V) 建好 SPF 表后再以 O(Q log V) 分解快如闪电；如果只需要分解寥寥几个数，或者数值大到 10^10 以上开不下数组，直接 O(√x) 试除更省事。

**Q: 欧拉线性筛能像埃氏筛那样改成低内存的分段筛去筛 [10^12, 10^12 + 10^5] 吗？**

一般不会这么做。欧拉线性筛强依赖外层枚举每个完整的因子 i = x / p，而对于 [10^12, 10^12 + 10^5] 里的合数，其商 i 分布在 5×10^11 等各个遥远区间里无法连续局部维护。大起点区间筛选用埃氏分段筛才是正解。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
