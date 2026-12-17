# Sudoku Solver (数独求解器)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Sudoku Solver — Solve 9×9 Sudoku boards in milliseconds using row, column, and 3×3 box constraint tracking. It runs in O(9^m) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(9^m)` | `O(1)` | `O(9^m)` |

## Start with a Classic Brain Teaser

Every `9 x 9` Sudoku grid asks you to fill empty cells with digits `1` through `9` so that no digit repeats in the same row, column, or `3 x 3` sub-box. Humans deduce cells step by step, yet a difficult puzzle can easily stall you for half an hour. With backtracking and constraint tables, a computer cracks even expert boards in milliseconds.

## Why Plain Brute Force Is Impossible

A hard puzzle may have 50 empty cells. Blindly testing all `9^50` assignments would outlive the solar system. Fortunately, Sudoku's tight constraints invalidate almost every bad digit immediately, allowing backtracking to prune massive subtrees on the spot.

## Three Lookup Tables Plus Backtracking

Pre-build three boolean tables for `O(1)` conflict checks: `rowUsed[r][d]`, `colUsed[c][d]`, and `boxUsed[b][d]`, where `b = Math.floor(r / 3) * 3 + Math.floor(c / 3)`.

Scan the initial board once to record all given clues in those tables and collect every empty coordinate into `empties`. Then define `backtrack(idx)` to fill `empties[idx]`. If `idx === empties.length`, return `true`. Otherwise try digits `1` to `9`: when all three tables allow `d`, place it, set the three flags, and recurse on `idx + 1`. If recursion returns `true`, propagate `true` upward immediately; otherwise erase the cell, clear the flags, and try the next digit.

## Quick Trace on a `4 x 4` Board

Each row, column, and `2 x 2` box needs `1..4`:

```text
1  _  3  4
3  _  _  2
2  1  4  3
4  3  2  1
```

1. Cell `(0, 1)` sees `1, 3, 4` in its row -> only `2` fits.
2. Cell `(1, 1)` sees `2, 3` in its row and `1, 2, 3` in its column -> only `4` fits.
3. Cell `(1, 2)` accepts `1`, solving the board and returning `true`.

On harder boards, dead ends automatically undo tentative guesses and rewind to the previous branch.

## When to Reach for It

Beyond LeetCode 37 and puzzle apps, this constraint-satisfaction pattern drives course timetabling, shift rostering, and resource assignment.

## Common Coding Pitfalls

Always return `true` immediately once a solution is found, or backtracking cleanup will wipe out your solved board. Use integer division for the box index (`Math.floor(r / 3) * 3 + Math.floor(c / 3)`). For expert puzzles, choosing the empty cell with the fewest remaining valid candidates next (MRV heuristic) cuts search time dramatically.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def solve_sudoku(board):
    # 寻找空格
    def find_empty():
        for i in range(9):
            for j in range(9):
                if board[i][j] == 0:
                    return i, j
        return None
    
    # 检查数字是否可以放在指定位置
    def is_safe(row, col, num):
        # 检查行
        for i in range(9):
            if board[row][i] == num:
                return False
        
        # 检查列
        for i in range(9):
            if board[i][col] == num:
                return False
        
        # 检查3x3子网格
        box_row, box_col = 3 * (row // 3), 3 * (col // 3)
        for i in range(box_row, box_row + 3):
            for j in range(box_col, box_col + 3):
                if board[i][j] == num:
                    return False
        
        return True
    
    # 回溯求解
    def solve():
        empty = find_empty()
        
        # 没有空格，数独已解决
        if empty is None:
            return True
        
        row, col = empty
        
        # 尝试1-9
        for num in range(1, 10):
            if is_safe(row, col, num):
                # 尝试放置数字
                board[row][col] = num
                
                # 递归解决剩余部分
                if solve():
                    return True
                
                # 回溯
                board[row][col] = 0
        
        return False
    
    solve()
    return board
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 解决数独问题
 * @param {number[][]} board - 数独棋盘，0表示空格
 * @return {boolean} - 是否成功解决
 */
function solveSudoku(board) {
  const N = board.length;
  
  // 辅助函数：找到一个空格
  function findEmpty() {
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        if (board[i][j] === 0) {
          return [i, j];
        }
      }
    }
    return null; // 没有空格
  }
  
  // 检查数字是否可以放在指定位置
  function isSafe(row, col, num) {
    // 检查行
    for (let i = 0; i < N; i++) {
      if (board[row][i] === num) {
        return false;
      }
    }
    
    // 检查列
    for (let i = 0; i < N; i++) {
      if (board[i][col] === num) {
        return false;
      }
    }
    
    // 检查3x3子网格
    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;
    
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[boxRow + i][boxCol + j] === num) {
          return false;
        }
      }
    }
    
    return true;
  }
  
  // 回溯求解
  function solve() {
    const empty = findEmpty();
    
    // 没有空格，数独已解决
    if (empty === null) {
      return true;
    }
    
    const [row, col] = empty;
    
    // 尝试1-9
    for (let num = 1; num <= 9; num++) {
      if (isSafe(row, col, num)) {
        // 尝试放置数字
        board[row][col] = num;
        
        // 递归解决剩余部分
        if (solve()) {
          return true;
        }
        
        // 回溯
        board[row][col] = 0;
      }
    }
    
    return false;
  }
  
  solve();
  return board;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Sudoku Solver
