# Boyer-Moore Search (Boyer-Moore 算法)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Boyer-Moore is one of the fastest practical string-search algorithms used in text editors and CLI search tools. Instead of matching left-to-right, it aligns the pattern and scans backward from the rightmost character, using two precomputed tables—the Bad Character rule and the Good Suffix rule—to leap past huge stretches of text whenever a mismatch occurs.

On realistic large alphabets like ASCII source code or natural prose, many text characters are never even inspected, yielding sublinear O(n / m) average speed where longer patterns actually run faster. Preprocessing and space take O(k + m), and pairing Good Suffix with Galil's rule bounds worst-case time to linear O(n + m).

Tools such as GNU grep, code-editor Ctrl+F search, and Go's standard library long-pattern finder rely on Boyer-Moore and its streamlined Horspool variant.

The #1 intuition to grasp first is why scanning right-to-left unlocks giant leaps: if the rightmost aligned text character does not appear anywhere in the pattern, you can skip all m positions at once without reading a single character in between.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| String Algorithms | `O(n / m) ~ O(nm)` | `O(k + m)` | `O(n / m) ~ O(nm)` |

![Boyer-Moore Search Whiteboard Diagram](../../../../assets/whiteboard/boyerMoore-en.jpg)

## Why Matching Right-to-Left Runs Faster

When you press `Ctrl+F` in a code editor to search a 100,000-line log for `ABCBAB` (length `6`), intuition says to check left-to-right. **Boyer-Moore** flips that habit upside down: align the pattern and check the **rightmost** character (index `5`) first.

Suppose the aligned slice is `QWERTY`. Comparing index `5` sees `Y != B`. Because `Y` does not occur anywhere inside `ABCBAB`, no alignment overlapping index `5` can ever match. The pattern leaps straight across **6 slots** to index `6` in a single move!

**One single comparison skipped Q, W, E, R, and T without ever reading them.**

Introduced by Boyer and Moore in 1977, this sublinear trick means longer patterns yield larger jumps—delivering $O(n / m)$ average runtime on realistic large alphabets.

## The Two Jump Rules Working Together

### 1. Bad Character Rule

Scanning right-to-left, the first mismatching text character `c = text[s + j]` is the **bad character**. Using a precomputed rightmost-occurrence table `lastOcc[c]` (`-1` if absent), align `lastOcc[c]` with `c`:

![Bad-Character rule cases: full-length skip on absent char vs. rightmost alignment via j - lastOcc(c)](../../../../assets/whiteboard/boyerMoore-bad-char-en.jpg)

$$\text{badShift} = j - \text{lastOcc}[c]$$

If `c` is absent, the shift reaches `j + 1` (up to full pattern length `m`). Its catch is simple: whenever `lastOcc[c] > j`, `badShift` becomes **negative**—we can never slide backward, so a second rule steps in.

### 2. Good Suffix Rule

If suffix `u = pattern[j + 1 .. m - 1]` already matched before mismatching at `j`, the **Good Suffix** table `gsShift[j]` handles three exhaustive cases:
1. Another copy of `u` occurs earlier in `pattern` (preceded by a different character) → align the rightmost such copy with `u`.
2. No full earlier copy exists, yet a longest suffix of `u` matches a **prefix** of `pattern` → align that prefix.
3. Neither exists → jump the entire pattern length `m`.

On every mismatch, Boyer-Moore takes `Math.max(badShift, gsShift[j])`, letting the stronger rule drive the jump.

## Step-by-Step Trace Showing Both Rules in Action

Trace searching `pattern = "ABCBAB"` ($m = 6$) inside `text = "QWERTYXBABABCBAB"` ($n = 16$). Precomputed tables: `lastOcc = { A: 4, B: 5, C: 2 }` and `gsShift = [4, 4, 4, 4, 2, 1]`.

![Round 2 Good-Suffix rescue: when bad char 'A' yields -2, matched suffix 'BAB' aligns prefix 'AB' for a +4 jump](../../../../assets/whiteboard/boyerMoore-good-suffix-en.jpg)

