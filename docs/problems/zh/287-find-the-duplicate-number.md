# #287 寻找重复数 (Find the Duplicate Number)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/287-find-the-duplicate-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/287-find-the-duplicate-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/find-the-duplicate-number/](https://leetcode.cn/problems/find-the-duplicate-number/)

寻找重复数将数组映射为 i -> nums[i] 的隐式有向链表，重复元素恰好成为环的入口节点。套用 Floyd 快慢指针两阶段相遇法，即可在不修改原数组的前提下以 O(n) 时间与 O(1) 空间定位重复数字。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | tricks | `O(n)` | `O(1)` |

## 题目核心要求

给定一个包含 n + 1 个整数的只读数组 nums，其中每个数字的值都落在 1 到 n 的闭区间内。题目保证数组里恰好只有一个数值出现了两次或更多次，请你以 O(n) 时间与 O(1) 额外空间且不修改原数组的方式找出这个重复的数字。例如在数组 [2, 4, 1, 3, 2] 中，重复出现的数字是 2。

这道题把几乎所有常规手段都加上了「紧箍咒」：不许用哈希表（会占用 $O(n)$ 空间），不许排序也不许原地取反标记（会修改原数组），甚至重复数字还可能出现三次或更多次（所以直接求和减差或者全体异或都会失效）。面对如此苛刻的约束，破局的钥匙藏在数组下标和数值范围之间的微妙对应关系里。

仔细观察数组的结构：数组一共有 $n + 1$ 个位置，合法下标范围是 $0 \dots n$，而数组里存放的所有数值都落在 $1 \dots n$ 之间。这意味着每一个数值本身都可以直接当作下一个合法下标来跳转！如果我们把每个下标 $u$ 看作链表里的一个节点，把 $u \to nums[u]$ 看作它的 `next` 指针，那么整个数组瞬间就化身为一张隐式有向链表。

在这个隐式链表里有两个极其关键的事实。第一，由于数组里没有任何数字等于 0，所以节点 0 绝不会成为任何节点的后继，它天然是一条从环外出发的安全起点。第二，如果某个数字 $d$ 在数组里出现了两次或多次，就意味着至少有两个不同的下标同时把 `next` 指针指向了同一个节点 $d$——翻译成链表的语言，节点 $d$ 的入度至少为 2，它正是整条链表的「入环第一个节点」！

一旦看透了这个巧妙的映射，原题就彻底等价于经典的「环形链表 II」（寻找环的入口），我们可以直接套用 Floyd 龟兔快慢指针算法。第一阶段让慢指针 `slow` 和快指针 `fast` 同时从起点 0 出发，每轮慢指针走一步 `slow = nums[slow]`，快指针连走两步 `fast = nums[nums[fast]]`，直到它们在环内某处相遇。第二阶段把慢指针 `slow` 放回起点 0，保持 `fast` 留在相遇点，然后两个指针改为同样每次只走一步。根据快慢指针的经典距离推导，当它们再次碰头时，所站的位置就必定是环的入口节点，也就是我们要找的那个重复数字。全程不改数组、不开额外空间，时间严格线性。

## 手算推演示例

我们来跟踪数组 `nums = [2, 4, 1, 3, 2]`（下标 0 到 4）对应的隐式链表跳转关系。从起点 0 出发，链路是 `0 -> 2 -> 1 -> 4 -> 2`，可以看到节点 2 正是环 `2 -> 1 -> 4 -> 2` 的入口。

第一阶段寻找环内相遇点，初始 `slow = 0, fast = 0`。第 1 步，慢指针走到 `nums[0] = 2`，快指针连跳两步走到 `nums[nums[0]] = nums[2] = 1`。第 2 步，慢指针走到 `nums[2] = 1`，快指针走到 `nums[nums[1]] = nums[4] = 2`。第 3 步，慢指针走到 `nums[1] = 4`，快指针走到 `nums[nums[2]] = nums[1] = 4`。两者在节点 4 成功相遇！

第二阶段把 `slow` 重置回起点 0，`fast` 留在节点 4，随后双方同速前进。只需走 1 步，`slow = nums[0] = 2`，`fast = nums[4] = 2`，两位指针恰好在节点 2 再次碰面，算法返回重复数字 2。

**复杂度分析**: `O(n)` / `O(1)` — 第一阶段快慢指针在进入环后最多转完一圈即相遇，第二阶段同步行进至环入口最多走环外路径长度步，两阶段总步数均为线性级别，时间复杂度为 O(n)；全程只维护两个下标指针，空间复杂度为 O(1)。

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

**Q: 为什么第二阶段把慢指针放回 0 后，和快指针同步走一定刚好在环入口相遇？**

设从起点 0 到环入口的距离是 a，环的周长是 c，第一阶段相遇点距离环入口走了 b 步。慢指针共走了 a + b 步，快指针速度是慢指针两倍所以走了 2(a + b) 步，两者步数差必然是环周长的整数倍，即 a + b = k * c，移项得 a = (k - 1) * c + (c - b)。这意味着从起点走 a 步到达入口时，从相遇点出发走完剩下的 c - b 步并多转 k - 1 圈，也恰好同步抵达环入口。

**Q: 如果不使用快慢指针，还有哪些满足 O(1) 空间且不修改原数组的解法？**

可以用「值域二分查找」结合抽屉原理：在数值区间 [1, n] 上取中点 mid，每次遍历数组统计小于等于 mid 的元素个数 count。如果 count > mid，说明 [1, mid] 区间里挤进了超过 mid 个数，重复数必然落在左半区间，反之落在右半区间。这种写法时间复杂度是 O(n log n)，空间复杂度也是 O(1)，非常容易在面试中作为备选思路展示。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
