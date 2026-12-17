# #48 旋转图像 (Rotate Image)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/48-rotate-image?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/48-rotate-image?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/rotate-image/](https://leetcode.cn/problems/rotate-image/)

旋转图像（LC 48）是原地矩阵几何变换的经典题。通过将顺时针 90 度旋转拆解为「沿主对角线转置」加「逐行左右翻转」两步对称交换，无需记忆复杂的四元轮换下标即可在 O(n²) 时间与 O(1) 额外空间内完成原地旋转。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | matrix | `O(n²)` | `O(1)` |

## 题目核心要求

给定一个 `n x n` 的正方形二维矩阵（可以想象成一张正方形像素图），我们需要将整张矩阵顺时针旋转 90 度，并且要求在原矩阵内部直接原地修改，不能额外开辟另一张二维矩阵来中转。

如果允许新开一张等大的矩阵，坐标映射非常直观：原矩阵第 `i` 行第 `j` 列的元素，顺时针旋转 90 度后会落到新矩阵的第 `j` 行第 `n - 1 - i` 列。然而一旦要求原地旋转，直接赋值就会把还没搬走的旧像素覆盖掉；如果我们硬写「四个角轮换」的四元循环交换，不仅要小心处理 `n` 为奇数或偶数时的层数和起止范围，在面试现场也很容易把四个坐标公式写错一个下标。

有一个既优雅又完全不用死记四元坐标公式的几何分解办法，叫做「先主对角线转置，再逐行左右翻转」。我们不妨用坐标公式验证一下为什么这两步合起来恰好等于顺时针旋转 90 度：

第一步，我们对矩阵沿主对角线（左上到右下）做转置，也就是把坐标 `(i, j)` 与 `(j, i)` 互换。经过这一步，原来的 `(i, j)` 跑到了新坐标 `(j, i)`。第二步，我们把每一行单独左右翻转过来，也就是说行号保持不动，列号 `c` 变成对称位置 `n - 1 - c`。于是刚才落在 `(j, i)` 的元素进一步移动到了 `(j, n - 1 - i)`！这与顺时针旋转 90 度的目标坐标分毫不差，而且每一步都只是简单的成对元素原地交换，完全不需要任何临时矩阵。

写第一步转置循环时，有一个几乎人人都会提醒自己的经典细节：内层列下标 `j` 必须从 `i + 1` 开始遍历，也就是只处理主对角线右上方的上三角区域。如果我们不小心把 `j` 从 `0` 遍历到 `n - 1`，每对关于对角线对称的元素就会被翻过去一次、再翻回来一次，矩阵原地转了一圈又变回了原样！另外第二步逐行翻转时，使用双指针 `left = 0`、`right = n - 1` 从两端向中间交换即可。

## 手算推演示例

我们拿 3 x 3 矩阵 `[[11, 12, 13], [21, 22, 23], [31, 32, 33]]` 来直观观察两步变化（十位代表原行号，个位代表原列号）。

第一步沿主对角线转置，我们只交换上三角的三对元素，也就是 `12` 与 `21` 互换、`13` 与 `31` 互换、`23` 与 `32` 互换。矩阵立刻变成 `[[11, 21, 31], [12, 22, 32], [13, 23, 33]]`。

第二步把每一行分别左右翻转：第一行 `[11, 21, 31]` 变成 `[31, 21, 11]`，第二行 `[12, 22, 32]` 变成 `[32, 22, 12]`，第三行 `[13, 23, 33]` 变成 `[33, 23, 13]`。合并起来得到 `[[31, 21, 11], [32, 22, 12], [33, 23, 13]]`，原本在最顶端的第 1 行 `11, 12, 13` 已经稳稳竖立到了最右侧一列，精准完成顺时针 90 度旋转。

**复杂度分析**: `O(n²)` / `O(1)` — 转置操作遍历主对角线上方的所有格子，约耗时 n² / 2 次交换；随后逐行翻转遍历每一行的左半部分，同样耗时约 n² / 2 次交换，总时间复杂度为 O(n²)。整个旋转完全在原矩阵内通过临时变量交换完成，额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def rotate(matrix: List[List[int]]) -> None:
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function rotate(matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const temp = matrix[i][j];
      matrix[i][j] = matrix[j][i];
      matrix[j][i] = temp;
    }
  }
  for (let i = 0; i < n; i++) {
    let left = 0;
    let right = n - 1;
    while (left < right) {
      const temp = matrix[i][left];
      matrix[i][left] = matrix[i][right];
      matrix[i][right] = temp;
      left++;
      right--;
    }
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function rotate(matrix: number[][]): void {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const temp = matrix[i][j];
      matrix[i][j] = matrix[j][i];
      matrix[j][i] = temp;
    }
  }
  for (let i = 0; i < n; i++) {
    let left = 0;
    let right = n - 1;
    while (left < right) {
      const temp = matrix[i][left];
      matrix[i][left] = matrix[i][right];
      matrix[i][right] = temp;
      left++;
      right--;
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int temp = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = temp;
            }
        }
        for (int i = 0; i < n; i++) {
            int left = 0, right = n - 1;
            while (left < right) {
                int temp = matrix[i][left];
                matrix[i][left] = matrix[i][right];
                matrix[i][right] = temp;
                left++;
                right--;
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>
#include <vector>
using namespace std;

class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        int n = static_cast<int>(matrix.size());
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                swap(matrix[i][j], matrix[j][i]);
            }
        }
        for (int i = 0; i < n; i++) {
            reverse(matrix[i].begin(), matrix[i].end());
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func rotate(matrix [][]int) {
	n := len(matrix)
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
		}
	}
	for i := 0; i < n; i++ {
		for left, right := 0, n-1; left < right; left, right = left+1, right-1 {
			matrix[i][left], matrix[i][right] = matrix[i][right], matrix[i][left]
		}
	}
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果面试官突然追问「逆时针旋转 90 度」或「旋转 180 度」怎么原地实现？**

这套几何对称思路可以秒杀所有角度：逆时针旋转 90 度只需要改成「先主对角线转置，再上下翻转各行」（或者先逐行左右翻转再转置）；旋转 180 度则根本不用转置，直接「上下翻转各行，再逐行左右翻转」即可。

**Q: 如果矩阵不是正方形而是 `m x n` 的长方形，还能原地顺时针旋转 90 度吗？**

在二维数组（行向量列表）表示下无法原地完成，因为旋转后的矩阵尺寸变成了 `n x m`，行和列的维度发生了变化，必须重新分配一个 `n x m` 的新二维数组，并按 `result[j][m - 1 - i] = matrix[i][j]` 填入每个元素。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
