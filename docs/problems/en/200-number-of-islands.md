# #200 Number of Islands (岛屿数量)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/number-of-islands/](https://leetcode.com/problems/number-of-islands/)

Number of Islands counts four-directional connected components in a 2D grid by incrementing the count on each unseen land cell and flood-filling the entire island via DFS or BFS in O(m * n) time and O(m * n) worst-case space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | graph | `O(m * n)` | `O(m * n)` |

![#200 Number of Islands Whiteboard](../../../assets/whiteboard/prob-islands-en.jpg)

## Original Summary

Given a 2D grid of '1's (land) and '0's (water), count how many distinct islands exist when land cells connect only horizontally or vertically (not diagonally) and everything outside the grid is water.

Think of this grid as an aerial map where you need to count distinct islands. Simply incrementing a counter for every `'1'` overcounts every multi-cell island. The real goal is to count **connected components**: the very first time our grid scan discovers an unvisited land cell, we increment the island count by 1 and immediately mark the entire connected landmass so we never count it again.

Treating the 2D grid as an implicit graph where each cell connects to its four orthogonal neighbors (up, down, left, right), marking a whole island is classic flood-fill DFS. We loop through every cell `(r, c)`; whenever `grid[r][c] === '1'`, we add 1 to `islands` and launch `dfs(r, c)`.

Inside `dfs(r, c)`, we immediately return if the coordinate falls outside the grid or already holds `'0'`. Otherwise, we overwrite `grid[r][c] = '0'` ("sinking" the visited land) and recursively visit the four neighbors. By the time `dfs` unwinds, the entire island has vanished into water, ensuring the outer loops will never recount any part of it.

Remember two practical details. Always mark the cell visited **before** recursing to neighbors so two adjacent land cells cannot bounce back and forth forever. And if an interviewer forbids mutating the input grid, keep a separate `visited` boolean matrix of identical dimensions—the logic and complexity stay unchanged.

## Fresh Dry-Run Example

Let us trace a 3×4 grid: row 0 is `1 1 0 0`, row 1 is `0 1 0 1`, and row 2 is `1 0 0 1`.

The outer scan hits `(0, 0) = '1'`, incrementing `islands` to `1`. Flood-fill DFS sinks `(0, 0)`, `(0, 1)`, and `(1, 1)` to `'0'`. Notice `(2, 0)` is only diagonal to `(1, 1)`, so it stays untouched.

Scanning onward skips water and sunken cells until hitting `(1, 3) = '1'`. Now `islands` becomes `2`, and DFS sinks both `(1, 3)` and `(2, 3)`.

Finally on row 2, the scan finds `(2, 0) = '1'`, increments `islands` to `3`, sinks `(2, 0)`, and finishes the grid with a final count of `3`.

**Complexity**: `O(m * n)` / `O(m * n)` — Each cell is scanned once by the outer loops and sunk at most once with 4 neighbor checks, yielding O(m * n) time. If the entire grid is land, the DFS recursion stack can grow to O(m * n) depth.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def num_islands(grid: list[list[str]]) -> int:
    if not grid or not grid[0]:
        return 0
    rows, cols = len(grid), len(grid[0])
    islands = 0

    def dfs(r: int, c: int) -> None:
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != "1":
            return
        grid[r][c] = "0"
        dfs(r - 1, c)
        dfs(r + 1, c)
        dfs(r, c - 1)
        dfs(r, c + 1)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                islands += 1
                dfs(r, c)
    return islands
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function numIslands(grid) {
  if (!grid.length || !grid[0].length) return 0;
  const rows = grid.length;
  const cols = grid[0].length;
  let islands = 0;

  function dfs(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== "1") {
      return;
    }
    grid[r][c] = "0";
    dfs(r - 1, c);
    dfs(r + 1, c);
    dfs(r, c - 1);
    dfs(r, c + 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        islands++;
        dfs(r, c);
      }
    }
  }
  return islands;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function numIslands(grid: string[][]): number {
  if (grid.length === 0 || grid[0].length === 0) return 0;
  const rows = grid.length;
  const cols = grid[0].length;
  let islands = 0;

  function dfs(r: number, c: number): void {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== "1") {
      return;
    }
    grid[r][c] = "0";
    dfs(r - 1, c);
    dfs(r + 1, c);
    dfs(r, c - 1);
    dfs(r, c + 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        islands++;
        dfs(r, c);
      }
    }
  }
  return islands;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int numIslands(char[][] grid) {
        if (grid == null || grid.length == 0) return 0;
        int rows = grid.length;
        int cols = grid[0].length;
        int islands = 0;

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == '1') {
                    islands++;
                    dfs(grid, r, c, rows, cols);
                }
            }
        }
        return islands;
    }

    private void dfs(char[][] grid, int r, int c, int rows, int cols) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') {
            return;
        }
        grid[r][c] = '0';
        dfs(grid, r - 1, c, rows, cols);
        dfs(grid, r + 1, c, rows, cols);
        dfs(grid, r, c - 1, rows, cols);
        dfs(grid, r, c + 1, rows, cols);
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
    int numIslands(vector<vector<char>>& grid) {
        if (grid.empty() || grid[0].empty()) return 0;
        int rows = static_cast<int>(grid.size());
        int cols = static_cast<int>(grid[0].size());
        int islands = 0;

        for (int r = 0; r < rows; ++r) {
            for (int c = 0; c < cols; ++c) {
                if (grid[r][c] == '1') {
                    ++islands;
                    dfs(grid, r, c, rows, cols);
                }
            }
        }
        return islands;
    }

private:
    void dfs(vector<vector<char>>& grid, int r, int c, int rows, int cols) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') {
            return;
        }
        grid[r][c] = '0';
        dfs(grid, r - 1, c, rows, cols);
        dfs(grid, r + 1, c, rows, cols);
        dfs(grid, r, c - 1, rows, cols);
        dfs(grid, r, c + 1, rows, cols);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func numIslands(grid [][]byte) int {
	if len(grid) == 0 || len(grid[0]) == 0 {
		return 0
	}
	rows, cols := len(grid), len(grid[0])
	islands := 0

	var dfs func(r, c int)
	dfs = func(r, c int) {
		if r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1' {
			return
		}
		grid[r][c] = '0'
		dfs(r-1, c)
		dfs(r+1, c)
		dfs(r, c-1)
		dfs(r, c+1)
	}

	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			if grid[r][c] == '1' {
				islands++
				dfs(r, c)
			}
		}
	}
	return islands
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Could recursive DFS overflow the call stack on a huge grid full of land?**

Yes! On a massive all-land grid, recursive DFS can hit the stack limit. Switching to iterative queue-based BFS eliminates stack overflow and also caps peak queue size to O(min(m, n)).

**Q: In the BFS variant, why must we mark cells visited when enqueueing rather than when dequeueing?**

Marking on dequeue allows multiple neighbors to enqueue the same cell before it is popped, causing massive duplicate work and potential memory blowup. Marking immediately upon enqueue guarantees every cell enters the queue at most once.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
