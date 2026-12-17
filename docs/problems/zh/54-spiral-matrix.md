# #54 螺旋矩阵 (Spiral Matrix)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/54-spiral-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/54-spiral-matrix?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/spiral-matrix/](https://leetcode.cn/problems/spiral-matrix/)

螺旋矩阵（LC 54）是二维边界模拟的高频题。通过维护上下左右四条边界并按顺时针四步逐层收缩，辅以中段 `top <= bottom` 与 `left <= right` 边界守卫，无需访问标记数组即可在 O(mn) 时间与 O(1) 额外空间内完成遍历。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | matrix | `O(mn)` | `O(1)` |

## 题目核心要求

给定一个 `m` 行 `n` 列的二维矩阵，请我们像剥洋葱一样从左上角出发，沿着顺时针方向由外向内一圈一圈地收集矩阵中的所有元素，并把遍历结果按访问顺序拼成一维数组返回。

螺旋遍历看起来步骤很直观，可是一到真正动手写代码，很多同学容易在「方向数组加访问标记数组」里把转弯和越界绕晕，既多花了 O(mn) 的访问表内存，又容易写出差一的边界错误。

最清爽、面试官也最爱看的写法是「四边界收缩法」。我们直接在矩阵四周立起四面围墙：`top = 0` 代表当前尚未遍历的最上行，`bottom = m - 1` 代表最下行，`left = 0` 代表最左列，`right = n - 1` 代表最右列。只要上下围墙还没交叉（`top <= bottom`）并且左右围墙也没交叉（`left <= right`），就说明墙里还有没走完的元素，我们就能顺时针稳稳绕完这一层。

每一层严格由四条直线段组成：先沿着 `top` 行从 `left` 走到 `right`，走完后整条顶边已经收割干净，我们立刻把上围墙往下压一格（`top++`）；接着沿着 `right` 列从新的 `top` 走到 `bottom`，走完后把右围墙往左压一格（`right--`）；然后沿着 `bottom` 行从新的 `right` 走回 `left`，走完后把下围墙往上抬一格（`bottom--`）；最后沿着 `left` 列从新的 `bottom` 走回 `top`，走完后把左围墙往右推一格（`left++`）。

这套四边界写法里藏着一个必须牢记的防重复铁律：对于行数和列数不相等的长方形矩阵，剥到最内层时往往只剩「单横行」或者「单竖列」。在走完第一条顶边（`top++`）和第二条右边（`right--`）之后，`top` 可能已经超过 `bottom`，`left` 也可能已经超过 `right` 了！因此我们在执行第三步「从右往左走底边」之前，必须额外判断 `if (top <= bottom)`；在执行第四步「从下往上走左边」之前，也必须额外判断 `if (left <= right)`。加上这两道轻巧的闸门，不管是单行矩阵、单列矩阵还是任意奇偶尺寸的长方形矩阵，都不会多收一个重复元素。

## 手算推演示例

我们拿 3 行 4 列的长方形矩阵 `[[11, 12, 13, 14], [21, 22, 23, 24], [31, 32, 33, 34]]` 来演练（十位代表行号，个位代表列号）。初始围墙为 `top = 0, bottom = 2, left = 0, right = 3`。

第一圈先走顶边收集 `11, 12, 13, 14`，`top` 变为 `1`；再走右边收集 `24, 34`，`right` 变为 `2`；因为 `top(1) <= bottom(2)`，走底边从右往左收集 `33, 32, 31`，`bottom` 变为 `1`；因为 `left(0) <= right(2)`，走左边从下往上收集 `21`，`left` 变为 `1`。

进入第二圈时 `top = 1, bottom = 1, left = 1, right = 2`，只剩中间一条单横行。先走顶边收集 `22, 23`，随后 `top` 涨到 `2`。接着走右边 `for (i = 2; i <= 1)` 不执行，`right` 降到 `1`。此时检查第三步的闸门 `top(2) <= bottom(1)` 为假，直接跳过底边；第四步 `left(1) <= right(1)` 也跳过（因为 `bottom < top`），循环自然终止。我们恰好收集到全部 12 个元素 `[11, 12, 13, 14, 24, 34, 33, 32, 31, 21, 22, 23]`。

**复杂度分析**: `O(mn)` / `O(1)` — 矩阵中的每一个格子严格只被访问并加入结果数组一次，总时间复杂度为 O(mn)。除用于存放返回值的输出数组外，算法只维护四个整型边界变量，额外空间复杂度为 O(1)。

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

**Q: 为什么只需要在第 3 步和第 4 步前加 `if` 判断，第 1 步和第 2 步前不用加？**

因为外层 `while (top <= bottom && left <= right)` 在进入本轮之前已经保证了第 1 步合法；执行完第 1 步 `top++` 后，就算 `top > bottom`，第 2 步的 `for (i = top; i <= bottom; i++)` 也不会执行任何一次，只是把 `right--`。但到了第 3 步，`for (j = right; j >= left; j--)` 只检查左右界，若不额外确认 `top <= bottom`，就会把第 1 步刚走过的那一行反着再走一遍；第 4 步同理。

**Q: 这道题的套路能直接用来生成「螺旋矩阵 II（填入 1 到 n²）」吗？**

几乎原封不动就能复用！只需要先初始化一个 `n x n` 的空矩阵，把每次 `res.push(matrix[i][j])` 换成 `matrix[i][j] = num++` 即可，而且因为它是正方形矩阵，最后一层甚至不会出现长宽失衡，写起来更加顺畅。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
