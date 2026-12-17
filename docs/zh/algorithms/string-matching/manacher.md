# Manacher 最长回文子串 (Manacher's Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Manacher 最长回文子串（Manacher's Algorithm），插入 # 统一奇偶回文并利用已知对称中心复用半径，O(n) 线性时间解决最长回文子串。它的典型时间复杂度为 O(n)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n)` | `O(n)` | `O(n)` |

## 中心扩展为什么慢

鱼皮在做一道字符串面试题，要找出一段文字里最长的「回文子串」，也就是正着读和倒着读完全一样的连续片段，比如 `"ababa"` 或 `"abba"`。

最容易想到的做法是「中心扩展法」，枚举每一个位置当对称中心，然后同时往左、往右一格一格撑开，直到两边字符不相等为止。

这招好写，不过遇到类似 `"aaaaaaaaaa"` 这种全是相同字符的文本就惨了，每个中心都要一直撑到边界，总计算量飙升到 $O(n^2)$。

而且回文还分奇数长度（比如 `"aba"`，中心在字母 `'b'` 上）和偶数长度（比如 `"abba"`，中心卡在两个 `'b'` 的缝隙里），写代码总得分类讨论两遍。

## 两招压到线性时间

Manacher 算法（国内大家爱叫它「马拉车算法」）用两招彻底解决了上面的烦恼。

第一招是「统一奇偶」。在原字符串的每个字符左右都塞进一个不会出现的分隔符 `#`，比如 `"abba"` 会变成 `"#a#b#b#a#"`，`"aba"` 会变成 `"#a#b#a#"`。

你会发现，不管原串是奇数还是偶数长度，改造完之后所有的回文子串都变成了奇数长度，而且在改造串里算出来的回文半径 `p[i]`（不含中心自己），数值上刚好就等于原串里的回文长度！

第二招才是核心灵魂，叫做「借用镜像半径」。

我们在从左到右扫描时，始终记着当前探索过的**最靠右的回文右边界 `R`**，以及这个回文对应的中心 `C`。

当你走到新位置 `i`，如果 `i` 还在 `R` 里面，说明 `i` 落在了以 `C` 为中心的大回文羽翼之下。

因为大回文左右完全对称，我们可以立刻找到 `i` 关于 `C` 的镜像点 `mirror = 2 * C - i`。

**镜像点 `mirror` 的回文半径之前早就已经算过了，直接抄过来当作起点就行，最多不能超过 `R - i`。**

只有超出 `R` 的未知地带，我们才需要继续往外比较字符。每次成功比较都会把 `R` 往右推一格，而 `R` 最多走 `n` 步，所以整套算法时间复杂度严格是 $O(n)$，空间复杂度也是 $O(n)$。

## 手算一遍镜像复用

假设原字符串是 `"ababa"`，插入 `#` 后变成长度为 `11` 的新串 `"#a#b#a#b#a#"`，下标从 `0` 到 `10`。

我们记录每个位置的回文半径 `p[i]`，以及最右边界 `R` 和对应中心 `C`。

走到 `i = 0`（`'#'`），半径 `p[0] = 0`，此时 `C = 0, R = 0`。

走到 `i = 1`（`'a'`），左右各一个 `'#'`，半径 `p[1] = 1`，更新 `C = 1, R = 2`。

走到 `i = 2`（`'#'`），没有超出范围的对称，半径 `p[2] = 0`。

走到 `i = 3`（`'b'`），向外撑开得到 `"#a#b#a#"`，半径 `p[3] = 3`，把最右边界一下子推到了 `R = 6`，中心 `C = 3`。

走到 `i = 4`（`'#'`），它在 `R = 6` 里面，镜像点是 `2 * 3 - 4 = 2`，抄来 `p[2] = 0`，向外扩展失败，`p[4] = 0`。

精彩的地方来了，走到 `i = 5`（`'a'`），它小于 `R = 6`，镜像点是 `2 * 3 - 5 = 1`。

