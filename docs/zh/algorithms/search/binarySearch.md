# 二分查找 (Binary Search)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二分查找（Binary Search）是每次砍掉一半搜索区间，在有序序列里以 O(log n) 极速定位目标值或左右边界。时间复杂度为 O(log n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(log n)` | `O(1)` | `O(log n)` |

![二分查找 Whiteboard Diagram](../../../../assets/whiteboard/binarySearch-zh.jpg)

## 从「猜商品价格」的游戏讲起

想象你参加一场商场互动游戏，主持人把一件电器的定价写在信封里，只告诉你价格在 `1` 元到 `1000` 元之间，每猜一次她只会回答「猜高了」「猜低了」或者「猜中了」。如果采用最笨的线性查找，从 `1` 元一路猜到 `1000` 元，运气不好要猜足足 `1000` 次。

但只要稍微动一点脑筋，你第一轮一定会直接报出正中间的 `500` 元。如果主持人说「猜高了」，那么从 `500` 到 `1000` 这整整 `501` 个数字瞬间全被淘汰，你接着去猜 `1` 到 `499` 的正中间 `250` 元。像这样每一次提问都把候选范围对半砍掉一半，就算价格范围扩大到 `10` 亿，最多也只需要猜 **30 次** 就能锁定目标。这种依靠「每次淘汰一半」将 $O(n)$ 压缩成 $O(\log n)$ 的思想，就是二分查找（Binary Search）。

## 慢动作走一遍标准二分查找

假如我们有一个已经按升序排好的数组 `[2, 5, 8, 11, 14, 19, 23]`（下标 `0` 到 `6`），现在要查找目标值 `14`。我们用 `left` 和 `right` 框住当前还没被排除的候选区间，一开始 `left = 0`，`right = 6`。

| 查找轮次 | 左边界 `left` | 右边界 `right` | 中点 `mid` 与 `nums[mid]` | 比较结果与区间收缩 |
| --- | --- | --- | --- | --- |
| 第 1 轮 | `0` | `6` | `mid = 3`（值 `11`） | `11 < 14`，左半边全太小，`left` 跳到 `mid + 1 = 4` |
| 第 2 轮 | `4` | `6` | `mid = 5`（值 `19`） | `19 > 14`，右半边全太大，`right` 退到 `mid - 1 = 4` |
| 第 3 轮 | `4` | `4` | `mid = 4`（值 `14`） | `14 == 14`，精准命中，返回下标 `4` |

请注意第 3 轮的细节：当 `left` 和 `right` 刚好都等于 `4` 时，闭区间 `[4, 4]` 里依然剩着最后一个没检查过的元素 `nums[4]`，所以循环条件必须包含等号，写成 `while (left <= right)`。

## 为什么初学者写二分总死循环？盯紧区间不变量就彻底治好

很多同学反映「二分查找思路一分钟就懂，一写代码就死循环」。其实根源只有一个：在写循环条件和更新边界时，把两套不同的区间定义混在了一起。只要你把下面这两套最常用的写法各自背清边界含义，就永远不会写错。

### 写法一：左闭右闭 `[left, right]`，专查唯一精确值

当你只想判断目标值存不存在于数组里时，最直观的定义是让 `[left, right]` 两头都包含在候选范围内。初始设为 `left = 0` 与 `right = nums.length - 1`，循环条件写成 `left <= right`。每次检查完 `nums[mid]` 如果不等于目标值，`mid` 自己就已经被彻底排除了，所以收缩边界时干脆利落地写成 `left = mid + 1` 或者 `right = mid - 1`，绝对不会原地踏步。

### 写法二：左闭右开 `[left, right)` 求左边界，通杀重复元素

面试里更常遇到数组带有重复元素的情况，例如 `[1, 2, 2, 2, 5]`，题目要求找出第一个 `2` 的位置和最后一个 `2` 的位置（LeetCode 34）。这时如果发现 `nums[mid] == 2` 就立刻返回，你根本不知道左边还有没有更多的 `2`。

解决这类问题的万能武器叫做 **`lowerBound`（查找第一个大于等于 `target` 的下标）**。我们把区间定义改成左闭右开 `[left, right)`，初始 `left = 0`，`right = nums.length`（注意不是 `length - 1`，因为目标可能比数组所有元素都大，需要插入到末尾 `n` 的位置），循环条件写成 `while (left < right)`。

在循环里，如果 `nums[mid] >= target`，说明 `mid` 自己**仍然有可能是第一个达标的位置**，不能贸然丢弃它，因此把右边界缩成 `right = mid`；反之如果 `nums[mid] < target`，`mid` 以及它左边全部不可能达标，直接把左边界推进到 `left = mid + 1`。当 `left` 与 `right` 重合退出循环时，`left` 就是第一个大于等于 `target` 的精确下标！

拿 `[1, 2, 2, 2, 5]` 找 `target = 2` 走一遍看看：初始 `[0, 5)`，`mid = 2`（值 `2 >= 2`）缩成 `[0, 2)`；接着 `mid = 1`（值 `2 >= 2`）缩成 `[0, 1)`；接着 `mid = 0`（值 `1 < 2`）推进成 `[1, 1)`，循环结束，返回 `1`，正好是第一个 `2`！那最后一个 `2` 怎么找？根本不用另背模板，只需要调用 `lowerBound(nums, 2 + 1) - 1`，也就是找第一个大于等于 `3` 的位置（下标 `4`）再往前退一格，瞬间得到下标 `3`！

## 两个必须刻在脑子里的实战坑

