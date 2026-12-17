# Interpolation Search (插值查找)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Interpolation Search — Estimate the probe index proportionally like flipping a dictionary — O(log log n) on uniform data. It runs in O(log log n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(log log n)` | `O(1)` | `O(n)` |

## Intuition First

**Interpolation Search** is a foundational pillar of **Searching Algorithms**. In plain English: Estimate the probe index proportionally like flipping a dictionary — O(log log n) on uniform data.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(log log n)` | Best O(1), Worst O(n) |
| Space | `O(1)` | Auxiliary buffers or recursion call stack |


## When to Reach for Interpolation Search

Whenever a problem mentions cues like 插值查找, Interpolation Search, interpolationSearch, 按比例查找, or your brute-force draft risks Time Limit Exceeded, check whether **Interpolation Search** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def interpolation_search(arr: list[int], target: int) -> int:
    lo, hi = 0, len(arr) - 1
    while lo <= hi and arr[lo] <= target <= arr[hi]:
        if arr[lo] == arr[hi]:
            return lo if arr[lo] == target else -1
        pos = lo + ((target - arr[lo]) * (hi - lo)) // (arr[hi] - arr[lo])
        if arr[pos] == target: return pos
        if arr[pos] < target: lo = pos + 1
        else: hi = pos - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function interpolationSearch(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {
    if (arr[lo] === arr[hi]) return arr[lo] === target ? lo : -1;
    const pos = lo + Math.floor(((target - arr[lo]) * (hi - lo)) / (arr[hi] - arr[lo]));
    if (arr[pos] === target) return pos;
    if (arr[pos] < target) lo = pos + 1;
    else hi = pos - 1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Interpolation Search
function interpolationSearch(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {
    if (arr[lo] === arr[hi]) return arr[lo] === target ? lo : -1;
    const pos = lo + Math.floor(((target - arr[lo]) * (hi - lo)) / (arr[hi] - arr[lo]));
    if (arr[pos] === target) return pos;
    if (arr[pos] < target) lo = pos + 1;
    else hi = pos - 1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class InterpolationSearch {
    // 迭代实现
    public static int interpolationSearch(int[] arr, int target) {
        int low = 0;
        int high = arr.length - 1;
        
        while (low <= high && target >= arr[low] && target <= arr[high]) {
            // 使用插值公式计算位置
            int pos = low + (((target - arr[low]) * (high - low)) / 
                            (arr[high] - arr[low]));
            
            // 找到目标值
            if (arr[pos] == target) {
                return pos;
            }
            
            // 在左半部分继续查找
            if (arr[pos] > target) {
                high = pos - 1;
            }
            // 在右半部分继续查找
            else {
                low = pos + 1;
            }
        }
        
        // 未找到目标值
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
// 迭代实现
int interpolationSearch(const std::vector<int>& arr, int target) {
    int low = 0;
    int high = arr.size() - 1;
    
    while (low <= high && target >= arr[low] && target <= arr[high]) {
        // 避免除零错误
        if (arr[low] == arr[high]) {
            return (arr[low] == target) ? low : -1;
        }
        
        // 使用插值公式计算位置
        int pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low]);
        
        if (arr[pos] == target) {
            return pos;
        }
        
        if (arr[pos] > target) {
            high = pos - 1;
        } else {
            low = pos + 1;
        }
    }
    
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
// 迭代实现
func interpolationSearch(arr []int, target int) int {
    low := 0
    high := len(arr) - 1
    
    for low <= high && target >= arr[low] && target <= arr[high] {
        // 避免除零错误
        if arr[low] == arr[high] {
            if arr[low] == target {
                return low
            }
            return -1
        }
        
        // 使用插值公式计算位置
        pos := low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
        
        if arr[pos] == target {
            return pos
        }
        
        if arr[pos] > target {
            high = pos - 1
        } else {
            low = pos + 1
        }
    }
    
    return -1
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
// 迭代实现
int interpolationSearch(int arr[], int n, int target) {
    int low = 0;
    int high = n - 1;
    
    while (low <= high && target >= arr[low] && target <= arr[high]) {
        // 避免除零错误
        if (arr[low] == arr[high]) {
            return (arr[low] == target) ? low : -1;
        }
        
        // 使用插值公式计算位置
        int pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low]);
        
        if (arr[pos] == target) {
            return pos;
        }
        
        if (arr[pos] > target) {
            high = pos - 1;
        } else {
            low = pos + 1;
        }
    }
    
    return -1;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Interpolation Search?**

Interpolation Search operates in O(log log n) time and O(1) space. Worst-case time can reach O(n), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Interpolation Search?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Interpolation Search over alternatives?**

Estimate the probe index proportionally like flipping a dictionary — O(log log n) on uniform data. Inside Searching Algorithms workflows, reach for Interpolation Search whenever you see 插值查找, Interpolation Search, interpolationSearch requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Interpolation Search?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Interpolation Search actually used in real-world software engineering?**

As a core building block of Searching Algorithms, Interpolation Search powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Interpolation Search?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Searching Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
