# #73 矩阵置零 (Set Matrix Zeroes)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/73-set-matrix-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/73-set-matrix-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/set-matrix-zeroes/](https://leetcode.cn/problems/set-matrix-zeroes/)

矩阵置零（LC 73）是原地状态压缩经典题。先用两布尔变量保存首行首列原状态，再借第 0 行和第 0 列当标记板记录内部零点，分步回填，以 O(mn) 时间与 O(1) 空间防污染。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | matrix | `O(mn)` | `O(1)` |

## 题目核心要求

给你一个 m 行 n 列的二维整数矩阵，只要矩阵里某个格子原本存着 0，就要把它所在的整一行和整一列全部改写成 0，并且要求直接在原矩阵上原地修改。

## 边找边清为何会雪崩

鱼皮刚刷这道题时，第一反应也是遍历矩阵，只要看见一个 `0` 就当场把这一行和这一列全涂成 `0`。

结果一跑测试直接翻车！因为你边逛边涂，提前把后面还没检查到的格子改成了 `0`，等循环走到后面时，程序压根分不清这个 `0` 是原本就长在那里的原装 `0`，还是刚才顺手传染过来的新 `0`，很快引发连锁雪崩，整张矩阵全被抹成了 `0`。

为了把「发现原装 0」和「动手清零」彻底隔开，最直观的思路是额外开两个布尔数组 `rowZero[m]` 和 `colZero[n]`，记完账再统一刷零。时间是 $O(mn)$，空间是 $O(m + n)$，不过面试官肯定会追问，能不能把这两个外部记事本也省掉，做到严格的 $O(1)$ 额外空间？

## 借首行首列当记事本

答案非常机灵，既然原矩阵的「第 0 行」和「第 0 列」本身就在那里，咱们干脆就地取材，把它们借来当标记板！

对于矩阵内部的所有格子（行号 `i >= 1`、列号 `j >= 1`），一旦发现 `matrix[i][j] === 0`，咱们就把同行最左边的 `matrix[i][0]` 改成 `0`，再把同列最顶上的 `matrix[0][j]` 改成 `0`。

因为第 0 行和第 0 列是早就处于边缘的格子，往里面写标记绝对不会污染后面还没检查到的内部格子。

## 先给边缘留两张保底便签

等一下，还有个非常关键的问题。如果咱们把内部格子的 `0` 记到了第 0 行和第 0 列上，那第 0 行和第 0 列**自己原本到底有没有 0**，不就被覆盖得傻傻分不清了吗？

解决办法只需要 2 个布尔变量 `firstRowZero` 和 `firstColZero`！

**动用第 0 行和第 0 列当记事本之前，先扫一眼它们原本带不带 0，记进两个布尔哨兵里保底。**

有了这两张保底便签，整套流程分成清清爽爽的四步，第 1 步检查首行首列定下两个布尔变量，第 2 步遍历内部格子把原装 `0` 投影到第 0 行和第 0 列，第 3 步照着第 0 行和第 0 列的标记把所有受牵连的内部格子清零，第 4 步再根据那两个布尔变量决定要不要把第 0 行和第 0 列本身清零。

## 手算推演示例

咱们拿矩阵 `[[2, 1, 3], [4, 0, 6], [7, 8, 9]]` 走完四步。开局先扫第 0 行 `[2, 1, 3]` 和第 0 列 `[2, 4, 7]`，都没发现 `0`，于是记下 `firstRowZero = false`，`firstColZero = false`。

第 2 步检查内部区域（行 `1` 到 `2`，列 `1` 到 `2`），在坐标 `(1, 1)` 抓住一个原装 `0`！立刻把同行首格 `matrix[1][0]` 和同列顶格 `matrix[0][1]` 都标成 `0`，此时矩阵变成 `[[2, 0, 3], [0, 0, 6], [7, 8, 9]]`。

第 3 步对照首行首列的记号清零内部格子。第 1 行因为 `matrix[1][0] === 0`，把 `(1, 2)` 刷成 `0`；第 1 列因为 `matrix[0][1] === 0`，把 `(2, 1)` 刷成 `0`。

第 4 步检查两张保底便签，两个布尔值都是 `false`，所以第 0 行和第 0 列本身不用清零。最终矩阵稳稳变成 `[[2, 0, 3], [0, 0, 0], [7, 0, 9]]`。

**复杂度分析**: `O(mn)` / `O(1)` — 矩阵里的每一个格子在打标记阶段和清零阶段最多各被访问 1 次，总操作次数跟格子总数 mn 成正比，所以总时间复杂度是 O(mn)。全程除了 2 个布尔变量和循环下标外没有开辟任何新数组，额外空间复杂度为 O(1)。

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

**Q: 打完标记以后，为什么不能立刻把第 0 行和第 0 列清零，必须憋到最后一步再清？**

因为第 0 行和第 0 列这时候正肩负着「内部区域标记板」的重任。要是你提前把第 0 行全刷成了 `0`，等下一步去刷内部格子时，每一列都会看到 `matrix[0][j] === 0`，结果整张矩阵瞬间全盘清零。先刷内部、最后处理首行首列的次序绝对不能颠倒。

**Q: 能不能偷个懒，先把要清零的格子改成一个特殊占位数字（比如 `-999999`），最后再统一换回 0？**

不行！题目里的格子允许取遍整个 32 位有符号整数范围内的任意值，压根不存在任何一个「测试数据里绝对不会撞车」的魔法数字。依赖占位符总有被极端样例撞翻的风险，首行首列标记法才对任意整数值 100% 严格可靠。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
