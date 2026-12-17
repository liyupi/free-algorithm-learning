# #48 旋转图像 (Rotate Image)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/48-rotate-image?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/48-rotate-image?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/rotate-image/](https://leetcode.cn/problems/rotate-image/)

旋转图像（LC 48）是原地矩阵变换经典题。把顺时针旋转 90 度拆成「主对角线转置」加「逐行左右翻转」，不用死背四元下标，就能以 O(n²) 时间与 O(1) 空间原地搞定。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | matrix | `O(n²)` | `O(1)` |

## 题目核心要求

给你一个 n x n 的正方形二维矩阵（可以想象成一张正方形像素画），要求把整张矩阵顺时针旋转 90 度，并且必须在原矩阵里直接原地修改，不能另外开辟一张二维矩阵来中转。

## 硬背四元下标容易翻车

鱼皮平时修正方形素材图，一键旋转 90 度挺顺手，可要自己写代码**原地**旋转矩阵，不少同学一看坐标就头晕。

要是允许新开一张等大矩阵，坐标公式倒是很直白，原矩阵第 `i` 行第 `j` 列的格子，顺时针转 90 度后会落到新矩阵的第 `j` 行第 `n - 1 - i` 列。一旦卡死只能原地修改，直接写进去会把还没搬家的旧像素瞬间盖掉。

如果硬去写「四个角轮流转一圈」的四元交换代码，既要小心 `n` 是奇数还是偶数时的层数范围，高压面试下还特别容易把那四个绕口的下标公式写反一个减号。

## 几何两步法告别死记

这里有个优雅又零记忆负担的拆解妙招，把顺时针旋转 90 度拆成两步极其简单的对折操作。

**第 1 步沿主对角线（左上到右下）转置矩阵，第 2 步把每一行单独左右照镜子翻转！**

咱们拿刚才的坐标公式当场验个真伪。第 1 步转置就是把 `(i, j)` 和 `(j, i)` 互换，原坐标 `(i, j)` 稳稳跑到了 `(j, i)`。第 2 步逐行左右翻转，行号不动，列号 `c` 变成对称位置 `n - 1 - c`，于是 `(j, i)` 又进一步落到了 `(j, n - 1 - i)`！

你看，最终落点和顺时针旋转 90 度的目标坐标分毫不差！更爽的是，这两步全都是两两元素直接互换，压根不需要临时矩阵，代码短得像玩一样。

## 转置循环的「白干」坑

写第 1 步对角线转置时，有个经典粗心坑一定要牢牢盯住，内层列下标 `j` 必须从 `i + 1` 开始往后走，只遍历主对角线右上方的「上三角区域」。

如果你一时手快把 `j` 写成了从 `0` 遍历到 `n - 1`，那每一对关于对角线对称的格子就会先被翻过去 1 次、下半场又被原样翻回来 1 次，忙活半天矩阵稳如泰山一点没动！至于第 2 步逐行左右翻转，用常规的 `left = 0`、`right = n - 1` 双指针往中间夹着换就万事大吉。

## 手算推演示例

咱们拿 3 x 3 矩阵 `[[11, 12, 13], [21, 22, 23], [31, 32, 33]]` 看一遍两步变形记（十位表示原来的行号，个位表示原来的列号）。

第 1 步沿主对角线转置，咱们只交换上三角那三对格子，把 `12` 和 `21` 互换、`13` 和 `31` 互换、`23` 和 `32` 互换。矩阵立刻变成 `[[11, 21, 31], [12, 22, 32], [13, 23, 33]]`。

第 2 步把每一行各自左右照镜子翻一遍。第 1 行 `[11, 21, 31]` 翻成 `[31, 21, 11]`，第 2 行 `[12, 22, 32]` 翻成 `[32, 22, 12]`，第 3 行 `[13, 23, 33]` 翻成 `[33, 23, 13]`。

拼起来就是 `[[31, 21, 11], [32, 22, 12], [33, 23, 13]]`。你看原来稳居最顶部的第 1 行 `11、12、13`，已经严丝合缝竖立到最右边那一列，精准完成顺时针 90 度旋转！

**复杂度分析**: `O(n²)` / `O(1)` — 第 1 步转置只扫主对角线上方的格子，大约交换 n² / 2 次；第 2 步逐行翻转只扫每行的左半边，同样大约交换 n² / 2 次，合起来总时间复杂度为 O(n²)。整个过程只在原矩阵里借临时变量两两互换，额外空间复杂度为 O(1)。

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

**Q: 面试官突然追问，怎么原地实现「逆时针旋转 90 度」或者「旋转 180 度」？**

这套几何对称思路可以直接通杀所有旋转角度。逆时针旋转 90 度只需要改成「先沿主对角线转置，再上下翻转各行」（或者先逐行左右翻转再转置）；至于旋转 180 度甚至连转置都省了，直接「上下翻转各行，再逐行左右翻转」就能一步到位。

**Q: 如果矩阵不是正方形而是 `m x n` 的长方形，还能原地顺时针旋转 90 度吗？**

在常见的二维数组（行向量列表）结构里没法原地完成，因为旋转完的矩阵维度从 `m x n` 变成了 `n x m`，行和列的长度都变了。这时候必须重新分配一个 `n x m` 的新二维数组，按 `result[j][m - 1 - i] = matrix[i][j]` 把每个格子搬过去。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
