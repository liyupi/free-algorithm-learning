# Rabin-Karp 滚动哈希 (Rabin-Karp Rolling Hash)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Rabin-Karp 滚动哈希（Rabin-Karp Rolling Hash），把子串算成整数指纹并 O(1) 滑动更新，轻松搞定多模式匹配与「最长重复子串」。它的典型时间复杂度为 O(n + m)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n + m)` | `O(1)` | `O(n + m)` |

## 把字符串变成数字指纹

鱼皮在给自己的学习社区写一篇查重脚本，想检查提交的作业里有没有大段照搬的句子，还要同时比对几十个常见模板片段。

如果把每个窗口里的字符逐个对比一遍，不仅麻烦，遇到几十个模式串还得一遍遍重头扫描。

这时候可以换个思路，既然比较两个整数是否相等只需要一瞬间，那我们把每个长度固定的子串算成一个整数「指纹」（也就是哈希值），岂不是快多了？

先拿窗口的指纹和目标指纹比较，数字对不上就直接跳过，只有数字碰巧相等时，再老老实实逐个字符核对一遍。

## 滚动更新才是核心灵魂

不过这里马上会冒出一个问题。如果窗口每次向右滑动一格，你都要重新遍历窗口里所有 `m` 个字符来算新指纹，总时间还是 $O(n \times m)$，等于白折腾。

Rabin-Karp 算法的厉害之处就在于「滚动哈希」，让你用 $O(1)$ 的代价从旧指纹推算出新指纹。

怎么推算呢？把字符串当成一个进制数来看！

就像十进制数字 `123` 滑动变成 `234`，你不需要重新把 `2`、`3`、`4` 从头加起来，只需要做三步动作。

第一步，把最高位滑出去的 `100` 减掉，剩下 `23`。

第二步，把剩下的数整体乘以进制 `10`，向左腾出个位，变成 `230`。

第三步，把右边新滑进来的 `4` 加上去，立刻拿到 `234`！

**窗口每滑一格，只需要一次减法、一次乘法和一次加法，彻底摆脱了对模式串长度 `m` 的依赖。**

实际处理英文字母或中文编码时，进制通常选一个较大的质数（比如 `131`），同时对一个大质数（比如 $10^9 + 7$）取模防止数字溢出。平均时间复杂度是 $O(n + m)$，额外空间只要 $O(1)$。

## 用十进制手算一次滑动

为了方便心算，我们临时约定 `'a' = 1`、`'b' = 2`、`'c' = 3`、`'d' = 4`，进制取 `10`。

假设主串是 `"abcbd"`，目标模式串是 `"cbd"`（长度 `m = 3`，最高位权重是 $10^2 = 100$）。

先算出模式串 `"cbd"` 的指纹，也就是 $3 \times 100 + 2 \times 10 + 4 = 324$。

接着看主串的第一个窗口 `"abc"`，指纹是 $1 \times 100 + 2 \times 10 + 3 = 123$。`123` 不等于 `324`，直接跳过。

窗口向右滑一格变成 `"bcb"`，移出去的是 `'a'`（权重 $1 \times 100 = 100$），新进来的是 `'b'`（数值 `2`）。

套公式算出新指纹 $(123 - 100) \times 10 + 2 = 232$。还是不等于 `324`，继续滑。

窗口再向右滑一格变成 `"cbd"`，移出去的是 `'b'`（权重 $2 \times 100 = 200$），新进来的是 `'d'`（数值 `4`）。

套公式算出来就是 $(232 - 200) \times 10 + 4 = 324$！

指纹对上了，我们再核对一遍 `"cbd"` 和目标串完全一致，顺利在下标 `2` 找到答案。

## 什么时候优先用它

如果只找一个普通子串，KMP 和它不相上下。可一旦遇到「多模式串同时查找」「查重比对」或者「最长重复子串（配合二分答案）」这类题目，Rabin-Karp 的优势就彻底拉开差距了，把一堆模式串的指纹丢进哈希集合里，把主串遍历一遍就能全部检出。

写代码时有三个坑必须盯紧。

第一是哈希冲突，不同的字符串取模后可能算出同一个数字，所以指纹相等后一定要二次核对原文，或者干脆用「双哈希」（同时算两套不同质数模数的指纹）把冲突概率压到几乎为零。

第二是负数取模陷阱，在 C++、Java 和 JavaScript 里，旧指纹减去最高位之后可能变成负数，记得先加上模数 `M` 再取模，写成 `((hash - left) % M + M) % M` 才安全。

第三是别随便拿 `2` 的幂当模数，很容易被针对性构造出大量冲突数据，拖慢到 $O(n \times m)$。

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

Rabin-Karp 滚动哈希 的核心时间复杂度为 O(n + m)，空间复杂度为 O(1)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Rabin-Karp 滚动哈希？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Rabin-Karp 滚动哈希？**

把子串算成整数指纹并 O(1) 滑动更新，轻松搞定多模式匹配与「最长重复子串」。在字符串算法相关的刷题或工程研发中，当你遇到与 Rabin-Karp 滚动哈希、Rabin-Karp Rolling Hash、rabinKarp 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Rabin-Karp 滚动哈希 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Rabin-Karp 滚动哈希 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Rabin-Karp 滚动哈希 在真实后端或前端软件工程中有哪些应用？**

作为字符串算法中的基础构建模块，Rabin-Karp 滚动哈希 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Rabin-Karp 滚动哈希 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「字符串算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
