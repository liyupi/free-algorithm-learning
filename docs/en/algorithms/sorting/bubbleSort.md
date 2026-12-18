# Bubble Sort (冒泡排序)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bubble Sort repeatedly compares neighboring elements and swaps any out-of-order pair so that the largest unsorted item rises to the right end on every pass, just like a bubble floating to the surface.

Its strengths are extreme simplicity, O(1) in-place memory, and stability when swapping strictly on greater-than; its weakness is O(n²) average and worst-case time, though adding an early-exit swapped flag drops already-sorted inputs to O(n).

While production systems use O(n log n) sorters for big datasets, Bubble Sort shines as the cleanest gateway into loop invariants, stability, inversion bounds, tiny nearly-sorted arrays, and parallel hardware sorting networks.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n²)` | `O(1)` | `O(n²)` |

![Bubble Sort Whiteboard Diagram](../../../../assets/whiteboard/bubbleSort-en.jpg)

## Organizing Books on a Desk

Imagine Yupi has 5 programming books stacked out of order on his desk with thicknesses `[5, 3, 4, 1, 2]` cm and wants them lined up from thinnest to thickest.

Suppose you can only compare two **adjacent** books at a time and swap them whenever the left one is thicker. After one sweep from left to right, no matter how messy the other books are, the thickest book `5` is guaranteed to reach the far right—just like the biggest bubble floating to the top of a glass.

That single idea is **Bubble Sort**. Once `5` locks into the last slot, Pass 2 only scans the first 4 books to float `4` into place, shrinking the unsorted prefix by one slot per pass until all elements stand in order.

## Why Adjacent Swaps Hit an $O(n^2)$ Ceiling

Bubble Sort looks delightfully simple and runs in-place with $O(1)$ extra memory. Why does it stall on large datasets?

Count the comparisons first. Pass 1 inspects `n - 1` pairs, Pass 2 inspects `n - 2`, down to `1` on the last pass:

$$\text{Total Comparisons} = (n - 1) + (n - 2) + \dots + 1 = \frac{n(n - 1)}{2}$$

On 10 items that is just 45 comparisons. On 100,000 items it explodes to nearly 5 billion operations.

An even deeper insight comes from **inversions**—pairs of indices `(p, q)` where `p < q` yet `arr[p] > arr[q]`. A reversed array contains $n(n - 1)/2$ inversions, and a random permutation averages $n(n - 1)/4$.

**Because Bubble Sort swaps only adjacent elements, every swap removes at most one single inversion.** That mathematical cap guarantees $\Theta(n^2)$ average and worst-case work for any adjacent-only sorter. Breaking that barrier requires long-distance leaps, which leads directly to [Shell Sort](https://algo.codefather.cn/en/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Quick Sort](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Step-by-Step Trace and Stability

Let's walk through `[5, 3, 4, 1, 2]` pass by pass.

![Pass-by-pass suffix locking and strict greater-than preserving stability in Bubble Sort](../../../../assets/whiteboard/bubbleSort-pass-trace-en.jpg)

| Pass | Adjacent Comparisons & Swaps | Array After Pass | Locked Suffix |
| --- | --- | --- | --- |
| Pass 1 | `5` swaps past `3, 4, 1, 2` (4 swaps) | `[3, 4, 1, 2, 5]` | `[5]` |
| Pass 2 | `3 < 4` stays; `4` swaps past `1, 2` (2 swaps) | `[3, 1, 2, 4, 5]` | `[4, 5]` |
| Pass 3 | `3` swaps past `1, 2` (2 swaps) | `[1, 2, 3, 4, 5]` | `[3, 4, 5]` |
| Pass 4 | Compare `1 < 2`, zero swaps, exit early | `[1, 2, 3, 4, 5]` | All sorted |

Notice Pass 4: the array was already completely sorted after Pass 3. Tracking a boolean `swapped` flag lets the loop break immediately after any pass with zero swaps, cutting best-case time on already-sorted input down to **$O(n)$**.

Also notice **stability**. Because we only swap when `arr[j] > arr[j + 1]` (strictly greater), two equal items `3a` and `3b` never cross each other. Their original relative order stays intact, making Bubble Sort a stable sort.

| Metric | Result | Why |
| --- | --- | --- |
| Best Time | $O(n)$ | Single sweep exits via `swapped` flag on sorted input |
| Average Time | $O(n^2)$ | Average $n(n-1)/4$ inversions, 1 removed per swap |
| Worst Time | $O(n^2)$ | Reversed input performs $n(n-1)/2$ swaps |
| Extra Space | $O(1)$ | Pure in-place adjacent swaps |
| Stability | Stable | Strict `>` never reorders equal keys |

## Where Bubble Sort Ideas Still Matter in Engineering

You will rarely deploy plain Bubble Sort on large production tables, yet its mechanics show up in four distinct places.

In teaching and interview fundamentals, Bubble Sort is the cleanest sandbox for mastering loop invariants, off-by-one guards, stability proofs, and inversion-count lower bounds.

For tiny, almost-sorted lists—such as re-ordering a 6-item UI toolbar after one drag gesture or refreshing a tiny calibration table on a microcontroller—early-exit Bubble Sort finishes in one or two tiny sweeps with zero recursion stack overhead.

In computer graphics rasterization, scanline polygon fill keeps an Active Edge Table sorted by X-coordinate. Moving down by one scanline barely disturbs edge order, so one adjacent-swap cleanup pass fixes local crossings cheaply.

Finally, in parallel hardware and SIMD circuits, splitting adjacent comparisons into alternating odd and even phases yields **Odd-Even Transposition Sort**, where hundreds of hardware comparators execute simultaneously in a single clock cycle.

## Bubble vs. Selection vs. Insertion Sort

Beginners often lump Bubble Sort, [Selection Sort](https://algo.codefather.cn/en/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Insertion Sort](https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) together because all three average $O(n^2)$ time and $O(1)$ space. Their real-world memory costs differ sharply.

![Bubble Sort 3-write swap vs. Insertion Sort 1-write shift memory cost](../../../../assets/whiteboard/bubbleSort-vs-insertion-en.jpg)

Bubble Sort writes memory three times per swap and performs $O(n^2)$ swaps in the worst case. Selection Sort cuts total swaps to at most `n - 1`, yet always spends $O(n^2)$ comparisons even on sorted input and breaks stability via long-range swaps. Insertion Sort shifts elements with one assignment per step—roughly one-third the writes of Bubble Sort—while staying stable and $O(n)$ adaptive, which is why real standard libraries choose Insertion Sort for small subarrays.

## Build Basic Bubble Sort, Then Optimize the Boundary

Let's code Bubble Sort in two steps: first the clean textbook version to lock down loop bounds, then an optimized edition with early termination and dynamic right-boundary contraction.

![Last-swap boundary contraction skipping an already-sorted tail in one jump](../../../../assets/whiteboard/bubbleSort-early-exit-en.jpg)

### 1. Standard Basic Bubble Sort

Watch the inner upper bound `n - 1 - i`: since the body compares `arr[j]` with `arr[j + 1]`, stopping before `n - 1 - i` prevents both out-of-bounds reads and redundant checks against the already-locked suffix. Switch between 6 languages below, or click **Run** on JavaScript to execute the self-tests including a stability check.

#### 💻 Basic Stable Bubble Sort

<details open>
<summary><b>Python</b></summary>

```python
def bubble_sort_basic(arr: list[int]) -> list[int]:
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - 1 - i):
            # 严格使用 > 保持排序稳定性
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bubbleSortBasic(arr) {
  const n = arr.length;
  // 共需最多 n - 1 轮，每轮把未排序区间最大值推到末尾
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      // 严格使用 > 才能保证相等元素不交换，守住稳定性
      if (arr[j] > arr[j + 1]) {
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
      }
    }
  }
  return arr;
}

