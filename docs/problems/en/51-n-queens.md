# #51 N-Queens (N 皇后)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/51-n-queens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/51-n-queens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/n-queens/](https://leetcode.com/problems/n-queens/)

N-Queens places one queen per row via backtracking and tracks occupied columns plus both diagonal families in O(1) boolean arrays, reducing the search to O(n!) time and O(n) auxiliary space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Hard | backtracking | `O(n!)` | `O(n)` |

## Original Summary

Place n queens on an n × n chessboard so that no two queens share the same row, column, or diagonal, and return every valid board configuration.

Choosing any n squares out of n² blindly creates an astronomical number of combinations, almost all of which put multiple queens in the very same row. The first crucial simplification is to place exactly one queen per row. That immediately collapses the search tree to n levels: at level row, our only decision is which column col from 0 to n - 1 receives that row's queen.

The second key insight makes conflict detection instant. Scanning upward along the column and both diagonals on every placement costs O(n) work per check. Instead, notice three geometric invariants on a grid: squares in the same column share col, squares on the same main diagonal (top-left to bottom-right) share the difference row - col, and squares on the same anti-diagonal (top-right to bottom-left) share the sum row + col.

With three boolean arrays—cols, diagMain, and diagAnti—we can test whether (row, col) is safe in O(1) time. Because row - col can be negative, we add n as an offset so every index stays non-negative and inside bounds. Whenever a column is free across all three arrays, we mark those slots occupied, record queens[row] = col, and recurse to row + 1.

Once row reaches n, every row holds a non-attacking queen, so we materialize the board strings from the queens array and append the configuration to our output. After returning from the recursive call, we clear the three boolean flags for (row, col) before moving on to the next candidate column in the same row.

## Fresh Dry-Run Example

Let us trace n = 4 to see pruning and backtracking in action. At row 0, we try column 0, marking column 0, main diagonal 0 - 0 + 4 = 4, and anti-diagonal 0 + 0 = 0. Moving to row 1, columns 0 and 1 are attacked, so we place a queen at (1, 2). At row 2, however, all four columns clash with either (0, 0) or (1, 2), forcing an immediate backtrack. Moving row 1's queen to (1, 3) allows (2, 1), but row 3 then has no valid square, so execution unwinds all the way back to row 0 and unmarks (0, 0).

Next, row 0 places a queen at (0, 1). In row 1, columns 0, 1, and 2 are blocked, leaving only (1, 3). In row 2, (2, 0) is completely free across its column and both diagonals. Finally, in row 3, (3, 2) avoids every earlier queen, pushing row to 4 and producing our first valid board: [".Q..", "...Q", "Q...", "..Q."].

Continuing the search from row 0, placing the first queen at (0, 2) leads symmetrically to (1, 0), (2, 3), and (3, 1), capturing the second valid layout ["..Q.", "Q...", "...Q", ".Q.."]. Trying (0, 3) yields no full placement, so the function finishes with those two solutions.

