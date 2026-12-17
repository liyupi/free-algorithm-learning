# #32 最长有效括号 (Longest Valid Parentheses)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/32-longest-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/32-longest-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/longest-valid-parentheses/](https://leetcode.cn/problems/longest-valid-parentheses/)

最长有效括号用一维动态规划在 O(n) 时间内破解，定义 dp[i] 为以下标 i 结尾的最长合法长度，遇到右括号分相邻配对 () 和跨段嵌套 )) 两种转移，时空复杂度都是 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | dp | `O(n)` | `O(n)` |

## 题目核心要求

给你一个只包含左括号 '(' 和右括号 ')' 的字符串 s，请你找出里面格式完全正确、而且连在一起的最长有效括号子串的长度。比如面对 "())(())"，前两个字符凑出长度为 2 的合法片段，后面四个字符 "(())" 凑出长度为 4 的合法片段，所以最长长度是 4。

## 怎么定义状态才不会绕晕

平时写代码排查括号漏配，判断整段串合不合法一个栈就搞定了。可这道困难题要在一团乱七八糟的括号里揪出「最长的连续合法片段」，暴力枚举所有区间再去校验会慢到 $O(n^3)$，几万长度的字符串直接超时。

别被 Hard 标签吓住，动态规划破局的关键就一句话，我们定义 $dp[i]$ 表示「恰好以下标 $i$ 结尾的最长有效括号子串长度」。

先排除最简单的一半情况。任何合法括号串都不可能拿左括号 `(` 收尾，所以只要 $s[i]$ 是 `(`，程序什么都不用想，$dp[i]$ 必定是 0。真正要细拆的，只有 $s[i]$ 是右括号 `)` 时的两种画面。

## 两种右括号配对画面

第一种画面很温和，当前右括号的前一位正好是左括号，形成紧挨着的 `()`。这一对括号自己白赚了 2 个长度，还能顺手把紧挨在它前面的 $dp[i - 2]$ 接过来，公式就是 $dp[i] = dp[i - 2] + 2$（当 $i < 2$ 时前面算 0）。

第二种画面才是这道题的灵魂，当前右括号的前一位还是右括号，长成 `...))` 的样子。前一个右括号 $s[i - 1]$ 可能已经包好了一段长度为 $dp[i - 1]$ 的合法区域。

那当前这位新来的右括号想找自己的另一半，就得先跨过中间整段已匹配区域，去看看下标 `prevIdx = i - dp[i - 1] - 1` 那个位置是不是 `(`。

如果 `prevIdx` 没越界并且 $s[prevIdx]$ 恰好是 `(`，恭喜配对成功！它把中间那段包进怀里，长度先拿到 $dp[i - 1] + 2$。

**最容易漏掉的细节来了，千万别忘了 `prevIdx` 紧左边可能本来就接着另一段有效括号！**

所以咱们还得把前面的 $dp[prevIdx - 1]$（前提是 `prevIdx >= 1`）顺手粘上来，拼出完整转移方程 $dp[i] = dp[i - 1] + 2 + dp[prevIdx - 1]$。从左到右扫一遍并随时刷新最大值 `best`，$O(n)$ 时间稳稳拿下。

## 手算推演示例

咱们拿 `"())(())"`（下标 0 到 6）手算一遍 `dp` 数组的填充过程。开局 `dp = [0, 0, 0, 0, 0, 0, 0]`，`best = 0`。

下标 0 是 `(`，`dp[0] = 0`。下标 1 是 `)`，前一位 `s[0]` 正好是 `(`，触发第一种画面，得出 `dp[1] = 2`，`best` 涨到 2。

下标 2 还是 `)`，前一位 `s[1]` 也是 `)`，触发第二种画面。程序算出 `prevIdx = 2 - dp[1] - 1 = -1`，越界了配不上，于是 `dp[2] = 0`，这个落单右括号就像一堵墙把左右隔断了。

接着下标 3 和 4 都是 `(`，`dp[3]` 和 `dp[4]` 都是 0。来到下标 5 是 `)`，前一位 `s[4]` 是 `(`，直接算出 `dp[5] = dp[3] + 2 = 2`。

最后看下标 6 是 `)`，前一位 `s[5]` 也是 `)`。程序跨过长度为 2 的中间段 `s[4..5]`，算出 `prevIdx = 6 - 2 - 1 = 3`，一看 `s[3]` 恰好是 `(`！套入公式 `dp[6] = dp[5] + 2 + dp[2] = 2 + 2 + 0 = 4`，`best` 刷新为 4，最终返回 4。

