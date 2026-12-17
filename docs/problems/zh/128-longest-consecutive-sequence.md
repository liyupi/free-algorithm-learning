# #128 最长连续序列 (Longest Consecutive Sequence)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/128-longest-consecutive-sequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/128-longest-consecutive-sequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/longest-consecutive-sequence/](https://leetcode.cn/problems/longest-consecutive-sequence/)

最长连续序列（LC 128）用哈希集合把无序数组的连续数值统计压进 O(n)。只从满足 x - 1 不在集合里的真正起点向后数数，保证每个数字最多被检查 2 次，时间和空间复杂度都是 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | hash | `O(n)` | `O(n)` |

## 题目核心要求

给你一个顺序完全打乱的整数数组，要求找出数值严格连续递增（每次恰好加 1）的最长数字序列，并返回它的长度。这些数字在原数组里不需要紧挨着，而且题目卡死了算法必须在 O(n) 线性时间内跑完。

## 排序为什么直接出局

如果不限制时间，这道题大伙儿闭着眼睛都能想到先排序。排完序从小到大扫一遍，数一数哪段连续递增最长就交卷了。

可惜通用排序最快也得花 $O(n \log n)$ 的时间，直接撞上了题目要求的 $O(n)$ 红线。咱们必须找个不排序也能飞速查「下一个数在不在」的办法。

## 只挑「排头兵」往后数

想象鱼皮把一整箱编号打乱的漫画单行本全倒在书桌上，里面混着第 12 卷、第 5 卷、第 19 卷、第 6 卷、第 4 卷、第 7 卷，现在想知道手里最长的一套连号漫画有几本。

想随时确认「第 `x + 1` 卷在不在桌上」，咱们先把全部卷号放进一个哈希集合。哈希集合既能顺手去重，又能让查询时间稳定在 $O(1)$。

不过千万别傻乎乎地对每本漫画都往后数 `x + 1`、`x + 2`。要是手里有 `4、5、6、7` 这一套，从 `4` 数一遍，从 `5` 又数一遍，从 `6` 还数一遍，一套长度 $k$ 的连号被反复盘查 $k$ 次，总耗时又退回 $O(n^2)$ 了。

破局的关键就一句话，咱们只认每一段连号的「真正起点」。

**怎么判断数字 `x` 是不是排头兵？去集合里查一下 `x - 1` 在不在就行。**

如果 `x - 1` 也在集合里，说明 `x` 前面还有大哥顶着，它只是链条中间的一环，咱们直接扭头跳过。只有当 `x - 1` 压根不存在时，`x` 才是一段连续序列的排头兵，这时咱们再沿着 `x + 1`、`x + 2` 放心往后数到断链为止。

## 容易踩雷的去重细节

写外层循环时有个非常隐蔽的性能坑，一定要去遍历去重后的哈希集合，别直接去遍历原数组 `nums`。

你想想，万一原数组里塞了 10 万个重复的 `1`，后面紧跟着 `2` 到 `100000`，你要是遍历原数组，每个 `1` 都会触发一遍从 `1` 数到 `100000` 的长跑，程序瞬间超时。老老实实遍历哈希集合，再加上空数组直接自然返回 `0`，整段代码既清爽又抗压。

## 手算推演示例

咱们拿打乱的数组 `[12, 5, 19, 6, 4, 7]` 手算一遍。先把所有数放进哈希集合 `{12, 5, 19, 6, 4, 7}`，接着挨个审视集合里的每个数。

先看 `12`，集合里没有 `11`，说明 `12` 是排头兵。往后查 `13` 没找到，记下长度 `1`。

再看 `5`，集合里正好有 `4`，说明 `5` 不是起点，直接跳过。接着看 `19`，集合里没有 `18`，往后查 `20` 落空，最长长度依然是 `1`。轮到 `6` 时，`5` 已经在集合里，继续直接跳过。

关键时刻来了，轮到 `4` 时，集合里找不到 `3`，它就是真正的排头兵！咱们一路往后查，连续命中 `5`、`6`、`7`，直到 `8` 查不到才停步，测出长度 `4`，刷新最长纪录。

最后瞄一眼 `7`，因为 `6` 存在所以直接跳过。整趟下来每个数最多只被内层循环数过 1 次，轻松返回答案 `4`。

**复杂度分析**: `O(n)` / `O(n)` — 把数组装进哈希集合需要 O(n) 时间。后面的遍历里，只有每段连续序列的最小起点才会进入内层 while 循环，所以全集合的每个元素最多被外层访问 1 次、被内层推进 1 次，总时间复杂度是严格的 O(n)。哈希集合存放去重后的元素，额外空间复杂度为 O(n)。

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

**Q: 代码里明明是 for 循环套着 while 循环，为什么总时间复杂度还是 O(n)？**

因为那个 if 判断把所有非起点元素全挡在了门外。每一段互不相交的连续序列只会有唯一一个起点，集合里任意一个数字最多只会被外层 for 扫到 1 次，并且最多只会被内层 while 顺着数到 1 次，平摊到全局，内层 while 的总执行次数绝不会超过 n。

**Q: 外层循环如果不遍历去重后的集合，改去遍历原数组 `nums` 会出什么问题？**

一旦原数组里混进大量重复的序列起点，比如连续放 10 万个 1，后面跟着 2 到 100000，每次碰到 1 都会把整段 10 万长度重新数一遍，时间复杂度直接崩成 O(n²)。改成遍历哈希集合，每个起点只会出发 1 次，从根上堵死超时风险。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
