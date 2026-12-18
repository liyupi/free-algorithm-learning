# 编辑距离 (Edit Distance)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

编辑距离（Edit Distance，又称莱文斯坦距离 Levenshtein Distance）用于衡量两个字符串之间的差异程度，计算只允许通过「插入一个字符、删除一个字符、替换一个字符」三种基本操作，把字符串 A 变成字符串 B 所需的最少步骤数。

作为双字符串二维动态规划的集大成者，它把暴力三叉递归的 $O(3^{m+n})$ 压缩到 $O(m \cdot n)$ 时间，并能借助 `prevDiag` 对角缓存与行首边界刷新把空间进一步压低到 $O(\min(m, n))$。表格里的正上方、正左方和左上方三个邻居恰好一一对应删除、插入与替换三种编辑动作。

从搜索引擎「你是不是想搜」的拼写纠错、VS Code 变量名容错补全、语音识别与大模型评测中的字词错误率（CER / WER），到 DNA 碱基突变序列比对与风控模糊实体去重，底层核心算法全都是编辑距离。

零基础同学最先要牢记两点直觉，一是空串边界绝不是全 `0`，第 `0` 行和第 `0` 列必须填满 `0, 1, 2, ...`；二是二维格子里正上方代表删除、正左方代表插入、左上方代表替换或零成本匹配。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(mn)` | `O(min(m, n))` | `O(mn)` |

![编辑距离 Whiteboard Diagram](../../../../assets/whiteboard/editDistance-zh.jpg)

## 敲错变量名时 IDE 怎么秒懂你的心思

鱼皮写代码一着急，顺手把词条搜索里的 `"horse"` 敲成了 `"ros"`，或者在编辑器里把变量 `"intention"` 拼成了 `"execution"`。结果搜索框和代码提示连一秒都没迟疑，立刻在下方弹出「你是不是想输入……」的纠错推荐。

计算机既没有人类的语感，也不认识英文词根，它凭什么判断候选词典里哪个单词和你手滑打出来的错词「长得最像」？

答案就是苏联科学家弗拉基米尔·莱文斯坦在 1965 年提出的**编辑距离（Edit Distance / Levenshtein Distance）**。规则干净利落，每次操作只允许动一个字符，提供三种原子编辑动作，也就是**插入一个字符**、**删除一个字符**、**替换一个字符**。把字符串 `word1` 改造成 `word2` 所需的最少操作步数，就定义为它们的编辑距离。步数越小，说明两个词越像！

比如把 `"horse"` 变成 `"ros"`，可以先把开头的 `h` 替换成 `r` 得到 `"rorse"`，再删掉中间多余的 `r` 得到 `"rose"`，接着删掉末尾的 `e` 变成 `"ros"`，总共只动了 `3` 次手，而且绝找不到只需 `2` 步的更短改法。

## 为什么边界不能全填零 三个邻居一一对应三种操作

有了前面 [最长公共子序列（LCS）](https://algo.codefather.cn/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的二维表经验，编辑距离的状态定义立刻水到渠成。建一张 **`(m + 1) × (n + 1)`** 的二维表格，定义 `dp[i][j]` 为「**把 `word1` 前 `i` 个字符变成 `word2` 前 `j` 个字符的最少编辑步数**」。

![二维表中正上方删除、正左方插入、左上方替换或零成本匹配三方向图解](../../../../assets/whiteboard/editDistance-three-ops-zh.jpg)

动手填表前，先盯住最容易照搬 LCS 写错的**空串初始边界**！在 LCS 里，任意串和空串的公共子序列长度都是 `0`；可在编辑距离里，把长度为 `i` 的字符串变成空串，必须老老实实删掉全部 `i` 个字符，所以第 `0` 列必须是 **`dp[i][0] = i`**；同理，把空串变成长度为 `j` 的字符串，必须逐个插入 `j` 个字符，所以第 `0` 行必须是 **`dp[0][j] = j`**！

边界钉稳之后，走进任意一格 `(i, j)` 对比当前两段前缀的末位字符 `word1[i - 1]` 和 `word2[j - 1]`。

如果两个字符**本来就相等**，太省心了，压根不需要花费任何操作，直接零成本沿对角线抄左上方 `dp[i - 1][j - 1]`！

如果两个字符**不相等**，我们必须在末尾动一次编辑手术（代价 `+ 1`），对应棋盘上三个紧紧挨着的邻居格子，每一条箭头都带着无比清晰的物理画面。

第一条来自**正上方 `dp[i - 1][j] + 1`（删除操作）**。我们把 `word1` 末尾碍事的字符 `word1[i - 1]` 删掉，剩下的任务就是把 `word1` 前 `i - 1` 个字符变成 `word2` 前 `j` 个字符。

第二条来自**正左方 `dp[i][j - 1] + 1`（插入操作）**。我们先把 `word1` 前 `i` 个字符想办法改造成 `word2` 前 `j - 1` 个字符，接着顺手在屁股后面插一个 `word2[j - 1]` 就大功告成。

第三条来自**左上方 `dp[i - 1][j - 1] + 1`（替换操作）**。我们先把两串各自的前缀 `i - 1` 和 `j - 1` 对齐，然后直接把 `word1[i - 1]` 原地替换成 `word2[j - 1]`。

三条路里挑步数最省的那一条，就写出了编辑距离的传世转移方程。

$$dp[i][j] = \begin{cases} dp[i - 1][j - 1] & \text{if } w_1[i - 1] = w_2[j - 1] \\ 1 + \min\big(dp[i - 1][j],\; dp[i][j - 1],\; dp[i - 1][j - 1]\big) & \text{otherwise} \end{cases}$$

## 一步步手算把 `"horse"` 变成 `"ros"`

我们把 `word1 = "horse"`（作为行）变成 `word2 = "ros"`（作为列）整张二维表亲手填满，亲眼看最少 `3` 步是如何一路推演出来的。

![horse 变 ros 的完整二维填表、递增空串边界与最优回溯路径](../../../../assets/whiteboard/editDistance-horse-ros-table-zh.jpg)

| `word1 \ word2` | 空串 `""` | `r`（`j=1`） | `o`（`j=2`） | `s`（`j=3`） |
| --- | --- | --- | --- | --- |
| 空串 `""` | `0` | `1` | `2` | `3` |
| `h`（`i=1`） | `1` | `1`（替 `h->r`） | `2` | `3` |
| `o`（`i=2`） | `2` | `2` | `1`（匹配 `o`） | `2` |
| `r`（`i=3`） | `3` | `2`（匹配 `r`） | `2`（删 `r`） | `2` |
| `s`（`i=4`） | `4` | `3` | `3` | `2`（匹配 `s`） |
| `e`（`i=5`） | `5` | `4` | `4` | **`3`**（删 `e`） |

盯紧右下角 `(5, 3)` 的倒推路径，每一步都和肉眼方案严丝合缝。`(5, 3)` 的 `3` 来自上方 `(4, 3)` 加 `1`（删掉 `e`）；`(4, 3)` 因为 `s === s` 零成本来自左上 `(3, 2)`；`(3, 2)` 的 `2` 来自上方 `(2, 2)` 加 `1`（删掉 `r`）；`(2, 2)` 因为 `o === o` 零成本来自左上 `(1, 1)`；`(1, 1)` 的 `1` 来自左上 `(0, 0)` 加 `1`（把 `h` 替换成 `r`）。整套最优编辑剧本一览无余！

## 滚动数组省内存时藏着的行首刷新坑

和 LCS 一样，算第 `i` 行只用得到紧邻的上一行 `i - 1`，因此可以把较短的字符串放在列维度上，用一条长度为 `min(m, n) + 1` 的一维数组 `dp` 配合 `prevDiag` 变量，把空间复杂度压低到 $O(\min(m, n))$。

![编辑距离一维滚动每行开头先保存 prevDiag = dp(0) 再将行首刷新为 dp(0) = i](../../../../assets/whiteboard/editDistance-1d-row-init-zh.jpg)

但压缩编辑距离时，有一个比 LCS 多出来的**致命小坑**！

在 LCS 里，每一行的第 `0` 列永远恒等于 `0`，写一次 `let prevDiag = 0` 就完事了。可在编辑距离里，第 `i` 行的第 `0` 列对应的是 `dp[i][0] = i`，它会随着行号 `i` 不断变大！

**因此每一行外层循环刚一启动，必须先令 `prevDiag = dp[0]`（也就是上一行的旧值 `i - 1`），紧接着立刻把 `dp[0]` 刷新为当前行号 `i`！**

忘了这两行行首交接，第 `1` 列以后所有依赖左格和左上格的状态全都会错位一格，算出来的答案会悄悄偏小。

把编辑距离常见实现路线的复杂度与特点收进速查表，方便对照选用。

| 实现方案 | 时间复杂度 | 空间复杂度 | 能否还原编辑步骤 | 适用场景 |
| --- | --- | --- | --- | --- |
| 暴力三叉递归 | $O(3^{m+n})$ | $O(m + n)$ | 能 | 仅用于理解三操作分支，长度超 12 即超时 |
| 记忆化递归搜索 | $O(m \cdot n)$ | $O(m \cdot n)$ | 需辅助记录 | 适合快速验证转移逻辑 |
| 二维 DP 表格 | $O(m \cdot n)$ | $O(m \cdot n)$ | 能（逆推编辑剧本） | 面试主流写法，适合生成可视化修改建议 |
| 一维 `prevDiag` 滚动数组 | $O(m \cdot n)$ | $O(\min(m, n))$ | 仅求距离数值 | 大规模候选词打分、长文本相似度计算首选 |

## 真实工程里编辑距离都在干什么

编辑距离是算法与日常软件体验贴得最紧的桥梁之一，打开手机和电脑几乎每小时都在间接触发它。

第一个最家喻户晓的场景是**搜索引擎与 IDE 的拼写纠错及模糊查询**。Elasticsearch 默认支持的 `fuzziness: AUTO` 模糊检索、VS Code 和 JetBrains IDE 对手误拼错变量名的智能建议，以及编程导航站内搜索对用户错别字的自动容错，底层都会用编辑距离（常与 [字典树（Trie）](https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 BK 树配合剪枝）在海量词库里挑出距离为 `1` 或 `2` 的最相近词条。

第二个 AI 与多媒体工程高频场景是**语音识别（ASR）和大模型评测里的词错误率（WER）与字错误率（CER）**。评测一段语音转写模型或者 OCR 识别准确度时，工程管线会把模型预测结果和人工标准答案按词或按字切开，计算两者的编辑距离再除以标准答案总长度，从而客观统计插入幻觉、漏字和错字比例。

第三个科研支柱场景是**生物信息学 DNA 与蛋白质序列全局比对**。著名的 Needleman-Wunsch 全局序列比对算法本质上就是「带生物化学代价权重的编辑距离」，把普通替换为 `1` 升级成基于演化概率打分矩阵（如 BLOSUM62）的替换分，把插入删除称为空位罚分，帮助科研人员定位基因突变位点。

第四个大厂数据治理场景是**金融风控与主数据清洗里的模糊实体去重**。企业地址库、用户发票抬头或商户名称经常出现错别字与漏字（例如「北京海淀区中关村大街」与「北京市海淀中关村大街」），数据清洗引擎通过归一化编辑距离相似度（`1 - dist / max(m, n)`）把高度相似的脏记录精准聚成同一实体。

## 编辑距离、LCS 和汉明距离怎么分清

字符串相似度指标家族里，三个最常一起亮相的成员各有各的主场。

先对比**编辑距离和 [最长公共子序列（LCS）](https://algo.codefather.cn/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**。假如业务里**禁止替换字符**、只允许插入和删除，那么编辑距离就立刻退化为 `m + n - 2 × LCS`；一旦开放了「替换」且替换只需 `1` 步（比先删后插省了 `1` 步），就必须用编辑距离的完整三方向转移。

再对比**编辑距离和汉明距离（Hamming Distance）**。汉明距离只允许「替换」且强制要求两条字符串**长度严格相等**，只需单趟 $O(n)$ 逐位比较就能算完（二进制串配合 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 异或统计 1 的个数更是极速）；一旦字符串可能多敲或漏敲字符导致长度不等、整体错位，汉明距离立刻束手无策，必须切换回编辑距离。

## 动手实现二维剧本还原版与一维滚动压缩版

下面两段递进式多语言代码工坊带你彻底拿下编辑距离，第一段用二维表把每一步具体的「插入、删除、替换」编辑剧本清晰打印出来，第二段压缩成 $O(\min(m, n))$ 单行滚动数组并妥善处理行首刷新细节。

### 1、二维编辑距离并还原完整修改剧本

这份实现在填完 `(m + 1) × (n + 1)` 表格后，从右下角逆推回起点，把 `"horse"` 改成 `"ros"` 的每一个具体动作按顺序还原出来。点击 JavaScript 标签页「运行代码」亲自体验。

#### 💻 二维编辑距离与完整修改剧本还原

<details open>
<summary><b>Python</b></summary>

```python
def edit_distance_with_steps(word1: str, word2: str) -> tuple[int, list[str]]:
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

    ops: list[str] = []
    i, j = m, n
    while i > 0 or j > 0:
        if i > 0 and j > 0 and word1[i - 1] == word2[j - 1]:
            i -= 1
            j -= 1
        elif i > 0 and j > 0 and dp[i][j] == dp[i - 1][j - 1] + 1:
            ops.append(f"Replace '{word1[i - 1]}' -> '{word2[j - 1]}'")
            i -= 1
            j -= 1
        elif i > 0 and dp[i][j] == dp[i - 1][j] + 1:
            ops.append(f"Delete '{word1[i - 1]}'")
            i -= 1
        else:
            ops.append(f"Insert '{word2[j - 1]}'")
            j -= 1
    ops.reverse()
    return dp[m][n], ops


