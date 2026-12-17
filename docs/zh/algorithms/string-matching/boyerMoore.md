# Boyer-Moore 算法 (Boyer-Moore Search)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Boyer-Moore 算法（Boyer-Moore Search）是从模式串末尾倒着比对，利用坏字符与好后缀规则大跨步跳过，文本编辑器 Ctrl+F 实测最快。时间复杂度为 O(n / m) ~ O(nm)，空间复杂度为 O(k + m)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n / m) ~ O(nm)` | `O(k + m)` | `O(n / m) ~ O(nm)` |

## 一句话建立直觉

**Boyer-Moore 算法** 属于「字符串算法」核心板块。用最通俗的大白话来理解，从模式串末尾倒着比对，利用坏字符与好后缀规则大跨步跳过，文本编辑器 Ctrl+F 实测最快。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **Boyer-Moore 算法**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n / m) ~ O(nm)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(k + m)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「Boyer-Moore 算法、Boyer-Moore Search、boyerMoore、坏字符规则」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **Boyer-Moore 算法** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def boyer_moore(text, pattern):
    """
    Boyer-Moore字符串匹配算法
    
    Args:
        text (str): 要搜索的文本
        pattern (str): 要匹配的模式
    
    Returns:
        int: 匹配的起始位置，未找到则返回-1
    """
    n = len(text)
    m = len(pattern)
    
    # 如果模式为空，直接返回0
    if m == 0:
        return 0
    
    # 构建坏字符规则表
    def build_bad_char_table(pattern):
        m = len(pattern)
        # 默认情况下，坏字符不在模式中时移动整个模式长度
        table = {}
        
        # 填充表，记录每个字符最靠右的位置
        for i in range(m - 1):
            table[pattern[i]] = m - 1 - i
            
        return table
    
    # 构建好后缀规则表
    def build_good_suffix_table(pattern):
        m = len(pattern)
        suffix_shift = [m] * m
        
        # 辅助函数: 检查从pos开始的后缀是否匹配模式前缀
        def is_prefix(pattern, pos):
            for i in range(pos, m):
                if pattern[i] != pattern[i - pos]:
                    return False
            return True
        
        # 辅助函数: 计算从pos位置到开头的后缀与模式末尾的匹配长度
        def suffix_length(pattern, pos):
            length = 0
            j = m - 1
            i = pos
            while i >= 0 and pattern[i] == pattern[j]:
                length += 1
                i -= 1
                j -= 1
            return length
        
        # 第一部分：计算后缀匹配
        last_prefix_pos = m
        for i in range(m-1, -1, -1):
            if is_prefix(pattern, i+1):
                last_prefix_pos = i+1
            suffix_shift[i] = last_prefix_pos + (m-1-i)
        
        # 第二部分：处理子串匹配情况
        for i in range(m-1):
            suf_len = suffix_length(pattern, i)
            if suf_len > 0:
                j = m - 1 - suf_len
                if j < m:
                    suffix_shift[j] = min(suffix_shift[j], m-1-i+suf_len)
        
        return suffix_shift
    
    # 构建规则表
    bad_char_table = build_bad_char_table(pattern)
    good_suffix_table = build_good_suffix_table(pattern)
    
    # 主搜索过程
    i = 0
    while i <= n - m:
        j = m - 1
        
        # 从右向左比较
        while j >= 0 and pattern[j] == text[i + j]:
            j -= 1
        
        # 完全匹配
        if j < 0:
            return i  # 找到匹配，返回位置
        
        # 计算坏字符规则的移动距离
        bad_char_shift = bad_char_table.get(text[i + j], m)
        
        # 计算好后缀规则的移动距离
        good_suffix_shift = good_suffix_table[j] if j < m - 1 else 1
        
        # 取两种规则的最大值
        i += max(bad_char_shift, good_suffix_shift)
    
    return -1  # 未找到匹配
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * Boyer-Moore字符串匹配算法
 * @param {string} text - 要搜索的文本
 * @param {string} pattern - 要匹配的模式
 * @return {number} - 匹配的起始位置，未找到则返回-1
 */
