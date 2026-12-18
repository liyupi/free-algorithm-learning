# 冒泡排序 (Bubble Sort)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

冒泡排序是通过反复比较相邻两个元素、发现逆序就原地交换的入门排序算法。每一趟从左向右扫描结束后，当前未排序区间里最大的元素就会像水底气泡一样浮到最右侧并锁定位置。

它的最大优势是逻辑直观、原地排序只需 O(1) 额外空间，且相等元素不会互相跨越，属于稳定排序；主要短板是平均与最坏时间复杂度高达 O(n²)，不适合直接处理上万条无序数据。不过加上「本轮未交换即提前结束」标记后，遇到原本有序的数据只需 O(n) 一趟就能收工。

日常写大项目很少拿它排海量数据，但在算法启蒙、极小规模近乎有序数组局部维护以及并行硬件排序网络里依然经常露面。新手接触排序算法时，牢记「相邻交换每次只消掉 1 个逆序对」这条直觉，就能一眼看透简单排序为什么卡在 O(n²)，顺理成章衔接后面的插入排序、希尔排序与快速排序。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n²)` | `O(1)` | `O(n²)` |

![冒泡排序 Whiteboard Diagram](../../../../assets/whiteboard/bubbleSort-zh.jpg)

## 整理书架引发的冒泡直觉

鱼皮书桌上乱七八糟堆着 5 本技术书，厚度分别是 `[5, 3, 4, 1, 2]` 厘米，看着实在难受，打算按从薄到厚排整齐。

如果规定每次双手只能扶住**紧挨着的两本书**比厚度，发现左边那本比右边厚就立刻对调，一路从最左边比到最右边。等走完第一趟，不管另外几本书怎么折腾，最厚的那本 `5` 厘米大部头肯定已经被一步步推到了最右侧。

这种让最大元素一趟趟往末尾浮上去的整理动作，就是几乎所有程序员学排序的第一课，冒泡排序（Bubble Sort）。

第一趟把 `5` 锁定在最右边之后，第二趟就不用再碰它了，只需要在前 4 本书里重复同样的相邻比较，把次厚的 `4` 推到倒数第二个位置。一轮轮把待排序区间往前缩一格，最多跑完 $n - 1$ 趟，整排书就会齐刷刷排好。

## 为什么只换邻居一定慢在 $O(n^2)$

很多新手写完冒泡排序之后都会好奇，既然代码这么短，又完全不需要额外开数组，空间复杂度只有 $O(1)$，那它在真实项目里到底慢在哪里？

把账算清楚就能秒懂。假设数组长度为 $n$，第一趟要做 $n - 1$ 次相邻比较，第二趟要做 $n - 2$ 次，一路加到第 $n - 1$ 趟的 $1$ 次，总比较次数固定是等差数列求和。

$$\text{总比较次数} = (n - 1) + (n - 2) + \dots + 1 = \frac{n(n - 1)}{2}$$

数据只有 10 条时只需要比 45 次，电脑眨眼都来不及就算完了。可一旦数据涨到 10 万条，比较次数就会暴涨到将近 50 亿次，CPU 直接卡成幻灯片。

更深一层的原因藏在「逆序对」里。所谓逆序对，就是排在前面的数字反而比排在后面的大（比如 `5` 在 `3` 前面就构成一对逆序对）。一个完全倒序的长度为 $n$ 的数组里藏着 $\frac{n(n - 1)}{2}$ 对逆序对，随机打乱的数组平均也藏着一半左右。

**冒泡排序每次只允许交换紧挨着的两个元素，每一次交换顶多只能消除 1 个逆序对。**

这就从数学上把它的命运锁死了，只要坚持只和邻居换位，平均与最坏时间复杂度就绝不可能突破 $O(n^2)$。想打破这个天花板，就必须像后面的 [希尔排序](https://algo.codefather.cn/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 那样允许元素跨着大步移动。

## 一步步手算并看清稳定性

我们拿书桌上的 `[5, 3, 4, 1, 2]` 完整手算一遍，顺便观察两个经常在面试里被追问的细节。

![冒泡排序逐轮锁定末尾最大值与严格大于守住稳定性](../../../../assets/whiteboard/bubbleSort-pass-trace-zh.jpg)

| 轮次 | 本轮相邻比较与交换轨迹 | 轮末数组状态 | 已锁定后缀 |
| --- | --- | --- | --- |
| 第 1 轮 | `5` 依次大于 `3, 4, 1, 2`，连续右移 4 次 | `[3, 4, 1, 2, 5]` | `[5]` |
| 第 2 轮 | `3 < 4` 不动，`4` 依次大于 `1, 2`，右移 2 次 | `[3, 1, 2, 4, 5]` | `[4, 5]` |
| 第 3 轮 | `3` 依次大于 `1, 2`，右移 2 次 | `[1, 2, 3, 4, 5]` | `[3, 4, 5]` |
| 第 4 轮 | 只比较 `1 < 2`，整轮 0 次交换，立刻结束 | `[1, 2, 3, 4, 5]` | 全部完成 |

盯着第 4 轮看一眼，其实第 3 轮刚结束时，整个数组就已经完全排好序了。如果代码傻傻地继续按部就班跑完剩下的轮次，纯属白忙活。

只要在每轮开始前立一个布尔开关 `swapped = false`，一旦发生交换就翻成 `true`。整轮扫完如果发现 `swapped` 依然是 `false`，说明全数组没有任何一对逆序邻居，立刻 `break` 收工。加上这三行改动后，遇到原本就有序的数据，冒泡排序扫完第 1 轮就能直接退出，最好时间复杂度瞬间从 $O(n^2)$ 降到 $O(n)$。

还有一个容易被忽略的细节叫**稳定性**。假设数组里有两个数值相同的元素 `3a` 和 `3b`，原本 `3a` 排在 `3b` 前面。冒泡排序只在左边**严格大于**右边（`arr[j] > arr[j + 1]`）时才交换，当 `3a` 和 `3b` 碰头时条件不成立，它们永远不会跨过彼此，排序结束后 `3a` 依然稳稳站在 `3b` 前面，因此冒泡排序是货真价实的稳定排序。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(n)$ | 加 `swapped` 标记后，有序输入扫 1 轮即退出 |
| 平均时间复杂度 | $O(n^2)$ | 随机序列平均含 $n(n-1)/4$ 个逆序对，每次交换仅消 1 个 |
| 最坏时间复杂度 | $O(n^2)$ | 完全逆序输入需执行 $n(n-1)/2$ 次比较与交换 |
| 额外空间复杂度 | $O(1)$ | 全程在原数组内部交换，仅用几个循环变量 |
| 排序稳定性 | 稳定 | 严格采用 `>` 判断，相等元素绝不交换 |

## 工程世界里冒泡思想还能用在哪

坦白讲，在常规后端接口或数据分析里，排几千上万条数据绝对轮不到冒泡排序上场，语言标准库里的快速排序和归并排序远比它快。但彻底理解冒泡机制，依然能在四个具体场景派上用场。

第一个场景是算法教学、可视化演示与面试白板热身。无论是鱼皮在编程导航里带零基础同学入门，还是你在大厂一面开头碰到的代码规范考察，冒泡排序都是用来建立「循环不变量」「原地交换」「边界防越界」和「稳定性判断」最顺手的练手靶子。

第二个场景是极小规模且几乎有序的局部数组维护。比如前端工具栏里只有六七个拖拽排序项，用户刚刚把某一项挪了一格，或者嵌入式设备里每隔几秒轻微更新一次长度为 8 的传感器校准表，带提前终止和边界收缩的冒泡排序往往扫一两遍就结束了，代码体积极小，还不用承担递归调用栈的开销。

第三个场景是计算机图形学的扫描线多边形填充。在光栅化渲染时，程序会维护一张按横坐标排序的有效边表（Active Edge Table）。随着扫描线往下移动一行，绝大多数边的相对顺序压根没变，只有极少数相交的边刚巧颠倒了左右位置，用一趟相邻比较交换就能迅速修好，比重新调用一次复杂排序更划算。

第四个场景是并行硬件与 GPU 里的排序网络。冒泡排序每次只依赖相邻位置的比较，硬件工程师把所有奇数对和偶数对拆成交替并行的「奇偶排序（Odd-Even Transposition Sort）」，就能让成百上千个比较器在同一时钟周期一起干活，这是很多 SIMD 和 FPGA 排序电路的灵感起点。

## 冒泡、选择、插入三兄弟怎么分清

入门阶段最容易把冒泡排序、[选择排序](https://algo.codefather.cn/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [插入排序](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 混成一锅粥。它们平均复杂度都是 $O(n^2)$、空间都是 $O(1)$，但干活的开销差别相当明显。

![冒泡一次交换写内存 3 次对比插入单向平移写内存 1 次](../../../../assets/whiteboard/bubbleSort-vs-insertion-zh.jpg)

冒泡排序每发现一对逆序就立刻动手交换，一次交换需要做 3 次内存赋值（借助临时变量中转），写内存的次数在三兄弟里最多。

选择排序改成先用眼睛看完一整轮找到最小值下标，轮末只换 1 次，写内存次数最少，可是不管数据原本有多整齐都得傻傻比完 $O(n^2)$ 次，还会因为远距离交换破坏稳定性。

插入排序则像整理手里的扑克牌，先把新牌拎出来，比它大的牌单向平移 1 格（每次只做 1 次赋值），不仅保持稳定、对基本有序数据达到 $O(n)$，实际写操作也只有冒泡排序的三分之一左右，所以现代标准库给小数组兜底时清一色偏爱插入排序。

## 动手实现基础版与边界优化版

光听概念容易手生，下面我们分两步亲手把冒泡排序敲出来。先写出最标准的基础版把边界吃透，再顺手升级成带「提前终止」和「末次交换边界收缩」的进阶版。

![末次交换边界收缩一步跳过已有序尾部区间](../../../../assets/whiteboard/bubbleSort-early-exit-zh.jpg)

### 1、先写标准基础冒泡排序

写基础版时盯紧两处细节。外层循环 `i` 从 `0` 走到 `n - 2`（共 $n - 1$ 轮），代表末尾已经锁定了 `i` 个最大值；内层循环 `j` 只能走到 `n - 2 - i`，因为循环体里要读取 `arr[j + 1]`，多走一步立刻下标越界。比较条件必须写严格的 `arr[j] > arr[j + 1]` 来保住稳定性。

下面这份代码支持在六种主流编程语言之间自由切换，点开 JavaScript 标签页就能直接点击运行，看一遍包含边界样例和稳定性校验的自测输出。

#### 💻 基础冒泡排序（稳定版）

<details open>
<summary><b>Python</b></summary>

```python
def bubble_sort_basic(arr: list[int]) -> list[int]:
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - 1 - i):
            # 严格使用 > 保持排序稳定性
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bubbleSortBasic(arr) {
  const n = arr.length;
  // 共需最多 n - 1 轮，每轮把未排序区间最大值推到末尾
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      // 严格使用 > 才能保证相等元素不交换，守住稳定性
      if (arr[j] > arr[j + 1]) {
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
      }
    }
  }
  return arr;
}

