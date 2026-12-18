# Longest Common Subsequence (最长公共子序列（LCS）)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Longest Common Subsequence (LCS) finds the longest sequence shared by two strings or arrays in the same relative order—allowing unmatched elements in between to be skipped.

Using a 1-indexed $(m + 1) \times (n + 1)$ DP grid padded with empty-prefix zeros, LCS cuts exponential comparison down to $O(m \cdot n)$ time: matching characters step diagonally from top-left plus `1`, while mismatches inherit the maximum of top or left. Tracking one `prevDiag` scalar compresses memory to $O(\min(m, n))$.

LCS and its refinements power `git diff` line comparisons, bioinformatics DNA homology alignment, plagiarism detection, and incremental patch generation.

Keep two anchors top of mind: pad row 0 and column 0 with zeros to eliminate boundary conditionals, and remember diagonal + 1 on match vs. max(top, left) on mismatch.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(mn)` | `O(min(m, n))` | `O(mn)` |

![Longest Common Subsequence Whiteboard Diagram](../../../../assets/whiteboard/longestCommonSubsequence-en.jpg)

## What Really Happens When You Run `git diff`

Whenever you run `git diff` after editing a source file, Git aligns all unchanged lines cleanly and highlights only the deleted and inserted lines—even if adding ten header lines shifted every line number below.

Treat each file line as a single character, and Git's core job is finding the **longest shared skeleton appearing in the same relative order** across two sequences while skipping edits in between. Between `"abcde"` and `"ace"`, that skeleton is `"ace"` (length `3`)—the **Longest Common Subsequence (LCS)**.

Separate LCS from **Longest Common Substring** right away: `"abcde"` and `"ace"` share an LCS of length `3` (`"ace"`), yet their longest *contiguous* common substring has length only `1`.

## The Padded 2D Table & Two-Branch Recurrence

Allocate an **`(m + 1) × (n + 1)`** table padded with row `0` and column `0` representing empty prefixes so boundary checks vanish completely. Define `dp[i][j]` as the LCS length of `text1[0..i - 1]` and `text2[0..j - 1]`.

Comparing the tail characters `text1[i - 1]` and `text2[j - 1]` leaves only two branches: if they match, lock the character in and add `1` to diagonal `dp[i - 1][j - 1]`; if they differ, take the better of dropping `text1`'s tail (`dp[i - 1][j]`) or dropping `text2`'s tail (`dp[i][j - 1]`):

$$dp[i][j] = \begin{cases} dp[i - 1][j - 1] + 1 & \text{if } s_1[i - 1] = s_2[j - 1] \\ \max\big(dp[i - 1][j],\; dp[i][j - 1]\big) & \text{otherwise} \end{cases}$$

## Slow-Motion Grid Trace on `"abcde"` vs. `"ace"`

![Zero-padded (m+1)x(n+1) LCS grid stepping diagonally +1 on matches and backtracking 'ace'](../../../../assets/whiteboard/lcs-2d-table-backtrack-en.jpg)

| `text1 \ text2` | `""` | `a` (`j=1`) | `c` (`j=2`) | `e` (`j=3`) |
| --- | --- | --- | --- | --- |
| `""` | `0` | `0` | `0` | `0` |
| `a` (`i=1`) | `0` | **`1`** (match `a`, ↖+1) | `1` | `1` |
| `b` (`i=2`) | `0` | `1` | `1` | `1` |
| `c` (`i=3`) | `0` | `1` | **`2`** (match `c`, ↖+1) | `2` |
| `d` (`i=4`) | `0` | `1` | `2` | `2` |
| `e` (`i=5`) | `0` | `1` | `2` | **`3`** (match `e`, ↖+1) |

Backtracking from `(5, 3)` steps diagonally whenever characters match and otherwise moves toward whichever neighbor (`top` or `left`) holds the larger value, reconstructing `"ace"`.

## Compressing Space to $O(\min(m, n))$ With `prevDiag`

Because row `i` reads only row `i - 1`, putting the shorter string along the columns lets us roll inside a single 1D array of size `min(m, n) + 1`. The sole trick is preserving the top-left diagonal `dp[i - 1][j - 1]`, which gets overwritten when updating `dp[j - 1]`.

![Caching old dp(j) into prevDiag before mutating it so column j + 1 retains top-left diagonal access](../../../../assets/whiteboard/lcs-prev-diag-rolling-en.jpg)

**Save the old `dp[j]` into `saved` before overwriting it, then hand `saved` to `prevDiag` for the next column `j + 1`.**

| Approach | Time | Space | Reconstructs String | Best Use Case |
| --- | --- | --- | --- | --- |
| Brute Force | $O(2^{m+n})$ | $O(m + n)$ | Yes | Definition only |
| 2D DP Grid | $O(m \cdot n)$ | $O(m \cdot n)$ | Yes (backtrack) | Standard interviews & string reconstruction |
| 1D `prevDiag` Rolling Array | $O(m \cdot n)$ | $O(\min(m, n))$ | Length only | Memory-tight similarity & long texts |
| Hirschberg Divide & Conquer | $O(m \cdot n)$ | $O(\min(m, n))$ | Yes | Genome-scale alignment needing the full string |

## Where LCS Powers Real-World Engineering

**Git Diff & Code Review Tools**: Version-control engines (GNU diff and Git's Myers diff over the LCS edit graph) align code lines via LCS to highlight minimal insertions and deletions.

**DNA & Protein Homology Alignment**: Bioinformatics pipelines measure conserved biological sequences across insertions and deletions via LCS and weighted scoring matrices.

**Document & Solution Plagiarism Detection**: Content moderation compares tokenized word sequences with LCS overlap ratios to catch copy-pasted edits that defeat exact hashing.

**Incremental Patch Delivery**: Config and asset syncers keep LCS anchor spans unchanged and transmit only compact deltas across slow links.

## LCS vs. Longest Common Substring vs. Edit Distance

On character mismatch, **LCS** inherits `max(top, left)`, whereas **Longest Common Substring** must reset `dp[i][j] = 0` because continuity broke. Compared to [Edit Distance](https://algo.codefather.cn/en/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), LCS corresponds to insert-and-delete-only alignment (total edits = `m + n - 2 * LCS`) without single-step replacement. And whenever one sequence has all distinct elements, LCS maps directly onto $O(n \log n)$ [Longest Increasing Subsequence (LIS)](https://algo.codefather.cn/en/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

![On character mismatch, LCS inherits max(top, left) while Longest Common Substring resets to 0](../../../../assets/whiteboard/lcs-vs-substring-en.jpg)

## Build 2D Reconstruction, Then Compress to $O(\min(m, n))$

### 1. 2D LCS Table With Subsequence Reconstruction

#### 💻 2D LCS Table With Subsequence Reconstruction

<details open>
<summary><b>Python</b></summary>

```python
def lcs_with_string(text1: str, text2: str) -> tuple[int, str]:
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])

    chars: list[str] = []
    i, j = m, n
    while i > 0 and j > 0:
        if text1[i - 1] == text2[j - 1]:
            chars.append(text1[i - 1])
            i -= 1
            j -= 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            i -= 1
        else:
            j -= 1
    chars.reverse()
    return dp[m][n], "".join(chars)


