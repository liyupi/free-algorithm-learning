# Interpolation Search (插值查找)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Interpolation Search upgrades Binary Search by estimating the probe index proportionally from where the target falls between arr[low] and arr[high]—just like opening a dictionary near the front for "apple" and near the back for "zebra". On uniformly distributed sorted arrays, it averages an astonishing O(log log n) time in O(1) space.

Its superpower is ultra-few probes on massive uniform datasets (~5 probes for 1 billion uniform keys); its Achilles' heel is extreme sensitivity to skew, where exponential or clustered values degrade it to O(n), alongside higher per-probe multiply/divide arithmetic cost.

Uniform timestamp indexing, sequential ID lookups, and modern Learned Indexes all share this linear-estimation DNA. Always protect production code with four guards: range clamping, zero-denominator handling, 64-bit overflow prevention, and binary-search fallback on skewed inputs.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(log log n)` | `O(1)` | `O(n)` |

![Interpolation Search Whiteboard Diagram](../../../../assets/whiteboard/interpolationSearch-en.jpg)

## Dictionary Intuition Behind Proportional Probing

When you open a thick English dictionary to look up "apple", you flip near the very front; to look up "zebra", you flip near the back cover. Nobody mechanically opens straight to the letter "M" every time like [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) does.

Turning that proportional estimation instinct into code gives you **Interpolation Search**.

## Deriving the Interpolation Probe Formula

Binary Search hardcodes the split ratio at $\frac{1}{2}$. Interpolation Search replaces $\frac{1}{2}$ with the target's actual proportional position between `arr[low]` and `arr[high]`:

![Similar-triangle geometry deriving the linear interpolation index formula from endpoints](../../../../assets/whiteboard/interpolationSearch-formula-ratio-en.jpg)

$$\text{pos} = \text{low} + \left\lfloor \frac{\text{target} - \text{arr}[\text{low}]}{\text{arr}[\text{high}] - \text{arr}[\text{low}]} \times (\text{high} - \text{low}) \right\rfloor$$

On perfectly linear sequences (`[10, 20, 30, ..., 100]`), this formula hits the exact slot in **1 single probe**. On general uniformly distributed sorted data, each probe narrows the uncertainty window from $n$ to roughly $\sqrt{n}$, yielding **$O(\log \log n)$** average time—only ~5 probes across 1 billion uniform keys instead of Binary Search's 30!

The catch is **skewed data**. On exponential inputs like `[1, 2, 4, 8, ..., 10^9]` or arrays with one giant tail outlier, the huge denominator pins the ratio near `0`, stepping `pos` forward one slot at a time and collapsing to **$O(n)$**.

| Metric | Result | Why |
| --- | --- | --- |
| Best Time | $O(1)$ | First proportional probe hits directly |
| Average Time (Uniform) | $O(\log \log n)$ | Each step shrinks candidate span from $n$ to $\sim \sqrt{n}$ |
| Worst Time (Skewed) | $O(n)$ | Extreme outliers bias the slope, shrinking by 1 per step |
| Extra Space | $O(1)$ | Iterative arithmetic with zero extra buffers |
| Per-Probe Cost | Moderate (mul/div) | Slower than a 1-cycle bit shift `>> 1` |

## Step-by-Step Trace on Uniform vs. Skewed Data

First, search `47` in the nearly uniform array `[10, 14, 19, 31, 47, 52, 68, 79, 86, 100]`.

![2-step convergence on uniform data vs. O(n) single-step crawl on an outlier-skewed array](../../../../assets/whiteboard/interpolationSearch-uniform-vs-skewed-en.jpg)

| Round | `low` (val) | `high` (val) | Estimated `pos` | `arr[pos]` & Update |
| --- | --- | --- | --- | --- |
| 1 | `0` (`10`) | `9` (`100`) | `0 + floor((47 - 10) * 9 / 90) = 3` | `arr[3] = 31 < 47` → `low = 4` |
| 2 | `4` (`47`) | `9` (`100`) | `4 + floor((47 - 47) * 5 / 53) = 4` | `arr[4] = 47 == 47` → Return `4` |

Now swap the last element to an outlier `[1, 2, 3, 4, 5, 6, 7, 8, 9, 100000]` and search `7`: Round 1 computes `pos = 0`, Round 2 computes `pos = 1`, crawling linearly all the way to index `6`.

## Four Safety Guards You Must Never Skip

Production-grade Interpolation Search needs four explicit safety rails:

1. **Range Guard**: loop while `low <= high && target >= arr[low] && target <= arr[high]`, otherwise an out-of-range target produces an out-of-bounds `pos`.
2. **Divide-by-Zero Guard**: when duplicates make `arr[low] === arr[high]`, return `arr[low] === target ? low : -1` before dividing.
3. **64-Bit Overflow Guard**: multiplying `(target - arr[low]) * (high - low)` easily overflows 32-bit integers in Java, C++, and Go—widen to 64-bit `long`/`int64` first.
4. **Binary Fallback Guard**: if a probe fails to cut the remaining span at least in half, run one midpoint step so worst-case time stays strictly $O(\log n)$.

## Four Production Engineering Use Cases

Interpolation Search shines whenever keys are large, roughly uniform, and every probe carries real I/O cost:

1. **Time-series databases (Prometheus, InfluxDB)**: regular 1-second sensor timestamps form near-linear sequences where proportional probing locates target pages in 1–2 reads.
2. **Static sequential archives**: phone prefixes, ZIP tables, and immutable auto-increment ID partitions on disk save costly page seeks.
3. **Scientific & signal lookup tables (LUTs)**: calibrated evenly spaced sensor curves map directly to neighboring brackets.
4. **Learned Indexes (RMI / PGM-Index)**: Interpolation Search is literally a single linear model $y = ax + b$ predicting key positions; modern Learned Indexes extend this into piecewise-linear models replacing bulky upper [B+ Tree](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) levels.

## Interpolation vs. Binary vs. Jump Search

| Dimension | [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | Interpolation Search | [Jump Search](https://algo.codefather.cn/en/algorithms/search/jumpSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) |
| --- | --- | --- | --- |
| Uniform huge data | $O(\log n)$ | **$O(\log \log n)$** | $O(\sqrt{n})$ |
| Skewed / clustered data | **Guaranteed $O(\log n)$** | $O(n)$ without fallback | Guaranteed $O(\sqrt{n})$ |
| Per-step CPU math | 1-cycle shift | Integer mul/div | Simple addition |
| Default choice | **Safe general default** | Huge uniform I/O-heavy data | Forward-only media |

For small RAM arrays, Binary Search's tiny arithmetic constant usually wins; for unsorted exact lookups, use [Hash Search](https://algo.codefather.cn/en/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Safe Interpolation Search, Then Upgrade to Adaptive Hybrid

![Hybrid Interpolation Search triggering a binary midpoint fallback whenever a probe fails to halve the span](../../../../assets/whiteboard/interpolationSearch-hybrid-fallback-en.jpg)

### 1. Start With Overflow-Safe and Zero-Safe Interpolation Search

Notice how Java (`long`), C++ (`long long`), and Go (`int64`) widen the numerator product to stay 100% overflow-free, and how equal-value arrays like `[5, 5, 5, 5]` exit safely without dividing by zero.

#### 💻 Overflow-Safe & Zero-Safe Interpolation Search

<details open>
<summary><b>Python</b></summary>

```python
def interpolation_search(arr: list[int], target: int) -> int:
    low, high = 0, len(arr) - 1

    while low <= high and arr[low] <= target <= arr[high]:
        if arr[low] == arr[high]:
            return low if arr[low] == target else -1

        pos = low + ((target - arr[low]) * (high - low)) // (arr[high] - arr[low])
        if arr[pos] == target:
            return pos
        if arr[pos] < target:
            low = pos + 1
        else:
            high = pos - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function interpolationSearch(arr, target) {
  let low = 0;
  let high = arr.length - 1;

  // 护栏 1：必须检查 target 落在 [arr[low], arr[high]] 内防越界
  while (low <= high && target >= arr[low] && target <= arr[high]) {
    // 护栏 2：拦截分母为 0（单元素或全相等区间）
    if (arr[low] === arr[high]) {
      return arr[low] === target ? low : -1;
    }

    // 按数值比例估算探测下标，并用 clamp 保证严格落在 [low, high]
    const ratio = (target - arr[low]) / (arr[high] - arr[low]);
    const pos = Math.min(high, Math.max(low, low + Math.floor(ratio * (high - low))));

    if (arr[pos] === target) return pos;
    if (arr[pos] < target) low = pos + 1;
    else high = pos - 1;
  }
  return -1;
}

