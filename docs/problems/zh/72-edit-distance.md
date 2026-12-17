# #72 编辑距离 (Edit Distance)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/72-edit-distance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/72-edit-distance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/edit-distance/](https://leetcode.cn/problems/edit-distance/)

编辑距离用二维动态规划算两串间的最少修改步数，字符相等直接抄左上角，不等就在删除、插入、替换对应的上、左、左上三格中取最小值加 1，时空复杂度均为 O(m * n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(m * n)` | `O(m * n)` |

## 题目核心要求

给你两个单词 word1 和 word2，你可以对 word1 做三种单步修改，分别是插入一个字符、删除一个字符或者替换一个字符。请你算出把 word1 改成 word2 最少需要几步。比如把 "kite" 改成 "bit"，只需把 'k' 换成 'b' 再删掉末尾的 'e'，最少 2 步就搞定了。

## 拼写纠错的底层思路

平时鱼皮在搜索框里手滑拼错单词，系统立马跳出一句「你是不是想搜某某词」，背后算的其实就是编辑距离（也叫 Levenshtein 距离）。

因为可以随意插入、删除、替换字符，靠直觉从左往右硬凑特别容易走偏。某个字母到底该删掉还是替换，往往得看后面几个字母能不能对得齐。

## 建表和初始化边界

和最长公共子序列一脉相承，咱们继续拆解两个前缀。建一张 $(m + 1) \times (n + 1)$ 的二维表，定义 $dp[i][j]$ 表示把 `word1` 的前 $i$ 个字符改成 `word2` 的前 $j$ 个字符最少要花几步。

两条边界一眼就能看穿。把长度为 $i$ 的前缀变成空串，只能老老实实删 $i$ 次，所以第 0 列是 $dp[i][0] = i$。把空串变成长度为 $j$ 的目标前缀，只能老老实实插 $j$ 次，所以第 0 行是 $dp[0][j] = j$。

## 三种操作对应三格

接着来看表里的任意格子 $dp[i][j]$。如果两个前缀末尾字符本来就一样（`word1[i - 1] == word2[j - 1]`），这俩字母天生对齐，压根不花步数，直接抄左上角 $dp[i][j] = dp[i - 1][j - 1]$ 就行。

要是末尾字符不相等，最后一步无非落在删除、插入、替换三种操作里，而且每一种都严丝合缝对应着相邻的三个格子。

选择「删除」`word1` 的第 $i$ 个字符，问题变成把前 $i - 1$ 个字符改成前 $j$ 个字符，代价是正上方格子 $dp[i - 1][j] + 1$。

选择在 `word1` 末尾「插入」一个跟 `word2[j - 1]` 一样的字符，相当于把目标尾巴消掉了，问题变成把前 $i$ 个字符改成前 $j - 1$ 个字符，代价是正左方格子 $dp[i][j - 1] + 1$。

选择把 `word1[i - 1]` 直接「替换」成 `word2[j - 1]`，两边尾巴瞬间齐平，代价是左上角格子 $dp[i - 1][j - 1] + 1$。

**三选一挑出代价最小的，状态转移方程就是 $dp[i][j] = 1 + \min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])$。**

一路填到右下角，$dp[m][n]$ 就是最少编辑步数。

## 手算推演示例

咱们拿把 `word1 = "kite"` 改成 `word2 = "bit"` 来手算一遍 $5 \times 4$ 的表格。开局第 0 行是 `[0, 1, 2, 3]`，第 0 列依次是 `0, 1, 2, 3, 4`。

第 1 行处理 `'k'`。遇到 `'b'` 不等，从上 1、左 1、左上 0 里挑最小的 0 加 1 得 `dp[1][1] = 1`（把 `'k'` 换成 `'b'`），填完本行得到 `[1, 1, 2, 3]`。

第 2 行处理 `'i'`。第 1 列与 `'b'` 不等算得 2，第 2 列与 `'i'` 刚好相等，白嫖左上角 `dp[1][1] = 1`，第 3 列从上 2、左 1、左上 2 挑最小加 1 得 2，整行是 `[2, 2, 1, 2]`。

第 3 行处理 `'t'`。前两列算完是 3 和 2，第 3 列刚好对上末尾 `'t'`，直接继承左上角 `dp[2][2] = 1`（`"kit"` 变 `"bit"` 确实只要 1 步替换），本行是 `[3, 3, 2, 1]`。

第 4 行处理 `'e'`。前三列依次是 4、3、2，到了右下角 `'e' != 't'`，从上方 `dp[3][3] = 1`（删除 `'e'`）、左方 2 和左上 2 里挑出最小的 1 再加 1，算出 `dp[4][3] = 2` 并返回 2。

**复杂度分析**: `O(m * n)` / `O(m * n)` — 设 word1 和 word2 长度分别为 m 和 n，两层循环填满 (m + 1) * (n + 1) 的表格，每格只做常数次比较，所以时间复杂度和空间复杂度都是 O(m * n)。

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

**Q: 编辑距离和最长公共子序列（LCS）之间有啥内在联系？**

两道题的状态定义都在比较前缀 `(i, j)`。要是把「替换」操作禁掉、只准插入和删除，那么最少编辑步数就严格等于 `m + n - 2 * LCS(word1, word2)`，因为公共子序列原封不动留着，剩下不对齐的字符各自删掉或补上就行。

**Q: 如果插入、删除、替换的代价各不相同（比如替换要花 2 步代价），代码怎么改？**

把第 0 列和第 0 行的初始化分别乘上删除代价和插入代价，再把字符不等时的三项改成 `dp[i - 1][j] + deleteCost`、`dp[i][j - 1] + insertCost` 和 `dp[i - 1][j - 1] + replaceCost` 取最小就行，整套框架完全不用动。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