**Complexity**: `O(n!)` / `O(n)` — Row 0 has n column choices, row 1 has at most n - 1, and diagonal constraints prune even harder, giving an upper bound of O(n!) time. Excluding the returned board strings, the column array, both diagonal arrays, queen column list, and call stack all use O(n) auxiliary space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def solve_n_queens(n: int) -> list[list[str]]:
    result: list[list[str]] = []
    queens = [-1] * n
    cols = [False] * n
    diag_main = [False] * (2 * n)
    diag_anti = [False] * (2 * n)

    def backtrack(row: int) -> None:
        if row == n:
            board = ["." * c + "Q" + "." * (n - c - 1) for c in queens]
            result.append(board)
            return
        for col in range(n):
            main_id = row - col + n
            anti_id = row + col
            if cols[col] or diag_main[main_id] or diag_anti[anti_id]:
                continue
            queens[row] = col
            cols[col] = diag_main[main_id] = diag_anti[anti_id] = True
            backtrack(row + 1)
            cols[col] = diag_main[main_id] = diag_anti[anti_id] = False

    backtrack(0)
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function solveNQueens(n) {
  const result = [];
  const queens = new Array(n).fill(-1);
  const cols = new Array(n).fill(false);
  const diagMain = new Array(2 * n).fill(false);
  const diagAnti = new Array(2 * n).fill(false);

  function buildBoard() {
    return queens.map((col) => ".".repeat(col) + "Q" + ".".repeat(n - col - 1));
  }

  function backtrack(row) {
    if (row === n) {
      result.push(buildBoard());
      return;
    }
    for (let col = 0; col < n; col++) {
      const mainId = row - col + n;
      const antiId = row + col;
      if (cols[col] || diagMain[mainId] || diagAnti[antiId]) continue;

      queens[row] = col;
      cols[col] = diagMain[mainId] = diagAnti[antiId] = true;
      backtrack(row + 1);
      cols[col] = diagMain[mainId] = diagAnti[antiId] = false;
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function solveNQueens(n: number): string[][] {
  const result: string[][] = [];
  const queens: number[] = new Array(n).fill(-1);
  const cols: boolean[] = new Array(n).fill(false);
  const diagMain: boolean[] = new Array(2 * n).fill(false);
  const diagAnti: boolean[] = new Array(2 * n).fill(false);

  function buildBoard(): string[] {
    return queens.map((col) => ".".repeat(col) + "Q" + ".".repeat(n - col - 1));
  }

  function backtrack(row: number): void {
    if (row === n) {
      result.push(buildBoard());
      return;
    }
    for (let col = 0; col < n; col++) {
      const mainId = row - col + n;
      const antiId = row + col;
      if (cols[col] || diagMain[mainId] || diagAnti[antiId]) continue;

      queens[row] = col;
      cols[col] = diagMain[mainId] = diagAnti[antiId] = true;
      backtrack(row + 1);
      cols[col] = diagMain[mainId] = diagAnti[antiId] = false;
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> result = new ArrayList<>();
        int[] queens = new int[n];
        boolean[] cols = new boolean[n];
        boolean[] diagMain = new boolean[2 * n];
        boolean[] diagAnti = new boolean[2 * n];
        backtrack(0, n, queens, cols, diagMain, diagAnti, result);
        return result;
    }

    private void backtrack(
        int row,
        int n,
        int[] queens,
        boolean[] cols,
        boolean[] diagMain,
        boolean[] diagAnti,
        List<List<String>> result
    ) {
        if (row == n) {
            List<String> board = new ArrayList<>(n);
            for (int r = 0; r < n; r++) {
                char[] line = new char[n];
                Arrays.fill(line, '.');
                line[queens[r]] = 'Q';
                board.add(new String(line));
            }
            result.add(board);
            return;
        }
        for (int col = 0; col < n; col++) {
            int mainId = row - col + n;
            int antiId = row + col;
            if (cols[col] || diagMain[mainId] || diagAnti[antiId]) continue;

            queens[row] = col;
            cols[col] = diagMain[mainId] = diagAnti[antiId] = true;
            backtrack(row + 1, n, queens, cols, diagMain, diagAnti, result);
            cols[col] = diagMain[mainId] = diagAnti[antiId] = false;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> result;
        vector<int> queens(n, -1);
        vector<bool> cols(n, false);
        vector<bool> diagMain(2 * n, false);
        vector<bool> diagAnti(2 * n, false);
        backtrack(0, n, queens, cols, diagMain, diagAnti, result);
        return result;
    }

private:
    void backtrack(
        int row,
        int n,
        vector<int>& queens,
        vector<bool>& cols,
        vector<bool>& diagMain,
        vector<bool>& diagAnti,
        vector<vector<string>>& result
    ) {
        if (row == n) {
            vector<string> board;
            board.reserve(n);
            for (int r = 0; r < n; ++r) {
                string line(n, '.');
                line[queens[r]] = 'Q';
                board.push_back(line);
            }
            result.push_back(board);
            return;
        }
        for (int col = 0; col < n; ++col) {
            int mainId = row - col + n;
            int antiId = row + col;
            if (cols[col] || diagMain[mainId] || diagAnti[antiId]) continue;

            queens[row] = col;
            cols[col] = diagMain[mainId] = diagAnti[antiId] = true;
            backtrack(row + 1, n, queens, cols, diagMain, diagAnti, result);
            cols[col] = diagMain[mainId] = diagAnti[antiId] = false;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func solveNQueens(n int) [][]string {
	var result [][]string
	queens := make([]int, n)
	cols := make([]bool, n)
	diagMain := make([]bool, 2*n)
	diagAnti := make([]bool, 2*n)

	var backtrack func(row int)
	backtrack = func(row int) {
		if row == n {
			board := make([]string, n)
			for r := 0; r < n; r++ {
				line := make([]byte, n)
				for c := 0; c < n; c++ {
					line[c] = '.'
				}
				line[queens[r]] = 'Q'
				board[r] = string(line)
			}
			result = append(result, board)
			return
		}
		for col := 0; col < n; col++ {
			mainId := row - col + n
			antiId := row + col
			if cols[col] || diagMain[mainId] || diagAnti[antiId] {
				continue
			}
			queens[row] = col
			cols[col], diagMain[mainId], diagAnti[antiId] = true, true, true
			backtrack(row + 1)
			cols[col], diagMain[mainId], diagAnti[antiId] = false, false, false
		}
	}

	backtrack(0)
	return result
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why does row - col + n uniquely identify every main diagonal?**

Moving one step down-right increments both row and col by 1, so their difference row - col stays constant along the entire diagonal. On an n × n board, that difference ranges from -(n - 1) to n - 1; adding n shifts every value into [1, 2n - 1], safely indexing a boolean array of length 2n.

**Q: How can we optimize space and constant factors even further if asked in an interview?**

When n fits within 32 bits, we can replace the three boolean arrays with three integer bitmasks. Passing (mainDiag << 1) and (antiDiag >> 1) down each recursive call and isolating available columns with low-bit tricks (x & -x) shrinks memory overhead and speeds up inner loops dramatically.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
