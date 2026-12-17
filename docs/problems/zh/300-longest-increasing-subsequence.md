# #300 最长递增子序列 (Longest Increasing Subsequence)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/300-longest-increasing-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/300-longest-increasing-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/longest-increasing-subsequence/](https://leetcode.cn/problems/longest-increasing-subsequence/)

最长递增子序列的最优解法把贪心和二分结合在一起，用有序数组 tails 记录各长度子序列的最小结尾，每轮二分替换或追加，O(n log n) 时间和 O(n) 空间轻松拿下。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n log n)` | `O(n)` |

## 题目核心要求

给你一个整数数组 nums，你可以随手删掉里面任意几个数（也可以一个都不删），但不能打乱剩下数字原本的先后顺序。请你找出其中严格递增的最长子序列有多长。比如在 [4, 2, 5, 3, 7, 1, 8] 里，挑出 [2, 3, 7, 8] 就是最长的严格递增子序列，长度是 4。

## 常规 DP 为什么慢

好比鱼皮在面试鸭挑题刷，想顺着题单挑出一串「难度严格越来越高」的题，而且能挑越多越好。最容易想到的动态规划思路很直白，定义 $dp[i]$ 表示以 $nums[i]$ 结尾的最长递增子序列长度。

对每个位置 $i$，我们回头扫一遍前面所有比它小的 $nums[j]$，拿 $dp[j] + 1$ 刷新 $dp[i]$。这套双层循环很好写，但时间复杂度是 $O(n^2)$，数组一上十万级就跑不动了。

## 怎样的子序列更有前途

想把时间压进 $O(n \log n)$，咱们得换个角度想一件事，同样长度的递增子序列，哪一条更有潜力长得更长？

假设你手里现在有两条长度都是 3 的递增子序列，一条以 7 结尾，另一条以 3 结尾。面对后面还没出场的数字，肯定是以 3 结尾的更有优势啊！

因为任何能接在 7 后面的数，铁定也能接在 3 后面，可像 4、5、6 这些数字，却只能稳稳接在 3 后面。

**同样长度下，结尾数字越小，留给后面数字的增长空间就越大。**

## 用 tails 加二分查找

带着这份直觉，我们维护一个数组 `tails`，其中 `tails[k]` 存的是「目前所有长度为 $k + 1$ 的严格递增子序列里，结尾最小的那个值」。

这个数组自带一个很神奇的性质，`tails` 本身一定是严格递增排好序的。万一某个长子序列的最小结尾比短子序列还小，咱们把长子序列前面截一刀，不就白捡了个结尾更小的短子序列吗？这和「最小结尾」的定义自相矛盾。

既然 `tails` 天生有序，每读进一个新数 $x$，程序就能直接用二分查找定位第一个大于等于 $x$ 的位置 `left`。

如果 `left` 刚好到了数组末尾，说明 $x$ 比之前所有最小结尾都大，直接把它追加到 `tails` 后面，最长长度加 1。如果落在了数组中间，我们就拿更小的 $x$ 原地覆盖 `tails[left]`，既不缩短现有长度，又帮后面的数字腾出了更大空间。扫完整个数组，`tails` 的长度就是答案。

## 手算推演示例

咱们拿 `[4, 2, 5, 3, 7, 1, 8]` 盯一遍 `tails` 数组是怎么变的，开局 `tails = []`。

读进 4，数组还是空的，直接放进去变成 `[4]`。读进 2，二分找到第一个大于等于 2 的下标 0，把 4 替换成更小的 2，得到 `[2]`。读进 5，比末尾 2 大，追加到后面变成 `[2, 5]`。

读进 3，二分在 `[2, 5]` 里定位到下标 1（也就是 5），把它换成更有潜力的结尾 3，得到 `[2, 3]`。读进 7，比末尾 3 大，直接追加成 `[2, 3, 7]`。

读进 1，二分定位到下标 0，把 2 替换掉得到 `[1, 3, 7]`。注意哈，`[1, 3, 7]` 虽然不是原数组里按先后顺序出现的真实子序列，但它如实记着「长度 1 的最小结尾是 1、长度 3 的最小结尾仍是 7」。最后读进 8，比 7 大，追加成 `[1, 3, 7, 8]`，循环结束返回长度 4。

**复杂度分析**: `O(n log n)` / `O(n)` — 程序遍历原数组的 n 个元素，每个元素都在有序数组 tails 里做一次二分查找，单次耗时 O(log n)，总时间复杂度是 O(n log n)。数组 tails 最多装下 n 个数字，额外空间复杂度是 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from bisect import bisect_left

def length_of_lis(nums: list[int]) -> int:
    tails: list[int] = []
    for num in nums:
        idx = bisect_left(tails, num)
        if idx == len(tails):
            tails.append(num)
        else:
            tails[idx] = num
    return len(tails)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lengthOfLIS(nums) {
  const tails = [];
  for (const num of nums) {
    let left = 0;
    let right = tails.length;
    while (left < right) {
      const mid = (left + right) >>> 1;
      if (tails[mid] < num) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    if (left === tails.length) {
      tails.push(num);
    } else {
      tails[left] = num;
    }
  }
  return tails.length;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function lengthOfLIS(nums: number[]): number {
  const tails: number[] = [];
  for (const num of nums) {
    let left = 0;
    let right = tails.length;
    while (left < right) {
      const mid = (left + right) >>> 1;
      if (tails[mid] < num) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    if (left === tails.length) {
      tails.push(num);
    } else {
      tails[left] = num;
    }
  }
  return tails.length;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int lengthOfLIS(int[] nums) {
        int[] tails = new int[nums.length];
        int size = 0;
        for (int num : nums) {
            int left = 0;
            int right = size;
            while (left < right) {
                int mid = left + (right - left) / 2;
                if (tails[mid] < num) {
                    left = mid + 1;
                } else {
                    right = mid;
                }
            }
            tails[left] = num;
            if (left == size) {
                size++;
            }
        }
        return size;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        vector<int> tails;
        tails.reserve(nums.size());
        for (int num : nums) {
            auto it = lower_bound(tails.begin(), tails.end(), num);
            if (it == tails.end()) {
                tails.push_back(num);
            } else {
                *it = num;
            }
        }
        return static_cast<int>(tails.size());
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func lengthOfLIS(nums []int) int {
	tails := make([]int, 0, len(nums))
	for _, num := range nums {
		left, right := 0, len(tails)
		for left < right {
			mid := left + (right-left)/2
			if tails[mid] < num {
				left = mid + 1
			} else {
				right = mid
			}
		}
		if left == len(tails) {
			tails = append(tails, num)
		} else {
			tails[left] = num
		}
	}
	return len(tails)
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: tails 数组最后留下的元素，一定是原数组里的一条真实递增子序列吗？**

不一定哈。后面冒出一个很小的数把 `tails` 前半段盖掉之后，元素之间的先后下标可能早就对不上了，但它记录的长度和每个长度的最小结尾永远准确。真要还原出一条合法子序列，顺手多记一个前驱下标数组，最后从尾巴倒推回去就行。

**Q: 如果题目改成「最长非递减子序列」（允许相邻元素相等），代码要改哪一行？**

只改二分查找的条件就行，把找第一个大于等于 `num` 的位置（`lower_bound`）换成找第一个严格大于 `num` 的位置（`upper_bound`）。落到代码上，就是把 `tails[mid] < num` 改成 `tails[mid] <= num`。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
