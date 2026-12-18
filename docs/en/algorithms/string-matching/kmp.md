# KMP String Matching (KMP 字符串匹配)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

KMP (Knuth-Morris-Pratt) is a linear-time string matching algorithm that finds a pattern inside a text without ever moving the text pointer backward. It precomputes an LPS (Longest Proper Prefix-Suffix, often called the next table) array capturing the pattern's internal self-overlap so every mismatch shifts the pattern intelligently.

Because the text cursor advances strictly forward and pattern fallbacks amortize across the scan, KMP guarantees worst-case O(n + m) time and O(m) space, eliminating the O(nm) quadratic blowup that plagues brute-force matching on repetitive inputs.

Stream-based network packet inspection, DNA motif search, log repetition analysis, and Aho-Corasick multi-keyword engines all build on KMP's failure-link idea.

The #1 intuition for beginners is simple: never throw away the characters you already matched—let the LPS table tell you the exact prefix you can reuse while the text pointer keeps moving forward.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| String Algorithms | `O(n + m)` | `O(m)` | `O(n + m)` |

![KMP String Matching Whiteboard Diagram](../../../../assets/whiteboard/kmp-en.jpg)

## Searching Logs Without Rewinding

Suppose you are scanning a repetitive server log `ababababac` for the error signature `ababac`. A naive brute-force matcher checks character by character from index `0`. After matching five full characters `ababa`, it hits a mismatch on `b` vs. `c`, throws away all five confirmed characters, and rewinds the text pointer all the way back to index `1`.

The **Knuth-Morris-Pratt (KMP)** algorithm stops that waste cold. You already know the last five text characters you read were `ababa`. Look closely at `ababa`: its 3-character prefix `aba` matches its 3-character suffix `aba`. Instead of rewinding the text pointer, KMP simply slides the pattern's leading `aba` over that matched suffix and resumes comparing right at index `3` while the text cursor stays put.

**KMP's entire magic comes down to one rule: exploit self-overlap inside the matched prefix so the text pointer moves strictly forward and never rewinds.**

## What Brute-Force Matching Wastes

Consider an adversarial input: a text of `10,000` `a`s followed by `b`, and a pattern of `100` `a`s followed by `b`. At every starting index, brute force compares `99` matching `a`s, fails on the `100`th character, and rewinds `99` steps just to advance by one—burning $O(nm)$ comparisons.

In KMP, the text pointer `i` advances from `0` to `n - 1` without ever stepping backward. Every match increments the pattern pointer `j` by at most `1`, so `j` increases at most $n$ times in total. Consequently, all `while`-loop fallbacks of `j` across the entire search cannot exceed $n$ steps either. Adding $O(m)$ preprocessing yields a rock-solid worst-case runtime of $O(n + m)$.

## Mastering the LPS Prefix Table

Beginners often get confused by textbooks mixing 1-based indexing or `-1`-shifted tables. The cleanest, least error-prone formulation is the **LPS array** (Longest Proper Prefix which is also a Suffix, also called the `next` or prefix-function table).

![Building the LPS table for ababac with cascading while-loop fallback 3 -> 1 -> 0 at k = 5](../../../../assets/whiteboard/kmp-lps-table-en.jpg)

By definition, `lps[k]` equals the length of the longest **proper** prefix of `pattern[0..k]` (strictly shorter than `k + 1`) that is also a suffix of `pattern[0..k]`. Let's compute `lps` by hand for `ababac`:

| Index `k` | Prefix `pattern[0..k]` | Matching Proper Prefix = Suffix | `lps[k]` | Intuition |
| --- | --- | --- | --- | --- |
| `0` | `a` | None | `0` | Single char always has `0` |
| `1` | `ab` | None | `0` | `a` != `b` |
| `2` | `aba` | `a` | `1` | Leading `a` matches trailing `a` |
| `3` | `abab` | `ab` | `2` | Leading `ab` matches trailing `ab` |
| `4` | `ababa` | `aba` | `3` | Leading `aba` matches trailing `aba` |
| `5` | `ababac` | None | `0` | Falls back `3 -> 1 -> 0`, none matches `c` |

