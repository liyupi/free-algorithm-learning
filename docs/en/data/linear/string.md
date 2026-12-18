# String (字符串)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A String is an ordered sequence of characters stored in contiguous memory, essentially acting like a specialized character array. In most modern languages strings are immutable, making reads fast and sharing safe while turning repeated loop concatenation into hidden O(n²) copies.

Strings power usernames, JSON API payloads, search indexes, log parsing, Markdown rendering, and every prompt or token sequence fed into LLMs.

For beginners, two core intuitions unlock everything: immutability explains why StringBuilder exists, and variable-width UTF-8/UTF-16 encoding explains why character count rarely equals byte length.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

![String Whiteboard Diagram](../../../../assets/whiteboard/string-en.jpg)

## Understanding Strings Through a Sealed Neon Sign

Imagine ordering a custom glass neon sign that reads `algo鱼皮`. Every glowing letter sits neatly in a fixed row so you can read any position at a glance. Yet the next day, when you decide to add an exclamation mark at the end, the shop owner explains that the glass tube is permanently sealed—you cannot pry it open in place; you must blow a brand-new sign containing the old letters plus the new one.

In most modern programming languages—Java, Python, JavaScript, and Go—a **String** behaves just like that sealed neon sign. Underneath, it wraps a contiguous array of bytes or code units, sealed as **immutable** (read-only) the moment it is created.

There is one crucial twist compared to a plain integer array. Every 32-bit integer occupies exactly 4 bytes, whereas human text varies wildly in byte width. Classic ASCII fits English letters into 1 byte, while modern **UTF-8** encodes ASCII in 1 byte, common CJK characters (like `鱼`) in 3 bytes, and emojis (like `😀`) in 4 bytes.

**Slicing a UTF-8 string by raw byte indices can split a multi-byte character right down the middle and corrupt the output into garbled bytes.**

## Why Modern Languages Make Strings Immutable

Beginners moving from C's mutable `char[]` often wonder why newer runtimes lock strings down as read-only objects. Three major engineering benefits explain this design choice.

![String Pool memory sharing and cached HashCode](../../../../assets/whiteboard/string-pool-en.jpg)

First, immutability enables **String Interning (String Pools)**. Frequent literals like `"GET"` or `"UTF-8"` can be safely shared across variables `s1` and `s2` in a single memory block; reassigning `s1` simply points it to a newly allocated string without ever corrupting `s2`.

Second, immutable strings make **rock-solid HashMap keys**. If a key's characters mutated after insertion, its hash code would drift and the entry would become unreachable. Better yet, runtimes like Java cache the computed `hashCode` directly on the string object after the first call.

Third, read-only data is **inherently thread-safe**, letting dozens of concurrent threads share configuration strings with zero locking overhead.

## The Loop Concatenation Trap and StringBuilder

Immutability comes with one notorious performance pitfall: appending strings inside a loop with `res += ch`. Because the existing string cannot expand in place, every iteration allocates a brand-new buffer, copies the entire accumulated prefix, and discards the previous copy as garbage.

![O(n²) loop string concatenation vs O(n) StringBuilder buffer](../../../../assets/whiteboard/string-immutability-en.jpg)

Appending $n$ characters one by one triggers $1 + 2 + \dots + n = O(n^2)$ character copies. The fix separates mutable assembly from immutable output: write into a growable buffer (`StringBuilder` in Java, `strings.Builder` in Go, or `list` + `"".join()` in Python) in amortized $O(1)$ per append, then materialize the final immutable string once in $O(n)$ total time.

| Operation | Underlying Mechanics | Time Complexity |
| --- | --- | --- |
| Index read `s[i]` | Direct offset into backing byte/code-unit array | $O(1)$ |
| Equality check | Compare elements sequentially until mismatch | $O(n)$ |
| Substring / single concat | Allocate new buffer and copy slice | $O(n)$ |
| Loop `+=` `n` times | Reallocate and copy entire prefix every step | $O(n^2)$ |
| `StringBuilder` `n` appends | Amortized $O(1)$ buffer growth + one final copy | $O(n)$ |
| Naive substring search | Check pattern at every text alignment | $O(n \cdot m)$ |
| KMP substring search | Skip redundant matches using prefix table | $O(n + m)$ |

## Real-World Engineering Applications

In backend services, JSON parsers and log pipelines spend a massive fraction of CPU cycles scanning UTF-8 strings. High-performance parsers in Go and Rust rely heavily on zero-copy slices—referencing start offsets and lengths inside a shared input buffer to avoid unnecessary heap allocations.

