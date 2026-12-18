# 稀疏表（ST 表 / RMQ） (Sparse Table (RMQ))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

稀疏表（Sparse Table，简称 ST 表）是专门针对静态数组区间最值查询（RMQ）设计的倍增预处理结构。它花 $O(n \log n)$ 提前算好每个起点长度为 $2^k$ 的区间答案，建表之后就能把任意区间的最大值、最小值或最大公约数查询压到严格的 $O(1)$。

离线监控历史峰值检索、生物信息学与搜索引擎的后缀数组 LCP 查询，以及树上基于欧拉序的 $O(1)$ 最近公共祖先（LCA）定位，底层都在靠稀疏表发力。

刚开始学稀疏表的同学，先记住「幂等运算不怕区间重叠」这条核心直觉。只要想通两段长度相等的 $2^k$ 区间叠在一起不会影响最大值和最小值，倍增建表和一步出答案的拼图公式就会立刻豁然开朗。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高级数据结构 | `O(1)` | `O(n log n)` | `O(1)` |

![稀疏表（ST 表 / RMQ） Whiteboard Diagram](../../../../assets/whiteboard/sparseTable-zh.jpg)

## 从历史行情峰值认清稀疏表

鱼皮给朋友搭过一个历史数据复盘看板，上面存着过去 10 万天的日收盘价，这些历史记录已经彻底定格，永远不会再改动。可页面里的用户天天疯狂拖拽时间轴滑块，每秒发出几十万次请求，反复追问「第 `L` 天到第 `R` 天的最高收盘价是多少」。

遇到这种静态数组上的高频区间最值查询（英文缩写 RMQ，Range Minimum/Maximum Query），常规办法全都有点憋屈。

每次老老实实从 `L` 扫到 `R`，单次查询要 $O(n)$，十万次查询立刻超时。套用 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 确实能 $O(1)$ 求区间和，偏偏最大值没有减法这种逆运算，知道前 `R` 天的最高价和前 `L - 1` 天的最高价，根本推不出中间那段的最高价。如果提前把所有 `[L, R]` 组合的答案全算好，内存和建表时间又会直接飙到 $O(n^2)$ 装不下。哪怕搬出 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，每次查询也还是要在树上往下走 $O(\log n)$ 步。

**稀疏表（Sparse Table，简称 ST 表）用倍增思路交出了一份漂亮答卷，只花 $O(n \log n)$ 建一张精简小抄，后续每一次区间最值查询全部严格 $O(1)$ 一步出结果。**

## 倍增建表与重叠拼图查询

稀疏表的聪明之处，在于它并没有给每个起点 `i` 存下所有长度的区间，只存长度为 `1、2、4、8...`（也就是 $2^k$）的区间最值。我们定义 `st[k][i]` 表示从下标 `i` 开始、长度为 $2^k$ 的闭区间 `[i, i + 2^k - 1]` 内的最大值。

![两块长为 4 的重叠区间无缝盖满 (1, 5)，幂等运算不受重叠干扰](../../../../assets/whiteboard/sparseTable-overlap-query-zh.jpg)

建表采用极其简洁的倍增递推。当 `k = 0` 时，长度是 $2^0 = 1$，`st[0][i]` 就是原数组 `arr[i]` 本身。到了第 `k` 层，任何一段长为 $2^k$ 的区间，都可以刚好对半劈成左右两段长为 $2^{k - 1}$ 的子区间，直接取两者较大值就行。

$$st[k][i] = \max\bigl(st[k - 1][i],\; st[k - 1][i + 2^{k - 1}]\bigr)$$

由于 $k$ 最多只到 $\lfloor \log_2 n \rfloor$，整张表的格子总数只有 $n \times (\lfloor \log_2 n \rfloor + 1)$，建表时间和空间复杂度都是干干净净的 $O(n \log n)$。

我们拿 6 个数字 `[4, 2, 9, 1, 7, 5]`（下标 `0` 到 `5`）把这张表亲手填出来看一眼。

