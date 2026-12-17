# Jump Search (跳跃查找)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/search/jumpSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/jumpSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Jump Search — Jump ahead in √n steps on a sorted array to find the target block, then scan linearly in O(√n). It runs in O(√n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(√n)` | `O(1)` | `O(√n)` |

## Intuition First

**Jump Search** is a foundational pillar of **Searching Algorithms**. In plain English: Jump ahead in √n steps on a sorted array to find the target block, then scan linearly in O(√n).

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(√n)` | Best O(1), Worst O(√n) |
| Space | `O(1)` | Auxiliary buffers or recursion call stack |


## When to Reach for Jump Search

Whenever a problem mentions cues like 跳跃查找, Jump Search, jumpSearch, 分块查找, or your brute-force draft risks Time Limit Exceeded, check whether **Jump Search** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def jump_search(arr, target):
    n = len(arr)
    
    # 确定最佳步长
    step = int(n ** 0.5)
    
    # 跳跃查找阶段
    prev = 0
    while arr[min(step, n) - 1] < target:
        prev = step
        step += int(n ** 0.5)
        if prev >= n:
            return -1  # 未找到元素
    
    # 线性查找阶段
    while arr[prev] < target:
        prev += 1
        
        # 如果已到达下一步长或数组末尾，则未找到元素
        if prev == min(step, n):
            return -1
    
    # 检查是否找到目标元素
    if arr[prev] == target:
        return prev  # 返回元素索引
    
    return -1  # 未找到元素
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function jumpSearch(arr, target) {
    const n = arr.length;
    
    // 最佳步长
    const step = Math.floor(Math.sqrt(n));
    
    // 跳跃查找阶段
    let prev = 0;
    while (arr[Math.min(step, n) - 1] < target) {
        prev = step;
        step += Math.floor(Math.sqrt(n));
        if (prev >= n) {
            return -1; // 未找到元素
        }
    }
    
    // 线性查找阶段
    while (arr[prev] < target) {
        prev++;
        
        // 如果已到达下一步长或数组末尾，则未找到元素
        if (prev == Math.min(step, n)) {
            return -1;
        }
    }
    
    // 检查是否找到目标元素
    if (arr[prev] == target) {
        return prev; // 返回元素索引
    }
    
    return -1; // 未找到元素
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Jump Search
function jumpSearch(arr, target) {
    const n = arr.length;
    
    // 最佳步长
    const step = Math.floor(Math.sqrt(n));
    
    // 跳跃查找阶段
    let prev = 0;
    while (arr[Math.min(step, n) - 1] < target) {
        prev = step;
        step += Math.floor(Math.sqrt(n));
        if (prev >= n) {
            return -1; // 未找到元素
        }
    }
    
    // 线性查找阶段
    while (arr[prev] < target) {
        prev++;
        
        // 如果已到达下一步长或数组末尾，则未找到元素
        if (prev == Math.min(step, n)) {
            return -1;
        }
    }
    
    // 检查是否找到目标元素
    if (arr[prev] == target) {
        return prev; // 返回元素索引
    }
    
    return -1; // 未找到元素
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class JumpSearch {
    public static int jumpSearch(int[] arr, int target) {
        int n = arr.length;
        
        // 确定最佳步长
        int step = (int) Math.floor(Math.sqrt(n));
        
        // 跳跃查找阶段
        int prev = 0;
        while (arr[Math.min(step, n) - 1] < target) {
            prev = step;
            step += (int) Math.floor(Math.sqrt(n));
            if (prev >= n) {
                return -1;  // 未找到元素
            }
        }
        
        // 线性查找阶段
        while (arr[prev] < target) {
            prev++;
            
            // 如果已到达下一步长或数组末尾，则未找到元素
            if (prev == Math.min(step, n)) {
                return -1;
            }
        }
        
        // 检查是否找到目标元素
        if (arr[prev] == target) {
            return prev;  // 返回元素索引
        }
        
        return -1;  // 未找到元素
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
int jumpSearch(const std::vector<int>& arr, int target) {
    int n = arr.size();
    
    // 确定最佳步长
    int step = std::floor(std::sqrt(n));
    
    // 跳跃查找阶段
    int prev = 0;
    while (arr[std::min(step, n) - 1] < target) {
        prev = step;
        step += std::floor(std::sqrt(n));
        if (prev >= n) {
            return -1; // 未找到元素
        }
    }
    
    // 线性查找阶段
    while (arr[prev] < target) {
        prev++;
        
        // 如果已到达下一步长或数组末尾，则未找到元素
        if (prev == std::min(step, n)) {
            return -1;
        }
    }
    
    // 检查是否找到目标元素
    if (arr[prev] == target) {
        return prev; // 返回元素索引
    }
    
    return -1; // 未找到元素
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func jumpSearch(arr []int, target int) int {
    n := len(arr)
    
    // 确定最佳步长
    step := int(math.Floor(math.Sqrt(float64(n))))
    
    // 跳跃查找阶段
    prev := 0
    for arr[min(step, n) - 1] < target {
        prev = step
        step += int(math.Floor(math.Sqrt(float64(n))))
        if prev >= n {
            return -1 // 未找到元素
        }
    }
    
    // 线性查找阶段
    for arr[prev] < target {
        prev++
        
        // 如果已到达下一步长或数组末尾，则未找到元素
        if prev == min(step, n) {
            return -1
        }
    }
    
    // 检查是否找到目标元素
    if arr[prev] == target {
        return prev // 返回元素索引
    }
    
    return -1 // 未找到元素
}

func min(a, b int) int {
    if a < b {
        return a
    }
    return b
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <math.h>

static int minInt(int a, int b) {
    return (a < b) ? a : b;
}

int jumpSearch(int arr[], int n, int target) {
    if (n <= 0) return -1;
    int block = (int)sqrt((double)n);
    if (block < 1) block = 1;
    int step = block;
    int prev = 0;

    // 跳跃查找阶段
    while (arr[minInt(step, n) - 1] < target) {
        prev = step;
        step += block;
        if (prev >= n) return -1;
    }

    // 块内线性查找阶段
    int limit = minInt(step, n);
    while (prev < limit && arr[prev] < target) {
        prev++;
    }

    if (prev < limit && arr[prev] == target) {
        return prev;
    }
    return -1;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Jump Search?**

Jump Search operates in O(√n) time and O(1) space. Worst-case time can reach O(√n), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Jump Search?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Jump Search over alternatives?**

Jump ahead in √n steps on a sorted array to find the target block, then scan linearly in O(√n). Inside Searching Algorithms workflows, reach for Jump Search whenever you see 跳跃查找, Jump Search, jumpSearch requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Jump Search?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Jump Search actually used in real-world software engineering?**

As a core building block of Searching Algorithms, Jump Search powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Jump Search?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Searching Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
