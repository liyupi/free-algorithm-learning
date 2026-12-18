# 快速选择（Top-K） (Quickselect (Top-K))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

快速选择（Quickselect）是专门用来在无序数组里寻找第 K 大或第 K 小元素的高效算法。它直接复用快速排序的分区动作，每一轮把数据按基准值分成左右两堆后，只沿着包含目标名次的那一侧继续缩小范围，另一侧整堆直接丢弃。

因为每次都能砍掉大约一半无关数据，它的平均时间复杂度从全排序的 O(n log n) 压到了线性级别 O(n)，迭代写法只需 O(1) 额外空间；不过它是原地修改数组的不稳定算法，基准值挑得极差时最坏仍可能退化到 O(n²)，工程中通常依靠随机基准或三路分区来防退化。

无论是监控系统的 P99 延迟百分位统计、数据库 Top-K 局部截断、推荐系统粗排筛选，还是大厂算法面试超高频题「数组中的第 K 个最大元素」，背后都活跃着快速选择的身影。

零基础同学第一时间只要记住「分区只钻有答案的那一边」这句直觉，就能立刻看清它为什么比全排序快一个量级，也能一眼分清什么时候该用快速选择、什么时候该换小根堆。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n)` | `O(1)` | `O(n²)` |

![快速选择（Top-K） Whiteboard Diagram](../../../../assets/whiteboard/quickSelect-zh.jpg)

## 从挑出前十名入围作品认清快速选择

鱼皮在编程导航办了一场 AI 编程大赛，一共收到了 `1000` 份参赛作品，评委需要马上找出得分最高的前 `10` 名颁发入围奖。

要是老老实实把全部 `1000` 份作品从第 `1` 名排到第 `1000` 名，光给后面那 `990` 份压根没获奖的作品排座次就得消耗大量精力。鱼皮心里犯嘀咕，我只想知道分数线卡在第 `10` 名是多少分，第 `532` 名和第 `533` 名谁高谁低关我什么事呢？

快速选择（Quickselect）就是冲着省掉这堆无用功来的。评委随手抽一份作品当「分数线基准（Pivot）」，扫一遍全部作品，把分数低的拨到左边、分数高的拨到右边。假设分完之后，右边高分堆里刚好站着 `100` 份作品。

结果一目了然。前 `10` 名肯定全藏在右边这 `100` 份里，左边那 `900` 份作品连看都不用再看，直接整堆打包放到一边！下一轮评委只需要对着右边这 `100` 份继续画新分数线，三四轮下来就能精准揪出第 `10` 名。

这套「借用 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的分区本领，却每次只钻包含目标下标那一侧」的聪明做法，就是计算机科学家 Tony Hoare 在发明快排的同一年顺手提出的快速选择算法。

## 为什么只钻一侧能跑出 $O(n)$ 线性时间

很多同学刚接触快速选择时都会疑惑，同样都是分区，为什么快速排序平均需要 $O(n \log n)$，而快速选择只少进了一边，复杂度就能直接掉到线性 $O(n)$？

![快速排序双侧全递归 O(n log n) 与快速选择单侧剪枝 O(n) 工作量对比](../../../../assets/whiteboard/quickSelect-one-side-prune-zh.jpg)

我们顺着每一轮干活的工作量算一笔明账就能看透。

在快速排序里，第一轮扫描 $n$ 个元素把数组劈成左右两半，接下来左边和右边**两边都得继续排**，所以第二层加起来照样要扫描 $n$ 个元素，整棵递归树大约有 $\log_2 n$ 层，每层都干满 $n$ 的活儿，乘起来就是 $O(n \log n)$。

到了快速选择这里，画风彻底变了。假设每轮基准都差不多落在区间中间，第一轮扫描 $n$ 个元素，分完后直接扔掉一半；第二轮只扫剩下的 $\frac{n}{2}$ 个；第三轮只扫 $\frac{n}{4}$ 个，一路减半直到只剩 $1$ 个目标元素。

把所有轮次的扫描次数加在一起，正好是一条经典的等比数列。

$$n + \frac{n}{2} + \frac{n}{4} + \frac{n}{8} + \dots < 2n$$

**无论数组里有 1 万个数字还是 1 亿个数字，把每次减半后的扫描量全加起来，总和也永远不会超过 $2n$。**

换句话说，快速选择只花了不到两趟完整遍历的力气，就稳稳找到了第 $K$ 大元素，把平均时间复杂度钉死在 $O(n)$。

更妙的是，因为每一轮只需要往一个方向走，连函数递归调用栈都可以直接改成一个 `while (left <= right)` 循环，额外空间复杂度连 $O(\log n)$ 都不用，直接压缩到真正的 $O(1)$。

## 一步步手算找出第 2 大元素

光看公式还不够直观，我们拿一个长度为 `6` 的无序数组 `[38, 72, 19, 95, 64, 51]` 亲自手算一遍，目标是在不排全数组的前提下找出**第 2 大**的元素。

动手前先做一次极其关键的下标换算。如果这个数组按从小到大排好序，最大元素（第 1 大）站在下标 `5`，第 2 大元素站在下标 `4`。推广到一般规律，长度为 `n` 的数组里，**第 `k` 大元素对应的升序目标下标就是 `target = n - k`**。这里 `n = 6`、`k = 2`，所以我们的唯一目标就是让某个基准正好落座在下标 `target = 4`。

| 轮次 | 当前搜索区间 | 选取基准 | 本轮分区结果 | 基准落点 `p` | 与 `target = 4` 对比及决策 |
| --- | --- | --- | --- | --- | --- |
| 第 1 轮 | `[0, 5]` | `51` | `[38, 19, 51, 95, 64, 72]` | `p = 2` | `2 < 4`，左侧 `[0, 2]` 整段丢弃，右移到 `[3, 5]` |
| 第 2 轮 | `[3, 5]` | `72` | `[38, 19, 51, 64, 72, 95]` | `p = 4` | `4 === 4`，精准命中，立刻返回 `72` |

留意一下第 2 轮结束时数组的样子 `[38, 19, 51, 64, 72, 95]`。左边的 `38` 和 `19` 压根还是乱序的，我们压根没费心去排它们，可下标 `4` 上的 `72` 以及它右边的 `95` 已经铁定是全场前 `2` 大了。

我们可以把快速选择的核心性能特征汇总成速查表，方便你和普通排序算法横向对照。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(n)$ | 首轮分区后基准恰好落在 `target` 上一步收工 |
| 平均时间复杂度 | $O(n)$ | 每轮随机基准按比例削减区间，等比数列求和约 $2n$ |
| 最坏时间复杂度 | $O(n^2)$ | 每次选到极值基准且无三路优化时，每轮仅排除 1 个元素 |
| 额外空间复杂度 | $O(1)$ | 迭代循环替代尾递归，全程原地分区零辅助数组 |
| 排序稳定性 | 不稳定 | 分区过程存在跨区间交换，相等元素原始顺序会被打乱 |

## 企业级工程里快速选择都在算什么

在实际大厂后端与数据工程里，快速选择不仅不是冷门技巧，反而天天跑在核心链路的最前线。

最经典的应用场景是 **APM 监控系统的 P95 与 P99 延迟百分位计算**。后端服务每分钟都会吐出几百万条接口耗时日志，运维看板最关心的是「99% 的请求耗时低于多少毫秒」，也就是数组里排名第 `0.99 × n` 位的那个值。如果先花 $O(n \log n)$ 把上百万条耗时完整排序再取第 99% 位，CPU 消耗太浪费；调用一次快速选择（如 C++ 标准库的 `std::nth_element` 或 Python NumPy 的 `np.partition`），直接在 $O(n)$ 时间内就能瞬间掐出 P50、P95 和 P99。

第二个高频场景是**数据库与搜索引擎的 Top-K 局部截断**。当你在 [面试鸭](https://www.mianshiya.com) 刷题库或者在电商平台执行 `SELECT * FROM items ORDER BY score DESC LIMIT 20` 时，如果总记录有几十万条但前端只要第一页前 20 条，引擎完全没必要排完几十万条。利用快速选择先在 $O(n)$ 内把前 20 名隔离到区间一侧，再只对这 20 条做一次微小的 $O(K \log K)$ 精确排序即可交付结果。

第三个落地场景是**推荐系统与图像检索的候选集粗排截断**。大厂推荐召回链路一次可能拉回 5000 条候选内容，精排模型算力昂贵只吃得下分数最高的 200 条。直接用快速选择按模型打分卡出前 200 名的阈值线，既不用建堆也不用全排，延迟稳定且内存零额外分配。

第四个常见场景是**数据分析中的中位数与四分位距（IQR）异常检测**。风控和指标系统过滤离群脏数据时，常常需要反复计算中位数、下四分位（P25）和上四分位（P75）来划定正常波动带，本质上就是三次定点调用快速选择定位 `n / 2`、`n / 4` 和 `3n / 4` 下标。

## 快速选择、小根堆和全排序怎么选

只要面试官一开口问「怎么找前 K 大元素」，脑海里立刻会蹦出三个候选方案，分别是全排序、维护容量为 $K$ 的 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（小根堆），以及快速选择。把这三者的适用边界分清，面试选型题基本稳拿满分。

如果所有数据都已经一次性静静躺在内存数组里，而且允许原地改动数组顺序，**快速选择是单机内存里最快的方案**。它平均耗时 $O(n)$、额外空间 $O(1)$，不需要维护任何树形结构，CPU 缓存命中率也非常漂亮。

但一旦碰上**海量数据流**（比如每分钟源源不断涌进来的实时日志，或者 100GB 大文件压根装不进内存），或者业务要求**严禁修改原数组、每次查询绝对不能抖动到 $O(n^2)$**，这时候就该果断切换成容量为 $K$ 的小根堆。小根堆只需边读边流式处理，内存占用严格锁死在 $O(K)$，时间稳稳保底 $O(n \log K)$，哪怕数据永远流不完，堆顶随时都握着当前的第 $K$ 大守门员。

至于全排序，只有在你需要同时按任意名次反复查询、或者 $K$ 几乎和 $n$ 一样大且本来就要输出完整有序列表时才划算。想进一步对比堆和分治排序在底层硬件上的取舍，可以顺手看看 [快速排序 vs 堆排序深度对比](https://algo.codefather.cn/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现迭代基础版与三路防退化版

写快速选择时，老手和新手拉开差距的地方全在细节里。下面我们分两步亲手实现，第一步用随机基准加迭代循环写出零栈溢出的标准版，第二步直接升级成能抗住「全数组都是重复数字」极端用例的工业级三路分区版。

![荷兰国旗三路分区把海量重复值归入中间相等段，目标落入即一趟命中](../../../../assets/whiteboard/quickSelect-3way-partition-zh.jpg)

### 1、先写随机化迭代版快速选择

标准版里藏着两处防翻车开关。第一处是分区前必须在 `[left, right]` 之间**随机挑一个下标**和末尾交换作为基准，绝对不能偷懒固定拿第一个或最后一个元素，否则遇到已经排好序的测试数据立刻退化成 $O(n^2)$ 超时。第二处是用 `while (left <= right)` 循环更新左右边界替代递归调用，彻底消除深层递归带来的调用栈消耗。

下面这份代码支持在六种主流编程语言之间自由切换，点开 JavaScript 标签页点击「运行代码」就能跑一遍包含有序数组、逆序数组和负数边界的自测校验。

#### 💻 随机化迭代版快速选择（O(1) 额外空间）

<details open>
<summary><b>Python</b></summary>

```python
import random
from typing import List