if __name__ == "__main__":
    dist1, steps1 = edit_distance_with_steps("horse", "ros")
    dist2, steps2 = edit_distance_with_steps("intention", "execution")
    assert dist1 == 3 and len(steps1) == 3
    assert dist2 == 5 and len(steps2) == 5
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function editDistanceWithSteps(word1, word2) {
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

  // 从右下角逆推具体操作剧本
  const ops = [];
  let i = m, j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && word1[i - 1] === word2[j - 1]) {
      i--; j--;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      ops.push("替换 '" + word1[i - 1] + "' -> '" + word2[j - 1] + "'");
      i--; j--;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      ops.push("删除 '" + word1[i - 1] + "'");
      i--;
    } else {
      ops.push("插入 '" + word2[j - 1] + "'");
      j--;
    }
  }
  ops.reverse();
  return { distance: dp[m][n], ops };
}

const r1 = editDistanceWithSteps("horse", "ros");
const r2 = editDistanceWithSteps("intention", "execution");
console.log("horse -> ros 步数:", r1.distance, "剧本:", r1.ops);
console.log("intention -> execution 步数:", r2.distance, "剧本:", r2.ops);
console.log(
  r1.distance === 3 && r1.ops.length === 3 && r2.distance === 5 && r2.ops.length === 5
    ? "✅ 二维编辑距离与剧本还原校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface EditScript {
  distance: number;
  ops: string[];
}

