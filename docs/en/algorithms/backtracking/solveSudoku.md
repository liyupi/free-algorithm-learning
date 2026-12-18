# Sudoku Solver (数独求解器)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Sudoku Solver fills every empty cell of a 9 × 9 board with digits 1–9 so every row, column, and 3 × 3 box contains each digit exactly once—a textbook Constraint Satisfaction Problem (CSP) solved via backtracking. Pre-collecting empty cells and maintaining three O(1) row, column, and box constraint tables eliminates repeated neighbor scans.

Its real engineering leap comes from combining 9-bit constraint bitmasks with the Minimum Remaining Values (MRV) heuristic: dynamically choosing the empty cell with the fewest legal digits first collapses search trees on expert puzzles from hundreds of thousands of nodes down to dozens, solving them in milliseconds.

This same CSP + propagation pattern powers airline crew and shift scheduling, compiler register allocation via graph coloring, unit propagation inside SAT/SMT hardware verifiers, and unique-solution puzzle generators. Remember two anchor rules first: box index equals floor(r / 3) * 3 + floor(c / 3), and always branch on the most constrained cell first.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(9^m)` | `O(1)` | `O(9^m)` |

![Sudoku Solver Whiteboard Diagram](../../../../assets/whiteboard/solveSudoku-en.jpg)

## Pencil, Eraser, and Backtracking Through a Hard Sudoku

Imagine solving an expert 9 × 9 Sudoku on a train. Midway through, pure deduction stalls: one cell could legally take `3` or `7`. You lightly pencil in `3` and deduce five steps ahead—only to discover box 3 has nowhere left for `9`. You erase all five penciled digits back to the fork, write `7`, and continue.

That pencil-and-eraser loop is **Sudoku Solver**, the capstone Constraint Satisfaction Problem (CSP) of backtracking. Unlike [N-Queens](https://algo.codefather.cn/en/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), where each row is symmetric, Sudoku binds every cell simultaneously across three intersecting domains: its row, its column, and its 3 × 3 box.

## The Box Index Formula and Three $O(1)$ Constraint Tables

Scanning 27 neighboring cells for every trial digit burns unnecessary cycles. Instead, make one initial sweep over the board to populate three $O(1)$ lookup tables (`rows[9][10]`, `cols[9][10]`, `boxes[9][10]`) and pre-collect all empty coordinates into a flat `empties` array so recursion steps directly by index `idx` rather than scanning the full grid repeatedly.

![9×9 board partitioned into boxes 0..8 with worked coordinate mapping box = floor(r/3) * 3 + floor(c/3)](../../../../assets/whiteboard/solveSudoku-box-index-en.jpg)

Map any coordinate `(r, c)` (`0..8`) to its 3 × 3 box ID (`0..8`) using one clean formula:

$$\text{box} = \lfloor r / 3 \rfloor \times 3 + \lfloor c / 3 \rfloor$$

| Cell `(r, c)` | Box Row `⌊r / 3⌋` | Box Col `⌊c / 3⌋` | Box Index `box` | Board Region |
| --- | --- | --- | --- | --- |
| `(0, 1)` | `0` | `0` | `0` | Top-left box |
| `(2, 8)` | `0` | `2` | `2` | Top-right box |
| `(4, 5)` | `1` | `1` | `4` | Center box |
| `(5, 7)` | `1` | `2` | `5` | Middle-right box |
| `(8, 6)` | `2` | `2` | `8` | Bottom-right box |

## 9-Bit Bitmasks + Minimum Remaining Values (MRV)

Standard left-to-right backtracking solves ordinary puzzles in milliseconds, yet on sparse expert boards with very few top-row clues it can wander through hundreds of thousands of dead nodes.

![Fixed-order 6-way tree explosion vs. MRV picking 1-candidate cells first for zero-branch cascade propagation](../../../../assets/whiteboard/solveSudoku-mrv-prune-en.jpg)

The breakthrough mirrors human intuition: **always pick the empty cell with the fewest legal candidates first**—known in AI and CSP solvers as the **Minimum Remaining Values (MRV)** heuristic.

Encode used digits `1..9` in each row, column, and box as a 9-bit integer via [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning). Every legal digit for cell `(r, c)` then appears in a single bitwise expression: `candidates = 0x1FF & ~(rowMask[r] | colMask[c] | boxMask[b])`.

Scan remaining empty cells and swap the one with the lowest `popcount(candidates)` to the front:
1. `0` candidates → dead end detected immediately; prune and backtrack at once.
2. `1` candidate → forced deterministic move (naked single) with zero branching, frequently cascading into dozens of free fills.
3. `2+` candidates → branches on the narrowest possible fork instead of a 6-way explosion.

Iterating candidates with `bit = mask & -mask` and toggling constraints via symmetric XOR (`^= bit`) on both placement and undo makes the solver astonishingly fast and compact.

| Implementation | Constraint Check | Cell Ordering | Typical Nodes on Hard Sparse Puzzle | Extra Space |
| --- | --- | --- | --- | --- |
| Naive 27-Cell Scan | Loop row/col/box | Fixed reading order | Hundreds of thousands – millions | $O(1)$ (fixed 9×9) |
| Pre-collected + 3 Arrays | 3 array lookups | Fixed `empties[idx]` | Tens – hundreds of thousands | $O(1)$ |
| 9-Bit Bitmask + MRV | 1 bitwise op | Dynamic fewest candidates | Typically dozens – a few hundred | $O(1)$ |

## Where CSP Backtracking Powers Real Engineering

Airline crew and hospital shift **rostering engines** assign shifts under strict rest, certification, and preference constraints by prioritizing the tightest shifts first (MRV). Compiler backends solve **register allocation** as graph coloring—structurally identical to 9-coloring Sudoku's 81-node constraint graph. Modern CDCL **SAT/SMT hardware verifiers** generalize 1-candidate forced fills into **Unit Propagation**. And puzzle apps rely on ultra-fast Sudoku solvers to guarantee **unique solutions** (aborting as soon as 2 solutions are found) and rate puzzle difficulty automatically.

## Sudoku vs. N-Queens and Dancing Links (DLX)

While [N-Queens](https://algo.codefather.cn/en/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) benefits most from row-by-row bitwise diagonal shifting, Sudoku's irregular clue density makes dynamic variable ordering (MRV) the single highest-leverage speedup. For ultimate competitive performance, Donald Knuth's **Algorithm X with Dancing Links (DLX)** recasts Sudoku as a 729 × 324 exact-cover matrix using circular doubly-linked lists plus MRV column selection to crack even the hardest 17-clue puzzles in microseconds.

## Build Standard Constraint-Table Sudoku, Then Bitmask + MRV

### 1. Standard O(1) Row/Col/Box Table Solver (LC 37)

Clean, interview-friendly, and bug-resistant. Click **Run** in JavaScript to solve the classic LeetCode 37 puzzle and automatically validate every row, column, and 3 × 3 box.

#### 💻 Standard Sudoku Solver With O(1) Tables (LC 37)

<details open>
<summary><b>Python</b></summary>

```python
def solve_sudoku_standard(board: list[list[str]]) -> bool:
    rows = [[False] * 10 for _ in range(9)]
    cols = [[False] * 10 for _ in range(9)]
    boxes = [[False] * 10 for _ in range(9)]
    empties: list[tuple[int, int]] = []

    for r in range(9):
        for c in range(9):
            if board[r][c] == ".":
                empties.append((r, c))
            else:
                d = int(board[r][c])
                b = (r // 3) * 3 + (c // 3)
                rows[r][d] = cols[c][d] = boxes[b][d] = True

    def dfs(idx: int) -> bool:
        if idx == len(empties):
            return True
        r, c = empties[idx]
        b = (r // 3) * 3 + (c // 3)
        for d in range(1, 10):
            if rows[r][d] or cols[c][d] or boxes[b][d]:
                continue
            board[r][c] = str(d)
            rows[r][d] = cols[c][d] = boxes[b][d] = True
            if dfs(idx + 1):
                return True
            board[r][c] = "."
            rows[r][d] = cols[c][d] = boxes[b][d] = False
        return False

    return dfs(0)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function solveSudokuStandard(board) {
  const rows = Array.from({ length: 9 }, () => new Array(10).fill(false));
  const cols = Array.from({ length: 9 }, () => new Array(10).fill(false));
  const boxes = Array.from({ length: 9 }, () => new Array(10).fill(false));
  const empties = [];

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === ".") {
        empties.push([r, c]);
      } else {
        const d = board[r][c].charCodeAt(0) - 48;
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
        rows[r][d] = cols[c][d] = boxes[b][d] = true;
      }
    }
  }

  let calls = 0;

  function dfs(idx) {
    calls++;
    if (idx === empties.length) return true;
    const [r, c] = empties[idx];
    const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);

    for (let d = 1; d <= 9; d++) {
      if (rows[r][d] || cols[c][d] || boxes[b][d]) continue;
      board[r][c] = String(d);
      rows[r][d] = cols[c][d] = boxes[b][d] = true;

      // 找到唯一解立刻层层返回 true，绝不再撤销
      if (dfs(idx + 1)) return true;

      board[r][c] = ".";
      rows[r][d] = cols[c][d] = boxes[b][d] = false;
    }
    return false;
  }

  const solved = dfs(0);
  return { solved, calls };
}

