# #5 最长回文子串 (Longest Palindromic Substring)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/longest-palindromic-substring/](https://leetcode.cn/problems/longest-palindromic-substring/)

最长回文子串用中心扩展法又快又省内存，依次枚举单字符和相邻缝隙共 2n - 1 个对称中心向两侧扩张，只记最长起止下标，O(n^2) 时间和 O(1) 空间搞定。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(n^2)` | `O(1)` |

## 题目核心要求

给你一个字符串 s，请你找出里面正着读和反着读一模一样的最长连续子串并返回，如果有多段一样长的回文，随便返哪段都行。比如在 "xabcbay" 里，最长的回文子串就是 "abcba"。

## 从二维表到中心扩展

什么叫回文串？就像 `"abcba"` 或者「上海自来水来自海上」，正着念反着念完全对称。要是用暴力法穷举每一段起止区间再去逐字比对，时间复杂度会冲到 $O(n^3)$，明显太慢。

仔细看回文串的长相，你会发现一条很直白的规律，只要首尾两个字符 $s[i]$ 和 $s[j]$ 相等，而且剥掉两端后剩下的中间那段 $s[i + 1 \dots j - 1]$ 也是回文，整段就铁定是回文。

顺着这条规律写二维动态规划虽然能把时间降到 $O(n^2)$，但得白白吃掉一张 $O(n^2)$ 的二维表格内存。咱们干脆反过来想，既然回文都是「由内向外对称生长」的，直接从中心往左右两边扩，连表格都省了！

## 分清奇数中心和偶数中心

每个回文串都围着一个对称中心向两侧扩张，唯一容易漏掉的细节是回文分奇数长度和偶数长度两种形态。

像 `"abcba"` 这种奇数回文，对称中心稳稳落在单个字符 `'c'` 上，左右指针从 $(i, i)$ 同时起步。而像 `"abba"` 这种偶数回文，中心落在相邻两个 `'b'` 之间的缝隙里，左右指针得从 $(i, i + 1)$ 起步。

**只要把每个位置的单字符中心和缝隙中心全扩一遍，所有可能的回文串一个都跑不掉。**

## 停下来怎么算起止下标

遍历字符串的每个下标 $i$ 时，程序分别从 $(i, i)$ 和 $(i, i + 1)$ 向外扩。只要左右指针没越界且指向的字符相同，就让 `left--`、`right++` 继续迈步。

等循环停下时，`left` 和 `right` 刚好踩在越界或失配的第一对位置上，所以刚才那段合法回文的真实起点是 `left + 1`，真实长度是 `right - left - 1`。全程只拿 `bestStart` 和 `bestLen` 记下最长区间，最后统一截取一次，既保住 $O(n^2)$ 时间，又把额外空间死死锁在 $O(1)$。

## 手算推演示例

咱们先看奇数回文 `s = "xabcbay"`（长度 7）。中心扫到 `i = 0`、`1`、`2` 时，奇数扩展全停在原地（长度 1），偶数扩展直接失配，最优长度停留在 1。

轮到 `i = 3 ('c')` 跑奇数扩展 `(3, 3)`，`'c' == 'c'` 成立。向外迈到 `(2, 4)` 正好都是 `'b'`，再扩到 `(1, 5)` 正好都是 `'a'`，最后扩到 `(0, 6)` 撞见 `'x' != 'y'` 停下。

此时算出起点 `0 + 1 = 1`、长度 `6 - 0 - 1 = 5`，刷新 `bestStart = 1`、`bestLen = 5`。后面几个中心长度都不超过 1，最后切出 `s[1..6)` 拿到 `"abcba"`。

再顺手验证偶数回文 `s = "cabbad"`。中心走到 `i = 2` 触发偶数扩展 `(2, 3)`，先匹配 `'b' == 'b'`，再往外扩到 `(1, 4)` 匹配 `'a' == 'a'`，到 `(0, 5)` 处 `'c' != 'd'` 停下，算出起点 1、长度 4，精准切出 `"abba"`。

**复杂度分析**: `O(n^2)` / `O(1)` — 长度为 n 的字符串共有 2n - 1 个奇偶对称中心，每个中心向两侧最多扩展 O(n) 步，最坏时间复杂度是 O(n^2)。全程只用了常数个下标变量，不用建二维 DP 表，额外空间复杂度是 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def longest_palindrome(s: str) -> str:
    n = len(s)
    if n < 2:
        return s
    best_start = 0
    best_len = 1

    def expand(left: int, right: int) -> None:
        nonlocal best_start, best_len
        while left >= 0 and right < n and s[left] == s[right]:
            left -= 1
            right += 1
        length = right - left - 1
        if length > best_len:
            best_len = length
            best_start = left + 1

    for i in range(n):
        expand(i, i)
        expand(i, i + 1)
    return s[best_start : best_start + best_len]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function longestPalindrome(s) {
  const n = s.length;
  if (n < 2) return s;
  let bestStart = 0;
  let bestLen = 1;

  function expand(left, right) {
    while (left >= 0 && right < n && s[left] === s[right]) {
      left--;
      right++;
    }
    const len = right - left - 1;
    if (len > bestLen) {
      bestLen = len;
      bestStart = left + 1;
    }
  }

  for (let i = 0; i < n; i++) {
    expand(i, i);
    expand(i, i + 1);
  }
  return s.slice(bestStart, bestStart + bestLen);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function longestPalindrome(s: string): string {
  const n = s.length;
  if (n < 2) return s;
  let bestStart = 0;
  let bestLen = 1;

  const expand = (left: number, right: number): void => {
    while (left >= 0 && right < n && s[left] === s[right]) {
      left--;
      right++;
    }
    const len = right - left - 1;
    if (len > bestLen) {
      bestLen = len;
      bestStart = left + 1;
    }
  };

  for (let i = 0; i < n; i++) {
    expand(i, i);
    expand(i, i + 1);
  }
  return s.slice(bestStart, bestStart + bestLen);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    private int bestStart = 0;
    private int bestLen = 1;

    public String longestPalindrome(String s) {
        int n = s.length();
        if (n < 2) {
            return s;
        }
        bestStart = 0;
        bestLen = 1;
        for (int i = 0; i < n; i++) {
            expand(s, i, i);
            expand(s, i, i + 1);
        }
        return s.substring(bestStart, bestStart + bestLen);
    }

    private void expand(String s, int left, int right) {
        int n = s.length();
        while (left >= 0 && right < n && s.charAt(left) == s.charAt(right)) {
            left--;
            right++;
        }
        int len = right - left - 1;
        if (len > bestLen) {
            bestLen = len;
            bestStart = left + 1;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
using namespace std;

class Solution {
public:
    string longestPalindrome(string s) {
        int n = static_cast<int>(s.size());
        if (n < 2) return s;
        int bestStart = 0;
        int bestLen = 1;

        auto expand = [&](int left, int right) {
            while (left >= 0 && right < n && s[left] == s[right]) {
                --left;
                ++right;
            }
            int len = right - left - 1;
            if (len > bestLen) {
                bestLen = len;
                bestStart = left + 1;
            }
        };

        for (int i = 0; i < n; ++i) {
            expand(i, i);
            expand(i, i + 1);
        }
        return s.substr(bestStart, bestLen);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func longestPalindrome(s string) string {
	n := len(s)
	if n < 2 {
		return s
	}
	bestStart, bestLen := 0, 1
	expand := func(left, right int) {
		for left >= 0 && right < n && s[left] == s[right] {
			left--
			right++
		}
		length := right - left - 1
		if length > bestLen {
			bestLen = length
			bestStart = left + 1
		}
	}
	for i := 0; i < n; i++ {
		expand(i, i)
		expand(i, i+1)
	}
	return s[bestStart : bestStart+bestLen]
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 二维 DP 和中心扩展都是 O(n^2) 时间，为什么面试官更爱看中心扩展？**

一方面中心扩展只花 `O(1)` 额外空间，省下了整张 `n * n` 的布尔矩阵内存。另一方面普通字符串里大部分中心扩一两步就会失配停下，实际跑起来比老老实实填满整张二维表快一大截。

**Q: 如果面试官追问能不能优化到线性时间 O(n)，该搬出什么算法？**

可以把马拉车算法（Manacher's Algorithm）提出来。它在字符之间插入统一分隔符把奇偶回文合二为一，再靠「当前最右回文边界」的镜像对称直接复用左边算好的回文半径，把时间严格压到 `O(n)`。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