function boyerMoore(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  
  // 如果模式为空字符串，直接返回0
  if (m === 0) {
    return 0;
  }
  
  // 构建坏字符规则表
  function buildBadCharTable(pattern) {
    const m = pattern.length;
    const table = {};
    
    // 填充表，记录每个字符最靠右的位置
    for (let i = 0; i < m - 1; i++) {
      table[pattern[i]] = m - 1 - i;
    }
    
    return table;
  }
  
  // 构建好后缀规则表
  function buildGoodSuffixTable(pattern) {
    const m = pattern.length;
    const suffixShift = new Array(m).fill(m);
    
    // 辅助函数: 检查从pos开始的后缀是否匹配模式前缀
    function isPrefix(pattern, pos) {
      for (let i = pos, j = 0; i < m; i++, j++) {
        if (pattern[i] !== pattern[j]) {
          return false;
        }
      }
      return true;
    }
    
    // 辅助函数: 计算从pos位置到开头的后缀与模式末尾的匹配长度
    function suffixLength(pattern, pos) {
      let len = 0;
      for (let i = pos, j = m - 1; i >= 0 && pattern[i] === pattern[j]; i--, j--) {
        len++;
      }
      return len;
    }
    
    // 第一部分：计算后缀匹配
    let lastPrefixPosition = m;
    for (let i = m - 1; i >= 0; i--) {
      if (isPrefix(pattern, i + 1)) {
        lastPrefixPosition = i + 1;
      }
      suffixShift[i] = lastPrefixPosition + (m - 1 - i);
    }
    
    // 第二部分：处理子串匹配情况
    for (let i = 0; i < m - 1; i++) {
      const suffixLen = suffixLength(pattern, i);
      if (suffixLen > 0) {
        const j = m - 1 - suffixLen;
        if (j < m) {
          suffixShift[j] = Math.min(suffixShift[j], m - 1 - i + suffixLen);
        }
      }
    }
    
    return suffixShift;
  }
  
  // 构建规则表
  const badCharTable = buildBadCharTable(pattern);
  const goodSuffixTable = buildGoodSuffixTable(pattern);
  
  // 主搜索过程
  let i = 0;
  while (i <= n - m) {
    let j = m - 1;
    
    // 从右向左比较
    while (j >= 0 && pattern[j] === text[i + j]) {
      j--;
    }
    
    // 完全匹配
    if (j < 0) {
      return i; // 找到匹配，返回位置
    }
    
    // 计算坏字符规则的移动距离
    // 如果坏字符在模式中不存在，移动整个模式长度
    // 否则移动到模式中最右边的该字符对齐
    const badCharShift = badCharTable[text[i + j]] || m;
    
    // 计算好后缀规则的移动距离
    // 只有当已经匹配了部分字符时才应用
    const goodSuffixShift = j < m - 1 ? goodSuffixTable[j] : 1;
    
    // 取两种规则的最大值作为移动距离
    i += Math.max(badCharShift, goodSuffixShift);
  }
  
  return -1; // 未找到匹配
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Boyer-Moore Search
/**
 * Boyer-Moore字符串匹配算法
 * @param {string} text - 要搜索的文本
 * @param {string} pattern - 要匹配的模式
 * @return {number} - 匹配的起始位置，未找到则返回-1
 */
function boyerMoore(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  
  // 如果模式为空字符串，直接返回0
  if (m === 0) {
    return 0;
  }
  
  // 构建坏字符规则表
  function buildBadCharTable(pattern) {
    const m = pattern.length;
    const table = {};
    
    // 填充表，记录每个字符最靠右的位置
    for (let i = 0; i < m - 1; i++) {
      table[pattern[i]] = m - 1 - i;
    }
    
    return table;
  }
  
  // 构建好后缀规则表
  function buildGoodSuffixTable(pattern) {
    const m = pattern.length;
    const suffixShift = new Array(m).fill(m);
    
    // 辅助函数: 检查从pos开始的后缀是否匹配模式前缀
    function isPrefix(pattern, pos) {
      for (let i = pos, j = 0; i < m; i++, j++) {
        if (pattern[i] !== pattern[j]) {
          return false;
        }
      }
      return true;
    }
    
    // 辅助函数: 计算从pos位置到开头的后缀与模式末尾的匹配长度
    function suffixLength(pattern, pos) {
      let len = 0;
      for (let i = pos, j = m - 1; i >= 0 && pattern[i] === pattern[j]; i--, j--) {
        len++;
      }
      return len;
    }
    
    // 第一部分：计算后缀匹配
    let lastPrefixPosition = m;
    for (let i = m - 1; i >= 0; i--) {
      if (isPrefix(pattern, i + 1)) {
        lastPrefixPosition = i + 1;
      }
      suffixShift[i] = lastPrefixPosition + (m - 1 - i);
    }
    
    // 第二部分：处理子串匹配情况
    for (let i = 0; i < m - 1; i++) {
      const suffixLen = suffixLength(pattern, i);
      if (suffixLen > 0) {
        const j = m - 1 - suffixLen;
        if (j < m) {
          suffixShift[j] = Math.min(suffixShift[j], m - 1 - i + suffixLen);
        }
      }
    }
    
    return suffixShift;
  }
  
  // 构建规则表
  const badCharTable = buildBadCharTable(pattern);
  const goodSuffixTable = buildGoodSuffixTable(pattern);
  
  // 主搜索过程
  let i = 0;
  while (i <= n - m) {
    let j = m - 1;
    
    // 从右向左比较
    while (j >= 0 && pattern[j] === text[i + j]) {
      j--;
    }
    
    // 完全匹配
    if (j < 0) {
      return i; // 找到匹配，返回位置
    }
    
    // 计算坏字符规则的移动距离
    // 如果坏字符在模式中不存在，移动整个模式长度
    // 否则移动到模式中最右边的该字符对齐
    const badCharShift = badCharTable[text[i + j]] || m;
    
    // 计算好后缀规则的移动距离
    // 只有当已经匹配了部分字符时才应用
    const goodSuffixShift = j < m - 1 ? goodSuffixTable[j] : 1;
    
    // 取两种规则的最大值作为移动距离
    i += Math.max(badCharShift, goodSuffixShift);
  }
  
  return -1; // 未找到匹配
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

/**
 * Boyer-Moore 字符串匹配算法
 */
public class BoyerMoore {
    public static int search(String text, String pattern) {
        int n = text.length();
        int m = pattern.length();
        if (m == 0) return 0;
        if (n < m) return -1;

        Map<Character, Integer> badCharTable = buildBadCharTable(pattern);
        int[] goodSuffixTable = buildGoodSuffixTable(pattern);

        int i = 0;
        while (i <= n - m) {
            int j = m - 1;
            while (j >= 0 && pattern.charAt(j) == text.charAt(i + j)) {
                j--;
            }
            if (j < 0) return i;

            char badChar = text.charAt(i + j);
            int badCharShift = badCharTable.getOrDefault(badChar, m);
            int goodSuffixShift = j < m - 1 ? goodSuffixTable[j] : 1;
            i += Math.max(1, Math.max(badCharShift, goodSuffixShift));
        }
        return -1;
    }

    private static Map<Character, Integer> buildBadCharTable(String pattern) {
        int m = pattern.length();
        Map<Character, Integer> table = new HashMap<>();
        for (int i = 0; i < m - 1; i++) {
            table.put(pattern.charAt(i), m - 1 - i);
        }
        return table;
    }

    private static boolean isPrefix(String pattern, int pos) {
        int m = pattern.length();
        for (int i = pos, j = 0; i < m; i++, j++) {
            if (pattern.charAt(i) != pattern.charAt(j)) return false;
        }
        return true;
    }

    private static int suffixLength(String pattern, int pos) {
        int m = pattern.length();
        int len = 0;
        for (int i = pos, j = m - 1; i >= 0 && pattern.charAt(i) == pattern.charAt(j); i--, j--) {
            len++;
        }
        return len;
    }

    private static int[] buildGoodSuffixTable(String pattern) {
        int m = pattern.length();
        int[] suffixShift = new int[m];
        Arrays.fill(suffixShift, m);

        int lastPrefixPosition = m;
        for (int i = m - 1; i >= 0; i--) {
            if (isPrefix(pattern, i + 1)) {
                lastPrefixPosition = i + 1;
            }
            suffixShift[i] = lastPrefixPosition + (m - 1 - i);
        }

        for (int i = 0; i < m - 1; i++) {
            int suffixLen = suffixLength(pattern, i);
            if (suffixLen > 0) {
                int j = m - 1 - suffixLen;
                if (j >= 0 && j < m) {
                    suffixShift[j] = Math.min(suffixShift[j], m - 1 - i + suffixLen);
                }
            }
        }
        return suffixShift;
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

class BoyerMoore {
private:
    std::string pattern;
    std::vector<int> badChar;
    std::vector<int> goodSuffix;
    std::vector<int> borderPos;
    const int R = 256; // ASCII字符集
    
    // 预处理好后缀表
    void processSuffixes() {
        int m = pattern.length();
        int i = m, j = m + 1;
        borderPos[i] = j;
        
        // 计算边界位置
        while (i > 0) {
            while (j <= m && pattern[i - 1] != pattern[j - 1]) {
                if (goodSuffix[j] == 0) {
                    goodSuffix[j] = j - i;
                }
                j = borderPos[j];
            }
            i--; j--;
            borderPos[i] = j;
        }
        
        // 计算好后缀表
        j = borderPos[0];
        for (i = 0; i <= m; i++) {
            if (goodSuffix[i] == 0) {
                goodSuffix[i] = j;
            }
            if (i == j) {
                j = borderPos[j];
            }
        }
    }
    
public:
    BoyerMoore(const std::string& pat) : pattern(pat) {
        int m = pattern.length();
        
        // 初始化坏字符表
        badChar.resize(R, -1);
        for (int j = 0; j < m; j++) {
            badChar[static_cast<unsigned char>(pattern[j])] = j;
        }
        
        // 初始化好后缀表和边界位置表
        goodSuffix.resize(m + 1, 0);
        borderPos.resize(m + 1, 0);
        processSuffixes();
    }
    
    // 搜索文本串中的匹配
    int search(const std::string& text) {
        int n = text.length();
        int m = pattern.length();
        
        if (m == 0) return 0;
        if (n < m) return -1;
        
        int i = 0;
        while (i <= n - m) {
            int j = m - 1;
            
            // 从右向左匹配
            while (j >= 0 && pattern[j] == text[i + j]) {
                j--;
            }
            
            if (j < 0) {
                return i; // 找到匹配
            }
            
            // 计算坏字符规则的跳转距离
            int bcSkip = j - badChar[static_cast<unsigned char>(text[i + j])];
            
            // 计算好后缀规则的跳转距离
            int gsSkip = 0;
            if (j < m - 1) {
                gsSkip = goodSuffix[j + 1];
            }
            
            // 取两者中的最大值
            i += std::max(1, std::max(bcSkip, gsSkip));
        }
        
        return -1; // 未找到匹配
    }
};
```

</details>

## 常见问题 (FAQ)

**Q: Boyer-Moore 算法 的时间和空间复杂度分别是多少？**

Boyer-Moore 算法 的核心时间复杂度为 O(n / m) ~ O(nm)，空间复杂度为 O(k + m)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Boyer-Moore 算法？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Boyer-Moore 算法？**

从模式串末尾倒着比对，利用坏字符与好后缀规则大跨步跳过，文本编辑器 Ctrl+F 实测最快。在字符串算法相关的刷题或工程研发中，当你遇到与 Boyer-Moore 算法、Boyer-Moore Search、boyerMoore 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Boyer-Moore 算法 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Boyer-Moore 算法 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Boyer-Moore 算法 在真实后端或前端软件工程中有哪些应用？**

作为字符串算法中的基础构建模块，Boyer-Moore 算法 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Boyer-Moore 算法 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「字符串算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
