# #76 最小覆盖子串 (Minimum Window Substring)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/76-minimum-window-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/76-minimum-window-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/minimum-window-substring/](https://leetcode.cn/problems/minimum-window-substring/)

最小覆盖子串（LC 76）是变长滑动窗口的经典难题。通过双指针交替执行右扩凑齐字符频次与左缩压榨最短长度，并用达标字符种类计数器 formed 避免每次遍历整张频次表，在 O(n + m) 时间与 O(1) 字符集空间内求得最短覆盖子串。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | substring | `O(n + m)` | `O(1)` |

## 题目核心要求

给定一段长字符串 `s` 和一段目标字符需求串 `t`，我们需要在 `s` 中找出长度最短的连续子串，使得该子串包含 `t` 里的所有字符，并且每个字符出现的次数都不少于它在 `t` 中出现的次数。如果 `s` 里不存在任何满足条件的子串，就返回空字符串。

如果暴力枚举主串 `s` 的每一对左右端点并检查里面是否凑齐了 `t` 的全部字符，时间复杂度会飙升到 O(n²m)。实际上这道题正是变长滑动窗口最具代表性的综合演练，掌握了它的「右扩找可行解、左缩求最优解」双节奏，几乎所有字符串窗口难题都能融会贯通。

我们先统计目标串 `t` 里每种字符分别需要几个，记录在数组 `need` 中，并用 `required` 记下 `t` 里一共有多少种不同的目标字符。接着我们在主串 `s` 上维护一个窗口 `[left, right]`，同时用 `window` 记录当前窗口内每种字符的个数，再用计数器 `formed` 表示「目前已经有几种目标字符在窗口里的数量达到了 `need` 的要求」。只要 `formed` 恰好等于 `required`，我们就知道当前窗口已经是一个完整覆盖 `t` 的可行解，完全不需要每次去把整张频次表全部核对一遍。

有了这套状态指标，整个算法就像呼吸一样分成「吸气扩张」和「呼气收缩」两个阶段。外层循环不断把右指针 `right` 向右推进，把新字符纳入 `window`；如果这个字符正是 `t` 需要的，而且纳入之后它的数量恰好从不够变成刚好达标（即 `window[c] === need[c]`），我们就把 `formed` 加一。一旦 `formed` 追平了 `required`，我们就进入内层 `while` 循环尝试把左指针 `left` 不断右移来压缩窗口：每次先用当前窗口长度刷新全局最短答案，再把即将移出的左端字符从 `window` 里减一；如果它刚好是一个目标字符且减一之前正好踩在达标线上，那么移出后就会跌破要求，我们把 `formed` 减一，窗口不再满足覆盖条件，内层收缩自然停止，继续交回给外层向右寻找下一个更短的窗口。

编码过程中最容易疏忽的两个地方值得提前打好预防针。第一，`formed` 只能在 `window[c]` 恰好等于 `need[c]` 的那一瞬间增加或减少，绝不能写成 `>=`，否则同一个目标字符在窗口里多出现几次就会把 `formed` 重复累加错乱。第二，如果目标串 `t` 比主串 `s` 更长或者本身为空，我们可以直接返回空字符串；另外在遍历过程中只记录最短窗口的起始下标和长度，直到循环完全结束后再执行一次截取，避免在循环内部反复拷贝子串拖慢速度。

## 手算推演示例

我们拿主串 `s = "XABYCBAZ"` 和目标串 `t = "ABC"` 来完整演练一遍。目标串需要 `A:1, B:1, C:1`，共 `required = 3` 种字符。

右指针从 `0` 开始扩张：吃进 `X`、`A`（`formed = 1`）、`B`（`formed = 2`）、`Y`、`C`（`formed = 3`）。此时 `right = 4`，窗口是 `"XABYC"`（长度 5），已经达标，立刻开始向右收缩 `left`。当 `left = 0` 时移出无关字符 `X`，窗口变成 `"ABYC"`（长度 4），更新最短纪录为 `[1, 4]`。继续移出 `left = 1` 的 `A` 时，`A` 的计数跌破需求，`formed` 降为 `2`，`left` 停在 `2`，收缩结束。

