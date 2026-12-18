# Edit Distance (编辑距离)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Edit Distance (Levenshtein Distance) measures how dissimilar two strings are by finding the minimum number of single-character insertions, deletions, or replacements needed to transform string A into string B.

As the crown jewel of 2D string DP, it compresses exponential $O(3^{m+n})$ branching down to $O(m \cdot n)$ time—and $O(\min(m, n))$ space via a single-row rolling array with `prevDiag` and per-row `dp[0] = i` resets. Every cell maps directly to three geometric neighbors: top for deletion, left for insertion, and top-left for replacement or zero-cost match.

Edit Distance drives search-engine spell correction, IDE fuzzy symbol suggestions, speech-recognition/LLM WER & CER scoring, DNA mutation alignment, and noisy record deduplication.

Anchor two rules immediately: the empty-string row and column must be initialized to `0, 1, 2, ...` (unlike LCS's all zeros), and top / left / top-left map cleanly to Delete / Insert / Replace.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(mn)` | `O(min(m, n))` | `O(mn)` |

![Edit Distance Whiteboard Diagram](../../../../assets/whiteboard/editDistance-en.jpg)

## How Your IDE Instantly Guesses Misspelled Variables

Type `"ros"` instead of `"horse"`—or slip on `"intention"` vs. `"execution"`—and search engines and IDEs still suggest the exact word you meant within milliseconds. Under the hood, computers quantify string similarity via **Edit Distance (Levenshtein Distance)**: the minimum number of single-character **insertions**, **deletions**, or **replacements** needed to turn `word1` into `word2`.

Transforming `"horse"` into `"ros"` takes just `3` edits: replace `h -> r` (`"rorse"`), delete `r` (`"rose"`), and delete `e` (`"ros"`).

## Base Cases & the Three Geometric Grid Neighbors

Allocate a 1-indexed **`(m + 1) × (n + 1)`** grid where `dp[i][j]` holds the minimum edits transforming `word1[0..i - 1]` into `word2[0..j - 1]`.

![Geometric map of Edit Distance neighbors: top = Delete, left = Insert, top-left = Replace or 0-cost Match](../../../../assets/whiteboard/editDistance-three-ops-en.jpg)

Unlike [LCS](https://algo.codefather.cn/en/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), the empty-string borders are **not** all zeros: turning an `i`-char string into `""` takes `i` deletions (**`dp[i][0] = i`**), and building a `j`-char string from `""` takes `j` insertions (**`dp[0][j] = j`**).

At cell `(i, j)`, if `word1[i - 1] === word2[j - 1]`, no edit is needed—copy diagonal `dp[i - 1][j - 1]` for free. Otherwise pay `+ 1` on top of the cheapest of three neighbors:

- **Top `dp[i - 1][j] + 1`**: Delete `word1[i - 1]`.
- **Left `dp[i][j - 1] + 1`**: Insert `word2[j - 1]`.
- **Top-Left `dp[i - 1][j - 1] + 1`**: Replace `word1[i - 1]` with `word2[j - 1]`.

$$dp[i][j] = \begin{cases} dp[i - 1][j - 1] & \text{if } w_1[i - 1] = w_2[j - 1] \\ 1 + \min\big(dp[i - 1][j],\; dp[i][j - 1],\; dp[i - 1][j - 1]\big) & \text{otherwise} \end{cases}$$

## Slow-Motion Grid Trace Transforming `"horse"` Into `"ros"`

![Full 2D Edit Distance table for 'horse' -> 'ros' with 0..m/0..n base borders and optimal backtrack path](../../../../assets/whiteboard/editDistance-horse-ros-table-en.jpg)

| `word1 \ word2` | `""` | `r` (`j=1`) | `o` (`j=2`) | `s` (`j=3`) |
| --- | --- | --- | --- | --- |
| `""` | `0` | `1` | `2` | `3` |
| `h` (`i=1`) | `1` | `1` (replace `h->r`) | `2` | `3` |
| `o` (`i=2`) | `2` | `2` | `1` (match `o`) | `2` |
| `r` (`i=3`) | `3` | `2` (match `r`) | `2` (delete `r`) | `2` |
| `s` (`i=4`) | `4` | `3` | `3` | `2` (match `s`) |
| `e` (`i=5`) | `5` | `4` | `4` | **`3`** (delete `e`) |

Backtracking from `(5, 3)` recovers the complete edit script: replace `h -> r`, delete `r`, delete `e`.

## The Row-Start Trap in $O(\min(m, n))$ Space Compression

Swapping the shorter string to columns compresses memory to a 1D array `dp[0..n]` plus `prevDiag`. Watch one extra subtlety compared to LCS: column `0` changes every row (`dp[i][0] = i`)!

![Refreshing 1D rolling Edit Distance at every row start: save prevDiag = dp(0), then set dp(0) = i](../../../../assets/whiteboard/editDistance-1d-row-init-en.jpg)

**At the top of every row `i`, first save `prevDiag = dp[0]` (the previous row's `i - 1`), then immediately refresh `dp[0] = i` before scanning columns `1..n`.**

| Approach | Time | Space | Reconstructs Edit Script | Best Use Case |
| --- | --- | --- | --- | --- |
| Brute-Force Recursion | $O(3^{m+n})$ | $O(m + n)$ | Yes | Conceptual branching only |
| Memoized Recursion | $O(m \cdot n)$ | $O(m \cdot n)$ | With parent map | Quick top-down prototyping |
| 2D DP Table | $O(m \cdot n)$ | $O(m \cdot n)$ | Yes (backtrack) | Interviews & visual diff scripts |
| 1D `prevDiag` Rolling Array | $O(m \cdot n)$ | $O(\min(m, n))$ | Distance only | Large-scale fuzzy scoring |

## Where Edit Distance Powers Real-World Engineering

**Search & IDE Spell Correction**: Elasticsearch `fuzziness` queries and IDE typo suggestions rank dictionary candidates within edit distance 1–2—often paired with a [Trie](https://algo.codefather.cn/en/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or BK-tree for fast pruning.

**ASR & LLM Evaluation (WER / CER)**: Speech-to-text and OCR benchmarks compute Word Error Rate and Character Error Rate by dividing Edit Distance by reference length.

**DNA Sequence Global Alignment**: Bioinformatics tools (Needleman-Wunsch) generalize Edit Distance with domain-specific substitution scoring matrices and gap penalties to detect genetic mutations.

**Fuzzy Entity Deduplication**: Financial KYC and data-cleaning pipelines merge near-duplicate company names or street addresses using normalized Levenshtein similarity.

## Edit Distance vs. LCS vs. Hamming Distance

Without replacement, Edit Distance reduces to `m + n - 2 * LCS` (see [LCS](https://algo.codefather.cn/en/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)). **Hamming Distance** only counts character mismatches between strictly equal-length strings in $O(n)$ (or fast XOR popcount via [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)); whenever insertions or deletions shift alignment, Edit Distance is essential.

## Build 2D Edit-Script Backtracking, Then Compress to 1D

### 1. 2D Edit Distance With Concrete Edit-Script Reconstruction

#### 💻 2D Edit Distance With Edit-Script Reconstruction

<details open>
<summary><b>Python</b></summary>

```python
def edit_distance_with_steps(word1: str, word2: str) -> tuple[int, list[str]]:
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])

    ops: list[str] = []
    i, j = m, n
    while i > 0 or j > 0:
        if i > 0 and j > 0 and word1[i - 1] == word2[j - 1]:
            i -= 1
            j -= 1
        elif i > 0 and j > 0 and dp[i][j] == dp[i - 1][j - 1] + 1:
            ops.append(f"Replace '{word1[i - 1]}' -> '{word2[j - 1]}'")
            i -= 1
            j -= 1
        elif i > 0 and dp[i][j] == dp[i - 1][j] + 1:
            ops.append(f"Delete '{word1[i - 1]}'")
            i -= 1
        else:
            ops.append(f"Insert '{word2[j - 1]}'")
            j -= 1
    ops.reverse()
    return dp[m][n], ops


if __name__ == "__main__":
    dist1, steps1 = edit_distance_with_steps("horse", "ros")
    dist2, steps2 = edit_distance_with_steps("intention", "execution")
    assert dist1 == 3 and len(steps1) == 3
    assert dist2 == 5 and len(steps2) == 5
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function editDistanceWithSteps(word1, word2) {
  const m = word1.length;
  const n = word2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }

  // 从右下角逆推具体操作剧本
  const ops = [];
  let i = m, j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && word1[i - 1] === word2[j - 1]) {
      i--; j--;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      ops.push("替换 '" + word1[i - 1] + "' -> '" + word2[j - 1] + "'");
      i--; j--;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      ops.push("删除 '" + word1[i - 1] + "'");
      i--;
    } else {
      ops.push("插入 '" + word2[j - 1] + "'");
      j--;
    }
  }
  ops.reverse();
  return { distance: dp[m][n], ops };
}

const r1 = editDistanceWithSteps("horse", "ros");
const r2 = editDistanceWithSteps("intention", "execution");
console.log("horse -> ros 步数:", r1.distance, "剧本:", r1.ops);
console.log("intention -> execution 步数:", r2.distance, "剧本:", r2.ops);
console.log(
  r1.distance === 3 && r1.ops.length === 3 && r2.distance === 5 && r2.ops.length === 5
    ? "✅ 二维编辑距离与剧本还原校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface EditScript {
  distance: number;
  ops: string[];
}

export function editDistanceWithSteps(word1: string, word2: string): EditScript {
  const m = word1.length;
  const n = word2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }

  const ops: string[] = [];
  let i = m, j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && word1[i - 1] === word2[j - 1]) {
      i--; j--;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      ops.push("Replace '" + word1[i - 1] + "' -> '" + word2[j - 1] + "'");
      i--; j--;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      ops.push("Delete '" + word1[i - 1] + "'");
      i--;
    } else {
      ops.push("Insert '" + word2[j - 1] + "'");
      j--;
    }
  }
  ops.reverse();
  return { distance: dp[m][n], ops };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class EditDistance2D {
    public static int minDistanceWithOps(String word1, String word2, List<String> ops) {
        int m = word1.length(), n = word2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
                }
            }
        }
        int i = m, j = n;
        while (i > 0 || j > 0) {
            if (i > 0 && j > 0 && word1.charAt(i - 1) == word2.charAt(j - 1)) {
                i--; j--;
            } else if (i > 0 && j > 0 && dp[i][j] == dp[i - 1][j - 1] + 1) {
                ops.add("Replace " + word1.charAt(i - 1) + " -> " + word2.charAt(j - 1));
                i--; j--;
            } else if (i > 0 && dp[i][j] == dp[i - 1][j] + 1) {
                ops.add("Delete " + word1.charAt(i - 1));
                i--;
            } else {
                ops.add("Insert " + word2.charAt(j - 1));
                j--;
            }
        }
        Collections.reverse(ops);
        return dp[m][n];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>
#include <algorithm>

int editDistance2D(const std::string& word1, const std::string& word2, std::vector<std::string>& ops) {
    int m = static_cast<int>(word1.size());
    int n = static_cast<int>(word2.size());
    std::vector<std::vector<int>> dp(m + 1, std::vector<int>(n + 1, 0));

    for (int i = 0; i <= m; ++i) dp[i][0] = i;
    for (int j = 0; j <= n; ++j) dp[0][j] = j;

    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (word1[i - 1] == word2[j - 1]) dp[i][j] = dp[i - 1][j - 1];
            else dp[i][j] = 1 + std::min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
        }
    }
    int i = m, j = n;
    while (i > 0 || j > 0) {
        if (i > 0 && j > 0 && word1[i - 1] == word2[j - 1]) { --i; --j; }
        else if (i > 0 && j > 0 && dp[i][j] == dp[i - 1][j - 1] + 1) {
            ops.push_back(std::string("Replace ") + word1[i - 1] + " -> " + word2[j - 1]);
            --i; --j;
        } else if (i > 0 && dp[i][j] == dp[i - 1][j] + 1) {
            ops.push_back(std::string("Delete ") + word1[i - 1]);
            --i;
        } else {
            ops.push_back(std::string("Insert ") + word2[j - 1]);
            --j;
        }
    }
    std::reverse(ops.begin(), ops.end());
    return dp[m][n];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

import "fmt"

func EditDistance2D(word1, word2 string) (int, []string) {
	m, n := len(word1), len(word2)
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
		dp[i][0] = i
	}
	for j := 0; j <= n; j++ {
		dp[0][j] = j
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if word1[i-1] == word2[j-1] {
				dp[i][j] = dp[i-1][j-1]
			} else {
				best := dp[i-1][j]
				if dp[i][j-1] < best {
					best = dp[i][j-1]
				}
				if dp[i-1][j-1] < best {
					best = dp[i-1][j-1]
				}
				dp[i][j] = best + 1
			}
		}
	}
	var ops []string
	for i, j := m, n; i > 0 || j > 0; {
		if i > 0 && j > 0 && word1[i-1] == word2[j-1] {
			i--
			j--
		} else if i > 0 && j > 0 && dp[i][j] == dp[i-1][j-1]+1 {
			ops = append(ops, fmt.Sprintf("Replace '%c' -> '%c'", word1[i-1], word2[j-1]))
			i--
			j--
		} else if i > 0 && dp[i][j] == dp[i-1][j]+1 {
			ops = append(ops, fmt.Sprintf("Delete '%c'", word1[i-1]))
			i--
		} else {
			ops = append(ops, fmt.Sprintf("Insert '%c'", word2[j-1]))
			j--
		}
	}
	for l, r := 0, len(ops)-1; l < r; l, r = l+1, r-1 {
		ops[l], ops[r] = ops[r], ops[l]
	}
	return dp[m][n], ops
}
```

</details>


### 2. Space-Optimized $O(\min(m, n))$ 1D Rolling Array

#### 💻 O(min(m, n)) 1D Rolling Edit Distance With Row-Start Reset

<details open>
<summary><b>Python</b></summary>

```python
def min_edit_distance_1d(word1: str, word2: str) -> int:
    if len(word1) < len(word2):
        word1, word2 = word2, word1
    n = len(word2)
    dp = list(range(n + 1))

    for i, ch1 in enumerate(word1, 1):
        prev_diag = dp[0]
        dp[0] = i
        for j, ch2 in enumerate(word2, 1):
            saved = dp[j]
            if ch1 == ch2:
                dp[j] = prev_diag
            else:
                dp[j] = 1 + min(dp[j], dp[j - 1], prev_diag)
            prev_diag = saved
    return dp[n]


if __name__ == "__main__":
    assert min_edit_distance_1d("horse", "ros") == 3
    assert min_edit_distance_1d("intention", "execution") == 5
    assert min_edit_distance_1d("", "algo") == 4
    assert min_edit_distance_1d("dp", "dp") == 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function minEditDistance1D(word1, word2) {
  // 较短串放进列维度，确保空间严格 O(min(m, n))
  if (word1.length < word2.length) {
    [word1, word2] = [word2, word1];
  }
  const m = word1.length;
  const n = word2.length;
  const dp = new Array(n + 1);
  for (let j = 0; j <= n; j++) dp[j] = j; // 第 0 行边界

  for (let i = 1; i <= m; i++) {
    let prevDiag = dp[0]; // 先缓存上一行第 0 列 (i - 1)
    dp[0] = i;            // 立刻把当前行首刷新为 i（删除 i 个字符）
    for (let j = 1; j <= n; j++) {
      const saved = dp[j];
      if (word1[i - 1] === word2[j - 1]) {
        dp[j] = prevDiag;
      } else {
        dp[j] = 1 + Math.min(dp[j], dp[j - 1], prevDiag);
      }
      prevDiag = saved;
    }
  }
  return dp[n];
}

const d1 = minEditDistance1D("horse", "ros");
const d2 = minEditDistance1D("intention", "execution");
const d3 = minEditDistance1D("", "algo");
const d4 = minEditDistance1D("dp", "dp");
console.log("horse->ros:", d1, "| intention->execution:", d2, "| ''->algo:", d3, "| dp->dp:", d4);
console.log(
  d1 === 3 && d2 === 5 && d3 === 4 && d4 === 0
    ? "✅ O(min(m, n)) 一维滚动编辑距离校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function minEditDistance1D(word1: string, word2: string): number {
  if (word1.length < word2.length) {
    [word1, word2] = [word2, word1];
  }
  const m = word1.length;
  const n = word2.length;
  const dp = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) dp[j] = j;

  for (let i = 1; i <= m; i++) {
    let prevDiag = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const saved = dp[j];
      if (word1[i - 1] === word2[j - 1]) {
        dp[j] = prevDiag;
      } else {
        dp[j] = 1 + Math.min(dp[j], dp[j - 1], prevDiag);
      }
      prevDiag = saved;
    }
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class EditDistance1D {
    public static int minDistance(String word1, String word2) {
        if (word1.length() < word2.length()) {
            String tmp = word1; word1 = word2; word2 = tmp;
        }
        int m = word1.length(), n = word2.length();
        int[] dp = new int[n + 1];
        for (int j = 0; j <= n; j++) dp[j] = j;

        for (int i = 1; i <= m; i++) {
            int prevDiag = dp[0];
            dp[0] = i;
            for (int j = 1; j <= n; j++) {
                int saved = dp[j];
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dp[j] = prevDiag;
                } else {
                    dp[j] = 1 + Math.min(prevDiag, Math.min(dp[j], dp[j - 1]));
                }
                prevDiag = saved;
            }
        }
        return dp[n];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>
#include <algorithm>

int minEditDistance1D(std::string word1, std::string word2) {
    if (word1.size() < word2.size()) std::swap(word1, word2);
    int m = static_cast<int>(word1.size());
    int n = static_cast<int>(word2.size());
    std::vector<int> dp(n + 1);
    for (int j = 0; j <= n; ++j) dp[j] = j;

    for (int i = 1; i <= m; ++i) {
        int prevDiag = dp[0];
        dp[0] = i;
        for (int j = 1; j <= n; ++j) {
            int saved = dp[j];
            if (word1[i - 1] == word2[j - 1]) dp[j] = prevDiag;
            else dp[j] = 1 + std::min({dp[j], dp[j - 1], prevDiag});
            prevDiag = saved;
        }
    }
    return dp[n];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func MinEditDistance1D(word1, word2 string) int {
	if len(word1) < len(word2) {
		word1, word2 = word2, word1
	}
	m, n := len(word1), len(word2)
	dp := make([]int, n+1)
	for j := 0; j <= n; j++ {
		dp[j] = j
	}
	for i := 1; i <= m; i++ {
		prevDiag := dp[0]
		dp[0] = i
		for j := 1; j <= n; j++ {
			saved := dp[j]
			if word1[i-1] == word2[j-1] {
				dp[j] = prevDiag
			} else {
				best := dp[j]
				if dp[j-1] < best {
					best = dp[j-1]
				}
				if prevDiag < best {
					best = prevDiag
				}
				dp[j] = best + 1
			}
			prevDiag = saved
		}
	}
	return dp[n]
}
```

</details>


## Industrial Variants & What to Learn Next

Key extensions include **Damerau-Levenshtein Distance** (adding adjacent character transposition like `"hte" -> "the"` at cost 1 for real keyboard typos), **Weighted Edit Distance** (lower cost for adjacent keyboard keys), **One Edit Distance (LC 161)** (solvable in $O(n)$ via two pointers without DP), and **Trie-Pruned Fuzzy Search** over large dictionaries.

With all seven Classic DP pillars mastered, level up along this path:

1. Solve [Edit Distance](https://algo.codefather.cn/en/problems/72-edit-distance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) from memory in both 2D and 1D forms.
2. Tackle subinterval splitting in [Interval DP](https://algo.codefather.cn/en/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Unlock finite-state and hierarchical transitions in [State-Machine DP](https://algo.codefather.cn/en/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Tree DP](https://algo.codefather.cn/en/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#72 Edit Distance](https://leetcode.com/problems/edit-distance/) (Medium)
- [#583 Delete Operation for Two Strings](https://leetcode.com/problems/delete-operation-for-two-strings/) (Medium)
- [#161 One Edit Distance](https://leetcode.com/problems/one-edit-distance/) (Medium)
- [#712 Minimum ASCII Delete Sum for Two Strings](https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/) (Medium)
- [#97 Interleaving String](https://leetcode.com/problems/interleaving-string/) (Medium)

## Frequently Asked Questions

**Q: Can you compute Edit Distance directly from Longest Common Subsequence (LCS)?**

Only when replacements are forbidden (giving m + n - 2 * LCS). In standard Edit Distance, a single replace (cost 1) beats delete + insert (cost 2)—for example, 'cat' -> 'dog' takes 3 replaces rather than 6 insert/delete edits.

**Q: Running Edit Distance against a million-word dictionary is too slow—how do production search engines accelerate fuzzy lookup?**

Production systems use three main accelerators: Trie DFS with DP-row branch pruning (abort subtrees whenever min(row) > k), BK-Trees exploiting triangle inequality, or SymSpell precomputed delete-only hash indexes for near-O(1) lookup.

**Q: Is Edit Distance symmetric—is transforming A into B always the same cost as B into A?**

Yes—when insert cost equals delete cost and replace cost is symmetric (all 1 in standard Levenshtein), Edit Distance is a true mathematical metric (non-negative, symmetric, triangle inequality), which is why swapping the shorter string to columns is always safe.

**Q: How can you check if two strings are exactly 1 edit apart (LC 161) in O(n) time without DP?**

Ensure len(s) <= len(t); if len(t) - len(s) > 1 return false. Scan to the first mismatch index i: if lengths are equal, check s[i+1:] == t[i+1:] (replace); if len(t) == len(s) + 1, check s[i:] == t[i+1:] (insert/delete). If no mismatch occurs, return len(t) - len(s) == 1.

**Q: How is Word Error Rate (WER) calculated from Edit Distance in speech recognition and LLM benchmarks?**

Split both reference and hypothesis sentences into word tokens and run standard Edit Distance at the word level to obtain substitutions S, deletions D, and insertions I, then compute WER = (S + D + I) / N_reference (or CER at the character level).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