// 稳定性校验：给相同数值打上原始标签
function bubbleSortByKey(items) {
  const n = items.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      if (items[j].val > items[j + 1].val) {
        const tmp = items[j];
        items[j] = items[j + 1];
        items[j + 1] = tmp;
      }
    }
  }
  return items;
}

const sample = [5, 3, 4, 1, 2];
const sorted = bubbleSortBasic(sample.slice());
const empty = bubbleSortBasic([]);
const single = bubbleSortBasic([7]);
const tagged = bubbleSortByKey([
  { val: 3, tag: "a" },
  { val: 1, tag: "x" },
  { val: 3, tag: "b" },
]);

console.log("原数组:", JSON.stringify(sample), "-> 排序后:", JSON.stringify(sorted));
console.log("稳定性验证:", tagged.map((x) => x.val + x.tag).join(", "));

const ok =
  JSON.stringify(sorted) === "[1,2,3,4,5]" &&
  JSON.stringify(empty) === "[]" &&
  JSON.stringify(single) === "[7]" &&
  tagged[1].tag === "a" &&
  tagged[2].tag === "b";
console.log(ok ? "✅ 基础冒泡排序与稳定性校验全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function bubbleSortBasic(arr: number[]): number[] {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BubbleSortBasic {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int tmp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = tmp;
                }
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

