# 选择排序 (Selection Sort)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

选择排序每轮在剩余未排序区间里找出最小元素，再通过一次交换直接放到当前有序区间的末尾。它的核心优势是全程原地运行、额外空间只有 O(1)，且总交换次数严格不超过 n - 1 次，在写入代价远高于读取的小规模场景非常省事。

它的两大短板同样鲜明，不论输入是否原本有序都必须走满 O(n²) 次比较，而且远距离直接交换会颠倒相等元素的原始顺序，属于不稳定排序。

实际项目里遇到小批量大对象挪动、受限闪存写入或者只需挑出前 K 个最小值的极小列表时，选择排序的「多看少动」策略很有启发意义。学好它更能帮你顺理成章看懂堆排序的由来，因为堆排序本质上就是给选择排序装上了二叉堆来加速找极值。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n²)` | `O(1)` | `O(n²)` |

![选择排序 Whiteboard Diagram](../../../../assets/whiteboard/selectionSort-zh.jpg)

## 怎么用最少的搬运整理大文件

鱼皮在剪辑课程视频时，硬盘目录里散落着 5 个体积很大的高清录屏原片，大小分别是 `[6, 2, 5, 1, 4]` GB，现在要按从小到大归档到 5 个固定编号的槽位里。

如果照搬 [冒泡排序](https://algo.codefather.cn/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的做法，每比较一对发现顺序不对就立刻把两个几 GB 的大文件对拷一遍，硬盘读写灯怕是要闪到冒烟。

鱼皮换了一个「多看少动」的办法。先把 5 个文件的大小用眼睛从头看到尾，心里记下最小的那份 `1` GB 蹲在下标 `3`，然后**全程只动手搬运 1 次**，直接把 `1` GB 和下标 `0` 的 `6` GB 对调位置。

这就是选择排序（Selection Sort）的灵魂。它把「找最小值」和「移动数据」彻底拆成两件事，眼睛多扫几遍不要紧，手尽量少动。

## 多看少动换来的优势与代价

每一轮循环，程序都把数组逻辑上分成左右两半。左侧 `[0 .. i - 1]` 是已经排好且永远不再改动的有序前缀，右侧 `[i .. n - 1]` 是待筛选的未排序后缀。

内层循环只负责维护一个下标变量 `minIdx`，扫完右侧全部元素后，只有在 `minIdx !== i` 时才动手做 1 次交换。

因此不管输入有多混乱，长度为 $n$ 的数组跑完整个选择排序，总交换次数严格不超过 $n - 1$ 次，额外空间复杂度也稳稳停在 $O(1)$。

可也正因为每一轮都必须把剩余元素全部看完才能拍板谁最小，选择排序**完全不具备自适应能力**。哪怕你传给它一个本来就排得整整齐齐的 `[1, 2, 3, 4, 5]`，它照样得老老实实执行 $\frac{n(n - 1)}{2}$ 次比较，一丁点便宜都占不到。

## 一步步手算并抓出不稳定反例

我们先拿刚才的 5 个录屏文件 `[6, 2, 5, 1, 4]` 走一遍完整过程，亲眼数一数它总共换了几次。

![三元素反例 (5a, 5b, 1) 演示远距离交换如何破坏选择排序稳定性](../../../../assets/whiteboard/selectionSort-unstable-zh.jpg)

| 轮次 | 待筛选区间 | 找到的最小值与下标 | 本轮交换动作 | 轮末数组状态 |
| --- | --- | --- | --- | --- |
| 第 1 轮 | `[0..4]` | `1`（下标 `3`） | 交换下标 `0` 与 `3` | `[1, 2, 5, 6, 4]` |
| 第 2 轮 | `[1..4]` | `2`（下标 `1`） | 已在正确位置，0 次交换 | `[1, 2, 5, 6, 4]` |
| 第 3 轮 | `[2..4]` | `4`（下标 `4`） | 交换下标 `2` 与 `4` | `[1, 2, 4, 6, 5]` |
| 第 4 轮 | `[3..4]` | `5`（下标 `4`） | 交换下标 `3` 与 `4` | `[1, 2, 4, 5, 6]` |

5 个乱序元素排完，全程居然只交换了 3 次！

顺便紧盯表格里的第 2 轮，这一轮没有发生任何交换，可数组后面的 `[5, 6, 4]` 依然是乱的。**千万别给选择排序套用冒泡排序的「本轮没交换就提前结束」开关，一加立刻排错！**

接下来看面试里几乎必问的问题，选择排序到底稳不稳定？很多新手凭直觉猜它是稳定的，其实拿 3 个数字就能当场抓出反例。

假设数组是 `[5a, 5b, 1]`，这里 `5a` 和 `5b` 数值相等，原本 `5a` 排在 `5b` 前面。第 1 轮扫描挑出最小值 `1`（下标 `2`），程序直接把下标 `0` 的 `5a` 和下标 `2` 的 `1` 跨距离对调，数组瞬间变成 `[1, 5b, 5a]`。

**远距离交换直接把 `5a` 一把甩到了 `5b` 后面，相等元素的原始相对次序彻底颠倒，所以标准选择排序是不稳定排序。**

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(n^2)$ | 就算输入有序也必须扫完剩余区间确认最小值 |
| 平均时间复杂度 | $O(n^2)$ | 固定执行 $n(n-1)/2$ 次比较，无早停机制 |
| 最坏时间复杂度 | $O(n^2)$ | 比较次数与数据分布完全无关 |
| 总交换次数 | 最多 $n - 1$ 次 | 每轮仅在末尾交换一次，写入开销极低 |
| 额外空间复杂度 | $O(1)$ | 原地交换，只维护几个下标变量 |
| 排序稳定性 | 不稳定 | 跨距离交换会把前面的相等元素甩到后面 |

## 选择排序在真实工程里的位置

平时在业务后端排几万条订单，肯定不会直接上 $O(n^2)$ 的选择排序。但它的「极低写入次数」与「每轮锁极值」思想，在四个工程与算法场景里很有价值。

第一个场景是写入代价远高于读取的受限存储介质。在部分老式嵌入式 EEPROM 或写擦除次数受限的闪存里，读取数据很便宜，修改写回却既慢又损寿命。面对几十条固定记录需要原地排整时，选择排序最多只写 $n - 1$ 次交换，写入磨损比冒泡和插入排序低得多。

第二个场景是极小规模的 Top-K 离线挑选。比如鱼皮在「面试鸭」后台做单元测试，只需要从 20 条刚跑完的用例里挑出耗时最长的 3 条做展示。选择排序的外层循环根本不用跑满 $n - 1$ 轮，只跑 3 轮就能把前 3 名精准锁在数组开头，时间 $O(nk)$、额外内存为 0（当然数据量一大就立刻切换成 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [快速选择](https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)）。

第三个场景是理解 [堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的核心跳板。把选择排序和堆排序放在一起看，你会发现它俩干的其实是同一件事，都是每轮从待排序区间里选出极值放到位。选择排序之所以慢成 $O(n^2)$，纯粹是因为每轮找极值都要线性扫描 $O(n)$；堆排序把待排序区间组织成一棵大根堆，找极值并重新调整只需要 $O(\log n)$，总耗时一下子就跃升到 $O(n \log n)$。

第四个场景是对执行时间确定性要求极高、禁止递归的极简固件。选择排序的比较次数只跟 $n$ 有关，不受输入内容好坏影响，也不会开辟任何递归调用栈，代码体积极度紧凑。

## 选择排序和冒泡、插入怎么选

同样是新手最先认识的三款 $O(n^2)$ 原地排序，把它们放在同一张思路坐标系里对比，选型一下就透亮了。

如果你的输入「几乎已经排好序」，或者数据量很小（比如 16 到 32 个元素），优先用 [插入排序](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，它能享受到 $O(n)$ 自适应速度、单次平移写成本低而且稳定。

如果你的核心瓶颈是「移动一次元素本身代价极大」（例如每条记录是几百字节的结构体且不方便用指针间接排序），选择排序最多 $n - 1$ 次交换就能展现出独特优势。

至于 [冒泡排序](https://algo.codefather.cn/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，因为它在写入次数和平均速度上都不占便宜，现代开发里更多承担教学启蒙与特定并行硬件网络思路的角色。

## 动手实现基础版与双向选择排序

理论摸清之后，我们照例分两步亲手把代码敲出来。先写出干净利落的基础版，并亲自在代码里跑一遍 `[5a, 5b, 1]` 见证不稳定性；再把它升级成每轮同时锁定最小值和最大值的「双向选择排序」。

![双向选择排序中最大值位于左端点时的 maxIdx 坐标修正](../../../../assets/whiteboard/selectionSort-dual-trap-zh.jpg)

### 1、先写基础选择排序

写基础版时有两个好习惯。第一，每轮外层循环开头务必把 `minIdx` 重置为当前起点 `i`，内层从 `i + 1` 开始扫描；第二，扫描结束后先判断 `if (minIdx !== i)` 再执行交换，省掉无意义的自我赋值。

#### 💻 基础选择排序（含交换计数与稳定性演示）

<details open>
<summary><b>Python</b></summary>

```python
def selection_sort_basic(arr: list[int]) -> list[int]:
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        if min_idx != i:
            arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function selectionSortBasic(arr) {
  const n = arr.length;
  let swaps = 0;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      const tmp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = tmp;
      swaps++;
    }
  }
  return { result: arr, swaps };
}

