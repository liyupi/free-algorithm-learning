# Rabin-Karp Rolling Hash (Rabin-Karp 滚动哈希)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Rabin-Karp Rolling Hash — Treat substrings as rolling polynomial hashes for O(1) window transitions and multi-pattern search. It runs in O(n + m) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| String Algorithms | `O(n + m)` | `O(1)` | `O(n + m)` |

## Turning Substrings Into Integer Fingerprints

Suppose Yupi is building a plagiarism checker that scans an essay against dozens of template phrases at once. Comparing characters one by one for every template gets tedious fast.

Checking whether two integers are equal takes a single CPU instruction. So why not convert every fixed-length substring into a numeric fingerprint (a hash), skip every window whose fingerprint mismatches, and only verify exact characters when the numbers match?

## Rolling the Hash in O(1)

Recomputing the hash from scratch at every window would still cost $O(n \times m)$. Rabin-Karp avoids that by treating a substring as a base-$B$ polynomial number and updating it incrementally as the window slides.

Think of sliding from `123` to `234` in base 10:
1. Subtract the outgoing leftmost digit times its weight (`123 - 100 = 23`).
2. Multiply by the base to shift left (`23 * 10 = 230`).
3. Add the incoming rightmost digit (`230 + 4 = 234`).

**Each slide costs just one subtraction, one multiplication, and one addition**, giving $O(n + m)$ average time and $O(1)$ space. In real code, pick a prime base like `131` and take modulo a large prime such as $10^9 + 7$ to keep values bounded.

## Hand Trace With Base 10

Map `'a' = 1, 'b' = 2, 'c' = 3, 'd' = 4` with base `10`. Search for `"cbd"` (`m = 3`, highest weight `100`) inside `"abcbd"`.

- Pattern `"cbd"` hash: $3 \times 100 + 2 \times 10 + 4 = 324$.
- Window 0 (`"abc"`): $1 \times 100 + 2 \times 10 + 3 = 123 \ne 324$.
- Slide to Window 1 (`"bcb"`): drop `'a'` (`100`), add `'b'` (`2`) -> $(123 - 100) \times 10 + 2 = 232 \ne 324$.
- Slide to Window 2 (`"cbd"`): drop `'b'` (`200`), add `'d'` (`4`) -> $(232 - 200) \times 10 + 4 = 324$!
- Fingerprints match, character check confirms `"cbd"`, match found at index `2`.

## Best Uses and Common Pitfalls

Rabin-Karp shines at multi-pattern matching (store all pattern hashes in a hash set and scan the text once), duplicate detection, and binary-searching the longest duplicate substring (LC 1044).

Watch out for three bugs. Always verify characters on a hash hit (or use double hashing with two independent moduli) to defend against collisions. In C++, Java, and JavaScript, subtracting before modulo can produce negative numbers, so normalize with `((h - left) % M + M) % M`. Finally, avoid power-of-2 moduli that are easy for adversarial inputs to collide.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Rabin-Karp Rolling Hash?**

Rabin-Karp Rolling Hash operates in O(n + m) time and O(1) space.

**Q: What is the fastest way for beginners to master Rabin-Karp Rolling Hash?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Rabin-Karp Rolling Hash over alternatives?**

Treat substrings as rolling polynomial hashes for O(1) window transitions and multi-pattern search. Inside String Algorithms workflows, reach for Rabin-Karp Rolling Hash whenever you see Rabin-Karp 滚动哈希, Rabin-Karp Rolling Hash, rabinKarp requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Rabin-Karp Rolling Hash?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Rabin-Karp Rolling Hash actually used in real-world software engineering?**

As a core building block of String Algorithms, Rabin-Karp Rolling Hash powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Rabin-Karp Rolling Hash?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside String Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
