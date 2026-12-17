# KMP 字符串匹配 (KMP String Matching)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

KMP 字符串匹配（KMP String Matching）是彻底讲透 next / LPS 最长公共前后缀数组：失配时模式串精准滑移，主串指针永不回退。时间复杂度为 O(n + m)，空间复杂度为 O(m)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n + m)` | `O(m)` | `O(n + m)` |

## 一句话建立直觉

**KMP 字符串匹配** 属于「字符串算法」核心板块。用最通俗的大白话来理解，彻底讲透 next / LPS 最长公共前后缀数组：失配时模式串精准滑移，主串指针永不回退。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **KMP 字符串匹配**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n + m)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(m)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「KMP 字符串匹配、KMP String Matching、kmp、next数组」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **KMP 字符串匹配** 来打破性能瓶颈。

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

KMP 字符串匹配 的核心时间复杂度为 O(n + m)，空间复杂度为 O(m)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 KMP 字符串匹配？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 KMP 字符串匹配？**

彻底讲透 next / LPS 最长公共前后缀数组：失配时模式串精准滑移，主串指针永不回退。在字符串算法相关的刷题或工程研发中，当你遇到与 KMP 字符串匹配、KMP String Matching、kmp 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，KMP 字符串匹配 往往是兼顾代码可读性与执行效率的优选方案。

**Q: KMP 字符串匹配 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: KMP 字符串匹配 在真实后端或前端软件工程中有哪些应用？**

作为字符串算法中的基础构建模块，KMP 字符串匹配 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 KMP 字符串匹配 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「字符串算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
