# #200 岛屿数量 (Number of Islands)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/number-of-islands/](https://leetcode.cn/problems/number-of-islands/)

岛屿数量本质上是求二维网格中四方向连通分量的个数：遍历网格遇到陆地时计数加一并启动深度优先或广度优先洪水填充标记整座岛屿，时间与最坏空间复杂度均为 O(m * n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | graph | `O(m * n)` | `O(m * n)` |

![#200 岛屿数量 Whiteboard](../../../assets/whiteboard/prob-islands-zh.jpg)

## 题目核心要求

给你一张由字符 '1'（代表陆地）和 '0'（代表海水）组成的二维网格地图。如果两块陆地在上下左右四个方向上直接相邻，它们就属于同一座岛屿（斜对角不算相连）。假设网格四周之外全都是海水，请你数出地图上一共有多少座独立的岛屿。

可以把这道题想象成你拿着一张航拍海图，要统计海面上究竟漂着几座岛屿。如果你只用双层循环逐个格子去看，每看到一个 '1' 就把计数器加 1，那显然会把同一座大岛上的几十块陆地重复数几十遍。我们需要解决的核心问题很明确：每当我们第一次踩到一座新岛屿的某块陆地，就必须把这座岛屿相连的所有陆地一次性全部标记掉，这样外层循环往后遍历时，才不会把同一座岛再数第二遍。

把网格看成一张隐式的无向图，每个格子最多和上下左右四个邻居相连，这个「标记整座岛屿」的动作其实就是图论里最经典的连通分量搜索，形象点说叫「洪水填充」或者「沉岛法」。我们按行按列遍历整个网格，只要发现当前格子是 '1'，就说明我们遇到了一座从未探索过的新岛屿，于是立刻把岛屿总数加 1，然后马上从这个格子启动一次深度优先搜索。

在深度优先搜索函数里，我们先把越界或者已经是 '0' 的格子直接过滤返回；只要当前格子是有效的陆地 '1'，我们就当场把它改写成 '0'，相当于把这块陆地沉进水里，随后再递归去探索它的上、下、左、右四个相邻格子。整趟递归结束以后，刚才那座岛屿的所有陆地都已经变成了 '0'，外层循环继续向前遍历时就不会再重复触发计数。

这里有两个实战细节值得一提。第一，修改格子的动作一定要放在递归调用四个邻居之前，否则相邻的两块陆地会你找我、我找你，瞬间陷入无限死循环。第二，如果面试官要求绝对不能修改原始输入网格，我们只需要把原地改 '0' 换成一张同样大小的布尔访问数组，思路和复杂度完全一致。

## 手算推演示例

我们用一张 3 行 4 列的网格来手算整个沉岛过程：第一行是 1 1 0 0，第二行是 0 1 0 1，第三行是 1 0 0 1。

外层循环首先在 (0, 0) 遇到陆地 '1'，岛屿计数增加到 1。我们从 (0, 0) 启动深度优先搜索，依次把 (0, 0)、右边的 (0, 1) 以及它下方的 (1, 1) 全部改写成 '0'。注意左下角的 (2, 0) 和 (1, 1) 只是斜对角挨着，不在上下左右四个方向里，因此这一轮不会碰到 (2, 0)。

外层循环继续向后遍历，跳过已被沉掉的格子和原本的海水，直到在 (1, 3) 再次发现 '1'。岛屿计数增加到 2，深度优先搜索将 (1, 3) 和它下方的 (2, 3) 全部改写成 '0'。

外层循环来到第三行，在 (2, 0) 发现最后一块孤立的陆地 '1'。岛屿计数增加到 3，深度优先搜索把 (2, 0) 改写成 '0'，四周没有相连陆地，随即返回。整个网格遍历结束，算法输出岛屿数量 3。

**复杂度分析**: `O(m * n)` / `O(m * n)` — 外层双重循环会访问全部 m * n 个格子一次，而每块陆地最多被洪水填充沉没一次并检查其四个邻居，因此总时间复杂度是 O(m * n)。最坏情况下整张地图全是陆地，深度优先搜索的递归栈深度可能达到 m * n，因此空间复杂度为 O(m * n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def num_islands(grid: list[list[str]]) -> int:
    if not grid or not grid[0]:
        return 0
    rows, cols = len(grid), len(grid[0])
    islands = 0

    def dfs(r: int, c: int) -> None:
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != "1":
            return
        grid[r][c] = "0"
        dfs(r - 1, c)
        dfs(r + 1, c)
        dfs(r, c - 1)
        dfs(r, c + 1)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                islands += 1
                dfs(r, c)
    return islands
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function numIslands(grid) {
  if (!grid.length || !grid[0].length) return 0;
  const rows = grid.length;
  const cols = grid[0].length;
  let islands = 0;

  function dfs(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== "1") {
      return;
    }
    grid[r][c] = "0";
    dfs(r - 1, c);
    dfs(r + 1, c);
    dfs(r, c - 1);
    dfs(r, c + 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        islands++;
        dfs(r, c);
      }
    }
  }
  return islands;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function numIslands(grid: string[][]): number {
  if (grid.length === 0 || grid[0].length === 0) return 0;
  const rows = grid.length;
  const cols = grid[0].length;
  let islands = 0;

  function dfs(r: number, c: number): void {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== "1") {
      return;
    }
    grid[r][c] = "0";
    dfs(r - 1, c);
    dfs(r + 1, c);
    dfs(r, c - 1);
    dfs(r, c + 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        islands++;
        dfs(r, c);
      }
    }
  }
  return islands;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int numIslands(char[][] grid) {
        if (grid == null || grid.length == 0) return 0;
        int rows = grid.length;
        int cols = grid[0].length;
        int islands = 0;

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == '1') {
                    islands++;
                    dfs(grid, r, c, rows, cols);
                }
            }
        }
        return islands;
    }

    private void dfs(char[][] grid, int r, int c, int rows, int cols) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') {
            return;
        }
        grid[r][c] = '0';
        dfs(grid, r - 1, c, rows, cols);
        dfs(grid, r + 1, c, rows, cols);
        dfs(grid, r, c - 1, rows, cols);
        dfs(grid, r, c + 1, rows, cols);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
