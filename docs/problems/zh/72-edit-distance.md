# #72 编辑距离 (Edit Distance)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/72-edit-distance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/72-edit-distance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/edit-distance/](https://leetcode.cn/problems/edit-distance/)

编辑距离通过二维动态规划计算两字符串间的最小单步编辑次数。字符相等时直接继承左上角 dp[i - 1][j - 1]，不等时在删除、插入、替换对应的上、左、左上三格中取最小值加一，时间与空间复杂度均为 O(m * n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(m * n)` | `O(m * n)` |

## 题目核心要求

给定两个单词 word1 和 word2，你可以对 word1 执行三种单步编辑操作：插入一个字符、删除一个字符或者替换一个字符。请你计算把 word1 改写成 word2 所需的最少操作步数。例如把 "kite" 改成 "bit"，只需把 'k' 替换成 'b' 并删除末尾的 'e'，最少需要 2 步。

编辑距离（也叫 Levenshtein 距离）是拼写纠错、搜索引擎模糊联想和文档相似度评估的底层算法。面对插入、删除、替换三种自由度极高的操作，任何按字符位置顺序硬凑的贪心策略都极易走偏，因为某个位置到底应该选择删除还是替换，往往取决于后面几个字符能不能重新对齐。

与最长公共子序列一脉相承，我们同样把大问题拆解到两个前缀之间，建立一张 $(m + 1) \times (n + 1)$ 的二维状态表，定义 $dp[i][j]$ 表示把 `word1` 的前 $i$ 个字符变成 `word2` 的前 $j$ 个字符所需的最少操作步数。先看两条非常直白的边界：把长度为 $i$ 的前缀变成空串，只能老老实实执行 $i$ 次删除操作，所以第 0 列是 $dp[i][0] = i$；把空串变成长度为 $j$ 的目标前缀，只能老老实实执行 $j$ 次插入操作，所以第 0 行是 $dp[0][j] = j$。

现在来推导任意内部格子 $dp[i][j]$。如果两个前缀的末尾字符恰好相等（即 `word1[i - 1] == word2[j - 1]`），这两个字符天生对齐，根本不需要消耗任何编辑步数，直接继承左上角对角线的结果 $dp[i][j] = dp[i - 1][j - 1]$ 即可。

真正精彩的地方在于末尾字符不相等时。为了把 `word1` 的前 $i$ 个字符改造成 `word2` 的前 $j$ 个字符，我们的最后一步操作无非落在三种选择之中，而每一种选择都完美对应着二维表里相邻的三个格子。如果我们选择「删除」`word1` 的第 $i$ 个字符，那么问题变成把 `word1` 的前 $i - 1$ 个字符改成 `word2` 的前 $j$ 个字符，总代价是正上方格子 $dp[i - 1][j] + 1$。如果我们选择在 `word1` 末尾「插入」一个和 `word2[j - 1]` 相同的字符，这相当于抵消了目标串的末尾字符，问题变成把 `word1` 的前 $i$ 个字符改成 `word2` 的前 $j - 1$ 个字符，总代价是正左方格子 $dp[i][j - 1] + 1$。如果我们选择把 `word1[i - 1]` 直接「替换」成 `word2[j - 1]`，那么两者的末尾就齐平了，问题回到左上角对角线，总代价是 $dp[i - 1][j - 1] + 1$。

把这三种合法路线的最小代价取出来，我们就得到了整个动态规划里最优雅的方程之一：$dp[i][j] = 1 + \min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])$。沿着表格一路填到右下角，$dp[m][n]$ 便给出精确的最少编辑步数。

## 手算推演示例

我们来跟踪把 `word1 = "kite"` 改写成 `word2 = "bit"` 的 $5 \times 4$ 表格演变过程。初始化第 0 行为 `[0, 1, 2, 3]`，第 0 列依次为 `0, 1, 2, 3, 4`。

第 1 行处理字符 `'k'`：与 `'b'` 不等，从上 1、左 1、左上 0 中选最小的 0 加 1 得 `dp[1][1] = 1`（把 `'k'` 替换成 `'b'`）；继续填完本行得到 `[1, 1, 2, 3]`。

第 2 行处理字符 `'i'`：第 1 列与 `'b'` 不等得 2；第 2 列与 `'i'` 恰好相等，免费继承左上角 `dp[1][1] = 1`；第 3 列与 `'t'` 不等，在上方 2、左方 1、左上 2 中取最小加 1 得 2。本行是 `[2, 2, 1, 2]`。

第 3 行处理字符 `'t'`：前两列分别算出 3 和 2，第 3 列正好匹配目标末尾 `'t'`，免费继承左上角 `dp[2][2] = 1`（此时 `"kit"` 变成 `"bit"` 确实只需要 1 步替换）。本行是 `[3, 3, 2, 1]`。

第 4 行处理字符 `'e'`：前三列依次为 4、3、2；来到右下角第 3 列，`'e' != 't'`，我们在上方 `dp[3][3] = 1`（删除 `'e'`）、左方 `dp[4][2] = 2` 和左上 `dp[3][2] = 2` 之间挑最小的 1 再加 1，得到 `dp[4][3] = 2`。算法返回 2。

**复杂度分析**: `O(m * n)` / `O(m * n)` — 设 word1 和 word2 长度分别为 m 与 n，双层循环填充 (m + 1) * (n + 1) 的状态表，每格执行常数次比较，因此时间复杂度与空间复杂度均为 O(m * n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def min_distance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function minDistance(word1, word2) {
  const m = word1.length;
  const n = word2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function minDistance(word1: string, word2: string): number {
  const m = word1.length;
  const n = word2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int minDistance(String word1, String word2) {
        int m = word1.length();
        int n = word2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) {
            dp[i][0] = i;
        }
        for (int j = 0; j <= n; j++) {
            dp[0][j] = j;
        }
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    int del = dp[i - 1][j];
                    int ins = dp[i][j - 1];
                    int rep = dp[i - 1][j - 1];
                    dp[i][j] = 1 + Math.min(del, Math.min(ins, rep));
                }
            }
        }
        return dp[m][n];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int minDistance(string word1, string word2) {
        int m = static_cast<int>(word1.size());
        int n = static_cast<int>(word2.size());
        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
        for (int i = 0; i <= m; ++i) dp[i][0] = i;
        for (int j = 0; j <= n; ++j) dp[0][j] = j;
        for (int i = 1; i <= m; ++i) {
            for (int j = 1; j <= n; ++j) {
                if (word1[i - 1] == word2[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
                }
            }
        }
        return dp[m][n];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func minDistance(word1 string, word2 string) int {
	m, n := len(word1), len(word2)
	dp := make([][]int, m+1)
	for i := 0; i <= m; i++ {
		dp[i] = make([]int, n+1)
		dp[i][0] = i
	}
	for j := 0; j <= n; j++ {
		dp[0][j] = j
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if word1[i-1] == word2[j-1] {
				dp[i][j] = dp[i-1][j-1]
			} else {
				best := dp[i-1][j]
				if dp[i][j-1] < best {
					best = dp[i][j-1]
				}
				if dp[i-1][j-1] < best {
					best = dp[i-1][j-1]
				}
				dp[i][j] = best + 1
			}
		}
	}
	return dp[m][n]
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 编辑距离和最长公共子序列（LCS）之间有什么内在联系？**

两者的状态定义都是比较前缀 (i, j)。如果题目禁止「替换」操作、只允许插入和删除，那么把 word1 变成 word2 的最少编辑步数就严格等于 m + n - 2 * LCS(word1, word2)，因为保留最长公共子序列不动，其余不匹配的字符各自删除或补齐即可。

**Q: 如果插入、删除和替换的代价各不相同（比如替换代价是 2），代码该怎么修改？**

只需要把边界初始化分别乘上对应的删除代价和插入代价，并在字符不等的转移里把三项写成 dp[i - 1][j] + deleteCost、dp[i][j - 1] + insertCost 和 dp[i - 1][j - 1] + replaceCost 后取最小值即可，整体框架丝毫不需要改动。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
