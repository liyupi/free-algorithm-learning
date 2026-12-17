# #118 Pascal's Triangle (杨辉三角)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/118-pascals-triangle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/118-pascals-triangle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/pascals-triangle/](https://leetcode.com/problems/pascals-triangle/)

Building Pascal's Triangle is a row-by-row dynamic programming exercise where edge values stay 1 and interior values satisfy row[c] = prev[c - 1] + prev[c]. Generating numRows rows takes O(numRows^2) time and O(1) extra space beyond the output matrix.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | dp | `O(numRows^2)` | `O(1)` |

## Original Summary

Given a positive integer numRows, build and return the first numRows rows of Pascal's Triangle. Every row begins and ends with 1, and every interior number equals the sum of the two numbers directly above it in the previous row. For numRows = 4, the result is [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]].

You could try computing each cell of Pascal's Triangle using the binomial coefficient formula $C(r, c) = r! / (c!(r - c)!)$, yet factorials overflow quickly and repeat multiplications unnecessarily. Stepping row by row with plain addition avoids overflow and naturally matches the triangle's structure.

Picture the triangle left-aligned as a ragged 2D array indexed from row $0$. Row $r$ holds exactly $r + 1$ numbers. Its first entry at index $0$ and last entry at index $r$ are always $1$. Every interior entry at column $c$ ($1 \le c < r$) simply adds the two neighbors directly above it in the prior row: $row[c] = prev[c - 1] + prev[c]$.

Viewed through a dynamic programming lens, each row is a state computed solely from the previous row. As our outer loop moves from $r = 0$ to $numRows - 1$, we allocate a row of length $r + 1$ prefilled with $1$s and run an inner loop only across indices $1$ through $r - 1$.

Prefilling every row with $1$s eliminates special-case branches for the first two rows. When $r = 0$ or $r = 1$, the inner loop performs zero iterations and both boundary values are already in place, keeping the logic concise and completely safe from out-of-bounds indexing.

## Fresh Dry-Run Example

Let us trace `numRows = 4` row by row. For row 0, we create `[1]`; the inner loop does not run, so we append `[1]`. For row 1, we create `[1, 1]`; again there are no interior indices, so we append `[1, 1]`.

At row 2, we initialize `[1, 1, 1]` and look at the previous row `[1, 1]`. Index 1 becomes `1 + 1 = 2`, yielding `[1, 2, 1]`. At row 3, we start with `[1, 1, 1, 1]` and read `[1, 2, 1]`: index 1 becomes `1 + 2 = 3` and index 2 becomes `2 + 1 = 3`, yielding `[1, 3, 3, 1]`. Returning all four rows gives `[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]`.

**Complexity**: `O(numRows^2)` / `O(1)` — The triangle contains numRows * (numRows + 1) / 2 total elements and each takes O(1) time to compute, yielding O(numRows^2) time. Excluding the required output list itself, only constant loop variables are used, so auxiliary space is O(1).

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def generate(num_rows: int) -> list[list[int]]:
    triangle: list[list[int]] = []
    for r in range(num_rows):
        row = [1] * (r + 1)
        for c in range(1, r):
            row[c] = triangle[r - 1][c - 1] + triangle[r - 1][c]
        triangle.append(row)
    return triangle
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function generate(numRows) {
  const triangle = [];
  for (let r = 0; r < numRows; r++) {
    const row = new Array(r + 1).fill(1);
    for (let c = 1; c < r; c++) {
      row[c] = triangle[r - 1][c - 1] + triangle[r - 1][c];
    }
    triangle.push(row);
  }
  return triangle;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function generate(numRows: number): number[][] {
  const triangle: number[][] = [];
  for (let r = 0; r < numRows; r++) {
    const row: number[] = new Array(r + 1).fill(1);
    for (let c = 1; c < r; c++) {
      row[c] = triangle[r - 1][c - 1] + triangle[r - 1][c];
    }
    triangle.push(row);
  }
  return triangle;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<Integer>> generate(int numRows) {
        List<List<Integer>> triangle = new ArrayList<>();
        for (int r = 0; r < numRows; r++) {
            List<Integer> row = new ArrayList<>(r + 1);
            for (int c = 0; c <= r; c++) {
                if (c == 0 || c == r) {
                    row.add(1);
                } else {
                    List<Integer> prev = triangle.get(r - 1);
                    row.add(prev.get(c - 1) + prev.get(c));
                }
            }
            triangle.add(row);
        }
        return triangle;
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
    vector<vector<int>> generate(int numRows) {
        vector<vector<int>> triangle;
        triangle.reserve(numRows);
        for (int r = 0; r < numRows; ++r) {
            vector<int> row(r + 1, 1);
            for (int c = 1; c < r; ++c) {
                row[c] = triangle[r - 1][c - 1] + triangle[r - 1][c];
            }
            triangle.push_back(move(row));
        }
        return triangle;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func generate(numRows int) [][]int {
	triangle := make([][]int, numRows)
	for r := 0; r < numRows; r++ {
		row := make([]int, r+1)
		row[0], row[r] = 1, 1
		for c := 1; c < r; c++ {
			row[c] = triangle[r-1][c-1] + triangle[r-1][c]
		}
		triangle[r] = row
	}
	return triangle
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: If we only need the k-th row, how can we keep space to O(k)?**

Maintain a single 1D array of size k + 1 and update each row from right to left using row[c] += row[c - 1]. Iterating backward ensures row[c - 1] still holds the previous row's value instead of the newly updated value.

**Q: Since every row is symmetric, can we cut the additions in half?**

Yes, computing up to r / 2 and mirroring row[r - c] = row[c] halves the additions. Because asymptotic complexity stays O(numRows^2), the straightforward full inner loop is usually preferred in interviews for readability.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