// 稳定性校验：给相同数值打上原始标签
function bubbleSortByKey(items) {
  const n = items.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      if (items[j].val > items[j + 1].val) {
        const tmp = items[j];
        items[j] = items[j + 1];
        items[j + 1] = tmp;
      }
    }
  }
  return items;
}

const sample = [5, 3, 4, 1, 2];
const sorted = bubbleSortBasic(sample.slice());
const empty = bubbleSortBasic([]);
const single = bubbleSortBasic([7]);
const tagged = bubbleSortByKey([
  { val: 3, tag: "a" },
  { val: 1, tag: "x" },
  { val: 3, tag: "b" },
]);

console.log("原数组:", JSON.stringify(sample), "-> 排序后:", JSON.stringify(sorted));
console.log("稳定性验证:", tagged.map((x) => x.val + x.tag).join(", "));

const ok =
  JSON.stringify(sorted) === "[1,2,3,4,5]" &&
  JSON.stringify(empty) === "[]" &&
  JSON.stringify(single) === "[7]" &&
  tagged[1].tag === "a" &&
  tagged[2].tag === "b";
console.log(ok ? "✅ 基础冒泡排序与稳定性校验全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function bubbleSortBasic(arr: number[]): number[] {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BubbleSortBasic {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int tmp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = tmp;
                }
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

