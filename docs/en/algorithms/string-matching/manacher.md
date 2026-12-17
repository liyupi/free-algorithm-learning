# Manacher's Algorithm (Manacher 最长回文子串)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Manacher's Algorithm — Mirror previously computed palindrome radii around the rightmost center to find the longest palindrome in O(n). It runs in O(n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| String Algorithms | `O(n)` | `O(n)` | `O(n)` |

## Why Expanding Around Centers Hits a Wall

Suppose Yupi needs to find the longest palindromic substring inside a long text. Expanding outward from every possible center is intuitive, yet on inputs like `"aaaaaaaaaa"` every center expands all the way to the boundary, dragging runtime down to $O(n^2)$. Handling odd-length palindromes (`"aba"`) separately from even-length ones (`"abba"`) also adds tedious branching.

## Two Ideas That Unlock O(n) Time

Manacher's algorithm fixes both issues cleanly.

First, insert a separator `#` between every character and at both ends. `"abba"` becomes `"#a#b#b#a#"` and `"aba"` becomes `"#a#b#a#"`. Every palindrome is now strictly odd-length, and its radius `p[i]` in the transformed string equals the exact palindrome length in the original string.

Second, track the rightmost palindrome boundary `R` seen so far and its center `C`. When visiting a new index `i < R`, reflect it across `C` to find `mirror = 2 * C - i`.

**Because everything inside `C`'s palindrome is symmetric, `p[i]` can immediately inherit `min(p[mirror], R - i)` without re-comparing a single character inside `R`.**

Only characters strictly beyond `R` are ever compared one by one, and each match pushes `R` forward. Since `R` moves at most `n` steps total, the entire algorithm runs in guaranteed $O(n)$ time and $O(n)$ space.

## Tracing Mirror Reuse on "ababa"

Transform `"ababa"` into `T = "#a#b#a#b#a#"` (indices `0..10`):
1. `i = 1` (`'a'`): expands to `"#a#"`, so `p[1] = 1`, `C = 1, R = 2`.
2. `i = 3` (`'b'`): expands to `"#a#b#a#"`, so `p[3] = 3`, updating `C = 3, R = 6`.
3. `i = 5` (`'a'`): since `5 < 6`, mirror is `2 * 3 - 5 = 1`. Start directly at `min(p[1], 6 - 5) = 1`, then expand past `R = 6` all the way to the ends to get `p[5] = 5`, updating `C = 5, R = 10`.
4. `i = 7` (`'b'`): mirror across `C = 5` is `3`. Immediately copy `min(p[3], 10 - 7) = 3` with zero wasted comparisons!

The maximum radius is `p[5] = 5`, mapping back to start `(5 - 5) / 2 = 0` with length `5`, which is `"ababa"`.

## Practical Uses and Pitfalls

Use Manacher whenever string lengths hit $10^5$ for longest palindromic substring (LC 5) or counting all palindromic substrings (LC 647).