/**
 * 解决数独问题
 * @param {number[][]} board - 数独棋盘，0表示空格
 * @return {boolean} - 是否成功解决
 */
function solveSudoku(board) {
  const N = board.length;
  
  // 辅助函数：找到一个空格
  function findEmpty() {
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        if (board[i][j] === 0) {
          return [i, j];
        }
      }
    }
    return null; // 没有空格
  }
  
  // 检查数字是否可以放在指定位置
  function isSafe(row, col, num) {
    // 检查行
    for (let i = 0; i < N; i++) {
      if (board[row][i] === num) {
        return false;
      }
    }
    
    // 检查列
    for (let i = 0; i < N; i++) {
      if (board[i][col] === num) {
        return false;
      }
    }
    
    // 检查3x3子网格
    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;
    
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[boxRow + i][boxCol + j] === num) {
          return false;
        }
      }
    }
    
    return true;
  }
  
  // 回溯求解
  function solve() {
    const empty = findEmpty();
    
    // 没有空格，数独已解决
    if (empty === null) {
      return true;
    }
    
    const [row, col] = empty;
    
    // 尝试1-9
    for (let num = 1; num <= 9; num++) {
      if (isSafe(row, col, num)) {
        // 尝试放置数字
        board[row][col] = num;
        
        // 递归解决剩余部分
        if (solve()) {
          return true;
        }
        
        // 回溯
        board[row][col] = 0;
      }
    }
    
    return false;
  }
  
  solve();
  return board;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SudokuSolver {
    public static boolean solveSudoku(int[][] board) {
        int N = board.length;
        
        // 寻找一个空位置
        int row = -1;
        int col = -1;
        boolean isEmpty = false;
        
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++) {
                if (board[i][j] == 0) {
                    row = i;
                    col = j;
                    isEmpty = true;
                    break;
                }
            }
            if (isEmpty) {
                break;
            }
        }
        
        // 没有空位置，说明数独已解决
        if (!isEmpty) {
            return true;
        }
        
        // 尝试在空位置填入1-9
        for (int num = 1; num <= 9; num++) {
            if (isSafe(board, row, col, num)) {
                // 尝试放置数字
                board[row][col] = num;
                
                // 递归解决剩余部分
                if (solveSudoku(board)) {
                    return true;
                }
                
                // 如果当前数字不能解决问题，回溯
                board[row][col] = 0;
            }
        }
        
        // 尝试所有数字都失败，返回false触发回溯
        return false;
    }
    
    // 检查在指定位置放置数字是否安全
    private static boolean isSafe(int[][] board, int row, int col, int num) {
        // 检查行是否有重复
        for (int i = 0; i < board.length; i++) {
            if (board[row][i] == num) {
                return false;
            }
        }
        
        // 检查列是否有重复
        for (int i = 0; i < board.length; i++) {
            if (board[i][col] == num) {
                return false;
            }
        }
        
        // 检查3x3子网格是否有重复
        int sqrt = (int) Math.sqrt(board.length);
        int boxRowStart = row - row % sqrt;
        int boxColStart = col - col % sqrt;
        
        for (int i = boxRowStart; i < boxRowStart + sqrt; i++) {
            for (int j = boxColStart; j < boxColStart + sqrt; j++) {
                if (board[i][j] == num) {
                    return false;
                }
            }
        }
        
        // 所有检查都通过，放置安全
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <cmath>

using namespace std;

class SudokuSolver {
private:
    vector<vector<int>> board;
    const int N = 9;
    
    // 寻找空格
    bool findEmpty(int &row, int &col) {
        for (row = 0; row < N; row++) {
            for (col = 0; col < N; col++) {
                if (board[row][col] == 0) {
                    return true;
                }
            }
        }
        return false;
    }
    
    // 检查数字是否可以放在指定位置
    bool isSafe(int row, int col, int num) {
        // 检查行
        for (int i = 0; i < N; i++) {
            if (board[row][i] == num) {
                return false;
            }
        }
        
        // 检查列
        for (int i = 0; i < N; i++) {
            if (board[i][col] == num) {
                return false;
            }
        }
        
        // 检查3x3子网格
        int boxRow = (row / 3) * 3;
        int boxCol = (col / 3) * 3;
        
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                if (board[boxRow + i][boxCol + j] == num) {
                    return false;
                }
            }
        }
        
        return true;
    }
    