我们直接抄来 `min(p[1], R - 5) = min(1, 1) = 1`，省掉了对下标 `4` 和 `6` 的重复比较！接着从半径 `1` 继续往右突破边界，一路匹配到两头，算出 `p[5] = 5`，把最右边界推到了终点 `R = 10`，中心更新为 `C = 5`。

后面走到 `i = 7`（`'b'`）时，镜像点是 `2 * 5 - 7 = 3`，直接抄来 `min(p[3], 10 - 7) = 3`，连一次多余的字符比较都不用做！

整张半径表里最大值是 `p[5] = 5`，对应原串起始下标是 `(5 - 5) / 2 = 0`，长度 `5`，也就是 `"ababa"`。

## 什么时候用与常见坑

面试里遇到最长回文子串（LC 5）或者统计回文子串总个数（LC 647，把每个位置 `(p[i] + 1) / 2` 累加起来就是答案），如果数据规模拉到 10 万以上，普通中心扩展会超时，Manacher 就是标准解法。

写代码时有三个细节别大意。

第一，抄镜像半径时必须取 `min(p[mirror], R - i)`。一旦镜像点的回文已经冲出了大回文的左边界，右边超出 `R` 的部分情况未知，绝不能直接照搬。

第二，可以在改造串最开头加个 `^`、最末尾加个 `$` 当哨兵，这样向外扩展循环里连数组越界判断都能省掉。

