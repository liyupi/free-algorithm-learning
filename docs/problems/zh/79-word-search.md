# #79 单词搜索 (Word Search)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/word-search/](https://leetcode.cn/problems/word-search/)

单词搜索在二维字母板上对每个格子启动深度优先回溯，利用原地临时占位标记与退出时恢复原字符来保证单条路径不重复访问且跨路径互不影响，时间复杂度为 O(m * n * 3^L)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(m * n * 3^L)` | `O(L)` |

## 题目核心要求

给你一张填满单个英文字母的二维棋盘和一个目标单词 word。你可以从任意格子出发，每步只能向上、下、左、右移动一格，且同一条搜索路径里不能重复踩同一个格子。请你判断棋盘上是否存在一条连续路径能按顺序拼出目标单词。

把这道题和前面的「岛屿数量」对照着看，你就能深刻体会「图遍历标记」与「网格回溯恢复」之间的关键区别。在岛屿数量里，一块陆地被沉掉变成海水以后就再也不需要变回陆地了，因为我们要找的是全局互不相交的连通分量；可是在单词搜索里，某条半路失败的探索路径踩过某个字母格子，并不意味着换一条路线就不能重新经过这个格子！

因此，这道题的核心解法是**网格上的深度优先回溯**。外层双重循环把棋盘上的每一个格子都当作潜在起点，只要某个起点的字母恰好匹配单词首字母，就立刻调用递归函数 `dfs(r, c, index)` 去匹配从 `word[index]` 开始的剩余字符。

在 `dfs(r, c, index)` 内部，我们按清晰的次序处理三件事。首先如果 `index === word.length`，说明所有字符都已经严丝合缝地对上了，直接返回真。其次如果当前坐标越界，或者格子里的字符不等于 `word[index]`（包括已被当前路径占用的占位符），就立刻返回假。

如果当前格子成功匹配上了 `word[index]`，我们就先用一个局部变量 `saved` 记下格子原本的字母，然后把格子原地临时改写成特殊标记 `'#'`（代表「当前路径正在踩着它，待会儿不许回头再踩」），接着依次向上、下、左、右四个相邻格子递归匹配 `index + 1`。不管四个方向最终有没有找到答案，在函数返回之前，我们都**务必把 `board[r][c]` 还原回原来的字母 `saved`**！正是这记原地标记与恢复，既帮我们省下了额外开辟 `visited` 二维数组的空间，又保证了每一条尝试路线互不干扰。如果某条分支提前返回了真，外层循环就能直接短路返回真，无需继续遍历剩下的起点。

## 手算推演示例

我们来跟踪一张 3 行 3 列的字母板：第一行是 C A T，第二行是 O R E，第三行是 P S D，目标单词是 "CARE"。

外层循环从 (0, 0) 开始，发现字母 'C' 恰好等于目标第 0 位 'C'，立刻进入 dfs(0, 0, 0)。算法把 (0, 0) 保存为 'C' 并临时改写成 '#'，接着试探四周寻找第 1 位 'A'：上方和左方越界，下方 (1, 0) 是 'O' 不匹配，右方 (0, 1) 正好是 'A'！

进入 dfs(0, 1, 1)，把 (0, 1) 临时改写成 '#'，试探四周寻找第 2 位 'R'：左方 (0, 0) 现在是 '#' 直接被拦住（绝不会往回踩），右方 (0, 2) 是 'T' 不匹配，下方 (1, 1) 正好是 'R'！

进入 dfs(1, 1, 2)，把 (1, 1) 临时改写成 '#'，试探四周寻找第 3 位 'E'：右方 (1, 2) 正好是 'E'！进入 dfs(1, 2, 3) 匹配成功后，再往下进入 index = 4，触发 `index === word.length` 返回真！随着递归逐层返回，一路把 (1, 2)、(1, 1)、(0, 1) 和 (0, 0) 全部完好无损地还原成原字母，最终输出真。假如目标换成 "CARAC"，在走到 'R' 以后想回头踩 (0, 1) 的 'A' 时会撞到 '#' 而失败，精准遵守了不能重复使用同一格子的规则。

**复杂度分析**: `O(m * n * 3^L)` / `O(L)` — 设棋盘共有 m * n 个格子，目标单词长度为 L。最坏情况下每个格子都可能作为起点启动搜索；第一步最多有 4 个方向，但此后由于不能立刻退回刚走来的上一个格子，每一步最多只剩 3 个有效延伸方向，因此总时间复杂度为 O(m * n * 3^L)。原地修改棋盘不需要额外访问矩阵，递归调用栈最大深度等于单词长度 L，空间复杂度为 O(L)。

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

**Q: 在最坏情况下（比如整张棋盘全是 'A'，单词是 'AAAAAB'），有什么实用剪枝能让搜索快很多？**

有两个非常高效的预处理剪枝：第一，先统计棋盘上各字母的出现频次，如果目标单词里某个字母的数量超过了棋盘总数，直接返回假；第二，比较单词首字母和尾字母在棋盘上谁出现得更少，如果尾字母更稀有，就把目标单词反转过来从稀有端开始搜，分支数会骤降。

**Q: 如果题目把单个单词换成一整张包含上千个单词的词典（单词搜索 II），还能逐个调用本题代码吗？**

逐个单词重复搜索整个棋盘会严重超时。进阶做法是先把整张词典放进前面刚实现过的前缀树（Trie）里，然后在棋盘上只做一次统一的深度优先回溯，沿着前缀树指针同步前进，一旦某个前缀不在树里就立刻剪枝停步。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
