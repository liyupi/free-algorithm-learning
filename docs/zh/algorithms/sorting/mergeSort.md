# 归并排序 (Merge Sort)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

归并排序是分治算法思想的教科书级代表。它先把待排序数组一分为二不断拆分到只剩单个元素，再像拉拉链一样用双指针把两段有序子数组逐层合并成完整的有序序列。

它的最大优势是性能稳如泰山，不管输入是完全倒序、已经有序还是全重复数字，最好、平均和最坏时间复杂度统统锁定在 O(n log n)，而且严格保持相等元素的原有次序；主要代价是数组版本需要开辟 O(n) 的临时辅助空间。

在真实软件工程里，归并排序是无可替代的主力军，Python、Java 和 V8 引擎的对象排序（TimSort）、MySQL 和 Spark 处理百 GB 数据的外部磁盘排序，以及单链表排序和统计逆序对全都靠它撑场。记住「先一分为二、再双指针有序合并」这条画面直觉，你就能一眼看透它为什么永远不会出现性能塌方。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n log n)` | `O(n)` | `O(n log n)` |

![归并排序 Whiteboard Diagram](../../../../assets/whiteboard/mergeSort-zh.jpg)

## 从合并两摞排好序的试卷说起

鱼皮和同事刚分别改完两个班的模拟考卷，每人手里都抱着一摞已经按学号从小到大排好序的答卷，现在需要汇总成一份全年级总表。

谁也不会傻到把两摞卷子重新打散再从头排。两人只需要把两摞卷子并排摆在桌上，盯着各自最上面那张，哪张学号更小（或者相等时优先抽左边那摞）就抽出来放进总表，反复抽到两摞都空，一趟线性扫描就轻松汇总完毕。

归并排序（Merge Sort）就是把这套顺滑的「双指针有序合并」推到了极致。

那如果一开始拿到的是一整摞完全混乱的卷子怎么办？办法非常巧妙，先把整摞卷子从正中间对半拆开，左半摞和右半摞继续各自对半拆，一直拆到每一小摞只剩 `1` 张为止。只有 `1` 张卷子的时候，它天然就已经有序了！

接着反过来由底向上一层一层两两合并，就像刚才汇总两个班的试卷一样，把相邻的两小段有序数组合成更长的有序数组，一路合回顶层，整份数据就彻底排整齐了。

## 为什么不管什么数据都稳在 $O(n \log n)$

对比前面聊过的冒泡排序和插入排序动不动撞上 $O(n^2)$ 墙壁，归并排序把工作切得极其工整。合并总长度为 $m$ 的两段有序数组时，左右两个指针一路向前绝不回头，总共只做不到 $m$ 次比较和 $m$ 次写入，耗时严格 $O(m)$。

更关键的一点在于拆分规则。归并排序往下切分时**压根不看元素数值大小**，每回都雷打不动地从正中间 `mid = left + ((right - left) >> 1)` 对半切开。

**无论原数组是完全倒序、已经排好序还是全是一模一样的数字，归并排序的递归拆分树都绝不会歪斜，树高永远稳稳等于 $\lceil \log_2 n \rceil$。**

套用 [分治算法思想](https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的主定理算一笔总账，递归递推式是 $T(n) = 2T(n/2) + O(n)$。每一层所有子区间合起来正好处理全部 $n$ 个元素，乘以固定的 $\log_2 n$ 层深度，最好、平均和最坏时间复杂度统统被死死焊在 $O(n \log n)$！

## 手算拆分与双指针合并全过程

我们拿 4 个数字 `[6, 2, 8, 3]` 放慢动作走一遍。拆分阶段先把 `[6, 2, 8, 3]` 对半拆成 `[6, 2]` 和 `[8, 3]`，再拆成四个天然有序的单元素 `[6]`、`[2]`、`[8]`、`[3]`。

![双指针拉链式合并两段有序子数组并借 <= 守住稳定性](../../../../assets/whiteboard/mergeSort-two-pointer-merge-zh.jpg)

向上合并第一层会得到 `[2, 6]` 和 `[3, 8]`。紧接着看顶层最关键的一步合并，我们用指针 `i` 指着左半段 `[2, 6]`，用指针 `j` 指着右半段 `[3, 8]`，谁小就把谁抄进临时数组 `temp`。

| 合并步骤 | 左段当前 `left[i]` | 右段当前 `right[j]` | 比较判断与动作 | 临时数组 `temp` 状态 |
| --- | --- | --- | --- | --- |
| 第 1 步 | `2`（`i = 0`） | `3`（`j = 0`） | `2 <= 3`，取左边 `2`，`i` 右移到 `1` | `[2]` |
| 第 2 步 | `6`（`i = 1`） | `3`（`j = 0`） | `6 > 3`，取右边 `3`，`j` 右移到 `1` | `[2, 3]` |
| 第 3 步 | `6`（`i = 1`） | `8`（`j = 1`） | `6 <= 8`，取左边 `6`，左段取空 | `[2, 3, 6]` |
| 收尾步骤 | 左段已耗尽 | 剩余 `[8]` | 直接把右段剩余元素依次追加进末尾 | `[2, 3, 6, 8]` |

紧盯上面表格里第 1 步和第 3 步的判断符号，代码里必须写成 **`arr[i] <= arr[j]`**，千万不能手滑少写那个等号！

一旦左右两段碰上数值完全相等的元素，只有坚持先取左侧元素，原数组里原本靠前的那条记录才能稳稳排在前面。这一个字符之差，正是归并排序守住「稳定排序」身份的命门。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好 / 平均 / 最坏时间 | 严格 $O(n \log n)$ | 固定中点对半拆分，树高恒为 $\log_2 n$，每层 $O(n)$ 合并 |
| 额外空间复杂度 | 数组 $O(n)$ / 链表 $O(\log n)$ 或 $O(1)$ | 数组合并需要辅助缓冲，链表改指针无需拷贝数组 |
| 排序稳定性 | 稳定 | 合并时严格满足 `arr[i] <= arr[j]` 优先取左半段 |
| 外部磁盘 I/O 友好度 | 极佳 | 天然顺着磁盘连续顺序读写，无需随机跳转 |

## 归并排序统治的四个企业级战场

在实际后端、大数据与算法工程里，下面这四个重量级场景几乎是归并排序的绝对主场。

![4GB 内存借助磁盘切块与小根堆多路归并排序 100GB 大文件](../../../../assets/whiteboard/mergeSort-external-kway-zh.jpg)

第一个场景是**海量数据的外部磁盘排序（External Merge Sort）**。在 MySQL 的 `ORDER BY filesort`、Apache Spark Shuffle 以及 Hadoop MapReduce 里，经常要给 100GB 的日志或订单明细排序，而单台机器可用内存可能只有 4GB。系统会先把大文件切成 25 个 4GB 小块，依次读进内存排好序写成 25 个有序临时文件（顺串），然后用「多路归并 + 最小堆」每次只把每个文件的顶部一小块缓存在内存里，边比对边顺序写出最终的 100GB 有序大文件，把机械硬盘和 SSD 的顺序吞吐压榨到极致。

第二个场景是**现代语言标准库的稳定对象排序主力（TimSort）**。在业务系统里，多字段稳定排序极其常见。比如鱼皮在「面试鸭」题库列表里，后端先把题目按更新时间排好，接着用户点击「按热度排序」，热度相同的题目必须依然维持更新时间先后顺序。为了守住稳定性，Python 的 `list.sort()`、Java 的 `Arrays.sort(Object[])` 以及 Chrome V8 的 `Array.prototype.sort()` 底层全部采用归并排序与 [插入排序](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 融合的 TimSort。

第三个场景是**单链表排序的最优解（LeetCode 148）**。[单向链表](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 没法按下标 $O(1)$ 随机跳转，拿快排去写极其别扭；归并排序只需用快慢指针找到链表中点把链表断开，分别排好后直接复用 [合并两个有序链表](https://algo.codefather.cn/problems/21-merge-two-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 改指针串联，不仅稳稳达到 $O(n \log n)$，连 $O(n)$ 的辅助数组都省掉了（用自底向上迭代归并链表，额外空间更是严格 $O(1)$！）。

第四个场景是**分治统计逆序对与推荐榜单相关性评估**。回头看上面手算合并 `[2, 6]` 和 `[3, 8]` 的第 2 步，一旦发现左边 `6` 严格大于右边 `3`，由于左半段本身已经升序排好，从当前 `i` 一直到左半段末尾 `mid` 的所有元素全都会大于右边这个 `3`！只要在这一行顺手累加 `mid - i + 1`，原本需要 $O(n^2)$ 两两枚举的逆序对计数问题立刻提速到 $O(n \log n)$，这在推荐系统里常用来计算两个排序榜单的 Kendall Tau 相似度。

## 归并排序和快速排序到底怎么选

面试里被问得最勤的一对「孪生兄弟」就是归并排序和 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，它们平均时间复杂度都是 $O(n \log n)$，真实工程选型却泾渭分明。

如果你在内存里排的是纯数字数组（如 `int[]`），不需要管相等元素的原始顺序，优先选快速排序，因为它原地操作不用额外开 $O(n)$ 缓冲数组，而且顺序扫描 CPU 缓存命中率更高，实战速度常常比归并排序快出一截。

反过来，只要需求里出现「对象多字段稳定排序」「单链表排序」「数据大到内存装不下需要外部磁盘排序」或者「绝不能容忍极端输入触发 $O(n^2)$ 延迟毛刺」这四个信号之一，果断选归并排序准没错。更细致的对比表格与面试话术可以直接精读站内的 [快速排序 vs 归并排序深度对比](https://algo.codefather.cn/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现自顶向下递归版与自底向上迭代版

写归并排序时，很多新手教材喜欢在每次递归里调用 `arr.slice(0, mid)` 和 `arr.slice(mid)` 不断新建小数组。这样写虽然好看，却会在递归过程中疯狂分配和回收大量碎片内存，拖垮真实性能。

![自底向上迭代归并按宽度 1、2、4 倍增合并并保护奇数尾段](../../../../assets/whiteboard/mergeSort-bottom-up-zh.jpg)

工业级写法会提前一次性申请好**唯一一块共享辅助数组 `temp`**，全程反复复用。下面我们先写出这份零碎片分配的自顶向下递归版，再进阶到完全不用递归栈的自底向上迭代版。

### 1、自顶向下递归归并排序（单缓冲复用 + 稳定性校验）

写递归版时注意两个工程小优化。第一，中点用 `left + ((right - left) >> 1)` 防止超大下标相加溢出；第二，合并前先瞄一眼 `if (arr[mid] <= arr[mid + 1]) return`，如果左段最大值已经小于等于右段最小值，说明整段本来就有序，直接跳过本次合并！

#### 💻 自顶向下递归归并排序（单缓冲复用 + 早停优化）

<details open>
<summary><b>Python</b></summary>

```python
def merge_sort_top_down(arr: list[int]) -> list[int]:
    n = len(arr)
    if n <= 1:
        return arr
    temp = [0] * n

    def merge(left: int, mid: int, right: int) -> None:
        i, j, k = left, mid + 1, left
        while i <= mid and j <= right:
            if arr[i] <= arr[j]:
                temp[k] = arr[i]
                i += 1
            else:
                temp[k] = arr[j]
                j += 1
            k += 1
        while i <= mid:
            temp[k] = arr[i]
            i += 1
            k += 1
        while j <= right:
            temp[k] = arr[j]
            j += 1
            k += 1
        arr[left : right + 1] = temp[left : right + 1]

    def sort(left: int, right: int) -> None:
        if left >= right:
            return
        mid = left + (right - left) // 2
        sort(left, mid)
        sort(mid + 1, right)
        if arr[mid] <= arr[mid + 1]:
            return
        merge(left, mid, right)

    sort(0, n - 1)
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function mergeSortTopDown(arr) {
  const n = arr.length;
  if (n <= 1) return arr;
  // 提前一次性申请唯一辅助数组，避免递归中反复 slice 分配内存
  const temp = new Array(n);

  function sort(left, right) {
    if (left >= right) return;
    const mid = left + ((right - left) >> 1);
    sort(left, mid);
    sort(mid + 1, right);
    // 若左段最大值已小于等于右段最小值，说明已整体有序，直接跳过合并
    if (arr[mid] <= arr[mid + 1]) return;
    merge(left, mid, right);
  }

  function merge(left, mid, right) {
    let i = left;
    let j = mid + 1;
    let k = left;
    while (i <= mid && j <= right) {
      // 严格使用 <= 优先取左半段，守住稳定排序特性
      if (arr[i] <= arr[j]) {
        temp[k++] = arr[i++];
      } else {
        temp[k++] = arr[j++];
      }
    }
    while (i <= mid) temp[k++] = arr[i++];
    while (j <= right) temp[k++] = arr[j++];
    for (let idx = left; idx <= right; idx++) {
      arr[idx] = temp[idx];
    }
  }

  sort(0, n - 1);
  return arr;
}

