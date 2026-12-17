# #287 寻找重复数 (Find the Duplicate Number)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/287-find-the-duplicate-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/287-find-the-duplicate-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/find-the-duplicate-number/](https://leetcode.cn/problems/find-the-duplicate-number/)

寻找重复数巧把数组映射成 i -> nums[i] 的隐式链表，重复数字刚好就是环的入口，套用 Floyd 快慢指针两阶段相遇法，不改原数组就能以 O(n) 时间和 O(1) 空间搞定。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | tricks | `O(n)` | `O(1)` |

## 题目核心要求

给你一个包含 n + 1 个整数的只读数组 nums，里面每个数字都落在 1 到 n 之间。题目保证恰好只有一个数字重复出现（可能出现 2 次甚至更多次），要求你在 O(n) 时间、O(1) 额外空间且不修改原数组的前提下把它找出来。比如在 [2, 4, 1, 3, 2] 里，重复的数字就是 2。

## 严苛限制下怎么破局

这道题的限制条件简直拉满了。不准开哈希表（超了 $O(1)$ 空间），不准排序也不准原地打标记（原数组只读），连求和减差和全体异或都玩不转，因为那个重复数字可能出现三次甚至更多次。

别慌，破局的线索其实就藏在数组下标和数值范围的对应关系里。数组有 $n + 1$ 个坑位，下标从 $0$ 到 $n$，而格子里的每个数都落在 $1$ 到 $n$ 之间。

## 把数组映射成链表

你可以想象鱼皮在玩寻宝游戏，每个下标 $u$ 是一张线索卡，卡上写的数字 `nums[u]` 告诉你下一张该去翻几号卡片。

因为每个数字都是合法下标，沿着 $u \to nums[u]$ 一路往下跳，整条数组瞬间就变成了一条隐式链表！

这条链表里藏着两个关键事实。第一，数组里压根没有数字 0，所以 0 号位置绝对不会被任何卡片指到，它天生就是站在环外的安全起点。

第二，如果数字 $d$ 重复出现了两次或多次，说明至少有两张不同的卡片同时指向了 $d$ 号位置。

**翻译成链表的话来说，节点 $d$ 有多条入口指进来，它就是整条链表「入环的第一个节点」！**

## 套用快慢指针找入口

想通这一层映射，原题直接等价于经典的「环形链表 II」，祭出 Floyd 龟兔快慢指针两阶段搞定。

第一阶段让慢指针 `slow` 和快指针 `fast` 一起从 0 出发，每轮慢指针走一步 `slow = nums[slow]`，快指针连跳两步 `fast = nums[nums[fast]]`，直到它们在环里碰头。

第二阶段把 `slow` 放回起点 0，让 `fast` 留在相遇点，接着两个指针改成同速每次各走一步。它们再次撞见的位置，铁定就是环的入口，也就是那个重复数字。全程不改原数组、只用两个变量，时间严格 $O(n)$。

## 手算推演示例

咱们拿 `nums = [2, 4, 1, 3, 2]`（下标 0 到 4）顺着线索卡走一遍。从 0 出发的链路是 `0 -> 2 -> 1 -> 4 -> 2`，一眼就能看出节点 2 正是环 `2 -> 1 -> 4 -> 2` 的入口。

第一阶段找环内相遇点，开局 `slow = 0, fast = 0`。第 1 步，慢指针跳到 `nums[0] = 2`，快指针连跳两步到 `nums[nums[0]] = nums[2] = 1`。

第 2 步，慢指针跳到 `nums[2] = 1`，快指针跳到 `nums[nums[1]] = nums[4] = 2`。第 3 步，慢指针跳到 `nums[1] = 4`，快指针跳到 `nums[nums[2]] = nums[1] = 4`，俩指针在节点 4 撞上了！

第二阶段把 `slow` 放回起点 0，`fast` 留在节点 4，改用同速往前迈。仅仅走 1 步，`slow = nums[0] = 2`，`fast = nums[4] = 2`，两位在节点 2 精准碰头，返回重复数字 2。

**复杂度分析**: `O(n)` / `O(1)` — 第一阶段快慢指针进环后最多绕一圈就能碰头，第二阶段同步走到入口最多走环外路径的长度，两段加起来都是线性步数，时间复杂度是 O(n)。全程只存了两个整型指针，额外空间复杂度是 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def find_duplicate(nums: list[int]) -> int:
    slow = nums[0]
    fast = nums[nums[0]]
    while slow != fast:
        slow = nums[slow]
        fast = nums[nums[fast]]

    slow = 0
    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]
    return slow
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findDuplicate(nums) {
  let slow = 0;
  let fast = 0;
  do {
    slow = nums[slow];
    fast = nums[nums[fast]];
  } while (slow !== fast);

  slow = 0;
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function findDuplicate(nums: number[]): number {
  let slow = 0;
  let fast = 0;
  do {
    slow = nums[slow];
    fast = nums[nums[fast]];
  } while (slow !== fast);

  slow = 0;
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int findDuplicate(int[] nums) {
        int slow = 0;
        int fast = 0;
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);

        slow = 0;
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        return slow;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
using namespace std;

class Solution {
public:
    int findDuplicate(vector<int>& nums) {
        int slow = 0;
        int fast = 0;
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);

        slow = 0;
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        return slow;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func findDuplicate(nums []int) int {
	slow, fast := nums[0], nums[nums[0]]
	for slow != fast {
		slow = nums[slow]
		fast = nums[nums[fast]]
	}
	slow = 0
	for slow != fast {
		slow = nums[slow]
		fast = nums[fast]
	}
	return slow
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么第二阶段把慢指针放回 0 后，和快指针同速走一定刚好在环入口碰面？**

设起点 0 到环入口的距离是 `a`，环长是 `c`，第一次相遇点离入口走了 `b` 步。慢指针走了 `a + b` 步，快指针速度翻倍走了 `2(a + b)` 步，步数差必然是环长的整数倍，也就是 `a + b = k * c`，移项得 `a = (k - 1) * c + (c - b)`，所以从起点走 `a` 步和从相遇点走完剩余 `c - b` 步再绕 `k - 1` 圈刚好同时撞在入口。

**Q: 不用快慢指针，还有哪些 O(1) 空间且不改原数组的解法？**

可以用「值域二分查找」配抽屉原理。在数值范围 `[1, n]` 取中点 `mid`，每轮扫一遍数组统计小于等于 `mid` 的个数 `count`，只要 `count > mid` 就说明左半区间挤进了重复数，不然就在右半区间，时间 `O(n log n)`、空间 `O(1)`，面试拿来当备选方案很加分。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
