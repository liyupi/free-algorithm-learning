# 数独求解器 (Sudoku Solver)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

数独求解器（Sudoku Solver），用行/列/3×3 宫格约束矩阵与回溯递归毫秒级解开高难度 9×9 数独。它的典型时间复杂度为 O(9^m)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(9^m)` | `O(1)` | `O(9^m)` |

## 高铁上的数独题

鱼皮坐高铁的时候无聊，在手机上点开一局号称「专家级」的 `9 × 9` 数独，填到一半卡在一个空格上死活推不出来，越看越头大。

数独的规矩大家都熟悉，要在空白格子里填入 `1` 到 `9` 的数字，确保同一行不能重复、同一列不能重复、每个 `3 × 3` 的粗线小九宫格里也不能重复。

其实只要把 N 皇后的回溯思路稍微升级一下，写个几十行代码，电脑只需要几毫秒就能把最难的数独秒解出来。

## 为什么硬算绝对算不完

一局难题数独表面上看只有 81 个格子，去掉已知数字往往还剩 50 个左右空格。如果每个空格都老老实实尝试 9 种数字、最后再整盘验收，组合数高达 `9^50`，就算调动全世界所有电脑一起算到宇宙终结都算不完。

好在数独的约束非常紧，绝大多数数字刚填进去一瞬间就会跟同行、同列或者同宫格撞车，马上就能剪掉。

## 三张约束表加回溯试错

想让程序像老手一样毫秒级判冲突，第一步是准备 3 组布尔记录表，分别记下哪些数字已经被用掉了。

1. `rowUsed[r][num]` 记录第 `r` 行是否已经出现过数字 `num`。
2. `colUsed[c][num]` 记录第 `c` 列是否已经出现过数字 `num`。
3. `boxUsed[box][num]` 记录第 `box` 个 `3 × 3` 小九宫格是否已经出现过数字 `num`。

很多新手会卡在「怎么把坐标 `(r, c)` 换算成小九宫格编号 `box`」这一步。其实公式特别好记，把行号和列号分别整除 3，算成大格子的坐标，再排成一维编号就行，也就是 `box = Math.floor(r / 3) * 3 + Math.floor(c / 3)`。这样 `9 × 9` 棋盘就稳稳对应了 `0` 到 `8` 号九宫格。

开工前，先遍历一遍初始棋盘，把所有题目已经给出来的数字全登记进这 3 张表，同时把所有空格坐标收集进一个列表 `empties`。

接着启动递归函数 `backtrack(idx)`，负责填第 `idx` 个空格。

如果 `idx` 刚好等于空格总数，说明整张盘面已经全部填完且合法，立刻返回 `true`！否则就给当前空格依次试填 `1` 到 `9`，只要三张表里全都显示未占用，就填进去、更新三张表、递归去填 `idx + 1`。一旦下层返回 `true`，立刻原样往上传 `true`，保住成果；如果 `1` 到 `9` 全试遍了都不行，就把格子擦回空白、把三张表的标记撤回，返回 `false` 通知上一个空格换别的数重试。

## 拿迷你数独试手

为了方便眼睛跟着走，我们拿一个缩小版 `4 × 4` 数独（每行、每列、每个 `2 × 2` 小宫格填 `1` 到 `4`）看核心两步。

```text
1  _  3  4
3  _  _  2
2  1  4  3
4  3  2  1
```

1. 第 1 个空格是 `(0, 1)`。它所在行已有 `1, 3, 4`，所以 `1, 3, 4` 全被 `rowUsed` 秒拒，唯一能填的是 `2`！填入 `2` 并更新三张表。
2. 第 2 个空格是 `(1, 1)`。它所在行已有 `3, 2`，所在列已有 `2, 1, 3`，`1, 2, 3` 全被拦住，稳稳填入 `4`！
3. 第 3 个空格是 `(1, 2)`，只剩 `1` 不冲突，填入 `1`！此时所有空格填满，递归一路返回 `true`，解数独完成。

遇到更复杂的盘面时，某一步可能同时有 2 个候选数字，程序会先沿着第一个数字一路推演；只要后面某个空格陷入无数字可填的死胡同，它就会自动层层撤回、换第二个数字重新出发，绝不遗漏正解。

## 常见应用场景

除了给益智游戏写自动提示和残局校验器，这套模型就是标准的「约束满足问题（CSP）」通用解法。高校自动排课表（老师、教室、班级三方不能撞时间）、算法面试里的 LC 37（解数独），用的都是完全一致的套路。

## 写代码容易踩的坑

头号深坑是**找到答案后忘记立刻终止回溯**。如果递归返回 `true` 时你不立刻跟着 `return true`，代码就会顺着往下执行撤销逻辑，把好不容易填好的满盘正确答案又原封不动擦回一片空白！

第二个坑是小九宫格编号写错，比如少乘了一个 3，或者在 JavaScript 里直接写 `r / 3` 忘记取整 `Math.floor(r / 3)`，拿到小数下标直接让查表全部失效。

第三个进阶优化点也很实用，如果遇到极端变态难度的数独，在挑下一个要填的空格时，不要死板地从左到右按顺序挑，而是每次优先挑「当前可选数字最少」的那个空格先填（叫做 MRV 启发式策略），往往能把搜索分支瞬间砍掉几十倍。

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

数独求解器 的核心时间复杂度为 O(9^m)，空间复杂度为 O(1)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 数独求解器？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 数独求解器？**

用行/列/3×3 宫格约束矩阵与回溯递归毫秒级解开高难度 9×9 数独。在回溯算法相关的刷题或工程研发中，当你遇到与 数独求解器、Sudoku Solver、solveSudoku 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，数独求解器 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 数独求解器 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 数独求解器 在真实后端或前端软件工程中有哪些应用？**

作为回溯算法中的基础构建模块，数独求解器 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 数独求解器 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「回溯算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
