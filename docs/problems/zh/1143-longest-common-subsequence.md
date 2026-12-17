# #1143 最长公共子序列 (Longest Common Subsequence)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/1143-longest-common-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/1143-longest-common-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/longest-common-subsequence/](https://leetcode.cn/problems/longest-common-subsequence/)

最长公共子序列（LCS）是双串二维动态规划的基石模型。若两前缀末字符相等则从左上角对角线加一，否则取上方或左方较大值，算法在 O(m * n) 时间与 O(m * n) 空间内给出精确长度。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(m * n)` | `O(m * n)` |

## 题目核心要求

给定两个字符串 text1 和 text2，请你找出同时存在于两者之中且字符相对先后顺序一致的最长公共子序列，并返回它的长度（子序列不需要在原串中连续出现）。例如对于 "acbd" 和 "abed"，它们共同拥有的最长子序列是 "abd"，长度为 3。

最长公共子序列（LCS）是版本控制工具做代码对比（Git diff）以及基因序列比对背后的核心模型。如果我们采用暴力枚举，把第一个字符串的全部 $2^m$ 个子序列逐一拿去和第二个字符串匹配，指数级复杂度立刻就会让人望而却步。

面对双字符串比对题，最稳健的思维方式是把问题缩小到「两个前缀之间的比对」。我们构造一张 $(m + 1) \times (n + 1)$ 的二维表格，定义 $dp[i][j]$ 表示 `text1` 的前 $i$ 个字符与 `text2` 的前 $j$ 个字符之间的最长公共子序列长度。故意把表格多留出一行一列当作下标 0，代表「其中某一方为空字符串」的边界情形，因为空串与任意字符串的公共子序列长度自然都是 0，这样整张表的第 0 行和第 0 列天然初始化为 0，后面写转移公式时完全不会出现负下标越界。

接下来我们考察 `text1` 的第 $i$ 个字符（下标 $i - 1$）与 `text2` 的第 $j$ 个字符（下标 $j - 1$）之间的关系，结果只会有两种可能。

第一种情况是这两个末尾字符恰好相等。既然它们已经成功配对，那么我们就把这对相同字符收入囊中，再把前面各自去掉一个字符后留下的最优结果 $dp[i - 1][j - 1]$ 加 1，得到 $dp[i][j] = dp[i - 1][j - 1] + 1$。

第二种情况是这两个末尾字符不相等。这说明它们绝对不可能同时作为公共子序列的最后一个字符出现，于是我们只能二选一地舍弃其中一个：要么忽略 `text1` 的当前字符去继承 $dp[i - 1][j]$，要么忽略 `text2` 的当前字符去继承 $dp[i][j - 1]$。我们在两者之间挑选更大的那一个，得到 $dp[i][j] = \max(dp[i - 1][j], dp[i][j - 1])$。按行从上到下、从左到右填满整张表格后，右下角的 $dp[m][n]$ 便是最终答案。

## 手算推演示例

我们来以 `text1 = "acbd"` 和 `text2 = "abed"` 为例，逐行观察 $5 \times 5$ 状态表的生成。第 0 行和第 0 列全部为 0。

第 1 行对应字符 `'a'`，它和 `text2` 第 1 个字符 `'a'` 相等，所以 `dp[1][1] = dp[0][0] + 1 = 1`，后面与 `'b'`、`'e'`、`'d'` 都不等，继承左侧值，这一行变成 `[0, 1, 1, 1, 1]`。

第 2 行对应字符 `'c'`，它在 `"abed"` 里完全没有出现，每格都取上方和左方的最大值，整行保持 `[0, 1, 1, 1, 1]`。

第 3 行对应字符 `'b'`，遇到 `text2` 第 2 个字符 `'b'` 时匹配成功，`dp[3][2] = dp[2][1] + 1 = 2`，随后向右侧传递，整行变为 `[0, 1, 2, 2, 2]`。

第 4 行对应字符 `'d'`，前三列继承上方值得到 `[0, 1, 2, 2]`，到了第 4 列正好和 `text2` 末尾的 `'d'` 匹配成功，于是从左上角对角线 `dp[3][3] = 2` 加 1 得到 `dp[4][4] = 3`。最终右下角结果 3 恰好对应公共子序列 `"abd"`。

**复杂度分析**: `O(m * n)` / `O(m * n)` — 设两字符串长度分别为 m 和 n，二维表共有 (m + 1) * (n + 1) 个状态，每个状态仅做常数次字符比较与取最大值运算，因此时间和空间复杂度均为 O(m * n)。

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

**Q: 如果只需要长度，怎样把空间复杂度从 O(m * n) 压缩到 O(min(m, n))？**

因为计算当前行时只用到上一行的数据，我们可以选取较短的字符串作为列维度，只开辟一维数组 dp，并在内层循环中用一个临时变量 prevDiag 记录被覆盖前的 dp[j - 1]（也就是左上角对角线的值），从而在 O(min(m, n)) 空间内完成计算。

**Q: 如果需要打印出具体的最长公共子序列字符串，该如何从二维表中反推？**

从右下角 (m, n) 出发一路向左上回溯：如果 text1[i - 1] == text2[j - 1]，就把这个字符收集起来并同时让 i 和 j 减 1；否则比较 dp[i - 1][j] 与 dp[i][j - 1]，哪边数值更大就朝哪边退一步。循环结束后将收集到的字符反转即为一条合法的最长公共子序列。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
