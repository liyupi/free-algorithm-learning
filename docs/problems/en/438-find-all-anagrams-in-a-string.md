# #438 Find All Anagrams in a String (找到字符串中所有字母异位词)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/438-find-all-anagrams-in-a-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/438-find-all-anagrams-in-a-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/find-all-anagrams-in-a-string/](https://leetcode.com/problems/find-all-anagrams-in-a-string/)

Find All Anagrams in a String (LC 438) applies a fixed-length sliding window with a 26-slot frequency difference array and a `differ` counter, checking each window in O(1) for O(n + m) total time and O(1) auxiliary space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | sliding-window | `O(n + m)` | `O(1)` |

## Original Summary

Given a main lowercase string `s` and a pattern string `p`, find every contiguous substring of `s` that is an anagram of `p` and return all of their starting indices.

Every valid anagram of `p` must have the exact same length `m = p.length`. Re-counting or sorting every `m`-character slice of `s` from scratch wastes O(nm) time, because sliding one step to the right leaves `m - 1` middle characters untouched.

Instead, maintain a fixed-size sliding window of length `m` and track only the difference between the window's letter frequencies and `p`'s letter frequencies in a 26-slot array `diff`. Pair it with a single integer `differ` that counts how many letters currently have a non-zero difference. Whenever `differ === 0`, all 26 frequencies match perfectly—no need to loop across all 26 buckets on every step.

First, initialize `diff` over the prefix `s[0..m-1]` minus `p[0..m-1]` and count non-zero entries into `differ`; if `differ === 0`, record index `0`. Then slide the window across `s`: for the outgoing letter at `i`, decrement its `diff` slot and adjust `differ` if that slot just moved to or from zero; for the incoming letter at `i + m`, increment its `diff` slot and adjust `differ` symmetrically.

Handling the outgoing character completely before the incoming one also handles the case where both ends happen to be the same letter without any special branching. And if `s` is shorter than `p`, returning an empty list up front avoids out-of-bounds indexing.

## Fresh Dry-Run Example

Trace `s = "bacdabcd"` and `p = "abc"` (`m = 3`). The initial window `[0, 2]` (`"bac"`) matches `"abc"` exactly, so `diff` is all zeros, `differ = 0`, and we record `0`.

Sliding to start `1` drops `b` (`diff[b] = -1`, `differ = 1`) and adds `d` (`diff[d] = 1`, `differ = 2`). Sliding to start `2` drops `a` then adds `a`, leaving `differ = 2`. Sliding to start `3` drops `c` (`diff[c] = -1`, `differ = 3`) and adds `b` (`diff[b] = 0`, `differ = 2`).

Sliding to start `4` (`"abc"`) drops `d` (`diff[d] = 0`, `differ = 1`) and adds `c` (`diff[c] = 0`, `differ = 0`), so we record `4`. The final slide to `5` (`"bcd"`) drops `a` and adds `d` (`differ = 2`). The result is `[0, 4]`.

