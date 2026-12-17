# Divide and Conquer (分治算法思想)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Divide and Conquer — Split, solve independently, and combine — plus how to read complexity instantly via the Master Theorem. It runs in O(n log n) time and O(log n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Recursion & Divide-Conquer | `O(n log n)` | `O(log n)` | `O(n log n)` |

## Start with Sorting 8,000 Papers

Imagine sorting 8,000 shuffled student assignments by ID all by yourself. Scanning the whole stack repeatedly would take forever. Instead, split the pile in half into two stacks of 4,000 and hand them to two teammates. They split their piles again and again until everyone holds a single sheet, which is trivially sorted. Pairs then zip two sorted stacks together into larger sorted stacks until all 8,000 sheets sit in perfect order.

That strategy of breaking a hard problem into independent smaller pieces, solving them, and combining their results is **Divide and Conquer**.

## Why Splitting Beats Brute Force

Naive algorithms often scale at `O(n²)`, where 10x more data means 100x more work. Cutting input size in half each step drops even one million items down to single elements in only 20 levels. Keep the work per level lightweight, and runtime plummets from `O(n²)` to `O(n log n)` or `O(log n)`.

## Three Universal Steps

Every divide-and-conquer algorithm follows the same blueprint:

1. **Divide**: split the input into smaller, **non-overlapping** subproblems of the exact same shape.
2. **Conquer**: solve each subproblem recursively, returning directly at the base case.
3. **Combine**: assemble the sub-answers into the final answer for the original problem.

Note the clean dividing line between Divide and Conquer and Dynamic Programming: Divide and Conquer splits into **independent** subproblems, whereas Dynamic Programming deals with heavily **overlapping** subproblems that must be cached.

To estimate runtime at a glance via the **Master Theorem**, remember two everyday benchmarks:

- Splitting `n` into **2 halves**, solving both, with `O(n)` combine work per level (Merge Sort) runs in `O(n log n)`.
- Splitting `n` in half and solving only **1 half** with `O(1)` combine work (Binary Search) runs in `O(log n)`.

## Hand Trace on `[8, 3, 5, 1]`

1. **Divide**: split into `[8, 3]` and `[5, 1]`, then singletons `[8]`, `[3]`, `[5]`, `[1]`.
2. **Conquer**: single elements are already sorted.
3. **Combine**: zip `[8]` + `[3]` -> `[3, 8]`, zip `[5]` + `[1]` -> `[1, 5]`, then zip both halves into `[1, 3, 5, 8]`.

## When to Reach for It

Divide and Conquer underpins Merge Sort, Quick Sort, Binary Search, Binary Exponentiation, Closest Pair of Points, and distributed MapReduce pipelines.

## Common Coding Pitfalls

Make sure your midpoint split strictly shrinks both halves: pair `[left, mid]` with `[mid + 1, right]`, never `[mid, right]`, or a 2-element range loops forever. Keep the combine step fast, and guard against lopsided splits (like poor Quick Sort pivots) that flatten the recursion tree back to `O(n²)`.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def count_inversions(arr: list[int]) -> int:
    nums = arr[:]
    def sort_count(l: int, r: int) -> int:
        if l >= r:
            return 0
        mid = (l + r) // 2
        inv = sort_count(l, mid) + sort_count(mid + 1, r)
        tmp, i, j = [], l, mid + 1
        while i <= mid and j <= r:
            if nums[i] <= nums[j]:
                tmp.append(nums[i]); i += 1
            else:
                inv += mid - i + 1
                tmp.append(nums[j]); j += 1
        tmp.extend(nums[i:mid + 1])
        tmp.extend(nums[j:r + 1])
        nums[l:r + 1] = tmp
        return inv
    return sort_count(0, len(nums) - 1)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 分治经典代表：归并统计逆序对总数（O(n log n)）
