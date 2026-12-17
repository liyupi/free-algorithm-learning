# String (字符串)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

String — Character sequence fundamentals: immutability, StringBuilder amortized appends, and UTF-8 pitfalls. Typical complexities: Access O(1), Search O(n), Insert O(n), Delete O(n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## Intuition First

**String** is a foundational pillar of **Linear Data Structures**. In plain English: Character sequence fundamentals: immutability, StringBuilder amortized appends, and UTF-8 pitfalls.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(1)` | Read an element by position or key |
| Search | `O(n)` | Check membership or locate a target |
| Insert | `O(n)` | Add an item while preserving invariants |
| Delete | `O(n)` | Remove an item and restore structure |
| Space | `O(n)` | Total memory footprint |

## When to Reach for String

Whenever a problem mentions cues like 字符串, String, string, 字符数组, or your brute-force draft risks Time Limit Exceeded, check whether **String** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def reverse_chars(chars: list[str]) -> list[str]:
    l, r = 0, len(chars) - 1
    while l < r:
        chars[l], chars[r] = chars[r], chars[l]
        l += 1
        r -= 1
    return chars

def is_anagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    freq = [0] * 26
    for ch_s, ch_t in zip(s, t):
        freq[ord(ch_s) - 97] += 1
        freq[ord(ch_t) - 97] -= 1
    return all(c == 0 for c in freq)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 字符串高频操作：原地双指针反转 + 频次异位词判定
function reverseChars(chars) {
  let l = 0, r = chars.length - 1;
  while (l < r) {
    [chars[l], chars[r]] = [chars[r], chars[l]];
    l++; r--;
  }
  return chars;
}

function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const freq = new Int32Array(26);
  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - 97]++;
    freq[t.charCodeAt(i) - 97]--;
  }
  return freq.every((c) => c === 0);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function reverseChars(chars: string[]): string[] {
  let l = 0, r = chars.length - 1;
  while (l < r) {
    [chars[l], chars[r]] = [chars[r], chars[l]];
    l++; r--;
  }
  return chars;
}

export function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  const freq = new Int32Array(26);
  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - 97]++;
    freq[t.charCodeAt(i) - 97]--;
  }
  return freq.every((c) => c === 0);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class StringOps {
    public static void reverse(char[] s) {
        for (int l = 0, r = s.length - 1; l < r; l++, r--) {
            char tmp = s[l]; s[l] = s[r]; s[r] = tmp;
        }
    }
    public static boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] freq = new int[26];
        for (int i = 0; i < s.length(); i++) {
            freq[s.charAt(i) - 'a']++;
            freq[t.charAt(i) - 'a']--;
        }
        for (int c : freq) if (c != 0) return false;
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <array>
#include <utility>

void reverseString(std::string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) std::swap(s[l++], s[r--]);
}

bool isAnagram(const std::string& s, const std::string& t) {
    if (s.size() != t.size()) return false;
    std::array<int, 26> freq{};
    for (size_t i = 0; i < s.size(); ++i) {
        freq[s[i] - 'a']++;
        freq[t[i] - 'a']--;
    }
    for (int c : freq) if (c != 0) return false;
    return true;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package ds

func ReverseBytes(b []byte) []byte {
	for l, r := 0, len(b)-1; l < r; l, r = l+1, r-1 {
		b[l], b[r] = b[r], b[l]
	}
	return b
}

func IsAnagram(s, t string) bool {
	if len(s) != len(t) {
		return false
	}
	var freq [26]int
	for i := 0; i < len(s); i++ {
		freq[s[i]-'a']++
		freq[t[i]-'a']--
	}
	for _, c := range freq {
		if c != 0 {
			return false
		}
	}
	return true
}
```

</details>

## Curated LeetCode Practice

- [#344 Reverse String](https://leetcode.com/problems/reverse-string/) (Easy)
- [#242 Valid Anagram](https://leetcode.com/problems/valid-anagram/) (Easy)

## Frequently Asked Questions

**Q: What are the time and space complexities of String?**

String operates in O(1) / O(n) time and O(n) space.

**Q: What is the fastest way for beginners to master String?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose String over alternatives?**

Character sequence fundamentals: immutability, StringBuilder amortized appends, and UTF-8 pitfalls. Inside Linear Data Structures workflows, reach for String whenever you see 字符串, String, string requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with String?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is String actually used in real-world software engineering?**

As a core building block of Linear Data Structures, String powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering String?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Linear Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