**Complexity**: `O(n + m)` / `O(1)` — Initializing the first window takes O(m + 26) time, and sliding through the remaining n - m positions performs O(1) work per step, giving O(n + m) time. Aside from the output array, the 26-element `diff` array uses O(1) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def find_anagrams(s: str, p: str) -> List[int]:
    n, m = len(s), len(p)
    if n < m:
        return []
    diff = [0] * 26
    for i in range(m):
        diff[ord(s[i]) - 97] += 1
        diff[ord(p[i]) - 97] -= 1
    differ = sum(1 for x in diff if x != 0)
    res: List[int] = []
    if differ == 0:
        res.append(0)
    for i in range(n - m):
        out_idx = ord(s[i]) - 97
        if diff[out_idx] == 1:
            differ -= 1
        elif diff[out_idx] == 0:
            differ += 1
        diff[out_idx] -= 1

        in_idx = ord(s[i + m]) - 97
        if diff[in_idx] == -1:
            differ -= 1
        elif diff[in_idx] == 0:
            differ += 1
        diff[in_idx] += 1

        if differ == 0:
            res.append(i + 1)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findAnagrams(s, p) {
  const n = s.length;
  const m = p.length;
  if (n < m) return [];
  const diff = new Array(26).fill(0);
  for (let i = 0; i < m; i++) {
    diff[s.charCodeAt(i) - 97]++;
    diff[p.charCodeAt(i) - 97]--;
  }
  let differ = 0;
  for (let i = 0; i < 26; i++) {
    if (diff[i] !== 0) differ++;
  }
  const res = [];
  if (differ === 0) res.push(0);
  for (let i = 0; i < n - m; i++) {
    const outIdx = s.charCodeAt(i) - 97;
    if (diff[outIdx] === 1) differ--;
    else if (diff[outIdx] === 0) differ++;
    diff[outIdx]--;

    const inIdx = s.charCodeAt(i + m) - 97;
    if (diff[inIdx] === -1) differ--;
    else if (diff[inIdx] === 0) differ++;
    diff[inIdx]++;

    if (differ === 0) res.push(i + 1);
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function findAnagrams(s: string, p: string): number[] {
  const n = s.length;
  const m = p.length;
  if (n < m) return [];
  const diff = new Array<number>(26).fill(0);
  for (let i = 0; i < m; i++) {
    diff[s.charCodeAt(i) - 97]++;
    diff[p.charCodeAt(i) - 97]--;
  }
  let differ = 0;
  for (let i = 0; i < 26; i++) {
    if (diff[i] !== 0) differ++;
  }
  const res: number[] = [];
  if (differ === 0) res.push(0);
  for (let i = 0; i < n - m; i++) {
    const outIdx = s.charCodeAt(i) - 97;
    if (diff[outIdx] === 1) differ--;
    else if (diff[outIdx] === 0) differ++;
    diff[outIdx]--;

    const inIdx = s.charCodeAt(i + m) - 97;
    if (diff[inIdx] === -1) differ--;
    else if (diff[inIdx] === 0) differ++;
    diff[inIdx]++;

    if (differ === 0) res.push(i + 1);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<Integer> findAnagrams(String s, String p) {
        int n = s.length();
        int m = p.length();
        List<Integer> res = new ArrayList<>();
        if (n < m) return res;
        int[] diff = new int[26];
        for (int i = 0; i < m; i++) {
            diff[s.charAt(i) - 'a']++;
            diff[p.charAt(i) - 'a']--;
        }
        int differ = 0;
        for (int x : diff) {
            if (x != 0) differ++;
        }
        if (differ == 0) res.add(0);
        for (int i = 0; i < n - m; i++) {
            int outIdx = s.charAt(i) - 'a';
            if (diff[outIdx] == 1) differ--;
            else if (diff[outIdx] == 0) differ++;
            diff[outIdx]--;

            int inIdx = s.charAt(i + m) - 'a';
            if (diff[inIdx] == -1) differ--;
            else if (diff[inIdx] == 0) differ++;
            diff[inIdx]++;

            if (differ == 0) res.add(i + 1);
        }
        return res;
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
    vector<int> findAnagrams(string s, string p) {
        int n = static_cast<int>(s.size());
        int m = static_cast<int>(p.size());
        vector<int> res;
        if (n < m) return res;
        int diff[26] = {0};
        for (int i = 0; i < m; i++) {
            diff[s[i] - 'a']++;
            diff[p[i] - 'a']--;
        }
        int differ = 0;
        for (int x : diff) {
            if (x != 0) differ++;
        }
        if (differ == 0) res.push_back(0);
        for (int i = 0; i < n - m; i++) {
            int outIdx = s[i] - 'a';
            if (diff[outIdx] == 1) differ--;
            else if (diff[outIdx] == 0) differ++;
            diff[outIdx]--;

            int inIdx = s[i + m] - 'a';
            if (diff[inIdx] == -1) differ--;
            else if (diff[inIdx] == 0) differ++;
            diff[inIdx]++;

            if (differ == 0) res.push_back(i + 1);
        }
        return res;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func findAnagrams(s string, p string) []int {
	n, m := len(s), len(p)
	if n < m {
		return nil
	}
	var diff [26]int
	for i := 0; i < m; i++ {
		diff[s[i]-'a']++
		diff[p[i]-'a']--
	}
	differ := 0
	for _, x := range diff {
		if x != 0 {
			differ++
		}
	}
	var res []int
	if differ == 0 {
		res = append(res, 0)
	}
	for i := 0; i < n-m; i++ {
		outIdx := s[i] - 'a'
		if diff[outIdx] == 1 {
			differ--
		} else if diff[outIdx] == 0 {
			differ++
		}
		diff[outIdx]--

		inIdx := s[i+m] - 'a'
		if diff[inIdx] == -1 {
			differ--
		} else if diff[inIdx] == 0 {
			differ++
		}
		diff[inIdx]++

		if differ == 0 {
			res = append(res, i+1)
		}
	}
	return res
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How much difference does the `differ` counter make compared to checking two 26-element arrays every step?**

For 26 lowercase letters both are asymptotically O(n + m), though `differ` removes the 26x constant factor per step. More importantly, if an interviewer generalizes the alphabet to arbitrary Unicode characters, a hash map paired with `differ` stays strictly O(n + m) while scanning the whole map every step would degrade.

**Q: Both this problem and Minimum Window Substring match character frequencies—why is there no inner while loop here?**

An anagram must have exact length `m` with zero extra characters, so the window width stays fixed and both boundaries shift by 1 together. Minimum Window Substring allows irrelevant characters inside the window, which requires a variable-length window with an inner while loop to shrink it.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
