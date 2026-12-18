# 插入排序 (Insertion Sort)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

插入排序像平时打扑克整理手牌一样，把数组左侧维护成已经排好序的区间，每轮取出右侧第一张新元素，从右往左找到合适空位后直接插进去。

它虽然平均和最坏时间复杂度为 O(n²)，但全程原地运行只占 O(1) 额外空间、严格保持稳定，遇到基本有序的数据更能飙出 O(n) 线性速度，而且单向平移的写内存次数远低于冒泡排序。

不要小看这个基础算法，Python 和 Java 底层自带的 TimSort，以及 C++ std::sort 和 Go slices.Sort 处理小分段收尾时，全都在偷偷调用插入排序。新手记住「左手有序区」和「小数组之王」这两条直觉，就能立刻明白它为什么是简单排序里唯一活跃在顶级工程标准库里的常青树。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n²)` | `O(1)` | `O(n²)` |

![插入排序 Whiteboard Diagram](../../../../assets/whiteboard/insertionSort-zh.jpg)

## 像打扑克一样把新牌理整齐

周末鱼皮和几位朋友聚在一起打扑克牌，牌堆扣在桌子中间，大家轮流摸牌。

每回右手从桌上新摸起一张牌，左手里原本握着的牌早就按点数从小到大排好了。鱼皮不会把整手牌打乱重排，而是拿着新牌从左手最右边往左扫一眼，遇到点数比新牌大的就顺手往右挪一格腾空位，一旦碰上比新牌小或者点数一样的牌，立刻停手把新牌插在它右侧。

插入排序（Insertion Sort）的核心动作，和咱们理扑克牌的手感完全一模一样。

它把数组逻辑上划成两段，下标 `0` 单独一张牌天然就是有序手牌，从下标 `1` 开始，程序每轮把 `arr[i]` 当成新摸起的牌 `key`，插进前面 `[0 .. i - 1]` 这个不断长大的有序前缀里，直到摸完末尾那张牌。

## 为什么 $O(n^2)$ 里的它能进顶级标准库

冒泡、选择、插入这三款入门排序平均时间复杂度都是 $O(n^2)$，额外空间也都是 $O(1)$。可如果你翻开主流编程语言的源码，会发现冒泡排序和选择排序几乎绝迹，偏偏插入排序天天都在干重活。

背后藏着三项极其实在的硬件与数学优势。

第一项优势是**精准贴合逆序对的自适应速度**。设整个数组里共有 $I$ 对逆序对，插入排序内层循环每把元素往右平移 1 格，就恰好消掉 1 对逆序对，因此它的真实运行耗时严格等于 $\Theta(n + I)$。

$$\text{真实运行开销} = \Theta(n + I)$$

如果业务数组原本就「基本有序」（比如每个元素离最终位置只差两三格，总逆序对 $I = O(n)$），插入排序几乎每次看一眼左邻居就停手，总耗时直接落到线性 $O(n)$！

第二项优势是**单向平移省掉三分之二写内存开销**。相比 [冒泡排序](https://algo.codefather.cn/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 每次挪 1 格要做 3 次赋值的完整交换，插入排序先把 `key = arr[i]` 拎出来握在手里，一路用 `arr[j + 1] = arr[j]` 单向覆盖平移，每格只写 1 次内存，等到位后再把 `key` 放回空槽。

第三项优势是**极致的 CPU 缓存友好与零递归开销**。内层循环代码短到只有三四行，顺着连续内存紧凑访问，几乎百分百命中 CPU 一级缓存。当数组规模很小（通常在 16 到 32 个元素以内）时，[快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的递归栈帧、分区计算与分支跳转开销反而显得笨重，插入排序实测能跑得比它们还快！

## 一步步手算并看清稳定性

我们拿数组 `[5, 2, 4, 6, 1]` 完整演练一轮，默认第 1 个元素 `[5]` 已经是有序手牌。

![插入排序暂存 key 单向平移并在遇到相等元素时立刻停手](../../../../assets/whiteboard/insertionSort-card-shift-zh.jpg)

| 步骤 | 新摸的牌 `key` | 左侧有序区对比与右移轨迹 | 本步结束后的数组 |
| --- | --- | --- | --- |
| 第 1 步 | `2`（下标 `1`） | `5 > 2` 右移 1 格，空出下标 `0` 放入 `2` | `[2, 5, 4, 6, 1]` |
| 第 2 步 | `4`（下标 `2`） | `5 > 4` 右移 1 格，`2 <= 4` 立刻停手，放入下标 `1` | `[2, 4, 5, 6, 1]` |
| 第 3 步 | `6`（下标 `3`） | `5 <= 6` 仅比 1 次就停手，原位不动 | `[2, 4, 5, 6, 1]` |
| 第 4 步 | `1`（下标 `4`） | `6, 5, 4, 2` 依次右移 1 格，放入下标 `0` | `[1, 2, 4, 5, 6]` |

留意第 3 步摸到 `6` 时的畅快感，刚跟左邻居 `5` 比完就结束，根本不浪费多余步数。

同时看清判断条件，内层循环只在 `arr[j] > key`（严格大于）时才往右挪。一旦遇到和 `key` 数值相等的旧牌，程序马上停手把新牌插在旧牌右边，绝不跨过旧牌，因此插入排序天生是**稳定排序**。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(n)$ | 数组本身有序时，每轮只比较 1 次不挪动 |
| 平均时间复杂度 | $O(n^2)$ | 随机数组平均逆序对 $I = n(n-1)/4$ |
| 最坏时间复杂度 | $O(n^2)$ | 完全倒序数组需移动 $n(n-1)/2$ 次 |
| 额外空间复杂度 | $O(1)$ | 原地平移，仅需临时变量 `key` |
| 排序稳定性 | 稳定 | 遇到相等元素立即停手，保持原先后次序 |

## 大厂标准库里的四个真实战场

别以为插入排序只出现在教材里，下面这四个顶级工程场景里，它都是当之无愧的幕后功臣。

![TimSort 与 Introsort 在小分段自动切换插入排序收尾](../../../../assets/whiteboard/insertionSort-timsort-cutoff-zh.jpg)

第一个场景是 **Python 与 Java 底层 TimSort 的小分段排序引擎**。Python 的 `list.sort()`、Java 对对象数组排序用的 `Arrays.sort()` 以及 V8 引擎的 `Array.prototype.sort()`，底层核心都是 TimSort。TimSort 会先扫描输入里天然存在的有序段（Run），如果某段长度不到设定的阈值（通常是 32 或 64），就直接用二分插入排序把它补齐排整，再交由归并阶段向上合并。

第二个场景是 **C++ `std::sort`（Introsort）和 Go `slices.Sort`（pdqsort）的小数组收尾器**。当快速排序不断把数组一分为二，切到子区间长度小于 16（部分实现取 24）时，继续往下递归反而拖慢整体吞吐。标准库会在这一步果断停掉快排递归，直接切换成插入排序收尾，能让整体耗时再压缩 15% 到 25%。

第三个场景是**在线流式数据排序（Online Sorting）**。想象鱼皮在「编程导航」直播间实时维护一个包含最近 30 条热门提问的小榜单，新提问是一条条陆续蹦出来的。归并排序和选择排序往往得等整批数据凑齐才好下手，插入排序却不需要提前知道总共有多少条数据，每到一条新记录，顺手插进当前的有序序列即可保持时刻有序。

第四个场景是**几乎有序业务表的增量维护与单链表插排**。后台排行榜每隔几秒钟只有两三个用户的积分微调，或者在面试题里碰到单链表小规模有序插入，插入排序不仅代码清晰，遇到单链表还能直接改指针完成插入、省掉数组右移的搬运成本。

## 插入、冒泡、选择与希尔怎么串联

把入门排序横向串起来看，整条演进脉络一下子就清晰了。

在 [冒泡排序](https://algo.codefather.cn/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[选择排序](https://algo.codefather.cn/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和插入排序三兄弟里，插入排序以稳定、$O(n)$ 自适应和极低写入常数稳坐综合第一，唯一软肋是面对「完全倒序的大型数组」时，末尾的最小元素每次只能往前爬 1 格，还是会撞上 $O(n^2)$ 墙。

顺着这个痛点再往前迈一步，如果在前半程先按较大步长 `gap` 跳着做分组插入排序，等数组基本理顺再把步长缩回 `1` 跑一遍标准插入排序，就自然进化出了打破 $O(n^2)$ 魔咒的 [希尔排序](https://algo.codefather.cn/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现基础版与二分查找优化版

下面我们分两步亲手实现插入排序。先写出干净利落的经典直接插入排序，再结合 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把找插入位置的比较次数压缩到 $O(n \log n)$，顺带搞懂 TimSort 底层二分插排的真实写法。

![二分插入排序用 O(log i) 二分定位上界并统一右移腾出空槽](../../../../assets/whiteboard/insertionSort-binary-search-zh.jpg)

### 1、先写基础直接插入排序

动手写基础版时盯紧三个细节。进入内层循环前必须先把 `const key = arr[i]` 拎出来保存，不然第一次右移就会把 `arr[i]` 覆盖掉；循环条件必须把 `j >= 0` 写在 `arr[j] > key` 前面防止下标 `-1` 越界；比较符号必须用严格 `>` 守住稳定性。

#### 💻 基础直接插入排序（稳定原地版）

<details open>
<summary><b>Python</b></summary>

```python
def insertion_sort_basic(arr: list[int]) -> list[int]:
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        # 严格 > 避免跨过相等元素，保持稳定
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function insertionSortBasic(arr) {
  let comparisons = 0;
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    // 先判 j >= 0 再比较，严格使用 > 保持稳定性
    while (j >= 0) {
      comparisons++;
      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
      } else {
        break;
      }
    }
    arr[j + 1] = key;
  }
  return { result: arr, comparisons };
}

