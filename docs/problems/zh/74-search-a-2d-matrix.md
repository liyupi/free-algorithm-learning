# #74 搜索二维矩阵 (Search a 2D Matrix)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/74-search-a-2d-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/74-search-a-2d-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/search-a-2d-matrix/](https://leetcode.cn/problems/search-a-2d-matrix/)

搜索二维矩阵抓住「下一行开头大于上一行末尾」的全局递增特征，把 m × n 矩阵在逻辑上当成一维有序数组，通过下标换算 (mid / n, mid % n) 做单次二分，仅需 O(log(m · n)) 时间和 O(1) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-search | `O(log(m · n))` | `O(1)` |

## 题目核心要求

给你一张 m 行 n 列的数字表格，每一行从左往右递增，而且下一行的第一个数严格大于上一行的最后一个数。请你快速判断目标数字有没有出现在这张表格里。

## 把二维表格拉成一条长队

拿到二维矩阵查找题，很多人会先一行行扫末尾数字定位到某一行，再在那一行里做二分，或者干脆两层循环全遍历一遍。可一旦矩阵行数 $m$ 很大，顺着扫行就会退化成 $O(m + \log n)$，白白浪费了题目给的强条件。

你可以把这张表格想象成电影院的座位表，鱼皮拿着电影票进去找座位，每排座位号从左到右递增，而且下一排开头紧接着上一排末尾。

这么一看，虽然座位摆成了一个二维方阵，但如果你把每一排首尾拼在一起，整张表其实就是一个长度 $m \times n$ 的严格有序一维长队！

## 不用真展平，靠算术秒换坐标

当然，我们压根不需要新开一个大数组真的把矩阵拍平，那样既占内存又费时间。只要在心里把它当成 `0` 到 `m · n - 1` 的一维编号，随用随换算成行列坐标就行。

假设每行有 `n` 列，任意一个一维下标 `mid` 对应的行号就是 `Math.floor(mid / n)`，列号就是 `mid % n`。

**千万记住，除法和取余用的都是列数 `n`，可别手滑写成了行数 `m`。**

原因很简单，每一整排刚好消耗 `n` 个连续座位号，所以每隔 `n` 个编号才换到下一排。

## 直接套标准一维二分

有了这个 $O(1)$ 的坐标换算公式，剩下的就和普通一维二分查找完全一样了。

我们把左边界设成 `0`，右边界设成 `m · n - 1`，每轮算出中点 `mid` 后直接换算并读取 `matrix[row][col]`。如果恰好等于 `target` 就立刻返回 `true`，比目标小就把左边界推到 `mid + 1`，比目标大就把右边界收回到 `mid - 1`。

整套代码一遍循环搞定，既不用二次二分，也不多占一丁点额外内存。

## 手算推演示例

我们拿一个 3 行 3 列的矩阵 `[[1, 4, 8], [10, 15, 19], [22, 27, 30]]` 和 `target = 19` 走一遍。矩阵总共 9 个数，每行列数 `n = 3`，所以虚拟一维区间设成 `left = 0`、`right = 8`。

第 1 轮算出中点 `mid = 4`，换算坐标得到 `row = Math.floor(4 / 3) = 1`、`col = 4 % 3 = 1`，读出 `matrix[1][1] = 15`。因为 `15 < 19`，前面 5 个格子全都偏小，左边界推进到 `left = 5`。

第 2 轮区间变成 `[5, 8]`，中点 `mid = 6`。换算得到 `row = 2`、`col = 0`，读出 `matrix[2][0] = 22`。因为 `22 > 19`，下标 `6` 及往后都太大了，右边界收紧到 `right = 5`。

第 3 轮只剩 `[5, 5]`，中点 `mid = 5`，换算得到 `row = 1`、`col = 2`，正好读到 `matrix[1][2] = 19`。精准命中目标，直接返回 `true`！

**复杂度分析**: `O(log(m · n))` / `O(1)` — 单次二分查找在总共 m · n 个虚拟下标上每次折半缩小范围，时间复杂度是 O(log(m · n))，和 O(log m + log n) 完全等价。整个过程直接在原矩阵上通过算术换算读写，不建辅助数组，空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def search_matrix(matrix: list[list[int]], target: int) -> bool:
    rows, cols = len(matrix), len(matrix[0])
    left, right = 0, rows * cols - 1

    while left <= right:
        mid = left + (right - left) // 2
        val = matrix[mid // cols][mid % cols]
        if val == target:
            return True
        if val < target:
            left = mid + 1
        else:
            right = mid - 1
    return False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function searchMatrix(matrix, target) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  let left = 0;
  let right = rows * cols - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    const val = matrix[Math.floor(mid / cols)][mid % cols];
    if (val === target) return true;
    if (val < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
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
  const rows = matrix.length;
  const cols = matrix[0].length;
  let left = 0;
  let right = rows * cols - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    const val = matrix[Math.floor(mid / cols)][mid % cols];
    if (val === target) return true;
    if (val < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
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
        int rows = matrix.length;
        int cols = matrix[0].length;
        int left = 0;
        int right = rows * cols - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            int val = matrix[mid / cols][mid % cols];
            if (val == target) return true;
            if (val < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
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
        int rows = static_cast<int>(matrix.size());
        int cols = static_cast<int>(matrix[0].size());
        int left = 0;
        int right = rows * cols - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            int val = matrix[mid / cols][mid % cols];
            if (val == target) return true;
            if (val < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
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
	rows, cols := len(matrix), len(matrix[0])
	left, right := 0, rows*cols-1

	for left <= right {
		mid := left + (right-left)/2
		val := matrix[mid/cols][mid%cols]
		if val == target {
			return true
		}
		if val < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return false
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 这道题和「搜索二维矩阵 II（第 240 题）」到底差在哪？**

这道题保证下一行开头严格大于上一行末尾，拉直之后全局严格递增，所以能直接上 `O(log(m · n))` 二分查找。第 240 题只保证每行每列各自递增，相邻两行之间会有数值交叉，拉不直，得从右上角出发用 `O(m + n)` 的阶梯排除法。

**Q: 要是矩阵特别大，`rows * cols` 会不会有整数溢出风险？**

在 C++、Java 这类强类型语言里，如果 `m` 和 `n` 都非常大，`rows * cols` 确实可能撑爆 32 位有符号整数。面试被追问到这点，你可以答「先对第一列二分定行，再在那一单行内做第二次二分」，总耗时还是 `O(log m + log n)`，彻底避开了乘法溢出。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
