# #74 Search a 2D Matrix (搜索二维矩阵)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/74-search-a-2d-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/74-search-a-2d-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/search-a-2d-matrix/](https://leetcode.com/problems/search-a-2d-matrix/)

Search a 2D Matrix treats the globally sorted m × n grid as a virtual 1D array of length m · n, mapping index mid to (mid // n, mid % n) for a single O(log(m · n)) binary search in O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | binary-search | `O(log(m · n))` | `O(1)` |

## Original Summary

Given an m × n grid of numbers where every row is sorted left to right and each row's first number exceeds the previous row's last number, determine efficiently whether a target value appears in the grid.

A straightforward scan checks every cell in O(m · n) time, and even scanning row ends linearly before binary searching one row still takes O(m + log n) when the matrix is tall. Both approaches leave performance on the table because they underuse the problem's strongest guarantee.

Look closely at the ordering rule: each row is sorted, and the first entry of every row is strictly greater than the last entry of the row above it. Mentally concatenating all rows end-to-end forms one single sorted 1D array of length m · n. Even better, we never need to allocate or copy that flattened array—we can compute any virtual 1D position's grid coordinates on the fly.

Because every full row contains exactly n columns, a 1D index mid in [0, m · n - 1] maps directly to row = Math.floor(mid / n) and col = mid % n. Watch out for one classic slip: both the division and the modulo must use the column count n, never the row count m.

Once that O(1) translation is in place, the rest is textbook binary search. Initialize left = 0 and right = m · n - 1, read value = matrix[row][col] at each midpoint, return true on a match, move left = mid + 1 when value < target, or shrink right = mid - 1 when value > target. A single clean loop finds the answer in O(log(m · n)) time with zero extra memory.

## Fresh Dry-Run Example

Let us trace matrix = [[1, 4, 8], [10, 15, 19], [22, 27, 30]] with target = 19. Here m = 3, n = 3, so we start with virtual bounds left = 0 and right = 8.

In round 1, mid = 4 maps to row = Math.floor(4 / 3) = 1 and col = 4 % 3 = 1, giving matrix[1][1] = 15. Since 15 < 19, we discard indices 0 through 4 and set left = 5.

In round 2, the interval [5, 8] gives mid = 6, which maps to row = Math.floor(6 / 3) = 2 and col = 6 % 3 = 0, reading matrix[2][0] = 22. Since 22 > 19, we trim the upper half by setting right = 5.

In round 3, left = right = 5 gives mid = 5, translating to row = 1 and col = 2. We inspect matrix[1][2] = 19, find an exact match, and immediately return true.

**Complexity**: `O(log(m · n))` / `O(1)` — A single binary search halves the virtual range of m · n elements each step, taking O(log(m · n)) = O(log m + log n) time. Computing (mid // n, mid % n) on the fly requires only O(1) extra space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def search_matrix(matrix: list[list[int]], target: int) -> bool:
    rows, cols = len(matrix), len(matrix[0])
    left, right = 0, rows * cols - 1

    while left <= right:
        mid = left + (right - left) // 2
        val = matrix[mid // cols][mid % cols]
        if val == target:
            return True
        if val < target:
            left = mid + 1
        else:
            right = mid - 1
    return False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function searchMatrix(matrix, target) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  let left = 0;
  let right = rows * cols - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    const val = matrix[Math.floor(mid / cols)][mid % cols];
    if (val === target) return true;
    if (val < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return false;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function searchMatrix(matrix: number[][], target: number): boolean {
  const rows = matrix.length;
  const cols = matrix[0].length;
  let left = 0;
  let right = rows * cols - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    const val = matrix[Math.floor(mid / cols)][mid % cols];
    if (val === target) return true;
    if (val < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return false;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        int rows = matrix.length;
        int cols = matrix[0].length;
        int left = 0;
        int right = rows * cols - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            int val = matrix[mid / cols][mid % cols];
            if (val == target) return true;
            if (val < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
using namespace std;

class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        int rows = static_cast<int>(matrix.size());
        int cols = static_cast<int>(matrix[0].size());
        int left = 0;
        int right = rows * cols - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            int val = matrix[mid / cols][mid % cols];
            if (val == target) return true;
            if (val < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return false;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func searchMatrix(matrix [][]int, target int) bool {
	rows, cols := len(matrix), len(matrix[0])
	left, right := 0, rows*cols-1

	for left <= right {
		mid := left + (right-left)/2
		val := matrix[mid/cols][mid%cols]
		if val == target {
			return true
		}
		if val < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return false
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How does this problem differ from Search a 2D Matrix II (LC 240)?**

Here each row starts higher than the previous row ends, making the entire grid globally sorted in row-major order and enabling O(log(m · n)) binary search. In LC 240, rows and columns are sorted independently with overlapping ranges across rows, so you must use the O(m + n) staircase elimination starting from the top-right corner.

**Q: Could rows * cols overflow a 32-bit integer on huge matrices?**

If m and n were both very large in a 32-bit int environment, rows * cols could overflow. A clean safeguard is running two separate binary searches—first down column 0 to locate the candidate row, then across that row—achieving the exact same O(log m + log n) complexity with no multiplication.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