function insertionSortByKey(items) {
  for (let i = 1; i < items.length; i++) {
    const key = items[i];
    let j = i - 1;
    while (j >= 0 && items[j].val > key.val) {
      items[j + 1] = items[j];
      j--;
    }
    items[j + 1] = key;
  }
  return items;
}

const r1 = insertionSortBasic([5, 2, 4, 6, 1]);
const r2 = insertionSortBasic([1, 2, 3, 4, 5, 6]);
const stable = insertionSortByKey([
  { val: 3, tag: "a" },
  { val: 1, tag: "x" },
  { val: 3, tag: "b" },
]);

console.log("乱序结果:", JSON.stringify(r1.result), "比较次数:", r1.comparisons);
console.log("已有序比较次数:", r2.comparisons, "(严格 O(n))");
console.log("稳定性验证:", stable.map((x) => x.val + x.tag).join(", "));

const ok =
  JSON.stringify(r1.result) === "[1,2,4,5,6]" &&
  r2.comparisons === 5 &&
  stable[1].tag === "a" &&
  stable[2].tag === "b";
console.log(ok ? "✅ 基础插入排序与稳定性自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function insertionSortBasic(arr: number[]): number[] {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class InsertionSortBasic {
    public static void sort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

void insertionSortBasic(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int i = 1; i < n; ++i) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            --j;
        }
        arr[j + 1] = key;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func InsertionSortBasic(arr []int) {
	for i := 1; i < len(arr); i++ {
		key := arr[i]
		j := i - 1
		for j >= 0 && arr[j] > key {
			arr[j+1] = arr[j]
			j--
		}
		arr[j+1] = key
	}
}
```

</details>


点击运行查看自测日志，可以看到有序数组只做了 `n - 1` 次比较，相等标签 `3a` 和 `3b` 也稳稳保留了原顺序。

### 2、再升级成二分查找优化插入排序

仔细观察基础版的找位置过程。既然左侧 `[0 .. i - 1]` 早就已经是一个严格有序数组了，那找 `key` 该插在哪一格时，我们其实根本不用一步步线性往左问，直接上 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 就能在 $O(\log i)$ 次比较内锁定落脚点！

写二分定位时注意一个保稳定性的关键细节。我们要找的是「第一个**严格大于** `key` 的位置」（也就是 Upper Bound），遇到 `arr[mid] <= key` 时把左边界移到 `mid + 1`，这样新牌依然插在所有相等旧牌的右侧，稳定性分毫不损。

**还要看透一个高频面试追问，二分插入排序能把总时间复杂度降到 $O(n \log n)$ 吗？答案是不能。**

虽然总比较次数从 $O(n^2)$ 锐减到了 $O(n \log n)$，但在连续数组里腾出空位依然要把右侧元素逐格右移，总搬移次数最坏仍是 $O(n^2)$。不过在比较两个元素非常昂贵的场景（比如比较长字符串或调用复杂自定义比较器，这正是 Python / Java 对象排序的常态），省掉海量比较就能带来肉眼可见的提速！

#### 💻 二分查找优化插入排序（TimSort 核心部件）

<details open>
<summary><b>Python</b></summary>

```python
def binary_insertion_sort(arr: list[int]) -> list[int]:
    for i in range(1, len(arr)):
        key = arr[i]
        lo, hi = 0, i
        # 查找上界（第一个严格大于 key 的下标）以维持稳定性
        while lo < hi:
            mid = (lo + hi) // 2
            if arr[mid] <= key:
                lo = mid + 1
            else:
                hi = mid
        for j in range(i, lo, -1):
            arr[j] = arr[j - 1]
        arr[lo] = key
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function binaryInsertionSort(arr) {
  let comparisons = 0;
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    // 在有序前缀 [0, i) 里找第一个严格大于 key 的位置（上界，保稳定）
    let lo = 0;
    let hi = i;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      comparisons++;
      if (arr[mid] <= key) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    // 将 [lo, i - 1] 整体向右平移 1 格腾出 lo 位置
    for (let j = i; j > lo; j--) {
      arr[j] = arr[j - 1];
    }
    arr[lo] = key;
  }
  return { result: arr, comparisons };
}

