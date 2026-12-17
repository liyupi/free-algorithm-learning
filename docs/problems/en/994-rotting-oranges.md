# #994 Rotting Oranges (腐烂的橘子)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/rotting-oranges/](https://leetcode.com/problems/rotting-oranges/)

Rotting Oranges is a textbook Multi-Source BFS: enqueue all initially rotten cells together, track remaining fresh oranges, and expand layer by layer per minute in O(m * n) time and O(m * n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | graph | `O(m * n)` | `O(m * n)` |

## Original Summary

Given a grid where 0 is empty, 1 is a fresh orange, and 2 is a rotten orange, every minute each rotten orange simultaneously rots all orthogonally adjacent fresh oranges. Return the minimum minutes until no fresh oranges remain, or -1 if any fresh orange is unreachable.

Although this grid looks similar to Number of Islands, plain DFS is the wrong tool here. We need the **minimum elapsed time**, and multiple initially rotten oranges spread outward simultaneously in lockstep—one concentric ring per minute.

That exact pattern is **Multi-Source BFS**. First scan the entire grid once: push every initially rotten cell (`2`) into the same queue as level 0, and count the total number of fresh oranges (`fresh`).

From there, each BFS layer represents exactly one elapsed minute. Using the loop guard `while (head < queue.length && fresh > 0)` avoids two notorious edge-case bugs at once: if there are zero fresh oranges from the start, we never enter the loop and immediately return `0`; and once the final fresh orange rots, we do not waste an extra trailing minute popping the last batch of rotten oranges that have nothing left to infect.

Inside each round, snapshot the current queue size, increment `minutes`, and pop every orange from that wave. Whenever an orthogonal neighbor holds `1`, immediately flip it to `2`, decrement `fresh`, and enqueue it for the next minute. After the loop terminates, return `minutes` if `fresh === 0`, otherwise return `-1` because at least one fresh orange sits isolated behind empty cells.

## Fresh Dry-Run Example

Let us trace a 3×3 grid with two simultaneous rotten sources: row 0 is `2 1 0`, row 1 is `1 1 1`, and row 2 is `0 0 2`.

The initial scan counts `fresh = 4` at `(0,1), (1,0), (1,1), (1,2)` and seeds the queue with both sources `[(0,0), (2,2)]`. `minutes = 0`.

Minute 1 (`fresh = 4 > 0`, layer size `2`): `minutes` becomes `1`. Popping `(0,0)` rots `(0,1)` and `(1,0)` (`fresh = 2`). Popping `(2,2)` rots `(1,2)` (`fresh = 1`). The queue now holds `[(0,1), (1,0), (1,2)]`, leaving only `(1,1)` fresh.

Minute 2 (`fresh = 1 > 0`, layer size `3`): `minutes` becomes `2`. Popping `(0,1)` rots `(1,1)` (`fresh = 0`). Popping `(1,0)` and `(1,2)` finds no remaining fresh neighbors. The loop guard sees `fresh === 0` and exits cleanly, returning `2`.

**Complexity**: `O(m * n)` / `O(m * n)` — The initial scan takes O(m * n), and every cell enters and leaves the BFS queue at most once with 4 neighbor checks, yielding O(m * n) time. The queue holds up to O(m * n) coordinates in the worst case.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: Why should the answer be 0 instead of -1 when there are no fresh oranges at all?**

The goal is reaching zero fresh oranges. When `fresh` starts at 0, the target state already holds at minute 0, and checking `fresh > 0` in the loop guard handles this edge case automatically.

**Q: How else can you track elapsed minutes without snapshotting layer sizes?**

You can enqueue triples `[r, c, time]` starting at `time = 0`, pushing infected neighbors with `time + 1` and tracking the maximum timestamp seen. Both approaches are equivalent, though layer-size snapshotting keeps the queue payloads smaller.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