// 运行演示与自测
const uniform = [10, 14, 19, 31, 47, 52, 68, 79, 86, 100];
const allEqual = [5, 5, 5, 5, 5];
const r1 = interpolationSearch(uniform, 47);
const r2 = interpolationSearch(uniform, 100);
const r3 = interpolationSearch(uniform, 50);
const r4 = interpolationSearch(allEqual, 5);
const r5 = interpolationSearch(allEqual, 8);
const r6 = interpolationSearch([], 1);
console.log("查 47:", r1, "| 查尾 100:", r2, "| 缺失 50:", r3, "| 全相等命中:", r4, "| 全相等缺失:", r5);
const ok = r1 === 4 && r2 === 9 && r3 === -1 && r4 === 0 && r5 === -1 && r6 === -1;
console.log(ok ? "✅ 安全版插值查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function interpolationSearch(arr: readonly number[], target: number): number {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high && target >= arr[low] && target <= arr[high]) {
    if (arr[low] === arr[high]) {
      return arr[low] === target ? low : -1;
    }
    const ratio = (target - arr[low]) / (arr[high] - arr[low]);
    const pos = Math.min(high, Math.max(low, low + Math.floor(ratio * (high - low))));
    if (arr[pos] === target) return pos;
    if (arr[pos] < target) low = pos + 1;
    else high = pos - 1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class InterpolationSearchSafe {
    public static int search(int[] arr, int target) {
        int low = 0, high = arr.length - 1;

        while (low <= high && target >= arr[low] && target <= arr[high]) {
            if (arr[low] == arr[high]) {
                return arr[low] == target ? low : -1;
            }
            // 使用 long 防止乘法溢出 32 位整数上限
            long num = (long) (target - arr[low]) * (high - low);
            long den = (long) arr[high] - arr[low];
            int pos = low + (int) (num / den);

            if (arr[pos] == target) return pos;
            if (arr[pos] < target) low = pos + 1;
            else high = pos - 1;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

int interpolationSearch(const std::vector<int>& arr, int target) {
    int low = 0, high = static_cast<int>(arr.size()) - 1;

    while (low <= high && target >= arr[low] && target <= arr[high]) {
        if (arr[low] == arr[high]) {
            return arr[low] == target ? low : -1;
        }
        // 使用 long long 防止分子相乘溢出
        long long num = static_cast<long long>(target - arr[low]) * (high - low);
        long long den = static_cast<long long>(arr[high]) - arr[low];
        int pos = low + static_cast<int>(num / den);

        if (arr[pos] == target) return pos;
        if (arr[pos] < target) low = pos + 1;
        else high = pos - 1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func InterpolationSearch(arr []int, target int) int {
	low, high := 0, len(arr)-1

	for low <= high && target >= arr[low] && target <= arr[high] {
		if arr[low] == arr[high] {
			if arr[low] == target {
				return low
			}
			return -1
		}
		// 统一转 int64 杜绝 32 位乘法溢出
		num := int64(target-arr[low]) * int64(high-low)
		den := int64(arr[high] - arr[low])
		pos := low + int(num/den)

		if arr[pos] == target {
			return pos
		}
		if arr[pos] < target {
			low = pos + 1
		} else {
			high = pos - 1
		}
	}
	return -1
}
```

</details>


### 2. Upgrade to Skew-Proof Hybrid Interpolation-Binary Search

Whenever an interpolation probe leaves more than half of the previous interval intact, one fallback Binary Search step immediately cuts the interval in half—combining $O(\log \log n)$ speed on uniform arrays with a hard $O(\log n)$ cap on adversarial skewed arrays!

#### 💻 Skew-Proof Hybrid Interpolation-Binary Search

<details open>
<summary><b>Python</b></summary>

```python
def hybrid_interpolation_search(arr: list[int], target: int) -> int:
    low, high = 0, len(arr) - 1

    while low <= high and arr[low] <= target <= arr[high]:
        if arr[low] == arr[high]:
            return low if arr[low] == target else -1

        prev_span = high - low + 1
        pos = low + ((target - arr[low]) * (high - low)) // (arr[high] - arr[low])
        if arr[pos] == target:
            return pos
        if arr[pos] < target:
            low = pos + 1
        else:
            high = pos - 1

        if low <= high and (high - low + 1) > (prev_span // 2):
            mid = low + (high - low) // 2
            if arr[mid] == target:
                return mid
            if arr[mid] < target:
                low = mid + 1
            else:
                high = mid - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 混合插值查找：均匀数据 O(log log n)，偏斜数据靠二分兜底严格 O(log n)
function hybridInterpolationSearch(arr, target) {
  let low = 0;
  let high = arr.length - 1;
  let probes = 0;

  while (low <= high && target >= arr[low] && target <= arr[high]) {
    if (arr[low] === arr[high]) {
      probes++;
      return { index: arr[low] === target ? low : -1, probes };
    }

    const prevSpan = high - low + 1;
    const ratio = (target - arr[low]) / (arr[high] - arr[low]);
    const pos = Math.min(high, Math.max(low, low + Math.floor(ratio * (high - low))));
    probes++;

    if (arr[pos] === target) return { index: pos, probes };
    if (arr[pos] < target) low = pos + 1;
    else high = pos - 1;

    // 如果本次插值探测未能把区间砍掉一半，立刻补 1 次二分中点强制缩半
    if (low <= high && high - low + 1 > (prevSpan >> 1)) {
      const mid = low + ((high - low) >> 1);
      probes++;
      if (arr[mid] === target) return { index: mid, probes };
      if (arr[mid] < target) low = mid + 1;
      else high = mid - 1;
    }
  }
  return { index: -1, probes };
}

// 构造 1,000 元素的均匀数组 vs 极端离群偏斜数组同场对比
const uniform = Array.from({ length: 1000 }, (_, i) => i * 10);
const skewed = Array.from({ length: 999 }, (_, i) => i + 1);
skewed.push(1000000000); // 末尾巨型离群值，纯插值查 700 会爬 700 次！

const rUniform = hybridInterpolationSearch(uniform, 7320);
const rSkewed = hybridInterpolationSearch(skewed, 700);
const rMiss = hybridInterpolationSearch(skewed, 500000);
console.log("均匀数组查 7320:", rUniform);
console.log("极端偏斜查 700:", rSkewed, "(纯插值需 ~700 步，混合版锁死 O(log n))");
console.log("缺失值 500000:", rMiss);
const ok =
  rUniform.index === 732 &&
  rUniform.probes <= 2 &&
  rSkewed.index === 699 &&
  rSkewed.probes <= 24 &&
  rMiss.index === -1;
console.log(ok ? "✅ 防偏斜混合插值查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function hybridInterpolationSearch(arr: readonly number[], target: number): number {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high && target >= arr[low] && target <= arr[high]) {
    if (arr[low] === arr[high]) {
      return arr[low] === target ? low : -1;
    }
    const prevSpan = high - low + 1;
    const ratio = (target - arr[low]) / (arr[high] - arr[low]);
    const pos = Math.min(high, Math.max(low, low + Math.floor(ratio * (high - low))));

    if (arr[pos] === target) return pos;
    if (arr[pos] < target) low = pos + 1;
    else high = pos - 1;

    if (low <= high && high - low + 1 > (prevSpan >> 1)) {
      const mid = low + ((high - low) >> 1);
      if (arr[mid] === target) return mid;
      if (arr[mid] < target) low = mid + 1;
      else high = mid - 1;
    }
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class HybridInterpolationSearch {
    public static int search(int[] arr, int target) {
        int low = 0, high = arr.length - 1;

        while (low <= high && target >= arr[low] && target <= arr[high]) {
            if (arr[low] == arr[high]) {
                return arr[low] == target ? low : -1;
            }
            int prevSpan = high - low + 1;
            long num = (long) (target - arr[low]) * (high - low);
            long den = (long) arr[high] - arr[low];
            int pos = low + (int) (num / den);

            if (arr[pos] == target) return pos;
            if (arr[pos] < target) low = pos + 1;
            else high = pos - 1;

            if (low <= high && (high - low + 1) > (prevSpan >>> 1)) {
                int mid = low + ((high - low) >>> 1);
                if (arr[mid] == target) return mid;
                if (arr[mid] < target) low = mid + 1;
                else high = mid - 1;
            }
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

int hybridInterpolationSearch(const std::vector<int>& arr, int target) {
    int low = 0, high = static_cast<int>(arr.size()) - 1;

    while (low <= high && target >= arr[low] && target <= arr[high]) {
        if (arr[low] == arr[high]) {
            return arr[low] == target ? low : -1;
        }
        int prevSpan = high - low + 1;
        long long num = static_cast<long long>(target - arr[low]) * (high - low);
        long long den = static_cast<long long>(arr[high]) - arr[low];
        int pos = low + static_cast<int>(num / den);

        if (arr[pos] == target) return pos;
        if (arr[pos] < target) low = pos + 1;
        else high = pos - 1;

        if (low <= high && (high - low + 1) > (prevSpan >> 1)) {
            int mid = low + ((high - low) >> 1);
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func HybridInterpolationSearch(arr []int, target int) int {
	low, high := 0, len(arr)-1

	for low <= high && target >= arr[low] && target <= arr[high] {
		if arr[low] == arr[high] {
			if arr[low] == target {
				return low
			}
			return -1
		}
		prevSpan := high - low + 1
		num := int64(target-arr[low]) * int64(high-low)
		den := int64(arr[high] - arr[low])
		pos := low + int(num/den)

		if arr[pos] == target {
			return pos
		}
		if arr[pos] < target {
			low = pos + 1
		} else {
			high = pos - 1
		}

		if low <= high && (high-low+1) > (prevSpan>>1) {
			mid := low + (high-low)/2
			if arr[mid] == target {
				return mid
			}
			if arr[mid] < target {
				low = mid + 1
			} else {
				high = mid - 1
			}
		}
	}
	return -1
}
```

</details>


## Modern Evolution of Interpolation Search

Researchers pushed proportional estimation further through **Quadratic Interpolation Search (TIP)** for mildly curved distributions and **Piecewise-Linear Learned Indexes (PGM-Index)** that fit error-bounded linear segments over real-world keys, shrinking index memory while outperforming classic [B+ Trees](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) on read-heavy workloads.

## What to Learn Next

1. Revisit [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to contrast steady halving against proportional estimation.
2. Jump into [Hash Search](https://algo.codefather.cn/en/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to see how hashing reaches $O(1)$ without requiring sorted order at all.
3. Practice ordered-search boundaries on [Search Insert Position](https://algo.codefather.cn/en/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Search a 2D Matrix](https://algo.codefather.cn/en/problems/74-search-a-2d-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#704 Binary Search](https://leetcode.com/problems/binary-search/) (Easy)
- [#35 Search Insert Position](https://leetcode.com/problems/search-insert-position/) (Easy)
- [#74 Search a 2D Matrix](https://leetcode.com/problems/search-a-2d-matrix/) (Medium)

## Frequently Asked Questions

**Q: Why does Interpolation Search average O(log log n), and how fast is that?**

Under uniform distribution, estimation error around the true rank scales as ~√n, effectively taking the square root of the search span each probe—which takes log₂(log₂ n) iterations (~5 probes for 1 billion uniform keys vs 30 for binary search).

**Q: Why do production implementations pair Interpolation Search with Binary Search fallback?**

Real data often contains clusters or outliers that can collapse pure Interpolation Search to O(n). Adding a binary midpoint step whenever a probe fails to halve the span guarantees O(log n) worst-case while keeping O(log log n) speed on uniform ranges.

**Q: Can Interpolation Search be used on sorted string arrays?**

Not directly, because strings lack subtraction/division; you can map fixed-length prefixes to unsigned integers to interpolate, yet natural words are non-uniformly distributed across letters, making Binary Search or Tries safer.

**Q: Does Interpolation Search automatically find the leftmost index when duplicates exist?**

Standard Interpolation Search returns on the first hit, which may land in the middle of a duplicate run. To guarantee the leftmost index, refine leftward with exponential/binary search or use binary lowerBound directly.

**Q: What is the most common integer overflow bug when coding Interpolation Search in Java or C++?**

The numerator product (target - arr[low]) * (high - low) easily exceeds 2^31 - 1 even for moderate arrays and key ranges. Always cast to 64-bit long / long long / int64 before multiplying.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
