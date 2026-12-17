# Edit Distance (编辑距离)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/editDistance?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Edit Distance — Minimum insert, delete, or replace edits between two strings — classic Levenshtein 2D DP. It runs in O(mn) time and O(min(m, n)) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(mn)` | `O(min(m, n))` | `O(mn)` |

## How Search Engines Catch Typos

Suppose Yupi intends to search for `cute` but accidentally types `cat`, and the search box immediately asks if he meant `cute`.

Behind the scenes, the spell checker measures the **Edit Distance** (Levenshtein Distance) between the two words. Allowed three atomic operations, inserting one character, deleting one character, or replacing one character, it computes the minimum number of edits needed to turn `cat` into `cute`.

## Why Naive Recursion Explodes

Trying every possible insertion, deletion, and replacement recursively branches exponentially at every step.

Even for two 15-character words, different edit sequences land on the exact same prefix pairs millions of times. Dynamic programming stores the best edit count for every prefix pair in a table so each subproblem is solved exactly once.

## Hand-Tracing `cat` to `cute`

Let `dp[i][j]` hold the minimum edits to convert the first `i` characters of `s1` into the first `j` characters of `s2`.

Start with the empty-string boundaries. Turning an empty string into `j` characters requires `j` insertions (`dp[0][j] = j`), and turning `i` characters into an empty string requires `i` deletions (`dp[i][0] = i`).

For each inner cell, if `s1[i - 1] === s2[j - 1]`, no edit is needed, so copy `dp[i - 1][j - 1]`. Otherwise take `1` plus the minimum of three neighbors, where `dp[i - 1][j]` deletes `s1[i - 1]`, `dp[i][j - 1]` inserts `s2[j - 1]`, and `dp[i - 1][j - 1]` replaces one with the other.

| `dp` | `""` | `c` | `u` | `t` | `e` |
| --- | --- | --- | --- | --- | --- |
| `""` | 0 | 1 | 2 | 3 | 4 |
| `c` | 1 | 0 | 1 | 2 | 3 |
| `a` | 2 | 1 | 1 | 2 | 3 |
| `t` | 3 | 2 | 2 | 1 | 2 |

Check the key transitions. `ca` to `cu` replaces `a` with `u` for cost 1. `cat` to `cut` matches `t` directly and inherits 1 from the diagonal. Finally `cat` to `cute` inserts `e` from the left cell, reaching a minimum distance of 2 in $O(mn)$ time.

## Real-World Applications

Beyond typo suggestions, Edit Distance powers fuzzy database lookup, plagiarism scoring, DNA mutation alignment, and Word Error Rate (WER) evaluation in speech recognition systems.

## Common Pitfalls to Watch For

Never leave row 0 and column 0 initialized to zero, or every edit count will be underestimated. When compressing space to a single 1D row of $O(\min(m, n))$, always cache the previous diagonal value `prevDiag` before overwriting `dp[j]`, because the replacement transition still depends on the old upper-left cell.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Edit Distance?**

Edit Distance operates in O(mn) time and O(min(m, n)) space.

**Q: What is the fastest way for beginners to master Edit Distance?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Edit Distance over alternatives?**

Minimum insert, delete, or replace edits between two strings — classic Levenshtein 2D DP. Inside Dynamic Programming workflows, reach for Edit Distance whenever you see 编辑距离, Edit Distance, editDistance requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Edit Distance?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Edit Distance actually used in real-world software engineering?**

As a core building block of Dynamic Programming, Edit Distance powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Edit Distance?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Dynamic Programming, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
