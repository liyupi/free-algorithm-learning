# #73 矩阵置零 (Set Matrix Zeroes)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/73-set-matrix-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/73-set-matrix-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/set-matrix-zeroes/](https://leetcode.cn/problems/set-matrix-zeroes/)

矩阵置零（LC 73）是原地状态压缩的经典矩阵题。利用两个布尔变量保护首行首列原状态后，借用第 0 行和第 0 列记录内部零点投影，再分步回填内部与边缘，在 O(mn) 时间与 O(1) 额外空间内避免连锁污染。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | matrix | `O(mn)` | `O(1)` |

## 题目核心要求

给定一个 `m x n` 的二维整数矩阵，如果矩阵中任意一个格子原本的值就是 0，我们就需要把它所在的整一行和整一列全部改写成 0，并且要求整个修改过程直接在原矩阵上原地完成。

写这道题最容易犯的错误是「边找 0、边把整行整列涂成 0」。一旦在遍历过程中提前把还没检查到的格子改成了 0，后面程序读到这些新涂出来的 0 时就分不清它们是原本就有的 0 还是刚传染过来的 0，最终很容易引发雪崩，把整张矩阵全部抹成 0。

为了把「发现 0」和「执行清零」彻底隔离开，一个很自然的方案是额外开两个布尔数组 `rowZero[m]` 和 `colZero[n]`，先记录哪些行和列包含原始的 0，再统一清零。这种做法时间复杂度是 O(mn)，额外空间是 O(m + n)，但面试官通常会继续追问：能不能把这两个外部标记数组省掉，做到严格的 O(1) 额外空间？

答案非常巧妙，那就是借用矩阵自身的「第 0 行」和「第 0 列」来充当标记板！对于矩阵内部的所有格子（行号 `i >= 1` 且列号 `j >= 1`），一旦发现 `matrix[i][j] === 0`，我们就把该行最左侧的 `matrix[i][0]` 置为 `0`，同时把该列最顶端的 `matrix[0][j]` 置为 `0`。因为 `matrix[i][0]` 和 `matrix[0][j]` 处于已经检查过的边缘位置，改写它们不会污染后面尚未遍历的内部格子。

不过在动用第 0 行和第 0 列当作记事本之前，我们必须先用两个单独的布尔变量 `firstRowZero` 和 `firstColZero` 记下「第 0 行原本有没有 0」以及「第 0 列原本有没有 0」。否则当我们把内部 0 的标记写到 `matrix[0][j]` 或 `matrix[i][0]` 上之后，就再也分不清左上角那一行一列到底是原本就需要清零，还是仅仅因为帮内部格子做记号才变 0 的。有了这两个布尔哨兵，整套流程就分成清晰的四步：先检查首行首列定下两个标志位，再遍历内部区域把 0 投影到首行首列，接着依据首行首列的标记把所有受影响的内部格子清零，最后根据两个标志位决定要不要把第 0 行和第 0 列本身清零。

## 手算推演示例

我们拿矩阵 `[[2, 1, 3], [4, 0, 6], [7, 8, 9]]` 来演练。首先检查第 0 行 `[2, 1, 3]` 和第 0 列 `[2, 4, 7]`，都没有 0，因此 `firstRowZero = false`，`firstColZero = false`。

接着我们遍历内部区域（行 1 到 2，列 1 到 2）：在 `(1, 1)` 发现 `0`，于是我们把同行首格 `matrix[1][0]` 改写为 `0`，把同列顶格 `matrix[0][1]` 改写为 `0`。此时矩阵变成 `[[2, 0, 3], [0, 0, 6], [7, 8, 9]]`。

第三步根据首行首列标记刷新内部格子：第 1 行因为 `matrix[1][0] === 0`，把 `(1, 2)` 置为 `0`；第 1 列因为 `matrix[0][1] === 0`，把 `(2, 1)` 置为 `0`。最后两个布尔标志都是 `false`，首行首列无需额外清零。最终矩阵为 `[[2, 0, 3], [0, 0, 0], [7, 0, 9]]`。

