# #73 Set Matrix Zeroes (矩阵置零)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/73-set-matrix-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/73-set-matrix-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/set-matrix-zeroes/](https://leetcode.com/problems/set-matrix-zeroes/)

Set Matrix Zeroes (LC 73) illustrates in-place state compression on 2D grids. Saving the original zero status of row `0` and column `0` in two flags lets those border lines act as O(1)-space markers for interior zeros in O(mn) total time.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | matrix | `O(mn)` | `O(1)` |

## Original Summary

Given an `m x n` integer matrix, whenever any cell originally holds `0`, set its entire row and entire column to `0` in-place using O(1) extra space.

Modifying rows and columns immediately as you encounter zeros triggers a chain reaction: newly written zeros look indistinguishable from original zeros and wipe out the entire matrix.

Recording zeroed rows and columns in two auxiliary arrays `rowZero[m]` and `colZero[n]` solves that cleanly in O(m + n) space. To shrink auxiliary space down to O(1), we repurpose the matrix's own first row (`matrix[0][*]`) and first column (`matrix[*][0]`) as our marker arrays.

Before writing any markers into row `0` or column `0`, we preserve their original states in two booleans: `firstRowZero` and `firstColZero`. Next, we scan the interior cells (`i >= 1`, `j >= 1`); whenever `matrix[i][j] === 0`, we mark `matrix[i][0] = 0` and `matrix[0][j] = 0`.

In the third pass, we update only the interior cells (`i >= 1`, `j >= 1`), setting `matrix[i][j] = 0` whenever either its row marker `matrix[i][0]` or column marker `matrix[0][j]` is `0`. Finally, we zero out row `0` if `firstRowZero` is true and column `0` if `firstColZero` is true. Because interior updates finish before row `0` and column `0` are overwritten, no marker is ever destroyed prematurely.

## Fresh Dry-Run Example

Trace `[[2, 1, 3], [4, 0, 6], [7, 8, 9]]`. Neither row `0` (`[2, 1, 3]`) nor column `0` (`[2, 4, 7]`) contains `0`, so `firstRowZero = false` and `firstColZero = false`.

Scanning the interior (`i >= 1`, `j >= 1`) finds `0` at `(1, 1)`, so we mark `matrix[1][0] = 0` and `matrix[0][1] = 0`, producing `[[2, 0, 3], [0, 0, 6], [7, 8, 9]]`.

Updating interior cells sets `(1, 2)` to `0` (via `matrix[1][0] == 0`) and `(2, 1)` to `0` (via `matrix[0][1] == 0`). Both edge flags remain `false`, leaving the final matrix `[[2, 0, 3], [0, 0, 0], [7, 0, 9]]`.

