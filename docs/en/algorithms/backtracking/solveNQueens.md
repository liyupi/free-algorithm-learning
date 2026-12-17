# N-Queens (N 皇后问题)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

N-Queens — Place queens row-by-row with O(1) column and diagonal conflict sets — the iconic backtracking puzzle. It runs in O(n!) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(n!)` | `O(n)` | `O(n!)` |

## Start with a Chessboard Challenge

In chess, a queen attacks every square in her row, column, and both diagonals. The **N-Queens** puzzle asks you to place `N` queens on an `N x N` board so that no two queens can attack each other, and list every valid layout.

## Why Brute Force Collapses Immediately

For a standard `8 x 8` chessboard, choosing any 8 out of 64 squares gives over **4.4 billion** combinations. Checking them blindly is hopeless. Backtracking with instant conflict pruning cuts that search space down to a tiny fraction.

## Place Row by Row with Three O(1) Checks

Because two queens can never share a row, every single row must hold **exactly one queen**. Placing queens one row at a time from row `0` to `N - 1` automatically eliminates row conflicts.

Instead of rescanning the entire board to check attacks, maintain three hash sets (or boolean arrays) for instant `O(1)` validation:

1. `cols`: tracks occupied columns (`col`).
2. `diag1`: tracks main diagonals (top-left to bottom-right), where every cell shares the exact same difference `row - col`.
3. `diag2`: tracks anti-diagonals (top-right to bottom-left), where every cell shares the exact same sum `row + col`.

At row `row`, try each column `col`. If any of the three sets already contains the key, prune immediately. Otherwise place the queen, insert all three keys, recurse to `row + 1`, and remove both the queen and all three keys on backtrack.

## Hand Trace on a `4 x 4` Board

1. Trying `(0, 0)` in row 0 forces row 1 into `(1, 2)` (row 2 has zero safe squares) or `(1, 3)` -> `(2, 1)` (row 3 has zero safe squares). Both die early, so backtrack out of `(0, 0)`.
2. Try `(0, 1)` in row 0.
3. Row 1 has only one safe spot: `(1, 3)`.
4. Row 2 has only one safe spot: `(2, 0)`.
5. Row 3 lands cleanly on `(3, 2)`. All four queens are placed safely!

```text
.  Q  .  .
.  .  .  Q
Q  .  .  .
.  .  Q  .
```

Because each row eliminates at least one column, worst-case time stays bounded by `O(N!)` with `O(N)` extra space.

## When to Reach for It

N-Queens (LeetCode 51 and 52) is the flagship benchmark for constraint-satisfaction backtracking, and the same multi-axis conflict checking applies to exam scheduling and anti-affinity server placement.

## Common Coding Pitfalls

When replacing hash sets with boolean arrays, remember `row - col` can be negative, so shift it to `row - col + N - 1`. Always clear all three constraint sets symmetrically on backtrack, and snapshot each row into a string when recording a solution.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def solve_n_queens(n):
    """
    N皇后问题求解函数
    
    Args:
        n: 棋盘大小和皇后数量
    
    Returns:
        所有可能的解决方案，每个解决方案是一个字符串列表
    """
    solutions = []
    board = [['.' for _ in range(n)] for _ in range(n)]
    
    def is_valid(board, row, col):
        """检查在指定位置放置皇后是否有效"""
        # 检查列
        for i in range(row):
            if board[i][col] == 'Q':
                return False
        
        # 检查左上对角线
        i, j = row - 1, col - 1
        while i >= 0 and j >= 0:
            if board[i][j] == 'Q':
                return False
            i -= 1
            j -= 1
        
        # 检查右上对角线
        i, j = row - 1, col + 1
        while i >= 0 and j < n:
            if board[i][j] == 'Q':
                return False
            i -= 1
            j += 1
        
        return True
    
    def backtrack(row):
        """回溯函数 - 逐行放置皇后"""
        # 如果已经放置了n个皇后，记录解决方案
        if row == n:
            solution = [''.join(row) for row in board]
            solutions.append(solution)
            return
        
        # 尝试在当前行的每个位置放置皇后
        for col in range(n):
            if is_valid(board, row, col):
                # 放置皇后
                board[row][col] = 'Q'
                
                # 递归处理下一行
                backtrack(row + 1)
                
                # 回溯，撤销选择
                board[row][col] = '.'
    
    # 从第0行开始回溯
    backtrack(0)
    
    return solutions
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * N 皇后回溯求解（返回所有合法棋盘方案）
 * @param {number} n - 棋盘大小
 * @return {string[][]}
 */
function solveNQueens(n) {
  const solutions = [];
  const cols = new Set();
  const diag1 = new Set(); // row - col
  const diag2 = new Set(); // row + col
  const board = Array.from({ length: n }, () => Array(n).fill("."));

  function backtrack(row) {
    if (row === n) {
      solutions.push(board.map((r) => r.join("")));
      return;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;
      board[row][col] = "Q";
      cols.add(col);
      diag1.add(row - col);
      diag2.add(row + col);
      backtrack(row + 1);
      board[row][col] = ".";
      cols.delete(col);
      diag1.delete(row - col);
      diag2.delete(row + col);
    }
  }

  backtrack(0);
  return solutions;
}

const sols = solveNQueens(4);
console.log("4 皇后解数量:", sols.length);
console.log("解 1:", JSON.stringify(sols[0]));
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of N-Queens
/**
 * N 皇后回溯求解（返回所有合法棋盘方案）
 * @param {number} n - 棋盘大小
 * @return {string[][]}
 */
function solveNQueens(n) {
  const solutions = [];
  const cols = new Set();
  const diag1 = new Set(); // row - col
  const diag2 = new Set(); // row + col
  const board = Array.from({ length: n }, () => Array(n).fill("."));

  function backtrack(row) {
    if (row === n) {
      solutions.push(board.map((r) => r.join("")));
      return;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;
      board[row][col] = "Q";
      cols.add(col);
      diag1.add(row - col);
      diag2.add(row + col);
      backtrack(row + 1);
      board[row][col] = ".";
      cols.delete(col);
      diag1.delete(row - col);
      diag2.delete(row + col);
    }
  }

  backtrack(0);
  return solutions;
}

const sols = solveNQueens(4);
console.log("4 皇后解数量:", sols.length);
console.log("解 1:", JSON.stringify(sols[0]));
```