export function editDistanceWithSteps(word1: string, word2: string): EditScript {
  const m = word1.length;
  const n = word2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );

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

  const ops: string[] = [];
  let i = m, j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && word1[i - 1] === word2[j - 1]) {
      i--; j--;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      ops.push("Replace '" + word1[i - 1] + "' -> '" + word2[j - 1] + "'");
      i--; j--;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      ops.push("Delete '" + word1[i - 1] + "'");
      i--;
    } else {
      ops.push("Insert '" + word2[j - 1] + "'");
      j--;
    }
  }
  ops.reverse();
  return { distance: dp[m][n], ops };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class EditDistance2D {
    public static int minDistanceWithOps(String word1, String word2, List<String> ops) {
        int m = word1.length(), n = word2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
                }
            }
        }
        int i = m, j = n;
        while (i > 0 || j > 0) {
            if (i > 0 && j > 0 && word1.charAt(i - 1) == word2.charAt(j - 1)) {
                i--; j--;
            } else if (i > 0 && j > 0 && dp[i][j] == dp[i - 1][j - 1] + 1) {
                ops.add("Replace " + word1.charAt(i - 1) + " -> " + word2.charAt(j - 1));
                i--; j--;
            } else if (i > 0 && dp[i][j] == dp[i - 1][j] + 1) {
                ops.add("Delete " + word1.charAt(i - 1));
                i--;
            } else {
                ops.add("Insert " + word2.charAt(j - 1));
                j--;
            }
        }
        Collections.reverse(ops);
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