// 稳定性校验
function mergeSortObjects(items) {
  if (items.length <= 1) return items;
  const temp = new Array(items.length);
  function sort(left, right) {
    if (left >= right) return;
    const mid = left + ((right - left) >> 1);
    sort(left, mid);
    sort(mid + 1, right);
    let i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
      if (items[i].val <= items[j].val) temp[k++] = items[i++];
      else temp[k++] = items[j++];
    }
    while (i <= mid) temp[k++] = items[i++];
    while (j <= right) temp[k++] = items[j++];
    for (let idx = left; idx <= right; idx++) items[idx] = temp[idx];
  }
  sort(0, items.length - 1);
  return items;
}

const sample = [38, 27, 43, 3, 9, 82, 10];
const sorted = mergeSortTopDown(sample.slice());
const tagged = mergeSortObjects([
  { val: 3, tag: "a" },
  { val: 1, tag: "x" },
  { val: 3, tag: "b" },
  { val: 2, tag: "y" },
]);

console.log("归并排序结果:", JSON.stringify(sorted));
console.log("稳定性验证:", tagged.map((x) => x.val + x.tag).join(", "));

const ok =
  JSON.stringify(sorted) === "[3,9,10,27,38,43,82]" &&
  JSON.stringify(mergeSortTopDown([])) === "[]" &&
  JSON.stringify(mergeSortTopDown([5])) === "[5]" &&
  tagged[2].tag === "a" &&
  tagged[3].tag === "b";
