# Jump Search (跳跃查找)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/search/jumpSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/jumpSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Jump Search locates a target in a sorted array by leaping forward in fixed √n steps until overshooting the target, then running a short linear scan inside the identified block. With O(1) extra space, it improves O(n) sequential search down to O(√n).

Sitting between Linear Search and Binary Search in speed, its signature trait is moving strictly forward and backing up at most once—ideal for forward-only media or block-indexed storage, though plain Binary Search remains faster on RAM arrays.

Sparse database block indexes, inverted-list skip pointers, and Square Root Decomposition all share this DNA. Remember how m = √n balances jumps against block scans, and stacking more jump layers leads straight into O(log n) Skip Lists.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(√n)` | `O(1)` | `O(√n)` |

![Jump Search Whiteboard Diagram](../../../../assets/whiteboard/jumpSearch-en.jpg)

## Skipping Ahead in Fixed Blocks

Imagine searching for book #`55` along a shelf of 16 sorted technical books where backtracking along the narrow aisle is awkward. Checking every single spine one by one is slow, while Binary Search bounces back and forth across the entire aisle.

Instead, you glance at every 4th book: book 4 is `10` (too small), book 8 is `30` (still small), and book 12 is `55` (at or past target). Knowing the shelf is sorted guarantees book `55` sits inside positions 9–12, so you scan only those 4 books linearly and grab it.

That "leap forward in fixed blocks, then linearly scan the target block" strategy is **Jump Search**.

## Why the Optimal Step Size Is $\sqrt{n}$

What block size $m$ minimizes worst-case work on a sorted array of length $n$?

![Trade-off curve showing jump checks n/m and block scan checks m balancing at m = √n](../../../../assets/whiteboard/jumpSearch-sqrt-balance-en.jpg)

In the worst case, the jump phase checks up to $\frac{n}{m}$ block endpoints, and the linear scan phase inspects up to $m - 1$ elements inside the located block:

$$f(m) = \frac{n}{m} + (m - 1)$$

A tiny $m$ causes too many jumps; a huge $m$ makes the inner linear scan too long. By AM-GM (or setting $f'(m) = 0$), total checks reach their minimum when both terms balance:

$$\frac{n}{m} = m \implies m = \sqrt{n}$$

Plugging $m = \sqrt{n}$ back in caps total comparisons at $2\sqrt{n} - 1 = O(\sqrt{n})$. On `10,000` sorted elements, [Linear Search](https://algo.codefather.cn/en/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) takes up to `10,000` checks, Jump Search takes at most `200`, and [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) takes at most `14`.

| Metric | Result | Why |
| --- | --- | --- |
| Best Time | $O(1)$ | Target hits at the very first check |
| Average Time | $O(\sqrt{n})$ | Roughly $\sqrt{n}/2$ jumps + $\sqrt{n}/2$ block checks |
| Worst Time | $O(\sqrt{n})$ | At most $n/\sqrt{n} + \sqrt{n} - 1 \approx 2\sqrt{n}$ checks |
| Extra Space | $O(1)$ | Uses only block pointers and step size |
| Prerequisites | Sorted order | Relies on monotonic block endpoints |

## Step-by-Step Trace of Block Jump and Linear Scan

Trace searching `55` inside the 16-item sorted array `[1, 4, 7, 10, 15, 19, 24, 30, 35, 42, 48, 55, 61, 70, 82, 95]` with `step = 4`.

![Early exit inside the locked block as soon as arr(i) exceeds a missing target](../../../../assets/whiteboard/jumpSearch-block-trace-en.jpg)

| Phase & Step | Checked Index & Value | Comparison | Next Action |
| --- | --- | --- | --- |
| Jump 1 | End `3` (`10`) | `10 < 55` | Advance `prev = 4`, next end `7` |
| Jump 2 | End `7` (`30`) | `30 < 55` | Advance `prev = 8`, next end `11` |
| Jump 3 | End `11` (`55`) | `55 >= 55` | Lock block `[8..11]`, start linear scan |
| Scan 1 | `8` (`35`) | `35 < 55` | Move right to `9` |
| Scan 2 | `9` (`42`) | `42 < 55` | Move right to `10` |
| Scan 3 | `10` (`48`) | `48 < 55` | Move right to `11` |
| Scan 4 | `11` (`55`) | `55 == 55` | Match! Return index `11` |

If the target is absent (say `40`), aborting early as soon as `arr[i] > 40` avoids wasting checks on the rest of the block.

## Why Learn Jump Search When Binary Search Is Faster

On an ordinary RAM array, $O(\log n)$ Binary Search unquestionably beats $O(\sqrt{n})$ Jump Search. Jump Search still matters deeply for four systems and algorithmic reasons:

First, **forward-only media where rewinding is expensive** (magnetic tape archives, forward-seeking compressed log chunks): Binary Search jumps backward repeatedly, whereas Jump Search steps strictly forward and backs up at most once.

Second, **sparse block indexes in databases and search engines**: InnoDB [B+ Tree](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) page directories, Lucene inverted-list skip blocks, and Parquet Row Group min/max skipping all skip cold blocks before scanning the matching chunk linearly.

Third, **upgrading sorted [Singly Linked Lists](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**: adding one express pointer every $\sqrt{n}$ nodes immediately accelerates linked lookup from $O(n)$ to $O(\sqrt{n})$.

Fourth, **Square Root Decomposition**: partitioning a sequence into $\sqrt{n}$ blocks to balance updates and queries is a staple technique in systems and competitive programming.

## Comparing Jump Search, Binary Search, and Skip Lists

![Hierarchy progression from 1-level √n Jump Search to 2-level n^(1/3) and multi-level O(log n) Skip List](../../../../assets/whiteboard/jumpSearch-to-skiplist-en.jpg)

| Algorithm | Avg Time | Space | Access Pattern | Best Fit |
| --- | --- | --- | --- | --- |
| [Linear Search](https://algo.codefather.cn/en/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(n)$ | $O(1)$ | Sequential forward | Tiny or unsorted one-off lookups |
| Jump Search | $O(\sqrt{n})$ | $O(1)$ | Forward leaps + 1 block scan | Forward-heavy media & block index intro |
| [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(\log n)$ | $O(1)$ | Bidirectional halving | General sorted RAM arrays |
| [Interpolation Search](https://algo.codefather.cn/en/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(\log \log n)$ | $O(1)$ | Value-proportional jumps | Huge uniformly distributed arrays |
| [Skip List](https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(\log n)$ | $O(n)$ | Multi-level express lanes | Dynamic sorted linked collections |

Here is the unifying insight: **Jump Search is literally a 2-level static Skip List.** Add one more coarse jump level ($n^{2/3}$ + $n^{1/3}$) and worst-case time drops to $O(n^{1/3})$; stack $\log_2 n$ levels and you reinvent the $O(\log n)$ [Skip List](https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Standard Jump Search, Then Upgrade to Two-Level Jump

Let's code both a bounds-safe single-level Jump Search and a two-level $O(n^{1/3})$ upgrade across 6 languages.

### 1. Start With Boundary-Safe Standard Jump Search

Always clamp the block endpoint via `Math.min(end, n) - 1` so non-square array lengths never read out of bounds, and break early if `arr[i] > target`.

#### 💻 Standard √n Jump Search (Clamped & Early-Exit)

<details open>
<summary><b>Python</b></summary>

```python
import math

