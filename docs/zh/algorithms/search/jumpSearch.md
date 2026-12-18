# 跳跃查找 (Jump Search)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/search/jumpSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/jumpSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

跳跃查找（Jump Search，又称分块步长查找）是在有序数组里先按固定步长 √n 大步往前跨越定位目标所在区块，再回到该区块内顺序扫描的查找算法。它只需要 O(1) 额外空间，就能把顺序查找的 O(n) 压缩到 O(√n)。

它的速度介于线性查找与二分查找之间，最大特色是全程只朝前跳跃、最多只在命中区块后回退一次，非常适合倒退成本高昂的顺序存储介质或按块读取的分块索引系统；但面对内存里支持任意跳转的普通有序数组时，纯查找速度不如 O(log n) 的二分查找。

真实工程里，数据库稀疏块索引、倒排链表跳块以及竞赛高频的「根号分块」思想全跟它一脉相承。新手记住「用 √n 步长平衡大步跨越次数与块内线性扫描次数」这条直觉，再往下多加几层跳跃索引，就能一眼看透跳表为什么能做到 O(log n)。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(√n)` | `O(1)` | `O(√n)` |

![跳跃查找 Whiteboard Diagram](../../../../assets/whiteboard/jumpSearch-zh.jpg)

## 按块大步跨越的找书直觉

鱼皮在图书馆找一本按编号升序排好的技术书，编号是 `55`，眼前这排书架一共码了 16 本书。

从第 1 本挨个瞄过去太慢了，可如果这条书架通道窄到不好频繁折返，像二分查找那样一会儿冲到尾巴、一会儿退回开头来回横跳也很折腾。鱼皮想出了一个特别省腿的折中办法。

他干脆**每次跨过 4 本书只看一眼书脊编号**，依次瞄第 4 本、第 8 本、第 12 本。看到第 4 本是 `10`（太小）、第 8 本是 `30`（还小），看到第 12 本刚好是 `55`（大于等于目标了），鱼皮立刻停下脚步。既然书是排好序的，编号 `55` 肯定躲在刚才跨过的第 9 本到第 12 本这 4 本书里，慢下来翻完这短短 4 本就稳稳拿到手。

这种「先按固定步长大步跳跃锁定区间，再在局部小块里线性扫描」的查找方式，就是**跳跃查找（Jump Search）**。

## 为什么最优步长恰好是 $\sqrt{n}$

刚听到跳跃查找的同学几乎都会冒出同一个疑问，每次到底该跳几格才最划算？跳 2 格行不行？跳 100 格行不行？

![跳跃次数 n/m 与块内扫次数 m 在步长 m = √n 处取得总和最小值](../../../../assets/whiteboard/jumpSearch-sqrt-balance-zh.jpg)

拿笔列一道极简算式，答案就会自己跳出来。假设有序数组长度为 $n$，我们设定的固定跳跃步长为 $m$。

在最坏情况下，目标值躲在数组靠后某个区块的末尾。第一阶段大步跨越，每跳一步检查 1 个块尾，最多要跳 $\frac{n}{m}$ 次；第二阶段回到目标区块里逐个顺序比对，块内最多检查 $m - 1$ 个元素。把两个阶段的比较次数加在一起，最坏总比较次数就是：

$$f(m) = \frac{n}{m} + (m - 1)$$

这里藏着一对天然拉锯的矛盾。如果步长 $m$ 设得太小，大步跨越阶段就要跳太多次（$\frac{n}{m}$ 很大）；如果步长 $m$ 设得太大，跨块倒是很快，可退回块内线性扫又得扫太长（$m$ 很大）。根据高中就学过的均值不等式（或者对 $m$ 求导令导数为 0），当两项刚好相等时总和最小：

$$\frac{n}{m} = m \implies m = \sqrt{n}$$

把 $m = \sqrt{n}$ 代回公式，最坏总比较次数被稳稳压在 $2\sqrt{n} - 1$ 以内，时间复杂度就是 **$O(\sqrt{n})$**！

具体感受一下数字差距。假设有序数组有 `10,000` 个元素，[线性查找](https://algo.codefather.cn/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 最坏要查 `10,000` 次，跳跃查找按步长 `100` 最多只要查 `200` 次（直接提速 50 倍），而 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 最多查 `14` 次。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(1)$ | 第 1 块末尾或首个元素直接命中 |
| 平均时间复杂度 | $O(\sqrt{n})$ | 约 $\frac{\sqrt{n}}{2}$ 次跳跃加 $\frac{\sqrt{n}}{2}$ 次块内扫描 |
| 最坏时间复杂度 | $O(\sqrt{n})$ | 最坏执行 $\frac{n}{\sqrt{n}} + \sqrt{n} - 1 \approx 2\sqrt{n}$ 次比较 |
| 额外空间复杂度 | $O(1)$ | 仅维护步长 `step`、块起点 `prev` 与块终点 `curr` |
| 前置依赖条件 | 严格有序 | 依赖块尾元素单调性来判断目标落在哪一块 |

## 手算一次跳跃定位与块内回扫

我们拿图书馆里 16 本按编号排好序的书 `[1, 4, 7, 10, 15, 19, 24, 30, 35, 42, 48, 55, 61, 70, 82, 95]` 来查找目标 `55`。因为 $n = 16$，最优步长 `step = 4`。

![跳跃查找锁定目标块后在遇到大于 target 的元素时提前终止](../../../../assets/whiteboard/jumpSearch-block-trace-zh.jpg)

| 阶段与步骤 | 检查下标与数值 | 判断结果 | 下一步动作 |
| --- | --- | --- | --- |
| 跳跃第 1 步 | 块尾 `3`（值 `10`） | `10 < 55`，目标在更右侧 | `prev = 4`，块尾推进到 `7` |
| 跳跃第 2 步 | 块尾 `7`（值 `30`） | `30 < 55`，目标还在右侧 | `prev = 8`，块尾推进到 `11` |
| 跳跃第 3 步 | 块尾 `11`（值 `55`） | `55 >= 55`，锁定区块 `[8..11]` | 停止跳跃，切入块内扫描 |
| 块内扫第 1 步 | `8`（值 `35`） | `35 < 55` | 指针右移到 `9` |
| 块内扫第 2 步 | `9`（值 `42`） | `42 < 55` | 指针右移到 `10` |
| 块内扫第 3 步 | `10`（值 `48`） | `48 < 55` | 指针右移到 `11` |
| 块内扫第 4 步 | `11`（值 `55`） | `55 == 55`，命中！ | 返回下标 `11` |

顺手留意一个可以顺便省工的细节。假设刚才我们要找的是数组里并不存在的 `40`，锁定区块 `[8..11]` 后，块内扫到下标 `9` 看到 `42 > 40` 时，因为数组是有序的，后面的 `48` 和 `55` 只会更大，**这时应该立刻提前终止返回 `-1`**，压根不用傻傻扫完整个区块。

## 既然二分更快为什么还要学跳跃查找

鱼皮向来主张讲技术要实话实说。如果你的数据安安静静躺在普通内存数组里，单纯比查找速度，$O(\sqrt{n})$ 的跳跃查找确实打不过 $O(\log n)$ 的二分查找。那它为什么依然稳稳占着经典查找算法的一席之地？

真正的原因藏在下面四个真实工程与系统架构场景里。

第一个场景是**只能向前快进、倒退代价极高的存储介质**。在老式磁带归档系统、单向压缩日志流或者只适合顺序预读的磁盘块上，二分查找每次折半都要反复大幅向前、向后寻道跳转，硬件倒带成本极高。而跳跃查找在第一阶段只朝前跨步，锁定区块后最多只回头退一次（如果保留了上一块起点指针，甚至连物理倒退都不需要），单向访问模式非常友好。

第二个场景是**数据库与搜索引擎的稀疏块索引**。MySQL InnoDB 的 [B+ 树](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 数据页内部槽位目录、Lucene / Elasticsearch 倒排链表上的 `SkipList` 跳表指针，以及 Parquet 列存文件按 Row Group 跳过 `min/max` 统计块，底层全都是「先跳过不匹配的整块，命中目标块后再顺扫解压」的分块跳跃逻辑。

第三个场景是**有序单向链表加一层快车道**。前面学二分查找时我们知道普通 [单向链表](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 没法 $O(1)$ 取中点，但如果你每隔 $\sqrt{n}$ 个节点额外拉一条辅助指针，单向链表立刻就能跑起 $O(\sqrt{n})$ 的跳跃查找，而且内存开销极小。

第四个场景是算法竞赛与高性能计算里鼎鼎大名的**根号分块（Square Root Decomposition）**。把长度为 $n$ 的序列切成 $\sqrt{n}$ 块，分别维护每块的区间和、最大值或标签，就能在不需要复杂树形结构的情况下，以 $O(\sqrt{n})$ 优雅处理区间修改和离线查询（比如莫队算法），而跳跃查找正是理解根号权衡的最佳起点。

## 跳跃查找和二分、跳表、插值怎么对比

把查找家族的几位成员摆在同一张桌子上看，跳跃查找所处的生态位会格外清晰。

![从单层 √n 跳跃到二阶 n^(1/3) 再到多层跳表 O(log n) 的层级演进](../../../../assets/whiteboard/jumpSearch-to-skiplist-zh.jpg)

| 查找算法 | 平均时间复杂度 | 空间复杂度 | 跳跃方向特征 | 典型适用场景 |
| --- | --- | --- | --- | --- |
| [线性查找](https://algo.codefather.cn/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(n)$ | $O(1)$ | 单向逐格前移 | 极小数组、无序单次查 |
| 跳跃查找 | $O(\sqrt{n})$ | $O(1)$ | 单向前跳 + 最多回扫 1 块 | 倒退昂贵介质、分块索引入门 |
| [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(\log n)$ | $O(1)$ | 双向折半来回跳 | 内存有序数组通用首选 |
| [插值查找](https://algo.codefather.cn/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(\log \log n)$ | $O(1)$ | 按数值比例动态估算跳点 | 超大均匀分布静态有序数据 |
| [跳表](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(\log n)$ | $O(n)$ | 多层稀疏索引逐层下沉 | 动态有序链表（Redis ZSet） |

这里有一个特别漂亮的思维贯通点。**跳跃查找本质上就是一座「只有 2 层的静态跳表」**！第 1 层每隔 $\sqrt{n}$ 步放一个快车站点，第 0 层是原始顺序车道。

顺着这个思路再多加 1 层更粗的快车道（粗步长 $n^{2/3}$、细步长 $n^{1/3}$），总耗时立刻降成 $O(n^{1/3})$；如果一路叠加到 $\log_2 n$ 层索引，你就亲手重新发明了 Redis ZSet 底层用的 [跳表](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，复杂度直达 $O(\log n)$！

## 动手实现标准跳跃与多级分块版

下面我们分两步亲手实现跳跃查找。第一步写边界严谨的标准 $\sqrt{n}$ 跳跃查找，彻底避开数组长度不是完全平方数时的越界坑；第二步亲手实现刚才聊到的「二阶多级跳跃查找」，用真机对比计数亲眼见证从 $O(\sqrt{n})$ 降到 $O(n^{1/3})$ 的提速效果。

### 1、先写边界严谨的标准跳跃查找

写标准版时有两个高频踩坑点。第一，当数组长度 `n` 不是完全平方数（比如 `n = 10`，步长 `3`），跨到末尾时 `step` 很容易超出 `n`，所以每次访问块尾下标必须套上 `Math.min(end, n) - 1` 截断保护！第二，在块内线性扫时如果发现 `arr[i] > target`，顺手直接退出返回 `-1`。

#### 💻 标准 √n 跳跃查找（带越界截断与早停）

<details open>
<summary><b>Python</b></summary>

```python
import math

