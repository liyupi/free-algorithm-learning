# 网格单词搜索 (Word Search (Grid Backtracking))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

网格单词搜索是在二维字符矩阵中从任意格子出发、沿上下左右四个相邻方向连续移动，判断能否不重复踩踏同一格子而拼出目标单词的经典矩阵回溯算法。它在递归进入格子时原地把字符改写成占位符 `#` 防止回头，退出分支时再原样还原字母，零额外标记矩阵就能完成路径状态维护。

它的核心特点是能把回溯模板无缝搬到二维网格上，且配合字符频次预检、稀有端反转剪枝以及前缀树多词联搜可以大幅压低指数级搜索分支；最坏情况下时间复杂度为 O(mn · 3^L)，其中 L 为目标单词长度。

文字益智游戏拼词引擎、EDA 电路板局部绕线试探、OCR 像素骨架笔画路径追踪和战棋游戏地形技能连击预览，底层都离不开二维网格回溯。新手最先要记住的直觉就是「矩阵寻路回溯与岛屿连通块 DFS 的根本分水岭在于，寻路走进死胡同退出时，必须把格子的访问标记撤销还原，不能永久封死」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(mn · 3^L)` | `O(L)` | `O(mn · 3^L)` |

![网格单词搜索 Whiteboard Diagram](../../../../assets/whiteboard/wordSearch-zh.jpg)

## 玩报纸字母连连看认清网格回溯

鱼皮小时候特别喜欢玩报纸角落里的「字母连连看」找词游戏。方格纸上横着竖着填满了英文字母，规则很简单，你可以从任意一个格子落笔，每次只能朝上、下、左、右挪到紧挨着的邻居格，一笔画下来不能踩回自己刚走过的格子，看看能不能按顺序连出目标单词 `"ABCCED"`。

把方格纸放进计算机里，它就是一个 $m \times n$ 的二维字符数组 `board`。

从每个坐标 `(r, c)` 出发，只要当前格子字母恰好等于目标单词的第 `idx` 位字符，我们就站在原地朝四个方向试探下一步，匹配 `idx + 1`；只要有一条路线一路把 `idx` 推进到单词末尾，立刻宣布找到；要是四条路全碰壁，就老老实实退回上一步换个方向继续试。

这套把一维决策树搬到二维平面四叉分支上的套路，就是面试矩阵题最高频的骨架，**网格单词搜索（Word Search）**。

## 为什么必须撤销访问标记

很多刚做完 [岛屿数量](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的同学第一次写网格单词搜索，最容易踩进一个隐蔽大坑，走过某个格子后把它标成已访问，离开时却忘了恢复原样。

![岛屿数量 DFS 永久沉岛标记对比网格单词搜索退出分支必须擦除 # 恢复字母](../../../../assets/whiteboard/wordSearch-restore-vs-island-zh.jpg)

不妨用反例看透这两者的本质差别。在岛屿数量里，我们的目标是数清有几片互不相连的陆地。只要某个陆地格子被 [深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 淹过一次，它就已经归属当前岛屿，整趟程序再也不需要重新踏上它，所以永久标成水格（`'0'`）天经地义。

网格单词搜索完全是另一回事！假设你要找单词 `"ABCE"`，一条早期试探路线先经过了中间的格子 `(1, 2)`（字母 `'C'`），随后在下一步撞了南墙失败退回。如果不把 `(1, 2)` 的占用标记撤掉，等一会儿另一条真正正确的路线拐弯走到 `(1, 2)` 时，会误以为这个格子还在被占着而错失唯一正解！

**岛屿计数关注「连通区域有没有被访问过」，标记永久保留；网格寻路关注「当前这条路径有没有重复踩自己」，退出分支必须立刻擦除脚印。**

而且我们连额外的 `visited[m][n]` 布尔矩阵都省了。进入格子 `(r, c)` 之前，把原字母临时存在局部变量 `saved = board[r][c]` 里，原地把 `board[r][c]` 改成绝不会出现在词典里的哨兵字符 `'#'`；等四个方向递归全返回之后，立刻写回 `board[r][c] = saved`。既保住了原矩阵干干净净不被破坏，又把额外空间压到了递归深度 $O(L)$。

## 慢动作追踪匹配与复杂度拆解

拿经典 3 行 4 列字符网格 `[['A','B','C','E'], ['S','F','C','S'], ['A','D','E','E']]` 搜索 `"ABCCED"` 走一遍慢动作，留意第 4 步遇到死胡同时怎么撤回 `'#'` 改道向下。

| 步骤 | 坐标 `(r, c)` | 匹配下标 `idx` | 格子字符与动作 | 路径状态 |
| --- | --- | --- | --- | --- |
| 第 1 步 | `(0, 0)` | `0` (`'A'`) | 命中 `'A'`，原地标 `'#'` | 尝试四邻，右移到 `(0, 1)` |
| 第 2 步 | `(0, 1)` | `1` (`'B'`) | 命中 `'B'`，原地标 `'#'` | 右移到 `(0, 2)` |
| 第 3 步 | `(0, 2)` | `2` (`'C'`) | 命中 `'C'`，原地标 `'#'` | 试右 `(0, 3)` 为 `'E'` 失败，改下移 `(1, 2)` |
| 第 4 步 | `(1, 2)` | `3` (`'C'`) | 命中 `'C'`，原地标 `'#'` | 试左 `'F'`、试右 `'S'` 均不匹配，改下移 `(2, 2)` |
| 第 5 步 | `(2, 2)` | `4` (`'E'`) | 命中 `'E'`，原地标 `'#'` | 试右 `(2, 3)` 为 `'E'` 失败，改左移 `(2, 1)` |
| 第 6 步 | `(2, 1)` | `5` (`'D'`) | 命中末位 `'D'`，全部匹配成功 | 层层返回 `true`，同时一路把所有 `'#'` 还原 |

为什么网格单词搜索的最坏时间复杂度是 $O(m \cdot n \cdot 3^L)$，并不是 $O(m \cdot n \cdot 4^L)$ 呢？

算一下每个格子的真实出度就豁然开朗。除了第一步起点最多往 4 个方向试探之外，只要往前迈出一步，你刚刚离开的那个父格子已经被贴上了 `'#'` 封条，绝不可能原路踩回去。因此后面每一步最多只有 **3 个** 合法方向可以分支，整棵搜索树深度为单词长度 $L$，单个起点最坏分支上界就是 $3^L$，乘上全部 $m \cdot n$ 个可能起点就是 $O(m \cdot n \cdot 3^L)$。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 时间复杂度（最坏） | $O(m \cdot n \cdot 3^L)$ | 共 $m \cdot n$ 个起点，除首步外每层最多 3 个未访邻居，深 $L$ |
| 额外空间复杂度 | $O(L)$ | 原地修改 `'#'` 省掉 `visited` 表，仅占递归调用栈深度 $L$ |
| 单字剪枝加速 | 频次预检 + 稀有端反转 | 网格缺字母直接 $O(mn)$ 秒拒；首字母泛滥时倒转单词从尾搜 |
| 多字批量加速 | 前缀树（Trie）联合回溯 | 一次遍历同时匹配上万个词，共享公共前缀并动态剪掉空叶子 |

## 两条让单字搜索快十倍的实战剪枝

如果网格里几乎全是 `'A'`，只有右下角藏着一个 `'B'`，而目标单词是 `"AAAAAAB"`，老老实实从 `'A'` 搜起会把整个矩阵里的 `'A'` 翻个底朝天才能发现走不到 `'B'`。工程和刷题里只需加两招极轻量的预处理，就能瞬间破解这类恶意用例。

第一招叫**字符频次预检**。启动回溯前先花 $O(mn + L)$ 扫一遍网格和单词，统计 26 个字母各自出现了几次。只要发现单词里某个字母的需求量超过网格里的总存量（比如要找 3 个 `'Z'` 但网格只有 1 个），连 DFS 门都不用进，直接秒返 `false`。

第二招叫**稀有端反转技巧**。对比一下目标单词首字母 `word[0]` 和尾字母 `word[L - 1]` 在整个网格里各自的出现次数。如果网格里有 200 个 `'A'` 却只有 1 个 `'B'`，找 `"AAAAAAB"` 和把单词翻过来找 `"BAAAAAA"` 的答案完全等价！只要 `count(word[0]) > count(word[L - 1])`，干脆把单词原地反转再搜，搜索起点瞬间从 200 个锐减成 1 个，耗时直降几个数量级。

## 遇到成千上万个单词怎么借前缀树提速

单单词搜索已经很顺手了，可面试官马上会抛出进阶难题（LC 212 单词搜索 II），给你一张 $12 \times 12$ 的字母盘面和一本包含 3 万个单词的词典，找出盘面上**所有**能拼出来的单词。

![网格搜索与前缀树 Trie 指针同步推进并在无匹配子节点时立刻剪枝](../../../../assets/whiteboard/wordSearch-trie-prune-zh.jpg)

如果傻傻把 3 万个词挨个套进单单词回溯跑 3 万遍，光重复走公共前缀（比如 `"app"`、`"apple"`、`"apply"`）就能把 CPU 烧冒烟。

真正的杀手锏是把所有待查单词提前塞进一棵 [前缀树（Trie）](https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。回溯搜索只从网格出发跑**一趟**，每迈进一个格子 `ch`，立刻沿着当前 Trie 节点的 `children[ch]` 往下同步走一步。如果 `children[ch]` 是空的，说明词典里压根没有任何单词以当前路径为前缀，整条路线当场剪掉！

更有意思的是「找到即剪枝」细节。每当走到一个挂着完整单词的 Trie 叶子节点，立刻把单词收进结果集并把该节点的 `word` 标记清空（防止重复收录同一单词）；如果发现这颗节点下面已经没有任何其他子节点了，顺手把这条光秃秃的枝丫从父节点摘除，越搜词典越瘦，速度越跑越快。

## 真实工程里网格回溯都在干什么

二维网格上的带撤回路径试探，在游戏、工业软件和计算机视觉里有着极高的实战出镜率。

文字益智游戏（如经典的 Boggle、Wordscapes）的关卡校验与提示引擎就是原汁原味的落地场景。玩家在 $4 \times 4$ 字母盘上滑动手指拼词时，服务端利用 Trie 加网格回溯在几毫秒内算出该盘面能拼出的全部合法高分单词，既能实时验证玩家操作，也能用来自动生成难度均衡的每日题库。

电子设计自动化（EDA）里的 PCB 电路板局部绕线也会用到带约束的网格回溯。在引脚密集的局部布线区域，当全局快速布线算法遇到死锁通道时，局部绕线器会把拥挤区域离散成二维网格，用深度受限的四方向回溯试探无交叉连通路径，撞到阻挡层立刻撤回印记换邻格绕行。

OCR 手写识别与工业视觉质检在提取二值化像素骨架后，常把待匹配的特征笔画段抽象成网格路径模板，沿着像素邻域回溯追踪局部连通笔画序列，遇到噪点分叉立刻回退恢复状态。

策略战棋类游戏客户端的「连击技能路径预览」同样是网格回溯。当玩家鼠标悬停在角色身上查看 5 步移动力内经过特定地形增益格的合法走法时，引擎在局部网格上跑深度受限回溯就能实时把可达路线高亮画在地图上。

## 动手实现单字原地回溯与前缀树多词联搜

下面通过两份递进代码工坊，把从单单词网格回溯（LC 79）到前缀树驱动的多词联合搜索（LC 212）一次练通。

### 1、原地标记与稀有端反转单字搜索（LC 79）

第一份代码采用原地写入 `'#'` 与撤回还原的零额外空间技巧，并融入了字符频次预检与稀有端反转剪枝，同时在自测里专门校验回溯结束后原网格是否完好无损。

#### 💻 原地标记与稀有端反转单字搜索（LC 79）

<details open>
<summary><b>Python</b></summary>

```python
from collections import Counter

