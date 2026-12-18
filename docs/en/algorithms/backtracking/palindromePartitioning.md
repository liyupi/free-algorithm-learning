# Palindrome Partitioning (分割回文串)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Palindrome Partitioning splits a string along valid cut positions into contiguous substrings so that every resulting piece reads identically forwards and backwards, enumerating every valid partition. Modeling string cut gaps as recursive branches turns partitioning directly into the familiar monotonic `startIndex` backtracking tree.

Its strength is immediate pruning whenever a candidate segment `s[start..end]` is not a palindrome, preventing wasted recursion on the suffix. Precomputing a 2D boolean DP table `isPal[l][r]` in O(n²) further cuts each segment check during backtracking from O(n) two-pointer scanning down to O(1) table lookup. In the worst case (such as `"aaaa"`), $2^{n-1}$ valid partitions exist, bounding output-sensitive time at O(n · 2ⁿ).

In production, this exact cut-position template powers Chinese word-segmentation candidate generation, IPv4 address recovery from digit logs, genomic palindromic restriction-site analysis, and ambiguous lexer tokenization. Remember one anchor rule: advance a cut pointer `start`, test `s[start..end]`, recurse to `end + 1` when valid, and prune immediately when not.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(n · 2ⁿ)` | `O(n²)` | `O(n · 2ⁿ)` |

![Palindrome Partitioning Whiteboard Diagram](../../../../assets/whiteboard/palindromePartitioning-en.jpg)

## Breaking a Wafer Bar to Understand Partition Backtracking

Suppose Yupi has a wafer bar stamped with `aab` and wants to snap it along the gaps between letters so that **every resulting piece is a palindrome** (reading the same forwards and backwards). Snapping every gap produces `["a", "a", "b"]`; snapping only the second gap produces `["aa", "b"]`. Leaving `"aab"` uncut fails because `"aab"` is not a palindrome.

A string of length $n$ has $n - 1$ internal gaps where you can choose to cut or not cut. **String partitioning is therefore the exact same monotonic decision tree as Combinations—instead of picking array elements, each recursive frame picks the next cut endpoint.**

## Modeling Cut Positions as a Backtracking Tree

Track `start`, the first uncut character index, and sweep `end` from `start` to `n - 1` to propose cutting out `s[start..end]`. If `s[start..end]` is not a palindrome, prune immediately with `continue` without recursing on the remaining suffix. If it is a palindrome, push it onto `path`, recurse from `end + 1`, and pop it on return. Reaching `start === s.length` means the entire string has been partitioned cleanly, so save a snapshot of `path`.

![Advancing cut pointer start and trial end along string gaps—why non-palindromes must continue, never break](../../../../assets/whiteboard/palindromePartitioning-cuts-en.jpg)

| Step | `start` | Trial `end` | Segment `s[start..end]` | Palindrome? | `path` & Action |
| --- | --- | --- | --- | --- | --- |
| 1 | `0` | `0` | `"a"` | Yes | Push `"a"`, recurse `start = 1` |
| 2 | `1` | `1` | `"a"` | Yes | Push `"a"`, recurse `start = 2` |
| 3 | `2` | `2` | `"b"` | Yes | Push `"b"`, save `["a","a","b"]` |
| 4 | `1` | `2` | `"ab"` | No | Prune immediately, backtrack to `start = 0` |
| 5 | `0` | `1` | `"aa"` | Yes | Push `"aa"`, recurse `start = 2` |
| 6 | `2` | `2` | `"b"` | Yes | Push `"b"`, save `["aa","b"]` |
| 7 | `0` | `2` | `"aab"` | No | Prune immediately, done |

## Precomputing a 2D Palindrome DP Table

Checking each candidate segment on the fly with [Two Pointers](https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) spends $O(n)$ per cut and repeatedly re-scans the same suffix substrings across sibling branches. Precomputing an $n \times n$ boolean DP table `isPal[l][r]` upfront eliminates all redundant scans:

![Bottom-up 4×4 palindrome DP table isPal(l)(r) for "abba" showing bottom-left dependency and O(1) lookup](../../../../assets/whiteboard/palindromePartitioning-dp-table-en.jpg)

$$\text{isPal}[l][r] = (s[l] = s[r]) \land (r - l \le 2 \lor \text{isPal}[l + 1][r - 1])$$

Fill `l` descending from `n - 1` down to `0` and `r` ascending from `l` to `n - 1` so `isPal[l + 1][r - 1]` is always computed before `isPal[l][r]`. Once built in $O(n^2)$, every backtracking branch checks palindromicity in strict $O(1)$.

| Approach | Per-Segment Check | Precompute Space | Worst-Case Time (e.g. `"aaaa"`) |
| --- | --- | --- | --- |
| Plain Two-Pointer Check | $O(n)$ | $O(n)$ stack | $O(n \cdot 2^n)$ with repeated scans |
| Precomputed 2D DP + Backtracking | $O(1)$ lookup | $O(n^2)$ table | $O(n \cdot 2^n)$ ($O(n^2)$ setup, much faster) |

## Where String Partition Backtracking Powers Real Engineering

Replace `isPal` with a domain validator and this exact skeleton drives real production tools. Chinese NLP **word tokenizers** cut unspaced text along dictionary boundaries and rank candidate segmentations via language models. Log parsers and **IPv4 address recovery** tools (LC 93) partition raw digit streams into 4 valid `0..255` octets without leading zeros. Bioinformatics pipelines scan DNA sequences for **palindromic restriction-enzyme cleavage sites** using precomputed interval tables. Ambiguous expression lexers in formula engines also apply memoized cut-point backtracking to enumerate valid tokenizations cleanly.

## Palindrome Partitioning vs. Word Break and Manacher

Match the algorithm to the output requirement: use **DP table + backtracking** when listing **all valid palindrome partitions** (LC 131); switch to $O(n^2)$ **1D DP** when only the **minimum number of cuts** is requested (LC 132) or when checking boolean dictionary feasibility as in [Word Break](https://algo.codefather.cn/en/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning); and use expand-around-center or $O(n)$ [Manacher's Algorithm](https://algo.codefather.cn/en/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when finding the single [Longest Palindromic Substring](https://algo.codefather.cn/en/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Basic Cut Backtracking, Then Upgrade With a 2D DP Table

### 1. Standard Backtracking With Two-Pointer Checks (LC 131)

Pay close attention to the inclusive segment `[start..end]` mapped to half-open `s.slice(start, end + 1)`, and advancing the next frame to `end + 1`. Run the JavaScript tab below to verify.

#### 💻 Basic Palindrome Partitioning With Two Pointers (LC 131)

<details open>
<summary><b>Python</b></summary>

```python
def partition_basic(s: str) -> list[list[str]]:
    res: list[list[str]] = []
    path: list[str] = []

    def is_pal(l: int, r: int) -> bool:
        while l < r:
            if s[l] != s[r]:
                return False
            l += 1
            r -= 1
        return True

    def backtrack(start: int) -> None:
        if start == len(s):
            res.append(path.copy())
            return
        for end in range(start, len(s)):
            if not is_pal(start, end):
                continue
            path.append(s[start : end + 1])
            backtrack(end + 1)
            path.pop()

    backtrack(0)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function isPalindrome(s, left, right) {
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }
  return true;
}