| Round | Offset `s` | Aligned Slice | Right-to-Left Comparisons | Bad Char Shift | Good Suffix Shift | Chosen Shift |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `0` | `QWERTY` | `j = 5`: `Y != B` (1 check) | `5 - (-1) = 6` | `gsShift[5] = 1` | Jump `6` -> `s = 6` |
| 2 | `6` | `XBABAB` | `j = 5, 4, 3` match `BAB`, `j = 2`: `A != C` | `2 - 4 = -2` (invalid) | Suffix `BAB` aligns prefix `AB`: `gsShift[2] = 4` | Jump `4` -> `s = 10` |
| 3 | `10` | `ABCBAB` | `j = 5..0` all 6 match | — | — | Found at index `10` |

Across 16 characters, only `1 + 4 + 6 = 11` comparisons ran in total!

| Dimension | Performance | Reason |
| --- | --- | --- |
| Best / Typical Time | $O(n / m)$ sublinear | Large alphabets let jumps skip unread text |
| Worst-Case Time | $O(n + m)$ (with Galil) or $O(nm)$ (bad-char only) | Full Good Suffix + Galil avoids re-checking matched segments |
| Preprocessing | $O(k + m)$ | Alphabet size $k$ plus pattern length $m$ |
| Extra Space | $O(k + m)$ | Stores `lastOcc` and `gsShift` tables |

## Where Boyer-Moore Powers Real-World Engineering

**GNU grep, ripgrep, and code editors** rely on Boyer-Moore heuristics (often paired with SIMD) to scan multi-hundred-megabyte logs at sublinear speeds.

**Language standard libraries** such as Go's `strings` package ship an internal Boyer-Moore `stringFinder` to accelerate repeated searches with longer patterns.

**Malware signature engines and binary protocol scanners** gain huge speedups because longer signatures translate directly into wider skips.

**Static documentation indexers** use lightweight Horspool variants for fast offline keyword replacement across thousands of files.

## Boyer-Moore, Horspool, and KMP Compared

