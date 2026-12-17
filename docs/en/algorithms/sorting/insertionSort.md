# Insertion Sort (插入排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Insertion Sort — Build the sorted prefix one card at a time — remarkably fast on tiny or nearly sorted arrays. It runs in O(n²) time and O(1) space and is stable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n²)` | `O(1)` | `O(n²)` |

## Sorting Cards in Your Left Hand

Picture Yupi playing cards with friends. Every time he draws a new card, the cards already in his left hand are sorted. He scans from right to left, slides larger cards one spot right to make room, and drops the new card into the gap as soon as he hits a smaller or equal card.

That exact motion is Insertion Sort.

## Why Production Libraries Still Use It

Even though Bubble, Selection, and Insertion Sort all share $O(n^2)$ average time and $O(1)$ space, Insertion Sort beats the other two handily in practice.

First, on nearly sorted data it stops scanning almost immediately, reaching $O(n)$ best-case time. Second, shifting elements right with one assignment per step costs roughly a third of the writes required by repeated swaps.

**In fact, Python and Java's TimSort and C++'s `std::sort` all fall back to Insertion Sort on small subarrays (typically under 16 to 32 items) because its tiny loop and cache-friendly memory access outrun recursive $O(n \log n)$ algorithms at small scale.**

## Step-by-Step Hand Trace

Start with `[5, 2, 4, 6, 1]`, treating `[5]` as the initial sorted hand.

| Step | Drawn `key` | Shift Action | Array State |
| --- | --- | --- | --- |
| 1 | `2` (index `1`) | Shift `5` right, drop `2` at index `0` | `[2, 5, 4, 6, 1]` |
| 2 | `4` (index `2`) | Shift `5` right, stop at `2`, drop at `1` | `[2, 4, 5, 6, 1]` |
| 3 | `6` (index `3`) | `5 <= 6`, stop right away | `[2, 4, 5, 6, 1]` |
| 4 | `1` (index `4`) | Shift `6, 5, 4, 2` right, drop at `0` | `[1, 2, 4, 5, 6]` |

Stopping when `arr[j] <= key` keeps equal elements in their original order, so Insertion Sort is stable.

## Common Pitfalls to Avoid

Always copy `arr[i]` into a temporary variable `key` before shifting, or the first shift overwrites it. Keep the comparison strictly `arr[j] > key` to stay stable. And check `j >= 0` before indexing `arr[j]` so your loop exits safely at the front of the array.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def insertion_sort(arr):
    for i in range(1, len(arr)):
        # 保存当前元素
        current = arr[i]
        
        # 寻找插入位置
        j = i - 1
        while j >= 0 and arr[j] > current:
            arr[j + 1] = arr[j]  # 向右移动元素
            j -= 1
        
        # 插入当前元素到正确位置
        arr[j + 1] = current
    
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function insertionSort(arr) {
  const n = arr.length;
  
  for (let i = 1; i < n; i++) {
    // 保存当前元素
    const current = arr[i];
    
    // 寻找插入位置
    let j = i - 1;
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j]; // 向右移动元素
      j--;
    }
    
    // 插入当前元素到正确位置
    arr[j + 1] = current;
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Insertion Sort
function insertionSort(arr) {
  const n = arr.length;
  
  for (let i = 1; i < n; i++) {
    // 保存当前元素
    const current = arr[i];
    
    // 寻找插入位置
    let j = i - 1;
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j]; // 向右移动元素
      j--;
    }
    
    // 插入当前元素到正确位置
    arr[j + 1] = current;
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void insertionSort(int[] arr) {
    int n = arr.length;
    
    for (int i = 1; i < n; i++) {
        // 保存当前元素
        int current = arr[i];
        
        // 寻找插入位置
        int j = i - 1;
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j]; // 向右移动元素
            j--;
        }
        
        // 插入当前元素到正确位置
        arr[j + 1] = current;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void insertionSort(std::vector<int>& arr) {
    int n = arr.size();
    
    for (int i = 1; i < n; i++) {
        int key = arr[i];  // 当前待插入元素
        int j = i - 1;
        
        // 将大于key的元素向后移动
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        
        // 插入元素
        arr[j + 1] = key;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func insertionSort(arr []int) []int {
    n := len(arr)
    
    for i := 1; i < n; i++ {
        key := arr[i]  // 当前待插入元素
        j := i - 1
        
        // 将大于key的元素向后移动
        for j >= 0 && arr[j] > key {
            arr[j+1] = arr[j]
            j--
        }
        
        // 插入元素
        arr[j+1] = key
    }
    
    return arr
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void insertionSort(int arr[], int n) {
    int i, key, j;
    
    for (i = 1; i < n; i++) {
        key = arr[i];  // 当前待插入元素
        j = i - 1;
        
        // 将大于key的元素向后移动
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        
        // 插入元素
        arr[j + 1] = key;
    }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Insertion Sort?**

Insertion Sort operates in O(n²) time and O(1) space. Worst-case time can reach O(n²), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Insertion Sort?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Insertion Sort over alternatives?**

Build the sorted prefix one card at a time — remarkably fast on tiny or nearly sorted arrays. Inside Sorting Algorithms workflows, reach for Insertion Sort whenever you see 插入排序, Insertion Sort, insertionSort requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Insertion Sort?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Insertion Sort actually used in real-world software engineering?**

As a core building block of Sorting Algorithms, Insertion Sort powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Insertion Sort?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Sorting Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
