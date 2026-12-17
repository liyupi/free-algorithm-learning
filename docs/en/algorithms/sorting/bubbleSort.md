# Bubble Sort (冒泡排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bubble Sort — Repeatedly compare and swap adjacent pairs so the largest unsorted element bubbles to the end each pass. It runs in O(n²) time and O(1) space and is stable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n²)` | `O(1)` | `O(n²)` |

## Intuition First

**Bubble Sort** is a foundational pillar of **Sorting Algorithms**. In plain English: Repeatedly compare and swap adjacent pairs so the largest unsorted element bubbles to the end each pass.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n²)` | Best O(n), Worst O(n²) |
| Space | `O(1)` | Auxiliary buffers or recursion call stack |
| Stability | Stable | Preserves relative order of equal keys |

## When to Reach for Bubble Sort

Whenever a problem mentions cues like 冒泡排序, Bubble Sort, bubbleSort, 冒泡, or your brute-force draft risks Time Limit Exceeded, check whether **Bubble Sort** eliminates the bottleneck.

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
