# Bubble Sort (冒泡排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bubble Sort — Repeatedly compare and swap adjacent pairs so the largest unsorted element bubbles to the end each pass. It runs in O(n²) time and O(1) space and is stable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n²)` | `O(1)` | `O(n²)` |

## Lining Up Five Books on a Desk

Imagine Yupi has 5 programming books lined up on his desk with thicknesses `[5, 3, 4, 1, 2]` and wants them ordered from thinnest to thickest.

Suppose you may only compare two neighboring books at a time and swap them whenever the left one is thicker. After one full sweep from left to right, the thickest book `5` is guaranteed to reach the far right, just like a big bubble rising to the top.

## How It Works and Why It Gets Slow

Each pass locks one more largest item into its final slot at the end, shrinking the unsorted prefix by one. Because every swap happens inside the original array, extra memory stays $O(1)$.

The downside is comparison volume. Pass one checks `n - 1` pairs, pass two checks `n - 2`, and so on, adding up to roughly $n^2 / 2$ comparisons. That gives $O(n^2)$ average and worst-case time, which quickly stalls on large inputs.

## Step-by-Step Hand Trace

Let's walk through `[5, 3, 4, 1, 2]` pass by pass.

| Pass | Swaps Performed | Array After Pass | Locked Suffix |
| --- | --- | --- | --- |
| Pass 1 | `5` swaps past `3, 4, 1, 2` | `[3, 4, 1, 2, 5]` | `5` |
| Pass 2 | `4` swaps past `1, 2` | `[3, 1, 2, 4, 5]` | `4, 5` |
| Pass 3 | `3` swaps past `1, 2` | `[1, 2, 3, 4, 5]` | `3, 4, 5` |
| Pass 4 | Compare `1 < 2`, zero swaps, stop early | `[1, 2, 3, 4, 5]` | All sorted |

Notice Pass 4. By tracking a `swapped` boolean flag per pass, the loop exits immediately once an entire sweep makes zero swaps.

**With that early-exit flag, already-sorted arrays finish in $O(n)$ best-case time.** Because equal values are never swapped when checking `arr[j] > arr[j + 1]`, Bubble Sort is also stable.

## When to Use It and Common Pitfalls

Production code relies on faster $O(n \log n)$ sorters, yet Bubble Sort remains the cleanest warm-up for learning in-place swaps, loop invariants, and stability.

Avoid three classic bugs. Keep the inner loop bound at `j < n - 1 - i` so `arr[j + 1]` never goes out of range. Use strict `>` instead of `>=` to preserve stability. And include the `swapped` flag so nearly sorted inputs do not waste extra passes.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def bubble_sort(arr: list[int]) -> list[int]:
    res = arr[:]
    n = len(res)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if res[j] > res[j + 1]:
                res[j], res[j + 1] = res[j + 1], res[j]
                swapped = True
        if not swapped:
            break
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bubbleSort(arr) {
  const res = [...arr];
  const n = res.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (res[j] > res[j + 1]) {
        [res[j], res[j + 1]] = [res[j + 1], res[j]];
        swapped = true;
      }
    }
    if (!swapped) break; // 提前终止：已有序时 O(n)
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function bubbleSort(arr: number[]): number[] {
  const res = [...arr];
  for (let i = 0; i < res.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < res.length - 1 - i; j++) {
      if (res[j] > res[j + 1]) {
        [res[j], res[j + 1]] = [res[j + 1], res[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BubbleSort {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int tmp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = tmp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <utility>

void bubbleSort(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int i = 0; i < n - 1; ++i) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; ++j) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func BubbleSort(arr []int) []int {
	res := append([]int(nil), arr...)
	for i := 0; i < len(res)-1; i++ {
		swapped := false
		for j := 0; j < len(res)-1-i; j++ {
			if res[j] > res[j+1] {
				res[j], res[j+1] = res[j+1], res[j]
				swapped = true
			}
		}
		if !swapped {
			break
		}
	}
	return res
}
```

</details>

## Curated LeetCode Practice

- [#912 Sort an Array](https://leetcode.com/problems/sort-an-array/) (Medium)
- [#283 Move Zeroes](https://leetcode.com/problems/move-zeroes/) (Easy)

## Frequently Asked Questions

**Q: What are the time and space complexities of Bubble Sort?**

Bubble Sort operates in O(n²) time and O(1) space. Worst-case time can reach O(n²), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Bubble Sort?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Bubble Sort over alternatives?**

Repeatedly compare and swap adjacent pairs so the largest unsorted element bubbles to the end each pass. Inside Sorting Algorithms workflows, reach for Bubble Sort whenever you see 冒泡排序, Bubble Sort, bubbleSort requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Bubble Sort?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Bubble Sort actually used in real-world software engineering?**

As a core building block of Sorting Algorithms, Bubble Sort powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Bubble Sort?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Sorting Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
