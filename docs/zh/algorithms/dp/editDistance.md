# 编辑距离 (Edit Distance)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

编辑距离（Edit Distance），把单词 A 变成单词 B 的最少插入/删除/替换步数，拼写纠错与 DNA 序列比对的经典二维 DP。它的典型时间复杂度为 O(mn)，空间复杂度为 O(min(m, n))，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(mn)` | `O(min(m, n))` | `O(mn)` |

## 搜索引擎怎么猜错别字

鱼皮在搜索引擎里原本想查 `cute`，结果手一滑敲成了 `cat`，页面顶部却贴心地跳出提示问你是不是想找 `cute`。

后台之所以能这么聪明，靠的就是计算两个单词之间的「编辑距离」。它规定每次只能做 3 种基本动作，就是插入 1 个字符、删除 1 个字符，或者替换 1 个字符，然后算算把 `cat` 变成 `cute` 最少需要几步。

## 为什么直接枚举走不通

如果从 `cat` 出发，把每一步能做的插入、删除、替换全部递归试一遍，每多改 1 个位置，分支数就会成倍翻滚。

哪怕两个单词只有 15 个字母，不同操作顺序会反复撞进一模一样的中间状态，计算量轻松飙到指数级。动态规划要做的，就是把每个前缀子串的最小步数记在表格里，绝对不重复算第二次。

## 一步步填满状态表

我们定义 `dp[i][j]` 表示把第一个单词前 `i` 个字母，变成第二个单词前 `j` 个字母所需的最少操作次数。

先处理边界情况。把空串变成长度为 `j` 的单词，只能老老实实插入 `j` 次，所以 `dp[0][j] = j`；把长度为 `i` 的单词变成空串，只能老老实实删除 `i` 次，所以 `dp[i][0] = i`。

接着看一般情况。如果当前末尾字母相等，什么都不用干，直接继承左上角 `dp[i - 1][j - 1]`。如果末尾字母不一样，就在 3 种操作里挑步数最小的，再加 1 步。

从上方格子 `dp[i - 1][j]` 过来代表删除当前字母，从左方格子 `dp[i][j - 1]` 过来代表插入目标字母，从左上角 `dp[i - 1][j - 1]` 过来代表直接替换。

我们用 `cat` 变 `cute` 亲手算一遍整张表。

| `dp` | 空 | `c` | `u` | `t` | `e` |
| --- | --- | --- | --- | --- | --- |
| 空 | 0 | 1 | 2 | 3 | 4 |
| `c` | 1 | 0 | 1 | 2 | 3 |
| `a` | 2 | 1 | 1 | 2 | 3 |
| `t` | 3 | 2 | 2 | 1 | 2 |

可以挑几个关键格子验证一下。算 `ca` 变 `c` 时，上方 `dp[1][1] = 0`，删除 `a` 只要 1 步。算 `ca` 变 `cu` 时，左上角 `dp[1][1] = 0`，把 `a` 替换成 `u` 只要 1 步。

算到 `cat` 变 `cut` 时，末尾 `t` 和 `t` 相等，直接抄左上角得到 1。最后 `cat` 变 `cute`，在 `cat` 变 `cut` 的基础上插入一个 `e`，左方 `dp[3][3] + 1 = 2`，搞定！

整个算法时间复杂度是 $O(mn)$，空间复杂度也是 $O(mn)$。

## 真实开发用在哪里

除了拼写纠错和搜索引擎的模糊提示，编辑距离还常用于自然语言处理里的文本相似度评估、OCR 识别准确率打分，以及语音识别里衡量识别结果和真实字幕差了多少（字错率 WER）。

## 动手写时防踩坑

最常见的失误就是忘了初始化第 0 行和第 0 列，如果把它们默认留成 0，整张表算出来的步数全都会偏小。

另外，如果你打算用滚动数组把空间优化到 $O(\min(m, n))$，千万别忘了提前用临时变量存住「修改前的左上角 `dp[i - 1][j - 1]`」。一旦同行刷新把旧值覆盖掉，替换操作的代价就会算错。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def edit_distance(str1, str2):
    """
    计算两个字符串之间的编辑距离
    :param str1: 第一个字符串
    :param str2: 第二个字符串
    :return: 编辑距离
    """
    if not str1:
        return len(str2)
    if not str2:
        return len(str1)
    
    m, n = len(str1), len(str2)
    
    # dp[i][j] 表示 str1[0...i-1] 转换到 str2[0...j-1] 所需的最小操作数
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    # 初始化边界条件
    for i in range(m + 1):
        dp[i][0] = i  # str1前i个字符转换为空串需要i次删除操作
    for j in range(n + 1):
        dp[0][j] = j  # 空串转换为str2前j个字符需要j次插入操作
    
    # 填充DP表格
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if str1[i - 1] == str2[j - 1]:
                # 当前字符相同，不需要操作
                dp[i][j] = dp[i - 1][j - 1]
            else:
                # 取三种操作的最小值:
                # 1. 替换操作: dp[i-1][j-1] + 1
                # 2. 删除操作: dp[i-1][j] + 1
                # 3. 插入操作: dp[i][j-1] + 1
                dp[i][j] = min(
                    dp[i - 1][j - 1] + 1,  # 替换
                    dp[i - 1][j] + 1,      # 删除
                    dp[i][j - 1] + 1       # 插入
                )
    
    # dp[m][n] 包含将str1转换为str2的最小操作数
    return dp[m][n]

def get_edit_operations(str1, str2):
    """
    获取编辑距离的操作路径
    :param str1: 第一个字符串
    :param str2: 第二个字符串
    :return: 包含距离和操作路径的字典
    """
    if not str1:
        return {
            "distance": len(str2),
            "operations": ["插入"] * len(str2)
        }
    if not str2:
        return {
            "distance": len(str1),
            "operations": ["删除"] * len(str1)
        }
    
    m, n = len(str1), len(str2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    ops = [[None] * (n + 1) for _ in range(m + 1)]
    
    # 初始化
    for i in range(m + 1):
        dp[i][0] = i
        ops[i][0] = "删除"
    for j in range(n + 1):
        dp[0][j] = j
        ops[0][j] = "插入"
    
    # 填充表格
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if str1[i - 1] == str2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
                ops[i][j] = "匹配"
            else:
                replace = dp[i - 1][j - 1] + 1
                delete = dp[i - 1][j] + 1
                insert = dp[i][j - 1] + 1
                
                dp[i][j] = min(replace, delete, insert)
                
                if dp[i][j] == replace:
                    ops[i][j] = "替换"
                elif dp[i][j] == insert:
                    ops[i][j] = "插入"
                else:
                    ops[i][j] = "删除"
    
    # 回溯找出操作路径
    operations = []
    i, j = m, n
    
    while i > 0 or j > 0:
        operations.insert(0, {
            "type": ops[i][j],
            "position": [i, j],
            "char1": str1[i - 1] if i > 0 else None,
            "char2": str2[j - 1] if j > 0 else None
        })
        
        if i > 0 and j > 0 and (ops[i][j] == "匹配" or ops[i][j] == "替换"):
            i -= 1
            j -= 1
        elif j > 0 and ops[i][j] == "插入":
            j -= 1
        elif i > 0 and ops[i][j] == "删除":
            i -= 1
        else:
            if i > 0:
                i -= 1
            elif j > 0:
                j -= 1
    
    return {"distance": dp[m][n], "operations": operations}
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 编辑距离的动态规划实现
 * @param {string} str1 - 第一个字符串
 * @param {string} str2 - 第二个字符串
 * @return {number} - 编辑距离
 */
function editDistance(str1, str2) {
  if (str1.length === 0) return str2.length;
  if (str2.length === 0) return str1.length;
  
  const m = str1.length;
  const n = str2.length;
  
  // dp[i][j] 表示 str1[0...i-1] 转换到 str2[0...j-1] 所需的最小操作数
  const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
  
  // 初始化边界条件
  for (let i = 0; i <= m; i++) {
    dp[i][0] = i; // str1前i个字符转换为空串需要i次删除操作
  }
  for (let j = 0; j <= n; j++) {
    dp[0][j] = j; // 空串转换为str2前j个字符需要j次插入操作
  }
  
  // 填充DP表格
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        // 当前字符相同，不需要操作
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        // 取三种操作的最小值:
        // 1. 替换操作: dp[i-1][j-1] + 1
        // 2. 删除操作: dp[i-1][j] + 1
        // 3. 插入操作: dp[i][j-1] + 1
        dp[i][j] = Math.min(
          dp[i - 1][j - 1] + 1, // 替换
          dp[i - 1][j] + 1,     // 删除
          dp[i][j - 1] + 1      // 插入
        );
      }
    }
  }
  
  // dp[m][n] 包含将str1转换为str2的最小操作数
  return dp[m][n];
}

/**
 * 获取编辑距离的操作路径
 * @param {string} str1 - 第一个字符串
 * @param {string} str2 - 第二个字符串
 * @return {Object} - 包含距离和操作路径的对象
 */
function getEditOperations(str1, str2) {
  if (str1.length === 0) {
    return { 
      distance: str2.length, 
      operations: Array(str2.length).fill("插入") 
    };
  }
  if (str2.length === 0) {
    return { 
      distance: str1.length, 
      operations: Array(str1.length).fill("删除") 
    };
  }
  
  const m = str1.length;
  const n = str2.length;
  const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
  const ops = Array(m + 1).fill(0).map(() => Array(n + 1).fill(null));
  
  // 初始化
  for (let i = 0; i <= m; i++) {
    dp[i][0] = i;
    ops[i][0] = "删除";
  }
  for (let j = 0; j <= n; j++) {
    dp[0][j] = j;
    ops[0][j] = "插入";
  }
  
  // 填充表格
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
        ops[i][j] = "匹配";
      } else {
        const replace = dp[i - 1][j - 1] + 1;
        const del = dp[i - 1][j] + 1;
        const ins = dp[i][j - 1] + 1;
        
        dp[i][j] = Math.min(replace, del, ins);
        
        if (dp[i][j] === replace) {
          ops[i][j] = "替换";
        } else if (dp[i][j] === ins) {
          ops[i][j] = "插入";
        } else {
          ops[i][j] = "删除";
        }
      }
    }
  }
  
  // 回溯找出操作路径
  const operations = [];
  let i = m, j = n;
  
  while (i > 0 || j > 0) {
    operations.unshift({
      type: ops[i][j],
      position: [i, j],
      char1: i > 0 ? str1[i - 1] : null,
      char2: j > 0 ? str2[j - 1] : null
    });
    
    if (i > 0 && j > 0 && (ops[i][j] === "匹配" || ops[i][j] === "替换")) {
      i--; j--;
    } else if (j > 0 && ops[i][j] === "插入") {
      j--;
    } else if (i > 0 && ops[i][j] === "删除") {
      i--;
    } else {
      if (i > 0) i--;
      else if (j > 0) j--;
    }
  }
  
  return { distance: dp[m][n], operations };
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Edit Distance
/**
 * 编辑距离的动态规划实现
 * @param {string} str1 - 第一个字符串
 * @param {string} str2 - 第二个字符串
 * @return {number} - 编辑距离
 */
function editDistance(str1, str2) {
  if (str1.length === 0) return str2.length;
  if (str2.length === 0) return str1.length;
  
  const m = str1.length;
  const n = str2.length;
  
  // dp[i][j] 表示 str1[0...i-1] 转换到 str2[0...j-1] 所需的最小操作数
  const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
  
  // 初始化边界条件
  for (let i = 0; i <= m; i++) {
    dp[i][0] = i; // str1前i个字符转换为空串需要i次删除操作
  }
  for (let j = 0; j <= n; j++) {
    dp[0][j] = j; // 空串转换为str2前j个字符需要j次插入操作
  }
  
  // 填充DP表格
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        // 当前字符相同，不需要操作
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        // 取三种操作的最小值:
        // 1. 替换操作: dp[i-1][j-1] + 1
        // 2. 删除操作: dp[i-1][j] + 1
        // 3. 插入操作: dp[i][j-1] + 1
        dp[i][j] = Math.min(
          dp[i - 1][j - 1] + 1, // 替换
          dp[i - 1][j] + 1,     // 删除
          dp[i][j - 1] + 1      // 插入
        );
      }
    }
  }
  
  // dp[m][n] 包含将str1转换为str2的最小操作数
  return dp[m][n];
}

/**
 * 获取编辑距离的操作路径
 * @param {string} str1 - 第一个字符串
 * @param {string} str2 - 第二个字符串
 * @return {Object} - 包含距离和操作路径的对象
 */
function getEditOperations(str1, str2) {
  if (str1.length === 0) {
    return { 
      distance: str2.length, 
      operations: Array(str2.length).fill("插入") 
    };
  }
  if (str2.length === 0) {
    return { 
      distance: str1.length, 
      operations: Array(str1.length).fill("删除") 
    };
  }
  
  const m = str1.length;
  const n = str2.length;
  const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
  const ops = Array(m + 1).fill(0).map(() => Array(n + 1).fill(null));
  
  // 初始化
  for (let i = 0; i <= m; i++) {
    dp[i][0] = i;
    ops[i][0] = "删除";
  }
  for (let j = 0; j <= n; j++) {
    dp[0][j] = j;
    ops[0][j] = "插入";
  }
  
  // 填充表格
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
        ops[i][j] = "匹配";
      } else {
        const replace = dp[i - 1][j - 1] + 1;
        const del = dp[i - 1][j] + 1;
        const ins = dp[i][j - 1] + 1;
        
        dp[i][j] = Math.min(replace, del, ins);
        
        if (dp[i][j] === replace) {
          ops[i][j] = "替换";
        } else if (dp[i][j] === ins) {
          ops[i][j] = "插入";
        } else {
          ops[i][j] = "删除";
        }
      }
    }
  }
  
  // 回溯找出操作路径
  const operations = [];
  let i = m, j = n;
  
  while (i > 0 || j > 0) {
    operations.unshift({
      type: ops[i][j],
      position: [i, j],
      char1: i > 0 ? str1[i - 1] : null,
      char2: j > 0 ? str2[j - 1] : null
    });
    
    if (i > 0 && j > 0 && (ops[i][j] === "匹配" || ops[i][j] === "替换")) {
      i--; j--;
    } else if (j > 0 && ops[i][j] === "插入") {
      j--;
    } else if (i > 0 && ops[i][j] === "删除") {
      i--;
    } else {
      if (i > 0) i--;
      else if (j > 0) j--;
    }
  }
  
  return { distance: dp[m][n], operations };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class EditDistance {
    public static int minDistance(String word1, String word2) {
        int m = word1.length();
        int n = word2.length();
        
        // 创建DP表
        int[][] dp = new int[m + 1][n + 1];
        
        // 初始化边界条件
        for (int i = 0; i <= m; i++) {
            dp[i][0] = i;
        }
        for (int j = 0; j <= n; j++) {
            dp[0][j] = j;
        }
        
        // 填充DP表
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    // 如果字符相同，不需要操作
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    // 取三种操作的最小值
                    dp[i][j] = Math.min(dp[i - 1][j - 1], // 替换
                                Math.min(dp[i - 1][j],    // 删除
                                         dp[i][j - 1]))   // 插入
                                + 1;
                }
            }
        }
        
        return dp[m][n];
    }
    
    public static void main(String[] args) {
        String word1 = "horse";
        String word2 = "ros";
        
        System.out.println("将 " + word1 + " 转换为 " + word2 + " 的最少操作数：" + minDistance(word1, word2));
        
        String word3 = "intention";
        String word4 = "execution";
        
        System.out.println("将 " + word3 + " 转换为 " + word4 + " 的最少操作数：" + minDistance(word3, word4));
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <string>
#include <algorithm>

int minDistance(std::string word1, std::string word2) {
    int m = word1.length();
    int n = word2.length();
    
    // 创建DP表
    std::vector<std::vector<int>> dp(m + 1, std::vector<int>(n + 1, 0));
    
    // 初始化边界条件
    for (int i = 0; i <= m; i++) {
        dp[i][0] = i;
    }
    for (int j = 0; j <= n; j++) {
        dp[0][j] = j;
    }
    
    // 填充DP表
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (word1[i - 1] == word2[j - 1]) {
                // 如果字符相同，不需要操作
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                // 取三种操作的最小值
                dp[i][j] = std::min({
                    dp[i - 1][j - 1],  // 替换
                    dp[i - 1][j],      // 删除
                    dp[i][j - 1]       // 插入
                }) + 1;
            }
        }
    }
    
    return dp[m][n];
}

int main() {
    std::string word1 = "horse";
    std::string word2 = "ros";
    
    std::cout << "将 " << word1 << " 转换为 " << word2 << " 的最少操作数：" << minDistance(word1, word2) << std::endl;
    
    std::string word3 = "intention";
    std::string word4 = "execution";
    
    std::cout << "将 " << word3 << " 转换为 " << word4 << " 的最少操作数：" << minDistance(word3, word4) << std::endl;
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "fmt"
    "math"
)

func minDistance(word1 string, word2 string) int {
    m, n := len(word1), len(word2)
    
    // 创建DP表
    dp := make([][]int, m+1)
    for i := range dp {
        dp[i] = make([]int, n+1)
    }
    
    // 初始化边界条件
    for i := 0; i <= m; i++ {
        dp[i][0] = i
    }
    for j := 0; j <= n; j++ {
        dp[0][j] = j
    }
    
    // 填充DP表
    for i := 1; i <= m; i++ {
        for j := 1; j <= n; j++ {
            if word1[i-1] == word2[j-1] {
                // 如果字符相同，不需要操作
                dp[i][j] = dp[i-1][j-1]
            } else {
                // 取三种操作的最小值
                replace := dp[i-1][j-1]
                delete := dp[i-1][j]
                insert := dp[i][j-1]
                dp[i][j] = int(math.Min(float64(replace), math.Min(float64(delete), float64(insert)))) + 1
            }
        }
    }
    
    return dp[m][n]
}

func main() {
    word1 := "horse"
    word2 := "ros"
    
    fmt.Printf("将 %s 转换为 %s 的最少操作数：%d\n", word1, word2, minDistance(word1, word2))
    
    word3 := "intention"
    word4 := "execution"
    
    fmt.Printf("将 %s 转换为 %s 的最少操作数：%d\n", word3, word4, minDistance(word3, word4))
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int min(int a, int b, int c) {
    int min_val = a;
    if (b < min_val) min_val = b;
    if (c < min_val) min_val = c;
    return min_val;
}

int minDistance(char* word1, char* word2) {
    int m = strlen(word1);
    int n = strlen(word2);
    
    // 创建DP表
    int** dp = (int**)malloc((m + 1) * sizeof(int*));
    for (int i = 0; i <= m; i++) {
        dp[i] = (int*)malloc((n + 1) * sizeof(int));
    }
    
    // 初始化边界条件
    for (int i = 0; i <= m; i++) {
        dp[i][0] = i;
    }
    for (int j = 0; j <= n; j++) {
        dp[0][j] = j;
    }
    
    // 填充DP表
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (word1[i - 1] == word2[j - 1]) {
                // 如果字符相同，不需要操作
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                // 取三种操作的最小值
                dp[i][j] = min(
                    dp[i - 1][j - 1],  // 替换
                    dp[i - 1][j],      // 删除
                    dp[i][j - 1]       // 插入
                ) + 1;
            }
        }
    }
    
    // 保存结果
    int result = dp[m][n];
    
    // 释放内存
    for (int i = 0; i <= m; i++) {
        free(dp[i]);
    }
    free(dp);
    
    return result;
}

int main() {
    char word1[] = "horse";
    char word2[] = "ros";
    
    printf("将 %s 转换为 %s 的最少操作数：%d\n", word1, word2, minDistance(word1, word2));
    
    char word3[] = "intention";
    char word4[] = "execution";
    
    printf("将 %s 转换为 %s 的最少操作数：%d\n", word3, word4, minDistance(word3, word4));
    
    return 0;
}
```

</details>

## 常见问题 (FAQ)

**Q: 编辑距离 的时间和空间复杂度分别是多少？**

编辑距离 的核心时间复杂度为 O(mn)，空间复杂度为 O(min(m, n))。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 编辑距离？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 编辑距离？**

把单词 A 变成单词 B 的最少插入/删除/替换步数，拼写纠错与 DNA 序列比对的经典二维 DP。在动态规划相关的刷题或工程研发中，当你遇到与 编辑距离、Edit Distance、editDistance 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，编辑距离 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 编辑距离 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 编辑距离 在真实后端或前端软件工程中有哪些应用？**

作为动态规划中的基础构建模块，编辑距离 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 编辑距离 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「动态规划」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
