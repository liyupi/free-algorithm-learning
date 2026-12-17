# Sliding Window (滑动窗口)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Sliding Window — Maintain a dynamic [L, R] window over arrays or strings to reduce O(n²) brute-force scans to O(n). It runs in O(n) time and O(k) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n)` | `O(k)` | `O(n)` |

![Sliding Window Whiteboard Diagram](../../../../assets/whiteboard/slidingWindow-en.jpg)

## Starting from a Night-Market Food Street

Imagine strolling down a straight night-market street lined with snack stalls, each serving one signature flavor. Representing each flavor by a letter, suppose the street reads `"abcbda"` from left to right. Your goal is to walk past the longest unbroken stretch of stalls without tasting the same flavor twice.

To track the segment you are currently considering, picture holding an adjustable rectangular viewfinder frame in front of your eyes. Sliding the right edge forward pulls the next stall into view, while sliding the left edge rightward drops stalls you have already passed. In code, that sliding frame is a **Sliding Window**, tracked by just two indices `left` and `right` marking the active contiguous interval `[left, right]`.

## First, Why Does Naive Brute Force Waste So Much Work?

Before jumping to the optimal pattern, look at what happens when you solve `"abcbda"` with the most natural beginner strategy: trying every starting index one by one.

Starting at index `0` (`'a'`), you check `"a"`, `"ab"`, and `"abc"`, then hit index `3` (`'b'`), which duplicates index `1`. You record length `3`. Next, brute force throws away everything it just learned, rewinds back to index `1` (`'b'`), checks `"b"` and `"bc"` from scratch, and collides with that exact same `'b'` at index `3`, getting length `2`.

Pause and look at that wasted effort. During the first scan we already proved `"abc"` had no repeats, which automatically meant its suffix `"bc"` had no repeats either. Rewinding and re-checking every starting point turns a linear scan into $O(n^2)$ work—tens of billions of checks on a 100,000-character string.

## The Aha Moment: Why `right` Never Needs to Move Backward

Sliding Window refuses to redo verified work. Look back at the exact moment our frame spans `[0, 2]` (`"abc"`) and `right` encounters the duplicate `'b'` at index `3`.

Instead of rewinding `right`, we keep `right` right where it is and nudge `left` forward! Because `[0, 2]` was already duplicate-free, dropping `'a'` leaves `[1, 2]` (`"bc"`), which is still guaranteed duplicate-free. The only blocker is the old `'b'` at index `1`. Nudging `left` one more step drops that old `'b'`, leaving `[2, 2]` (`"c"`), so the new `'b'` at index `3` enters cleanly to form `[2, 3]` (`"cb"`).

Notice the lifetime motion of both pointers: `right` marches strictly from `0` to `n - 1`, and `left` also moves strictly rightward without ever backtracking. Every element enters the frame at most once and leaves at most once, capping total pointer moves at $2n$. That is why a `for` loop containing an inner `while` loop still runs in crisp $O(n)$ time.

## Slow-Motion Trace on `"abcbda"`

Track active characters inside a set `seen`, starting with `left = 0` and `best = 0`, and watch every single step as `right` advances from `0` to `5`:

| Step | `right` & char | Conflict & left shrink | New `left` | Valid window | Length & `best` |
| --- | --- | --- | --- | --- | --- |
| 1 | `0` (`'a'`) | None; add `'a'` | `0` | `"a"` (`[0..0]`) | `1`, `best = 1` |
| 2 | `1` (`'b'`) | None; add `'b'` | `0` | `"ab"` (`[0..1]`) | `2`, `best = 2` |
| 3 | `2` (`'c'`) | None; add `'c'` | `0` | `"abc"` (`[0..2]`) | `3`, `best = 3` |
| 4 | `3` (`'b'`) | Duplicate! Evict `'a'`, evict old `'b'`, add new `'b'` | `2` | `"cb"` (`[2..3]`) | `2`, `best = 3` |
| 5 | `4` (`'d'`) | None; add `'d'` | `2` | `"cbd"` (`[2..4]`) | `3`, `best = 3` |
| 6 | `5` (`'a'`) | None; add `'a'` | `2` | `"cbda"` (`[2..5]`) | `4`, `best = 4` |

Look closely at Step 4: the inner `while` loop evicted two characters (`'a'` and the old `'b'`) before admitting the new `'b'`. Then Steps 5 and 6 expanded smoothly to `"cbda"`, lifting the final answer to `4`.

## The Two Main Flavors (and Exactly Where to Update `best`)

Almost every sliding-window problem falls into either a **fixed-size window** or a **variable-size window**. Return to the food street, this time looking at each stall's price tag: `[2, 3, 1, 2, 4, 3]`.

### Flavor 1: Fixed-Size Window (One In, One Out)

Suppose you want the maximum total cost of any `3` consecutive stalls in `[2, 3, 1, 2, 4, 3]`. Start with `[2, 3, 1]` (sum `6`). Sliding one step right to `[3, 1, 2]` keeps `3` and `1` untouched—just add the entering `2` and subtract the exiting `2` to get `6` in $O(1)$ time. Continuing yields `[1, 2, 4]` (sum `7`) and `[2, 4, 3]` (sum `9`). No inner `while` loop is needed at all.

