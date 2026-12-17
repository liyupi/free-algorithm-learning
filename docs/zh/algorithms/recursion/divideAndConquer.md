# 分治算法思想 (Divide and Conquer)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

分治算法思想（Divide and Conquer）是分解 → 独立求解 → 合并结果，用主定理（Master Theorem）一眼估算分治算法复杂度。时间复杂度为 O(n log n)，空间复杂度为 O(log n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(n log n)` | `O(log n)` | `O(n log n)` |

## 一句话建立直觉

**分治算法思想**属于「递归与分治」核心板块。用最通俗的话来说：分解 → 独立求解 → 合并结果，用主定理（Master Theorem）一眼估算分治算法复杂度。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **分治算法思想** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(log n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「分治算法思想、Divide and Conquer、divideAndConquer、主定理」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **分治算法思想** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def count_inversions(arr: list[int]) -> int:
    nums = arr[:]
    def sort_count(l: int, r: int) -> int:
        if l >= r:
            return 0
        mid = (l + r) // 2
        inv = sort_count(l, mid) + sort_count(mid + 1, r)
        tmp, i, j = [], l, mid + 1
        while i <= mid and j <= r:
            if nums[i] <= nums[j]:
                tmp.append(nums[i]); i += 1
            else:
                inv += mid - i + 1
                tmp.append(nums[j]); j += 1
        tmp.extend(nums[i:mid + 1])
        tmp.extend(nums[j:r + 1])
        nums[l:r + 1] = tmp
        return inv
    return sort_count(0, len(nums) - 1)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 分治经典代表：归并统计逆序对总数（O(n log n)）
function countInversions(arr) {
  const nums = [...arr];
  function sortAndCount(l, r) {
    if (l >= r) return 0;
    const mid = (l + r) >> 1;
    let inv = sortAndCount(l, mid) + sortAndCount(mid + 1, r);
    const tmp = [];
    let i = l, j = mid + 1;
    while (i <= mid && j <= r) {
      if (nums[i] <= nums[j]) tmp.push(nums[i++]);
      else {
        inv += mid - i + 1; // 左侧剩余元素全部大于 nums[j]
        tmp.push(nums[j++]);
      }
    }
    while (i <= mid) tmp.push(nums[i++]);
    while (j <= r) tmp.push(nums[j++]);
    for (let k = 0; k < tmp.length; k++) nums[l + k] = tmp[k];
    return inv;
  }
  return sortAndCount(0, nums.length - 1);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function countInversions(arr: number[]): number {
  const nums = [...arr];
  const solve = (l: number, r: number): number => {
    if (l >= r) return 0;
    const mid = (l + r) >> 1;
    let inv = solve(l, mid) + solve(mid + 1, r);
    const tmp: number[] = [];
    let i = l, j = mid + 1;
    while (i <= mid && j <= r) {
      if (nums[i] <= nums[j]) tmp.push(nums[i++]);
      else { inv += mid - i + 1; tmp.push(nums[j++]); }
    }
    while (i <= mid) tmp.push(nums[i++]);
    while (j <= r) tmp.push(nums[j++]);
    for (let k = 0; k < tmp.length; k++) nums[l + k] = tmp[k];
    return inv;
  };
  return solve(0, nums.length - 1);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class DivideAndConquer {
    public static long countInversions(int[] nums) {
        int[] copy = nums.clone();
        return sortCount(copy, 0, copy.length - 1);
    }
    private static long sortCount(int[] a, int l, int r) {
        if (l >= r) return 0;
        int mid = l + (r - l) / 2;
        long inv = sortCount(a, l, mid) + sortCount(a, mid + 1, r);
        int[] tmp = new int[r - l + 1];
        int i = l, j = mid + 1, k = 0;
        while (i <= mid && j <= r) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else { inv += mid - i + 1; tmp[k++] = a[j++]; }
        }
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= r) tmp[k++] = a[j++];
        System.arraycopy(tmp, 0, a, l, tmp.length);
        return inv;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

long long sortCount(std::vector<int>& a, int l, int r) {
    if (l >= r) return 0;
    int mid = l + (r - l) / 2;
    long long inv = sortCount(a, l, mid) + sortCount(a, mid + 1, r);
    std::vector<int> tmp;
    tmp.reserve(r - l + 1);
    int i = l, j = mid + 1;
    while (i <= mid && j <= r) {
        if (a[i] <= a[j]) tmp.push_back(a[i++]);
        else { inv += mid - i + 1; tmp.push_back(a[j++]); }
    }
    while (i <= mid) tmp.push_back(a[i++]);
    while (j <= r) tmp.push_back(a[j++]);
    for (int k = 0; k < (int)tmp.size(); ++k) a[l + k] = tmp[k];
    return inv;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dnc

func CountInversions(arr []int) int {
	a := append([]int(nil), arr...)
	var solve func(l, r int) int
	solve = func(l, r int) int {
		if l >= r {
			return 0
		}
		mid := l + (r-l)/2
		inv := solve(l, mid) + solve(mid+1, r)
		tmp := make([]int, 0, r-l+1)
		i, j := l, mid+1
		for i <= mid && j <= r {
			if a[i] <= a[j] {
				tmp = append(tmp, a[i])
				i++
			} else {
				inv += mid - i + 1
				tmp = append(tmp, a[j])
				j++
			}
		}
		tmp = append(tmp, a[i:mid+1]...)
		tmp = append(tmp, a[j:r+1]...)
		copy(a[l:r+1], tmp)
		return inv
	}
	return solve(0, len(a)-1)
}
```

</details>

## 配套 LeetCode 真题

- [#315 计算右侧小于当前元素的个数](https://leetcode.cn/problems/count-of-smaller-numbers-after-self/) (Hard)
- [#493 翻转对](https://leetcode.cn/problems/reverse-pairs/) (Hard)

## 常见问题 (FAQ)

**Q: 分治算法思想 的时间和空间复杂度分别是多少？**

分治算法思想 的核心时间复杂度为 O(n log n)，空间复杂度为 O(log n)。

**Q: 零基础怎么最快掌握 分治算法思想？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 分治算法思想？**

分解 → 独立求解 → 合并结果，用主定理（Master Theorem）一眼估算分治算法复杂度。 遇到 分治算法思想、Divide and Conquer、divideAndConquer 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 分治算法思想 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
