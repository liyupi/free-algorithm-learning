# #49 Group Anagrams (字母异位词分组)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/49-group-anagrams?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/49-group-anagrams?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/group-anagrams/](https://leetcode.com/problems/group-anagrams/)

Group Anagrams (LC 49) clusters words in a hash map using a canonical key per word. Encoding the 26-letter character counts as the key avoids sorting each string, achieving O(nk) time and O(nk) space across n words of max length k.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | hash | `O(nk)` | `O(nk)` |

## Original Summary

Given a list of lowercase English words, cluster together all words that are anagrams of one another and return the resulting groups in any order. Two words are anagrams when they contain the exact same characters with identical frequencies, just rearranged.

Comparing each word against every existing group quickly turns messy and slow when there are thousands of distinct anagram families. Instead of pairwise comparisons, we want a single canonical fingerprint so that every anagram maps to the exact same hash key.

There are two clean ways to construct that fingerprint. Sorting the characters of each word is easy to remember, since `star` and `arts` both normalize to `arst` in O(k log k) time per word. To avoid sorting altogether, we can count how many times each of the 26 lowercase letters appears and encode those 26 counts as the hash key, reducing per-word work to O(k).

Once each word produces its frequency signature, we push the original word into the hash map bucket for that key. After processing every word once, collecting the buckets from the map yields all anagram groups.

One subtle bug happens when concatenating counts directly into a string without delimiters: counts like `1` followed by `0` can collide with `10`. Inserting a delimiter such as `#` between counts—or using a fixed 26-element tuple/array key where the language supports it—eliminates ambiguity completely, and empty strings naturally share the all-zero key.

## Fresh Dry-Run Example

Consider `["star", "arts", "moon", "rats", "tape", "peat"]`. Reading `star` produces counts `a:1, r:1, s:1, t:1`, creating our first bucket `["star"]`.

Next, `arts` yields the exact same 26-letter count signature, so it joins that bucket to form `["star", "arts"]`. Then `moon` generates `m:1, n:1, o:2`, opening a second bucket `["moon"]`.

When `rats` arrives, its signature matches the first bucket, giving `["star", "arts", "rats"]`. Finally, `tape` and `peat` both map to `a:1, e:1, p:1, t:1` and form `["tape", "peat"]`. Returning all map buckets gives our three groups.

**Complexity**: `O(nk)` / `O(nk)` — With n words of maximum length k, counting characters and building a fixed 26-slot key takes O(k + 26) = O(k) per word, totaling O(nk) time. Storing all words and keys in the hash map uses O(nk) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict
from typing import List

def group_anagrams(strs: List[str]) -> List[List[str]]:
    groups = defaultdict(list)
    for word in strs:
        counts = [0] * 26
        for ch in word:
            counts[ord(ch) - ord("a")] += 1
        groups[tuple(counts)].append(word)
    return list(groups.values())
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function groupAnagrams(strs) {
  const groups = new Map();
  for (const word of strs) {
    const counts = new Array(26).fill(0);
    for (let i = 0; i < word.length; i++) {
      counts[word.charCodeAt(i) - 97]++;
    }
    const key = counts.join("#");
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(word);
  }
  return Array.from(groups.values());
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function groupAnagrams(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();
  for (const word of strs) {
    const counts = new Array<number>(26).fill(0);
    for (let i = 0; i < word.length; i++) {
      counts[word.charCodeAt(i) - 97]++;
    }
    const key = counts.join("#");
    const bucket = groups.get(key);
    if (bucket) {
      bucket.push(word);
    } else {
      groups.set(key, [word]);
    }
  }
  return Array.from(groups.values());
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String word : strs) {
            int[] counts = new int[26];
            for (int i = 0; i < word.length(); i++) {
                counts[word.charAt(i) - 'a']++;
            }
            StringBuilder sb = new StringBuilder();
            for (int c : counts) {
                sb.append('#').append(c);
            }
            groups.computeIfAbsent(sb.toString(), k -> new ArrayList<>()).add(word);
        }
        return new ArrayList<>(groups.values());
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;
        for (const string& word : strs) {
            int counts[26] = {0};
            for (char ch : word) {
                counts[ch - 'a']++;
            }
            string key;
            key.reserve(64);
            for (int c : counts) {
                key.push_back('#');
                key += to_string(c);
            }
            groups[key].push_back(word);
        }
        vector<vector<string>> result;
        result.reserve(groups.size());
        for (auto& entry : groups) {
            result.push_back(move(entry.second));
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

func groupAnagrams(strs []string) [][]string {
	groups := make(map[[26]int][]string)
	for _, word := range strs {
		var counts [26]int
		for i := 0; i < len(word); i++ {
			counts[word[i]-'a']++
		}
		groups[counts] = append(groups[counts], word)
	}
	result := make([][]string, 0, len(groups))
	for _, bucket := range groups {
		result = append(result, bucket)
	}
	return result
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: In interviews, should I use sorted strings or 26-letter frequency counts as keys?**

For short words, sorting each string is concise and often fast in practice due to small constants. When strings can be long—or when an interviewer asks how to drop the log k factor—frequency counting cleanly upgrades the complexity from O(nk log k) to O(nk).

**Q: What if the input contains arbitrary Unicode characters instead of only lowercase English letters?**

A fixed 26-slot array no longer fits an unbounded character set. In that case, sorting the characters by code point (or serializing sorted character-frequency pairs) works reliably for any Unicode input.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