### Flavor 2: Variable-Size Window (Longest Valid vs Shortest Valid)

Beginners often wonder whether to update `best` **outside** or **inside** the `while` loop. The rule is effortless once you check *when the window is valid*.

For **longest valid window** problems (like `"abcbda"`), we only shrink `left` when the window becomes *invalid*. The `while` loop repairs a broken window, so the window is valid right **after** the loop finishes—update `best = Math.max(best, right - left + 1)` outside the loop.

For **shortest valid window** problems, the condition flips. Suppose you need consecutive stalls in `[2, 3, 1, 2, 4, 3]` whose sum is at least `7`, using as few stalls as possible (LeetCode 209). Now the `while (sum >= 7)` loop runs *while the window is already valid*, greedily dropping `nums[left]` to see if a shorter stretch still reaches `7`. Because the window stops being valid the moment the loop exits, you must record `best = Math.min(best, right - left + 1)` **inside** the `while` loop before removing `nums[left]`:

- `[2, 3, 1, 2]` reaches sum `8 >= 7` → record `4`, drop `2` → `[3, 1, 2]` (sum `6`).
- `[3, 1, 2, 4]` reaches sum `10 >= 7` → record `4`, drop `3` → `[1, 2, 4]` (sum `7`, still valid!) → record `3`, drop `1` → `[2, 4]` (sum `6`).
- `[2, 4, 3]` reaches sum `9 >= 7` → record `3`, drop `2` → `[4, 3]` (sum `7`, still valid!) → record `2`, drop `4` → `[3]` (sum `3`).

| Window Flavor | When `left` Shrinks | Where `best` Updates | Classic Problems |
| --- | --- | --- | --- |
| Fixed length | Once width exceeds `k` (slide by `1`) | Whenever width equals `k` | Max Vowels in Substring (LC 1456) |
| Variable · Longest valid | `while` window violates the rule | Outside `while`, once valid again | Longest Substring Without Repeats (LC 3) |
| Variable · Shortest valid | `while` window satisfies the target | Inside `while`, before dropping `left` | Min Size Subarray Sum (LC 209), LC 76 |

## When Sliding Window Breaks Down Completely

Sliding Window depends on **monotonicity**: expanding `right` must move your metric consistently in one direction, and shrinking `left` must move it back. If an array contains **negative numbers**, monotonicity breaks.

Take `[1, 2, -5, 4]` with target "shortest contiguous subarray with sum `>= 4`". Scanning left to right gives window sums `1`, `3`, `-2`, and `2`. The sum never hits `4`, so a standard sliding window falsely reports no solution—completely missing `[4]` at the end because `-5` dragged the running total down!

Whenever negative numbers appear in subarray-sum problems, switch tools immediately: use **Prefix Sum + Hash Map** for exact sum `k` (LeetCode 560), or **Prefix Sum + Monotonic Deque** for shortest subarray with sum `>= k` (LeetCode 862). Also verify that the prompt asks for a *contiguous* subarray or substring; non-contiguous subsequences belong to DP or greedy instead.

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

**Q: Why is Sliding Window O(n) instead of O(n²) when there is a while loop inside a for loop?**

Count total pointer moves rather than loop nesting depth. Both right and left only advance forward from 0 to n - 1 and never backtrack, so every element enters and leaves the window at most once. Total operations are bounded by 2n, giving strict O(n) time.

**Q: Why does Sliding Window fail on arrays with negative numbers, and what should I use instead?**

Negative values break monotonicity because expanding can decrease the sum and shrinking can increase it (for example, [1, 2, -5, 4] misses [4] for target >= 4). Use Prefix Sum + Hash Map for exact sum k (LC 560), or Prefix Sum + Monotonic Deque for shortest subarray with sum >= k (LC 862).

**Q: In variable-size Sliding Window problems, should I update the answer inside or outside the while loop?**

Check when the window is valid. For longest-valid problems, the while loop repairs an invalid window, so update max outside the loop once validity is restored. For shortest-valid problems, the while loop runs while the window already satisfies the goal, so record min inside the loop before shrinking left.

**Q: What is the difference between Sliding Window and general Two Pointers?**

Sliding Window is a specialized same-direction Two Pointers pattern that maintains an aggregate state (sum, frequency map, distinct count) over the entire contiguous interval [left, right]. General Two Pointers also covers opposite-end converging pointers (Two Sum, Container With Most Water) and fast/slow pointers for in-place filtering or linked-list cycles.

**Q: Can storing each character's last seen index in a map optimize Longest Substring Without Repeating Characters?**

Yes. Storing the last seen index lets left jump directly to lastIndex + 1 instead of stepping one by one. Just make sure to write left = Math.max(left, lastIndex + 1) so stale indices to the left of the current window never pull left backward.

**Q: Where is Sliding Window used in real-world engineering systems?**

Two flagship engineering uses are TCP flow/congestion control and API gateway rate limiters (for example, allowing at most 100 requests in any rolling 60-second window). Real-time stream processing engines like Apache Flink also rely heavily on sliding time windows for rolling averages and anomaly alerts.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