**复杂度分析**: `O(mn)` / `O(1)` — 矩阵中的每个元素在标记阶段和清零阶段最多各被访问一次，总操作次数与格子总数 mn 成正比，因此时间复杂度为 O(mn)。除了两个布尔标志和循环下标变量外没有开辟任何额外数组，额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def set_zeroes(matrix: List[List[int]]) -> None:
    m, n = len(matrix), len(matrix[0])
    first_row_zero = any(matrix[0][j] == 0 for j in range(n))
    first_col_zero = any(matrix[i][0] == 0 for i in range(m))

    for i in range(1, m):
        for j in range(1, n):
            if matrix[i][j] == 0:
                matrix[i][0] = 0
                matrix[0][j] = 0

    for i in range(1, m):
        for j in range(1, n):
            if matrix[i][0] == 0 or matrix[0][j] == 0:
                matrix[i][j] = 0

    if first_row_zero:
        for j in range(n):
            matrix[0][j] = 0
    if first_col_zero:
        for i in range(m):
            matrix[i][0] = 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function setZeroes(matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  let firstRowZero = false;
  let firstColZero = false;

  for (let j = 0; j < n; j++) {
    if (matrix[0][j] === 0) firstRowZero = true;
  }
  for (let i = 0; i < m; i++) {
    if (matrix[i][0] === 0) firstColZero = true;
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][j] === 0) {
        matrix[i][0] = 0;
        matrix[0][j] = 0;
      }
    }
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][0] === 0 || matrix[0][j] === 0) {
        matrix[i][j] = 0;
      }
    }
  }

  if (firstRowZero) {
    for (let j = 0; j < n; j++) matrix[0][j] = 0;
  }
  if (firstColZero) {
    for (let i = 0; i < m; i++) matrix[i][0] = 0;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function setZeroes(matrix: number[][]): void {
  const m = matrix.length;
  const n = matrix[0].length;
  let firstRowZero = false;
  let firstColZero = false;

  for (let j = 0; j < n; j++) {
    if (matrix[0][j] === 0) firstRowZero = true;
  }
  for (let i = 0; i < m; i++) {
    if (matrix[i][0] === 0) firstColZero = true;
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][j] === 0) {
        matrix[i][0] = 0;
        matrix[0][j] = 0;
      }
    }
  }

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][0] === 0 || matrix[0][j] === 0) {
        matrix[i][j] = 0;
      }
    }
  }

  if (firstRowZero) {
    for (let j = 0; j < n; j++) matrix[0][j] = 0;
  }
  if (firstColZero) {
    for (let i = 0; i < m; i++) matrix[i][0] = 0;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public void setZeroes(int[][] matrix) {
        int m = matrix.length;
        int n = matrix[0].length;
        boolean firstRowZero = false;
        boolean firstColZero = false;

        for (int j = 0; j < n; j++) {
            if (matrix[0][j] == 0) firstRowZero = true;
        }
        for (int i = 0; i < m; i++) {
            if (matrix[i][0] == 0) firstColZero = true;
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][j] == 0) {
                    matrix[i][0] = 0;
                    matrix[0][j] = 0;
                }
            }
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                    matrix[i][j] = 0;
                }
            }
        }

        if (firstRowZero) {
            for (int j = 0; j < n; j++) matrix[0][j] = 0;
        }
        if (firstColZero) {
            for (int i = 0; i < m; i++) matrix[i][0] = 0;
        }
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
    void setZeroes(vector<vector<int>>& matrix) {
        int m = static_cast<int>(matrix.size());
        int n = static_cast<int>(matrix[0].size());
        bool firstRowZero = false;
        bool firstColZero = false;

        for (int j = 0; j < n; j++) {
            if (matrix[0][j] == 0) firstRowZero = true;
        }
        for (int i = 0; i < m; i++) {
            if (matrix[i][0] == 0) firstColZero = true;
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][j] == 0) {
                    matrix[i][0] = 0;
                    matrix[0][j] = 0;
                }
            }
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                    matrix[i][j] = 0;
                }
            }
        }

        if (firstRowZero) {
            for (int j = 0; j < n; j++) matrix[0][j] = 0;
        }
        if (firstColZero) {
            for (int i = 0; i < m; i++) matrix[i][0] = 0;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func setZeroes(matrix [][]int) {
	m, n := len(matrix), len(matrix[0])
	firstRowZero := false
	firstColZero := false

	for j := 0; j < n; j++ {
		if matrix[0][j] == 0 {
			firstRowZero = true
		}
	}
	for i := 0; i < m; i++ {
		if matrix[i][0] == 0 {
			firstColZero = true
		}
	}

	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][j] == 0 {
				matrix[i][0] = 0
				matrix[0][j] = 0
			}
		}
	}

	for i := 1; i < m; i++ {
		for j := 1; j < n; j++ {
			if matrix[i][0] == 0 || matrix[0][j] == 0 {
				matrix[i][j] = 0
			}
		}
	}

	if firstRowZero {
		for j := 0; j < n; j++ {
			matrix[0][j] = 0
		}
	}
	if firstColZero {
		for i := 0; i < m; i++ {
			matrix[i][0] = 0
		}
	}
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么不能在打完标记后立刻清空第 0 行和第 0 列，而是必须放到最后？**

因为第 0 行和第 0 列此时正在充当整个内部区域的标记记事本。如果你提前把第 0 行全部刷成了 0，那么接下来遍历内部格子时，每一列都会看到 `matrix[0][j] === 0`，结果整个矩阵就会被错误地全盘清零。先清零内部、最后处理边缘的顺序不能颠倒。

**Q: 能不能直接把要清零的格子先改成一个特殊哨兵数字（比如 `-999999`）？**

题目允许矩阵元素取遍整个 32 位有符号整数范围内的任意值，根本不存在任何一个绝对不会出现在输入里的「特殊整型哨兵」。因此依赖魔法数字的方法总有被极端输入撞车的风险，而首行首列标记法对任意整数值都百分之百严格成立。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
