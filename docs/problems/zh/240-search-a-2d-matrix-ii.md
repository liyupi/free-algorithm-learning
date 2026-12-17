# #240 搜索二维矩阵 II (Search a 2D Matrix II)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/240-search-a-2d-matrix-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/240-search-a-2d-matrix-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/search-a-2d-matrix-ii/](https://leetcode.cn/problems/search-a-2d-matrix-ii/)

搜索二维矩阵 II 的最优解法是从矩阵右上角出发做 Z 字形排除查找。利用每行递增、每列也递增的特点，当前数字比目标大就直接划掉整列往左移，比目标小就直接划掉整行往下移，只要 O(m + n) 时间和 O(1) 额外空间就能查出结果。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | matrix | `O(m + n)` | `O(1)` |

## 题目核心要求

手里有一张按规矩排好的数字表格，每一行从左往右越来越大，每一列从上往下也越来越大。现在给你一个目标数字，请你快速判断它有没有出现在这张表格里，有就返回 true，没有就返回 false。

你可以把这道题想象成一个日常场景。假如鱼皮手里有一张按「部门编号」和「入职序号」排好序的二维表格，每一行从左往右越来越大，每一列从上往下也越来越大，现在要快速查出某个工号在不在表里。

很多人第一反应就是写两层循环，把所有格子挨个翻一遍。这么干确实能出结果，但完全浪费了表格自带的有序性，时间复杂度会飙到 $O(m \times n)$。

稍微进阶一点，你可能想到对每一行分别做一次二分查找，把耗时压到 $O(m \log n)$。可这样还是只用上了「行递增」，把「列也递增」这个好条件白白丢在一边。

想把行和列的有序性同时吃透，关键在于挑一个自带「单向分叉能力」的出发点。咱们挨个看看表格的四个角，左上角是整张表最小的数字，往右走变大、往下走也变大，遇到比它大的目标值根本不知道该拐哪边，右下角也有一模一样的纠结。

但右上角和左下角就完全不一样了！拿右上角来说，它同时是当前行里最大的，又是当前列里最小的，站在它身上往左走一定变小，往下走一定变大，天然就像一棵二叉搜索树的根节点。

**站在这个右上角，每次对比都能果断划掉一整行或一整列。**

如果当前格子的数字刚好等于目标值，直接收工返回 `true` 就行。如果当前数字比目标值更大，那这一列下面所有数字只会比它更大，整列压根不可能藏着目标值，咱们放心把列号往左移一格。

反过来，如果当前数字比目标值更小，那这一行左边所有数字只会更小，这一整行也能直接划掉，咱们把行号往下移一格继续找。

顺着这个规矩一路推进，指针每次挪动都在实打实地缩小搜索范围，既不走回头路，也不会漏掉任何候选格子。等到行号越过底边或者列号越过左边界，说明所有可能区域都排空了，直接返回 `false`。写代码前记得先判断一下矩阵是不是空的，免得取第一行长度时直接报错。

## 手算推演示例

咱们拿一张 3 行 4 列的表格 `[[2, 5, 9, 14], [4, 8, 12, 19], [7, 11, 16, 23]]` 来实战走一遍，目标是找数字 `11`。

先把指针放到右上角 `(0, 3)`，格子里的数字是 `14`。因为 `14 > 11`，第 3 列下面的 `19` 和 `23` 只会更大，咱们直接划掉第 3 列，向左挪一格来到 `(0, 2)`，看到了 `9`。

现在 `9 < 11`，第 0 行左边的 `2` 和 `5` 肯定更小，于是咱们划掉第 0 行，向下挪一格来到 `(1, 2)`，当前数字变成了 `12`。因为 `12 > 11`，再划掉这一列向左挪到 `(1, 1)`，看到数字 `8`。

最后 `8 < 11`，划掉这一行向下挪到 `(2, 1)`，刚好稳稳踩中目标 `11`，直接返回 `true`。整张表 12 个格子，咱们总共只比对 5 次就精准定位到了答案。

**复杂度分析**: `O(m + n)` / `O(1)` — 指针每一轮要么往下走一行，要么往左走一列，最多走 m + n 步就会越界或者找到目标。整个过程只开了两个整型变量记坐标，额外空间是 O(1)。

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

完全可以，效果一模一样。左下角是当前行里最小的、当前列里最大的，当它比目标值大就往上挪一行，比目标值小就往右挪一列，时间复杂度同样是 O(m + n)。

**Q: 这道题为什么不能像搜索二维矩阵 I 那样直接拉成一维做全局二分？**

在搜索二维矩阵 I 里，上一行最后一个数一定比下一行第一个数小，所以整张表按行首尾接起来就是严格递增的。但在这道题里，上一行末尾完全可能比下一行开头还大，比如上一行结尾是 14，下一行开头却是 4，拉平之后压根不是有序数组。

**Q: 如果矩阵特别扁平（比如只有 2 行但有 100 万列），还有更快的办法吗？**

如果行数远小于列数，对每一行分别做二分查找的复杂度是 O(m log n)，跑起来会比 O(m + n) 快一大截。在实际工程代码里，咱们可以先比较一下行数和列数，动态决定用逐行二分还是右上角排除法。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
