# Interpolation Search (插值查找)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Interpolation Search — Estimate the probe index proportionally like flipping a dictionary — O(log log n) on uniform data. It runs in O(log log n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(log log n)` | `O(1)` | `O(n)` |

## Flipping a Dictionary Like a Human

When Yupi opens a paper dictionary to look up a word starting with "Z", he never starts in the middle like Binary Search. He flips straight toward the back pages because "Z" sits near the end of the alphabet.

Interpolation Search turns that exact intuition into an index formula.

## Proportional Guessing Beats Halving on Uniform Data

Binary Search always probes the midpoint at ratio `0.5`. Interpolation Search estimates the probe slot proportionally based on how close `target` sits between `arr[low]` and `arr[high]`.

$$pos = low + \left\lfloor \frac{target - arr[low]}{arr[high] - arr[low]} \times (high - low) \right\rfloor$$

**On large, sorted, uniformly distributed arrays, that proportional guess converges in $O(\log \log n)$ average time with $O(1)$ space.** For one billion uniform records, Binary Search takes around 30 probes while Interpolation Search averages only 4 or 5.

## Step-by-Step Hand Trace

Search for `20` in `[10, 12, 20, 35, 50, 60]` (`n = 6`).

| Round | Bounds `[low, high]` | Estimated `pos` | Value Check & Update |
| --- | --- | --- | --- |
| 1 | `[0, 5]` (`10` to `60`) | `0 + floor(10 / 50 × 5) = 1` | `arr[1] = 12 < 20`, set `low = 2` |
| 2 | `[2, 5]` (`20` to `60`) | `2 + floor(0 / 40 × 3) = 2` | `arr[2] = 20 == 20`, return `2` |

## When to Use It and Common Pitfalls

Use Interpolation Search on uniform sorted numerical datasets like evenly spaced timestamps or dense sequential IDs. Avoid it on heavily skewed or exponential distributions such as `[1, 2, 3, 4, 1000000]`, where probes crawl forward one index at a time and degrade to $O(n)$ worst-case time.

Guard three bugs carefully. Always keep `target >= arr[low] && target <= arr[high]` in your loop condition so `pos` never leaves `[low, high]`. Handle `arr[low] == arr[high]` separately before dividing to avoid division by zero. And watch for 32-bit integer overflow when multiplying `(target - arr[low])` by `(high - low)`.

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