第三，算完最大半径 `maxLen` 和中心 `center` 后，还原原串起点时要留意是否加了开头哨兵。如果只加了 `#`，起点就是 `(center - maxLen) / 2`；如果前面多塞了一个 `^`，记得先把 `center` 减 `1` 再计算。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def longest_palindrome_manacher(s: str) -> str:
    if not s:
        return ""
    t = "^#" + "#".join(s) + "#$"
    p = [0] * len(t)
    center = right = best_c = best_len = 0
    for i in range(1, len(t) - 1):
        if i < right:
            p[i] = min(right - i, p[2 * center - i])
        while t[i + 1 + p[i]] == t[i - 1 - p[i]]:
            p[i] += 1
        if i + p[i] > right:
            center, right = i, i + p[i]
        if p[i] > best_len:
            best_len, best_c = p[i], i
    start = (best_c - best_len) // 2
    return s[start:start + best_len]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function longestPalindromeManacher(s) {
  if (!s) return "";
  // 插入 '#' 统一奇偶回文，首尾加哨兵 '^' 和 '$'
  const t = "^#" + s.split("").join("#") + "#$";
  const p = Array(t.length).fill(0);
  let center = 0, right = 0, bestCenter = 0, bestLen = 0;

  for (let i = 1; i < t.length - 1; i++) {
    const mirror = 2 * center - i;
    if (i < right) p[i] = Math.min(right - i, p[mirror]);
    while (t[i + 1 + p[i]] === t[i - 1 - p[i]]) p[i]++;
    if (i + p[i] > right) { center = i; right = i + p[i]; }
    if (p[i] > bestLen) { bestLen = p[i]; bestCenter = i; }
  }
  const start = (bestCenter - bestLen) >> 1;
  return s.slice(start, start + bestLen);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function longestPalindromeManacher(s: string): string {
  if (!s) return "";
  const t = "^#" + s.split("").join("#") + "#$";
  const p = Array<number>(t.length).fill(0);
  let c = 0, r = 0, bestC = 0, bestLen = 0;
  for (let i = 1; i < t.length - 1; i++) {
    if (i < r) p[i] = Math.min(r - i, p[2 * c - i]);
    while (t[i + 1 + p[i]] === t[i - 1 - p[i]]) p[i]++;
    if (i + p[i] > r) { c = i; r = i + p[i]; }
    if (p[i] > bestLen) { bestLen = p[i]; bestC = i; }
  }
  const start = (bestC - bestLen) >> 1;
  return s.slice(start, start + bestLen);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class Manacher {
    public static String longestPalindrome(String s) {
        if (s.isEmpty()) return "";
        StringBuilder sb = new StringBuilder("^#");
        for (char ch : s.toCharArray()) sb.append(ch).append('#');
        sb.append('$');
        String t = sb.toString();
        int[] p = new int[t.length()];
        int c = 0, r = 0, bestC = 0, bestLen = 0;
        for (int i = 1; i < t.length() - 1; i++) {
            if (i < r) p[i] = Math.min(r - i, p[2 * c - i]);
            while (t.charAt(i + 1 + p[i]) == t.charAt(i - 1 - p[i])) p[i]++;
            if (i + p[i] > r) { c = i; r = i + p[i]; }
            if (p[i] > bestLen) { bestLen = p[i]; bestC = i; }
        }
        int start = (bestC - bestLen) / 2;
        return s.substring(start, start + bestLen);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>
#include <algorithm>

std::string longestPalindromeManacher(const std::string& s) {
    if (s.empty()) return "";
    std::string t = "^#";
    for (char ch : s) { t.push_back(ch); t.push_back('#'); }
    t.push_back('$');
    std::vector<int> p(t.size(), 0);
    int c = 0, r = 0, bestC = 0, bestLen = 0;
    for (int i = 1; i < (int)t.size() - 1; ++i) {
        if (i < r) p[i] = std::min(r - i, p[2 * c - i]);
        while (t[i + 1 + p[i]] == t[i - 1 - p[i]]) ++p[i];
        if (i + p[i] > r) { c = i; r = i + p[i]; }
        if (p[i] > bestLen) { bestLen = p[i]; bestC = i; }
    }
    return s.substr((bestC - bestLen) / 2, bestLen);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package stralgo

import "strings"

func LongestPalindromeManacher(s string) string {
	if len(s) == 0 {
		return ""
	}
	var b strings.Builder
	b.WriteString("^#")
	for i := 0; i < len(s); i++ {
		b.WriteByte(s[i])
		b.WriteByte('#')
	}
	b.WriteByte('$')
	t := b.String()
	p := make([]int, len(t))
	c, r, bestC, bestLen := 0, 0, 0, 0
	for i := 1; i < len(t)-1; i++ {
		if i < r {
			m := 2*c - i
			if r-i < p[m] {
				p[i] = r - i
			} else {
				p[i] = p[m]
			}
		}
		for t[i+1+p[i]] == t[i-1-p[i]] {
			p[i]++
		}
		if i+p[i] > r {
			c, r = i, i+p[i]
		}
		if p[i] > bestLen {
			bestLen, bestC = p[i], i
		}
	}
	start := (bestC - bestLen) / 2
	return s[start : start+bestLen]
}
```

</details>

## 配套 LeetCode 真题

- [#5 最长回文子串](https://leetcode.cn/problems/longest-palindromic-substring/) (Medium)
- [#647 回文子串](https://leetcode.cn/problems/palindromic-substrings/) (Medium)

## 常见问题 (FAQ)

**Q: Manacher 最长回文子串 的时间和空间复杂度分别是多少？**

Manacher 最长回文子串 的核心时间复杂度为 O(n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Manacher 最长回文子串？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Manacher 最长回文子串？**

插入 # 统一奇偶回文并利用已知对称中心复用半径，O(n) 线性时间解决最长回文子串。在字符串算法相关的刷题或工程研发中，当你遇到与 Manacher 最长回文子串、Manacher's Algorithm、manacher 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Manacher 最长回文子串 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Manacher 最长回文子串 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Manacher 最长回文子串 在真实后端或前端软件工程中有哪些应用？**

作为字符串算法中的基础构建模块，Manacher 最长回文子串 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Manacher 最长回文子串 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「字符串算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
