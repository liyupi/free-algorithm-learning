# 双指针技巧 (Two Pointers)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

双指针技巧（Two Pointers）是通过相向、同向快慢双指针协同扫描，以 O(1) 额外空间解决去重、三数之和与链表判环。时间复杂度为 O(n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(1)` | `O(n)` |

![双指针技巧 Whiteboard Diagram](../../../../assets/whiteboard/twoPointers-zh.jpg)

## 从纪念品长廊挑礼物讲起

想象你和朋友走进一条按价格从低到高排好的纪念品长廊，商品价格依次是 `[2, 7, 11, 15]`。你们手里正好拿着 `9` 元预算，想挑出两件总价恰好等于 `9` 元的纪念品。如果采用最朴素的暴力做法，你需要站在第 `1` 件商品面前把后面的商品逐一配对试算，再换第 `2` 件继续两两试算，面对 $n$ 件商品时总共需要尝试约 $n^2 / 2$ 组搭配。

双指针（Two Pointers）并不是什么神秘的新数据结构，它只是一种利用两个下标变量协同配合的思维技巧，帮你省掉一层嵌套循环或者省掉一个额外的拷贝数组。在这条按价格排好序的长廊里，你站在最便宜的起点 `2` 元旁，朋友站在最贵的终点 `15` 元旁，两人大声报出价格之和，瞬间就能做出绝对正确的移动决策。

## 形态一：对撞指针——为什么一步就能排除一整批无效组合？

站在两端往中间靠拢的写法叫做**对撞指针**，它最适合**有序数组配对**与**回文判断**。我们可以把 `[2, 7, 11, 15]` 凑 `9` 元的过程放慢来看：

| 步数 | 左指针 `L`（左值） | 右指针 `R`（右值） | 当前两数之和 | 判断与移动决策 |
| --- | --- | --- | --- | --- |
| 第 1 步 | `0`（`2`） | `3`（`15`） | `2 + 15 = 17` | 大于 `9`，右指针左移到 `2` |
| 第 2 步 | `0`（`2`） | `2`（`11`） | `2 + 11 = 13` | 大于 `9`，右指针左移到 `1` |
| 第 3 步 | `0`（`2`） | `1`（`7`） | `2 + 7 = 9` | 恰好等于 `9`，返回 `[0, 1]` |

请停下来体会第 1 步背后的数学底气：当我们发现 `2 + 15 = 17 > 9` 时，为什么敢直接把 `15` 彻底淘汰掉，而不用担心错过正确答案？因为数组已经是从小到大排好序的，`2` 已经是当前剩下的最小搭档了！连最小的 `2` 加上 `15` 都已经超过了 `9`，那么 `15` 和 `2` 右边任何更大的数字相加只会更超标。所以这一步比较其实一次性排除了 `(2, 15)`、`(7, 15)`、`(11, 15)` 整整一列无效组合！同理，如果两数之和小于目标值，左指针指向的数连和当前最大数相加都不够，也可以放心把它淘汰并右移 `L`。

整个过程里 `L` 只往右走、`R` 只往左走，两者相遇时总共最多移动 $n$ 步，直接把 $O(n^2)$ 压缩成了 $O(n)$，而且只用了 $O(1)$ 额外空间。经典的「三数之和（LeetCode 15）」（先排序、固定一个数，再对剩余区间跑对撞指针）与「盛最多水的容器（LeetCode 11）」（每次果断收缩较短的那一块木板）用的全是这套排除法。

## 形态二：快慢指针——原地修改与链表找环的利器

另一大类高频写法叫做**快慢指针**，两个指针从同一侧出发，朝着同一个方向一前一后前进。

在数组原地修改题目里，你可以把快指针 `fast` 想象成走在前面检查货品的质检员，把慢指针 `slow` 想象成跟在后面登记合格品的抄写员。假如给你一个已经排好序的数组 `[1, 1, 2, 2, 3]`，要求你在不开新数组的前提下原地去除重复元素（LeetCode 26）。初始时 `slow = 0`，让 `fast` 从 `1` 一路走到末尾：

| 步数 | `fast` 探路值 | 与 `nums[slow]` 比较 | 执行动作 | 前缀保留区 `nums[0..slow]` |
| --- | --- | --- | --- | --- |
| 第 1 步 | `fast = 1`（`1`） | 等于 `nums[0] = 1` | 重复项，跳过 | `[1]`（`slow = 0`） |
| 第 2 步 | `fast = 2`（`2`） | 不等于 `1` | `slow` 前进到 `1`，写入 `2` | `[1, 2]`（`slow = 1`） |
| 第 3 步 | `fast = 3`（`2`） | 等于 `nums[1] = 2` | 重复项，跳过 | `[1, 2]`（`slow = 1`） |
| 第 4 步 | `fast = 4`（`3`） | 不等于 `2` | `slow` 前进到 `2`，写入 `3` | `[1, 2, 3]`（`slow = 2`） |

遍历结束时，数组前 `slow + 1 = 3` 个位置已经整整齐齐地放好了 `[1, 2, 3]`，全程 $O(n)$ 时间、$O(1)$ 空间。类似的「移动零（LeetCode 283）」和「移除元素（LeetCode 27）」也都遵循同样的读写分离思想。

放到单向链表上，快慢指针还能玩出更惊艳的操作：让 `slow` 每次走 `1` 步，`fast` 每次走 `2` 步。当链表没有环时，`fast` 跑到链表末尾的那一刻，`slow` 刚好稳稳停在链表正中点；当链表存在环时，就像操场环形跑道上的长跑选手，速度更快的 `fast` 一定会从背后套圈追上 `slow`（这就是著名的 Floyd 龟兔赛跑环形检测法），全程同样只需 $O(1)$ 空间。

## 面试写双指针最容易疏忽的三个细节

第一个细节是**别忘了前提条件是否满足**。对撞指针做两数之和要求数组必须先有序；如果原数组是无序的、题目又要求返回原始下标（如 LeetCode 1），强行排序会把原下标打乱，这时候直接用哈希表一次遍历才是最省心的选择。

第二个细节是**三数之和的去重方向**。做 LeetCode 15 跳过重复的第一个数时，一定要写成 `if (i > 0 && nums[i] === nums[i - 1]) continue`（和前一个已经用过的数比较），千万不能写成 `nums[i] === nums[i + 1]`！否则面对 `[-1, -1, 2]` 这类合法三元组时，你会把第一个 `-1` 提前跳过，直接漏掉正确答案。

第三个细节是**链表快慢指针的空指针防护**。循环条件一定要写成 `while (fast !== null && fast.next !== null)`，同时保护 `fast` 和 `fast.next`，否则在链表长度为偶数或奇数末尾执行 `fast.next.next` 时会立刻触发空指针报错。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def two_sum_sorted(nums: list[int], target: int) -> list[int]:
    l, r = 0, len(nums) - 1
    while l < r:
        s = nums[l] + nums[r]
        if s == target:
            return [l, r]
        if s < target:
            l += 1
        else:
            r -= 1
    return [-1, -1]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1. 有序数组两数之和（对撞指针）
function twoSumSorted(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l < r) {
    const sum = nums[l] + nums[r];
    if (sum === target) return [l, r];
    if (sum < target) l++;
    else r--;
  }
  return [-1, -1];
}

// 2. 原地去重（快慢指针）
function removeDuplicates(nums) {
  if (nums.length === 0) return 0;
  let slow = 0;
  for (let fast = 1; fast < nums.length; fast++) {
    if (nums[fast] !== nums[slow]) {
      nums[++slow] = nums[fast];
    }
  }
  return slow + 1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function twoSumSorted(nums: number[], target: number): [number, number] {
  let l = 0, r = nums.length - 1;
  while (l < r) {
    const sum = nums[l] + nums[r];
    if (sum === target) return [l, r];
    if (sum < target) l++;
    else r--;
  }
  return [-1, -1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class TwoPointers {
    public static int[] twoSumSorted(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l < r) {
            int sum = nums[l] + nums[r];
            if (sum == target) return new int[]{l, r};
            if (sum < target) l++;
            else r--;
        }
        return new int[]{-1, -1};
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

std::vector<int> twoSumSorted(const std::vector<int>& nums, int target) {
    int l = 0, r = (int)nums.size() - 1;
    while (l < r) {
        int sum = nums[l] + nums[r];
        if (sum == target) return {l, r};
        if (sum < target) ++l;
        else --r;
    }
    return {-1, -1};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func TwoSumSorted(nums []int, target int) [2]int {
	l, r := 0, len(nums)-1
	for l < r {
		sum := nums[l] + nums[r]
		if sum == target {
			return [2]int{l, r}
		}
		if sum < target {
			l++
		} else {
			r--
		}
	}
	return [2]int{-1, -1}
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
int twoSumSorted(const int nums[], int n, int target, int *outL, int *outR) {
    int l = 0, r = n - 1;
    while (l < r) {
        int sum = nums[l] + nums[r];
        if (sum == target) { *outL = l; *outR = r; return 1; }
        if (sum < target) l++;
        else r--;
    }
    return 0;
}
```

</details>

## 配套 LeetCode 真题

- [#15 三数之和](https://leetcode.cn/problems/3sum/) (Medium)
- [#11 盛最多水的容器](https://leetcode.cn/problems/container-with-most-water/) (Medium)
- [#141 环形链表](https://leetcode.cn/problems/linked-list-cycle/) (Easy)
- [#283 移动零](https://leetcode.cn/problems/move-zeroes/) (Easy)

## 常见问题 (FAQ)

**Q: 两数之和（LC 1）用哈希表，有序两数之和（LC 167）用双指针，面试时怎么选？**

核心看数组是否已经有序以及是否需要返回原始下标。数组无序且要求返回原下标（如 LC 1）时，哈希表一次遍历 O(n) 时间就能直接搞定，排序反而会打乱下标并付出 O(n log n) 代价；如果数组已经有序，或者题目要求求三数/四数之和且只需返回数值组合（如 LC 15、LC 167），排序配合对撞双指针可以把额外空间压到 O(1)，并且去重极其方便。

**Q: 「盛最多水的容器（LC 11）」为什么每次移动较短的那一侧指针一定不会错过最优解？**

容器蓄水量等于「较短边高度 × 两边距离」。假设左边比右边矮，如果你保持较短的左边不动、把右边往里缩，宽度变小了，而新高度受限于没动的短板绝不可能比原来更高，所以面积必然变小！这证明所有以当前短板作为左边界的剩余组合都不可能超过当前面积，因此唯一有机会突破上限的动作就是抛弃较短的一侧。

**Q: 三数之和（LC 15）去重时，为什么必须判断 nums[i] === nums[i - 1] 而不是 nums[i] === nums[i + 1]？**

因为三元组内部本身允许出现两个相同的数字，比如 [-1, -1, 2]。如果我们写成 nums[i] === nums[i + 1] 就跳过，就会在还没使用第一个 -1 时把它直接丢弃，结果漏掉 [-1, -1, 2]！而写成 nums[i] === nums[i - 1] 意味着「以这个数值开头的全部合法组合，上一轮已经彻底找全了」，既能保留元组内的重复值，又能彻底防止结果集出现重复三元组。

**Q: 用快慢指针判断链表是否有环（Floyd 龟兔赛跑）时，快指针每次走 2 步、慢指针走 1 步，快指针会不会直接跳过慢指针而永远不相遇？**

绝不会跳过！一旦两个指针都进入环里，每一轮迭代快指针比慢指针多走 2 - 1 = 1 步，也就是说它们在环内的相对距离每一轮都严格缩短 1 步（从 d 变成 d-1、d-2……直到 0），必然在不超过环长一圈的步数内精准重合。如果快指针改成每次走 3 步，相对速度变成 2 步，在某些奇数/偶数距离下才有可能擦肩而过。

**Q: 快慢指针检测到链表有环后，如何用 O(1) 空间找出环的精确入口节点（LC 142）？**

设起点到环入口距离为 a，入口到相遇点距离为 b，相遇点沿环走回入口距离为 c。相遇时快指针路程是慢指针的 2 倍，即 a + b + k(b + c) = 2(a + b)，化简得 a = (k - 1)(b + c) + c。这说明：让一个指针回到链表头节点 head，另一个指针留在相遇点，两者同时每次只走 1 步，它们再次相遇的节点就是环的精确入口！

**Q: 双指针和滑动窗口在概念上有什么联系和区别？**

滑动窗口属于同向双指针的一个重要分支，它关注的是两个指针围起来的整个连续子区间 [left, right] 内的汇总状态（例如窗口和、字符频次表）。而双指针的外延更宽，还包括从两端往中间收缩的对撞指针（通常只需比较两端元素本身），以及一个负责读取、一个负责写入的快慢指针。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