def exist(board: list[list[str]], word: str) -> bool:
    m, n = len(board), len(board[0])
    board_cnt = Counter(ch for row in board for ch in row)
    if any(board_cnt[ch] < cnt for ch, cnt in Counter(word).items()):
        return False
    if board_cnt[word[0]] > board_cnt[word[-1]]:
        word = word[::-1]

    def dfs(r: int, c: int, idx: int) -> bool:
        if board[r][c] != word[idx]:
            return False
        if idx == len(word) - 1:
            return True
        saved = board[r][c]
        board[r][c] = "#"
        found = False
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and board[nr][nc] != "#":
                if dfs(nr, nc, idx + 1):
                    found = True
                    break
        board[r][c] = saved
        return found

    return any(dfs(r, c, 0) for r in range(m) for c in range(n))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function exist(board, word) {
  const m = board.length;
  const n = board[0].length;
  if (word.length > m * n) return false;

  // 1. 字符频次预检：网格字母存量不够直接秒拒
  const boardFreq = new Map();
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      boardFreq.set(board[r][c], (boardFreq.get(board[r][c]) || 0) + 1);
    }
  }
  const wordFreq = new Map();
  for (const ch of word) {
    const need = (wordFreq.get(ch) || 0) + 1;
    if (need > (boardFreq.get(ch) || 0)) return false;
    wordFreq.set(ch, need);
  }

  // 2. 稀有端反转：若首字母在网格里更泛滥，翻转单词从更稀有的尾字母搜起
  let target = word;
  if ((boardFreq.get(word[0]) || 0) > (boardFreq.get(word[word.length - 1]) || 0)) {
    target = word.split("").reverse().join("");
  }

  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function dfs(r, c, idx) {
    if (board[r][c] !== target[idx]) return false;
    if (idx === target.length - 1) return true;

    // 原地标记 '#' 防止当前路径回头重复踩格
    const saved = board[r][c];
    board[r][c] = "#";
    let found = false;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] !== "#") {
        if (dfs(nr, nc, idx + 1)) {
          found = true;
          break;
        }
      }
    }
    // 无论成败一律恢复原字符，绝不污染原网格
    board[r][c] = saved;
    return found;
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
}

