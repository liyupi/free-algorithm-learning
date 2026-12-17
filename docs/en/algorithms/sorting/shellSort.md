# Shell Sort (希尔排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Shell Sort — Generalizes Insertion Sort with shrinking gaps to move distant elements quickly into place. It runs in O(n^1.3) time and O(1) space and is unstable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n^1.3)` | `O(1)` | `O(n²)` |

## Breaking the One-Step Bottleneck

Insertion Sort flies on nearly sorted arrays, yet Yupi hits a wall the moment he feeds it a reversed list. The smallest number sits at the far right and can creep left by only one slot per shift.

In 1959, Donald Shell asked a clever question. What if we start with big strides so distant elements leap closer to home before running a final clean-up pass?

## Shrinking Gaps in Action

Shell Sort generalizes Insertion Sort using a step size called `gap`. You group elements that are `gap` indices apart and run Insertion Sort on each interleaved group.

After one round, shrink `gap` (commonly cutting it in half each round) and repeat until `gap = 1`. When `gap` finally hits `1`, the algorithm performs standard Insertion Sort, except the array is already nearly sorted so that final pass finishes almost immediately.

## Step-by-Step Hand Trace

Trace `[8, 5, 9, 2, 6, 1]` with `n = 6`, starting at `gap = 3`.

| Gap Size | Interleaved Groups After Sorting | Full Array After Pass |
| --- | --- | --- |
| `gap = 3` | `[8, 2]` becomes `[2, 8]`, `[5, 6]` stays, `[9, 1]` becomes `[1, 9]` | `[2, 5, 1, 8, 6, 9]` |
| `gap = 1` | Standard insertion moves `1` to front and `6` before `8` | `[1, 2, 5, 6, 8, 9]` |

In one `gap = 3` sweep, small numbers `1` and `2` jump toward the front while `8` and `9` move toward the back.

## Complexity, Use Cases, and Pitfalls

**Shell Sort was the first sorting algorithm in history to break the $O(n^2)$ barrier.** Depending on the gap sequence (such as Knuth's `1, 4, 13, 40...`), average runtime lands near $O(n^{1.3})$ with $O(1)$ space, though simple halving still has an $O(n^2)$ worst case.

Because long jumps can swap equal elements past one another, Shell Sort is unstable. It shines in tiny embedded environments where recursion is undesirable and code size must stay minimal.

Three traps to avoid. Ensure your gap sequence always ends at `1`. Avoid allocating separate subarrays by simply replacing step `1` with `gap` inside standard Insertion Sort. And skip Shell Sort whenever equal-key stability is required.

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

Shell Sort operates in O(n^1.3) time and O(1) space. Worst-case time can reach O(n²), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Shell Sort?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Shell Sort over alternatives?**

Generalizes Insertion Sort with shrinking gaps to move distant elements quickly into place. Inside Sorting Algorithms workflows, reach for Shell Sort whenever you see 希尔排序, Shell Sort, shellSort requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Shell Sort?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Shell Sort actually used in real-world software engineering?**

As a core building block of Sorting Algorithms, Shell Sort powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Shell Sort?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Sorting Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
