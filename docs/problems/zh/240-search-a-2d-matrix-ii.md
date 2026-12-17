# #240 搜索二维矩阵 II (Search a 2D Matrix II)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/240-search-a-2d-matrix-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/240-search-a-2d-matrix-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/search-a-2d-matrix-ii/](https://leetcode.cn/problems/search-a-2d-matrix-ii/)

搜索二维矩阵 II 的最优解法是从矩阵右上角出发进行 Z 字形排除查找。利用每行递增且每列递增的性质，当前元素大于目标值时可以直接排除整列向左移动，小于目标值时可以排除整行向下移动，从而在 O(m + n) 时间和 O(1) 空间内完成查找。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | matrix | `O(m + n)` | `O(1)` |

## 题目核心要求

我们手里有一张数字表格，表格里的每一行从左往右越来越大，每一列从上往下也越来越大。现在我们需要快速判断某个目标数字有没有出现在这张表格里，存在就返回 true，不存在就返回 false。

面对这张行列都有序的数字表格，很多人第一反应是写两层循环把每个格子都检查一遍，但这样完全浪费了表格自带的有序性，时间复杂度会高达 $O(m \times n)$。稍微进阶一点的做法是对每一行分别执行一次二分查找，把耗时降到 $O(m \log n)$，可这时候我们依然只利用了行的有序性，没有把列也递增的条件用起来。

如果我们想把行和列的有序性同时发挥到极致，关键在于挑选一个拥有“单向分叉能力”的出发点。仔细观察表格的四个角落，你会发现左上角是整张表的最小值，无论往右还是往下走数字都在变大，遇到比它大的目标值时我们根本无法决定该往哪边走，右下角也有同样的问题。但是右上角和左下角完全不一样，拿右上角来说，它同时是当前行的最大值和当前列的最小值，就像一棵二叉搜索树的根节点。

站在这个右上角的制高点上，每次比较都能帮我们果断地排除一整行或一整列。如果当前格子的数字恰好等于目标值，我们立刻就能返回结果。如果当前数字比目标值更大，既然当前列下面所有数字都比它还要大，那么这一整列都不可能藏着目标值，我们可以放心地把列索引向左移动一格。反过来，如果当前数字比目标值更小，既然当前行左边所有数字都比它还要小，那么这一整行也就没有继续查看的必要了，我们直接把行索引向下移动一格。

按照这个规则不断向前推进，指针每次移动都会彻底缩小搜索边界，既不会走回头路，也不会漏掉任何可能的格子。等到行索引越过底边或者列索引越过左边界时，整张表格的所有候选区域就全部排除完毕，此时我们可以确定目标值不在表格中。在写代码的时候，我们只需要额外检查矩阵是否为空，防止访问第一行长度时发生越界异常。

## 手算推演示例

假设我们手头有一张 3 行 4 列的表格 `[[2, 5, 9, 14], [4, 8, 12, 19], [7, 11, 16, 23]]`，现在我们要在里面寻找数字 `11`。

我们让指针从右上角 `(0, 3)` 出发，这里放着 `14`。因为 `14 > 11`，整个第 3 列下面的 `19` 和 `23` 只会更大，于是我们把列号向左移动一位来到 `(0, 2)`，看到了数字 `9`。

此时 `9 < 11`，第 0 行左边的 `2` 和 `5` 肯定也不可能等于 `11`，于是我们把行号向下移动一位来到 `(1, 2)`，当前数字变成了 `12`。由于 `12 > 11`，我们再次排除这一列向左移动到 `(1, 1)`，格子里的数字是 `8`。

接下来 `8 < 11`，我们排除这一行向下移动到 `(2, 1)`，刚好命中目标数字 `11`，查找直接结束并返回 `true`。整个过程一共只比较了 5 次，就从 12 个格子里精准定位到了答案。

**复杂度分析**: `O(m + n)` / `O(1)` — 指针每次循环要么向下移动一行，要么向左移动一列，最多移动 m + n 步就会越界或找到目标，整个过程只使用了常数个整型变量。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def search_matrix(matrix: list[list[int]], target: int) -> bool:
    if not matrix or not matrix[0]:
        return False
    rows = len(matrix)
    row, col = 0, len(matrix[0]) - 1

    while row < rows and col >= 0:
        val = matrix[row][col]
        if val == target:
            return True
        if val > target:
            col -= 1
        else:
            row += 1
    return False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function searchMatrix(matrix, target) {
  if (!matrix || matrix.length === 0 || matrix[0].length === 0) {
    return false;
  }
  const rows = matrix.length;
  let row = 0;
  let col = matrix[0].length - 1;

  while (row < rows && col >= 0) {
    const val = matrix[row][col];
    if (val === target) {
      return true;
    }
    if (val > target) {
      col--;
    } else {
      row++;
    }
  }
  return false;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function searchMatrix(matrix: number[][], target: number): boolean {
  if (matrix.length === 0 || matrix[0].length === 0) {
    return false;
  }
  const rows = matrix.length;
  let row = 0;
  let col = matrix[0].length - 1;

  while (row < rows && col >= 0) {
    const val = matrix[row][col];
    if (val === target) {
      return true;
    }
    if (val > target) {
      col--;
    } else {
      row++;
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
    public boolean searchMatrix(int[][] matrix, int target) {
        if (matrix == null || matrix.length == 0 || matrix[0].length == 0) {
            return false;
        }
        int rows = matrix.length;
        int row = 0;
        int col = matrix[0].length - 1;

        while (row < rows && col >= 0) {
            int val = matrix[row][col];
            if (val == target) {
                return true;
            }
            if (val > target) {
                col--;
            } else {
                row++;
            }
        }
        return false;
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
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        if (matrix.empty() || matrix[0].empty()) {
            return false;
        }
        int rows = static_cast<int>(matrix.size());
        int row = 0;
        int col = static_cast<int>(matrix[0].size()) - 1;

        while (row < rows && col >= 0) {
            int val = matrix[row][col];
            if (val == target) {
                return true;
            }
            if (val > target) {
                --col;
            } else {
                ++row;
            }
        }
        return false;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func searchMatrix(matrix [][]int, target int) bool {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return false
	}
	rows := len(matrix)
	row, col := 0, len(matrix[0])-1

	for row < rows && col >= 0 {
		val := matrix[row][col]
		if val == target {
			return true
		}
		if val > target {
			col--
		} else {
			row++
		}
	}
	return false
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 从左下角出发查找可不可以，和右上角有什么区别？**

完全可以，而且效果一模一样。左下角是当前行的最小值、当前列的最大值，当它大于目标值时我们向上移动一行，当它小于目标值时我们向右移动一列，时间复杂度同样是 O(m + n)。

**Q: 这道题为什么不能像搜索二维矩阵 I 那样直接拉成一维做全局二分查找？**

在搜索二维矩阵 I 中，上一行的最后一个元素一定小于下一行的第一个元素，所以整张表按行拼接后是严格有序的。而在本题中，上一行末尾完全可能比下一行开头更大，例如上一行是 14 而下一行开头是 4，因此不能直接拼成一维有序数组。

**Q: 当矩阵非常扁平（比如只有 2 行但有 100 万列）时，还有没有更快的办法？**

当行数远小于列数时，对每一行分别执行二分查找的复杂度是 O(m log n)，这会比 O(m + n) 快得多。在真实工程中，我们可以先比较行数和列数的大小关系，决定采用逐行二分还是右上角排除法。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
