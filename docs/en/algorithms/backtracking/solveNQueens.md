# N-Queens (N 皇后问题)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The N-Queens puzzle places n queens on an n × n chessboard so no two share a row, column, or diagonal—the most iconic showcase of backtracking and constraint pruning in computer science. Placing exactly one queen per row removes row conflicts automatically, while three O(1) conflict trackers for columns, main diagonals (row - col), and anti-diagonals (row + col) prune doomed placements immediately.

Its deeper engineering lesson is progressive optimization: upgrading from O(n) board scanning to O(1) diagonal arrays and then to three integer bitmasks (cols, diag1, diag2) computes every safe slot in a single bitwise expression and accelerates search by an order of magnitude.

Real applications include multi-dimensional shift and exam seating schedules, interference-free VLSI pin layouts, conflict-free parallel memory-bank interleaving, and constraint-solver benchmarks. Remember one golden geometric invariant first: along any main diagonal row - col is constant, and along any anti-diagonal row + col is constant.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(n!)` | `O(n)` | `O(n!)` |

![N-Queens Whiteboard Diagram](../../../../assets/whiteboard/solveNQueens-en.jpg)

## Placing Four Livestream Desks to Understand N-Queens

Imagine assigning 4 energetic livestreamers onto a $4 \times 4$ grid of open office cubicles so no two share a row, a column, or either $45^\circ$ diagonal. Scaling that puzzle to $n$ queens on an $n \times n$ chessboard gives **N-Queens**, computer science's benchmark showcase for backtracking and constraint pruning.

Naively choosing $n$ cells from $n^2$ requires $C(64, 8) \approx 4.4$ billion trials on an $8 \times 8$ board. Placing **exactly one queen per row** from row `0` down to `n - 1` eliminates row conflicts by construction and collapses the search space immediately into at most $n!$ column permutations.

## Memorize the $O(1)$ Diagonal Index Invariants Forever

Rather than scanning the board in $O(n)$ on every placement, notice two clean coordinate invariants:

![Side-by-side 4×4 boards illustrating constant row - col stripes on main diagonals and constant row + col stripes on anti-diagonals](../../../../assets/whiteboard/solveNQueens-diagonal-formula-en.jpg)

| Sample Cells `(row, col)` | Main Diagonal `row - col` | Array Index `row - col + n - 1` ($n = 4$) | Anti-Diagonal `row + col` |
| --- | --- | --- | --- |
| `(0,0), (1,1), (2,2), (3,3)` | Constant `0` | Constant `3` | `0, 2, 4, 6` |
| `(0,2), (1,3)` | Constant `-2` | Constant `1` | `2, 4` |
| `(0,3), (1,2), (2,1), (3,0)` | `-3, -1, 1, 3` | `0, 2, 4, 6` | Constant `3` |
| `(1,3), (2,2), (3,1)` | `-2, 0, 2` | `1, 3, 5` | Constant `4` |

1. **Main diagonals (↘)**: Stepping down-right increments both `row` and `col`, keeping `row - col` invariant (shifted by `+ n - 1` into array indices `0..2n - 2`).
2. **Anti-diagonals (↙)**: Stepping down-left increments `row` and decrements `col`, keeping `row + col` invariant across `0..2n - 2`.

Three tiny boolean arrays—`cols[col]`, `diag1[row - col + n - 1]`, and `diag2[row + col]`—turn every conflict test into an instant $O(1)$ lookup.

## Slow-Motion 4-Queens Trace

| Step | `row` | Tried `col` | Conflict Check | Action & `queens` State |
| --- | --- | --- | --- | --- |
| 1 | `0` | `0` | Safe | Place `(0, 0)`, `queens = [0]`, advance to row 1 |
| 2 | `1` | `0, 1` blocked; try `2` | Safe | Place `(1, 2)`, `queens = [0, 2]`, advance to row 2 |
| 3 | `2` | `0, 1, 2, 3` all blocked | Dead end | Undo `(1, 2)`, return to row 1 |
| 4 | `1` | Try `3` | Safe | Place `(1, 3)`, `queens = [0, 3]`, advance to row 2 |
| 5 | `2` | Try `1` | Safe | Place `(2, 1)`, `queens = [0, 3, 1]`, advance to row 3 |
| 6 | `3` | All 4 blocked | Dead end | Unwind back to row 0, advance to `col = 1` |
| 7 | `0 → 3` | `1 → 3 → 0 → 2` | All safe | First full solution `[1, 3, 0, 2]` found |

## 10x Speedup With Three Bitmasks and `lowbit`

Encoding attacked columns, left-shifted diagonals, and right-shifted diagonals into three $n$-bit integers unlocks [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) magic. All legal columns on the current row appear in one bitwise operation: `available = ((1 << n) - 1) & ~(cols | diag1 | diag2)`.

![Propagating bitmask attacks to row + 1 via diag1 << 1 and diag2 >> 1 and picking safe columns via lowbit](../../../../assets/whiteboard/solveNQueens-bitmask-shift-en.jpg)

Extract the lowest set bit with `bit = available & -available`, clear it via `available &= available - 1`, and pass `(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1)` to row `row + 1`. Shifting diagonals by 1 propagates diagonal attacks down one row automatically, and pass-by-value integers require zero explicit undo statements!

| Strategy | Conflict Test | Row Iteration | 8-Queens | 12-Queens | Relative Speed |
| --- | --- | --- | --- | --- | --- |
| Naive Board Scan | $O(n)$ | All $n$ cols + 3 loops | 92 | 14,200 | 1× baseline |
| Three Boolean Arrays | $O(1)$ | All $n$ cols | 92 | 14,200 | ~3–5× faster |
| Bitmasks + `lowbit` | 1 bit op | Legal cols only | 92 | 14,200 | >10× faster |

## Where N-Queens Constraint Pruning Powers Real Engineering

Multi-dimensional conflict pruning underpins automated exam-seating and shift schedulers, interference-free VLSI chip pin and radar sensor layouts, conflict-free parallel memory-bank interleaving across rows/columns/diagonals in HPC/DSP architectures, and performance benchmarks for industrial constraint solvers like Google OR-Tools and Z3.

## N-Queens vs. Permutations and Sudoku

Because every solution places one queen per row and one per column, N-Queens is fundamentally [Permutations](https://algo.codefather.cn/en/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) with heavy diagonal pruning. Compared to [Sudoku Solver](https://algo.codefather.cn/en/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), N-Queens rows are symmetric so fixed row order already performs well, whereas Sudoku has uneven cell constraints that benefit enormously from picking the most-constrained cell first (MRV).

## Build O(1) Diagonal-Set N-Queens, Then Bitmask N-Queens

### 1. O(1) Column & Diagonal Array Solver (LC 51)

Run the JavaScript tab below to print the 4-Queens boards and verify all 92 solutions of 8-Queens automatically for zero conflicts.

#### 💻 N-Queens With O(1) Column & Diagonal Arrays (LC 51)

<details open>
<summary><b>Python</b></summary>

```python
def solve_n_queens(n: int) -> list[list[str]]:
    res: list[list[str]] = []
    queens = [-1] * n
    cols = [False] * n
    diag1 = [False] * (2 * n - 1)  # row - col + n - 1
    diag2 = [False] * (2 * n - 1)  # row + col

    def backtrack(row: int) -> None:
        if row == n:
            res.append(["." * c + "Q" + "." * (n - 1 - c) for c in queens])
            return
        for col in range(n):
            d1 = row - col + n - 1
            d2 = row + col
            if cols[col] or diag1[d1] or diag2[d2]:
                continue
            queens[row] = col
            cols[col] = diag1[d1] = diag2[d2] = True
            backtrack(row + 1)
            cols[col] = diag1[d1] = diag2[d2] = False

    backtrack(0)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function solveNQueens(n) {
  const res = [];
  const queens = new Array(n).fill(-1);
  const cols = new Array(n).fill(false);
  // 主对角线 row - col 范围 [-(n-1), n-1]，加偏移 n - 1 映射到 [0, 2n-2]
  const diag1 = new Array(2 * n - 1).fill(false);
  // 副对角线 row + col 范围 [0, 2n-2]
  const diag2 = new Array(2 * n - 1).fill(false);

  function backtrack(row) {
    if (row === n) {
      const board = queens.map((c) => ".".repeat(c) + "Q" + ".".repeat(n - 1 - c));
      res.push(board);
      return;
    }
    for (let col = 0; col < n; col++) {
      const d1 = row - col + n - 1;
      const d2 = row + col;
      if (cols[col] || diag1[d1] || diag2[d2]) continue;

      queens[row] = col;
      cols[col] = diag1[d1] = diag2[d2] = true;
      backtrack(row + 1);
      cols[col] = diag1[d1] = diag2[d2] = false;
    }
  }

  backtrack(0);
  return res;
}