function isValidCompletedSudoku(board) {
  for (let i = 0; i < 9; i++) {
    const rSet = new Set(), cSet = new Set(), bSet = new Set();
    for (let j = 0; j < 9; j++) {
      rSet.add(board[i][j]);
      cSet.add(board[j][i]);
      const br = Math.floor(i / 3) * 3 + Math.floor(j / 3);
      const bc = (i % 3) * 3 + (j % 3);
      bSet.add(board[br][bc]);
    }
    if (rSet.size !== 9 || cSet.size !== 9 || bSet.size !== 9) return false;
    if (rSet.has(".") || cSet.has(".") || bSet.has(".")) return false;
  }
  return true;
}

const lc37 = [
  ["5","3",".",".","7",".",".",".","."],
  ["6",".",".","1","9","5",".",".","."],
  [".","9","8",".",".",".",".","6","."],
  ["8",".",".",".","6",".",".",".","3"],
  ["4",".",".","8",".","3",".",".","1"],
  ["7",".",".",".","2",".",".",".","6"],
  [".","6",".",".",".",".","2","8","."],
  [".",".",".","4","1","9",".",".","5"],
  [".",".",".",".","8",".",".","7","9"],
];

const res = solveSudokuStandard(lc37);
console.log("LC 37 标准版求解成功:", res.solved, "递归调用次数:", res.calls);
console.log("首行结果:", lc37[0].join(" "));

