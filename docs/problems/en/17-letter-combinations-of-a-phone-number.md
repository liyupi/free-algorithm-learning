# #17 Letter Combinations of a Phone Number (电话号码的字母组合)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/17-letter-combinations-of-a-phone-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/17-letter-combinations-of-a-phone-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/letter-combinations-of-a-phone-number/](https://leetcode.com/problems/letter-combinations-of-a-phone-number/)

Letter Combinations of a Phone Number maps each digit to its keypad letters and backtracks one digit per depth to form the Cartesian product, returning `[]` on empty input in O(n * 4^n) time and O(n) auxiliary space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n * 4^n)` | `O(n)` |

## Original Summary

On a classic phone keypad, digits 2 through 9 each map to 3 or 4 letters. Given a string of digits from 2–9, return all possible letter strings formed by picking one mapped letter for each digit in order.

This problem is simply the Cartesian product of multiple character groups wrapped in a nostalgic keypad story. For two digits you could write two nested loops, yet for arbitrary input length we use backtracking to expand one level per digit.

First build a static lookup table mapping digits `'2'` through `'9'` to their letter strings (`"abc"`, `"def"`, ..., `"wxyz"`). Then define `backtrack(index)` to pick a letter for `digits[index]`.

Because each recursion depth pulls from its own digit's letter set, we need neither a `used` array nor duplicate pruning. When `index === digits.length`, join our character buffer `path` into a string and record it. Otherwise, loop over every character mapped to `digits[index]`, push it onto `path`, recurse to `index + 1`, and pop it on return.

Watch the one classic edge case: an empty string `""` must return `[]` rather than `[""]`. Guarding `if (!digits.length) return [];` before kicking off recursion prevents that bug completely.

## Fresh Dry-Run Example

Let us trace `digits = "38"`, where `'3' -> "def"` and `'8' -> "tuv"`, expecting `3 * 3 = 9` combinations.

At `backtrack(0)`, we pick `'d'` (`path = ['d']`) and call `backtrack(1)`. Looping through `"tuv"` pushes `'t'` -> records `"dt"` -> pops `'t'`, pushes `'u'` -> records `"du"` -> pops `'u'`, and pushes `'v'` -> records `"dv"` -> pops `'v'`.

Returning to `backtrack(0)` pops `'d'`, then picks `'e'` to record `"et", "eu", "ev"`, and finally picks `'f'` to record `"ft", "fu", "fv"`, returning all 9 strings.

**Complexity**: `O(n * 4^n)` / `O(n)` — Each digit maps to at most 4 letters (keys 7 and 9), yielding up to 4^n combinations, each requiring O(n) work to materialize as a string, for O(n * 4^n) time. The recursion stack and character buffer use O(n) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def letter_combinations(digits: str) -> list[str]:
    if not digits:
        return []
    phone_map = {
        "2": "abc",
        "3": "def",
        "4": "ghi",
        "5": "jkl",
        "6": "mno",
        "7": "pqrs",
        "8": "tuv",
        "9": "wxyz",
    }

    result: list[str] = []
    path: list[str] = []

    def backtrack(index: int) -> None:
        if index == len(digits):
            result.append("".join(path))
            return
        for ch in phone_map[digits[index]]:
            path.append(ch)
            backtrack(index + 1)
            path.pop()

    backtrack(0)
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function letterCombinations(digits) {
  if (!digits.length) return [];
  const phoneMap = {
    "2": "abc",
    "3": "def",
    "4": "ghi",
    "5": "jkl",
    "6": "mno",
    "7": "pqrs",
    "8": "tuv",
    "9": "wxyz",
  };

  const result = [];
  const path = [];

  function backtrack(index) {
    if (index === digits.length) {
      result.push(path.join(""));
      return;
    }
    const letters = phoneMap[digits[index]];
    for (let i = 0; i < letters.length; i++) {
      path.push(letters[i]);
      backtrack(index + 1);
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
function letterCombinations(digits: string): string[] {
  if (digits.length === 0) return [];
  const phoneMap: Record<string, string> = {
    "2": "abc",
    "3": "def",
    "4": "ghi",
    "5": "jkl",
    "6": "mno",
    "7": "pqrs",
    "8": "tuv",
    "9": "wxyz",
  };

  const result: string[] = [];
  const path: string[] = [];

  function backtrack(index: number): void {
    if (index === digits.length) {
      result.push(path.join(""));
      return;
    }
    const letters = phoneMap[digits[index]];
    for (let i = 0; i < letters.length; i++) {
      path.push(letters[i]);
      backtrack(index + 1);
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
    private static final String[] PHONE_MAP = {
        "", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"
    };

    public List<String> letterCombinations(String digits) {
        List<String> result = new ArrayList<>();
        if (digits == null || digits.isEmpty()) return result;

        StringBuilder path = new StringBuilder();
        backtrack(digits, 0, path, result);
        return result;
    }

    private void backtrack(
        String digits,
        int index,
        StringBuilder path,
        List<String> result
    ) {
        if (index == digits.length()) {
            result.add(path.toString());
            return;
        }
        String letters = PHONE_MAP[digits.charAt(index) - '0'];
        for (int i = 0; i < letters.length(); i++) {
            path.append(letters.charAt(i));
            backtrack(digits, index + 1, path, result);
            path.deleteCharAt(path.length() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <array>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    vector<string> letterCombinations(const string& digits) {
        vector<string> result;
        if (digits.empty()) return result;

        string path;
        path.reserve(digits.size());
        backtrack(digits, 0, path, result);
        return result;
    }

private:
    static constexpr array<const char*, 10> PHONE_MAP = {
        "", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"
    };

    void backtrack(const string& digits, size_t index,
                   string& path, vector<string>& result) {
        if (index == digits.size()) {
            result.push_back(path);
            return;
        }
        const char* letters = PHONE_MAP[digits[index] - '0'];
        for (int i = 0; letters[i] != '\0'; ++i) {
            path.push_back(letters[i]);
            backtrack(digits, index + 1, path, result);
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

var phoneMap = [10]string{
	"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz",
}

func letterCombinations(digits string) []string {
	if len(digits) == 0 {
		return []string{}
	}
	result := []string{}
	path := make([]byte, 0, len(digits))

	var backtrack func(index int)
	backtrack = func(index int) {
		if index == len(digits) {
			result = append(result, string(path))
			return
		}
		letters := phoneMap[digits[index]-'0']
		for i := 0; i < len(letters); i++ {
			path = append(path, letters[i])
			backtrack(index + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return result
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why use a mutable buffer (`StringBuilder` / char array) instead of passing `curr + ch`?**

Strings are immutable in Java, JavaScript, Python, and Go, so `curr + ch` allocates a brand-new string at every internal recursion node. Pushing and popping on a shared mutable buffer allocates final strings only at the leaves.

**Q: Can this also be solved iteratively with a BFS queue?**

Yes—seed a queue with `[""]`, and for each digit expand every string in the queue with that digit's letters. However, DFS backtracking uses only O(n) auxiliary space whereas BFS keeps the entire previous layer of strings in memory.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
