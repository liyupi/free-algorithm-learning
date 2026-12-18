# 埃拉托斯特尼筛法 (Sieve of Eratosthenes)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

埃拉托斯特尼筛法（埃氏筛，Sieve of Eratosthenes）是批量找出 n 以内所有质数的经典算法。它放弃对每个数逐一试除，改为每遇到一个质数 p 就顺手把从 p² 开始的全部倍数标记为合数，把时间复杂度从试除法的 $O(n \sqrt{n})$ 骤降到接近线性的 $O(n \log \log n)$。

它的核心优势是代码极简、内存访问呈规则步长跳跃，搭配奇数压缩与分段分块后极度契合 CPU 缓存，实战吞吐非常惊人。短板是部分合数（如 12 和 30）会被不同质因子重复标记，且基础版需要 $O(n)$ 空间。

在真实工程里，哈希表质数容量选型、OpenSSL 生成大质数前的快速小质数预筛、Rabin-Karp 滚动哈希模数挑选都在广泛使用它。新手最先要记住的核心直觉，是「内层划倍数从 p² 起步、外层循环到 √n 停步」，这两刀直接砍掉了绝大部分无效工作。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(n log log n)` | `O(n)` | `O(n log log n)` |

![埃拉托斯特尼筛法 Whiteboard Diagram](../../../../assets/whiteboard/primeSieve-zh.jpg)

## 从划掉倍数看懂埃氏筛直觉

鱼皮在「编程导航」搞周年庆抽奖，打算从 `1` 到 `30` 号编号卡里把所有质数编号全挑出来发纪念品。如果按最直白的小学试除法，拿到每张卡片 $x$ 都从 `2` 试除到 $\sqrt{x}$，30 张卡一眨眼就算完了。

可一旦范围放大到 `1000` 万（$10^7$），逐个试除的总开销高达 $O(n \sqrt{n})$，程序瞬间卡到天荒地老。古希腊学者埃拉托斯特尼换了一个反向思维，别费劲逐个证明谁是质数，干脆把所有合数成批划掉，剩下的自然全都是质数！

具体玩法像在方格纸上划叉一样爽快。先把 `0` 和 `1` 划掉，接着从 `2` 开始往右扫。碰到还没被划掉的 `2`，确认它是质数，顺手把 `2` 的倍数 `4, 6, 8, ..., 30` 统统打叉；继续向右，`3` 依然清白，确认是质数，把 `3` 的倍数全打叉；碰到已经被 `2` 划掉的 `4` 直接跨过去；轮到 `5`，继续划掉它的倍数。

我们把 `n = 30` 的完整筛选现场拉成一张表，一眼就能看清合数是怎么成片倒下的。

| 轮次 | 当前质数 `p` | 起点 `p²` | 本轮新划掉的合数 | 备注说明 |
| --- | --- | --- | --- | --- |
| 初始化 | 无 | 无 | 排除 `0, 1` | `2..30` 暂时全标为候选质数 |
| 第 1 轮 | `2` | `4` | `4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30` | 所有大于 2 的偶数一次清空 |
| 第 2 轮 | `3` | `9` | `9, 15, 21, 27`（`12, 18, 24, 30` 已被 2 划过） | `6 = 2×3` 早就死了，直接从 `9` 起步 |
| 第 3 轮 | `5` | `25` | `25`（`30` 已被 2 划过） | `10, 15, 20` 已被 2 和 3 清完 |
| 提前停步 | `7` | `49 > 30` | 触发 `p * p > n`，外层直接结束 | 存活的 10 个数全都是质数 |

收网清点没被打叉的格子，得到 `[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]`，整整 10 个质数一个不多、一个不少！

## 两个神级优化与复杂度推导

别看埃氏筛代码只有十来行，真正让它脱胎换骨的，是表格里刚刚露面的两个关键剪枝，再加上一条非常迷人的复杂度推导。

![轮到质数 p = 5 时，10、15、20 早被更小质数划掉，直接从 5² = 25 开始标记](../../../../assets/whiteboard/primeSieve-p-squared-zh.jpg)

第一刀是**内层划倍数从 $p^2$ 起步，不用从 $2p$ 开始**。为什么小于 $p^2$ 的那些倍数 `2p, 3p, ..., (p - 1)p` 都能放心跳过？思考一下任意一个形如 $k \cdot p$ 且 $2 \le k < p$ 的合数，它的另一个因子 $k$ 严格小于 $p$，因此 $k$ 一定拥有一个比 $p$ 更小的质因子 $q \le k < p$。早在外层循环扫到质数 $q$ 那一轮，`k * p` 就已经被顺手划掉了！比如轮到 $p = 5$ 时，`10 = 2×5`、`15 = 3×5`、`20 = 4×5` 早就躺平了，第一个真正可能还没被碰过的合数正是 $5 \times 5 = 25$。

第二刀是**外层循环只要跑到 $p \cdot p \le n$（即 $\sqrt{n}$）就能收工**。道理同样干脆，如果一个不超过 $n$ 的合数 $x = a \cdot b$ 存在，两个因子 $a$ 和 $b$ 不可能同时大于 $\sqrt{n}$（否则乘积会冲破 $n$）。因此任何合数都至少拥有一个不超过 $\sqrt{n}$ 的质因子，等外层扫完 $\sqrt{n}$ 以内的全部质数，剩下没被划掉的数字百分之百都是真质数。

接下来解答面试官最爱追问的问题，埃氏筛的时间复杂度为什么是神奇的 $O(n \log \log n)$？

把每个质数 $p \le n$ 在内层循环里踩过的格子数加起来，质数 `2` 划掉约 $n/2$ 格，质数 `3` 划掉约 $n/3$ 格，质数 `5` 划掉约 $n/5$ 格，全部累加起来正好是「质数倒数调和级数」乘以 $n$。

$$T(n) \approx \sum_{p \le n,\, p\text{ 为质数}} \frac{n}{p} = n \left(\frac{1}{2} + \frac{1}{3} + \frac{1}{5} + \frac{1}{7} + \cdots\right)$$

如果把分母换成全部正整数 $1 + 1/2 + 1/3 + \cdots + 1/n$，那是经典的调和级数 $\ln n$，对应 $O(n \log n)$。可埃氏筛只对**质数**开内层循环！根据数论里的梅滕斯第二定理（Mertens' Second Theorem），质数倒数之和的增长速度慢到不可思议，等于 $\ln(\ln n) + M$（常数 $M \approx 0.2615$）。

**$\log \log n$ 究竟有多小？哪怕 $n$ 飙到十亿（$10^9$），$\ln(\ln 10^9)$ 也仅仅只有大约 `3.03`，实战里几乎可以当成一个极小的常数来看待！**

| 筛法与素数判定方案 | 批量求 `1..n` 质数时间 | 额外空间 | 适用规模与特点 |
| --- | --- | --- | --- |
| 逐个试除法 | $O(n \sqrt{n})$ | $O(1)$ | 仅适合判断单个数字是不是质数，批量极慢 |
| 朴素埃氏筛（从 `2p` 划） | $O(n \log \log n)$ | $O(n)$ | 存在大量前段重复标记，常数略逊 |
| 经典埃氏筛（从 `p²` 划） | $O(n \log \log n)$ | $O(n)$ | 代码最简，面试 LeetCode 204 标配答案 |
| 分段埃氏筛（区间 `[L, R]`） | $O((R - L + 1) \log \log R)$ | $O(\sqrt{R} + S)$ | 完美贴合 CPU L1 缓存，通杀 $10^{12}$ 大区间 |
| [欧拉线性筛](https://algo.codefather.cn/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 严格 $O(n)$ | $O(n)$ | 每个合数仅划一次，可同步求出最小质因子 |

## 缓存友好优化与分段筛思想

在纸上算复杂度时，$O(n)$ 的欧拉线性筛好像稳压 $O(n \log \log n)$ 的埃氏筛一头。可如果你真在本地把 $n = 10^8$ 跑一遍基准测试，往往会大吃一惊，优化过的埃氏筛反倒比线性筛快出好几倍！

![分段筛仅用 √R 以内基础质数反复冲刷贴合 L1 缓存的局部区间 (L, R)](../../../../assets/whiteboard/primeSieve-segmented-window-zh.jpg)

秘密藏在现代 CPU 的多级缓存里。如果直接申请一块 `100 MB` 的布尔数组，每次内层循环 `j += p` 横跨整块内存，CPU L1 缓存（通常只有 32 KB 到 64 KB）根本装不下，几乎步步触发缓存未命中（Cache Miss）。

工程界有两个立竿见影的提速大招。第一招是**只存奇数加位图压缩（Odd Bitset）**，除了唯一的偶质数 `2` 之外，所有偶数压根不配进数组，再加上用 1 个比特代替 1 个字节，内存瞬间压缩成原来的十六分之一！

第二招是**分段筛（Segmented Sieve）**。先把不超过 $\sqrt{R}$ 的基础小质数一次性筛出来（哪怕 $R = 10^{12}$，$\sqrt{R}$ 也才 $10^6$），接着把大区间 `[L, R]` 切成一段段大小贴合 CPU L1 缓存的小块（比如每块 32 KB），拿基础质数轮流把当前小块里的倍数划掉。

这套分块思路不仅让缓存命中率拉满，还顺手解决了一类面试与竞赛难题，当题目让你找出 `[10^9, 10^9 + 10^5]` 区间里的所有质数时，直接开十亿长度的数组肯定爆内存（OOM），分段筛只用 `10^5` 长度的局部偏移数组就能毫秒级搞定！定位质数 $p$ 在区间 `[L, R]` 里的第一个合数起点，只需记牢这条向上取整公式。

$$\text{start} = \max\left(p^2,\; \left\lceil \frac{L}{p} \right\rceil \times p\right)$$

## 真实工程里埃氏筛都在干什么

埃氏筛可不止用来应付 LeetCode 204「计数质数」，它在哈希容器设计、密码学底层库和字符串匹配引擎里都占有一席之地。

第一个核心战场是 **哈希表质数容量规划**。使用取余映射槽位或双重哈希的容器（例如部分 C++ 哈希库和 [开放寻址哈希表](https://algo.codefather.cn/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)），往往会把桶数组容量选成提前筛好的质数序列。一旦外部传进来的业务 ID 恰好全是 4 或 8 的倍数，如果容量是 2 的幂就容易集中撞桶，质数容量能把分布彻底打散。

第二个战场是 **OpenSSL 与 TLS 大质数生成预筛**。生成 RSA 密钥需要寻找上千位的随机大质数，直接对每个随机奇数跑完整的 Miller-Rabin（依赖 [快速幂](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)）太消耗 CPU。密码学库启动时会先用埃氏筛打出一张包含几千个小质数的表，拿随机候选数先快速试除这批小质数，瞬间就能廉价踢掉超过 85% 的随机合数，剩下的精锐再送进 Miller-Rabin 复检。

第三个战场是 **滚动哈希与布隆过滤器参数选择**。实现 [Rabin-Karp 滚动哈希](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或配置 [布隆过滤器](https://algo.codefather.cn/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 时，常需要从指定量级区间挑出一组大质数作为双哈希模数或独立种子，用分段埃氏筛扫一眼目标区间就能精准拿到靠谱的质数模数。

第四个战场是 **数论服务与刷题评测预热表**。像「面试鸭」评测系统或数据分析引擎在遇到高频质性校验请求时，服务启动阶段花几十毫秒用埃氏筛预热一张 `Uint8Array` 质数位图，后续上千万次查询全变成 $O(1)$ 下标直读。

## 埃氏筛与欧拉线性筛怎么选

很多同学学完埃氏筛和 [欧拉线性筛](https://algo.codefather.cn/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 后容易陷入选型纠结，其实用一张决策表就能一眼拍板。

如果你单纯只需要拿到 `n` 以内有哪些质数、或者需要筛一个起点非常大的区间 `[L, R]`，优先选**经典埃氏筛或分段埃氏筛**。它不需要维护额外质数数组来回跳转，配合 `Uint8Array` 或位图压缩省内存又极度缓存友好。

反过来，如果你不仅想知道谁是质数，还需要顺手拿到每个数的「最小质因子（SPF）」来做 $O(\log x)$ 极速质因数分解，或者同步递推欧拉函数 $\varphi(n)$、莫比乌斯函数等积性函数，那就果断切换到 [欧拉线性筛](https://algo.codefather.cn/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，一次线性扫描把所有副产品一网打尽。

## 动手实现经典埃氏筛与区间分段筛

下面我们依然沿着「先经典、再进阶」的节奏亲手敲两份代码。先写干净防溢出的 $p^2$ 经典埃氏筛，再升级成通杀十亿级大区间的分段筛。

### 1、先写从 p² 起步的经典埃氏筛

编码时留意两个容易马虎的细节。外层循环条件建议写成 `i * i <= n`（在 32 位 `int` 语言里写成 `i <= n / i` 防 `i * i` 溢出），内层标记数组在 JS 里优先使用紧凑的 `Uint8Array`（每格仅占 1 字节，比普通布尔数组省下数倍内存且 GC 压力更小）。

#### 💻 经典 p² 埃拉托斯特尼筛法（Uint8Array 紧凑版）

<details open>
<summary><b>Python</b></summary>

```python
def sieve_primes(n: int) -> list[int]:
    if n < 2:
        return []
    is_prime = bytearray(b"\x01") * (n + 1)
    is_prime[0] = is_prime[1] = 0
    limit = int(n**0.5)
    for p in range(2, limit + 1):
        if is_prime[p]:
            # Python 切片批量赋值在 C 层执行，极快
            start = p * p
            is_prime[start : n + 1 : p] = bytes(((n - start) // p) + 1)
    return [i for i in range(2, n + 1) if is_prime[i]]


if __name__ == "__main__":
    assert sieve_primes(30) == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
    assert len(sieve_primes(10000)) == 1229
    print("OK:", len(sieve_primes(10000)))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 返回所有 <= n 的质数列表（若需严格 < n，传入 n - 1 即可）
function sievePrimes(n) {
  if (n < 2) return [];
  const isComposite = new Uint8Array(n + 1); // 0 表示质数，1 表示合数
  isComposite[0] = 1;
  isComposite[1] = 1;
  for (let i = 2; i * i <= n; i++) {
    if (isComposite[i] === 0) {
      // 从 i * i 起步，小于 i * i 的倍数早已被更小质因子划掉
      for (let j = i * i; j <= n; j += i) {
        isComposite[j] = 1;
      }
    }
  }
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (isComposite[i] === 0) primes.push(i);
  }
  return primes;
}

const p30 = sievePrimes(30);
const count10k = sievePrimes(10000).length;
console.log("30 以内质数:", p30);
console.log("10000 以内质数个数:", count10k);
const ok =
  p30.join(",") === "2,3,5,7,11,13,17,19,23,29" &&
  sievePrimes(1).length === 0 &&
  sievePrimes(2).length === 1 &&
  count10k === 1229;
console.log(ok ? "✅ 经典埃拉托斯特尼筛法自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function sievePrimes(n: number): number[] {
  if (n < 2) return [];
  const isComposite = new Uint8Array(n + 1);
  isComposite[0] = 1;
  isComposite[1] = 1;
  for (let i = 2; i * i <= n; i++) {
    if (isComposite[i] === 0) {
      for (let j = i * i; j <= n; j += i) {
        isComposite[j] = 1;
      }
    }
  }
  const primes: number[] = [];
  for (let i = 2; i <= n; i++) {
    if (isComposite[i] === 0) primes.push(i);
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

public class SieveOfEratosthenes {
    public static List<Integer> sievePrimes(int n) {
        List<Integer> primes = new ArrayList<>();
        if (n < 2) return primes;
        boolean[] isComposite = new boolean[n + 1];
        for (int i = 2; i <= n / i; i++) { // 用 i <= n / i 防止 i * i 溢出 int
            if (!isComposite[i]) {
                for (int j = i * i; j <= n; j += i) {
                    isComposite[j] = true;
                }
            }
        }
        for (int i = 2; i <= n; i++) {
            if (!isComposite[i]) primes.add(i);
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

std::vector<int> sievePrimes(int n) {
    if (n < 2) return {};
    std::vector<uint8_t> isComposite(n + 1, 0);
    for (int i = 2; i <= n / i; ++i) {
        if (!isComposite[i]) {
            for (long long j = 1LL * i * i; j <= n; j += i) {
                isComposite[j] = 1;
            }
        }
    }
    std::vector<int> primes;
    for (int i = 2; i <= n; ++i) {
        if (!isComposite[i]) primes.push_back(i);
    }
    return primes;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

func SievePrimes(n int) []int {
	if n < 2 {
		return nil
	}
	isComposite := make([]bool, n+1)
	for i := 2; i <= n/i; i++ {
		if !isComposite[i] {
			for j := i * i; j <= n; j += i {
				isComposite[j] = true
			}
		}
	}
	primes := make([]int, 0)
	for i := 2; i <= n; i++ {
		if !isComposite[i] {
			primes = append(primes, i)
		}
	}
	return primes
}
```

</details>


经典版跑通之后，试着设想一个升级考题，假如业务要找 `[1000000000, 1000000100]` 这 101 个数里的全部质数，直接开十亿长度的 `Uint8Array` 当场内存爆炸，这时候分段筛的威力就彻底显现出来了。

### 2、再升级成通杀大区间的分段筛

先用经典埃氏筛收集所有 $\le \sqrt{R}$ 的基础质数，再只开辟长度为 `R - L + 1` 的局部标记数组，借助 `Math.max(p * p, Math.ceil(L / p) * p)` 精准定位每个质数落进区间内的第一脚，千万别忘了单独把可能混进来的 `0` 和 `1` 标记为非质数。

#### 💻 区间分段筛（通杀十亿级范围 [L, R]）

<details open>
<summary><b>Python</b></summary>

```python
import math


def segmented_sieve(low: int, high: int) -> list[int]:
    if high < 2 or low > high:
        return []
    low = max(2, low)
    limit = math.isqrt(high)
    base_mark = bytearray(b"\x01") * (limit + 1)
    base_primes: list[int] = []
    for p in range(2, limit + 1):
        if base_mark[p]:
            base_primes.append(p)
            for m in range(p * p, limit + 1, p):
                base_mark[m] = 0

    seg = bytearray(b"\x01") * (high - low + 1)
    for p in base_primes:
        start = max(p * p, ((low + p - 1) // p) * p)
        for x in range(start, high + 1, p):
            seg[x - low] = 0
    return [low + i for i, flag in enumerate(seg) if flag]


if __name__ == "__main__":
    assert segmented_sieve(1, 30) == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
    assert segmented_sieve(10**9, 10**9 + 50) == [
        1000000007,
        1000000009,
        1000000021,
        1000000033,
    ]
    print("OK:", segmented_sieve(10**9, 10**9 + 50))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function simpleSieve(limit) {
  const isComp = new Uint8Array(limit + 1);
  const primes = [];
  for (let i = 2; i * i <= limit; i++) {
    if (!isComp[i]) {
      for (let j = i * i; j <= limit; j += i) isComp[j] = 1;
    }
  }
  for (let i = 2; i <= limit; i++) {
    if (!isComp[i]) primes.push(i);
  }
  return primes;
}

// 筛选闭区间 [L, R] 内全部质数（支持 R 高达 10^12，仅需 O(sqrt(R) + (R - L)) 空间）
function segmentedSieve(L, R) {
  if (R < 2 || L > R) return [];
  const low = Math.max(2, L);
  const limit = Math.floor(Math.sqrt(R));
  const basePrimes = simpleSieve(limit);
  const len = R - low + 1;
  const isComp = new Uint8Array(len);

  for (const p of basePrimes) {
    // 区间内 >= p*p 的第一个 p 的倍数
    let start = Math.ceil(low / p) * p;
    if (start < p * p) start = p * p;
    for (let x = start; x <= R; x += p) {
      isComp[x - low] = 1;
    }
  }

  const res = [];
  for (let i = 0; i < len; i++) {
    if (isComp[i] === 0) res.push(low + i);
  }
  return res;
}

const small = segmentedSieve(1, 30);
const huge = segmentedSieve(1000000000, 1000000050);
console.log("[1, 30] 分段筛:", small);
console.log("[10^9, 10^9 + 50] 内质数:", huge);
const ok =
  small.join(",") === "2,3,5,7,11,13,17,19,23,29" &&
  huge.join(",") === "1000000007,1000000009,1000000021,1000000033";
console.log(ok ? "✅ 大区间分段筛自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function simpleSieve(limit: number): number[] {
  const isComp = new Uint8Array(limit + 1);
  const primes: number[] = [];
  for (let i = 2; i * i <= limit; i++) {
    if (!isComp[i]) {
      for (let j = i * i; j <= limit; j += i) isComp[j] = 1;
    }
  }
  for (let i = 2; i <= limit; i++) {
    if (!isComp[i]) primes.push(i);
  }
  return primes;
}

export function segmentedSieve(L: number, R: number): number[] {
  if (R < 2 || L > R) return [];
  const low = Math.max(2, L);
  const basePrimes = simpleSieve(Math.floor(Math.sqrt(R)));
  const len = R - low + 1;
  const isComp = new Uint8Array(len);

  for (const p of basePrimes) {
    let start = Math.ceil(low / p) * p;
    if (start < p * p) start = p * p;
    for (let x = start; x <= R; x += p) {
      isComp[x - low] = 1;
    }
  }

  const res: number[] = [];
  for (let i = 0; i < len; i++) {
    if (isComp[i] === 0) res.push(low + i);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class SegmentedSieve {
    public static List<Long> segmentedSieve(long L, long R) {
        List<Long> res = new ArrayList<>();
        if (R < 2 || L > R) return res;
        long low = Math.max(2L, L);
        int limit = (int) Math.sqrt(R);
        boolean[] baseComp = new boolean[limit + 1];
        List<Integer> basePrimes = new ArrayList<>();
        for (int i = 2; i <= limit; i++) {
            if (!baseComp[i]) {
                basePrimes.add(i);
                for (long j = 1L * i * i; j <= limit; j += i) baseComp[(int) j] = true;
            }
        }
        int len = (int) (R - low + 1);
        boolean[] segComp = new boolean[len];
        for (int p : basePrimes) {
            long start = Math.max(1L * p * p, ((low + p - 1) / p) * p);
            for (long x = start; x <= R; x += p) {
                segComp[(int) (x - low)] = true;
            }
        }
        for (int i = 0; i < len; i++) {
            if (!segComp[i]) res.add(low + i);
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <vector>

std::vector<long long> segmentedSieve(long long L, long long R) {
    if (R < 2 || L > R) return {};
    long long low = std::max(2LL, L);
    long long limit = static_cast<long long>(std::sqrt((long double)R));
    std::vector<uint8_t> baseComp(limit + 1, 0);
    std::vector<long long> basePrimes;
    for (long long i = 2; i <= limit; ++i) {
        if (!baseComp[i]) {
            basePrimes.push_back(i);
            for (long long j = i * i; j <= limit; j += i) baseComp[j] = 1;
        }
    }
    std::vector<uint8_t> segComp(R - low + 1, 0);
    for (long long p : basePrimes) {
        long long start = std::max(p * p, ((low + p - 1) / p) * p);
        for (long long x = start; x <= R; x += p) {
            segComp[x - low] = 1;
        }
    }
    std::vector<long long> res;
    for (long long i = 0; i <= R - low; ++i) {
        if (!segComp[i]) res.push_back(low + i);
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

import "math"

func SegmentedSieve(L, R int64) []int64 {
	if R < 2 || L > R {
		return nil
	}
	low := L
	if low < 2 {
		low = 2
	}
	limit := int64(math.Sqrt(float64(R)))
	baseComp := make([]bool, limit+1)
	var basePrimes []int64
	for i := int64(2); i <= limit; i++ {
		if !baseComp[i] {
			basePrimes = append(basePrimes, i)
			for j := i * i; j <= limit; j += i {
				baseComp[j] = true
			}
		}
	}
	segComp := make([]bool, R-low+1)
	for _, p := range basePrimes {
		start := ((low + p - 1) / p) * p
		if start < p*p {
			start = p * p
		}
		for x := start; x <= R; x += p {
			segComp[x-low] = true
		}
	}
	res := make([]int64, 0)
	for i := int64(0); i <= R-low; i++ {
		if !segComp[i] {
			res = append(res, low+i)
		}
	}
	return res
}
```

</details>


## 常见变种与高阶优化

吃透经典埃氏筛和分段筛后，工程极客们还会再往上叠加几层硬核提速技巧。

第一种是**轮筛优化（Wheel Factorization）**。除了跳过 2 的倍数外，进一步按 `2 × 3 × 5 = 30` 为周期，只考察模 30 余 `1, 7, 11, 13, 17, 19, 23, 29` 这 8 个位置，直接省去超过 73% 的候选数和内存占用，这是工业级极速素数库 `primesieve` 的看家本领。

第二种是**位图压缩存储**。把 `Uint8Array` 里每个字节拆成 8 个独立比特（用 `arr[idx >> 3] |= 1 << (idx & 7)` 标记），配合 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 可以把内存占用再压低 8 倍，轻松把更庞大的区间塞进 CPU 缓存。

第三种是**彻底消除重复标记的 [欧拉线性筛](https://algo.codefather.cn/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**，让每个合数只被自己的最小质因子碰一次。

## 学完埃氏筛后推荐继续学什么

把埃氏筛的 $p^2$ 起点和分段筛装进脑子后，下一步路线顺理成章。

第一步马上学习 [欧拉线性筛](https://algo.codefather.cn/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲自看看怎么靠一行 `if (i % p === 0) break;` 把 `12` 和 `30` 的重复标记彻底清零，顺手解锁 $O(\log x)$ 质因数分解。

第二步串联工程应用，去看 [Rabin-Karp 滚动哈希](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [开放寻址哈希表](https://algo.codefather.cn/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会质数在抗哈希冲突里的核心作用。

第三步直接刷题检验手感，先做下方关联的 LeetCode 204「计数质数」（注意题目要求**严格小于 `n`** 的边界坑！），再挑战 LeetCode 2523「范围内最接近的两个质数」和站内的 [完全平方数](https://algo.codefather.cn/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 配套 LeetCode 真题

- [#204 计数质数](https://leetcode.cn/problems/count-primes/) (Medium)
- [#2523 范围内最接近的两个质数](https://leetcode.cn/problems/closest-prime-numbers-in-range/) (Medium)
- [#2601 质数减法运算](https://leetcode.cn/problems/prime-subtraction-operation/) (Medium)
- [#2761 和等于目标值的质数对](https://leetcode.cn/problems/prime-pairs-with-target-sum/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么埃氏筛外层循环只跑到 √n 就停了，大于 √n 的质数不用去划倍数吗？**

因为任意质数 p > √n 时，它第一个需要标记的未处理倍数起点是 p²，而此时 p² 已经大于 n 超出筛选范围了。换个角度看，任何不超过 n 的合数都至少有一个不超过 √n 的质因子，早在外层扫到 √n 之前就已经全部划完。

**Q: 在现代 CPU 上，为什么优化后的埃氏筛实际运行速度经常比 O(n) 的欧拉线性筛还快？**

ln(ln n) 在 n = 10^8 时也只有大约 2.9，两者的操作次数差距很小；而分段埃氏筛可以只开奇数位图放进 32KB CPU L1 缓存里按固定步长顺序写内存，几乎没有取模除法和随机跳转，缓存命中率远高于线性筛。

**Q: LeetCode 204 计数质数要求统计小于 n 的质数，边界条件怎么写才不出错？**

先判断若 n <= 2 直接返回 0。开辟长度为 n 的 Uint8Array（下标 0 到 n - 1），外层写 for (let i = 2; i * i < n; i++)，内层写 for (let j = i * i; j < n; j += i)，统计下标 2 到 n - 1 中未被标记为合数的个数即可。

**Q: 分段筛里定位区间 [L, R] 第一个倍数时，为什么必须写成 max(p * p, ceil(L / p) * p)？**

当 L 较小（例如 L = 2、p = 5）时，ceil(2 / 5) * 5 等于 5，也就是质数 p 本身！如果直接从 ceil(L / p) * p 开始标记，会把质数 p 自己误杀成合数。跟 p * p 取最大值后，既不会误杀质数 p，又能继续享受从 p² 起步的剪枝。

**Q: 单个大数字（比如 10^12 级别）怎么判断是不是质数，还能用埃氏筛吗？**

单个数字直接做试除法只需循环到 √x（10^12 也就 10^6 次，几毫秒搞定），完全没必要开数组跑筛法；如果数字大到 10^18 甚至 2048 位，则需要切换到基于快速幂的确定性或概率性 Miller-Rabin 素性测试。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
