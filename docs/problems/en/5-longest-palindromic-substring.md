# #5 Longest Palindromic Substring (最长回文子串)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/longest-palindromic-substring/](https://leetcode.com/problems/longest-palindromic-substring/)

Longest Palindromic Substring is solved cleanly via Expand Around Center across all 2n - 1 odd and even centers. Recording only the best start index and length achieves O(n^2) time and O(1) auxiliary space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(n^2)` | `O(1)` |

## Original Summary

Given a string s, find and return its longest contiguous substring that reads the same forward and backward (any tie-breaking winner is valid). For "xabcbay", the longest palindromic substring is "abcba".

A brute-force check inspects every $(i, j)$ pair and verifies symmetry in linear time, costing $O(n^3)$. You can eliminate redundant work by noticing a palindrome's recursive anatomy: $s[i \dots j]$ is palindromic if and only if $s[i] == s[j]$ and the inner slice $s[i + 1 \dots j - 1]$ is palindromic.

Standard 2D interval DP translates that rule into a boolean table $dp[i][j]$, cutting time to $O(n^2)$ at the cost of $O(n^2)$ space. Yet following the exact same inside-out expansion directly with two pointers drops memory all the way down to $O(1)$ without adding any complexity—this is the Expand Around Center technique.

Every palindrome grows symmetrically from one of $2n - 1$ possible centers: either a single character $(i, i)$ for odd-length palindromes like `"abcba"`, or the gap between two adjacent characters $(i, i + 1)$ for even-length palindromes like `"abba"`.

At each index $i$, expand outward from both $(i, i)$ and $(i, i + 1)$ while `left >= 0`, `right < n`, and `s[left] === s[right]`. The moment expansion stops, `left` and `right` sit one step outside the palindrome, so the valid substring starts at `left + 1` with length `right - left - 1`. Recording only `bestStart` and `bestLen` avoids creating intermediate substrings during the scan and slices the final answer once at the very end.

## Fresh Dry-Run Example

Let us trace `s = "xabcbay"` (length 7). For centers `i = 0, 1, 2`, odd expansions stop at length 1 and even expansions fail immediately, keeping `bestLen = 1`.

At `i = 3 ('c')`, odd expansion starts at `(3, 3)`: `'c' == 'c'`, then `(2, 4)` matches `'b' == 'b'`, then `(1, 5)` matches `'a' == 'a'`, and `(0, 6)` stops because `'x' != 'y'`. The valid slice begins at `0 + 1 = 1` with length `6 - 0 - 1 = 5`, updating `bestStart = 1, bestLen = 5`. Remaining centers produce length 1, so we slice `"abcba"`.

On an even-length example like `"cabbad"`, center `i = 2` triggers the even expansion `(2, 3)` (`'b' == 'b'`), expands to `(1, 4)` (`'a' == 'a'`), stops at `(0, 5)` (`'c' != 'd'`), and extracts `"abba"` of length 4.

**Complexity**: `O(n^2)` / `O(1)` — Each of the 2n - 1 centers expands at most O(n) steps in the worst case (such as all identical characters), giving O(n^2) time. Only scalar index variables are stored beyond the returned slice, using O(1) extra space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def longest_palindrome(s: str) -> str:
    n = len(s)
    if n < 2:
        return s
    best_start = 0
    best_len = 1

    def expand(left: int, right: int) -> None:
        nonlocal best_start, best_len
        while left >= 0 and right < n and s[left] == s[right]:
            left -= 1
            right += 1
        length = right - left - 1
        if length > best_len:
            best_len = length
            best_start = left + 1

    for i in range(n):
        expand(i, i)
        expand(i, i + 1)
    return s[best_start : best_start + best_len]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function longestPalindrome(s) {
  const n = s.length;
  if (n < 2) return s;
  let bestStart = 0;
  let bestLen = 1;

  function expand(left, right) {
    while (left >= 0 && right < n && s[left] === s[right]) {
      left--;
      right++;
    }
    const len = right - left - 1;
    if (len > bestLen) {
      bestLen = len;
      bestStart = left + 1;
    }
  }

  for (let i = 0; i < n; i++) {
    expand(i, i);
    expand(i, i + 1);
  }
  return s.slice(bestStart, bestStart + bestLen);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function longestPalindrome(s: string): string {
  const n = s.length;
  if (n < 2) return s;
  let bestStart = 0;
  let bestLen = 1;

  const expand = (left: number, right: number): void => {
    while (left >= 0 && right < n && s[left] === s[right]) {
      left--;
      right++;
    }
    const len = right - left - 1;
    if (len > bestLen) {
      bestLen = len;
      bestStart = left + 1;
    }
  };

  for (let i = 0; i < n; i++) {
    expand(i, i);
    expand(i, i + 1);
  }
  return s.slice(bestStart, bestStart + bestLen);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    private int bestStart = 0;
    private int bestLen = 1;

    public String longestPalindrome(String s) {
        int n = s.length();
        if (n < 2) {
            return s;
        }
        bestStart = 0;
        bestLen = 1;
        for (int i = 0; i < n; i++) {
            expand(s, i, i);
            expand(s, i, i + 1);
        }
        return s.substring(bestStart, bestStart + bestLen);
    }

    private void expand(String s, int left, int right) {
        int n = s.length();
        while (left >= 0 && right < n && s.charAt(left) == s.charAt(right)) {
            left--;
            right++;
        }
        int len = right - left - 1;
        if (len > bestLen) {
            bestLen = len;
            bestStart = left + 1;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
using namespace std;

class Solution {
public:
    string longestPalindrome(string s) {
        int n = static_cast<int>(s.size());
        if (n < 2) return s;
        int bestStart = 0;
        int bestLen = 1;

        auto expand = [&](int left, int right) {
            while (left >= 0 && right < n && s[left] == s[right]) {
                --left;
                ++right;
            }
            int len = right - left - 1;
            if (len > bestLen) {
                bestLen = len;
                bestStart = left + 1;
            }
        };

        for (int i = 0; i < n; ++i) {
            expand(i, i);
            expand(i, i + 1);
        }
        return s.substr(bestStart, bestLen);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func longestPalindrome(s string) string {
	n := len(s)
	if n < 2 {
		return s
	}
	bestStart, bestLen := 0, 1
	expand := func(left, right int) {
		for left >= 0 && right < n && s[left] == s[right] {
			left--
			right++
		}
		length := right - left - 1
		if length > bestLen {
			bestLen = length
			bestStart = left + 1
		}
	}
	for i := 0; i < n; i++ {
		expand(i, i)
		expand(i, i+1)
	}
	return s[bestStart : bestStart+bestLen]
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Both 2D DP and Expand Around Center run in O(n^2) time; why is center expansion preferred in interviews?**

Center expansion uses O(1) space instead of an n by n table, and on typical strings almost every center mismatches after one or two characters, making its real-world runtime much faster than filling every DP cell.

**Q: What algorithm solves Longest Palindromic Substring in strict O(n) time?**

Manacher's Algorithm achieves strict O(n) time by inserting sentinel separators to unify odd and even palindromes, then reusing previously computed mirror radii inside the rightmost palindrome boundary.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
