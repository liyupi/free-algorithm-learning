# Sliding Window (滑动窗口)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Sliding Window maintains a dynamic contiguous range [L, R] with two same-direction pointers, reducing O(n²) brute-force substring and subarray scans to O(n) in a single pass. Instead of recomputing every subarray from scratch, the right pointer absorbs incoming elements while the left pointer trims outgoing elements incrementally.

Production systems rely on this pattern everywhere, from TCP congestion windows and API gateway rate limiters to streaming rolling-average telemetry.

If you are learning interview patterns for the first time, anchor on one rule: expand right to gain new candidates, shrink left to restore validity, and keep total pointer moves bounded by 2n.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n)` | `O(k)` | `O(n)` |

![Sliding Window Whiteboard Diagram](../../../../assets/whiteboard/slidingWindow-en.jpg)

## The Night Market Food-Stall Challenge

Imagine strolling down a straight night market lined with food stalls, where each letter in `"abcbda"` stands for a unique snack flavor. You want to visit the longest consecutive stretch of stalls without skipping any stall and without tasting the same flavor twice.

A brute-force approach tries every index as a starting point and scans forward until hitting a duplicate, discarding all accumulated progress whenever it restarts at the next index. On a street with 100,000 stalls, that nested scan burns $O(n^2)$ or even $O(n^3)$ time.

Yet when you reach index `3` (`'b'`) starting from `0`, the middle slice `"bc"` is already known to be duplicate-free. Throwing that work away makes no sense. Picture holding an adjustable rectangular viewfinder over the street: push the right frame forward to take in a new stall, and whenever a duplicate enters, pull the left frame forward just enough to drop the earlier conflicting stall.

In code, that adjustable viewfinder is the **Sliding Window** pattern, controlled by two indices `left` and `right` tracking the active range `[left, right]`.

## Fixed vs. Variable Windows and Amortized Linear Time

Sliding Window problems split cleanly into two families: **fixed-size windows** and **variable-size windows**.

![Variable sliding window expanding right and shrinking left on duplicate 'b' in "abcbda"](../../../../assets/whiteboard/slidingWindow-variable-shrink-en.jpg)

A fixed-size window is the clearest demonstration of incremental updates. Look at the whiteboard above for `[2, 1, 5, 1, 3, 2, 4]` with window size `3`: sliding from `[1, 5, 1]` (sum `7`) one step right to `[5, 1, 3]` leaves `5` and `1` untouched. You simply subtract the outgoing `1` and add the incoming `3` to compute `7 - 1 + 3 = 9` in strict $O(1)$.

Variable-size windows grow and shrink dynamically to find the longest valid or shortest valid contiguous stretch. Tracing `"abcbda"` step by step makes the rhythm unmistakable:

| Step | Right pointer `right` (entering) | Valid? | Left pointer `left` action | Active window | Best length |
| --- | --- | --- | --- | --- | --- |
| 1 | `0` (`'a'`) | Valid | Stay at `0` | `"a"` | `1` |
| 2 | `1` (`'b'`) | Valid | Stay at `0` | `"ab"` | `2` |
| 3 | `2` (`'c'`) | Valid | Stay at `0` | `"abc"` | `3` |
| 4 | `3` (`'b'`) | Duplicate `'b'` | Drop `'a'`, `'b'`; `left` moves to `2` | `"cb"` | `3` |
| 5 | `4` (`'d'`) | Valid | Stay at `2` | `"cbd"` | `3` |
| 6 | `5` (`'a'`) | Valid | Stay at `2` | `"cbda"` | `4` |

Beginners often worry when they see a `while` loop nested inside a `for` loop—does that make the runtime $O(n^2)$? Count the total pointer moves instead of indentation depth: `right` advances from `0` to `n - 1` at most $n$ times, and `left` also moves strictly forward at most $n$ times. Together they perform at most $2n$ steps, guaranteeing amortized $O(n)$ runtime.

**As long as neither pointer ever moves backward, the combined work of the outer expansion and inner shrinkage stays strictly bounded by $2n$.**

| Variant | Classic Problem | State Structure | Time | Space |
| --- | --- | --- | --- | --- |
| Brute-force nested scan | Enumerate all `[i, j]` subarrays | None | $O(n^2)$ / $O(n^3)$ | $O(1)$ |
| Fixed-size window | Max sum of size $k$, Find All Anagrams | Running sum or fixed frequency array | $O(n)$ | $O(1)$ or $O(|\Sigma|)$ |
| Variable window (longest) | Longest Substring Without Repeating Chars | Hash map or ASCII counter | $O(n)$ | $O(|\Sigma|)$ |
| Variable window (shortest) | Minimum Window Substring | Frequency map + satisfied count | $O(n)$ | $O(|\Sigma|)$ |

## Where Sliding Windows Power Real-World Engineering

Sliding Window is far more than an interview trick—it sits inside core networking, backend gateways, and real-time analytics pipelines.

![Fixed-window 2x boundary burst vs. sliding-window smooth rate limiting](../../../../assets/whiteboard/slidingWindow-rate-limiter-en.jpg)

**TCP flow and congestion control** uses a literal sliding window over byte sequence numbers. As acknowledgments arrive from the receiver, the left edge slides past confirmed packets and the right edge releases new packets onto the wire, saturating bandwidth without overflowing receiver buffers.

**API gateway rate limiters** rely on sliding windows to stop abuse smoothly. A naive fixed-minute counter allows bursts of 2× the limit right across minute boundaries (100 calls at second 59, another 100 at second 61). Production gateways store timestamps or sub-buckets in Redis so every request checks the true trailing 60-second window.

**Real-time telemetry and stream processing** engines such as Prometheus, Apache Flink, and Kafka Streams maintain rolling latency averages and 5-minute error rates by expiring old buckets at the left edge and accumulating fresh events at the right edge in $O(1)$ per tick. Similarly, bioinformatics k-mer scanners and network intrusion detectors slide fixed byte windows across streams to flag signatures rapidly.

## Sliding Window vs. Two Pointers and the Negative-Number Trap

Sliding Window is a specialized same-direction form of Two Pointers built strictly for contiguous subarrays and substrings, preserving original order without sorting. General Two Pointers also covers opposite-direction convergence on sorted inputs and fast/slow pointers on linked lists. Check our [Sliding Window vs. Two Pointers Comparison](https://algo.codefather.cn/en/compare/sliding-window-vs-two-pointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for a crisp decision table.

![Positive-only monotonicity vs. negative values breaking sliding window shrinking](../../../../assets/whiteboard/slidingWindow-negative-trap-en.jpg)

Watch out for one non-negotiable requirement: **monotonicity**. Finding the shortest positive subarray with sum $\ge k$ works because expanding right always increases the sum and shrinking left always decreases it. Once negative numbers enter the array, expanding right can reduce the sum and shrinking left can increase it, destroying the shrinking signal. Switch to [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) plus a hash map whenever negative numbers break monotonicity.

## Hands-On: Fixed Window First, Then Variable Window

Let's code both foundational templates side by side so the incremental update rhythm becomes second nature.

### 1. Fixed-Size Window Maximum Subarray Sum

Initialize the sum of the first `k` elements, then slide right one step at a time—adding `nums[right]` and subtracting `nums[right - k]`. Click **Run** on JavaScript below to verify the exact whiteboard sample `[2, 1, 5, 1, 3, 2, 4]`.

#### 💻 Fixed Sliding Window: Max Sum Subarray of Size K

<details open>
<summary><b>Python</b></summary>

```python
def max_subarray_sum_k(nums: list[int], k: int) -> int:
    if len(nums) < k or k <= 0:
        return 0

    window_sum = sum(nums[:k])
    best = window_sum

    # 窗口右移一步：加新减旧 O(1)
    for right in range(k, len(nums)):
        window_sum += nums[right] - nums[right - k]
        if window_sum > best:
            best = window_sum
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function maxSubarraySumK(nums, k) {
  if (nums.length < k || k <= 0) return 0;

  // 先算出首个长为 k 的窗口和
  let windowSum = 0;
  for (let i = 0; i < k; i++) {
    windowSum += nums[i];
  }
  let best = windowSum;

  // 每次右移一格：加新进来的 nums[right]，减滑出去的 nums[right - k]
  for (let right = k; right < nums.length; right++) {
    windowSum += nums[right] - nums[right - k];
    if (windowSum > best) best = windowSum;
  }
  return best;
}

