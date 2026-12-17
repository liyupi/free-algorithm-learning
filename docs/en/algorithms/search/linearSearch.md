# Linear Search (线性查找)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Linear Search — Scan sequentially from index 0 to n-1 — works on any unsorted collection with O(1) space. It runs in O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(n)` | `O(1)` | `O(n)` |

## Checking Sticky Notes One by One

Suppose Yupi has 5 unsorted parcel pickup codes scattered across his desk, `[308, 114, 520, 209, 416]`, and needs to locate `209`.

With no sorting and no index, checking them one by one from left to right until you spot `209` or run out of notes is the only sound move. That is Linear Search.

## Why Linear Search Still Matters in Practice

After learning Binary Search and Hash Tables, beginners often dismiss $O(n)$ search as naive. Yet Linear Search remains indispensable for two practical reasons.

First, it requires **zero preprocessing** and works on unsorted arrays, linked lists, or streams alike. Second, it uses **$O(1)$ extra space** and reads contiguous memory sequentially, making it remarkably fast on tiny collections (say, under 30 items) or one-off lookups where building a hash map or sorting first would cost more than just scanning once.

## Step-by-Step Hand Trace

Search for `209` inside `[308, 114, 520, 209, 416]`.

| Index `i` | `arr[i]` | Matches `209`? | Action |
| --- | --- | --- | --- |
| `0` | `308` | No | Move to `1` |
| `1` | `114` | No | Move to `2` |
| `2` | `520` | No | Move to `3` |
| `3` | `209` | Yes | Return index `3` |

If the target is absent (such as `999`), the loop finishes all `n` elements and returns `-1`. Best-case time is $O(1)$, average and worst-case time are $O(n)$, and space is $O(1)$.

## Common Pitfalls to Avoid

Never return `0` to signal "not found", because `0` is a valid index; use `-1` or a language-native option type instead. When duplicates can occur, confirm whether callers expect the first match, the last match, or all matching indices. And once lookups happen repeatedly on large datasets, upgrade to Binary Search or a Hash Table.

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
