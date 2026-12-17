# Heap Sort (堆排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Heap Sort — Build an in-place max-heap and repeatedly extract the root for guaranteed O(n log n) time and O(1) space. It runs in O(n log n) time and O(1) space and is unstable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n log n)` | `O(1)` | `O(n log n)` |

## Guaranteed Speed Without Extra Memory

Suppose Yupi is sorting sensor values `[4, 10, 3, 5, 1]` on a memory-tight embedded device. Merge Sort needs $O(n)$ extra RAM, while Quick Sort risks $O(n^2)$ worst-case time. Heap Sort solves both constraints at once, locking in $O(n \log n)$ worst-case time with $O(1)$ extra space.

## Treating an Array as a Complete Binary Tree

Selection Sort wastes time scanning the whole unsorted zone just to find the next maximum. Heap Sort views the array itself as a complete binary tree using index math. Node `i` has left child `2i + 1` and right child `2i + 2`.

In a **max-heap**, every parent is greater than or equal to its children, so the global maximum always sits at `arr[0]`.

Heap Sort runs in two phases. First, build a max-heap bottom-up from the last non-leaf index `floor(n / 2) - 1` down to `0` in $O(n)$ time. Second, repeatedly swap the root `arr[0]` with the last unsorted element, shrink the heap size by `1`, and sift the new root down in $O(\log n)$ time.

## Step-by-Step Hand Trace

Trace `[4, 10, 3, 5, 1]` (`n = 5`). Each extract locks one more maximum into the sorted tail.

| Step | Sift-Down Action | Array State |
| --- | --- | --- |
| Build `i = 1` | `10` beats `5` and `1`, unchanged | `[4, 10, 3, 5, 1]` |
| Build `i = 0` | `4` swaps with `10`, then with `5` | `[10, 5, 3, 4, 1]` |
| Extract 1 | Swap `10` and `1`, sift `1` in size `4` | Heap `[5, 4, 3, 1]`, sorted `[10]` |
| Extract 2 | Swap `5` and `1`, sift `1` in size `3` | Heap `[4, 1, 3]`, sorted `[5, 10]` |
| Extract 3 | Swap `4` and `3`, `3` stays in size `2` | Heap `[3, 1]`, sorted `[4, 5, 10]` |
| Extract 4 | Swap `3` and `1`, done | `[1, 3, 4, 5, 10]` |

## Why Libraries Use It as a Safety Net

Heap Sort's jumping `2i + 1` access pattern is less CPU-cache-friendly than Quick Sort's sequential scan, so libraries like C++'s Introsort start with Quick Sort and switch to Heap Sort only if recursion goes too deep.

Keep three pitfalls in mind. Build a **max-heap** for ascending order (not a min-heap). Pass the shrinking `heapSize` into every sift-down call so locked tail elements stay untouched. And remember Heap Sort is unstable.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def heap_sort(arr):
    n = len(arr)
    
    # 构建最大堆
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    
    # 一个个从堆顶取出元素
    for i in range(n - 1, 0, -1):
        # 将当前堆顶（最大值）与末尾元素交换
        arr[0], arr[i] = arr[i], arr[0]
        
        # 对剩余元素重新堆化
        heapify(arr, i, 0)
    
    return arr

def heapify(arr, n, i):
    largest = i      # 初始化最大值为根节点
    left = 2 * i + 1    # 左子节点
    right = 2 * i + 2   # 右子节点
    
    # 如果左子节点大于根节点
    if left < n and arr[left] > arr[largest]:
        largest = left
    
    # 如果右子节点大于根节点
    if right < n and arr[right] > arr[largest]:
        largest = right
    
    # 如果最大值不是根节点
    if largest != i:
        # 交换根节点和最大值
        arr[i], arr[largest] = arr[largest], arr[i]
        
        # 递归地堆化受影响的子树
        heapify(arr, n, largest)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function heapSort(arr) {
  const n = arr.length;
  
  // 构建最大堆
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }
  
  // 一个个从堆顶取出元素
  for (let i = n - 1; i > 0; i--) {
    // 将当前堆顶（最大值）与末尾元素交换
    [arr[0], arr[i]] = [arr[i], arr[0]];
    
    // 对剩余元素重新堆化
    heapify(arr, i, 0);
  }
  
  return arr;
}

