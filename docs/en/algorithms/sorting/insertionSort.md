# Insertion Sort (插入排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Insertion Sort — Build the sorted prefix one card at a time — remarkably fast on tiny or nearly sorted arrays. It runs in O(n²) time and O(1) space and is stable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n²)` | `O(1)` | `O(n²)` |

## Intuition First

**Insertion Sort** is a foundational pillar of **Sorting Algorithms**. In plain English: Build the sorted prefix one card at a time — remarkably fast on tiny or nearly sorted arrays.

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

## When to Reach for Insertion Sort

Whenever a problem mentions cues like 插入排序, Insertion Sort, insertionSort, 插排, or your brute-force draft risks Time Limit Exceeded, check whether **Insertion Sort** eliminates the bottleneck.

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