def jump_search(arr: list[int], target: int) -> int:
    n = len(arr)
    if n == 0 or target < arr[0] or target > arr[-1]:
        return -1

    step = max(1, math.isqrt(n))
    prev = 0
    end = step

    while arr[min(end, n) - 1] < target:
        prev = end
        end += step
        if prev >= n:
            return -1

    limit = min(end, n)
    for i in range(prev, limit):
        if arr[i] == target:
            return i
        if arr[i] > target:
            return -1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function jumpSearch(arr, target) {
  const n = arr.length;
  if (n === 0 || target < arr[0] || target > arr[n - 1]) return -1;

  const step = Math.max(1, Math.floor(Math.sqrt(n)));
  let prev = 0;
  let end = step;

  // 阶段 1：按固定步长大步前跳，注意 Math.min 防止越界
  while (arr[Math.min(end, n) - 1] < target) {
    prev = end;
    end += step;
    if (prev >= n) return -1;
  }

  // 阶段 2：在锁定区块 [prev, min(end, n) - 1] 内线性扫描并早停
  const limit = Math.min(end, n);
  for (let i = prev; i < limit; i++) {
    if (arr[i] === target) return i;
    if (arr[i] > target) return -1;
  }
  return -1;
}

// 运行演示与自测
const books = [1, 4, 7, 10, 15, 19, 24, 30, 35, 42, 48, 55, 61, 70, 82, 95];
const nonSquare = [2, 5, 9, 13, 18, 22, 31, 40, 44, 51]; // n = 10 非完全平方数
const r1 = jumpSearch(books, 55);
const r2 = jumpSearch(books, 1);
const r3 = jumpSearch(books, 95);
const r4 = jumpSearch(books, 40);
const r5 = jumpSearch(nonSquare, 51);
console.log("查 55:", r1, "| 查首 1:", r2, "| 查尾 95:", r3, "| 缺失 40:", r4, "| 非平方尾 51:", r5);
const ok = r1 === 11 && r2 === 0 && r3 === 15 && r4 === -1 && r5 === 9 && jumpSearch([], 5) === -1;
console.log(ok ? "✅ 标准跳跃查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function jumpSearch(arr: readonly number[], target: number): number {
  const n = arr.length;
  if (n === 0 || target < arr[0] || target > arr[n - 1]) return -1;

  const step = Math.max(1, Math.floor(Math.sqrt(n)));
  let prev = 0;
  let end = step;

  while (arr[Math.min(end, n) - 1] < target) {
    prev = end;
    end += step;
    if (prev >= n) return -1;
  }

  const limit = Math.min(end, n);
  for (let i = prev; i < limit; i++) {
    if (arr[i] === target) return i;
    if (arr[i] > target) return -1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class JumpSearchBasic {
    public static int search(int[] arr, int target) {
        int n = arr.length;
        if (n == 0 || target < arr[0] || target > arr[n - 1]) return -1;

        int step = Math.max(1, (int) Math.sqrt(n));
        int prev = 0;
        int end = step;

        while (arr[Math.min(end, n) - 1] < target) {
            prev = end;
            end += step;
            if (prev >= n) return -1;
        }

        int limit = Math.min(end, n);
        for (int i = prev; i < limit; i++) {
            if (arr[i] == target) return i;
            if (arr[i] > target) return -1;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cmath>
#include <vector>

int jumpSearch(const std::vector<int>& arr, int target) {
    int n = static_cast<int>(arr.size());
    if (n == 0 || target < arr[0] || target > arr[n - 1]) return -1;

    int step = std::max(1, static_cast<int>(std::sqrt(n)));
    int prev = 0;
    int end = step;

    while (arr[std::min(end, n) - 1] < target) {
        prev = end;
        end += step;
        if (prev >= n) return -1;
    }

    int limit = std::min(end, n);
    for (int i = prev; i < limit; ++i) {
        if (arr[i] == target) return i;
        if (arr[i] > target) return -1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

import "math"

func JumpSearch(arr []int, target int) int {
	n := len(arr)
	if n == 0 || target < arr[0] || target > arr[n-1] {
		return -1
	}

	step := int(math.Sqrt(float64(n)))
	if step < 1 {
		step = 1
	}
	prev, end := 0, step

	for arr[min(end, n)-1] < target {
		prev = end
		end += step
		if prev >= n {
			return -1
		}
	}

	limit := min(end, n)
	for i := prev; i < limit; i++ {
		if arr[i] == target {
			return i
		}
		if arr[i] > target {
			return -1
		}
	}
	return -1
}
```

</details>


### 2. Upgrade to Two-Level Block Jump Search

Adding one coarse jump stride ($\lceil n^{2/3} \rceil$) above the fine stride ($\lceil n^{1/3} \rceil$) keeps memory at $O(1)$ while dropping worst-case checks on 10,000 items from ~200 down to ~66. Click **Run** to inspect the live comparison counts.

#### 💻 Two-Level Block Jump Search (O(n^(1/3)))

<details open>
<summary><b>Python</b></summary>

```python
import math

def two_level_jump_search(arr: list[int], target: int) -> int:
    n = len(arr)
    if n == 0 or target < arr[0] or target > arr[-1]:
        return -1

    fine_step = max(1, math.ceil(n ** (1 / 3)))
    coarse_step = max(1, fine_step * fine_step)

    c_start = 0
    c_end = min(coarse_step, n)
    while c_start < n and arr[c_end - 1] < target:
        c_start = c_end
        c_end = min(c_end + coarse_step, n)

    f_start = c_start
    f_end = min(f_start + fine_step, c_end)
    while f_start < c_end and arr[f_end - 1] < target:
        f_start = f_end
        f_end = min(f_end + fine_step, c_end)

    for i in range(f_start, f_end):
        if arr[i] == target:
            return i
        if arr[i] > target:
            return -1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 二阶跳跃查找：粗步长 n^(2/3) -> 细步长 n^(1/3) -> 块内线性扫
function twoLevelJumpSearch(arr, target) {
  const n = arr.length;
  let checks = 0;
  if (n === 0 || target < arr[0] || target > arr[n - 1]) {
    return { index: -1, checks };
  }

  const fineStep = Math.max(1, Math.ceil(Math.cbrt(n)));
  const coarseStep = Math.max(1, fineStep * fineStep);

  // 第 1 层：粗步长锁定大块 [cStart, cEnd)
  let cStart = 0;
  let cEnd = Math.min(coarseStep, n);
  while (cStart < n) {
    checks++;
    if (arr[cEnd - 1] >= target) break;
    cStart = cEnd;
    cEnd = Math.min(cEnd + coarseStep, n);
  }

  // 第 2 层：在大块内用细步长锁定小块 [fStart, fEnd)
  let fStart = cStart;
  let fEnd = Math.min(fStart + fineStep, cEnd);
  while (fStart < cEnd) {
    checks++;
    if (arr[fEnd - 1] >= target) break;
    fStart = fEnd;
    fEnd = Math.min(fEnd + fineStep, cEnd);
  }

  // 第 3 层：小块内线性扫描并早停
  for (let i = fStart; i < fEnd; i++) {
    checks++;
    if (arr[i] === target) return { index: i, checks };
    if (arr[i] > target) return { index: -1, checks };
  }
  return { index: -1, checks };
}

// 运行演示与 10,000 元素实测对比
const bigArr = Array.from({ length: 10000 }, (_, i) => i * 2);
const hitNearEnd = twoLevelJumpSearch(bigArr, 19996); // 下标 9998
const miss = twoLevelJumpSearch(bigArr, 19997);       // 奇数不存在
const tiny = twoLevelJumpSearch([42], 42);
console.log("10,000 元素查末尾 19996:", hitNearEnd, "(单层跳跃最坏约 200 次)");
console.log("缺失奇数 19997:", miss, "| 单元素 [42]:", tiny);
const ok =
  hitNearEnd.index === 9998 &&
  hitNearEnd.checks <= 70 &&
  miss.index === -1 &&
  tiny.index === 0;
console.log(ok ? "✅ 二阶多级跳跃查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function twoLevelJumpSearch(arr: readonly number[], target: number): number {
  const n = arr.length;
  if (n === 0 || target < arr[0] || target > arr[n - 1]) return -1;

  const fineStep = Math.max(1, Math.ceil(Math.cbrt(n)));
  const coarseStep = Math.max(1, fineStep * fineStep);

  let cStart = 0;
  let cEnd = Math.min(coarseStep, n);
  while (cStart < n && arr[cEnd - 1] < target) {
    cStart = cEnd;
    cEnd = Math.min(cEnd + coarseStep, n);
  }

  let fStart = cStart;
  let fEnd = Math.min(fStart + fineStep, cEnd);
  while (fStart < cEnd && arr[fEnd - 1] < target) {
    fStart = fEnd;
    fEnd = Math.min(fEnd + fineStep, cEnd);
  }

  for (let i = fStart; i < fEnd; i++) {
    if (arr[i] === target) return i;
    if (arr[i] > target) return -1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class TwoLevelJumpSearch {
    public static int search(int[] arr, int target) {
        int n = arr.length;
        if (n == 0 || target < arr[0] || target > arr[n - 1]) return -1;

        int fineStep = Math.max(1, (int) Math.ceil(Math.cbrt(n)));
        int coarseStep = Math.max(1, fineStep * fineStep);

        int cStart = 0, cEnd = Math.min(coarseStep, n);
        while (cStart < n && arr[cEnd - 1] < target) {
            cStart = cEnd;
            cEnd = Math.min(cEnd + coarseStep, n);
        }

        int fStart = cStart, fEnd = Math.min(fStart + fineStep, cEnd);
        while (fStart < cEnd && arr[fEnd - 1] < target) {
            fStart = fEnd;
            fEnd = Math.min(fEnd + fineStep, cEnd);
        }

        for (int i = fStart; i < fEnd; i++) {
            if (arr[i] == target) return i;
            if (arr[i] > target) return -1;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cmath>
#include <vector>

int twoLevelJumpSearch(const std::vector<int>& arr, int target) {
    int n = static_cast<int>(arr.size());
    if (n == 0 || target < arr[0] || target > arr[n - 1]) return -1;

    int fineStep = std::max(1, static_cast<int>(std::ceil(std::cbrt(n))));
    int coarseStep = std::max(1, fineStep * fineStep);

    int cStart = 0, cEnd = std::min(coarseStep, n);
    while (cStart < n && arr[cEnd - 1] < target) {
        cStart = cEnd;
        cEnd = std::min(cEnd + coarseStep, n);
    }

    int fStart = cStart, fEnd = std::min(fStart + fineStep, cEnd);
    while (fStart < cEnd && arr[fEnd - 1] < target) {
        fStart = fEnd;
        fEnd = std::min(fEnd + fineStep, cEnd);
    }

    for (int i = fStart; i < fEnd; ++i) {
        if (arr[i] == target) return i;
        if (arr[i] > target) return -1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

import "math"

func TwoLevelJumpSearch(arr []int, target int) int {
	n := len(arr)
	if n == 0 || target < arr[0] || target > arr[n-1] {
		return -1
	}

	fineStep := int(math.Ceil(math.Cbrt(float64(n))))
	if fineStep < 1 {
		fineStep = 1
	}
	coarseStep := fineStep * fineStep

	cStart, cEnd := 0, min(coarseStep, n)
	for cStart < n && arr[cEnd-1] < target {
		cStart = cEnd
		cEnd = min(cEnd+coarseStep, n)
	}

	fStart, fEnd := cStart, min(cStart+fineStep, cEnd)
	for fStart < cEnd && arr[fEnd-1] < target {
		fStart = fEnd
		fEnd = min(fEnd+fineStep, cEnd)
	}

	for i := fStart; i < fEnd; i++ {
		if arr[i] == target {
			return i
		}
		if arr[i] > target {
			return -1
		}
	}
	return -1
}
```

</details>


## Extensions of Block-Jumping

Beyond evolving upward into [Skip Lists](https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [B+ Trees](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), Jump Search has a powerhouse cousin: **Exponential Search (Galloping Search)**. Instead of a fixed $\sqrt{n}$ stride, it doubles the jump `1, 2, 4, 8, 16...` until passing `target`, then runs Binary Search inside `[bound / 2, min(bound, n - 1)]` in $O(\log i)$ time—the exact trick TimSort uses in Python and Java when merging lopsided runs.

## What to Learn Next

1. Compare fixed strides against value-based probing in [Interpolation Search](https://algo.codefather.cn/en/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Level up to multi-layer linked indexing with [Skip List](https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice block-and-sorted-range intuition on [Search Insert Position](https://algo.codefather.cn/en/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Search a 2D Matrix](https://algo.codefather.cn/en/problems/74-search-a-2d-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#704 Binary Search](https://leetcode.com/problems/binary-search/) (Easy)
- [#35 Search Insert Position](https://leetcode.com/problems/search-insert-position/) (Easy)
- [#74 Search a 2D Matrix](https://leetcode.com/problems/search-a-2d-matrix/) (Medium)
- [#1206 Design Skiplist](https://leetcode.com/problems/design-skiplist/) (Hard)

## Frequently Asked Questions

**Q: Does Jump Search require a sorted array, and can it work on descending arrays?**

Yes, the data must be monotonic. Standard Jump Search assumes ascending order; for descending arrays, simply flip the comparison operators.

**Q: Is Jump Search actually useful in real engineering or purely academic?**

On plain RAM arrays Binary Search wins, yet Jump Search's block-skipping pattern appears everywhere in production: database page directories, Parquet Row Group pruning, inverted-index skip blocks, and forward-only media.

**Q: When duplicate values exist, which index does Jump Search return?**

With the standard strict < jump condition and left-to-right block scan, Jump Search stops at the earliest block containing target and returns its first (leftmost) index.

**Q: What is the difference between Jump Search and Exponential Search?**

Jump Search uses a fixed √n stride followed by a linear block scan in O(√n). Exponential Search doubles the probe index (1, 2, 4, 8...) and finishes with Binary Search in O(log i), excelling on unbounded lists or targets near the start.

**Q: How does Jump Search connect to Skip Lists and Square Root Decomposition?**

Jump Search acts as a 2-level static Skip List with √n spacing; extending that to log n randomized layers yields Redis's Skip List. Meanwhile, grouping array ranges into √n blocks is the foundation of Square Root Decomposition.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
