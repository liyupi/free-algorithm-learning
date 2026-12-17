# #51 N 皇后 (N-Queens)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/51-n-queens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/51-n-queens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/n-queens/](https://leetcode.cn/problems/n-queens/)

N 皇后通过逐行放子消除同行冲突，再借助列数组和两条对角线数组在 O(1) 时间内排查攻击，将搜索压到 O(n!) 时间和 O(n) 辅助空间，是约束型回溯的经典代表题。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | backtracking | `O(n!)` | `O(n)` |

## 题目核心要求

给你一块 n × n 的方形棋盘，要求放进去 n 枚皇后棋子，任意两枚都不能处在同一行、同一列或者同一条斜线上。请找出并输出所有合规的摆法。

## 先把同行冲突消灭掉

可以这样想象，鱼皮给「鱼厂」办公室排一张 $n \times n$ 的工位表，要把 $n$ 位特别爱聊天的同事塞进去。只要两个人坐在同一排、同一列或者斜着对上了眼，立马就聊停不下来。

要是从 $n^2$ 个格子里瞎选 $n$ 个位置，组合数会直接炸掉，而且绝大多数方案连「一排最多坐一个人」都没做到。

所以第一步先做个硬规矩，**每一行恰好只放 1 枚皇后**。这样一来，搜索树瞬间缩成 $n$ 层，走进第 `row` 行时，我们只需要在 `0` 到 `n - 1` 这 $n$ 列里挑一个安全格子就行。

## 三张签到表一秒查冲突

挑格子时最影响速度的一步，是怎么判断 `(row, col)` 会不会撞上已经放好的皇后。要是每次落子都沿着上方、左上、右上挨格扫描，单次检查就要花 $O(n)$ 时间。

其实棋盘坐标藏着一条特别好用的数学规律。同一列格子的 `col` 完全一样，同一条从左上到右下的主对角线里 `row - col` 的差值固定不变，同一条从右上到左下的副对角线里 `row + col` 的和值固定不变。

有了这三个规律，我们只需要准备三个布尔数组 `cols`、`diagMain` 和 `diagAnti` 当「签到表」，就能在 $O(1)$ 时间内查清有没有冲突。

注意 `row - col` 可能是负数，当数组下标会报错，所以我们统一给它加上偏移量 `n`，让它稳稳落在正数区间里。

## 放子、递归、撤销现场

每当我们在第 `row` 行挑中一个三张表都没被占用的列 `col`，就把三个对应位置标成 `true`，把列号记进 `queens[row]`，然后放心地去安排第 `row + 1` 行。

等 `row` 顺利走到 `n`，说明所有行都安排妥当了，按 `queens` 数组拼出棋盘图案存进答案列表就行。

要是这一行无路可走，或者下一层全部试完退回来了，千万别忘把刚才打上的三个占用标记清空，恢复现场再去试下一列。

## 手算推演示例

我们拿最小的有解棋盘 `n = 4` 来走一遍完整的试错和回退。递归从第 `0` 行出发，先试着把第 1 枚皇后放在 `(0, 0)`，顺手标出第 `0` 列、主对角线 `0 - 0 + 4 = 4` 和副对角线 `0 + 0 = 0`。

进入第 `1` 行后，列 `0` 同列冲突，列 `1` 主对角线冲突，所以皇后只能落在 `(1, 2)`。接着走进第 `2` 行，结果 4 个列挨个撞墙，列 `0` 撞同列、列 `1` 撞副对角线、列 `2` 撞同列、列 `3` 撞主对角线，整行竟然无处落脚。

程序立刻回退到第 `1` 行改放 `(1, 3)`，接着第 `2` 行放 `(2, 1)`，结果第 `3` 行又全线冲突。于是彻底退回第 `0` 行，把 `(0, 0)` 的标记全清干净。

接下来第 `0` 行改试 `(0, 1)`。走进第 `1` 行，前 3 列全被 `(0, 1)` 封死，唯一安全的格子是 `(1, 3)`。