| 层数 `k` 与覆盖长度 | `i = 0` | `i = 1` | `i = 2` | `i = 3` | `i = 4` | `i = 5` |
| --- | --- | --- | --- | --- | --- | --- |
| `k = 0`（长度 `1`） | `4` | `2` | `9` | `1` | `7` | `5` |
| `k = 1`（长度 `2`） | `4`（`[0,1]`） | `9`（`[1,2]`） | `9`（`[2,3]`） | `7`（`[3,4]`） | `7`（`[4,5]`） | 越界不存 |
| `k = 2`（长度 `4`） | `9`（`[0,3]`） | `9`（`[1,4]`） | `9`（`[2,5]`） | 越界不存 | 越界不存 | 越界不存 |

表建好了，最精彩的 $O(1)$ 查询魔术马上登场。现在假设要查询任意区间 `[L, R]`，比如查询 `[1, 5]`（长度 `len = 5`）。

长度 `5` 不是 2 的整数次幂，怎么办呢？抓住最大值运算的**幂等性（Idempotence）**就行。所谓幂等性，就是同一个元素就算被反复算进好几遍，结果依然丝毫不变，比如 `max(9, 9) = 9`。

因此我们只需要找到不超过区间长度 `len` 的最大 2 次幂 $2^k$（这里 $2^2 = 4 \le 5 < 8$，所以 `k = 2`）。由于 $2^k$ 一定大于 `len` 的一半，我们只要拿两块长度都是 $2^k$ 的积木，一块紧贴左端点 `L` 往右铺，覆盖 `[L, L + 2^k - 1]`；另一块紧贴右端点 `R` 往左铺，覆盖 `[R - 2^k + 1, R]`。

这两块积木中间虽然重叠了一截，却保证 100% 盖满整个 `[L, R]` 且绝不超出边界半步！

$$\text{query}(L, R) = \max\bigl(st[k][L],\; st[k][R - 2^k + 1]\bigr)$$

拿刚才的 `[1, 5]` 代进去算一遍，左块取 `st[2][1]` 覆盖 `[1, 4]` 得 `9`，右块取 `st[2][5 - 4 + 1] = st[2][2]` 覆盖 `[2, 5]` 得 `9`。重叠段 `[2, 4]` 完全不干扰结果，做一次 `max(9, 9) = 9`，两次数组下标访问直接出答案！