int editDistance2D(const std::string& word1, const std::string& word2, std::vector<std::string>& ops) {
    int m = static_cast<int>(word1.size());
    int n = static_cast<int>(word2.size());
    std::vector<std::vector<int>> dp(m + 1, std::vector<int>(n + 1, 0));

    for (int i = 0; i <= m; ++i) dp[i][0] = i;
    for (int j = 0; j <= n; ++j) dp[0][j] = j;

    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (word1[i - 1] == word2[j - 1]) dp[i][j] = dp[i - 1][j - 1];
            else dp[i][j] = 1 + std::min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
        }
    }
    int i = m, j = n;
    while (i > 0 || j > 0) {
        if (i > 0 && j > 0 && word1[i - 1] == word2[j - 1]) { --i; --j; }
        else if (i > 0 && j > 0 && dp[i][j] == dp[i - 1][j - 1] + 1) {
            ops.push_back(std::string("Replace ") + word1[i - 1] + " -> " + word2[j - 1]);
            --i; --j;
        } else if (i > 0 && dp[i][j] == dp[i - 1][j] + 1) {
            ops.push_back(std::string("Delete ") + word1[i - 1]);
            --i;
        } else {
            ops.push_back(std::string("Insert ") + word2[j - 1]);
            --j;
        }
    }
    std::reverse(ops.begin(), ops.end());
    return dp[m][n];
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package dp

