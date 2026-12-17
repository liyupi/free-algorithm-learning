# Selection Sort (选择排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Selection Sort — Select the minimum element from the unsorted suffix each pass and place it at the front. It runs in O(n²) time and O(1) space and is unstable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n²)` | `O(1)` | `O(n²)` |

## Moving Heavy Files as Few Times as Possible

Suppose Yupi has 5 huge video files on disk with sizes `[6, 2, 5, 1, 4]` GB and wants them ordered from smallest to largest.

Swapping adjacent files repeatedly like Bubble Sort would thrash the disk. Instead, you scan all 5 files first, remember where the smallest one (`1` GB) sits, and perform **just one swap** to move it to the front. That is Selection Sort.

## Look Often, Swap Rarely

Selection Sort separates finding the minimum from moving data. In each pass over the unsorted suffix, you track only the index `minIdx` of the smallest value seen so far. Once the scan ends, you swap `arr[i]` with `arr[minIdx]` at most once.

That keeps total swaps at or below `n - 1` with $O(1)$ extra space. The trade-off is that every pass must inspect every remaining element to be certain nothing smaller lurks ahead, so best, average, and worst-case time are all $O(n^2)$.

## Step-by-Step Hand Trace

Let's sort `[6, 2, 5, 1, 4]` with Selection Sort.

| Pass | Unsorted Range | Minimum Found | Swap Action | Array After Pass |
| --- | --- | --- | --- | --- |
| Pass 1 | `[0..4]` | `1` at index `3` | Swap `0` and `3` | `[1, 2, 5, 6, 4]` |
| Pass 2 | `[1..4]` | `2` at index `1` | Already in place | `[1, 2, 5, 6, 4]` |
| Pass 3 | `[2..4]` | `4` at index `4` | Swap `2` and `4` | `[1, 2, 4, 6, 5]` |
| Pass 4 | `[3..4]` | `5` at index `4` | Swap `3` and `4` | `[1, 2, 4, 5, 6]` |

Only three swaps in total finish the entire array.

## Why It Breaks Stability and Common Pitfalls

Take `[5a, 5b, 1]`. Pass 1 picks `1` and swaps it straight across with `5a`, yielding `[1, 5b, 5a]`. **That long-range swap flips equal keys, making Selection Sort unstable.**

Use it only on tiny datasets where write operations are unusually expensive. When coding it, always reset `minIdx = i` at the start of every outer iteration, avoid skipping the remaining passes if one pass makes zero swaps, and pick a stable sorter whenever tie-breaking order matters.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def selection_sort(arr):
    n = len(arr)
    
    for i in range(n - 1):
        # 找出未排序部分中的最小值
        min_index = i
        
        for j in range(i + 1, n):
            # 比较找到最小的元素
            if arr[j] < arr[min_index]:
                min_index = j
        
        # 如果找到了更小的元素，交换它们
        if min_index != i:
            arr[i], arr[min_index] = arr[min_index], arr[i]
    
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function selectionSort(arr) {
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    // 找出未排序部分中的最小值
    let minIndex = i;
    
    for (let j = i + 1; j < n; j++) {
      // 比较找到最小的元素
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    
    // 如果找到了更小的元素，交换它们
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Selection Sort
function selectionSort(arr) {
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    // 找出未排序部分中的最小值
    let minIndex = i;
    
    for (let j = i + 1; j < n; j++) {
      // 比较找到最小的元素
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    
    // 如果找到了更小的元素，交换它们
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void selectionSort(int[] arr) {
    int n = arr.length;
    
    for (int i = 0; i < n - 1; i++) {
        // 找出未排序部分中的最小值
        int minIndex = i;
        
        for (int j = i + 1; j < n; j++) {
            // 比较找到最小的元素
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }
        
        // 如果找到了更小的元素，交换它们
        if (minIndex != i) {
            int temp = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = temp;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void selectionSort(std::vector<int>& arr) {
    int n = arr.size();
    
    for (int i = 0; i < n-1; i++) {
        // 找出未排序部分的最小值索引
        int min_idx = i;
        for (int j = i+1; j < n; j++) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }
        
        // 将找到的最小值与未排序数组的第一个元素交换
        if (min_idx != i) {
            std::swap(arr[i], arr[min_idx]);
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func selectionSort(arr []int) []int {
    n := len(arr)
    
    for i := 0; i < n-1; i++ {
        // 找出未排序部分的最小值索引
        minIndex := i
        for j := i+1; j < n; j++ {
            if arr[j] < arr[minIndex] {
                minIndex = j
            }
        }
        
        // 将找到的最小值与未排序数组的第一个元素交换
        arr[i], arr[minIndex] = arr[minIndex], arr[i]
    }
    
    return arr
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void selectionSort(int arr[], int n) {
    int i, j, min_idx, temp;
    
    for (i = 0; i < n-1; i++) {
        // 找出未排序部分的最小值索引
        min_idx = i;
        for (j = i+1; j < n; j++) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }
        
        // 将找到的最小值与未排序数组的第一个元素交换
        if (min_idx != i) {
            temp = arr[i];
            arr[i] = arr[min_idx];
            arr[min_idx] = temp;
        }
    }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Selection Sort?**

Selection Sort operates in O(n²) time and O(1) space. Worst-case time can reach O(n²), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Selection Sort?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Selection Sort over alternatives?**

Select the minimum element from the unsorted suffix each pass and place it at the front. Inside Sorting Algorithms workflows, reach for Selection Sort whenever you see 选择排序, Selection Sort, selectionSort requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Selection Sort?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Selection Sort actually used in real-world software engineering?**

As a core building block of Sorting Algorithms, Selection Sort powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Selection Sort?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Sorting Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
