# #74 搜索二维矩阵 (Search a 2D Matrix)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/74-search-a-2d-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/74-search-a-2d-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/search-a-2d-matrix/](https://leetcode.cn/problems/search-a-2d-matrix/)

搜索二维矩阵利用「行首大于前行尾」的全局有序特性，把 m × n 矩阵逻辑映射为长度 m · n 的一维递增数组，通过坐标换算 (mid / n, mid % n) 做单次二分查找，时间复杂度 O(log(m · n))，空间复杂度 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-search | `O(log(m · n))` | `O(1)` |

## 题目核心要求

给定一个 m 行 n 列的数字表格，每一行内部从左到右递增，并且每一行的开头数字都严格大于上一行的末尾数字。请你高效判断指定目标数是否存在于这张表格中。

拿到二维矩阵查找题，很多同学会先逐行比对末尾元素定位到某一行，再在那一行里做二分查找，或者干脆写双重循环从头遍历。双重循环的时间复杂度高达 O(m · n)，而「先顺序找行再二分列」最坏也要花费 O(m + log n) 时间，当矩阵行数 m 很大时依然不够理想。

仔细读题你会发现一个非常强的条件：不仅每一行内部有序，而且下一行的第一个数还严格大于上一行的最后一个数。如果我们想象把矩阵的每一行首尾相接拉成一条长队，整张二维表格其实就是一个严格有序的一维大数组，总长度为 m × n。我们根本不需要真的开辟额外内存去展平矩阵，只需要在逻辑上把一维下标直接换算成二维坐标就可以了。

换算公式非常直观：假设矩阵每行有 n 列，对于任意一个处于 0 到 m · n - 1 之间的一维下标 mid，它所在的行号就是 Math.floor(mid / n)，它所在的列号就是 mid % n。请记住这里除法和取余用的都是列数 n，而不是行数 m，因为每一整行恰好消耗了 n 个连续编号。

有了这个 O(1) 坐标映射之后，剩下的代码就和标准一维二分查找完全一模一样了。我们把左边界设为 0，右边界设为 m · n - 1，每次读取 matrix[row][col] 与 target 比较：相等就直接返回 true；小于 target 就把左边界推进到 mid + 1；大于 target 就把右边界回退到 mid - 1。整趟查找既不需要二次二分，也没有额外内存开销，干净利落。

## 手算推演示例

我们用 3 行 3 列的矩阵 [[1, 4, 8], [10, 15, 19], [22, 27, 30]] 和目标值 target = 19 来手算一遍。矩阵一共有 9 个元素，列数 n = 3，所以我们初始化虚拟一维区间 left = 0、right = 8。

第一轮计算 mid = 4，换算坐标得到 row = Math.floor(4 / 3) = 1、col = 4 % 3 = 1，读取 matrix[1][1] = 15。因为 15 < 19，说明前 5 个格子都偏小，我们将左边界更新为 left = 5。

第二轮区间缩小为 [5, 8]，中点 mid = 6。换算坐标得到 row = Math.floor(6 / 3) = 2、col = 6 % 3 = 0，读取 matrix[2][0] = 22。因为 22 > 19，说明下标 6 及以后的格子都太大，我们将右边界更新为 right = 5。

第三轮区间只剩下 [5, 5]，中点 mid = 5，换算坐标得到 row = Math.floor(5 / 3) = 1、col = 5 % 3 = 2，恰好读出 matrix[1][2] = 19，与目标值完全相等，算法立刻返回 true。

**复杂度分析**: `O(log(m · n))` / `O(1)` — 单次二分查找在总共 m · n 个虚拟下标上每次减半搜索范围，时间复杂度为 O(log(m · n))，等价于 O(log m + log n)。算法完全在原矩阵上通过数学换算访问坐标，不构造任何辅助数组，空间复杂度为 O(1)。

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

**Q: 这道题和「搜索二维矩阵 II（第 240 题）」有什么本质区别？**

本题保证下一行行首一定大于上一行行尾，整张矩阵展开后是全局严格递增的一维序列，因此可以直接用 O(log(m · n)) 二分查找。而第 240 题只保证每行和每列各自递增，相邻行之间可以存在数值交错，无法展平为一维有序数组，需要从右上角出发采用 O(m + n) 的阶梯排除法。

**Q: 当矩阵维度非常大时，rows * cols 会不会有整数溢出风险？**

在强类型语言里如果 m 和 n 都非常大，rows * cols 确实可能超出 32 位有符号整数上限。面试中遇到超大维度追问时，我们可以先对第一列做一次二分确定目标所在行，再在那一单行内做第二次二分，总时间同样是 O(log m + log n)，而且彻底避免了乘法溢出。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
