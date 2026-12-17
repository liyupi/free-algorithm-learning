# #169 多数元素 (Majority Element)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/169-majority-element?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/169-majority-element?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/majority-element/](https://leetcode.cn/problems/majority-element/)

多数元素用摩尔投票法就能做到 O(n) 时间和 O(1) 空间，维护候选人和净胜票数，遇同阵营加 1、不同阵营一换一抵消、归零换人，严格过半的元素必然笑到最后。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | tricks | `O(n)` | `O(1)` |

## 题目核心要求

给你一个长度为 n 的整数数组 nums，题目保证里面一定藏着一个出现次数严格超过 n / 2 的「多数元素」。要求你在 O(n) 时间和 O(1) 额外空间内把它揪出来。比如在 [5, 2, 5, 5, 3, 5, 2] 里，数字 5 出现了 4 次，超过总数 7 的一半，返回 5。

## 怎么理解摩尔投票法

用哈希表统计次数需要 $O(n)$ 空间，把数组排完序再拿正中间的 `nums[n / 2]` 需要 $O(n \log n)$ 时间。如果面试官追问怎么做到 $O(n)$ 时间加上 $O(1)$ 空间，就轮到「摩尔投票法」（Boyer-Moore Voting）登场了。

别去死背代码，咱们把画面想成鱼皮在鱼厂群里投票选团建吃啥，规则改成「不同选项两两抵消离场」。

因为多数元素的人数严格超过全场一半，就算把其他所有阵营的人全绑在一起，每个人拉着一位多数元素选手一换一同归于尽，等其他阵营全都拼光了，场上站到最后的铁定还是多数元素！

**更妙的是，万一中途有两个非多数元素的阵营先互相抵消了，多数元素相当于白捡便宜，胜出优势只会更大。**

## 两个变量搞定擂台抵消

落到代码上，咱们只需要两个变量，一个是当前站在擂台上的候选人 `candidate`，另一个是他手里的净胜票数 `votes`。

遍历数组里的每个数字 `num` 时，先瞄一眼 `votes` 是不是归零了。只要 `votes === 0`，说明前面出场的人早就两两抵消清场了，程序就直接请当前数字 `num` 登台，把 `candidate` 切换成 `num`。

接下来判断阵营就行。要是 `num === candidate`，说明来了自己人，把 `votes` 加 1；要是 `num !== candidate`，说明来了对手，双方一换一把 `votes` 减 1。

整趟循环跑完，题目已经保证多数元素一定存在，所以最后稳稳站在擂台上的 `candidate` 必定就是正确答案。

## 手算推演示例

咱们拿数组 `[5, 2, 5, 5, 3, 5, 2]`（长度 7）走一遍擂台变化，开局 `candidate = 0`、`votes = 0`。

第 0 位是 5，因为 `votes` 为 0，5 直接登台成为 `candidate = 5`，`votes` 涨到 1。第 1 位是 2，阵营不同，一换一后 `votes` 掉回 0。

来到第 2 位是 5，此时 `votes` 正好归零，5 重新登台成为 `candidate = 5`，`votes` 变成 1。第 3 位还是 5，自己人增援，`votes` 涨到 2。第 4 位是 3，抵消一票，`votes` 降到 1。

第 5 位是 5，再加一票，`votes` 回到 2。最后第 6 位是 2，抵消一票后 `votes` 停在 1，台上站着的 `candidate` 依然稳稳是 5，循环结束返回 5。

**复杂度分析**: `O(n)` / `O(1)` — 程序按顺序遍历数组一次，每个元素只做一次比较和加减运算，时间复杂度是 O(n)。全程只用了候选人和票数两个变量，额外空间复杂度是 O(1)。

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

**Q: 要是题目不保证数组里一定有多数元素，摩尔投票法怎么补救？**

投票跑完后顺手再扫一遍数组，数数最终留下的 `candidate` 到底出现了几次。只有真实次数严格大于 `n / 2` 才返回它，不然就说明压根没有多数元素，时间和空间照样稳稳是 `O(n)` 和 `O(1)`。

**Q: 如果题目升级成找所有出现次数超过 n / 3 的元素（多数元素 II），还能投票吗？**

照样能用！出现次数超过 `n / 3` 的元素最多只可能有 2 个，所以我们同时盯两个候选人和两张票数，每次遇到跟这俩都不一样的数字就让两边票数同时减 1（相当于三个不同阵营一起抵消），最后再扫一遍验明正身就行。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
