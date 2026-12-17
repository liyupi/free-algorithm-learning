# #994 腐烂的橘子 (Rotting Oranges)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/rotting-oranges/](https://leetcode.cn/problems/rotting-oranges/)

腐烂的橘子（LC 994）是经典的多源广度优先搜索题，先把所有初始腐烂橘子同时入队并统计新鲜总数，再按分钟逐层扩散并维护剩余计数，时间与空间复杂度均为 O(m * n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | graph | `O(m * n)` | `O(m * n)` |

## 题目核心要求

给你一个代表水果箱的二维网格，数字 0 表示空格子，1 表示新鲜橘子，2 表示腐烂橘子。每过 1 分钟，所有腐烂橘子会同时把上下左右紧挨着的新鲜橘子传染变烂。请你算出至少过几分钟箱子里才会不再剩下新鲜橘子，如果有些新鲜橘子永远传染不到，就返回 -1。

鱼皮以前在家里囤水果就踩过这种雷，箱子里只要坏了一两颗橘子，没过几天旁边挨着的全都跟着遭殃。

这道题长得和上一题「岛屿数量」特别像，都是四方向网格扩散，但你千万别顺手套深度优先搜索！

为什么呢？因为题目算的是「最少过几分钟全部腐烂」，而且箱子里一开始可能同时有好几颗坏橘子，它们在同一分钟里是并驾齐驱、同步向外传染的。深度优先搜索只会揪着一个源头一条路扎到底，根本算不对多个源头齐头并进的最短时间。

要把「多处源头同时按分钟一圈圈往外扩」精确模拟出来，最对口的套路叫做**多源广度优先搜索**。

操作起来出奇地直观。我们先完整遍历一遍网格，把**所有**初始就是烂橘子（值为 `2`）的坐标统统塞进同一个队列里，当成第 0 分钟的出发点，顺手数出箱子里一共有多少个新鲜橘子，记作 `fresh`。

源头全进队之后，我们就套用标准的按层广度优先搜索来推演时间，每一轮外层循环刚好对应「过去了 1 分钟」。我们先锁住当前队列里的烂橘子个数，把它们逐个取出，检查上下左右四个邻居。

只要撞见一个新鲜橘子（值为 `1`），我们就当场把它改成 `2`（防着同一分钟被其他烂橘子重复入队），把 `fresh` 减 `1`，再把它推进队尾准备下一分钟继续传染。

这里还有一个超容易多算 1 分钟的边界坑。如果最后一轮取出来的烂橘子四周早就没有新鲜橘子了，这一轮其实根本没花新的传染时间！

**所以循环条件直接写成 `while (head < queue.length && fresh > 0)` 最省心。** 只要还有新鲜橘子并且队列里还有能扩散的源头，我们才把分钟数加 `1` 并推演一整层。

等循环结束，如果 `fresh === 0` 就说明全部传染完了，直接返回累计分钟数（哪怕一开始就没新鲜橘子，循环压根儿不进，自然返回 `0`）。如果 `fresh > 0`，说明还有新鲜橘子被空格子挡成了孤岛，永远坏不了，直接返回 `-1`。

## 手算推演示例

我们拿一个带两个初始烂橘子的 3 行 3 列箱子来推演，第 1 行是 `2 1 0`，第 2 行是 `1 1 1`，第 3 行是 `0 0 2`。

预处理扫完一遍网格，我们数出新鲜橘子 `fresh = 4`，位置在 `(0, 1)`、`(1, 0)`、`(1, 1)` 和 `(1, 2)`。队列里同时装进了左上角和右下角两个源头 `[(0, 0), (2, 2)]`，时间 `minutes` 初始为 `0`。

进入第 1 轮循环（`fresh = 4 > 0`），`minutes` 加到 `1`，当前层长度是 `2`。我们先取出 `(0, 0)`，它把右边的 `(0, 1)` 和下方的 `(1, 0)` 传染变烂并入队，`fresh` 降到 `2`；同一分钟再取出 `(2, 2)`，它把上方的 `(1, 2)` 传染变烂并入队，`fresh` 降到 `1`。

第 1 轮结束后，队列里排着 `[(0, 1), (1, 0), (1, 2)]`，箱子里只剩正中间的 `(1, 1)` 还新鲜。

进入第 2 轮循环（`fresh = 1 > 0`），`minutes` 加到 `2`，当前层长度是 `3`。取出第一个 `(0, 1)` 时，它立刻把下面的 `(1, 1)` 传染变烂并入队，`fresh` 归零；随后取出 `(1, 0)` 和 `(1, 2)`，四周都没新鲜橘子了。回到循环条件一看 `fresh === 0`，循环当场停住，准确返回最短时间 `2` 分钟。

**复杂度分析**: `O(m * n)` / `O(m * n)` — 预处理扫一遍网格需要 O(m * n) 时间，随后的多源广度优先搜索里，每个橘子最多入队一次、出队一次并查看四个邻居，总时间复杂度是 O(m * n)。队列最坏可能存下接近全部格子，空间复杂度也是 O(m * n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque


def oranges_rotting(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    queue: deque[tuple[int, int]] = deque()
    fresh = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1

    dirs = ((-1, 0), (1, 0), (0, -1), (0, 1))
    minutes = 0

    while queue and fresh > 0:
        minutes += 1
        for _ in range(len(queue)):
            r, c = queue.popleft()
            for dr, dc in dirs:
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    queue.append((nr, nc))

    return minutes if fresh == 0 else -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function orangesRotting(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const queue = [];
  let fresh = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) {
        queue.push([r, c]);
      } else if (grid[r][c] === 1) {
        fresh++;
      }
    }
  }

  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  let minutes = 0;
  let head = 0;

  while (head < queue.length && fresh > 0) {
    const levelSize = queue.length - head;
    minutes++;
    for (let i = 0; i < levelSize; i++) {
      const [r, c] = queue[head++];
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2;
          fresh--;
          queue.push([nr, nc]);
        }
      }
    }
  }

  return fresh === 0 ? minutes : -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function orangesRotting(grid: number[][]): number {
  const rows = grid.length;
  const cols = grid[0].length;
  const queue: Array<[number, number]> = [];
  let fresh = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) {
        queue.push([r, c]);
      } else if (grid[r][c] === 1) {
        fresh++;
      }
    }
  }

  const dirs: Array<[number, number]> = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  let minutes = 0;
  let head = 0;

  while (head < queue.length && fresh > 0) {
    const levelSize = queue.length - head;
    minutes++;
    for (let i = 0; i < levelSize; i++) {
      const [r, c] = queue[head++];
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2;
          fresh--;
          queue.push([nr, nc]);
        }
      }
    }
  }

  return fresh === 0 ? minutes : -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int orangesRotting(int[][] grid) {
        int rows = grid.length;
        int cols = grid[0].length;
        Deque<int[]> queue = new ArrayDeque<>();
        int fresh = 0;

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == 2) {
                    queue.offer(new int[]{r, c});
                } else if (grid[r][c] == 1) {
                    fresh++;
                }
            }
        }

        int[][] dirs = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};
        int minutes = 0;

        while (!queue.isEmpty() && fresh > 0) {
            int levelSize = queue.size();
            minutes++;
            for (int i = 0; i < levelSize; i++) {
                int[] cell = queue.poll();
                for (int[] d : dirs) {
                    int nr = cell[0] + d[0];
                    int nc = cell[1] + d[1];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2;
                        fresh--;
                        queue.offer(new int[]{nr, nc});
                    }
                }
            }
        }

        return fresh == 0 ? minutes : -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <queue>
