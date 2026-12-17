# Selection Sort (选择排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Selection Sort — Select the minimum element from the unsorted suffix each pass and place it at the front. It runs in O(n²) time and O(1) space and is unstable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n²)` | `O(1)` | `O(n²)` |

## Intuition First

**Selection Sort** is a foundational pillar of **Sorting Algorithms**. In plain English: Select the minimum element from the unsorted suffix each pass and place it at the front.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n²)` | Best O(n²), Worst O(n²) |
| Space | `O(1)` | Auxiliary buffers or recursion call stack |
| Stability | Unstable | Preserves relative order of equal keys |

## When to Reach for Selection Sort

Whenever a problem mentions cues like 选择排序, Selection Sort, selectionSort, 选择排序, or your brute-force draft risks Time Limit Exceeded, check whether **Selection Sort** eliminates the bottleneck.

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

Selection Sort operates in O(n²) time and O(1) space. Worst-case time can reach O(n²).

**Q: What is the fastest way for beginners to master Selection Sort?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Selection Sort over alternatives?**

Select the minimum element from the unsorted suffix each pass and place it at the front. Reach for it whenever you encounter 选择排序, Selection Sort, selectionSort requirements.

**Q: What is the #1 interview pitfall with Selection Sort?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