import "fmt"

func EditDistance2D(word1, word2 string) (int, []string) {
	m, n := len(word1), len(word2)
	dp := make([][]int, m+1)
	for i := range dp {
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
	var ops []string
	for i, j := m, n; i > 0 || j > 0; {
		if i > 0 && j > 0 && word1[i-1] == word2[j-1] {
			i--
			j--
		} else if i > 0 && j > 0 && dp[i][j] == dp[i-1][j-1]+1 {
			ops = append(ops, fmt.Sprintf("Replace '%c' -> '%c'", word1[i-1], word2[j-1]))
			i--
			j--
		} else if i > 0 && dp[i][j] == dp[i-1][j]+1 {
			ops = append(ops, fmt.Sprintf("Delete '%c'", word1[i-1]))
			i--
		} else {
			ops = append(ops, fmt.Sprintf("Insert '%c'", word2[j-1]))
			j--
		}
	}
	for l, r := 0, len(ops)-1; l < r; l, r = l+1, r-1 {
		ops[l], ops[r] = ops[r], ops[l]
	}
	return dp[m][n], ops
}
```

</details>


### 2、升级成 $O(\min(m, n))$ 一维滚动压缩版

第二份代码工坊把较短字符串放进列维度，重点展示 `prevDiag` 和行首 `dp[0] = i` 的精准交接，并用 `"horse" -> "ros"`、`"intention" -> "execution"` 以及空串边界全量自测。

#### 💻 O(min(m, n)) 一维滚动编辑距离（含行首刷新）

<details open>
<summary><b>Python</b></summary>

```python
def min_edit_distance_1d(word1: str, word2: str) -> int:
    if len(word1) < len(word2):
        word1, word2 = word2, word1
    n = len(word2)
    dp = list(range(n + 1))

    for i, ch1 in enumerate(word1, 1):
        prev_diag = dp[0]
        dp[0] = i
        for j, ch2 in enumerate(word2, 1):
            saved = dp[j]
            if ch1 == ch2:
                dp[j] = prev_diag
            else:
                dp[j] = 1 + min(dp[j], dp[j - 1], prev_diag)
            prev_diag = saved
    return dp[n]


if __name__ == "__main__":
    assert min_edit_distance_1d("horse", "ros") == 3
    assert min_edit_distance_1d("intention", "execution") == 5
    assert min_edit_distance_1d("", "algo") == 4
    assert min_edit_distance_1d("dp", "dp") == 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function minEditDistance1D(word1, word2) {
  // 较短串放进列维度，确保空间严格 O(min(m, n))
  if (word1.length < word2.length) {
    [word1, word2] = [word2, word1];
  }
  const m = word1.length;
  const n = word2.length;
  const dp = new Array(n + 1);
  for (let j = 0; j <= n; j++) dp[j] = j; // 第 0 行边界

  for (let i = 1; i <= m; i++) {
    let prevDiag = dp[0]; // 先缓存上一行第 0 列 (i - 1)
    dp[0] = i;            // 立刻把当前行首刷新为 i（删除 i 个字符）
    for (let j = 1; j <= n; j++) {
      const saved = dp[j];
      if (word1[i - 1] === word2[j - 1]) {
        dp[j] = prevDiag;
      } else {
        dp[j] = 1 + Math.min(dp[j], dp[j - 1], prevDiag);
      }
      prevDiag = saved;
    }
  }
  return dp[n];
}

const d1 = minEditDistance1D("horse", "ros");
const d2 = minEditDistance1D("intention", "execution");
const d3 = minEditDistance1D("", "algo");
const d4 = minEditDistance1D("dp", "dp");
console.log("horse->ros:", d1, "| intention->execution:", d2, "| ''->algo:", d3, "| dp->dp:", d4);
console.log(
  d1 === 3 && d2 === 5 && d3 === 4 && d4 === 0
    ? "✅ O(min(m, n)) 一维滚动编辑距离校验通过"
    : "❌ 校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function minEditDistance1D(word1: string, word2: string): number {
  if (word1.length < word2.length) {
    [word1, word2] = [word2, word1];
  }
  const m = word1.length;
  const n = word2.length;
  const dp = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) dp[j] = j;

  for (let i = 1; i <= m; i++) {
    let prevDiag = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const saved = dp[j];
      if (word1[i - 1] === word2[j - 1]) {
        dp[j] = prevDiag;
      } else {
        dp[j] = 1 + Math.min(dp[j], dp[j - 1], prevDiag);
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
public class EditDistance1D {
    public static int minDistance(String word1, String word2) {
        if (word1.length() < word2.length()) {
            String tmp = word1; word1 = word2; word2 = tmp;
        }
        int m = word1.length(), n = word2.length();
        int[] dp = new int[n + 1];
        for (int j = 0; j <= n; j++) dp[j] = j;

        for (int i = 1; i <= m; i++) {
            int prevDiag = dp[0];
            dp[0] = i;
            for (int j = 1; j <= n; j++) {
                int saved = dp[j];
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dp[j] = prevDiag;
                } else {
                    dp[j] = 1 + Math.min(prevDiag, Math.min(dp[j], dp[j - 1]));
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

int minEditDistance1D(std::string word1, std::string word2) {
    if (word1.size() < word2.size()) std::swap(word1, word2);
    int m = static_cast<int>(word1.size());
    int n = static_cast<int>(word2.size());
    std::vector<int> dp(n + 1);
    for (int j = 0; j <= n; ++j) dp[j] = j;

    for (int i = 1; i <= m; ++i) {
        int prevDiag = dp[0];
        dp[0] = i;
        for (int j = 1; j <= n; ++j) {
            int saved = dp[j];
            if (word1[i - 1] == word2[j - 1]) dp[j] = prevDiag;
            else dp[j] = 1 + std::min({dp[j], dp[j - 1], prevDiag});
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

func MinEditDistance1D(word1, word2 string) int {
	if len(word1) < len(word2) {
		word1, word2 = word2, word1
	}
	m, n := len(word1), len(word2)
	dp := make([]int, n+1)
	for j := 0; j <= n; j++ {
		dp[j] = j
	}
	for i := 1; i <= m; i++ {
		prevDiag := dp[0]
		dp[0] = i
		for j := 1; j <= n; j++ {
			saved := dp[j]
			if word1[i-1] == word2[j-1] {
				dp[j] = prevDiag
			} else {
				best := dp[j]
				if dp[j-1] < best {
					best = dp[j-1]
				}
				if prevDiag < best {
					best = prevDiag
				}
				dp[j] = best + 1
			}
			prevDiag = saved
		}
	}
	return dp[n]
}
```

</details>


## 常见衍生变种与下一步学习路线

拿稳标准编辑距离之后，工业界和面试题库里还有四个非常实用的进阶变种值得收入武器库。

第一种是 **Damerau-Levenshtein 距离（相邻换位编辑距离）**。人类敲键盘最常犯的错误除了漏字、多字、敲错键，还有把相邻两个字母按反了（比如把 `"the"` 敲成 `"hte"`）。标准莱文斯坦距离需要 `2` 步，而 Damerau-Levenshtein 额外加入「相邻两字符互换仅算 `1` 步」，在 `w1[i - 1] === w2[j - 2]` 且 `w1[i - 2] === w2[j - 1]` 时再对比 `dp[i - 2][j - 2] + 1`，极度贴合真实输入法纠错！

第二种是**加权编辑距离**。不同操作的业务代价可以各不相同，比如把键盘上紧挨着的 `a` 和 `s` 互换代价设为 `0.5`，把距离很远的 `a` 和 `p` 互换设为 `1.5`，只需把转移方程里的常数 `1` 换成对应权重函数即可。

第三种是**相隔为 1 的编辑距离（LC 161）**。如果只需要判断两串编辑距离是不是「恰好等于 `1`」，完全不用开 $O(mn)$ 二维表！先判断长度差超过 `1` 直接返回 `false`，再单趟双指针 $O(n)$ 扫到第一处不相等位置，校验剩余后缀完全对齐即可。

第四种是**字典树（Trie）剪枝模糊搜索**。要在百万词典里找与查询词编辑距离 `<= 2` 的所有词，逐个算 DP 会超时；把词典建进 [字典树（Trie）](https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 后，沿着前缀树 DFS 同时维护当前一维 DP 行，一旦整行最小值都超过 `2` 就立刻把整棵子树剪枝砍掉，速度飙升百倍！

走到这里，经典动态规划的七大底座（斐波那契入门、0-1 背包、完全背包、零钱兑换、LIS、LCS、编辑距离）你已经全线贯通！推荐沿着下面三条路继续迈向高阶 DP 殿堂。

第一步立刻挑战站内原题 [编辑距离](https://algo.codefather.cn/problems/72-edit-distance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲手把二维剧本版和一维滚动版敲一遍跑绿。

第二步进军区间拆分与合并模型 [区间 DP](https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，攻克戳气球与矩阵链乘法，感受按区间长度从小到大扩张的全新填表方向。

第三步把状态机思维和图树结构融合进来，依次解锁 [股票 / 状态机 DP](https://algo.codefather.cn/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [树形 DP](https://algo.codefather.cn/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，真正成为大厂面试里遇 DP 不慌的高手。

## 配套 LeetCode 真题

- [#72 编辑距离](https://leetcode.cn/problems/edit-distance/) (Medium)
- [#583 两个字符串的删除操作](https://leetcode.cn/problems/delete-operation-for-two-strings/) (Medium)
- [#161 相隔为 1 的编辑距离](https://leetcode.cn/problems/one-edit-distance/) (Medium)
- [#712 两个字符串的最小 ASCII 删除和](https://leetcode.cn/problems/minimum-ascii-delete-sum-for-two-strings/) (Medium)
- [#97 交错字符串](https://leetcode.cn/problems/interleaving-string/) (Medium)

## 常见问题 (FAQ)

**Q: 编辑距离能不能先求两串的最长公共子序列（LCS），再用长度公式直接算出来？**

如果题目「不允许替换」、只允许插入和删除，那么最少步数严格等于 m + n - 2 × LCS。但标准编辑距离允许「1 步替换」抵消原本「1 次删除 + 1 次插入」的 2 步代价，因此不能直接用 LCS 长度公式替代。比如把 "cat" 变成 "dog"，LCS 是 0，增删需要 6 步，而标准编辑距离只需 3 次替换。

**Q: 在百万词条词典里做拼写纠错，对每个词都跑一遍编辑距离太慢了，工业界怎么加速？**

工程界有三大常用加速方案。第一是把词典放进字典树（Trie），沿着前缀树 DFS 同步维护 DP 行，只要某行最小值超过最大容忍距离 k（通常 k = 2）就立刻整枝剪掉；第二是使用满足三角不等式的 BK-Tree（Burkhard-Keller 树）按编辑距离分桶检索；第三是 SymSpell 算法，提前预处理删除 1 到 2 个字符的索引表，把线上查询压到接近 O(1)。

**Q: 编辑距离满足对称性吗？把 A 变成 B 和把 B 变成 A 的最少步数一定相等吗？**

只要插入代价等于删除代价、替换代价对称（标准莱文斯坦距离全部为 1），编辑距离就严格满足对称性，同时还满足非负性和三角不等式，是一个合法的数学度量距离（Metric）。正因如此，一维空间压缩时我们才能放心交换较短字符串到列维度而不改变结果。

**Q: 如何只用 O(n) 时间、不开二维数组判断两个字符串的编辑距离是否恰好为 1（LC 161）？**

先把较短串记为 s、较长串记为 t。若 len(t) - len(s) > 1 直接返回 false。接着从左往右逐位比对，遇到第一处 s[i] !== t[i] 时分两种情况，若两串等长，则只能靠替换当前位并校验 s[i+1..] === t[i+1..]；若 t 长 1 位，则只能靠删掉 t[i] 并校验 s[i..] === t[i+1..]。若整趟完全没遇分歧，则当且仅当 len(t) - len(s) === 1 时为 true。

**Q: 语音识别和大模型评测里的 WER（词错误率）是怎么用编辑距离算出来的？**

把标准参考文本和模型预测文本按词切分成两个词数组，把「单字符」替换成「单词」作为基本元素跑标准编辑距离，得到最少替换数 S、删除数 D 和插入数 I，然后计算 WER = (S + D + I) / 参考文本总词数 N。中文无空格分词时通常按单字计算 CER（字符错误率），底层公式完全相同。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