除了 `max` 和 `min`，凡是满足幂等律与结合律的运算，包括最大公约数 [GCD](https://algo.codefather.cn/algorithms/number-theory/gcd?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、按位与 `&`、按位或 `|`，全都可以原封不动套用这份 $O(1)$ 重叠查询公式。

| 核心操作 | 时间复杂度 | 空间复杂度 | 关键前提说明 |
| --- | --- | --- | --- |
| 预处理建表 `build` | $O(n \log n)$ | $O(n \log n)$ | 仅需一次性倍增递推 |
| 幂等区间查询 `query(L, R)` | 严格 $O(1)$ | $O(1)$ | 仅两次查表加一次合并 |
| 单点或区间修改 | 不支持（需 $O(n \log n)$ 重建） | $O(n \log n)$ | 面向纯静态只读数组 |

## 真实工程与算法里的稀疏表

虽然稀疏表不支持动态修改，可在大量「一次落盘、亿次只读」的高频查询系统里，它的 $O(1)$ 延迟无人能敌。

在**只读监控归档与金融历史 K 线系统**里，过去已经收盘的分钟级、日级数据永远不会再改。分析平台把海量历史分片加载进内存时顺手建好稀疏表，不管量化策略回测还是前端图表任意拉拽缩放时间窗口，都能在纳秒级吐出区间最高价、最低价和最大水位波动。

在树形结构的高并发检索里，稀疏表是实现 **$O(1)$ [最近公共祖先（LCA）](https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)** 的终极杀器。把大型类目树、组织架构树或编译器支配树做一遍欧拉遍历，展开成一条长度约 $2n$ 的节点深度数组后，树上任意两点 `u` 和 `v` 的最近公共祖先，恰好等价于它们在欧拉序里首次出现位置之间「深度最小的那个节点」。把这个静态深度数组塞进稀疏表预处理一遍，后续上百万次 LCA 查询全部变成两次查表 $O(1)$ 秒答。

在**基因组序列比对和搜索引擎文本分析**中，工程师构建完后缀数组（Suffix Array）与相邻公共前缀数组 `height` 之后，想快速判断文章里任意两个子串的最长公共前缀（LCP），本质就是求 `height` 数组上对应区间里的最小值。套上稀疏表之后，单次子串相似度查询也立刻压到 $O(1)$。

在算法实战里，如果遇到需要「固定左端点、配合[二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)确定区间最大公约数（GCD）或按位或结果等于目标值的右端点」这类高频题，把稀疏表当成二分里的 $O(1)$ 检验器，总时间能从 $O(n^2)$ 干脆地压到 $O(n \log n)$。

## 稀疏表和线段树前缀和怎么选

很多同学学完区间数据结构之后，面对前缀和、树状数组、线段树和稀疏表四个名字容易犯迷糊。其实按「数据会不会修改」和「运算有没有逆运算或幂等性」这两刀切下去，选型一秒清晰。

| 数据结构 | 是否支持动态修改 | 区间最值 `max / min` | 区间求和 `sum` | 建表耗时 | 单次查询 | 额外空间 |
| --- | --- | --- | --- | --- | --- | --- |
| [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 静态只读 | 不支持 | $O(1)$ | $O(n)$ | $O(1)$ | $O(n)$ |
| 稀疏表（ST 表） | 静态只读 | $O(1)$ | 不适合（重叠翻倍） | $O(n \log n)$ | $O(1)$ | $O(n \log n)$ |
| [树状数组](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 单点修改 $O(\log n)$ | 不支持任意区间 | $O(\log n)$ | $O(n)$ | $O(\log n)$ | $O(n)$ |
| [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | 单点 / 区间修改 $O(\log n)$ | $O(\log n)$ | $O(\log n)$ | $O(n)$ | $O(\log n)$ | $O(4n)$ |

记住这四句口诀，面试遇到区间题再也不会选错。静态求区间和用[前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，静态求区间最值或 GCD 用稀疏表，动态单点改加区间和用[树状数组](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，只要涉及动态改数组又查最值或者批量区间修改，果断上[线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。想进一步分辨动态区间工具的取舍，可以顺手看一遍 [线段树 vs 树状数组深度对比](https://algo.codefather.cn/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [前缀和 vs 差分数组深度对比](https://algo.codefather.cn/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现基础与工程优化版 ST 表

稀疏表的代码量比线段树短了一大截，不到 30 行就能写完。不过从「能跑通」进化到「工业级高性能」，还有两处非常值钱的细节优化。我们先写一版最直白的基础最大值 ST 表看懂骨架，再顺势升级成缓存友好的泛型工程版。

![建表时 st(k)(i) 顺序连续命中缓存 vs st(i)(k) 跨行跳跃未命中](../../../../assets/whiteboard/sparseTable-cache-layout-zh.jpg)

### 1、先写一个基础区间最大值 ST 表

基础版 `BasicSparseTable` 专门演示倍增建表和 `[L, R]` 两块重叠查询的核心逻辑。请格外留意代码里的 `rightStart = r - (1 << k) + 1`，这个 `+ 1` 保证右块恰好停在下标 `r` 上。点击 JavaScript 标签页的「运行代码」，自测脚本会穷举所有子区间和暴力扫描逐一对拍验证。

#### 💻 基础区间最大值稀疏表（BasicSparseTable）

<details open>
<summary><b>Python</b></summary>

```python
import math
from typing import List


class BasicSparseTable:
    def __init__(self, arr: List[int]):
        self.n = len(arr)
        max_k = int(math.log2(max(1, self.n))) + 1
        self.st = [[0] * self.n for _ in range(max_k)]
        self.st[0] = list(arr)

        for k in range(1, max_k):
            half = 1 << (k - 1)
            length = 1 << k
            for i in range(self.n - length + 1):
                self.st[k][i] = max(self.st[k - 1][i], self.st[k - 1][i + half])

    def query_max(self, l: int, r: int) -> int:
        if l < 0 or r >= self.n or l > r:
            raise ValueError("Invalid range")
        k = (r - l + 1).bit_length() - 1
        return max(self.st[k][l], self.st[k][r - (1 << k) + 1])


if __name__ == "__main__":
    nums = [4, 2, 9, 1, 7, 5]
    st = BasicSparseTable(nums)
    assert st.query_max(1, 5) == 9 and st.query_max(3, 5) == 7
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class BasicSparseTable {
  constructor(arr) {
    this.n = arr.length;
    const maxK = Math.floor(Math.log2(Math.max(1, this.n))) + 1;
    // st[k][i] 表示区间 [i, i + 2^k - 1] 的最大值
    this.st = Array.from({ length: maxK }, () => new Array(this.n));

    for (let i = 0; i < this.n; i++) {
      this.st[0][i] = arr[i];
    }
    for (let k = 1; k < maxK; k++) {
      const half = 1 << (k - 1);
      const len = 1 << k;
      for (let i = 0; i + len <= this.n; i++) {
        this.st[k][i] = Math.max(this.st[k - 1][i], this.st[k - 1][i + half]);
      }
    }
  }

  // O(1) 查询闭区间 [l, r] 的最大值
  queryMax(l, r) {
    if (l < 0 || r >= this.n || l > r) throw new RangeError("查询区间越界");
    const k = Math.floor(Math.log2(r - l + 1));
    const rightStart = r - (1 << k) + 1;
    return Math.max(this.st[k][l], this.st[k][rightStart]);
  }
}

// 穷举全部子区间，和暴力扫描逐一对拍
const nums = [4, 2, 9, 1, 7, 5, 8, 3, 6];
const st = new BasicSparseTable(nums);
let allMatch = true;
for (let l = 0; l < nums.length; l++) {
  let bruteMax = -Infinity;
  for (let r = l; r < nums.length; r++) {
    bruteMax = Math.max(bruteMax, nums[r]);
    if (st.queryMax(l, r) !== bruteMax) allMatch = false;
  }
}
console.log("区间 [1, 5] 最大值:", st.queryMax(1, 5), "区间 [3, 8] 最大值:", st.queryMax(3, 8));
console.log(allMatch ? "✅ 基础稀疏表全区间穷举对拍全部通过" : "❌ 检查建表或查询边界");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class BasicSparseTable {
  private readonly n: number;
  private readonly st: number[][];

  constructor(arr: number[]) {
    this.n = arr.length;
    const maxK = Math.floor(Math.log2(Math.max(1, this.n))) + 1;
    this.st = Array.from({ length: maxK }, () => new Array<number>(this.n));

    for (let i = 0; i < this.n; i++) {
      this.st[0][i] = arr[i];
    }
    for (let k = 1; k < maxK; k++) {
      const half = 1 << (k - 1);
      const len = 1 << k;
      for (let i = 0; i + len <= this.n; i++) {
        this.st[k][i] = Math.max(this.st[k - 1][i], this.st[k - 1][i + half]);
      }
    }
  }

  queryMax(l: number, r: number): number {
    if (l < 0 || r >= this.n || l > r) throw new RangeError("Invalid query range");
    const k = Math.floor(Math.log2(r - l + 1));
    return Math.max(this.st[k][l], this.st[k][r - (1 << k) + 1]);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BasicSparseTable {
    private final int n;
    private final int[][] st;

    public BasicSparseTable(int[] arr) {
        this.n = arr.length;
        int maxK = 32 - Integer.numberOfLeadingZeros(Math.max(1, n));
        this.st = new int[maxK][n];
        System.arraycopy(arr, 0, st[0], 0, n);

        for (int k = 1; k < maxK; k++) {
            int half = 1 << (k - 1);
            int len = 1 << k;
            for (int i = 0; i + len <= n; i++) {
                st[k][i] = Math.max(st[k - 1][i], st[k - 1][i + half]);
            }
        }
    }

    public int queryMax(int l, int r) {
        if (l < 0 || r >= n || l > r) throw new IllegalArgumentException("Invalid range");
        int k = 31 - Integer.numberOfLeadingZeros(r - l + 1);
        return Math.max(st[k][l], st[k][r - (1 << k) + 1]);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <bit>
#include <stdexcept>
#include <vector>

class BasicSparseTable {
    int n;
    std::vector<std::vector<int>> st;

public:
    explicit BasicSparseTable(const std::vector<int>& arr) : n(static_cast<int>(arr.size())) {
        int maxK = n > 0 ? static_cast<int>(std::bit_width(static_cast<unsigned>(n))) : 1;
        st.assign(maxK, std::vector<int>(n));
        if (n > 0) st[0] = arr;

        for (int k = 1; k < maxK; ++k) {
            int half = 1 << (k - 1);
            int len = 1 << k;
            for (int i = 0; i + len <= n; ++i) {
                st[k][i] = std::max(st[k - 1][i], st[k - 1][i + half]);
            }
        }
    }

    int queryMax(int l, int r) const {
        if (l < 0 || r >= n || l > r) throw std::out_of_range("Invalid range");
        int k = static_cast<int>(std::bit_width(static_cast<unsigned>(r - l + 1))) - 1;
        return std::max(st[k][l], st[k][r - (1 << k) + 1]);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math/bits"

type BasicSparseTable struct {
	n  int
	st [][]int
}

func NewBasicSparseTable(arr []int) *BasicSparseTable {
	n := len(arr)
	maxK := 1
	if n > 0 {
		maxK = bits.Len(uint(n))
	}
	st := make([][]int, maxK)
	for k := 0; k < maxK; k++ {
		st[k] = make([]int, n)
	}
	copy(st[0], arr)

	for k := 1; k < maxK; k++ {
		half := 1 << (k - 1)
		length := 1 << k
		for i := 0; i+length <= n; i++ {
			a, b := st[k-1][i], st[k-1][i+half]
			if a >= b {
				st[k][i] = a
			} else {
				st[k][i] = b
			}
		}
	}
	return &BasicSparseTable{n: n, st: st}
}

func (t *BasicSparseTable) QueryMax(l, r int) int {
	k := bits.Len(uint(r-l+1)) - 1
	a, b := t.st[k][l], t.st[k][r-(1<<k)+1]
	if a >= b {
		return a
	}
	return b
}
```

</details>


### 2、升级成缓存友好泛型 ST 表

在实际工程和性能敏感场景里，我们还会对基础版做三处升级。

第一，**把跨度维度 `k` 放在第一维 `st[k][i]`，不要写成 `st[i][k]`**。建表时外层枚举 `k`、内层顺序遍历 `i`，把 `i` 放内层能让读写严格沿着连续内存滑行，大幅拉高 CPU 缓存命中率，实测往往比 `st[i][k]` 快出两倍以上。

第二，**预处理整数对数表 `log2[]`**。用 `log2[i] = log2[i >> 1] + 1` 在 $O(n)$ 内算好每个长度对应的最大幂次，查询时直接数组查表，彻底省掉浮点函数 `Math.log2` 的开销与精度隐患。

第三，抽离合并函数 `combiner`，让同一份模板无缝通吃 `max`、`min`、`gcd` 和按位与或。

#### 💻 工程优化版泛型稀疏表（预计算 log2 + 缓存友好布局）

<details open>
<summary><b>Python</b></summary>

```python
import math
from typing import Callable, Generic, List, TypeVar

T = TypeVar("T")


class SparseTable(Generic[T]):
    def __init__(self, arr: List[T], combiner: Callable[[T, T], T]):
        self.n = len(arr)
        self.combiner = combiner
        self.log2 = [0] * (self.n + 1)
        for i in range(2, self.n + 1):
            self.log2[i] = self.log2[i >> 1] + 1

        max_k = self.log2[self.n] + 1 if self.n > 0 else 1
        self.st: List[List[T]] = [list(arr)]
        for k in range(1, max_k):
            half = 1 << (k - 1)
            length = 1 << k
            prev = self.st[k - 1]
            curr = [combiner(prev[i], prev[i + half]) for i in range(self.n - length + 1)]
            self.st.append(curr)

    def query(self, l: int, r: int) -> T:
        if l < 0 or r >= self.n or l > r:
            raise ValueError("Invalid query range")
        k = self.log2[r - l + 1]
        return self.combiner(self.st[k][l], self.st[k][r - (1 << k) + 1])


if __name__ == "__main__":
    data = [12, 18, 24, 6, 30, 15, 45, 9]
    gcd_st = SparseTable(data, math.gcd)
    min_st = SparseTable(data, min)
    assert gcd_st.query(0, 3) == 6 and gcd_st.query(4, 7) == 3 and min_st.query(0, 7) == 6
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class SparseTable {
  // combiner 必须是满足幂等律与结合律的运算，如 Math.max / Math.min / gcd / bitwise & |
  constructor(arr, combiner = Math.max) {
    this.n = arr.length;
    this.combiner = combiner;

    // 1. O(n) 预处理整数对数表，彻底摆脱查询期 Math.log2 浮点开销
    this.log2 = new Int32Array(this.n + 1);
    for (let i = 2; i <= this.n; i++) {
      this.log2[i] = this.log2[i >> 1] + 1;
    }

    // 2. 采用缓存友好的 st[k][i] 布局，建表内层严格连续读写
    const maxK = this.n > 0 ? this.log2[this.n] + 1 : 1;
    this.st = Array.from({ length: maxK }, () => new Array(this.n));
    for (let i = 0; i < this.n; i++) {
      this.st[0][i] = arr[i];
    }

    for (let k = 1; k < maxK; k++) {
      const half = 1 << (k - 1);
      const len = 1 << k;
      const prev = this.st[k - 1];
      const curr = this.st[k];
      for (let i = 0; i + len <= this.n; i++) {
        curr[i] = combiner(prev[i], prev[i + half]);
      }
    }
  }

  // 严格 O(1) 整数查表 + 两次内存读取
  query(l, r) {
    if (l < 0 || r >= this.n || l > r) throw new RangeError("查询区间越界");
    const k = this.log2[r - l + 1];
    return this.combiner(this.st[k][l], this.st[k][r - (1 << k) + 1]);
  }
}

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

// 同时验证 max、min、gcd 三种幂等运算的全区间对拍
const data = [12, 18, 24, 6, 30, 15, 45, 9];
const maxST = new SparseTable(data, Math.max);
const minST = new SparseTable(data, Math.min);
const gcdST = new SparseTable(data, gcd);

let allPass = true;
for (let l = 0; l < data.length; l++) {
  let bMax = data[l], bMin = data[l], bGcd = data[l];
  for (let r = l; r < data.length; r++) {
    bMax = Math.max(bMax, data[r]);
    bMin = Math.min(bMin, data[r]);
    bGcd = gcd(bGcd, data[r]);
    if (maxST.query(l, r) !== bMax || minST.query(l, r) !== bMin || gcdST.query(l, r) !== bGcd) {
      allPass = false;
    }
  }
}
console.log("[0, 3] 最大值:", maxST.query(0, 3), "最小值:", minST.query(0, 3), "最大公约数:", gcdST.query(0, 3));
console.log("[4, 7] 最大公约数:", gcdST.query(4, 7));
console.log(allPass ? "✅ 工程优化版泛型稀疏表（max / min / gcd）全区间对拍通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class SparseTable<T> {
  private readonly n: number;
  private readonly log2: Int32Array;
  private readonly st: T[][];

  constructor(arr: readonly T[], private readonly combiner: (a: T, b: T) => T) {
    this.n = arr.length;
    this.log2 = new Int32Array(this.n + 1);
    for (let i = 2; i <= this.n; i++) {
      this.log2[i] = this.log2[i >> 1] + 1;
    }

    const maxK = this.n > 0 ? this.log2[this.n] + 1 : 1;
    this.st = Array.from({ length: maxK }, () => new Array<T>(this.n));
    for (let i = 0; i < this.n; i++) this.st[0][i] = arr[i];

    for (let k = 1; k < maxK; k++) {
      const half = 1 << (k - 1);
      const len = 1 << k;
      const prev = this.st[k - 1];
      const curr = this.st[k];
      for (let i = 0; i + len <= this.n; i++) {
        curr[i] = combiner(prev[i], prev[i + half]);
      }
    }
  }

  query(l: number, r: number): T {
    if (l < 0 || r >= this.n || l > r) throw new RangeError("Invalid query range");
    const k = this.log2[r - l + 1];
    return this.combiner(this.st[k][l], this.st[k][r - (1 << k) + 1]);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.function.IntBinaryOperator;

public class SparseTable {
    private final int n;
    private final int[] log2;
    private final int[][] st;
    private final IntBinaryOperator combiner;

    public SparseTable(int[] arr, IntBinaryOperator combiner) {
        this.n = arr.length;
        this.combiner = combiner;
        this.log2 = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            log2[i] = log2[i >> 1] + 1;
        }

        int maxK = n > 0 ? log2[n] + 1 : 1;
        this.st = new int[maxK][n];
        System.arraycopy(arr, 0, st[0], 0, n);

        for (int k = 1; k < maxK; k++) {
            int half = 1 << (k - 1);
            int len = 1 << k;
            int[] prev = st[k - 1];
            int[] curr = st[k];
            for (int i = 0; i + len <= n; i++) {
                curr[i] = combiner.applyAsInt(prev[i], prev[i + half]);
            }
        }
    }

    public int query(int l, int r) {
        if (l < 0 || r >= n || l > r) throw new IllegalArgumentException("Invalid query range");
        int k = log2[r - l + 1];
        return combiner.applyAsInt(st[k][l], st[k][r - (1 << k) + 1]);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <functional>
#include <stdexcept>
#include <vector>

template <typename T, typename Combiner>
class SparseTable {
    int n;
    std::vector<int> log2Table;
    std::vector<std::vector<T>> st;
    Combiner combine;

public:
    SparseTable(const std::vector<T>& arr, Combiner fn)
        : n(static_cast<int>(arr.size())), log2Table(n + 1, 0), combine(fn) {
        for (int i = 2; i <= n; ++i) {
            log2Table[i] = log2Table[i >> 1] + 1;
        }
        int maxK = n > 0 ? log2Table[n] + 1 : 1;
        st.assign(maxK, std::vector<T>(n));
        if (n > 0) st[0] = arr;

        for (int k = 1; k < maxK; ++k) {
            int half = 1 << (k - 1);
            int len = 1 << k;
            const auto& prev = st[k - 1];
            auto& curr = st[k];
            for (int i = 0; i + len <= n; ++i) {
                curr[i] = combine(prev[i], prev[i + half]);
            }
        }
    }

    T query(int l, int r) const {
        if (l < 0 || r >= n || l > r) throw std::out_of_range("Invalid query range");
        int k = log2Table[r - l + 1];
        return combine(st[k][l], st[k][r - (1 << k) + 1]);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type SparseTable[T any] struct {
	n        int
	log2     []int
	st       [][]T
	combiner func(T, T) T
}

func NewSparseTable[T any](arr []T, combiner func(T, T) T) *SparseTable[T] {
	n := len(arr)
	log2 := make([]int, n+1)
	for i := 2; i <= n; i++ {
		log2[i] = log2[i>>1] + 1
	}

	maxK := 1
	if n > 0 {
		maxK = log2[n] + 1
	}
	st := make([][]T, maxK)
	st[0] = append([]T(nil), arr...)

	for k := 1; k < maxK; k++ {
		half := 1 << (k - 1)
		length := 1 << k
		prev := st[k-1]
		curr := make([]T, n-length+1)
		for i := 0; i+length <= n; i++ {
			curr[i] = combiner(prev[i], prev[i+half])
		}
		st[k] = curr
	}
	return &SparseTable[T]{n: n, log2: log2, st: st, combiner: combiner}
}

func (t *SparseTable[T]) Query(l, r int) T {
	k := t.log2[r-l+1]
	return t.combiner(t.st[k][l], t.st[k][r-(1<<k)+1])
}
```

</details>


点一下「运行代码」，你会看到同一份泛型 `SparseTable` 一口气通过了区间最大值、区间最小值和区间最大公约数三套全区间穷举对拍。

## 常见变种与下一步学习路线

吃透一维静态 ST 表之后，有三种实用延伸会帮你在难题和工程架构里打开新思路。

第一种是**记录最值下标的 ST 表（ArgMax / ArgMin）**。表格格子不直接存数值，而是存区间最值对应的原始数组下标，合并时比较 `arr[idx1]` 与 `arr[idx2]` 保留胜出者的下标。前面提到的欧拉序 $O(1)$ 查询 LCA，靠的就是这个变种直接定位深度最小的树节点编号。

第二种是**二维稀疏表（2D Sparse Table）**。把一维区间长度 $2^k$ 推广到高 $2^{k_r}$、宽 $2^{k_c}$ 的二维矩形块，花 $O(R C \log R \log C)$ 预处理完四维数组 `st[kr][kc][r][c]` 之后，查询任意子矩阵的最大值或最小值只需拿左上、右上、左下、右下四块重叠矩形合并，依然是严格的 $O(1)$。

第三种是**猫树（Disjoint Sparse Table）**。如果你的静态数组想 $O(1)$ 查询区间乘积取模或者矩阵连乘这类「满足结合律、偏偏不满足幂等性」的运算，普通重叠 ST 表会重复乘中间元素。猫树借助分治中点向左右两侧分别预处理前后缀积，利用二进制最高不同位 `MSB` 一步定位切分点，就能无重叠地 $O(1)$ 合并答案。

顺着区间查询这条主线，下面这条进阶路线能帮你把知识彻底闭环。

第一站立刻去看 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [树状数组（Fenwick Tree）](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把「静态 $O(1)$」与「动态 $O(\log n)$」两套体系融会贯通。

第二站顺手复习 [最近公共祖先（LCA）](https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会倍增思想在树上跳跃和区间最值之间的微妙共通之处。

第三站去站内练两道高频真题，先用刚写的 ST 表解一遍 [滑动窗口最大值](https://algo.codefather.cn/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（顺便对比 [单调队列](https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的 $O(n)$ 思路），再刷一遍 [二叉树的最近公共祖先](https://algo.codefather.cn/problems/236-lowest-common-ancestor-of-a-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把倍增和区间极值彻底收入囊中。

## 配套 LeetCode 真题

- [#239 滑动窗口最大值](https://leetcode.cn/problems/sliding-window-maximum/) (Hard)
- [#1438 绝对差不超过限制的最长连续子数组](https://leetcode.cn/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/) (Medium)
- [#1521 找到最接近目标值的函数值](https://leetcode.cn/problems/find-a-value-of-a-mysterious-function-closest-to-target/) (Hard)
- [#307 区域和检索 - 数组可修改](https://leetcode.cn/problems/range-sum-query-mutable/) (Medium)

## 常见问题 (FAQ)

**Q: 稀疏表（ST 表）为什么不能用来做 O(1) 的区间求和？**

稀疏表的 O(1) 查询依赖两块长为 2^k 的区间重叠盖满 [L, R]。对于 max、min、gcd 这类幂等运算，重叠部分算两遍完全不影响结果；但对于区间求和，中间重叠的元素会被加两次导致结果偏大。静态数组做 O(1) 区间求和直接用更轻量的前缀和就行，只需要 O(n) 空间。

**Q: 既然线段树也能做区间最值查询，什么时候应该优先选稀疏表？**

只要满足「数据建好后不再修改」且「查询次数非常庞大（比如几十万到上千万次）」这两个条件，稀疏表就是更优解。它代码不到线段树三分之一，而且每次查询严格 O(1) 零递归零循环，常数极小；一旦需求变成边改边查，再毫不犹豫切换回线段树。

**Q: 写 ST 表查询公式 r - (1 << k) + 1 时，末尾那个 + 1 是怎么推出来的？**

记住闭区间长度公式就行，从起点 start 出发、长度为 L 的闭区间，它的右端点下标是 start + L - 1。现在我们希望右块的长度 L = 2^k 并且右端点刚好落在 r，解方程 start + 2^k - 1 = r，立刻就能得到 start = r - 2^k + 1。拿 len = 1、L = R 检验一下，k = 0 时 r - 1 + 1 = r，刚好严丝合缝。

**Q: 为什么工程实现里要提前建一张 log2 数组，不直接在查询时调 Math.log2？**

每次查询调用 Math.log2 会走浮点对数运算，既比单次内存数组查表慢，又在某些语言极大数据下存在浮点舍入误差风险。用递推 log2[i] = log2[i >> 1] + 1 只需要 O(n) 的极小预处理成本，就能让后续百万次查询全程纯整数运算、零浮点开销。

**Q: 二维矩阵里也可以用稀疏表做 O(1) 子矩阵最值查询吗？**

完全可以。二维稀疏表对行和列同时做倍增，存下每个左上角 (r, c) 出发、高 2^kr、宽 2^kc 的子矩形最值，建表和空间复杂度是 O(R * C * log R * log C)。查询任意子矩阵时，只需把贴着四个角落的四块重叠矩形取一次最值，依然是严格 O(1)。不过受限于内存占用，通常适合行列在几百到一千左右的中等静态矩阵。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
