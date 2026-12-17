# Linear Search (线性查找)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Linear Search — Scan sequentially from index 0 to n-1 — works on any unsorted collection with O(1) space. It runs in O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(n)` | `O(1)` | `O(n)` |

## Intuition First

**Linear Search** is a foundational pillar of **Searching Algorithms**. In plain English: Scan sequentially from index 0 to n-1 — works on any unsorted collection with O(1) space.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n)` | Best O(1), Worst O(n) |
| Space | `O(1)` | Auxiliary buffers or recursion call stack |


## When to Reach for Linear Search

Whenever a problem mentions cues like 线性查找, Linear Search, linearSearch, 顺序查找, or your brute-force draft risks Time Limit Exceeded, check whether **Linear Search** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Linear Search
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LinearSearch {
    public static int linearSearch(int[] arr, int target) {
        // 遍历数组
        for (int i = 0; i < arr.length; i++) {
            // 找到目标值，返回索引
            if (arr[i] == target) {
                return i;
            }
        }
        // 未找到目标值，返回-1
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
int linearSearch(const std::vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func linearSearch(arr []int, target int) int {
    for i := 0; i < len(arr); i++ {
        if arr[i] == target {
            return i
        }
    }
    return -1
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Linear Search?**

Linear Search operates in O(n) time and O(1) space. Worst-case time can reach O(n), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Linear Search?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Linear Search over alternatives?**

Scan sequentially from index 0 to n-1 — works on any unsorted collection with O(1) space. Inside Searching Algorithms workflows, reach for Linear Search whenever you see 线性查找, Linear Search, linearSearch requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Linear Search?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Linear Search actually used in real-world software engineering?**

As a core building block of Searching Algorithms, Linear Search powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Linear Search?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Searching Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