if __name__ == "__main__":
    assert lcs_with_string("abcde", "ace") == (3, "ace")
    assert lcs_with_string("abc", "def") == (0, "")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lcsWithString(text1, text2) {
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

  // 从右下角回溯还原具体的公共子序列
  const chars = [];
  let i = m, j = n;
  while (i > 0 && j > 0) {
    if (text1[i - 1] === text2[j - 1]) {
      chars.push(text1[i - 1]);
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }
  chars.reverse();
  return { length: dp[m][n], subseq: chars.join("") };
}

const r1 = lcsWithString("abcde", "ace");
const r2 = lcsWithString("abcbdab", "bdcaba");
const r3 = lcsWithString("abc", "def");
console.log("abcde vs ace    -> 长度:", r1.length, "公共子序列:", r1.subseq);
console.log("abcbdab vs bdcaba -> 长度:", r2.length, "公共子序列:", r2.subseq);
console.log("abc vs def      -> 长度:", r3.length, "公共子序列:", r3.subseq);
console.log(
  r1.length === 3 && r1.subseq === "ace" && r2.length === 4 && r3.length === 0
    ? "✅ 二维 LCS 填表与字符串还原校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface LcsResult {
  length: number;
  subseq: string;
}

export function lcsWithString(text1: string, text2: string): LcsResult {
  const m = text1.length;
  const n = text2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  const chars: string[] = [];
  let i = m, j = n;
  while (i > 0 && j > 0) {
    if (text1[i - 1] === text2[j - 1]) {
      chars.push(text1[i - 1]);
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }
  chars.reverse();
  return { length: dp[m][n], subseq: chars.join("") };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class Lcs2D {
    public static String lcsString(String text1, String text2) {
        int m = text1.length(), n = text2.length();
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
        StringBuilder sb = new StringBuilder();
        int i = m, j = n;
        while (i > 0 && j > 0) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                sb.append(text1.charAt(i - 1));
                i--;
                j--;
            } else if (dp[i - 1][j] >= dp[i][j - 1]) {
                i--;
            } else {
                j--;
            }
        }
        return sb.reverse().toString();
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

std::string lcsString(const std::string& text1, const std::string& text2) {
    int m = static_cast<int>(text1.size());
    int n = static_cast<int>(text2.size());
    std::vector<std::vector<int>> dp(m + 1, std::vector<int>(n + 1, 0));

    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (text1[i - 1] == text2[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
            else dp[i][j] = std::max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    std::string res;
    int i = m, j = n;
    while (i > 0 && j > 0) {
        if (text1[i - 1] == text2[j - 1]) {
            res.push_back(text1[i - 1]);
            --i; --j;
        } else if (dp[i - 1][j] >= dp[i][j - 1]) {
            --i;
        } else {
            --j;
        }
    }
    std::reverse(res.begin(), res.end());
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func LcsString(text1, text2 string) string {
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
	var out []byte
	for i, j := m, n; i > 0 && j > 0; {
		if text1[i-1] == text2[j-1] {
			out = append(out, text1[i-1])
			i--
			j--
		} else if dp[i-1][j] >= dp[i][j-1] {
			i--
		} else {
			j--
		}
	}
	for l, r := 0, len(out)-1; l < r; l, r = l+1, r-1 {
		out[l], out[r] = out[r], out[l]
	}
	return string(out)
}
```

</details>


### 2. Space-Optimized $O(\min(m, n))$ 1D Rolling Array With `prevDiag`

#### 💻 O(min(m, n)) 1D Rolling Array With prevDiag

<details open>
<summary><b>Python</b></summary>

```python
def lcs_space_optimized(text1: str, text2: str) -> int:
    if len(text1) < len(text2):
        text1, text2 = text2, text1
    n = len(text2)
    dp = [0] * (n + 1)

    for ch1 in text1:
        prev_diag = 0
        for j, ch2 in enumerate(text2, 1):
            saved = dp[j]
            if ch1 == ch2:
                dp[j] = prev_diag + 1
            elif dp[j - 1] > dp[j]:
                dp[j] = dp[j - 1]
            prev_diag = saved
    return dp[n]


if __name__ == "__main__":
    assert lcs_space_optimized("abcde", "ace") == 3
    assert lcs_space_optimized("ezupkr", "ubmrapg") == 2
    assert lcs_space_optimized("bbbab", "babbb") == 4
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lcsSpaceOptimized(text1, text2) {
  // 把较短的字符串放到列维度，严格锁定 O(min(m, n)) 空间
  if (text1.length < text2.length) {
    [text1, text2] = [text2, text1];
  }
  const m = text1.length;
  const n = text2.length;
  const dp = new Array(n + 1).fill(0);

  for (let i = 1; i <= m; i++) {
    let prevDiag = 0; // 每行起点对应左上角 dp[i - 1][0] = 0
    for (let j = 1; j <= n; j++) {
      const saved = dp[j]; // 覆写前先存下上一行旧值，留给下一列当左上角
      if (text1[i - 1] === text2[j - 1]) {
        dp[j] = prevDiag + 1;
      } else {
        dp[j] = Math.max(dp[j], dp[j - 1]);
      }
      prevDiag = saved;
    }
  }
  return dp[n];
}

// 顺手测试 LC 516 最长回文子序列 = LCS(s, reverse(s))
function longestPalindromicSubseq(s) {
  return lcsSpaceOptimized(s, s.split("").reverse().join(""));
}

const len1 = lcsSpaceOptimized("abcde", "ace");
const len2 = lcsSpaceOptimized("ezupkr", "ubmrapg");
const pal = longestPalindromicSubseq("bbbab");
console.log("LCS(abcde, ace):", len1, "| LCS(ezupkr, ubmrapg):", len2, "| 回文子序列(bbbab):", pal);
console.log(
  len1 === 3 && len2 === 2 && pal === 4
    ? "✅ O(min(m, n)) 一维滚动 LCS 与回文变体校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function lcsSpaceOptimized(text1: string, text2: string): number {
  if (text1.length < text2.length) {
    [text1, text2] = [text2, text1];
  }
  const m = text1.length;
  const n = text2.length;
  const dp = new Array<number>(n + 1).fill(0);

  for (let i = 1; i <= m; i++) {
    let prevDiag = 0;
    for (let j = 1; j <= n; j++) {
      const saved = dp[j];
      if (text1[i - 1] === text2[j - 1]) {
        dp[j] = prevDiag + 1;
      } else {
        dp[j] = Math.max(dp[j], dp[j - 1]);
      }
      prevDiag = saved;
    }
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LcsRolling {
    public static int lcsLength(String text1, String text2) {
        if (text1.length() < text2.length()) {
            String tmp = text1; text1 = text2; text2 = tmp;
        }
        int m = text1.length(), n = text2.length();
        int[] dp = new int[n + 1];

        for (int i = 1; i <= m; i++) {
            int prevDiag = 0;
            for (int j = 1; j <= n; j++) {
                int saved = dp[j];
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[j] = prevDiag + 1;
                } else {
                    dp[j] = Math.max(dp[j], dp[j - 1]);
                }
                prevDiag = saved;
            }
        }
        return dp[n];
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

int lcsSpaceOptimized(std::string text1, std::string text2) {
    if (text1.size() < text2.size()) std::swap(text1, text2);
    int m = static_cast<int>(text1.size());
    int n = static_cast<int>(text2.size());
    std::vector<int> dp(n + 1, 0);

    for (int i = 1; i <= m; ++i) {
        int prevDiag = 0;
        for (int j = 1; j <= n; ++j) {
            int saved = dp[j];
            if (text1[i - 1] == text2[j - 1]) dp[j] = prevDiag + 1;
            else dp[j] = std::max(dp[j], dp[j - 1]);
            prevDiag = saved;
        }
    }
    return dp[n];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func LcsSpaceOptimized(text1, text2 string) int {
	if len(text1) < len(text2) {
		text1, text2 = text2, text1
	}
	m, n := len(text1), len(text2)
	dp := make([]int, n+1)
	for i := 1; i <= m; i++ {
		prevDiag := 0
		for j := 1; j <= n; j++ {
			saved := dp[j]
			if text1[i-1] == text2[j-1] {
				dp[j] = prevDiag + 1
			} else if dp[j-1] > dp[j] {
				dp[j] = dp[j-1]
			}
			prevDiag = saved
		}
	}
	return dp[n]
}
```

</details>


## Classic Variants & What to Learn Next

High-yield disguises include **Delete Operation for Two Strings (LC 583)** (`m + n - 2 * LCS`), **Longest Palindromic Subsequence (LC 516)** (literally `LCS(s, reverse(s))` or [Interval DP](https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), **Uncrossed Lines (LC 1035)** (integer-array LCS in disguise), and **Shortest Common Supersequence (LC 1092)**.

Next steps:

1. Practice [Longest Common Subsequence](https://algo.codefather.cn/en/problems/1143-longest-common-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) from scratch in both 2D and 1D rolling forms.
2. Advance straight into [Edit Distance](https://algo.codefather.cn/en/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to extend the exact same grid and `prevDiag` pattern to insert/delete/replace transitions.
3. Explore [Interval DP](https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Longest Palindromic Substring](https://algo.codefather.cn/en/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#1143 Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/) (Medium)
- [#583 Delete Operation for Two Strings](https://leetcode.com/problems/delete-operation-for-two-strings/) (Medium)
- [#712 Minimum ASCII Delete Sum for Two Strings](https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/) (Medium)
- [#516 Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/) (Medium)
- [#1035 Uncrossed Lines](https://leetcode.com/problems/uncrossed-lines/) (Medium)

## Frequently Asked Questions

**Q: What is the exact code difference between Longest Common Subsequence and Longest Common Substring?**

Both set dp[i][j] = dp[i - 1][j - 1] + 1 on a match. On a mismatch, LCS takes max(dp[i - 1][j], dp[i][j - 1]) and returns dp[m][n], whereas Longest Common Substring resets dp[i][j] = 0 and tracks the global maximum across the entire table.

**Q: Does Git Diff actually allocate an O(mn) LCS table, or how does it stay millisecond-fast on large files?**

Full O(mn) tables would blow up on 50k-line files. Git uses Myers Diff (and Patience/Histogram variants), which searches the same LCS edit graph in O((m + n) · D) where D is the actual edit count—nearly linear when only a few lines changed.

**Q: After compressing LCS space to O(min(m, n)), can you still reconstruct the actual common subsequence string?**

A plain 1D rolling array discards prior rows. To recover the exact string in O(min(m, n)) space and O(mn) time, use Hirschberg's divide-and-conquer algorithm, splitting one string in half via forward/backward 1D LCS sweeps.

**Q: Why is Longest Palindromic Subsequence (LC 516) strictly equivalent to LCS(s, reverse(s))?**

Every palindrome reads identically forward and backward, so it appears as a subsequence of both s and reverse(s)—and conversely any longest common subsequence of s and reverse(s) maps to a longest palindromic subsequence of s.

**Q: How does LCS generalize to finding the Longest Common Subsequence of THREE strings?**

Extend the grid to 3D dp[i][j][k]: if all three tail characters match, take dp[i - 1][j - 1][k - 1] + 1; otherwise take the maximum of dp[i - 1][j][k], dp[i][j - 1][k], and dp[i][j][k - 1] in O(m · n · p) time.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
