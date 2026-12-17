# #763 Partition Labels (划分字母区间)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/763-partition-labels?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/763-partition-labels?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/partition-labels/](https://leetcode.com/problems/partition-labels/)

Partition Labels precomputes each letter's last index in a 26-slot array, then sweeps left to right expanding the current partition's right boundary end; whenever i catches up to end, a minimal valid segment closes in O(n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | greedy | `O(n)` | `O(1)` |

## Original Summary

Given a string of lowercase English letters, split it into as many contiguous segments as possible so that every letter appears in at most one segment, and return the length of each segment.

Checking every candidate split by testing whether the left and right sides share any character wastes repeated scans and approaches O(n²) time. Viewing each letter as a mandatory span immediately simplifies everything into an O(n) greedy sweep.

Suppose the letter 'a' first appears at index 0 and last appears at index 8. Any valid partition must keep indices 0 through 8 together in the same segment. If another letter 'b' shows up inside that span and its final occurrence sits at index 11, the current segment's right boundary must stretch out to at least 11.

This leads to a super-clean two-pass algorithm. In pass 1, sweep the string and record the last occurrence index of each of the 26 lowercase letters in a fixed-size array lastPos.

In pass 2, maintain start (the beginning of the active segment) and end (the farthest last-occurrence seen inside the active segment). For each index i, expand end = Math.max(end, lastPos[s[i]]). Whenever i catches up to end, every letter seen from start through i has appeared for the very last time—meaning it is completely safe to close the segment right here, maximizing the total number of partitions. We record end - start + 1, set start = i + 1, and continue.

## Fresh Dry-Run Example

Let us trace s = "abacdedf" (indices 0 through 7). Pass 1 records each letter's final position: 'a': 2, 'b': 1, 'c': 3, 'd': 6, 'e': 5, 'f': 7.

Pass 2 begins with start = 0 and end = 0. At i = 0 ('a'), end becomes 2. At i = 1 ('b', last 1), end stays 2. At i = 2 ('a', last 2), i === end (2) triggers! Every letter inside "aba" is finished, so we append length 2 - 0 + 1 = 3 and move start to 3.

At i = 3 ('c', last 3), end becomes 3 and matches i immediately, closing "c" with length 1 and setting start = 4. At i = 4 ('d', last 6), end stretches to 6; i = 5 ('e', last 5) leaves end at 6; i = 6 ('d', last 6) matches end, closing "ded" with length 6 - 4 + 1 = 3 and setting start = 7. Finally i = 7 ('f', last 7) closes "f" with length 1. The algorithm returns [3, 1, 3, 1].

**Complexity**: `O(n)` / `O(1)` — Two linear passes scan the string in O(n) total time. The lastPos lookup table always holds exactly 26 entries for lowercase letters, using O(1) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def partition_labels(s: str) -> list[int]:
    last_pos = {ch: i for i, ch in enumerate(s)}
    result: list[int] = []
    start = 0
    end = 0

    for i, ch in enumerate(s):
        if last_pos[ch] > end:
            end = last_pos[ch]
        if i == end:
            result.append(end - start + 1)
            start = i + 1
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function partitionLabels(s) {
  const lastPos = new Array(26).fill(0);
  const base = "a".charCodeAt(0);
  for (let i = 0; i < s.length; i++) {
    lastPos[s.charCodeAt(i) - base] = i;
  }

  const result = [];
  let start = 0;
  let end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, lastPos[s.charCodeAt(i) - base]);
    if (i === end) {
      result.push(end - start + 1);
      start = i + 1;
    }
  }
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function partitionLabels(s: string): number[] {
  const lastPos: number[] = new Array(26).fill(0);
  const base = "a".charCodeAt(0);
  for (let i = 0; i < s.length; i++) {
    lastPos[s.charCodeAt(i) - base] = i;
  }

  const result: number[] = [];
  let start = 0;
  let end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, lastPos[s.charCodeAt(i) - base]);
    if (i === end) {
      result.push(end - start + 1);
      start = i + 1;
    }
  }
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<Integer> partitionLabels(String s) {
        int[] lastPos = new int[26];
        for (int i = 0; i < s.length(); i++) {
            lastPos[s.charAt(i) - 'a'] = i;
        }

        List<Integer> result = new ArrayList<>();
        int start = 0, end = 0;
        for (int i = 0; i < s.length(); i++) {
            end = Math.max(end, lastPos[s.charAt(i) - 'a']);
            if (i == end) {
                result.add(end - start + 1);
                start = i + 1;
            }
        }
        return result;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> partitionLabels(string s) {
        array<int, 26> lastPos{};
        int n = static_cast<int>(s.size());
        for (int i = 0; i < n; ++i) {
            lastPos[s[i] - 'a'] = i;
        }

        vector<int> result;
        int start = 0, end = 0;
        for (int i = 0; i < n; ++i) {
            end = max(end, lastPos[s[i] - 'a']);
            if (i == end) {
                result.push_back(end - start + 1);
                start = i + 1;
            }
        }
        return result;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func partitionLabels(s string) []int {
	var lastPos [26]int
	for i := 0; i < len(s); i++ {
		lastPos[s[i]-'a'] = i
	}

	var result []int
	start, end := 0, 0
	for i := 0; i < len(s); i++ {
		if lastPos[s[i]-'a'] > end {
			end = lastPos[s[i]-'a']
		}
		if i == end {
			result = append(result, end-start+1)
			start = i + 1
		}
	}
	return result
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why is this problem essentially a specialized case of Merge Intervals (LC 56)?**

Each letter defines an interval [firstIndex, lastIndex], and valid partitions correspond directly to merging all overlapping intervals. Because scanning the string left to right already visits intervals sorted by start index, tracking the running maximum end performs the exact same interval merge in O(n) without sorting.

**Q: How should we adjust the implementation if the string can contain arbitrary Unicode characters?**

Simply swap the 26-slot array for a hash map (such as Map in JS/TS or HashMap in Java). Time complexity stays O(n), and auxiliary space becomes O(U), where U is the number of distinct characters in the input.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