function countInversions(arr) {
  const nums = [...arr];
  function sortAndCount(l, r) {
    if (l >= r) return 0;
    const mid = (l + r) >> 1;
    let inv = sortAndCount(l, mid) + sortAndCount(mid + 1, r);
    const tmp = [];
    let i = l, j = mid + 1;
    while (i <= mid && j <= r) {
      if (nums[i] <= nums[j]) tmp.push(nums[i++]);
      else {
        inv += mid - i + 1; // 左侧剩余元素全部大于 nums[j]
        tmp.push(nums[j++]);
      }
    }
    while (i <= mid) tmp.push(nums[i++]);
    while (j <= r) tmp.push(nums[j++]);
    for (let k = 0; k < tmp.length; k++) nums[l + k] = tmp[k];
    return inv;
  }
  return sortAndCount(0, nums.length - 1);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function countInversions(arr: number[]): number {
  const nums = [...arr];
  const solve = (l: number, r: number): number => {
    if (l >= r) return 0;
    const mid = (l + r) >> 1;
    let inv = solve(l, mid) + solve(mid + 1, r);
    const tmp: number[] = [];
    let i = l, j = mid + 1;
    while (i <= mid && j <= r) {
      if (nums[i] <= nums[j]) tmp.push(nums[i++]);
      else { inv += mid - i + 1; tmp.push(nums[j++]); }
    }
    while (i <= mid) tmp.push(nums[i++]);
    while (j <= r) tmp.push(nums[j++]);
    for (let k = 0; k < tmp.length; k++) nums[l + k] = tmp[k];
    return inv;
  };
  return solve(0, nums.length - 1);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class DivideAndConquer {
    public static long countInversions(int[] nums) {
        int[] copy = nums.clone();
        return sortCount(copy, 0, copy.length - 1);
    }
    private static long sortCount(int[] a, int l, int r) {
        if (l >= r) return 0;
        int mid = l + (r - l) / 2;
        long inv = sortCount(a, l, mid) + sortCount(a, mid + 1, r);
        int[] tmp = new int[r - l + 1];
        int i = l, j = mid + 1, k = 0;
        while (i <= mid && j <= r) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else { inv += mid - i + 1; tmp[k++] = a[j++]; }
        }
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= r) tmp[k++] = a[j++];
        System.arraycopy(tmp, 0, a, l, tmp.length);
        return inv;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

long long sortCount(std::vector<int>& a, int l, int r) {
    if (l >= r) return 0;
    int mid = l + (r - l) / 2;
    long long inv = sortCount(a, l, mid) + sortCount(a, mid + 1, r);
    std::vector<int> tmp;
    tmp.reserve(r - l + 1);
    int i = l, j = mid + 1;
    while (i <= mid && j <= r) {
        if (a[i] <= a[j]) tmp.push_back(a[i++]);
        else { inv += mid - i + 1; tmp.push_back(a[j++]); }
    }
    while (i <= mid) tmp.push_back(a[i++]);
    while (j <= r) tmp.push_back(a[j++]);
    for (int k = 0; k < (int)tmp.size(); ++k) a[l + k] = tmp[k];
    return inv;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dnc

func CountInversions(arr []int) int {
	a := append([]int(nil), arr...)
	var solve func(l, r int) int
	solve = func(l, r int) int {
		if l >= r {
			return 0
		}
		mid := l + (r-l)/2
		inv := solve(l, mid) + solve(mid+1, r)
		tmp := make([]int, 0, r-l+1)
		i, j := l, mid+1
		for i <= mid && j <= r {
			if a[i] <= a[j] {
				tmp = append(tmp, a[i])
				i++
			} else {
				inv += mid - i + 1
				tmp = append(tmp, a[j])
				j++
			}
		}
		tmp = append(tmp, a[i:mid+1]...)
		tmp = append(tmp, a[j:r+1]...)
		copy(a[l:r+1], tmp)
		return inv
	}
	return solve(0, len(a)-1)
}
```

</details>

## Curated LeetCode Practice

- [#315 Count of Smaller Numbers After Self](https://leetcode.com/problems/count-of-smaller-numbers-after-self/) (Hard)
- [#493 Reverse Pairs](https://leetcode.com/problems/reverse-pairs/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Divide and Conquer?**

Divide and Conquer operates in O(n log n) time and O(log n) space.

**Q: What is the fastest way for beginners to master Divide and Conquer?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Divide and Conquer over alternatives?**

Split, solve independently, and combine — plus how to read complexity instantly via the Master Theorem. Inside Recursion & Divide-Conquer workflows, reach for Divide and Conquer whenever you see 分治算法思想, Divide and Conquer, divideAndConquer requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Divide and Conquer?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Divide and Conquer actually used in real-world software engineering?**

As a core building block of Recursion & Divide-Conquer, Divide and Conquer powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Divide and Conquer?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Recursion & Divide-Conquer, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
