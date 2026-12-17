# #128 最长连续序列 (Longest Consecutive Sequence)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/128-longest-consecutive-sequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/128-longest-consecutive-sequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/longest-consecutive-sequence/](https://leetcode.cn/problems/longest-consecutive-sequence/)

最长连续序列（LC 128）利用哈希集合在 O(n) 时间内解决无序数组的连续数值统计问题。核心技巧是仅对满足 x - 1 不在集合中的序列起点向后扩展，确保每个数字至多被访问两次，时间与空间复杂度均为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | hash | `O(n)` | `O(n)` |

## 题目核心要求

给定一个元素顺序被打乱的整数数组，我们需要在其中找出由数值连续递增（每次恰好加 1）的数字组成的最长序列，并返回它的长度。这些数字在原数组里不必相邻，而且算法必须在线性时间 O(n) 内完成计算。

如果不限制时间复杂度，我们最容易想到的做法是先把数组从小到大排序，再从头到尾遍历一遍统计连续递增的长度。可是通用比较排序本身就需要 O(n log n) 的时间，这就直接违反了题目要求的 O(n) 上限。

要想跳过排序又能迅速知道某个数字后面有没有紧挨着的下一个数，我们需要把所有数字先放进一个哈希集合里。哈希集合不仅自带去重效果，还能让我们在 O(1) 均摊时间内确认任意数值是否存在。不过如果对集合里的每一个数字都盲目地往后数 `x + 1`、`x + 2`，那么一条长度为 k 的连续序列就会被从头到尾重复数 k 遍，整体时间又会退化回 O(n²)。

破局的关键其实非常优雅，那就是我们只从每一段连续序列的「真正起点」开始向后计数。怎么判断一个数字 `x` 是不是起点呢？我们只需要查一下 `x - 1` 是否存在于哈希集合中。如果 `x - 1` 也在集合里，说明 `x` 只是某条连续链条中间的一环，我们直接跳过它就行；只有当 `x - 1` 不在集合里时，`x` 才是一条连续序列的排头兵，这时我们才沿着 `x + 1`、`x + 2` 一直数到中断为止。

写代码时还有一个很容易被忽略的性能细节。我们在外层循环里应该去遍历去重后的哈希集合，而不是去遍历原始数组。假如原数组里包含一万个重复的序列起点，直接遍历原数组就会让同一个起点重复触发一万次向后统计，导致超时。另外空数组需要直接返回 0，而遍历集合的写法天然就能正确返回 0。

## 手算推演示例

我们以数组 `[12, 5, 19, 6, 4, 7]` 为例。程序先把全部元素存入哈希集合 `{12, 5, 19, 6, 4, 7}`，然后依次检查集合中的每个数字。

遇到 `12` 时，集合里没有 `11`，说明 `12` 是起点，我们往后查找 `13` 失败，记录长度 `1`。遇到 `5` 时，集合里存在 `4`，说明 `5` 不是起点，我们直接跳过。遇到 `19` 时，集合里没有 `18`，往后查找 `20` 失败，长度仍为 `1`。遇到 `6` 时，集合里存在 `5`，同样跳过。

接着来到 `4`，集合里不存在 `3`，于是 `4` 作为真正的起点开始向后延伸：我们连续在集合里找到 `5`、`6`、`7`，直到 `8` 不存在时停下，测出长度为 `4`，刷新最长纪录。最后检查 `7`，因为 `6` 存在所以跳过。整个过程每个元素最多被内部循环访问一次，最终返回 `4`。

**复杂度分析**: `O(n)` / `O(n)` — 构建哈希集合耗时 O(n)。在随后的遍历中，只有每条连续序列的最小元素才会进入内层 while 循环，每条序列里的元素合起来只会被内层循环访问一次，因此所有外层和内层操作加起来是严格的 O(n)。哈希集合存储去重后的全部元素，空间复杂度为 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def longest_consecutive(nums: List[int]) -> int:
    num_set = set(nums)
    longest = 0
    for num in num_set:
        if num - 1 not in num_set:
            current = num
            streak = 1
            while current + 1 in num_set:
                current += 1
                streak += 1
            longest = max(longest, streak)
    return longest
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function longestConsecutive(nums) {
  const numSet = new Set(nums);
  let longest = 0;
  for (const num of numSet) {
    if (!numSet.has(num - 1)) {
      let current = num;
      let streak = 1;
      while (numSet.has(current + 1)) {
        current++;
        streak++;
      }
      if (streak > longest) {
        longest = streak;
      }
    }
  }
  return longest;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function longestConsecutive(nums: number[]): number {
  const numSet = new Set<number>(nums);
  let longest = 0;
  for (const num of numSet) {
    if (!numSet.has(num - 1)) {
      let current = num;
      let streak = 1;
      while (numSet.has(current + 1)) {
        current++;
        streak++;
      }
      if (streak > longest) {
        longest = streak;
      }
    }
  }
  return longest;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> numSet = new HashSet<>();
        for (int num : nums) {
            numSet.add(num);
        }
        int longest = 0;
        for (int num : numSet) {
            if (!numSet.contains(num - 1)) {
                int current = num;
                int streak = 1;
                while (numSet.contains(current + 1)) {
                    current++;
                    streak++;
                }
                longest = Math.max(longest, streak);
            }
        }
        return longest;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <unordered_set>
#include <vector>
using namespace std;

class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> numSet(nums.begin(), nums.end());
        int longest = 0;
        for (int num : numSet) {
            if (!numSet.count(num - 1)) {
                int current = num;
                int streak = 1;
                while (numSet.count(current + 1)) {
                    current++;
                    streak++;
                }
                longest = max(longest, streak);
            }
        }
        return longest;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func longestConsecutive(nums []int) int {
	numSet := make(map[int]struct{}, len(nums))
	for _, num := range nums {
		numSet[num] = struct{}{}
	}
	longest := 0
	for num := range numSet {
		if _, hasPrev := numSet[num-1]; !hasPrev {
			current := num
			streak := 1
			for {
				if _, hasNext := numSet[current+1]; !hasNext {
					break
				}
				current++
				streak++
			}
			if streak > longest {
				longest = streak
			}
		}
	}
	return longest
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 代码里明明有一层 for 循环套着一层 while 循环，为什么总时间复杂度仍然是 O(n)？**

关键在于 if 判断条件挡住了所有非起点元素。每条互不相交的连续序列都只有一个真正的起点，因此原集合中的任意数字最多只会被外层 for 访问一次，并且最多只会被内层 while 推进一次。摊到全局来看，内层 while 的总执行次数严格不超过 n。

**Q: 如果不遍历去重后的集合而是直接遍历原数组 `nums`，会出什么问题？**

如果输入数组包含大量重复的序列起点，比如连续出现十万个 1 后面跟着 2 到 100000，那么每遇到一个重复的 1，程序都会重新触发一遍从 1 数到 100000 的过程，时间复杂度会瞬间恶化到 O(n²)。遍历去重后的集合就能从根源避免重复统计。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