console.log(ok ? "✅ 自顶向下归并排序与稳定性自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function mergeSortTopDown(arr: number[]): number[] {
  const n = arr.length;
  if (n <= 1) return arr;
  const temp = new Array<number>(n);

  function merge(left: number, mid: number, right: number): void {
    let i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
      if (arr[i] <= arr[j]) temp[k++] = arr[i++];
      else temp[k++] = arr[j++];
    }
    while (i <= mid) temp[k++] = arr[i++];
    while (j <= right) temp[k++] = arr[j++];
    for (let idx = left; idx <= right; idx++) arr[idx] = temp[idx];
  }

  function sort(left: number, right: number): void {
    if (left >= right) return;
    const mid = left + ((right - left) >> 1);
    sort(left, mid);
    sort(mid + 1, right);
    if (arr[mid] <= arr[mid + 1]) return;
    merge(left, mid, right);
  }

  sort(0, n - 1);
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MergeSortTopDown {
    public static void sort(int[] arr) {
        if (arr.length <= 1) return;
        int[] temp = new int[arr.length];
        sortRange(arr, temp, 0, arr.length - 1);
    }

    private static void sortRange(int[] arr, int[] temp, int left, int right) {
        if (left >= right) return;
        int mid = left + ((right - left) >>> 1);
        sortRange(arr, temp, left, mid);
        sortRange(arr, temp, mid + 1, right);
        if (arr[mid] <= arr[mid + 1]) return;

        int i = left, j = mid + 1, k = left;
        while (i <= mid && j <= right) {
            temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
        }
        while (i <= mid) temp[k++] = arr[i++];
        while (j <= right) temp[k++] = arr[j++];
        System.arraycopy(temp, left, arr, left, right - left + 1);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

static void mergeRange(std::vector<int>& arr, std::vector<int>& temp, int left, int mid, int right) {
    int i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
        temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
    }
    while (i <= mid) temp[k++] = arr[i++];
    while (j <= right) temp[k++] = arr[j++];
    for (int idx = left; idx <= right; ++idx) arr[idx] = temp[idx];
}

static void sortRange(std::vector<int>& arr, std::vector<int>& temp, int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    sortRange(arr, temp, left, mid);
    sortRange(arr, temp, mid + 1, right);
    if (arr[mid] <= arr[mid + 1]) return;
    mergeRange(arr, temp, left, mid, right);
}

void mergeSortTopDown(std::vector<int>& arr) {
    if (arr.size() <= 1) return;
    std::vector<int> temp(arr.size());
    sortRange(arr, temp, 0, static_cast<int>(arr.size()) - 1);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func MergeSortTopDown(arr []int) {
	if len(arr) <= 1 {
		return
	}
	temp := make([]int, len(arr))
	var sortRange func(left, right int)
	sortRange = func(left, right int) {
		if left >= right {
			return
		}
		mid := left + (right-left)/2
		sortRange(left, mid)
		sortRange(mid+1, right)
		if arr[mid] <= arr[mid+1] {
			return
		}
		i, j, k := left, mid+1, left
		for i <= mid && j <= right {
			if arr[i] <= arr[j] {
				temp[k] = arr[i]
				i++
			} else {
				temp[k] = arr[j]
				j++
			}
			k++
		}
		for i <= mid {
			temp[k] = arr[i]
			i++
			k++
		}
		for j <= right {
			temp[k] = arr[j]
			j++
			k++
		}
		copy(arr[left:right+1], temp[left:right+1])
	}
	sortRange(0, len(arr)-1)
}
```

</details>


运行代码可以看到，面对已经排好序的数组，加上那行早停检查后合并拷贝次数直接归零，同时稳定性标签 `3a, 3b` 也完美保留。

### 2、自底向上迭代归并排序（零递归栈，TimSort 雏形）

如果输入规模极大、担心递归调用栈开销，或者要对接外部磁盘多路归并，我们完全可以把递归彻底拿掉，改成**自底向上迭代归并**。

思路特别直白，一开始把每个单独元素看成长度为 `width = 1` 的有序小段，两两合并成长度为 `2` 的有序段；下一轮把 `width` 翻倍成 `2`，两两合并成 `4`；接着 `4 -> 8 -> 16`，直到 `width >= n` 整份数组就彻底有序了！写内层合并区间时务必用 `Math.min` 兜住末尾不足一整块的右边界，防止越界。

#### 💻 自底向上迭代归并排序（零递归栈）

<details open>
<summary><b>Python</b></summary>

```python
def merge_sort_bottom_up(arr: list[int]) -> list[int]:
    n = len(arr)
    if n <= 1:
        return arr
    temp = [0] * n
    width = 1
    while width < n:
        for left in range(0, n - width, 2 * width):
            mid = left + width - 1
            right = min(left + 2 * width - 1, n - 1)
            if arr[mid] <= arr[mid + 1]:
                continue
            i, j, k = left, mid + 1, left
            while i <= mid and j <= right:
                if arr[i] <= arr[j]:
                    temp[k] = arr[i]
                    i += 1
                else:
                    temp[k] = arr[j]
                    j += 1
                k += 1
            while i <= mid:
                temp[k] = arr[i]
                i += 1
                k += 1
            while j <= right:
                temp[k] = arr[j]
                j += 1
                k += 1
            arr[left : right + 1] = temp[left : right + 1]
        width *= 2
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function mergeSortBottomUp(arr) {
  const n = arr.length;
  if (n <= 1) return arr;
  const temp = new Array(n);

  // 子段宽度按 1, 2, 4, 8... 倍增，逐层两两合并
  for (let width = 1; width < n; width *= 2) {
    for (let left = 0; left < n - width; left += 2 * width) {
      const mid = left + width - 1;
      const right = Math.min(left + 2 * width - 1, n - 1);
      if (arr[mid] <= arr[mid + 1]) continue;

      let i = left;
      let j = mid + 1;
      let k = left;
      while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) temp[k++] = arr[i++];
        else temp[k++] = arr[j++];
      }
      while (i <= mid) temp[k++] = arr[i++];
      while (j <= right) temp[k++] = arr[j++];
      for (let idx = left; idx <= right; idx++) arr[idx] = temp[idx];
    }
  }
  return arr;
}

