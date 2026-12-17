# #5 最长回文子串 (Longest Palindromic Substring)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/longest-palindromic-substring/](https://leetcode.cn/problems/longest-palindromic-substring/)

最长回文子串可用中心扩展法高效求解：依次枚举每个单字符与相邻缝隙共 2n - 1 个对称中心，向左右双指针同步扩张并记录最长区间起止点，避免中间子串拷贝，时间复杂度 O(n^2)，空间复杂度 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | multi-dp | `O(n^2)` | `O(1)` |

## 题目核心要求

给定一个字符串 s，请你找出其中正着读和反着读完全一样的最长连续子串并返回；如果有多个长度相同的答案，返回任意一个即可。例如在字符串 "xabcbay" 中，最长的回文子串是 "abcba"。

暴力法会枚举所有起止下标对 $(i, j)$，再花 $O(n)$ 时间逐字符比对这段子串是否对称，总时间复杂度高达 $O(n^3)$。为了消除重复检查，我们可以先观察回文串最核心的递推结构：只要两端字符 $s[i]$ 和 $s[j]$ 相等，并且去掉两端后中间的子串 $s[i + 1 \dots j - 1]$ 也是回文，那么整段 $s[i \dots j]$ 就一定是回文。

按照这条规律，一种经典做法是二维区间动态规划，维护 $dp[i][j]$ 记录子串 $s[i \dots j]$ 是否回文，把时间压到了 $O(n^2)$，但同时也吃掉了 $O(n^2)$ 的二维表格内存。其实，只要我们把上面那条「由内向外成长」的递推关系反过来用，就能直接省掉整张二维表格，这就是面试中最受青睐的中心扩展法。

每一个回文串都必然围绕着某一个对称中心向左右同步扩张。唯一需要留神的小细节是回文串有奇数长度和偶数长度两种形态：像 `"abcba"` 这样长度为奇数的回文，中心落在单个字符 `'c'` 上，左右指针从 $(i, i)$ 同时出发；而像 `"abba"` 这样长度为偶数的回文，中心落在相邻两个字符 `'b'` 与 `'b'` 之间的缝隙里，左右指针需要从 $(i, i + 1)$ 出发。

于是我们只需要遍历字符串中的每一个下标 $i$，分别以 $(i, i)$ 和 $(i, i + 1)$ 为起点执行两次向外扩展：只要左右指针都没有越界且指向的字符相等，就继续让左指针减 1、右指针加 1。当循环停下时，`left` 和 `right` 刚好停在越界或失配的第一对位置上，所以刚刚那段合法回文串的真实起始下标是 `left + 1`，真实长度是 `right - left - 1`。整个过程中我们只用两个整数 `bestStart` 和 `bestLen` 记录最长区间，全部遍历完之后只做一次截取，既保证了 $O(n^2)$ 时间，又把额外空间牢牢锁死在 $O(1)$。

## 手算推演示例

我们先看奇数回文例子 `s = "xabcbay"`（长度 7）。当中心遍历到 `i = 0 ('x')`、`i = 1 ('a')` 和 `i = 2 ('b')` 时，奇数扩展都只能在原地停住（长度 1），偶数扩展立即失配（长度 0），此时最优区间保持长度为 1。

当中心推进到 `i = 3 ('c')` 执行奇数扩展 `(3, 3)` 时，`s[3] == s[3]` 成立，向外迈一步看 `(2, 4)`，正好都是 `'b'`；继续向外看 `(1, 5)`，正好都是 `'a'`；再向外看 `(0, 6)`，`'x' != 'y'` 停止循环。此时算出起始下标 `0 + 1 = 1`、长度 `6 - 0 - 1 = 5`，刷新 `bestStart = 1, bestLen = 5`。后续中心扩展出的长度均不超过 1，最终截取 `s[1..6)` 得到 `"abcba"`。

再快速检验一下偶数回文例子 `s = "cabbad"`：当中心走到 `i = 2 ('b')` 并触发偶数扩展 `(2, 3)` 时，`s[2] == s[3] == 'b'` 成立，继续扩展到 `(1, 4)` 匹配上 `'a' == 'a'`，最后在 `(0, 5)` 处 `'c' != 'd'` 停下，算出起始下标 1、长度 4，准确提取出 `"abba"`。

**复杂度分析**: `O(n^2)` / `O(1)` — 字符串共有 2n - 1 个奇数与偶数对称中心，每个中心向两侧最多扩展 O(n) 步，因此最坏时间复杂度为 O(n^2)；全程只用常数个指针和长度变量，不构建二维 DP 表，因此额外空间复杂度为 O(1)。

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

**Q: 二维动态规划和中心扩展法都在 O(n^2) 时间级别，为什么面试中更推荐写中心扩展法？**

一方面中心扩展法只需要 O(1) 额外空间，避免了开辟 n * n 二维布尔矩阵的内存开销；另一方面普通随机字符串中绝大多数中心扩展一两步就会立刻失配退出，实际运行常数远远快于把整张二维表全部填满的动态规划。

**Q: 如果面试官追问能不能把时间复杂度优化到 O(n)，应该提什么算法？**

可以提到马拉车算法（Manacher's Algorithm）。它通过在字符间插入统一分隔符把奇偶回文合二为一，并借助「当前最右回文边界」的镜像对称性直接复用左侧已经算好的回文半径，从而将整体时间复杂度严格降到线性 O(n)。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
