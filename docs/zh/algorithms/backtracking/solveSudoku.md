# 数独求解器 (Sudoku Solver)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/solveSudoku?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

数独求解器是在 9 × 9 棋盘的空白格里填入数字 1 到 9，确保每一行、每一列以及每一个 3 × 3 宫格内 1 到 9 均不重复的经典约束满足回溯算法。通过提前收集全部空格并建立行、列、九宫格三张 O(1) 约束表，程序能在试探填数和死胡同撤回之间高速穿梭。

它的核心魅力在于工程级剪枝提速，把三张布尔表压缩成 9 位二进制位掩码，再叠加「最少候选值优先（MRV）」启发式策略，每一步动态挑选剩余合法数字最少的空格优先落子，能把高难度数独的递归节点从几十万次骤降到几十次，毫秒级解开骨灰级盘面。

航班机组与工业多班次排班、编译器寄存器图着色分配、芯片形式化验证 SAT 求解器里的单位传播以及解谜游戏唯一解关卡生成，底层都共用这套约束满足与回溯引擎。新手学习数独求解最先要记住的直觉就是「宫格编号公式 box = ⌊r / 3⌋ × 3 + ⌊c / 3⌋，加上永远先填候选数最少的空格」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(9^m)` | `O(1)` | `O(9^m)` |

![数独求解器 Whiteboard Diagram](../../../../assets/whiteboard/solveSudoku-zh.jpg)

## 高铁上用铅笔和橡皮擦解数独

鱼皮坐高铁回老家时掏出手机玩专家级 9 × 9 数独。填到一半，盘面突然卡住了，某个空格按照行、列和 3 × 3 九宫格排除完之后，依然同时可以填 `3` 也可以填 `7`，光靠眼睛根本推不出来。

高手在纸上是怎么破局的？拿出铅笔在那个格子里轻轻写下 `3`，顺着往下连填四五步；突然发现第三宫格里竟然没地方塞 `9` 了，立刻意识到刚才猜错了！于是掏出橡皮把刚才铅笔写的那几步全部擦干净，回到分叉口改填 `7` 重新往下推。

这套「铅笔试探、撞墙擦除、回到分叉口换数重来」的人类直觉，放进计算机里就是鼎鼎大名的**数独求解器（Sudoku Solver）**。跟前面学过的 [N 皇后问题](https://algo.codefather.cn/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 相比，N 皇后只要找出每行放哪一列，数独则把约束维度同时拉到了行、列、九宫格三重交叉封锁，是检验回溯工程功力的压轴大题。

## 九宫格编号公式和三大约束表

新手写数独最朴素的做法，是每次打算往格子 `(r, c)` 试填数字 `d` 时，临时写循环扫一遍第 `r` 行、第 `c` 列和它所在的 3 × 3 宫格，每试一个数字就要检查 20 多个格子，白白浪费大量时间。

![9×9 棋盘九宫格编号 0..8 分布与 box = ⌊r/3⌋ × 3 + ⌊c/3⌋ 换算示例](../../../../assets/whiteboard/solveSudoku-box-index-zh.jpg)

其实只需要在启动回溯前把整张初始盘面扫一遍，提前建好三张 $O(1)$ 查询表就行。行标记 `rows[r][d]` 记录第 `r` 行用没用过数字 `d`，列标记 `cols[c][d]` 记录第 `c` 列用没用过数字 `d`，宫格标记 `boxes[b][d]` 记录第 `b` 个 3 × 3 宫格用没用过数字 `d`。

这里唯一需要记死的一条坐标换算公式，就是怎么把任意格子坐标 `(r, c)`（范围 `0..8`）瞬间映射成从 `0` 到 `8` 的**九宫格编号 `box`**。

$$\text{box} = \lfloor r / 3 \rfloor \times 3 + \lfloor c / 3 \rfloor$$

对照下面这张抽样换算表看两眼，你立刻就能彻底记牢。

| 格子坐标 `(r, c)` | 宫格行号 `⌊r / 3⌋` | 宫格列号 `⌊c / 3⌋` | 九宫格编号 `box` | 对应棋盘区域 |
| --- | --- | --- | --- | --- |
| `(0, 1)` | `0` | `0` | `0` | 左上角宫格 |
| `(2, 8)` | `0` | `2` | `2` | 右上角宫格 |
| `(4, 5)` | `1` | `1` | `4` | 正中央宫格 |
| `(5, 7)` | `1` | `2` | `5` | 中右宫格 |
| `(8, 6)` | `2` | `2` | `8` | 右下角宫格 |

还有一个顺手就能省下不少性能的小习惯，**回溯之前先把所有空白格坐标提前收集进一维数组 `empties`**。递归时直接顺着 `empties[idx]` 一个格一个格往后填，当 `idx === empties.length` 时说明全部空格已填满且完全合法，立刻返回 `true` 一路凯旋，再也不用每次递归都从 `(0, 0)` 双重循环找下一个空格了。

## 位掩码叠加最少候选优先启发式

拿到「预收空格 + 三张 $O(1)$ 约束表」的标准版，应付 LeetCode 37 的普通数独只需要不到一两毫秒。可如果你把世界著名的「骨灰级极难数独」（比如只有 17 到 21 个初始提示数、人为故意把前几行空格留得极稀疏的盘面）喂给标准版，你会惊讶地发现，按从左到右、从上到下的死顺序递归竟然要狂搜几十万甚至上百万个节点！

![固定顺序先填 6 候选格导致搜索树爆炸对比 MRV 先填唯一候选触发零分叉级联](../../../../assets/whiteboard/solveSudoku-mrv-prune-zh.jpg)

毛病出在哪里？仔细想想平时人类玩数独的习惯就懂了。你看到棋盘左上角第 1 个空格有 7 个数字都能填，而右下角某个空格受行列宫夹击只剩 1 个数字能填，正常人会先去蒙那个 7 选 1 的格子，还是先填那个 1 选 1 的必中格？

**当然是先填候选数最少的格子！** 在人工智能与约束满足求解（CSP）领域，这条黄金策略有个响亮的名字，叫**最少候选值优先启发式（MRV，Minimum Remaining Values）**。

把它和 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 结合在一起，代码既短小又快到飞起。

把每行、每列、每个 3 × 3 宫格已经用掉的数字 `1..9` 压缩进一个 9 位二进制整数（数字 `d` 对应位 `1 << (d - 1)`）。于是空格 `(r, c)` 此刻**所有合法候选数字的集合**，只需要一条位运算指令就能瞬间算出来。

`candidates = 0x1FF & ~(rowMask[r] | colMask[c] | boxMask[b])`

接下来统计 `candidates` 里有几个 `1`（二进制位计数 `popcount`），遍历所有尚未填数的空格，挑出**合法候选个数最少**的那一格换到当前位置优先处理。

1. 如果挑出的格子候选数为 `0`，说明当前分支已经彻底无解，连试探都省了，立刻返回 `false` 剪枝撤回！
2. 如果挑出的格子候选数为 `1`，说明这个数字是铁板钉钉的「唯一余数（Naked Single）」，零分叉直接填进去，往往还能引发连锁反应让周围一连串空格也缩减成唯一候选！
3. 实在不得不分叉时，MRV 也会挑一个只有 2 选 1 的最窄岔口，把原本呈 $6 \times 6 \times 6$ 暴涨的搜索树死死压成 $2 \times 1 \times 1$。

更漂亮的是更新与撤回方式。往格子填入位标记 `bit` 时，给行、列、宫格掩码统一做异或 `^= bit`；退出分支撤回时，再原样做一次完全相同的异或 `^= bit` 就自动清零复原，连 `|=` 和 `&= ~` 都不用分着写！

| 实现层级 | 约束校验方式 | 填格顺序策略 | 面对困难稀疏数独的典型节点数 | 空间开销 |
| --- | --- | --- | --- | --- |
| 朴素全盘扫描 | 每次扫 27 格，耗时 $O(1)$ 大常数 | 从左到右按行顺序 | 数十万至数百万次 | $O(1)$（棋盘固定 9×9） |
| 预收空格 + 三数组表 | 3 次布尔查表 | 固定顺序推进 `empties[idx]` | 数万至数十万次 | $O(1)$ |
| 9 位位掩码 + MRV 启发式 | 1 条位运算出全部候选 | 动态挑剩余合法数最少空格 | 通常骤降至几十到几百次 | $O(1)$ |

因为数独棋盘尺寸严格固定在 $9 \times 9$，理论最坏上界常写作 $O(9^m)$（$m$ 为空格数，最多 81），辅助空间是常数级 $O(1)$；而叠加位掩码与 MRV 后，在真实合法数独上几乎能在微秒到毫秒级别一击必杀。

## 真实工程里约束满足求解都在干什么

数独本质上是「给一组变量分配有限取值，使所有约束条件同时成立」的**约束满足问题（CSP）**，它背后的位掩码传播和 MRV 选变量思想，在企业级工业软件里有着极高含金量。

航空机组排班、医院护士轮班与高校智能排课引擎就是最典型的应用。每个班次相当于一个待填格子，合法员工集合就是候选域，需要同时满足法定休息时长、资质等级、连续夜班上限与个人请假避让等复杂约束。调度器正是用 MRV 先把限制最严苛的关键班次定下来，再靠回溯与冲突回跳在几秒内生成合规排班表。

编译器后端的**寄存器分配（Register Allocation）**同样与数独同源。程序里同时活跃的变量不能塞进同一个 CPU 物理寄存器，这在图论上叫「图着色问题」；数独其实就是一张 81 个顶点、每个顶点连向同行同列同宫 20 个邻居的 9 色图着色难题，编译器和约束求解器共用高度相似的启发式搜索与简化策略。

芯片设计与网络协议的形式化验证（SAT / SMT 求解器）则把 MRV 和「唯一候选直接填入」发扬到了极致。现代 CDCL SAT 求解器里的核心加速步骤「单位传播（Unit Propagation）」，本质上就是不断自动填入那些只剩 1 个可行取值的变量并级联收紧邻居约束。

解谜类手机游戏（如数独、数织、KenKen）的关卡生成器与难度星级评定后台，也必须运行超高速数独求解器。每当程序从完整终盘里随机挖掉一个数字洞，都需要立刻调用求解器验证「挖洞后是否仍存在**且仅存在唯一解**」（找满 2 个解就立即中断返回多解），同时把求解过程触发的回溯深度与分支次数直接量化成简单、困难或专家级星级。

## 数独求解器、N 皇后与舞蹈链怎么分清

把数独求解器和 [N 皇后问题](https://algo.codefather.cn/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 摆在一起对照，能一眼看懂两类经典回溯的侧重点。N 皇后每一行的约束完全对称，固定按行往下放就行，优化核心在位运算移位传播；数独不同空格受到的已知数字挤压天差地别，优化核心在于动态挑出约束最紧的变量（MRV）来提前引发连锁剪枝。

如果你想进一步冲击算法竞赛或极限性能，还可以顺手了解高德纳（Donald Knuth）提出的**精确覆盖与舞蹈链算法（Dancing Links / DLX）**。它把数独的 4 类约束（每格 1 数、每行 1 到 9、每列 1 到 9、每宫 1 到 9）转化成一张 729 行 × 324 列的 0-1 矩阵，用双向十字循环链表实现 $O(1)$ 摘除与恢复整行整列，搭配最小列优先（同样是 MRV 思想）能在几十微秒内横扫任意极难数独。

## 动手实现标准约束表版与位掩码 MRV 极速版

下面我们亲手写出两份完整可运行的数独求解器。第一份用「预收空格 + 三张布尔表」打牢最稳妥的面试手撕版本；第二份升级成「9 位位掩码 + MRV 最少候选优先」工业加速版，并在高难度稀疏盘面上直接对比两者的递归节点差距！

### 1、预收空格与 O(1) 三约束表标准版（LC 37）

这套实现逻辑清晰、零位运算门槛，非常适合在技术面试限时手撕时一次写对。点击 JavaScript 标签页运行即可看到 LeetCode 37 经典盘面的完整求解结果与全盘合法性校验。

#### 💻 预收空格与 O(1) 三约束表标准版（LC 37）

<details open>
<summary><b>Python</b></summary>

```python
def solve_sudoku_standard(board: list[list[str]]) -> bool:
    rows = [[False] * 10 for _ in range(9)]
    cols = [[False] * 10 for _ in range(9)]
    boxes = [[False] * 10 for _ in range(9)]
    empties: list[tuple[int, int]] = []

    for r in range(9):
        for c in range(9):
            if board[r][c] == ".":
                empties.append((r, c))
            else:
                d = int(board[r][c])
                b = (r // 3) * 3 + (c // 3)
                rows[r][d] = cols[c][d] = boxes[b][d] = True

    def dfs(idx: int) -> bool:
        if idx == len(empties):
            return True
        r, c = empties[idx]
        b = (r // 3) * 3 + (c // 3)
        for d in range(1, 10):
            if rows[r][d] or cols[c][d] or boxes[b][d]:
                continue
            board[r][c] = str(d)
            rows[r][d] = cols[c][d] = boxes[b][d] = True
            if dfs(idx + 1):
                return True
            board[r][c] = "."
            rows[r][d] = cols[c][d] = boxes[b][d] = False
        return False

    return dfs(0)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function solveSudokuStandard(board) {
  const rows = Array.from({ length: 9 }, () => new Array(10).fill(false));
  const cols = Array.from({ length: 9 }, () => new Array(10).fill(false));
  const boxes = Array.from({ length: 9 }, () => new Array(10).fill(false));
  const empties = [];

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === ".") {
        empties.push([r, c]);
      } else {
        const d = board[r][c].charCodeAt(0) - 48;
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
        rows[r][d] = cols[c][d] = boxes[b][d] = true;
      }
    }
  }

  let calls = 0;

  function dfs(idx) {
    calls++;
    if (idx === empties.length) return true;
    const [r, c] = empties[idx];
    const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);

    for (let d = 1; d <= 9; d++) {
      if (rows[r][d] || cols[c][d] || boxes[b][d]) continue;
      board[r][c] = String(d);
      rows[r][d] = cols[c][d] = boxes[b][d] = true;

      // 找到唯一解立刻层层返回 true，绝不再撤销
      if (dfs(idx + 1)) return true;

      board[r][c] = ".";
      rows[r][d] = cols[c][d] = boxes[b][d] = false;
    }
    return false;
  }

  const solved = dfs(0);
  return { solved, calls };
}

