# 滑动窗口 (Sliding Window)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

滑动窗口（Sliding Window）是用左右双指针维护动态区间，单次遍历把 O(n²) 暴力子串/子数组查找降到 O(n)。时间复杂度为 O(n)，空间复杂度为 O(k)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(k)` | `O(n)` |

![滑动窗口 Whiteboard Diagram](../../../../assets/whiteboard/slidingWindow-zh.jpg)

## 一句话听懂滑动窗口

把数组或字符串想象成一长排商店，你手里举着一个可以伸缩的木框，从左往右滑。

右边框 `R` 负责「进货」（把新元素放进窗口），一旦窗口里出现违规情况（比如有重复字符、或者总和超标了），左边框 `L` 就往右缩「退货」，直到窗口重新合法。

整个过程里，`L` 和 `R` **都只往右走、绝不回头**，各自最多走 $n$ 步，所以总时间稳稳是 $O(n)$！

## 什么时候立刻想到滑动窗口？

只要题目同时满足下面 3 个特征，90% 就是滑动窗口：

1. 操作对象是 **连续子数组** 或 **连续子串**（注意不是不连续的子序列！）。
2. 要找「最长 / 最短 / 个数」等极值。
3. 窗口具有 **单调性**：右扩会让某个指标变大（或更接近达标），左缩会让指标变小（适合非负数组、字符计数）。

## 万能 4 步模板（背熟直接秒杀 10 道中等/困难题）

无论做「无重复字符的最长子串（LC 3）」还是困难题「最小覆盖子串（LC 76）」，骨架完全一样：

1. **右指针进窗口**：更新窗口内的计数 / 和。
2. **判断左边界是否要收缩**：用 `while (窗口不合法 / 已满足条件)` 收缩 `L`。
3. **移除左边界元素**：同步扣掉 `nums[L]` 对窗口状态的影响，`L++`。
4. **更新最优答案**：求最长通常在收缩完（窗口合法时）更新；求最短通常在收缩循环内部（窗口达标时）更新。

## 常见踩坑：数组里有负数怎么办？

如果题目里有负数，右扩时窗口和不一定变大，左缩时也不一定变小，单调性就失效了！遇到带负数的「和为 K 的子数组」，别硬套滑窗，立刻换 **前缀和 + 哈希表**（LC 560）。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def length_of_longest_substring(s: str) -> int:
    seen: set[str] = set()
    left = best = 0
    for right, ch in enumerate(s):
        while ch in seen:
            seen.remove(s[left])
            left += 1
        seen.add(ch)
        best = max(best, right - left + 1)
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 3: 无重复字符的最长子串
function lengthOfLongestSubstring(s) {
  const seen = new Set();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }
    seen.add(s[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function lengthOfLongestSubstring(s: string): number {
  const seen = new Set<string>();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left++]);
    }
    seen.add(s[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SlidingWindow {
    public static int lengthOfLongestSubstring(String s) {
        Set<Character> seen = new HashSet<>();
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            while (seen.contains(c)) {
                seen.remove(s.charAt(left++));
            }
            seen.add(c);
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <unordered_set>
#include <algorithm>

int lengthOfLongestSubstring(const std::string& s) {
    std::unordered_set<char> seen;
    int left = 0, best = 0;
    for (int right = 0; right < (int)s.size(); ++right) {
        while (seen.count(s[right])) seen.erase(s[left++]);
        seen.insert(s[right]);
        best = std::max(best, right - left + 1);
    }
    return best;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func LengthOfLongestSubstring(s string) int {
	seen := make(map[byte]bool)
	left, best := 0, 0
	for right := 0; right < len(s); right++ {
		for seen[s[right]] {
			delete(seen, s[left])
			left++
		}
		seen[s[right]] = true
		if cur := right - left + 1; cur > best {
			best = cur
		}
	}
	return best
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <string.h>

int lengthOfLongestSubstring(const char *s) {
    int freq[128] = {0}, left = 0, best = 0;
    int n = (int)strlen(s);
    for (int right = 0; right < n; right++) {
        freq[(unsigned char)s[right]]++;
        while (freq[(unsigned char)s[right]] > 1) {
            freq[(unsigned char)s[left++]]--;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    return best;
}
```

</details>

## 配套 LeetCode 真题

- [#3 无重复字符的最长子串](https://leetcode.cn/problems/longest-substring-without-repeating-characters/) (Medium)
- [#76 最小覆盖子串](https://leetcode.cn/problems/minimum-window-substring/) (Hard)
- [#209 长度最小的子数组](https://leetcode.cn/problems/minimum-size-subarray-sum/) (Medium)
- [#438 找到字符串中所有字母异位词](https://leetcode.cn/problems/find-all-anagrams-in-a-string/) (Medium)

## 常见问题 (FAQ)

**Q: 滑动窗口 的时间和空间复杂度分别是多少？**

滑动窗口 的核心时间复杂度为 O(n)，空间复杂度为 O(k)。

**Q: 零基础怎么最快掌握 滑动窗口？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 滑动窗口？**

用左右双指针维护动态区间，单次遍历把 O(n²) 暴力子串/子数组查找降到 O(n)。 遇到 滑动窗口、Sliding Window、slidingWindow 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 滑动窗口 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
