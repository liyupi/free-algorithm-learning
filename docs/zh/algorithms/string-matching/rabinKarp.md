# Rabin-Karp 滚动哈希 (Rabin-Karp Rolling Hash)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Rabin-Karp 滚动哈希（Rabin-Karp Rolling Hash）是把子串算成整数指纹并 O(1) 滑动更新，轻松搞定多模式匹配与「最长重复子串」。时间复杂度为 O(n + m)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n + m)` | `O(1)` | `O(n + m)` |

## 一句话建立直觉

**Rabin-Karp 滚动哈希**属于「字符串算法」核心板块。用最通俗的话来说：把子串算成整数指纹并 O(1) 滑动更新，轻松搞定多模式匹配与「最长重复子串」。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **Rabin-Karp 滚动哈希** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n + m)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「Rabin-Karp 滚动哈希、Rabin-Karp Rolling Hash、rabinKarp、滚动哈希」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **Rabin-Karp 滚动哈希** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def rabin_karp(text, pattern):
    """
    Rabin-Karp字符串匹配算法
    
    Args:
        text (str): 要搜索的文本
        pattern (str): 要匹配的模式
    
    Returns:
        int: 匹配的起始位置，未找到则返回-1
    """
    n = len(text)
    m = len(pattern)
    prime = 101  # 使用一个较小的质数
    base = 256  # 使用ASCII字符集作为基数
    
    # 计算模式串的哈希值
    pattern_hash = 0
    for i in range(m):
        pattern_hash = (pattern_hash * base + ord(pattern[i])) % prime
    
    # 计算文本中第一个窗口的哈希值
    text_hash = 0
    for i in range(m):
        text_hash = (text_hash * base + ord(text[i])) % prime
    
    # 计算base^(m-1) % prime，用于滑动窗口哈希计算
    h = 1
    for i in range(m - 1):
        h = (h * base) % prime
    
    # 滑动窗口匹配
    for i in range(n - m + 1):
        # 哈希值匹配，需要验证
        if pattern_hash == text_hash:
            match = True
            
            # 逐字符比较
            for j in range(m):
                if text[i + j] != pattern[j]:
                    match = False
                    break
            
            if match:
                return i  # 找到匹配，返回起始位置
        
        # 计算下一个窗口的哈希值
        if i < n - m:
            text_hash = (base * (text_hash - ord(text[i]) * h) + ord(text[i + m])) % prime
            
            # 处理负数哈希值
            if text_hash < 0:
                text_hash += prime
    
    return -1  # 未找到匹配
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * Rabin-Karp字符串匹配算法
 * @param {string} text - 要搜索的文本
 * @param {string} pattern - 要匹配的模式
 * @return {number} - 匹配的起始位置，未找到则返回-1
 */
