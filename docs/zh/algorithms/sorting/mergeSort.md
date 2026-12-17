# 归并排序 (Merge Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

归并排序（Merge Sort）是把数组一分为二各自排好再双指针合并，严格保证最坏 O(n log n) 且稳定，链表排序首选。时间复杂度为 O(n log n)，空间复杂度为 O(n)，属于稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n log n)` | `O(n)` | `O(n log n)` |

![归并排序 Whiteboard Diagram](../../../../assets/whiteboard/mergeSort-zh.jpg)

## 从两摞排好序的试卷说起

假设两位老师刚刚分别改完一班和二班的试卷，每人手里都抱着一摞已经按学号从小到大排好的答卷，现在教务处需要把它们汇总成一份全年级有序总表。他们绝对不会把两摞试卷重新打乱再排，而是只需要把两摞卷子并排放在桌上，各自盯着最上面那张：哪张学号小，就把哪张抽出来放进总表，如此反复直到两摞全部抽空。

归并排序（Merge Sort）的核心顿悟，就是把这套轻松的「双指针有序合并」推到极致。如果一开始给你的是一整摞完全混乱的试卷怎么办？简单得很，我们不断把试卷从正中间对半拆开，拆到每一小摞只剩 `1` 张为止。只有 `1` 张试卷的时候，它天然就是有序的！接着我们反过来一层一层地两两合并，就像两位老师汇总答卷那样，每次把两小段有序序列合成为一段更长的有序序列，最后回到顶层时整份数组就彻底有序了。

## 为什么它的时间复杂度永远稳在 $O(n \log n)$？

相比朴素的插入排序或冒泡排序需要逐对比较耗费 $O(n^2)$，归并排序把工作切分得极其规整。合并两段总长度为 $m$ 的有序数组时，左右两个读取指针各自只往前走、绝不回头，总共只需要 $O(m)$ 次比较就能合并完成。

更重要的是，归并排序拆分数组时从来不看元素数值大小，每次都铁板钉钉地从正中间对半切开。这意味着无论原始数组是完全倒序、已经有序还是全是一模一样的数字，递归拆分树都绝对不会倾斜，树高稳稳等于 $\log_2 n$。每一层所有小段合并起来正好处理 $n$ 个元素，所以归并排序在最好、平均和最坏三种情况下，时间复杂度全部严格等于 $O(n \log n)$。

## 慢动作手算 `[6, 2, 8, 3]` 的拆分与合并

我们拿一个只有 4 个元素的小数组 `[6, 2, 8, 3]` 把完整过程放慢来看。在拆分阶段，`[6, 2, 8, 3]` 先对半拆成 `[6, 2]` 和 `[8, 3]`，再进一步拆成四个长度为 `1` 的天然有序段 `[6]`、`[2]`、`[8]`、`[3]`。

接下来进入合并阶段：先合并 `[6]` 与 `[2]` 得到 `[2, 6]`，同时合并 `[8]` 与 `[3]` 得到 `[3, 8]`。最后一步是最有代表性的合并，我们用指针 `i` 指向左半段 `[2, 6]`，用指针 `j` 指向右半段 `[3, 8]`，逐轮比较谁更小就放进结果数组：

| 合并步骤 | 左段当前 `left[i]` | 右段当前 `right[j]` | 比较结果与动作 | 已合并结果 `res` |
| --- | --- | --- | --- | --- |
| 第 1 步 | `2`（`i = 0`） | `3`（`j = 0`） | `2 <= 3`，取左边 `2`，`i` 移到 `1` | `[2]` |
| 第 2 步 | `6`（`i = 1`） | `3`（`j = 0`） | `6 > 3`，取右边 `3`，`j` 移到 `1` | `[2, 3]` |
| 第 3 步 | `6`（`i = 1`） | `8`（`j = 1`） | `6 <= 8`，取左边 `6`，`i` 移到 `2`（左段空） | `[2, 3, 6]` |
| 收尾步骤 | 左段已取完 | 剩余 `[8]` | 直接把右段剩余元素全部追加到末尾 | `[2, 3, 6, 8]` |

## 工程实战与面试里的三个关键细节

写归并排序时，有一个只有单个字符差别却极其致命的细节：合并判断条件必须写成 `left[i] <= right[j]`，而不能写成 `left[i] < right[j]`。因为只有当左右元素相等时坚持优先取出左边的元素，相同数值在原数组里的先后次序才会被原封不动地保留下来。正是这个等号，成就了归并排序「天然稳定排序」的美誉。

在实际工程与系统设计中，归并排序还有两块别的排序算法难以替代的主场。第一块主场是**链表排序**（例如 LeetCode 148）：链表不支持按下标随机跳转，写快速排序非常别扭，而归并排序只需要用快慢指针找到链表中点并断开，再复用「合并两个有序链表」就能在 $O(n \log n)$ 时间内搞定，且不需要额外申请数组空间。第二块主场是**海量数据的外部排序**：假如你需要排序一份 100GB 的服务器日志，而机器内存只有 4GB，你只能把日志切成几十个能塞进内存的小文件分别排序写回磁盘，最后像刚才合并试卷一样，用多路归并逐行输出最终有序文件。

最后送你一个高频面试隐藏技巧：**利用归并排序求逆序对数量**。回看刚才 `[2, 6]` 与 `[3, 8]` 合并的第 2 步：当我们发现左边的 `6` 大于右边的 `3` 时，因为左边数组本身已经是从小到大排好序的，所以从当前位置 `i` 一直到左半段末尾的所有元素，全部都严格大于 `right[j]`！只要在这一刻顺手把 `mid - i + 1` 累加进计数器，原本需要 $O(n^2)$ 暴力两两比对的逆序对统计问题（例如 LeetCode 315），立刻就降维成了 $O(n \log n)$。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def merge_sort(arr: list[int]) -> list[int]:
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    res, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            res.append(left[i]); i += 1
        else:
            res.append(right[j]); j += 1
    res.extend(left[i:])
    res.extend(right[j:])
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = arr.length >> 1;
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const res = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) res.push(left[i++]);
    else res.push(right[j++]);
  }
  while (i < left.length) res.push(left[i++]);
  while (j < right.length) res.push(right[j++]);
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function mergeSort(arr: number[]): number[] {
  if (arr.length <= 1) return arr;
  const mid = arr.length >> 1;
  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
}

function merge(left: number[], right: number[]): number[] {
  const res: number[] = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    res.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return res.concat(left.slice(i), right.slice(j));
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MergeSort {
    public static void sort(int[] arr) {
        int[] buf = new int[arr.length];
        dfs(arr, buf, 0, arr.length - 1);
    }
    private static void dfs(int[] a, int[] buf, int l, int r) {
        if (l >= r) return;
        int mid = l + ((r - l) >> 1);
        dfs(a, buf, l, mid);
        dfs(a, buf, mid + 1, r);
        int i = l, j = mid + 1, k = l;
        while (i <= mid && j <= r) buf[k++] = a[i] <= a[j] ? a[i++] : a[j++];
        while (i <= mid) buf[k++] = a[i++];
        while (j <= r) buf[k++] = a[j++];
        System.arraycopy(buf, l, a, l, r - l + 1);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

void mergeSort(std::vector<int>& a, std::vector<int>& buf, int l, int r) {
    if (l >= r) return;
    int mid = l + ((r - l) >> 1);
    mergeSort(a, buf, l, mid);
    mergeSort(a, buf, mid + 1, r);
    int i = l, j = mid + 1, k = l;
    while (i <= mid && j <= r) buf[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= mid) buf[k++] = a[i++];
    while (j <= r) buf[k++] = a[j++];
    for (int t = l; t <= r; ++t) a[t] = buf[t];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func MergeSort(arr []int) []int {
	if len(arr) <= 1 {
		return arr
	}
	mid := len(arr) / 2
	left := MergeSort(arr[:mid])
	right := MergeSort(arr[mid:])
	res := make([]int, 0, len(arr))
	i, j := 0, 0
	for i < len(left) && j < len(right) {
		if left[i] <= right[j] {
			res = append(res, left[i]); i++
		} else {
			res = append(res, right[j]); j++
		}
	}
	res = append(res, left[i:]...)
	res = append(res, right[j:]...)
	return res
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdlib.h>

static void merge(int a[], int buf[], int l, int mid, int r) {
    int i = l, j = mid + 1, k = l;
    while (i <= mid && j <= r) buf[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= mid) buf[k++] = a[i++];
    while (j <= r) buf[k++] = a[j++];
    for (int t = l; t <= r; t++) a[t] = buf[t];
}

void mergeSortRec(int a[], int buf[], int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSortRec(a, buf, l, mid);
    mergeSortRec(a, buf, mid + 1, r);
    merge(a, buf, l, mid, r);
}
```

