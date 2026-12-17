# Counting Sort (计数排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Counting Sort — Non-comparison sort counting integer frequencies for O(n + k) linear-time performance on small ranges. It runs in O(n + k) time and O(n + k) space and is stable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n + k)` | `O(n + k)` | `O(n + k)` |

## Intuition First

**Counting Sort** is a foundational pillar of **Sorting Algorithms**. In plain English: Non-comparison sort counting integer frequencies for O(n + k) linear-time performance on small ranges.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n + k)` | Best O(n + k), Worst O(n + k) |
| Space | `O(n + k)` | Auxiliary buffers or recursion call stack |
| Stability | Stable | Preserves relative order of equal keys |

## When to Reach for Counting Sort

Whenever a problem mentions cues like 计数排序, Counting Sort, countingSort, 非比较排序, or your brute-force draft risks Time Limit Exceeded, check whether **Counting Sort** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def counting_sort(arr):
    # 如果数组为空，直接返回
    if len(arr) == 0:
        return arr
    
    # 1. 找到数组中的最大值和最小值
    max_val = max(arr)
    min_val = min(arr)
    
    # 2. 创建计数数组
    range_val = max_val - min_val + 1
    count = [0] * range_val
    
    # 3. 统计每个元素出现的次数
    for num in arr:
        count[num - min_val] += 1
    
    # 4. 累加计数数组
    for i in range(1, range_val):
        count[i] += count[i - 1]
    
    # 5. 构建排序后的数组
    output = [0] * len(arr)
    for i in range(len(arr) - 1, -1, -1):
        output[count[arr[i] - min_val] - 1] = arr[i]
        count[arr[i] - min_val] -= 1
    
    # 6. 将排序后的数组复制回原始数组
    for i in range(len(arr)):
        arr[i] = output[i]
    
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function countingSort(arr) {
  // 如果数组为空，直接返回
  if (arr.length === 0) return arr;
  
  // 1. 找到数组中的最大值和最小值
  let max = arr[0];
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  
  // 2. 创建计数数组
  const range = max - min + 1;
  const count = new Array(range).fill(0);
  
  // 3. 统计每个元素出现的次数
  for (let i = 0; i < arr.length; i++) {
    count[arr[i] - min]++;
  }
  
  // 4. 累加计数数组
  for (let i = 1; i < range; i++) {
    count[i] += count[i - 1];
  }
  
  // 5. 构建排序后的数组
  const output = new Array(arr.length);
  for (let i = arr.length - 1; i >= 0; i--) {
    output[count[arr[i] - min] - 1] = arr[i];
    count[arr[i] - min]--;
  }
  
  // 6. 将排序后的数组复制回原始数组
  for (let i = 0; i < arr.length; i++) {
    arr[i] = output[i];
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Counting Sort
function countingSort(arr) {
  // 如果数组为空，直接返回
  if (arr.length === 0) return arr;
  
  // 1. 找到数组中的最大值和最小值
  let max = arr[0];
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  
  // 2. 创建计数数组
  const range = max - min + 1;
  const count = new Array(range).fill(0);
  
  // 3. 统计每个元素出现的次数
  for (let i = 0; i < arr.length; i++) {
    count[arr[i] - min]++;
  }
  
  // 4. 累加计数数组
  for (let i = 1; i < range; i++) {
    count[i] += count[i - 1];
  }
  
  // 5. 构建排序后的数组
  const output = new Array(arr.length);
  for (let i = arr.length - 1; i >= 0; i--) {
    output[count[arr[i] - min] - 1] = arr[i];
    count[arr[i] - min]--;
  }
  
  // 6. 将排序后的数组复制回原始数组
  for (let i = 0; i < arr.length; i++) {
    arr[i] = output[i];
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void countingSort(int[] arr) {
    // 如果数组为空，直接返回
    if (arr.length == 0) return;
    
    // 1. 找到数组中的最大值和最小值
    int max = arr[0];
    int min = arr[0];
    for (int i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    
    // 2. 创建计数数组
    int range = max - min + 1;
    int[] count = new int[range];
    
    // 3. 统计每个元素出现的次数
    for (int i = 0; i < arr.length; i++) {
        count[arr[i] - min]++;
    }
    
    // 4. 累加计数数组
    for (int i = 1; i < range; i++) {
        count[i] += count[i - 1];
    }
    
    // 5. 构建排序后的数组
    int[] output = new int[arr.length];
    for (int i = arr.length - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }
    
    // 6. 将排序后的数组复制回原始数组
    for (int i = 0; i < arr.length; i++) {
        arr[i] = output[i];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void countingSort(std::vector<int>& arr) {
    // 如果数组为空，直接返回
    if (arr.empty()) return;
    
    // 1. 找到数组中的最大值和最小值
    int max = *std::max_element(arr.begin(), arr.end());
    int min = *std::min_element(arr.begin(), arr.end());
    
    // 2. 创建计数数组
    int range = max - min + 1;
    std::vector<int> count(range, 0);
    
    // 3. 统计每个元素出现的次数
    for (int i = 0; i < arr.size(); i++) {
        count[arr[i] - min]++;
    }
    
    // 4. 累加计数数组
    for (int i = 1; i < range; i++) {
        count[i] += count[i - 1];
    }
    
    // 5. 构建排序后的数组
    std::vector<int> output(arr.size());
    for (int i = arr.size() - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }
    
    // 6. 将排序后的数组复制回原始数组
    for (int i = 0; i < arr.size(); i++) {
        arr[i] = output[i];
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func countingSort(arr []int) []int {
    // 如果数组为空，直接返回
    if len(arr) == 0 {
        return arr
    }
    
    // 1. 找到数组中的最大值和最小值
    max, min := arr[0], arr[0]
    for i := 1; i < len(arr); i++ {
        if arr[i] > max {
            max = arr[i]
        }
        if arr[i] < min {
            min = arr[i]
        }
    }
    
    // 2. 创建计数数组
    rangeSize := max - min + 1
    count := make([]int, rangeSize)
    
    // 3. 统计每个元素出现的次数
    for i := 0; i < len(arr); i++ {
        count[arr[i] - min]++
    }
    
    // 4. 累加计数数组
    for i := 1; i < rangeSize; i++ {
        count[i] += count[i-1]
    }
    
    // 5. 构建排序后的数组
    output := make([]int, len(arr))
    for i := len(arr) - 1; i >= 0; i-- {
        output[count[arr[i]-min]-1] = arr[i]
        count[arr[i]-min]--
    }
    
    // 6. 将排序后的数组复制回原始数组
    for i := 0; i < len(arr); i++ {
        arr[i] = output[i]
    }
    
    return arr
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void countingSort(int arr[], int n) {
    // 如果数组为空，直接返回
    if (n <= 0) return;
    
    // 1. 找到数组中的最大值和最小值
    int max = arr[0];
    int min = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    
    // 2. 创建计数数组
    int range = max - min + 1;
    int* count = (int*)malloc(range * sizeof(int));
    memset(count, 0, range * sizeof(int));
    
    // 3. 统计每个元素出现的次数
    for (int i = 0; i < n; i++) {
        count[arr[i] - min]++;
    }
    
    // 4. 累加计数数组
    for (int i = 1; i < range; i++) {
        count[i] += count[i - 1];
    }
    
    // 5. 构建排序后的数组
    int* output = (int*)malloc(n * sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }
    
    // 6. 将排序后的数组复制回原始数组
    for (int i = 0; i < n; i++) {
        arr[i] = output[i];
    }
    
    // 释放内存
    free(count);
    free(output);
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Counting Sort?**

Counting Sort operates in O(n + k) time and O(n + k) space. Worst-case time can reach O(n + k), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Counting Sort?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Counting Sort over alternatives?**

Non-comparison sort counting integer frequencies for O(n + k) linear-time performance on small ranges. Inside Sorting Algorithms workflows, reach for Counting Sort whenever you see 计数排序, Counting Sort, countingSort requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Counting Sort?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Counting Sort actually used in real-world software engineering?**

As a core building block of Sorting Algorithms, Counting Sort powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Counting Sort?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Sorting Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