In databases and search engines, MySQL's `utf8mb4` stores full 4-byte Unicode characters safely, while Elasticsearch tokenizes documents into term strings compressed inside Finite State Transducers (FSTs) for millisecond full-text search.

In modern AI engineering, every LLM prompt starts as a string passed through a subword tokenizer (such as BPE) that maps byte/character chunks into integer token IDs. Meanwhile, editors like VS Code handle 500 MB files by upgrading flat strings into **Rope** or **Piece Table** trees so mid-file edits stay instant without copying megabytes.

## String vs. Mutable Char Array

Watch language-specific differences closely. C++ `std::string` is mutable and supports amortized $O(1)$ `push_back`. In Java, Python, Go, and JavaScript, whenever an algorithm needs in-place swaps or character edits, convert to a mutable character or code-point array first (`toCharArray()`, `list(s)`, `[]rune(s)`, `Array.from(s)`), mutate in place, and join once at the end.

In Java, never compare string contents with `==` (which compares object references and can accidentally appear to work on interned literals); always use `.equals()`. For advanced text searching trade-offs, explore our [KMP vs. Rabin-Karp Comparison](https://algo.codefather.cn/en/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Hands-On: Build a StringBuilder & Unicode-Safe Reversal

### 1. Implement a Growable StringBuilder

Like a dynamic [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), `MyStringBuilder` keeps a growable backing buffer that doubles capacity whenever space runs low, reducing $n$ appends from $O(n^2)$ to $O(n)$.

#### 💻 Growable String Buffer (MyStringBuilder)

<details open>
<summary><b>Python</b></summary>

```python
class MyStringBuilder:
    def __init__(self, initial_capacity: int = 8):
        self.capacity = max(1, initial_capacity)
        self.buffer = [""] * self.capacity
        self.length = 0

    def _ensure_capacity(self, min_cap: int) -> None:
        if min_cap <= self.capacity:
            return
        next_cap = self.capacity
        while next_cap < min_cap:
            next_cap *= 2
        next_buf = [""] * next_cap
        for i in range(self.length):
            next_buf[i] = self.buffer[i]
        self.buffer = next_buf
        self.capacity = next_cap

    def append(self, text: str) -> "MyStringBuilder":
        self._ensure_capacity(self.length + len(text))
        for ch in text:
            self.buffer[self.length] = ch
            self.length += 1
        return self

    def to_string(self) -> str:
        return "".join(self.buffer[: self.length])
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyStringBuilder {
  constructor(initialCapacity = 8) {
    this.capacity = Math.max(1, initialCapacity);
    this.buffer = new Array(this.capacity);
    this.length = 0;
  }

  _ensureCapacity(minCapacity) {
    if (minCapacity <= this.capacity) return;
    let nextCap = this.capacity;
    while (nextCap < minCapacity) nextCap *= 2;
    console.log(`[缓冲区扩容] ${this.capacity} -> ${nextCap}`);
    const nextBuf = new Array(nextCap);
    for (let i = 0; i < this.length; i++) nextBuf[i] = this.buffer[i];
    this.buffer = nextBuf;
    this.capacity = nextCap;
  }

  // 均摊 O(1) 追加一段文本
  append(str) {
    const chars = Array.from(str);
    this._ensureCapacity(this.length + chars.length);
    for (let i = 0; i < chars.length; i++) {
      this.buffer[this.length++] = chars[i];
    }
    return this;
  }

  // O(n) 统一产出不可变字符串
  toString() {
    return this.buffer.slice(0, this.length).join("");
  }
}

// 运行演示与自测
const sb = new MyStringBuilder(4);
sb.append("algo").append("-").append("鱼皮").append("🚀");
const result = sb.toString();
console.log("拼接结果:", result, "码点长度:", sb.length, "容量:", sb.capacity);
console.log(result === "algo-鱼皮🚀" && sb.length === 8 ? "✅ MyStringBuilder 运行通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyStringBuilder {
  private buffer: string[];
  public capacity: number;
  public length = 0;

  constructor(initialCapacity = 8) {
    this.capacity = Math.max(1, initialCapacity);
    this.buffer = new Array<string>(this.capacity);
  }

  private ensureCapacity(minCapacity: number): void {
    if (minCapacity <= this.capacity) return;
    let nextCap = this.capacity;
    while (nextCap < minCapacity) nextCap *= 2;
    const nextBuf = new Array<string>(nextCap);
    for (let i = 0; i < this.length; i++) nextBuf[i] = this.buffer[i];
    this.buffer = nextBuf;
    this.capacity = nextCap;
  }

  append(str: string): this {
    const chars = Array.from(str);
    this.ensureCapacity(this.length + chars.length);
    for (const ch of chars) {
      this.buffer[this.length++] = ch;
    }
    return this;
  }

  toString(): string {
    return this.buffer.slice(0, this.length).join("");
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MyStringBuilder {
    private char[] buffer;
    private int length = 0;

    public MyStringBuilder(int initialCapacity) {
        this.buffer = new char[Math.max(1, initialCapacity)];
    }

    private void ensureCapacity(int minCap) {
        if (minCap <= buffer.length) return;
        int nextCap = buffer.length;
        while (nextCap < minCap) nextCap *= 2;
        char[] nextBuf = new char[nextCap];
        System.arraycopy(buffer, 0, nextBuf, 0, length);
        buffer = nextBuf;
    }

    public MyStringBuilder append(String s) {
        ensureCapacity(length + s.length());
        for (int i = 0; i < s.length(); i++) {
            buffer[length++] = s.charAt(i);
        }
        return this;
    }

    @Override
    public String toString() {
        return new String(buffer, 0, length);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>

class MyStringBuilder {
    std::vector<char> buffer;

public:
    explicit MyStringBuilder(size_t initialCap = 8) {
        buffer.reserve(initialCap);
    }

    MyStringBuilder& append(const std::string& s) {
        buffer.insert(buffer.end(), s.begin(), s.end());
        return *this;
    }

    std::string toString() const {
        return std::string(buffer.begin(), buffer.end());
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type MyStringBuilder struct {
	buf []byte
}

func NewStringBuilder(initialCap int) *MyStringBuilder {
	return &MyStringBuilder{buf: make([]byte, 0, initialCap)}
}

func (sb *MyStringBuilder) Append(s string) *MyStringBuilder {
	sb.buf = append(sb.buf, s...)
	return sb
}

func (sb *MyStringBuilder) String() string {
	return string(sb.buf)
}
```

</details>


### 2. Unicode-Safe Two-Pointer Reversal & Palindrome Check

Naive index swaps on JavaScript UTF-16 strings split 4-byte emoji surrogate pairs into broken symbols. Converting via code points (`Array.from(str)` in JS, `[]rune(str)` in Go) makes two-pointer reversal and palindrome checks completely Unicode-safe.

#### 💻 Unicode-Safe Two-Pointer Reverse & Palindrome

<details open>
<summary><b>Python</b></summary>

```python
def reverse_unicode(text: str) -> str:
    chars = list(text)
    left, right = 0, len(chars) - 1
    while left < right:
        chars[left], chars[right] = chars[right], chars[left]
        left += 1
        right -= 1
    return "".join(chars)


def is_palindrome(text: str) -> bool:
    chars = [ch.lower() for ch in text if ch.isalnum()]
    left, right = 0, len(chars) - 1
    while left < right:
        if chars[left] != chars[right]:
            return False
        left += 1
        right -= 1
    return True
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 按 Unicode 码点安全反转，避免拆碎 4 字节 Emoji
function reverseUnicode(str) {
  const chars = Array.from(str);
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    [chars[left], chars[right]] = [chars[right], chars[left]];
    left++;
    right--;
  }
  return chars.join("");
}

// 忽略非字母数字与大小写的双指针回文校验
function isPalindrome(str) {
  const chars = Array.from(str.toLowerCase()).filter((ch) => /[a-z0-9\u4e00-\u9fa5]/.test(ch));
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    if (chars[left] !== chars[right]) return false;
    left++;
    right--;
  }
  return true;
}

// 运行演示与自测
const rev = reverseUnicode("Hi鱼皮😀");
console.log("安全反转:", rev, "普通 length vs 码点数:", "😀".length, Array.from("😀").length);
const ok1 = isPalindrome("A man, a plan, a canal: Panama");
const ok2 = isPalindrome("上海自来水来自海上");
console.log("回文检测:", ok1, ok2);
console.log(rev === "😀皮鱼iH" && ok1 && ok2 ? "✅ Unicode 安全字符串操作全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function reverseUnicode(str: string): string {
  const chars = Array.from(str);
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    [chars[left], chars[right]] = [chars[right], chars[left]];
    left++;
    right--;
  }
  return chars.join("");
}

function isPalindrome(str: string): boolean {
  const chars = Array.from(str.toLowerCase()).filter((ch) => /[a-z0-9\u4e00-\u9fa5]/.test(ch));
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    if (chars[left] !== chars[right]) return false;
    left++;
    right--;
  }
  return true;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class StringTwoPointers {
    public static String reverseCodePoints(String s) {
        int[] cps = s.codePoints().toArray();
        int left = 0, right = cps.length - 1;
        while (left < right) {
            int tmp = cps[left];
            cps[left++] = cps[right];
            cps[right--] = tmp;
        }
        return new String(cps, 0, cps.length);
    }

    public static boolean isPalindrome(String s) {
        int left = 0, right = s.length() - 1;
        while (left < right) {
            while (left < right && !Character.isLetterOrDigit(s.charAt(left))) left++;
            while (left < right && !Character.isLetterOrDigit(s.charAt(right))) right--;
            if (Character.toLowerCase(s.charAt(left++)) != Character.toLowerCase(s.charAt(right--))) {
                return false;
            }
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cctype>
#include <string>

std::string reverseAscii(std::string s) {
    int left = 0, right = static_cast<int>(s.size()) - 1;
    while (left < right) {
        std::swap(s[left++], s[right--]);
    }
    return s;
}

bool isPalindrome(const std::string& s) {
    int left = 0, right = static_cast<int>(s.size()) - 1;
    while (left < right) {
        while (left < right && !std::isalnum(static_cast<unsigned char>(s[left]))) ++left;
        while (left < right && !std::isalnum(static_cast<unsigned char>(s[right]))) --right;
        if (std::tolower(static_cast<unsigned char>(s[left++])) !=
            std::tolower(static_cast<unsigned char>(s[right--]))) {
            return false;
        }
    }
    return true;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "unicode"

func ReverseUnicode(s string) string {
	runes := []rune(s)
	for l, r := 0, len(runes)-1; l < r; l, r = l+1, r-1 {
		runes[l], runes[r] = runes[r], runes[l]
	}
	return string(runes)
}

func IsPalindrome(s string) bool {
	runes := []rune(s)
	for l, r := 0, len(runes)-1; l < r; {
		for l < r && !unicode.IsLetter(runes[l]) && !unicode.IsDigit(runes[l]) {
			l++
		}
		for l < r && !unicode.IsLetter(runes[r]) && !unicode.IsDigit(runes[r]) {
			r--
		}
		if unicode.ToLower(runes[l]) != unicode.ToLower(runes[r]) {
			return false
		}
		l++
		r--
	}
	return true
}
```

</details>


## Extensions and What to Learn Next

Strings share DNA with [Arrays](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and unlock several high-value algorithm families:

1. Master [Sliding Window](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Two Pointers](https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to handle most substring and palindrome interview problems.
2. Explore [KMP String Matching](https://algo.codefather.cn/en/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Rabin-Karp Rolling Hash](https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Trie (Prefix Tree)](https://algo.codefather.cn/en/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for fast search and autocomplete.
3. Practice immediately with [Longest Substring Without Repeating Characters](https://algo.codefather.cn/en/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Group Anagrams](https://algo.codefather.cn/en/problems/49-group-anagrams?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#3 Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) (Medium)
- [#49 Group Anagrams](https://leetcode.com/problems/group-anagrams/) (Medium)
- [#5 Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) (Medium)
- [#76 Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) (Hard)

## Frequently Asked Questions

**Q: Why shouldn't I concatenate strings with + inside a loop?**

Because strings are immutable, every + allocates a new string and copies the entire accumulated prefix, leading to O(n²) work across n iterations. A mutable buffer like StringBuilder or list join keeps total complexity at O(n).

**Q: What is the difference between StringBuilder and StringBuffer in Java?**

Both wrap a growable character buffer, but StringBuffer synchronizes every method for thread safety at extra locking cost. Since almost all string assembly happens inside local single-threaded variables, prefer StringBuilder.

**Q: How do UTF-8 and UTF-16 differ, and why does the web standardize on UTF-8?**

UTF-8 uses 1–4 bytes, stays backward-compatible with 1-byte ASCII (making HTML, JSON, and code compact), and avoids endianness issues. UTF-16 uses at least 2 bytes per code unit, doubling ASCII overhead.

**Q: How do I accurately count and slice strings containing CJK characters and emojis in Go or JavaScript?**

In Go, convert to []rune(s) before measuring or slicing. In JavaScript, use Array.from(s) for Unicode code points, or Intl.Segmenter when you also need multi-codepoint grapheme clusters like composite emojis counted as 1 visual character.

**Q: Why did Java 9 change String's internal storage from char[] to byte[]?**

Profiling showed most JVM heap strings contain only Latin-1 characters, wasting half their memory in 2-byte char[] arrays. Compact Strings switched to byte[] plus a 1-byte encoding flag, cutting string heap usage nearly in half for ASCII-heavy apps.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
