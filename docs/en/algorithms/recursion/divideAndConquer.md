# Divide and Conquer (分治算法思想)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Divide and Conquer splits a large problem into smaller, structurally identical, independent subproblems, solves each recursively down to trivial base cases, and combines their answers into the global result.

Its strength lies in turning quadratic brute force into O(n log n) or O(log n) speed while unlocking natural parallelism across CPU cores and distributed machines; its pitfalls are recursion overhead and severe degradation whenever splits become lopsided.

Merge Sort, Quick Sort, Fast Fourier Transforms (FFT), MapReduce pipelines, and distributed search aggregations all run on this paradigm. Remember the three-step skeleton—Divide, Conquer, Combine—and read the Master Theorem as a level-by-level workload tug-of-war to estimate complexity in seconds.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Recursion & Divide-Conquer | `O(n log n)` | `O(log n)` | `O(n log n)` |

![Divide and Conquer Whiteboard Diagram](../../../../assets/whiteboard/divideAndConquer-en.jpg)

## Sorting a Thousand Resumes Through Divide and Conquer

Suppose you need to rank 1,024 candidate resumes by score from highest to lowest. Having one person compare every resume against every other resume burns over half a million pairwise checks ($O(n^2)$).

Instead, split the stack in half—512 resumes to Team Lead A and 512 to Team Lead B—and let each lead keep halving down the org chart. Ten splits later, every teammate holds a single resume, which is trivially sorted without doing any work. Now each manager simply zips together the two sorted stacks handed up from below, always picking the higher top score next.

That timeless workflow—break a giant task into independent pieces, solve the tiny leaves directly, and combine results upward—is **Divide and Conquer**.

## The Three-Step Framework and Subproblem Independence

Every Divide and Conquer algorithm follows three crisp phases:

1. **Divide**: Partition the size-$n$ input into $a$ smaller subproblems of size roughly $n / b$ with the exact same structure. Crucially, the subproblems must be **mutually independent (non-overlapping)** so solving one never mutates or repeats another.
2. **Conquer**: Return immediately on tiny base cases (0 or 1 element, exponent 0); otherwise solve each piece recursively.
3. **Combine**: Assemble the subproblem outputs into the parent answer.

Notice how different algorithms place their heavy lifting in different phases. [Quick Sort](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) spends all its effort dividing via in-place partitioning and does zero work in Combine, whereas [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) divides in $O(1)$ arithmetic and invests all its effort in a linear two-pointer Combine.

## Reading the Master Theorem Through a Workload Tug-of-War

Textbook statements of the **Master Theorem** often look intimidating, yet the intuition is pure common sense: a level-by-level workload tug-of-war between the top of the recursion tree and the bottom leaves.

![Three Master Theorem workload shapes comparing branching a against shrinkage b^d](../../../../assets/whiteboard/divideAndConquer-master-theorem-en.jpg)

Most balanced divide-and-conquer runtimes obey:

$$T(n) = a \cdot T\!\left(\frac{n}{b}\right) + O(n^d)$$

Here $a$ is the number of subproblems spawned per call, $b$ is the factor by which input size shrinks, and $O(n^d)$ is the split-plus-merge work done at a single node. Moving one level down multiplies the number of subproblems by $a$, while shrinking each subproblem's work by a factor of $b^d$. Total work at the next level is therefore $\frac{a}{b^d}$ times the current level, creating just three outcomes:

1. **Top-heavy ($a < b^d$, i.e., $d > \log_b a$)**: Per-level work decays geometrically, so the root dominates → **$O(n^d)$**. Example: [Quickselect](https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) does $O(n)$ partitioning ($d = 1$) and recurses on only one side ($a = 1, b = 2$): $1 < 2^1 \Rightarrow O(n)$.
2. **Balanced per level ($a = b^d$, i.e., $d = \log_b a$)**: Every level performs the exact same total $O(n^d)$ work across $\log_b n$ levels → **$O(n^d \log n)$**. Example: [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) ($a=2, b=2, d=1 \Rightarrow O(n \log n)$) and [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) ($a=1, b=2, d=0 \Rightarrow O(\log n)$).
3. **Leaf-heavy ($a > b^d$, i.e., $d < \log_b a$)**: Subproblem proliferation wins and leaf nodes dominate → **$O(n^{\log_b a})$**. Example: Karatsuba multiplication trims 4 half-size multiplications down to 3 ($a=3, b=2, d=1$), slashing grade-school $O(n^2)$ down to $O(n^{\log_2 3}) \approx O(n^{1.585})$.

**To read the Master Theorem in three seconds, compare branching growth $a$ against per-level shrinkage $b^d$.**

