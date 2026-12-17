# #72 Edit Distance (编辑距离)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/72-edit-distance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/72-edit-distance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/edit-distance/](https://leetcode.com/problems/edit-distance/)

Edit Distance computes minimum insertions, deletions, and replacements via 2D DP. Equal characters copy dp[i - 1][j - 1], while mismatches take 1 + min(above, left, diagonal), running in O(m * n) time and O(m * n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(m * n)` | `O(m * n)` |

## Original Summary

Given two strings word1 and word2, you may insert a character, delete a character, or replace a character in word1. Return the minimum number of operations needed to transform word1 into word2. Turning "kite" into "bit" takes 2 edits: replace 'k' with 'b' and delete 'e'.

Edit Distance (Levenshtein Distance) powers spell checkers, search typo suggestions, and fuzzy matching. Greedy matching breaks down quickly because deciding whether to delete or replace a mismatched letter depends on how the remaining suffix aligns later.

Just as in LCS, break the problem into prefix pairs using an $(m + 1) \times (n + 1)$ table where $dp[i][j]$ holds the minimum edits to convert the first $i$ characters of `word1` into the first $j$ characters of `word2`. Base cases write themselves: converting $i$ characters into an empty string costs $i$ deletions ($dp[i][0] = i$), and converting an empty string into $j$ characters costs $j$ insertions ($dp[0][j] = j$).

When comparing ending characters `word1[i - 1]` and `word2[j - 1]`, an exact match costs zero extra edits, so we carry over the diagonal directly: $dp[i][j] = dp[i - 1][j - 1]$.

When they differ, the three allowed operations correspond cleanly to the three neighboring cells. Deleting `word1[i - 1]` reduces the task to converting prefix $i - 1$ into prefix $j$, costing $dp[i - 1][j] + 1$ (from above). Inserting `word2[j - 1]` at the end matches the target's last character and leaves prefix $i$ to match prefix $j - 1$, costing $dp[i][j - 1] + 1$ (from the left). Replacing `word1[i - 1]` with `word2[j - 1]` aligns both endings at once, costing $dp[i - 1][j - 1] + 1$ (from the diagonal). Taking the minimum across all three neighbors and filling to $(m, n)$ gives the exact minimum edit distance.

## Fresh Dry-Run Example

Let us trace converting `word1 = "kite"` into `word2 = "bit"` on a $5 \times 4$ table. Row 0 initializes to `[0, 1, 2, 3]` and column 0 to `0, 1, 2, 3, 4`.

Row 1 (`'k'`): mismatches `'b'`, taking `1 + min(1, 1, 0) = 1` (replace `'k'` with `'b'`), and fills out as `[1, 1, 2, 3]`.

Row 2 (`'i'`): column 1 gets `2`; column 2 matches `'i'`, copying diagonal `dp[1][1] = 1` for free; column 3 takes `1 + min(2, 1, 2) = 2`, giving `[2, 2, 1, 2]`.

Row 3 (`'t'`): columns 1 and 2 become `3` and `2`; column 3 matches `'t'`, copying diagonal `dp[2][2] = 1` (confirming `"kit"` to `"bit"` costs just 1 replacement), giving `[3, 3, 2, 1]`.

Row 4 (`'e'`): at the bottom-right cell, `'e' != 't'`, so we pick `1 + min(above=1, left=2, diag=2) = 2` (deleting `'e'`). Returning `dp[4][3] = 2` gives the exact answer.

**Complexity**: `O(m * n)` / `O(m * n)` — Filling the (m + 1) by (n + 1) DP table takes O(1) operations per cell, yielding O(m * n) time and O(m * n) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def min_distance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function minDistance(word1, word2) {
  const m = word1.length;
  const n = word2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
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
function minDistance(word1: string, word2: string): number {
  const m = word1.length;
  const n = word2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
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
    public int minDistance(String word1, String word2) {
        int m = word1.length();
        int n = word2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) {
            dp[i][0] = i;
        }
        for (int j = 0; j <= n; j++) {
            dp[0][j] = j;
        }
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    int del = dp[i - 1][j];
                    int ins = dp[i][j - 1];
                    int rep = dp[i - 1][j - 1];
                    dp[i][j] = 1 + Math.min(del, Math.min(ins, rep));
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
    int minDistance(string word1, string word2) {
        int m = static_cast<int>(word1.size());
        int n = static_cast<int>(word2.size());
        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
        for (int i = 0; i <= m; ++i) dp[i][0] = i;
        for (int j = 0; j <= n; ++j) dp[0][j] = j;
        for (int i = 1; i <= m; ++i) {
            for (int j = 1; j <= n; ++j) {
                if (word1[i - 1] == word2[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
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

func minDistance(word1 string, word2 string) int {
	m, n := len(word1), len(word2)
	dp := make([][]int, m+1)
	for i := 0; i <= m; i++ {
		dp[i] = make([]int, n+1)
		dp[i][0] = i
	}
	for j := 0; j <= n; j++ {
		dp[0][j] = j
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if word1[i-1] == word2[j-1] {
				dp[i][j] = dp[i-1][j-1]
			} else {
				best := dp[i-1][j]
				if dp[i][j-1] < best {
					best = dp[i][j-1]
				}
				if dp[i-1][j-1] < best {
					best = dp[i-1][j-1]
				}
				dp[i][j] = best + 1
			}
		}
	}
	return dp[m][n]
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How are Edit Distance and Longest Common Subsequence related?**

Both align prefixes (i, j). If replacement is disallowed and only insertions and deletions remain, the minimum edits equal exactly m + n - 2 * LCS(word1, word2), because keeping the LCS intact leaves only unmatched characters to delete or insert.

**Q: What if insert, delete, and replace carry different costs?**

Scale the base row by insertCost and base column by deleteCost, then change the mismatch recurrence to min(dp[i - 1][j] + deleteCost, dp[i][j - 1] + insertCost, dp[i - 1][j - 1] + replaceCost). The table structure stays identical.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
