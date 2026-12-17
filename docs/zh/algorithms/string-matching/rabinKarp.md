# Rabin-Karp 滚动哈希 (Rabin-Karp Rolling Hash)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Rabin-Karp 滚动哈希（Rabin-Karp Rolling Hash）是把子串算成整数指纹并 O(1) 滑动更新，轻松搞定多模式匹配与「最长重复子串」。时间复杂度为 O(n + m)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n + m)` | `O(1)` | `O(n + m)` |

## 一句话建立直觉

**Rabin-Karp 滚动哈希** 属于「字符串算法」核心板块。用最通俗的大白话来理解，把子串算成整数指纹并 O(1) 滑动更新，轻松搞定多模式匹配与「最长重复子串」。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **Rabin-Karp 滚动哈希**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n + m)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「Rabin-Karp 滚动哈希、Rabin-Karp Rolling Hash、rabinKarp、滚动哈希」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **Rabin-Karp 滚动哈希** 来打破性能瓶颈。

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