const reversed = [16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
const dupes = [4, 2, 4, 1, 3, 2];
const rRev = binaryInsertionSort(reversed.slice());
const rDup = binaryInsertionSort(dupes.slice());

// 16 个倒序元素直接插排需 120 次比较，二分插排大幅减少比较次数
console.log("16 元素完全倒序二分插排比较次数:", rRev.comparisons, "(基础版需 120 次)");
console.log("重复元素排序结果:", JSON.stringify(rDup.result));

const ok =
  rRev.result[0] === 1 &&
  rRev.result[15] === 16 &&
  rRev.comparisons < 60 &&
  JSON.stringify(rDup.result) === "[1,2,2,3,4,4]";
console.log(ok ? "✅ 二分插入排序自测与比较提速验证通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function binaryInsertionSort(arr: number[]): number[] {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let lo = 0;
    let hi = i;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (arr[mid] <= key) lo = mid + 1;
      else hi = mid;
    }
    for (let j = i; j > lo; j--) {
      arr[j] = arr[j - 1];
    }
    arr[lo] = key;
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinaryInsertionSort {
    public static void sort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int lo = 0, hi = i;
            while (lo < hi) {
                int mid = lo + ((hi - lo) >>> 1);
                if (arr[mid] <= key) lo = mid + 1;
                else hi = mid;
            }
            for (int j = i; j > lo; j--) {
                arr[j] = arr[j - 1];
            }
            arr[lo] = key;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

void binaryInsertionSort(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int i = 1; i < n; ++i) {
        int key = arr[i];
        int lo = 0, hi = i;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] <= key) lo = mid + 1;
            else hi = mid;
        }
        for (int j = i; j > lo; --j) {
            arr[j] = arr[j - 1];
        }
        arr[lo] = key;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func BinaryInsertionSort(arr []int) {
	for i := 1; i < len(arr); i++ {
		key := arr[i]
		lo, hi := 0, i
		for lo < hi {
			mid := lo + (hi-lo)/2
			if arr[mid] <= key {
				lo = mid + 1
			} else {
				hi = mid
			}
		}
		for j := i; j > lo; j-- {
			arr[j] = arr[j-1]
		}
		arr[lo] = key
	}
}
```

</details>


点运行对比两种写法的比较次数，你会立刻理解为什么 TimSort 在对对象小分段排序时偏偏选了二分插入排序。

## 插入排序的常见变种

除了上面刚写完的**二分插入排序**，工程与刷题里还有三种常见变种。

第一种是**哨兵插入排序（Sentinel Insertion Sort）**。在最开始先扫一遍把全局最小值换到下标 `0` 当哨兵，后面内层 `while` 循环就再也不用每次判断 `j >= 0` 了，在 C/C++ 等底层热点循环里能减少一次分支判断。

第二种是**链表插入排序**（对应 LeetCode 147）。给单链表挂一个虚拟头节点 `dummy`，每次摘下一个节点在有序链表里找位置重连指针即可，彻底免去数组搬移。

第三种是跨步分组升级版，也就是下一节要深挖的 [希尔排序](https://algo.codefather.cn/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 学完插入排序后推荐继续学什么

趁着对「左手有序区」和「二分定位」手感火热，推荐按下面三步继续通关。

第一步马上去学直接从插入排序进化而来的 [希尔排序](https://algo.codefather.cn/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看只把步长 `1` 换成递减的 `gap`，怎么就能一举冲破 $O(n^2)$ 天花板。

第二步联动补齐 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把 TimSort 的两大核心部件全部装进自己的武器库。

第三步去站内亲手刷 [搜索插入位置](https://algo.codefather.cn/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟有序区间定位，再去刷 [排序链表](https://algo.codefather.cn/problems/148-sort-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 对比链表排序里的插入与归并思路。

## 配套 LeetCode 真题

- [#147 对链表进行插入排序](https://leetcode.cn/problems/insertion-sort-list/) (Medium)
- [#912 排序数组](https://leetcode.cn/problems/sort-an-array/) (Medium)
- [#35 搜索插入位置](https://leetcode.cn/problems/search-insert-position/) (Easy)
- [#88 合并两个有序数组](https://leetcode.cn/problems/merge-sorted-array/) (Easy)

## 常见问题 (FAQ)

**Q: 插入排序为什么在数组「基本有序」时比快速排序还要快？**

插入排序的精确耗时是 Θ(n + I)，其中 I 是数组里的逆序对总数。如果数组本来就基本有序，I 很小（接近线性量级），插入排序每步几乎比 1 次就停手，总时间接近 O(n)；而普通快排即便数据已经有序，依然要做 O(n log n) 级甚至退化的递归分区。

**Q: Python 和 Java 标准库里的 TimSort 到底是怎么用到插入排序的？**

TimSort 会先扫描原数组提取出天然存在的有序小段（Run），并计算一个最佳最小段长 minrun（通常落在 32 到 64 之间）。如果某段自然有序长度短于 minrun，TimSort 就直接调用二分插入排序把后续元素补进这一段排整，再交给归并模块把各个有序段高效合并。

**Q: 写二分插入排序时，怎么避免破坏原本的稳定性？**

二分查找时必须查找「第一个严格大于 key 的位置」（即 Upper Bound）。具体做法是当 arr[mid] <= key 时让左边界 lo = mid + 1，只有 arr[mid] > key 时才收缩右边界 hi = mid。这样新来的相等元素一定插在所有已有相等元素的最右侧，稳定性完全不变。

**Q: 插入排序在数组上和在链表上运行有什么区别？**

在数组上可以用二分查找把比较次数降到 O(n log n)，但插入时必须右移后续元素导致写入耗时最坏 O(n²)；在单链表上没法随机访问做二分查找（查找必须 O(n) 扫描），不过找到插入位置后只需改两根指针就能在 O(1) 内插好，免去了大片数据搬移。

**Q: 插入排序是「在线算法（Online Algorithm）」是什么意思？**

在线算法指的是不需要在一开始就拿到全部输入数据，数据每到达一条就能立刻处理并维持结果正确。插入排序天然符合这一特性，每收到一个新元素只需把它插进当前的有序区间即可，而像选择排序或归并排序通常需要掌握完整数据集才能全局运转。

**Q: 既然插入排序对基本有序数组这么快，那面对完全倒序数组怎么改造它？**

完全倒序时插入排序慢在「每次只能往前移 1 格」。只要在前半程引入逐步缩小的跨步增量 gap，先让相距 gap 的元素做分组插入排序，把末尾的小元素几大步送到前排，等到 gap 缩回 1 时整个数组就已经基本有序了，这就是希尔排序的核心改造思路。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
