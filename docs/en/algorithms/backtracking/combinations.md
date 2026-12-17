# Combinations & Combination Sum (组合与组合总和)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Combinations & Combination Sum — Advance a startIndex pointer to avoid duplicate sets and prune sorted branches early. It runs in O(C(n,k) · k) time and O(k) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(C(n,k) · k)` | `O(k)` | `O(C(n,k) · k)` |

## Intuition First

**Combinations & Combination Sum** is a foundational pillar of **Backtracking**. In plain English: Advance a startIndex pointer to avoid duplicate sets and prune sorted branches early.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(C(n,k) · k)` | Core asymptotic runtime |
| Space | `O(k)` | Auxiliary buffers or recursion call stack |


## When to Reach for Combinations & Combination Sum

Whenever a problem mentions cues like 组合与组合总和, Combinations & Combination Sum, combinations, 组合总和, or your brute-force draft risks Time Limit Exceeded, check whether **Combinations & Combination Sum** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def combine(n: int, k: int) -> list[list[int]]:
    res, path = [], []
    def backtrack(start: int):
        if len(path) == k:
            res.append(path[:])
            return
        for i in range(start, n - (k - len(path)) + 2):
            path.append(i)
            backtrack(i + 1)
            path.pop()
    backtrack(1)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function combine(n, k) {
  const res = [];
  const path = [];
  function backtrack(start) {
    if (path.length === k) {
      res.push([...path]);
      return;
    }
    // 剪枝：剩余数字个数必须够凑齐 k 个
    for (let i = start; i <= n - (k - path.length) + 1; i++) {
      path.push(i);
      backtrack(i + 1);
      path.pop();
    }
  }
  backtrack(1);
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function combine(n: number, k: number): number[][] {
  const res: number[][] = [];
  const path: number[] = [];
  const dfs = (start: number) => {
    if (path.length === k) { res.push([...path]); return; }
    for (let i = start; i <= n - (k - path.length) + 1; i++) {
      path.push(i);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(1);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class Combinations {
    public static List<List<Integer>> combine(int n, int k) {
        List<List<Integer>> res = new ArrayList<>();
        backtrack(n, k, 1, new ArrayList<>(), res);
        return res;
    }
    private static void backtrack(int n, int k, int start, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == k) { res.add(new ArrayList<>(path)); return; }
        for (int i = start; i <= n - (k - path.size()) + 1; i++) {
            path.add(i);
            backtrack(n, k, i + 1, path, res);
            path.remove(path.size() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

void dfsCombine(int n, int k, int start, std::vector<int>& path, std::vector<std::vector<int>>& res) {
    if ((int)path.size() == k) { res.push_back(path); return; }
    for (int i = start; i <= n - (k - (int)path.size()) + 1; ++i) {
        path.push_back(i);
        dfsCombine(n, k, i + 1, path, res);
        path.pop_back();
    }
}

std::vector<std::vector<int>> combine(int n, int k) {
    std::vector<std::vector<int>> res;
    std::vector<int> path;
    dfsCombine(n, k, 1, path, res);
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtrack

func Combine(n, k int) [][]int {
	var res [][]int
	var path []int
	var dfs func(start int)
	dfs = func(start int) {
		if len(path) == k {
			cp := append([]int(nil), path...)
			res = append(res, cp)
			return
		}
		for i := start; i <= n-(k-len(path))+1; i++ {
			path = append(path, i)
			dfs(i + 1)
			path = path[:len(path)-1]
		}
	}
	dfs(1)
	return res
}
```

</details>

## Curated LeetCode Practice

- [#77 Combinations](https://leetcode.com/problems/combinations/) (Medium)
- [#39 Combination Sum](https://leetcode.com/problems/combination-sum/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Combinations & Combination Sum?**

Combinations & Combination Sum operates in O(C(n,k) · k) time and O(k) space.

**Q: What is the fastest way for beginners to master Combinations & Combination Sum?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Combinations & Combination Sum over alternatives?**

Advance a startIndex pointer to avoid duplicate sets and prune sorted branches early. Inside Backtracking workflows, reach for Combinations & Combination Sum whenever you see 组合与组合总和, Combinations & Combination Sum, combinations requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Combinations & Combination Sum?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Combinations & Combination Sum actually used in real-world software engineering?**

As a core building block of Backtracking, Combinations & Combination Sum powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Combinations & Combination Sum?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Backtracking, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