</details>

<details>
<summary><b>Java</b></summary>

```java
/**
 * N皇后问题求解
 */
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class NQueens {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> result = new ArrayList<>();
        char[][] board = new char[n][n];
        
        // 初始化棋盘
        for (int i = 0; i < n; i++) {
            Arrays.fill(board[i], '.');
        }
        
        backtrack(board, 0, result);
        return result;
    }
    
    // 回溯函数 - 逐行放置皇后
    private void backtrack(char[][] board, int row, List<List<String>> result) {
        int n = board.length;
        
        // 如果已经放置了n个皇后，将当前解加入结果
        if (row == n) {
            List<String> solution = new ArrayList<>();
            for (char[] rowArray : board) {
                solution.add(new String(rowArray));
            }
            result.add(solution);
            return;
        }
        
        // 尝试在当前行的每个位置放置皇后
        for (int col = 0; col < n; col++) {
            if (isValid(board, row, col)) {
                // 放置皇后
                board[row][col] = 'Q';
                
                // 递归处理下一行
                backtrack(board, row + 1, result);
                
                // 回溯，撤销选择
                board[row][col] = '.';
            }
        }
    }
    
    // 检查在指定位置放置皇后是否有效
    private boolean isValid(char[][] board, int row, int col) {
        int n = board.length;
        
        // 检查列
        for (int i = 0; i < row; i++) {
            if (board[i][col] == 'Q') {
                return false;
            }
        }
        
        // 检查左上对角线
        for (int i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
            if (board[i][j] == 'Q') {
                return false;
            }
        }
        
        // 检查右上对角线
        for (int i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
            if (board[i][j] == 'Q') {
                return false;
            }
        }
        
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <string>
#include <iostream>
using namespace std;

class NQueens {
public:
    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> result;
        vector<string> board(n, string(n, '.'));
        
        backtrack(board, 0, result);
        return result;
    }
    
private:
    // 回溯函数 - 逐行放置皇后
    void backtrack(vector<string>& board, int row, vector<vector<string>>& result) {
        int n = board.size();
        
        // 如果已经放置了n个皇后，将当前解加入结果
        if (row == n) {
            result.push_back(board);
            return;
        }
        
        // 尝试在当前行的每个位置放置皇后
        for (int col = 0; col < n; col++) {
            if (isValid(board, row, col)) {
                // 放置皇后
                board[row][col] = 'Q';
                
                // 递归处理下一行
                backtrack(board, row + 1, result);
                
                // 回溯，撤销选择
                board[row][col] = '.';
            }
        }
    }
    
    // 检查在指定位置放置皇后是否有效
    bool isValid(const vector<string>& board, int row, int col) {
        int n = board.size();
        
        // 检查列
        for (int i = 0; i < row; i++) {
            if (board[i][col] == 'Q') {
                return false;
            }
        }
        
        // 检查左上对角线
        for (int i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
            if (board[i][j] == 'Q') {
                return false;
            }
        }
        
        // 检查右上对角线
        for (int i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
            if (board[i][j] == 'Q') {
                return false;
            }
        }
        
        return true;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "fmt"
    "strings"
)

// solveNQueens 解决N皇后问题
func solveNQueens(n int) [][]string {
    var result [][]string
    board := make([][]byte, n)
    
    // 初始化棋盘
    for i := 0; i < n; i++ {
        board[i] = make([]byte, n)
        for j := 0; j < n; j++ {
            board[i][j] = '.'
        }
    }
    
    // 回溯函数 - 逐行放置皇后
    var backtrack func(row int)
    backtrack = func(row int) {
        // 如果已经放置了n个皇后，将当前解加入结果
        if row == n {
            var solution []string
            for i := 0; i < n; i++ {
                solution = append(solution, string(board[i]))
            }
            result = append(result, solution)
            return
        }
        
        // 尝试在当前行的每个位置放置皇后
        for col := 0; col < n; col++ {
            if isValid(board, row, col, n) {
                // 放置皇后
                board[row][col] = 'Q'
                
                // 递归处理下一行
                backtrack(row + 1)
                
                // 回溯，撤销选择
                board[row][col] = '.'
            }
        }
    }
    
    backtrack(0)
    return result
}

// isValid 检查在指定位置放置皇后是否有效
func isValid(board [][]byte, row, col, n int) bool {
    // 检查列
    for i := 0; i < row; i++ {
        if board[i][col] == 'Q' {
            return false
        }
    }
    
    // 检查左上对角线
    for i, j := row-1, col-1; i >= 0 && j >= 0; i, j = i-1, j-1 {
        if board[i][j] == 'Q' {
            return false
        }
    }
    
    // 检查右上对角线
    for i, j := row-1, col+1; i >= 0 && j < n; i, j = i-1, j+1 {
        if board[i][j] == 'Q' {
            return false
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

static void backtrack(int row, int n, int *cols, bool *usedCol, bool *diag1, bool *diag2, int *count) {
    if (row == n) {
        (*count)++;
        return;
    }
    for (int c = 0; c < n; c++) {
        int d1 = row - c + n - 1;
        int d2 = row + c;
        if (usedCol[c] || diag1[d1] || diag2[d2]) continue;
        cols[row] = c;
        usedCol[c] = diag1[d1] = diag2[d2] = true;
        backtrack(row + 1, n, cols, usedCol, diag1, diag2, count);
        usedCol[c] = diag1[d1] = diag2[d2] = false;
    }
}

int totalNQueens(int n) {
    int *cols = (int *)calloc(n, sizeof(int));
    bool *usedCol = (bool *)calloc(n, sizeof(bool));
    bool *diag1 = (bool *)calloc(2 * n, sizeof(bool));
    bool *diag2 = (bool *)calloc(2 * n, sizeof(bool));
    int count = 0;
    backtrack(0, n, cols, usedCol, diag1, diag2, &count);
    free(cols); free(usedCol); free(diag1); free(diag2);
    return count;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of N-Queens?**

N-Queens operates in O(n!) time and O(n) space.

**Q: What is the fastest way for beginners to master N-Queens?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose N-Queens over alternatives?**

Place queens row-by-row with O(1) column and diagonal conflict sets — the iconic backtracking puzzle. Inside Backtracking workflows, reach for N-Queens whenever you see N 皇后问题, N-Queens, solveNQueens requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with N-Queens?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is N-Queens actually used in real-world software engineering?**

As a core building block of Backtracking, N-Queens powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering N-Queens?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Backtracking, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
