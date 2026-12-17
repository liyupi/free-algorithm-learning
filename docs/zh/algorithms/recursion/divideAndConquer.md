# 分治算法思想 (Divide and Conquer)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

分治算法思想（Divide and Conquer）是分解 → 独立求解 → 合并结果，用主定理（Master Theorem）一眼估算分治算法复杂度。时间复杂度为 O(n log n)，空间复杂度为 O(log n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(n log n)` | `O(log n)` | `O(n log n)` |

## 一句话建立直觉

**分治算法思想** 属于「递归与分治」核心板块。用最通俗的大白话来理解，分解 → 独立求解 → 合并结果，用主定理（Master Theorem）一眼估算分治算法复杂度。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **分治算法思想**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(log n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「分治算法思想、Divide and Conquer、divideAndConquer、主定理」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **分治算法思想** 来打破性能瓶颈。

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

分治算法思想 的核心时间复杂度为 O(n log n)，空间复杂度为 O(log n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 分治算法思想？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 分治算法思想？**

分解 → 独立求解 → 合并结果，用主定理（Master Theorem）一眼估算分治算法复杂度。在递归与分治相关的刷题或工程研发中，当你遇到与 分治算法思想、Divide and Conquer、divideAndConquer 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，分治算法思想 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 分治算法思想 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 分治算法思想 在真实后端或前端软件工程中有哪些应用？**

作为递归与分治中的基础构建模块，分治算法思想 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 分治算法思想 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「递归与分治」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
