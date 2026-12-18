# N 皇后问题 (N-Queens)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

N 皇后问题要求在 n × n 的国际象棋棋盘上放置 n 个皇后，使得任意两个皇后都不能落在同一行、同一列或同一条正反对角线上，是展示回溯算法剪枝威力的传世经典。它靠「逐行放一个皇后」自动消灭行冲突，再借列、主对角线（row - col）与副对角线（row + col）三组 O(1) 标记数组迅速剪掉非法格位。

它的最大魅力在于展示如何通过数学坐标编码与位运算三掩码（cols、diag1、diag2）一步步压榨回溯常数，无需在棋盘上扫来扫去，一条位表达式就能直接定位当前行所有合法列，在 n = 12 甚至更高阶棋盘上提速一个数量级。

多维互斥排班考场安排、VLSI 芯片抗干扰引脚排布、并行内存体无冲突交错访问以及工业约束求解器基准评测，底层都在复用这套多维冲突剪枝思维。新手入门 N 皇后最先要记牢的核心直觉就是「同一条主对角线 row - col 恒为定值，同一条副对角线 row + col 恒为定值」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(n!)` | `O(n)` | `O(n!)` |

![N 皇后问题 Whiteboard Diagram](../../../../assets/whiteboard/solveNQueens-zh.jpg)

## 安排四个直播工位认清 N 皇后

鱼皮公司新租了一间 $4 \times 4$ 网格布局的开放式办公区，要给 4 位嗓门洪亮的主播安排工位。为了防止直播间互相串音，团队定下一条硬规矩，任意两位主播不能坐在同一行、不能坐在同一列，连 $45^\circ$ 正斜线和反斜线方向都不能遥遥相对。

这套在 $n \times n$ 棋盘上互不攻击放置 $n$ 枚棋子的难题，就是计算机算法史上最负盛名的回溯试金石，**N 皇后问题（N-Queens）**。

如果傻傻把 $n^2$ 个格子当普通组合盲选 $n$ 个出来验算，在经典 8 皇后棋盘上需要尝试 $C(64, 8) \approx 44$ 亿种摆法，普通电脑算半天都算不完。

可只要换个思路，既然每行必须放、且最多只能放 1 个皇后，我们干脆按**第 0 行、第 1 行、一路往下逐行推进**，每一层递归只决定「这一行的皇后放哪一列」。光这一个建模动作，行冲突就彻底消失了，搜索空间上界直接从 44 亿暴降到最多 $8! = 40320$ 个排列！

## 主副对角线坐标公式一次记牢

每行只放一个皇后解决了行冲突，剩下来只需要盯紧三件事，当前选中的列 `col` 有没有皇后、左上到右下的主对角线（↘ 方向）有没有皇后，以及右上到左下的副对角线（↙ 方向）有没有皇后。

![4×4 棋盘主对角线 row - col 恒定斜纹对比副对角线 row + col 恒定斜纹](../../../../assets/whiteboard/solveNQueens-diagonal-formula-zh.jpg)

最朴素的做法是每次试探 `(row, col)` 时，写三个 `for` 循环往上、往左上、往右上逐格扫描，单次校验花费 $O(n)$。其实根本不需要扫描棋盘！盯着 $4 \times 4$ 棋盘上的行列坐标算一下差值和加和，你会立刻发现一条美妙的几何规律。

| 坐标 `(row, col)` | 主对角线特征 `row - col` | 加偏移量 `row - col + n - 1`（$n = 4$） | 副对角线特征 `row + col` |
| --- | --- | --- | --- |
| `(0, 0), (1, 1), (2, 2), (3, 3)` | 全等于 `0` | 全等于 `3` | `0, 2, 4, 6` |
| `(0, 2), (1, 3)` | 全等于 `-2` | 全等于 `1` | `2, 4` |
| `(0, 3), (1, 2), (2, 1), (3, 0)` | `-3, -1, 1, 3` | `0, 2, 4, 6` | 全等于 `3` |
| `(1, 3), (2, 2), (3, 1)` | `-2, 0, 2` | `1, 3, 5` | 全等于 `4` |

规律一下就呼之欲出了！

对于左上到右下的**主对角线（↘ 方向）**，沿着同一条线往右下挪一格，`row` 加 `1`、`col` 也加 `1`，两者的差值 `row - col` 永远抵消保持恒定！范围从 `-(n - 1)` 到 `n - 1`，整体加上 `n - 1` 就能稳稳映射到长度为 `2n - 1` 的布尔数组 `diag1` 下标里。

对于右上到左下的**副对角线（↙ 方向）**，沿着同一条线往左下挪一格，`row` 加 `1`、`col` 减 `1`，两者的和 `row + col` 永远保持恒定！范围恰好是 `0` 到 `2n - 2`，直接拿它当布尔数组 `diag2` 下标就行。

**靠 `cols[col]`、`diag1[row - col + n - 1]` 和 `diag2[row + col]` 三张布尔表，任何格位的冲突判定瞬间从 $O(n)$ 扫描压缩成 $O(1)$ 一步查表。**

## 4 皇后慢动作走一遍回溯剪枝

下面我们完整追踪 4 皇后是如何撞墙撤回并拿到第一组解的，感受剪枝省掉多少弯路。

| 步骤 | 当前行 `row` | 尝试放置列 `col` | 冲突检查 | 执行动作与已摆列位置 `queens` |
| --- | --- | --- | --- | --- |
| 第 1 步 | `0` | `0` | 全部畅通 | 放置 `(0, 0)`，`queens = [0]`，进第 1 行 |
| 第 2 步 | `1` | `0, 1` 冲突，试 `2` | `col = 2` 畅通 | 放置 `(1, 2)`，`queens = [0, 2]`，进第 2 行 |
| 第 3 步 | `2` | `0, 1, 2, 3` 全冲突 | 无处可放 | 撞墙死胡同！撤销 `(1, 2)`，退回第 1 行 |
| 第 4 步 | `1` | 改试 `col = 3` | 畅通 | 放置 `(1, 3)`，`queens = [0, 3]`，进第 2 行 |
| 第 5 步 | `2` | `col = 1` 畅通 | 畅通 | 放置 `(2, 1)`，`queens = [0, 3, 1]`，进第 3 行 |
| 第 6 步 | `3` | `0, 1, 2, 3` 全冲突 | 无处可放 | 连退三层撤掉 `(0, 0)`，第 0 行改试 `col = 1` |
| 第 7 步 | `0 → 3` | 依次落子 `1 → 3 → 0 → 2` | 步步畅通 | 收获第 1 组完整解 `[1, 3, 0, 2]` |

注意看，整趟 4 皇后里第 0 行选 `col = 0` 的分支根本不用把 4 行全填满，走到第 2 行发现满盘受攻就直接剪枝撤回，这也是为什么 N 皇后实际访问的节点数远远小于理论最坏上界 $O(n!)$。

## 位运算三掩码怎么把搜索提速十倍

三张布尔数组已经很干净了，可如果你想知道算法竞赛和工业求解器为什么能在几毫秒内解开 14 皇后甚至 15 皇后，那就一定要看看 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的**三掩码状态压缩**绝活。

![位运算三掩码从当前行通过左移右移将斜向攻击阴影传播至下一行并提取 lowbit](../../../../assets/whiteboard/solveNQueens-bitmask-shift-zh.jpg)

把当前行所有受攻击的列、主对角线和副对角线分别压缩成三个 $n$ 位二进制整数，`cols`、`diag1` 和 `diag2`，某一位是 `1` 就代表那一列此刻被封锁，是 `0` 就代表安全可放。

站到当前行时，只要一行位运算就能一次性把**整行所有合法列位**全筛出来。

`available = ((1 << n) - 1) & ~(cols | diag1 | diag2)`

拿到合法位集合 `available` 后，连 `0..n-1` 的列循环都省掉了！直接用经典的 `lowbit` 技巧 `bit = available & -available` 一步摘出最右边那个 `1`（也就是下一个合法列），再用 `available &= available - 1` 把刚摘过的这位清零。

最令人拍案叫绝的魔法发生在递归传给下一行 `row + 1` 的那一瞬间。往下挪一行时，正下方的列攻击位置不变，依然是 `cols | bit`；斜向左下方的副对角线攻击阴影集体往左滑 1 格，直接写成 `(diag1 | bit) << 1`；斜向右下方的正对角线攻击阴影集体往右滑 1 格，直接写成 `(diag2 | bit) >> 1`！

因为整数是按值传进下一层递归的，递归返回时原来的 `cols`、`diag1`、`diag2` 丝毫没变，连显式撤销现场的清理代码都省了！

| 实现层级 | 冲突检测耗时 | 单层遍历方式 | 8 皇后解数 | 12 皇后解数 | 实战速度感受 |
| --- | --- | --- | --- | --- | --- |
| 朴素棋盘扫描 | $O(n)$ | 扫全部 $n$ 列 + 3 向循环 | 92 | 14,200 | 基准速度 |
| 三数组 $O(1)$ 查表 | $O(1)$ | 扫全部 $n$ 列 | 92 | 14,200 | 约快 3 到 5 倍 |
| 位运算三掩码 + `lowbit` | 1 条位指令 | 只跳合法列位 | 92 | 14,200 | 快 10 倍以上 |

## 真实工程里 N 皇后约束剪枝都在干什么

别以为 N 皇后只是国际象棋爱好者的智力玩具，它背后的「多维互斥约束满足（CSP）+ 剪枝」模型在工业工程里随处可见。

高校智能排课与大型考试考场排座就是最贴近日常的例子。排考系统把考生或课程分配进「时间段 × 教室 × 座位」的多维网格，需要同时满足同时间无冲突、同教室无冲突以及同科考生斜向邻座不相邻等互斥规则，底层引擎正是在行序回溯里用位掩码做 $O(1)$ 冲突传播。

VLSI 集成电路芯片引脚排布和雷达阵列天线布局也在用类似模型。为了压低高频信号线的电磁串扰，硬件布局器要求敏感引脚在水平、垂直与斜向视距上保持无冲突排布，先用对称性破缺缩减一半搜索空间，再用约束回溯快速求可行解。

高性能计算和 DSP 里的**并行内存体（Memory Bank）无冲突交错存储**则是计算机体系结构的经典案例。为了保证程序同时读取一行、一列或者一条对角线上的像素数据时不会撞在同一个内存存储体上排队，架构师利用类似拉丁方和 N 皇后的无冲突置换方案设计地址映射。

工业级约束优化求解器（如 Google OR-Tools、Z3）和学术研究界也常拿大规模 N 皇后作为标准基准，用来压测位运算传播、对称破缺和启发式剪枝引擎的极限吞吐。

## N 皇后与全排列、数独怎么分清

把 N 皇后和相邻两个主题摆在一起看，整片回溯版图瞬间清澈见底。

因为每行放 1 个、每列也只能放 1 个，N 皇后的合法解 `queens[row] = col` 其实天生就是 `0..n-1` 的一个 [全排列](https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，只不过在排列树的基础上额外叠上了主副对角线两道猛烈剪枝。而相比后面要讲的 [数独求解器](https://algo.codefather.cn/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，N 皇后每行的约束结构完全对称、按行顺序推进已经很高效，而数独各个空格的候选数极度不均衡，必须动态挑「候选最少的格子」先填才能跑得飞快。

## 动手实现三数组查表版与位运算极速版

下面我们亲手实现两个递进版本。第一份输出全部完整棋盘字符串方案（LC 51），帮你把对角线坐标公式彻底敲稳；第二份用三掩码位运算实现极速求解（LC 52），实测验证从 $n = 1$ 到 $n = 10$ 的全部准确解数。

### 1、列与主副对角线 $O(1)$ 查表版（LC 51）

留意 `d1 = row - col + n - 1` 与 `d2 = row + col` 两处数组下标映射，以及放置和撤销时的严格对称。点击 JavaScript 标签页运行即可看到 4 皇后棋盘可视化输出与 8 皇后全部 92 组解的无冲突自动化验算。

#### 💻 列与主副对角线 O(1) 查表求解版（LC 51）

<details open>
<summary><b>Python</b></summary>

```python
def solve_n_queens(n: int) -> list[list[str]]:
    res: list[list[str]] = []
    queens = [-1] * n
    cols = [False] * n
    diag1 = [False] * (2 * n - 1)  # row - col + n - 1
    diag2 = [False] * (2 * n - 1)  # row + col

    def backtrack(row: int) -> None:
        if row == n:
            res.append(["." * c + "Q" + "." * (n - 1 - c) for c in queens])
            return
        for col in range(n):
            d1 = row - col + n - 1
            d2 = row + col
            if cols[col] or diag1[d1] or diag2[d2]:
                continue
            queens[row] = col
            cols[col] = diag1[d1] = diag2[d2] = True
            backtrack(row + 1)
            cols[col] = diag1[d1] = diag2[d2] = False

    backtrack(0)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function solveNQueens(n) {
  const res = [];
  const queens = new Array(n).fill(-1);
  const cols = new Array(n).fill(false);
  // 主对角线 row - col 范围 [-(n-1), n-1]，加偏移 n - 1 映射到 [0, 2n-2]
  const diag1 = new Array(2 * n - 1).fill(false);
  // 副对角线 row + col 范围 [0, 2n-2]
  const diag2 = new Array(2 * n - 1).fill(false);

  function backtrack(row) {
    if (row === n) {
      const board = queens.map((c) => ".".repeat(c) + "Q" + ".".repeat(n - 1 - c));
      res.push(board);
      return;
    }
    for (let col = 0; col < n; col++) {
      const d1 = row - col + n - 1;
      const d2 = row + col;
      if (cols[col] || diag1[d1] || diag2[d2]) continue;

      queens[row] = col;
      cols[col] = diag1[d1] = diag2[d2] = true;
      backtrack(row + 1);
      cols[col] = diag1[d1] = diag2[d2] = false;
    }
  }

  backtrack(0);
  return res;
}