// 运行白板样例与边界自测
const r1 = maxSubarraySumK([2, 1, 5, 1, 3, 2, 4], 3); // [5, 1, 3] 和为 9
const r2 = maxSubarraySumK([-4, -1, -2, -5], 2);      // [-1, -2] 和为 -3
const r3 = maxSubarraySumK([10], 1);                  // 单元素 10
console.log("白板样例最大窗口和:", r1, "| 负数样例:", r2, "| 单元素:", r3);
console.log(r1 === 9 && r2 === -3 && r3 === 10 ? "✅ 定长滑动窗口自测全部通过" : "❌ 请检查窗口加减逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function maxSubarraySumK(nums: number[], k: number): number {
  if (nums.length < k || k <= 0) return 0;

  let windowSum = 0;
  for (let i = 0; i < k; i++) {
    windowSum += nums[i];
  }
  let best = windowSum;

  for (let right = k; right < nums.length; right++) {
    windowSum += nums[right] - nums[right - k];
    if (windowSum > best) best = windowSum;
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class FixedSlidingWindow {
    public static int maxSubarraySumK(int[] nums, int k) {
        if (nums.length < k || k <= 0) return 0;

        int windowSum = 0;
        for (int i = 0; i < k; i++) {
            windowSum += nums[i];
        }
        int best = windowSum;

        for (int right = k; right < nums.length; right++) {
            windowSum += nums[right] - nums[right - k];
            if (windowSum > best) best = windowSum;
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
#include <vector>

int maxSubarraySumK(const std::vector<int>& nums, int k) {
    if (static_cast<int>(nums.size()) < k || k <= 0) return 0;

    int windowSum = 0;
    for (int i = 0; i < k; ++i) windowSum += nums[i];
    int best = windowSum;

    for (int right = k; right < static_cast<int>(nums.size()); ++right) {
        windowSum += nums[right] - nums[right - k];
        best = std::max(best, windowSum);
    }
    return best;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func MaxSubarraySumK(nums []int, k int) int {
	if len(nums) < k || k <= 0 {
		return 0
	}
	windowSum := 0
	for i := 0; i < k; i++ {
		windowSum += nums[i]
	}
	best := windowSum
	for right := k; right < len(nums); right++ {
		windowSum += nums[right] - nums[right-k]
		if windowSum > best {
			best = windowSum
		}
	}
	return best
}
```

</details>


### 2. Variable-Size Window: Longest Unique Substring

Remember the four-beat cadence for variable windows: admit `s[right]`, shrink `left` while the invariant is violated, update the answer once valid, and advance `right`.

#### 💻 Variable Sliding Window: Longest Unique Substring (LC 3)

<details open>
<summary><b>Python</b></summary>

```python
def length_of_longest_substring(s: str) -> int:
    count: dict[str, int] = {}
    left = 0
    best = 0

    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        while count[ch] > 1:
            out = s[left]
            count[out] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lengthOfLongestSubstring(s) {
  const count = new Map();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    count.set(ch, (count.get(ch) || 0) + 1);

    // 只要新进来的字符导致重复，就持续向右收缩左边界
    while (count.get(ch) > 1) {
      const out = s[left];
      count.set(out, count.get(out) - 1);
      left++;
    }

    // 退出 while 时窗口 [left, right] 一定合法，刷新最大长度
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// 运行多组边界自测
const c1 = lengthOfLongestSubstring("abcbda");   // "cbda" -> 4
const c2 = lengthOfLongestSubstring("abcabcbb"); // "abc"  -> 3
const c3 = lengthOfLongestSubstring("bbbbb");    // "b"    -> 1
const c4 = lengthOfLongestSubstring("");         // ""     -> 0
console.log("测试结果:", { abcbda: c1, abcabcbb: c2, bbbbb: c3, empty: c4 });
console.log(c1 === 4 && c2 === 3 && c3 === 1 && c4 === 0 ? "✅ 不定长滑动窗口自测全部通过" : "❌ 请检查缩窗边界");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function lengthOfLongestSubstring(s: string): number {
  const count = new Map<string, number>();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    count.set(ch, (count.get(ch) ?? 0) + 1);

    while ((count.get(ch) ?? 0) > 1) {
      const out = s[left];
      count.set(out, (count.get(out) ?? 0) - 1);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.HashMap;
import java.util.Map;

public class LongestUniqueSubstring {
    public static int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> count = new HashMap<>();
        int left = 0, best = 0;

        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            count.put(ch, count.getOrDefault(ch, 0) + 1);

            while (count.get(ch) > 1) {
                char out = s.charAt(left);
                count.put(out, count.get(out) - 1);
                left++;
            }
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

int lengthOfLongestSubstring(const std::string& s) {
    std::unordered_map<char, int> count;
    int left = 0, best = 0;

    for (int right = 0; right < static_cast<int>(s.size()); ++right) {
        char ch = s[right];
        ++count[ch];
        while (count[ch] > 1) {
            --count[s[left]];
            ++left;
        }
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
	count := make(map[byte]int)
	left, best := 0, 0

	for right := 0; right < len(s); right++ {
		ch := s[right]
		count[ch]++
		for count[ch] > 1 {
			count[s[left]]--
			left++
		}
		if cur := right - left + 1; cur > best {
			best = cur
		}
	}
	return best
}
```

</details>


## High-Frequency Variants and What to Learn Next

Once those two templates click, three extensions cover almost every hard sliding-window interview problem:

**Shortest valid window** (such as Minimum Window Substring) flips the shrink condition: you shrink while the window **is valid**, updating the shortest length inside the `while` loop before dropping `left`. **Sliding window extremum** (maximum or minimum inside the window) cannot be updated by simple subtraction when the max exits, so upgrade to a [Monotonic Queue](https://algo.codefather.cn/en/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Finally, **Exact-K subarray counts** can be decomposed cleanly into `atMost(K) - atMost(K - 1)` because "at most K" restores monotonicity.

Keep building along this sequence: study [Two Pointers](https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Monotonic Queue](https://algo.codefather.cn/en/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then cement your templates on [Longest Substring Without Repeating Characters](https://algo.codefather.cn/en/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Find All Anagrams in a String](https://algo.codefather.cn/en/problems/438-find-all-anagrams-in-a-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Minimum Window Substring](https://algo.codefather.cn/en/problems/76-minimum-window-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#3 Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) (Medium)
- [#438 Find All Anagrams in a String](https://leetcode.com/problems/find-all-anagrams-in-a-string/) (Medium)
- [#76 Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) (Hard)
- [#209 Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) (Medium)
- [#1004 Max Consecutive Ones III](https://leetcode.com/problems/max-consecutive-ones-iii/) (Medium)

## Frequently Asked Questions

**Q: What problem cues should immediately signal Sliding Window in an interview?**

Look for contiguous subarray or substring constraints combined with longest, shortest, or fixed-length K goals where validity behaves monotonically as the window grows or shrinks.

**Q: Why does Sliding Window fail on subarray-sum problems with negative numbers?**

Shrinking left relies on knowing that expanding further can never rescue an over-budget window. Negative values can lower the sum later, so shrinking early misses valid answers—use Prefix Sum + HashMap instead.

**Q: How do I avoid mixing up longest-window and shortest-window templates?**

For longest windows, shrink while invalid and record the answer after exiting the while loop. For shortest windows, shrink while valid and record the answer inside the while loop before advancing left.

**Q: How can Sliding Window count subarrays with EXACTLY K distinct elements?**

Write a clean helper atMost(K) that counts subarrays with at most K distinct items (adding right - left + 1 each step), then return atMost(K) - atMost(K - 1) in O(n) time.

**Q: What is the difference between jumping left via last-seen index vs. shrinking left step by step?**

Both run in O(n). Step-by-step shrinking generalizes cleanly to any frequency constraint, while jumping via Math.max(left, lastSeen + 1) avoids intermediate decrements—just never omit Math.max or left can jump backward.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