public:
    SudokuSolver(vector<vector<int>> initialBoard) : board(initialBoard) {}
    
    // 使用回溯法求解数独
    bool solve() {
        int row, col;
        
        // 如果没有空格，说明数独已解决
        if (!findEmpty(row, col)) {
            return true;
        }
        
        // 尝试填入1-9
        for (int num = 1; num <= 9; num++) {
            // 检查是否可以安全放置数字
            if (isSafe(row, col, num)) {
                // 尝试放置数字
                board[row][col] = num;
                
                // 递归解决剩余部分
                if (solve()) {
                    return true;
                }
                
                // 如果当前数字不能解决问题，回溯
                board[row][col] = 0;
            }
        }
        
        // 尝试所有数字都失败，触发回溯
        return false;
    }
    
    // 获取解决后的数独板
    vector<vector<int>> getBoard() {
        return board;
    }
    
    // 打印数独
    void printBoard() {
        for (int i = 0; i < N; i++) {
            if (i % 3 == 0 && i != 0) {
                cout << "---------------------" << endl;
            }
            
            for (int j = 0; j < N; j++) {
                if (j % 3 == 0 && j != 0) {
                    cout << "| ";
                }
                cout << board[i][j] << " ";
            }
            cout << endl;
        }
    }
};

int main() {
    vector<vector<int>> board = {
        {5, 3, 0, 0, 7, 0, 0, 0, 0},
        {6, 0, 0, 1, 9, 5, 0, 0, 0},
        {0, 9, 8, 0, 0, 0, 0, 6, 0},
        {8, 0, 0, 0, 6, 0, 0, 0, 3},
        {4, 0, 0, 8, 0, 3, 0, 0, 1},
        {7, 0, 0, 0, 2, 0, 0, 0, 6},
        {0, 6, 0, 0, 0, 0, 2, 8, 0},
        {0, 0, 0, 4, 1, 9, 0, 0, 5},
        {0, 0, 0, 0, 8, 0, 0, 7, 9}
    };
    
    SudokuSolver solver(board);
    
    cout << "数独题目：" << endl;
    solver.printBoard();
    
    if (solver.solve()) {
        cout << "\n数独解答：" << endl;
        solver.printBoard();
    } else {
        cout << "\n没有解答！" << endl;
    }
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "fmt"
    "math"
)