function heapify(arr, n, i) {
  let largest = i;      // 初始化最大值为根节点
  const left = 2 * i + 1;  // 左子节点
  const right = 2 * i + 2; // 右子节点
  
  // 如果左子节点大于根节点
  if (left < n && arr[left] > arr[largest]) {
    largest = left;
  }
  
  // 如果右子节点大于根节点
  if (right < n && arr[right] > arr[largest]) {
    largest = right;
  }
  
  // 如果最大值不是根节点
  if (largest !== i) {
    // 交换根节点和最大值
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    
    // 递归地堆化受影响的子树
    heapify(arr, n, largest);
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Heap Sort
function heapSort(arr) {
  const n = arr.length;
  
  // 构建最大堆
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }
  
  // 一个个从堆顶取出元素
  for (let i = n - 1; i > 0; i--) {
    // 将当前堆顶（最大值）与末尾元素交换
    [arr[0], arr[i]] = [arr[i], arr[0]];
    
    // 对剩余元素重新堆化
    heapify(arr, i, 0);
  }
  
  return arr;
}

function heapify(arr, n, i) {
  let largest = i;      // 初始化最大值为根节点
  const left = 2 * i + 1;  // 左子节点
  const right = 2 * i + 2; // 右子节点
  
  // 如果左子节点大于根节点
  if (left < n && arr[left] > arr[largest]) {
    largest = left;
  }
  
  // 如果右子节点大于根节点
  if (right < n && arr[right] > arr[largest]) {
    largest = right;
  }
  
  // 如果最大值不是根节点
  if (largest !== i) {
    // 交换根节点和最大值
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    
    // 递归地堆化受影响的子树
    heapify(arr, n, largest);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void heapSort(int[] arr) {
    int n = arr.length;
    
    // 构建最大堆
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // 一个个从堆顶取出元素
    for (int i = n - 1; i > 0; i--) {
        // 将当前堆顶（最大值）与末尾元素交换
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;
        
        // 对剩余元素重新堆化
        heapify(arr, i, 0);
    }
}

private static void heapify(int[] arr, int n, int i) {
    int largest = i;      // 初始化最大值为根节点
    int left = 2 * i + 1;    // 左子节点
    int right = 2 * i + 2;   // 右子节点
    
    // 如果左子节点大于根节点
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    // 如果右子节点大于根节点
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    // 如果最大值不是根节点
    if (largest != i) {
        // 交换根节点和最大值
        int temp = arr[i];
        arr[i] = arr[largest];
        arr[largest] = temp;
        
        // 递归地堆化受影响的子树
        heapify(arr, n, largest);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void heapify(std::vector<int>& arr, int n, int i) {
    int largest = i;      // 初始化最大值为根节点
    int left = 2 * i + 1; // 左子节点
    int right = 2 * i + 2; // 右子节点
    
    // 如果左子节点大于根节点
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    // 如果右子节点大于当前最大值
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    // 如果最大值不是根节点
    if (largest != i) {
        // 交换根节点和最大值
        std::swap(arr[i], arr[largest]);
        
        // 递归调整被影响的子树
        heapify(arr, n, largest);
    }
}

void heapSort(std::vector<int>& arr) {
    int n = arr.size();
    
    // 构建最大堆
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // 逐个从堆顶取出元素
    for (int i = n - 1; i > 0; i--) {
        // 将当前堆顶（最大值）移到末尾
        std::swap(arr[0], arr[i]);
        
        // 对剩余元素重新构建最大堆
        heapify(arr, i, 0);
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func heapSort(arr []int) []int {
    n := len(arr)
    
    // 构建最大堆
    for i := n/2 - 1; i >= 0; i-- {
        heapify(arr, n, i)
    }
    
    // 逐个从堆顶取出元素
    for i := n - 1; i > 0; i-- {
        // 将当前堆顶（最大值）移到末尾
        arr[0], arr[i] = arr[i], arr[0]
        
        // 对剩余元素重新构建最大堆
        heapify(arr, i, 0)
    }
    
    return arr
}

func heapify(arr []int, n, i int) {
    largest := i      // 初始化最大值为根节点
    left := 2*i + 1   // 左子节点
    right := 2*i + 2  // 右子节点
    
    // 如果左子节点大于根节点
    if left < n && arr[left] > arr[largest] {
        largest = left
    }
    
    // 如果右子节点大于当前最大值
    if right < n && arr[right] > arr[largest] {
        largest = right
    }
    
    // 如果最大值不是根节点
    if largest != i {
        // 交换根节点和最大值
        arr[i], arr[largest] = arr[largest], arr[i]
        
        // 递归调整被影响的子树
        heapify(arr, n, largest)
    }
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void heapify(int arr[], int n, int i) {
    int largest = i;      // 初始化最大值为根节点
    int left = 2 * i + 1; // 左子节点
    int right = 2 * i + 2; // 右子节点
    
    // 如果左子节点大于根节点
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    // 如果右子节点大于当前最大值
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    // 如果最大值不是根节点
    if (largest != i) {
        // 交换根节点和最大值
        int swap = arr[i];
        arr[i] = arr[largest];
        arr[largest] = swap;
        
        // 递归调整被影响的子树
        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {
    // 构建最大堆
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // 逐个从堆顶取出元素
    for (int i = n - 1; i > 0; i--) {
        // 将当前堆顶（最大值）移到末尾
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;
        
        // 对剩余元素重新构建最大堆
        heapify(arr, i, 0);
    }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Heap Sort?**

Heap Sort operates in O(n log n) time and O(1) space. Worst-case time can reach O(n log n), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Heap Sort?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Heap Sort over alternatives?**

Build an in-place max-heap and repeatedly extract the root for guaranteed O(n log n) time and O(1) space. Inside Sorting Algorithms workflows, reach for Heap Sort whenever you see 堆排序, Heap Sort, heapSort requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Heap Sort?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Heap Sort actually used in real-world software engineering?**

As a core building block of Sorting Algorithms, Heap Sort powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Heap Sort?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Sorting Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
