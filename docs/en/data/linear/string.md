# String (字符串)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

String — Character sequence fundamentals: immutability, StringBuilder amortized appends, and UTF-8 pitfalls. Typical complexities: Access O(1), Search O(n), Insert O(n), Delete O(n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## Why One Innocent Concatenation Loop Freezes

Yupi once helped debug a simple log-export script that appended 100,000 lines in a loop using `s = s + line`. It took over ten seconds and chewed through huge amounts of memory just to assemble plain text. Understanding how strings actually live in memory explains why.

## Three Core Truths About Strings

First, a string is a contiguous sequence of character units, so indexing into a known offset takes $O(1)$.

Second, in Java, Python, JavaScript, and Go, strings are **immutable**. Writing `s = s + "a"` cannot modify the existing buffer in place. Instead, the runtime allocates a brand-new buffer, copies every character from the old string, and writes `"a"` at the end. Repeating that `n` times copies $1 + 2 + \dots + n = O(n^2)$ characters.

**For loop concatenation, always use a mutable buffer such as Java's `StringBuilder`, Go's `strings.Builder`, or Python's list plus `"".join()`, bringing total work back to $O(n)$ with amortized $O(1)$ appends.**

Third, characters and bytes are not the same thing. Under UTF-8, ASCII letters take 1 byte, common Chinese characters take 3 bytes, and emojis take 4 bytes. Slicing raw bytes blindly can split a multi-byte character in half and corrupt the text.

## Counting Copies and Bytes

Appending `"a"`, `"b"`, `"c"`, `"d"` onto an immutable string performs `1 + 2 + 3 + 4 = 10` character writes (and around 50 million writes for 10,000 appends). A doubling buffer like `StringBuilder` writes straight into spare slots at amortized $O(1)$ per character.

Now inspect `"Hi鱼皮"` under UTF-8: it has `4` visible characters, yet occupies `1 + 1 + 3 + 3 = 8` bytes.

## Practical Pitfalls to Avoid

Strings appear everywhere alongside two pointers, sliding windows, and hash maps. Watch four frequent bugs: avoid `+` concatenation inside loops, use `.equals()` instead of `==` for content checks in Java, iterate over Unicode code points (`[]rune` in Go, `.chars()` in Rust) before slicing non-ASCII text, and remember that JavaScript's `.length` counts UTF-16 code units (so `"😀".length === 2`; use `Array.from(str)` when splitting emojis).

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
