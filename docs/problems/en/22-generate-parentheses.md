# #22 Generate Parentheses (括号生成)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/22-generate-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/22-generate-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/generate-parentheses/](https://leetcode.com/problems/generate-parentheses/)

Generate Parentheses uses constraint-pruned backtracking tracking `open` and `close` counts—adding `(` when `open < n` and `)` when `close < open`—to generate exactly the n-th Catalan number of balanced strings.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | backtracking | `O(4^n / sqrt(n))` | `O(n)` |

## Original Summary

Given a positive integer n representing n pairs of parentheses, generate and return all combinations of well-formed, properly balanced parentheses strings of length 2n.

The brute-force approach generates all $2^{2n}$ strings of `'('` and `')'` and filters each one with a stack. That wastes almost all of its effort building prefixes like `")..."` or `"())..."` that can never become valid.

Instead, enforce the validity invariants **during** construction so invalid branches are pruned at birth. Track two counts: how many left parentheses `open` and right parentheses `close` we have placed so far.

At every step, two crisp rules tell us which characters are legal next: we may append `'('` whenever `open < n`, and we may append `')'` whenever `close < open` (guaranteeing every closing parenthesis has an unmatched opening partner waiting before it).

With those two guards in place, no invalid prefix can ever be formed. Once `path.length === 2 * n`, both `open` and `close` must equal `n`, so every leaf we reach is guaranteed to be a unique, perfectly balanced string with zero post-validation needed.

## Fresh Dry-Run Example

Let us trace `n = 2` (target length `4`).

At `"" (open=0, close=0)`, only `open < 2` holds, so we place `'('` -> `"(" (1, 0)`.

At `"(" (1, 0)`, both guards hold! Taking the left branch places `'('` -> `"((" (2, 0)`. Now `open` is maxed out, so we can only close twice: `"(()" (2, 1)` -> `"(())" (2, 2)`, recording `"(())"`.

Backtracking to `"(" (1, 0)`, the second branch places `')'` -> `"()" (1, 1)`. Since `close === open`, placing `')'` is blocked (automatically pruning `"())"`); we must place `'('` -> `"()(" (2, 1)`, then `')'` -> `"()()" (2, 2)`, recording `"()()"`. Both valid strings `["(())", "()()"]` are generated with zero wasted work.

**Complexity**: `O(4^n / sqrt(n))` / `O(n)` — The number of valid outputs is the n-th Catalan number C_n ~ 4^n / (n * sqrt(n)), and materializing each length-2n string takes O(n) work, yielding O(4^n / sqrt(n)) time. Auxiliary memory for the recursion stack and buffer is O(n).

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def generate_parenthesis(n: int) -> list[str]:
    result: list[str] = []
    path: list[str] = []

    def backtrack(open_cnt: int, close_cnt: int) -> None:
        if len(path) == 2 * n:
            result.append("".join(path))
            return
        if open_cnt < n:
            path.append("(")
            backtrack(open_cnt + 1, close_cnt)
            path.pop()
        if close_cnt < open_cnt:
            path.append(")")
            backtrack(open_cnt, close_cnt + 1)
            path.pop()

    backtrack(0, 0)
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function generateParenthesis(n) {
  const result = [];
  const path = [];

  function backtrack(open, close) {
    if (path.length === 2 * n) {
      result.push(path.join(""));
      return;
    }
    if (open < n) {
      path.push("(");
      backtrack(open + 1, close);
      path.pop();
    }
    if (close < open) {
      path.push(")");
      backtrack(open, close + 1);
      path.pop();
    }
  }

  backtrack(0, 0);
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function generateParenthesis(n: number): string[] {
  const result: string[] = [];
  const path: string[] = [];

  function backtrack(open: number, close: number): void {
    if (path.length === 2 * n) {
      result.push(path.join(""));
      return;
    }
    if (open < n) {
      path.push("(");
      backtrack(open + 1, close);
      path.pop();
    }
    if (close < open) {
      path.push(")");
      backtrack(open, close + 1);
      path.pop();
    }
  }

  backtrack(0, 0);
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<String> generateParenthesis(int n) {
        List<String> result = new ArrayList<>();
        StringBuilder path = new StringBuilder(2 * n);
        backtrack(n, 0, 0, path, result);
        return result;
    }

    private void backtrack(
        int n,
        int open,
        int close,
        StringBuilder path,
        List<String> result
    ) {
        if (path.length() == 2 * n) {
            result.add(path.toString());
            return;
        }
        if (open < n) {
            path.append('(');
            backtrack(n, open + 1, close, path, result);
            path.deleteCharAt(path.length() - 1);
        }
        if (close < open) {
            path.append(')');
            backtrack(n, open, close + 1, path, result);
            path.deleteCharAt(path.length() - 1);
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
using namespace std;

class Solution {
public:
    vector<string> generateParenthesis(int n) {
        vector<string> result;
        string path;
        path.reserve(static_cast<size_t>(2 * n));
        backtrack(n, 0, 0, path, result);
        return result;
    }

private:
    void backtrack(int n, int open, int close,
                   string& path, vector<string>& result) {
        if (static_cast<int>(path.size()) == 2 * n) {
            result.push_back(path);
            return;
        }
        if (open < n) {
            path.push_back('(');
            backtrack(n, open + 1, close, path, result);
            path.pop_back();
        }
        if (close < open) {
            path.push_back(')');
            backtrack(n, open, close + 1, path, result);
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

func generateParenthesis(n int) []string {
	result := []string{}
	path := make([]byte, 0, 2*n)

	var backtrack func(open, close int)
	backtrack = func(open, close int) {
		if len(path) == 2*n {
			result = append(result, string(path))
			return
		}
		if open < n {
			path = append(path, '(')
			backtrack(open+1, close)
			path = path[:len(path)-1]
		}
		if close < open {
			path = append(path, ')')
			backtrack(open, close+1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0, 0)
	return result
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why do `open < n` and `close < open` guarantee we never miss any valid combination?**

Every prefix of every valid parentheses string satisfies `0 <= close <= open <= n`. Conversely, exploring both legal moves whenever those bounds hold traverses the exact prefix tree of all valid strings without skipping any branch.

**Q: Can Generate Parentheses also be built bottom-up using Catalan DP?**

Yes: every balanced string of n pairs decomposes uniquely as `(A)B` where A uses `p` pairs and B uses `n - 1 - p` pairs. Bottom-up DP builds `dp[0..n]` this way, though backtracking is more concise and keeps only O(n) auxiliary space.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
