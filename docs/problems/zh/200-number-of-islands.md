# #200 岛屿数量 (Number of Islands)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/number-of-islands/](https://leetcode.cn/problems/number-of-islands/)

岛屿数量（LC 200）本质上是统计二维网格中四方向连通分量的个数，遍历遇到陆地时计数加 1 并立即启动 DFS 或 BFS 沉岛标记，时间与最坏空间复杂度均为 O(m * n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | graph | `O(m * n)` | `O(m * n)` |

![#200 岛屿数量 Whiteboard](../../../assets/whiteboard/prob-islands-zh.jpg)

## 题目核心要求

给你一张由字符「1」（代表陆地）和「0」（代表海水）组成的二维网格地图。如果两块陆地在上下左右四个方向上紧挨着，它们就属于同一座岛屿（斜对角不算相连）。假设网格外面全是海水，请你数出地图上一共有多少座独立的岛屿。

想象你手里拿着一张航拍海图，要数一数海面上到底漂着几座岛。要是你直接拿两层循环逐格扫描，每看到一块陆地 `'1'` 就把计数加 `1`，那同一座大岛上的几十块陆地肯定会被重复数几十遍！

所以这道题的核心思路特别清晰，每当我们第一次踩到一座新岛的某块陆地，就必须立刻把整座岛相连的陆地一次性全部标记掉。这样外层循环继续往后扫描时，才不会把同一座岛再数第二遍。

把整张网格看成一张隐式无向图，每个格子最多和上下左右四个邻居相连。这个「把整座岛一口气全标完」的动作，就是图论里最经典的连通分量搜索，江湖人称「洪水填充」，或者更形象点叫**「沉岛法」**。

我们按行按列遍历整个网格，只要撞见当前格子是 `'1'`，就说明脚下踩到了从未数过的新岛屿。我们马上把岛屿总数加 `1`，接着原地启动一次深度优先搜索。

进入深度优先搜索函数后，只要发现当前坐标越界，或者格子已经是海水 `'0'`，就直接返回。只要格子还是陆地 `'1'`，我们就当场把它改写成 `'0'`，相当于把这块陆地沉进水里，然后再递归探索它的上、下、左、右四个相邻格子。

等这一整趟递归跑完，刚才那座岛的所有陆地都已经沉成 `'0'` 了，外层循环继续往前扫，绝不会再重复触发计数。

动手写代码时，记牢两个实战细节就好。把格子改成 `'0'` 的动作一定要写在递归四个邻居之前，不然相邻的两块陆地会你找我、我找你，瞬间卡成无限死循环。

另外如果面试官要求绝对不能改动原始输入网格，我们只要把原地改 `'0'` 换成一张同样大小的布尔访问数组 `visited`，逻辑和复杂度完全不变。

## 手算推演示例

我们拿一张 3 行 4 列的网格手算一遍沉岛过程，第 1 行是 `1 1 0 0`，第 2 行是 `0 1 0 1`，第 3 行是 `1 0 0 1`。

外层循环一开始在 `(0, 0)` 踩到陆地 `'1'`，岛屿计数立刻变成 `1`。我们从 `(0, 0)` 启动深度优先搜索，顺藤摸瓜把 `(0, 0)`、右边的 `(0, 1)` 以及下面的 `(1, 1)` 统统改成 `'0'`。注意左下角的 `(2, 0)` 和 `(1, 1)` 只是斜对角碰头，不在上下左右四个方向里，所以这一轮不会动到 `(2, 0)`。

外层循环继续往后扫，跳过沉掉的陆地和原本的海水，直到在 `(1, 3)` 再次撞见 `'1'`。岛屿计数加到 `2`，深度优先搜索把 `(1, 3)` 和下面的 `(2, 3)` 一起沉成 `'0'`。

外层循环来到第 3 行，在 `(2, 0)` 发现最后一块孤零零的陆地 `'1'`。岛屿计数加到 `3`，深度优先搜索把 `(2, 0)` 改成 `'0'`，四周全是海水直接返回。整张地图扫描完毕，算法输出岛屿数量 `3`。

**复杂度分析**: `O(m * n)` / `O(m * n)` — 外层双层循环会遍历全部 m * n 个格子一次，每块陆地最多被洪水填充沉没一次并检查四个方向，所以总时间复杂度是 O(m * n)。最坏情况下整张图全是陆地，递归调用栈深度可能达到 m * n，空间复杂度也是 O(m * n)。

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

**Q: 如果地图特别大而且全是陆地，递归 DFS 会不会直接爆栈？**

真有可能！一旦网格大到几千乘几千还连成一整片，递归深度很容易撞穿默认调用栈上限。工程里遇到这种情况，直接换成队列写广度优先搜索就行，最坏队列长度只有 O(min(m, n))，而且完全不用怕爆栈。

**Q: 用 BFS 写这道题时，为什么一定要在「入队时」就把陆地改成 `'0'`，不能等到「出队时」再改？**

要是拖到出队时才标记，同一块陆地会被左邻居和上邻居连续塞进队列好几次。在大型空旷陆地上，重复入队次数会呈指数级飙升，直接超时或爆内存，所以在入队前当场标记才能保证每个格子最多进队一次。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