**Complexity**: `O(mn)` / `O(1)` — Every cell is visited a constant number of times across the marking and zeroing passes, giving O(mn) time. Only two booleans and index counters are allocated, using O(1) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def set_zeroes(matrix: List[List[int]]) -> None:
    m, n = len(matrix), len(matrix[0])
    first_row_zero = any(matrix[0][j] == 0 for j in range(n))
    first_col_zero = any(matrix[i][0] == 0 for i in range(m))

    for i in range(1, m):
        for j in range(1, n):
            if matrix[i][j] == 0:
                matrix[i][0] = 0
                matrix[0][j] = 0

    for i in range(1, m):
        for j in range(1, n):
            if matrix[i][0] == 0 or matrix[0][j] == 0:
                matrix[i][j] = 0

    if first_row_zero:
        for j in range(n):
            matrix[0][j] = 0
    if first_col_zero:
        for i in range(m):
            matrix[i][0] = 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function setZeroes(matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  let firstRowZero = false;
  let firstColZero = false;

  for (let j = 0; j < n; j++) {
    if (matrix[0][j] === 0) firstRowZero = true;
  }
  for (let i = 0; i < m; i++) {
    if (matrix[i][0] === 0) firstColZero = true;
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][j] === 0) {
        matrix[i][0] = 0;
        matrix[0][j] = 0;
      }
    }
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][0] === 0 || matrix[0][j] === 0) {
        matrix[i][j] = 0;
      }
    }
  }

  if (firstRowZero) {
    for (let j = 0; j < n; j++) matrix[0][j] = 0;
  }
  if (firstColZero) {
    for (let i = 0; i < m; i++) matrix[i][0] = 0;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function setZeroes(matrix: number[][]): void {
  const m = matrix.length;
  const n = matrix[0].length;
  let firstRowZero = false;
  let firstColZero = false;

  for (let j = 0; j < n; j++) {
    if (matrix[0][j] === 0) firstRowZero = true;
  }
  for (let i = 0; i < m; i++) {
    if (matrix[i][0] === 0) firstColZero = true;
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][j] === 0) {
        matrix[i][0] = 0;
        matrix[0][j] = 0;
      }
    }
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][0] === 0 || matrix[0][j] === 0) {
        matrix[i][j] = 0;
      }
    }
  }

  if (firstRowZero) {
    for (let j = 0; j < n; j++) matrix[0][j] = 0;
  }
  if (firstColZero) {
    for (let i = 0; i < m; i++) matrix[i][0] = 0;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public void setZeroes(int[][] matrix) {
        int m = matrix.length;
        int n = matrix[0].length;
        boolean firstRowZero = false;
        boolean firstColZero = false;

        for (int j = 0; j < n; j++) {
            if (matrix[0][j] == 0) firstRowZero = true;
        }
        for (int i = 0; i < m; i++) {
            if (matrix[i][0] == 0) firstColZero = true;
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][j] == 0) {
                    matrix[i][0] = 0;
                    matrix[0][j] = 0;
                }
            }
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                    matrix[i][j] = 0;
                }
            }
        }

        if (firstRowZero) {
            for (int j = 0; j < n; j++) matrix[0][j] = 0;
        }
        if (firstColZero) {
            for (int i = 0; i < m; i++) matrix[i][0] = 0;
        }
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
    void setZeroes(vector<vector<int>>& matrix) {
        int m = static_cast<int>(matrix.size());
        int n = static_cast<int>(matrix[0].size());
        bool firstRowZero = false;
        bool firstColZero = false;

        for (int j = 0; j < n; j++) {
            if (matrix[0][j] == 0) firstRowZero = true;
        }
        for (int i = 0; i < m; i++) {
            if (matrix[i][0] == 0) firstColZero = true;
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][j] == 0) {
                    matrix[i][0] = 0;
                    matrix[0][j] = 0;
                }
            }
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                    matrix[i][j] = 0;
                }
            }
        }

        if (firstRowZero) {
            for (int j = 0; j < n; j++) matrix[0][j] = 0;
        }
        if (firstColZero) {
            for (int i = 0; i < m; i++) matrix[i][0] = 0;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func setZeroes(matrix [][]int) {
	m, n := len(matrix), len(matrix[0])
	firstRowZero := false
	firstColZero := false

	for j := 0; j < n; j++ {
		if matrix[0][j] == 0 {
			firstRowZero = true
		}
	}
	for i := 0; i < m; i++ {
		if matrix[i][0] == 0 {
			firstColZero = true
		}
	}

	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][j] == 0 {
				matrix[i][0] = 0
				matrix[0][j] = 0
			}
		}
	}

	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][0] == 0 || matrix[0][j] == 0 {
				matrix[i][j] = 0
			}
		}
	}

	if firstRowZero {
		for j := 0; j < n; j++ {
			matrix[0][j] = 0
		}
	}
	if firstColZero {
		for i := 0; i < m; i++ {
			matrix[i][0] = 0
		}
	}
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why must we wait until the very end to zero out row 0 and column 0?**

Row 0 and column 0 hold the markers needed to update the interior. Zeroing them first would wipe out every column or row marker and mistakenly zero the entire grid. Updating the interior before touching the borders keeps every marker intact.

**Q: Why not mark zeroed cells with a special placeholder integer like `-999999`?**

Input cells can hold any 32-bit signed integer, so no magic sentinel value is guaranteed to be absent from the matrix. Using row 0 and column 0 as markers works reliably for all possible integer values.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