function verifyBoard(board) {
  const n = board.length;
  const pos = [];
  for (let r = 0; r < n; r++) {
    const c = board[r].indexOf("Q");
    if (c === -1 || board[r].lastIndexOf("Q") !== c) return false;
    pos.push([r, c]);
  }
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const [r1, c1] = pos[i];
      const [r2, c2] = pos[j];
      if (c1 === c2 || Math.abs(r1 - r2) === Math.abs(c1 - c2)) return false;
    }
  }
  return true;
}

const sol4 = solveNQueens(4);
const sol8 = solveNQueens(8);

console.log("4 皇后解数:", sol4.length);
console.log("4 皇后第一组解:", sol4[0].join(" | "));
console.log("8 皇后解数:", sol8.length);

const allValid = sol4.every(verifyBoard) && sol8.every(verifyBoard);
const ok = sol4.length === 2 && sol8.length === 92 && allValid;
console.log(ok ? "✅ N 皇后三数组 O(1) 判冲突自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function solveNQueens(n: number): string[][] {
  const res: string[][] = [];
  const queens: number[] = new Array(n).fill(-1);
  const cols: boolean[] = new Array(n).fill(false);
  const diag1: boolean[] = new Array(2 * n - 1).fill(false);
  const diag2: boolean[] = new Array(2 * n - 1).fill(false);

  function backtrack(row: number): void {
    if (row === n) {
      res.push(queens.map((c) => ".".repeat(c) + "Q" + ".".repeat(n - 1 - c)));
      return;
    }
    for (let col = 0; col < n; col++) {
      const d1 = row - col + n - 1;
      const d2 = row + col;
      if (cols[col] || diag1[d1] || diag2[d2]) continue;
      queens[row] = col;
      cols[col] = diag1[d1] = diag2[d2] = true;
      backtrack(row + 1);
      cols[col] = diag1[d1] = diag2[d2] = false;
    }
  }

  backtrack(0);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class NQueensArrays {
    public static List<List<String>> solveNQueens(int n) {
        List<List<String>> res = new ArrayList<>();
        int[] queens = new int[n];
        boolean[] cols = new boolean[n];
        boolean[] diag1 = new boolean[2 * n - 1];
        boolean[] diag2 = new boolean[2 * n - 1];
        backtrack(0, n, queens, cols, diag1, diag2, res);
        return res;
    }

    private static void backtrack(int row, int n, int[] queens, boolean[] cols,
                                  boolean[] diag1, boolean[] diag2, List<List<String>> res) {
        if (row == n) {
            List<String> board = new ArrayList<>(n);
            for (int c : queens) {
                char[] line = new char[n];
                Arrays.fill(line, '.');
                line[c] = 'Q';
                board.add(new String(line));
            }
            res.add(board);
            return;
        }
        for (int col = 0; col < n; col++) {
            int d1 = row - col + n - 1, d2 = row + col;
            if (cols[col] || diag1[d1] || diag2[d2]) continue;
            queens[row] = col;
            cols[col] = diag1[d1] = diag2[d2] = true;
            backtrack(row + 1, n, queens, cols, diag1, diag2, res);
            cols[col] = diag1[d1] = diag2[d2] = false;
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

class NQueensArrays {
public:
    std::vector<std::vector<std::string>> solveNQueens(int n) {
        std::vector<std::vector<std::string>> res;
        std::vector<int> queens(n, -1);
        std::vector<bool> cols(n, false), diag1(2 * n - 1, false), diag2(2 * n - 1, false);
        backtrack(0, n, queens, cols, diag1, diag2, res);
        return res;
    }

private:
    void backtrack(int row, int n, std::vector<int>& queens,
                   std::vector<bool>& cols, std::vector<bool>& diag1,
                   std::vector<bool>& diag2, std::vector<std::vector<std::string>>& res) {
        if (row == n) {
            std::vector<std::string> board(n, std::string(n, '.'));
            for (int r = 0; r < n; ++r) board[r][queens[r]] = 'Q';
            res.push_back(std::move(board));
            return;
        }
        for (int col = 0; col < n; ++col) {
            int d1 = row - col + n - 1, d2 = row + col;
            if (cols[col] || diag1[d1] || diag2[d2]) continue;
            queens[row] = col;
            cols[col] = diag1[d1] = diag2[d2] = true;
            backtrack(row + 1, n, queens, cols, diag1, diag2, res);
            cols[col] = diag1[d1] = diag2[d2] = false;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

import "strings"

func SolveNQueens(n int) [][]string {
	var res [][]string
	queens := make([]int, n)
	cols := make([]bool, n)
	diag1 := make([]bool, 2*n-1)
	diag2 := make([]bool, 2*n-1)

	var backtrack func(row int)
	backtrack = func(row int) {
		if row == n {
			board := make([]string, n)
			for r, c := range queens {
				board[r] = strings.Repeat(".", c) + "Q" + strings.Repeat(".", n-1-c)
			}
			res = append(res, board)
			return
		}
		for col := 0; col < n; col++ {
			d1, d2 := row-col+n-1, row+col
			if cols[col] || diag1[d1] || diag2[d2] {
				continue
			}
			queens[row] = col
			cols[col], diag1[d1], diag2[d2] = true, true, true
			backtrack(row + 1)
			cols[col], diag1[d1], diag2[d2] = false, false, false
		}
	}

	backtrack(0)
	return res
}
```

</details>


### 2. Ultra-Fast Three-Bitmask Solver (LC 52)

Run this bitmask implementation to verify exact solution counts for $n = 1, 4, 8, 10$ along with total recursive node counts.

#### 💻 Bitmask + Lowbit Accelerated N-Queens (LC 52)

<details open>
<summary><b>Python</b></summary>

```python
def total_n_queens_bitmask(n: int) -> int:
    full_mask = (1 << n) - 1
    count = 0

    def dfs(cols: int, diag1: int, diag2: int) -> None:
        nonlocal count
        if cols == full_mask:
            count += 1
            return
        available = full_mask & ~(cols | diag1 | diag2)
        while available:
            bit = available & -available
            available &= available - 1
            dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1)

    dfs(0, 0, 0)
    return count
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function totalNQueensBitmask(n) {
  const fullMask = (1 << n) - 1;
  let count = 0;
  let nodes = 0;

  // cols / diag1 / diag2 分别记录当前行被列、左斜线、右斜线封锁的二进制位
  function dfs(cols, diag1, diag2) {
    nodes++;
    if (cols === fullMask) {
      count++;
      return;
    }
    // 一行位运算取出当前行全部安全合法列位
    let available = fullMask & ~(cols | diag1 | diag2);
    while (available !== 0) {
      // lowbit 取出最低位的 1（最靠右的合法列）
      const bit = available & -available;
      // 清掉这位，继续下一合法列
      available &= available - 1;
      // 下一行两斜线攻击阴影分别左移 1 位和右移 1 位，值传递无需手动撤销
      dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1);
    }
  }

  dfs(0, 0, 0);
  return { count, nodes };
}

const r1 = totalNQueensBitmask(1);
const r4 = totalNQueensBitmask(4);
const r8 = totalNQueensBitmask(8);
const r10 = totalNQueensBitmask(10);

console.log("n=4 解数:", r4.count, "节点数:", r4.nodes);
console.log("n=8 解数:", r8.count, "节点数:", r8.nodes);
console.log("n=10 解数:", r10.count, "节点数:", r10.nodes);

const ok = r1.count === 1 && r4.count === 2 && r8.count === 92 && r10.count === 724;
console.log(ok ? "✅ 位运算三掩码 N 皇后自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function totalNQueensBitmask(n: number): number {
  const fullMask = (1 << n) - 1;
  let count = 0;

  function dfs(cols: number, diag1: number, diag2: number): void {
    if (cols === fullMask) {
      count++;
      return;
    }
    let available = fullMask & ~(cols | diag1 | diag2);
    while (available !== 0) {
      const bit = available & -available;
      available &= available - 1;
      dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1);
    }
  }

  dfs(0, 0, 0);
  return count;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class NQueensBitmask {
    private int count;

    public int totalNQueens(int n) {
        count = 0;
        int fullMask = (1 << n) - 1;
        dfs(0, 0, 0, fullMask);
        return count;
    }

    private void dfs(int cols, int diag1, int diag2, int fullMask) {
        if (cols == fullMask) {
            count++;
            return;
        }
        int available = fullMask & ~(cols | diag1 | diag2);
        while (available != 0) {
            int bit = available & -available;
            available &= available - 1;
            dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1, fullMask);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
class NQueensBitmask {
public:
    int totalNQueens(int n) {
        int count = 0;
        int fullMask = (1 << n) - 1;
        dfs(0, 0, 0, fullMask, count);
        return count;
    }

private:
    void dfs(int cols, int diag1, int diag2, int fullMask, int& count) {
        if (cols == fullMask) {
            ++count;
            return;
        }
        int available = fullMask & ~(cols | diag1 | diag2);
        while (available != 0) {
            int bit = available & -available;
            available &= available - 1;
            dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1, fullMask, count);
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func TotalNQueensBitmask(n int) int {
	fullMask := (1 << n) - 1
	count := 0

	var dfs func(cols, diag1, diag2 int)
	dfs = func(cols, diag1, diag2 int) {
		if cols == fullMask {
			count++
			return
		}
		available := fullMask & ^(cols | diag1 | diag2)
		for available != 0 {
			bit := available & -available
			available &= available - 1
			dfs(cols|bit, (diag1|bit)<<1, (diag2|bit)>>1)
		}
	}

	dfs(0, 0, 0)
	return count
}
```

</details>


## Symmetry Breaking and Next Steps

Because flipping any valid board horizontally yields another valid board, counting solutions only needs to explore the left half of row `0` and multiply by 2 (handling the middle column separately when $n$ is odd), cutting runtime in half again for free.

1. Tackle the ultimate constraint-satisfaction backtracking challenge in [Sudoku Solver](https://algo.codefather.cn/en/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Master `x & -x` and `x & (x - 1)` inside [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice [N-Queens](https://algo.codefather.cn/en/problems/51-n-queens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) with both the diagonal-array and bitmask implementations.

## Curated LeetCode Practice

- [#51 N-Queens](https://leetcode.com/problems/n-queens/) (Hard)
- [#52 N-Queens II](https://leetcode.com/problems/n-queens-ii/) (Hard)
- [#37 Sudoku Solver](https://leetcode.com/problems/sudoku-solver/) (Hard)
- [#1001 Grid Illumination](https://leetcode.com/problems/grid-illumination/) (Hard)

## Frequently Asked Questions

**Q: Why is N-Queens time complexity typically written as O(n!)?**

Restricting to one queen per row and distinct columns bounds placements by n!. Diagonal pruning eliminates the vast majority of branches, keeping actual work far lower, though O(n!) remains the standard upper bound.

**Q: Why do n = 2 and n = 3 have zero solutions to N-Queens?**

On a 2×2 board one queen attacks all 3 remaining cells; on a 3×3 board every row-0 choice leaves at most one non-attacked cell in rows 1–2 combined. Valid solutions exist for n = 1 and all n >= 4.

**Q: Since JavaScript bitwise operators use 32-bit signed integers, what is the largest n supported by bitmask N-Queens in JS?**

32-bit masks safely handle up to n = 30 in JavaScript—far beyond the ~n = 16–17 computational wall for full enumeration on a single CPU.

**Q: In a coding interview for LC 51, should I write the bitmask version right away or start with the three boolean arrays?**

Start with the clean three-array O(1) lookup solution so you build and print the boards bug-free, then proactively explain or code the three-bitmask + lowbit optimization as a follow-up—it shows both clarity and depth.

**Q: Can bitmask N-Queens also reconstruct the full board strings for LC 51, not just count them?**

Yes! Convert each chosen single-bit mask back to its column index (e.g., 31 - Math.clz32(bit) in JS or bit.bit_length() - 1 in Python), store it in queens[row], and render the board whenever row === n.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
