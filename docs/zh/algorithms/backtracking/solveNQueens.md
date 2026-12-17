# N 皇后问题 (N-Queens)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

N 皇后问题（N-Queens），逐行放置皇后并用列/主副对角线三个集合 O(1) 判冲突，展示回溯剪枝威力的传世经典。它的典型时间复杂度为 O(n!)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(n!)` | `O(n)` | `O(n!)` |

## 先看一个棋盘难题

国际象棋里威力最猛的棋子就是「皇后」。她站在棋盘的某个格子里，整条横行、整条竖列、还有左右两条斜着的对角线，全都在她的攻击射程内。

现在鱼皮拿到一块 `N × N` 的棋盘和 `N` 个皇后，想把她们全部摆上棋盘，条件是任意两个皇后都不能互相攻击到对方。怎么找出所有安全的摆法？这就是赫赫有名的「N 皇后问题」。

## 为什么不能暴力选格子

拿最经典的 8 皇后（`8 × 8` 棋盘）来说，64 个格子里随便挑 8 个放皇后，组合数高达 44 亿种！就算写程序暴力枚举完再逐个检查有没有冲突，电脑风扇转冒烟都算不完。

回溯算法配上精准的「剪枝」，正是用来把这 44 亿种废方案砍掉 99.99% 的大杀器。

## 按行落子加三条快检线

第一步先做减法。既然同一行绝对不能放两个皇后，而我们要在 `N` 行里摆 `N` 个皇后，那每一行必然**有且仅有 1 个皇后**！

所以我们干脆按行推进，第 0 行放 1 个，第 1 行放 1 个，一路往下填到第 `N - 1` 行。这样一来，压根不用再操心「同行冲突」了。

第二步解决「怎么快速判断冲突」。如果在放每一个皇后时，都回头遍历上面所有格子去检查有没有撞车，太慢了。其实只要提前准备 3 个小集合（或者布尔数组），就能在 `O(1)` 时间瞬间查出安不安全。

1. `cols` 记录哪些竖列已经被占了，只要检查 `col` 在不在集合里就行。
2. `diag1` 记录「主对角线」（从左上斜到右下）。仔细观察棋盘坐标你会发现一个神奇规律，同一条主对角线上的所有格子，**行号减去列号 `row - col` 的差值永远相等**！比如 `(0, 1)`、`(1, 2)`、`(2, 3)`，差值全是 `-1`。
3. `diag2` 记录「副对角线」（从右上斜到左下）。同一条副对角线上的所有格子，**行号加上列号 `row + col` 的和永远相等**！比如 `(0, 2)`、`(1, 1)`、`(2, 0)`，和全是 `2`。

站在第 `row` 行遍历每一列 `col`，只要这 3 个集合里有任何一个被占过，立刻剪枝跳过。如果全都畅通，就放上皇后、把三个标记登记进集合、递归去摆第 `row + 1` 行。退回来时把皇后拿走，顺手把三个集合里的对应记录删除。

## 手算一遍 4 皇后

拿最小的非平凡棋盘 `4 × 4` 走一遍，看看第一个解怎么出来。

1. 第 0 行先试第 0 列 `(0, 0)`。接着看第 1 行，列 0 和对角线 `(1, 1)` 都被封了，只能试 `(1, 2)` 或 `(1, 3)`。
2. 试放 `(1, 2)`，结果第 2 行的 4 个格子全被攻击覆盖，彻底死胡同！回退改试 `(1, 3)`，第 2 行只能放 `(2, 1)`，结果第 3 行又全被封死。这说明第 0 行放 `(0, 0)` 根本无解，全部撤销！
3. 第 0 行改放第 1 列 `(0, 1)`。
4. 第 1 行避开列 1 和相邻斜线，唯一安全的格子是 `(1, 3)`，放上去。
5. 第 2 行检查一遍，只有 `(2, 0)` 安全，放上去。
6. 第 3 行检查一遍，`(3, 2)` 完美避开前面 3 位皇后！4 行全部摆满，成功找到第一份解 `[(0,1), (1,3), (2,0), (3,2)]`！

```text
.  Q  .  .
.  .  .  Q
Q  .  .  .
.  .  Q  .
```

**原本 `4 × 4` 选 4 个格子有 1820 种盲目组合，靠按行回溯加对角线剪枝，只试探了十几步就把合法解抓了出来。**

## 什么时候该用它

N 皇后（LC 51、LC 52）是检验一个人有没有真正吃透回溯与约束剪枝的试金石。在工程里，考场排班互斥、服务器容灾机架分散部署这类「多维度不能冲突」的资源分配问题，底层思想都跟 N 皇后一脉相承。

## 写代码容易踩的坑

第一个坑是把两条对角线的数学特征记反，或者用普通数组代替集合时忘了 `row - col` 会出现负数（比如 `0 - 3 = -3`），直接当下标会越界！如果用数组存储，记得统一加上偏移量 `n - 1`，写成 `row - col + n - 1`。

第二个坑是撤销选择时粗心大意，拿走了棋盘上的 `'Q'`，却忘记删除 `cols`、`diag1`、`diag2` 中的某一个标记，导致后面的合法摆法全被冤枉拦在门外。

第三个坑是每行落子后生成字符串棋盘时，直接存入了仍在修改的二维字符数组引用，忘了把每一行拼成新的字符串快照。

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
