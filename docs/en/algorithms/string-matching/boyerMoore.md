# Boyer-Moore Search (Boyer-Moore 算法)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Boyer-Moore Search — Scan pattern right-to-left using bad-character and good-suffix shifts — blazing sublinear speed in text editors. It runs in O(n / m) ~ O(nm) time and O(k + m) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| String Algorithms | `O(n / m) ~ O(nm)` | `O(k + m)` | `O(n / m) ~ O(nm)` |

## Intuition First

**Boyer-Moore Search** is a foundational pillar of **String Algorithms**. In plain English: Scan pattern right-to-left using bad-character and good-suffix shifts — blazing sublinear speed in text editors.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n / m) ~ O(nm)` | Core asymptotic runtime |
| Space | `O(k + m)` | Auxiliary buffers or recursion call stack |


## When to Reach for Boyer-Moore Search

Whenever a problem mentions cues like Boyer-Moore 算法, Boyer-Moore Search, boyerMoore, 坏字符规则, or your brute-force draft risks Time Limit Exceeded, check whether **Boyer-Moore Search** eliminates the bottleneck.

## Multi-Language Implementations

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
/**
 * Boyer-Moore字符串匹配算法
 */
public class BoyerMoore {
    /**
     * 使用Boyer-Moore算法在文本中搜索模式
     * 
     * @param text 要搜索的文本
     * @param pattern 要匹配的模式
     * @return 匹配的起始位置，未找到则返回-1
     */
    public static int search(String text, String pattern) {
        int n = text.length();
        int m = pattern.length();
        
        // 如果模式为空，直接返回0
        if (m == 0) return 0;
        
        // 构建坏字符规则表
        Map<Character, Integer> badCharTable = buildBadCharTable(pattern);
        
        // 构建好后缀规则表
        int[] goodSuffixTable = buildGoodSuffixTable(pattern);
        
        // 主搜索过程
        int i = 0;
        while (i <= n - m) {
            int j = m - 1;
            
            // 从右向左比较
            while (j >= 0 && pattern.charAt(j) == text.charAt(i + j)) {
                j--;
            }
            
            // 完全匹配
            if (j < 0) {
                return i; // 找到匹配，返回位置
            }
            
            // 计算坏字符规则的移动距离
            char badChar = text.charAt(i + j);
            int badCharShift = badCharTable.containsKey(badChar) 
                ? badCharTable.get(badChar) 
                : m;
            
            // 计算好后缀规则的移动距离
            int goodSuffixShift = j < m - 1 ? goodSuffixTable[j] : 1;
            
            // 取两种规则的最大值
            i += Math.max(badCharShift, goodSuffixShift);
        }
        
        return -1; // 未找到匹配
    }
    
    /**
     * 构建坏字符规则表
     */
    private static Map<Character, Integer> buildBadCharTable(String pattern) {
        int m = pattern.length();
        Map<Character, Integer> table = new HashMap<>();
        
        // 填充表，记录每个字符最靠右的位置
        for (int i = 0; i < m - 1; i++) {
            table.put(pattern.charAt(i), m - 1 - i);
        }
        
        return table;
    }
    
    /**
     * 构建好后缀规则表
     */
    private static int[] buildGoodSuffixTable(String pattern) {
        int m = pattern.length();
        int[] suffixShift = new int[m];
        Arrays.fill(suffixShift, m);
        
        // 辅助函数: 检查从pos位置开始的后缀是否匹配模式串的前缀
        boolean isPrefix(String pattern, int pos) {
            int m = pattern.length();
            for (int i = pos, j = 0; i < m; i++, j++) {
                if (pattern.charAt(i) != pattern.charAt(j)) {
                    return false;
                }
            }
            return true;
        }
        
        // 辅助函数: 计算从0到pos的后缀与模式末尾的匹配长度
        int suffixLength(String pattern, int pos) {
            int m = pattern.length();
            int len = 0;
            for (int i = pos, j = m - 1; i >= 0 && pattern.charAt(i) == pattern.charAt(j); i--, j--) {
                len++;
            }
            return len;
        }
        
        // 第一部分：计算后缀匹配
        int lastPrefixPosition = m;
        for (int i = m - 1; i >= 0; i--) {
            if (isPrefix(pattern, i + 1)) {
                lastPrefixPosition = i + 1;
            }
            suffixShift[i] = lastPrefixPosition + (m - 1 - i);
        }
        
        // 第二部分：处理子串匹配情况
        for (int i = 0; i < m - 1; i++) {
            int suffixLen = suffixLength(pattern, i);
            if (suffixLen > 0) {
                int j = m - 1 - suffixLen;
                if (j < m) {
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
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Boyer-Moore Search?**

Boyer-Moore Search operates in O(n / m) ~ O(nm) time and O(k + m) space.

**Q: What is the fastest way for beginners to master Boyer-Moore Search?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Boyer-Moore Search over alternatives?**

Scan pattern right-to-left using bad-character and good-suffix shifts — blazing sublinear speed in text editors. Reach for it whenever you encounter Boyer-Moore 算法, Boyer-Moore Search, boyerMoore requirements.

**Q: What is the #1 interview pitfall with Boyer-Moore Search?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
