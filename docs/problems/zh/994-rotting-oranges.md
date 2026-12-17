# #994 腐烂的橘子 (Rotting Oranges)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/rotting-oranges/](https://leetcode.cn/problems/rotting-oranges/)

腐烂的橘子是典型的多源广度优先搜索问题：先把全部初始腐烂橘子同时入队并统计新鲜橘子总数，再按分钟逐层扩散并维护剩余新鲜计数，时间为 O(m * n)，空间为 O(m * n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | graph | `O(m * n)` | `O(m * n)` |

## 题目核心要求

给你一个表示水果箱的二维网格：0 代表空格子，1 代表新鲜橘子，2 代表腐烂橘子。每过 1 分钟，所有腐烂橘子会同时把上下左右四个方向紧挨着的新鲜橘子传染变腐烂。请你算出至少需要多少分钟箱子里才会不再剩下新鲜橘子；如果有些新鲜橘子永远不可能被传染到，请返回 -1。

这道题和上一题「岛屿数量」长得很像，都是四方向网格扩散，但千万别随手套用深度优先搜索。为什么呢？因为题目要求的是「最少经过几分钟全部腐烂」，而且箱子里一开始可能同时存在好几个腐烂橘子，它们在同一分钟里是并驾齐驱、同步向外传染的。深度优先搜索只会沿着某一个源头一条路走到黑，根本没法直接反映多个源头齐头并进的最短时间波次。

要把「多处同时按分钟一圈一圈扩散」精确模拟出来，最契合的算法叫做**多源广度优先搜索**。它的操作方法出奇地直观：一开始我们先完整遍历一遍网格，把**所有**初始就是腐烂状态（值为 2）的橘子坐标统统放进同一个队列里，同时顺手统计箱子里一共有多少个新鲜橘子（记作 fresh）。

把所有源头都装进队列以后，我们就按照标准的按层广度优先搜索来推进时间。每一轮外层循环恰好对应「过去了 1 分钟」：我们先锁住当前队列里的烂橘子个数，把它们逐个取出，检查每个烂橘子的上下左右四个邻居。只要遇到一个新鲜橘子（值为 1），我们就当场把它改成 2（防止同一分钟里被别的烂橘子重复入队），把剩余新鲜橘子计数 fresh 减 1，再把它推进队列准备在下一分钟继续向外传染。

处理完当前层之后，还有一个非常容易写错多算 1 分钟的边界细节。如果最后一轮从队列里取出的烂橘子四周已经没有任何新鲜橘子可传染，这一轮其实并没有真正消耗新的传染分钟数！因此最干净的循环条件写成 `while (head < queue.length && fresh > 0)`：只要还有新鲜橘子没腐烂、并且队列里还有能继续扩散的源头，我们就把分钟数加 1 并推进整整一轮扩散。当循环结束时，如果 `fresh === 0` 就说明大功告成，直接返回累计的分钟数（就算一开始根本没有新鲜橘子，循环一次也不进，自然正确返回 0）；如果 `fresh > 0`，说明有新鲜橘子被空格子隔绝成了孤岛，永远不会被传染，直接返回 -1。

## 手算推演示例

我们来演练一个包含两个初始腐烂源头的 3 行 3 列箱子：第一行是 2 1 0，第二行是 1 1 1，第三行是 0 0 2。

预处理遍历完整个网格后，我们发现新鲜橘子 fresh 一共有 4 个，分别是 (0, 1)、(1, 0)、(1, 1) 和 (1, 2)；队列里同时装进了左上角和右下角两个腐烂源头 [(0, 0), (2, 2)]，经过时间 minutes 初始为 0。

进入第 1 轮循环（fresh = 4 > 0），分钟数增加到 1，当前层长度是 2。我们先取出 (0, 0)，它把右边的 (0, 1) 和下方的 (1, 0) 传染变烂并入队，fresh 降到 2；紧接着同一分钟里取出 (2, 2)，它把上方的 (1, 2) 传染变烂并入队，fresh 降到 1。此时队列里剩下 [(0, 1), (1, 0), (1, 2)]，箱子里唯一还新鲜的只剩正中央的 (1, 1)。

进入第 2 轮循环（fresh = 1 > 0），分钟数增加到 2，当前层长度是 3。我们取出第一个 (0, 1)，它立刻把下方的 (1, 1) 传染变烂并入队，fresh 降到 0；随后取出 (1, 0) 和 (1, 2)，它们四周都已经没有新鲜橘子了。这一轮结束回到循环条件判断时，发现 fresh 已经等于 0，循环立即终止并返回准确的最短时间 2 分钟。

**复杂度分析**: `O(m * n)` / `O(m * n)` — 初始化遍历整个网格耗时 O(m * n)，随后的多源广度优先搜索中，每个橘子最多入队一次、出队一次，并检查 4 个相邻方向，因此总时间复杂度为 O(m * n)。队列最坏情况下可能存放几乎所有格子，空间复杂度为 O(m * n)。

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

**Q: 如果箱子里一个新鲜橘子都没有（全是 0 或者全是 2），为什么返回值应该是 0 而不是 -1？**

题目问的是「经过多少分钟后箱子里不再有新鲜橘子」。如果一开始就没有新鲜橘子，第 0 分钟时条件就已经成立了。我们的循环条件检查了 fresh > 0，因此直接跳过循环并正确返回 0。

**Q: 如果不按层锁住队列长度，怎么在多源 BFS 里记录每个橘子腐烂的具体时间？**

我们可以在队列元素里把坐标和时间打包成一个三元组 [r, c, time]，初始源头的时间都是 0，每传染一个新邻居就以 time + 1 入队，并不断刷新最大时间。两种写法本质完全一致，按层锁长度的版本代码更精简。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
