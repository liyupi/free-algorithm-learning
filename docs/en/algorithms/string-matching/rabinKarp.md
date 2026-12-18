# Rabin-Karp Rolling Hash (Rabin-Karp 滚动哈希)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Rabin-Karp matches substrings by turning strings into numeric fingerprints and sliding the hash in O(1) per character. Instead of comparing every character at every offset, it checks integer fingerprints first and performs exact character verification only when hashes match.

It runs in O(n + m) average time with O(1) extra space for single-pattern search and shines even brighter in multi-pattern search—hashing hundreds of equal-length patterns into a HashSet lets one pass scan for all of them simultaneously. While adversarial collisions can degrade single-mod hashing to O(nm), double-mod rolling hashes practically eliminate spurious hits.

Plagiarism checkers, rsync delta synchronization, DNA repeat mining, and 2D pattern search all rely on rolling hash fingerprints.

The #1 intuition to lock in first is treating a substring as a base-B integer: sliding the window right by one slot takes just three arithmetic operations—subtract the outgoing highest digit, multiply by base B, and add the incoming digit.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| String Algorithms | `O(n + m)` | `O(1)` | `O(n + m)` |

![Rabin-Karp Rolling Hash Whiteboard Diagram](../../../../assets/whiteboard/rabinKarp-en.jpg)

## Giving Every Substring a Numeric Fingerprint

Suppose you are building a plagiarism detector that must check whether any 50-character stretch of a newly submitted article matches thousands of existing snippets. Running a single-pattern matcher separately for every snippet scales poorly as the database grows.

Hashing offers an immediate shortcut: assign each length-$m$ substring a compact integer fingerprint so comparing two substrings takes $O(1)$. Recomputing a hash from scratch for every window would still cost $O(nm)$, however—which is where the 1987 **Rabin-Karp Rolling Hash** steps in, updating the fingerprint in $O(1)$ as the window slides one character right.

## How Polynomial Rolling Hash Updates in $O(1)$

Base-10 arithmetic reveals the whole trick immediately. Take the 3-digit window `314` ($3 \times 10^2 + 1 \times 10^1 + 4$). When the window shifts right—dropping the leading `3` and taking in a trailing `1` to become `141`—you never rescan the middle digits:

1. Remove the outgoing highest digit: $314 - 3 \times 10^2 = 14$.
2. Shift remaining digits left by multiplying by base $10$: $14 \times 10 = 140$.
3. Add the incoming digit: $140 + 1 = 141$.

Generalizing base $10$ to a prime base $B$ (such as `131` or `256`) and keeping values bounded under a large prime modulus $M$ yields the universal rolling-hash recurrence:

$$H_{\text{next}} = \big((H_{\text{cur}} - s[i] \cdot B^{m-1}) \cdot B + s[i+m]\big) \bmod M$$

**Because $B^{m-1} \bmod M$ is precomputed once, sliding across a 100,000-character pattern takes the exact same constant number of arithmetic steps as sliding across 3 characters.**

## Step-by-Step Trace Including a Spurious Collision

Let's search for `"159"` inside `"31415926"` using a tiny pedagogical base $B = 10$ and modulus $M = 13$. Precompute highest weight $h = 10^2 \bmod 13 = 9$, and target hash $159 \bmod 13 = 3$:

![Searching 159 in 31415926 mod 13: true hit 159 vs. rejected spurious hit 926](../../../../assets/whiteboard/rabinKarp-rolling-update-en.jpg)

