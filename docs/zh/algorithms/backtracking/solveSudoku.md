# 数独求解器 (Sudoku Solver)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

数独求解器（Sudoku Solver）是用行/列/3×3 宫格约束矩阵与回溯递归毫秒级解开高难度 9×9 数独。时间复杂度为 O(9^m)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(9^m)` | `O(1)` | `O(9^m)` |

## 一句话建立直觉

**数独求解器** 属于「回溯算法」核心板块。用最通俗的大白话来理解，用行/列/3×3 宫格约束矩阵与回溯递归毫秒级解开高难度 9×9 数独。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **数独求解器**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(9^m)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「数独求解器、Sudoku Solver、solveSudoku、解数独」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **数独求解器** 来打破性能瓶颈。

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