const board = [
  ["A", "B", "C", "E"],
  ["S", "F", "C", "S"],
  ["A", "D", "E", "E"],
];
const snapshotBefore = JSON.stringify(board);

const t1 = exist(board, "ABCCED");
const t2 = exist(board, "SEE");
const t3 = exist(board, "ABCB"); // 同一格子不能踩两次，必须 false
const restoredClean = JSON.stringify(board) === snapshotBefore;

console.log('搜索 "ABCCED":', t1, '| "SEE":', t2, '| "ABCB":', t3);
console.log("回溯后原网格完好无损:", restoredClean);

const ok = t1 === true && t2 === true && t3 === false && restoredClean;
console.log(ok ? "✅ 网格单词搜索原地回溯自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function exist(board: string[][], word: string): boolean {
  const m = board.length;
  const n = board[0].length;
  const dirs: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function dfs(r: number, c: number, idx: number): boolean {
    if (board[r][c] !== word[idx]) return false;
    if (idx === word.length - 1) return true;
    const saved = board[r][c];
    board[r][c] = "#";
    let found = false;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] !== "#") {
        if (dfs(nr, nc, idx + 1)) {
          found = true;
          break;
        }
      }
    }
    board[r][c] = saved;
    return found;
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class WordSearchBasic {
    private static final int[][] DIRS = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

    public static boolean exist(char[][] board, String word) {
        int m = board.length, n = board[0].length;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (dfs(board, word, r, c, 0)) return true;
            }
        }
        return false;
    }

    private static boolean dfs(char[][] board, String word, int r, int c, int idx) {
        if (board[r][c] != word.charAt(idx)) return false;
        if (idx == word.length() - 1) return true;
        char saved = board[r][c];
        board[r][c] = '#';
        boolean found = false;
        for (int[] d : DIRS) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < board.length && nc >= 0 && nc < board[0].length && board[nr][nc] != '#') {
                if (dfs(board, word, nr, nc, idx + 1)) {
                    found = true;
                    break;
                }
            }
        }
        board[r][c] = saved;
        return found;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>

