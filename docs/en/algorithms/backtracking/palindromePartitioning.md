# Palindrome Partitioning (分割回文串)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Palindrome Partitioning — Model string cut positions as backtracking branches with precomputed palindrome checks. It runs in O(n · 2ⁿ) time and O(n²) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(n · 2ⁿ)` | `O(n²)` | `O(n · 2ⁿ)` |

## Intuition First

**Palindrome Partitioning** is a foundational pillar of **Backtracking**. In plain English: Model string cut positions as backtracking branches with precomputed palindrome checks.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n · 2ⁿ)` | Core asymptotic runtime |
| Space | `O(n²)` | Auxiliary buffers or recursion call stack |


## When to Reach for Palindrome Partitioning

Whenever a problem mentions cues like 分割回文串, Palindrome Partitioning, palindromePartitioning, 回文分割, or your brute-force draft risks Time Limit Exceeded, check whether **Palindrome Partitioning** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def partition(s: str) -> list[list[str]]:
    n = len(s)
    dp = [[False] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            dp[i][j] = (s[i] == s[j]) and (j - i <= 2 or dp[i + 1][j - 1])
    res, path = [], []
    def dfs(start: int):
        if start == n:
            res.append(path[:])
            return
        for end in range(start, n):
            if dp[start][end]:
                path.append(s[start:end + 1])
                dfs(end + 1)
                path.pop()
    dfs(0)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function partitionPalindrome(s) {
  const n = s.length;
  // 预处理区间 [i..j] 是否回文
  const isPal = Array.from({ length: n }, () => Array(n).fill(false));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      isPal[i][j] = s[i] === s[j] && (j - i <= 2 || isPal[i + 1][j - 1]);
    }
  }
  const res = [], path = [];
  function dfs(start) {
    if (start === n) { res.push([...path]); return; }
    for (let end = start; end < n; end++) {
      if (!isPal[start][end]) continue;
      path.push(s.slice(start, end + 1));
      dfs(end + 1);
      path.pop();
    }
  }
  dfs(0);
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function partitionPalindrome(s: string): string[][] {
  const n = s.length;
  const isPal = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      isPal[i][j] = s[i] === s[j] && (j - i <= 2 || isPal[i + 1][j - 1]);
    }
  }
  const res: string[][] = [], path: string[] = [];
  const dfs = (start: number) => {
    if (start === n) { res.push([...path]); return; }
    for (let end = start; end < n; end++) {
      if (!isPal[start][end]) continue;
      path.push(s.slice(start, end + 1));
      dfs(end + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PalindromePartitioning {
    public static List<List<String>> partition(String s) {
        int n = s.length();
        boolean[][] dp = new boolean[n][n];
        for (int i = n - 1; i >= 0; i--) {
            for (int j = i; j < n; j++) {
                dp[i][j] = s.charAt(i) == s.charAt(j) && (j - i <= 2 || dp[i + 1][j - 1]);
            }
        }
        List<List<String>> res = new ArrayList<>();
        dfs(s, 0, dp, new ArrayList<>(), res);
        return res;
    }
    private static void dfs(String s, int start, boolean[][] dp, List<String> path, List<List<String>> res) {
        if (start == s.length()) { res.add(new ArrayList<>(path)); return; }
        for (int end = start; end < s.length(); end++) {
            if (!dp[start][end]) continue;
            path.add(s.substring(start, end + 1));
            dfs(s, end + 1, dp, path, res);
            path.remove(path.size() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <string>

void dfsPal(const std::string& s, int start, const std::vector<std::vector<bool>>& dp,
            std::vector<std::string>& path, std::vector<std::vector<std::string>>& res) {
    if (start == (int)s.size()) { res.push_back(path); return; }
    for (int end = start; end < (int)s.size(); ++end) {
        if (!dp[start][end]) continue;
        path.push_back(s.substr(start, end - start + 1));
        dfsPal(s, end + 1, dp, path, res);
        path.pop_back();
    }
}

std::vector<std::vector<std::string>> partitionPalindrome(const std::string& s) {
    int n = (int)s.size();
    std::vector<std::vector<bool>> dp(n, std::vector<bool>(n, false));
    for (int i = n - 1; i >= 0; --i)
        for (int j = i; j < n; ++j)
            dp[i][j] = s[i] == s[j] && (j - i <= 2 || dp[i + 1][j - 1]);
    std::vector<std::vector<std::string>> res;
    std::vector<std::string> path;
    dfsPal(s, 0, dp, path, res);
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtrack

func PartitionPalindrome(s string) [][]string {
	n := len(s)
	dp := make([][]bool, n)
	for i := range dp {
		dp[i] = make([]bool, n)
	}
	for i := n - 1; i >= 0; i-- {
		for j := i; j < n; j++ {
			dp[i][j] = s[i] == s[j] && (j-i <= 2 || dp[i+1][j-1])
		}
	}
	var res [][]string
	var path []string
	var dfs func(int)
	dfs = func(start int) {
		if start == n {
			res = append(res, append([]string(nil), path...))
			return
		}
		for end := start; end < n; end++ {
			if dp[start][end] {
				path = append(path, s[start:end+1])
				dfs(end + 1)
				path = path[:len(path)-1]
			}
		}
	}
	dfs(0)
	return res
}
```

</details>

## Curated LeetCode Practice

- [#131 Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/) (Medium)
- [#132 Palindrome Partitioning II](https://leetcode.com/problems/palindrome-partitioning-ii/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Palindrome Partitioning?**

Palindrome Partitioning operates in O(n · 2ⁿ) time and O(n²) space.

**Q: What is the fastest way for beginners to master Palindrome Partitioning?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Palindrome Partitioning over alternatives?**

Model string cut positions as backtracking branches with precomputed palindrome checks. Inside Backtracking workflows, reach for Palindrome Partitioning whenever you see 分割回文串, Palindrome Partitioning, palindromePartitioning requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Palindrome Partitioning?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Palindrome Partitioning actually used in real-world software engineering?**

As a core building block of Backtracking, Palindrome Partitioning powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Palindrome Partitioning?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Backtracking, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