void bubbleSortBasic(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int i = 0; i < n - 1; ++i) {
        for (int j = 0; j < n - 1 - i; ++j) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
            }
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func BubbleSortBasic(arr []int) {
	n := len(arr)
	for i := 0; i < n-1; i++ {
		for j := 0; j < n-1-i; j++ {
			if arr[j] > arr[j+1] {
				arr[j], arr[j+1] = arr[j+1], arr[j]
			}
		}
	}
}
```

</details>


基础版跑通之后，试着想象一个常见场景。假设数组是 `[3, 1, 2, 4, 5, 6, 7]`，后半段的 `[4, 5, 6, 7]` 其实早就有序了。基础版第 1 轮依然会傻傻地把 `4, 5, 6, 7` 挨个比一遍，第 2 轮也只会把右边界往左缩 1 格，白白浪费大量比较。

### 2、再升级成提前终止与边界收缩版

我们给冒泡排序装上两把加速小开关。第一把开关记录本轮是否发生过交换，没交换直接结束；第二把开关用 `lastSwapIndex` 记下本轮「最靠右那次交换发生的下标」。

想一想这意味着什么。既然 `lastSwapIndex` 右边所有相邻元素在本轮里一次都没换过，那整片右侧后缀肯定已经彻底有序了！下一轮内层循环根本不用缩 1 格，直接把右边界 `bound` 一步跳缩到 `lastSwapIndex` 就行。

#### 💻 提前终止与边界收缩优化版

<details open>
<summary><b>Python</b></summary>

```python
def bubble_sort_optimized(arr: list[int]) -> list[int]:
    bound = len(arr) - 1
    while bound > 0:
        last_swap = 0
        for j in range(bound):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                last_swap = j
        # 无交换时 last_swap 为 0 直接结束；有交换则一步收缩右边界
        bound = last_swap
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bubbleSortOptimized(arr) {
  let bound = arr.length - 1;
  let comparisons = 0;

  // bound 记录本轮需要扫描的最右边界，初始为 n - 1
  while (bound > 0) {
    let lastSwapIndex = 0;
    for (let j = 0; j < bound; j++) {
      comparisons++;
      if (arr[j] > arr[j + 1]) {
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
        lastSwapIndex = j;
      }
    }
    // 若整轮零交换，lastSwapIndex 保持 0，循环直接提前结束
    // 否则下一轮直接跳过 lastSwapIndex 右侧已有序后缀
    bound = lastSwapIndex;
  }
  return { result: arr, comparisons };
}