Watch three details: always clamp the mirrored value by `R - i`, add distinct sentinel characters like `^` and `$` at both ends (or guard array bounds), and account for any leading sentinel when mapping `(center - p[center]) / 2` back to the original string.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def longest_palindrome_manacher(s: str) -> str:
    if not s:
        return ""
    t = "^#" + "#".join(s) + "#$"
    p = [0] * len(t)
    center = right = best_c = best_len = 0
    for i in range(1, len(t) - 1):
        if i < right:
            p[i] = min(right - i, p[2 * center - i])
        while t[i + 1 + p[i]] == t[i - 1 - p[i]]:
            p[i] += 1
        if i + p[i] > right:
            center, right = i, i + p[i]
        if p[i] > best_len:
            best_len, best_c = p[i], i
    start = (best_c - best_len) // 2
    return s[start:start + best_len]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function longestPalindromeManacher(s) {
  if (!s) return "";
  // 插入 '#' 统一奇偶回文，首尾加哨兵 '^' 和 '$'
  const t = "^#" + s.split("").join("#") + "#$";
  const p = Array(t.length).fill(0);
  let center = 0, right = 0, bestCenter = 0, bestLen = 0;

  for (let i = 1; i < t.length - 1; i++) {
    const mirror = 2 * center - i;
    if (i < right) p[i] = Math.min(right - i, p[mirror]);
    while (t[i + 1 + p[i]] === t[i - 1 - p[i]]) p[i]++;
    if (i + p[i] > right) { center = i; right = i + p[i]; }
    if (p[i] > bestLen) { bestLen = p[i]; bestCenter = i; }
  }
  const start = (bestCenter - bestLen) >> 1;
  return s.slice(start, start + bestLen);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function longestPalindromeManacher(s: string): string {
  if (!s) return "";
  const t = "^#" + s.split("").join("#") + "#$";
  const p = Array<number>(t.length).fill(0);
  let c = 0, r = 0, bestC = 0, bestLen = 0;
  for (let i = 1; i < t.length - 1; i++) {
    if (i < r) p[i] = Math.min(r - i, p[2 * c - i]);
    while (t[i + 1 + p[i]] === t[i - 1 - p[i]]) p[i]++;
    if (i + p[i] > r) { c = i; r = i + p[i]; }
    if (p[i] > bestLen) { bestLen = p[i]; bestC = i; }
  }
  const start = (bestC - bestLen) >> 1;
  return s.slice(start, start + bestLen);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class Manacher {
    public static String longestPalindrome(String s) {
        if (s.isEmpty()) return "";
        StringBuilder sb = new StringBuilder("^#");
        for (char ch : s.toCharArray()) sb.append(ch).append('#');
        sb.append('$');
        String t = sb.toString();
        int[] p = new int[t.length()];
        int c = 0, r = 0, bestC = 0, bestLen = 0;
        for (int i = 1; i < t.length() - 1; i++) {
            if (i < r) p[i] = Math.min(r - i, p[2 * c - i]);
            while (t.charAt(i + 1 + p[i]) == t.charAt(i - 1 - p[i])) p[i]++;
            if (i + p[i] > r) { c = i; r = i + p[i]; }
            if (p[i] > bestLen) { bestLen = p[i]; bestC = i; }
        }
        int start = (bestC - bestLen) / 2;
        return s.substring(start, start + bestLen);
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

std::string longestPalindromeManacher(const std::string& s) {
    if (s.empty()) return "";
    std::string t = "^#";
    for (char ch : s) { t.push_back(ch); t.push_back('#'); }
    t.push_back('$');
    std::vector<int> p(t.size(), 0);
    int c = 0, r = 0, bestC = 0, bestLen = 0;
    for (int i = 1; i < (int)t.size() - 1; ++i) {
        if (i < r) p[i] = std::min(r - i, p[2 * c - i]);
        while (t[i + 1 + p[i]] == t[i - 1 - p[i]]) ++p[i];
        if (i + p[i] > r) { c = i; r = i + p[i]; }
        if (p[i] > bestLen) { bestLen = p[i]; bestC = i; }
    }
    return s.substr((bestC - bestLen) / 2, bestLen);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package stralgo

import "strings"

func LongestPalindromeManacher(s string) string {
	if len(s) == 0 {
		return ""
	}
	var b strings.Builder
	b.WriteString("^#")
	for i := 0; i < len(s); i++ {
		b.WriteByte(s[i])
		b.WriteByte('#')
	}
	b.WriteByte('$')
	t := b.String()
	p := make([]int, len(t))
	c, r, bestC, bestLen := 0, 0, 0, 0
	for i := 1; i < len(t)-1; i++ {
		if i < r {
			m := 2*c - i
			if r-i < p[m] {
				p[i] = r - i
			} else {
				p[i] = p[m]
			}
		}
		for t[i+1+p[i]] == t[i-1-p[i]] {
			p[i]++
		}
		if i+p[i] > r {
			c, r = i, i+p[i]
		}
		if p[i] > bestLen {
			bestLen, bestC = p[i], i
		}
	}
	start := (bestC - bestLen) / 2
	return s[start : start+bestLen]
}
```

</details>

## Curated LeetCode Practice

- [#5 Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) (Medium)
- [#647 Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Manacher's Algorithm?**

Manacher's Algorithm operates in O(n) time and O(n) space.

**Q: What is the fastest way for beginners to master Manacher's Algorithm?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Manacher's Algorithm over alternatives?**

Mirror previously computed palindrome radii around the rightmost center to find the longest palindrome in O(n). Inside String Algorithms workflows, reach for Manacher's Algorithm whenever you see Manacher 最长回文子串, Manacher's Algorithm, manacher requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Manacher's Algorithm?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Manacher's Algorithm actually used in real-world software engineering?**

As a core building block of String Algorithms, Manacher's Algorithm powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Manacher's Algorithm?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside String Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
