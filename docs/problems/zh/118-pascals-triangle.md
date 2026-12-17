# #118 杨辉三角 (Pascal's Triangle)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/118-pascals-triangle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/118-pascals-triangle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/pascals-triangle/](https://leetcode.cn/problems/pascals-triangle/)

杨辉三角按行构造是入门级逐行动态规划问题。每行首尾固定为 1，中间元素满足 row[c] = prev[c - 1] + prev[c]，顺序生成前 numRows 行的时间复杂度为 O(numRows^2)，除返回结果本身外仅需 O(1) 辅助空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | dp | `O(numRows^2)` | `O(1)` |

## 题目核心要求

给定一个正整数 numRows，请你按行构造并返回杨辉三角的前 numRows 行。在杨辉三角中，每一行的首尾两个数字都是 1，而中间的每个数字都等于它上一行左上方和正上方两个数字之和。例如当 numRows 为 4 时，应返回 [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]。

如果我们用纯粹的数学公式去算杨辉三角里的每一个数，虽然知道第 $r$ 行第 $c$ 列的数字恰好是组合数 $C(r, c)$，但直接计算阶乘不仅容易触发整数溢出，还会带来不必要的重复乘除法。相比之下，利用杨辉三角天然的逐行递推结构，我们只需要最简单的加法就能稳稳地构造出整张表格。

当我们把杨辉三角按左对齐的方式排成一个直角三角形二维数组时，规律会瞬间清晰起来。对于第 $r$ 行（从 0 开始编号），这一行一共有 $r + 1$ 个元素。最左边的第 0 列和最右边的第 $r$ 列永远固定为 1，因为它们上方各自只有一个有效的相邻数字。而对于中间任意位置 $c$（满足 $1 \le c < r$），它对应的数值就是上一行同列位置和上一行左边一列位置之和，也就是 $row[c] = prev[c - 1] + prev[c]$。

这种由上一行结果直接推导出当前行结果的思路，本质上就是非常纯粹的二维动态规划。我们在外层按行号从 0 遍历到 $numRows - 1$，每次先创建一个长度等于 $r + 1$、全部填满 1 的新数组，然后用内层循环只去更新索引从 1 到 $r - 1$ 的中间元素即可。

提前把整行初始化为 1 有一个很舒服的好处：当 $r = 0$ 或 $r = 1$ 时，内层循环条件根本不会触发，程序不需要单独写额外的分支来特殊判断前两行，代码既简洁又不容易出现数组越界的问题。

## 手算推演示例

我们来以 `numRows = 4` 为例，逐行手算整个构造过程。当第 0 行开始时，程序创建一个长度为 1 且全为 1 的数组 `[1]`，内层循环不执行，直接把它加入结果列表。接着来到第 1 行，程序创建长度为 2 的数组 `[1, 1]`，由于中间没有待填充的位置，同样直接加入结果列表。

推进到第 2 行时，程序先准备好 `[1, 1, 1]`，随后根据上一行 `[1, 1]` 计算索引 1 处的数值，得到 `1 + 1 = 2`，这一行就变成了 `[1, 2, 1]`。最后构造第 3 行，程序先准备 `[1, 1, 1, 1]`，参考上一行 `[1, 2, 1]` 依次计算索引 1 的 `1 + 2 = 3` 和索引 2 的 `2 + 1 = 3`，得到 `[1, 3, 3, 1]`。四行全部生成完毕，最终返回完整的二维数组 `[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]`。

**复杂度分析**: `O(numRows^2)` / `O(1)` — 前 numRows 行总共包含 1 + 2 + ... + numRows = numRows * (numRows + 1) / 2 个元素，每个元素只需常数次加法即可生成，因此时间复杂度是 O(numRows^2)。如果不计入必须返回的答案数组，程序仅使用了几个循环索引变量，额外辅助空间复杂度是 O(1)。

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

**Q: 如果题目只要求返回第 k 行，怎样把空间复杂度降到 O(k)？**

我们可以只维护一个长度为 k + 1 的一维数组，并在每一轮从右向左倒序更新 row[c] += row[c - 1]。倒序更新可以确保我们在读取 row[c - 1] 时拿到的是上一行的旧值，避免被当前行刚刚写入的新值覆盖。

**Q: 杨辉三角的每一行左右对称，能否利用对称性减少一半加法？**

完全可以。我们只需要把内层循环计算到 r / 2，再把对称位置 row[r - c] 赋值为相同结果就能减少近一半的加法运算。不过从渐近复杂度的角度看，整体时间复杂度仍然是 O(numRows^2)，所以面试中通常优先写最直观清晰的完整遍历版本。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