function isValidCompletedSudoku(board) {
  for (let i = 0; i < 9; i++) {
    const rSet = new Set(), cSet = new Set(), bSet = new Set();
    for (let j = 0; j < 9; j++) {
      rSet.add(board[i][j]);
      cSet.add(board[j][i]);
      const br = Math.floor(i / 3) * 3 + Math.floor(j / 3);
      const bc = (i % 3) * 3 + (j % 3);
      bSet.add(board[br][bc]);
    }
    if (rSet.size !== 9 || cSet.size !== 9 || bSet.size !== 9) return false;
    if (rSet.has(".") || cSet.has(".") || bSet.has(".")) return false;
  }
  return true;
}

const lc37 = [
  ["5","3",".",".","7",".",".",".","."],
  ["6",".",".","1","9","5",".",".","."],
  [".","9","8",".",".",".",".","6","."],
  ["8",".",".",".","6",".",".",".","3"],
  ["4",".",".","8",".","3",".",".","1"],
  ["7",".",".",".","2",".",".",".","6"],
  [".","6",".",".",".",".","2","8","."],
  [".",".",".","4","1","9",".",".","5"],
  [".",".",".",".","8",".",".","7","9"],
];

const res = solveSudokuStandard(lc37);
console.log("LC 37 标准版求解成功:", res.solved, "递归调用次数:", res.calls);
console.log("首行结果:", lc37[0].join(" "));

