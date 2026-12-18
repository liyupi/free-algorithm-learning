# 线性查找 (Linear Search)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

线性查找（Linear Search，又称顺序查找）是从容器起点出发，按顺序逐个比对元素直到命中目标或走完末尾的最基础查找算法。它完全不要求数据事先排好序，也不挑底层数据结构，数组、链表、实时数据流都能直接上手，且额外空间复杂度严格为 O(1)。

它的主要短板是平均与最坏时间复杂度均为 O(n)，面对几十万条无序数据需要高频查询时速度偏慢；但它胜在零预处理成本、极高 CPU 缓存顺序命中率，在极小规模数据或单次扫描任务中往往比花哨算法更省事更快。

日常开发里的短配置表匹配、单向链表检索、数据库小块列存 SIMD 向量化过滤都在用它。新手最先要建立的工程直觉，是「千万别盲目瞧不起 O(n)」，先算清数据规模与查询次数，再决定要不要付出排序或建哈希表的预处理代价。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(n)` | `O(1)` | `O(n)` |

![线性查找 Whiteboard Diagram](../../../../assets/whiteboard/linearSearch-zh.jpg)

## 翻书包找工牌的顺序直觉

周一早上鱼皮赶着去公司开早会，走到闸机口一摸口袋发现工牌没带，多半塞在双肩包里了。包里乱糟糟堆着充电宝、数据线、耳机盒、工牌和折叠伞，压根没按什么规律摆整齐。

既然东西毫无顺序可言，你既没法「折半排除」，也没法「按编号直达」。最靠谱的办法就是拉开拉链，从最上面一件件拿出来看，只要一眼瞧见工牌就立刻收手进门；要是翻到包底全看完了还没见到，就能笃定工牌落在家里的桌子上了。

这种从头到尾逐个比对、命中就停手的朴素办法，就是**线性查找（Linear Search）**，也常叫顺序查找。它虽然是所有查找算法里门槛最低的一位，可千万别把它当成只配在教科书第一页露脸的玩具，在现代 CPU 硬件和真实工程里，它藏着不少反直觉的性能优势。

## 看似朴素背后的复杂度真相

先把账算明白。假设序列一共有 $n$ 个元素，如果目标刚好蹲在下标 `0`，第 1 次比对就命中收工，最好时间复杂度是 $O(1)$。

![小数组顺序扫描吃满 CPU 缓存行预取与分支预测红利](../../../../assets/whiteboard/linearSearch-cache-vs-binary-zh.jpg)

如果目标随机分布在任意位置，平均要扫过一半元素（约 $\frac{n + 1}{2}$ 次比较）；如果目标躲在最末尾或者根本不在数组里，就得老老实实查满 $n$ 次。去掉常数系数，平均和最坏时间复杂度统统是 $O(n)$，整个过程只用了一个循环下标，额外空间是 $O(1)$。

不过到了真机运行层面，有一个特别容易颠覆新手认知的现象。**当数组规模很小（通常在 16 到 32 个元素以内）时，就算数组早就排好序了，线性查找的实际运行时间常常比 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 还要快！**

原因藏在现代 CPU 的两个脾气里。第一，顺着连续数组一个接一个读内存，CPU 的硬件预取器会把整条 64 字节缓存行提前搬进 L1 高速缓存，几乎零等待；而且循环条件极其规律，分支预测几乎 100% 命中。第二，现代编译器和数据库甚至能自动启用 SIMD 向量指令（如 AVX2、NEON），在单个指令周期内同时拿目标值跟 8 个甚至 16 个整数并行比对！反观二分查找，每次比较完都要看结果决定往左跳还是往右跳，分支预测经常猜错导致流水线清空，小数组上反而讨不到便宜。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(1)$ | 目标恰好位于第一个元素 |
| 平均时间复杂度 | $O(n)$ | 均匀随机命中平均检查 $(n + 1) / 2$ 个元素 |
| 最坏时间复杂度 | $O(n)$ | 目标在末尾或不存在，需扫完全部 $n$ 格 |
| 额外空间复杂度 | $O(1)$ | 原地顺序扫描，仅维护循环下标 |
| 数据结构要求 | 任意线性结构 | 不要求有序，数组、链表、迭代器通吃 |

## 手算一次命中与未命中的扫描

我们拿无序数组 `[18, 7, 42, 15, 29]` 分别走一遍查找 `15`（命中）和查找 `99`（未命中），亲眼看看每一步发生了几次判断。

| 步骤 | 当前下标 `i` | 读取值 `arr[i]` | 查 `15` 的结果 | 查 `99` 的结果 |
| --- | --- | --- | --- | --- |
| 第 1 步 | `0` | `18` | `18 != 15`，继续 | `18 != 99`，继续 |
| 第 2 步 | `1` | `7` | `7 != 15`，继续 | `7 != 99`，继续 |
| 第 3 步 | `2` | `42` | `42 != 15`，继续 | `42 != 99`，继续 |
| 第 4 步 | `3` | `15` | `15 == 15`，命中返回 `3` | `15 != 99`，继续 |
| 第 5 步 | `4` | `29` | 已结束 | `29 != 99`，扫完返回 `-1` |

留心表格里每次迭代悄悄干的两件事。循环每往前迈一步，CPU 既要判断「有没有撞到数组尽头 `i < n`」，又要判断「当前元素是不是目标 `arr[i] === target`」。如果数组很长，光是在内层循环里反复检查下标越界就白白吃掉了一半的比较指令。

## 哨兵优化怎么省掉一半比较

计算机大师高德纳在《计算机程序设计艺术》里专门介绍过一招经典的「哨兵线性查找（Sentinel Linear Search）」，只改几行代码就能把循环里的越界检查彻底抹掉。

![哨兵法暂存尾元素并安插目标值省掉内层循环越界判断](../../../../assets/whiteboard/linearSearch-sentinel-trick-zh.jpg)

思路特别巧妙。在开始扫描前，我们先把数组末尾元素 `last = arr[n - 1]` 临时存进一个变量里，然后**直接把目标值 `target` 放进 `arr[n - 1]` 当「哨兵」**。

这一步带来的变化非常爽快。既然数组末尾一定摆着一个货真价实的 `target`，里面的 `while` 循环就绝对不可能跑出数组边界！于是内层循环瘦身成光秃秃的一行 `while (arr[i] !== target) i++`，每次迭代少做整整一次边界比较。

循环一旦停下来，别忘了立刻把原来的 `last` 原样放回 `arr[n - 1]` 恢复现场。接着只需判断一次收尾条件，如果停下来的位置 `i < n - 1`，说明是在前面真正碰到了目标；或者虽然走到了 `n - 1`，但原来的 `last` 本身就等于 `target`，同样算命中返回 `i`；否则就说明撞上的是我们自己安插的假哨兵，安心返回 `-1`。

顺手提醒一个非常真实的工程边界。哨兵法会在查找期间短暂修改数组末尾元素，因此**只能用在独占的可变数组上**。要是多线程并发读取同一份共享只读数组，千万别用哨兵法，否则并发写入会立刻引发竞态 Bug。

## 真实工程里线性查找的四个舞台

不要被「暴力搜索」的外号吓住，在下面四个真实工程场景里，线性查找反而是综合表现最优秀的方案。

第一个舞台是小规模业务配置与标签匹配。比如鱼皮在「面试鸭」前端筛选组件里检查当前标签在不在 12 个热门方向里，或者后端微服务网关匹配 8 条静态白名单前缀。数据量这么小，现场花时间和内存去构造一个 `HashSet` 或先排序再二分纯属杀鸡用牛刀，一条线性查找既清晰又飞快。

第二个舞台是一次性查询的无序数据或链式结构。假设接口刚刚从上游拉回来 5000 条未排序日志，你的业务只需要找里面第一条报错记录，查完就丢。如果先排个序再二分，光排序就花了 $O(n \log n)$，远比直接一趟线性扫完 $O(n)$ 慢得多。而面对 [单向链表](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 这种无法随机跳转的结构，顺序扫描更是唯一原生选择。

第三个舞台是现代分析型数据库的 SIMD 向量化扫描。像 ClickHouse、DuckDB 和 PostgreSQL 在对压缩列存块执行过滤扫描时，底层把一整列紧凑整数连续放进 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 缓冲，借助 CPU 的 SIMD 向量指令一条指令同时比对多个槽位，顺序扫描的吞吐量可以飙到每秒数十 GB。

第四个舞台是底层高性能容器的「小容量快路径」。不少语言的底层优化库（例如 C++ 的 `llvm::SmallVector`、部分小集合实现和浏览器 DOM 属性存储）会在元素数量少于阈值时直接用紧凑小数组加线性查找，等数量涨起来再自动切换成哈希表或树，这样既省去海量对象指针开销，又把 L1 缓存吃得满满当当。

## 线性查找、二分查找、哈希查找怎么选

在实际项目里拿到一个查找需求，顺着三个问题就能一秒拍板。

先看「数据量大小和查询频次」。如果元素少于二三十个，或者无序数据只查一次就扔，直接线性查找最省心；别忘了数组与链表的内存差异也会影响实测速度，可以对照 [数组 vs 链表深度对比](https://algo.codefather.cn/compare/array-vs-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 进一步体会连续内存的缓存红利。

再看「数据是否有序」。如果数据量很大且已经有序，或者需要找大于等于目标值的边界与区间范围，果断切换成 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把耗时压到 $O(\log n)$。

如果无序数据需要被反复高频精确查找成千上万次，并且内存空间充裕，直接提前建好映射表跑 [哈希查找](https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，用 $O(n)$ 空间换来后续每次 $O(1)$ 瞬间命中。

## 动手实现基础扫描与哨兵优化版

下面我们分两步亲手把线性查找敲出来。第一步写日常最常用的标准单目标查找和收集全部匹配下标的多目标查找；第二步亲手实现高德纳同款的哨兵优化版，重点验证末尾元素恢复逻辑。

### 1、先写支持查找全部下标的基础版

日常写业务时，除了找到第一个匹配项立刻返回，还经常需要找出所有满足条件的位置。下面的代码同时给出 `linearSearch` 和 `linearSearchAll`，支持在六种语言间切换阅读，点开 JavaScript 标签页就能直接运行自测。

#### 💻 标准线性查找与全匹配收集

<details open>
<summary><b>Python</b></summary>

```python
def linear_search(arr: list[int], target: int) -> int:
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1

