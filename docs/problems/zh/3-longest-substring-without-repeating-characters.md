# #3 无重复字符的最长子串 (Longest Substring Without Repeating Characters)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/longest-substring-without-repeating-characters/](https://leetcode.cn/problems/longest-substring-without-repeating-characters/)

无重复字符的最长子串（LC 3）是变长滑动窗口入门基石。用哈希表记下字符最近下标并锁死左边界只进不退，单趟遍历就能以 O(n) 时间、O(min(n, m)) 空间求解。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | sliding-window | `O(n)` | `O(min(n, m))` |

## 题目核心要求

给你一段字符串，要在里面找出不包含任何重复字符的最长连续子串，最后返回它的长度。要注意子串必须是原字符串里紧挨着的连续片段，不能跳着挑字符拼凑。

## 为什么暴力重试太浪费

假如鱼皮在「编程导航」办了一场连续打卡活动，手里有一长串每天的学习主题编号，现在想截出最长的一段「每天主题都不重样」的连续日子。

最笨的办法是把每一天都当成起点，一天天往后数，顺手拿个集合检查有没有重样。一旦撞见重复主题，又退回下一个起点从头再数，最坏情况下耗时达到 $O(n^2)$，前面好不容易确认过「没重复」的成果全白费了。

## 伸缩窗口一步跳到位

咱们仔细想想，干嘛非得退回去从头数呢？

假设你手里拿着一个能伸缩的放大镜，此刻框住的 `[left, right - 1]` 这一段里全是互不相同的字符。现在右边界 `right` 往右伸了 1 格，新吃进来一个字符 `ch`，偏偏和窗口里的某个老面孔撞车了。

如果把左边界 `left` 傻傻地往右挪 1 格，那个老面孔大概率还赖在窗口里，照样不合法。最干脆的办法，是让 `left` **直接一步跳到那个老面孔上次出现位置的下一格**，窗口瞬间洗干净，而右边界 `right` 压根不需要往回退！

为了实现这种「瞬移」，咱们备一张哈希表 `lastSeen`，专门记录每个字符最近一次露面的下标。`right` 一路往右走，每次碰到新字符 `ch` 就查一下 `lastSeen`，只要它之前来过、并且上次露面的位置还在当前窗口内部（大于等于 `left`），就把 `left` 直接跳到 `lastSeen[ch] + 1`，接着把 `ch` 的最新下标更新进去，再拿当前窗口长度 `right - left + 1` 去刷新最大值。

## 人人都踩过的倒车坑

写这道题时，十个初学者里有九个踩过这个坑，千万别把 `left` 直接无脑赋值为 `lastSeen[ch] + 1`！

**窗口的左边界 `left` 必须只能往右进，绝对不能往左倒车。**

因为哈希表里还留着早就被甩出窗口的陈旧记录。如果此刻新来的字符虽然在哈希表里有存档，可那个旧下标早就落在 `left` 左边了，你贸然把 `left` 改成 `lastSeen[ch] + 1`，左边界反而往回倒了一大截，把早就扔掉的重复字符又框回了窗口里！

只要加上 `lastSeen[ch] >= left` 的把关（或者直接写 `left = Math.max(left, lastSeen[ch] + 1)`），就能彻底锁死左边界的单调前进。

## 手算推演示例

咱们拿字符串 `"abcbda"` 亲身感受一下「防倒车」有多妙。开局 `left = 0`，`best = 0`，哈希表是空的。

`right` 依次走过 `0`（`a`）、`1`（`b`）、`2`（`c`），一路畅通无阻。哈希表记下 `a -> 0`、`b -> 1`、`c -> 2`，当前窗口是 `"abc"`，最长纪录更新为 `3`。

走到 `right = 3` 时撞上了重复字符 `b`。查哈希表发现 `b` 上次出现在下标 `1`，而且 `1 >= left(0)` 确实在窗口里，于是 `left` 一步跳到 `1 + 1 = 2`。咱们顺手把 `b` 的下标更新成 `3`，此时窗口缩成 `"cb"`，长度是 `2`。

接着走到 `right = 4`（`d`），没有撞车，窗口拉长成 `"cbd"`，长度回到 `3`。

最精彩的一幕出现在 `right = 5`（`a`）。虽然哈希表里记着 `a` 上次在下标 `0`，但 `0` 小于当前的 `left(2)`，说明老 `a` 早就滑出窗口了，所以 `left` 稳稳停在 `2` 纹丝不动！把 `a` 更新为 `5` 后，窗口变成 `"cbda"`，长度刷新为 `4`，整趟结束直接返回 `4`。

**复杂度分析**: `O(n)` / `O(min(n, m))` — 右指针从左到右严格把字符串扫了 1 遍，每一步查哈希表和更新下标都是 O(1) 均摊耗时，所以总时间复杂度是 O(n)。假设字符集一共有 m 种不同字符，哈希表最多存下 min(n, m) 条记录，因此额外空间复杂度为 O(min(n, m))。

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

**Q: 题目如果保证只会出现标准 ASCII 字符，能不能把哈希表换成固定数组来提速？**

完全可以，而且非常推荐。直接开一个长度为 `128`、初始全填 `-1` 的整型数组，拿字符的 ASCII 码当下标直接寻址，既省掉了哈希计算和碰撞开销，又把额外空间严格锁死在 O(1)，实际跑起来通常比哈希表快一大截。

**Q: 面试官如果追问，不仅要返回最大长度，还要把那个最长子串本身吐出来怎么改？**

特别简单，只要多加 1 个变量 `bestStart`，每次刷新最大长度 `best` 时顺手把当时的 `left` 记下来就行。等循环全部跑完，最后调用一次 `s.slice(bestStart, bestStart + best)` 截取出来，全程不在循环里拼字符串，时间复杂度照样保持 O(n)。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
