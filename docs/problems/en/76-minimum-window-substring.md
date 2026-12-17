# #76 Minimum Window Substring (最小覆盖子串)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/76-minimum-window-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/76-minimum-window-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/minimum-window-substring/](https://leetcode.com/problems/minimum-window-substring/)

Minimum Window Substring (LC 76) is the hallmark variable sliding-window problem. Expanding right to satisfy target counts, shrinking left to tighten the window, and tracking matched distinct characters via `formed` finds the shortest valid substring in O(n + m) time.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Hard | substring | `O(n + m)` | `O(1)` |

## Original Summary

Given a source string `s` and a target string `t`, find the shortest contiguous substring of `s` that contains every character of `t` with at least the same multiplicity. If no such substring exists, return an empty string.

Enumerating every substring of `s` and recounting characters takes O(n^2 m) time. Instead, this problem showcases the classic two-phase variable sliding window: expand right until the window becomes valid, then shrink left as far as possible to minimize its length.

First, tally the required count of every character in `t` inside `need` and count how many distinct characters appear in `t` as `required`. While sliding `[left, right]` over `s`, maintain a `window` frequency table and a single counter `formed` telling us how many distinct required characters currently meet or exceed their target count. Checking validity then takes O(1): simply test `formed === required`.

As `right` expands, increment `window[c]`; if `need[c] > 0` and `window[c]` just reached `need[c]`, increment `formed`. Whenever `formed === required`, loop to shrink `left`: update our best `(bestStart, bestLen)` if the current window is shorter, then inspect the outgoing character `d = s[left]`. If `need[d] > 0` and `window[d] === need[d]`, removing `d` breaks validity, so decrement `formed` before decrementing `window[d]` and advancing `left`.

Two implementation details matter a lot. First, trigger `formed` changes only at the exact threshold `window[c] === need[c]`, never with `>=`, so surplus copies of a required character do not corrupt `formed`. Second, record only `bestStart` and `bestLen` inside the loop and slice `s` just once at the very end to keep the total runtime strictly O(n + m).

## Fresh Dry-Run Example

Trace `s = "XABYCBAZ"` and `t = "ABC"`, where `need = {A:1, B:1, C:1}` and `required = 3`.

Expanding `right` through `X`, `A`, `B`, `Y`, `C` reaches `formed = 3` at `right = 4` (`"XABYC"`, length 5). Shrinking `left` drops `X` to yield `"ABYC"` (length 4, best so far), then drops `A` at index `1`, lowering `formed` to `2` and leaving `left = 2`.

Next `right` moves to `5` (`B`, so `window['B'] = 2`) and `6` (`A`, restoring `formed = 3`) on `"BYCBA"` (length 5). Shrinking drops the surplus `B` at `2` (still valid) and `Y` at `3` (still valid), reaching `"CBA"` at `[4, 6]` of length `3`—our new best. Dropping `C` at `4` lowers `formed` to `2`. After processing `Z` at `7`, we slice `[4, 7)` and return `"CBA"`.

