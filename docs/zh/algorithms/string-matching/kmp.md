# KMP 字符串匹配 (KMP String Matching)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

KMP 字符串匹配（KMP String Matching）是彻底讲透 next / LPS 最长公共前后缀数组：失配时模式串精准滑移，主串指针永不回退。时间复杂度为 O(n + m)，空间复杂度为 O(m)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n + m)` | `O(m)` | `O(n + m)` |

## 暴力匹配到底慢在哪里

鱼皮在排查线上故障时，想从一大段日志文本里查找特定的错误暗号。

最普通的暴力匹配做法很简单，把目标暗号（叫做「模式串」）对齐到日志（「主串」）的开头，一个字符一个字符往后比较。

只要中间有一个字符对不上，主串的指针就要老老实实退回到刚才起点的下一格，模式串退回下标 `0`，一切推倒重来。

大多数时候这样好像也还行，可一旦遇到重复片段很多的文本，比如在 `"aaaaaaaab"` 里找 `"aaab"`，主串指针就会不停往回退，反复比较早就看过的 `'a'`，时间复杂度直接跌到 $O(n \times m)$。

## 失配别把线索全扔了

KMP 算法的核心想法特别朴素。刚才匹配失败之前，你前面其实已经成功对上了一截字符，这些信息白白扔掉太可惜了。

如果我们提前把模式串研究透，算出一条叫做 `next` 数组（英文常叫 `LPS`，也就是最长相等前后缀长度表）的备忘录，事情就完全不一样了。

什么叫「相等前后缀」呢？拿 `"abab"` 举例，它的真前缀（不包含整个字符串自己）有 `"a"`、`"ab"`、`"aba"`，真后缀有 `"b"`、`"ab"`、`"bab"`。

两边长得一模一样、而且长度最长的就是 `"ab"`，长度是 `2`。

**有了这张表，以后一旦在某个位置匹配失败，主串指针原地站着别动，只让模式串根据表里的数字精准向右滑动就行。**

因为主串指针从头到尾绝不回头，整个匹配过程只需要遍历主串一次，总时间复杂度稳稳落在 $O(n + m)$，额外空间只需要存模式串的 `next` 表，也就是 $O(m)$。

## 跟着小样例走一遍

假设主串是 `"abababc"`，我们要在里面找模式串 `"ababc"`。

第一步先给模式串 `"ababc"` 算好 `lps` 表。

下标 `0` 对应 `"a"`，没有真前后缀，记作 `0`。

下标 `1` 对应 `"ab"`，前后缀对不上，记作 `0`。

下标 `2` 对应 `"aba"`，前缀 `"a"` 和后缀 `"a"` 相等，记作 `1`。

下标 `3` 对应 `"abab"`，前缀 `"ab"` 和后缀 `"ab"` 相等，记作 `2`。

下标 `4` 对应 `"ababc"`，末尾冒出个 `'c'` 对不上了，记作 `0`。

这样我们就拿到了 `lps = [0, 0, 1, 2, 0]`。

第二步开始匹配主串 `"abababc"`，主串指针 `i` 和模式串指针 `j` 都从 `0` 出发。

前面 4 个字符 `i = 0` 到 `3` 和 `j = 0` 到 `3` 全部吻合，都是 `"abab"`。

走到 `i = 4` 和 `j = 4` 时，主串字符是 `'a'`，模式串字符是 `'c'`，失配了！

这时候主串指针 `i` 依然停在 `4` 不动，我们回头看已经匹配成功的上一个位置 `j - 1 = 3`，查表发现 `lps[3] = 2`。

这说明主串里刚走过的 `"ab"` 已经和模式串开头两个字符 `"ab"` 完全重合了，压根儿不用重新比较，直接把 `j` 调整为 `2`！

接着拿 `i = 4` 的 `'a'` 对照 `j = 2` 的 `'a'`，成功匹配。

继续往后，`i = 5` 对 `j = 3` 的 `'b'` 匹配，`i = 6` 对 `j = 4` 的 `'c'` 匹配。

`j` 走到了模式串末尾，我们在主串下标 `2` 处顺利找到了 `"ababc"`，全程主串指针 `i` 一步都没往回退过。

## 适用场景与常见坑

只要题目或者业务需要「保证最坏情况也是线性时间」的单模式串查找，或者涉及周期串判断（比如判断一个字符串是不是由某个子串重复拼成的），第一时间就可以想到 KMP。

初学者写 KMP 最容易栽在两个细节里。

第一个是网上不同资料对 `next` 数组的定义有差别，有的整体右移一位并在开头补 `-1`，有的就是上面讲的 `lps` 原表。千万别把两套代码混着抄，认准 `lps` 这一套从头写到底最不容易晕。

第二个是失配回退时必须写 `while (j > 0 && ...)` 循环，不能偷懒写成 `if`。因为退一次之后可能还是对不上，得沿着 `lps` 连续往回找，直到对上或者退回 `0` 为止。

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