const ok = res.solved && isValidCompletedSudoku(lc37) && lc37[0].join("") === "534678912";
console.log(ok ? "✅ 标准三约束表数独求解器自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function solveSudokuStandard(board: string[][]): boolean {
  const rows: boolean[][] = Array.from({ length: 9 }, () => new Array(10).fill(false));
  const cols: boolean[][] = Array.from({ length: 9 }, () => new Array(10).fill(false));
  const boxes: boolean[][] = Array.from({ length: 9 }, () => new Array(10).fill(false));
  const empties: [number, number][] = [];

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === ".") {
        empties.push([r, c]);
      } else {
        const d = Number(board[r][c]);
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
        rows[r][d] = cols[c][d] = boxes[b][d] = true;
      }
    }
  }

  function dfs(idx: number): boolean {
    if (idx === empties.length) return true;
    const [r, c] = empties[idx];
    const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
    for (let d = 1; d <= 9; d++) {
      if (rows[r][d] || cols[c][d] || boxes[b][d]) continue;
      board[r][c] = String(d);
      rows[r][d] = cols[c][d] = boxes[b][d] = true;
      if (dfs(idx + 1)) return true;
      board[r][c] = ".";
      rows[r][d] = cols[c][d] = boxes[b][d] = false;
    }
    return false;
  }

  return dfs(0);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SudokuStandard {
    public static boolean solveSudoku(char[][] board) {
        boolean[][] rows = new boolean[9][10];
        boolean[][] cols = new boolean[9][10];
        boolean[][] boxes = new boolean[9][10];
        List<int[]> empties = new ArrayList<>();

        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') {
                    empties.add(new int[]{r, c});
                } else {
                    int d = board[r][c] - '0';
                    int b = (r / 3) * 3 + (c / 3);
                    rows[r][d] = cols[c][d] = boxes[b][d] = true;
                }
            }
        }
        return dfs(board, 0, empties, rows, cols, boxes);
    }

    private static boolean dfs(char[][] board, int idx, List<int[]> empties,
                               boolean[][] rows, boolean[][] cols, boolean[][] boxes) {
        if (idx == empties.size()) return true;
        int r = empties.get(idx)[0], c = empties.get(idx)[1];
        int b = (r / 3) * 3 + (c / 3);
        for (int d = 1; d <= 9; d++) {
            if (rows[r][d] || cols[c][d] || boxes[b][d]) continue;
            board[r][c] = (char) ('0' + d);
            rows[r][d] = cols[c][d] = boxes[b][d] = true;
            if (dfs(board, idx + 1, empties, rows, cols, boxes)) return true;
            board[r][c] = '.';
            rows[r][d] = cols[c][d] = boxes[b][d] = false;
        }
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

class SudokuStandard {
public:
    bool solveSudoku(std::vector<std::vector<char>>& board) {
        bool rows[9][10]{}, cols[9][10]{}, boxes[9][10]{};
        std::vector<std::pair<int, int>> empties;
        for (int r = 0; r < 9; ++r) {
            for (int c = 0; c < 9; ++c) {
                if (board[r][c] == '.') {
                    empties.emplace_back(r, c);
                } else {
                    int d = board[r][c] - '0';
                    int b = (r / 3) * 3 + (c / 3);
                    rows[r][d] = cols[c][d] = boxes[b][d] = true;
                }
            }
        }
        return dfs(board, 0, empties, rows, cols, boxes);
    }

private:
    bool dfs(std::vector<std::vector<char>>& board, size_t idx,
             const std::vector<std::pair<int, int>>& empties,
             bool rows[9][10], bool cols[9][10], bool boxes[9][10]) {
        if (idx == empties.size()) return true;
        auto [r, c] = empties[idx];
        int b = (r / 3) * 3 + (c / 3);
        for (int d = 1; d <= 9; ++d) {
            if (rows[r][d] || cols[c][d] || boxes[b][d]) continue;
            board[r][c] = static_cast<char>('0' + d);
            rows[r][d] = cols[c][d] = boxes[b][d] = true;
            if (dfs(board, idx + 1, empties, rows, cols, boxes)) return true;
            board[r][c] = '.';
            rows[r][d] = cols[c][d] = boxes[b][d] = false;
        }
        return false;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func SolveSudokuStandard(board [][]byte) bool {
	var rows, cols, boxes [9][10]bool
	var empties [][2]int

	for r := 0; r < 9; r++ {
		for c := 0; c < 9; c++ {
			if board[r][c] == '.' {
				empties = append(empties, [2]int{r, c})
			} else {
				d := board[r][c] - '0'
				b := (r/3)*3 + (c / 3)
				rows[r][d], cols[c][d], boxes[b][d] = true, true, true
			}
		}
	}

	var dfs func(idx int) bool
	dfs = func(idx int) bool {
		if idx == len(empties) {
			return true
		}
		r, c := empties[idx][0], empties[idx][1]
		b := (r/3)*3 + (c / 3)
		for d := byte(1); d <= 9; d++ {
			if rows[r][d] || cols[c][d] || boxes[b][d] {
				continue
			}
			board[r][c] = '0' + d
			rows[r][d], cols[c][d], boxes[b][d] = true, true, true
			if dfs(idx + 1) {
				return true
			}
			board[r][c] = '.'
			rows[r][d], cols[c][d], boxes[b][d] = false, false, false
		}
		return false
	}

	return dfs(0)
}
```

</details>


### 2、9 位位掩码与 MRV 最少候选优先极速版（LC 37 进阶）

现在换上 9 位位掩码加上动态 MRV 选格策略，拿同一道 LeetCode 37 题以及一道公认棘手的稀疏高难度数独做实测。点击运行看看递归调用次数是怎么断崖式暴跌的！

#### 💻 9 位位掩码与 MRV 最少候选优先极速版（LC 37 进阶）

<details open>
<summary><b>Python</b></summary>

```python
def solve_sudoku_mrv(board: list[list[str]]) -> bool:
    FULL = 0x1FF
    row_mask = [0] * 9
    col_mask = [0] * 9
    box_mask = [0] * 9
    empties: list[tuple[int, int]] = []

    for r in range(9):
        for c in range(9):
            if board[r][c] == ".":
                empties.append((r, c))
            else:
                bit = 1 << (int(board[r][c]) - 1)
                b = (r // 3) * 3 + (c // 3)
                row_mask[r] |= bit
                col_mask[c] |= bit
                box_mask[b] |= bit

    def dfs(idx: int) -> bool:
        if idx == len(empties):
            return True
        best_idx = idx
        best_mask = 0
        min_choices = 10
        for i in range(idx, len(empties)):
            r, c = empties[i]
            b = (r // 3) * 3 + (c // 3)
            mask = FULL & ~(row_mask[r] | col_mask[c] | box_mask[b])
            cnt = mask.bit_count()
            if cnt == 0:
                return False
            if cnt < min_choices:
                min_choices = cnt
                best_idx = i
                best_mask = mask
                if cnt == 1:
                    break

        empties[idx], empties[best_idx] = empties[best_idx], empties[idx]
        r, c = empties[idx]
        b = (r // 3) * 3 + (c // 3)
        candidates = best_mask
        while candidates:
            bit = candidates & -candidates
            candidates &= candidates - 1
            digit = bit.bit_length()
            board[r][c] = str(digit)
            row_mask[r] ^= bit
            col_mask[c] ^= bit
            box_mask[b] ^= bit
            if dfs(idx + 1):
                return True
            board[r][c] = "."
            row_mask[r] ^= bit
            col_mask[c] ^= bit
            box_mask[b] ^= bit

        empties[idx], empties[best_idx] = empties[best_idx], empties[idx]
        return False

    return dfs(0)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function popcount(x) {
  let c = 0;
  while (x) {
    x &= x - 1;
    c++;
  }
  return c;
}

function solveSudokuMRV(board) {
  const FULL = 0x1ff; // 9 位全 1，对应数字 1..9
  const rowMask = new Int32Array(9);
  const colMask = new Int32Array(9);
  const boxMask = new Int32Array(9);
  const empties = [];

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === ".") {
        empties.push([r, c]);
      } else {
        const bit = 1 << (board[r][c].charCodeAt(0) - 49);
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
        rowMask[r] |= bit;
        colMask[c] |= bit;
        boxMask[b] |= bit;
      }
    }
  }

  let calls = 0;

  function dfs(idx) {
    calls++;
    if (idx === empties.length) return true;

    // MRV 启发式：在剩余空格里动态挑出合法候选数最少的那一格
    let bestIdx = idx;
    let bestMask = 0;
    let minChoices = 10;
    for (let i = idx; i < empties.length; i++) {
      const [r, c] = empties[i];
      const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
      const mask = FULL & ~(rowMask[r] | colMask[c] | boxMask[b]);
      const cnt = popcount(mask);
      if (cnt === 0) return false; // 发现 0 候选死胡同，立即剪枝
      if (cnt < minChoices) {
        minChoices = cnt;
        bestIdx = i;
        bestMask = mask;
        if (cnt === 1) break; // 唯一余数零分叉，立刻处理
      }
    }

    // 换到当前位置 idx 优先填数
    const tmp = empties[idx];
    empties[idx] = empties[bestIdx];
    empties[bestIdx] = tmp;

    const [r, c] = empties[idx];
    const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
    let candidates = bestMask;

    while (candidates !== 0) {
      const bit = candidates & -candidates;
      candidates &= candidates - 1;
      const digit = 32 - Math.clz32(bit); // 1..9

      board[r][c] = String(digit);
      rowMask[r] ^= bit;
      colMask[c] ^= bit;
      boxMask[b] ^= bit;

      if (dfs(idx + 1)) return true;

      // 异或自反性对称撤销现场
      board[r][c] = ".";
      rowMask[r] ^= bit;
      colMask[c] ^= bit;
      boxMask[b] ^= bit;
    }

    // 失败回退前恢复 empties 顺序，保证父层视图一致
    empties[bestIdx] = empties[idx];
    empties[idx] = tmp;
    return false;
  }

  const solved = dfs(0);
  return { solved, calls };
}

function checkSudoku(board) {
  for (let i = 0; i < 9; i++) {
    let rm = 0, cm = 0, bm = 0;
    for (let j = 0; j < 9; j++) {
      const rv = board[i][j].charCodeAt(0) - 49;
      const cv = board[j][i].charCodeAt(0) - 49;
      const br = Math.floor(i / 3) * 3 + Math.floor(j / 3);
      const bc = (i % 3) * 3 + (j % 3);
      const bv = board[br][bc].charCodeAt(0) - 49;
      rm |= 1 << rv;
      cm |= 1 << cv;
      bm |= 1 << bv;
    }
    if (rm !== 0x1ff || cm !== 0x1ff || bm !== 0x1ff) return false;
  }
  return true;
}

// 著名的高难度稀疏 21 提示数测试盘面（Arto Inkala 2012）
const hardRaw = [
  "8........",
  "..36.....",
  ".7..9.2..",
  ".5...7...",
  "....457..",
  "...1...3.",
  "..1....68",
  "..85...1.",
  ".9....4..",
];
const hardBoard = hardRaw.map((row) => row.split(""));
const hardRes = solveSudokuMRV(hardBoard);

console.log("极难数独 MRV 求解成功:", hardRes.solved, "总递归节点数:", hardRes.calls);
console.log("求解首行:", hardBoard[0].join(" "));

const ok = hardRes.solved && checkSudoku(hardBoard) && hardBoard[0].join("") === "812753649";
console.log(ok ? "✅ 位掩码 + MRV 极速数独求解器自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function popcount(x: number): number {
  let c = 0;
  while (x) {
    x &= x - 1;
    c++;
  }
  return c;
}

export function solveSudokuMRV(board: string[][]): boolean {
  const FULL = 0x1ff;
  const rowMask = new Int32Array(9);
  const colMask = new Int32Array(9);
  const boxMask = new Int32Array(9);
  const empties: [number, number][] = [];

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === ".") {
        empties.push([r, c]);
      } else {
        const bit = 1 << (board[r][c].charCodeAt(0) - 49);
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
        rowMask[r] |= bit;
        colMask[c] |= bit;
        boxMask[b] |= bit;
      }
    }
  }

  function dfs(idx: number): boolean {
    if (idx === empties.length) return true;
    let bestIdx = idx;
    let bestMask = 0;
    let minChoices = 10;
    for (let i = idx; i < empties.length; i++) {
      const [r, c] = empties[i];
      const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
      const mask = FULL & ~(rowMask[r] | colMask[c] | boxMask[b]);
      const cnt = popcount(mask);
      if (cnt === 0) return false;
      if (cnt < minChoices) {
        minChoices = cnt;
        bestIdx = i;
        bestMask = mask;
        if (cnt === 1) break;
      }
    }

    const tmp = empties[idx];
    empties[idx] = empties[bestIdx];
    empties[bestIdx] = tmp;

    const [r, c] = empties[idx];
    const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
    let candidates = bestMask;
    while (candidates !== 0) {
      const bit = candidates & -candidates;
      candidates &= candidates - 1;
      const digit = 32 - Math.clz32(bit);
      board[r][c] = String(digit);
      rowMask[r] ^= bit;
      colMask[c] ^= bit;
      boxMask[b] ^= bit;
      if (dfs(idx + 1)) return true;
      board[r][c] = ".";
      rowMask[r] ^= bit;
      colMask[c] ^= bit;
      boxMask[b] ^= bit;
    }

    empties[bestIdx] = empties[idx];
    empties[idx] = tmp;
    return false;
  }

  return dfs(0);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SudokuBitmaskMRV {
    private static final int FULL = 0x1FF;

    public static boolean solveSudoku(char[][] board) {
        int[] rowMask = new int[9], colMask = new int[9], boxMask = new int[9];
        List<int[]> empties = new ArrayList<>();
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') {
                    empties.add(new int[]{r, c});
                } else {
                    int bit = 1 << (board[r][c] - '1');
                    int b = (r / 3) * 3 + (c / 3);
                    rowMask[r] |= bit;
                    colMask[c] |= bit;
                    boxMask[b] |= bit;
                }
            }
        }
        return dfs(board, 0, empties, rowMask, colMask, boxMask);
    }

    private static boolean dfs(char[][] board, int idx, List<int[]> empties,
                               int[] rowMask, int[] colMask, int[] boxMask) {
        if (idx == empties.size()) return true;
        int bestIdx = idx, bestMask = 0, minChoices = 10;
        for (int i = idx; i < empties.size(); i++) {
            int r = empties.get(i)[0], c = empties.get(i)[1];
            int b = (r / 3) * 3 + (c / 3);
            int mask = FULL & ~(rowMask[r] | colMask[c] | boxMask[b]);
            int cnt = Integer.bitCount(mask);
            if (cnt == 0) return false;
            if (cnt < minChoices) {
                minChoices = cnt;
                bestIdx = i;
                bestMask = mask;
                if (cnt == 1) break;
            }
        }
        Collections.swap(empties, idx, bestIdx);
        int r = empties.get(idx)[0], c = empties.get(idx)[1];
        int b = (r / 3) * 3 + (c / 3);
        int candidates = bestMask;
        while (candidates != 0) {
            int bit = candidates & -candidates;
            candidates &= candidates - 1;
            int digit = Integer.numberOfTrailingZeros(bit) + 1;
            board[r][c] = (char) ('0' + digit);
            rowMask[r] ^= bit;
            colMask[c] ^= bit;
            boxMask[b] ^= bit;
            if (dfs(board, idx + 1, empties, rowMask, colMask, boxMask)) return true;
            board[r][c] = '.';
            rowMask[r] ^= bit;
            colMask[c] ^= bit;
            boxMask[b] ^= bit;
        }
        Collections.swap(empties, idx, bestIdx);
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>
#include <vector>

class SudokuBitmaskMRV {
    static constexpr int FULL = 0x1FF;

    static int popcount(int x) {
        int c = 0;
        while (x) {
            x &= x - 1;
            ++c;
        }
        return c;
    }

public:
    bool solveSudoku(std::vector<std::vector<char>>& board) {
        int rowMask[9]{}, colMask[9]{}, boxMask[9]{};
        std::vector<std::pair<int, int>> empties;
        for (int r = 0; r < 9; ++r) {
            for (int c = 0; c < 9; ++c) {
                if (board[r][c] == '.') {
                    empties.emplace_back(r, c);
                } else {
                    int bit = 1 << (board[r][c] - '1');
                    int b = (r / 3) * 3 + (c / 3);
                    rowMask[r] |= bit;
                    colMask[c] |= bit;
                    boxMask[b] |= bit;
                }
            }
        }
        return dfs(board, 0, empties, rowMask, colMask, boxMask);
    }

private:
    bool dfs(std::vector<std::vector<char>>& board, size_t idx,
             std::vector<std::pair<int, int>>& empties,
             int rowMask[9], int colMask[9], int boxMask[9]) {
        if (idx == empties.size()) return true;
        size_t bestIdx = idx;
        int bestMask = 0, minChoices = 10;
        for (size_t i = idx; i < empties.size(); ++i) {
            auto [r, c] = empties[i];
            int b = (r / 3) * 3 + (c / 3);
            int mask = FULL & ~(rowMask[r] | colMask[c] | boxMask[b]);
            int cnt = popcount(mask);
            if (cnt == 0) return false;
            if (cnt < minChoices) {
                minChoices = cnt;
                bestIdx = i;
                bestMask = mask;
                if (cnt == 1) break;
            }
        }
        std::swap(empties[idx], empties[bestIdx]);
        auto [r, c] = empties[idx];
        int b = (r / 3) * 3 + (c / 3);
        int candidates = bestMask;
        while (candidates != 0) {
            int bit = candidates & -candidates;
            candidates &= candidates - 1;
            int digit = 1;
            for (int tmp = bit; tmp > 1; tmp >>= 1) ++digit;
            board[r][c] = static_cast<char>('0' + digit);
            rowMask[r] ^= bit;
            colMask[c] ^= bit;
            boxMask[b] ^= bit;
            if (dfs(board, idx + 1, empties, rowMask, colMask, boxMask)) return true;
            board[r][c] = '.';
            rowMask[r] ^= bit;
            colMask[c] ^= bit;
            boxMask[b] ^= bit;
        }
        std::swap(empties[idx], empties[bestIdx]);
        return false;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

import "math/bits"

func SolveSudokuMRV(board [][]byte) bool {
	const full = 0x1FF
	var rowMask, colMask, boxMask [9]uint16
	var empties [][2]int

	for r := 0; r < 9; r++ {
		for c := 0; c < 9; c++ {
			if board[r][c] == '.' {
				empties = append(empties, [2]int{r, c})
			} else {
				bit := uint16(1) << (board[r][c] - '1')
				b := (r/3)*3 + (c / 3)
				rowMask[r] |= bit
				colMask[c] |= bit
				boxMask[b] |= bit
			}
		}
	}

	var dfs func(idx int) bool
	dfs = func(idx int) bool {
		if idx == len(empties) {
			return true
		}
		bestIdx := idx
		var bestMask uint16
		minChoices := 10
		for i := idx; i < len(empties); i++ {
			r, c := empties[i][0], empties[i][1]
			b := (r/3)*3 + (c / 3)
			mask := uint16(full) & ^(rowMask[r] | colMask[c] | boxMask[b])
			cnt := bits.OnesCount16(mask)
			if cnt == 0 {
				return false
			}
			if cnt < minChoices {
				minChoices = cnt
				bestIdx = i
				bestMask = mask
				if cnt == 1 {
					break
				}
			}
		}

		empties[idx], empties[bestIdx] = empties[bestIdx], empties[idx]
		r, c := empties[idx][0], empties[idx][1]
		b := (r/3)*3 + (c / 3)
		candidates := bestMask
		for candidates != 0 {
			bit := candidates & -candidates
			candidates &= candidates - 1
			digit := byte(bits.TrailingZeros16(bit) + 1)
			board[r][c] = '0' + digit
			rowMask[r] ^= bit
			colMask[c] ^= bit
			boxMask[b] ^= bit
			if dfs(idx + 1) {
				return true
			}
			board[r][c] = '.'
			rowMask[r] ^= bit
			colMask[c] ^= bit
			boxMask[b] ^= bit
		}
		empties[idx], empties[bestIdx] = empties[bestIdx], empties[idx]
		return false
	}

	return dfs(0)
}
```

</details>


## 数独相关的常见面试变种

顺着数独求解器延展出去，还有两道非常值得顺手练掉的关联题。

第一道是**有效的数独（LC 36）**，不需要求解，只判断当前半成品盘面里已填数字有没有违反行、列或 3 × 3 宫格唯一性，用本章的 `box = Math.floor(r / 3) * 3 + Math.floor(c / 3)` 和三张掩码表一趟扫描就能在 $O(1)$ 内搞定。

第二道是**数独唯一解校验器**，只要把递归函数从「找到第 1 个解立刻 return true」改成「累计解数 `solutions++`，一旦 `solutions >= 2` 立刻剪枝停止」，就能直接用来写自己的数独出题生成器了。

## 回溯专题通关后的下一步学习路线

恭喜你把从全排列、组合、子集、分割回文串、网格单词搜索、N 皇后到数独求解器这 7 块回溯拼图全部拼齐了！接下来推荐按下面三条路径继续进阶。

第一步顺手回顾对比 [DFS vs 回溯深度对比](https://algo.codefather.cn/compare/dfs-vs-backtracking?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把搜索树上的「撤销状态」和图论上的「连通遍历」彻底融会贯通。

第二步顺势迈入跟回溯血缘最近、专门消灭重叠子问题的下一大专题 [动态规划](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，特别是当回溯搜索树里出现大量重复状态时，记忆化搜索就是从回溯通往动态规划的天然桥梁。

第三步把站内关联的几道硬核真题亲手刷一遍验收成果，推荐依次攻克 [N 皇后](https://algo.codefather.cn/problems/51-n-queens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [单词搜索](https://algo.codefather.cn/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把这一整套决策树与剪枝内功牢牢锁进自己的实战武器库。

## 配套 LeetCode 真题

- [#37 解数独](https://leetcode.cn/problems/sudoku-solver/) (Hard)
- [#36 有效的数独](https://leetcode.cn/problems/valid-sudoku/) (Medium)
- [#51 N 皇后](https://leetcode.cn/problems/n-queens/) (Hard)
- [#980 不同路径 III](https://leetcode.cn/problems/unique-paths-iii/) (Hard)

## 常见问题 (FAQ)

**Q: 为什么在数独回溯里，下层 dfs(idx + 1) 返回 true 时绝不能再把棋盘和约束表撤回？**

数独题目要求把唯一完整解直接原地写进 board 返回。一旦最深层填完末位空格返回 true，说明整张盘面已经完美填好；如果此时还顺手执行了 board[r][c] = '.' 的撤回逻辑，等递归退回到顶层时整个解答会被自己亲手全部擦光。

**Q: 如何用回溯算法验证一道自创数独是不是「唯一解」？**

把递归函数里的「找到就立刻 return true」改成维护计数器 solutions。每当 idx === empties.length 时把 solutions 加 1，并照常撤销继续搜下一个分支；一旦 solutions 达到 2 就立刻提前终止返回「多解」，全程不需要把所有多解都枚举完，效率极高。

**Q: 9 位位掩码里的 0x1FF 代表什么意思？**

0x1FF 换算成二进制正好是 9 个连续的 1（111111111，十进制 511），分别对应数字 1 到 9 这 9 个比特位。把行、列、宫格已用数字按位或在一起后取反，再与 0x1FF 按位与，就能屏蔽掉高位干扰位，精准留出所有合法的候选数字位。

**Q: MRV 启发式里每次递归都扫描剩余空格挑最小值，额外扫描不会拖慢速度吗？**

完全不会，反而是以极小线性代价换取指数级暴减！剩余空格最多只有几十个，每格算候选数只是 1 条位运算加 1 次轻量 popcount，扫一遍只花几十纳秒；而换来的收益是把动辄几十万次的无效分支树剪到只剩几十个节点，综合提速成百上千倍。

**Q: 标准 9 × 9 数独最少需要几个初始已知数字才能保证存在唯一解？**

2012 年数学家 Gary McGuire 等人借助大规模计算机穷举与数学证明得出结论，标准 9 × 9 数独至少需要 17 个初始已知数字才能存在唯一解，16 个及以下初始数字永远不可能构成唯一解数独。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
