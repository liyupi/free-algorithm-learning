# #3 Longest Substring Without Repeating Characters (无重复字符的最长子串)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/longest-substring-without-repeating-characters/](https://leetcode.com/problems/longest-substring-without-repeating-characters/)

Longest Substring Without Repeating Characters (LC 3) is the canonical variable-size sliding window problem. Tracking each character's last seen index lets `left` jump monotonically past duplicates in O(n) time and O(min(n, m)) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | sliding-window | `O(n)` | `O(min(n, m))` |

## Original Summary

Given a string, find the length of the longest contiguous substring that contains no repeated characters. Unlike a subsequence, every character in the substring must appear consecutively in the original string.

A naive approach starts at every index and extends rightward until a duplicate appears, taking O(n^2) time and re-checking the same duplicate-free interior over and over.

A sliding window eliminates all backtracking. Suppose the slice `[left, right - 1]` has all unique characters and the new character at `right` repeats one inside that window. No substring starting at or before the previous occurrence can avoid the duplicate, so `left` can jump straight past that earlier position while `right` keeps moving forward.

To make that jump in O(1) time, we keep a hash map `lastSeen` storing the most recent index of each character. As `right` moves from `0` to `n - 1`, we look up `s[right]`. If it was seen before at an index `>= left`, we advance `left` to `lastSeen[ch] + 1`. Then we update `lastSeen[ch] = right` and track the largest window width `right - left + 1`.

The classic mistake here is forgetting that `lastSeen` retains stale indices from characters already evicted to the left of `left`. Updating `left` blindly without checking `prevIndex >= left` (or taking `max(left, prevIndex + 1)`) would pull `left` backward and reintroduce earlier duplicates into the window.

## Fresh Dry-Run Example

Trace `"abcbda"` starting with `left = 0`, `best = 0`, and an empty `lastSeen` map.

Indices `0` (`a`), `1` (`b`), and `2` (`c`) are all fresh, recording `a:0, b:1, c:2` and expanding the window to `"abc"` with `best = 3`. At `right = 3` (`b`), `lastSeen['b'] = 1 >= left (0)`, so `left` jumps to `2`, `lastSeen['b']` updates to `3`, and the window becomes `"cb"` (length `2`).

At `right = 4` (`d`), the window grows to `"cbd"` (length `3`). Finally at `right = 5` (`a`), `lastSeen['a'] = 0` is strictly less than `left (2)`—that old `a` is outside the window, so `left` stays at `2`. Updating `a:5` yields `"cbda"` of length `4`, which is our final answer.

**Complexity**: `O(n)` / `O(min(n, m))` — The `right` pointer visits each character once with O(1) average hash map operations, yielding O(n) time. The map holds at most `min(n, m)` distinct characters where `m` is the alphabet size.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def length_of_longest_substring(s: str) -> int:
    last_seen = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    const len = right - left + 1;
    if (len > best) {
      best = len;
    }
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    const prev = lastSeen.get(ch);
    if (prev !== undefined && prev >= left) {
      left = prev + 1;
    }
    lastSeen.set(ch, right);
    const len = right - left + 1;
    if (len > best) {
      best = len;
    }
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> lastSeen = new HashMap<>();
        int left = 0;
        int best = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            Integer prev = lastSeen.get(ch);
            if (prev != null && prev >= left) {
                left = prev + 1;
            }
            lastSeen.put(ch, right);
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <string>
#include <unordered_map>
using namespace std;

class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        unordered_map<char, int> lastSeen;
        int left = 0;
        int best = 0;
        for (int right = 0; right < static_cast<int>(s.size()); right++) {
            char ch = s[right];
            auto it = lastSeen.find(ch);
            if (it != lastSeen.end() && it->second >= left) {
                left = it->second + 1;
            }
            lastSeen[ch] = right;
            best = max(best, right - left + 1);
        }
        return best;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func lengthOfLongestSubstring(s string) int {
	lastSeen := make(map[byte]int)
	left := 0
	best := 0
	for right := 0; right < len(s); right++ {
		ch := s[right]
		if prev, ok := lastSeen[ch]; ok && prev >= left {
			left = prev + 1
		}
		lastSeen[ch] = right
		if length := right - left + 1; length > best {
			best = length
		}
	}
	return best
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: If the string contains only ASCII characters, can we replace the hash map with a fixed array?**

Yes! A fixed int array of size 128 initialized to `-1` indexes directly by character code, removing hashing overhead and tightening auxiliary space to strict O(1).

**Q: How would you modify the solution if asked to return the actual longest substring instead of only its length?**

Simply record `bestStart = left` whenever `right - left + 1 > best`, then slice `s` from `bestStart` to `bestStart + best` once at the end. That keeps the runtime strictly O(n) without repeated string copies inside the loop.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
