# Difference Array (差分数组)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Difference Array is the exact inverse of Prefix Sum: it compresses every range addition [L, R] += v from an O(n) loop down to two O(1) endpoint marks—adding v at L and subtracting v at R + 1. Once all batch updates are recorded, a single O(n) prefix-sum sweep reconstructs the final array.

It powers airline seat booking engines, ride-sharing capacity checks, cloud peak-concurrency estimators, and 2D heatmap overlays.

The #1 intuition to lock in is bus boarding and alighting: mark +v where passengers board at L, mark -v right after they leave at R + 1, and accumulate from left to right once at the end.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

![Difference Array Whiteboard Diagram](../../../../assets/whiteboard/differenceArray-en.jpg)

## The Bus Boarding-and-Alighting Ledger

Picture running a shuttle bus across 5 stops (numbered `0` through `4`). Every time a group books seats from stop `L` through stop `R` for `v` passengers, a naive system loops over every stop in `[L, R]` adding `v`, blowing up to $O(n \cdot q)$ across 100,000 bookings.

A bus driver uses a far smarter ledger: write `+v` where passengers board at `L`, write `-v` right after they get off at `R + 1`, and leave every stop in between untouched. Once every booking is logged, a single left-to-right cumulative sum reconstructs the exact occupancy at every stop. That change ledger is a **Difference Array**.

![Prefix Sum O(1) range queries and Difference Array O(1) batch range updates](../../../../assets/whiteboard/array-prefix-diff-en.jpg)

## Exact Inverse of Prefix Sum and Dry-Run Trace

For any array `nums`, define `diff[0] = nums[0]` and `diff[i] = nums[i] - nums[i - 1]`. Running one prefix sum over `diff` recovers `nums` identically. Because prefix accumulation propagates every change rightward, adding `v` to every element of inclusive `[L, R]` requires only two $O(1)$ edits:

1. `diff[L] += v` (adds `v` to index `L` and everything to its right).
2. If `R + 1 < n`, `diff[R + 1] -= v` (cancels out the `+v` from `R + 1` onward).

Trace three batch range updates on a zero-initialized array of length 5:

| Step | Range Update | O(1) Endpoint Marks | `diff` State |
| --- | --- | --- | --- |
| Start | None | All zeroes | `[0, 0, 0, 0, 0]` |
| Op 1 | `[1, 3] += 5` | `diff[1] += 5`, `diff[4] -= 5` | `[0, 5, 0, 0, -5]` |
| Op 2 | `[2, 4] += 2` | `diff[2] += 2` (`4 + 1 = 5` out of bounds) | `[0, 5, 2, 0, -5]` |
| Op 3 | `[0, 1] -= 1` | `diff[0] -= 1`, `diff[2] += 1` | `[-1, 5, 3, 0, -5]` |
| Reconstruct | Prefix sum over `diff` | Accumulate left to right | `[-1, 4, 7, 7, 2]` |

**Every range update touches at most two endpoints in $O(1)$, followed by one $O(n)$ prefix-sum sweep at the end.**

| Method | Single Range Add `[L, R] += v` | $q$ Updates + Final Read | Best Workload |
| --- | --- | --- | --- |
| Naive loop | $O(n)$ | $O(n \cdot q)$ | Tiny inputs only |
| Difference Array | $O(1)$ | $O(q + n)$ | Heavy batch range updates, read at the end |
| Fenwick / Segment Tree | $O(\log n)$ | $O(q \log n)$ | Interleaved online range updates and queries |

## Where Difference Arrays Power Real-World Engineering

**Transit Seat Inventory & Ride-Sharing Capacity Checks** log segment bookings in $O(1)$ per reservation and detect overloaded legs in one linear sweep (the production core behind LC 1109 and LC 1094).

**Cloud Quota & Peak Concurrency Planners** mark `+cores` at job start and `-cores` at job end, computing daily peak resource demand without expanding every second into dense buckets. **Monitoring Maintenance Windows** overlay overlapping traffic-shaping or silence windows in $O(1)$ per rule, and **2D Difference Matrices** update entire heatmap or game AoE rectangles by marking just four corners.

## Difference Array vs. Prefix Sum and Closed vs. Half-Open Bounds