Watch row `k = 5` closely. When appending `c` to `ababa` (where `j = 3`), `pattern[3] = 'b'` does not match `'c'`. We do not reset `j` directly to `0`—we step to the next-best border `j = lps[j - 1] = lps[2] = 1`, check `pattern[1] = 'b'` again, and fall back to `lps[0] = 0`. That cascading fallback is why `buildLps` must use a `while` loop, never a single `if`.

## Step-by-Step Zero-Backtrack Trace

With `lps = [0, 0, 1, 2, 3, 0]` for `ababac`, trace scanning `text = "ababababac"`:

![On mismatch at i = 5, text pointer stays pinned while pattern jumps from j = 5 to j = 3 and matches 'b'](../../../../assets/whiteboard/kmp-shift-no-backtrack-en.jpg)

| Text Index `i` | Text Char | Pattern Index `j` | Action | New `j` |
| --- | --- | --- | --- | --- |
| `0..4` | `ababa` | `0..4` | Five consecutive character hits | `5` |
| `5` | `b` | `5` (`c`) | Mismatch! Fallback `j = lps[4] = 3`, re-check `pattern[3] = 'b'` -> Hit | `4` |
| `6` | `a` | `4` (`a`) | Hit, advance both | `5` |
| `7` | `b` | `5` (`c`) | Mismatch! Fallback `j = lps[4] = 3`, re-check `pattern[3] = 'b'` -> Hit | `4` |
| `8` | `a` | `4` (`a`) | Hit, advance both | `5` |
| `9` | `c` | `5` (`c`) | Hit! `j === 6` -> Full match at `9 - 6 + 1 = 4` | `6` |

| Dimension | Brute Force | KMP Algorithm | Key Difference |
| --- | --- | --- | --- |
| Preprocessing | $O(1)$ | $O(m)$ | Precomputes `lps` once |
| Worst-Case Time | $O(nm)$ | $O(n + m)$ | Text cursor never rewinds |
| Auxiliary Space | $O(1)$ | $O(m)$ | Stores the `lps` table |
| Streaming Support | Needs rewind buffer | Native single-pass stream | Updates state `j` per incoming byte |

## Where KMP Powers Real-World Engineering

**Network firewalls and intrusion detection (WAF / DPI)** inspect live TCP streams split across packets where rewinding past bytes is impractical. KMP runs as a deterministic single-pass scanner immune to adversarial repetitive payloads.

**Bioinformatics DNA and RNA search** operates over a tiny 4-letter alphabet (`A, C, G, T`) packed with long periodic repeats. Where bad-character skips shrink and naive search degrades, KMP guarantees linear speed.

**Log spam and periodicity detection** exploits a famous LPS theorem: a string of length $n$ is a repetition of a smaller period iff $\text{lps}[n - 1] > 0$ and $n \bmod (n - \text{lps}[n - 1]) = 0$, with minimal period $n - \text{lps}[n - 1]$.

