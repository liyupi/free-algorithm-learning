# #51 N 皇后 (N-Queens)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/51-n-queens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/51-n-queens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/n-queens/](https://leetcode.cn/problems/n-queens/)

N 皇后通过逐行回溯放置棋子，并利用列数组与两条对角线数组在 O(1) 时间内检验冲突，将暴力棋盘遍历压缩到 O(n!) 时间与 O(n) 辅助空间，是约束满足型回溯搜索的标杆问题。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | backtracking | `O(n!)` | `O(n)` |

## 题目核心要求

在一个 n × n 的方形棋盘上放置 n 枚皇后棋子，要求任意两枚皇后既不能处在同一行或同一列，也不能处在同一条左斜线或右斜线上，请你输出全部合法的棋盘摆放图。

如果我们在 n² 个格子里盲目挑选 n 个位置放置皇后，组合数量会膨胀到难以想象的规模，并且绝大多数方案甚至连基本的「同行不冲突」都无法满足。因此我们做的第一步核心降维，就是强行约定每一行恰好只放一枚皇后，这样搜索树就只剩下 n 层，每进入第 row 行时，我们只需要在 0 到 n - 1 这 n 个列号里挑选一个安全落点。

接下来真正决定代码速度与简洁度的地方，在于我们如何快速判断位置 (row, col) 是否受到上方已放置皇后的攻击。如果我们每次落子都要沿着棋盘向上、向左上、向右上逐格循环检查，单次验证就会消耗 O(n) 时间。我们可以观察棋盘坐标的数学规律来消除这层循环：处于同一列的格子拥有相同的 col 值；处于同一条主对角线（从左上到右下）的格子拥有相同的 row - col 差值；处于同一条副对角线（从右上到左下）的格子拥有相同的 row + col 和值。

利用这三个坐标不变量，我们只需要开三个布尔数组 cols、diagMain 和 diagAnti，就能在 O(1) 时间内完成冲突检验。由于 row - col 可能是负数，我们在把它当作数组下标时统一加上偏移量 n，使它安全落在正整数范围内。每当我们在第 row 行选中一个没有冲突的列 col，就把这三个数组对应位置标记为已占用，把列号记录到 queens[row] 中，再递归去安排第 row + 1 行。

当 row 顺利抵达 n 时，说明 0 到 n - 1 行全部成功落子，我们只需根据 queens 数组把每一行格式化成由点号和字母 Q 组成的字符串即可。如果当前行的所有列都存在冲突，或者下层递归全部返回之后，我们必须立刻撤销三个布尔数组上的占用标记，把棋盘恢复到尝试当前列之前的干净状态，再试探同一行的下一列。

## 手算推演示例

我们以最小的非平凡规模 n = 4 来跟踪一次关键回溯。递归从第 0 行开始，先尝试把第一枚皇后放在 (0, 0)，标记第 0 列、主对角线 0 - 0 + 4 = 4 和副对角线 0 + 0 = 0。进入第 1 行后，列 0 因为同列冲突被排除，列 1 因为主对角线同为 4 被排除，所以皇后落在 (1, 2)。接着进入第 2 行，我们依次测试 4 个列，结果列 0 与 (0, 0) 同列，列 1 与 (1, 2) 同副对角线，列 2 与 (1, 2) 同列，列 3 与 (1, 2) 同主对角线，整行竟然无处可放。程序退回第 1 行改放 (1, 3)，再到第 2 行放 (2, 1)，结果第 3 行同样全部冲突，于是彻底退回第 0 行并清空 (0, 0) 的全部标记。

接下来第 0 行改试第 1 列，把皇后放在 (0, 1)。进入第 1 行后，列 0、列 1、列 2 都处于 (0, 1) 的攻击范围内，唯一安全位置是 (1, 3)。进入第 2 行时，(2, 0) 的列号、主对角线和副对角线全为空闲，顺利落子。最后来到第 3 行，(3, 2) 完美避开前三枚皇后的全部射线，row 推进到 4，我们收获第一套合法布局 [".Q..", "...Q", "Q...", "..Q."]。

程序继续回溯并试探第 0 行的其余列。当皇后落在 (0, 2) 时，它沿着镜像路径依次在 (1, 0)、(2, 3) 与 (3, 1) 成功落子，得到第二套合法布局 ["..Q.", "Q...", "...Q", ".Q.."]。最后尝试 (0, 3) 无解并结束搜索，函数返回这两套完整棋盘。

**复杂度分析**: `O(n!)` / `O(n)` — 第一行有 n 种候选列，第二行受列冲突限制最多剩 n - 1 种，依此类推，再加上两条对角线的强力剪枝，实际探索的状态数远小于 n!，渐进上界为 O(n!)。不计入输出棋盘字符串的空间时，列数组、两条对角线数组、行位置记录数组与递归栈深度均为 O(n)。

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

**Q: 为什么主对角线可以用 row - col + n 来唯一标识？**

沿着左上到右下的方向每斜走一步，行号 row 和列号 col 都会同时加 1，所以它们的差值 row - col 保持恒定不变。在 n × n 棋盘中，row - col 的取值范围是 -(n - 1) 到 n - 1，统一加上偏移量 n 后就会映射到 1 到 2n - 1，恰好可以直接作为长度为 2n 的布尔数组下标。

**Q: 面试官追问如何进一步压缩空间和提速，应该怎么回答？**

当 n 不超过 32 时，我们可以用三个整数的二进制位掩码替代三个布尔数组。每次往下一行递归时，主对角线掩码整体右移一位，副对角线掩码整体左移一位，再用位运算提取所有空闲列位置，可以把空间消耗压到极致并大幅提升缓存命中率。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
