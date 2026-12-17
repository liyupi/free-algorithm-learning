# 归并排序 (Merge Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

归并排序（Merge Sort）是把数组一分为二各自排好再双指针合并，严格保证最坏 O(n log n) 且稳定，链表排序首选。时间复杂度为 O(n log n)，空间复杂度为 O(n)，属于稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n log n)` | `O(n)` | `O(n log n)` |

![归并排序 Whiteboard Diagram](../../../../assets/whiteboard/mergeSort-zh.jpg)

## 一句话听懂归并排序

把一副乱牌对半撕开、再对半撕开，直到每份只剩 1 张牌（1 张牌天然有序）。然后两两拿出来，每次挑两摞最顶上更小的那张放进新牌堆，合并回去就全有序了。

归并排序（Merge Sort）靠的就是「先彻底拆散，再有序合并」。

## 归并排序的三大杀手锏

1. **铁打的 $O(n \log n)$**：不管是正序、逆序还是全重复，拆分永远严格对半，树高稳稳是 $\log_2 n$，绝不会退化。
2. **天然稳定排序**：合并时只要左边元素 $\le$ 右边元素就先放左边，相等元素的原始先后顺序丝毫不乱。
3. **链表排序与外部排序之王**：链表不能随机访问下标，快排不好写，而归并只需要快慢指针找中点 + 合并两个有序链表，空间复杂度还能降到 $O(\log n)$。超大文件（比如 100GB 日志）内存装不下，也只能切块后做「多路归并」。

## 面试加分隐藏技能：求逆序对

合并两个有序子数组时，如果左边当前数 `L[i]` 比右边当前数 `R[j]` 大，那么 `L[i]` 后面的所有左边元素也都比 `R[j]` 大！一步就能累加 `mid - i + 1` 个逆序对。这是 LeetCode 逆序对与「计算右侧小于当前元素的个数」的标准满分套路。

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

**Q: 归并排序 的时间和空间复杂度分别是多少？**

归并排序 的核心时间复杂度为 O(n log n)，空间复杂度为 O(n)。在最坏输入下时间可能达到 O(n log n)。

**Q: 零基础怎么最快掌握 归并排序？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 归并排序？**

把数组一分为二各自排好再双指针合并，严格保证最坏 O(n log n) 且稳定，链表排序首选。 遇到 归并排序、Merge Sort、mergeSort 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 归并排序 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