**Complexity**: `O(n + m)` / `O(1)` — Counting `t` takes O(m) time. Both `left` and `right` advance monotonically across `s` at most `n` times with O(1) work per step, yielding O(n + m) time. For ASCII inputs, the fixed 128-slot arrays use O(1) auxiliary space (or O(k) for an arbitrary alphabet of size `k`).

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def min_window(s: str, t: str) -> str:
    if not t or len(s) < len(t):
        return ""
    need = [0] * 128
    win = [0] * 128
    required = 0
    for ch in t:
        code = ord(ch)
        if need[code] == 0:
            required += 1
        need[code] += 1

    left = 0
    formed = 0
    best_start = 0
    best_len = len(s) + 1

    for right, ch in enumerate(s):
        c = ord(ch)
        win[c] += 1
        if need[c] > 0 and win[c] == need[c]:
            formed += 1
        while formed == required:
            if right - left + 1 < best_len:
                best_len = right - left + 1
                best_start = left
            d = ord(s[left])
            if need[d] > 0 and win[d] == need[d]:
                formed -= 1
            win[d] -= 1
            left += 1

    return "" if best_len > len(s) else s[best_start : best_start + best_len]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function minWindow(s, t) {
  if (t.length === 0 || s.length < t.length) return "";
  const need = new Int32Array(128);
  const win = new Int32Array(128);
  let required = 0;
  for (let i = 0; i < t.length; i++) {
    const code = t.charCodeAt(i);
    if (need[code] === 0) required++;
    need[code]++;
  }
  let left = 0;
  let formed = 0;
  let bestStart = 0;
  let bestLen = Infinity;
  for (let right = 0; right < s.length; right++) {
    const c = s.charCodeAt(right);
    win[c]++;
    if (need[c] > 0 && win[c] === need[c]) {
      formed++;
    }
    while (formed === required) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      const d = s.charCodeAt(left);
      if (need[d] > 0 && win[d] === need[d]) {
        formed--;
      }
      win[d]--;
      left++;
    }
  }
  return bestLen === Infinity ? "" : s.slice(bestStart, bestStart + bestLen);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function minWindow(s: string, t: string): string {
  if (t.length === 0 || s.length < t.length) return "";
  const need = new Int32Array(128);
  const win = new Int32Array(128);
  let required = 0;
  for (let i = 0; i < t.length; i++) {
    const code = t.charCodeAt(i);
    if (need[code] === 0) required++;
    need[code]++;
  }
  let left = 0;
  let formed = 0;
  let bestStart = 0;
  let bestLen = Infinity;
  for (let right = 0; right < s.length; right++) {
    const c = s.charCodeAt(right);
    win[c]++;
    if (need[c] > 0 && win[c] === need[c]) {
      formed++;
    }
    while (formed === required) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      const d = s.charCodeAt(left);
      if (need[d] > 0 && win[d] === need[d]) {
        formed--;
      }
      win[d]--;
      left++;
    }
  }
  return bestLen === Infinity ? "" : s.slice(bestStart, bestStart + bestLen);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public String minWindow(String s, String t) {
        if (t.isEmpty() || s.length() < t.length()) return "";
        int[] need = new int[128];
        int[] win = new int[128];
        int required = 0;
        for (int i = 0; i < t.length(); i++) {
            char ch = t.charAt(i);
            if (need[ch] == 0) required++;
            need[ch]++;
        }
        int left = 0;
        int formed = 0;
        int bestStart = 0;
        int bestLen = Integer.MAX_VALUE;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            win[c]++;
            if (need[c] > 0 && win[c] == need[c]) {
                formed++;
            }
            while (formed == required) {
                if (right - left + 1 < bestLen) {
                    bestLen = right - left + 1;
                    bestStart = left;
                }
                char d = s.charAt(left);
                if (need[d] > 0 && win[d] == need[d]) {
                    formed--;
                }
                win[d]--;
                left++;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <climits>
#include <string>
using namespace std;

class Solution {
public:
    string minWindow(string s, string t) {
        if (t.empty() || s.size() < t.size()) return "";
        int need[128] = {0};
        int win[128] = {0};
        int required = 0;
        for (unsigned char ch : t) {
            if (need[ch] == 0) required++;
            need[ch]++;
        }
        int left = 0;
        int formed = 0;
        int bestStart = 0;
        int bestLen = INT_MAX;
        for (int right = 0; right < static_cast<int>(s.size()); right++) {
            unsigned char c = s[right];
            win[c]++;
            if (need[c] > 0 && win[c] == need[c]) {
                formed++;
            }
            while (formed == required) {
                if (right - left + 1 < bestLen) {
                    bestLen = right - left + 1;
                    bestStart = left;
                }
                unsigned char d = s[left];
                if (need[d] > 0 && win[d] == need[d]) {
                    formed--;
                }
                win[d]--;
                left++;
            }
        }
        return bestLen == INT_MAX ? "" : s.substr(bestStart, bestLen);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func minWindow(s string, t string) string {
	if len(t) == 0 || len(s) < len(t) {
		return ""
	}
	var need, win [128]int
	required := 0
	for i := 0; i < len(t); i++ {
		ch := t[i]
		if need[ch] == 0 {
			required++
		}
		need[ch]++
	}
	left, formed := 0, 0
	bestStart := 0
	bestLen := len(s) + 1
	for right := 0; right < len(s); right++ {
		c := s[right]
		win[c]++
		if need[c] > 0 && win[c] == need[c] {
			formed++
		}
		for formed == required {
			if right-left+1 < bestLen {
				bestLen = right - left + 1
				bestStart = left
			}
			d := s[left]
			if need[d] > 0 && win[d] == need[d] {
				formed--
			}
			win[d]--
			left++
		}
	}
	if bestLen > len(s) {
		return ""
	}
	return s[bestStart : bestStart+bestLen]
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why do Java solutions using `HashMap<Character, Integer>` sometimes fail only on large test cases?**

Java caches boxed `Integer` objects only from `-128` to `127`. When a character's count exceeds `127`, `win.get(c) == need.get(c)` compares object references instead of values and evaluates to `false`. Using primitive `int[128]` arrays or `.equals()` prevents that bug completely.

**Q: Does this template properly enforce duplicate requirements like `t = "AABC"`?**

Yes. For `"AABC"`, `need['A'] = 2` and `required = 3` (for `A`, `B`, `C`). `formed` only increments when `win['A']` reaches `2`, and only decrements during shrinking when `win['A']` drops from `2` back down to `1`.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
