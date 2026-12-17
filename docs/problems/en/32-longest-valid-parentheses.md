# #32 Longest Valid Parentheses (最长有效括号)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/32-longest-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/32-longest-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/longest-valid-parentheses/](https://leetcode.com/problems/longest-valid-parentheses/)

Longest Valid Parentheses is solved in O(n) time and O(n) space with 1D DP where dp[i] holds the longest valid substring ending at index i. Right parentheses handle adjacent '()' pairs and nested '))' blocks while gluing any valid prefix directly before the matched '('.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Hard | dp | `O(n)` | `O(n)` |

## Original Summary

Given a string s made solely of '(' and ')', find the length of the longest contiguous substring that forms a well-formed parentheses sequence. For "())(())", the substring "(())" gives the maximum valid length of 4.

Validating an entire parentheses string takes a simple counter, yet finding the longest contiguous valid substring inside a noisy string is noticeably trickier. Testing every substring pair takes $O(n^2)$ or $O(n^3)$ time and times out on large inputs.

Dynamic programming unlocks linear time once we define $dp[i]$ as the length of the longest valid parentheses substring ending exactly at index $i$. No valid substring can end with `(`, so $dp[i] = 0$ whenever $s[i]$ is `(`. Every meaningful transition happens when $s[i]$ is `)`, splitting cleanly into two cases.

In the first case, $s[i - 1]$ is `(`, forming an adjacent `()` pair. That pair adds 2 to whatever valid sequence ended right before it at $i - 2$, giving $dp[i] = (i \ge 2 ? dp[i - 2] : 0) + 2$.

In the second case, $s[i - 1]$ is another `)`. The earlier `)` may already close a valid block of length $dp[i - 1]$. For our current `)` to find a matching `(`, we leap backward across that entire block to index `prevIdx = i - dp[i - 1] - 1`. If `prevIdx >= 0` and $s[prevIdx]$ is `(`, our match succeeds and wraps the inner block for length $dp[i - 1] + 2$. Do not overlook one final link: another valid block might sit immediately before `prevIdx`, so we also glue on $dp[prevIdx - 1]$ when `prevIdx >= 1`. Tracking the maximum value of $dp[i]$ across one forward pass solves the problem in $O(n)$ time.

## Fresh Dry-Run Example

Let us trace `s = "())(())"` (indices 0 through 6) starting with `dp = [0, 0, 0, 0, 0, 0, 0]` and `best = 0`.

Index 0 is `(`, so `dp[0] = 0`. Index 1 is `)` with `s[0] == '('`, hitting case 1 to set `dp[1] = 2` and `best = 2`. Index 2 is `)` with `s[1] == ')'`, hitting case 2: `prevIdx = 2 - dp[1] - 1 = -1`, out of bounds, so `dp[2] = 0`.

Indices 3 and 4 are both `(`, giving `dp[3] = 0` and `dp[4] = 0`. Index 5 is `)` right after `s[4] == '('`, so `dp[5] = dp[3] + 2 = 2`. Finally index 6 is `)` after `s[5] == ')'`: jumping over the matched inner pair gives `prevIdx = 6 - 2 - 1 = 3`, where `s[3] == '('` matches! Adding the wrapped length plus `dp[prevIdx - 1] = dp[2] = 0` produces `dp[6] = 2 + 2 + 0 = 4`, updating `best = 4`.

**Complexity**: `O(n)` / `O(n)` — A single linear pass inspects each character in O(1) time for O(n) total time, while the dp array of length n uses O(n) auxiliary space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: How does the stack solution work, and why push -1 onto the stack initially?**

The stack stores indices with its bottom always holding the index of the last unmatched ')' as a base anchor, starting at -1. Push each '(' index; on ')', pop once: if the stack becomes empty, push the current index as the new anchor, otherwise i - stack.top() gives the current valid length.

**Q: How can we solve this in O(1) extra space if asked as a follow-up?**

Use two linear passes with left and right counters. Scanning left to right, update the max whenever left == right and reset both to 0 when right > left. Because inputs like "(()" never equalize left to right, run a mirrored right-to-left pass resetting when left > right, achieving O(n) time and O(1) space.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
