# Shell Sort (希尔排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Shell Sort — Generalizes Insertion Sort with shrinking gaps to move distant elements quickly into place. It runs in O(n^1.3) time and O(1) space and is unstable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n^1.3)` | `O(1)` | `O(n²)` |

## Intuition First

**Shell Sort** is a foundational pillar of **Sorting Algorithms**. In plain English: Generalizes Insertion Sort with shrinking gaps to move distant elements quickly into place.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n^1.3)` | Best O(n log n), Worst O(n²) |
| Space | `O(1)` | Auxiliary buffers or recursion call stack |
| Stability | Unstable | Preserves relative order of equal keys |

## When to Reach for Shell Sort

Whenever a problem mentions cues like 希尔排序, Shell Sort, shellSort, 缩小增量排序, or your brute-force draft risks Time Limit Exceeded, check whether **Shell Sort** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def shell_sort(arr):
    n = len(arr)
    gap = 1
    
    # 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    while gap < n // 3:
        gap = gap * 3 + 1  # 生成序列：3^k-1/2
    
    # 外层循环: 逐步缩小间隔，直到间隔为1
    while gap > 0:
        # 对每个间隔为gap的子序列进行插入排序
        for i in range(gap, n):
            # 保存当前要插入的元素
            temp = arr[i]
            
            # 在当前子序列中查找插入位置
            j = i - gap
            # 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            while j >= 0 and arr[j] > temp:
                arr[j + gap] = arr[j]  # 元素后移gap位
                j -= gap
            
            # 将保存的元素插入到正确位置
            arr[j + gap] = temp
        
        # 缩小间隔为原来的1/3
        gap //= 3
    
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function shellSort(arr) {
  const n = arr.length;
  let temp, gap = 1;
  
  // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
  while (gap < n / 3) {
    gap = gap * 3 + 1;  // 生成序列：3^k-1/2
  }
  
  // 外层循环: 逐步缩小间隔，直到间隔为1
  for (; gap > 0; gap = Math.floor(gap / 3)) {
    // 对每个间隔为gap的子序列进行插入排序
    for (let i = gap; i < n; i++) {
      // 保存当前要插入的元素
      temp = arr[i];
      
      // 在当前子序列中查找插入位置
      let j;
      // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
      for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
        arr[j + gap] = arr[j];  // 元素后移gap位
      }
      
      // 将保存的元素插入到正确位置
      arr[j + gap] = temp;
    }
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Shell Sort
function shellSort(arr) {
  const n = arr.length;
  let temp, gap = 1;
  
  // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
  while (gap < n / 3) {
    gap = gap * 3 + 1;  // 生成序列：3^k-1/2
  }
  
  // 外层循环: 逐步缩小间隔，直到间隔为1
  for (; gap > 0; gap = Math.floor(gap / 3)) {
    // 对每个间隔为gap的子序列进行插入排序
    for (let i = gap; i < n; i++) {
      // 保存当前要插入的元素
      temp = arr[i];
      
      // 在当前子序列中查找插入位置
      let j;
      // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
      for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
        arr[j + gap] = arr[j];  // 元素后移gap位
      }
      
      // 将保存的元素插入到正确位置
      arr[j + gap] = temp;
    }
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void shellSort(int[] arr) {
    int n = arr.length;
    int temp, gap = 1;
    
    // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    while (gap < n / 3) {
        gap = gap * 3 + 1;  // 生成序列：3^k-1/2
    }
    
    // 外层循环: 逐步缩小间隔，直到间隔为1
    for (; gap > 0; gap /= 3) {
        // 对每个间隔为gap的子序列进行插入排序
        for (int i = gap; i < n; i++) {
            // 保存当前要插入的元素
            temp = arr[i];
            
            // 在当前子序列中查找插入位置
            int j;
            // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
                arr[j + gap] = arr[j];  // 元素后移gap位
            }
            
            // 将保存的元素插入到正确位置
            arr[j + gap] = temp;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void shellSort(std::vector<int>& arr) {
    int n = arr.size();
    int gap = 1;
    
    // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    while (gap < n / 3) {
        gap = gap * 3 + 1;  // 生成序列：3^k-1/2
    }
    
    // 外层循环: 逐步缩小间隔，直到间隔为1
    for (; gap > 0; gap /= 3) {
        // 对每个间隔为gap的子序列进行插入排序
        for (int i = gap; i < n; i++) {
            // 保存当前要插入的元素
            int temp = arr[i];
            
            // 在当前子序列中查找插入位置
            int j;
            // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
                arr[j + gap] = arr[j];  // 元素后移gap位
            }
            
            // 将保存的元素插入到正确位置
            arr[j + gap] = temp;
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func shellSort(arr []int) []int {
    n := len(arr)
    gap := 1
    
    // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    for gap < n/3 {
        gap = gap*3 + 1  // 生成序列：3^k-1/2
    }
    
    // 外层循环: 逐步缩小间隔，直到间隔为1
    for ; gap > 0; gap = gap/3 {
        // 对每个间隔为gap的子序列进行插入排序
        for i := gap; i < n; i++ {
            // 保存当前要插入的元素
            temp := arr[i]
            
            // 在当前子序列中查找插入位置
            j := i - gap
            // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            for ; j >= 0 && arr[j] > temp; j -= gap {
                arr[j+gap] = arr[j]  // 元素后移gap位
            }
            
            // 将保存的元素插入到正确位置
            arr[j+gap] = temp
        }
    }
    
    return arr
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void shellSort(int arr[], int n) {
    int temp, gap = 1;
    
    // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    while (gap < n / 3) {
        gap = gap * 3 + 1;  // 生成序列：3^k-1/2
    }
    
    // 外层循环: 逐步缩小间隔，直到间隔为1
    for (; gap > 0; gap /= 3) {
        // 对每个间隔为gap的子序列进行插入排序
        for (int i = gap; i < n; i++) {
            // 保存当前要插入的元素
            temp = arr[i];
            
            // 在当前子序列中查找插入位置
            int j;
            // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
                arr[j + gap] = arr[j];  // 元素后移gap位
            }
            
            // 将保存的元素插入到正确位置
            arr[j + gap] = temp;
        }
    }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Shell Sort?**

Shell Sort operates in O(n^1.3) time and O(1) space. Worst-case time can reach O(n²).

**Q: What is the fastest way for beginners to master Shell Sort?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Shell Sort over alternatives?**

Generalizes Insertion Sort with shrinking gaps to move distant elements quickly into place. Reach for it whenever you encounter 希尔排序, Shell Sort, shellSort requirements.

**Q: What is the #1 interview pitfall with Shell Sort?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
