# #3 无重复字符的最长子串 (Longest Substring Without Repeating Characters)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/longest-substring-without-repeating-characters/](https://leetcode.cn/problems/longest-substring-without-repeating-characters/)

无重复字符的最长子串（LC 3）是变长滑动窗口的必考入门题。利用哈希表记录字符最近下标并保证左边界只进不退，单次遍历即可在 O(n) 时间与 O(min(n, m)) 空间内求出最长无重复子串长度。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | sliding-window | `O(n)` | `O(min(n, m))` |

## 题目核心要求

给定一段字符串，我们需要找出其中不包含任何重复字符的最长连续子串，并返回这个子串的字符个数。注意子串必须是原字符串中紧挨在一起的连续片段，不能跳过中间的字符拼凑。

如果用最朴素的办法，我们会依次把每个位置当作起点，再向右逐个扩展并用集合检查有没有碰到重复字符。这种做法在最坏情况下要把每个后缀都重新检查一遍，时间复杂度会落到 O(n²)，白白浪费了大量已经确认过无重复的中间信息。

我们仔细体会一下为什么可以避免回头重来。假设当前从 `left` 到 `right - 1` 这段窗口里全是不重复的字符，现在右边界 `right` 新吃进来一个字符 `ch`，它恰好和窗口里的某个旧字符撞车了。此时如果我们只把 `left` 往前挪动一格，窗口里依然包着那个旧字符，还是不合法。真正有效的做法是把 `left` 直接跳到那个旧字符上一次出现位置的下一格，这样窗口一下子就恢复了完全无重复的干净状态，而且右边界 `right` 根本不需要往回退。

为了能让 `left` 一步跳到位，我们维护一张哈希表 `lastSeen`，专门记录每个字符最近一次出现的下标。随着 `right` 从左到右步步推进，每遇到一个字符 `ch`，我们就去查 `lastSeen` 里有没有它之前的记录。只要它之前出现过，并且上次出现的位置还在当前窗口内部（也就是大于等于 `left`），我们就立刻把 `left` 更新到 `lastSeen[ch] + 1`。接着我们把 `ch` 的最新下标写入哈希表，并用当前窗口长度 `right - left + 1` 去刷新最大值。

这里藏着一个几乎所有初学者都会踩一次的经典陷阱：千万不能把 `left` 直接赋值为 `lastSeen[ch] + 1`，而必须确保 `left` 只往右走、绝不往回退。因为哈希表里还留着早就被滑出窗口的陈旧字符记录，如果遇到一个早已在 `left` 左侧的旧字符却盲目更新 `left`，窗口左边界就会倒退回错误的位置，把别的重复字符重新框进窗口里。加上 `lastSeen[ch] >= left` 的判断（或者写成 `left = Math.max(left, lastSeen[ch] + 1)`），就能彻底锁死窗口左边界的单调性。

## 手算推演示例

我们拿字符串 `"abcbda"` 来体验一下左边界防倒退的精妙之处。初始时 `left = 0`，`best = 0`，哈希表为空。

当 `right` 依次走过 `0`（`a`）、`1`（`b`）、`2`（`c`）时，都没有发生冲突，哈希表记下 `a:0, b:1, c:2`，当前窗口是 `"abc"`，最长长度更新为 `3`。接着来到 `right = 3`，遇到重复字符 `b`，它在哈希表里的旧下标是 `1` 且 `1 >= left(0)`，于是 `left` 直接跳到 `1 + 1 = 2`，我们把 `b` 更新为 `3`，此时窗口变为 `"cb"`，长度为 `2`。

继续走到 `right = 4`（`d`），无重复，窗口变成 `"cbd"`，长度为 `3`。最精彩的时刻出现在 `right = 5`（`a`）：虽然 `a` 在哈希表里有记录 `0`，但是 `0` 小于当前的 `left(2)`，说明旧的 `a` 早就滑出窗口了，所以 `left` 保持在 `2` 不动。更新 `a:5` 后窗口变成 `"cbda"`，长度刷新为 `4`。遍历完毕，最终返回 `4`。

**复杂度分析**: `O(n)` / `O(min(n, m))` — 右指针从头到尾严格遍历字符串一次，每次哈希表查询和更新都是 O(1) 均摊时间，因此总时间复杂度为 O(n)。设字符集大小为 m，哈希表最多存放 min(n, m) 个不同字符，空间复杂度为 O(min(n, m))。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def length_of_longest_substring(s: str) -> int:
    last_seen = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    const len = right - left + 1;
    if (len > best) {
      best = len;
    }
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    const prev = lastSeen.get(ch);
    if (prev !== undefined && prev >= left) {
      left = prev + 1;
    }
    lastSeen.set(ch, right);
    const len = right - left + 1;
    if (len > best) {
      best = len;
    }
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> lastSeen = new HashMap<>();
        int left = 0;
        int best = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            Integer prev = lastSeen.get(ch);
            if (prev != null && prev >= left) {
                left = prev + 1;
            }
            lastSeen.put(ch, right);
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
#include <algorithm>
#include <string>
#include <unordered_map>
using namespace std;

class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        unordered_map<char, int> lastSeen;
        int left = 0;
        int best = 0;
        for (int right = 0; right < static_cast<int>(s.size()); right++) {
            char ch = s[right];
            auto it = lastSeen.find(ch);
            if (it != lastSeen.end() && it->second >= left) {
                left = it->second + 1;
            }
            lastSeen[ch] = right;
            best = max(best, right - left + 1);
        }
        return best;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func lengthOfLongestSubstring(s string) int {
	lastSeen := make(map[byte]int)
	left := 0
	best := 0
	for right := 0; right < len(s); right++ {
		ch := s[right]
		if prev, ok := lastSeen[ch]; ok && prev >= left {
			left = prev + 1
		}
		lastSeen[ch] = right
		if length := right - left + 1; length > best {
			best = length
		}
	}
	return best
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果题目保证只包含标准 ASCII 字符，能不能把哈希表换成固定数组提速？**

完全可以。我们可以开辟一个长度为 128、初始值全为 `-1` 的整型数组，用字符的 ASCII 码直接做下标。这样既彻底免去了哈希计算与冲突开销，又把空间严格锁定在常数 O(1)，在实际运行中通常比哈希表快不少。

**Q: 如果面试官追加要求不仅返回最大长度，还要返回那个最长的子串本身怎么改？**

我们只需要多维护一个变量 `bestStart` 记录刷新最大长度那一刻的 `left` 下标，循环结束后直接截取 `s.slice(bestStart, bestStart + best)` 即可，整个过程不需要在循环里反复拼接字符串，时间复杂度依然是 O(n)。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