// 演示 [5a, 5b, 1] 远距离交换如何破坏稳定性
function selectionSortTagged(items) {
  const n = items.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (items[j].val < items[minIdx].val) minIdx = j;
    }
    if (minIdx !== i) {
      const tmp = items[i];
      items[i] = items[minIdx];
      items[minIdx] = tmp;
    }
  }
  return items;
}

const sample = [6, 2, 5, 1, 4];
const out = selectionSortBasic(sample.slice());
const unstableDemo = selectionSortTagged([
  { val: 5, tag: "a" },
  { val: 5, tag: "b" },
  { val: 1, tag: "x" },
]);

console.log("排序结果:", JSON.stringify(out.result), "总交换次数:", out.swaps);
console.log("不稳定性演示:", unstableDemo.map((x) => x.val + x.tag).join(", "));

const ok =
  JSON.stringify(out.result) === "[1,2,4,5,6]" &&
  out.swaps === 3 &&
  JSON.stringify(selectionSortBasic([]).result) === "[]" &&
  unstableDemo[1].tag === "b" &&
  unstableDemo[2].tag === "a";
console.log(ok ? "✅ 基础选择排序与不稳定性反例验证通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function selectionSortBasic(arr: number[]): number[] {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SelectionSortBasic {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            if (minIdx != i) {
                int tmp = arr[i];
                arr[i] = arr[minIdx];
                arr[minIdx] = tmp;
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

void selectionSortBasic(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int i = 0; i < n - 1; ++i) {
        int minIdx = i;
        for (int j = i + 1; j < n; ++j) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        if (minIdx != i) {
            std::swap(arr[i], arr[minIdx]);
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func SelectionSortBasic(arr []int) {
	n := len(arr)
	for i := 0; i < n-1; i++ {
		minIdx := i
		for j := i + 1; j < n; j++ {
			if arr[j] < arr[minIdx] {
				minIdx = j
			}
		}
		if minIdx != i {
			arr[i], arr[minIdx] = arr[minIdx], arr[i]
		}
	}
}
```

</details>


点击运行查看输出，你可以亲眼看到 5 个数只交换了 3 次，也能看到 `[5a, 5b, 1]` 排序后变成了 `1, 5b, 5a`，把不稳定性牢牢刻进记忆里。

### 2、再升级成双向选择排序

既然每轮都要把剩余区间 `[left .. right]` 从头到尾扫一遍，光记一个最小值下标未免有点浪费。如果我们顺手再维护一个 `maxIdx`，一趟扫描同时揪出当前区间的最小值和最大值，把最小值换到 `left`，把最大值换到 `right`，就能直接把外层循环轮数砍掉一半！

不过动手写双向选择排序时，有一个非常隐蔽的经典陷阱。假设本轮开始时，**最大值恰好正蹲在 `left` 位置上**（比如 `[5, 2, 3, 4, 1]`，`left = 0`，`maxIdx = 0`，`minIdx = 4`）。当你先把最小值 `1` 换到 `left` 位置时，原来在 `left` 的最大值 `5` 就被换到 `minIdx`（下标 `4`）去了！如果此时还傻傻地去交换 `arr[right]` 和 `arr[maxIdx]`，换走的其实是刚放好的 `1`。

化解办法只需一行判断，换完最小值后检查 `if (maxIdx === left) maxIdx = minIdx`，及时把最大值的新坐标修正过来就行。

#### 💻 双向选择排序（同时锁定最小与最大值）

<details open>
<summary><b>Python</b></summary>

```python
def selection_sort_dual(arr: list[int]) -> list[int]:
    left, right = 0, len(arr) - 1
    while left < right:
        min_idx = max_idx = left
        for j in range(left + 1, right + 1):
            if arr[j] < arr[min_idx]:
                min_idx = j
            if arr[j] > arr[max_idx]:
                max_idx = j
        if min_idx != left:
            arr[left], arr[min_idx] = arr[min_idx], arr[left]
        # 若最大值原本在 left，它已被换到 min_idx
        if max_idx == left:
            max_idx = min_idx
        if max_idx != right:
            arr[right], arr[max_idx] = arr[max_idx], arr[right]
        left += 1
        right -= 1
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function selectionSortDual(arr) {
  let left = 0;
  let right = arr.length - 1;
  let passes = 0;

  while (left < right) {
    passes++;
    let minIdx = left;
    let maxIdx = left;
    for (let j = left + 1; j <= right; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
      if (arr[j] > arr[maxIdx]) maxIdx = j;
    }

    // 先把最小值放到左边界
    if (minIdx !== left) {
      const tmp = arr[left];
      arr[left] = arr[minIdx];
      arr[minIdx] = tmp;
    }

    // 关键防坑：若最大值原本在 left，它已被换去了 minIdx
    if (maxIdx === left) {
      maxIdx = minIdx;
    }

    // 再把最大值放到右边界
    if (maxIdx !== right) {
      const tmp = arr[right];
      arr[right] = arr[maxIdx];
      arr[maxIdx] = tmp;
    }

    left++;
    right--;
  }
  return { result: arr, passes };
}

// 专门测试最大值在 left 位置的陷阱用例 [5, 2, 3, 4, 1]
const tricky = [5, 2, 3, 4, 1];
const dupes = [4, 2, 4, 1, 2, 1];
const r1 = selectionSortDual(tricky.slice());
const r2 = selectionSortDual(dupes.slice());

console.log("陷阱用例结果:", JSON.stringify(r1.result), "扫描轮数:", r1.passes);
console.log("重复值用例结果:", JSON.stringify(r2.result));

const ok =
  JSON.stringify(r1.result) === "[1,2,3,4,5]" &&
  r1.passes === 2 &&
  JSON.stringify(r2.result) === "[1,1,2,2,4,4]";
console.log(ok ? "✅ 双向选择排序全部边界验证通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function selectionSortDual(arr: number[]): number[] {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    let minIdx = left;
    let maxIdx = left;
    for (let j = left + 1; j <= right; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
      if (arr[j] > arr[maxIdx]) maxIdx = j;
    }
    if (minIdx !== left) {
      [arr[left], arr[minIdx]] = [arr[minIdx], arr[left]];
    }
    if (maxIdx === left) maxIdx = minIdx;
    if (maxIdx !== right) {
      [arr[right], arr[maxIdx]] = [arr[maxIdx], arr[right]];
    }
    left++;
    right--;
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SelectionSortDual {
    public static void sort(int[] arr) {
        int left = 0, right = arr.length - 1;
        while (left < right) {
            int minIdx = left, maxIdx = left;
            for (int j = left + 1; j <= right; j++) {
                if (arr[j] < arr[minIdx]) minIdx = j;
                if (arr[j] > arr[maxIdx]) maxIdx = j;
            }
            if (minIdx != left) {
                int tmp = arr[left]; arr[left] = arr[minIdx]; arr[minIdx] = tmp;
            }
            if (maxIdx == left) maxIdx = minIdx;
            if (maxIdx != right) {
                int tmp = arr[right]; arr[right] = arr[maxIdx]; arr[maxIdx] = tmp;
            }
            left++;
            right--;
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

void selectionSortDual(std::vector<int>& arr) {
    int left = 0, right = static_cast<int>(arr.size()) - 1;
    while (left < right) {
        int minIdx = left, maxIdx = left;
        for (int j = left + 1; j <= right; ++j) {
            if (arr[j] < arr[minIdx]) minIdx = j;
            if (arr[j] > arr[maxIdx]) maxIdx = j;
        }
        if (minIdx != left) std::swap(arr[left], arr[minIdx]);
        if (maxIdx == left) maxIdx = minIdx;
        if (maxIdx != right) std::swap(arr[right], arr[maxIdx]);
        ++left;
        --right;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func SelectionSortDual(arr []int) {
	left, right := 0, len(arr)-1
	for left < right {
		minIdx, maxIdx := left, left
		for j := left + 1; j <= right; j++ {
			if arr[j] < arr[minIdx] {
				minIdx = j
			}
			if arr[j] > arr[maxIdx] {
				maxIdx = j
			}
		}
		if minIdx != left {
			arr[left], arr[minIdx] = arr[minIdx], arr[left]
		}
		if maxIdx == left {
			maxIdx = minIdx
		}
		if maxIdx != right {
			arr[right], arr[maxIdx] = arr[maxIdx], arr[right]
		}
		left++
		right--
	}
}
```

</details>


你可以点「运行代码」看看测试样例 `[5, 2, 3, 4, 1]` 如何顺利通过，也可以点「编辑代码」试着把那行 `if (maxIdx === left)` 注释掉，亲眼看看 Bug 是怎么立刻暴露出来的。

## 选择排序的常见演化路线

沿着「每轮挑出极值」这条主线往前看，选择排序衍生出了三条重要路线。

![从选择排序线性扫描找极值进化到堆排序二叉堆取极值](../../../../assets/whiteboard/selectionSort-to-heapsort-zh.jpg)

第一条路线是**稳定化选择排序**。把「直接跨距离交换 `arr[i]` 与 `arr[minIdx]`」改成「把 `arr[i .. minIdx - 1]` 整体往右平移 1 格，再把最小值写进 `arr[i]`」，就能保住稳定性，可写入次数也随之退回 $O(n^2)$，失去了选择排序少写的特色。

第二条路线是**锦标赛排序（树形选择排序）**。像体育淘汰赛一样两两对决把冠军推上树顶，每轮挑出最小值后只需沿晋级路径补赛 $O(\log n)$ 场，无需重新比较所有元素。

第三条路线就是大名鼎鼎的 [堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。它直接把锦标赛的树形比较压缩进原数组里建成二叉堆，在保住 $O(1)$ 原地空间的同时，把时间复杂度硬生生拉进了 $O(n \log n)$。

## 学完选择排序后推荐继续学什么

趁着对「多看少动」和「不稳定性反例」印象正深，推荐按下面三步继续推进。

第一步立刻学习 $O(n^2)$ 三兄弟里真正活跃在现代标准库里的 [插入排序](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，感受单向平移和自适应线性速度的威力。

第二步顺着「给选择排序提速」的思路去解锁 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，彻底打通从 $O(n^2)$ 线性选极值到 $O(n \log n)$ 堆选极值的跃迁。

第三步动手刷站内的 [数组中的第 K 个最大元素](https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [颜色分类](https://algo.codefather.cn/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把选极值和原地交换技巧用到真实大厂高频面试题里。

## 配套 LeetCode 真题

- [#912 排序数组](https://leetcode.cn/problems/sort-an-array/) (Medium)
- [#215 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) (Medium)
- [#75 颜色分类](https://leetcode.cn/problems/sort-colors/) (Medium)
- [#414 第三大的数](https://leetcode.cn/problems/third-maximum-number/) (Easy)

## 常见问题 (FAQ)

**Q: 选择排序的交换次数为什么比冒泡排序和插入排序都少？**

选择排序在扫描未排序区间时只更新一个最小值下标变量 minIdx，不碰原数组，等整轮扫描结束后才动手交换最多 1 次，所以总交换次数严格不超过 n - 1 次；而冒泡排序和插入排序在最坏情况下都需要 O(n²) 次元素移动。

**Q: 选择排序能不能改造成稳定排序，改造后有什么代价？**

可以。只要不再把 arr[i] 和 arr[minIdx] 直接跨距离对调，而是把 [i .. minIdx - 1] 这一整段元素向右平移 1 格，再把最小值放进下标 i，就能保持稳定性。不过这么改之后，元素写入次数会从 O(n) 暴涨回 O(n²)，丧失了选择排序少写入的核心优势。

**Q: 为什么不能像冒泡排序一样给选择排序加上「本轮没交换就结束」的优化？**

在冒泡排序里，整轮零交换意味着每一对相邻元素都满足有序；而在选择排序里，第 i 轮没有交换只说明 arr[i] 刚好比后面都小，后面剩余元素彼此之间依然可能是完全乱序的（比如 [1, 2, 5, 6, 4] 的第 2 轮），提前退出会直接输出错误结果。

**Q: 选择排序和堆排序到底有什么关系？**

两者的主干思想完全一致，都是每一轮从未排序区间挑出一个极值锁定到边界。选择排序靠朴素线性遍历找极值，每次花 O(n)，总耗时 O(n²)；堆排序先原地建堆，每次取堆顶极值并下沉维护只花 O(log n)，从而把总耗时推进到 O(n log n) 且依然保持 O(1) 空间。

**Q: 双向选择排序能把时间复杂度降到 O(n log n) 吗？**

不能。双向选择排序每轮同时找到最小和最大值，外层循环轮数减半，常数因子大约优化了四分之一到三分之一，但总比较次数依然是 n² 量级，渐近时间复杂度仍然是 O(n²)。

**Q: 实际写代码时，选择排序有哪类场景比插入排序更有用？**

只有在数据规模非常小（比如几十条以内），同时每次写内存或移动对象的成本远远高于读取比较的场景（例如 EEPROM 闪存写次数受限、或者移动庞大结构体），选择排序把写次数限制在 O(n) 才更有价值。绝大多数内存小数组排序依然首选插入排序。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
