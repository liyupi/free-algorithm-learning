# 编辑距离 (Edit Distance)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

编辑距离（Edit Distance）是把单词 A 变成单词 B 的最少插入/删除/替换步数，拼写纠错与 DNA 序列比对的经典二维 DP。时间复杂度为 O(mn)，空间复杂度为 O(min(m, n))。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(mn)` | `O(min(m, n))` | `O(mn)` |

## 一句话建立直觉

**编辑距离**属于「动态规划」核心板块。用最通俗的话来说：把单词 A 变成单词 B 的最少插入/删除/替换步数，拼写纠错与 DNA 序列比对的经典二维 DP。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **编辑距离** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(mn)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(min(m, n))` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「编辑距离、Edit Distance、editDistance、莱文斯坦距离」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **编辑距离** 能否把瓶颈降维打击。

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

编辑距离 的核心时间复杂度为 O(mn)，空间复杂度为 O(min(m, n))。

**Q: 零基础怎么最快掌握 编辑距离？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 编辑距离？**

把单词 A 变成单词 B 的最少插入/删除/替换步数，拼写纠错与 DNA 序列比对的经典二维 DP。 遇到 编辑距离、Edit Distance、editDistance 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 编辑距离 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
