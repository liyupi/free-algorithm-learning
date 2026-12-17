# Combinations & Combination Sum (组合与组合总和)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Combinations & Combination Sum — Advance a startIndex pointer to avoid duplicate sets and prune sorted branches early. It runs in O(C(n,k) · k) time and O(k) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(C(n,k) · k)` | `O(k)` | `O(C(n,k) · k)` |

## Start with a Gift Box Example

Suppose Yupi has four merch items numbered `1, 2, 3, 4` and wants to pack any `2` of them into a giveaway box. Unlike permutations, order does not matter here: packing `[1, 2]` gives the exact same box as `[2, 1]`. Counting or listing unordered selections is the **Combinations** problem. Attach prices and ask which selections add up to a target budget, and you get **Combination Sum**.

## Why the Permutation Template Creates Duplicates

If you reuse a `used` array from permutations, the search happily generates both `[1, 2]` and `[2, 1]`. Filtering duplicates afterward with a hash set wastes time exploring redundant branches that should never have existed.

## One Pointer Prevents Looking Back

The cure is a single integer parameter: `startIndex`. Once your current level picks index `i`, the next recursive level is only allowed to inspect indices at or after `i`, never to the left.

- If each item can be picked **once**, recurse with `i + 1`.
- If the same item can be reused **multiple times** (as in Combination Sum I), recurse with `i`.

You can also **prune** hopeless branches early. When picking `k` items out of `n`, stop the loop once fewer than `k - path.length` elements remain. For Combination Sum, sort the candidates ascending first; as soon as `candidates[i] > remainingTarget`, `break` immediately because every later candidate is even larger.

## Hand Trace on `[1, 2, 3, 4]` with `k = 2`

1. Start at `startIndex = 0`, pick `1`. Recurse from `2` to record `[1, 2]`, `[1, 3]`, and `[1, 4]`.
2. Backtrack and pick `2`. Recurse from `3` (never revisiting `1`) to record `[2, 3]` and `[2, 4]`.
3. Backtrack and pick `3`. Recurse from `4` to record `[3, 4]`.
4. At `4`, not enough items remain to reach length `2`, so pruning stops the loop cleanly.

All 6 combinations emerge with zero duplicates.

## When to Reach for It

This exact skeleton powers LeetCode 77 (Combinations), 39 (Combination Sum), and 40 (Combination Sum II), as well as real-world coupon bundling, team selection, and subset-budget matching.

## Common Coding Pitfalls

Double-check whether the problem allows reusing the same element (`i` vs `i + 1`). Verify your pruning upper bound on a tiny case like `n = 4, k = 2` so an off-by-one mistake never drops the last valid combo. Finally, when input candidates contain duplicates, sort first and skip `i > startIndex && candidates[i] === candidates[i - 1]` to deduplicate choices on the same tree level.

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