def find_kth_largest(nums: List[int], k: int) -> int:
    if k < 1 or k > len(nums):
        raise ValueError("k 超出合法范围")
    arr = nums[:]
    target = len(arr) - k
    left, right = 0, len(arr) - 1

    while left <= right:
        rand_idx = random.randint(left, right)
        arr[rand_idx], arr[right] = arr[right], arr[rand_idx]
        pivot = arr[right]

        store = left
        for j in range(left, right):
            if arr[j] <= pivot:
                arr[store], arr[j] = arr[j], arr[store]
                store += 1
        arr[store], arr[right] = arr[right], arr[store]

        if store == target:
            return arr[store]
        if store < target:
            left = store + 1
        else:
            right = store - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 随机化迭代版快速选择：寻找第 k 大元素（平均 O(n)，额外空间 O(1)）
function findKthLargest(nums, k) {
  if (k < 1 || k > nums.length) throw new RangeError("k 超出合法范围");
  const arr = nums.slice(); // 复制一份防止污染调用方原数组
  const target = arr.length - k; // 升序排列时第 k 大对应的下标
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    // 1. 在 [left, right] 内随机选基准，避开有序数组退化
    const randIdx = left + Math.floor(Math.random() * (right - left + 1));
    [arr[randIdx], arr[right]] = [arr[right], arr[randIdx]];
    const pivot = arr[right];

    // 2. Lomuto 原地分区：<= pivot 放左侧，> pivot 放右侧
    let store = left;
    for (let j = left; j < right; j++) {
      if (arr[j] <= pivot) {
        [arr[store], arr[j]] = [arr[j], arr[store]];
        store++;
      }
    }
    [arr[store], arr[right]] = [arr[right], arr[store]];

    // 3. 只深入包含 target 的那一侧
    if (store === target) return arr[store];
    if (store < target) {
      left = store + 1;
    } else {
      right = store - 1;
    }
  }
  return -1;
}

