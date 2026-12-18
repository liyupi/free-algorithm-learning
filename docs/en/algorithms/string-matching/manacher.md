# Manacher's Algorithm (Manacher 最长回文子串)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Manacher's Algorithm finds the longest palindromic substring—and the exact palindrome radius centered at every position—in strict O(n) linear time. It inserts # separators between characters to unify odd and even palindromes, then mirrors previously computed radii across the rightmost palindrome window [L, R] to avoid redundant expansions.

Whereas center expansion takes O(n²) time and interval DP consumes O(n²) time and space, Manacher achieves O(n) time and O(n) space even on 100,000-character all-repeating inputs.

Genomic palindrome site detection, symmetric signal mining, and high-frequency problems like Longest Palindromic Substring, Palindromic Substrings count, and O(1) arbitrary substring palindrome queries all build on Manacher's array.

Two pictures unlock the entire algorithm for beginners: inserting # turns every even palindrome into an odd one centered on #, and mirroring across center C via min(R - i, p[2C - i]) ensures the right boundary R advances monotonically at most O(n) times.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| String Algorithms | `O(n)` | `O(n)` | `O(n)` |

![Manacher's Algorithm Whiteboard Diagram](../../../../assets/whiteboard/manacher-en.jpg)

## Two Headaches With Naive Center Expansion

Solving [Longest Palindromic Substring](https://algo.codefather.cn/en/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) by expanding around every center is intuitive, yet two issues quickly surface.

First, **odd and even palindromes split into two code paths**: `aba` centers on a real character `b`, whereas `abba` centers on the empty gap between the two `b`s. Second, repetitive strings like `aaaaaaaaaa` or `babababab` force neighboring centers to re-verify overlapping mirrored regions from scratch, degrading runtime to $O(n^2)$.

Glenn Manacher's 1975 algorithm eliminates both issues in one sweep, reducing runtime to guaranteed $O(n)$.

## Trick 1 Insert Separators and Sentinels to Unify Odd & Even

Insert `#` around every character and place distinct sentinels `^` and `@` at the two ends:
- `abba` becomes `^#a#b#b#a#@` — centered at `#` (index `5`) with radius `p[5] = 4`.
- `aba` becomes `^#a#b#a#@` — centered at `b` (index `4`) with radius `p[4] = 3`.

![Inserting '#' and '^'/'@' sentinels turns both odd 'aba' and even 'abba' into single-center odd palindromes where p(i) equals true length](../../../../assets/whiteboard/manacher-hash-unify-en.jpg)

Three clean invariants follow immediately:
1. Every radius `p[i]` (excluding center `i`) equals the **exact length** of the original palindrome.
2. The original starting index is always `Math.floor((i - p[i] - 1) / 2)`.
3. Because `^` and `@` never match each other or any inner character, expansion stops cleanly with zero bounds checks.

## Trick 2 Mirror Radii Across the Rightmost Window for Strict $O(n)$

Maintain the rightmost palindrome boundary `R` reached so far and its center `C`. For any new index `i < R`, its mirror across `C` sits at `mirror = 2C - i`. By symmetry inside `[2C - R, R]`, we initialize:

![Two mirror cases inside (L, R): strictly contained (copy p(mirror)) vs. spilling past L (clamp to R - i before expanding)](../../../../assets/whiteboard/manacher-mirror-reuse-en.jpg)

$$p[i] = i < R \ ? \ \min(R - i,\ p[2C - i]) \ : \ 0$$

We clamp by `R - i` because symmetry is only guaranteed up to `R`. Then we expand outward past `i + p[i]`, updating `C` and `R` whenever `i + p[i] > R`.

**Why is total runtime strictly $O(n)$ despite the inner while loop?** Every successful character match inside the `while` loop pushes `R` strictly rightward by `1`. Since `R` never moves backward and stops at `2n + 2`, total expansion steps across the entire algorithm are bounded by $2n$.

## Step-by-Step Trace on babab

Transforming `"babab"` yields `"^#b#a#b#a#b#@"` (indices `0..12`):

| Index `i` | Char | Incoming `C, R` | Mirror `2C - i` | Initial `min(R-i, p[mirror])` | Extra Expansions | Final `p[i]` | Updated `C, R` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `2` | `b` | `0, 0` | Outside `R` | `0` | `1` | `1` (`b`) | `2, 3` |
| `4` | `a` | `2, 3` | Outside `R` | `0` | `3` | `3` (`bab`) | `4, 7` |
| `5` | `#` | `4, 7` | `3` (`p[3]=0`) | `min(2, 0) = 0` | `0` | `0` | `4, 7` |
| `6` | `b` | `4, 7` | `2` (`p[2]=1`) | `min(1, 1) = 1` | `4` (pushes `R`) | `5` (`babab`) | `6, 11` |
| `7` | `#` | `6, 11` | `5` (`p[5]=0`) | `min(4, 0) = 0` | `0` | `0` | `6, 11` |
| `8` | `a` | `6, 11` | `4` (`p[4]=3`) | `min(3, 3) = 3` | `0` | `3` (`bab`) | `6, 11` |
| `10` | `b` | `6, 11` | `2` (`p[2]=1`) | `min(1, 1) = 1` | `0` | `1` (`b`) | `6, 11` |

| Approach | Time | Space | Odd / Even Handling | Best Fit |
| --- | --- | --- | --- | --- |
| Interval DP | $O(n^2)$ | $O(n^2)$ | Unified | Small-input preprocessing for [Palindrome Partitioning](https://algo.codefather.cn/en/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) |
| Center Expansion | $O(n^2)$ | $O(1)$ | Two separate loops | Fast bug-free interview default when `n <= 2000` |
| Rolling Hash + Binary Search | $O(n \log n)$ | $O(n)$ | Separate or with `#` | Reuses string-hashing toolkit |
| Manacher | Strict $O(n)$ | $O(n)$ | Unified via `#` | Mandatory for `n >= 10^5` and optimal follow-ups |

## Where Manacher Powers Real-World Engineering

**Genomics palindrome detection** scans multi-million base-pair DNA sequences in linear time to locate restriction-enzyme recognition sites.

**Signal symmetry and compression analysis** spots mirrored waveform segments across long discretized telemetry streams without quadratic slowdowns.

**$O(1)$ arbitrary-range palindrome queries** precompute `p` in $O(n)$ memory (instead of $O(n^2)$ DP tables) and answer `isPalindrome(l, r)` via `p[l + r + 2] >= r - l + 1`.

**Linear palindrome counting** sums `Math.floor((p[i] + 1) / 2)` across all centers to count every palindromic substring in $O(n)$ (solving LC 647).

## Choosing Between Center Expansion, Manacher, and Interval DP

In a timed interview with `n <= 2000`, write clean $O(1)$-space [Two Pointers](https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) center expansion first, then proactively explain Manacher for linear scaling. Remember that Manacher handles **contiguous palindromic substrings** only—non-contiguous palindromic subsequences require [Interval DP](https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Longest-Palindrome Manacher, Then Upgrade to an O(1) Query Index

### 1. Sentinel Manacher for Longest Palindromic Substring

Run the JavaScript lab below to verify odd/even lengths, all-equal strings, and single-character edge cases.

#### 💻 Core Manacher (O(n) Longest Palindromic Substring)

<details open>
<summary><b>Python</b></summary>

```python
def longest_palindrome(s: str) -> str:
    if len(s) <= 1:
        return s

    t = "^#" + "#".join(s) + "#@"
    m = len(t)
    p = [0] * m
    center = right = 0
    best_center = best_radius = 0

    for i in range(1, m - 1):
        if i < right:
            p[i] = min(right - i, p[2 * center - i])
        while t[i + p[i] + 1] == t[i - p[i] - 1]:
            p[i] += 1
        if i + p[i] > right:
            center, right = i, i + p[i]
        if p[i] > best_radius:
            best_center, best_radius = i, p[i]

    start = (best_center - best_radius - 1) // 2
    return s[start : start + best_radius]


if __name__ == "__main__":
    assert longest_palindrome("babab") == "babab"
    assert longest_palindrome("xabbay") == "abba"
    assert longest_palindrome("cbbd") == "bb"
    print("✅ Python Manacher verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// O(n) 线性时间求最长回文子串（带 ^ 与 @ 哨兵免越界检查）
function longestPalindrome(s) {
  if (s.length <= 1) return s;

  // 改造为 ^#c0#c1#...#@
  const t = "^#" + s.split("").join("#") + "#@";
  const m = t.length;
  const p = new Array(m).fill(0);

  let center = 0; // 当前覆盖最右边界的回文中心 C
  let right = 0;  // 当前最右边界 R
  let bestCenter = 0;
  let bestRadius = 0;

  for (let i = 1; i < m - 1; i++) {
    if (i < right) {
      const mirror = 2 * center - i;
      p[i] = Math.min(right - i, p[mirror]);
    }
    // 从保底半径之外继续尝试外扩
    while (t[i + p[i] + 1] === t[i - p[i] - 1]) {
      p[i]++;
    }
    // 突破旧右边界则刷新 (C, R)
    if (i + p[i] > right) {
      center = i;
      right = i + p[i];
    }
    if (p[i] > bestRadius) {
      bestRadius = p[i];
      bestCenter = i;
    }
  }

  const start = Math.floor((bestCenter - bestRadius - 1) / 2);
  return s.slice(start, start + bestRadius);
}

// 运行演示与自测
const r1 = longestPalindrome("babab");
const r2 = longestPalindrome("xabbay");
const r3 = longestPalindrome("cbbd");
const r4 = longestPalindrome("a");
console.log("babab ->", r1, "| xabbay ->", r2, "| cbbd ->", r3);
const ok = r1 === "babab" && r2 === "abba" && r3 === "bb" && r4 === "a";
console.log(ok ? "✅ 经典 Manacher 最长回文子串通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function longestPalindrome(s: string): string {
  if (s.length <= 1) return s;

  const t = "^#" + s.split("").join("#") + "#@";
  const m = t.length;
  const p = new Array<number>(m).fill(0);

  let center = 0;
  let right = 0;
  let bestCenter = 0;
  let bestRadius = 0;

  for (let i = 1; i < m - 1; i++) {
    if (i < right) {
      p[i] = Math.min(right - i, p[2 * center - i]);
    }
    while (t[i + p[i] + 1] === t[i - p[i] - 1]) {
      p[i]++;
    }
    if (i + p[i] > right) {
      center = i;
      right = i + p[i];
    }
    if (p[i] > bestRadius) {
      bestRadius = p[i];
      bestCenter = i;
    }
  }

  const start = Math.floor((bestCenter - bestRadius - 1) / 2);
  return s.slice(start, start + bestRadius);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class Manacher {
    public static String longestPalindrome(String s) {
        if (s.length() <= 1) return s;

        StringBuilder sb = new StringBuilder(s.length() * 2 + 3);
        sb.append("^#");
        for (int i = 0; i < s.length(); i++) {
            sb.append(s.charAt(i)).append('#');
        }
        sb.append('@');
        String t = sb.toString();

        int m = t.length();
        int[] p = new int[m];
        int center = 0, right = 0, bestCenter = 0, bestRadius = 0;

        for (int i = 1; i < m - 1; i++) {
            if (i < right) p[i] = Math.min(right - i, p[2 * center - i]);
            while (t.charAt(i + p[i] + 1) == t.charAt(i - p[i] - 1)) p[i]++;
            if (i + p[i] > right) {
                center = i;
                right = i + p[i];
            }
            if (p[i] > bestRadius) {
                bestRadius = p[i];
                bestCenter = i;
            }
        }
        int start = (bestCenter - bestRadius - 1) / 2;
        return s.substring(start, start + bestRadius);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <string>
#include <vector>

std::string longestPalindrome(const std::string& s) {
    if (s.size() <= 1) return s;

    std::string t = "^#";
    t.reserve(s.size() * 2 + 3);
    for (char c : s) {
        t.push_back(c);
        t.push_back('#');
    }
    t.push_back('@');

    int m = static_cast<int>(t.size());
    std::vector<int> p(m, 0);
    int center = 0, right = 0, bestCenter = 0, bestRadius = 0;

    for (int i = 1; i < m - 1; ++i) {
        if (i < right) p[i] = std::min(right - i, p[2 * center - i]);
        while (t[i + p[i] + 1] == t[i - p[i] - 1]) ++p[i];
        if (i + p[i] > right) {
            center = i;
            right = i + p[i];
        }
        if (p[i] > bestRadius) {
            bestRadius = p[i];
            bestCenter = i;
        }
    }
    int start = (bestCenter - bestRadius - 1) / 2;
    return s.substr(start, bestRadius);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package manacher

import "strings"

func LongestPalindrome(s string) string {
	if len(s) <= 1 {
		return s
	}
	var b strings.Builder
	b.Grow(len(s)*2 + 3)
	b.WriteString("^#")
	for i := 0; i < len(s); i++ {
		b.WriteByte(s[i])
		b.WriteByte('#')
	}
	b.WriteByte('@')
	t := b.String()

	m := len(t)
	p := make([]int, m)
	center, right, bestCenter, bestRadius := 0, 0, 0, 0

	for i := 1; i < m-1; i++ {
		if i < right {
			mirror := 2*center - i
			if right-i < p[mirror] {
				p[i] = right - i
			} else {
				p[i] = p[mirror]
			}
		}
		for t[i+p[i]+1] == t[i-p[i]-1] {
			p[i]++
		}
		if i+p[i] > right {
			center, right = i, i+p[i]
		}
		if p[i] > bestRadius {
			bestCenter, bestRadius = i, p[i]
		}
	}
	start := (bestCenter - bestRadius - 1) / 2
	return s[start : start+bestRadius]
}
```

</details>


### 2. Full ManacherIndex (Longest, Total Count & $O(1)$ Range Query)

Reuse the exact same `p` array to count all palindromic substrings and query any slice `[l, r]` in $O(1)$.

#### 💻 Extended ManacherIndex (Total Count + O(1) Range Queries)

<details open>
<summary><b>Python</b></summary>

```python
class ManacherIndex:
    def __init__(self, s: str):
        self.s = s
        t = "^#" + "#".join(s) + "#@"
        m = len(t)
        p = [0] * m
        center = right = 0
        for i in range(1, m - 1):
            if i < right:
                p[i] = min(right - i, p[2 * center - i])
            while t[i + p[i] + 1] == t[i - p[i] - 1]:
                p[i] += 1
            if i + p[i] > right:
                center, right = i, i + p[i]
        self.p = p

    def longest(self) -> str:
        best_r, best_c = max((r, i) for i, r in enumerate(self.p))
        start = (best_c - best_r - 1) // 2
        return self.s[start : start + best_r]

    def count_palindromes(self) -> int:
        return sum((r + 1) // 2 for r in self.p[1:-1])

    def is_palindrome(self, left: int, right: int) -> bool:
        if left < 0 or right >= len(self.s) or left > right:
            return False
        return self.p[left + right + 2] >= right - left + 1


if __name__ == "__main__":
    idx = ManacherIndex("abba")
    assert idx.longest() == "abba"
    assert idx.count_palindromes() == 6
    assert idx.is_palindrome(1, 2) and not idx.is_palindrome(0, 2)
    print("✅ Python ManacherIndex verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 一次 O(n) 预处理，同时支持最长回文、全部回文总数与 O(1) 任意区间判回文
class ManacherIndex {
  constructor(s) {
    this.s = s;
    const t = "^#" + s.split("").join("#") + "#@";
    const m = t.length;
    const p = new Array(m).fill(0);
    let center = 0, right = 0;

    for (let i = 1; i < m - 1; i++) {
      if (i < right) p[i] = Math.min(right - i, p[2 * center - i]);
      while (t[i + p[i] + 1] === t[i - p[i] - 1]) p[i]++;
      if (i + p[i] > right) {
        center = i;
        right = i + p[i];
      }
    }
    this.p = p;
  }

  // O(n) 返回最长回文子串
  longest() {
    let bestC = 0, bestR = 0;
    for (let i = 1; i < this.p.length - 1; i++) {
      if (this.p[i] > bestR) {
        bestR = this.p[i];
        bestC = i;
      }
    }
    const start = Math.floor((bestC - bestR - 1) / 2);
    return this.s.slice(start, start + bestR);
  }

  // O(n) 统计全部回文子串数量（LC 647）
  countPalindromes() {
    let total = 0;
    for (let i = 1; i < this.p.length - 1; i++) {
      total += Math.floor((this.p[i] + 1) / 2);
    }
    return total;
  }

  // O(1) 判断原串闭区间 s[l..r] 是否为回文
  isPalindrome(l, r) {
    if (l < 0 || r >= this.s.length || l > r) return false;
    return this.p[l + r + 2] >= r - l + 1;
  }
}

// 运行演示与自测
const idx1 = new ManacherIndex("abba");
const idx2 = new ManacherIndex("aaa");
console.log("abba -> 最长:", idx1.longest(), "总数:", idx1.countPalindromes());
console.log("查询 abba[1..2](bb):", idx1.isPalindrome(1, 2), "| abba[0..2](abb):", idx1.isPalindrome(0, 2));
const ok =
  idx1.longest() === "abba" &&
  idx1.countPalindromes() === 6 &&
  idx2.countPalindromes() === 6 &&
  idx1.isPalindrome(0, 3) === true &&
  idx1.isPalindrome(1, 2) === true &&
  idx1.isPalindrome(0, 2) === false;
console.log(ok ? "✅ ManacherIndex 计数与 O(1) 查询测试通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class ManacherIndex {
  private readonly p: number[];

  constructor(private readonly s: string) {
    const t = "^#" + s.split("").join("#") + "#@";
    const m = t.length;
    this.p = new Array<number>(m).fill(0);
    let center = 0;
    let right = 0;

    for (let i = 1; i < m - 1; i++) {
      if (i < right) this.p[i] = Math.min(right - i, this.p[2 * center - i]);
      while (t[i + this.p[i] + 1] === t[i - this.p[i] - 1]) this.p[i]++;
      if (i + this.p[i] > right) {
        center = i;
        right = i + this.p[i];
      }
    }
  }

  longest(): string {
    let bestC = 0, bestR = 0;
    for (let i = 1; i < this.p.length - 1; i++) {
      if (this.p[i] > bestR) {
        bestR = this.p[i];
        bestC = i;
      }
    }
    const start = Math.floor((bestC - bestR - 1) / 2);
    return this.s.slice(start, start + bestR);
  }

  countPalindromes(): number {
    let total = 0;
    for (let i = 1; i < this.p.length - 1; i++) {
      total += Math.floor((this.p[i] + 1) / 2);
    }
    return total;
  }

  isPalindrome(l: number, r: number): boolean {
    if (l < 0 || r >= this.s.length || l > r) return false;
    return this.p[l + r + 2] >= r - l + 1;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class ManacherIndex {
    private final String s;
    private final int[] p;

    public ManacherIndex(String s) {
        this.s = s;
        StringBuilder sb = new StringBuilder(s.length() * 2 + 3);
        sb.append("^#");
        for (int i = 0; i < s.length(); i++) sb.append(s.charAt(i)).append('#');
        sb.append('@');
        String t = sb.toString();

        int m = t.length();
        this.p = new int[m];
        int center = 0, right = 0;
        for (int i = 1; i < m - 1; i++) {
            if (i < right) p[i] = Math.min(right - i, p[2 * center - i]);
            while (t.charAt(i + p[i] + 1) == t.charAt(i - p[i] - 1)) p[i]++;
            if (i + p[i] > right) {
                center = i;
                right = i + p[i];
            }
        }
    }

    public int countPalindromes() {
        int total = 0;
        for (int i = 1; i < p.length - 1; i++) total += (p[i] + 1) / 2;
        return total;
    }

    public boolean isPalindrome(int l, int r) {
        if (l < 0 || r >= s.length() || l > r) return false;
        return p[l + r + 2] >= r - l + 1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <string>
#include <vector>

class ManacherIndex {
    std::string s;
    std::vector<int> p;
public:
    explicit ManacherIndex(const std::string& str) : s(str) {
        std::string t = "^#";
        t.reserve(s.size() * 2 + 3);
        for (char c : s) {
            t.push_back(c);
            t.push_back('#');
        }
        t.push_back('@');
        int m = static_cast<int>(t.size());
        p.assign(m, 0);
        int center = 0, right = 0;
        for (int i = 1; i < m - 1; ++i) {
            if (i < right) p[i] = std::min(right - i, p[2 * center - i]);
            while (t[i + p[i] + 1] == t[i - p[i] - 1]) ++p[i];
            if (i + p[i] > right) {
                center = i;
                right = i + p[i];
            }
        }
    }

    long long countPalindromes() const {
        long long total = 0;
        for (size_t i = 1; i + 1 < p.size(); ++i) total += (p[i] + 1) / 2;
        return total;
    }

    bool isPalindrome(int l, int r) const {
        if (l < 0 || r >= static_cast<int>(s.size()) || l > r) return false;
        return p[l + r + 2] >= r - l + 1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package manacher

import "strings"

type ManacherIndex struct {
	s string
	p []int
}

func NewManacherIndex(s string) *ManacherIndex {
	var b strings.Builder
	b.Grow(len(s)*2 + 3)
	b.WriteString("^#")
	for i := 0; i < len(s); i++ {
		b.WriteByte(s[i])
		b.WriteByte('#')
	}
	b.WriteByte('@')
	t := b.String()

	m := len(t)
	p := make([]int, m)
	center, right := 0, 0
	for i := 1; i < m-1; i++ {
		if i < right {
			mirror := 2*center - i
			if right-i < p[mirror] {
				p[i] = right - i
			} else {
				p[i] = p[mirror]
			}
		}
		for t[i+p[i]+1] == t[i-p[i]-1] {
			p[i]++
		}
		if i+p[i] > right {
			center, right = i, i+p[i]
		}
	}
	return &ManacherIndex{s: s, p: p}
}

func (m *ManacherIndex) CountPalindromes() int {
	total := 0
	for i := 1; i < len(m.p)-1; i++ {
		total += (m.p[i] + 1) / 2
	}
	return total
}

func (m *ManacherIndex) IsPalindrome(l, r int) bool {
	if l < 0 || r >= len(m.s) || l > r {
		return false
	}
	return m.p[l+r+2] >= r-l+1
}
```

</details>


## Common Palindrome Variants

Look further into **sentinel-free Manacher**, **Palindromic Trees (PAM / Eertree)** for counting distinct palindromes online, and **split odd/even radius arrays (`d1`, `d2`)** when avoiding string transformation overhead.

## What to Learn Next

1. Benchmark Manacher against center expansion on [Longest Palindromic Substring](https://algo.codefather.cn/en/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Explore [Palindrome Partitioning](https://algo.codefather.cn/en/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Interval DP](https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to contrast substring vs. subsequence palindromes.
3. Solve LC 647 and LC 214 below (LC 214 connects directly back to [KMP](https://algo.codefather.cn/en/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)).

## Curated LeetCode Practice

- [#5 Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) (Medium)
- [#647 Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/) (Medium)
- [#214 Shortest Palindrome](https://leetcode.com/problems/shortest-palindrome/) (Hard)
- [#131 Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/) (Medium)

## Frequently Asked Questions

**Q: Manacher has a while loop inside a for loop—how can it really be O(n)?**

Track the rightmost boundary R: every successful iteration of the inner while loop pushes R strictly rightward by 1. Because R starts at 0, never moves left, and tops out at 2n + 2, total while iterations across the entire run are <= 2n, guaranteeing strict O(n).

**Q: Can I omit the '^' and '@' sentinels and only insert '#'?**

Yes—just add explicit bounds checks (i - p[i] - 1 >= 0 && i + p[i] + 1 < t.length) to the while loop and compute original start as Math.floor((i - p[i]) / 2). Sentinels simply eliminate those checks cleanly.

**Q: Why does each center contribute floor((p[i] + 1) / 2) to the total palindromic substring count?**

Real-character centers have odd radii p[i] (lengths 1, 3, ..., p[i] give (p[i] + 1) / 2 palindromes), while '#' centers have even radii (lengths 2, 4, ..., p[i] give p[i] / 2 = floor((p[i] + 1) / 2)). One formula covers both cleanly.

**Q: Will I fail an interview on LC 5 if I write center expansion instead of Manacher?**

For most standard interviews, clean O(n^2) time / O(1) space center expansion passes comfortably. Knowing Manacher—both explaining its mirror idea and coding it if pressed for O(n)—is a major bonus for senior or algorithm-heavy rounds.

**Q: Can Manacher directly count DISTINCT palindromic substrings?**

Summing p counts occurrences with duplicates. Since a string has at most n distinct palindromes (each new one appears only when R strictly increases), you can deduplicate those O(n) new slices with a rolling hash set or use a Palindromic Tree (Eertree).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
