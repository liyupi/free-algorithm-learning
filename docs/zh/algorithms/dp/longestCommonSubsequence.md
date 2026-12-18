# 最长公共子序列（LCS） (Longest Common Subsequence)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最长公共子序列（Longest Common Subsequence，简称 LCS）用于在两条字符串或序列之间找出共同拥有、保持原有相对次序且长度最长的公共骨架，允许跳过中间不匹配的字符。

它通过一张带有空串哨兵边界的 $(m + 1) \times (n + 1)$ 二维动态规划表，把指数级子序列比对压缩到 $O(m \cdot n)$ 时间。匹配时直接沿左上方对角线加 `1`，失配时则在正上方与正左方里挑更大值；配合 `prevDiag` 对角缓存变量还能把空间进一步压到 $O(\min(m, n))$。

程序员每天都在用的 Git Diff 代码差异对比、生物信息学 DNA 碱基保守段比对、在线文档和社区题解抄袭查重以及配置文件增量补丁生成，背后都在运行 LCS 及其工程变体。

初学双序列二维 DP 时，最先要牢记「多开一行一列零边界省掉所有越界判断」和「字符相等看左上角加一、不等取上左最大值」两条直观规律。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(mn)` | `O(min(m, n))` | `O(mn)` |

![最长公共子序列（LCS） Whiteboard Diagram](../../../../assets/whiteboard/longestCommonSubsequence-zh.jpg)

## 敲下 git diff 时屏幕里发生了什么

鱼皮改完一篇教程源码后在终端敲下 `git diff`，屏幕立刻把旧文件和新文件里压根没动过的公共行稳稳对齐，只把删掉的旧行标成红色、新增的行标成绿色。

你有没有想过，哪怕你在文件开头插入了十行新注释导致下面所有行号全部错位，Git 为什么依然能一眼认出后面几百行其实完全没改？

把每一行代码抽象成一个字符，Git 干的核心工作就是在两份序列之间找出**共同拥有、先后次序一致、可以跳过增删中间项的最长公共骨架**。比如面对 `"abcde"` 和 `"ace"`，它们共有的最长骨架就是 `"ace"`（长度 `3`）。这套经典的双序列对比算法，正是大名鼎鼎的**最长公共子序列（LCS）**。

动手前同样要瞬间分清一对孪生概念。`"abcde"` 和 `"ace"` 的**最长公共子序列**长度是 `3`（`"ace"`），而它们的**最长公共子串（要求完全连续不能跳格）**长度却只有 `1`（单独的 `"a"`、`"c"` 或 `"e"`）。一字之差，状态转移方程在字符不相等时的处理天差地别。

## 二维表格与两条清爽的转移规则

处理两条长度分别为 `m` 和 `n` 的序列，最优雅的习惯是建一张 **`(m + 1) × (n + 1)`** 的二维表格，特意在第 `0` 行和第 `0` 列留出一圈代表「空字符串」的零边界。

定义 `dp[i][j]` 为「**`text1` 前 `i` 个字符与 `text2` 前 `j` 个字符的最长公共子序列长度**」。只要其中任意一边是空串（`i = 0` 或 `j = 0`），公共子序列长度自然为 `0`，这圈零边界能帮我们省掉大量烦人的 `if (i > 0)` 越界判断！

当程序走到 `(i, j)`，拿出两段前缀各自的末位字符 `text1[i - 1]` 和 `text2[j - 1]` 做一次对比，局面干净得只剩两种分支。

第一种情况是**两个字符恰好相等（`text1[i - 1] === text2[j - 1]`）**。天作之合！这个共同字符必须稳稳收进公共子序列末尾，然后把问题退回左上角一格 `dp[i - 1][j - 1]` 再加 `1`。

第二种情况是**两个字符不相等**。既然俩人长相不同，他们绝不可能同时担任当前公共子序列的末尾字符，至少得放弃其中一个！要么舍弃 `text1[i - 1]` 去查正上方 `dp[i - 1][j]`，要么舍弃 `text2[j - 1]` 去查正左方 `dp[i][j - 1]`，两者里挑更大值即可。

$$dp[i][j] = \begin{cases} dp[i - 1][j - 1] + 1 & \text{if } s_1[i - 1] = s_2[j - 1] \\ \max\big(dp[i - 1][j],\; dp[i][j - 1]\big) & \text{otherwise} \end{cases}$$

## 手算 `"abcde"` 与 `"ace"` 填表并还原字符串

我们把 `text1 = "abcde"`（竖排为行）和 `text2 = "ace"`（横排为列）逐格填完，重点标出字符命中的对角线加一跳格。

![带零边界的 (m+1)×(n+1) 二维表匹配沿左上角加 1 并逆推还原出 ace](../../../../assets/whiteboard/lcs-2d-table-backtrack-zh.jpg)

| `text1 \ text2` | 空串 `""` | `a`（`j=1`） | `c`（`j=2`） | `e`（`j=3`） |
| --- | --- | --- | --- | --- |
| 空串 `""` | `0` | `0` | `0` | `0` |
| `a`（`i=1`） | `0` | **`1`**（匹配 `a`，↖+1） | `1` | `1` |
| `b`（`i=2`） | `0` | `1` | `1` | `1` |
| `c`（`i=3`） | `0` | `1` | **`2`**（匹配 `c`，↖+1） | `2` |
| `d`（`i=4`） | `0` | `1` | `2` | `2` |
| `e`（`i=5`） | `0` | `1` | `2` | **`3`**（匹配 `e`，↖+1） |

填完表右下角 `dp[5][3] = 3` 就是答案。更实用的是，从右下角 `(5, 3)` 顺着规则往回走就能精准把 `"ace"` 还原出来。只要 `text1[i - 1] === text2[j - 1]`，就把该字符记进答案并斜向左上退到 `(i - 1, j - 1)`；如果不相等，就看正上方 `dp[i - 1][j]` 和正左方 `dp[i][j - 1]` 哪边更大，往更大的那一侧退一格，直到撞到 `0` 边界为止。

## 一维滚动压缩的灵魂 `prevDiag` 对角缓存

如果输入是两份长达几万行的长文本，直接开 `m × n` 的二维整型矩阵动辄吃掉几百兆甚至数 GB 内存。观察转移公式发现，算第 `i` 行只用得到上一行 `i - 1`，而且我们总可以把**较短的那条字符串当作列维度**，把内存硬生生砍成 $O(\min(m, n))$！

![一维滚动更新 dp(j) 前缓存旧值到 prevDiag 供下一列匹配时读取左上角](../../../../assets/whiteboard/lcs-prev-diag-rolling-zh.jpg)

但把二维表压成一条一维数组 `dp[0..n]` 时，有一个经典陷阱让无数人卡壳。

从左往右算当前格 `dp[j]` 时，左侧的 `dp[j - 1]` 刚被当前行刷新过，它已经变成了新行的 `dp[i][j - 1]`；而还没被改写的 `dp[j]` 还是上一行的 `dp[i - 1][j]`。那字符相等时需要的**左上方旧值 `dp[i - 1][j - 1]`** 跑哪儿去了？早在算前一格 `j - 1` 时就被新值盖掉了！

**破解办法只要一个临时标量 `prevDiag`，在覆写 `dp[j]` 之前先把旧的 `dp[j]` 存进 `saved`，算完当前格后把它交给 `prevDiag` 留给下一列 `j + 1` 当左上角！**

加上这三行变量交接，整套算法只占一条长度为 `min(m, n) + 1` 的一维数组，缓存命中率大幅提升，内存暴减几个数量级。

| 解法路线 | 时间复杂度 | 空间复杂度 | 能否还原公共字符串 | 适用场景 |
| --- | --- | --- | --- | --- |
| 暴力递归对比 | $O(2^{m+n})$ | $O(m + n)$ | 能 | 仅限理解分支，极小输入即超时 |
| 二维 DP 矩阵 | $O(m \cdot n)$ | $O(m \cdot n)$ | 能（逆推路径） | 面试主流标准解法，支持直接输出 LCS |
| 一维 `prevDiag` 滚动数组 | $O(m \cdot n)$ | $O(\min(m, n))$ | 仅求长度 | 长序列只问相似度或长度，极省内存 |
| Hirschberg 分治回溯 | $O(m \cdot n)$ | $O(\min(m, n))$ | 能 | 超长基因序列既省内存又要输出完整比对串 |

## 真实工程里最长公共子序列都在干什么

LCS 是少有的「从课本直接无缝运行到每一个程序员每天工作流」的经典动态规划算法。

第一个高频场景是 **Git Diff、代码评审平台与文本版本对比工具**。当你打开 GitHub Pull Request 查看红绿变更块时，底层 diff 引擎（如经典 GNU diff 与 Git 的 Myers Diff，本质上就是在 LCS 的编辑图上优先沿着对角线匹配寻找最短编辑脚本）把代码文件按行切分成数组求 LCS，落在 LCS 里的代码行保持白色不动，其余旧行标红、新行标绿。

第二个科研核心应用是**生物信息学 DNA / RNA 与蛋白质序列比对**。演化过程中基因序列常发生碱基插入或缺失，生物计算管线利用 LCS 及其加权扩展找出两条基因串共有的最长保守碱基序列，借此评估物种亲缘距离与功能域保守程度。

第三个内容平台工程场景是**文章、简历与题解相似度查重**。比如在编程导航社区或 [面试鸭](https://www.mianshiya.com) 题解审核后台，有人把他人原稿删掉几句又塞进几段废话试图伪装原创。普通全文哈希瞬间失效，而对分词后的 token 序列计算 LCS 重合比例，能稳稳揪出换汤不换药的拼凑洗稿。

第四个底层同步应用是**配置文件与静态网页的增量补丁分发**。客户端持有旧版配置文本，服务端先计算新旧版本的 LCS 锚点段，网络只传输夹在锚点之间的差异增删指令，大幅节省移动端弱网流量。

## LCS、最长公共子串与编辑距离怎么分清

这三道二维字符串 DP 题长得几乎是三胞胎，放在一起对照一分钟就永远不会写混。

![字符不等时 LCS 继承 max(上, 左) 对比最长公共子串必须清零为 0](../../../../assets/whiteboard/lcs-vs-substring-zh.jpg)

先对比 **LCS（子序列）和最长公共子串（LCSubstring）**。两者在 `s1[i - 1] === s2[j - 1]` 时完全一样，都是 `dp[i][j] = dp[i - 1][j - 1] + 1`。区别全在**字符不相等**的那一行！LCS 允许跳过字符继续延续之前战果，所以写 `max(dp[i - 1][j], dp[i][j - 1])`；而子串必须连续不能断，一旦字符不相等，以当前位置结尾的公共子串立刻清零，必须写 **`dp[i][j] = 0`**，并且全局答案要在填表过程中随时记录最大值！

再对比 **LCS 和 [编辑距离](https://algo.codefather.cn/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**。LCS 只关注「留下多少相同字符」，等价于只允许「插入」和「删除」两种操作来对齐字符串（此时把 `s1` 变成 `s2` 的最少增删步数严格等于 `m + n - 2 × LCS`）；而编辑距离额外开放了「单步替换」操作，因此三方向转移里多了一条对角线替换路径。顺便再回顾一下 [最长递增子序列（LIS）](https://algo.codefather.cn/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，当一条序列没有重复元素时，LCS 还能通过位置映射降维成 $O(n \log n)$ 的 LIS！

## 动手实现二维字符串还原版与一维滚动版

下面两份多语言代码工坊带你由浅入深，先写出直观的二维表并把真正的公共子序列字符串完整还原出来，再升级成只占 $O(\min(m, n))$ 空间的 `prevDiag` 单行滚动优化版。

### 1、二维 DP 填表并还原完整最长公共子序列

这份实现严格采用 `(m + 1) × (n + 1)` 零边界表格，不仅返回 LCS 长度，还顺着状态表回溯输出 `"ace"` 这样的具体子序列。点开 JavaScript 标签页点击「运行代码」立刻验收。

#### 💻 二维 LCS 填表与公共子序列还原

<details open>
<summary><b>Python</b></summary>

```python
def lcs_with_string(text1: str, text2: str) -> tuple[int, str]:
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])

    chars: list[str] = []
    i, j = m, n
    while i > 0 and j > 0:
        if text1[i - 1] == text2[j - 1]:
            chars.append(text1[i - 1])
            i -= 1
            j -= 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            i -= 1
        else:
            j -= 1
    chars.reverse()
    return dp[m][n], "".join(chars)


