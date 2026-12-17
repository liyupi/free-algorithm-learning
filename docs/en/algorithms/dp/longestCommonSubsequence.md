# Longest Common Subsequence (最长公共子序列（LCS）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/longestCommonSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Longest Common Subsequence — The 2D DP powering Git diff: match diagonal + 1 on equal chars, else max of top or left. It runs in O(mn) time and O(min(m, n)) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(mn)` | `O(min(m, n))` | `O(mn)` |

## A Relatable Everyday Example

Yupi keeps two weekly study playlists. Week one has tracks labeled `ABCE`, and week two has `ACDE`. He wants to know the maximum number of tracks that appear in both playlists in the exact same relative order.

You are allowed to skip mismatched tracks in between as long as the ordering stays intact. Here `A`, `C`, and `E` show up in that exact order in both lists, giving an answer of 3. This shared ordered pattern is the **Longest Common Subsequence (LCS)**.

Beginners often mix up a subsequence with a substring. A substring must be strictly contiguous, so `ABCE` and `ACDE` only share single-character substrings of length 1. A subsequence lets you skip elements, unlocking `ACE` of length 3.

## Why Brute Force Collapses

Enumerating every subsequence of `s1` and checking it in `s2` takes $2^m$ candidates. Even at length 30, that already exceeds one billion checks.

## Hand-Tracing the DP Table

Define `dp[i][j]` as the LCS length between the first `i` characters of `s1` and the first `j` of `s2`. If `s1[i - 1] === s2[j - 1]`, extend the diagonal via `dp[i][j] = dp[i - 1][j - 1] + 1`. Otherwise drop one character and keep `max(dp[i - 1][j], dp[i][j - 1])`.

Fill the table for `s1 = "ABCE"` and `s2 = "ACDE"`, with zeros along row 0 and column 0.

| `dp` | `""` | `A` | `C` | `D` | `E` |
| --- | --- | --- | --- | --- | --- |
| `""` | 0 | 0 | 0 | 0 | 0 |
| `A` | 0 | 1 | 1 | 1 | 1 |
| `B` | 0 | 1 | 1 | 1 | 1 |
| `C` | 0 | 1 | 2 | 2 | 2 |
| `E` | 0 | 1 | 2 | 2 | 3 |

Diagonal matches fire at `(A, A)`, `(C, C)`, and `(E, E)`, lifting the bottom-right corner to 3 in $O(mn)$ time.

## Where LCS Shows Up

`git diff` runs LCS over file lines to anchor unchanged lines and highlight additions or deletions. Bioinformatics tools rely on the same idea to align DNA strands.

## Common Implementation Pitfalls

Allocate an `(m + 1) × (n + 1)` grid so index 0 models empty prefixes, and read characters at `i - 1` and `j - 1`. You can shrink memory to $O(\min(m, n))$ with a rolling row if you only want the length, or keep the full table to backtrack the actual subsequence.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Longest Common Subsequence?**

Longest Common Subsequence operates in O(mn) time and O(min(m, n)) space.

**Q: What is the fastest way for beginners to master Longest Common Subsequence?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Longest Common Subsequence over alternatives?**

The 2D DP powering Git diff: match diagonal + 1 on equal chars, else max of top or left. Inside Dynamic Programming workflows, reach for Longest Common Subsequence whenever you see 最长公共子序列（LCS）, Longest Common Subsequence, longestCommonSubsequence requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Longest Common Subsequence?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Longest Common Subsequence actually used in real-world software engineering?**

As a core building block of Dynamic Programming, Longest Common Subsequence powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Longest Common Subsequence?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Dynamic Programming, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
