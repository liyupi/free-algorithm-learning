# #76 最小覆盖子串 (Minimum Window Substring)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/76-minimum-window-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/76-minimum-window-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/minimum-window-substring/](https://leetcode.cn/problems/minimum-window-substring/)

最小覆盖子串（LC 76）是变长滑动窗口压轴题。右扩凑齐需求、左缩压榨长度，配达标计数器 formed 免去整表核对，以 O(n + m) 时间与 O(1) 字符集空间求解。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | substring | `O(n + m)` | `O(1)` |

## 题目核心要求

给你一段较长的主串 s 和一段目标需求串 t，要求在 s 里找一段长度最短的连续子串，让它包含 t 里的所有字符，并且每个字符出现的个数都不少于它在 t 里的个数。要是 s 里怎么都凑不齐，就返回空字符串。

## 从逛超市看懂滑动窗口

如果拿暴力枚举把主串 `s` 每一对左右端点全截出来核对，复杂度直接飙到 $O(n^2 m)$，想都不用想就会超时。

咱们换个生活画面立马就通透了。假设鱼皮揣着一张采购清单 `t`（比如要买 1 瓶可乐、2 袋薯片），走进一条长长的超市货架 `s`，想在货架上圈出**最短的一段连续区域**，把清单上的货一次性全兜进去。

怎么圈最省力？先固定左脚不动，右脚大步往右走，沿路把货全扫进购物车，直到清单上每样商品数量都达标。一旦凑够了，别急着继续往右走，先试试把左脚一步步往右挪，看看能不能把左边多圈进来的无关杂物或者买多了的份数吐出去！

一边吐一边记下最短长度，直到再吐就会让清单上某样商品缺货为止，这时候再迈开右脚继续往前找下一个更短的区间。

## 用 `formed` 省掉整表核对

怎么一眼判断购物车里的货凑齐了没有？每次都把整张清单从头核对一遍太慢了。

咱们先统计清单 `t` 里每种字符分别要几个，记在 `need` 里，再拿一个变量 `required` 记下 `t` 里一共有几种不同字符。接着在主串 `s` 上维护窗口 `[left, right]`，用 `window` 记录当前窗口里每种字符的个数，再配一个计数器 `formed`，专门记着「目前有几种目标字符的数量已经达到 `need` 的要求」。

**只要 `formed` 追平了 `required`，就证明当前窗口已经完整覆盖了 `t`，整个判定只要 $O(1)$！**

右指针扩张吃进字符 `c` 时，只要 `c` 在清单里且吃进来后刚好满足 `window[c] === need[c]`，就把 `formed` 加 1。左指针收缩吐出字符 `d` 时，先把当前窗口长度拿去更新全局最短纪录，再把 `window[d]` 减 1；如果 `d` 在清单里且减完之前正好踩在达标线上，说明这一吐就缺货了，立刻把 `formed` 减 1 结束本轮收缩。

## 必须避开的两个雷区

第 1 个雷区是 `formed` 的更新条件必须死卡「恰好相等」，千万别手滑写成 `>=`。要是某个目标字符在窗口里多出现了好几次，写成 `>=` 会把 `formed` 反复乱加，整套计数瞬间崩盘。

第 2 个雷区是性能优化，遍历过程中只用两个整数记下最短子串的起始下标和长度，等整场循环跑完了再统一截取一次，别在循环里面反复拷贝新字符串拖慢速度。另外如果 `t` 比 `s` 还长或者干脆为空，开局直接返回空字符串就行。

## 手算推演示例

咱们拿主串 `s = "XABYCBAZ"` 和清单 `t = "ABC"` 跑一遍「吸气扩张、呼气收缩」。清单需要 `A`、`B`、`C` 各 `1` 个，总共 `required = 3` 种字符。

右指针从 `0` 一路扩张，吃进 `X`、`A`（`formed = 1`）、`B`（`formed = 2`）、`Y`、`C`（`formed = 3`）。停在 `right = 4` 时，窗口 `"XABYC"`（长度 `5`）终于凑齐了！

立刻开始收缩 `left`。先吐掉下标 `0` 的无关字符 `X`，窗口缩成 `"ABYC"`（长度 `4`），刷新最短纪录为 `[1, 4]`。接着吐掉下标 `1` 的 `A`，这下 `A` 缺货了，`formed` 跌回 `2`，`left` 停在 `2`，本轮收缩收手。

右指针重新出发，来到 `5` 吃进第 2 个 `B`，再到 `6` 吃进 `A`，`formed` 重回 `3`。此刻窗口 `[2, 6]` 是 `"BYCBA"`（长度 `5`），再次进入收缩。

吐掉下标 `2` 的 `B` 后窗口里还剩 1 个 `B`，依然达标；再吐掉下标 `3` 的无关字符 `Y`，依然达标，窗口 `[4, 6]` 缩成了 `"CBA"`（长度 `3`），一举刷新全局最短纪录！再吐掉下标 `4` 的 `C` 后 `formed` 跌回 `2`，收缩停下。最后右指针走到 `7`（`Z`）结束循环，截取 `[4, 7)` 返回 `"CBA"`。

**复杂度分析**: `O(n + m)` / `O(1)` — 统计目标串 t 耗时 O(m)。在主串 s 上，左右两根指针都只往右走绝不回头，各自最多移动 n 步，每一步都是常数时间操作，所以总时间复杂度为 O(n + m)。面对标准 ASCII 字符集，两个长度为 128 的固定计数数组只占 O(1) 额外空间（如果推广到任意大字符集则是 O(k)，其中 k 是不同字符的种数）。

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

**Q: 用 Java 的 `HashMap<Character, Integer>` 写这道题时，为什么大样例经常莫名其妙报错？**

这是 Java 里非常经典的 `Integer` 缓存坑！Java 默认只缓存 `-128` 到 `127` 之间的装箱整数，一旦某个字符出现次数超过 `127`，你直接写 `win.get(c) == need.get(c)` 比较的是对象地址而非数值大小，直接返回 `false`。老老实实换成原始数组 `int[128]`，或者改用 `.equals()` 就能彻底躲开这个坑。

**Q: 如果目标串 `t` 里自带重复字符（比如 `t = "AABC"`），这套逻辑能保证窗口里至少有两个 `A` 吗？**

完全没问题。拿 `t = "AABC"` 来说，咱们记的是 `need['A'] = 2`，而 `required = 3`（代表 `A`、`B`、`C` 三种不同字符）。只有等窗口里攒到第 2 个 `A`、让 `win['A']` 恰好等于 `2` 时，`formed` 才会加 1；左缩时也只有当 `A` 从 `2` 掉回 `1` 的那一瞬间，`formed` 才会减 1。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
