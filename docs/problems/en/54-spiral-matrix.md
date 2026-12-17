# #54 Spiral Matrix (螺旋矩阵)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/54-spiral-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/54-spiral-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/spiral-matrix/](https://leetcode.com/problems/spiral-matrix/)

Spiral Matrix (LC 54) is a staple 2D boundary-simulation problem. Shrinking four boundaries (`top`, `bottom`, `left`, `right`) clockwise with mid-loop guards avoids a visited grid, running in O(mn) time and O(1) auxiliary space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | matrix | `O(mn)` | `O(1)` |

## Original Summary

Given an `m x n` 2D matrix, collect all of its elements in clockwise spiral order starting from the top-left corner and spiraling inward layer by layer, returning them as a single 1D array.

Simulating a walking cursor with a `visited` matrix costs O(mn) extra memory and makes turn logic error-prone. A far cleaner O(1)-space approach shrinks four bounding walls inward layer by layer.

Maintain `top = 0`, `bottom = m - 1`, `left = 0`, and `right = n - 1`. While `top <= bottom` and `left <= right`, peel off one clockwise perimeter: traverse the `top` row from `left` to `right` and increment `top`; traverse the `right` column from `top` to `bottom` and decrement `right`; traverse the `bottom` row from `right` to `left` and decrement `bottom`; finally traverse the `left` column from `bottom` to `top` and increment `left`.

Non-square matrices expose the one subtle trap of this algorithm. When the final inner layer is just a single horizontal strip or a single vertical strip, incrementing `top` or decrementing `right` mid-cycle already crosses the opposite wall. Guarding the third sweep with `if (top <= bottom)` and the fourth sweep with `if (left <= right)` prevents backtracking over already collected cells on every possible matrix shape.

## Fresh Dry-Run Example

Trace the `3 x 4` matrix `[[11, 12, 13, 14], [21, 22, 23, 24], [31, 32, 33, 34]]` with `top = 0, bottom = 2, left = 0, right = 3`.

Layer 1 sweeps the top row (`11, 12, 13, 14`, `top = 1`), the right column (`24, 34`, `right = 2`), the bottom row (`33, 32, 31`, `bottom = 1`), and the left column (`21`, `left = 1`).

Layer 2 starts with `top = 1, bottom = 1, left = 1, right = 2`. The top sweep collects `22, 23` and raises `top` to `2`. Now `top > bottom`, so the right sweep does nothing (`right = 1`), the `if (top <= bottom)` guard skips the bottom sweep, and the left sweep runs zero iterations. The output is `[11, 12, 13, 14, 24, 34, 33, 32, 31, 21, 22, 23]`.

**Complexity**: `O(mn)` / `O(1)` — Every element in the `m x n` matrix is visited and appended exactly once for O(mn) time. Aside from the returned output list, only four integer bounds are stored, using O(1) extra space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def spiral_order(matrix: List[List[int]]) -> List[int]:
    if not matrix or not matrix[0]:
        return []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    res: List[int] = []

    while top <= bottom and left <= right:
        for j in range(left, right + 1):
            res.append(matrix[top][j])
        top += 1

        for i in range(top, bottom + 1):
            res.append(matrix[i][right])
        right -= 1

        if top <= bottom:
            for j in range(right, left - 1, -1):
                res.append(matrix[bottom][j])
            bottom -= 1

        if left <= right:
            for i in range(bottom, top - 1, -1):
                res.append(matrix[i][left])
            left += 1

    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function spiralOrder(matrix) {
  if (matrix.length === 0 || matrix[0].length === 0) return [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;
  const res = [];

  while (top <= bottom && left <= right) {
    for (let j = left; j <= right; j++) res.push(matrix[top][j]);
    top++;

    for (let i = top; i <= bottom; i++) res.push(matrix[i][right]);
    right--;

    if (top <= bottom) {
      for (let j = right; j >= left; j--) res.push(matrix[bottom][j]);
      bottom--;
    }

    if (left <= right) {
      for (let i = bottom; i >= top; i--) res.push(matrix[i][left]);
      left++;
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function spiralOrder(matrix: number[][]): number[] {
  if (matrix.length === 0 || matrix[0].length === 0) return [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;
  const res: number[] = [];

  while (top <= bottom && left <= right) {
    for (let j = left; j <= right; j++) res.push(matrix[top][j]);
    top++;

    for (let i = top; i <= bottom; i++) res.push(matrix[i][right]);
    right--;

    if (top <= bottom) {
      for (let j = right; j >= left; j--) res.push(matrix[bottom][j]);
      bottom--;
    }

    if (left <= right) {
      for (let i = bottom; i >= top; i--) res.push(matrix[i][left]);
      left++;
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        List<Integer> res = new ArrayList<>();
        if (matrix.length == 0 || matrix[0].length == 0) return res;
        int top = 0, bottom = matrix.length - 1;
        int left = 0, right = matrix[0].length - 1;

        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) res.add(matrix[top][j]);
            top++;

            for (int i = top; i <= bottom; i++) res.add(matrix[i][right]);
            right--;

            if (top <= bottom) {
                for (int j = right; j >= left; j--) res.add(matrix[bottom][j]);
                bottom--;
            }

            if (left <= right) {
                for (int i = bottom; i >= top; i--) res.add(matrix[i][left]);
                left++;
            }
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
using namespace std;

class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& matrix) {
        if (matrix.empty() || matrix[0].empty()) return {};
        int top = 0, bottom = static_cast<int>(matrix.size()) - 1;
        int left = 0, right = static_cast<int>(matrix[0].size()) - 1;
        vector<int> res;
        res.reserve(matrix.size() * matrix[0].size());

        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) res.push_back(matrix[top][j]);
            top++;

            for (int i = top; i <= bottom; i++) res.push_back(matrix[i][right]);
            right--;

            if (top <= bottom) {
                for (int j = right; j >= left; j--) res.push_back(matrix[bottom][j]);
                bottom--;
            }

            if (left <= right) {
                for (int i = bottom; i >= top; i--) res.push_back(matrix[i][left]);
                left++;
            }
        }
        return res;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func spiralOrder(matrix [][]int) []int {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return nil
	}
	top, bottom := 0, len(matrix)-1
	left, right := 0, len(matrix[0])-1
	res := make([]int, 0, len(matrix)*len(matrix[0]))

	for top <= bottom && left <= right {
		for j := left; j <= right; j++ {
			res = append(res, matrix[top][j])
		}
		top++

		for i := top; i <= bottom; i++ {
			res = append(res, matrix[i][right])
		}
		right--

		if top <= bottom {
			for j := right; j >= left; j-- {
				res = append(res, matrix[bottom][j])
			}
			bottom--
		}

		if left <= right {
			for i := bottom; i >= top; i-- {
				res = append(res, matrix[i][left])
			}
			left++
		}
	}
	return res
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why do only the 3rd and 4th sweeps need `if` guards, while the 1st and 2nd do not?**

The outer `while` condition guarantees sweep 1 is valid, and sweep 2's loop header already checks `i <= bottom`. However, sweep 3 loops over columns (`right` down to `left`), so without checking `top <= bottom` it would re-read the single row just collected in sweep 1; sweep 4 needs the symmetric `left <= right` guard for a single remaining column.

**Q: Can this exact four-boundary template generate Spiral Matrix II (filling 1 to n^2)?**

Almost verbatim! Allocate an `n x n` grid and replace `res.push(matrix[i][j])` with `matrix[i][j] = num++`. Everything else about the four shrinking boundaries stays identical.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
