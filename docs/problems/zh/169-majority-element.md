# #169 多数元素 (Majority Element)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/169-majority-element?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/169-majority-element?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/majority-element/](https://leetcode.cn/problems/majority-element/)

多数元素问题通过 Boyer-Moore 摩尔投票法在 O(n) 时间与 O(1) 空间内解决。算法维护当前候选人及净票数，遇相同元素加一票、不同元素抵消一票并在归零时切换候选人，严格过半的多数元素必然笑到最后。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | tricks | `O(n)` | `O(1)` |

## 题目核心要求

给定一个长度为 n 的整数数组 nums，题目保证其中一定存在一个出现次数严格超过 n / 2 的「多数元素」。请你在 O(n) 时间与 O(1) 额外空间内找出这个元素。例如在数组 [5, 2, 5, 5, 3, 5, 2] 中，数字 5 出现了 4 次，超过总数的一半，因此返回 5。

用哈希表计数或把数组排序后直接取正中间下标 `nums[n / 2]`，虽然都能正确解出这道题，但前者需要 $O(n)$ 空间，后者需要 $O(n \log n)$ 时间。如果面试官紧接着要求你做到线性时间加上常数空间，就要祭出大名鼎鼎的「摩尔投票法」（Boyer-Moore Voting Algorithm）。

理解摩尔投票法不需要背公式，我们可以把它想象成一场「不同阵营两两同归于尽」的擂台赛。因为多数元素的人数严格超过全场总人数的一半，这意味着即使把所有其他阵营的选手全都联合起来，每个人每次拉着一个多数元素选手一起离场，当所有其他阵营都耗光之后，场上站到最后的依然必定是多数元素的人！更妙的是，如果中途有两个非多数元素的不同阵营互相抵消了，对多数元素来说反而是白捡便宜，它最终胜出的优势只会更大。

落实到代码里，我们只需要维护两个变量：当前站在擂台上的候选人 `candidate`，以及他当前积累的领先票数 `votes`。遍历数组中的每一个数字 `num` 时，先判断 `votes` 是否已经归零。如果 `votes === 0`，说明前面所有人都已经两两抵消清场了，我们就直接请当前数字 `num` 站上擂台，把 `candidate` 切换为 `num`。接下来只要 `num === candidate`，就说明来了同阵营援军，把 `votes` 加 1；如果 `num !== candidate`，就说明来了对手，双方一换一把 `votes` 减 1。

整轮遍历结束时，因为题目保证多数元素一定存在，所以最终留在 `candidate` 里的那个值必然就是真正的多数元素。整个过程只做了一次线性遍历和两个变量更新，极其优雅。

## 手算推演示例

我们用数组 `[5, 2, 5, 5, 3, 5, 2]`（长度 7）来跟踪擂台票数的变化。初始时 `candidate = 0`、`votes = 0`。

第 0 位是 5，`votes` 为 0，于是 5 登台成为 `candidate = 5`，`votes` 变为 1。第 1 位是 2，与 5 不同阵营，一换一后 `votes` 降为 0。

来到第 2 位是 5，此时 `votes` 正好为 0，5 重新登台成为 `candidate = 5`，`votes` 变为 1。第 3 位又是 5，同阵营增援，`votes` 涨到 2。第 4 位是 3，抵消一票后 `votes` 变为 1。

第 5 位是 5，同阵营再增援，`votes` 回到 2。最后第 6 位是 2，抵消一票后 `votes` 停留在 1，擂台上的 `candidate` 始终稳稳保持为 5。循环结束，返回 5。

**复杂度分析**: `O(n)` / `O(1)` — 算法对数组进行一次顺序遍历，每个元素执行常数次比较与加减运算，时间复杂度为 O(n)；仅使用候选人和票数两个变量，空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def majority_element(nums: list[int]) -> int:
    candidate = 0
    votes = 0
    for num in nums:
        if votes == 0:
            candidate = num
        votes += 1 if num == candidate else -1
    return candidate
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function majorityElement(nums) {
  let candidate = 0;
  let votes = 0;
  for (const num of nums) {
    if (votes === 0) {
      candidate = num;
    }
    votes += num === candidate ? 1 : -1;
  }
  return candidate;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function majorityElement(nums: number[]): number {
  let candidate = 0;
  let votes = 0;
  for (const num of nums) {
    if (votes === 0) {
      candidate = num;
    }
    votes += num === candidate ? 1 : -1;
  }
  return candidate;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int majorityElement(int[] nums) {
        int candidate = 0;
        int votes = 0;
        for (int num : nums) {
            if (votes == 0) {
                candidate = num;
            }
            votes += (num == candidate) ? 1 : -1;
        }
        return candidate;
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
    int majorityElement(vector<int>& nums) {
        int candidate = 0;
        int votes = 0;
        for (int num : nums) {
            if (votes == 0) {
                candidate = num;
            }
            votes += (num == candidate) ? 1 : -1;
        }
        return candidate;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func majorityElement(nums []int) int {
	candidate, votes := 0, 0
	for _, num := range nums {
		if votes == 0 {
			candidate = num
		}
		if num == candidate {
			votes++
		} else {
			votes--
		}
	}
	return candidate
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果题目不保证数组里一定存在多数元素，摩尔投票法该怎么补充验证？**

只需要在投票结束后再额外线性遍历一遍数组，数一数最终胜出的 candidate 究竟出现了多少次：只有当它的真实出现次数严格大于 n / 2 时才返回它，否则说明不存在多数元素。整体时间仍然是 O(n)，空间依然是 O(1)。

**Q: 如果题目扩展成找出所有出现次数超过 n / 3 的元素（多数元素 II），投票法还能用吗？**

完全可以。出现次数超过 n / 3 的元素最多只可能有 2 个，所以我们同时维护两个候选人和对应的两张票数，每次遇到与两者都不同的元素时让两个候选人的票数同时减 1（相当于三个不同元素一组抵消），最后再遍历一遍校验这两位候选人的真实次数即可。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
