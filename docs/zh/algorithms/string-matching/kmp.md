# KMP 字符串匹配 (KMP String Matching)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

KMP 字符串匹配（KMP String Matching）是彻底讲透 next / LPS 最长公共前后缀数组：失配时模式串精准滑移，主串指针永不回退。时间复杂度为 O(n + m)，空间复杂度为 O(m)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n + m)` | `O(m)` | `O(n + m)` |

## 一句话建立直觉

**KMP 字符串匹配**属于「字符串算法」核心板块。用最通俗的话来说：彻底讲透 next / LPS 最长公共前后缀数组：失配时模式串精准滑移，主串指针永不回退。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **KMP 字符串匹配** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n + m)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(m)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「KMP 字符串匹配、KMP String Matching、kmp、next数组」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **KMP 字符串匹配** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def kmp(text, pattern):
    """
    KMP字符串匹配算法
    
    Args:
        text (str): 要搜索的文本
        pattern (str): 要匹配的模式
    
    Returns:
        int: 匹配的起始位置，未找到则返回-1
    """
    n = len(text)
    m = len(pattern)
    
    # 如果模式为空字符串，直接返回0
    if m == 0:
        return 0
    
    # 计算部分匹配表
    lps = compute_lps(pattern)
    
    i = 0  # 文本指针
    j = 0  # 模式指针
    
    while i < n:
        # 当前字符匹配
        if pattern[j] == text[i]:
            i += 1
            j += 1
        else:
            # 字符不匹配
            if j != 0:
                j = lps[j - 1]  # 利用部分匹配表跳过一些比较
            else:
                i += 1  # 模式已经回到开始位置，只能移动文本指针
        
        # 完全匹配
        if j == m:
            return i - j  # 返回匹配起始位置
    
    return -1  # 未找到匹配

def compute_lps(pattern):
    """
    计算部分匹配表（最长公共前后缀）
    
    Args:
        pattern (str): 模式字符串
    
    Returns:
        list: 部分匹配表
    """
    m = len(pattern)
    lps = [0] * m  # 初始化为全0
    
    len_val = 0  # 当前已匹配的前缀长度
    i = 1        # 从索引1开始计算（索引0始终为0）
    
    while i < m:
        # 当前字符与前缀的下一个字符匹配
        if pattern[i] == pattern[len_val]:
            len_val += 1
            lps[i] = len_val
            i += 1
        else:
            # 不匹配时，回退到前一个可能的前缀位置
            if len_val != 0:
                len_val = lps[len_val - 1]
            else:
                # 无法回退，当前位置的LPS值为0
                lps[i] = 0
                i += 1
    
    return lps
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * KMP字符串匹配算法
 * @param {string} text - 要搜索的文本
 * @param {string} pattern - 要匹配的模式
 * @return {number} - 匹配的起始位置，未找到则返回-1
 */
function kmp(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  
  // 如果模式为空字符串，直接返回0
  if (m === 0) {
    return 0;
  }
  
  // 计算部分匹配表（最长公共前后缀）
  const lps = computeLPS(pattern);
  
  let i = 0; // 文本指针
  let j = 0; // 模式指针
  
  while (i < n) {
    // 当前字符匹配
    if (pattern[j] === text[i]) {
      i++;
      j++;
    } else {
      // 字符不匹配
      if (j !== 0) {
        j = lps[j - 1]; // 利用部分匹配表跳过一些比较
      } else {
        i++; // 模式已经回到开始位置，只能移动文本指针
      }
    }
    
    // 完全匹配
    if (j === m) {
      return i - j; // 返回匹配起始位置
    }
  }
  
  return -1; // 未找到匹配
}

/**
 * 计算部分匹配表（最长公共前后缀）
 * @param {string} pattern - 模式字符串
 * @return {Array} - 部分匹配表
 */
function computeLPS(pattern) {
  const m = pattern.length;
  const lps = new Array(m).fill(0); // 初始化为0
  
  let len = 0; // 当前已匹配的前缀长度
  let i = 1;   // 从索引1开始计算（索引0始终为0）
  
  while (i < m) {
    // 当前字符与前缀的下一个字符匹配
    if (pattern[i] === pattern[len]) {
      len++;
      lps[i] = len;
      i++;
    } else {
      // 不匹配时，回退到前一个可能的前缀位置
      if (len !== 0) {
        len = lps[len - 1];
      } else {
        // 无法回退，当前位置的LPS值为0
        lps[i] = 0;
        i++;
      }
    }
  }
  
  return lps;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of KMP String Matching
/**
 * KMP字符串匹配算法
 * @param {string} text - 要搜索的文本
 * @param {string} pattern - 要匹配的模式
 * @return {number} - 匹配的起始位置，未找到则返回-1
 */
function kmp(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  
  // 如果模式为空字符串，直接返回0
  if (m === 0) {
    return 0;
  }
  
  // 计算部分匹配表（最长公共前后缀）
  const lps = computeLPS(pattern);
  
  let i = 0; // 文本指针
  let j = 0; // 模式指针
  
  while (i < n) {
    // 当前字符匹配
    if (pattern[j] === text[i]) {
      i++;
      j++;
    } else {
      // 字符不匹配
      if (j !== 0) {
        j = lps[j - 1]; // 利用部分匹配表跳过一些比较
      } else {
        i++; // 模式已经回到开始位置，只能移动文本指针
      }
    }
    
    // 完全匹配
    if (j === m) {
      return i - j; // 返回匹配起始位置
    }
  }
  
  return -1; // 未找到匹配
}

/**
 * 计算部分匹配表（最长公共前后缀）
 * @param {string} pattern - 模式字符串
 * @return {Array} - 部分匹配表
 */
function computeLPS(pattern) {
  const m = pattern.length;
  const lps = new Array(m).fill(0); // 初始化为0
  
  let len = 0; // 当前已匹配的前缀长度
  let i = 1;   // 从索引1开始计算（索引0始终为0）
  
  while (i < m) {
    // 当前字符与前缀的下一个字符匹配
    if (pattern[i] === pattern[len]) {
      len++;
      lps[i] = len;
      i++;
    } else {
      // 不匹配时，回退到前一个可能的前缀位置
      if (len !== 0) {
        len = lps[len - 1];
      } else {
        // 无法回退，当前位置的LPS值为0
        lps[i] = 0;
        i++;
      }
    }
  }
  
  return lps;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
/**
 * KMP字符串匹配算法
 */
public class KMP {
    public static int search(String text, String pattern) {
        int n = text.length();
        int m = pattern.length();
        
        // 如果模式为空字符串，直接返回0
        if (m == 0) {
            return 0;
        }
        
        // 计算部分匹配表
        int[] lps = computeLPS(pattern);
        
        int i = 0;  // 文本指针
        int j = 0;  // 模式指针
        
        while (i < n) {
            // 当前字符匹配
            if (pattern.charAt(j) == text.charAt(i)) {
                i++;
                j++;
            } else {
                // 字符不匹配
                if (j != 0) {
                    j = lps[j - 1];  // 利用部分匹配表跳过一些比较
                } else {
                    i++;  // 模式已经回到开始位置，只能移动文本指针
                }
            }
            
            // 完全匹配
            if (j == m) {
                return i - j;  // 返回匹配起始位置
            }
        }
        
        return -1;  // 未找到匹配
    }
    
    private static int[] computeLPS(String pattern) {
        int m = pattern.length();
        int[] lps = new int[m];
        
        int len = 0;  // 当前已匹配的前缀长度
        int i = 1;    // 从索引1开始计算（索引0始终为0）
        
        while (i < m) {
            // 当前字符与前缀的下一个字符匹配
            if (pattern.charAt(i) == pattern.charAt(len)) {
                len++;
                lps[i] = len;
                i++;
            } else {
                // 不匹配时，回退到前一个可能的前缀位置
                if (len != 0) {
                    len = lps[len - 1];
                } else {
                    // 无法回退，当前位置的LPS值为0
                    lps[i] = 0;
                    i++;
                }
            }
        }
        
        return lps;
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

vector<int> buildNext(const string& pattern) {
    int m = pattern.length();
    vector<int> next(m, 0);
    
    for (int i = 1, j = 0; i < m; i++) {
        while (j > 0 && pattern[i] != pattern[j]) {
            j = next[j - 1];
        }
        
        if (pattern[i] == pattern[j]) {
            j++;
        }
        
        next[i] = j;
    }
    
    return next;
}

int kmpSearch(const string& text, const string& pattern) {
    if (pattern.empty()) {
        return 0;
    }
    
    if (text.length() < pattern.length()) {
        return -1;
    }
    
    int n = text.length();
    int m = pattern.length();
    vector<int> next = buildNext(pattern);
    
    for (int i = 0, j = 0; i < n; i++) {
        while (j > 0 && text[i] != pattern[j]) {
            j = next[j - 1];
        }
        
        if (text[i] == pattern[j]) {
            j++;
        }
        
        if (j == m) {
            return i - m + 1;
        }
    }
    
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func buildNext(pattern string) []int {
    m := len(pattern)
    next := make([]int, m)
    
    for i, j := 1, 0; i < m; i++ {
        for j > 0 && pattern[i] != pattern[j] {
            j = next[j-1]
        }
        
        if pattern[i] == pattern[j] {
            j++
        }
        
        next[i] = j
    }
    
    return next
}

func kmpSearch(text, pattern string) int {
    if len(pattern) == 0 {
        return 0
    }
    
    if len(text) < len(pattern) {
        return -1
    }
    
    n, m := len(text), len(pattern)
    next := buildNext(pattern)
    
    for i, j := 0, 0; i < n; i++ {
        for j > 0 && text[i] != pattern[j] {
            j = next[j-1]
        }
        
        if text[i] == pattern[j] {
            j++
        }
        
        if j == m {
            return i - m + 1
        }
    }
    
    return -1
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void buildNext(const char* pattern, int* next, int m) {
    next[0] = 0;
    
    for (int i = 1, j = 0; i < m; i++) {
        while (j > 0 && pattern[i] != pattern[j]) {
            j = next[j - 1];
        }
        
        if (pattern[i] == pattern[j]) {
            j++;
        }
        
        next[i] = j;
    }
}

int kmpSearch(const char* text, const char* pattern) {
    if (pattern == NULL || strlen(pattern) == 0) {
        return 0;
    }
    
    if (text == NULL || strlen(text) < strlen(pattern)) {
        return -1;
    }
    
    int n = strlen(text);
    int m = strlen(pattern);
    int* next = (int*)malloc(m * sizeof(int));
    
    buildNext(pattern, next, m);
    
    int j = 0;
    for (int i = 0; i < n; i++) {
        while (j > 0 && text[i] != pattern[j]) {
            j = next[j - 1];
        }
        
        if (text[i] == pattern[j]) {
            j++;
        }
        
        if (j == m) {
            free(next);
            return i - m + 1;
        }
    }
    
    free(next);
    return -1;
}
```

</details>

## 常见问题 (FAQ)

**Q: KMP 字符串匹配 的时间和空间复杂度分别是多少？**

KMP 字符串匹配 的核心时间复杂度为 O(n + m)，空间复杂度为 O(m)。

**Q: 零基础怎么最快掌握 KMP 字符串匹配？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 KMP 字符串匹配？**

彻底讲透 next / LPS 最长公共前后缀数组：失配时模式串精准滑移，主串指针永不回退。 遇到 KMP 字符串匹配、KMP String Matching、kmp 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: KMP 字符串匹配 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
