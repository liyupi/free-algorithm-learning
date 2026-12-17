# #240 Search a 2D Matrix II (搜索二维矩阵 II)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/240-search-a-2d-matrix-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/240-search-a-2d-matrix-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/search-a-2d-matrix-ii/](https://leetcode.com/problems/search-a-2d-matrix-ii/)

Search a 2D Matrix II is solved optimally in O(m + n) time and O(1) space by starting at the top-right corner. Because rows and columns are both sorted in ascending order, each comparison eliminates either an entire column to the left or an entire row below.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | matrix | `O(m + n)` | `O(1)` |

## Original Summary

You are given a grid of numbers where every row increases from left to right and every column increases from top to bottom. Your goal is to determine quickly whether a specific target value exists anywhere inside the grid.

When confronted with a grid sorted along both rows and columns, the simplest idea is to inspect every cell with nested loops, yet that throws away all ordering guarantees and costs $O(m \times n)$ time. Running binary search on each row brings the cost down to $O(m \log n)$, which is better, though it still ignores the vertical ordering down each column.

To exploit both directions simultaneously, we need a starting corner where moving in one direction always increases the value while moving in the other direction always decreases it. The top-left cell is the global minimum, so both right and down lead to larger values and leave us guessing; the bottom-right cell has the exact opposite ambiguity. The top-right corner, however, is simultaneously the largest number in its row and the smallest number in its column, acting just like the root of a binary search tree.

From that top-right perch, every single comparison discards an entire row or an entire column in one stroke. If the current cell equals the target, we return true immediately. If the current value exceeds the target, everything below it in the same column is even larger, so we safely eliminate that column and step left. Conversely, if the current value is smaller than the target, everything to its left in the same row is even smaller, so we discard that row and step down.

Because each step strictly shrinks the remaining rectangle without ever backtracking, the pointer can take at most $m + n$ moves before either hitting the target or walking off the left or bottom edge. Checking upfront that the matrix has at least one row and one column keeps the code safe against empty inputs.

## Fresh Dry-Run Example

Suppose our 3-by-4 grid is `[[2, 5, 9, 14], [4, 8, 12, 19], [7, 11, 16, 23]]` and we want to locate `11`.

We start at the top-right cell `(0, 3)`, which holds `14`. Since `14 > 11`, every number below it in column 3 is even larger, so we move left to `(0, 2)` where the value is `9`.

Now `9 < 11`, meaning every element to the left in row 0 is too small, so we step down to `(1, 2)` and see `12`. Because `12 > 11`, we eliminate column 2 and move left to `(1, 1)`, finding `8`.

Finally, `8 < 11` tells us to step down to `(2, 1)`, where we land directly on `11` and return `true`. In just five comparisons, we narrowed down the entire 12-cell grid without skipping a single viable candidate.

**Complexity**: `O(m + n)` / `O(1)` — Each iteration moves either one row down or one column left, capping total steps at m + n while using only two index variables in O(1) extra space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def search_matrix(matrix: list[list[int]], target: int) -> bool:
    if not matrix or not matrix[0]:
        return False
    rows = len(matrix)
    row, col = 0, len(matrix[0]) - 1

    while row < rows and col >= 0:
        val = matrix[row][col]
        if val == target:
            return True
        if val > target:
            col -= 1
        else:
            row += 1
    return False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function searchMatrix(matrix, target) {
  if (!matrix || matrix.length === 0 || matrix[0].length === 0) {
    return false;
  }
  const rows = matrix.length;
  let row = 0;
  let col = matrix[0].length - 1;

  while (row < rows && col >= 0) {
    const val = matrix[row][col];
    if (val === target) {
      return true;
    }
    if (val > target) {
      col--;
    } else {
      row++;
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
  if (matrix.length === 0 || matrix[0].length === 0) {
    return false;
  }
  const rows = matrix.length;
  let row = 0;
  let col = matrix[0].length - 1;

  while (row < rows && col >= 0) {
    const val = matrix[row][col];
    if (val === target) {
      return true;
    }
    if (val > target) {
      col--;
    } else {
      row++;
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
        if (matrix == null || matrix.length == 0 || matrix[0].length == 0) {
            return false;
        }
        int rows = matrix.length;
        int row = 0;
        int col = matrix[0].length - 1;

        while (row < rows && col >= 0) {
            int val = matrix[row][col];
            if (val == target) {
                return true;
            }
            if (val > target) {
                col--;
            } else {
                row++;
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
        if (matrix.empty() || matrix[0].empty()) {
            return false;
        }
        int rows = static_cast<int>(matrix.size());
        int row = 0;
        int col = static_cast<int>(matrix[0].size()) - 1;

        while (row < rows && col >= 0) {
            int val = matrix[row][col];
            if (val == target) {
                return true;
            }
            if (val > target) {
                --col;
            } else {
                ++row;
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
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return false
	}
	rows := len(matrix)
	row, col := 0, len(matrix[0])-1

	for row < rows && col >= 0 {
		val := matrix[row][col]
		if val == target {
			return true
		}
		if val > target {
			col--
		} else {
			row++
		}
	}
	return false
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Can we start from the bottom-left corner instead of the top-right?**

Yes, it works identically. The bottom-left cell is the smallest in its row and largest in its column, so you step up when it is too large and step right when it is too small, preserving O(m + n) time.

**Q: Why can't we flatten the matrix for a single binary search like in Search a 2D Matrix I?**

In Search a 2D Matrix I, each row's first value is guaranteed to exceed the previous row's last value, making the flattened grid sorted. Here, row 0 can end with 14 while row 1 starts with 4, so flattening breaks monotonicity.

**Q: Is there an even faster approach when the matrix is very skewed, such as 2 rows by 1 million columns?**

When rows are dramatically fewer than columns, running binary search on each row takes O(m log n), which beats O(m + n). In production code you can inspect the aspect ratio and pick the faster strategy dynamically.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