**复杂度分析**: `O(n)` / `O(n)` — 程序从左往右单趟遍历长度为 n 的字符串，每个字符只做常数次下标查询和加减运算，时间复杂度是 O(n)。辅助数组 dp 的长度和字符串一样，空间复杂度也是 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def longest_valid_parentheses(s: str) -> int:
    n = len(s)
    dp = [0] * n
    best = 0
    for i in range(1, n):
        if s[i] == ")":
            if s[i - 1] == "(":
                dp[i] = (dp[i - 2] if i >= 2 else 0) + 2
            else:
                prev_idx = i - dp[i - 1] - 1
                if prev_idx >= 0 and s[prev_idx] == "(":
                    before = dp[prev_idx - 1] if prev_idx >= 1 else 0
                    dp[i] = dp[i - 1] + 2 + before
            if dp[i] > best:
                best = dp[i]
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function longestValidParentheses(s) {
  const n = s.length;
  const dp = new Array(n).fill(0);
  let best = 0;
  for (let i = 1; i < n; i++) {
    if (s[i] === ")") {
      if (s[i - 1] === "(") {
        dp[i] = (i >= 2 ? dp[i - 2] : 0) + 2;
      } else {
        const prevIdx = i - dp[i - 1] - 1;
        if (prevIdx >= 0 && s[prevIdx] === "(") {
          dp[i] = dp[i - 1] + 2 + (prevIdx >= 1 ? dp[prevIdx - 1] : 0);
        }
      }
      if (dp[i] > best) best = dp[i];
    }
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function longestValidParentheses(s: string): number {
  const n = s.length;
  const dp: number[] = new Array(n).fill(0);
  let best = 0;
  for (let i = 1; i < n; i++) {
    if (s[i] === ")") {
      if (s[i - 1] === "(") {
        dp[i] = (i >= 2 ? dp[i - 2] : 0) + 2;
      } else {
        const prevIdx = i - dp[i - 1] - 1;
        if (prevIdx >= 0 && s[prevIdx] === "(") {
          dp[i] = dp[i - 1] + 2 + (prevIdx >= 1 ? dp[prevIdx - 1] : 0);
        }
      }
      if (dp[i] > best) best = dp[i];
    }
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int longestValidParentheses(String s) {
        int n = s.length();
        int[] dp = new int[n];
        int best = 0;
        for (int i = 1; i < n; i++) {
            if (s.charAt(i) == ')') {
                if (s.charAt(i - 1) == '(') {
                    dp[i] = (i >= 2 ? dp[i - 2] : 0) + 2;
                } else {
                    int prevIdx = i - dp[i - 1] - 1;
                    if (prevIdx >= 0 && s.charAt(prevIdx) == '(') {
                        dp[i] = dp[i - 1] + 2 + (prevIdx >= 1 ? dp[prevIdx - 1] : 0);
                    }
                }
                best = Math.max(best, dp[i]);
            }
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
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int longestValidParentheses(string s) {
        int n = static_cast<int>(s.size());
        vector<int> dp(n, 0);
        int best = 0;
        for (int i = 1; i < n; ++i) {
            if (s[i] == ')') {
                if (s[i - 1] == '(') {
                    dp[i] = (i >= 2 ? dp[i - 2] : 0) + 2;
                } else {
                    int prevIdx = i - dp[i - 1] - 1;
                    if (prevIdx >= 0 && s[prevIdx] == '(') {
                        dp[i] = dp[i - 1] + 2 + (prevIdx >= 1 ? dp[prevIdx - 1] : 0);
                    }
                }
                best = max(best, dp[i]);
            }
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

func longestValidParentheses(s string) int {
	n := len(s)
	dp := make([]int, n)
	best := 0
	for i := 1; i < n; i++ {
		if s[i] == ')' {
			if s[i-1] == '(' {
				prev := 0
				if i >= 2 {
					prev = dp[i-2]
				}
				dp[i] = prev + 2
			} else {
				prevIdx := i - dp[i-1] - 1
				if prevIdx >= 0 && s[prevIdx] == '(' {
					before := 0
					if prevIdx >= 1 {
						before = dp[prevIdx-1]
					}
					dp[i] = dp[i-1] + 2 + before
				}
			}
			if dp[i] > best {
				best = dp[i]
			}
		}
	}
	return best
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 这道题用栈怎么做，为什么栈底要先压一个 -1？**

栈里存的是下标，栈底永远压着「最后一个没配上的右括号下标」当边界锚点，开局还没遇到落单右括号就先放个 `-1` 垫底。遇到左括号直接入栈，遇到右括号先出栈，要是栈空了就把当前右括号下标压进去当新锚点，否则拿当前下标减去新栈顶就是当前合法长度。

**Q: 面试官追问怎么把额外空间压到 O(1)，该怎么答？**

可以用正反双向计数器扫两遍。先从左到右数左右括号，相等时刷新最大长度，右括号一旦反超就双双归零。为了防止类似 `"(()"` 这种左括号一直偏多而漏算，再从右到左反着扫一遍（左括号反超就归零），两次取最大就能实现 `O(n)` 时间和 `O(1)` 空间。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