const alreadySorted = [1, 2, 3, 4, 5, 6, 7];
const tailSorted = [3, 1, 2, 4, 5, 6, 7];
const reversed = [5, 4, 3, 2, 1];

const r1 = bubbleSortOptimized(alreadySorted.slice());
const r2 = bubbleSortOptimized(tailSorted.slice());
const r3 = bubbleSortOptimized(reversed.slice());

console.log("已有序输入比较次数:", r1.comparisons, "(仅 1 轮 O(n) 结束)");
console.log("尾部已有序比较次数:", r2.comparisons, "结果:", JSON.stringify(r2.result));
console.log("完全逆序排序结果:", JSON.stringify(r3.result));

const ok =
  r1.comparisons === 6 &&
  JSON.stringify(r2.result) === "[1,2,3,4,5,6,7]" &&
  r2.comparisons < 12 &&
  JSON.stringify(r3.result) === "[1,2,3,4,5]";
console.log(ok ? "✅ 优化版冒泡排序自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function bubbleSortOptimized(arr: number[]): number[] {
  let bound = arr.length - 1;
  while (bound > 0) {
    let lastSwapIndex = 0;
    for (let j = 0; j < bound; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        lastSwapIndex = j;
      }
    }
    bound = lastSwapIndex;
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BubbleSortOptimized {
    public static void sort(int[] arr) {
        int bound = arr.length - 1;
        while (bound > 0) {
            int lastSwap = 0;
            for (int j = 0; j < bound; j++) {
                if (arr[j] > arr[j + 1]) {
                    int tmp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = tmp;
                    lastSwap = j;
                }
            }
            bound = lastSwap;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

void bubbleSortOptimized(std::vector<int>& arr) {
    int bound = static_cast<int>(arr.size()) - 1;
    while (bound > 0) {
        int lastSwap = 0;
        for (int j = 0; j < bound; ++j) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
                lastSwap = j;
            }
        }
        bound = lastSwap;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func BubbleSortOptimized(arr []int) {
	bound := len(arr) - 1
	for bound > 0 {
		lastSwap := 0
		for j := 0; j < bound; j++ {
			if arr[j] > arr[j+1] {
				arr[j], arr[j+1] = arr[j+1], arr[j]
				lastSwap = j
			}
		}
		bound = lastSwap
	}
}
```

</details>


点运行对比一下输出日志就能直观看到，遇到后半段本就有序的测试数组时，优化版的比较次数直接砍掉一大截，代码却只多了短短几行。

## 冒泡家族的常见变种

顺着冒泡的思路往前多迈一步，你还会遇到三个很有意思的衍生变种。

第一种是**鸡尾酒排序（双向冒泡排序）**。普通冒泡排序每一轮只从左往右推最大值，大数字跑得飞快，被形象地叫做「兔子」；可如果最小值躲在数组最末尾（比如 `[2, 3, 4, 5, 1]`），这个「乌龟」每轮只能往左挪 1 格，得熬满 4 轮才能爬回开头。鸡尾酒排序改成奇数轮从左往右推最大值、偶数轮从右往左拉最小值，把乌龟也一趟拽回前排。

第二种是**奇偶排序（Odd-Even Sort）**。它把一轮扫描拆成「所有奇数下标与其右邻比较」和「所有偶数下标与其右邻比较」两个阶段，阶段内各对完全互不干扰，可以放进多线程或硬件电路里同时执行。

第三种是**梳排序（Comb Sort）**。既然冒泡排序慢在每次只跟距离为 1 的邻居比较，梳排序干脆把比较间距从大往小按收缩因子约 `1.3` 逐步缩小，等间距缩到 `1` 时再跑冒泡收尾，思路和 [希尔排序](https://algo.codefather.cn/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 如出一辙，速度瞬间摆脱 $O(n^2)$ 泥潭。

## 学完冒泡排序后推荐继续学什么

排序算法是一个层层递进的完整家族，刚把冒泡排序的相邻交换和稳定性玩明白，趁热打铁推荐你沿着下面这条顺滑路线往下闯关。

第一步马上对比学习 [选择排序](https://algo.codefather.cn/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [插入排序](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把 $O(n^2)$ 三兄弟的交换次数、写内存成本与稳定性彻底打通，看清为什么工程标准库独宠插入排序。

第二步直接迈进 $O(n \log n)$ 实战主力阵营，拿下 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会分治思想如何一举打破相邻交换的逆序对瓶颈。

第三步去站内亲手刷两道跟原地交换和分区手感一脉相承的经典真题，先用 [移动零](https://algo.codefather.cn/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟原地搬移，再用 [颜色分类](https://algo.codefather.cn/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 提前感受三指针原地分区的爽感。

## 配套 LeetCode 真题

- [#912 排序数组](https://leetcode.cn/problems/sort-an-array/) (Medium)
- [#283 移动零](https://leetcode.cn/problems/move-zeroes/) (Easy)
- [#75 颜色分类](https://leetcode.cn/problems/sort-colors/) (Medium)
- [#88 合并两个有序数组](https://leetcode.cn/problems/merge-sorted-array/) (Easy)

## 常见问题 (FAQ)

**Q: 冒泡排序的时间复杂度和空间复杂度分别是多少？**

冒泡排序的平均和最坏时间复杂度都是 O(n²)，如果加上提前退出标记，输入本身有序时的最好时间复杂度是 O(n)。全程只在原数组内部交换元素，因此额外空间复杂度严格为 O(1)。

**Q: 冒泡排序是稳定排序吗，怎么保证不破坏稳定性？**

冒泡排序是稳定排序。只要保证交换条件严格写成 arr[j] > arr[j + 1]（不带等号），两个相等的元素碰在一起就不会交换，原始先后顺序能够原封不动保留下来。

**Q: 冒泡排序除了加 swapped 提前终止，还有什么实用优化技巧？**

常见有两种实用优化。一种是记录本轮最靠右一次交换的下标 lastSwapIndex，下一轮直接把内层边界缩到该位置，一口气跳过整个已经有序的尾部；另一种是改成双向扫描的鸡尾酒排序，同时把大元素往右推、把末尾小元素往左拉。

**Q: 同样是 O(n²)，为什么实际工程里插入排序比冒泡排序快得多？**

核心差距在写内存次数。冒泡排序每次挪动一格要做完整交换，涉及 3 次赋值；插入排序先把当前值存进临时变量，比它大的元素单向右移每次只需 1 次赋值，而且插入排序在找到落脚点后立刻停手，对基本有序数组的常数优势极大。

**Q: 面试官既然知道冒泡排序不够快，为什么还经常在基础面里考它？**

面试官考冒泡排序通常是为了快速检验三项基本功，包括循环边界会不会写越界、能不能主动提出 swapped 与边界收缩优化把最好情况降到 O(n)，以及能不能结合逆序对讲明白它为什么无法突破 O(n²) 并顺势引出快排或归并排序。

**Q: 什么是鸡尾酒排序，它解决了冒泡排序的什么毛病？**

鸡尾酒排序是双向冒泡排序。在传统单向冒泡里，像 [2, 3, 4, 5, 1] 这种最小值躲在末尾的数组，1 每轮只能往左蹭 1 格，被称为「乌龟元素」；鸡尾酒排序在奇数轮从左往右推最大值，偶数轮从右往左把最小值直接拉回开头，大幅减少这类数据的扫描轮数。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