Remember the workload rule: use [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for static heavy queries, Difference Array for heavy batch range writes, and a [Segment Tree](https://algo.codefather.cn/en/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) or [Fenwick Tree](https://algo.codefather.cn/en/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when writes and queries interleave (compare in [Prefix Sum vs. Difference Array](https://algo.codefather.cn/en/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)).

![Closed interval (L, R) subtracting at R + 1 vs. half-open Car Pooling (from, to) subtracting at to](../../../../assets/whiteboard/differenceArray-endpoint-boundary-en.jpg)

Watch endpoint semantics carefully: closed intervals `[L, R]` (like LC 1109 Corporate Flight Bookings) subtract at `R + 1`, whereas half-open intervals `[from, to)` (like LC 1094 Car Pooling, where riders exit **at** `to`) subtract directly at `to`.

## Hands-On: Reusable Difference Array and Car Pooling

### 1. Reusable Difference Array Supporting Non-Zero Initial Values

#### 💻 Reusable Difference Array & Flight Bookings (LC 1109)

<details open>
<summary><b>Python</b></summary>

```python
class DifferenceArray:
    def __init__(self, nums: list[int]):
        self.n = len(nums)
        self.diff = [0] * (self.n + 1)
        if self.n > 0:
            self.diff[0] = nums[0]
            for i in range(1, self.n):
                self.diff[i] = nums[i] - nums[i - 1]

    def add_range(self, left: int, right: int, val: int) -> None:
        self.diff[left] += val
        self.diff[right + 1] -= val

    def result(self) -> list[int]:
        res = [0] * self.n
        cur = 0
        for i in range(self.n):
            cur += self.diff[i]
            res[i] = cur
        return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class DifferenceArray {
  constructor(nums) {
    this.n = nums.length;
    // 多开一格缓冲位 diff[n]，省去 r + 1 < n 的越界判断
    this.diff = new Array(this.n + 1).fill(0);
    if (this.n > 0) {
      this.diff[0] = nums[0];
      for (let i = 1; i < this.n; i++) {
        this.diff[i] = nums[i] - nums[i - 1];
      }
    }
  }

  // O(1) 给闭区间 [left, right] 全体加上 val
  addRange(left, right, val) {
    this.diff[left] += val;
    this.diff[right + 1] -= val;
  }

  // O(n) 求一次前缀和还原最终数组
  result() {
    const res = new Array(this.n);
    let cur = 0;
    for (let i = 0; i < this.n; i++) {
      cur += this.diff[i];
      res[i] = cur;
    }
    return res;
  }
}

// 测试 1：非零初值数组批量增减
const d1 = new DifferenceArray([10, 20, 30, 40, 50]);
d1.addRange(1, 3, 5);
d1.addRange(0, 2, -10);
const out1 = d1.result(); // [0, 15, 25, 45, 50]

// 测试 2：航班预订 LC 1109（1-based 转 0-based）
const d2 = new DifferenceArray(new Array(5).fill(0));
const bookings = [[1, 2, 10], [2, 3, 20], [2, 5, 25]];
for (const [first, last, seats] of bookings) {
  d2.addRange(first - 1, last - 1, seats);
}
const out2 = d2.result(); // [10, 55, 45, 25, 25]
console.log("非零初值还原:", JSON.stringify(out1), "| 航班预订:", JSON.stringify(out2));
const ok = JSON.stringify(out1) === "[0,15,25,45,50]" && JSON.stringify(out2) === "[10,55,45,25,25]";
console.log(ok ? "✅ 差分数组工具类与航班预订自测通过" : "❌ 请检查差分边界");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class DifferenceArray {
  private diff: number[];
  private n: number;

  constructor(nums: number[]) {
    this.n = nums.length;
    this.diff = new Array<number>(this.n + 1).fill(0);
    if (this.n > 0) {
      this.diff[0] = nums[0];
      for (let i = 1; i < this.n; i++) {
        this.diff[i] = nums[i] - nums[i - 1];
      }
    }
  }

  addRange(left: number, right: number, val: number): void {
    this.diff[left] += val;
    this.diff[right + 1] -= val;
  }

  result(): number[] {
    const res = new Array<number>(this.n);
    let cur = 0;
    for (let i = 0; i < this.n; i++) {
      cur += this.diff[i];
      res[i] = cur;
    }
    return res;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class DifferenceArray {
    private final int n;
    private final int[] diff;

    public DifferenceArray(int[] nums) {
        this.n = nums.length;
        this.diff = new int[n + 1];
        if (n > 0) {
            diff[0] = nums[0];
            for (int i = 1; i < n; i++) {
                diff[i] = nums[i] - nums[i - 1];
            }
        }
    }

    public void addRange(int left, int right, int val) {
        diff[left] += val;
        diff[right + 1] -= val;
    }

    public int[] result() {
        int[] res = new int[n];
        int cur = 0;
        for (int i = 0; i < n; i++) {
            cur += diff[i];
            res[i] = cur;
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class DifferenceArray {
    int n;
    std::vector<int> diff;

public:
    explicit DifferenceArray(const std::vector<int>& nums)
        : n(static_cast<int>(nums.size())), diff(nums.size() + 1, 0) {
        if (n > 0) {
            diff[0] = nums[0];
            for (int i = 1; i < n; ++i) diff[i] = nums[i] - nums[i - 1];
        }
    }

    void addRange(int left, int right, int val) {
        diff[left] += val;
        diff[right + 1] -= val;
    }

    std::vector<int> result() const {
        std::vector<int> res(n);
        int cur = 0;
        for (int i = 0; i < n; ++i) {
            cur += diff[i];
            res[i] = cur;
        }
        return res;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

type DifferenceArray struct {
	n    int
	diff []int
}

func NewDifferenceArray(nums []int) *DifferenceArray {
	n := len(nums)
	diff := make([]int, n+1)
	if n > 0 {
		diff[0] = nums[0]
		for i := 1; i < n; i++ {
			diff[i] = nums[i] - nums[i-1]
		}
	}
	return &DifferenceArray{n: n, diff: diff}
}

func (d *DifferenceArray) AddRange(left, right, val int) {
	d.diff[left] += val
	d.diff[right+1] -= val
}

func (d *DifferenceArray) Result() []int {
	res := make([]int, d.n)
	cur := 0
	for i := 0; i < d.n; i++ {
		cur += d.diff[i]
		res[i] = cur
	}
	return res
}
```

</details>


### 2. Half-Open Interval Capacity Verification: Car Pooling (LC 1094)

#### 💻 Half-Open Difference Array: Car Pooling (LC 1094)

<details open>
<summary><b>Python</b></summary>

```python
def car_pooling(trips: list[list[int]], capacity: int) -> bool:
    max_stop = max((to for _, _, to in trips), default=0)
    diff = [0] * (max_stop + 1)

    for num, start, end in trips:
        diff[start] += num
        diff[end] -= num  # 左闭右开 [start, end)，到站即下车

    passengers = 0
    for delta in diff:
        passengers += delta
        if passengers > capacity:
            return False
    return True
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function carPooling(trips, capacity) {
  let maxStop = 0;
  for (const [, , to] of trips) {
    if (to > maxStop) maxStop = to;
  }

  // 站点区间是左闭右开 [from, to)：to 站已经下车，减标打在 to 不打在 to + 1
  const diff = new Array(maxStop + 1).fill(0);
  for (const [num, from, to] of trips) {
    diff[from] += num;
    diff[to] -= num;
  }

  let passengers = 0;
  for (let stop = 0; stop <= maxStop; stop++) {
    passengers += diff[stop];
    if (passengers > capacity) return false;
  }
  return true;
}

// 运行多组业务边界自测
const c1 = carPooling([[2, 1, 5], [3, 3, 7]], 4);            // 3..5 站共 5 人超载 -> false
const c2 = carPooling([[2, 1, 5], [3, 3, 7]], 5);            // 刚好满载 -> true
const c3 = carPooling([[2, 1, 5], [3, 5, 7]], 3);            // 5 站先下后上，最大 3 人 -> true
console.log("拼车核验结果:", { c1, c2, c3 });
console.log(c1 === false && c2 === true && c3 === true ? "✅ 拼车左闭右开差分自测通过" : "❌ 请检查上下车端点");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function carPooling(trips: number[][], capacity: number): boolean {
  let maxStop = 0;
  for (const [, , to] of trips) {
    if (to > maxStop) maxStop = to;
  }

  const diff = new Array<number>(maxStop + 1).fill(0);
  for (const [num, from, to] of trips) {
    diff[from] += num;
    diff[to] -= num;
  }

  let passengers = 0;
  for (let stop = 0; stop <= maxStop; stop++) {
    passengers += diff[stop];
    if (passengers > capacity) return false;
  }
  return true;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class CarPooling {
    public static boolean carPooling(int[][] trips, int capacity) {
        int maxStop = 0;
        for (int[] t : trips) maxStop = Math.max(maxStop, t[2]);

        int[] diff = new int[maxStop + 1];
        for (int[] t : trips) {
            diff[t[1]] += t[0];
            diff[t[2]] -= t[0];
        }

        int passengers = 0;
        for (int delta : diff) {
            passengers += delta;
            if (passengers > capacity) return false;
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

bool carPooling(const std::vector<std::vector<int>>& trips, int capacity) {
    int maxStop = 0;
    for (const auto& t : trips) maxStop = std::max(maxStop, t[2]);

    std::vector<int> diff(maxStop + 1, 0);
    for (const auto& t : trips) {
        diff[t[1]] += t[0];
        diff[t[2]] -= t[0];
    }

    int passengers = 0;
    for (int delta : diff) {
        passengers += delta;
        if (passengers > capacity) return false;
    }
    return true;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func CarPooling(trips [][]int, capacity int) bool {
	maxStop := 0
	for _, t := range trips {
		if t[2] > maxStop {
			maxStop = t[2]
		}
	}
	diff := make([]int, maxStop+1)
	for _, t := range trips {
		diff[t[1]] += t[0]
		diff[t[2]] -= t[0]
	}
	passengers := 0
	for _, delta := range diff {
		passengers += delta
		if passengers > capacity {
			return false
		}
	}
	return true
}
```

</details>


## Variants and What to Learn Next

Three extensions show up frequently in production and hard interviews: **Sweep-Line Event Differences** (use a sorted map or event pairs `[pos, delta]` when coordinates reach $10^9$), **2D Difference Matrices** (4 corner marks `+v, -v, -v, +v` followed by 2D prefix sum, LC 2536), and combining interval thinking with [Merge Intervals](https://algo.codefather.cn/en/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

![2D Difference Matrix marking four corners (+v, -v, -v, +v) before 2D prefix-sum reconstruction](../../../../assets/whiteboard/differenceArray-2d-corners-en.jpg)

Revisit [Prefix Sum](https://algo.codefather.cn/en/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), compare [Prefix Sum vs. Difference Array](https://algo.codefather.cn/en/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and practice [Merge Intervals](https://algo.codefather.cn/en/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Subarray Sum Equals K](https://algo.codefather.cn/en/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#1109 Corporate Flight Bookings](https://leetcode.com/problems/corporate-flight-bookings/) (Medium)
- [#1094 Car Pooling](https://leetcode.com/problems/car-pooling/) (Medium)
- [#370 Range Addition](https://leetcode.com/problems/range-addition/) (Medium)
- [#2536 Increment Submatrices by One](https://leetcode.com/problems/increment-submatrices-by-one/) (Medium)
- [#56 Merge Intervals](https://leetcode.com/problems/merge-intervals/) (Medium)

## Frequently Asked Questions

**Q: Does the initial array have to be all zeroes to use a Difference Array?**

Not at all—initialize diff[0] = nums[0] and diff[i] = nums[i] - nums[i - 1] in O(n), apply all O(1) range updates, and run one prefix sum at the end.

**Q: Can a plain Difference Array handle interleaved range updates and range queries?**

No—reconstructing the array on every mid-stream query degrades to O(n * q). For interleaved range updates and range queries, use a lazy Segment Tree or a dual Fenwick Tree for O(log n) both ways.

**Q: How can I easily remember the signs of the four corner updates in a 2D Difference Matrix?**

Picture +v at (r1, c1) flooding down and right during 2D prefix summation. Place -v at (r1, c2+1) and (r2+1, c1) to stop the flood past the right and bottom borders, then place +v at (r2+1, c2+1) to cancel the double subtraction in the bottom-right quadrant.

**Q: How are Difference Arrays and Sweep Line algorithms related?**

They are the exact same idea: a Difference Array stores endpoint deltas in a dense array for small integer ranges, while a Sweep Line sorts sparse endpoint delta events when coordinates are huge or continuous.

**Q: In Corporate Flight Bookings (LC 1109), how can I avoid checking R + 1 < n on every update?**

Allocate diff with length n + 1 so subtracting at R + 1 === n safely writes into the extra sentinel slot, then reconstruct only indices 0..n - 1.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
