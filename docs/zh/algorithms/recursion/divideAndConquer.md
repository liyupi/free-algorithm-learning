# 分治算法思想 (Divide and Conquer)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

分治算法思想（Divide and Conquer），分解 → 独立求解 → 合并结果，用主定理（Master Theorem）一眼估算分治算法复杂度。它的典型时间复杂度为 O(n log n)，空间复杂度为 O(log n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(n log n)` | `O(log n)` | `O(n log n)` |

## 先看一个理作业的故事

鱼皮的编程训练营一下子收到了 8000 份打乱顺序的学员作业，要按学号从小到大整理好。

如果鱼皮一个人埋头理，每次在几千份卷子里翻来找去，翻到手抽筋都理不完。于是鱼皮换了个招，把 8000 份作业对半劈成两摞 4000 份，交给两位同事去排。

两位同事也不傻，各自又把 4000 份对半拆给更小的小组。就这么一直对半拆下去，直到每个人手里只拿到 1 份作业。只剩 1 份卷子时，根本不用排，天生就是有序的！

接着大家开始两两合作，把两摞已经排好序的卷子像拉拉链一样逐份比大小、合并成一摞更大的有序卷子。层层合并回到鱼皮手里，8000 份作业没过多久就整整齐齐了！

这套「把大难题不断拆小，各自解决后再拼回去」的顶级策略，就是算法世界的大杀器「分治思想（Divide and Conquer）」。

## 为什么拆开干快得多

很多朴素暴力算法的时间复杂度是 `O(n²)`，数据量涨 10 倍，计算量就会恐怖地暴涨 100 倍。

分治之所以能打破性能天花板，秘诀在于每次对半切分之后，问题规模呈指数级暴跌。哪怕数据有 100 万条，对半拆下去最多拆 20 层就见底了！只要把每一层的「合并」工作控制在轻量级，总耗时就会从 `O(n²)` 断崖式降到 `O(n log n)` 甚至 `O(log n)`。

## 万变不离其宗的三步曲

不管表面披着什么算法外衣，所有分治算法骨子里都严格遵守三步走。

1. 分解（Divide），把当前大问题拆分成若干个结构一模一样、规模更小、并且**彼此互不干扰**的子问题。
2. 求解（Conquer），用递归把各个子问题独立解决掉；当子问题小到最简单的底线（比如只剩 1 个元素），直接给出答案。
3. 合并（Combine），把子问题算出来的小答案巧妙拼装起来，组成原问题的最终答案。

顺手说一个小白经常问的区别，分治和动态规划听着都很像「大问题拆小问题」，到底差在哪？关键就看**拆出来的子问题有没有重叠**。分治拆出来的左半段和右半段井水不犯河水、绝不重复；而动态规划拆出来的子问题大量撞车，必须开一张表格把算过的结果存下来复用。

那怎么一眼看出一个分治算法有多快？算法课本里有个超实用的估算口诀，叫做「主定理（Master Theorem）」。不用背复杂公式，记住两个最常见的档位就够日常用了。

- 每次把规模 `n` 拆成 `2` 份 `n / 2`，两份都要算，每层合并花 `O(n)` 时间（比如归并排序），一共 `log n` 层，总复杂度就是 `O(n log n)`。
- 每次把规模 `n` 拆成 `n / 2`，但扔掉一半、**只算其中 `1` 份**，合并花 `O(1)`（比如二分查找），每一层只干 1 次活儿，总复杂度直接飞升到 `O(log n)`！

## 拆四个数演练一遍

拿归并排序整理 `[8, 3, 5, 1]` 来完整看一遍分治是怎么落地的。

1. 分解阶段，`[8, 3, 5, 1]` 从中间拆成 `[8, 3]` 和 `[5, 1]`；继续拆成 4 个单元素 `[8]`、`[3]`、`[5]`、`[1]`。
2. 求解阶段，单个元素天生有序，触底直接返回。
3. 合并阶段，`[8]` 和 `[3]` 双指针拉链合并成 `[3, 8]`，`[5]` 和 `[1]` 合并成 `[1, 5]`；最后把 `[3, 8]` 和 `[1, 5]` 逐个挑小的出来排队，合并成最终答案 `[1, 3, 5, 8]`。

## 什么时候该用它

算法库里半壁江山都站着分治的身影，归并排序、快速排序、二分查找、快速幂、平面最近点对、大整数乘法全是经典代表。

甚至在大型后端架构里，大数据框架 MapReduce 的「Map 拆片并行算 + Reduce 汇总合并」，本质上也是把分治思想从单机内存搬到了成百上千台服务器集群上。

## 写代码注意什么

第一个坑是划分中点时边界写重合导致死循环。假设当前区间是 `[left, right]`，算出 `mid = Math.floor((left + right) / 2)` 后，左右两半必须是 `[left, mid]` 和 `[mid + 1, right]`。如果手误把右边也写成了 `[mid, right]`，只剩 2 个元素时 `mid === left`，程序就会无限卡在原区间出不来。

第二个坑是轻视了「合并」这一步的复杂度。分治能不能提速，全看合并够不够快。如果每层合并写成了 `O(n²)`，那分治折腾半天完全白忙活。

第三个坑是拆出了极度不平衡的子问题。比如快速排序每次倒霉地把 `n` 拆成 `1` 和 `n - 1`，原本 `log n` 层的矮胖树就会歪成 `n` 层的细竹竿，时间复杂度立刻退化回 `O(n²)`。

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