</details>

## 配套 LeetCode 真题

- [#148 排序链表](https://leetcode.cn/problems/sort-list/) (Medium)
- [#912 排序数组](https://leetcode.cn/problems/sort-an-array/) (Medium)
- [#315 计算右侧小于当前元素的个数](https://leetcode.cn/problems/count-of-smaller-numbers-after-self/) (Hard)

## 常见问题 (FAQ)

**Q: 为什么归并排序不管遇到什么数据都能严格保证 O(n log n)，绝不会退化？**

因为归并排序的拆分位置只取决于数组长度中点，而不依赖元素数值本身。无论数据原本正序、逆序还是全部相等，拆分树永远严格对半平衡，层数固定为 log₂ n，每层合并所有子数组的总比较次数都不超过 n，因此最坏和最好情况都是 O(n log n)。

**Q: 归并排序合并时写 left[i] <= right[j] 和写 left[i] < right[j] 有什么区别？**

只差一个等号，却直接决定了算法是否稳定。写成 <= 时，遇到数值相等的两个元素会优先取出原本就在左半段的元素，相对次序完好保留；一旦漏掉等号写成 <，右半段的相同值反而会被先放进结果，排序就悄悄变成不稳定的了。

**Q: 为什么排序链表（如 LeetCode 148）首选归并排序而不是快速排序？**

链表不能像数组那样 O(1) 随机访问下标，快速排序的随机基准与双向交换都很不顺手；而归并排序只需要用快慢指针顺着链表找到中点断开，再合并两条有序链表，全程只需改写节点 next 指针，不仅稳定保证 O(n log n) 时间，连辅助数组也不需要，空间复杂度还能降到 O(log n)（自底向上迭代版甚至能做到 O(1) 空间）。

**Q: 怎么用归并排序在 O(n log n) 时间内统计数组里的逆序对？**

合并左右两个已排序子数组时，如果发现 left[i] > right[j]，由于左半段从 i 到 mid 都是升序排列的，这意味着左半段剩下的 mid - i + 1 个元素全都大于 right[j]，一次性就能与 right[j] 构成 mid - i + 1 个逆序对。只需把这笔账累加起来，就能在顺带排好序的同时得出逆序对总数。

**Q: 如果内存只有 4GB，怎么给硬盘上 100GB 的大文件排序？**

工程上使用基于归并思想的「外部多路归并排序」。先把 100GB 文件切分成约 30 份各 3GB 左右的块，逐块读入内存用快速排序或 TimSort 排好序后写回临时文件；接着为这 30 个有序临时文件各开一小块读缓冲区，配合一个大小为 30 的小根堆不断取出全局最小值写入最终输出文件即可。

**Q: Python 和 Java 的内置排序 TimSort 和归并排序是什么关系？**

TimSort 本质上是针对真实业务数据深度优化的归并排序。真实数据里往往已经夹杂着许多局部有序的连续片段（称为 Run），TimSort 会先用插入排序把很短的片段补齐成一定长度的有序块，再利用栈规则巧妙地按归并排序方式合并它们，在保持稳定性和 O(n log n) 最坏下限的同时，遇到近乎有序的数据能达到惊人的 O(n) 速度。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
