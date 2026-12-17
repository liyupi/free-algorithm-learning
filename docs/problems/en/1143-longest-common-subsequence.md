# #1143 Longest Common Subsequence (最长公共子序列)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/1143-longest-common-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/1143-longest-common-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/longest-common-subsequence/](https://leetcode.com/problems/longest-common-subsequence/)

Longest Common Subsequence is the cornerstone 2D string DP model: equal ending characters add 1 to the diagonal state dp[i - 1][j - 1], while mismatched characters take max(dp[i - 1][j], dp[i][j - 1]), running in O(m * n) time and space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(m * n)` | `O(m * n)` |

## Original Summary

Given two strings text1 and text2, return the length of their longest common subsequence—characters appearing in both strings in the same relative order, though not necessarily contiguously. For "acbd" and "abed", the longest common subsequence is "abd" of length 3.

Longest Common Subsequence (LCS) powers practical tools like `git diff` and DNA sequence alignment. Generating all $2^m$ subsequences of the first string and testing them against the second runs in exponential time, so we turn to 2D dynamic programming over string prefixes.

Allocate an $(m + 1) \times (n + 1)$ table where $dp[i][j]$ stores the LCS length between the first $i$ characters of `text1` and the first $j$ characters of `text2`. Padding row 0 and column 0 to represent empty prefixes keeps every base case cleanly at $0$ and prevents negative-index guards inside the loops.

Now compare the current ending characters `text1[i - 1]` and `text2[j - 1]`. When they match, they extend the best common subsequence of the remaining prefixes by 1, giving $dp[i][j] = dp[i - 1][j - 1] + 1$.

When they differ, both characters cannot simultaneously end a common subsequence. We therefore drop either `text1[i - 1]` or `text2[j - 1]` and keep whichever prefix pair yields a longer match: $dp[i][j] = \max(dp[i - 1][j], dp[i][j - 1])$. Filling the grid row by row concludes with the answer at $dp[m][n]$.

## Fresh Dry-Run Example

Let us trace `text1 = "acbd"` against `text2 = "abed"` across the $5 \times 5$ table, starting with row 0 and column 0 all set to 0.

Row 1 (`'a'`) matches `text2[0] = 'a'` at `dp[1][1] = dp[0][0] + 1 = 1` and carries that 1 across the row: `[0, 1, 1, 1, 1]`.

Row 2 (`'c'`) matches no character in `"abed"`, taking the max of top and left everywhere: `[0, 1, 1, 1, 1]`.

Row 3 (`'b'`) matches `text2[1] = 'b'`, raising `dp[3][2] = dp[2][1] + 1 = 2`, yielding `[0, 1, 2, 2, 2]`.

Row 4 (`'d'`) carries `[0, 1, 2, 2]` until column 4 matches `text2[3] = 'd'`, stepping diagonally from `dp[3][3] = 2` to produce `dp[4][4] = 3`, matching `"abd"`.

**Complexity**: `O(m * n)` / `O(m * n)` — With string lengths m and n, filling the (m + 1) by (n + 1) grid performs O(1) work per cell, giving O(m * n) time and O(m * n) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def longest_common_subsequence(text1: str, text2: str) -> int:
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function longestCommonSubsequence(text1, text2) {
  const m = text1.length;
  const n = text2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  return dp[m][n];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function longestCommonSubsequence(text1: string, text2: string): number {
  const m = text1.length;
  const n = text2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  return dp[m][n];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        int m = text1.length();
        int n = text2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        return dp[m][n];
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
    int longestCommonSubsequence(string text1, string text2) {
        int m = static_cast<int>(text1.size());
        int n = static_cast<int>(text2.size());
        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
        for (int i = 1; i <= m; ++i) {
            for (int j = 1; j <= n; ++j) {
                if (text1[i - 1] == text2[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        return dp[m][n];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func longestCommonSubsequence(text1 string, text2 string) int {
	m, n := len(text1), len(text2)
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if text1[i-1] == text2[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
			} else if dp[i-1][j] >= dp[i][j-1] {
				dp[i][j] = dp[i-1][j]
			} else {
				dp[i][j] = dp[i][j-1]
			}
		}
	}
	return dp[m][n]
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How can we compress space from O(m * n) down to O(min(m, n)) when only the length is needed?**

Put the shorter string along the columns of a single 1D array dp. Inside each row, cache the old value of dp[j] in a variable prevDiag before overwriting it so the next column still has access to the diagonal value dp[i - 1][j - 1], achieving O(min(m, n)) space.

**Q: How do you reconstruct the actual LCS string from the completed 2D table?**

Walk backward from (m, n): whenever text1[i - 1] == text2[j - 1], record that character and move diagonally to (i - 1, j - 1); otherwise step up if dp[i - 1][j] >= dp[i][j - 1], or left otherwise. Reversing the collected characters produces an actual LCS.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
