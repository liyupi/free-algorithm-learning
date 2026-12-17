# 二分查找 (Binary Search)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二分查找（Binary Search），每次砍掉一半搜索区间，在有序序列里以 O(log n) 极速定位目标值或左右边界。它的典型时间复杂度为 O(log n)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(log n)` | `O(1)` | `O(log n)` |

![二分查找 Whiteboard Diagram](../../../../assets/whiteboard/binarySearch-zh.jpg)

## 猜商品价格的小游戏

鱼皮去商场逛街，碰上一场猜价格赢奖品的游戏。主持人把一台电器的价格封在信封里，只透露范围在 `1` 元到 `1000` 元之间，每猜一次她只会回答「猜高了」「猜低了」或者「猜中了」。

要是老老实实从 `1` 元一路往上报，运气不好得猜足足 `1000` 次。稍微动下脑筋，鱼皮第一轮直接报出正中间的 `500` 元。

只要主持人说「猜高了」，从 `500` 到 `1000` 这整整 `501` 个数字瞬间全部淘汰，下一轮直接去猜 `1` 到 `499` 中间的 `250` 元。

像这样每次提问都把候选范围砍掉一半，就算价格范围扩大到 `10` 亿，最多也只需要猜 **30 次**就能锁定答案。这种把 $O(n)$ 压缩成 $O(\log n)$ 的查找方式，就是二分查找（Binary Search）。

## 一步步走一遍二分查找

拿升序数组 `[2, 5, 8, 11, 14, 19, 23]`（下标 `0` 到 `6`）来找目标值 `14`。我们用 `left` 和 `right` 框住还没被排除的候选区间，一开始设为 `left = 0`、`right = 6`。

| 查找轮次 | 左边界 `left` | 右边界 `right` | 中点 `mid` 与 `nums[mid]` | 比较结果与区间收缩 |
| --- | --- | --- | --- | --- |
| 第 1 轮 | `0` | `6` | `mid = 3`（值 `11`） | `11 < 14`，左半边全太小，`left` 跳到 `mid + 1 = 4` |
| 第 2 轮 | `4` | `6` | `mid = 5`（值 `19`） | `19 > 14`，右半边全太大，`right` 退到 `mid - 1 = 4` |
| 第 3 轮 | `4` | `4` | `mid = 4`（值 `14`） | `14 == 14`，精准命中，返回下标 `4` |

留意第 3 轮的细节。当 `left` 和 `right` 刚好都等于 `4` 时，闭区间 `[4, 4]` 里还剩最后一个没查过的元素 `nums[4]`，所以循环条件必须带上等号，写成 `while (left <= right)`。

## 为什么写二分总死循环

很多同学跟我吐槽，二分查找的思路一分钟就能听懂，一上手写代码却动不动就死循环。

其实病根就一个，写循环条件和收缩边界时，把两套不同的区间定义混在一起了。只要分清下面这两套最常用的写法，基本就不会再翻车。

### 左闭右闭查精确值

只想判断目标值存不存在时，最直白的定义是让 `[left, right]` 两头都算在候选范围里。初始设 `left = 0`、`right = nums.length - 1`，循环条件写 `left <= right`。

每次查完 `nums[mid]` 如果不相等，`mid` 自己就已经彻底排除了。所以缩边界时干脆写成 `left = mid + 1` 或 `right = mid - 1`，区间每轮都在实打实变短，绝不会原地踏步。

### 左闭右开求左边界

面试里更常见数组带重复元素的情况，比如 `[1, 2, 2, 2, 5]`，题目要你找出第一个 `2` 和最后一个 `2` 的下标（LeetCode 34）。这时如果一撞见 `nums[mid] == 2` 就直接返回，根本没法确定左边还有没有别的 `2`。

对付这类题的万能模板叫 **`lowerBound`**，意思是「找第一个大于等于 `target` 的下标」。

我们把区间改成左闭右开 `[left, right)`，初始 `left = 0`、`right = nums.length`（注意多留一位，因为目标可能比所有数都大），循环条件写成 `while (left < right)`。

在循环里，如果 `nums[mid] >= target`，说明 `mid` 自己**还有可能是第一个达标的位置**，不能直接丢掉，把右边界缩成 `right = mid`。要是 `nums[mid] < target`，`mid` 和它左边全都不够格，直接把左边界推到 `left = mid + 1`。等 `left` 和 `right` 重合退出循环时，`left` 就是精确答案！

拿 `[1, 2, 2, 2, 5]` 找 `target = 2` 走一遍看看。初始 `[0, 5)`，`mid = 2`（值 `2 >= 2`）缩成 `[0, 2)`；接着 `mid = 1`（值 `2 >= 2`）缩成 `[0, 1)`；最后 `mid = 0`（值 `1 < 2`）推成 `[1, 1)`，退出返回 `1`，正好是第一个 `2`！

那最后一个 `2` 怎么找？根本不用另背一套模板，调用 `lowerBound(nums, 2 + 1) - 1`，也就是找第一个大于等于 `3` 的下标 `4` 再退一格，瞬间拿到下标 `3`。

## 两个必须避开的坑

第一个坑是**算中点时整数溢出**。在 Java、C++、C 这类用 32 位有符号整数的语言里，直接写 `(left + right) / 2`，一旦数组很大、`left` 和 `right` 都逼近 $2^{30}$，相加就会溢出变成负数导致越界。

养成肌肉记忆，永远写成 `left + ((right - left) >> 1)`（Java 里也能用无符号右移 `>>> 1`），先减后加彻底避开溢出。

第二个常见误区，是以为**数组必须完全有序才能二分**。其实二分查找真正靠的是「二段性」，只要你能根据 `nums[mid]` 的值，在 $O(1)$ 时间内笃定排除掉左半边或右半边，就能用二分。

这就是为什么旋转排序数组（比如 `[4, 5, 6, 7, 0, 1, 2]`，LeetCode 33）和找数组峰值（LeetCode 162）明明整体无序，照样能用二分在 $O(\log n)$ 内解出来。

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
