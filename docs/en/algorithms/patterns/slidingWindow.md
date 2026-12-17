# Sliding Window (滑动窗口)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Sliding Window — Maintain a dynamic [L, R] window over arrays or strings to reduce O(n²) brute-force scans to O(n). It runs in O(n) time and O(k) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n)` | `O(k)` | `O(n)` |

![Sliding Window Whiteboard Diagram](../../../../assets/whiteboard/slidingWindow-en.jpg)

## Sliding Window in Plain English

Picture a resizable picture frame sliding across a row of items from left to right.

The right edge `R` expands forward to pull new elements in. Whenever the window breaks a rule (like a duplicate character) or satisfies a target (like reaching sum ≥ S), the left edge `L` shrinks forward until the rule is restored.

Because both `L` and `R` **only move forward and never backtrack**, each element enters and leaves the window at most once — turning $O(n^2)$ brute force into crisp $O(n)$.

## 3 Signals That Scream "Sliding Window"

1. The problem asks about a **contiguous subarray** or **substring** (not a non-contiguous subsequence).
2. You need the **longest**, **shortest**, or **count** of valid windows.
3. The window condition is **monotonic**: expanding `R` moves the metric one way and shrinking `L` moves it back (e.g. non-negative numbers, character frequencies).

## The Universal 4-Step Skeleton

1. **Expand**: Add `s[right]` into your window state (sum or frequency map).
2. **Shrink**: While the window is invalid (longest-window problems) or already valid (shortest-window problems), remove `s[left]` and increment `left`.
3. **Record**: Update `best` at the right moment (after shrinking for longest; inside the shrink loop for shortest).

## Critical Edge Case: Negative Numbers

If an array contains negative numbers, expanding the window no longer guarantees the sum increases. For "Subarray Sum Equals K" with negatives (LC 560), switch to **Prefix Sum + Hash Map** instead.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def length_of_longest_substring(s: str) -> int:
    seen: set[str] = set()
    left = best = 0
    for right, ch in enumerate(s):
        while ch in seen:
            seen.remove(s[left])
            left += 1
        seen.add(ch)
        best = max(best, right - left + 1)
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 3: 无重复字符的最长子串
function lengthOfLongestSubstring(s) {
  const seen = new Set();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }
    seen.add(s[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function lengthOfLongestSubstring(s: string): number {
  const seen = new Set<string>();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left++]);
    }
    seen.add(s[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SlidingWindow {
    public static int lengthOfLongestSubstring(String s) {
        Set<Character> seen = new HashSet<>();
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            while (seen.contains(c)) {
                seen.remove(s.charAt(left++));
            }
            seen.add(c);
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
#include <string>
#include <unordered_set>
#include <algorithm>

int lengthOfLongestSubstring(const std::string& s) {
    std::unordered_set<char> seen;
    int left = 0, best = 0;
    for (int right = 0; right < (int)s.size(); ++right) {
        while (seen.count(s[right])) seen.erase(s[left++]);
        seen.insert(s[right]);
        best = std::max(best, right - left + 1);
    }
    return best;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func LengthOfLongestSubstring(s string) int {
	seen := make(map[byte]bool)
	left, best := 0, 0
	for right := 0; right < len(s); right++ {
		for seen[s[right]] {
			delete(seen, s[left])
			left++
		}
		seen[s[right]] = true
		if cur := right - left + 1; cur > best {
			best = cur
		}
	}
	return best
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <string.h>

int lengthOfLongestSubstring(const char *s) {
    int freq[128] = {0}, left = 0, best = 0;
    int n = (int)strlen(s);
    for (int right = 0; right < n; right++) {
        freq[(unsigned char)s[right]]++;
        while (freq[(unsigned char)s[right]] > 1) {
            freq[(unsigned char)s[left++]]--;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    return best;
}
```

</details>

## Curated LeetCode Practice

- [#3 Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) (Medium)
- [#76 Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) (Hard)
- [#209 Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) (Medium)
- [#438 Find All Anagrams in a String](https://leetcode.com/problems/find-all-anagrams-in-a-string/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Sliding Window?**

Sliding Window operates in O(n) time and O(k) space.

**Q: What is the fastest way for beginners to master Sliding Window?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Sliding Window over alternatives?**

Maintain a dynamic [L, R] window over arrays or strings to reduce O(n²) brute-force scans to O(n). Reach for it whenever you encounter 滑动窗口, Sliding Window, slidingWindow requirements.

**Q: What is the #1 interview pitfall with Sliding Window?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