| Window | Substring | Rolling Update ($\bmod 13$) | Hash | Comparison vs. `3` |
| --- | --- | --- | --- | --- |
| `0..2` | `314` | Initial $314 \bmod 13$ | `2` | Skip |
| `1..3` | `141` | $((2 - 3 \times 9) \times 10 + 1) \bmod 13 = (-249) \bmod 13$ | `11` | Skip |
| `2..4` | `415` | $((11 - 1 \times 9) \times 10 + 5) \bmod 13 = 25 \bmod 13$ | `12` | Skip |
| `3..5` | `159` | $((12 - 4 \times 9) \times 10 + 9) \bmod 13 = (-231) \bmod 13$ | `3` | Match! Verify `"159" === "159"` -> True Hit |
| `4..6` | `592` | $((3 - 1 \times 9) \times 10 + 2) \bmod 13 = (-58) \bmod 13$ | `7` | Skip |
| `5..7` | `926` | $((7 - 5 \times 9) \times 10 + 6) \bmod 13 = (-374) \bmod 13$ | `3` | Match! Verify `"926" !== "159"` -> Spurious Hit Rejected |

Notice two crucial details in that table. First, `"926"` collides with `"159"` under $\bmod 13$, proving why every hash hit **must** trigger exact verification (unless using cryptographic/double hashes with accepted risk). Second, languages like JS, Java, C++, and Go return **negative remainders** for `-249 % 13`, so you must normalize via `((val % M) + M) % M`.

## Single-Mod Risks and Double-Hash Hardening

A single modulus like $10^9 + 7$ works well on random text, yet birthday-paradox collisions or crafted anti-hash tests can force $O(nm)$ verification slowdowns. **Double Hashing** maintains two independent pairs `(B1, M1)` and `(B2, M2)` in lockstep, shrinking collision probability below $10^{-18}$ while staying $O(1)$ per step.

![Single-mod collision risk vs. double-mod (H1, H2) dual fingerprint cutting collisions below 10^-18](../../../../assets/whiteboard/rabinKarp-double-hash-en.jpg)

| Metric | Single-Mod Rabin-Karp | Double-Mod Rabin-Karp | Notes |
| --- | --- | --- | --- |
| Single-Pattern Avg | $O(n + m)$ | $O(n + m)$ | Constant-time window shift |
| Multi-Pattern ($k$ equal-len) | $O(n + km)$ | $O(n + km)$ | One pass querying a `HashSet` |
| Worst-Case Time | $O(nm)$ | Effectively $O(n + m)$ | Dual modulus defeats collisions |
| Extra Space | $O(1)$ single | $O(1)$ single | $O(k)$ for multi-pattern set |

## Where Rabin-Karp Powers Real-World Engineering

**Plagiarism detection** fingerprints overlapping $k$-grams across document archives so new submissions scan in milliseconds.

**rsync and content-defined chunking (Restic / Borg)** slide rolling checksums byte-by-byte so inserting 5 bytes at the start of a 1 GB file still deduplicates every unchanged block afterward.