def jump_search(arr: list[int], target: int) -> int:
    n = len(arr)
    if n == 0 or target < arr[0] or target > arr[-1]:
        return -1

    step = max(1, math.isqrt(n))
    prev = 0
    end = step

    while arr[min(end, n) - 1] < target:
        prev = end
        end += step
        if prev >= n:
            return -1

    limit = min(end, n)
    for i in range(prev, limit):
        if arr[i] == target:
            return i
        if arr[i] > target:
            return -1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function jumpSearch(arr, target) {
  const n = arr.length;
  if (n === 0 || target < arr[0] || target > arr[n - 1]) return -1;

  const step = Math.max(1, Math.floor(Math.sqrt(n)));
  let prev = 0;
  let end = step;

  // 阶段 1：按固定步长大步前跳，注意 Math.min 防止越界
  while (arr[Math.min(end, n) - 1] < target) {
    prev = end;
    end += step;
    if (prev >= n) return -1;
  }

  // 阶段 2：在锁定区块 [prev, min(end, n) - 1] 内线性扫描并早停
  const limit = Math.min(end, n);
  for (let i = prev; i < limit; i++) {
    if (arr[i] === target) return i;
    if (arr[i] > target) return -1;
  }
  return -1;
}

// 运行演示与自测
const books = [1, 4, 7, 10, 15, 19, 24, 30, 35, 42, 48, 55, 61, 70, 82, 95];
const nonSquare = [2, 5, 9, 13, 18, 22, 31, 40, 44, 51]; // n = 10 非完全平方数
const r1 = jumpSearch(books, 55);
const r2 = jumpSearch(books, 1);
const r3 = jumpSearch(books, 95);
const r4 = jumpSearch(books, 40);
const r5 = jumpSearch(nonSquare, 51);
console.log("查 55:", r1, "| 查首 1:", r2, "| 查尾 95:", r3, "| 缺失 40:", r4, "| 非平方尾 51:", r5);
const ok = r1 === 11 && r2 === 0 && r3 === 15 && r4 === -1 && r5 === 9 && jumpSearch([], 5) === -1;
console.log(ok ? "✅ 标准跳跃查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function jumpSearch(arr: readonly number[], target: number): number {
  const n = arr.length;
  if (n === 0 || target < arr[0] || target > arr[n - 1]) return -1;

  const step = Math.max(1, Math.floor(Math.sqrt(n)));
  let prev = 0;
  let end = step;

  while (arr[Math.min(end, n) - 1] < target) {
    prev = end;
    end += step;
    if (prev >= n) return -1;
  }

  const limit = Math.min(end, n);
  for (let i = prev; i < limit; i++) {
    if (arr[i] === target) return i;
    if (arr[i] > target) return -1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class JumpSearchBasic {
    public static int search(int[] arr, int target) {
        int n = arr.length;
        if (n == 0 || target < arr[0] || target > arr[n - 1]) return -1;

        int step = Math.max(1, (int) Math.sqrt(n));
        int prev = 0;
        int end = step;

        while (arr[Math.min(end, n) - 1] < target) {
            prev = end;
            end += step;
            if (prev >= n) return -1;
        }

        int limit = Math.min(end, n);
        for (int i = prev; i < limit; i++) {
            if (arr[i] == target) return i;
            if (arr[i] > target) return -1;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cmath>
#include <vector>

int jumpSearch(const std::vector<int>& arr, int target) {
    int n = static_cast<int>(arr.size());
    if (n == 0 || target < arr[0] || target > arr[n - 1]) return -1;

    int step = std::max(1, static_cast<int>(std::sqrt(n)));
    int prev = 0;
    int end = step;

    while (arr[std::min(end, n) - 1] < target) {
        prev = end;
        end += step;
        if (prev >= n) return -1;
    }

    int limit = std::min(end, n);
    for (int i = prev; i < limit; ++i) {
        if (arr[i] == target) return i;
        if (arr[i] > target) return -1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

import "math"

func JumpSearch(arr []int, target int) int {
	n := len(arr)
	if n == 0 || target < arr[0] || target > arr[n-1] {
		return -1
	}

	step := int(math.Sqrt(float64(n)))
	if step < 1 {
		step = 1
	}
	prev, end := 0, step

	for arr[min(end, n)-1] < target {
		prev = end
		end += step
		if prev >= n {
			return -1
		}
	}

	limit := min(end, n)
	for i := prev; i < limit; i++ {
		if arr[i] == target {
			return i
		}
		if arr[i] > target {
			return -1
		}
	}
	return -1
}
```

</details>


跑通单层跳跃查找后，我们顺势验证刚才的层级直觉，再叠加上一层粗步长快车道看看效果。

### 2、再升级成二阶多级跳跃查找

在长度为 $n$ 的有序数组里，二阶跳跃先按粗步长 $\lceil n^{2/3} \rceil$ 定位大区间，再在大区间内按细步长 $\lceil n^{1/3} \rceil$ 定位小区间，进到小区间后再做线性扫描，全程依然只花 $O(1)$ 额外空间，最坏比较次数却从 $2\sqrt{n}$ 压到了 $3 n^{1/3}$！

拿 `10,000` 个元素做测试，单层跳跃最坏需要约 `200` 次比较，二阶跳跃最多只需要约 `66` 次比较。点击下方「运行代码」立刻验收两组实测数据对比。

#### 💻 二阶多级跳跃查找（O(n^(1/3)) 粗细双步长）

<details open>
<summary><b>Python</b></summary>

```python
import math

def two_level_jump_search(arr: list[int], target: int) -> int:
    n = len(arr)
    if n == 0 or target < arr[0] or target > arr[-1]:
        return -1

    fine_step = max(1, math.ceil(n ** (1 / 3)))
    coarse_step = max(1, fine_step * fine_step)

    c_start = 0
    c_end = min(coarse_step, n)
    while c_start < n and arr[c_end - 1] < target:
        c_start = c_end
        c_end = min(c_end + coarse_step, n)

    f_start = c_start
    f_end = min(f_start + fine_step, c_end)
    while f_start < c_end and arr[f_end - 1] < target:
        f_start = f_end
        f_end = min(f_end + fine_step, c_end)

    for i in range(f_start, f_end):
        if arr[i] == target:
            return i
        if arr[i] > target:
            return -1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 二阶跳跃查找：粗步长 n^(2/3) -> 细步长 n^(1/3) -> 块内线性扫
function twoLevelJumpSearch(arr, target) {
  const n = arr.length;
  let checks = 0;
  if (n === 0 || target < arr[0] || target > arr[n - 1]) {
    return { index: -1, checks };
  }

  const fineStep = Math.max(1, Math.ceil(Math.cbrt(n)));
  const coarseStep = Math.max(1, fineStep * fineStep);

  // 第 1 层：粗步长锁定大块 [cStart, cEnd)
  let cStart = 0;
  let cEnd = Math.min(coarseStep, n);
  while (cStart < n) {
    checks++;
    if (arr[cEnd - 1] >= target) break;
    cStart = cEnd;
    cEnd = Math.min(cEnd + coarseStep, n);
  }

  // 第 2 层：在大块内用细步长锁定小块 [fStart, fEnd)
  let fStart = cStart;
  let fEnd = Math.min(fStart + fineStep, cEnd);
  while (fStart < cEnd) {
    checks++;
    if (arr[fEnd - 1] >= target) break;
    fStart = fEnd;
    fEnd = Math.min(fEnd + fineStep, cEnd);
  }

  // 第 3 层：小块内线性扫描并早停
  for (let i = fStart; i < fEnd; i++) {
    checks++;
    if (arr[i] === target) return { index: i, checks };
    if (arr[i] > target) return { index: -1, checks };
  }
  return { index: -1, checks };
}

// 运行演示与 10,000 元素实测对比
const bigArr = Array.from({ length: 10000 }, (_, i) => i * 2);
const hitNearEnd = twoLevelJumpSearch(bigArr, 19996); // 下标 9998
const miss = twoLevelJumpSearch(bigArr, 19997);       // 奇数不存在
const tiny = twoLevelJumpSearch([42], 42);
console.log("10,000 元素查末尾 19996:", hitNearEnd, "(单层跳跃最坏约 200 次)");
console.log("缺失奇数 19997:", miss, "| 单元素 [42]:", tiny);
const ok =
  hitNearEnd.index === 9998 &&
  hitNearEnd.checks <= 70 &&
  miss.index === -1 &&
  tiny.index === 0;
console.log(ok ? "✅ 二阶多级跳跃查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function twoLevelJumpSearch(arr: readonly number[], target: number): number {
  const n = arr.length;
  if (n === 0 || target < arr[0] || target > arr[n - 1]) return -1;

  const fineStep = Math.max(1, Math.ceil(Math.cbrt(n)));
  const coarseStep = Math.max(1, fineStep * fineStep);

  let cStart = 0;
  let cEnd = Math.min(coarseStep, n);
  while (cStart < n && arr[cEnd - 1] < target) {
    cStart = cEnd;
    cEnd = Math.min(cEnd + coarseStep, n);
  }

  let fStart = cStart;
  let fEnd = Math.min(fStart + fineStep, cEnd);
  while (fStart < cEnd && arr[fEnd - 1] < target) {
    fStart = fEnd;
    fEnd = Math.min(fEnd + fineStep, cEnd);
  }

  for (let i = fStart; i < fEnd; i++) {
    if (arr[i] === target) return i;
    if (arr[i] > target) return -1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class TwoLevelJumpSearch {
    public static int search(int[] arr, int target) {
        int n = arr.length;
        if (n == 0 || target < arr[0] || target > arr[n - 1]) return -1;

        int fineStep = Math.max(1, (int) Math.ceil(Math.cbrt(n)));
        int coarseStep = Math.max(1, fineStep * fineStep);

        int cStart = 0, cEnd = Math.min(coarseStep, n);
        while (cStart < n && arr[cEnd - 1] < target) {
            cStart = cEnd;
            cEnd = Math.min(cEnd + coarseStep, n);
        }

        int fStart = cStart, fEnd = Math.min(fStart + fineStep, cEnd);
        while (fStart < cEnd && arr[fEnd - 1] < target) {
            fStart = fEnd;
            fEnd = Math.min(fEnd + fineStep, cEnd);
        }

        for (int i = fStart; i < fEnd; i++) {
            if (arr[i] == target) return i;
            if (arr[i] > target) return -1;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cmath>
#include <vector>

int twoLevelJumpSearch(const std::vector<int>& arr, int target) {
    int n = static_cast<int>(arr.size());
    if (n == 0 || target < arr[0] || target > arr[n - 1]) return -1;

    int fineStep = std::max(1, static_cast<int>(std::ceil(std::cbrt(n))));
    int coarseStep = std::max(1, fineStep * fineStep);

    int cStart = 0, cEnd = std::min(coarseStep, n);
    while (cStart < n && arr[cEnd - 1] < target) {
        cStart = cEnd;
        cEnd = std::min(cEnd + coarseStep, n);
    }

    int fStart = cStart, fEnd = std::min(fStart + fineStep, cEnd);
    while (fStart < cEnd && arr[fEnd - 1] < target) {
        fStart = fEnd;
        fEnd = std::min(fEnd + fineStep, cEnd);
    }

    for (int i = fStart; i < fEnd; ++i) {
        if (arr[i] == target) return i;
        if (arr[i] > target) return -1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

import "math"

func TwoLevelJumpSearch(arr []int, target int) int {
	n := len(arr)
	if n == 0 || target < arr[0] || target > arr[n-1] {
		return -1
	}

	fineStep := int(math.Ceil(math.Cbrt(float64(n))))
	if fineStep < 1 {
		fineStep = 1
	}
	coarseStep := fineStep * fineStep

	cStart, cEnd := 0, min(coarseStep, n)
	for cStart < n && arr[cEnd-1] < target {
		cStart = cEnd
		cEnd = min(cEnd+coarseStep, n)
	}

	fStart, fEnd := cStart, min(cStart+fineStep, cEnd)
	for fStart < cEnd && arr[fEnd-1] < target {
		fStart = fEnd
		fEnd = min(fEnd+fineStep, cEnd)
	}

	for i := fStart; i < fEnd; i++ {
		if arr[i] == target {
			return i
		}
		if arr[i] > target {
			return -1
		}
	}
	return -1
}
```

</details>


## 跳跃思想的延伸变种

除了往多层索引演化成 [跳表](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [B+ 树](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，跳跃查找还有一个在工业界大放异彩的亲兄弟，叫**指数查找（Exponential Search，也称倍增查找或 Galloping Search）**。

普通跳跃查找每次步长固定为 $\sqrt{n}$，万一待查序列长度未知（无界有序流）或者目标恰好躲在开头前 5 个位置里，固定大步长反而显得笨重。指数查找改成步长按 `1, 2, 4, 8, 16...` 成倍往外扩，一旦发现 `arr[bound] >= target` 立刻停下，在 `[bound / 2, min(bound, n - 1)]` 这段窄区间里跑一次二分查找，总耗时仅为 $O(\log i)$（`i` 是目标实际下标）。

大名鼎鼎的 Python 与 Java 对象默认排序引擎 TimSort，在合并两个极不均匀的有序段时就专门启用了这套 Galloping 倍增跳跃模式，用来一口气跳过成片不需要逐个比较的元素。

## 学完跳跃查找后推荐继续学什么

看清了「按块跳跃 → 多级索引 → 根号权衡」这条脉络后，下面三条衔接路径能帮你把查找家族彻底连成一张网。

第一步立刻去看 [插值查找](https://algo.codefather.cn/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，对比「固定步长跳跃」和「按数值比例动态估步」分别适合什么样的数据分布。

第二步顺势解锁跳跃查找的多层进化体 [跳表](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看 Redis 是如何靠随机层高让链式结构也拥有 $O(\log n)$ 动态增删查能力的。

第三步趁热去站内练两道跟有序区间定位和分块定位高度契合的真题，先刷 [搜索插入位置](https://algo.codefather.cn/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固边界判断，再刷 [搜索二维矩阵](https://algo.codefather.cn/problems/74-search-a-2d-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会把矩阵按行视作有序分块再精准定位的思路。

## 配套 LeetCode 真题

- [#704 二分查找](https://leetcode.cn/problems/binary-search/) (Easy)
- [#35 搜索插入位置](https://leetcode.cn/problems/search-insert-position/) (Easy)
- [#74 搜索二维矩阵](https://leetcode.cn/problems/search-a-2d-matrix/) (Medium)
- [#1206 设计跳表](https://leetcode.cn/problems/design-skiplist/) (Hard)

## 常见问题 (FAQ)

**Q: 跳跃查找要求数组必须有序吗？降序数组能不能用？**

必须有序。普通模板默认升序排列，靠判断块尾元素是否小于 target 来决定是否继续往前跳；如果数组严格降序，只需把比较方向反过来（块尾大于 target 就继续跳、块内遇到小于 target 就早停）就能同样工作。

**Q: 跳跃查找在工程里真的有用吗，还是只用来应付考试？**

纯内存数组里确实优先用二分查找，但跳跃查找背后的「按块跳过 + 块内顺序扫描」在工程里随处可见。比如数据库页目录槽位、Parquet 列存文件的 Row Group 极值过滤、倒排索引的 SkipList 跳块以及单向磁带/流式读取，本质都是跳跃查找的工程化形态。

**Q: 数组里有重复元素时，跳跃查找返回的是哪一个下标？**

按标准写法（块尾严格小于 target 才继续跳，命中区块后从左向右线性扫描），跳跃查找会停在包含第一个 target 的那个区块，并在块内扫描时最先命中 target 首次出现的左边界下标。

**Q: 跳跃查找和指数查找（Exponential Search）有什么区别？**

跳跃查找每次固定跳 √n 步，锁定区块后用线性扫描收尾，复杂度是 O(√n)；指数查找每次把探测位置翻倍（1, 2, 4, 8...），越过目标后在局部窄区间里用二分查找收尾，复杂度是 O(log i)，特别适合目标靠前或长度未知的无界有序序列。

**Q: 跳跃查找为什么能帮助理解跳表（Skip List）和根号分块？**

跳跃查找就是给有序序列加了一层步长为 √n 的稀疏索引，对应 2 层静态跳表；把索引拓展到 log n 层动态概率节点就变成了 Redis 使用的跳表。而在静态或半动态数组上把数据按 √n 切块维护聚合信息，正是根号分块算法的核心套路。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
