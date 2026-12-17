# #48 Rotate Image (旋转图像)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/48-rotate-image?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/48-rotate-image?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/rotate-image/](https://leetcode.com/problems/rotate-image/)

Rotate Image (LC 48) turns an error-prone 4-way cycle swap into two clean reflections: transpose across the main diagonal, then reverse every row. It rotates any `n x n` matrix 90 degrees clockwise in-place in O(n^2) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | matrix | `O(n²)` | `O(1)` |

## Original Summary

Given an `n x n` square 2D matrix representing an image, rotate the entire matrix 90 degrees clockwise in-place without allocating a second 2D matrix.

With a second matrix, rotating 90 degrees clockwise is a one-line mapping: `(i, j) -> (j, n - 1 - i)`. Doing that directly in-place via four-way cycle swaps works, too, yet getting the quadrant bounds right for both odd and even `n` under interview pressure is easy to trip over.

A cleaner geometric decomposition splits the 90-degree clockwise rotation into two elementary in-place reflections: first transpose the matrix across its main diagonal, then reverse every row left-to-right.

Verify the coordinates in two lines: transposing sends `(i, j)` to `(j, i)`, and reversing each row maps column `i` to `n - 1 - i`, landing at `(j, n - 1 - i)`—the exact target position for a 90-degree clockwise rotation. Both steps swap pairs directly in-place with zero extra matrix memory.

Just watch one tiny detail during the transpose pass: start the inner loop at `j = i + 1` so each off-diagonal pair is swapped exactly once. Looping `j` from `0` to `n - 1` swaps every pair twice and leaves the matrix unchanged.

## Fresh Dry-Run Example

Trace `[[11, 12, 13], [21, 22, 23], [31, 32, 33]]`, where the tens digit shows the original row and the ones digit shows the original column.

Step 1 transposes across the main diagonal by swapping `(12, 21)`, `(13, 31)`, and `(23, 32)`, giving `[[11, 21, 31], [12, 22, 32], [13, 23, 33]]`.

Step 2 reverses each row horizontally to yield `[[31, 21, 11], [32, 22, 12], [33, 23, 13]]`. Notice how the original top row `11, 12, 13` now forms the rightmost column top-to-bottom—a perfect 90-degree clockwise rotation.

**Complexity**: `O(n²)` / `O(1)` — Transposing swaps roughly `n^2 / 2` pairs and row reversal swaps roughly `n^2 / 2` pairs, giving O(n^2) total time. All updates happen in-place with O(1) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def rotate(matrix: List[List[int]]) -> None:
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function rotate(matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const temp = matrix[i][j];
      matrix[i][j] = matrix[j][i];
      matrix[j][i] = temp;
    }
  }
  for (let i = 0; i < n; i++) {
    let left = 0;
    let right = n - 1;
    while (left < right) {
      const temp = matrix[i][left];
      matrix[i][left] = matrix[i][right];
      matrix[i][right] = temp;
      left++;
      right--;
    }
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function rotate(matrix: number[][]): void {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const temp = matrix[i][j];
      matrix[i][j] = matrix[j][i];
      matrix[j][i] = temp;
    }
  }
  for (let i = 0; i < n; i++) {
    let left = 0;
    let right = n - 1;
    while (left < right) {
      const temp = matrix[i][left];
      matrix[i][left] = matrix[i][right];
      matrix[i][right] = temp;
      left++;
      right--;
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int temp = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = temp;
            }
        }
        for (int i = 0; i < n; i++) {
            int left = 0, right = n - 1;
            while (left < right) {
                int temp = matrix[i][left];
                matrix[i][left] = matrix[i][right];
                matrix[i][right] = temp;
                left++;
                right--;
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>
#include <vector>
using namespace std;

class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        int n = static_cast<int>(matrix.size());
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                swap(matrix[i][j], matrix[j][i]);
            }
        }
        for (int i = 0; i < n; i++) {
            reverse(matrix[i].begin(), matrix[i].end());
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func rotate(matrix [][]int) {
	n := len(matrix)
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
		}
	}
	for i := 0; i < n; i++ {
		for left, right := 0, n-1; left < right; left, right = left+1, right-1 {
			matrix[i][left], matrix[i][right] = matrix[i][right], matrix[i][left]
		}
	}
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How would you modify this for a 90-degree counter-clockwise or 180-degree in-place rotation?**

The reflection trick generalizes to every angle: 90 degrees counter-clockwise is transpose followed by reversing the row order vertically (or reverse each row first, then transpose); 180 degrees is simply vertical flip plus horizontal flip with no transpose needed.

**Q: Can a non-square `m x n` matrix be rotated 90 degrees clockwise in-place?**

Not in a 2D array of rows, because the dimensions change from `m x n` to `n x m`. You must allocate an `n x m` matrix and populate `result[j][m - 1 - i] = matrix[i][j]`.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
