# #54 螺旋矩阵 (Spiral Matrix)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/54-spiral-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/54-spiral-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/spiral-matrix/](https://leetcode.cn/problems/spiral-matrix/)

螺旋矩阵（LC 54）是二维边界模拟高频题。维护上下左右四面围墙顺时针逐层收缩，配 top <= bottom 和 left <= right 闸门防重，耗时 O(mn)，空间 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | matrix | `O(mn)` | `O(1)` |

## 题目核心要求

给你一个 m 行 n 列的二维矩阵，要求像剥洋葱一样从左上角出发，沿着顺时针方向由外往里一圈圈收集矩阵里的所有数字，最后按访问顺序拼成一维数组返回。

## 别被方向数组绕晕

这道题光看题意特别好懂，就像鱼皮切一块长方形千层蛋糕，从左上角起步，顺时针贴着边一圈一圈往里切。

可真到动手敲代码，好多同学习惯开一张同样大小的 `visited` 布尔矩阵再配方向数组，结果拐弯判断、越界检查、差一错误绕成一团麻，还白白多花掉了 $O(mn)$ 的内存。

## 四边界围墙收缩法

面试官最爱看、写起来也最顺手的方法叫做「四边界收缩法」。咱们直接在矩阵外圈立起四面可以往里推的木板围墙。

`top = 0` 代表还没收割的最上面一行，`bottom = m - 1` 代表最下面一行，`left = 0` 代表最左边一列，`right = n - 1` 代表最右边一列。只要上下围墙还没碰穿（`top <= bottom`），并且左右围墙也没碰穿（`left <= right`），就说明墙里面还有蛋糕没切完，咱们就能沿着顺时针稳稳走完这一圈。

每一圈严格拆成四段直线，第 1 步贴着 `top` 行从 `left` 走到 `right`，收完顶边立刻把上围墙往下压 1 格（`top++`）；第 2 步贴着 `right` 列从新的 `top` 走到 `bottom`，收完右边立刻把右围墙往左压 1 格（`right--`）。

接着第 3 步贴着 `bottom` 行从新的 `right` 走回 `left`，收完底边把下围墙往上抬 1 格（`bottom--`）；第 4 步贴着 `left` 列从新的 `bottom` 走回 `top`，收完左边把左围墙往右推 1 格（`left++`）。

## 必加的两道防重复闸门

这套四围墙写法干净极了，但里面藏着一条绝对不能漏写的防重复铁律。

**当矩阵不是正方形，剥到最内层往往只剩「单横行」或「单竖列」，走完前两步后围墙就已经交叉了！**

你想想看，如果走完第 1 步（`top++`）和第 2 步（`right--`）之后，`top` 已经大于 `bottom`，或者 `left` 已经大于 `right`，这时你不加检查就硬去跑第 3 步和第 4 步，程序就会把刚刚收过的那一行或那一列反着又重收一遍！

所以在跑第 3 步「从右往左走底边」之前，一定要补一道 `if (top <= bottom)` 闸门；在跑第 4 步「从下往上走左边」之前，也要补一道 `if (left <= right)` 闸门。架上这两道轻巧的闸门，不管单行矩阵、单列矩阵还是任意奇偶尺寸的长方形，一个重复数字都不会多收。

## 手算推演示例

咱们拿 3 行 4 列的长方形矩阵 `[[11, 12, 13, 14], [21, 22, 23, 24], [31, 32, 33, 34]]` 来模拟一遍（十位表示行号，个位表示列号）。开局四面围墙分别是 `top = 0`、`bottom = 2`、`left = 0`、`right = 3`。

第 1 圈先走顶边收下 `11、12、13、14`，`top` 压到 `1`；再走右边收下 `24、34`，`right` 压到 `2`。检查闸门 `top(1) <= bottom(2)` 通过，走底边从右往左收下 `33、32、31`，`bottom` 抬到 `1`；再查闸门 `left(0) <= right(2)` 通过，走左边从下往上收下 `21`，`left` 推到 `1`。

进入第 2 圈时 `top = 1`、`bottom = 1`、`left = 1`、`right = 2`，中间恰好只剩一条单横行！先走顶边收下 `22、23`，随后 `top` 涨到 `2`。第 2 步右边循环 `i` 从 `2` 到 `1` 不执行，`right` 降到 `1`。

紧接着第 3 步闸门 `top(2) <= bottom(1)` 直接拦住，完美跳过底边！第 4 步 `i` 从 `bottom(1)` 倒推到 `top(2)` 也不会执行，外层循环自然结束。正好不重不漏收齐全部 12 个数 `[11, 12, 13, 14, 24, 34, 33, 32, 31, 21, 22, 23]`。

