# KMP String Matching (KMP 字符串匹配)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

KMP String Matching — Precompute the Longest Prefix-Suffix (LPS) table so mismatches shift smartly in guaranteed O(n + m). It runs in O(n + m) time and O(m) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| String Algorithms | `O(n + m)` | `O(m)` | `O(n + m)` |

## Why Naive String Search Stalls

Suppose Yupi is scanning a massive server log for a specific error signature. Naive matching lines up the pattern at index 0 and compares characters one by one. Whenever a mismatch occurs, the text pointer rewinds back to the start of the attempt plus one and tries all over again.

On repetitive inputs like searching for `"aaab"` inside `"aaaaaaaab"`, that constant backtracking re-reads the same characters over and over, degrading runtime to $O(n \times m)$.

## Keeping What You Already Matched

KMP (Knuth-Morris-Pratt) refuses to throw away the characters that just matched. Before scanning the text, we precompute an `lps` table (Longest Proper Prefix that is also a Suffix) for the pattern.

For `"abab"`, the proper prefixes are `"a"`, `"ab"`, `"aba"` and the proper suffixes are `"b"`, `"ab"`, `"bab"`. The longest match between them is `"ab"`, giving length `2`.

**Whenever a mismatch happens, the text pointer stays right where it is, and the pattern pointer jumps to the `lps` value of the last matched position.**

Because the text pointer never moves backward, KMP guarantees $O(n + m)$ time in every case using $O(m)$ extra space.

## Step-by-Step Dry Run

Let's search for pattern `P = "ababc"` inside text `T = "abababc"`.

First, compute `lps` for `"ababc"`:
- `"a"` -> `0`, `"ab"` -> `0`, `"aba"` -> `1`, `"abab"` -> `2`, `"ababc"` -> `0`.
- So `lps = [0, 0, 1, 2, 0]`.

Now scan `T` with pointer `i = 0` and `P` with `j = 0`:
1. Indices `0..3` match cleanly (`"abab"` == `"abab"`).
2. At `i = 4` (`'a'`) and `j = 4` (`'c'`), we hit a mismatch.
3. Keep `i = 4` frozen and consult `lps[j - 1] = lps[3] = 2`. Jump `j` to `2` because `"ab"` at the end of our matched prefix already aligns with `"ab"` at the start of `P`.
4. Compare `T[4]` (`'a'`) with `P[2]` (`'a'`): match! Continue with `'b'` and `'c'` at indices `5` and `6`.
5. `j` reaches `5`, confirming a full match starting at index `2` without ever rewinding `i`.

## Practical Uses and Pitfalls

KMP is ideal whenever worst-case linear matching matters or when checking repeating string periods (such as LC 28 and LC 459).

Watch out for two classic mistakes. First, stick to one `lps` convention instead of mixing 0-based `lps` formulas with `-1`-shifted `next` tables. Second, always fall back using a `while (j > 0 && ...)` loop, not an `if`, because a single jump may still mismatch and require chaining backward.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of KMP String Matching?**

KMP String Matching operates in O(n + m) time and O(m) space.

**Q: What is the fastest way for beginners to master KMP String Matching?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose KMP String Matching over alternatives?**

Precompute the Longest Prefix-Suffix (LPS) table so mismatches shift smartly in guaranteed O(n + m). Inside String Algorithms workflows, reach for KMP String Matching whenever you see KMP 字符串匹配, KMP String Matching, kmp requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with KMP String Matching?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is KMP String Matching actually used in real-world software engineering?**

As a core building block of String Algorithms, KMP String Matching powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering KMP String Matching?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside String Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