For in-memory natural text or source code with large alphabets, Boyer-Moore (or its 15-line **Boyer-Moore-Horspool** simplification that drops the Good Suffix table) typically wins real-world benchmarks. Switch to [KMP](https://algo.codefather.cn/en/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when handling non-rewindable streams or tiny binary/DNA alphabets requiring ironclad worst-case bounds, or to [Rabin-Karp](https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for equal-length multi-pattern search.

## Build Horspool First, Then Upgrade to Full Bad-Char + Good-Suffix

### 1. Compact Boyer-Moore-Horspool (Bad Character)

Horspool always indexes the shift table by the rightmost window character `text[s + m - 1]` (built strictly over `pattern[0..m-2]`), guaranteeing every shift is at least `1` without negative-shift surprises.

#### 💻 Boyer-Moore-Horspool (Compact Bad-Character Search)

<details open>
<summary><b>Python</b></summary>

```python
def bm_horspool_search(text: str, pattern: str) -> int:
    n, m = len(text), len(pattern)
    if m == 0:
        return 0
    if m > n:
        return -1

    shift = {pattern[i]: m - 1 - i for i in range(m - 1)}
    s = 0
    while s <= n - m:
        j = m - 1
        while j >= 0 and text[s + j] == pattern[j]:
            j -= 1
        if j < 0:
            return s
        s += shift.get(text[s + m - 1], m)
    return -1


if __name__ == "__main__":
    assert bm_horspool_search("QWERTYXBABABCBAB", "ABCBAB") == 10
    assert bm_horspool_search("CODEFATHER_FAST_TEXT_SEARCH", "SEARCH") == 21
    assert bm_horspool_search("HELLO_WORLD", "RUST") == -1
    print("✅ Python Boyer-Moore-Horspool verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// Boyer-Moore-Horspool：只用坏字符位移表实现极速右向左跳跃搜索
function bmHorspoolSearch(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return { index: 0, comparisons: 0 };
  if (m > n) return { index: -1, comparisons: 0 };

  // 只统计前 m - 1 个字符到末尾的距离，保证最小跳步 >= 1
  const shift = new Map();
  for (let i = 0; i < m - 1; i++) {
    shift.set(pattern[i], m - 1 - i);
  }

  let s = 0;
  let comparisons = 0;
  while (s <= n - m) {
    let j = m - 1;
    while (j >= 0) {
      comparisons++;
      if (text[s + j] !== pattern[j]) break;
      j--;
    }
    if (j < 0) return { index: s, comparisons };
    // 按当前窗口最右端主串字符查表跳跃
    const step = shift.get(text[s + m - 1]) ?? m;
    s += step;
  }
  return { index: -1, comparisons };
}

// 运行演示与自测
const r1 = bmHorspoolSearch("QWERTYXBABABCBAB", "ABCBAB");
const r2 = bmHorspoolSearch("CODEFATHER_FAST_TEXT_SEARCH", "SEARCH");
const r3 = bmHorspoolSearch("HELLO_WORLD", "RUST");
console.log("搜索 ABCBAB ->", JSON.stringify(r1));
console.log("搜索 SEARCH ->", JSON.stringify(r2), "(主串长 27，仅比较", r2.comparisons, "次！)");
const ok = r1.index === 10 && r2.index === 21 && r3.index === -1 && r2.comparisons < 27;
console.log(ok ? "✅ Boyer-Moore-Horspool 运行通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface HorspoolResult {
  index: number;
  comparisons: number;
}

export function bmHorspoolSearch(text: string, pattern: string): HorspoolResult {
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return { index: 0, comparisons: 0 };
  if (m > n) return { index: -1, comparisons: 0 };

  const shift = new Map<string, number>();
  for (let i = 0; i < m - 1; i++) {
    shift.set(pattern[i], m - 1 - i);
  }

  let s = 0;
  let comparisons = 0;
  while (s <= n - m) {
    let j = m - 1;
    while (j >= 0) {
      comparisons++;
      if (text[s + j] !== pattern[j]) break;
      j--;
    }
    if (j < 0) return { index: s, comparisons };
    s += shift.get(text[s + m - 1]) ?? m;
  }
  return { index: -1, comparisons };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BoyerMooreHorspool {
    public static int search(String text, String pattern) {
        int n = text.length(), m = pattern.length();
        if (m == 0) return 0;
        if (m > n) return -1;

        Map<Character, Integer> shift = new HashMap<>();
        for (int i = 0; i < m - 1; i++) {
            shift.put(pattern.charAt(i), m - 1 - i);
        }

        int s = 0;
        while (s <= n - m) {
            int j = m - 1;
            while (j >= 0 && text.charAt(s + j) == pattern.charAt(j)) j--;
            if (j < 0) return s;
            s += shift.getOrDefault(text.charAt(s + m - 1), m);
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
#include <unordered_map>

int bmHorspoolSearch(const std::string& text, const std::string& pattern) {
    int n = static_cast<int>(text.size()), m = static_cast<int>(pattern.size());
    if (m == 0) return 0;
    if (m > n) return -1;

    std::unordered_map<char, int> shift;
    for (int i = 0; i < m - 1; ++i) {
        shift[pattern[i]] = m - 1 - i;
    }

    int s = 0;
    while (s <= n - m) {
        int j = m - 1;
        while (j >= 0 && text[s + j] == pattern[j]) --j;
        if (j < 0) return s;
        auto it = shift.find(text[s + m - 1]);
        s += (it != shift.end()) ? it->second : m;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package boyermoore

func HorspoolSearch(text, pattern string) int {
	n, m := len(text), len(pattern)
	if m == 0 {
		return 0
	}
	if m > n {
		return -1
	}
	var shift [256]int
	for i := range shift {
		shift[i] = m
	}
	for i := 0; i < m-1; i++ {
		shift[pattern[i]] = m - 1 - i
	}

	for s := 0; s <= n-m; {
		j := m - 1
		for j >= 0 && text[s+j] == pattern[j] {
			j--
		}
		if j < 0 {
			return s
		}
		s += shift[text[s+m-1]]
	}
	return -1
}
```

</details>


### 2. Full Boyer-Moore With $O(m)$ Good Suffix Table

Now add the linear-time `suff` and `gsShift` preprocessing to handle all three Good Suffix branches cleanly and find all overlapping occurrences.

#### 💻 Full Boyer-Moore (Bad Character + O(m) Good Suffix)

<details open>
<summary><b>Python</b></summary>

```python
def _build_suffix_lengths(pattern: str) -> list[int]:
    m = len(pattern)
    suff = [0] * m
    suff[m - 1] = m
    g = m - 1
    f = 0
    for i in range(m - 2, -1, -1):
        if i > g and suff[i + m - 1 - f] < i - g:
            suff[i] = suff[i + m - 1 - f]
        else:
            if i < g:
                g = i
            f = i
            while g >= 0 and pattern[g] == pattern[g + m - 1 - f]:
                g -= 1
            suff[i] = f - g
    return suff


def build_good_suffix(pattern: str) -> list[int]:
    m = len(pattern)
    suff = _build_suffix_lengths(pattern)
    gs = [m] * m
    j = 0
    for i in range(m - 1, -1, -1):
        if suff[i] == i + 1:
            while j < m - 1 - i:
                if gs[j] == m:
                    gs[j] = m - 1 - i
                j += 1
    for i in range(m - 1):
        gs[m - 1 - suff[i]] = m - 1 - i
    return gs


def boyer_moore_find_all(text: str, pattern: str) -> list[int]:
    n, m = len(text), len(pattern)
    if m == 0:
        return [0]
    if m > n:
        return []
    last_occ = {ch: i for i, ch in enumerate(pattern)}
    gs = build_good_suffix(pattern)
    hits: list[int] = []
    s = 0
    while s <= n - m:
        j = m - 1
        while j >= 0 and text[s + j] == pattern[j]:
            j -= 1
        if j < 0:
            hits.append(s)
            s += gs[0]
        else:
            bad_shift = j - last_occ.get(text[s + j], -1)
            s += max(bad_shift, gs[j])
    return hits


if __name__ == "__main__":
    assert build_good_suffix("ABCBAB") == [4, 4, 4, 4, 2, 1]
    assert boyer_moore_find_all("QWERTYXBABABCBAB", "ABCBAB") == [10]
    assert boyer_moore_find_all("ABCBABCBAB", "ABCBAB") == [0, 4]
    print("✅ Python full Boyer-Moore verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// O(m) 计算后缀匹配长度数组 suff[i]：pattern[0..i] 与 pattern 的最长公共后缀长度
function buildSuffixLengths(pattern) {
  const m = pattern.length;
  const suff = new Array(m).fill(0);
  suff[m - 1] = m;
  let g = m - 1;
  let f = 0;
  for (let i = m - 2; i >= 0; i--) {
    if (i > g && suff[i + m - 1 - f] < i - g) {
      suff[i] = suff[i + m - 1 - f];
    } else {
      if (i < g) g = i;
      f = i;
      while (g >= 0 && pattern[g] === pattern[g + m - 1 - f]) g--;
      suff[i] = f - g;
    }
  }
  return suff;
}

// O(m) 构建好后缀跳跃表 gsShift
function buildGoodSuffix(pattern) {
  const m = pattern.length;
  const suff = buildSuffixLengths(pattern);
  const gsShift = new Array(m).fill(m);

  // 分支 2：好后缀的某段后缀匹配模式串前缀
  let j = 0;
  for (let i = m - 1; i >= 0; i--) {
    if (suff[i] === i + 1) {
      for (; j < m - 1 - i; j++) {
        if (gsShift[j] === m) gsShift[j] = m - 1 - i;
      }
    }
  }
  // 分支 1：模式串内部存在完整好后缀副本（且前驱字符不同）
  for (let i = 0; i <= m - 2; i++) {
    gsShift[m - 1 - suff[i]] = m - 1 - i;
  }
  return gsShift;
}

// 完整 Boyer-Moore 查找全部匹配位置（支持重叠）
function boyerMooreFindAll(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return [0];
  if (m > n) return [];

  const lastOcc = new Map();
  for (let i = 0; i < m; i++) lastOcc.set(pattern[i], i);
  const gsShift = buildGoodSuffix(pattern);

  const hits = [];
  let s = 0;
  while (s <= n - m) {
    let j = m - 1;
    while (j >= 0 && text[s + j] === pattern[j]) j--;
    if (j < 0) {
      hits.push(s);
      s += gsShift[0];
    } else {
      const last = lastOcc.has(text[s + j]) ? lastOcc.get(text[s + j]) : -1;
      const badShift = j - last;
      s += Math.max(badShift, gsShift[j]);
    }
  }
  return hits;
}

// 运行演示与自测
const gs = buildGoodSuffix("ABCBAB");
const h1 = boyerMooreFindAll("QWERTYXBABABCBAB", "ABCBAB");
const h2 = boyerMooreFindAll("ABCBABCBAB", "ABCBAB");
const h3 = boyerMooreFindAll("aaaaaaaa", "aaaa");
console.log("gsShift(ABCBAB):", JSON.stringify(gs));
console.log("正文手算命中:", JSON.stringify(h1), "| 重叠命中:", JSON.stringify(h2));
const ok =
  JSON.stringify(gs) === "[4,4,4,4,2,1]" &&
  JSON.stringify(h1) === "[10]" &&
  JSON.stringify(h2) === "[0,4]" &&
  JSON.stringify(h3) === "[0,1,2,3,4]";
console.log(ok ? "✅ 完整 Boyer-Moore 双规则运行通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function buildSuffixLengths(pattern: string): number[] {
  const m = pattern.length;
  const suff = new Array<number>(m).fill(0);
  suff[m - 1] = m;
  let g = m - 1;
  let f = 0;
  for (let i = m - 2; i >= 0; i--) {
    if (i > g && suff[i + m - 1 - f] < i - g) {
      suff[i] = suff[i + m - 1 - f];
    } else {
      if (i < g) g = i;
      f = i;
      while (g >= 0 && pattern[g] === pattern[g + m - 1 - f]) g--;
      suff[i] = f - g;
    }
  }
  return suff;
}

export function buildGoodSuffix(pattern: string): number[] {
  const m = pattern.length;
  const suff = buildSuffixLengths(pattern);
  const gsShift = new Array<number>(m).fill(m);

  let j = 0;
  for (let i = m - 1; i >= 0; i--) {
    if (suff[i] === i + 1) {
      for (; j < m - 1 - i; j++) {
        if (gsShift[j] === m) gsShift[j] = m - 1 - i;
      }
    }
  }
  for (let i = 0; i <= m - 2; i++) {
    gsShift[m - 1 - suff[i]] = m - 1 - i;
  }
  return gsShift;
}

export function boyerMooreFindAll(text: string, pattern: string): number[] {
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return [0];
  if (m > n) return [];

  const lastOcc = new Map<string, number>();
  for (let i = 0; i < m; i++) lastOcc.set(pattern[i], i);
  const gsShift = buildGoodSuffix(pattern);

  const hits: number[] = [];
  let s = 0;
  while (s <= n - m) {
    let j = m - 1;
    while (j >= 0 && text[s + j] === pattern[j]) j--;
    if (j < 0) {
      hits.push(s);
      s += gsShift[0];
    } else {
      const badShift = j - (lastOcc.get(text[s + j]) ?? -1);
      s += Math.max(badShift, gsShift[j]);
    }
  }
  return hits;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BoyerMooreFull {
    private static int[] buildGoodSuffix(String p) {
        int m = p.length();
        int[] suff = new int[m];
        suff[m - 1] = m;
        int g = m - 1, f = 0;
        for (int i = m - 2; i >= 0; i--) {
            if (i > g && suff[i + m - 1 - f] < i - g) {
                suff[i] = suff[i + m - 1 - f];
            } else {
                if (i < g) g = i;
                f = i;
                while (g >= 0 && p.charAt(g) == p.charAt(g + m - 1 - f)) g--;
                suff[i] = f - g;
            }
        }
        int[] gs = new int[m];
        Arrays.fill(gs, m);
        int j = 0;
        for (int i = m - 1; i >= 0; i--) {
            if (suff[i] == i + 1) {
                for (; j < m - 1 - i; j++) {
                    if (gs[j] == m) gs[j] = m - 1 - i;
                }
            }
        }
        for (int i = 0; i <= m - 2; i++) gs[m - 1 - suff[i]] = m - 1 - i;
        return gs;
    }

    public static List<Integer> findAll(String text, String pattern) {
        List<Integer> hits = new ArrayList<>();
        int n = text.length(), m = pattern.length();
        if (m == 0) { hits.add(0); return hits; }
        if (m > n) return hits;

        Map<Character, Integer> lastOcc = new HashMap<>();
        for (int i = 0; i < m; i++) lastOcc.put(pattern.charAt(i), i);
        int[] gs = buildGoodSuffix(pattern);

        int s = 0;
        while (s <= n - m) {
            int j = m - 1;
            while (j >= 0 && text.charAt(s + j) == pattern.charAt(j)) j--;
            if (j < 0) {
                hits.add(s);
                s += gs[0];
            } else {
                int badShift = j - lastOcc.getOrDefault(text.charAt(s + j), -1);
                s += Math.max(badShift, gs[j]);
            }
        }
        return hits;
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
#include <vector>

std::vector<int> buildGoodSuffix(const std::string& p) {
    int m = static_cast<int>(p.size());
    std::vector<int> suff(m, 0);
    suff[m - 1] = m;
    int g = m - 1, f = 0;
    for (int i = m - 2; i >= 0; --i) {
        if (i > g && suff[i + m - 1 - f] < i - g) {
            suff[i] = suff[i + m - 1 - f];
        } else {
            if (i < g) g = i;
            f = i;
            while (g >= 0 && p[g] == p[g + m - 1 - f]) --g;
            suff[i] = f - g;
        }
    }
    std::vector<int> gs(m, m);
    int j = 0;
    for (int i = m - 1; i >= 0; --i) {
        if (suff[i] == i + 1) {
            for (; j < m - 1 - i; ++j) {
                if (gs[j] == m) gs[j] = m - 1 - i;
            }
        }
    }
    for (int i = 0; i <= m - 2; ++i) gs[m - 1 - suff[i]] = m - 1 - i;
    return gs;
}

std::vector<int> boyerMooreFindAll(const std::string& text, const std::string& pattern) {
    int n = static_cast<int>(text.size()), m = static_cast<int>(pattern.size());
    if (m == 0) return {0};
    if (m > n) return {};
    std::unordered_map<char, int> lastOcc;
    for (int i = 0; i < m; ++i) lastOcc[pattern[i]] = i;
    auto gs = buildGoodSuffix(pattern);

    std::vector<int> hits;
    int s = 0;
    while (s <= n - m) {
        int j = m - 1;
        while (j >= 0 && text[s + j] == pattern[j]) --j;
        if (j < 0) {
            hits.push_back(s);
            s += gs[0];
        } else {
            auto it = lastOcc.find(text[s + j]);
            int badShift = j - (it != lastOcc.end() ? it->second : -1);
            s += std::max(badShift, gs[j]);
        }
    }
    return hits;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package boyermoore

func buildGoodSuffix(p string) []int {
	m := len(p)
	suff := make([]int, m)
	suff[m-1] = m
	g, f := m-1, 0
	for i := m - 2; i >= 0; i-- {
		if i > g && suff[i+m-1-f] < i-g {
			suff[i] = suff[i+m-1-f]
		} else {
			if i < g {
				g = i
			}
			f = i
			for g >= 0 && p[g] == p[g+m-1-f] {
				g--
			}
			suff[i] = f - g
		}
	}
	gs := make([]int, m)
	for i := range gs {
		gs[i] = m
	}
	j := 0
	for i := m - 1; i >= 0; i-- {
		if suff[i] == i+1 {
			for ; j < m-1-i; j++ {
				if gs[j] == m {
					gs[j] = m - 1 - i
				}
			}
		}
	}
	for i := 0; i <= m-2; i++ {
		gs[m-1-suff[i]] = m - 1 - i
	}
	return gs
}

func FindAll(text, pattern string) []int {
	n, m := len(text), len(pattern)
	if m == 0 {
		return []int{0}
	}
	if m > n {
		return nil
	}
	var lastOcc [256]int
	for i := range lastOcc {
		lastOcc[i] = -1
	}
	for i := 0; i < m; i++ {
		lastOcc[pattern[i]] = i
	}
	gs := buildGoodSuffix(pattern)

	var hits []int
	for s := 0; s <= n-m; {
		j := m - 1
		for j >= 0 && text[s+j] == pattern[j] {
			j--
		}
		if j < 0 {
			hits = append(hits, s)
			s += gs[0]
		} else {
			badShift := j - lastOcc[text[s+j]]
			if gs[j] > badShift {
				s += gs[j]
			} else {
				s += badShift
			}
		}
	}
	return hits
}
```

</details>


## Popular Boyer-Moore Variants

Three practical variants extend the same intuition: **Boyer-Moore-Horspool (BMH)** (ultra-lightweight bad-character table), **Sunday's Algorithm** (inspecting `text[s + m]` right past the window for skips up to `m + 1`), and **Galil's Rule** (remembering previously matched prefixes to guarantee strict $O(n + m)$ worst-case multi-match time).

## What to Learn Next

1. Revisit [KMP](https://algo.codefather.cn/en/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Rabin-Karp](https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [KMP vs. Rabin-Karp](https://algo.codefather.cn/en/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to lock in string-matcher selection criteria.
2. Conquer linear-time palindromes with [Manacher's Algorithm](https://algo.codefather.cn/en/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Review [Strings](https://algo.codefather.cn/en/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and practice [Longest Substring Without Repeating Characters](https://algo.codefather.cn/en/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) plus the LeetCode problems below.

## Curated LeetCode Practice

- [#28 Find the Index of the First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) (Easy)
- [#686 Repeated String Match](https://leetcode.com/problems/repeated-string-match/) (Medium)
- [#796 Rotate String](https://leetcode.com/problems/rotate-string/) (Easy)
- [#1408 String Matching in an Array](https://leetcode.com/problems/string-matching-in-an-array/) (Easy)

## Frequently Asked Questions

**Q: What does Boyer-Moore-Horspool simplify compared to full Boyer-Moore?**

BMH drops the entire Good Suffix table and always shifts based on the rightmost aligned text character using a table built from pattern[0..m-2]. Every shift is guaranteed >= 1, cutting code size drastically while keeping near-identical speed on natural text.

**Q: How does Sunday's algorithm differ from Boyer-Moore, and why is it popular?**

Sunday's algorithm inspects the character immediately AFTER the current window (text[s + m]) upon mismatch. If absent from the pattern, it leaps m + 1 slots—one further than Horspool—with even simpler code.

**Q: If Boyer-Moore is often faster in practice, why do coding interviews ask KMP more frequently?**

KMP's LPS table is short to write on a whiteboard and unlocks rich follow-ups like minimal periods, shortest palindromes, and Aho-Corasick. Full Boyer-Moore's Good Suffix preprocessing is verbose for short interviews, though its right-to-left skip intuition frequently comes up in systems discussions.

**Q: Does building Boyer-Moore's Good Suffix table require O(m^2) time?**

No—while a naive nested loop takes O(m^2), using a mirrored Z-box to compute the suffix-match array suff constructs the complete Good Suffix table in strict O(m) time, as shown in our second code lab.

**Q: Should Boyer-Moore operate on UTF-8 bytes or Unicode code points for Chinese text?**

Production engines (Go, Rust, ripgrep) run directly on raw UTF-8 byte slices. UTF-8 is self-synchronizing—a valid code point's byte sequence never falsely matches inside another—allowing a compact 256-entry lookup array across all human scripts and emojis.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
