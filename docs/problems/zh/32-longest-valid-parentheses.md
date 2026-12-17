# #32 最长有效括号 (Longest Valid Parentheses)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/32-longest-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/32-longest-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/longest-valid-parentheses/](https://leetcode.cn/problems/longest-valid-parentheses/)

最长有效括号可通过一维动态规划在 O(n) 时间内求解。状态 dp[i] 表示以位置 i 结尾的最长有效子串长度，遇右括号分相邻配对 () 与跨段嵌套 )) 两种转移并衔接更早的有效前缀，时间与空间复杂度均为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | dp | `O(n)` | `O(n)` |

## 题目核心要求

给定一个只由左括号 '(' 和右括号 ')' 组成的字符串 s，请你找出其中格式完全正确且连续的最长有效括号子串的长度。例如对于字符串 "())(())"，前两个字符组成长度为 2 的有效片段，后四个字符 "(())" 组成长度为 4 的有效片段，因此最长长度为 4。

判断一整段括号是否合法只需要用栈或者计数器遍历一遍，但一旦题目要求在杂乱无章的括号串里揪出「最长的连续合法子串」，难度就会立刻上升。暴力法枚举所有起止区间再逐一校验需要 $O(n^3)$ 甚至 $O(n^2)$ 的时间，面对几万长度的字符串完全行不通。

如果我们用动态规划来拆解这道难题，关键在于选准状态定义：我们定义 $dp[i]$ 表示「恰好以下标 $i$ 结尾的最长有效括号子串的长度」。显然，任何有效括号串都不可能以左括号 `(` 结尾，所以每当 $s[i]$ 是 `(` 时，$dp[i]$ 必定是 0。真正需要费心推导的，只有 $s[i]$ 是右括号 `)` 的两种情形。

第一种情形比较温和：右括号的前一个字符正好是左括号，也就是形成了一对紧挨着的 `()`。这一对括号本身贡献了 2 个有效长度，而且它前面紧挨着的那段以 $i - 2$ 结尾的有效括号也能顺畅拼接过来，因此我们得到 $dp[i] = dp[i - 2] + 2$（当 $i < 2$ 时前面记作 0）。

第二种情形则是这道题的灵魂所在：右括号的前一个字符还是右括号，也就是形成了 `...))` 的结构。此时前一个右括号 $s[i - 1]$ 可能已经包裹了一段长度为 $dp[i - 1]$ 的合法子串。那么当前这个新来的右括号如果想找到属于自己的另一半左括号，就必须跨过中间整段长度为 $dp[i - 1]$ 的已匹配区域，去看下标 `prevIdx = i - dp[i - 1] - 1` 处的字符是不是 `(`。如果 `prevIdx` 没有越界且 $s[prevIdx]$ 恰好是 `(`，这枚新右括号就成功配对，它把中间那段包了起来，长度先变成 $dp[i - 1] + 2$；更妙的是，千万别忘了 `prevIdx` 的紧左边（也就是下标 `prevIdx - 1`）可能原本就接着另一段有效括号！把前面那段 $dp[prevIdx - 1]$ 也连在一起，才真正得到完整的 $dp[i] = dp[i - 1] + 2 + dp[prevIdx - 1]$。

遍历完整个字符串的过程中，我们随时记录出现过的最大 $dp[i]$，最终就能在 $O(n)$ 时间内稳稳拿下这道高频困难题。

## 手算推演示例

我们来跟踪字符串 `"())(())"`（下标 0 到 6）中 `dp` 数组的填充过程。初始时 `dp = [0, 0, 0, 0, 0, 0, 0]`，`best = 0`。

下标 0 是 `(`，`dp[0] = 0`。下标 1 是 `)`，前一位 `s[0]` 恰好是 `(`，触发第一种情形，得到 `dp[1] = 2`，`best` 更新为 2。下标 2 也是 `)`，前一位 `s[1]` 是 `)`，触发第二种情形，算出 `prevIdx = 2 - dp[1] - 1 = -1`，已经越界说明找不到匹配的左括号，于是 `dp[2] = 0`，这个孤立的右括号像一堵墙把左右隔开了。

接着下标 3 和下标 4 都是 `(`，`dp[3] = 0`、`dp[4] = 0`。来到下标 5 是 `)`，前一位 `s[4]` 是 `(`，触发第一种情形，算得 `dp[5] = dp[3] + 2 = 2`。最后来到下标 6 是 `)`，前一位 `s[5]` 是 `)`，触发第二种情形：跨过长度为 2 的中间段 `s[4..5]`，计算 `prevIdx = 6 - 2 - 1 = 3`。查看 `s[3]` 正好是 `(`！于是套入公式 `dp[6] = dp[5] + 2 + dp[2] = 2 + 2 + 0 = 4`，`best` 刷新为 4。遍历结束返回 4。

**复杂度分析**: `O(n)` / `O(n)` — 算法从左到右单次遍历长度为 n 的字符串，每个字符仅做常数次下标访问与算术运算，因此时间复杂度是 O(n)；辅助数组 dp 的长度与字符串相同，因此空间复杂度是 O(n)。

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

**Q: 这道题能不能用栈来解，而且栈底为什么要先放一个 -1？**

栈里存放的是下标，而栈底始终保留「最后一个未能被匹配的右括号下标」作为参照锚点。一开始还没有遇到未匹配的右括号，所以我们预先压入 -1。每当遇到左括号就压入下标，遇到右括号先弹出栈顶：如果栈空了就把当前右括号下标压进去当作新锚点，否则用当前下标减去新栈顶下标就是当前合法子串的长度。

**Q: 面试官如果追问如何把额外空间进一步压缩到 O(1)，该怎么答？**

可以采用正反双向计数器遍历法。先从左到右统计左括号和右括号数量，两者相等时刷新最大长度，一旦右括号超过左括号就将两个计数器归零；为了防止类似 "(()" 这种左括号始终偏多的情况漏算，再从右到左对称遍历一遍（此时左括号超过右括号就归零），两次遍历取最大值即可实现 O(n) 时间与 O(1) 空间。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