class WordSearchBasic {
public:
    bool exist(std::vector<std::vector<char>>& board, const std::string& word) {
        int m = static_cast<int>(board.size());
        int n = static_cast<int>(board[0].size());
        for (int r = 0; r < m; ++r) {
            for (int c = 0; c < n; ++c) {
                if (dfs(board, word, r, c, 0)) return true;
            }
        }
        return false;
    }

private:
    bool dfs(std::vector<std::vector<char>>& board, const std::string& word,
             int r, int c, size_t idx) {
        if (board[r][c] != word[idx]) return false;
        if (idx + 1 == word.size()) return true;
        char saved = board[r][c];
        board[r][c] = '#';
        static constexpr int dr[4] = {-1, 1, 0, 0};
        static constexpr int dc[4] = {0, 0, -1, 1};
        bool found = false;
        for (int k = 0; k < 4; ++k) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr >= 0 && nr < static_cast<int>(board.size()) &&
                nc >= 0 && nc < static_cast<int>(board[0].size()) &&
                board[nr][nc] != '#') {
                if (dfs(board, word, nr, nc, idx + 1)) {
                    found = true;
                    break;
                }
            }
        }
        board[r][c] = saved;
        return found;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func ExistWord(board [][]byte, word string) bool {
	m, n := len(board), len(board[0])
	dirs := [4][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}

	var dfs func(r, c, idx int) bool
	dfs = func(r, c, idx int) bool {
		if board[r][c] != word[idx] {
			return false
		}
		if idx == len(word)-1 {
			return true
		}
		saved := board[r][c]
		board[r][c] = '#'
		found := false
		for _, d := range dirs {
			nr, nc := r+d[0], c+d[1]
			if nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] != '#' {
				if dfs(nr, nc, idx+1) {
					found = true
					break
				}
			}
		}
		board[r][c] = saved
		return found
	}

	for r := 0; r < m; r++ {
		for c := 0; c < n; c++ {
			if dfs(r, c, 0) {
				return true
			}
		}
	}
	return false
}
```

</details>


### 2、前缀树联合网格回溯多词搜索（LC 212）

第二份代码将词典构建成轻量级 Trie，单趟网格遍历同步推进 Trie 指针，并在收录单词后立即清空 `node.word` 防重以及动态裁剪空叶子分支。切到 JavaScript 标签页点击运行即可看到完整自测结果。

#### 💻 前缀树（Trie）联合多词搜索与空枝剪枝（LC 212）

<details open>
<summary><b>Python</b></summary>

```python
def find_words(board: list[list[str]], words: list[str]) -> list[str]:
    WORD_KEY = "$"
    trie: dict = {}
    for w in words:
        node = trie
        for ch in w:
            node = node.setdefault(ch, {})
        node[WORD_KEY] = w

    m, n = len(board), len(board[0])
    res: list[str] = []

    def dfs(r: int, c: int, parent: dict) -> None:
        ch = board[r][c]
        curr = parent.get(ch)
        if curr is None:
            return
        match = curr.pop(WORD_KEY, None)
        if match is not None:
            res.append(match)
        board[r][c] = "#"
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and board[nr][nc] != "#":
                dfs(nr, nc, curr)
        board[r][c] = ch
        # 动态剪掉已经搜空的 Trie 叶子分支
        if not curr:
            parent.pop(ch)

    for r in range(m):
        for c in range(n):
            dfs(r, c, trie)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findWords(board, words) {
  const root = { children: Object.create(null), word: null, count: 0 };
  for (const w of words) {
    let node = root;
    for (const ch of w) {
      if (!node.children[ch]) {
        node.children[ch] = { children: Object.create(null), word: null, count: 0 };
        node.count++;
      }
      node = node.children[ch];
    }
    node.word = w;
  }

  const m = board.length;
  const n = board[0].length;
  const res = [];
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function dfs(r, c, parent) {
    const ch = board[r][c];
    const curr = parent.children[ch];
    if (!curr) return;

    if (curr.word !== null) {
      res.push(curr.word);
      // 清空已收录词防重复，但不提前 return，继续寻找更长前缀词
      curr.word = null;
    }

    board[r][c] = "#";
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] !== "#") {
        dfs(nr, nc, curr);
      }
    }
    board[r][c] = ch;

    // 关键优化：该 Trie 分支已经没有任何剩余词，立刻从父节点摘除剪枝
    if (curr.count === 0 && curr.word === null) {
      delete parent.children[ch];
      parent.count--;
    }
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      dfs(r, c, root);
    }
  }
  return res;
}