// 运行演示与自测断言
const demo = [38, 72, 19, 95, 64, 51];
console.log("示例数组:", demo, "第 2 大:", findKthLargest(demo, 2));

const sortedAsc = [1, 2, 3, 4, 5, 6, 7, 8];
const withNeg = [-10, 4, 0, -3, 9, 2];
const ok =
  findKthLargest(demo, 1) === 95 &&
  findKthLargest(demo, 2) === 72 &&
  findKthLargest(demo, 6) === 19 &&
  findKthLargest(sortedAsc, 3) === 6 &&
  findKthLargest(withNeg, 4) === 0;
console.log(ok ? "✅ 随机化迭代版快速选择全部自测通过" : "❌ 自测失败，请检查分区边界");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function findKthLargest(nums: number[], k: number): number {
  if (k < 1 || k > nums.length) throw new RangeError("k out of range");
  const arr = [...nums];
  const target = arr.length - k;
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const randIdx = left + Math.floor(Math.random() * (right - left + 1));
    [arr[randIdx], arr[right]] = [arr[right], arr[randIdx]];
    const pivot = arr[right];

    let store = left;
    for (let j = left; j < right; j++) {
      if (arr[j] <= pivot) {
        [arr[store], arr[j]] = [arr[j], arr[store]];
        store++;
      }
    }
    [arr[store], arr[right]] = [arr[right], arr[store]];

    if (store === target) return arr[store];
    if (store < target) left = store + 1;
    else right = store - 1;
  }
  throw new Error("Unreachable");
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Random;