const ok = res.solved && isValidCompletedSudoku(lc37) && lc37[0].join("") === "534678912";
console.log(ok ? "✅ 标准三约束表数独求解器自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function solveSudokuStandard(board: string[][]): boolean {
  const rows: boolean[][] = Array.from({ length: 9 }, () => new Array(10).fill(false));
  const cols: boolean[][] = Array.from({ length: 9 }, () => new Array(10).fill(false));
  const boxes: boolean[][] = Array.from({ length: 9 }, () => new Array(10).fill(false));
  const empties: [number, number][] = [];

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === ".") {
        empties.push([r, c]);
      } else {
        const d = Number(board[r][c]);
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
        rows[r][d] = cols[c][d] = boxes[b][d] = true;
      }
    }
  }

  function dfs(idx: number): boolean {
    if (idx === empties.length) return true;
    const [r, c] = empties[idx];
    const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
    for (let d = 1; d <= 9; d++) {
      if (rows[r][d] || cols[c][d] || boxes[b][d]) continue;
      board[r][c] = String(d);
      rows[r][d] = cols[c][d] = boxes[b][d] = true;
      if (dfs(idx + 1)) return true;
      board[r][c] = ".";
      rows[r][d] = cols[c][d] = boxes[b][d] = false;
    }
    return false;
  }

  return dfs(0);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SudokuStandard {
    public static boolean solveSudoku(char[][] board) {
        boolean[][] rows = new boolean[9][10];
        boolean[][] cols = new boolean[9][10];
        boolean[][] boxes = new boolean[9][10];
        List<int[]> empties = new ArrayList<>();

        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') {
                    empties.add(new int[]{r, c});
                } else {
                    int d = board[r][c] - '0';
                    int b = (r / 3) * 3 + (c / 3);
                    rows[r][d] = cols[c][d] = boxes[b][d] = true;
                }
            }
        }
        return dfs(board, 0, empties, rows, cols, boxes);
    }

    private static boolean dfs(char[][] board, int idx, List<int[]> empties,
                               boolean[][] rows, boolean[][] cols, boolean[][] boxes) {
        if (idx == empties.size()) return true;
        int r = empties.get(idx)[0], c = empties.get(idx)[1];
        int b = (r / 3) * 3 + (c / 3);
        for (int d = 1; d <= 9; d++) {
            if (rows[r][d] || cols[c][d] || boxes[b][d]) continue;
            board[r][c] = (char) ('0' + d);
            rows[r][d] = cols[c][d] = boxes[b][d] = true;
            if (dfs(board, idx + 1, empties, rows, cols, boxes)) return true;
            board[r][c] = '.';
            rows[r][d] = cols[c][d] = boxes[b][d] = false;
        }
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

class SudokuStandard {
public:
    bool solveSudoku(std::vector<std::vector<char>>& board) {
        bool rows[9][10]{}, cols[9][10]{}, boxes[9][10]{};
        std::vector<std::pair<int, int>> empties;
        for (int r = 0; r < 9; ++r) {
            for (int c = 0; c < 9; ++c) {
                if (board[r][c] == '.') {
                    empties.emplace_back(r, c);
                } else {
                    int d = board[r][c] - '0';
                    int b = (r / 3) * 3 + (c / 3);
                    rows[r][d] = cols[c][d] = boxes[b][d] = true;
                }
            }
        }
        return dfs(board, 0, empties, rows, cols, boxes);
    }

private:
    bool dfs(std::vector<std::vector<char>>& board, size_t idx,
             const std::vector<std::pair<int, int>>& empties,
             bool rows[9][10], bool cols[9][10], bool boxes[9][10]) {
        if (idx == empties.size()) return true;
        auto [r, c] = empties[idx];
        int b = (r / 3) * 3 + (c / 3);
        for (int d = 1; d <= 9; ++d) {
            if (rows[r][d] || cols[c][d] || boxes[b][d]) continue;
            board[r][c] = static_cast<char>('0' + d);
            rows[r][d] = cols[c][d] = boxes[b][d] = true;
            if (dfs(board, idx + 1, empties, rows, cols, boxes)) return true;
            board[r][c] = '.';
            rows[r][d] = cols[c][d] = boxes[b][d] = false;
        }
        return false;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func SolveSudokuStandard(board [][]byte) bool {
	var rows, cols, boxes [9][10]bool
	var empties [][2]int

	for r := 0; r < 9; r++ {
		for c := 0; c < 9; c++ {
			if board[r][c] == '.' {
				empties = append(empties, [2]int{r, c})
			} else {
				d := board[r][c] - '0'
				b := (r/3)*3 + (c / 3)
				rows[r][d], cols[c][d], boxes[b][d] = true, true, true
			}
		}
	}

	var dfs func(idx int) bool
	dfs = func(idx int) bool {
		if idx == len(empties) {
			return true
		}
		r, c := empties[idx][0], empties[idx][1]
		b := (r/3)*3 + (c / 3)
		for d := byte(1); d <= 9; d++ {
			if rows[r][d] || cols[c][d] || boxes[b][d] {
				continue
			}
			board[r][c] = '0' + d
			rows[r][d], cols[c][d], boxes[b][d] = true, true, true
			if dfs(idx + 1) {
				return true
			}
			board[r][c] = '.'
			rows[r][d], cols[c][d], boxes[b][d] = false, false, false
		}
		return false
	}

	return dfs(0)
}
```

</details>


### 2. 9-Bit Bitmask + MRV Accelerated Solver (LC 37 Engineering Edition)

Run this upgraded solver on both LeetCode 37 and a notoriously tricky sparse benchmark puzzle to watch MRV shrink recursive search calls dramatically!

#### 💻 Bitmask + MRV Accelerated Sudoku Solver (LC 37 Pro)

<details open>
<summary><b>Python</b></summary>

```python
def solve_sudoku_mrv(board: list[list[str]]) -> bool:
    FULL = 0x1FF
    row_mask = [0] * 9
    col_mask = [0] * 9
    box_mask = [0] * 9
    empties: list[tuple[int, int]] = []

    for r in range(9):
        for c in range(9):
            if board[r][c] == ".":
                empties.append((r, c))
            else:
                bit = 1 << (int(board[r][c]) - 1)
                b = (r // 3) * 3 + (c // 3)
                row_mask[r] |= bit
                col_mask[c] |= bit
                box_mask[b] |= bit

    def dfs(idx: int) -> bool:
        if idx == len(empties):
            return True
        best_idx = idx
        best_mask = 0
        min_choices = 10
        for i in range(idx, len(empties)):
            r, c = empties[i]
            b = (r // 3) * 3 + (c // 3)
            mask = FULL & ~(row_mask[r] | col_mask[c] | box_mask[b])
            cnt = mask.bit_count()
            if cnt == 0:
                return False
            if cnt < min_choices:
                min_choices = cnt
                best_idx = i
                best_mask = mask
                if cnt == 1:
                    break

        empties[idx], empties[best_idx] = empties[best_idx], empties[idx]
        r, c = empties[idx]
        b = (r // 3) * 3 + (c // 3)
        candidates = best_mask
        while candidates:
            bit = candidates & -candidates
            candidates &= candidates - 1
            digit = bit.bit_length()
            board[r][c] = str(digit)
            row_mask[r] ^= bit
            col_mask[c] ^= bit
            box_mask[b] ^= bit
            if dfs(idx + 1):
                return True
            board[r][c] = "."
            row_mask[r] ^= bit
            col_mask[c] ^= bit
            box_mask[b] ^= bit

        empties[idx], empties[best_idx] = empties[best_idx], empties[idx]
        return False

    return dfs(0)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function popcount(x) {
  let c = 0;
  while (x) {
    x &= x - 1;
    c++;
  }
  return c;
}

function solveSudokuMRV(board) {
  const FULL = 0x1ff; // 9 位全 1，对应数字 1..9
  const rowMask = new Int32Array(9);
  const colMask = new Int32Array(9);
  const boxMask = new Int32Array(9);
  const empties = [];

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === ".") {
        empties.push([r, c]);
      } else {
        const bit = 1 << (board[r][c].charCodeAt(0) - 49);
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
        rowMask[r] |= bit;
        colMask[c] |= bit;
        boxMask[b] |= bit;
      }
    }
  }

  let calls = 0;

  function dfs(idx) {
    calls++;
    if (idx === empties.length) return true;

    // MRV 启发式：在剩余空格里动态挑出合法候选数最少的那一格
    let bestIdx = idx;
    let bestMask = 0;
    let minChoices = 10;
    for (let i = idx; i < empties.length; i++) {
      const [r, c] = empties[i];
      const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
      const mask = FULL & ~(rowMask[r] | colMask[c] | boxMask[b]);
      const cnt = popcount(mask);
      if (cnt === 0) return false; // 发现 0 候选死胡同，立即剪枝
      if (cnt < minChoices) {
        minChoices = cnt;
        bestIdx = i;
        bestMask = mask;
        if (cnt === 1) break; // 唯一余数零分叉，立刻处理
      }
    }

    // 换到当前位置 idx 优先填数
    const tmp = empties[idx];
    empties[idx] = empties[bestIdx];
    empties[bestIdx] = tmp;

    const [r, c] = empties[idx];
    const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
    let candidates = bestMask;

    while (candidates !== 0) {
      const bit = candidates & -candidates;
      candidates &= candidates - 1;
      const digit = 32 - Math.clz32(bit); // 1..9

      board[r][c] = String(digit);
      rowMask[r] ^= bit;
      colMask[c] ^= bit;
      boxMask[b] ^= bit;

      if (dfs(idx + 1)) return true;

      // 异或自反性对称撤销现场
      board[r][c] = ".";
      rowMask[r] ^= bit;
      colMask[c] ^= bit;
      boxMask[b] ^= bit;
    }

    // 失败回退前恢复 empties 顺序，保证父层视图一致
    empties[bestIdx] = empties[idx];
    empties[idx] = tmp;
    return false;
  }

  const solved = dfs(0);
  return { solved, calls };
}

function checkSudoku(board) {
  for (let i = 0; i < 9; i++) {
    let rm = 0, cm = 0, bm = 0;
    for (let j = 0; j < 9; j++) {
      const rv = board[i][j].charCodeAt(0) - 49;
      const cv = board[j][i].charCodeAt(0) - 49;
      const br = Math.floor(i / 3) * 3 + Math.floor(j / 3);
      const bc = (i % 3) * 3 + (j % 3);
      const bv = board[br][bc].charCodeAt(0) - 49;
      rm |= 1 << rv;
      cm |= 1 << cv;
      bm |= 1 << bv;
    }
    if (rm !== 0x1ff || cm !== 0x1ff || bm !== 0x1ff) return false;
  }
  return true;
}

// 著名的高难度稀疏 21 提示数测试盘面（Arto Inkala 2012）
const hardRaw = [
  "8........",
  "..36.....",
  ".7..9.2..",
  ".5...7...",
  "....457..",
  "...1...3.",
  "..1....68",
  "..85...1.",
  ".9....4..",
];
const hardBoard = hardRaw.map((row) => row.split(""));
const hardRes = solveSudokuMRV(hardBoard);

console.log("极难数独 MRV 求解成功:", hardRes.solved, "总递归节点数:", hardRes.calls);
console.log("求解首行:", hardBoard[0].join(" "));

const ok = hardRes.solved && checkSudoku(hardBoard) && hardBoard[0].join("") === "812753649";
console.log(ok ? "✅ 位掩码 + MRV 极速数独求解器自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function popcount(x: number): number {
  let c = 0;
  while (x) {
    x &= x - 1;
    c++;
  }
  return c;
}

export function solveSudokuMRV(board: string[][]): boolean {
  const FULL = 0x1ff;
  const rowMask = new Int32Array(9);
  const colMask = new Int32Array(9);
  const boxMask = new Int32Array(9);
  const empties: [number, number][] = [];

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === ".") {
        empties.push([r, c]);
      } else {
        const bit = 1 << (board[r][c].charCodeAt(0) - 49);
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
        rowMask[r] |= bit;
        colMask[c] |= bit;
        boxMask[b] |= bit;
      }
    }
  }

  function dfs(idx: number): boolean {
    if (idx === empties.length) return true;
    let bestIdx = idx;
    let bestMask = 0;
    let minChoices = 10;
    for (let i = idx; i < empties.length; i++) {
      const [r, c] = empties[i];
      const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
      const mask = FULL & ~(rowMask[r] | colMask[c] | boxMask[b]);
      const cnt = popcount(mask);
      if (cnt === 0) return false;
      if (cnt < minChoices) {
        minChoices = cnt;
        bestIdx = i;
        bestMask = mask;
        if (cnt === 1) break;
      }
    }

    const tmp = empties[idx];
    empties[idx] = empties[bestIdx];
    empties[bestIdx] = tmp;

    const [r, c] = empties[idx];
    const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
    let candidates = bestMask;
    while (candidates !== 0) {
      const bit = candidates & -candidates;
      candidates &= candidates - 1;
      const digit = 32 - Math.clz32(bit);
      board[r][c] = String(digit);
      rowMask[r] ^= bit;
      colMask[c] ^= bit;
      boxMask[b] ^= bit;
      if (dfs(idx + 1)) return true;
      board[r][c] = ".";
      rowMask[r] ^= bit;
      colMask[c] ^= bit;
      boxMask[b] ^= bit;
    }

    empties[bestIdx] = empties[idx];
    empties[idx] = tmp;
    return false;
  }

  return dfs(0);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SudokuBitmaskMRV {
    private static final int FULL = 0x1FF;

    public static boolean solveSudoku(char[][] board) {
        int[] rowMask = new int[9], colMask = new int[9], boxMask = new int[9];
        List<int[]> empties = new ArrayList<>();
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') {
                    empties.add(new int[]{r, c});
                } else {
                    int bit = 1 << (board[r][c] - '1');
                    int b = (r / 3) * 3 + (c / 3);
                    rowMask[r] |= bit;
                    colMask[c] |= bit;
                    boxMask[b] |= bit;
                }
            }
        }
        return dfs(board, 0, empties, rowMask, colMask, boxMask);
    }

    private static boolean dfs(char[][] board, int idx, List<int[]> empties,
                               int[] rowMask, int[] colMask, int[] boxMask) {
        if (idx == empties.size()) return true;
        int bestIdx = idx, bestMask = 0, minChoices = 10;
        for (int i = idx; i < empties.size(); i++) {
            int r = empties.get(i)[0], c = empties.get(i)[1];
            int b = (r / 3) * 3 + (c / 3);
            int mask = FULL & ~(rowMask[r] | colMask[c] | boxMask[b]);
            int cnt = Integer.bitCount(mask);
            if (cnt == 0) return false;
            if (cnt < minChoices) {
                minChoices = cnt;
                bestIdx = i;
                bestMask = mask;
                if (cnt == 1) break;
            }
        }
        Collections.swap(empties, idx, bestIdx);
        int r = empties.get(idx)[0], c = empties.get(idx)[1];
        int b = (r / 3) * 3 + (c / 3);
        int candidates = bestMask;
        while (candidates != 0) {
            int bit = candidates & -candidates;
            candidates &= candidates - 1;
            int digit = Integer.numberOfTrailingZeros(bit) + 1;
            board[r][c] = (char) ('0' + digit);
            rowMask[r] ^= bit;
            colMask[c] ^= bit;
            boxMask[b] ^= bit;
            if (dfs(board, idx + 1, empties, rowMask, colMask, boxMask)) return true;
            board[r][c] = '.';
            rowMask[r] ^= bit;
            colMask[c] ^= bit;
            boxMask[b] ^= bit;
        }
        Collections.swap(empties, idx, bestIdx);
        return false;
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

class SudokuBitmaskMRV {
    static constexpr int FULL = 0x1FF;

    static int popcount(int x) {
        int c = 0;
        while (x) {
            x &= x - 1;
            ++c;
        }
        return c;
    }

public:
    bool solveSudoku(std::vector<std::vector<char>>& board) {
        int rowMask[9]{}, colMask[9]{}, boxMask[9]{};
        std::vector<std::pair<int, int>> empties;
        for (int r = 0; r < 9; ++r) {
            for (int c = 0; c < 9; ++c) {
                if (board[r][c] == '.') {
                    empties.emplace_back(r, c);
                } else {
                    int bit = 1 << (board[r][c] - '1');
                    int b = (r / 3) * 3 + (c / 3);
                    rowMask[r] |= bit;
                    colMask[c] |= bit;
                    boxMask[b] |= bit;
                }
            }
        }
        return dfs(board, 0, empties, rowMask, colMask, boxMask);
    }

private:
    bool dfs(std::vector<std::vector<char>>& board, size_t idx,
             std::vector<std::pair<int, int>>& empties,
             int rowMask[9], int colMask[9], int boxMask[9]) {
        if (idx == empties.size()) return true;
        size_t bestIdx = idx;
        int bestMask = 0, minChoices = 10;
        for (size_t i = idx; i < empties.size(); ++i) {
            auto [r, c] = empties[i];
            int b = (r / 3) * 3 + (c / 3);
            int mask = FULL & ~(rowMask[r] | colMask[c] | boxMask[b]);
            int cnt = popcount(mask);
            if (cnt == 0) return false;
            if (cnt < minChoices) {
                minChoices = cnt;
                bestIdx = i;
                bestMask = mask;
                if (cnt == 1) break;
            }
        }
        std::swap(empties[idx], empties[bestIdx]);
        auto [r, c] = empties[idx];
        int b = (r / 3) * 3 + (c / 3);
        int candidates = bestMask;
        while (candidates != 0) {
            int bit = candidates & -candidates;
            candidates &= candidates - 1;
            int digit = 1;
            for (int tmp = bit; tmp > 1; tmp >>= 1) ++digit;
            board[r][c] = static_cast<char>('0' + digit);
            rowMask[r] ^= bit;
            colMask[c] ^= bit;
            boxMask[b] ^= bit;
            if (dfs(board, idx + 1, empties, rowMask, colMask, boxMask)) return true;
            board[r][c] = '.';
            rowMask[r] ^= bit;
            colMask[c] ^= bit;
            boxMask[b] ^= bit;
        }
        std::swap(empties[idx], empties[bestIdx]);
        return false;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

import "math/bits"

func SolveSudokuMRV(board [][]byte) bool {
	const full = 0x1FF
	var rowMask, colMask, boxMask [9]uint16
	var empties [][2]int

	for r := 0; r < 9; r++ {
		for c := 0; c < 9; c++ {
			if board[r][c] == '.' {
				empties = append(empties, [2]int{r, c})
			} else {
				bit := uint16(1) << (board[r][c] - '1')
				b := (r/3)*3 + (c / 3)
				rowMask[r] |= bit
				colMask[c] |= bit
				boxMask[b] |= bit
			}
		}
	}

	var dfs func(idx int) bool
	dfs = func(idx int) bool {
		if idx == len(empties) {
			return true
		}
		bestIdx := idx
		var bestMask uint16
		minChoices := 10
		for i := idx; i < len(empties); i++ {
			r, c := empties[i][0], empties[i][1]
			b := (r/3)*3 + (c / 3)
			mask := uint16(full) & ^(rowMask[r] | colMask[c] | boxMask[b])
			cnt := bits.OnesCount16(mask)
			if cnt == 0 {
				return false
			}
			if cnt < minChoices {
				minChoices = cnt
				bestIdx = i
				bestMask = mask
				if cnt == 1 {
					break
				}
			}
		}

		empties[idx], empties[bestIdx] = empties[bestIdx], empties[idx]
		r, c := empties[idx][0], empties[idx][1]
		b := (r/3)*3 + (c / 3)
		candidates := bestMask
		for candidates != 0 {
			bit := candidates & -candidates
			candidates &= candidates - 1
			digit := byte(bits.TrailingZeros16(bit) + 1)
			board[r][c] = '0' + digit
			rowMask[r] ^= bit
			colMask[c] ^= bit
			boxMask[b] ^= bit
			if dfs(idx + 1) {
				return true
			}
			board[r][c] = '.'
			rowMask[r] ^= bit
			colMask[c] ^= bit
			boxMask[b] ^= bit
		}
		empties[idx], empties[bestIdx] = empties[bestIdx], empties[idx]
		return false
	}

	return dfs(0)
}
```

</details>


## Classic Variants and Next Steps

Two close companions are Valid Sudoku (LC 36, one-pass validation reusing the box formula and 3 bitmasks) and a unique-solution checker (count up to 2 solutions before aborting).

1. Revisit [DFS vs. Backtracking](https://algo.codefather.cn/en/compare/dfs-vs-backtracking?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to unify graph traversal and state-restoring search trees.
2. Bridge backtracking with overlapping subproblems into [0-1 Knapsack & Dynamic Programming](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Cement your mastery on [N-Queens](https://algo.codefather.cn/en/problems/51-n-queens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Word Search](https://algo.codefather.cn/en/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#37 Sudoku Solver](https://leetcode.com/problems/sudoku-solver/) (Hard)
- [#36 Valid Sudoku](https://leetcode.com/problems/valid-sudoku/) (Medium)
- [#51 N-Queens](https://leetcode.com/problems/n-queens/) (Hard)
- [#980 Unique Paths III](https://leetcode.com/problems/unique-paths-iii/) (Hard)

## Frequently Asked Questions

**Q: Why must we NOT undo the board placement once dfs(idx + 1) returns true in Sudoku Solver?**

Sudoku mutates the board in place to return the solved grid. If you still reset board[r][c] = '.' after receiving true from a child call, the entire solved board gets wiped back to dots as the stack unwinds.

**Q: How do you modify the Sudoku solver to verify whether a generated puzzle has a unique solution?**

Replace early exit on the first solution with a counter solutions: increment when idx === empties.length, keep backtracking to search for a second solution, and abort immediately once solutions >= 2.

**Q: What does the hex constant 0x1FF represent in 9-bit Sudoku bitmasks?**

0x1FF equals (1 << 9) - 1 = 511, or nine consecutive 1 bits representing digits 1 through 9. Masking ~(row | col | box) with 0x1FF strips upper bits and leaves only valid candidate digits.

**Q: Doesn't scanning remaining empty cells at every step to pick the MRV cell add overhead?**

The opposite—scanning at most a few dozen cells with one bitwise op and popcount costs nanoseconds, while eliminating hundreds of thousands of dead exponential branches for a 100×–1000× net speedup.

**Q: What is the mathematically proven minimum number of clues needed for a 9 × 9 Sudoku to have a unique solution?**

In 2012, Gary McGuire and colleagues proved exhaustively that 17 is the minimum number of clues for a uniquely solvable 9 × 9 Sudoku—no 16-clue board has a unique solution.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