function verifyBoard(board) {
  const n = board.length;
  const pos = [];
  for (let r = 0; r < n; r++) {
    const c = board[r].indexOf("Q");
    if (c === -1 || board[r].lastIndexOf("Q") !== c) return false;
    pos.push([r, c]);
  }
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const [r1, c1] = pos[i];
      const [r2, c2] = pos[j];
      if (c1 === c2 || Math.abs(r1 - r2) === Math.abs(c1 - c2)) return false;
    }
  }
  return true;
}

const sol4 = solveNQueens(4);
const sol8 = solveNQueens(8);

console.log("4 皇后解数:", sol4.length);
console.log("4 皇后第一组解:", sol4[0].join(" | "));
console.log("8 皇后解数:", sol8.length);

const allValid = sol4.every(verifyBoard) && sol8.every(verifyBoard);
const ok = sol4.length === 2 && sol8.length === 92 && allValid;
console.log(ok ? "✅ N 皇后三数组 O(1) 判冲突自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function solveNQueens(n: number): string[][] {
  const res: string[][] = [];
  const queens: number[] = new Array(n).fill(-1);
  const cols: boolean[] = new Array(n).fill(false);
  const diag1: boolean[] = new Array(2 * n - 1).fill(false);
  const diag2: boolean[] = new Array(2 * n - 1).fill(false);

  function backtrack(row: number): void {
    if (row === n) {
      res.push(queens.map((c) => ".".repeat(c) + "Q" + ".".repeat(n - 1 - c)));
      return;
    }
    for (let col = 0; col < n; col++) {
      const d1 = row - col + n - 1;
      const d2 = row + col;
      if (cols[col] || diag1[d1] || diag2[d2]) continue;
      queens[row] = col;
      cols[col] = diag1[d1] = diag2[d2] = true;
      backtrack(row + 1);
      cols[col] = diag1[d1] = diag2[d2] = false;
    }
  }

  backtrack(0);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class NQueensArrays {
    public static List<List<String>> solveNQueens(int n) {
        List<List<String>> res = new ArrayList<>();
        int[] queens = new int[n];
        boolean[] cols = new boolean[n];
        boolean[] diag1 = new boolean[2 * n - 1];
        boolean[] diag2 = new boolean[2 * n - 1];
        backtrack(0, n, queens, cols, diag1, diag2, res);
        return res;
    }

    private static void backtrack(int row, int n, int[] queens, boolean[] cols,
                                  boolean[] diag1, boolean[] diag2, List<List<String>> res) {
        if (row == n) {
            List<String> board = new ArrayList<>(n);
            for (int c : queens) {
                char[] line = new char[n];
                Arrays.fill(line, '.');
                line[c] = 'Q';
                board.add(new String(line));
            }
            res.add(board);
            return;
        }
        for (int col = 0; col < n; col++) {
            int d1 = row - col + n - 1, d2 = row + col;
            if (cols[col] || diag1[d1] || diag2[d2]) continue;
            queens[row] = col;
            cols[col] = diag1[d1] = diag2[d2] = true;
            backtrack(row + 1, n, queens, cols, diag1, diag2, res);
            cols[col] = diag1[d1] = diag2[d2] = false;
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

class NQueensArrays {
public:
    std::vector<std::vector<std::string>> solveNQueens(int n) {
        std::vector<std::vector<std::string>> res;
        std::vector<int> queens(n, -1);
        std::vector<bool> cols(n, false), diag1(2 * n - 1, false), diag2(2 * n - 1, false);
        backtrack(0, n, queens, cols, diag1, diag2, res);
        return res;
    }

private:
    void backtrack(int row, int n, std::vector<int>& queens,
                   std::vector<bool>& cols, std::vector<bool>& diag1,
                   std::vector<bool>& diag2, std::vector<std::vector<std::string>>& res) {
        if (row == n) {
            std::vector<std::string> board(n, std::string(n, '.'));
            for (int r = 0; r < n; ++r) board[r][queens[r]] = 'Q';
            res.push_back(std::move(board));
            return;
        }
        for (int col = 0; col < n; ++col) {
            int d1 = row - col + n - 1, d2 = row + col;
            if (cols[col] || diag1[d1] || diag2[d2]) continue;
            queens[row] = col;
            cols[col] = diag1[d1] = diag2[d2] = true;
            backtrack(row + 1, n, queens, cols, diag1, diag2, res);
            cols[col] = diag1[d1] = diag2[d2] = false;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

import "strings"

func SolveNQueens(n int) [][]string {
	var res [][]string
	queens := make([]int, n)
	cols := make([]bool, n)
	diag1 := make([]bool, 2*n-1)
	diag2 := make([]bool, 2*n-1)

	var backtrack func(row int)
	backtrack = func(row int) {
		if row == n {
			board := make([]string, n)
			for r, c := range queens {
				board[r] = strings.Repeat(".", c) + "Q" + strings.Repeat(".", n-1-c)
			}
			res = append(res, board)
			return
		}
		for col := 0; col < n; col++ {
			d1, d2 := row-col+n-1, row+col
			if cols[col] || diag1[d1] || diag2[d2] {
				continue
			}
			queens[row] = col
			cols[col], diag1[d1], diag2[d2] = true, true, true
			backtrack(row + 1)
			cols[col], diag1[d1], diag2[d2] = false, false, false
		}
	}

	backtrack(0)
	return res
}
```

</details>


### 2、位运算三掩码与 lowbit 极速版（LC 52）

短短十几行位运算代码就把 N 皇后压榨到了硬件级指令速度。点击运行可以直接看到 $n = 1, 4, 8, 10$ 的全部精确解数以及实测递归节点统计。

#### 💻 位运算三掩码与 lowbit 极速求解（LC 52）

<details open>
<summary><b>Python</b></summary>

```python
def total_n_queens_bitmask(n: int) -> int:
    full_mask = (1 << n) - 1
    count = 0

    def dfs(cols: int, diag1: int, diag2: int) -> None:
        nonlocal count
        if cols == full_mask:
            count += 1
            return
        available = full_mask & ~(cols | diag1 | diag2)
        while available:
            bit = available & -available
            available &= available - 1
            dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1)

    dfs(0, 0, 0)
    return count
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function totalNQueensBitmask(n) {
  const fullMask = (1 << n) - 1;
  let count = 0;
  let nodes = 0;

  // cols / diag1 / diag2 分别记录当前行被列、左斜线、右斜线封锁的二进制位
  function dfs(cols, diag1, diag2) {
    nodes++;
    if (cols === fullMask) {
      count++;
      return;
    }
    // 一行位运算取出当前行全部安全合法列位
    let available = fullMask & ~(cols | diag1 | diag2);
    while (available !== 0) {
      // lowbit 取出最低位的 1（最靠右的合法列）
      const bit = available & -available;
      // 清掉这位，继续下一合法列
      available &= available - 1;
      // 下一行两斜线攻击阴影分别左移 1 位和右移 1 位，值传递无需手动撤销
      dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1);
    }
  }

  dfs(0, 0, 0);
  return { count, nodes };
}

const r1 = totalNQueensBitmask(1);
const r4 = totalNQueensBitmask(4);
const r8 = totalNQueensBitmask(8);
const r10 = totalNQueensBitmask(10);

console.log("n=4 解数:", r4.count, "节点数:", r4.nodes);
console.log("n=8 解数:", r8.count, "节点数:", r8.nodes);
console.log("n=10 解数:", r10.count, "节点数:", r10.nodes);

const ok = r1.count === 1 && r4.count === 2 && r8.count === 92 && r10.count === 724;
console.log(ok ? "✅ 位运算三掩码 N 皇后自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function totalNQueensBitmask(n: number): number {
  const fullMask = (1 << n) - 1;
  let count = 0;

  function dfs(cols: number, diag1: number, diag2: number): void {
    if (cols === fullMask) {
      count++;
      return;
    }
    let available = fullMask & ~(cols | diag1 | diag2);
    while (available !== 0) {
      const bit = available & -available;
      available &= available - 1;
      dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1);
    }
  }

  dfs(0, 0, 0);
  return count;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class NQueensBitmask {
    private int count;

    public int totalNQueens(int n) {
        count = 0;
        int fullMask = (1 << n) - 1;
        dfs(0, 0, 0, fullMask);
        return count;
    }

    private void dfs(int cols, int diag1, int diag2, int fullMask) {
        if (cols == fullMask) {
            count++;
            return;
        }
        int available = fullMask & ~(cols | diag1 | diag2);
        while (available != 0) {
            int bit = available & -available;
            available &= available - 1;
            dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1, fullMask);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
class NQueensBitmask {
public:
    int totalNQueens(int n) {
        int count = 0;
        int fullMask = (1 << n) - 1;
        dfs(0, 0, 0, fullMask, count);
        return count;
    }

private:
    void dfs(int cols, int diag1, int diag2, int fullMask, int& count) {
        if (cols == fullMask) {
            ++count;
            return;
        }
        int available = fullMask & ~(cols | diag1 | diag2);
        while (available != 0) {
            int bit = available & -available;
            available &= available - 1;
            dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1, fullMask, count);
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func TotalNQueensBitmask(n int) int {
	fullMask := (1 << n) - 1
	count := 0

	var dfs func(cols, diag1, diag2 int)
	dfs = func(cols, diag1, diag2 int) {
		if cols == fullMask {
			count++
			return
		}
		available := fullMask & ^(cols | diag1 | diag2)
		for available != 0 {
			bit := available & -available
			available &= available - 1
			dfs(cols|bit, (diag1|bit)<<1, (diag2|bit)>>1)
		}
	}

	dfs(0, 0, 0)
	return count
}
```

</details>


## N 皇后的常见优化变种

除了位运算压缩之外，求 N 皇后总解数时还有一招免费的「左右镜像对称破缺」加速技巧。因为棋盘左右翻折后合法解依然合法，当 $n$ 为偶数时，第 0 行只需要试探前一半列 `0 .. n/2 - 1`，把算出的解数乘以 2 就是全部答案，耗时立刻再砍一半！当 $n$ 为奇数时，前一半列解数乘 2 再单独加上正中间那一列的解数即可。

## 学完 N 皇后后推荐继续学什么

攻克了国际象棋棋盘上的多维对角线剪枝后，你已经站在了回溯专题的压轴关卡门口。

第一步立刻挑战终极 Boss [数独求解器](https://algo.codefather.cn/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体验把行、列、3×3 宫格压缩成 9 位位掩码再叠加 MRV 最少候选优先启发式，毫秒级秒解骨灰级数独的震撼。

第二步回顾巩固 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把 `x & -x` 取最低位 `1` 和 `x & (x - 1)` 消去最低位 `1` 这对黄金搭档练到脱口而出。

第三步直接动手刷一遍站内硬核真题 [N 皇后](https://algo.codefather.cn/problems/51-n-queens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，分别用三数组版和位运算版各 AC 一次，这道经典 Hard 题从此就彻底变成你的囊中之物了。

## 配套 LeetCode 真题

- [#51 N 皇后](https://leetcode.cn/problems/n-queens/) (Hard)
- [#52 N 皇后 II](https://leetcode.cn/problems/n-queens-ii/) (Hard)
- [#37 解数独](https://leetcode.cn/problems/sudoku-solver/) (Hard)
- [#1001 网格照明](https://leetcode.cn/problems/grid-illumination/) (Hard)

## 常见问题 (FAQ)

**Q: N 皇后问题的时间复杂度为什么通常写成 O(n!)？**

按行放置时，第 0 行最多有 n 列可选，第 1 行剔除同列最多剩 n - 1 列，依此类推上界为 n!。由于主副对角线会剪掉绝大部分分支，实际访问节点数远小于 n!（大约在 O(n! / cⁿ) 量级），但面试和教材通常以紧凑易懂的 O(n!) 作为上界描述。

**Q: 为什么 n = 2 和 n = 3 时 N 皇后问题完全没有解？**

在 2×2 棋盘里，放进第 1 个皇后后整盘剩下的 3 格全在它的同行、同列或对角线上，第 2 个皇后根本无处落脚。在 3×3 棋盘里，第 1 行无论放角上还是放中间，最多也只能塞进 2 个互不攻击的皇后，因此 n ≥ 4（以及平凡情况 n = 1）才开始出现合法解。

**Q: JavaScript 的位运算按 32 位有符号整数执行，位运算版 N 皇后最大能支持到多大的 n？**

在 JavaScript 里 1 << n 在 n ≤ 30 时都是安全的正整数（超过 30 会触及符号位，且实际上在普通 CPU 上枚举全部解在 n = 16 到 17 左右就会耗费数分钟）。因此对于所有实际能算完的 N 皇后规模（n ≤ 16），32 位整型三掩码绰绰有余。

**Q: 面试手撕 LC 51 时，应该直接写位运算版还是先写三数组/三集合版？**

强烈建议先在 5 分钟内写出清晰无 Bug 的「列 + 主副对角线三数组」版并正确组装棋盘字符串，确保主流程稳稳拿下；随后主动向面试官口述或补写「三掩码位运算 + lowbit + 左右对称破缺」的进阶加速方案，既稳妥又能拉满工程深度加分。

**Q: 位运算版既能统计解数（LC 52），那如果要输出具体棋盘方案（LC 51）还能用位运算吗？**

完全可以！每次用 bit = available & -available 拿到单个合法列位后，通过 Math.clz32(bit) 计算尾随零个数（即列下标 col = 31 - Math.clz32(bit)）记入 queens[row] = col，等 row === n 时顺手把 queens 数组渲染成字符串棋盘即可，兼顾极速搜索与完整输出。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
