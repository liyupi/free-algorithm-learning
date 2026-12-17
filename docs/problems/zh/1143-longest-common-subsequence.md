# #1143 最长公共子序列 (Longest Common Subsequence)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/1143-longest-common-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/1143-longest-common-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/longest-common-subsequence/](https://leetcode.cn/problems/longest-common-subsequence/)

最长公共子序列（LCS）是双字符串二维动态规划的核心模板，末尾字符相等就从左上角加 1，不等就在上方和左方里取大值，O(m * n) 时间和空间搞定。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(m * n)` | `O(m * n)` |

## 题目核心要求

给你两个字符串 text1 和 text2，请你找出两边都包含、且字符相对先后顺序一致的最长公共子序列，返回它的长度（注意子序列在原串里不用紧挨着）。比如面对 "acbd" 和 "abed"，它们共有的最长子序列是 "abd"，长度是 3。

## 从代码对比聊起

鱼皮平时提交代码前总要看一眼 `git diff`，对比新旧两版代码到底改了哪几行。其实代码差异对比和基因序列比对，底层核心算法都是这道「最长公共子序列（LCS）」。

要是靠暴力穷举，把第一个字符串的全部 $2^m$ 个子序列挨个拿去和第二个字符串匹配，字符串稍微长一点程序就直接卡死。

## 多留一行一列建表

碰到两个字符串比对的题，最稳的起手式就是把问题拆到「两个前缀之间来比」。

我们建一张 $(m + 1) \times (n + 1)$ 的二维表，定义 $dp[i][j]$ 表示 `text1` 的前 $i$ 个字符和 `text2` 的前 $j$ 个字符的最长公共子序列长度。

这里故意多留了第 0 行和第 0 列当「空串缓冲区」。空字符串跟任何串的公共子序列长度铁定是 0，这么一垫底，整张表第 0 行和第 0 列天然全是 0，后面写转移代码时再也不用担心下标减成负数越界。

## 按末尾字符分情况

接下来比较 `text1` 的第 $i$ 个字符（下标 $i - 1$）和 `text2` 的第 $j$ 个字符（下标 $j - 1$），结果只有两种可能。

第一种情况是两个末尾字符刚好相等。既然配对成功了，咱们直接把这对字符收入囊中，再把各自去掉最后一个字符后留下的最优成绩 $dp[i - 1][j - 1]$ 加上 1，得到 $dp[i][j] = dp[i - 1][j - 1] + 1$。

第二种情况是两个末尾字符不相等。这说明它们绝不可能同时充当公共子序列的尾巴，我们只能忍痛舍弃其中一个。

**要么扔掉 `text1` 的末尾去继承 $dp[i - 1][j]$，要么扔掉 `text2` 的末尾去继承 $dp[i][j - 1]$，哪边更长就选哪边。**

所以不相等时的公式就是 $dp[i][j] = \max(dp[i - 1][j], dp[i][j - 1])$。从上到下、从左到右把整张表填满，右下角的 $dp[m][n]$ 就是最终答案。

## 手算推演示例

咱们拿 `text1 = "acbd"` 和 `text2 = "abed"` 来逐行填一遍 $5 \times 5$ 的表格。第 0 行和第 0 列开局全是 0。

第 1 行对应字符 `'a'`，跟 `text2` 第 1 位 `'a'` 撞上了，于是 `dp[1][1] = dp[0][0] + 1 = 1`。后面跟 `'b'`、`'e'`、`'d'` 都不等，一直继承左边的值，整行填成 `[0, 1, 1, 1, 1]`。

第 2 行对应字符 `'c'`，它在 `"abed"` 里压根没出现过，每格都从上方和左方挑最大值，整行维持 `[0, 1, 1, 1, 1]`。

第 3 行对应字符 `'b'`，遇到 `text2` 第 2 位 `'b'` 匹配成功，`dp[3][2] = dp[2][1] + 1 = 2`，再把 2 顺势传到右边，整行变成 `[0, 1, 2, 2, 2]`。

第 4 行对应字符 `'d'`，前三列继承上方得 `[0, 1, 2, 2]`，走到第 4 列正好和 `text2` 末尾的 `'d'` 对上，从左上角 `dp[3][3] = 2` 加 1 算出 `dp[4][4] = 3`，恰好对应公共子序列 `"abd"`。

**复杂度分析**: `O(m * n)` / `O(m * n)` — 设两串长度分别为 m 和 n，二维表一共有 (m + 1) * (n + 1) 个格子，每格只做一次字符比对和取最大操作，所以时间和空间复杂度都是 O(m * n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def longest_common_subsequence(text1: str, text2: str) -> int:
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function longestCommonSubsequence(text1, text2) {
  const m = text1.length;
  const n = text2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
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
function longestCommonSubsequence(text1: string, text2: string): number {
  const m = text1.length;
  const n = text2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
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
    public int longestCommonSubsequence(String text1, String text2) {
        int m = text1.length();
        int n = text2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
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
    int longestCommonSubsequence(string text1, string text2) {
        int m = static_cast<int>(text1.size());
        int n = static_cast<int>(text2.size());
        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
        for (int i = 1; i <= m; ++i) {
            for (int j = 1; j <= n; ++j) {
                if (text1[i - 1] == text2[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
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

func longestCommonSubsequence(text1 string, text2 string) int {
	m, n := len(text1), len(text2)
	dp := make([][]int, m+1)
	for i := range dp {
		dp[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if text1[i-1] == text2[j-1] {
				dp[i][j] = dp[i-1][j-1] + 1
			} else if dp[i-1][j] >= dp[i][j-1] {
				dp[i][j] = dp[i-1][j]
			} else {
				dp[i][j] = dp[i][j-1]
			}
		}
	}
	return dp[m][n]
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果只需要长度，怎么把空间复杂度从 O(m * n) 压到 O(min(m, n))？**

算当前行时其实只看上一行的数据。挑更短的那个字符串当列维度，只开一条一维数组 `dp`，内层循环再用个临时变量 `prevDiag` 存住覆盖前的 `dp[j - 1]`（也就是左上角对角线的值），就能把空间稳稳压到 `O(min(m, n))`。

**Q: 要是面试官让你把具体的最长公共子序列打印出来，怎么从表里倒推？**

从右下角 `(m, n)` 往左上角倒着走就行。要是 `text1[i - 1] == text2[j - 1]`，就把这个字符收进结果并让 `i` 和 `j` 一起减 1；不相等就比一下 `dp[i - 1][j]` 和 `dp[i][j - 1]`，哪边大就往哪边退一步，最后把收到的字符反转过来就是答案。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