第一个坑是**中点计算整数溢出**。在 Java、C++、C 等使用 32 位有符号整数的语言里，如果你写成 `(left + right) / 2`，一旦数组很大、`left` 和 `right` 都接近 $2^{30}$，两者相加就会直接溢出变成负数并导致数组越界。养成肌肉记忆，永远写成 `left + ((right - left) >> 1)`（在 Java 中可用无符号右移 `>>> 1`），先减后加彻底杜绝溢出。

第二个误区是以为**数组必须完全有序才能二分**。其实二分查找真正依赖的并不是全局单调递增，而是「**二段性**」——只要你能根据 `nums[mid]` 的信息，在 $O(1)$ 时间内笃定地排除掉左半边或右半边，就能使用二分。这就是为什么旋转排序数组（如 `[4, 5, 6, 7, 0, 1, 2]`，LeetCode 33）和寻找数组峰值（LeetCode 162）明明整体无序，却依然可以用二分查找在 $O(\log n)$ 时间内求解。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def binary_search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

def lower_bound(nums: list[int], target: int) -> int:
    left, right = 0, len(nums)
    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] >= target:
            right = mid
        else:
            left = mid + 1
    return left
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function binarySearch(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

// 万能左边界：返回第一个 >= target 的下标
function lowerBound(nums, target) {
  let left = 0, right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] >= target) right = mid;
    else left = mid + 1;
  }
  return left;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function binarySearch(nums: number[], target: number): number {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

export function lowerBound(nums: number[], target: number): number {
  let left = 0, right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] >= target) right = mid;
    else left = mid + 1;
  }
  return left;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinarySearch {
    public static int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }

    public static int lowerBound(int[] nums, int target) {
        int left = 0, right = nums.length;
        while (left < right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] >= target) right = mid;
            else left = mid + 1;
        }
        return left;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

int binarySearch(const std::vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func BinarySearch(nums []int, target int) int {
	left, right := 0, len(nums)-1
	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] == target {
			return mid
		}
		if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return -1
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
int binarySearch(const int nums[], int n, int target) {
    int left = 0, right = n - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

</details>

## 配套 LeetCode 真题

- [#704 二分查找](https://leetcode.cn/problems/binary-search/) (Easy)
- [#34 在排序数组中查找元素的第一个和最后一个位置](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/) (Medium)
- [#33 搜索旋转排序数组](https://leetcode.cn/problems/search-in-rotated-sorted-array/) (Medium)
- [#153 寻找旋转排序数组中的最小值](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/) (Medium)

## 常见问题 (FAQ)

**Q: 写二分查找总是死循环，到底什么时候写 left <= right，什么时候写 left < right？**

取决于你给区间的定义。左闭右闭区间 [left, right] 在 left == right 时还剩 1 个元素没查，所以必须写 while (left <= right)，且每次更新写成 mid + 1 和 mid - 1；左闭右开区间 [left, right) 在 left == right 时已经为空，所以写 while (left < right)，更新写成 right = mid 和 left = mid + 1。另外如果写成了 left = mid（向右找最后一个满足条件的点），中点必须向上取整 left + ((right - left + 1) >> 1)，否则两元素相邻时 mid 一直等于 left 就会死循环。

**Q: 为什么计算中点要写 left + ((right - left) >> 1) 而不是 (left + right) / 2？**

在 Java、C++、C 等固定位宽整数语言中，当 left 和 right 都很大（超过 2³⁰）时，left + right 会超出 32 位有符号整数上限 2,147,483,647 而溢出变成负数，引发数组越界异常。先做减法 right - left 再除以 2 就能彻底避免溢出。注意位运算优先级低于加号，一定要给右移部分加上括号。

**Q: 数组里有重复元素时，如何只靠一套 lowerBound 模板同时找到第一个和最后一个位置？**

定义 lowerBound(nums, target) 返回第一个 >= target 的下标。那么 target 的首次出现位置就是 first = lowerBound(nums, target)（需检查 first < n 且 nums[first] == target）；而 target 的最后一次出现位置恰好是「第一个 >= target + 1 的位置往前退一格」，即 last = lowerBound(nums, target + 1) - 1。这一招可以直接秒杀 LeetCode 34。

**Q: 数组不是完全有序的（比如旋转排序数组），为什么也能用二分查找？**

二分查找的本质前提不是「整体有序」，而是「局部可判定性（二段性）」。在旋转排序数组 [4, 5, 6, 7, 0, 1, 2] 中，从任意 mid 劈开，左右两半里至少有一半一定是严格有序的；你只需要检查 target 是否落在这个有序半段内，就能果断决定保留哪一半、淘汰哪一半，因此依然保持 O(log n)。

**Q: 有序单向链表能用二分查找做到 O(log n) 吗？**

不能。二分查找每次都需要在 O(1) 时间内直接跳到中点元素，而单向链表不支持下标随机访问，每次找中点都要从头走 O(k) 步，累加起来总耗时仍然是 O(n)。如果想在链式结构上做到 O(log n) 查找，需要给链表加多层索引，这就是 Redis 使用的跳表（Skip List）或平衡二叉搜索树。

**Q: 数据库和操作系统底层哪些地方用到了二分查找？**

MySQL InnoDB 的 B+ 树数据页内部，记录是按主键有序存放并通过槽位目录（Page Directory）做二分查找定位的；LSM-Tree 存储引擎（如 RocksDB）在 SSTable 的有序索引块里也靠二分查找定位键；Git 的 git bisect 命令更是直接把二分查找搬到了提交历史里，帮你从上千次提交中十步以内揪出引入 Bug 的那一次提交。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
