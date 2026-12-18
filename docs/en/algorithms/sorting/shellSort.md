# Shell Sort (希尔排序)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Shell Sort (diminishing increment sort) upgrades Insertion Sort by comparing and shifting elements separated by a large stride gap, shrinking gap step by step until a final gap = 1 pass finishes the array.

It was the first algorithm in history to break the O(n²) barrier while keeping O(1) in-place space and zero recursion stack, averaging roughly O(n^1.3) with strong gap sequences like Knuth or Ciura—at the cost of instability from cross-group jumps.

Thanks to its tiny code footprint and stack-free execution, Shell Sort remains handy in memory-constrained embedded firmware, kernel utilities, and medium-sized in-place sorting tasks.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n^1.3)` | `O(1)` | `O(n²)` |

![Shell Sort Whiteboard Diagram](../../../../assets/whiteboard/shellSort-en.jpg)

## Breaking Insertion Sort's One-Step Bottleneck

[Insertion Sort](https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) flies on nearly sorted arrays, yet stalls hard on a reversed list like `[8, 5, 9, 2, 6, 1]`. The smallest value `1` sits at the far end and can crawl left only one slot at a time, taking $n - 1$ shifts just to reach index `0`.

In 1959, Donald Shell asked a brilliant question: what if we take big strides first so distant elements jump close to their homes, turning ugly reversed input into a nearly sorted array before a final `gap = 1` Insertion Sort sweeps up?

## How Diminishing Gaps Work

**Shell Sort** generalizes Insertion Sort by introducing a shrinking step size `gap`. Elements spaced `gap` indices apart form interleaved groups, and each group runs Insertion Sort in-place.

![In-place interleaved scanning by stride gap without allocating separate subarrays](../../../../assets/whiteboard/shellSort-gap-groups-en.jpg)

Trace `[8, 5, 9, 2, 6, 1]` starting at `gap = 3`:

| Stride `gap` | Interleaved Groups After Insertion Sort | Full Array State |
| --- | --- | --- |
| `gap = 3` | `[8, 2]` -> `[2, 8]`, `[5, 6]` stays, `[9, 1]` -> `[1, 9]` | `[2, 5, 1, 8, 6, 9]` |
| `gap = 1` | Standard insertion moves `1` to index `0` and `6` before `8` | `[1, 2, 5, 6, 8, 9]` |

In one `gap = 3` pass, tiny values `1` and `2` vault to the front while `8` and `9` jump to the back. Whereas an adjacent swap eliminates at most 1 inversion, a stride-`gap` move can eliminate up to `2 * gap - 1` inversions in a single step!

## Why the Gap Sequence Makes or Breaks Performance

**Shell Sort was the first sorting algorithm in history to break the $O(n^2)$ barrier**, yet its exact runtime depends heavily on the gap sequence.

![Even/odd parity isolation in naive halving gaps vs. early mixing in Knuth coprime gaps](../../../../assets/whiteboard/shellSort-gap-sequences-en.jpg)

Shell's original halving sequence (`n/2, n/4, ..., 1`) has a subtle flaw: when `n` is a power of two, every gap before `1` is even. Even indices only compare with even indices and odd with odd until the final pass, leaving an $O(n^2)$ worst case.

| Gap Sequence | Formula / Values | Worst-Case Time | Practical Speed |
| --- | --- | --- | --- |
| Shell Halving | `n/2, n/4, ..., 1` | $O(n^2)$ | ~$O(n^{1.5})$, parity-sensitive |
| Hibbard | $2^k - 1$ (`1, 3, 7, 15, 31...`) | $O(n^{1.5})$ | Breaks even/odd isolation |
| Knuth | $(3^k - 1)/2$ (`1, 4, 13, 40, 121...`) | $O(n^{1.5})$ | ~$O(n^{1.25} \sim n^{1.3})$, simple |
| Sedgewick / Ciura | Ciura `1, 4, 10, 23, 57, 132, 301, 701` | $O(n^{4/3})$ (Sedgewick) | Fastest empirical performance |

Watch **stability** too: on `[3, 5a, 5b, 1]` with `gap = 2`, group `(0, 2)` stays `[3, 5b]` while group `(1, 3)` swaps to `[1, 5a]`, producing `[3, 1, 5b, 5a]` and finally `[1, 3, 5b, 5a]`. Cross-group leaps flip equal keys, making Shell Sort **unstable**.

## Where Shell Sort Still Shines in Engineering

On massive inputs ($n \ge 10^5$), [Quick Sort](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) win decisively. Yet Shell Sort remains valuable in four practical niches:

**Embedded Firmware & Microcontrollers**: Strictly $O(1)$ space, zero recursion stack (impossible to stack-overflow), and a tiny compiled binary footprint.

**Minimal C Libraries & Kernel Utilities**: Systems like early uClibc and heapless boot code rely on Shell Sort when dynamic memory allocation is unavailable.

**Medium-Scale In-Place Utilities**: A 15-line Knuth or Ciura Shell Sort handles thousands of elements cleanly without implementing partition logic or heap sift routines.

**Preprocessing Intuition**: Turning adversarial input into nearly-sorted input before a fast cleanup pass is a recurring pattern across production engineering.

## Build Basic Halving Shell Sort, Then Upgrade to Knuth Gaps

![Shell Sort cross-group swap on (3, 5a, 5b, 1) flipping equal keys 5a and 5b](../../../../assets/whiteboard/shellSort-unstable-jump-en.jpg)

### 1. Basic Halving-Gap Shell Sort

Notice that you never allocate separate subarrays: simply replace step `1` inside standard Insertion Sort with `gap` and loop `gap` down to `1`. Run JavaScript below to verify both correctness and the `[3, 5a, 5b, 1]` instability proof.

#### 💻 Basic Halving-Gap Shell Sort (With Instability Demo)

<details open>
<summary><b>Python</b></summary>

```python
def shell_sort_basic(arr: list[int]) -> list[int]:
    n = len(arr)
    gap = n // 2
    while gap > 0:
        for i in range(gap, n):
            key = arr[i]
            j = i
            while j >= gap and arr[j - gap] > key:
                arr[j] = arr[j - gap]
                j -= gap
            arr[j] = key
        gap //= 2
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function shellSortBasic(arr) {
  const n = arr.length;
  let shifts = 0;
  // 从 n / 2 开始每次折半，直到 gap = 1 收尾
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const key = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > key) {
        arr[j] = arr[j - gap];
        j -= gap;
        shifts++;
      }
      arr[j] = key;
    }
  }
  return { result: arr, shifts };
}

