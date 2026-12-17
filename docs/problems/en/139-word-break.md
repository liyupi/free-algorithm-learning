# #139 Word Break (单词拆分)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/word-break/](https://leetcode.com/problems/word-break/)

Word Break solves prefix reachability via 1D dynamic programming: dp[i] becomes true if any split j has dp[j] true and s[j..i) inside a hash set. Pruning splits by max word length L gives O(n * L^2) time (including slicing) and O(n + D) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | dp | `O(n * L^2)` | `O(n + D)` |

## Original Summary

Given a string s and a dictionary of words wordDict whose entries may be reused freely, determine whether s can be segmented into a sequence of one or more dictionary words. For s = "algonav" and wordDict = ["al", "go", "nav", "alg"], splitting into "al" + "go" + "nav" works and returns true.

A greedy left-to-right scan that always grabs the longest matching prefix quickly runs into dead ends. On `s = "algonav"` with `["al", "go", "nav", "alg"]`, grabbing `"alg"` leaves `"onav"`, which cannot be matched, whereas choosing the shorter `"al"` lets `"go"` and `"nav"` finish the string cleanly.

Falling back to plain backtracking fixes correctness but explodes exponentially on overlapping prefixes such as `"aaaaaa...b"` with `["a", "aa", "aaa"]`. Dynamic programming eliminates every redundant check by caching reachability at each prefix boundary.

Define a boolean array $dp[i]$ indicating whether the prefix of length $i$ ($s[0 \dots i - 1]$) can be formed from dictionary words, starting from the empty-prefix base case $dp[0] = true$. For every prefix end $i$ from $1$ to $n$, search for any split position $j < i$ such that $dp[j]$ is true and the slice $s[j \dots i - 1]$ belongs to the dictionary. Once any such $j$ succeeds, mark $dp[i] = true$ and move on to the next prefix.

Two small preprocessing details keep the implementation crisp and fast: insert all words into a hash set for $O(1)$ average lookup, and track the longest word length $maxLen$. Since no substring longer than $maxLen$ can match the dictionary, the inner loop only needs to test $j$ starting at $\max(0, i - maxLen)$. At the end, $dp[n]$ gives the final answer.

## Fresh Dry-Run Example

Let us trace `s = "algonav"` (length 7) with dictionary `["al", "go", "nav", "alg"]` (`maxLen = 3`). We start with `dp[0] = true` and all other entries `false`.

At `i = 1`, `"a"` is not in the set, so `dp[1] = false`. At `i = 2`, `j = 0` gives `dp[0] = true` and `"al"` is in the set, setting `dp[2] = true`. At `i = 3`, `j = 0` matches `"alg"`, setting `dp[3] = true`.

At `i = 4`, `j = 2` has `dp[2] = true` and `s[2..4) = "go"` matches, setting `dp[4] = true`. At `i = 5` and `i = 6`, no reachable split yields a dictionary word, leaving `dp[5] = dp[6] = false`. Finally at `i = 7`, the inner loop starts at `j = 7 - 3 = 4`, sees `dp[4] = true` and `s[4..7) = "nav"` in the set, marks `dp[7] = true`, and returns `true`.

**Complexity**: `O(n * L^2)` / `O(n + D)` — Let n be the length of s, L the longest word length, and D the total characters in wordDict. Across n positions we test at most L splits and slice/hash a substring of length up to L, taking O(n * L^2) time. The dp array and dictionary hash set require O(n + D) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def word_break(s: str, word_dict: list[str]) -> bool:
    word_set = set(word_dict)
    max_len = max((len(w) for w in word_dict), default=0)
    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True
    for i in range(1, n + 1):
        start = max(0, i - max_len)
        for j in range(start, i):
            if dp[j] and s[j:i] in word_set:
                dp[i] = True
                break
    return dp[n]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function wordBreak(s, wordDict) {
  const wordSet = new Set(wordDict);
  let maxLen = 0;
  for (const w of wordDict) {
    if (w.length > maxLen) maxLen = w.length;
  }
  const n = s.length;
  const dp = new Array(n + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= n; i++) {
    const start = Math.max(0, i - maxLen);
    for (let j = start; j < i; j++) {
      if (dp[j] && wordSet.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function wordBreak(s: string, wordDict: string[]): boolean {
  const wordSet = new Set<string>(wordDict);
  let maxLen = 0;
  for (const w of wordDict) {
    if (w.length > maxLen) maxLen = w.length;
  }
  const n = s.length;
  const dp: boolean[] = new Array(n + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= n; i++) {
    const start = Math.max(0, i - maxLen);
    for (let j = start; j < i; j++) {
      if (dp[j] && wordSet.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        Set<String> wordSet = new HashSet<>(wordDict);
        int maxLen = 0;
        for (String w : wordDict) {
            maxLen = Math.max(maxLen, w.length());
        }
        int n = s.length();
        boolean[] dp = new boolean[n + 1];
        dp[0] = true;
        for (int i = 1; i <= n; i++) {
            int start = Math.max(0, i - maxLen);
            for (int j = start; j < i; j++) {
                if (dp[j] && wordSet.contains(s.substring(j, i))) {
                    dp[i] = true;
                    break;
                }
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
#include <unordered_set>
#include <algorithm>
using namespace std;

class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        unordered_set<string> wordSet(wordDict.begin(), wordDict.end());
        int maxLen = 0;
        for (const string& w : wordDict) {
            maxLen = max(maxLen, static_cast<int>(w.size()));
        }
        int n = static_cast<int>(s.size());
        vector<bool> dp(n + 1, false);
        dp[0] = true;
        for (int i = 1; i <= n; ++i) {
            int start = max(0, i - maxLen);
            for (int j = start; j < i; ++j) {
                if (dp[j] && wordSet.count(s.substr(j, i - j))) {
                    dp[i] = true;
                    break;
                }
            }
        }
        return dp[n];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func wordBreak(s string, wordDict []string) bool {
	wordSet := make(map[string]bool, len(wordDict))
	maxLen := 0
	for _, w := range wordDict {
		wordSet[w] = true
		if len(w) > maxLen {
			maxLen = len(w)
		}
	}
	n := len(s)
	dp := make([]bool, n+1)
	dp[0] = true
	for i := 1; i <= n; i++ {
		start := i - maxLen
		if start < 0 {
			start = 0
		}
		for j := start; j < i; j++ {
			if dp[j] && wordSet[s[j:i]] {
				dp[i] = true
				break
			}
		}
	}
	return dp[n]
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How can we eliminate the O(L) substring allocation cost when dictionary words are long?**

Build a Trie from wordDict. Whenever dp[j] is true, walk forward along s[j], s[j + 1], ... inside the Trie and mark dp[k] = true whenever you hit a word-ending node. That removes substring slicing and improves time to O(n * L).

**Q: Why is Word Break considered a variant of unbounded knapsack?**

Think of string s as a knapsack of length n and each dictionary word as an unlimited item. Because word placement order matters, the outer loop iterates over string positions while the inner loop tries words, mirroring the permutation ordering of unbounded knapsack.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