public class QuickSelectBasic {
    private static final Random RAND = new Random();

    public static int findKthLargest(int[] nums, int k) {
        if (k < 1 || k > nums.length) throw new IllegalArgumentException("k out of range");
        int[] arr = nums.clone();
        int target = arr.length - k;
        int left = 0, right = arr.length - 1;

        while (left <= right) {
            int randIdx = left + RAND.nextInt(right - left + 1);
            swap(arr, randIdx, right);
            int pivot = arr[right];

            int store = left;
            for (int j = left; j < right; j++) {
                if (arr[j] <= pivot) {
                    swap(arr, store, j);
                    store++;
                }
            }
            swap(arr, store, right);

            if (store == target) return arr[store];
            if (store < target) left = store + 1;
            else right = store - 1;
        }
        return -1;
    }

    private static void swap(int[] a, int i, int j) {
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <random>
#include <stdexcept>
#include <utility>
#include <vector>

int findKthLargest(std::vector<int> nums, int k) {
    if (k < 1 || k > static_cast<int>(nums.size())) {
        throw std::out_of_range("k out of range");
    }
    std::mt19937 rng(42);
    int target = static_cast<int>(nums.size()) - k;
    int left = 0, right = static_cast<int>(nums.size()) - 1;

    while (left <= right) {
        std::uniform_int_distribution<int> dist(left, right);
        std::swap(nums[dist(rng)], nums[right]);
        int pivot = nums[right];

        int store = left;
        for (int j = left; j < right; ++j) {
            if (nums[j] <= pivot) {
                std::swap(nums[store++], nums[j]);
            }
        }
        std::swap(nums[store], nums[right]);

        if (store == target) return nums[store];
        if (store < target) left = store + 1;
        else right = store - 1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"fmt"
	"math/rand"
)

func findKthLargest(nums []int, k int) int {
	arr := append([]int(nil), nums...)
	target := len(arr) - k
	left, right := 0, len(arr)-1

	for left <= right {
		randIdx := left + rand.Intn(right-left+1)
		arr[randIdx], arr[right] = arr[right], arr[randIdx]
		pivot := arr[right]

		store := left
		for j := left; j < right; j++ {
			if arr[j] <= pivot {
				arr[store], arr[j] = arr[j], arr[store]
				store++
			}
		}
		arr[store], arr[right] = arr[right], arr[store]

		if store == target {
			return arr[store]
		}
		if store < target {
			left = store + 1
		} else {
			right = store - 1
		}
	}
	return -1
}

func main() {
	fmt.Println(findKthLargest([]int{38, 72, 19, 95, 64, 51}, 2))
}
```

</details>


迭代基础版面对随机数据时快得飞起，但如果你把它丢进 LeetCode 215 那些专门卡人的测试样例，比如数组里塞满 10 万个一模一样的数字 `[2, 2, 2, ..., 2]`，基础两路分区照样会翻车。因为每轮只能把 `<= pivot` 的全划到同一边，区间每次只缩小 1 格，耗时瞬间崩成 $O(n^2)$。

### 2、再升级成工业级三路分区 Top-K 版

解药就是工程界鼎鼎大名的**三路分区（荷兰国旗分区）**。我们在一次遍历里把当前区间划分成三段，左段 `[left, lt - 1]` 严格小于基准，中段 `[lt, gt]` 全部等于基准，右段 `[gt + 1, right]` 严格大于基准。

划分结束后只要看一眼目标下标 `target` 落在哪一段就行。如果 `target` 刚好落在中间的 `[lt, gt]` 范围里，不用再找了，直接返回基准值即可；面对 10 万个重复数字，第一轮就把整段囊括进 `[lt, gt]`，一趟 $O(n)$ 直接秒杀！同时我们顺手利用分区后的位置把前 $K$ 大元素一并切出来。

#### 💻 工业级三路分区快速选择与 Top-K 切片

<details open>
<summary><b>Python</b></summary>

```python
import random
from typing import List


def top_k_largest_3way(nums: List[int], k: int) -> List[int]:
    if k <= 0:
        return []
    if k >= len(nums):
        return sorted(nums, reverse=True)
    arr = nums[:]
    target = len(arr) - k
    left, right = 0, len(arr) - 1

    while left <= right:
        pivot = arr[random.randint(left, right)]
        lt, i, gt = left, left, right
        while i <= gt:
            if arr[i] < pivot:
                arr[lt], arr[i] = arr[i], arr[lt]
                lt += 1
                i += 1
            elif arr[i] > pivot:
                arr[i], arr[gt] = arr[gt], arr[i]
                gt -= 1
            else:
                i += 1

        if target < lt:
            right = lt - 1
        elif target > gt:
            left = gt + 1
        else:
            break
    return sorted(arr[target:], reverse=True)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 工业级三路分区（荷兰国旗）：抗海量重复元素退化，并支持一次取出 Top-K 列表
function topKLargest3Way(nums, k) {
  if (k <= 0) return [];
  if (k >= nums.length) return nums.slice().sort((a, b) => b - a);
  const arr = nums.slice();
  const target = arr.length - k;
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const pivot = arr[left + Math.floor(Math.random() * (right - left + 1))];
    // 不变量：[left..lt-1] < pivot，[lt..i-1] == pivot，[gt+1..right] > pivot
    let lt = left;
    let i = left;
    let gt = right;

    while (i <= gt) {
      if (arr[i] < pivot) {
        [arr[lt], arr[i]] = [arr[i], arr[lt]];
        lt++;
        i++;
      } else if (arr[i] > pivot) {
        [arr[i], arr[gt]] = [arr[gt], arr[i]];
        gt--;
      } else {
        i++;
      }
    }

    if (target < lt) {
      right = lt - 1;
    } else if (target > gt) {
      left = gt + 1;
    } else {
      break; // target 落入相等段 [lt..gt]，arr[target..end] 即全部 Top-K
    }
  }
  // 仅对切出的 k 个元素降序排整齐：总耗时 O(n + k log k)
  return arr.slice(target).sort((a, b) => b - a);
}

// 压力测试：50000 个高度重复元素 + 若干极值
const heavyDup = new Array(50000).fill(7);
heavyDup[123] = 99;
heavyDup[4567] = 42;
heavyDup[39999] = 100;
const t0 = Date.now();
const top3 = topKLargest3Way(heavyDup, 3);
const costMs = Date.now() - t0;

console.log("5 万高度重复数组 Top-3:", top3, "耗时(ms):", costMs);
const normalTop3 = topKLargest3Way([12, 88, 5, 88, 31, 94, 47], 3);
console.log("常规数组 Top-3:", normalTop3);

const ok =
  JSON.stringify(top3) === JSON.stringify([100, 99, 42]) &&
  JSON.stringify(normalTop3) === JSON.stringify([94, 88, 88]);
console.log(ok ? "✅ 三路分区快速选择与 Top-K 全部自测通过" : "❌ 自测未通过");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function topKLargest3Way(nums: number[], k: number): number[] {
  if (k <= 0) return [];
  if (k >= nums.length) return [...nums].sort((a, b) => b - a);
  const arr = [...nums];
  const target = arr.length - k;
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const pivot = arr[left + Math.floor(Math.random() * (right - left + 1))];
    let lt = left;
    let i = left;
    let gt = right;

    while (i <= gt) {
      if (arr[i] < pivot) {
        [arr[lt], arr[i]] = [arr[i], arr[lt]];
        lt++;
        i++;
      } else if (arr[i] > pivot) {
        [arr[i], arr[gt]] = [arr[gt], arr[i]];
        gt--;
      } else {
        i++;
      }
    }

    if (target < lt) right = lt - 1;
    else if (target > gt) left = gt + 1;
    else break;
  }
  return arr.slice(target).sort((a, b) => b - a);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;
import java.util.Random;

public class QuickSelectThreeWay {
    private static final Random RAND = new Random();

    public static int[] topKLargest3Way(int[] nums, int k) {
        if (k <= 0) return new int[0];
        int[] arr = nums.clone();
        int n = arr.length;
        int target = Math.max(0, n - k);
        int left = 0, right = n - 1;

        while (left <= right) {
            int pivot = arr[left + RAND.nextInt(right - left + 1)];
            int lt = left, i = left, gt = right;
            while (i <= gt) {
                if (arr[i] < pivot) {
                    swap(arr, lt++, i++);
                } else if (arr[i] > pivot) {
                    swap(arr, i, gt--);
                } else {
                    i++;
                }
            }
            if (target < lt) right = lt - 1;
            else if (target > gt) left = gt + 1;
            else break;
        }

        int[] res = Arrays.copyOfRange(arr, target, n);
        Arrays.sort(res);
        for (int l = 0, r = res.length - 1; l < r; l++, r--) swap(res, l, r);
        return res;
    }

    private static void swap(int[] a, int i, int j) {
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <random>
#include <utility>
#include <vector>

std::vector<int> topKLargest3Way(std::vector<int> arr, int k) {
    if (k <= 0) return {};
    int n = static_cast<int>(arr.size());
    int target = std::max(0, n - k);
    std::mt19937 rng(42);
    int left = 0, right = n - 1;

    while (left <= right) {
        std::uniform_int_distribution<int> dist(left, right);
        int pivot = arr[dist(rng)];
        int lt = left, i = left, gt = right;
        while (i <= gt) {
            if (arr[i] < pivot) std::swap(arr[lt++], arr[i++]);
            else if (arr[i] > pivot) std::swap(arr[i], arr[gt--]);
            else ++i;
        }
        if (target < lt) right = lt - 1;
        else if (target > gt) left = gt + 1;
        else break;
    }

    std::vector<int> res(arr.begin() + target, arr.end());
    std::sort(res.begin(), res.end(), std::greater<int>());
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"fmt"
	"math/rand"
	"sort"
)

func topKLargest3Way(nums []int, k int) []int {
	if k <= 0 {
		return nil
	}
	arr := append([]int(nil), nums...)
	n := len(arr)
	target := n - k
	if target < 0 {
		target = 0
	}
	left, right := 0, n-1

	for left <= right {
		pivot := arr[left+rand.Intn(right-left+1)]
		lt, i, gt := left, left, right
		for i <= gt {
			if arr[i] < pivot {
				arr[lt], arr[i] = arr[i], arr[lt]
				lt++
				i++
			} else if arr[i] > pivot {
				arr[i], arr[gt] = arr[gt], arr[i]
				gt--
			} else {
				i++
			}
		}
		if target < lt {
			right = lt - 1
		} else if target > gt {
			left = gt + 1
		} else {
			break
		}
	}

	res := append([]int(nil), arr[target:]...)
	sort.Slice(res, func(i, j int) bool { return res[i] > res[j] })
	return res
}

func main() {
	fmt.Println(topKLargest3Way([]int{12, 88, 5, 88, 31, 94, 47}, 3))
}
```

</details>


点击运行对比就能看到，哪怕面对 5 万个完全相同的极端重复数组，三路分区版依然毫秒级瞬间通过，这就是工业标准库（如 C++ `std::nth_element` 与 Introselect）稳定可靠的底层底气。

## 常见衍生变种与下一步学习路线

顺着快速选择往下深挖，你会在算法竞赛和标准库源码里碰到三个著名进化版。

第一种是 **Introselect（内省选择算法）**，也是 GNU C++ `std::nth_element` 的真实底层实现。它在快速选择运行期间悄悄盯着区间缩小的速度，一旦发现连续几轮分区不理想、有滑向 $O(n^2)$ 的苗头，就立刻自动切换成 [堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 局部堆选择或中位数的中位数来兜底，把平均速度和最坏安全感同时攥在手里。

第二种是 **BFPRT 算法（中位数的中位数）**。它通过把数组每 5 个分成一组求中位数，再递归求这些中位数的中位数作为基准，从数学上严格证明最坏时间复杂度也绝对封顶在 $O(n)$。虽然因为常数偏大在工程里不如随机化加 Introselect 跑得快，但它是大厂面试高频考察的理论亮点。

第三种是**双数组与加权中位数选择**，比如在两个已经有序的数组里 $O(\log(m+n))$ 找第 $K$ 小元素，或者按权重总和的一半寻找加权中位数（用于一维邮局选址和物流中心选址优化）。

学完快速选择后，推荐沿着下面三条路趁热打铁巩固提升。

第一步回看 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 并对比 [堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把分治分区与堆结构维护 Top-K 的全部脉络连成一张网。

第二步去了解 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，搞清楚遇到动态流式 Top-K 时如何用小根堆稳稳接盘。

第三步直接上手刷下方三道必考真题，先用 [数组中的第 K 个最大元素](https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 亲手检验你的三路快速选择模板，再刷 [颜色分类](https://algo.codefather.cn/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练透荷兰国旗三指针边界，接着用 [前 K 个高频元素](https://algo.codefather.cn/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把快速选择和桶排序结合起来对比体验。

## 配套 LeetCode 真题

- [#215 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) (Medium)
- [#973 最接近原点的 K 个点](https://leetcode.cn/problems/k-closest-points-to-origin/) (Medium)
- [#347 前 K 个高频元素](https://leetcode.cn/problems/top-k-frequent-elements/) (Medium)
- [#324 摆动排序 II](https://leetcode.cn/problems/wiggle-sort-ii/) (Medium)

## 常见问题 (FAQ)

**Q: 快速选择（Quickselect）的时间复杂度真的是 O(n) 吗，最坏情况怎么办？**

在随机挑基准的前提下，快速选择的数学期望时间复杂度确实严格是 O(n)，每轮扫描量按比例递减，总工作量大约在 2n 到 3.4n 之间。如果担心极端运气或海量重复值触发 O(n²)，工程上会同时采用三路分区加上 Introselect 策略，一旦区间缩小过慢就自动切换回堆选择或中位数的中位数兜底。

**Q: 面试手撕 LeetCode 215 第 K 大元素，写快速选择还是写小根堆更稳妥？**

建议先主动向面试官说明两种解法的取舍，离线数组追求 O(n) 均摊时间与 O(1) 空间用三路快速选择，数据流或严禁修改原数组用容量为 K 的小根堆（时间 O(n log K)）。手写代码时如果选择快速选择，一定要加上随机基准与三路分区，避免被全重复大样例卡超时。

**Q: 为什么标准库里的 C++ std::nth_element 比先调用 std::sort 再取下标快那么多？**

std::sort 必须把全部 n 个元素排成严格有序，复杂度是 O(n log n)；而 std::nth_element 底层实现就是内省快速选择（Introselect），只要把第 n 个位置定准并保证左小右大就立刻停手，省掉了绝大多数无关子区间的比较和交换，在百万级数据上通常能快出三到六倍。

**Q: 快速选择能不能保证返回的 Top-K 元素本身也是按从大到小排好序的？**

不能。快速选择只保证落在下标 n - k 右侧的所有元素都大于等于第 k 大值，但右侧区间内部依然是乱序的。如果业务界面需要按排名从第 1 名到第 K 名整齐展示，在快速选择切出这 K 个元素之后，再对这 K 个元素单独排一次序即可，总复杂度 O(n + K log K)。

**Q: BFPRT（中位数的中位数）最坏都能 O(n)，为什么主流编程语言标准库不直接用它替代随机快速选择？**

BFPRT 为了挑出绝对平衡的基准，每轮都要把数组 5 个一组局部排序、收集各组中位数再递归求解，带来的常数开销远高于随机挑基准。实际运行里随机化三路快速选择平均要快出好几倍，因此工业界更偏爱「随机快选冲刺、检测退化时切换兜底」的 Introselect 组合。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
