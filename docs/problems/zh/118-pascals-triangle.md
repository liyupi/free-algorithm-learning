# #118 杨辉三角 (Pascal's Triangle)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/118-pascals-triangle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/118-pascals-triangle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/pascals-triangle/](https://leetcode.cn/problems/pascals-triangle/)

杨辉三角按行构造是入门级二维动态规划题，左对齐后每行首尾填 1、中间满足 row[c] = prev[c - 1] + prev[c]，O(numRows^2) 时间和 O(1) 辅助空间就能写得非常干净。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | dp | `O(numRows^2)` | `O(1)` |

## 题目核心要求

给你一个正整数 numRows，要求你按行生成并返回杨辉三角的前 numRows 行。杨辉三角的规律很直白，每一行的最左和最右两个数都是 1，中间的每个数都等于它上一行左上方和正上方两个数相加。比如当 numRows 等于 4 时，返回结果就是 [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]。

## 别硬套阶乘公式

高中数学课上大家都见过杨辉三角，也知道第 $r$ 行第 $c$ 列的数字就是组合数 $C(r, c)$。可真写起代码来，如果你拿着阶乘公式去硬算每个格子，一方面乘除法重复算了很多遍，另一方面阶乘涨得贼快，稍微多几行就直接整数溢出了。

换个思路，把杨辉三角当成一块块往上摞的数字积木，用最朴素的加法一行一行往下推，又稳又快。

## 左对齐后规律一目了然

咱们别被金字塔形状绕晕，把杨辉三角每一行都往左靠齐，排成一个直角三角形的二维数组，下标规律瞬间就清楚了。

对于从 0 开始编号的第 $r$ 行，这一行正好有 $r + 1$ 个元素。最左边的第 0 列和最右边的第 $r$ 列永远固定是 1，因为它们头顶上都只挨着一个数字。

而夹在中间的任意位置 $c$（满足 $1 \le c < r$），它头顶上稳稳压着上一行的两个邻居，所以当前格子的值就是上一行左上方和正上方之和，写成公式就是 $row[c] = prev[c - 1] + prev[c]$。

**每一行只依赖上一行的现成结果，这就是最干净的逐行动态规划。**

## 全行填 1 的省心写法

落到代码里，外层循环让行号 $r$ 从 0 遍历到 $numRows - 1$。每开新的一行，我们先建一个长度为 $r + 1$、全部填满 1 的数组，再用内层循环只去更新下标从 1 到 $r - 1$ 的中间元素。

提前把整行填满 1 真的省心不少。当 $r = 0$ 或者 $r = 1$ 时，内层循环压根不会执行，前两行不用写任何特殊判断就已经搞定了，还彻底避开了数组越界的坑。

## 手算推演示例

咱们拿 `numRows = 4` 来逐行手算一遍。第 0 行开始时，程序建出长度为 1 且全为 1 的数组 `[1]`，内层循环不触发，直接放进结果里。

来到第 1 行，程序建出 `[1, 1]`，中间依然没有需要填的空位，直接加入结果。

推进到第 2 行，程序先准备 `[1, 1, 1]`，盯着上一行 `[1, 1]` 算出下标 1 的值为 `1 + 1 = 2`，整行就变成了 `[1, 2, 1]`。

最后生成第 3 行，程序先准备 `[1, 1, 1, 1]`，照着上一行 `[1, 2, 1]` 依次算出下标 1 的 `1 + 2 = 3` 和下标 2 的 `2 + 1 = 3`，得到 `[1, 3, 3, 1]`。四行凑齐，返回 `[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]`。

**复杂度分析**: `O(numRows^2)` / `O(1)` — 前 numRows 行加起来一共有 numRows * (numRows + 1) / 2 个数字，每个数字只做一次加法，所以时间复杂度是 O(numRows^2)。刨掉题目要求必须返回的二维结果数组，程序只用了几个循环变量，额外辅助空间复杂度是 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def generate(num_rows: int) -> list[list[int]]:
    triangle: list[list[int]] = []
    for r in range(num_rows):
        row = [1] * (r + 1)
        for c in range(1, r):
            row[c] = triangle[r - 1][c - 1] + triangle[r - 1][c]
        triangle.append(row)
    return triangle
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function generate(numRows) {
  const triangle = [];
  for (let r = 0; r < numRows; r++) {
    const row = new Array(r + 1).fill(1);
    for (let c = 1; c < r; c++) {
      row[c] = triangle[r - 1][c - 1] + triangle[r - 1][c];
    }
    triangle.push(row);
  }
  return triangle;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function generate(numRows: number): number[][] {
  const triangle: number[][] = [];
  for (let r = 0; r < numRows; r++) {
    const row: number[] = new Array(r + 1).fill(1);
    for (let c = 1; c < r; c++) {
      row[c] = triangle[r - 1][c - 1] + triangle[r - 1][c];
    }
    triangle.push(row);
  }
  return triangle;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<Integer>> generate(int numRows) {
        List<List<Integer>> triangle = new ArrayList<>();
        for (int r = 0; r < numRows; r++) {
            List<Integer> row = new ArrayList<>(r + 1);
            for (int c = 0; c <= r; c++) {
                if (c == 0 || c == r) {
                    row.add(1);
                } else {
                    List<Integer> prev = triangle.get(r - 1);
                    row.add(prev.get(c - 1) + prev.get(c));
                }
            }
            triangle.add(row);
        }
        return triangle;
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
    vector<vector<int>> generate(int numRows) {
        vector<vector<int>> triangle;
        triangle.reserve(numRows);
        for (int r = 0; r < numRows; ++r) {
            vector<int> row(r + 1, 1);
            for (int c = 1; c < r; ++c) {
                row[c] = triangle[r - 1][c - 1] + triangle[r - 1][c];
            }
            triangle.push_back(move(row));
        }
        return triangle;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func generate(numRows int) [][]int {
	triangle := make([][]int, numRows)
	for r := 0; r < numRows; r++ {
		row := make([]int, r+1)
		row[0], row[r] = 1, 1
		for c := 1; c < r; c++ {
			row[c] = triangle[r-1][c-1] + triangle[r-1][c]
		}
		triangle[r] = row
	}
	return triangle
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果题目只要求返回第 k 行，怎么把空间复杂度降到 O(k)？**

只留一个长度为 `k + 1` 的一维数组就够了，每一轮从右往左倒着更新 `row[c] += row[c - 1]`。之所以要倒序遍历，就是为了保证读取 `row[c - 1]` 时拿到的是上一行的旧值，不会惨遭本行刚算出的新值覆盖。

**Q: 杨辉三角每一行都左右对称，能不能利用对称性少算一半加法？**

完全没问题，内层循环只算到 `r / 2`，再顺手把对称位置 `row[r - c]` 填成一样的数，加法次数直接砍半。不过整体渐近时间复杂度依然是 `O(numRows^2)`，面试写代码时还是优先保证直白好懂，把完整循环写稳就行。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