def linear_search_all(arr: list[int], target: int) -> list[int]:
    return [i for i, val in enumerate(arr) if val == target]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 查找目标首次出现的下标，不存在返回 -1
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

// 收集目标在无序数组中出现的全部下标
function linearSearchAll(arr, target) {
  const indices = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) indices.push(i);
  }
  return indices;
}

// 运行演示与自测
const data = [18, 7, 42, 15, 29, 15];
const firstIdx = linearSearch(data, 15);
const missIdx = linearSearch(data, 99);
const allIdx = linearSearchAll(data, 15);
console.log("首次命中 15 下标:", firstIdx, "| 缺失 99:", missIdx, "| 全部 15 下标:", allIdx);
const ok =
  firstIdx === 3 &&
  missIdx === -1 &&
  JSON.stringify(allIdx) === "[3,5]" &&
  linearSearch([], 1) === -1;
console.log(ok ? "✅ 标准线性查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function linearSearch<T>(arr: readonly T[], target: T): number {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

export function linearSearchAll<T>(arr: readonly T[], target: T): number[] {
  const indices: number[] = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) indices.push(i);
  }
  return indices;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class LinearSearchBasic {
    public static int search(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }

    public static List<Integer> searchAll(int[] arr, int target) {
        List<Integer> res = new ArrayList<>();
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) res.add(i);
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

int linearSearch(const std::vector<int>& arr, int target) {
    for (int i = 0; i < static_cast<int>(arr.size()); ++i) {
        if (arr[i] == target) return i;
    }
    return -1;
}

std::vector<int> linearSearchAll(const std::vector<int>& arr, int target) {
    std::vector<int> indices;
    for (int i = 0; i < static_cast<int>(arr.size()); ++i) {
        if (arr[i] == target) indices.push_back(i);
    }
    return indices;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func LinearSearch(arr []int, target int) int {
	for i, v := range arr {
		if v == target {
			return i
		}
	}
	return -1
}

func LinearSearchAll(arr []int, target int) []int {
	var indices []int
	for i, v := range arr {
		if v == target {
			indices = append(indices, i)
		}
	}
	return indices
}
```

</details>


基础版看起来非常简单，但别急着划走，接着看看怎么通过安插哨兵把内层循环里的 `i < n` 越界判断彻底砍掉。

### 2、再升级成无越界判断的哨兵查找

写哨兵版时一定要盯紧两处边界。第一，开头先拦截空数组 `n === 0`，否则读取 `arr[n - 1]` 会直接出错；第二，退出 `while` 循环后**无论是否命中，第一件事必须把 `last` 恢复回 `arr[n - 1]`**，确保不破坏调用方的原始数组。

#### 💻 哨兵优化线性查找（省掉内层越界判断）

<details open>
<summary><b>Python</b></summary>

```python
def sentinel_linear_search(arr: list[int], target: int) -> int:
    n = len(arr)
    if n == 0:
        return -1

    last = arr[n - 1]
    arr[n - 1] = target

    i = 0
    while arr[i] != target:
        i += 1

    arr[n - 1] = last
    return i if (i < n - 1 or last == target) else -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 哨兵法：暂存尾元素并安插 target 当哨兵，内层循环免去 i < n 判断
function sentinelLinearSearch(arr, target) {
  const n = arr.length;
  if (n === 0) return -1;

  const last = arr[n - 1];
  arr[n - 1] = target;

  let i = 0;
  while (arr[i] !== target) {
    i++;
  }

  // 立刻还原末尾元素，绝不污染原数组
  arr[n - 1] = last;

  if (i < n - 1 || last === target) return i;
  return -1;
}

// 运行演示与自测
const nums = [18, 7, 42, 15, 29];
const snapshot = JSON.stringify(nums);
const hitMid = sentinelLinearSearch(nums, 15);
const hitTail = sentinelLinearSearch(nums, 29);
const miss = sentinelLinearSearch(nums, 99);
const single = sentinelLinearSearch([42], 42);
const empty = sentinelLinearSearch([], 1);
console.log("命中中间 15:", hitMid, "| 命中末尾 29:", hitTail, "| 缺失 99:", miss);
console.log("原数组是否完整还原:", JSON.stringify(nums) === snapshot);
const ok =
  hitMid === 3 &&
  hitTail === 4 &&
  miss === -1 &&
  single === 0 &&
  empty === -1 &&
  JSON.stringify(nums) === snapshot;
console.log(ok ? "✅ 哨兵线性查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function sentinelLinearSearch<T>(arr: T[], target: T): number {
  const n = arr.length;
  if (n === 0) return -1;

  const last = arr[n - 1];
  arr[n - 1] = target;

  let i = 0;
  while (arr[i] !== target) {
    i++;
  }

  arr[n - 1] = last;
  return i < n - 1 || last === target ? i : -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SentinelLinearSearch {
    public static int search(int[] arr, int target) {
        int n = arr.length;
        if (n == 0) return -1;

        int last = arr[n - 1];
        arr[n - 1] = target;

        int i = 0;
        while (arr[i] != target) {
            i++;
        }

        arr[n - 1] = last;
        return (i < n - 1 || last == target) ? i : -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

int sentinelLinearSearch(std::vector<int>& arr, int target) {
    int n = static_cast<int>(arr.size());
    if (n == 0) return -1;

    int last = arr[n - 1];
    arr[n - 1] = target;

    int i = 0;
    while (arr[i] != target) {
        ++i;
    }

    arr[n - 1] = last;
    return (i < n - 1 || last == target) ? i : -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func SentinelLinearSearch(arr []int, target int) int {
	n := len(arr)
	if n == 0 {
		return -1
	}

	last := arr[n-1]
	arr[n-1] = target

	i := 0
	for arr[i] != target {
		i++
	}

	arr[n-1] = last
	if i < n-1 || last == target {
		return i
	}
	return -1
}
```

</details>


点击「运行代码」仔细看输出结果，你可以看到不论目标躲在中间、躲在末尾还是压根不存在，哨兵版都能给出准确答案，同时保证原数组毫发无损。

## 线性扫描的常见工程变种

顺着线性查找往前拓展，还有三个在实战和面试里非常实用的变种思路。

![自组织列表 Move-to-Front 将刚命中热数据挪到表头加速下次查询](../../../../assets/whiteboard/linearSearch-move-to-front-zh.jpg)

第一种是**自组织查找（Move-to-Front 与 Transpose）**。现实世界的数据访问极度符合二八定律，20% 的热门数据承接了 80% 的查询。在链表或动态列表里，每次顺序查中某个热点元素后，顺手把它移到表头（Move-to-Front）或往前挪一格（Transpose），后续热点查询就能瞬间缩成接近 $O(1)$，这套直觉跟 [LRU 缓存](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把刚访问的数据挪到热端一脉相承。

第二种是**双端同步扫描**。同时派两个指针从下标 `0` 和 `n - 1` 向中间靠拢查找，虽然最坏情况依然需要访问全部元素，但遇到躲在数组后半段的目标时能直接少走一半冤枉路。

第三种是把「盲目嵌套的线性扫描」升级成线性算法套路。很多面试题暴力解法是两层循环反复线性查找（$O(n^2)$），当你学会用 [双指针技巧](https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [滑动窗口](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 复用上一轮已经扫过的情报后，就能把重复扫描彻底消除，一举压缩成单趟 $O(n)$。

## 学完线性查找后推荐继续学什么

把最基础的顺序扫描与哨兵优化吃透之后，正好借它做标尺，顺势解锁更快的高阶查找武器。

第一步立刻对比学习 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲身体会从 $O(n)$ 跃升到 $O(\log n)$ 的震撼差距，顺便把 `lowerBound` 边界模板拿下。

第二步接着拿下 [哈希查找](https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，学会用空间换时间，把嵌套线性查找一秒压平。

第三步去站内亲手刷两道跟线性扫描和提速思维紧密相连的经典入门题，先用 [移动零](https://algo.codefather.cn/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟单趟线性原地扫描，再刷 [两数之和](https://algo.codefather.cn/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 亲身体验从 $O(n^2)$ 线性暴力升级到 $O(n)$ 哈希查找的爽感。

## 配套 LeetCode 真题

- [#1 两数之和](https://leetcode.cn/problems/two-sum/) (Easy)
- [#283 移动零](https://leetcode.cn/problems/move-zeroes/) (Easy)
- [#136 只出现一次的数字](https://leetcode.cn/problems/single-number/) (Easy)
- [#169 多数元素](https://leetcode.cn/problems/majority-element/) (Easy)

## 常见问题 (FAQ)

**Q: 线性查找和顺序查找是同一个算法吗？**

是的，两者完全指同一种算法，都是从头到尾按顺序逐个检查元素直到命中目标或遍历完整个集合。英文里通常称为 Linear Search 或 Sequential Search。

**Q: 既然线性查找是 O(n)，日常写代码什么时候用它才不会被面试官吐槽？**

主要有三种合理场景，分别是数据规模极小（比如二三十个元素以内）、无序集合只需一次性单次查找，以及数据存放在不支持随机访问的单向链表或流式迭代器中。如果数据很大且会高频重复查，就应当主动提出用哈希表或排序加二分来优化。

**Q: 为什么哨兵线性查找不能随便用在多线程共享数组里？**

哨兵优化需要先把原数组末尾槽位 arr[n - 1] 改写成目标值，查完再还原。如果有另一个线程同时在读取这个数组，它可能会读到被临时覆盖的错误数据，甚至两个线程同时写末尾导致还原出脏数据，破坏线程安全。

**Q: 在 JavaScript 和 Python 里调用 indexOf、includes 或 in 运算符，底层是线性查找吗？**

对数组（JS Array）和列表（Python list）而言，indexOf、includes、find 以及 x in my_list 底层全部是 O(n) 线性查找。但对 Set 和 Map / dict 使用 has 或 x in my_set 时，底层走的是 O(1) 哈希查找。切忌在循环里对大数组反复调用 includes。

**Q: 如果数据访问有明显冷热不均，怎么在不建哈希表的前提下优化线性查找？**

可以采用自组织列表策略，比如 Move-to-Front（每次查中后把该元素挪到表头）或 Transpose（查中后与前一个元素交换）。当少数热点元素占据绝大部分查询时，平均比较步数会大幅下降，且不需要额外哈希表内存。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
