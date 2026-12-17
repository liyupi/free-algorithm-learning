# #131 Palindrome Partitioning (分割回文串)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/palindrome-partitioning/](https://leetcode.com/problems/palindrome-partitioning/)

Palindrome Partitioning uses backtracking to explore valid palindromic prefixes from each starting index while pruning non-palindromic branches immediately, running in O(n · 2^n) time and O(n) auxiliary space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n · 2^n)` | `O(n)` |

## Original Summary

Given a string of lowercase letters, split it into contiguous substrings so that every piece reads the same forward and backward, and return every valid way to partition the string.

When a problem asks for every valid way to break a string apart, the naive instinct is to enumerate all 2^(n-1) ways to place breaks between adjacent characters and only check whether every resulting piece is a palindrome at the very end. That wastes enormous effort exploring deep branches whose very first substring already fails the palindrome rule.

A much cleaner strategy is backtracking with immediate pruning. Think of a cursor called start representing the beginning of the untouched suffix. At each recursive step, we try every ending index end from start through the last character of the string, inspecting the candidate prefix s[start..end]. Whenever that prefix is not a palindrome, we abandon that branch immediately without recursing into the rest of the string, because no suffix split can ever salvage an invalid prefix.

Whenever s[start..end] is a palindrome, we append it to our working list path and recurse starting from end + 1. Once start reaches the length of the string, every character has been covered by valid palindromic pieces, so we save a fresh snapshot copy of path into our results list. As each recursive call unwinds, we pop the last piece off path to restore state before testing a longer ending index.

One subtle bug trips up many candidates during interviews: pushing the mutable path reference directly into the output array instead of cloning it. Because backtracking mutates the same path array in place, forgetting to copy produces empty lists in the final answer. Notice also that checking whether a slice is a palindrome with two inward pointers keeps auxiliary memory tight at O(n), while precomputing a 2D boolean table can speed up repeated checks if needed.

## Fresh Dry-Run Example

Let us trace the algorithm on the string "abba". Recursion starts at start = 0 with an empty path. At end = 0, "a" is a palindrome, so path becomes ["a"] and we recurse to start = 1. Picking "b" at end = 1, "b" at end = 2, and "a" at end = 3 drives start to 4, recording our first complete partition ["a", "b", "b", "a"].

As recursion unwinds back to start = 2, extending to end = 3 forms "ba", which fails the palindrome check and is skipped immediately. Returning to start = 1, path is back to ["a"]. Extending to end = 2 yields the palindrome "bb", and recursing to start = 3 picks up "a", producing our second valid partition ["a", "bb", "a"]. Trying end = 3 from start = 1 gives "bba", which is pruned right away.

Finally, execution unwinds all the way back to start = 0 with an empty path. The candidates "ab" and "abb" are rejected immediately, while end = 3 produces the full-string palindrome "abba", reaching start = 4 and recording ["abba"]. With no indices left to try, the function returns [["a", "b", "b", "a"], ["a", "bb", "a"], ["abba"]].

**Complexity**: `O(n · 2^n)` / `O(n)` — A string of length n can have up to 2^(n-1) valid partitions (for instance, all identical letters), and building or validating each partition takes O(n) work, giving O(n · 2^n) total time. Excluding the output list itself, the recursion stack and active path hold at most n elements, so auxiliary space is O(n).

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def partition(s: str) -> list[list[str]]:
    result: list[list[str]] = []
    path: list[str] = []
    n = len(s)

    def is_palindrome(left: int, right: int) -> bool:
        while left < right:
            if s[left] != s[right]:
                return False
            left += 1
            right -= 1
        return True

    def backtrack(start: int) -> None:
        if start == n:
            result.append(path[:])
            return
        for end in range(start, n):
            if not is_palindrome(start, end):
                continue
            path.append(s[start : end + 1])
            backtrack(end + 1)
            path.pop()

    backtrack(0)
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function partition(s) {
  const result = [];
  const path = [];

  function isPalindrome(left, right) {
    while (left < right) {
      if (s[left] !== s[right]) return false;
      left++;
      right--;
    }
    return true;
  }

  function backtrack(start) {
    if (start === s.length) {
      result.push([...path]);
      return;
    }
    for (let end = start; end < s.length; end++) {
      if (!isPalindrome(start, end)) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function partition(s: string): string[][] {
  const result: string[][] = [];
  const path: string[] = [];

  function isPalindrome(left: number, right: number): boolean {
    while (left < right) {
      if (s[left] !== s[right]) return false;
      left++;
      right--;
    }
    return true;
  }

  function backtrack(start: number): void {
    if (start === s.length) {
      result.push([...path]);
      return;
    }
    for (let end = start; end < s.length; end++) {
      if (!isPalindrome(start, end)) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<String>> partition(String s) {
        List<List<String>> result = new ArrayList<>();
        List<String> path = new ArrayList<>();
        backtrack(s, 0, path, result);
        return result;
    }

    private void backtrack(String s, int start, List<String> path, List<List<String>> result) {
        if (start == s.length()) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int end = start; end < s.length(); end++) {
            if (!isPalindrome(s, start, end)) continue;
            path.add(s.substring(start, end + 1));
            backtrack(s, end + 1, path, result);
            path.remove(path.size() - 1);
        }
    }

    private boolean isPalindrome(String s, int left, int right) {
        while (left < right) {
            if (s.charAt(left++) != s.charAt(right--)) return false;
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
using namespace std;

class Solution {
public:
    vector<vector<string>> partition(string s) {
        vector<vector<string>> result;
        vector<string> path;
        backtrack(s, 0, path, result);
        return result;
    }

private:
    bool isPalindrome(const string& s, int left, int right) {
        while (left < right) {
            if (s[left++] != s[right--]) return false;
        }
        return true;
    }

    void backtrack(const string& s, int start, vector<string>& path, vector<vector<string>>& result) {
        int n = static_cast<int>(s.size());
        if (start == n) {
            result.push_back(path);
            return;
        }
        for (int end = start; end < n; ++end) {
            if (!isPalindrome(s, start, end)) continue;
            path.push_back(s.substr(start, end - start + 1));
            backtrack(s, end + 1, path, result);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func partition(s string) [][]string {
	var result [][]string
	var path []string
	n := len(s)

	isPalindrome := func(left, right int) bool {
		for left < right {
			if s[left] != s[right] {
				return false
			}
			left++
			right--
		}
		return true
	}

	var backtrack func(start int)
	backtrack = func(start int) {
		if start == n {
			snapshot := make([]string, len(path))
			copy(snapshot, path)
			result = append(result, snapshot)
			return
		}
		for end := start; end < n; end++ {
			if !isPalindrome(start, end) {
				continue
			}
			path = append(path, s[start:end+1])
			backtrack(end + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return result
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Does precomputing a palindrome DP table lower the asymptotic time complexity?**

Precomputing a 2D boolean table drops each palindrome query from O(n) to O(1) and saves repeated comparisons in practice. However, copying up to 2^(n-1) partitions of total length n still dominates the asymptotic bound, so overall time remains O(n · 2^n) while extra space increases from O(n) to O(n²).

**Q: What if the problem only asks for the minimum number of cuts instead of every partition?**

When only the minimum cut count is needed, backtracking becomes unnecessarily slow because it enumerates exponential combinations. Instead, switching to dynamic programming—defining dp[i] as the fewest cuts for the prefix of length i alongside a palindrome table—solves that variant in O(n²) time.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