外层继续把右指针推到 `5`（`B`，此时窗口内有两个 `B`），再到 `6`（`A`，`formed` 重新回到 `3`）。当前窗口 `[2, 6]` 是 `"BYCBA"`（长度 5），再次进入收缩循环：移出 `left = 2` 的 `B` 后窗口里还有一个 `B`，依然达标；接着移出 `left = 3` 的 `Y`，依然达标，此时窗口 `[4, 6]` 变成 `"CBA"`（长度 3），一举刷新最短纪录！再移出 `left = 4` 的 `C` 后 `formed` 降为 `2`，收缩停止。最后右指针走到 `7`（`Z`）结束循环，截取 `[4, 7)` 返回最终答案 `"CBA"`。

**复杂度分析**: `O(n + m)` / `O(1)` — 统计目标串 `t` 耗时 O(m)。在主串 `s` 上，左指针 `left` 和右指针 `right` 都只向右移动而不回头，各自最多走 n 步，每步都是常数时间操作，所以总时间复杂度为 O(n + m)。对于固定 ASCII 字符集，两个长度为 128 的计数数组只占用 O(1) 额外空间（若推广到任意字符集则为 O(k)，其中 k 为不同字符种数）。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def min_window(s: str, t: str) -> str:
    if not t or len(s) < len(t):
        return ""
    need = [0] * 128
    win = [0] * 128
    required = 0
    for ch in t:
        code = ord(ch)
        if need[code] == 0:
            required += 1
        need[code] += 1

    left = 0
    formed = 0
    best_start = 0
    best_len = len(s) + 1

    for right, ch in enumerate(s):
        c = ord(ch)
        win[c] += 1
        if need[c] > 0 and win[c] == need[c]:
            formed += 1
        while formed == required:
            if right - left + 1 < best_len:
                best_len = right - left + 1
                best_start = left
            d = ord(s[left])
            if need[d] > 0 and win[d] == need[d]:
                formed -= 1
            win[d] -= 1
            left += 1

    return "" if best_len > len(s) else s[best_start : best_start + best_len]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function minWindow(s, t) {
  if (t.length === 0 || s.length < t.length) return "";
  const need = new Int32Array(128);
  const win = new Int32Array(128);
  let required = 0;
  for (let i = 0; i < t.length; i++) {
    const code = t.charCodeAt(i);
    if (need[code] === 0) required++;
    need[code]++;
  }
  let left = 0;
  let formed = 0;
  let bestStart = 0;
  let bestLen = Infinity;
  for (let right = 0; right < s.length; right++) {
    const c = s.charCodeAt(right);
    win[c]++;
    if (need[c] > 0 && win[c] === need[c]) {
      formed++;
    }
    while (formed === required) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      const d = s.charCodeAt(left);
      if (need[d] > 0 && win[d] === need[d]) {
        formed--;
      }
      win[d]--;
      left++;
    }
  }
  return bestLen === Infinity ? "" : s.slice(bestStart, bestStart + bestLen);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function minWindow(s: string, t: string): string {
  if (t.length === 0 || s.length < t.length) return "";
  const need = new Int32Array(128);
  const win = new Int32Array(128);
  let required = 0;
  for (let i = 0; i < t.length; i++) {
    const code = t.charCodeAt(i);
    if (need[code] === 0) required++;
    need[code]++;
  }
  let left = 0;
  let formed = 0;
  let bestStart = 0;
  let bestLen = Infinity;
  for (let right = 0; right < s.length; right++) {
    const c = s.charCodeAt(right);
    win[c]++;
    if (need[c] > 0 && win[c] === need[c]) {
      formed++;
    }
    while (formed === required) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      const d = s.charCodeAt(left);
      if (need[d] > 0 && win[d] === need[d]) {
        formed--;
      }
      win[d]--;
      left++;
    }
  }
  return bestLen === Infinity ? "" : s.slice(bestStart, bestStart + bestLen);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public String minWindow(String s, String t) {
        if (t.isEmpty() || s.length() < t.length()) return "";
        int[] need = new int[128];
        int[] win = new int[128];
        int required = 0;
        for (int i = 0; i < t.length(); i++) {
            char ch = t.charAt(i);
            if (need[ch] == 0) required++;
            need[ch]++;
        }
        int left = 0;
        int formed = 0;
        int bestStart = 0;
        int bestLen = Integer.MAX_VALUE;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            win[c]++;
            if (need[c] > 0 && win[c] == need[c]) {
                formed++;
            }
            while (formed == required) {
                if (right - left + 1 < bestLen) {
                    bestLen = right - left + 1;
                    bestStart = left;
                }
                char d = s.charAt(left);
                if (need[d] > 0 && win[d] == need[d]) {
                    formed--;
                }
                win[d]--;
                left++;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <climits>
#include <string>
using namespace std;

class Solution {
public:
    string minWindow(string s, string t) {
        if (t.empty() || s.size() < t.size()) return "";
        int need[128] = {0};
        int win[128] = {0};
        int required = 0;
        for (unsigned char ch : t) {
            if (need[ch] == 0) required++;
            need[ch]++;
        }
        int left = 0;
        int formed = 0;
        int bestStart = 0;
        int bestLen = INT_MAX;
        for (int right = 0; right < static_cast<int>(s.size()); right++) {
            unsigned char c = s[right];
            win[c]++;
            if (need[c] > 0 && win[c] == need[c]) {
                formed++;
            }
            while (formed == required) {
                if (right - left + 1 < bestLen) {
                    bestLen = right - left + 1;
                    bestStart = left;
                }
                unsigned char d = s[left];
                if (need[d] > 0 && win[d] == need[d]) {
                    formed--;
                }
                win[d]--;
                left++;
            }
        }
        return bestLen == INT_MAX ? "" : s.substr(bestStart, bestLen);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func minWindow(s string, t string) string {
	if len(t) == 0 || len(s) < len(t) {
		return ""
	}
	var need, win [128]int
	required := 0
	for i := 0; i < len(t); i++ {
		ch := t[i]
		if need[ch] == 0 {
			required++
		}
		need[ch]++
	}
	left, formed := 0, 0
	bestStart := 0
	bestLen := len(s) + 1
	for right := 0; right < len(s); right++ {
		c := s[right]
		win[c]++
		if need[c] > 0 && win[c] == need[c] {
			formed++
		}
		for formed == required {
			if right-left+1 < bestLen {
				bestLen = right - left + 1
				bestStart = left
			}
			d := s[left]
			if need[d] > 0 && win[d] == need[d] {
				formed--
			}
			win[d]--
			left++
		}
	}
	if bestLen > len(s) {
		return ""
	}
	return s[bestStart : bestStart+bestLen]
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 用 Java 的 `HashMap<Character, Integer>` 写这道题时，为什么很多人大样例会神秘出错？**

这是 Java 非常著名的 `Integer` 缓存陷阱！Java 只缓存 `-128` 到 `127` 之间的装箱整数，一旦某个字符在目标串里出现超过 `127` 次，直接写 `win.get(c) == need.get(c)` 比较的是对象引用而不是数值，结果就会返回 `false`。使用原始数组 `int[128]` 或者改用 `.equals()`（或先拆箱成 `int`）就能彻底避免这个问题。

**Q: 如果目标串 `t` 里包含重复字符（例如 `t = "AABC"`），这套代码能正确要求窗口至少包含两个 `A` 吗？**

完全可以。对于 `t = "AABC"`，我们记录的是 `need['A'] = 2` 且 `required = 3`（代表 `A`、`B`、`C` 三种不同字符）。只有当窗口里收集到第二个 `A`、使得 `win['A']` 恰好等于 `2` 时，`formed` 才会加一；收缩时也只有当 `A` 的数量恰好从 `2` 降到 `1` 时，`formed` 才会减一。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