| Algorithm | Recurrence $T(n)$ | $(a, b, d)$ | Dominant Force | Time Complexity |
| --- | --- | --- | --- | --- |
| [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) / [Binary Exponentiation](https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $T(n/2) + O(1)$ | $(1, 2, 0)$ | $a = b^d$ Balanced | $O(\log n)$ |
| [Quickselect](https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (avg) | $T(n/2) + O(n)$ | $(1, 2, 1)$ | $a < b^d$ Root wins | $O(n)$ |
| [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) / Inversion Count | $2T(n/2) + O(n)$ | $(2, 2, 1)$ | $a = b^d$ Balanced | $O(n \log n)$ |
| Full Binary Tree Traversal | $2T(n/2) + O(1)$ | $(2, 2, 0)$ | $a > b^d$ Leaves win | $O(n)$ |
| Karatsuba Multiplication | $3T(n/2) + O(n)$ | $(3, 2, 1)$ | $a > b^d$ Leaves win | $O(n^{1.585})$ |
| Strassen Matrix Multiply | $7T(n/2) + O(n^2)$ | $(7, 2, 2)$ | $a > b^d$ Leaves win | $O(n^{2.807})$ |

Keep in mind that the Master Theorem requires **balanced proportional splits**. If bad pivots turn Quick Sort into $T(n) = T(n - 1) + O(n)$, shrinkage is subtractive rather than multiplicative and runtime collapses to $O(n^2)$.

## Four Production Engineering Uses of Divide and Conquer

In **distributed big-data frameworks (MapReduce & Spark)**, terabytes of logs are partitioned across hundreds of worker nodes for independent parallel `Map` processing and merged via `Shuffle` and `Reduce`—Divide and Conquer scaled to entire datacenters.

In **signal processing and media codecs (FFT)**, the Cooley-Tukey Fast Fourier Transform splits audio and radio samples recursively into even and odd indices, cutting Discrete Fourier Transform cost from $O(n^2)$ to $O(n \log n)$ and making real-time audio compression, noise cancellation, and 5G possible.

In **distributed search and database sharding**, engines like Elasticsearch broadcast a Top-K query across shards, let each shard sort its local Top-K independently, and perform a K-way merge on the coordinator node.

In **cryptography and 3D graphics**, big-integer libraries (OpenSSL, GMP) rely on Karatsuba and Toom-Cook multiplication for multi-thousand-bit RSA keys, while game engines partition 3D worlds with Octrees and Bounding Volume Hierarchies (BVH) to cull invisible geometry in logarithmic time.

## Divide and Conquer vs. Dynamic Programming and Decrease-and-Conquer

The decisive boundary between Divide and Conquer and [Dynamic Programming](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) is **subproblem overlap**. Divide and Conquer splits problems into disjoint independent pieces (each solved once), whereas DP tackles heavily overlapping subproblems (like [Fibonacci](https://algo.codefather.cn/en/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or Knapsack) that must be cached or tabulated to avoid exponential recomputation.

![Disjoint independent subproblem tree in Divide & Conquer vs. shared overlapping DAG in DP](../../../../assets/whiteboard/divideAndConquer-vs-dp-en.jpg)

Meanwhile, algorithms like [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Binary Exponentiation](https://algo.codefather.cn/en/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Quickselect](https://algo.codefather.cn/en/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) discard one half completely and recurse down only one branch ($a = 1$)—a specialized subset often called **Decrease and Conquer**. Within sorting itself, compare pre-split vs. post-merge trade-offs in [Quick Sort vs. Merge Sort](https://algo.codefather.cn/en/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Binary Exponentiation, Then Count Inversions in Merge

Let's apply Divide and Conquer across two progressive labs: first halving an exponent to $O(\log n)$, then harvesting cross-boundary information during a merge pass.

![Counting mid - i + 1 cross-split inversions in O(1) whenever left(i) > right(j) during merge](../../../../assets/whiteboard/divideAndConquer-inversion-merge-en.jpg)

### 1. Start With O(log n) Binary Exponentiation

Computing $x^n$ by multiplying $x$ one step at a time takes $O(n)$. Splitting $x^n = (x^{\lfloor n/2 \rfloor})^2$ (times one extra $x$ when $n$ is odd) computes `half` once per level in $O(\log n)$ time, while safely converting negative exponents—including 32-bit `INT_MIN`—using 64-bit integer promotion.

#### 💻 Divide-and-Conquer Binary Exponentiation myPow(x, n)

<details open>
<summary><b>Python</b></summary>

```python
def my_pow(x: float, n: int) -> float:
    def fast_pow(base: float, exp: int) -> float:
        if exp == 0:
            return 1.0
        # 缓存 half 避免重复递归，保证严格 O(log n)
        half = fast_pow(base, exp // 2)
        return half * half if exp % 2 == 0 else half * half * base

    if n < 0:
        return 1.0 / fast_pow(x, -n)
    return fast_pow(x, n)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 分治版快速幂：每次将指数对半拆分，时间 O(log |n|)，空间 O(log |n|)
function myPow(x, n) {
  function fastPow(base, exp) {
    if (exp === 0) return 1.0;
    // 关键：只递归调用 1 次并缓存 half，避免写成 fastPow * fastPow 退化成 O(n)
    const half = fastPow(base, Math.floor(exp / 2));
    return exp % 2 === 0 ? half * half : half * half * base;
  }

  if (n < 0) {
    return 1.0 / fastPow(x, -n);
  }
  return fastPow(x, n);
}

const p1 = myPow(2, 10);
const p2 = myPow(2, -2);
const p3 = myPow(3, 0);
const p4 = myPow(2, 30);

console.log("2^10 =", p1, "| 2^-2 =", p2, "| 3^0 =", p3, "| 2^30 =", p4);

const ok =
  p1 === 1024 &&
  Math.abs(p2 - 0.25) < 1e-9 &&
  p3 === 1 &&
  p4 === 1073741824;
console.log(ok ? "✅ 分治快速幂自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function myPow(x: number, n: number): number {
  const fastPow = (base: number, exp: number): number => {
    if (exp === 0) return 1.0;
    const half = fastPow(base, Math.floor(exp / 2));
    return exp % 2 === 0 ? half * half : half * half * base;
  };
  return n < 0 ? 1.0 / fastPow(x, -n) : fastPow(x, n);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class FastPowerDC {
    public static double myPow(double x, int n) {
        // 先转为 long，避免 n = Integer.MIN_VALUE 时 -n 溢出
        long exp = n;
        if (exp < 0) {
            x = 1.0 / x;
            exp = -exp;
        }
        return fastPow(x, exp);
    }

    private static double fastPow(double base, long exp) {
        if (exp == 0) return 1.0;
        double half = fastPow(base, exp / 2);
        return (exp % 2 == 0) ? half * half : half * half * base;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
class FastPowerDC {
    static double fastPow(double base, long long exp) {
        if (exp == 0) return 1.0;
        double half = fastPow(base, exp / 2);
        return (exp % 2 == 0) ? half * half : half * half * base;
    }
public:
    static double myPow(double x, int n) {
        long long exp = n;
        if (exp < 0) {
            x = 1.0 / x;
            exp = -exp;
        }
        return fastPow(x, exp);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package divideconquer

func MyPow(x float64, n int) float64 {
	exp := int64(n)
	if exp < 0 {
		x = 1.0 / x
		exp = -exp
	}
	var fastPow func(float64, int64) float64
	fastPow = func(base float64, e int64) float64 {
		if e == 0 {
			return 1.0
		}
		half := fastPow(base, e/2)
		if e%2 == 0 {
			return half * half
		}
		return half * half * base
	}
	return fastPow(x, exp)
}
```

</details>


### 2. Upgrade to Counting Cross-Split Inversions During Merge

An **inversion** is a pair `(i, j)` with `i < j` and `arr[i] > arr[j]`. Naive pairwise checking costs $O(n^2)$. Using Divide and Conquer, total inversions equal left-half inversions plus right-half inversions plus cross-split inversions. Because both halves arrive sorted during the merge step, whenever `left[i] > right[j]`, **every remaining element from `i` through `mid`** also beats `right[j]`—adding `mid - i + 1` inversions in $O(1)$ and dropping total time to $O(n \log n)$.

#### 💻 Count Array Inversions via Divide-and-Conquer Merge

<details open>
<summary><b>Python</b></summary>

```python
def count_inversions(nums: list[int]) -> int:
    n = len(nums)
    if n <= 1:
        return 0
    arr = nums[:]
    buf = [0] * n

    def sort_and_count(left: int, right: int) -> int:
        if left >= right:
            return 0
        mid = (left + right) // 2
        total = sort_and_count(left, mid) + sort_and_count(mid + 1, right)
        i, j, k = left, mid + 1, left
        while i <= mid and j <= right:
            if arr[i] <= arr[j]:
                buf[k] = arr[i]
                i += 1
            else:
                total += mid - i + 1
                buf[k] = arr[j]
                j += 1
            k += 1
        while i <= mid:
            buf[k] = arr[i]
            i += 1
            k += 1
        while j <= right:
            buf[k] = arr[j]
            j += 1
            k += 1
        arr[left : right + 1] = buf[left : right + 1]
        return total

    return sort_and_count(0, n - 1)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 借归并分治的合并阶段 O(n log n) 统计逆序对总数
function countInversions(nums) {
  if (nums.length <= 1) return 0;
  const arr = nums.slice();
  const buf = new Array(arr.length);

  function sortAndCount(left, right) {
    if (left >= right) return 0;
    const mid = left + Math.floor((right - left) / 2);
    let total = sortAndCount(left, mid) + sortAndCount(mid + 1, right);

    // 合并两个已排序区间 [left..mid] 和 [mid+1..right]
    let i = left;
    let j = mid + 1;
    let k = left;
    while (i <= mid && j <= right) {
      if (arr[i] <= arr[j]) {
        buf[k++] = arr[i++];
      } else {
        // arr[i] > arr[j] 说明左半段从 i 到 mid 的全部元素均大于 arr[j]
        total += mid - i + 1;
        buf[k++] = arr[j++];
      }
    }
    while (i <= mid) buf[k++] = arr[i++];
    while (j <= right) buf[k++] = arr[j++];
    for (let p = left; p <= right; p++) arr[p] = buf[p];
    return total;
  }

  return sortAndCount(0, arr.length - 1);
}

// 暴力 O(n^2) 对拍函数用于交叉校验
function countInversionsBrute(nums) {
  let cnt = 0;
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] > nums[j]) cnt++;
    }
  }
  return cnt;
}

const cases = [
  [],
  [1, 2, 3, 4],
  [5, 4, 3, 2, 1],
  [7, 5, 6, 4],
  [3, 3, 1, 2, 3],
];

let allMatch = true;
for (const c of cases) {
  const fast = countInversions(c);
  const brute = countInversionsBrute(c);
  console.log("样例", JSON.stringify(c), "-> 分治:", fast, "| 暴力:", brute);
  if (fast !== brute) allMatch = false;
}

console.log(allMatch ? "✅ 分治统计逆序对与暴力对拍全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function countInversions(nums: number[]): number {
  if (nums.length <= 1) return 0;
  const arr = nums.slice();
  const buf = new Array<number>(arr.length);

  const sortAndCount = (left: number, right: number): number => {
    if (left >= right) return 0;
    const mid = left + Math.floor((right - left) / 2);
    let total = sortAndCount(left, mid) + sortAndCount(mid + 1, right);
    let i = left;
    let j = mid + 1;
    let k = left;
    while (i <= mid && j <= right) {
      if (arr[i] <= arr[j]) {
        buf[k++] = arr[i++];
      } else {
        total += mid - i + 1;
        buf[k++] = arr[j++];
      }
    }
    while (i <= mid) buf[k++] = arr[i++];
    while (j <= right) buf[k++] = arr[j++];
    for (let p = left; p <= right; p++) arr[p] = buf[p];
    return total;
  };

  return sortAndCount(0, arr.length - 1);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class InversionCounter {
    public static long countInversions(int[] nums) {
        if (nums.length <= 1) return 0L;
        int[] arr = nums.clone();
        int[] buf = new int[arr.length];
        return sortAndCount(arr, buf, 0, arr.length - 1);
    }

    private static long sortAndCount(int[] arr, int[] buf, int left, int right) {
        if (left >= right) return 0L;
        int mid = left + (right - left) / 2;
        long total = sortAndCount(arr, buf, left, mid)
                   + sortAndCount(arr, buf, mid + 1, right);
        int i = left, j = mid + 1, k = left;
        while (i <= mid && j <= right) {
            if (arr[i] <= arr[j]) {
                buf[k++] = arr[i++];
            } else {
                total += (mid - i + 1);
                buf[k++] = arr[j++];
            }
        }
        while (i <= mid) buf[k++] = arr[i++];
        while (j <= right) buf[k++] = arr[j++];
        System.arraycopy(buf, left, arr, left, right - left + 1);
        return total;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

long long sortAndCount(std::vector<int>& arr, std::vector<int>& buf, int left, int right) {
    if (left >= right) return 0LL;
    int mid = left + (right - left) / 2;
    long long total = sortAndCount(arr, buf, left, mid)
                    + sortAndCount(arr, buf, mid + 1, right);
    int i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) {
            buf[k++] = arr[i++];
        } else {
            total += (mid - i + 1);
            buf[k++] = arr[j++];
        }
    }
    while (i <= mid) buf[k++] = arr[i++];
    while (j <= right) buf[k++] = arr[j++];
    for (int p = left; p <= right; ++p) arr[p] = buf[p];
    return total;
}

long long countInversions(const std::vector<int>& nums) {
    if (nums.size() <= 1) return 0LL;
    std::vector<int> arr = nums;
    std::vector<int> buf(nums.size());
    return sortAndCount(arr, buf, 0, static_cast<int>(arr.size()) - 1);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package divideconquer

func CountInversions(nums []int) int64 {
	n := len(nums)
	if n <= 1 {
		return 0
	}
	arr := append([]int(nil), nums...)
	buf := make([]int, n)

	var sortAndCount func(int, int) int64
	sortAndCount = func(left, right int) int64 {
		if left >= right {
			return 0
		}
		mid := left + (right-left)/2
		total := sortAndCount(left, mid) + sortAndCount(mid+1, right)
		i, j, k := left, mid+1, left
		for i <= mid && j <= right {
			if arr[i] <= arr[j] {
				buf[k] = arr[i]
				i++
			} else {
				total += int64(mid - i + 1)
				buf[k] = arr[j]
				j++
			}
			k++
		}
		for i <= mid {
			buf[k] = arr[i]
			i++
			k++
		}
		for j <= right {
			buf[k] = arr[j]
			j++
			k++
		}
		copy(arr[left:right+1], buf[left:right+1])
		return total
	}

	return sortAndCount(0, n-1)
}
```

</details>


## High-Impact Variants of Divide and Conquer

Four advanced extensions build straight on this pattern: **K-way merging** (pairwise merging $k$ sorted lists in $O(N \log k)$), **algebraic branch reduction** (Karatsuba and Strassen cutting $a$ to lower the complexity exponent), **crossing-boundary merges** (explored next in [Maximum Subarray (D&C)](https://algo.codefather.cn/en/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Closest Pair of Points](https://algo.codefather.cn/en/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), and **offline CDQ divide-and-conquer** for 3D partial-order queries in competitive programming.

## What to Learn Next

1. Pair this framework with [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then dive into crossing-split classics [Maximum Subarray (D&C)](https://algo.codefather.cn/en/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Closest Pair of Points](https://algo.codefather.cn/en/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Practice real interview applications on [Majority Element](https://algo.codefather.cn/en/problems/169-majority-element?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Kth Largest Element in an Array](https://algo.codefather.cn/en/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Merge k Sorted Lists](https://algo.codefather.cn/en/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#50 Pow(x, n)](https://leetcode.com/problems/powx-n/) (Medium)
- [#169 Majority Element](https://leetcode.com/problems/majority-element/) (Easy)
- [#23 Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) (Hard)
- [#215 Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) (Medium)
- [#4 Median of Two Sorted Arrays](https://leetcode.com/problems/median-of-two-sorted-arrays/) (Hard)

## Frequently Asked Questions

**Q: How can I remember the three cases of the Master Theorem without memorizing complex math?**

For T(n) = aT(n/b) + O(n^d), just compare a with b^d. If a < b^d the root dominates: O(n^d). If a = b^d every level ties across log n levels: O(n^d log n). If a > b^d the leaves dominate: O(n^(log_b a)).

**Q: Why does saving just one sub-multiplication (4 to 3) drop Karatsuba from O(n²) to O(n^1.585)?**

Branching factor a sits inside the exponent O(n^(log_2 a)). Dropping a from 4 to 3 shrinks the branching factor at every single level, lowering the exponent from log_2 4 = 2 down to log_2 3 ≈ 1.585.

**Q: Why do Divide and Conquer algorithms parallelize so cleanly across multicore CPUs and clusters?**

Disjoint subproblems operate on non-overlapping memory slices with zero write contention, letting runtimes like Java Fork/Join or Spark dispatch branches concurrently and synchronize only during Combine.

**Q: Is Divide and Conquer always faster than a simple loop on small inputs?**

No—when subproblems shrink below ~16–32 items, recursion and buffer overhead outweigh simple loops. Production libraries like Introsort and TimSort switch to Insertion Sort once segments get small.

**Q: What is Decrease and Conquer, and how does it relate to Divide and Conquer?**

Decrease and Conquer is the a = 1 special case of Divide and Conquer: it shrinks the input (often by half) but recurses into only one branch, discarding the rest (e.g., Binary Search, Binary Exponentiation, Quickselect), making O(1)-space iterative conversion effortless.

**Q: What interview problem cues suggest using Divide and Conquer?**

Watch for four strong cues: beating O(n²) to O(n log n) on pair counting (inversions), symmetric halving with clean merge logic (Merge K Lists, Maximum Subarray), huge exponents (fast power), and 2D spatial splitting (closest pair).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