**Multi-keyword moderation engines** combine a [Trie](https://algo.codefather.cn/en/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) with KMP-style failure links to form the **Aho-Corasick automaton**, matching thousands of banned words simultaneously in one pass.

## KMP vs. Rabin-Karp and Boyer-Moore

Choose **KMP** when you need strict worst-case $O(n + m)$ guarantees, small alphabets, or non-rewindable streaming input.

Choose [Rabin-Karp Rolling Hash](https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when matching many equal-length patterns at once, detecting plagiarism fingerprints, or combining substring hashing with Binary Search—read our full [KMP vs. Rabin-Karp Comparison](https://algo.codefather.cn/en/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for side-by-side rules.

Choose [Boyer-Moore](https://algo.codefather.cn/en/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for in-memory editor `Ctrl+F` or `grep` over large alphabets where right-to-left skips achieve sublinear $O(n / m)$ real-world speed.

## Build Core KMP, Then Upgrade to Overlap & Period Detection

Notice how symmetric KMP's code is: building `lps` literally runs KMP of the pattern against itself!

### 1. LPS Table and Single-Match Search

Switch across 6 languages below, or click **Run** in JavaScript to execute edge-case assertions live.

#### 💻 Core KMP (LPS Table + First Occurrence)

<details open>
<summary><b>Python</b></summary>

```python
def build_lps(pattern: str) -> list[int]:
    m = len(pattern)
    lps = [0] * m
    j = 0
    for i in range(1, m):
        while j > 0 and pattern[i] != pattern[j]:
            j = lps[j - 1]
        if pattern[i] == pattern[j]:
            j += 1
        lps[i] = j
    return lps


def kmp_index_of(text: str, pattern: str) -> int:
    if not pattern:
        return 0
    if len(pattern) > len(text):
        return -1

    lps = build_lps(pattern)
    j = 0
    for i, ch in enumerate(text):
        while j > 0 and ch != pattern[j]:
            j = lps[j - 1]
        if ch == pattern[j]:
            j += 1
        if j == len(pattern):
            return i - len(pattern) + 1
    return -1


if __name__ == "__main__":
    assert build_lps("ababac") == [0, 0, 1, 2, 3, 0]
    assert kmp_index_of("ababababac", "ababac") == 4
    assert kmp_index_of("aaaaaaaaab", "aaaab") == 5
    print("✅ Python KMP verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 构建最长相等真前后缀表（LPS / next）
function buildLps(pattern) {
  const m = pattern.length;
  const lps = new Array(m).fill(0);
  let j = 0; // 当前最长公共前后缀长度
  for (let i = 1; i < m; i++) {
    while (j > 0 && pattern[i] !== pattern[j]) {
      j = lps[j - 1];
    }
    if (pattern[i] === pattern[j]) j++;
    lps[i] = j;
  }
  return lps;
}

// O(n + m) 查找 pattern 在 text 中首次出现的下标
function kmpIndexOf(text, pattern) {
  if (pattern.length === 0) return 0;
  if (pattern.length > text.length) return -1;

  const lps = buildLps(pattern);
  let j = 0;
  for (let i = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) {
      j = lps[j - 1];
    }
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) {
      return i - pattern.length + 1;
    }
  }
  return -1;
}

// 运行演示与自测
const lps = buildLps("ababac");
const pos1 = kmpIndexOf("ababababac", "ababac");
const pos2 = kmpIndexOf("hello codefather", "algo");
const pos3 = kmpIndexOf("aaaaaaaaab", "aaaab");
console.log("LPS(ababac):", JSON.stringify(lps));
console.log("匹配位置:", pos1, "未命中:", pos2, "重复前缀:", pos3);
const ok = JSON.stringify(lps) === "[0,0,1,2,3,0]" && pos1 === 4 && pos2 === -1 && pos3 === 5;
console.log(ok ? "✅ 标准 KMP 算法运行通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function buildLps(pattern: string): number[] {
  const m = pattern.length;
  const lps = new Array<number>(m).fill(0);
  let j = 0;
  for (let i = 1; i < m; i++) {
    while (j > 0 && pattern[i] !== pattern[j]) {
      j = lps[j - 1];
    }
    if (pattern[i] === pattern[j]) j++;
    lps[i] = j;
  }
  return lps;
}

export function kmpIndexOf(text: string, pattern: string): number {
  if (pattern.length === 0) return 0;
  if (pattern.length > text.length) return -1;

  const lps = buildLps(pattern);
  let j = 0;
  for (let i = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) {
      j = lps[j - 1];
    }
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) {
      return i - pattern.length + 1;
    }
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class KMPMatcher {
    public static int[] buildLps(String pattern) {
        int m = pattern.length();
        int[] lps = new int[m];
        int j = 0;
        for (int i = 1; i < m; i++) {
            while (j > 0 && pattern.charAt(i) != pattern.charAt(j)) {
                j = lps[j - 1];
            }
            if (pattern.charAt(i) == pattern.charAt(j)) j++;
            lps[i] = j;
        }
        return lps;
    }

    public static int indexOf(String text, String pattern) {
        int n = text.length(), m = pattern.length();
        if (m == 0) return 0;
        if (m > n) return -1;

        int[] lps = buildLps(pattern);
        int j = 0;
        for (int i = 0; i < n; i++) {
            while (j > 0 && text.charAt(i) != pattern.charAt(j)) {
                j = lps[j - 1];
            }
            if (text.charAt(i) == pattern.charAt(j)) j++;
            if (j == m) return i - m + 1;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>

std::vector<int> buildLps(const std::string& pattern) {
    int m = static_cast<int>(pattern.size());
    std::vector<int> lps(m, 0);
    int j = 0;
    for (int i = 1; i < m; ++i) {
        while (j > 0 && pattern[i] != pattern[j]) {
            j = lps[j - 1];
        }
        if (pattern[i] == pattern[j]) ++j;
        lps[i] = j;
    }
    return lps;
}

int kmpIndexOf(const std::string& text, const std::string& pattern) {
    int n = static_cast<int>(text.size()), m = static_cast<int>(pattern.size());
    if (m == 0) return 0;
    if (m > n) return -1;

    auto lps = buildLps(pattern);
    int j = 0;
    for (int i = 0; i < n; ++i) {
        while (j > 0 && text[i] != pattern[j]) {
            j = lps[j - 1];
        }
        if (text[i] == pattern[j]) ++j;
        if (j == m) return i - m + 1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package kmp

func BuildLPS(pattern string) []int {
	m := len(pattern)
	lps := make([]int, m)
	j := 0
	for i := 1; i < m; i++ {
		for j > 0 && pattern[i] != pattern[j] {
			j = lps[j-1]
		}
		if pattern[i] == pattern[j] {
			j++
		}
		lps[i] = j
	}
	return lps
}

func IndexOf(text, pattern string) int {
	n, m := len(text), len(pattern)
	if m == 0 {
		return 0
	}
	if m > n {
		return -1
	}
	lps := BuildLPS(pattern)
	j := 0
	for i := 0; i < n; i++ {
		for j > 0 && text[i] != pattern[j] {
			j = lps[j-1]
		}
		if text[i] == pattern[j] {
			j++
		}
		if j == m {
			return i - m + 1
		}
	}
	return -1
}
```

</details>


### 2. Find All Overlapping Matches and Smallest Period

After recording a full match (`j === m`), jumping `j = lps[j - 1]` seamlessly discovers overlapping occurrences (such as `"aa"` inside `"aaaa"` at `[0, 1, 2]`). The same table also reveals a string's minimal repeating period in $O(n)$.

#### 💻 Extended KMP (All Overlapping Matches + Smallest Period)

<details open>
<summary><b>Python</b></summary>

```python
def build_lps(pattern: str) -> list[int]:
    lps = [0] * len(pattern)
    j = 0
    for i in range(1, len(pattern)):
        while j > 0 and pattern[i] != pattern[j]:
            j = lps[j - 1]
        if pattern[i] == pattern[j]:
            j += 1
        lps[i] = j
    return lps


def kmp_find_all(text: str, pattern: str) -> list[int]:
    if not pattern or len(pattern) > len(text):
        return []
    lps = build_lps(pattern)
    hits: list[int] = []
    j = 0
    for i, ch in enumerate(text):
        while j > 0 and ch != pattern[j]:
            j = lps[j - 1]
        if ch == pattern[j]:
            j += 1
        if j == len(pattern):
            hits.append(i - len(pattern) + 1)
            j = lps[j - 1]
    return hits


def smallest_repeating_unit(s: str) -> str | None:
    n = len(s)
    if n <= 1:
        return None
    lps = build_lps(s)
    longest = lps[-1]
    period = n - longest
    return s[:period] if longest > 0 and n % period == 0 else None


if __name__ == "__main__":
    assert kmp_find_all("aaaa", "aa") == [0, 1, 2]
    assert smallest_repeating_unit("ababab") == "ab"
    assert smallest_repeating_unit("ababa") is None
    print("✅ Python extended KMP verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function buildLps(pattern) {
  const lps = new Array(pattern.length).fill(0);
  for (let i = 1, j = 0; i < pattern.length; i++) {
    while (j > 0 && pattern[i] !== pattern[j]) j = lps[j - 1];
    if (pattern[i] === pattern[j]) j++;
    lps[i] = j;
  }
  return lps;
}

// 查找主串中所有匹配起点（支持重叠匹配）
function kmpFindAll(text, pattern) {
  const res = [];
  if (pattern.length === 0 || pattern.length > text.length) return res;
  const lps = buildLps(pattern);
  for (let i = 0, j = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) j = lps[j - 1];
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) {
      res.push(i - pattern.length + 1);
      // 关键：回退到最长相等真前后缀，避免遗漏重叠匹配
      j = lps[j - 1];
    }
  }
  return res;
}

// 返回最小循环节子串；若字符串非周期重复则返回 null
function smallestRepeatingUnit(s) {
  const n = s.length;
  if (n <= 1) return null;
  const lps = buildLps(s);
  const longest = lps[n - 1];
  const period = n - longest;
  if (longest > 0 && n % period === 0) {
    return s.slice(0, period);
  }
  return null;
}

// 运行演示与自测
const overlap = kmpFindAll("aaaa", "aa");
const allHits = kmpFindAll("ababaababa", "aba");
const unit1 = smallestRepeatingUnit("ababab");
const unit2 = smallestRepeatingUnit("ababa");
console.log("重叠匹配 aaaa 查 aa:", JSON.stringify(overlap));
console.log("全量匹配 ababaababa 查 aba:", JSON.stringify(allHits));
console.log("ababab 最小循环节:", unit1, "| ababa:", unit2);
const ok =
  JSON.stringify(overlap) === "[0,1,2]" &&
  JSON.stringify(allHits) === "[0,2,5,7]" &&
  unit1 === "ab" &&
  unit2 === null;
console.log(ok ? "✅ 全量重叠匹配与最小循环节测试通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function buildLps(pattern: string): number[] {
  const lps = new Array<number>(pattern.length).fill(0);
  for (let i = 1, j = 0; i < pattern.length; i++) {
    while (j > 0 && pattern[i] !== pattern[j]) j = lps[j - 1];
    if (pattern[i] === pattern[j]) j++;
    lps[i] = j;
  }
  return lps;
}

export function kmpFindAll(text: string, pattern: string): number[] {
  const res: number[] = [];
  if (!pattern.length || pattern.length > text.length) return res;
  const lps = buildLps(pattern);
  for (let i = 0, j = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) j = lps[j - 1];
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) {
      res.push(i - pattern.length + 1);
      j = lps[j - 1];
    }
  }
  return res;
}

export function smallestRepeatingUnit(s: string): string | null {
  const n = s.length;
  if (n <= 1) return null;
  const lps = buildLps(s);
  const longest = lps[n - 1];
  const period = n - longest;
  return longest > 0 && n % period === 0 ? s.slice(0, period) : null;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KMPExtended {
    public static int[] buildLps(String p) {
        int[] lps = new int[p.length()];
        for (int i = 1, j = 0; i < p.length(); i++) {
            while (j > 0 && p.charAt(i) != p.charAt(j)) j = lps[j - 1];
            if (p.charAt(i) == p.charAt(j)) j++;
            lps[i] = j;
        }
        return lps;
    }

    public static List<Integer> findAll(String text, String pattern) {
        List<Integer> res = new ArrayList<>();
        if (pattern.isEmpty() || pattern.length() > text.length()) return res;
        int[] lps = buildLps(pattern);
        for (int i = 0, j = 0; i < text.length(); i++) {
            while (j > 0 && text.charAt(i) != pattern.charAt(j)) j = lps[j - 1];
            if (text.charAt(i) == pattern.charAt(j)) j++;
            if (j == pattern.length()) {
                res.add(i - pattern.length() + 1);
                j = lps[j - 1];
            }
        }
        return res;
    }

    public static String smallestPeriod(String s) {
        int n = s.length();
        if (n <= 1) return null;
        int[] lps = buildLps(s);
        int longest = lps[n - 1], period = n - longest;
        return (longest > 0 && n % period == 0) ? s.substring(0, period) : null;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <optional>
#include <string>
#include <vector>

std::vector<int> buildLps(const std::string& p) {
    std::vector<int> lps(p.size(), 0);
    for (size_t i = 1, j = 0; i < p.size(); ++i) {
        while (j > 0 && p[i] != p[j]) j = lps[j - 1];
        if (p[i] == p[j]) ++j;
        lps[i] = static_cast<int>(j);
    }
    return lps;
}

std::vector<int> kmpFindAll(const std::string& text, const std::string& pattern) {
    std::vector<int> hits;
    if (pattern.empty() || pattern.size() > text.size()) return hits;
    auto lps = buildLps(pattern);
    for (size_t i = 0, j = 0; i < text.size(); ++i) {
        while (j > 0 && text[i] != pattern[j]) j = lps[j - 1];
        if (text[i] == pattern[j]) ++j;
        if (j == pattern.size()) {
            hits.push_back(static_cast<int>(i - pattern.size() + 1));
            j = lps[j - 1];
        }
    }
    return hits;
}

std::optional<std::string> smallestPeriod(const std::string& s) {
    int n = static_cast<int>(s.size());
    if (n <= 1) return std::nullopt;
    auto lps = buildLps(s);
    int longest = lps[n - 1], period = n - longest;
    if (longest > 0 && n % period == 0) return s.substr(0, period);
    return std::nullopt;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package kmp

func FindAll(text, pattern string) []int {
	if len(pattern) == 0 || len(pattern) > len(text) {
		return nil
	}
	lps := BuildLPS(pattern)
	var hits []int
	j := 0
	for i := 0; i < len(text); i++ {
		for j > 0 && text[i] != pattern[j] {
			j = lps[j-1]
		}
		if text[i] == pattern[j] {
			j++
		}
		if j == len(pattern) {
			hits = append(hits, i-len(pattern)+1)
			j = lps[j-1]
		}
	}
	return hits
}

func SmallestPeriod(s string) (string, bool) {
	n := len(s)
	if n <= 1 {
		return "", false
	}
	lps := BuildLPS(s)
	longest := lps[n-1]
	period := n - longest
	if longest > 0 && n%period == 0 {
		return s[:period], true
	}
	return "", false
}
```

</details>


## Common KMP Variants and Extensions

Three direct descendants show up frequently in advanced systems and contests: the **Z-Algorithm** (computing longest common prefix with the full string at every index), the **Aho-Corasick Automaton** (multi-pattern KMP over a [Trie](https://algo.codefather.cn/en/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), and the **KMP Prefix Automaton** (precomputing `aut[j][c]` for $O(1)$ transitions inside string DP).

## What to Learn Next

1. Compare KMP against numeric fingerprinting in [Rabin-Karp Rolling Hash](https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [KMP vs. Rabin-Karp](https://algo.codefather.cn/en/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Learn sublinear text search in [Boyer-Moore Search](https://algo.codefather.cn/en/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and linear palindromes in [Manacher's Algorithm](https://algo.codefather.cn/en/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice string indexing on [Find All Anagrams in a String](https://algo.codefather.cn/en/problems/438-find-all-anagrams-in-a-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Implement Trie](https://algo.codefather.cn/en/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), plus the curated LeetCode KMP classics below.

## Curated LeetCode Practice

- [#28 Find the Index of the First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) (Easy)
- [#459 Repeated Substring Pattern](https://leetcode.com/problems/repeated-substring-pattern/) (Easy)
- [#214 Shortest Palindrome](https://leetcode.com/problems/shortest-palindrome/) (Hard)
- [#1392 Longest Happy Prefix](https://leetcode.com/problems/longest-happy-prefix/) (Hard)

## Frequently Asked Questions

**Q: Why don't most language standard libraries use KMP by default for String.indexOf?**

KMP requires O(m) extra memory and upfront table construction. On everyday natural text with large alphabets, mismatches happen within 1-2 chars, so Two-Way or Horspool beats KMP in constant factor and uses O(1) space. KMP shines when worst-case guarantees, tiny alphabets, or streaming inputs matter.

**Q: Are the next array, prefix function (pi), and LPS array the same thing?**

They express the exact same concept. LPS and the prefix function pi are identical (storing the longest proper prefix-suffix length of pattern[0..k]), whereas some older textbooks shift the array right by 1 with -1 at index 0. Using direct LPS lengths is cleaner and far less bug-prone.

**Q: How should KMP handle an empty pattern or a pattern longer than the text?**

Following standard library conventions (and LC 28), return 0 immediately for an empty pattern, and return -1 (or an empty list) immediately if pattern.length > text.length before allocating the LPS array.

**Q: How does KMP relate to the Aho-Corasick algorithm?**

Aho-Corasick is essentially multi-pattern KMP on a Trie. Where KMP computes fallback indices along one linear pattern chain, Aho-Corasick computes BFS failure links across a shared prefix tree to match thousands of patterns in one linear sweep.

**Q: How can I reliably write KMP from memory in a coding interview?**

Memorize just two ideas instead of indices: buildLps matches pattern against itself (i starts at 1, j at 0), and both loops share the exact same fallback pattern: while (j > 0 && mismatch) j = lps[j - 1]; if (match) j++. Swap pattern[i] for text[i] in the second loop and check j === m.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
