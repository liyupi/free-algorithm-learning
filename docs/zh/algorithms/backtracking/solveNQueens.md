# N 皇后问题 (N-Queens)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

N 皇后问题（N-Queens）是逐行放置皇后并用列/主副对角线三个集合 O(1) 判冲突，展示回溯剪枝威力的传世经典。时间复杂度为 O(n!)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(n!)` | `O(n)` | `O(n!)` |

## 一句话建立直觉

**N 皇后问题**属于「回溯算法」核心板块。用最通俗的话来说：逐行放置皇后并用列/主副对角线三个集合 O(1) 判冲突，展示回溯剪枝威力的传世经典。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **N 皇后问题** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n!)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「N 皇后问题、N-Queens、solveNQueens、八皇后」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **N 皇后问题** 能否把瓶颈降维打击。

## 多语言参考实现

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
 * 解决N皇后问题并生成可视化步骤
 * @param {number} n - 棋盘大小和皇后数量
 * @return {Object} - 包含步骤和求解状态的对象
 */
function solveNQueens(n) {
  // 创建棋盘 (0表示空位，1表示皇后，2表示被攻击的位置)
  const board = Array(n).fill().map(() => Array(n).fill(0));
  const steps = [];
  let solved = false;
  let solutions = 0;
  
  // 记录初始状态
  steps.push({
    board: copyBoard(board),
    description: `开始解决${n}皇后问题，使用回溯法尝试在每一行放置皇后。`,
    type: "initialization"
  });
  
  // 回溯函数 - 按行放置皇后
  function backtrack(row) {
    // 如果已经放置了N个皇后，说明找到了解决方案
    if (row === n) {
      steps.push({
        board: copyBoard(board),
        description: `找到第${++solutions}个解决方案！所有${n}个皇后都已放置且互不攻击。`,
        type: "solution"
      });
      solved = true;
      return true;
    }
    
    // 尝试在当前行的每一列放置皇后
    for (let col = 0; col < n; col++) {
      // 检查是否可以放置皇后
      const valid = isValid(board, row, col);
      
      // 标记攻击范围
      const markedBoard = valid ? markAttackedPositions(board, row, col) : copyBoard(board);
      
      // 记录尝试步骤
      steps.push({
        board: markedBoard,
        row,
        col,
        isValid: valid,
        description: `尝试在第${row + 1}行第${col + 1}列放置皇后，${valid ? "位置有效" : "位置无效"}。`,
        type: "trying"
      });
      
      if (valid) {
        // 放置皇后
        board[row][col] = 1;
        
        // 记录放置步骤
        steps.push({
          board: markAttackedPositions(board, row, col),
          row,
          col,
          description: `在第${row + 1}行第${col + 1}列放置皇后。`,
          type: "placing"
        });
        
        // 递归处理下一行
        if (backtrack(row + 1)) {
          return true;
        }
        
        // 如果无法解决，回溯
        board[row][col] = 0;
        
        // 记录回溯步骤
        steps.push({
          board: copyBoard(board),
          row,
          col,
          description: `放置皇后在第${row + 1}行第${col + 1}列后无法解决，回溯。`,
          type: "backtracking"
        });
      }
    }
    
    // 当前行所有列都尝试过，无解
    return false;
  }
  
  // 从第0行开始回溯
  backtrack(0);
  
  return solutions;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of N-Queens
/**
 * 解决N皇后问题并生成可视化步骤
 * @param {number} n - 棋盘大小和皇后数量
 * @return {Object} - 包含步骤和求解状态的对象
 */
function solveNQueens(n) {
  // 创建棋盘 (0表示空位，1表示皇后，2表示被攻击的位置)
  const board = Array(n).fill().map(() => Array(n).fill(0));
  const steps = [];
  let solved = false;
  let solutions = 0;
  
  // 记录初始状态
  steps.push({
    board: copyBoard(board),
    description: `开始解决${n}皇后问题，使用回溯法尝试在每一行放置皇后。`,
    type: "initialization"
  });
  
  // 回溯函数 - 按行放置皇后
  function backtrack(row) {
    // 如果已经放置了N个皇后，说明找到了解决方案
    if (row === n) {
      steps.push({
        board: copyBoard(board),
        description: `找到第${++solutions}个解决方案！所有${n}个皇后都已放置且互不攻击。`,
        type: "solution"
      });
      solved = true;
      return true;
    }
    
    // 尝试在当前行的每一列放置皇后
    for (let col = 0; col < n; col++) {
      // 检查是否可以放置皇后
      const valid = isValid(board, row, col);
      
      // 标记攻击范围
      const markedBoard = valid ? markAttackedPositions(board, row, col) : copyBoard(board);
      
      // 记录尝试步骤
      steps.push({
        board: markedBoard,
        row,
        col,
        isValid: valid,
        description: `尝试在第${row + 1}行第${col + 1}列放置皇后，${valid ? "位置有效" : "位置无效"}。`,
        type: "trying"
      });
      
      if (valid) {
        // 放置皇后
        board[row][col] = 1;
        
        // 记录放置步骤
        steps.push({
          board: markAttackedPositions(board, row, col),
          row,
          col,
          description: `在第${row + 1}行第${col + 1}列放置皇后。`,
          type: "placing"
        });
        
        // 递归处理下一行
        if (backtrack(row + 1)) {
          return true;
        }
        
        // 如果无法解决，回溯
        board[row][col] = 0;
        
        // 记录回溯步骤
        steps.push({
          board: copyBoard(board),
          row,
          col,
          description: `放置皇后在第${row + 1}行第${col + 1}列后无法解决，回溯。`,
          type: "backtracking"
        });
      }
    }
    
    // 当前行所有列都尝试过，无解
    return false;
  }
  
  // 从第0行开始回溯
  backtrack(0);
  
  return solutions;
}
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

## 常见问题 (FAQ)

**Q: N 皇后问题 的时间和空间复杂度分别是多少？**

N 皇后问题 的核心时间复杂度为 O(n!)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 N 皇后问题？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 N 皇后问题？**

逐行放置皇后并用列/主副对角线三个集合 O(1) 判冲突，展示回溯剪枝威力的传世经典。 遇到 N 皇后问题、N-Queens、solveNQueens 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: N 皇后问题 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