function rabinKarp(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  const prime = 101; // 使用一个较小的质数
  const base = 256; // 使用ASCII字符集作为基数
  
  // 如果模式为空字符串，直接返回匹配成功
  if (m === 0) {
    return 0;
  }

  // 计算模式串的哈希值
  let patternHash = 0;
  for (let i = 0; i < m; i++) {
    patternHash = (patternHash * base + pattern.charCodeAt(i)) % prime;
  }
  
  // 计算文本中第一个窗口的哈希值
  let textHash = 0;
  for (let i = 0; i < m; i++) {
    textHash = (textHash * base + text.charCodeAt(i)) % prime;
  }
  
  // 计算base^(m-1) % prime，用于滑动窗口哈希计算
  let h = 1;
  for (let i = 0; i < m - 1; i++) {
    h = (h * base) % prime;
  }
  
  // 滑动窗口匹配
  for (let i = 0; i <= n - m; i++) {
    // 哈希值匹配，需要验证
    if (patternHash === textHash) {
      let match = true;
      
      // 逐字符比较
      for (let j = 0; j < m; j++) {
        if (text[i + j] !== pattern[j]) {
          match = false;
          break;
        }
      }
      
      if (match) {
        return i; // 找到匹配，返回起始位置
      }
    }
    
    // 计算下一个窗口的哈希值
    if (i < n - m) {
      textHash = (base * (textHash - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % prime;
      
      // 处理负数哈希值
      if (textHash < 0) {
        textHash += prime;
      }
    }
  }
  
  return -1; // 未找到匹配
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Rabin-Karp Rolling Hash
/**
 * Rabin-Karp字符串匹配算法
 * @param {string} text - 要搜索的文本
 * @param {string} pattern - 要匹配的模式
 * @return {number} - 匹配的起始位置，未找到则返回-1
 */
function rabinKarp(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  const prime = 101; // 使用一个较小的质数
  const base = 256; // 使用ASCII字符集作为基数
  
  // 如果模式为空字符串，直接返回匹配成功
  if (m === 0) {
    return 0;
  }

  // 计算模式串的哈希值
  let patternHash = 0;
  for (let i = 0; i < m; i++) {
    patternHash = (patternHash * base + pattern.charCodeAt(i)) % prime;
  }
  
  // 计算文本中第一个窗口的哈希值
  let textHash = 0;
  for (let i = 0; i < m; i++) {
    textHash = (textHash * base + text.charCodeAt(i)) % prime;
  }
  
  // 计算base^(m-1) % prime，用于滑动窗口哈希计算
  let h = 1;
  for (let i = 0; i < m - 1; i++) {
    h = (h * base) % prime;
  }
  
  // 滑动窗口匹配
  for (let i = 0; i <= n - m; i++) {
    // 哈希值匹配，需要验证
    if (patternHash === textHash) {
      let match = true;
      
      // 逐字符比较
      for (let j = 0; j < m; j++) {
        if (text[i + j] !== pattern[j]) {
          match = false;
          break;
        }
      }
      
      if (match) {
        return i; // 找到匹配，返回起始位置
      }
    }
    
    // 计算下一个窗口的哈希值
    if (i < n - m) {
      textHash = (base * (textHash - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % prime;
      
      // 处理负数哈希值
      if (textHash < 0) {
        textHash += prime;
      }
    }
  }
  
  return -1; // 未找到匹配
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
/**
 * Rabin-Karp字符串匹配算法
 */
public class RabinKarp {
    public static int search(String text, String pattern) {
        int n = text.length();
        int m = pattern.length();
        int prime = 101; // 使用一个较小的质数
        int base = 256; // 使用ASCII字符集作为基数
        
        // 计算模式串的哈希值
        int patternHash = 0;
        for (int i = 0; i < m; i++) {
            patternHash = (patternHash * base + pattern.charAt(i)) % prime;
        }
        
        // 计算文本中第一个窗口的哈希值
        int textHash = 0;
        for (int i = 0; i < m; i++) {
            textHash = (textHash * base + text.charAt(i)) % prime;
        }
        
        // 计算base^(m-1) % prime，用于滑动窗口哈希计算
        int h = 1;
        for (int i = 0; i < m - 1; i++) {
            h = (h * base) % prime;
        }
        
        // 滑动窗口匹配
        for (int i = 0; i <= n - m; i++) {
            // 哈希值匹配，需要验证
            if (patternHash == textHash) {
                boolean match = true;
                
                // 逐字符比较
                for (int j = 0; j < m; j++) {
                    if (text.charAt(i + j) != pattern.charAt(j)) {
                        match = false;
                        break;
                    }
                }
                
                if (match) {
                    return i; // 找到匹配，返回起始位置
                }
            }
            
            // 计算下一个窗口的哈希值
            if (i < n - m) {
                textHash = (base * (textHash - text.charAt(i) * h) + text.charAt(i + m)) % prime;
                
                // 处理负数哈希值
                if (textHash < 0) {
                    textHash += prime;
                }
            }
        }
        
        return -1; // 未找到匹配
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <string>

class RabinKarp {
private:
    const int PRIME = 101; // 哈希计算使用的质数
    
public:
    int search(const std::string& text, const std::string& pattern) {
        int m = pattern.length();
        int n = text.length();
        
        if (m > n) return -1;
        if (m == 0) return 0;
        
        // 计算哈希乘数，等于d^(m-1) % PRIME，用于滚动哈希计算
        int h = 1;
        for (int i = 0; i < m - 1; i++) {
            h = (h * 256) % PRIME;
        }
        
        // 计算模式串和第一个窗口的哈希值
        int patternHash = 0;
        int textHash = 0;
        for (int i = 0; i < m; i++) {
            patternHash = (256 * patternHash + pattern[i]) % PRIME;
            textHash = (256 * textHash + text[i]) % PRIME;
        }
        
        // 滑动窗口，比较哈希值
        for (int i = 0; i <= n - m; i++) {
            // 哈希值相等时，检查是否真正匹配
            if (patternHash == textHash) {
                bool match = true;
                for (int j = 0; j < m; j++) {
                    if (text[i + j] != pattern[j]) {
                        match = false;
                        break;
                    }
                }
                if (match) {
                    return i; // 找到匹配
                }
            }
            
            // 计算下一个窗口的哈希值
            if (i < n - m) {
                textHash = (256 * (textHash - text[i] * h) + text[i + m]) % PRIME;
                // 处理负数哈希值
                if (textHash < 0) {
                    textHash += PRIME;
                }
            }
        }
        
        return -1; // 未找到匹配
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func rabinKarpSearch(text, pattern string) int {
    PRIME := 101 // 哈希计算使用的质数
    m := len(pattern)
    n := len(text)
    
    if m > n {
        return -1
    }
    if m == 0 {
        return 0
    }
    
    // 计算哈希乘数，等于d^(m-1) % PRIME，用于滚动哈希计算
    h := 1
    for i := 0; i < m-1; i++ {
        h = (h * 256) % PRIME
    }
    
    // 计算模式串和第一个窗口的哈希值
    patternHash := 0
    textHash := 0
    for i := 0; i < m; i++ {
        patternHash = (256*patternHash + int(pattern[i])) % PRIME
        textHash = (256*textHash + int(text[i])) % PRIME
    }
    
    // 滑动窗口，比较哈希值
    for i := 0; i <= n-m; i++ {
        // 哈希值相等时，检查是否真正匹配
        if patternHash == textHash {
            match := true
            for j := 0; j < m; j++ {
                if text[i+j] != pattern[j] {
                    match = false
                    break
                }
            }
            if match {
                return i // 找到匹配
            }
        }
        
        // 计算下一个窗口的哈希值
        if i < n-m {
            textHash = (256*(textHash-int(text[i])*h) + int(text[i+m])) % PRIME
            // 处理负数哈希值
            if textHash < 0 {
                textHash += PRIME
            }
        }
    }
    
    return -1 // 未找到匹配
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define PRIME 101 // 哈希计算使用的质数

// Rabin-Karp字符串匹配算法
int rabinKarpSearch(char *text, char *pattern) {
    int m = strlen(pattern);
    int n = strlen(text);
    
    if (m > n) return -1;
    if (m == 0) return 0;
    
    // 计算哈希乘数，等于d^(m-1) % PRIME，用于滚动哈希计算
    int h = 1;
    for (int i = 0; i < m - 1; i++) {
        h = (h * 256) % PRIME;
    }
    
    // 计算模式串和第一个窗口的哈希值
    int patternHash = 0;
    int textHash = 0;
    for (int i = 0; i < m; i++) {
        patternHash = (256 * patternHash + pattern[i]) % PRIME;
        textHash = (256 * textHash + text[i]) % PRIME;
    }
    
    // 滑动窗口，比较哈希值
    for (int i = 0; i <= n - m; i++) {
        // 哈希值相等时，检查是否真正匹配
        if (patternHash == textHash) {
            int j;
            for (j = 0; j < m; j++) {
                if (text[i + j] != pattern[j]) {
                    break;
                }
            }
            if (j == m) {
                return i; // 找到匹配
            }
        }
        
        // 计算下一个窗口的哈希值
        if (i < n - m) {
            textHash = (256 * (textHash - text[i] * h) + text[i + m]) % PRIME;
            // 处理负数哈希值
            if (textHash < 0) {
                textHash += PRIME;
            }
        }
    }
    
    return -1; // 未找到匹配
}
```

</details>

## 常见问题 (FAQ)

**Q: Rabin-Karp 滚动哈希 的时间和空间复杂度分别是多少？**

Rabin-Karp 滚动哈希 的核心时间复杂度为 O(n + m)，空间复杂度为 O(1)。

**Q: 零基础怎么最快掌握 Rabin-Karp 滚动哈希？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 Rabin-Karp 滚动哈希？**

把子串算成整数指纹并 O(1) 滑动更新，轻松搞定多模式匹配与「最长重复子串」。 遇到 Rabin-Karp 滚动哈希、Rabin-Karp Rolling Hash、rabinKarp 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: Rabin-Karp 滚动哈希 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
