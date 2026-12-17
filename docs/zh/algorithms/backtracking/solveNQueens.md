# N 皇后问题 (N-Queens)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

N 皇后问题（N-Queens）是逐行放置皇后并用列/主副对角线三个集合 O(1) 判冲突，展示回溯剪枝威力的传世经典。时间复杂度为 O(n!)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(n!)` | `O(n)` | `O(n!)` |

## 一句话建立直觉

**N 皇后问题** 属于「回溯算法」核心板块。用最通俗的大白话来理解，逐行放置皇后并用列/主副对角线三个集合 O(1) 判冲突，展示回溯剪枝威力的传世经典。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **N 皇后问题**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n!)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「N 皇后问题、N-Queens、solveNQueens、八皇后」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **N 皇后问题** 来打破性能瓶颈。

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

## 常见问题 (FAQ)

**Q: N 皇后问题 的时间和空间复杂度分别是多少？**

N 皇后问题 的核心时间复杂度为 O(n!)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 N 皇后问题？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 N 皇后问题？**

逐行放置皇后并用列/主副对角线三个集合 O(1) 判冲突，展示回溯剪枝威力的传世经典。在回溯算法相关的刷题或工程研发中，当你遇到与 N 皇后问题、N-Queens、solveNQueens 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，N 皇后问题 往往是兼顾代码可读性与执行效率的优选方案。

**Q: N 皇后问题 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: N 皇后问题 在真实后端或前端软件工程中有哪些应用？**

作为回溯算法中的基础构建模块，N 皇后问题 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 N 皇后问题 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「回溯算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