// 专门测试非 2 次幂长度（7 个与 9 个元素）及全重复数组
const odd7 = [9, 4, 7, 1, 8, 2, 5];
const dup9 = [5, 2, 5, 1, 5, 2, 1, 3, 5];
const r1 = mergeSortBottomUp(odd7.slice());
const r2 = mergeSortBottomUp(dup9.slice());

console.log("7 元素迭代归并:", JSON.stringify(r1));
console.log("9 元素重复迭代归并:", JSON.stringify(r2));

const ok =
  JSON.stringify(r1) === "[1,2,4,5,7,8,9]" &&
  JSON.stringify(r2) === "[1,1,2,2,3,5,5,5,5]";
console.log(ok ? "✅ 自底向上迭代归并排序自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function mergeSortBottomUp(arr: number[]): number[] {
  const n = arr.length;
  if (n <= 1) return arr;
  const temp = new Array<number>(n);

  for (let width = 1; width < n; width *= 2) {
    for (let left = 0; left < n - width; left += 2 * width) {
      const mid = left + width - 1;
      const right = Math.min(left + 2 * width - 1, n - 1);
      if (arr[mid] <= arr[mid + 1]) continue;

      let i = left, j = mid + 1, k = left;
      while (i <= mid && j <= right) {
        temp[k++] = arr[i] <= arr[j] ? arr[i++] : arr[j++];
      }
      while (i <= mid) temp[k++] = arr[i++];
      while (j <= right) temp[k++] = arr[j++];
      for (let idx = left; idx <= right; idx++) arr[idx] = temp[idx];
    }
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MergeSortBottomUp {
    public static void sort(int[] arr) {
        int n = arr.length;
        if (n <= 1) return;
        int[] temp = new int[n];
        for (int width = 1; width < n; width *= 2) {
            for (int left = 0; left < n - width; left += 2 * width) {
                int mid = left + width - 1;
                int right = Math.min(left + 2 * width - 1, n - 1);
                if (arr[mid] <= arr[mid + 1]) continue;

                int i = left, j = mid + 1, k = left;
                while (i <= mid && j <= right) {
                    temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
                }
                while (i <= mid) temp[k++] = arr[i++];
                while (j <= right) temp[k++] = arr[j++];
                System.arraycopy(temp, left, arr, left, right - left + 1);
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

void mergeSortBottomUp(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    if (n <= 1) return;
    std::vector<int> temp(n);
    for (int width = 1; width < n; width *= 2) {
        for (int left = 0; left < n - width; left += 2 * width) {
            int mid = left + width - 1;
            int right = std::min(left + 2 * width - 1, n - 1);
            if (arr[mid] <= arr[mid + 1]) continue;

            int i = left, j = mid + 1, k = left;
            while (i <= mid && j <= right) {
                temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
            }
            while (i <= mid) temp[k++] = arr[i++];
            while (j <= right) temp[k++] = arr[j++];
            for (int idx = left; idx <= right; ++idx) arr[idx] = temp[idx];
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func MergeSortBottomUp(arr []int) {
	n := len(arr)
	if n <= 1 {
		return
	}
	temp := make([]int, n)
	for width := 1; width < n; width *= 2 {
		for left := 0; left < n-width; left += 2 * width {
			mid := left + width - 1
			right := left + 2*width - 1
			if right >= n {
				right = n - 1
			}
			if arr[mid] <= arr[mid+1] {
				continue
			}
			i, j, k := left, mid+1, left
			for i <= mid && j <= right {
				if arr[i] <= arr[j] {
					temp[k] = arr[i]
					i++
				} else {
					temp[k] = arr[j]
					j++
				}
				k++
			}
			for i <= mid {
				temp[k] = arr[i]
				i++
				k++
			}
			for j <= right {
				temp[k] = arr[j]
				j++
				k++
			}
			copy(arr[left:right+1], temp[left:right+1])
		}
	}
}
```

</details>


你可以点击运行观察奇数长度数组（如长度 7）每一轮 `width = 1, 2, 4` 的边界如何严丝合缝地被处理干净。

## 归并家族的四大高频变种

吃透基础与迭代归并之后，你会发现大厂面试和生产架构里到处都是它的变种身影。

![归并过程中发现左元素大于右元素时一步累加 mid - i + 1 个逆序对](../../../../assets/whiteboard/mergeSort-inversion-count-zh.jpg)

第一种是**自然归并排序与 TimSort**。普通自底向上归并硬把数组按 `width = 1` 拆开，而 TimSort 先扫描一遍找出数据里本来就升序或降序的天然有序段（Run），短段用 [插入排序](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 补齐，长段直接保留，再用带「飞奔模式（Galloping）」的归并高效合并。

第二种是**多路归并（K-Way Merge）**。把两路合并推广成同时合并 $K$ 条有序序列，每次用 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 在 $O(\log K)$ 内挑出当前最小值，这正是外部磁盘大排序与面试难题 [合并 K 个升序链表](https://algo.codefather.cn/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的核心引擎。

第三种是**归并统计逆序对与翻转对**（对应 LeetCode 315、493），把计数顺手埋在合并循环的 `else` 分支里，零额外框架成本拿下 $O(n \log n)$。

第四种是**单链表自底向上归并**（对应 [排序链表](https://algo.codefather.cn/problems/148-sort-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)），仅用 $O(1)$ 额外空间和 $O(n \log n)$ 时间就能给百万级单链表排完序。

## 学完归并排序后推荐继续学什么

把稳如泰山的归并排序装进脑子之后，建议马上沿着下面三条路线继续纵深突破。

第一步立刻精读 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [快速排序 vs 归并排序深度对比](https://algo.codefather.cn/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把两大 $O(n \log n)$ 分治王者彻底打通对比。

第二步回过头补全 [分治算法思想](https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，顺便学会用主定理三秒心算分治递归复杂度。

第三步直接去站内连刷三道含金量极高的归并真题，先用 [合并两个有序链表](https://algo.codefather.cn/problems/21-merge-two-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 热身双指针拉链手感，再拿下大厂高频题 [排序链表](https://algo.codefather.cn/problems/148-sort-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和进阶难题 [合并 K 个升序链表](https://algo.codefather.cn/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 配套 LeetCode 真题

- [#912 排序数组](https://leetcode.cn/problems/sort-an-array/) (Medium)
- [#148 排序链表](https://leetcode.cn/problems/sort-list/) (Medium)
- [#23 合并 K 个升序链表](https://leetcode.cn/problems/merge-k-sorted-lists/) (Hard)
- [#315 计算右侧小于当前元素的个数](https://leetcode.cn/problems/count-of-smaller-numbers-after-self/) (Hard)

## 常见问题 (FAQ)

**Q: 既然归并排序最坏也是 O(n log n) 还稳定，为什么 C++ std::sort 和 Go slices.Sort 还是以快速排序为主？**

原因有两个。一方面归并排序在数组上必须申请额外的 O(n) 临时空间，每次合并还要把数据在原数组和缓冲区之间来回搬运；另一方面快速排序原地分区且顺序扫描同一块内存，CPU 缓存命中率更高、常数因子更小。所以在不需要稳定性的通用数组排序场景，工程库优先用快排系（Introsort / pdqsort），而在需要稳定排序的场景（如 std::stable_sort、Java 对象排序、Python list.sort）则果断用归并系（TimSort）。

**Q: 归并排序的空间复杂度到底怎么算，是 O(n) 还是 O(n + log n)？**

对数组执行自顶向下递归归并时，共享辅助数组占 O(n)，递归调用栈占 O(log n)，两者相加按大 O 渐近表示简化为 O(n)。如果改成自底向上迭代归并，消除了递归栈但仍需 O(n) 缓冲数组。如果排序对象换成单链表，自顶向下递归占 O(log n) 栈空间，自底向上迭代链表归并则能做到严格 O(1) 额外空间。

**Q: 归并排序怎么用来把「求逆序对数量」从 O(n²) 优化到 O(n log n)？**

在合并左右两段已经各自升序排好的子数组 [left..mid] 和 [mid+1..right] 时，一旦发现 arr[i] > arr[j]，因为左段从 i 到 mid 全都大于等于 arr[i]，所以这 mid - i + 1 个元素全部大于 arr[j]，一次性把 mid - i + 1 累加到逆序对总数里即可。整个统计顺手搭在归并排序里，总时间就是 O(n log n)。

**Q: 外部排序（External Sort）是怎么用归并排序处理超过内存大小的文件的？**

分两阶段运行。第一阶段（切块内排）把大文件按可用内存上限切成若干顺串，每块读进内存用快排或归并排好写回磁盘临时文件；第二阶段（K 路归并）为每个有序临时文件开一块小型输入缓存，用容量为 K 的小根堆每次挑出全局最小值写进输出缓存，流式写出最终有序大文件。

**Q: Python 和 Java 里的 TimSort 和教科书里的归并排序有什么区别？**

现实世界的数据很少完全随机，往往自带大片局部升序或降序片段。TimSort 不像标准归并那样机械切到长度为 1，而是先扫描提取天然有序段（遇到严格降序直接翻转成升序），把过短的段用二分插入排序补足到 32 到 64 长度，再用带栈平衡策略和二分飞奔模式（Galloping）的归并合并，对真实业务数据甚至能逼近 O(n)。

**Q: 自顶向下递归归并和自底向上迭代归并，面试手写推荐哪一种？**

常规数组归并排序面试推荐优先写「单缓冲复用的自顶向下递归版」，逻辑最清晰、边界不容易出错，顺手提一句提前分配 temp 数组避免反复 slice 就能加分；如果面试官进一步追问「链表排序怎么做严格 O(1) 空间」或「如何彻底避免递归栈」，再切出「自底向上迭代归并」会非常惊艳。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
