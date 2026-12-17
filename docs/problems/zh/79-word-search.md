# #79 单词搜索 (Word Search)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/word-search/](https://leetcode.cn/problems/word-search/)

单词搜索（LC 79）在二维字母板上对每个格子启动深度优先回溯，靠原地临时占位标记与退出时恢复原字符确保单条路径不走回头路且跨分支互不干扰，时间复杂度 O(m * n * 3^L)，空间 O(L)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(m * n * 3^L)` | `O(L)` |

## 题目核心要求

给你一张填满单个英文字母的二维棋盘和一个目标单词 word。你可以从任意格子出发，每步只能往上、下、左、右走一格，而且同一条路径里不能重复踩同一个格子。请你判断棋盘上存不存在一条连续路径，能按顺序拼出这个单词。

把这道题和前面的「岛屿数量」摆一块儿看，你立马就能分清「普通图遍历标记」和「网格回溯恢复」的本质差别。

在岛屿数量里，一块陆地沉成海水就永远不用变回来了，因为我们要数的是互不相连的岛屿。可在单词搜索里，就像鱼皮玩连字寻宝游戏，前面那条路线试到一半碰壁退回来了，刚踩过的字母格子必须原封不动还回去，不然换条新路线经过它时就找不到了！

所以这道题的招牌解法就是**网格上的深度优先回溯**。外层双层循环把棋盘上每个格子轮流当起点，只要某个格子的字母正好对上单词开头 `word[0]`，就马上启动 `dfs(r, c, 0)` 去顺藤摸瓜匹配后面的字母。

走进 `dfs(r, c, index)` 以后，我们按顺序把好三道关。要是 `index === word.length`，说明整串字母已经严丝合缝全对上了，直接返回 `true` 报喜！

要是当前坐标越界，或者格子里的字母对不上 `word[index]`（包括已经被当前路径踩住的占位符），立刻返回 `false` 掉头。

如果当前格子成功对上了 `word[index]`，我们就先拿局部变量 `saved` 记下格子原本的字母，再原地把它临时改成特殊记号 `'#'`，意思就是「当前这条路线正在踩着它，待会儿绝不许回头再踩」。接着我们向上、下、左、右四个相邻格子递归匹配 `index + 1`。

**不管四个方向最后成没成，函数返回前都务必把 `board[r][c]` 还原成原来的字母 `saved`！**

靠着这一手原地占位加恢复，我们既省下了额外开辟二维 `visited` 数组的内存，又保证了每条探索分支互不串味。只要某条路线提前返回了 `true`，外层循环也能立刻短路收工，不用傻傻把剩下起点全跑完。

## 手算推演示例

我们来跟一张 3 行 3 列的字母板，第 1 行是 `C A T`，第 2 行是 `O R E`，第 3 行是 `P S D`，目标单词是 `"CARE"`。

外层循环从 `(0, 0)` 起步，发现 `'C'` 刚好对上第 `0` 位 `'C'`，立刻进入 `dfs(0, 0, 0)`。程序把 `(0, 0)` 备份成 `'C'` 并临时改成 `'#'`，接着试探四周找第 `1` 位 `'A'`，上和左越界，下面 `(1, 0)` 是 `'O'` 不对，右边 `(0, 1)` 正好是 `'A'`！

进入 `dfs(0, 1, 1)`，把 `(0, 1)` 临时改成 `'#'`，四周找第 `2` 位 `'R'`。左边 `(0, 0)` 现在是 `'#'` 直接被拦住（绝不会往回踩），右边 `(0, 2)` 是 `'T'` 不对，下面 `(1, 1)` 正好是 `'R'`！

进入 `dfs(1, 1, 2)`，把 `(1, 1)` 临时改成 `'#'`，往右一眼就撞见 `(1, 2)` 的 `'E'`！进入 `dfs(1, 2, 3)` 匹配成功后再往下走到 `index = 4`，触发 `index === word.length` 返回 `true`！

随着递归一层层退回，程序顺手把 `(1, 2)`、`(1, 1)`、`(0, 1)` 和 `(0, 0)` 全都完好无损还原成原字母，最终返回 `true`。要是目标换成 `"CARAC"`，走到 `'R'` 后想回头踩 `(0, 1)` 的 `'A'` 时会迎面撞上 `'#'` 失败，严严实实守住了「单条路径不重复踩格子」的规矩。

**复杂度分析**: `O(m * n * 3^L)` / `O(L)` — 设棋盘有 m * n 个格子，单词长度为 L。最坏每个格子都可能当起点，第一步最多 4 个方向，但后面因为不能立刻退回刚走来的格子，每步最多只剩 3 个方向，所以总时间复杂度是 O(m * n * 3^L)。原地改棋盘省去了额外访问矩阵，递归栈最深等于单词长度 L，空间复杂度是 O(L)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def exist(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])

    def dfs(r: int, c: int, index: int) -> bool:
        if index == len(word):
            return True
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[index]:
            return False

        saved = board[r][c]
        board[r][c] = "#"

        found = (
            dfs(r - 1, c, index + 1)
            or dfs(r + 1, c, index + 1)
            or dfs(r, c - 1, index + 1)
            or dfs(r, c + 1, index + 1)
        )

        board[r][c] = saved
        return found

    for r in range(rows):
        for c in range(cols):
            if board[r][c] == word[0] and dfs(r, c, 0):
                return True
    return False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function exist(board, word) {
  const rows = board.length;
  const cols = board[0].length;

  function dfs(r, c, index) {
    if (index === word.length) return true;
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[index]) {
      return false;
    }

    const saved = board[r][c];
    board[r][c] = "#";

    const found =
      dfs(r - 1, c, index + 1) ||
      dfs(r + 1, c, index + 1) ||
      dfs(r, c - 1, index + 1) ||
      dfs(r, c + 1, index + 1);

    board[r][c] = saved;
    return found;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] === word[0] && dfs(r, c, 0)) {
        return true;
      }
    }
  }
  return false;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function exist(board: string[][], word: string): boolean {
  const rows = board.length;
  const cols = board[0].length;

  function dfs(r: number, c: number, index: number): boolean {
    if (index === word.length) return true;
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[index]) {
      return false;
    }

    const saved = board[r][c];
    board[r][c] = "#";

    const found =
      dfs(r - 1, c, index + 1) ||
      dfs(r + 1, c, index + 1) ||
      dfs(r, c - 1, index + 1) ||
      dfs(r, c + 1, index + 1);

    board[r][c] = saved;
    return found;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] === word[0] && dfs(r, c, 0)) {
        return true;
      }
    }
  }
  return false;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public boolean exist(char[][] board, String word) {
        int rows = board.length;
        int cols = board[0].length;

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (board[r][c] == word.charAt(0) && dfs(board, word, r, c, 0)) {
                    return true;
                }
            }
        }
        return false;
    }

    private boolean dfs(char[][] board, String word, int r, int c, int index) {
        if (index == word.length()) return true;
        if (
            r < 0 || r >= board.length ||
            c < 0 || c >= board[0].length ||
            board[r][c] != word.charAt(index)
        ) {
            return false;
        }

        char saved = board[r][c];
        board[r][c] = '#';

        boolean found =
            dfs(board, word, r - 1, c, index + 1) ||
            dfs(board, word, r + 1, c, index + 1) ||
            dfs(board, word, r, c - 1, index + 1) ||
            dfs(board, word, r, c + 1, index + 1);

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
using namespace std;

class Solution {
public:
    bool exist(vector<vector<char>>& board, const string& word) {
        int rows = static_cast<int>(board.size());
        int cols = static_cast<int>(board[0].size());

        for (int r = 0; r < rows; ++r) {
            for (int c = 0; c < cols; ++c) {
                if (board[r][c] == word[0] && dfs(board, word, r, c, 0)) {
                    return true;
                }
            }
        }
        return false;
    }

private:
    bool dfs(vector<vector<char>>& board, const string& word, int r, int c, size_t index) {
        if (index == word.size()) return true;
        if (r < 0 || r >= static_cast<int>(board.size()) ||
            c < 0 || c >= static_cast<int>(board[0].size()) ||
            board[r][c] != word[index]) {
            return false;
        }

        char saved = board[r][c];
        board[r][c] = '#';

        bool found =
            dfs(board, word, r - 1, c, index + 1) ||
            dfs(board, word, r + 1, c, index + 1) ||
            dfs(board, word, r, c - 1, index + 1) ||
            dfs(board, word, r, c + 1, index + 1);

        board[r][c] = saved;
        return found;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func exist(board [][]byte, word string) bool {
	rows, cols := len(board), len(board[0])

	var dfs func(r, c, index int) bool
	dfs = func(r, c, index int) bool {
		if index == len(word) {
			return true
		}
		if r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] != word[index] {
			return false
		}

		saved := board[r][c]
		board[r][c] = '#'

		found := dfs(r-1, c, index+1) ||
			dfs(r+1, c, index+1) ||
			dfs(r, c-1, index+1) ||
			dfs(r, c+1, index+1)

		board[r][c] = saved
		return found
	}

	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			if board[r][c] == word[0] && dfs(r, c, 0) {
				return true
			}
		}
	}
	return false
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 遇到最坏数据（比如满屏都是 `'A'`，单词是 `'AAAAAB'`），有什么实用剪枝能提速一大截？**

有两个特别管用的小技巧。一个是先数一遍棋盘上各字母出现的次数，只要目标单词里某个字母的需求量超过了棋盘库存，直接返回 `false`；另一个是比一下单词首字母和尾字母在棋盘上谁更稀缺，尾字母更稀缺就把单词倒过来搜，一开局就能砍掉海量无用分支。

**Q: 如果题目把单个单词换成上千个单词的大词典（单词搜索 II），还能挨个调本题代码吗？**

挨个单词重复扫整张棋盘肯定超时。进阶做法是先把整个词典装进前面刚学的前缀树（Trie）里，再在棋盘上只跑一次统一的深度优先回溯，一边走格子一边顺着前缀树指针往下走，一旦发现当前前缀在树里压根儿不存在，直接剪枝停步。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