void bubbleSortBasic(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int i = 0; i < n - 1; ++i) {
        for (int j = 0; j < n - 1 - i; ++j) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
            }
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func BubbleSortBasic(arr []int) {
	n := len(arr)
	for i := 0; i < n-1; i++ {
		for j := 0; j < n-1-i; j++ {
			if arr[j] > arr[j+1] {
				arr[j], arr[j+1] = arr[j+1], arr[j]
			}
		}
	}
}
```

</details>


### 2. Early Exit Plus Last-Swap Boundary Contraction

What if an array looks like `[3, 1, 2, 4, 5, 6, 7]`, where the entire right half is already sorted? Recording `lastSwapIndex`—the rightmost position where a swap occurred—lets us jump the unsorted right boundary `bound` straight back to `lastSwapIndex` instead of shrinking by only 1 each pass. If no swap happens at all, `bound` becomes `0` and the loop stops immediately.

#### 💻 Early-Exit & Last-Swap Boundary Bubble Sort

<details open>
<summary><b>Python</b></summary>

```python
def bubble_sort_optimized(arr: list[int]) -> list[int]:
    bound = len(arr) - 1
    while bound > 0:
        last_swap = 0
        for j in range(bound):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                last_swap = j
        # 无交换时 last_swap 为 0 直接结束；有交换则一步收缩右边界
        bound = last_swap
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bubbleSortOptimized(arr) {
  let bound = arr.length - 1;
  let comparisons = 0;

  // bound 记录本轮需要扫描的最右边界，初始为 n - 1
  while (bound > 0) {
    let lastSwapIndex = 0;
    for (let j = 0; j < bound; j++) {
      comparisons++;
      if (arr[j] > arr[j + 1]) {
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
        lastSwapIndex = j;
      }
    }
    // 若整轮零交换，lastSwapIndex 保持 0，循环直接提前结束
    // 否则下一轮直接跳过 lastSwapIndex 右侧已有序后缀
    bound = lastSwapIndex;
  }
  return { result: arr, comparisons };
}

const alreadySorted = [1, 2, 3, 4, 5, 6, 7];
const tailSorted = [3, 1, 2, 4, 5, 6, 7];
const reversed = [5, 4, 3, 2, 1];

const r1 = bubbleSortOptimized(alreadySorted.slice());
const r2 = bubbleSortOptimized(tailSorted.slice());
const r3 = bubbleSortOptimized(reversed.slice());

console.log("已有序输入比较次数:", r1.comparisons, "(仅 1 轮 O(n) 结束)");
console.log("尾部已有序比较次数:", r2.comparisons, "结果:", JSON.stringify(r2.result));
console.log("完全逆序排序结果:", JSON.stringify(r3.result));

const ok =
  r1.comparisons === 6 &&
  JSON.stringify(r2.result) === "[1,2,3,4,5,6,7]" &&
  r2.comparisons < 12 &&
  JSON.stringify(r3.result) === "[1,2,3,4,5]";