function partitionBasic(s) {
  const res = [];
  const path = [];

  function backtrack(start) {
    if (start === s.length) {
      res.push(path.slice());
      return;
    }
    for (let end = start; end < s.length; end++) {
      // 当前切片非回文则跳过（绝不能 break，更长前缀仍可能成回文）
      if (!isPalindrome(s, start, end)) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}

const r1 = partitionBasic("aab");
const r2 = partitionBasic("abba");
const r3 = partitionBasic("a");

console.log('"aab" 分割方案:', JSON.stringify(r1));
console.log('"abba" 分割方案:', JSON.stringify(r2));

const ok =
  JSON.stringify(r1) === '[["a","a","b"],["aa","b"]]' &&
  r2.length === 3 &&
  JSON.stringify(r3) === '[["a"]]';
console.log(ok ? "✅ 基础分割回文串自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function isPalindrome(s: string, l: number, r: number): boolean {
  while (l < r) {
    if (s[l++] !== s[r--]) return false;
  }
  return true;
}

export function partitionBasic(s: string): string[][] {
  const res: string[][] = [];
  const path: string[] = [];

  function backtrack(start: number): void {
    if (start === s.length) {
      res.push([...path]);
      return;
    }
    for (let end = start; end < s.length; end++) {
      if (!isPalindrome(s, start, end)) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PalindromePartitionBasic {
    public static List<List<String>> partition(String s) {
        List<List<String>> res = new ArrayList<>();
        List<String> path = new ArrayList<>();
        backtrack(s, 0, path, res);
        return res;
    }

    private static void backtrack(String s, int start, List<String> path, List<List<String>> res) {
        if (start == s.length()) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int end = start; end < s.length(); end++) {
            if (!isPal(s, start, end)) continue;
            path.add(s.substring(start, end + 1));
            backtrack(s, end + 1, path, res);
            path.remove(path.size() - 1);
        }
    }

    private static boolean isPal(String s, int l, int r) {
        while (l < r) {
            if (s.charAt(l++) != s.charAt(r--)) return false;
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>

class PalindromePartitionBasic {
public:
    std::vector<std::vector<std::string>> partition(const std::string& s) {
        std::vector<std::vector<std::string>> res;
        std::vector<std::string> path;
        backtrack(s, 0, path, res);
        return res;
    }

private:
    static bool isPal(const std::string& s, size_t l, size_t r) {
        while (l < r) {
            if (s[l++] != s[r--]) return false;
        }
        return true;
    }

    void backtrack(const std::string& s, size_t start,
                   std::vector<std::string>& path,
                   std::vector<std::vector<std::string>>& res) {
        if (start == s.size()) {
            res.push_back(path);
            return;
        }
        for (size_t end = start; end < s.size(); ++end) {
            if (!isPal(s, start, end)) continue;
            path.push_back(s.substr(start, end - start + 1));
            backtrack(s, end + 1, path, res);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func PartitionBasic(s string) [][]string {
	var res [][]string
	var path []string

	isPal := func(l, r int) bool {
		for l < r {
			if s[l] != s[r] {
				return false
			}
			l++
			r--
		}
		return true
	}

	var backtrack func(start int)
	backtrack = func(start int) {
		if start == len(s) {
			snap := make([]string, len(path))
			copy(snap, path)
			res = append(res, snap)
			return
		}
		for end := start; end < len(s); end++ {
			if !isPal(start, end) {
				continue
			}
			path = append(path, s[start:end+1])
			backtrack(end + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return res
}
```

</details>


### 2. Precomputed 2D Palindrome DP Table + Backtracking (LC 131)

Filling `isPal[l][r]` bottom-up upfront drops every branch check to $O(1)$. Run the self-check below to verify `"aaaa"` yields all $2^3 = 8$ valid partitions cleanly.

#### 💻 DP-Precomputed Palindrome Partitioning (LC 131 Optimized)

<details open>
<summary><b>Python</b></summary>

```python
def partition_with_dp(s: str) -> list[list[str]]:
    n = len(s)
    is_pal = [[False] * n for _ in range(n)]
    # 倒序填充 l，保证依赖项 is_pal[l + 1][r - 1] 已提前算出
    for l in range(n - 1, -1, -1):
        for r in range(l, n):
            if s[l] == s[r] and (r - l <= 2 or is_pal[l + 1][r - 1]):
                is_pal[l][r] = True

    res: list[list[str]] = []
    path: list[str] = []

    def backtrack(start: int) -> None:
        if start == n:
            res.append(path.copy())
            return
        for end in range(start, n):
            if not is_pal[start][end]:
                continue
            path.append(s[start : end + 1])
            backtrack(end + 1)
            path.pop()

    backtrack(0)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function partitionWithDP(s) {
  const n = s.length;
  // 1. O(n²) 预处理二维回文查询表，外层 l 倒序保证 isPal[l+1][r-1] 已就绪
  const isPal = Array.from({ length: n }, () => new Array(n).fill(false));
  for (let l = n - 1; l >= 0; l--) {
    for (let r = l; r < n; r++) {
      if (s[l] === s[r] && (r - l <= 2 || isPal[l + 1][r - 1])) {
        isPal[l][r] = true;
      }
    }
  }

  const res = [];
  const path = [];
  let tableLookups = 0;

  // 2. 回溯过程中 O(1) 查表剪枝
  function backtrack(start) {
    if (start === n) {
      res.push(path.slice());
      return;
    }
    for (let end = start; end < n; end++) {
      tableLookups++;
      if (!isPal[start][end]) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  }

  backtrack(0);
  return { res, tableLookups };
}

const r1 = partitionWithDP("aab");
const r2 = partitionWithDP("abba");
const r3 = partitionWithDP("aaaa");

console.log('"abba" 分割方案:', JSON.stringify(r2.res));
console.log('"aaaa" 方案总数:', r3.res.length, "(理论 2^3 = 8), O(1) 查表次数:", r3.tableLookups);

const ok =
  r1.res.length === 2 &&
  r2.res.length === 3 &&
  r3.res.length === 8;
console.log(ok ? "✅ DP 预处理加速版分割回文串自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function partitionWithDP(s: string): string[][] {
  const n = s.length;
  const isPal: boolean[][] = Array.from({ length: n }, () => new Array(n).fill(false));
  for (let l = n - 1; l >= 0; l--) {
    for (let r = l; r < n; r++) {
      if (s[l] === s[r] && (r - l <= 2 || isPal[l + 1][r - 1])) {
        isPal[l][r] = true;
      }
    }
  }

  const res: string[][] = [];
  const path: string[] = [];

  function backtrack(start: number): void {
    if (start === n) {
      res.push([...path]);
      return;
    }
    for (let end = start; end < n; end++) {
      if (!isPal[start][end]) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PalindromePartitionDP {
    public static List<List<String>> partition(String s) {
        int n = s.length();
        boolean[][] isPal = new boolean[n][n];
        for (int l = n - 1; l >= 0; l--) {
            for (int r = l; r < n; r++) {
                if (s.charAt(l) == s.charAt(r) && (r - l <= 2 || isPal[l + 1][r - 1])) {
                    isPal[l][r] = true;
                }
            }
        }
        List<List<String>> res = new ArrayList<>();
        List<String> path = new ArrayList<>();
        backtrack(s, 0, isPal, path, res);
        return res;
    }

    private static void backtrack(String s, int start, boolean[][] isPal,
                                  List<String> path, List<List<String>> res) {
        if (start == s.length()) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int end = start; end < s.length(); end++) {
            if (!isPal[start][end]) continue;
            path.add(s.substring(start, end + 1));
            backtrack(s, end + 1, isPal, path, res);
            path.remove(path.size() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>

class PalindromePartitionDP {
public:
    std::vector<std::vector<std::string>> partition(const std::string& s) {
        int n = static_cast<int>(s.size());
        std::vector<std::vector<bool>> isPal(n, std::vector<bool>(n, false));
        for (int l = n - 1; l >= 0; --l) {
            for (int r = l; r < n; ++r) {
                if (s[l] == s[r] && (r - l <= 2 || isPal[l + 1][r - 1])) {
                    isPal[l][r] = true;
                }
            }
        }
        std::vector<std::vector<std::string>> res;
        std::vector<std::string> path;
        backtrack(s, 0, isPal, path, res);
        return res;
    }

private:
    void backtrack(const std::string& s, int start,
                   const std::vector<std::vector<bool>>& isPal,
                   std::vector<std::string>& path,
                   std::vector<std::vector<std::string>>& res) {
        int n = static_cast<int>(s.size());
        if (start == n) {
            res.push_back(path);
            return;
        }
        for (int end = start; end < n; ++end) {
            if (!isPal[start][end]) continue;
            path.push_back(s.substr(start, end - start + 1));
            backtrack(s, end + 1, isPal, path, res);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func PartitionWithDP(s string) [][]string {
	n := len(s)
	isPal := make([][]bool, n)
	for i := range isPal {
		isPal[i] = make([]bool, n)
	}
	for l := n - 1; l >= 0; l-- {
		for r := l; r < n; r++ {
			if s[l] == s[r] && (r-l <= 2 || isPal[l+1][r-1]) {
				isPal[l][r] = true
			}
		}
	}

	var res [][]string
	var path []string

	var backtrack func(start int)
	backtrack = func(start int) {
		if start == n {
			snap := make([]string, len(path))
			copy(snap, path)
			res = append(res, snap)
			return
		}
		for end := start; end < n; end++ {
			if !isPal[start][end] {
				continue
			}
			path = append(path, s[start:end+1])
			backtrack(end + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return res
}
```

</details>


## Classic Variants and Next Steps

Tweaking depth and segment constraints unlocks Restore IP Addresses (LC 93, fixed 4 segments with length bounds), Word Break II (LC 140, memoized dictionary partitioning), and Palindrome Partitioning II (LC 132, reusing `isPal[l][r]` inside 1D DP for minimum cuts).

1. Level up from 1D strings to 2D grids in [Word Search](https://algo.codefather.cn/en/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Compare palindrome techniques in [Manacher's Algorithm](https://algo.codefather.cn/en/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice [Palindrome Partitioning](https://algo.codefather.cn/en/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and contrast it with [Word Break](https://algo.codefather.cn/en/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#131 Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/) (Medium)
- [#132 Palindrome Partitioning II](https://leetcode.com/problems/palindrome-partitioning-ii/) (Hard)
- [#93 Restore IP Addresses](https://leetcode.com/problems/restore-ip-addresses/) (Medium)
- [#140 Word Break II](https://leetcode.com/problems/word-break-ii/) (Hard)

## Frequently Asked Questions

**Q: Why is Palindrome Partitioning O(n · 2ⁿ), and doesn't the O(n²) DP preprocessing slow it down?**

Up to 2ⁿ⁻¹ valid partitions exist and outputting each copies n characters total, making O(n · 2ⁿ) unavoidable. O(n²) preprocessing is negligible next to 2ⁿ and removes repeated O(n) scans inside the tree.

**Q: Is there another way besides bottom-up 2D DP to precompute the palindrome table?**

Yes—you can run expand-around-center from all 2n - 1 centers to fill isPal in O(n²), or memoize (l, r) lazily with a 3-state cache during backtracking.

**Q: Can I reuse LC 131 backtracking for Palindrome Partitioning II (LC 132, minimum cuts)?**

No—LC 132 has n up to 2,000, where backtracking explodes. Reuse the O(n²) isPal table and run an O(n²) 1D DP where dp[i] tracks the minimum cuts for prefix s[0..i].

**Q: How closely does Restore IP Addresses (LC 93) match Palindrome Partitioning?**

They share the exact same skeleton: swap the palindrome check for a 1–3 digit octet validator (0..255, no leading zero), require path.length === 4 at start === s.length, and prune whenever remaining characters cannot fit the remaining segments.

**Q: Why does a single-character cut (end === start) always pass in Palindrome Partitioning?**

Every single character is trivially a palindrome, guaranteeing that any non-empty string always has at least one valid partition (every character separated).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
