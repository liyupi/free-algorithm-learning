# 编辑距离 (Edit Distance)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

编辑距离（Edit Distance）是把单词 A 变成单词 B 的最少插入/删除/替换步数，拼写纠错与 DNA 序列比对的经典二维 DP。时间复杂度为 O(mn)，空间复杂度为 O(min(m, n))。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(mn)` | `O(min(m, n))` | `O(mn)` |

## 一句话建立直觉

**编辑距离** 属于「动态规划」核心板块。用最通俗的大白话来理解，把单词 A 变成单词 B 的最少插入/删除/替换步数，拼写纠错与 DNA 序列比对的经典二维 DP。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **编辑距离**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(mn)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(min(m, n))` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「编辑距离、Edit Distance、editDistance、莱文斯坦距离」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **编辑距离** 来打破性能瓶颈。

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