**复杂度分析**: `O(mn)` / `O(1)` — 矩阵里的每一个格子严格只被访问并放进结果数组 1 次，总时间复杂度是 O(mn)。除用来返回答案的结果列表外，只维护了上下左右 4 个整型边界变量，额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def spiral_order(matrix: List[List[int]]) -> List[int]:
    if not matrix or not matrix[0]:
        return []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    res: List[int] = []

    while top <= bottom and left <= right:
        for j in range(left, right + 1):
            res.append(matrix[top][j])
        top += 1

        for i in range(top, bottom + 1):
            res.append(matrix[i][right])
        right -= 1

        if top <= bottom:
            for j in range(right, left - 1, -1):
                res.append(matrix[bottom][j])
            bottom -= 1

        if left <= right:
            for i in range(bottom, top - 1, -1):
                res.append(matrix[i][left])
            left += 1

    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function spiralOrder(matrix) {
  if (matrix.length === 0 || matrix[0].length === 0) return [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;
  const res = [];

  while (top <= bottom && left <= right) {
    for (let j = left; j <= right; j++) res.push(matrix[top][j]);
    top++;

    for (let i = top; i <= bottom; i++) res.push(matrix[i][right]);
    right--;

    if (top <= bottom) {
      for (let j = right; j >= left; j--) res.push(matrix[bottom][j]);
      bottom--;
    }

    if (left <= right) {
      for (let i = bottom; i >= top; i--) res.push(matrix[i][left]);
      left++;
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function spiralOrder(matrix: number[][]): number[] {
  if (matrix.length === 0 || matrix[0].length === 0) return [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;
  const res: number[] = [];

  while (top <= bottom && left <= right) {
    for (let j = left; j <= right; j++) res.push(matrix[top][j]);
    top++;

    for (let i = top; i <= bottom; i++) res.push(matrix[i][right]);
    right--;

    if (top <= bottom) {
      for (let j = right; j >= left; j--) res.push(matrix[bottom][j]);
      bottom--;
    }

    if (left <= right) {
      for (let i = bottom; i >= top; i--) res.push(matrix[i][left]);
      left++;
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        List<Integer> res = new ArrayList<>();
        if (matrix.length == 0 || matrix[0].length == 0) return res;
        int top = 0, bottom = matrix.length - 1;
        int left = 0, right = matrix[0].length - 1;

        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) res.add(matrix[top][j]);
            top++;

            for (int i = top; i <= bottom; i++) res.add(matrix[i][right]);
            right--;

            if (top <= bottom) {
                for (int j = right; j >= left; j--) res.add(matrix[bottom][j]);
                bottom--;
            }

            if (left <= right) {
                for (int i = bottom; i >= top; i--) res.add(matrix[i][left]);
                left++;
            }
        }
        return res;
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
    vector<int> spiralOrder(vector<vector<int>>& matrix) {
        if (matrix.empty() || matrix[0].empty()) return {};
        int top = 0, bottom = static_cast<int>(matrix.size()) - 1;
        int left = 0, right = static_cast<int>(matrix[0].size()) - 1;
        vector<int> res;
        res.reserve(matrix.size() * matrix[0].size());

        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) res.push_back(matrix[top][j]);
            top++;

            for (int i = top; i <= bottom; i++) res.push_back(matrix[i][right]);
            right--;

            if (top <= bottom) {
                for (int j = right; j >= left; j--) res.push_back(matrix[bottom][j]);
                bottom--;
            }

            if (left <= right) {
                for (int i = bottom; i >= top; i--) res.push_back(matrix[i][left]);
                left++;
            }
        }
        return res;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func spiralOrder(matrix [][]int) []int {
	if len(matrix) == 0 || len(matrix[0]) == 0 {
		return nil
	}
	top, bottom := 0, len(matrix)-1
	left, right := 0, len(matrix[0])-1
	res := make([]int, 0, len(matrix)*len(matrix[0]))

	for top <= bottom && left <= right {
		for j := left; j <= right; j++ {
			res = append(res, matrix[top][j])
		}
		top++

		for i := top; i <= bottom; i++ {
			res = append(res, matrix[i][right])
		}
		right--

		if top <= bottom {
			for j := right; j >= left; j-- {
				res = append(res, matrix[bottom][j])
			}
			bottom--
		}

		if left <= right {
			for i := bottom; i >= top; i-- {
				res = append(res, matrix[i][left])
			}
			left++
		}
	}
	return res
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么只在第 3 步和第 4 步前加 `if` 判断，第 1 步和第 2 步前不用加？**

外层 `while (top <= bottom && left <= right)` 进门时已经替第 1 步把好关了。第 1 步执行完 `top++` 后，就算 `top > bottom`，第 2 步的 `for (i = top; i <= bottom; i++)` 循环条件本身就不成立，压根不会多收元素。可到了第 3 步，`for (j = right; j >= left; j--)` 只盯左右界不管上下界，不加 `top <= bottom` 就会把第 1 步刚走完的那行反着再走一遍，第 4 步也是同理。

**Q: 这套四边界写法能直接拿来解「螺旋矩阵 II（往 n x n 里填 1 到 n²）」吗？**

几乎原封不动就能抄过去用！提前开好一个 `n x n` 的空矩阵，把每次读数 `res.push(matrix[i][j])` 换成填数 `matrix[i][j] = num++` 就完工了。而且因为正方形矩阵长宽相等，最后一层连长宽失衡都不会碰到，写起来更加丝滑。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