**Multi-signature scanning and DNA repeat discovery** store hundreds of equal-length target fingerprints in a [Hash Table](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and find every occurrence in one linear sweep.

**2D matrix and image template matching** rolls hashes horizontally per row and then vertically per column to filter candidate blocks in linear time.

## Rabin-Karp vs. KMP and Sliding Window

Use [KMP](https://algo.codefather.cn/en/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when you want deterministic worst-case $O(n + m)$ single-pattern search without modulo arithmetic or collision worries. Use **Rabin-Karp** for multi-pattern equal-length matching, substring deduplication, and binary-search-plus-hash problems—see [KMP vs. Rabin-Karp](https://algo.codefather.cn/en/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for the complete decision guide. Structurally, Rabin-Karp is a specialized fixed-size [Sliding Window](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) carrying a polynomial hash state.

## Build Single-Mod Search, Then Upgrade to Double-Hash Multi-Pattern

### 1. Single-Mod Rolling Hash With Exact Verification

Run the JavaScript tab below to verify both normal text search and the exact `31415926` collision-rejection trace.

#### 💻 Single-Mod Rolling Hash With Exact Verification

<details open>
<summary><b>Python</b></summary>

```python
def rabin_karp_search(
    text: str, pattern: str, base: int = 256, mod: int = 1_000_000_007
) -> list[int]:
    n, m = len(text), len(pattern)
    if m == 0:
        return [0]
    if m > n:
        return []

    high_pow = pow(base, m - 1, mod)
    pat_hash = 0
    win_hash = 0
    for i in range(m):
        pat_hash = (pat_hash * base + ord(pattern[i])) % mod
        win_hash = (win_hash * base + ord(text[i])) % mod

    hits: list[int] = []
    for i in range(n - m + 1):
        if win_hash == pat_hash and text[i : i + m] == pattern:
            hits.append(i)
        if i < n - m:
            win_hash = (
                (win_hash - ord(text[i]) * high_pow) * base + ord(text[i + m])
            ) % mod
    return hits


if __name__ == "__main__":
    assert rabin_karp_search("abracadabra", "abra") == [0, 7]
    assert rabin_karp_search("31415926", "159", base=10, mod=13) == [3]
    print("✅ Python Rabin-Karp verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 单模数多项式滚动哈希搜索，同时统计伪命中次数便于观察原理
function rabinKarpSearch(text, pattern, base = 256, mod = 1000000007) {
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return { matches: [0], spuriousHits: 0 };
  if (m > n) return { matches: [], spuriousHits: 0 };

  let highPow = 1; // base^(m - 1) % mod
  for (let i = 0; i < m - 1; i++) {
    highPow = (highPow * base) % mod;
  }

  let patHash = 0;
  let winHash = 0;
  for (let i = 0; i < m; i++) {
    patHash = (patHash * base + pattern.charCodeAt(i)) % mod;
    winHash = (winHash * base + text.charCodeAt(i)) % mod;
  }

  const matches = [];
  let spuriousHits = 0;

  for (let i = 0; i <= n - m; i++) {
    if (winHash === patHash) {
      // 指纹命中后必须二次逐字核验，拦截哈希冲突
      if (text.slice(i, i + m) === pattern) {
        matches.push(i);
      } else {
        spuriousHits++;
      }
    }
    if (i < n - m) {
      const outCode = text.charCodeAt(i);
      const inCode = text.charCodeAt(i + m);
      winHash = ((winHash - (outCode * highPow) % mod + mod) * base + inCode) % mod;
    }
  }
  return { matches, spuriousHits };
}

// 1. 复现正文中的数字手算示例（使用小模数 13 观察拦截 926 伪命中）
function digitDemo() {
  const text = "31415926";
  const pattern = "159";
  const base = 10, mod = 13, m = 3;
  const highPow = 100 % mod; // 9
  let pH = 0, wH = 0;
  for (let i = 0; i < m; i++) {
    pH = (pH * base + Number(pattern[i])) % mod;
    wH = (wH * base + Number(text[i])) % mod;
  }
  let hits = [], fake = 0;
  for (let i = 0; i <= text.length - m; i++) {
    if (wH === pH) {
      if (text.slice(i, i + m) === pattern) hits.push(i);
      else fake++;
    }
    if (i < text.length - m) {
      wH = (((wH - Number(text[i]) * highPow) % mod + mod) * base + Number(text[i + m])) % mod;
    }
  }
  return { hits, fake };
}

const demo = digitDemo();
const res = rabinKarpSearch("abracadabra", "abra");
console.log("数字手算示例 31415926 查 159 -> 命中:", demo.hits, "拦截伪命中:", demo.fake);
console.log("abracadabra 查 abra ->", JSON.stringify(res));
const ok =
  JSON.stringify(demo.hits) === "[3]" &&
  demo.fake === 1 &&
  JSON.stringify(res.matches) === "[0,7]";
console.log(ok ? "✅ 单模滚动哈希与伪命中核验通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface RabinKarpResult {
  matches: number[];
  spuriousHits: number;
}

export function rabinKarpSearch(
  text: string,
  pattern: string,
  base = 256,
  mod = 1_000_000_007
): RabinKarpResult {
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return { matches: [0], spuriousHits: 0 };
  if (m > n) return { matches: [], spuriousHits: 0 };

  let highPow = 1;
  for (let i = 0; i < m - 1; i++) {
    highPow = (highPow * base) % mod;
  }

  let patHash = 0;
  let winHash = 0;
  for (let i = 0; i < m; i++) {
    patHash = (patHash * base + pattern.charCodeAt(i)) % mod;
    winHash = (winHash * base + text.charCodeAt(i)) % mod;
  }

  const matches: number[] = [];
  let spuriousHits = 0;

  for (let i = 0; i <= n - m; i++) {
    if (winHash === patHash) {
      if (text.slice(i, i + m) === pattern) matches.push(i);
      else spuriousHits++;
    }
    if (i < n - m) {
      const outCode = text.charCodeAt(i);
      const inCode = text.charCodeAt(i + m);
      winHash = ((winHash - (outCode * highPow) % mod + mod) * base + inCode) % mod;
    }
  }
  return { matches, spuriousHits };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class RabinKarp {
    public static List<Integer> search(String text, String pattern) {
        List<Integer> res = new ArrayList<>();
        int n = text.length(), m = pattern.length();
        if (m == 0) { res.add(0); return res; }
        if (m > n) return res;

        long base = 256L, mod = 1_000_000_007L;
        long highPow = 1L;
        for (int i = 0; i < m - 1; i++) highPow = (highPow * base) % mod;

        long patHash = 0L, winHash = 0L;
        for (int i = 0; i < m; i++) {
            patHash = (patHash * base + pattern.charAt(i)) % mod;
            winHash = (winHash * base + text.charAt(i)) % mod;
        }

        for (int i = 0; i <= n - m; i++) {
            if (winHash == patHash && text.regionMatches(i, pattern, 0, m)) {
                res.add(i);
            }
            if (i < n - m) {
                long removed = (winHash - (text.charAt(i) * highPow) % mod + mod) % mod;
                winHash = (removed * base + text.charAt(i + m)) % mod;
            }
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

std::vector<int> rabinKarpSearch(const std::string& text, const std::string& pattern) {
    std::vector<int> hits;
    int n = static_cast<int>(text.size()), m = static_cast<int>(pattern.size());
    if (m == 0) return {0};
    if (m > n) return hits;

    const long long base = 256, mod = 1000000007;
    long long highPow = 1;
    for (int i = 0; i < m - 1; ++i) highPow = (highPow * base) % mod;

    long long patHash = 0, winHash = 0;
    for (int i = 0; i < m; ++i) {
        patHash = (patHash * base + static_cast<unsigned char>(pattern[i])) % mod;
        winHash = (winHash * base + static_cast<unsigned char>(text[i])) % mod;
    }

    for (int i = 0; i <= n - m; ++i) {
        if (winHash == patHash && text.compare(i, m, pattern) == 0) {
            hits.push_back(i);
        }
        if (i < n - m) {
            long long outCh = static_cast<unsigned char>(text[i]);
            long long inCh = static_cast<unsigned char>(text[i + m]);
            winHash = ((winHash - (outCh * highPow) % mod + mod) * base + inCh) % mod;
        }
    }
    return hits;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package rabinkarp

func Search(text, pattern string) []int {
	n, m := len(text), len(pattern)
	if m == 0 {
		return []int{0}
	}
	if m > n {
		return nil
	}
	const base int64 = 256
	const mod int64 = 1_000_000_007

	highPow := int64(1)
	for i := 0; i < m-1; i++ {
		highPow = (highPow * base) % mod
	}

	var patHash, winHash int64
	for i := 0; i < m; i++ {
		patHash = (patHash*base + int64(pattern[i])) % mod
		winHash = (winHash*base + int64(text[i])) % mod
	}

	var hits []int
	for i := 0; i <= n-m; i++ {
		if winHash == patHash && text[i:i+m] == pattern {
			hits = append(hits, i)
		}
		if i < n-m {
			removed := (winHash - (int64(text[i])*highPow)%mod + mod) % mod
			winHash = (removed*base + int64(text[i+m])) % mod
		}
	}
	return hits
}
```

</details>


### 2. Collision-Resistant Double-Hash Multi-Pattern Search

Now combine two coprime pairs `(131, 10^9+7)` and `(137, 10^9+9)` to locate multiple equal-length patterns in a single linear sweep.

#### 💻 Double-Mod Collision-Resistant Multi-Pattern Search

<details open>
<summary><b>Python</b></summary>

```python
def rabin_karp_multi_search(text: str, patterns: list[str]) -> dict[str, list[int]]:
    result = {p: [] for p in patterns}
    if not patterns:
        return result
    m = len(patterns[0])
    n = len(text)
    if any(len(p) != m for p in patterns):
        raise ValueError("All patterns must share the same length")
    if m == 0 or m > n:
        return result

    B1, M1 = 131, 1_000_000_007
    B2, M2 = 137, 1_000_000_009
    pow1 = pow(B1, m - 1, M1)
    pow2 = pow(B2, m - 1, M2)

    def hash_of(s: str) -> tuple[int, int]:
        h1 = h2 = 0
        for i in range(m):
            c = ord(s[i])
            h1 = (h1 * B1 + c) % M1
            h2 = (h2 * B2 + c) % M2
        return h1, h2

    bucket: dict[tuple[int, int], list[str]] = {}
    for p in patterns:
        bucket.setdefault(hash_of(p), []).append(p)

    w1, w2 = hash_of(text)
    for i in range(n - m + 1):
        cands = bucket.get((w1, w2))
        if cands:
            sub = text[i : i + m]
            for p in cands:
                if sub == p:
                    result[p].append(i)
        if i < n - m:
            out_c, in_c = ord(text[i]), ord(text[i + m])
            w1 = ((w1 - out_c * pow1) * B1 + in_c) % M1
            w2 = ((w2 - out_c * pow2) * B2 + in_c) % M2
    return result


if __name__ == "__main__":
    out = rabin_karp_multi_search("yupi_loves_algo_and_code_with_yupi_algo", ["algo", "code", "yupi"])
    assert out == {"algo": [11, 35], "code": [20], "yupi": [0, 30]}
    print("✅ Python double-hash Rabin-Karp verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 双模数滚动哈希：一趟扫描同时定位多个等长模式串
function rabinKarpMultiSearch(text, patterns) {
  if (!patterns.length) return {};
  const m = patterns[0].length;
  const n = text.length;
  const result = {};
  for (const p of patterns) {
    if (p.length !== m) throw new Error("所有模式串必须等长");
    result[p] = [];
  }
  if (m === 0 || m > n) return result;

  const B1 = 131, M1 = 1000000007;
  const B2 = 137, M2 = 1000000009;
  let pow1 = 1, pow2 = 1;
  for (let i = 0; i < m - 1; i++) {
    pow1 = (pow1 * B1) % M1;
    pow2 = (pow2 * B2) % M2;
  }

  const hashOf = (s) => {
    let h1 = 0, h2 = 0;
    for (let i = 0; i < m; i++) {
      const c = s.charCodeAt(i);
      h1 = (h1 * B1 + c) % M1;
      h2 = (h2 * B2 + c) % M2;
    }
    return [h1, h2];
  };

  // 建立双指纹 -> 候选模式列表映射
  const bucket = new Map();
  for (const p of patterns) {
    const [h1, h2] = hashOf(p);
    const key = h1 + ":" + h2;
    if (!bucket.has(key)) bucket.set(key, []);
    bucket.get(key).push(p);
  }

  let [w1, w2] = hashOf(text);
  for (let i = 0; i <= n - m; i++) {
    const candidates = bucket.get(w1 + ":" + w2);
    if (candidates) {
      const slice = text.slice(i, i + m);
      for (const p of candidates) {
        if (slice === p) result[p].push(i);
      }
    }
    if (i < n - m) {
      const outC = text.charCodeAt(i);
      const inC = text.charCodeAt(i + m);
      w1 = ((w1 - (outC * pow1) % M1 + M1) * B1 + inC) % M1;
      w2 = ((w2 - (outC * pow2) % M2 + M2) * B2 + inC) % M2;
    }
  }
  return result;
}

// 运行演示与自测
const text = "yupi_loves_algo_and_code_with_yupi_algo";
const hits = rabinKarpMultiSearch(text, ["algo", "code", "yupi"]);
console.log("一趟多模式搜索结果:", JSON.stringify(hits));
const ok =
  JSON.stringify(hits.algo) === "[11,35]" &&
  JSON.stringify(hits.code) === "[20]" &&
  JSON.stringify(hits.yupi) === "[0,30]";
console.log(ok ? "✅ 双模多模式滚动哈希测试通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function rabinKarpMultiSearch(
  text: string,
  patterns: string[]
): Record<string, number[]> {
  const result: Record<string, number[]> = {};
  if (!patterns.length) return result;
  const m = patterns[0].length;
  const n = text.length;
  for (const p of patterns) {
    if (p.length !== m) throw new Error("All patterns must have equal length");
    result[p] = [];
  }
  if (m === 0 || m > n) return result;

  const B1 = 131, M1 = 1_000_000_007;
  const B2 = 137, M2 = 1_000_000_009;
  let pow1 = 1, pow2 = 1;
  for (let i = 0; i < m - 1; i++) {
    pow1 = (pow1 * B1) % M1;
    pow2 = (pow2 * B2) % M2;
  }

  const hashOf = (s: string): [number, number] => {
    let h1 = 0, h2 = 0;
    for (let i = 0; i < m; i++) {
      const c = s.charCodeAt(i);
      h1 = (h1 * B1 + c) % M1;
      h2 = (h2 * B2 + c) % M2;
    }
    return [h1, h2];
  };

  const bucket = new Map<string, string[]>();
  for (const p of patterns) {
    const [h1, h2] = hashOf(p);
    const key = h1 + ":" + h2;
    const list = bucket.get(key) ?? [];
    list.push(p);
    bucket.set(key, list);
  }

  let [w1, w2] = hashOf(text);
  for (let i = 0; i <= n - m; i++) {
    const candidates = bucket.get(w1 + ":" + w2);
    if (candidates) {
      const slice = text.slice(i, i + m);
      for (const p of candidates) {
        if (slice === p) result[p].push(i);
      }
    }
    if (i < n - m) {
      const outC = text.charCodeAt(i);
      const inC = text.charCodeAt(i + m);
      w1 = ((w1 - (outC * pow1) % M1 + M1) * B1 + inC) % M1;
      w2 = ((w2 - (outC * pow2) % M2 + M2) * B2 + inC) % M2;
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

public class DoubleHashRabinKarp {
    private static final long B1 = 131L, M1 = 1_000_000_007L;
    private static final long B2 = 137L, M2 = 1_000_000_009L;

    public static Map<String, List<Integer>> multiSearch(String text, List<String> patterns) {
        Map<String, List<Integer>> result = new LinkedHashMap<>();
        if (patterns.isEmpty()) return result;
        int m = patterns.get(0).length(), n = text.length();
        for (String p : patterns) result.put(p, new ArrayList<>());
        if (m == 0 || m > n) return result;

        long pow1 = 1L, pow2 = 1L;
        for (int i = 0; i < m - 1; i++) {
            pow1 = (pow1 * B1) % M1;
            pow2 = (pow2 * B2) % M2;
        }

        Map<Long, List<String>> bucket = new HashMap<>();
        for (String p : patterns) {
            long h1 = 0L, h2 = 0L;
            for (int i = 0; i < m; i++) {
                h1 = (h1 * B1 + p.charAt(i)) % M1;
                h2 = (h2 * B2 + p.charAt(i)) % M2;
            }
            long key = (h1 << 32) | h2;
            bucket.computeIfAbsent(key, k -> new ArrayList<>()).add(p);
        }

        long w1 = 0L, w2 = 0L;
        for (int i = 0; i < m; i++) {
            w1 = (w1 * B1 + text.charAt(i)) % M1;
            w2 = (w2 * B2 + text.charAt(i)) % M2;
        }

        for (int i = 0; i <= n - m; i++) {
            List<String> cands = bucket.get((w1 << 32) | w2);
            if (cands != null) {
                for (String p : cands) {
                    if (text.regionMatches(i, p, 0, m)) result.get(p).add(i);
                }
            }
            if (i < n - m) {
                long outC = text.charAt(i), inC = text.charAt(i + m);
                w1 = (((w1 - (outC * pow1) % M1 + M1) % M1) * B1 + inC) % M1;
                w2 = (((w2 - (outC * pow2) % M2 + M2) % M2) * B2 + inC) % M2;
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
#include <cstdint>
#include <string>
#include <unordered_map>
#include <vector>

std::unordered_map<std::string, std::vector<int>> rabinKarpMultiSearch(
    const std::string& text, const std::vector<std::string>& patterns) {
    std::unordered_map<std::string, std::vector<int>> res;
    if (patterns.empty()) return res;
    int m = static_cast<int>(patterns[0].size());
    int n = static_cast<int>(text.size());
    for (const auto& p : patterns) res[p] = {};
    if (m == 0 || m > n) return res;

    const uint64_t B1 = 131, M1 = 1000000007;
    const uint64_t B2 = 137, M2 = 1000000009;
    uint64_t pow1 = 1, pow2 = 1;
    for (int i = 0; i < m - 1; ++i) {
        pow1 = (pow1 * B1) % M1;
        pow2 = (pow2 * B2) % M2;
    }

    auto pack = [](uint64_t a, uint64_t b) { return (a << 32) | b; };
    std::unordered_map<uint64_t, std::vector<std::string>> bucket;
    for (const auto& p : patterns) {
        uint64_t h1 = 0, h2 = 0;
        for (int i = 0; i < m; ++i) {
            uint64_t c = static_cast<unsigned char>(p[i]);
            h1 = (h1 * B1 + c) % M1;
            h2 = (h2 * B2 + c) % M2;
        }
        bucket[pack(h1, h2)].push_back(p);
    }

    uint64_t w1 = 0, w2 = 0;
    for (int i = 0; i < m; ++i) {
        uint64_t c = static_cast<unsigned char>(text[i]);
        w1 = (w1 * B1 + c) % M1;
        w2 = (w2 * B2 + c) % M2;
    }

    for (int i = 0; i <= n - m; ++i) {
        auto it = bucket.find(pack(w1, w2));
        if (it != bucket.end()) {
            for (const auto& p : it->second) {
                if (text.compare(i, m, p) == 0) res[p].push_back(i);
            }
        }
        if (i < n - m) {
            uint64_t outC = static_cast<unsigned char>(text[i]);
            uint64_t inC = static_cast<unsigned char>(text[i + m]);
            w1 = ((w1 + M1 - (outC * pow1) % M1) * B1 + inC) % M1;
            w2 = ((w2 + M2 - (outC * pow2) % M2) * B2 + inC) % M2;
        }
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package rabinkarp

func MultiSearch(text string, patterns []string) map[string][]int {
	res := make(map[string][]int, len(patterns))
	if len(patterns) == 0 {
		return res
	}
	m, n := len(patterns[0]), len(text)
	for _, p := range patterns {
		res[p] = []int{}
	}
	if m == 0 || m > n {
		return res
	}

	const B1, M1 int64 = 131, 1_000_000_007
	const B2, M2 int64 = 137, 1_000_000_009
	pow1, pow2 := int64(1), int64(1)
	for i := 0; i < m-1; i++ {
		pow1 = (pow1 * B1) % M1
		pow2 = (pow2 * B2) % M2
	}

	type pair struct{ a, b int64 }
	bucket := make(map[pair][]string)
	for _, p := range patterns {
		var h1, h2 int64
		for i := 0; i < m; i++ {
			c := int64(p[i])
			h1 = (h1*B1 + c) % M1
			h2 = (h2*B2 + c) % M2
		}
		bucket[pair{h1, h2}] = append(bucket[pair{h1, h2}], p)
	}

	var w1, w2 int64
	for i := 0; i < m; i++ {
		c := int64(text[i])
		w1 = (w1*B1 + c) % M1
		w2 = (w2*B2 + c) % M2
	}

	for i := 0; i <= n-m; i++ {
		if cands, ok := bucket[pair{w1, w2}]; ok {
			sub := text[i : i+m]
			for _, p := range cands {
				if sub == p {
					res[p] = append(res[p], i)
				}
			}
		}
		if i < n-m {
			outC, inC := int64(text[i]), int64(text[i+m])
			w1 = ((w1-(outC*pow1)%M1+M1)%M1*B1 + inC) % M1
			w2 = ((w2-(outC*pow2)%M2+M2)%M2*B2 + inC) % M2
		}
	}
	return res
}
```

</details>


## Common Rolling-Hash Variants and Extensions

Beyond fixed-window scanning, rolling hashes power **Prefix String Hashing** ($O(n)$ build for $O(1)$ arbitrary `s[L..R]` hash queries, analogous to [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), **Binary Search on Answer + Rolling Hash** (solving Longest Duplicate Substring LC 1044 in $O(n \log n)$ via [Binary Search on Answer](https://algo.codefather.cn/en/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), **Content-Defined Chunking**, and **2D Rolling Hashes**.

## What to Learn Next

1. Review [KMP String Matching](https://algo.codefather.cn/en/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [KMP vs. Rabin-Karp](https://algo.codefather.cn/en/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) side by side.
2. Explore sublinear right-to-left skipping in [Boyer-Moore Search](https://algo.codefather.cn/en/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice fixed-window invariants on [Find All Anagrams in a String](https://algo.codefather.cn/en/problems/438-find-all-anagrams-in-a-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Minimum Window Substring](https://algo.codefather.cn/en/problems/76-minimum-window-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then tackle LC 187 and LC 1044 below.

## Curated LeetCode Practice

- [#187 Repeated DNA Sequences](https://leetcode.com/problems/repeated-dna-sequences/) (Medium)
- [#1044 Longest Duplicate Substring](https://leetcode.com/problems/longest-duplicate-substring/) (Hard)
- [#28 Find the Index of the First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) (Easy)
- [#686 Repeated String Match](https://leetcode.com/problems/repeated-string-match/) (Medium)

## Frequently Asked Questions

**Q: How should I pick the base B and modulus M for a polynomial rolling hash?**

Pick a prime base B larger than your alphabet (e.g., 131, 137, or 257 for ASCII) and large prime moduli like 1,000,000,007 and 1,000,000,009 while ensuring intermediate products do not overflow your integer type.

**Q: If double hashing cuts collision odds below 10^-18, should I still verify characters?**

For pattern search where true matches are infrequent, adding exact substring verification costs practically nothing and guarantees 100% correctness. For O(1) deduplication sets (like LC 1044), double hashing with large primes is standard and safe in practice.

**Q: Why is Rabin-Karp's theoretical worst-case time still O(nm)?**

With a fixed modulus, adversarial inputs can cause hash collisions at every offset—or inputs like all-'a' text and pattern match at every offset—forcing O(m) verification n - m + 1 times for O(nm) total work.

**Q: Can Rabin-Karp search multiple patterns that have DIFFERENT lengths?**

A single rolling window tracks one fixed length m. You can hash prefixes of the shortest pattern length and verify full words on hits, or group patterns by length; however, for hundreds of variable-length patterns, Aho-Corasick is usually cleaner and faster.

**Q: What is the difference between Prefix String Hashing and standard Rabin-Karp?**

Standard Rabin-Karp keeps a single rolling integer in O(1) space for fixed-length scans. Prefix hashing stores all prefix hashes in O(n) space so any arbitrary slice [L, R] can be fingerprinted in O(1)—ideal for LCP binary search and substring equality queries.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