using namespace std;

class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        if (grid.empty() || grid[0].empty()) return 0;
        int rows = static_cast<int>(grid.size());
        int cols = static_cast<int>(grid[0].size());
        int islands = 0;

        for (int r = 0; r < rows; ++r) {
            for (int c = 0; c < cols; ++c) {
                if (grid[r][c] == '1') {
                    ++islands;
                    dfs(grid, r, c, rows, cols);
                }
            }
        }
        return islands;
    }

private:
    void dfs(vector<vector<char>>& grid, int r, int c, int rows, int cols) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') {
            return;
        }
        grid[r][c] = '0';
        dfs(grid, r - 1, c, rows, cols);
        dfs(grid, r + 1, c, rows, cols);
        dfs(grid, r, c - 1, rows, cols);
        dfs(grid, r, c + 1, rows, cols);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func numIslands(grid [][]byte) int {
	if len(grid) == 0 || len(grid[0]) == 0 {
		return 0
	}
	rows, cols := len(grid), len(grid[0])
	islands := 0

	var dfs func(r, c int)
	dfs = func(r, c int) {
		if r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1' {
			return
		}
		grid[r][c] = '0'
		dfs(r-1, c)
		dfs(r+1, c)
		dfs(r, c-1)
		dfs(r, c+1)
	}

	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			if grid[r][c] == '1' {
				islands++
				dfs(r, c)
			}
		}
	}
	return islands
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果地图非常大而且全是陆地，递归 DFS 会不会导致栈溢出？**

确实有可能。如果网格规模达到几千乘几千并且连成一片，递归深度可能突破默认调用栈上限。工程上这时应该改用队列实现广度优先搜索，它的最坏队列长度只有 O(min(m, n))，而且完全没有栈溢出风险。

**Q: BFS 写法里，为什么一定要在「入队时」而不是「出队时」把陆地改成 '0'？**

如果你等到出队时才标记，同一块陆地可能会被左邻居和上邻居连续推进队列两次，在大型开放区域里重复入队会呈指数级暴涨，直接导致超时或内存溢出。入队前立刻标记才能保证每个格子最多入队一次。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
