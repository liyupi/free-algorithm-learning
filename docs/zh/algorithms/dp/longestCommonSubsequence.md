# 最长公共子序列（LCS） (Longest Common Subsequence)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最长公共子序列（LCS）（Longest Common Subsequence）是Git diff 文本比对背后的核心二维 DP：字符相等看左上角 +1，不等取上/左较大值。时间复杂度为 O(mn)，空间复杂度为 O(min(m, n))。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(mn)` | `O(min(m, n))` | `O(mn)` |

## 一句话建立直觉

**最长公共子序列（LCS）** 属于「动态规划」核心板块。用最通俗的大白话来理解，Git diff 文本比对背后的核心二维 DP：字符相等看左上角 +1，不等取上/左较大值。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **最长公共子序列（LCS）**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(mn)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(min(m, n))` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「最长公共子序列（LCS）、Longest Common Subsequence、longestCommonSubsequence、LCS」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **最长公共子序列（LCS）** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def longest_common_subsequence(text1, text2):
    """
    最长公共子序列的动态规划实现
    :param text1: 第一个字符串
    :param text2: 第二个字符串
    :return: 最长公共子序列的长度
    """
    if not text1 or not text2:
        return 0
    
    m, n = len(text1), len(text2)
    
    # dp[i][j] 表示 text1[0...i-1] 和 text2[0...j-1] 的最长公共子序列长度
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    # 填充DP表格
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                # 当前字符匹配，LCS长度加1
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                # 当前字符不匹配，取上方或左方的最大值
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    
    # dp[m][n] 包含整个LCS的长度
    return dp[m][n]

def get_lcs(text1, text2):
    """
    获取最长公共子序列的具体内容
    :param text1: 第一个字符串
    :param text2: 第二个字符串
    :return: 包含长度和具体序列的字典
    """
    if not text1 or not text2:
        return {"length": 0, "sequence": ""}
    
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    # 填充DP表格
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    
    # 回溯找出最长公共子序列
    i, j = m, n
    sequence = []
    
    while i > 0 and j > 0:
        if text1[i - 1] == text2[j - 1]:
            # 当前字符是LCS的一部分
            sequence.append(text1[i - 1])
            i -= 1
            j -= 1
        elif dp[i - 1][j] > dp[i][j - 1]:
            # 向上移动
            i -= 1
        else:
            # 向左移动
            j -= 1
    
    # 反转序列（因为我们是从后向前构建的）
    sequence.reverse()
    
    return {
        "length": dp[m][n],
        "sequence": "".join(sequence)
    }
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 最长公共子序列 (LCS) 的动态规划实现
 * @param {string} text1 - 第一个字符串
 * @param {string} text2 - 第二个字符串
 * @return {number} - 最长公共子序列的长度
 */
function longestCommonSubsequence(text1, text2) {
  if (text1.length === 0 || text2.length === 0) return 0;
  
  const m = text1.length;
  const n = text2.length;
  
  // dp[i][j] 表示 text1[0...i-1] 和 text2[0...j-1] 的最长公共子序列长度
  const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
  
  // 填充DP表格
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        // 当前字符匹配，LCS长度加1
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        // 当前字符不匹配，取上方或左方的最大值
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  
  // dp[m][n] 包含整个LCS的长度
  return dp[m][n];
}

/**
 * 获取最长公共子序列的具体内容
 * @param {string} text1 - 第一个字符串
 * @param {string} text2 - 第二个字符串
 * @return {Object} - 包含长度和具体序列的对象
 */
function getLCS(text1, text2) {
  if (text1.length === 0 || text2.length === 0) {
    return { length: 0, sequence: "" };
  }
  
  const m = text1.length;
  const n = text2.length;
  const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
  
  // 填充DP表格
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  
  // 回溯找出最长公共子序列
  let i = m, j = n;
  let sequence = "";
  
  while (i > 0 && j > 0) {
    if (text1[i - 1] === text2[j - 1]) {
      // 当前字符是LCS的一部分
      sequence = text1[i - 1] + sequence;
      i--;
      j--;
    } else if (dp[i - 1][j] > dp[i][j - 1]) {
      // 从上方来的
      i--;
    } else {
      // 从左方来的
      j--;
    }
  }
  
  return { length: dp[m][n], sequence };
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Longest Common Subsequence
/**
 * 最长公共子序列 (LCS) 的动态规划实现
 * @param {string} text1 - 第一个字符串
 * @param {string} text2 - 第二个字符串
 * @return {number} - 最长公共子序列的长度
 */
function longestCommonSubsequence(text1, text2) {
  if (text1.length === 0 || text2.length === 0) return 0;
  
  const m = text1.length;
  const n = text2.length;
  
  // dp[i][j] 表示 text1[0...i-1] 和 text2[0...j-1] 的最长公共子序列长度
  const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
  
  // 填充DP表格
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        // 当前字符匹配，LCS长度加1
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        // 当前字符不匹配，取上方或左方的最大值
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  
  // dp[m][n] 包含整个LCS的长度
  return dp[m][n];
}

/**
 * 获取最长公共子序列的具体内容
 * @param {string} text1 - 第一个字符串
 * @param {string} text2 - 第二个字符串
 * @return {Object} - 包含长度和具体序列的对象
 */
function getLCS(text1, text2) {
  if (text1.length === 0 || text2.length === 0) {
    return { length: 0, sequence: "" };
  }
  
  const m = text1.length;
  const n = text2.length;
  const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
  
  // 填充DP表格
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  
  // 回溯找出最长公共子序列
  let i = m, j = n;
  let sequence = "";
  
  while (i > 0 && j > 0) {
    if (text1[i - 1] === text2[j - 1]) {
      // 当前字符是LCS的一部分
      sequence = text1[i - 1] + sequence;
      i--;
      j--;
    } else if (dp[i - 1][j] > dp[i][j - 1]) {
      // 从上方来的
      i--;
    } else {
      // 从左方来的
      j--;
    }
  }
  
  return { length: dp[m][n], sequence };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LongestCommonSubsequence {
    /**
     * 最长公共子序列 (LCS) 的动态规划实现
     * @param text1 第一个字符串
     * @param text2 第二个字符串
     * @return 最长公共子序列的长度
     */
    public static int longestCommonSubsequence(String text1, String text2) {
        if (text1 == null || text2 == null || text1.length() == 0 || text2.length() == 0) {
            return 0;
        }
        
        int m = text1.length();
        int n = text2.length();
        
        // dp[i][j] 表示 text1[0...i-1] 和 text2[0...j-1] 的最长公共子序列长度
        int[][] dp = new int[m + 1][n + 1];
        
        // 填充DP表格
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    // 当前字符匹配，LCS长度加1
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    // 当前字符不匹配，取上方或左方的最大值
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        
        // dp[m][n] 包含整个LCS的长度
        return dp[m][n];
    }
    
    /**
     * 获取最长公共子序列（包含具体序列）
     * @param text1 第一个字符串
     * @param text2 第二个字符串
     * @return 包含长度和具体序列的数组
     */
    public static String[] getLCS(String text1, String text2) {
        if (text1 == null || text2 == null || text1.length() == 0 || text2.length() == 0) {
            return new String[]{"0", ""};
        }
        
        int m = text1.length();
        int n = text2.length();
        
        // dp[i][j] 表示 text1[0...i-1] 和 text2[0...j-1] 的最长公共子序列长度
        int[][] dp = new int[m + 1][n + 1];
        
        // 填充DP表格
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        
        // 回溯构建最长公共子序列
        int i = m, j = n;
        StringBuilder sequence = new StringBuilder();
        
        while (i > 0 && j > 0) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                // 当前字符是LCS的一部分
                sequence.insert(0, text1.charAt(i - 1));
                i--;
                j--;
            } else if (dp[i - 1][j] > dp[i][j - 1]) {
                // 向上移动
                i--;
            } else {
                // 向左移动
                j--;
            }
        }
        
        return new String[]{String.valueOf(dp[m][n]), sequence.toString()};
    }
    
    public static void main(String[] args) {
        String text1 = "abcde";
        String text2 = "ace";
        
        int length = longestCommonSubsequence(text1, text2);
        String[] result = getLCS(text1, text2);
        
        System.out.println("最长公共子序列的长度: " + length);
        System.out.println("最长公共子序列: " + result[1]);
        
        text1 = "ABCDGH";
        text2 = "AEDFHR";
        
        length = longestCommonSubsequence(text1, text2);
        result = getLCS(text1, text2);
        
        System.out.println("\n最长公共子序列的长度: " + length);
        System.out.println("最长公共子序列: " + result[1]);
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
using namespace std;

/**
 * 最长公共子序列 (LCS) 的动态规划实现
 * @param text1 第一个字符串
 * @param text2 第二个字符串
 * @return 最长公共子序列的长度
 */
int longestCommonSubsequence(string text1, string text2) {
    if (text1.empty() || text2.empty()) {
        return 0;
    }
    
    int m = text1.length();
    int n = text2.length();
    
    // dp[i][j] 表示 text1[0...i-1] 和 text2[0...j-1] 的最长公共子序列长度
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    
    // 填充DP表格
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1[i - 1] == text2[j - 1]) {
                // 当前字符匹配，LCS长度加1
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                // 当前字符不匹配，取上方或左方的最大值
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    
    // dp[m][n] 包含整个LCS的长度
    return dp[m][n];
}

/**
 * 获取最长公共子序列（包含具体序列）
 * @param text1 第一个字符串
 * @param text2 第二个字符串
 * @return 包含长度和具体序列的数组
 */
pair<int, string> getLCS(string text1, string text2) {
    if (text1.empty() || text2.empty()) {
        return {0, ""};
    }
    
    int m = text1.length();
    int n = text2.length();
    
    // dp[i][j] 表示 text1[0...i-1] 和 text2[0...j-1] 的最长公共子序列长度
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    
    // 填充DP表格
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1[i - 1] == text2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    
    // 回溯构建最长公共子序列
    int i = m, j = n;
    string sequence = "";
    
    while (i > 0 && j > 0) {
        if (text1[i - 1] == text2[j - 1]) {
            // 当前字符是LCS的一部分
            sequence = text1[i - 1] + sequence;
            i--;
            j--;
        } else if (dp[i - 1][j] > dp[i][j - 1]) {
            // 向上移动
            i--;
        } else {
            // 向左移动
            j--;
        }
    }
    
    return {dp[m][n], sequence};
}

int main() {
    string text1 = "abcde";
    string text2 = "ace";
    
    int length = longestCommonSubsequence(text1, text2);
    auto result = getLCS(text1, text2);
    
    cout << "最长公共子序列的长度: " << length << endl;
    cout << "最长公共子序列: " << result.second << endl;
    
    text1 = "ABCDGH";
    text2 = "AEDFHR";
    
    length = longestCommonSubsequence(text1, text2);
    result = getLCS(text1, text2);
    
    cout << "\n最长公共子序列的长度: " << length << endl;
    cout << "最长公共子序列: " << result.second << endl;
    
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
)

/**
 * 最长公共子序列 (LCS) 的动态规划实现
 * @param text1 第一个字符串
 * @param text2 第二个字符串
 * @return 最长公共子序列的长度
 */
func longestCommonSubsequence(text1, text2 string) int {
    if len(text1) == 0 || len(text2) == 0 {
        return 0
    }
    
    m, n := len(text1), len(text2)
    
    // dp[i][j] 表示 text1[0...i-1] 和 text2[0...j-1] 的最长公共子序列长度
    dp := make([][]int, m+1)
    for i := range dp {
        dp[i] = make([]int, n+1)
    }
    
    // 填充DP表格
    for i := 1; i <= m; i++ {
        for j := 1; j <= n; j++ {
            if text1[i-1] == text2[j-1] {
                // 当前字符匹配，LCS长度加1
                dp[i][j] = dp[i-1][j-1] + 1
            } else {
                // 当前字符不匹配，取上方或左方的最大值
                if dp[i-1][j] > dp[i][j-1] {
                    dp[i][j] = dp[i-1][j]
                } else {
                    dp[i][j] = dp[i][j-1]
                }
            }
        }
    }
    
    // dp[m][n] 包含整个LCS的长度
    return dp[m][n]
}

/**
 * 获取最长公共子序列（包含具体序列）
 * @param text1 第一个字符串
 * @param text2 第二个字符串
 * @return 包含长度和具体序列的结构
 */
func getLCS(text1, text2 string) (int, string) {
    if len(text1) == 0 || len(text2) == 0 {
        return 0, ""
    }
    
    m, n := len(text1), len(text2)
    
    // dp[i][j] 表示 text1[0...i-1] 和 text2[0...j-1] 的最长公共子序列长度
    dp := make([][]int, m+1)
    for i := range dp {
        dp[i] = make([]int, n+1)
    }
    
    // 填充DP表格
    for i := 1; i <= m; i++ {
        for j := 1; j <= n; j++ {
            if text1[i-1] == text2[j-1] {
                dp[i][j] = dp[i-1][j-1] + 1
            } else {
                if dp[i-1][j] > dp[i][j-1] {
                    dp[i][j] = dp[i-1][j]
                } else {
                    dp[i][j] = dp[i][j-1]
                }
            }
        }
    }
    
    // 回溯构建最长公共子序列
    i, j := m, n
    var sequence []byte
    
    for i > 0 && j > 0 {
        if text1[i-1] == text2[j-1] {
            // 当前字符是LCS的一部分
            sequence = append([]byte{text1[i-1]}, sequence...)
            i--
            j--
        } else if dp[i-1][j] > dp[i][j-1] {
            // 向上移动
            i--
        } else {
            // 向左移动
            j--
        }
    }
    
    return dp[m][n], string(sequence)
}

func main() {
    text1 := "abcde"
    text2 := "ace"
    
    length := longestCommonSubsequence(text1, text2)
    lcsLength, sequence := getLCS(text1, text2)
    
    fmt.Printf("最长公共子序列的长度: %d\n", length)
    fmt.Printf("最长公共子序列: %s\n", sequence)
    
    text1 = "ABCDGH"
    text2 = "AEDFHR"
    
    length = longestCommonSubsequence(text1, text2)
    lcsLength, sequence = getLCS(text1, text2)
    
    fmt.Printf("\n最长公共子序列的长度: %d\n", length)
    fmt.Printf("最长公共子序列: %s\n", sequence)
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/**
 * 最长公共子序列 (LCS) 的动态规划实现
 * @param text1 第一个字符串
 * @param text2 第二个字符串
 * @return 最长公共子序列的长度
 */
int longestCommonSubsequence(const char* text1, const char* text2) {
    if (text1 == NULL || text2 == NULL || strlen(text1) == 0 || strlen(text2) == 0) {
        return 0;
    }
    
    int m = strlen(text1);
    int n = strlen(text2);
    
    // dp[i][j] 表示 text1[0...i-1] 和 text2[0...j-1] 的最长公共子序列长度
    int** dp = (int**)malloc((m + 1) * sizeof(int*));
    for (int i = 0; i <= m; i++) {
        dp[i] = (int*)malloc((n + 1) * sizeof(int));
        for (int j = 0; j <= n; j++) {
            dp[i][j] = 0;
        }
    }
    
    // 填充DP表格
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1[i - 1] == text2[j - 1]) {
                // 当前字符匹配，LCS长度加1
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                // 当前字符不匹配，取上方或左方的最大值
                dp[i][j] = (dp[i - 1][j] > dp[i][j - 1]) ? dp[i - 1][j] : dp[i][j - 1];
            }
        }
    }
    
    int result = dp[m][n];
    
    // 释放内存
    for (int i = 0; i <= m; i++) {
        free(dp[i]);
    }
    free(dp);
    
    return result;
}

/**
 * 获取最长公共子序列（包含具体序列）
 * @param text1 第一个字符串
 * @param text2 第二个字符串
 * @param lcsLength 输出参数，存储LCS长度
 * @return 最长公共子序列字符串，需要手动释放
 */
char* getLCS(const char* text1, const char* text2, int* lcsLength) {
    if (text1 == NULL || text2 == NULL || strlen(text1) == 0 || strlen(text2) == 0) {
        if (lcsLength != NULL) {
            *lcsLength = 0;
        }
        return strdup("");
    }
    
    int m = strlen(text1);
    int n = strlen(text2);
    
    // dp[i][j] 表示 text1[0...i-1] 和 text2[0...j-1] 的最长公共子序列长度
    int** dp = (int**)malloc((m + 1) * sizeof(int*));
    for (int i = 0; i <= m; i++) {
        dp[i] = (int*)malloc((n + 1) * sizeof(int));
        for (int j = 0; j <= n; j++) {
            dp[i][j] = 0;
        }
    }
    
    // 填充DP表格
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1[i - 1] == text2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = (dp[i - 1][j] > dp[i][j - 1]) ? dp[i - 1][j] : dp[i][j - 1];
            }
        }
    }
    
    if (lcsLength != NULL) {
        *lcsLength = dp[m][n];
    }
    
    // 分配足够的空间存储最长公共子序列
    char* sequence = (char*)malloc((dp[m][n] + 1) * sizeof(char));
    sequence[dp[m][n]] = '\0';  // 字符串结尾
    
    // 回溯构建最长公共子序列
    int i = m, j = n;
    int index = dp[m][n] - 1;
    
    while (i > 0 && j > 0) {
        if (text1[i - 1] == text2[j - 1]) {
            // 当前字符是LCS的一部分
            sequence[index--] = text1[i - 1];
            i--;
            j--;
        } else if (dp[i - 1][j] > dp[i][j - 1]) {
            // 向上移动
            i--;
        } else {
            // 向左移动
            j--;
        }
    }
    
    // 释放内存
    for (int i = 0; i <= m; i++) {
        free(dp[i]);
    }
    free(dp);
    
    return sequence;
}

int main() {
    const char* text1 = "abcde";
    const char* text2 = "ace";
    
    int length = longestCommonSubsequence(text1, text2);
    int lcsLength;
    char* sequence = getLCS(text1, text2, &lcsLength);
    
    printf("最长公共子序列的长度: %d\n", length);
    printf("最长公共子序列: %s\n", sequence);
    
    text1 = "ABCDGH";
    text2 = "AEDFHR";
    
    length = longestCommonSubsequence(text1, text2);
    free(sequence);  // 释放之前分配的内存
    sequence = getLCS(text1, text2, &lcsLength);
    
    printf("\n最长公共子序列的长度: %d\n", length);
    printf("最长公共子序列: %s\n", sequence);
    
    free(sequence);  // 释放内存
    
    return 0;
}
```

</details>

## 常见问题 (FAQ)

**Q: 最长公共子序列（LCS） 的时间和空间复杂度分别是多少？**

最长公共子序列（LCS） 的核心时间复杂度为 O(mn)，空间复杂度为 O(min(m, n))。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 最长公共子序列（LCS）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 最长公共子序列（LCS）？**

Git diff 文本比对背后的核心二维 DP：字符相等看左上角 +1，不等取上/左较大值。在动态规划相关的刷题或工程研发中，当你遇到与 最长公共子序列（LCS）、Longest Common Subsequence、longestCommonSubsequence 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，最长公共子序列（LCS） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 最长公共子序列（LCS） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 最长公共子序列（LCS） 在真实后端或前端软件工程中有哪些应用？**

作为动态规划中的基础构建模块，最长公共子序列（LCS） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 最长公共子序列（LCS） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「动态规划」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
