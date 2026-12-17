# 数独求解器 (Sudoku Solver)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

数独求解器（Sudoku Solver）是用行/列/3×3 宫格约束矩阵与回溯递归毫秒级解开高难度 9×9 数独。时间复杂度为 O(9^m)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(9^m)` | `O(1)` | `O(9^m)` |

## 一句话建立直觉

**数独求解器**属于「回溯算法」核心板块。用最通俗的话来说：用行/列/3×3 宫格约束矩阵与回溯递归毫秒级解开高难度 9×9 数独。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **数独求解器** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(9^m)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「数独求解器、Sudoku Solver、solveSudoku、解数独」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **数独求解器** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 数独求解器 的时间和空间复杂度分别是多少？**

数独求解器 的核心时间复杂度为 O(9^m)，空间复杂度为 O(1)。

**Q: 零基础怎么最快掌握 数独求解器？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 数独求解器？**

用行/列/3×3 宫格约束矩阵与回溯递归毫秒级解开高难度 9×9 数独。 遇到 数独求解器、Sudoku Solver、solveSudoku 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 数独求解器 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