console.log(ok ? "✅ 优化版冒泡排序自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function bubbleSortOptimized(arr: number[]): number[] {
  let bound = arr.length - 1;
  while (bound > 0) {
    let lastSwapIndex = 0;
    for (let j = 0; j < bound; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        lastSwapIndex = j;
      }
    }
    bound = lastSwapIndex;
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BubbleSortOptimized {
    public static void sort(int[] arr) {
        int bound = arr.length - 1;
        while (bound > 0) {
            int lastSwap = 0;
            for (int j = 0; j < bound; j++) {
                if (arr[j] > arr[j + 1]) {
                    int tmp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = tmp;
                    lastSwap = j;
                }
            }
            bound = lastSwap;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

void bubbleSortOptimized(std::vector<int>& arr) {
    int bound = static_cast<int>(arr.size()) - 1;
    while (bound > 0) {
        int lastSwap = 0;
        for (int j = 0; j < bound; ++j) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
                lastSwap = j;
            }
        }
        bound = lastSwap;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func BubbleSortOptimized(arr []int) {
	bound := len(arr) - 1
	for bound > 0 {
		lastSwap := 0
		for j := 0; j < bound; j++ {
			if arr[j] > arr[j+1] {
				arr[j], arr[j+1] = arr[j+1], arr[j]
				lastSwap = j
			}
		}
		bound = lastSwap
	}
}
```

</details>


Run the JavaScript tab above to observe how dramatically boundary contraction cuts comparisons on partially sorted data.

## Notable Variants of Bubble Sort

**Cocktail Shaker Sort** sweeps left-to-right to push large values ("rabbits") right, then sweeps right-to-left to pull tiny values stuck near the end ("turtles") left quickly. **Odd-Even Sort** splits adjacent swaps into parallelizable odd/even phases for multicore and hardware pipelines. **Comb Sort** starts with wide comparison gaps shrinking by ~`1.3` down to `1`, echoing [Shell Sort](https://algo.codefather.cn/en/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to break past $O(n^2)$.

## What to Learn Next

1. Compare Bubble Sort side by side with [Selection Sort](https://algo.codefather.cn/en/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Insertion Sort](https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to master the elementary sorting trade-offs.
2. Jump into $O(n \log n)$ production workhorses with [Quick Sort](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice in-place element movement on [Move Zeroes](https://algo.codefather.cn/en/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and 3-way partitioning on [Sort Colors](https://algo.codefather.cn/en/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#912 Sort an Array](https://leetcode.com/problems/sort-an-array/) (Medium)
- [#283 Move Zeroes](https://leetcode.com/problems/move-zeroes/) (Easy)
- [#75 Sort Colors](https://leetcode.com/problems/sort-colors/) (Medium)
- [#88 Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) (Easy)

## Frequently Asked Questions

**Q: What are the time and space complexities of Bubble Sort?**

Bubble Sort runs in O(n²) average and worst-case time, and O(n) best-case time with an early-exit flag. Because it sorts in-place, auxiliary space is O(1).

**Q: Is Bubble Sort stable, and how do you keep it stable in code?**

Yes, Bubble Sort is stable as long as you swap strictly on arr[j] > arr[j + 1] so equal elements never cross each other.

**Q: Besides the early-exit flag, what other optimizations improve Bubble Sort?**

Two classic optimizations are last-swap boundary contraction (skipping the entire already-sorted suffix in one jump) and Cocktail Shaker Sort (alternating left-to-right and right-to-left passes to move trailing small elements faster).

**Q: Both are O(n²) — why is Insertion Sort much faster than Bubble Sort in practice?**

Bubble Sort performs 3 assignments per swap, whereas Insertion Sort shifts elements using 1 assignment per step and stops immediately upon finding the insertion spot, cutting memory writes roughly by two-thirds.

**Q: Why do interviewers still ask about Bubble Sort if production code uses O(n log n) sorters?**

Interviewers use it to test clean loop boundaries, early-exit optimization awareness, stability reasoning, and whether you can explain the O(n²) inversion barrier before transitioning to O(n log n) algorithms.

**Q: What is Cocktail Shaker Sort and what Bubble Sort flaw does it fix?**

Cocktail Shaker Sort alternates forward and backward sweeps. It fixes the 'turtle' problem (such as [2, 3, 4, 5, 1]) where a small trailing item moves left by only 1 slot per pass in unidirectional Bubble Sort.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