const grid = [
  ["o", "a", "a", "n"],
  ["e", "t", "a", "e"],
  ["i", "h", "k", "r"],
  ["i", "f", "l", "v"],
];
const found = findWords(grid, ["oath", "pea", "eat", "rain", "oaths", "oat"]).sort();
console.log("一趟 Trie 联搜命中单词:", JSON.stringify(found));

const ok = JSON.stringify(found) === '["eat","oat","oath"]';
console.log(ok ? "✅ Trie 联合多词搜索自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface TrieNode {
  children: Record<string, TrieNode>;
  word: string | null;
  count: number;
}

export function findWords(board: string[][], words: string[]): string[] {
  const root: TrieNode = { children: Object.create(null), word: null, count: 0 };
  for (const w of words) {
    let node = root;
    for (const ch of w) {
      if (!node.children[ch]) {
        node.children[ch] = { children: Object.create(null), word: null, count: 0 };
        node.count++;
      }
      node = node.children[ch];
    }
    node.word = w;
  }

  const m = board.length;
  const n = board[0].length;
  const res: string[] = [];
  const dirs: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function dfs(r: number, c: number, parent: TrieNode): void {
    const ch = board[r][c];
    const curr = parent.children[ch];
    if (!curr) return;
    if (curr.word !== null) {
      res.push(curr.word);
      curr.word = null;
    }
    board[r][c] = "#";
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] !== "#") {
        dfs(nr, nc, curr);
      }
    }
    board[r][c] = ch;
    if (curr.count === 0 && curr.word === null) {
      delete parent.children[ch];
      parent.count--;
    }
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      dfs(r, c, root);
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class WordSearchTrie {
    static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        String word;
        int childCount;
    }

    private static final int[][] DIRS = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

    public static List<String> findWords(char[][] board, String[] words) {
        TrieNode root = new TrieNode();
        for (String w : words) {
            TrieNode node = root;
            for (char ch : w.toCharArray()) {
                int idx = ch - 'a';
                if (node.children[idx] == null) {
                    node.children[idx] = new TrieNode();
                    node.childCount++;
                }
                node = node.children[idx];
            }
            node.word = w;
        }
        List<String> res = new ArrayList<>();
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) {
                dfs(board, r, c, root, res);
            }
        }
        return res;
    }

    private static void dfs(char[][] board, int r, int c, TrieNode parent, List<String> res) {
        char ch = board[r][c];
        int idx = ch - 'a';
        TrieNode curr = parent.children[idx];
        if (curr == null) return;
        if (curr.word != null) {
            res.add(curr.word);
            curr.word = null;
        }
        board[r][c] = '#';
        for (int[] d : DIRS) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < board.length && nc >= 0 && nc < board[0].length && board[nr][nc] != '#') {
                dfs(board, nr, nc, curr, res);
            }
        }
        board[r][c] = ch;
        if (curr.childCount == 0 && curr.word == null) {
            parent.children[idx] = null;
            parent.childCount--;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <array>
#include <string>
#include <vector>

class WordSearchTrie {
    struct Node {
        std::array<int, 26> next{};
        std::string word;
        int childCount = 0;
        Node() { next.fill(-1); }
    };

public:
    std::vector<std::string> findWords(std::vector<std::vector<char>>& board,
                                       const std::vector<std::string>& words) {
        std::vector<Node> pool(1);
        for (const auto& w : words) {
            int u = 0;
            for (char ch : w) {
                int idx = ch - 'a';
                if (pool[u].next[idx] == -1) {
                    pool[u].next[idx] = static_cast<int>(pool.size());
                    pool[u].childCount++;
                    pool.emplace_back();
                }
                u = pool[u].next[idx];
            }
            pool[u].word = w;
        }

        std::vector<std::string> res;
        int m = static_cast<int>(board.size());
        int n = static_cast<int>(board[0].size());
        for (int r = 0; r < m; ++r) {
            for (int c = 0; c < n; ++c) {
                dfs(board, r, c, 0, pool, res);
            }
        }
        return res;
    }

private:
    void dfs(std::vector<std::vector<char>>& board, int r, int c, int parent,
             std::vector<Node>& pool, std::vector<std::string>& res) {
        char ch = board[r][c];
        int idx = ch - 'a';
        int curr = pool[parent].next[idx];
        if (curr == -1) return;
        if (!pool[curr].word.empty()) {
            res.push_back(pool[curr].word);
            pool[curr].word.clear();
        }
        board[r][c] = '#';
        static constexpr int dr[4] = {-1, 1, 0, 0};
        static constexpr int dc[4] = {0, 0, -1, 1};
        for (int k = 0; k < 4; ++k) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr >= 0 && nr < static_cast<int>(board.size()) &&
                nc >= 0 && nc < static_cast<int>(board[0].size()) &&
                board[nr][nc] != '#') {
                dfs(board, nr, nc, curr, pool, res);
            }
        }
        board[r][c] = ch;
        if (pool[curr].childCount == 0 && pool[curr].word.empty()) {
            pool[parent].next[idx] = -1;
            pool[parent].childCount--;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

type trieNode struct {
	children   [26]*trieNode
	word       string
	childCount int
}

func FindWords(board [][]byte, words []string) []string {
	root := &trieNode{}
	for _, w := range words {
		node := root
		for i := 0; i < len(w); i++ {
			idx := w[i] - 'a'
			if node.children[idx] == nil {
				node.children[idx] = &trieNode{}
				node.childCount++
			}
			node = node.children[idx]
		}
		node.word = w
	}

	m, n := len(board), len(board[0])
	dirs := [4][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}
	var res []string

	var dfs func(r, c int, parent *trieNode)
	dfs = func(r, c int, parent *trieNode) {
		ch := board[r][c]
		idx := ch - 'a'
		curr := parent.children[idx]
		if curr == nil {
			return
		}
		if curr.word != "" {
			res = append(res, curr.word)
			curr.word = ""
		}
		board[r][c] = '#'
		for _, d := range dirs {
			nr, nc := r+d[0], c+d[1]
			if nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] != '#' {
				dfs(nr, nc, curr)
			}
		}
		board[r][c] = ch
		if curr.childCount == 0 && curr.word == "" {
			parent.children[idx] = nil
			parent.childCount--
		}
	}

	for r := 0; r < m; r++ {
		for c := 0; c < n; c++ {
			dfs(r, c, root)
		}
	}
	return res
}
```

</details>


## 网格搜索的常见变种与下一步路线

顺着二维矩阵回溯往下延伸，你还会碰到黄金矿工（LC 1219，四方向回溯收集沿途数值最大和）、不同路径 III（LC 980，要求不重不漏走遍所有可通行空格抵达终点）以及结合 [DFS vs 回溯深度对比](https://algo.codefather.cn/compare/dfs-vs-backtracking?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里强调的状态复原场景。

1. 马上挑战经典棋盘约束满足难题 [N 皇后问题](https://algo.codefather.cn/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，学习用主副对角线公式把冲突检测压缩到 $O(1)$。
2. 补齐 [前缀树（Trie）](https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 底层结构，并顺便刷一遍 [实现 Trie](https://algo.codefather.cn/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 让多词联搜功力翻倍。
3. 亲手刷一遍站内热题 [单词搜索](https://algo.codefather.cn/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [岛屿数量](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把「撤销标记的回溯」和「永久标记的连通块 DFS」彻底刻进肌肉记忆。

## 配套 LeetCode 真题

- [#79 单词搜索](https://leetcode.cn/problems/word-search/) (Medium)
- [#212 单词搜索 II](https://leetcode.cn/problems/word-search-ii/) (Hard)
- [#200 岛屿数量](https://leetcode.cn/problems/number-of-islands/) (Medium)
- [#1219 黄金矿工](https://leetcode.cn/problems/path-with-maximum-gold/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么单单词搜索里把首字母出现次数多的单词反转着搜，能大幅提速？**

网格搜索需要在矩阵里寻找所有等于 word[0] 的起点展开递归。如果网格里有 100 个 'A' 却只有 1 个 'B'，正着搜 "AAAAAAB" 要从 100 个起点各自展开深层分支；把单词翻成 "BAAAAAA" 反向搜等价于找同一条路径，但起点直接从 100 个缩到 1 个，几乎瞬间结束。

**Q: 网格回溯原地把 board[r][c] 改成 '#' 标记访问，会不会破坏调用方的原始数据？**

只要在递归返回前（无论返回 true 还是 false）都严格执行 board[r][c] = saved，函数结束时网格会 100% 恢复成调用前的模样。需要特别留心的是多线程并发读取同一只读矩阵的场景，此时就不应原地改写，而应使用线程私有的 visited 布尔数组。

**Q: 网格单词搜索能不能用 BFS 广度优先搜索来做？**

非常不推荐。因为每条候选路径各自占用不同的已访问格子集合，不能像最短路 BFS 那样共享一份全局 visited 表。强行用 BFS 意味着队列里每个状态都得携带一整份独立路径集合的拷贝，内存和时间开销远超轻量原地回溯。

**Q: 如果题目允许沿着八个方向（含斜向对角线）连词，代码怎么改？**

主体回溯框架一行都不用动，只需把四方向偏移数组 [[-1,0],[1,0],[0,-1],[0,1]] 扩充成包含 4 条斜向的 8 方向数组即可。此时每个格子除父格外的最大分支数从 3 变成 7，最坏时间复杂度变为 O(m · n · 7^L)。

**Q: 单词搜索 II 里为什么要在 Trie 上动态删除已经搜空的叶子节点？**

一旦某个分支下的所有词典单词都已经被找到并清空了 node.word，这棵空子树如果还留在 Trie 里，后续从其他网格起点出发的搜索还是会一头扎进去白跑一圈。及时把空子节点从父节点删除后，随着词典逐渐被找完，剩余搜索空间会越缩越小，在稠密盘面上常能提速几倍到十几倍。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