来到第 `2` 行，`(2, 0)` 的列和两条斜线全空闲，稳稳落子。最后到第 `3` 行，`(3, 2)` 完美避开前面三枚皇后，`row` 到达 `4`，我们拿到第 1 套完整摆法 `[".Q..", "...Q", "Q...", "..Q."]`。

程序继续往后试探第 `0` 行剩下的列。把第一枚放在 `(0, 2)` 时，沿对称路径依次摆出 `(1, 0)`、`(2, 3)`、`(3, 1)`，收获第 2 套摆法 `["..Q.", "Q...", "...Q", ".Q.."]`。最后试 `(0, 3)` 无解，整趟搜索收工，返回这两套棋盘。

**复杂度分析**: `O(n!)` / `O(n)` — 第 1 行最多选 n 列，第 2 行因为列不能重复最多剩 n - 1 列，依此类推，再加上两条斜线的大量剪枝，总探索状态数上界为 O(n!)。不算输出棋盘字符串本身，列数组、两条对角线数组、queens 数组以及递归栈都只占 O(n) 辅助空间。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def solve_n_queens(n: int) -> list[list[str]]:
    result: list[list[str]] = []
    queens = [-1] * n
    cols = [False] * n
    diag_main = [False] * (2 * n)
    diag_anti = [False] * (2 * n)

    def backtrack(row: int) -> None:
        if row == n:
            board = ["." * c + "Q" + "." * (n - c - 1) for c in queens]
            result.append(board)
            return
        for col in range(n):
            main_id = row - col + n
            anti_id = row + col
            if cols[col] or diag_main[main_id] or diag_anti[anti_id]:
                continue
            queens[row] = col
            cols[col] = diag_main[main_id] = diag_anti[anti_id] = True
            backtrack(row + 1)
            cols[col] = diag_main[main_id] = diag_anti[anti_id] = False

    backtrack(0)
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function solveNQueens(n) {
  const result = [];
  const queens = new Array(n).fill(-1);
  const cols = new Array(n).fill(false);
  const diagMain = new Array(2 * n).fill(false);
  const diagAnti = new Array(2 * n).fill(false);

  function buildBoard() {
    return queens.map((col) => ".".repeat(col) + "Q" + ".".repeat(n - col - 1));
  }

  function backtrack(row) {
    if (row === n) {
      result.push(buildBoard());
      return;
    }
    for (let col = 0; col < n; col++) {
      const mainId = row - col + n;
      const antiId = row + col;
      if (cols[col] || diagMain[mainId] || diagAnti[antiId]) continue;

      queens[row] = col;
      cols[col] = diagMain[mainId] = diagAnti[antiId] = true;
      backtrack(row + 1);
      cols[col] = diagMain[mainId] = diagAnti[antiId] = false;
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function solveNQueens(n: number): string[][] {
  const result: string[][] = [];
  const queens: number[] = new Array(n).fill(-1);
  const cols: boolean[] = new Array(n).fill(false);
  const diagMain: boolean[] = new Array(2 * n).fill(false);
  const diagAnti: boolean[] = new Array(2 * n).fill(false);

  function buildBoard(): string[] {
    return queens.map((col) => ".".repeat(col) + "Q" + ".".repeat(n - col - 1));
  }

  function backtrack(row: number): void {
    if (row === n) {
      result.push(buildBoard());
      return;
    }
    for (let col = 0; col < n; col++) {
      const mainId = row - col + n;
      const antiId = row + col;
      if (cols[col] || diagMain[mainId] || diagAnti[antiId]) continue;

      queens[row] = col;
      cols[col] = diagMain[mainId] = diagAnti[antiId] = true;
      backtrack(row + 1);
      cols[col] = diagMain[mainId] = diagAnti[antiId] = false;
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> result = new ArrayList<>();
        int[] queens = new int[n];
        boolean[] cols = new boolean[n];
        boolean[] diagMain = new boolean[2 * n];
        boolean[] diagAnti = new boolean[2 * n];
        backtrack(0, n, queens, cols, diagMain, diagAnti, result);
        return result;
    }

    private void backtrack(
        int row,
        int n,
        int[] queens,
        boolean[] cols,
        boolean[] diagMain,
        boolean[] diagAnti,
        List<List<String>> result
    ) {
        if (row == n) {
            List<String> board = new ArrayList<>(n);
            for (int r = 0; r < n; r++) {
                char[] line = new char[n];
                Arrays.fill(line, '.');
                line[queens[r]] = 'Q';
                board.add(new String(line));
            }
            result.add(board);
            return;
        }
        for (int col = 0; col < n; col++) {
            int mainId = row - col + n;
            int antiId = row + col;
            if (cols[col] || diagMain[mainId] || diagAnti[antiId]) continue;

            queens[row] = col;
            cols[col] = diagMain[mainId] = diagAnti[antiId] = true;
            backtrack(row + 1, n, queens, cols, diagMain, diagAnti, result);
            cols[col] = diagMain[mainId] = diagAnti[antiId] = false;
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
using namespace std;

class Solution {
public:
    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> result;
        vector<int> queens(n, -1);
        vector<bool> cols(n, false);
        vector<bool> diagMain(2 * n, false);
        vector<bool> diagAnti(2 * n, false);
        backtrack(0, n, queens, cols, diagMain, diagAnti, result);
        return result;
    }

private:
    void backtrack(
        int row,
        int n,
        vector<int>& queens,
        vector<bool>& cols,
        vector<bool>& diagMain,
        vector<bool>& diagAnti,
        vector<vector<string>>& result
    ) {
        if (row == n) {
            vector<string> board;
            board.reserve(n);
            for (int r = 0; r < n; ++r) {
                string line(n, '.');
                line[queens[r]] = 'Q';
                board.push_back(line);
            }
            result.push_back(board);
            return;
        }
        for (int col = 0; col < n; ++col) {
            int mainId = row - col + n;
            int antiId = row + col;
            if (cols[col] || diagMain[mainId] || diagAnti[antiId]) continue;

            queens[row] = col;
            cols[col] = diagMain[mainId] = diagAnti[antiId] = true;
            backtrack(row + 1, n, queens, cols, diagMain, diagAnti, result);
            cols[col] = diagMain[mainId] = diagAnti[antiId] = false;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func solveNQueens(n int) [][]string {
	var result [][]string
	queens := make([]int, n)
	cols := make([]bool, n)
	diagMain := make([]bool, 2*n)
	diagAnti := make([]bool, 2*n)

	var backtrack func(row int)
	backtrack = func(row int) {
		if row == n {
			board := make([]string, n)
			for r := 0; r < n; r++ {
				line := make([]byte, n)
				for c := 0; c < n; c++ {
					line[c] = '.'
				}
				line[queens[r]] = 'Q'
				board[r] = string(line)
			}
			result = append(result, board)
			return
		}
		for col := 0; col < n; col++ {
			mainId := row - col + n
			antiId := row + col
			if cols[col] || diagMain[mainId] || diagAnti[antiId] {
				continue
			}
			queens[row] = col
			cols[col], diagMain[mainId], diagAnti[antiId] = true, true, true
			backtrack(row + 1)
			cols[col], diagMain[mainId], diagAnti[antiId] = false, false, false
		}
	}

	backtrack(0)
	return result
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么主对角线可以用 `row - col + n` 来唯一标识？**

沿着左上到右下每往斜下方走 1 格，行号 `row` 和列号 `col` 都会同时加 1，一减正好抵消，所以 `row - col` 始终不变。在 `n × n` 棋盘里，这个差值落在 `-(n - 1)` 到 `n - 1` 之间，统一加上偏移量 `n` 就会映射到 `1` 到 `2n - 1`，拿来当长度为 `2n` 的布尔数组下标刚刚好。

**Q: 面试官追问怎么进一步压空间和提速，该怎么答？**

如果 `n` 不超过 32，可以用三个整数的二进制位掩码直接替换三个布尔数组。每次往下一行递归时，把主对角线掩码右移一位、副对角线掩码左移一位，再用位运算提取所有空闲列，既省内存又能大幅提升运行速度。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