function shellSortTagged(items) {
  const n = items.length;
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const key = items[i];
      let j = i;
      while (j >= gap && items[j - gap].val > key.val) {
        items[j] = items[j - gap];
        j -= gap;
      }
      items[j] = key;
    }
  }
  return items;
}

const sample = [8, 5, 9, 2, 6, 1];
const r1 = shellSortBasic(sample.slice());
const unstable = shellSortTagged([
  { val: 3, tag: "x" },
  { val: 5, tag: "a" },
  { val: 5, tag: "b" },
  { val: 1, tag: "y" },
]);

console.log("排序结果:", JSON.stringify(r1.result), "总平移次数:", r1.shifts);
console.log("不稳定性演示:", unstable.map((x) => x.val + x.tag).join(", "));

const ok =
  JSON.stringify(r1.result) === "[1,2,5,6,8,9]" &&
  JSON.stringify(shellSortBasic([]).result) === "[]" &&
  unstable[2].tag === "b" &&
  unstable[3].tag === "a";
console.log(ok ? "✅ 基础希尔排序与不稳定性反例全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function shellSortBasic(arr: number[]): number[] {
  const n = arr.length;
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const key = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > key) {
        arr[j] = arr[j - gap];
        j -= gap;
      }
      arr[j] = key;
    }
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class ShellSortBasic {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int gap = n / 2; gap > 0; gap /= 2) {
            for (int i = gap; i < n; i++) {
                int key = arr[i];
                int j = i;
                while (j >= gap && arr[j - gap] > key) {
                    arr[j] = arr[j - gap];
                    j -= gap;
                }
                arr[j] = key;
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

void shellSortBasic(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; ++i) {
            int key = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > key) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = key;
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func ShellSortBasic(arr []int) {
	n := len(arr)
	for gap := n / 2; gap > 0; gap /= 2 {
		for i := gap; i < n; i++ {
			key := arr[i]
			j := i
			for j >= gap && arr[j-gap] > key {
				arr[j] = arr[j-gap]
				j -= gap
			}
			arr[j] = key
		}
	}
}
```

</details>


### 2. Knuth-Sequence Shell Sort

Growing `gap = 3 * gap + 1` up to `n / 3` and shrinking via `Math.floor(gap / 3)` ensures consecutive gaps are coprime, smashing parity traps and cutting total shifts dramatically on structured inputs.

#### 💻 Knuth-Sequence Shell Sort

<details open>
<summary><b>Python</b></summary>

```python
def shell_sort_knuth(arr: list[int]) -> list[int]:
    n = len(arr)
    gap = 1
    while gap < n // 3:
        gap = 3 * gap + 1

    while gap >= 1:
        for i in range(gap, n):
            key = arr[i]
            j = i
            while j >= gap and arr[j - gap] > key:
                arr[j] = arr[j - gap]
                j -= gap
            arr[j] = key
        gap //= 3
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function shellSortKnuth(arr) {
  const n = arr.length;
  let shifts = 0;
  // 生成不超过 n / 3 的最大 Knuth 步长：1, 4, 13, 40, 121...
  let gap = 1;
  while (gap < Math.floor(n / 3)) {
    gap = 3 * gap + 1;
  }

  while (gap >= 1) {
    for (let i = gap; i < n; i++) {
      const key = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > key) {
        arr[j] = arr[j - gap];
        j -= gap;
        shifts++;
      }
      arr[j] = key;
    }
    gap = Math.floor(gap / 3);
  }
  return { result: arr, shifts };
}

// 构造长度为 64 的奇偶对抗数组：偶数位全是大数，奇数位全是小数
const parityTrap = [];
for (let i = 0; i < 32; i++) {
  parityTrap.push(100 + i);
  parityTrap.push(i);
}

const rKnuth = shellSortKnuth(parityTrap.slice());
let isSorted = true;
for (let i = 1; i < rKnuth.result.length; i++) {
  if (rKnuth.result[i - 1] > rKnuth.result[i]) isSorted = false;
}

console.log("64 元素奇偶对抗数组 Knuth 平移次数:", rKnuth.shifts, "前 6 项:", JSON.stringify(rKnuth.result.slice(0, 6)));
console.log(isSorted && rKnuth.shifts < 400 ? "✅ Knuth 增量希尔排序自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function shellSortKnuth(arr: number[]): number[] {
  const n = arr.length;
  let gap = 1;
  while (gap < Math.floor(n / 3)) gap = 3 * gap + 1;

  while (gap >= 1) {
    for (let i = gap; i < n; i++) {
      const key = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > key) {
        arr[j] = arr[j - gap];
        j -= gap;
      }
      arr[j] = key;
    }
    gap = Math.floor(gap / 3);
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class ShellSortKnuth {
    public static void sort(int[] arr) {
        int n = arr.length;
        int gap = 1;
        while (gap < n / 3) gap = 3 * gap + 1;

        while (gap >= 1) {
            for (int i = gap; i < n; i++) {
                int key = arr[i];
                int j = i;
                while (j >= gap && arr[j - gap] > key) {
                    arr[j] = arr[j - gap];
                    j -= gap;
                }
                arr[j] = key;
            }
            gap /= 3;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

void shellSortKnuth(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    int gap = 1;
    while (gap < n / 3) gap = 3 * gap + 1;

    while (gap >= 1) {
        for (int i = gap; i < n; ++i) {
            int key = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > key) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = key;
        }
        gap /= 3;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func ShellSortKnuth(arr []int) {
	n := len(arr)
	gap := 1
	for gap < n/3 {
		gap = 3*gap + 1
	}

	for gap >= 1 {
		for i := gap; i < n; i++ {
			key := arr[i]
			j := i
			for j >= gap && arr[j-gap] > key {
				arr[j] = arr[j-gap]
				j -= gap
			}
			arr[j] = key
		}
		gap /= 3
	}
}
```

</details>


## Gap Variants & What to Learn Next

For real embedded deployment, hardcoding **Ciura's empirical sequence** (`[1, 4, 10, 23, 57, 132, 301, 701, 1750]`) delivers top empirical speed in ~15 lines.

1. Step up to guaranteed $O(n \log n)$ stability with [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Master in-place partitioning and cache performance in [Quick Sort](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Divide and Conquer](https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Apply sorting intuition to [Kth Largest Element in an Array](https://algo.codefather.cn/en/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Merge Intervals](https://algo.codefather.cn/en/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#912 Sort an Array](https://leetcode.com/problems/sort-an-array/) (Medium)
- [#506 Relative Ranks](https://leetcode.com/problems/relative-ranks/) (Easy)
- [#1051 Height Checker](https://leetcode.com/problems/height-checker/) (Easy)
- [#215 Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) (Medium)

## Frequently Asked Questions

**Q: Why doesn't Shell Sort have one single fixed time complexity formula?**

Shell Sort's runtime depends directly on the chosen gap sequence—ranging from O(n²) worst-case for halving gaps down to O(n^(4/3)) for Sedgewick gaps and roughly O(n^1.3) average for Knuth or Ciura gaps.

**Q: How does Shell Sort run grouped insertion sorts without creating subarrays?**

It interleaves all gap groups in a single forward loop starting at i = gap, stepping backward by gap instead of 1. No subarrays are allocated, preserving O(1) space.

**Q: What is a minimal counterexample proving Shell Sort is unstable?**

Take [3, 5a, 5b, 1] with gap = 2: group (0, 2) stays [3, 5b], while group (1, 3) becomes [1, 5a], yielding [3, 1, 5b, 5a]. After gap = 1, the output is [1, 3, 5b, 5a], flipping 5a and 5b.

**Q: Which gap sequence is best to use if implementing Shell Sort in practice?**

For interviews or compact dynamic generation, use Knuth's 3h + 1 sequence (1, 4, 13, 40...). For peak real-world speed in embedded code, hardcode Ciura's empirical sequence [1, 4, 10, 23, 57, 132, 301, 701, 1750].

**Q: Why study Shell Sort when Quick Sort and Merge Sort already exist?**

Practically, Shell Sort offers recursion-free O(1)-space sorting in ~15 lines for embedded and kernel environments. Conceptually, it shows how removing the adjacent-only constraint shatters the O(n²) barrier.

**Q: What is Shell Sort's time complexity on an already-sorted array?**

Each gap pass verifies order in one O(n) linear sweep with zero shifts. Across O(log n) decreasing gaps, best-case runtime is O(n log n).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