#include <utility>
#include <vector>
using namespace std;

class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        int rows = static_cast<int>(grid.size());
        int cols = static_cast<int>(grid[0].size());
        queue<pair<int, int>> q;
        int fresh = 0;

        for (int r = 0; r < rows; ++r) {
            for (int c = 0; c < cols; ++c) {
                if (grid[r][c] == 2) {
                    q.push({r, c});
                } else if (grid[r][c] == 1) {
                    ++fresh;
                }
            }
        }

        const int dirs[4][2] = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};
        int minutes = 0;

        while (!q.empty() && fresh > 0) {
            int levelSize = static_cast<int>(q.size());
            ++minutes;
            for (int i = 0; i < levelSize; ++i) {
                auto [r, c] = q.front();
                q.pop();
                for (const auto& d : dirs) {
                    int nr = r + d[0];
                    int nc = c + d[1];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2;
                        --fresh;
                        q.push({nr, nc});
                    }
                }
            }
        }

        return fresh == 0 ? minutes : -1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func orangesRotting(grid [][]int) int {
	rows, cols := len(grid), len(grid[0])
	type cell struct{ r, c int }
	queue := []cell{}
	fresh := 0

	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			if grid[r][c] == 2 {
				queue = append(queue, cell{r, c})
			} else if grid[r][c] == 1 {
				fresh++
			}
		}
	}

	dirs := [4][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}
	minutes := 0

	for len(queue) > 0 && fresh > 0 {
		levelSize := len(queue)
		minutes++
		for i := 0; i < levelSize; i++ {
			cur := queue[0]
			queue = queue[1:]
			for _, d := range dirs {
				nr, nc := cur.r+d[0], cur.c+d[1]
				if nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1 {
					grid[nr][nc] = 2
					fresh--
					queue = append(queue, cell{nr, nc})
				}
			}
		}
	}

	if fresh == 0 {
		return minutes
	}
	return -1
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 箱子里如果一颗新鲜橘子都没有（全是 0 或全是 2），为什么应该返回 0，不能返回 -1？**

题目问的是「过几分钟后箱子里不再剩下新鲜橘子」。如果一开始就没有新鲜橘子，第 0 分钟时目标就已经达成了，而且我们的循环条件判了 `fresh > 0`，会直接跳过循环稳稳返回 0。

**Q: 如果不按层锁住队列长度，多源 BFS 还能怎么记录每个橘子变烂的分钟数？**

我们可以在队列里把坐标和时间打包成三元组 `[r, c, time]`，初始烂橘子的时间全是 0，每传染一个新邻居就带着 `time + 1` 入队，顺手刷新最大时间。两种做法本质完全一样，按层锁长度的版本代码更利落。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
