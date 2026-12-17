# #300 最长递增子序列 (Longest Increasing Subsequence)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/300-longest-increasing-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/300-longest-increasing-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/longest-increasing-subsequence/](https://leetcode.cn/problems/longest-increasing-subsequence/)

最长递增子序列的最优解法结合了贪心状态 tails 与二分查找。数组 tails[k] 维护长度为 k + 1 的递增子序列的最小结尾值，由于其天然有序，每个元素只需一次二分查找即可更新或扩展，总时间复杂度为 O(n log n)，空间复杂度为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n log n)` | `O(n)` |

## 题目核心要求

给定一个整数数组 nums，你可以从中删除任意数量的元素（也可以不删除），但不能打乱剩余元素的相对先后顺序。请你找出其中严格递增的最长子序列的长度。例如在数组 [4, 2, 5, 3, 7, 1, 8] 中，子序列 [2, 3, 7, 8] 严格递增且最长，因此结果是 4。

最先想到的动态规划思路其实很直观：我们定义 $dp[i]$ 表示以 $nums[i]$ 结尾的最长严格递增子序列长度。对每个位置 $i$，回头遍历它前面所有满足 $nums[j] < nums[i]$ 的位置 $j$，然后把 $dp[j] + 1$ 拿来更新 $dp[i]$。这套两层循环写起来干净利落，但它的时间复杂度是 $O(n^2)$，当数组规模扩大到十万级时就会显得力不从心。

如果我们想把时间复杂度压进 $O(n \log n)$，就需要换一个非常巧妙的视角来思考「什么样的递增子序列更有潜力长得更长」。假设现在已经找到了两个长度都是 3 的递增子序列，一个以 7 结尾，另一个以 3 结尾。面对后面尚未登场的数字，显然以 3 结尾的那个更有优势，因为任何能接在 7 后面的数也一定能接在 3 后面，而像 4、5、6 这样的数却只能接在 3 后面。

带着这份贪心直觉，我们维护一个数组 `tails`，其中 `tails[k]` 记录的是「目前所有长度为 $k + 1$ 的严格递增子序列中，结尾元素的最小值」。这个数组隐藏着一个非常迷人的数学性质：`tails` 本身一定是严格单调递增的。原因很简单，如果存在某个较长子序列的最小结尾反而小于等于较短子序列的最小结尾，那么我们直接截取这个较长子序列的前面一段，就立刻得到了一个结尾更小的短子序列，这与最小结尾的定义相互矛盾。

正因为 `tails` 永远保持严格递增，每当我们从原数组读入一个新数字 $x$ 时，就可以直接在 `tails` 中执行二分查找，寻找第一个大于或等于 $x$ 的位置 `left`。如果 `left` 等于 `tails` 的当前长度，说明 $x$ 比之前所有的最小结尾都大，我们可以把 $x$ 直接追加到 `tails` 末尾，让已知的最长长度加 1；如果找到了这样一个位置，我们就用更小的 $x$ 原地替换 `tails[left]`，在不缩短现有长度的前提下为后续数字留出更充裕的增长空间。整轮遍历结束后，`tails` 的长度就是严格递增子序列的最大长度。

## 手算推演示例

我们来用数组 `[4, 2, 5, 3, 7, 1, 8]` 手动演练 `tails` 数组的动态演变。初始时 `tails = []`。

读入 4，数组为空直接追加，`tails = [4]`。读入 2，二分找到第一个大于等于 2 的位置 0，用 2 替换 4，`tails = [2]`。读入 5，它比 2 大，追加到末尾，`tails = [2, 5]`。

接下来读入 3，二分在 `[2, 5]` 中定位到索引 1（元素 5），将其替换为更优秀的结尾 3，`tails = [2, 3]`。读入 7，比末尾 3 大，直接追加得到 `tails = [2, 3, 7]`。读入 1，二分定位到索引 0，替换 2 得到 `tails = [1, 3, 7]`。这里要特别留意，`[1, 3, 7]` 虽然并不是原数组中按原顺序出现的真实子序列，但它准确记录了「长度为 1 的最小结尾是 1，长度为 3 的最小结尾依然是 7」。最后读入 8，比 7 大，追加后变成 `tails = [1, 3, 7, 8]`。遍历结束，返回 `tails` 的长度 4。

**复杂度分析**: `O(n log n)` / `O(n)` — 算法遍历原数组的 n 个元素，对每个元素在单调递增的 tails 数组中执行一次二分查找，单次耗时 O(log n)，因此总时间复杂度为 O(n log n)；tails 数组最多存储 n 个元素，因此空间复杂度为 O(n)。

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

**Q: tails 数组最终保存的元素一定是原数组里的一个合法递增子序列吗？**

不一定。当后面出现一个很小的数并覆盖了 tails 前半段的值时，tails 里的元素顺序可能已经不满足原数组的先后下标关系。但它记录的长度以及每个长度对应的最优结尾值始终准确。如果需要还原出真正的一条最长递增子序列，可以额外保存每个位置的前驱索引数组并在最后倒推恢复。

**Q: 如果题目改成「最长非递减子序列」（允许相邻元素相等），代码只需要改哪里？**

只需要把二分查找从寻找第一个大于等于 num 的位置（lower_bound），改成寻找第一个严格大于 num 的位置（upper_bound），也就是把循环里的条件 tails[mid] < num 改成 tails[mid] <= num 即可。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