func solveSudoku(board [][]int) bool {
    // 寻找空格
    row, col, isEmpty := findEmpty(board)
    
    // 没有空格，数独已解决
    if !isEmpty {
        return true
    }
    
    // 尝试1-9
    for num := 1; num <= 9; num++ {
        if isSafe(board, row, col, num) {
            // 尝试放置数字
            board[row][col] = num
            
            // 递归解决剩余部分
            if solveSudoku(board) {
                return true
            }
            
            // 回溯
            board[row][col] = 0
        }
    }
    
    return false
}

// 寻找空格
func findEmpty(board [][]int) (int, int, bool) {
    for i := 0; i < 9; i++ {
        for j := 0; j < 9; j++ {
            if board[i][j] == 0 {
                return i, j, true
            }
        }
    }
    return -1, -1, false
}

// 检查数字是否可以放在指定位置
func isSafe(board [][]int, row, col, num int) bool {
    // 检查行
    for i := 0; i < 9; i++ {
        if board[row][i] == num {
            return false
        }
    }
    
    // 检查列
    for i := 0; i < 9; i++ {
        if board[i][col] == num {
            return false
        }
    }
    
    // 检查3x3子网格
    boxRow := int(math.Floor(float64(row/3))) * 3
    boxCol := int(math.Floor(float64(col/3))) * 3
    
    for i := 0; i < 3; i++ {
        for j := 0; j < 3; j++ {
            if board[boxRow+i][boxCol+j] == num {
                return false
            }
        }
    }
    
    return true
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <math.h>

#define N 9

// 检查数字是否可以放在指定位置
bool isSafe(int board[N][N], int row, int col, int num) {
    // 检查行
    for (int i = 0; i < N; i++) {
        if (board[row][i] == num) {
            return false;
        }
    }
    
    // 检查列
    for (int i = 0; i < N; i++) {
        if (board[i][col] == num) {
            return false;
        }
    }
    
    // 检查3x3子网格
    int boxRow = (row / 3) * 3;
    int boxCol = (col / 3) * 3;
    
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            if (board[boxRow + i][boxCol + j] == num) {
                return false;
            }
        }
    }
    
    return true;
}

// 寻找空格
bool findEmpty(int board[N][N], int *row, int *col) {
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            if (board[i][j] == 0) {
                *row = i;
                *col = j;
                return true;
            }
        }
    }
    return false;
}

// 使用回溯法求解数独
bool solveSudoku(int board[N][N]) {
    int row, col;
    
    // 如果没有空格，说明数独已解决
    if (!findEmpty(board, &row, &col)) {
        return true;
    }
    
    // 尝试填入1-9
    for (int num = 1; num <= 9; num++) {
        // 检查是否可以安全放置数字
        if (isSafe(board, row, col, num)) {
            // 尝试放置数字
            board[row][col] = num;
            
            // 递归解决剩余部分
            if (solveSudoku(board)) {
                return true;
            }
            
            // 如果当前数字不能解决问题，回溯
            board[row][col] = 0;
        }
    }
    
    // 尝试所有数字都失败，触发回溯
    return false;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Sudoku Solver?**

Sudoku Solver operates in O(9^m) time and O(1) space.

**Q: What is the fastest way for beginners to master Sudoku Solver?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Sudoku Solver over alternatives?**

Solve 9×9 Sudoku boards in milliseconds using row, column, and 3×3 box constraint tracking. Inside Backtracking workflows, reach for Sudoku Solver whenever you see 数独求解器, Sudoku Solver, solveSudoku requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Sudoku Solver?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Sudoku Solver actually used in real-world software engineering?**

As a core building block of Backtracking, Sudoku Solver powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Sudoku Solver?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Backtracking, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