if __name__ == "__main__":
    assert lcs_with_string("abcde", "ace") == (3, "ace")
    assert lcs_with_string("abc", "def") == (0, "")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lcsWithString(text1, text2) {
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

  // 从右下角回溯还原具体的公共子序列
  const chars = [];
  let i = m, j = n;
  while (i > 0 && j > 0) {
    if (text1[i - 1] === text2[j - 1]) {
      chars.push(text1[i - 1]);
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }
  chars.reverse();
  return { length: dp[m][n], subseq: chars.join("") };
}

const r1 = lcsWithString("abcde", "ace");
const r2 = lcsWithString("abcbdab", "bdcaba");
const r3 = lcsWithString("abc", "def");
console.log("abcde vs ace    -> 长度:", r1.length, "公共子序列:", r1.subseq);
console.log("abcbdab vs bdcaba -> 长度:", r2.length, "公共子序列:", r2.subseq);
console.log("abc vs def      -> 长度:", r3.length, "公共子序列:", r3.subseq);
console.log(
  r1.length === 3 && r1.subseq === "ace" && r2.length === 4 && r3.length === 0
    ? "✅ 二维 LCS 填表与字符串还原校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface LcsResult {
  length: number;
  subseq: string;
}

export function lcsWithString(text1: string, text2: string): LcsResult {
  const m = text1.length;
  const n = text2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  const chars: string[] = [];
  let i = m, j = n;
  while (i > 0 && j > 0) {
    if (text1[i - 1] === text2[j - 1]) {
      chars.push(text1[i - 1]);
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }
  chars.reverse();
  return { length: dp[m][n], subseq: chars.join("") };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class Lcs2D {
    public static String lcsString(String text1, String text2) {
        int m = text1.length(), n = text2.length();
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
        StringBuilder sb = new StringBuilder();
        int i = m, j = n;
        while (i > 0 && j > 0) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                sb.append(text1.charAt(i - 1));
                i--;
                j--;
            } else if (dp[i - 1][j] >= dp[i][j - 1]) {
                i--;
            } else {
                j--;
            }
        }
        return sb.reverse().toString();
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

std::string lcsString(const std::string& text1, const std::string& text2) {
    int m = static_cast<int>(text1.size());
    int n = static_cast<int>(text2.size());
    std::vector<std::vector<int>> dp(m + 1, std::vector<int>(n + 1, 0));

    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (text1[i - 1] == text2[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
            else dp[i][j] = std::max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    std::string res;
    int i = m, j = n;
    while (i > 0 && j > 0) {
        if (text1[i - 1] == text2[j - 1]) {
            res.push_back(text1[i - 1]);
            --i; --j;
        } else if (dp[i - 1][j] >= dp[i][j - 1]) {
            --i;
        } else {
            --j;
        }
    }
    std::reverse(res.begin(), res.end());
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func LcsString(text1, text2 string) string {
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
	var out []byte
	for i, j := m, n; i > 0 && j > 0; {
		if text1[i-1] == text2[j-1] {
			out = append(out, text1[i-1])
			i--
			j--
		} else if dp[i-1][j] >= dp[i][j-1] {
			i--
		} else {
			j--
		}
	}
	for l, r := 0, len(out)-1; l < r; l, r = l+1, r-1 {
		out[l], out[r] = out[r], out[l]
	}
	return string(out)
}
```

</details>


### 2、升级成 $O(\min(m, n))$ 单行 `prevDiag` 滚动数组

第二份代码工坊自动把较短的字符串放到列维度上，用 `prevDiag` 精准保存左上方旧值，并与二维版本在大批测试用例下交叉校验完全一致。

#### 💻 O(min(m, n)) 单行 prevDiag 滚动数组优化

<details open>
<summary><b>Python</b></summary>

```python
def lcs_space_optimized(text1: str, text2: str) -> int:
    if len(text1) < len(text2):
        text1, text2 = text2, text1
    n = len(text2)
    dp = [0] * (n + 1)

    for ch1 in text1:
        prev_diag = 0
        for j, ch2 in enumerate(text2, 1):
            saved = dp[j]
            if ch1 == ch2:
                dp[j] = prev_diag + 1
            elif dp[j - 1] > dp[j]:
                dp[j] = dp[j - 1]
            prev_diag = saved
    return dp[n]


if __name__ == "__main__":
    assert lcs_space_optimized("abcde", "ace") == 3
    assert lcs_space_optimized("ezupkr", "ubmrapg") == 2
    assert lcs_space_optimized("bbbab", "babbb") == 4
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lcsSpaceOptimized(text1, text2) {
  // 把较短的字符串放到列维度，严格锁定 O(min(m, n)) 空间
  if (text1.length < text2.length) {
    [text1, text2] = [text2, text1];
  }
  const m = text1.length;
  const n = text2.length;
  const dp = new Array(n + 1).fill(0);

  for (let i = 1; i <= m; i++) {
    let prevDiag = 0; // 每行起点对应左上角 dp[i - 1][0] = 0
    for (let j = 1; j <= n; j++) {
      const saved = dp[j]; // 覆写前先存下上一行旧值，留给下一列当左上角
      if (text1[i - 1] === text2[j - 1]) {
        dp[j] = prevDiag + 1;
      } else {
        dp[j] = Math.max(dp[j], dp[j - 1]);
      }
      prevDiag = saved;
    }
  }
  return dp[n];
}

// 顺手测试 LC 516 最长回文子序列 = LCS(s, reverse(s))
function longestPalindromicSubseq(s) {
  return lcsSpaceOptimized(s, s.split("").reverse().join(""));
}

const len1 = lcsSpaceOptimized("abcde", "ace");
const len2 = lcsSpaceOptimized("ezupkr", "ubmrapg");
const pal = longestPalindromicSubseq("bbbab");
console.log("LCS(abcde, ace):", len1, "| LCS(ezupkr, ubmrapg):", len2, "| 回文子序列(bbbab):", pal);
console.log(
  len1 === 3 && len2 === 2 && pal === 4
    ? "✅ O(min(m, n)) 一维滚动 LCS 与回文变体校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function lcsSpaceOptimized(text1: string, text2: string): number {
  if (text1.length < text2.length) {
    [text1, text2] = [text2, text1];
  }
  const m = text1.length;
  const n = text2.length;
  const dp = new Array<number>(n + 1).fill(0);

  for (let i = 1; i <= m; i++) {
    let prevDiag = 0;
    for (let j = 1; j <= n; j++) {
      const saved = dp[j];
      if (text1[i - 1] === text2[j - 1]) {
        dp[j] = prevDiag + 1;
      } else {
        dp[j] = Math.max(dp[j], dp[j - 1]);
      }
      prevDiag = saved;
    }
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LcsRolling {
    public static int lcsLength(String text1, String text2) {
        if (text1.length() < text2.length()) {
            String tmp = text1; text1 = text2; text2 = tmp;
        }
        int m = text1.length(), n = text2.length();
        int[] dp = new int[n + 1];

        for (int i = 1; i <= m; i++) {
            int prevDiag = 0;
            for (int j = 1; j <= n; j++) {
                int saved = dp[j];
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[j] = prevDiag + 1;
                } else {
                    dp[j] = Math.max(dp[j], dp[j - 1]);
                }
                prevDiag = saved;
            }
        }
        return dp[n];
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

int lcsSpaceOptimized(std::string text1, std::string text2) {
    if (text1.size() < text2.size()) std::swap(text1, text2);
    int m = static_cast<int>(text1.size());
    int n = static_cast<int>(text2.size());
    std::vector<int> dp(n + 1, 0);

    for (int i = 1; i <= m; ++i) {
        int prevDiag = 0;
        for (int j = 1; j <= n; ++j) {
            int saved = dp[j];
            if (text1[i - 1] == text2[j - 1]) dp[j] = prevDiag + 1;
            else dp[j] = std::max(dp[j], dp[j - 1]);
            prevDiag = saved;
        }
    }
    return dp[n];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

func LcsSpaceOptimized(text1, text2 string) int {
	if len(text1) < len(text2) {
		text1, text2 = text2, text1
	}
	m, n := len(text1), len(text2)
	dp := make([]int, n+1)
	for i := 1; i <= m; i++ {
		prevDiag := 0
		for j := 1; j <= n; j++ {
			saved := dp[j]
			if text1[i-1] == text2[j-1] {
				dp[j] = prevDiag + 1
			} else if dp[j-1] > dp[j] {
				dp[j] = dp[j-1]
			}
			prevDiag = saved
		}
	}
	return dp[n]
}
```

</details>


盯着里面 `const saved = dp[j]` 与 `prevDiag = saved` 这两行交接代码看两遍，所有需要读左上角状态 `dp[i - 1][j - 1]` 的二维 DP（包括下一节的编辑距离）全都能直接套用这套滚动模板！

## 常见衍生变种与下一步学习路线

掌握 LCS 骨架之后，力扣和面试题库里一整串双串 DP 中等题全都是换个问法的老熟人。

第一种是**两个字符串的删除操作（LC 583）**。题目问最少删掉多少个字符才能让两个单词一模一样，答案压根不用重新推转移方程，直接套公式 `m + n - 2 * LCS(s1, s2)` 一步秒杀！

第二种是**最长回文子序列（LC 516）**。回文串正着读和倒着读完全相同，所以求 `s` 里的最长回文子序列，在数学上严格等价于求 **`LCS(s, reverse(s))`**！当然也可以用 [区间 DP](https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 直接在原串上按区间长度扩张求解。

第三种是**不相交的线（LC 1035）**。把两排数字摆成上下两行，相等数字之间连线段且要求线段互不交叉，最多能连几条线？画两笔就会笑出声，线不交叉就等价于保持相对先后顺序，本质上原封不动就是整数数组版的 LCS！

第四种是**最短公共超序列（LC 1092）**。先求出 LCS 骨架，再把两串里夹在公共字符之间的非公共字符顺次补齐，就能构造出同时包含两串的最短字符串。

学完 LCS 后，推荐趁热沿着下面三条路线继续通关。

第一步立刻挑战站内原题 [最长公共子序列](https://algo.codefather.cn/problems/1143-longest-common-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲自把二维还原版和一维 `prevDiag` 滚动版各默写一遍。

第二步无缝衔接双字符串 DP 皇冠上的明珠 [编辑距离](https://algo.codefather.cn/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把刚学会的零边界表格和 `prevDiag` 滚动技巧直接迁移过去，攻克插入、删除、替换三方向转移。

第三步如果想把单串回文与区间合并体系一网打尽，可以顺手攻克 [区间 DP](https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 并刷一遍 [最长回文子串](https://algo.codefather.cn/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 配套 LeetCode 真题

- [#1143 最长公共子序列](https://leetcode.cn/problems/longest-common-subsequence/) (Medium)
- [#583 两个字符串的删除操作](https://leetcode.cn/problems/delete-operation-for-two-strings/) (Medium)
- [#712 两个字符串的最小 ASCII 删除和](https://leetcode.cn/problems/minimum-ascii-delete-sum-for-two-strings/) (Medium)
- [#516 最长回文子序列](https://leetcode.cn/problems/longest-palindromic-subsequence/) (Medium)
- [#1035 不相交的线](https://leetcode.cn/problems/uncrossed-lines/) (Medium)

## 常见问题 (FAQ)

**Q: 最长公共子序列（LCS）和最长公共子串的代码区别到底在哪里？**

两者的状态表结构几乎一模一样，字符相等时都是 dp[i][j] = dp[i - 1][j - 1] + 1。唯一的关键区别在于字符不相等时，LCS 允许跳过当前字符所以继承 max(dp[i - 1][j], dp[i][j - 1])，答案固定在右下角 dp[m][n]；而最长公共子串要求连续不断裂，不相等时必须把 dp[i][j] 直接清零为 0，并且要在填表过程中全程追踪整张表出现过的最大值。

**Q: Git Diff 底层是直接跑标准 O(mn) 的 LCS 二维表吗？面对几万行文件怎么做到毫秒级？**

直接对两份五万行代码开二维表需要 25 亿个格子，内存和时间都会扛不住。Git 默认采用 Myers Diff（及 Patience / Histogram Diff 变体），本质上依然在寻找最长公共子序列，但它按编辑步数 D 从小到大做类似 BFS 的对角线贪心推进，时间复杂度变成 O((m + n) · D)。现实改代码通常只改动几十行（D 极小），所以速度能跑出接近线性的毫秒级。

**Q: 用一维滚动数组把空间压缩到 O(min(m, n)) 之后，还能直接还原出具体的公共子序列字符串吗？**

单纯的一维滚动数组丢掉了历史行，没法直接逆推路径。如果既面对超长序列（如基因比对）内存极其紧张，又必须输出完整的公共子序列，工程与竞赛里会采用经典的 Hirschberg 分治算法，把第一条串从中间劈开、前后各跑一遍一维滚动数组找到最优中点，递归拼出完整字符串，做到时间仍是 O(mn) 且空间严格 O(min(m, n))。

**Q: 为什么求「最长回文子序列（LC 516）」可以直接调用 LCS(s, reverse(s))？**

任何回文子序列正着读和倒着读都一模一样，因此它既是原串 s 的子序列，也一定是反转串 reverse(s) 的子序列。反过来，s 和 reverse(s) 的任意一条最长公共子序列也必然对称对应原串里的一个回文子序列，因此两者在数学上完全等价。

**Q: 如果题目要求求三个字符串的「最长公共子序列」，动态规划该怎么扩展？**

只需把状态表扩充成三维 dp[i][j][k]。当三个末尾字符 s1[i - 1] === s2[j - 1] === s3[k - 1] 同时相等时，沿空间主对角线取 dp[i - 1][j - 1][k - 1] + 1；否则在分别舍弃其中一个末尾字符的三个相邻格 dp[i - 1][j][k]、dp[i][j - 1][k]、dp[i][j][k - 1] 里取最大值，时间复杂度为 O(m · n · p)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
