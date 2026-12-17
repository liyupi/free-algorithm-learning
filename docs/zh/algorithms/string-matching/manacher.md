# Manacher 最长回文子串 (Manacher's Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Manacher 最长回文子串（Manacher's Algorithm）是插入 `#` 统一奇偶回文并利用已知对称中心复用半径，O(n) 线性时间解决最长回文子串。时间复杂度为 O(n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n)` | `O(n)` | `O(n)` |

## 一句话建立直觉

**Manacher 最长回文子串** 属于「字符串算法」核心板块。用最通俗的大白话来理解，插入 `#` 统一奇偶回文并利用已知对称中心复用半径，O(n) 线性时间解决最长回文子串。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **Manacher 最长回文子串**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「Manacher 最长回文子串、Manacher's Algorithm、manacher、马拉车」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **Manacher 最长回文子串** 来打破性能瓶颈。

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

插入 `#` 统一奇偶回文并利用已知对称中心复用半径，O(n) 线性时间解决最长回文子串。在字符串算法相关的刷题或工程研发中，当你遇到与 Manacher 最长回文子串、Manacher's Algorithm、manacher 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Manacher 最长回文子串 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Manacher 最长回文子串 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Manacher 最长回文子串 在真实后端或前端软件工程中有哪些应用？**

作为字符串算法中的基础构建模块，Manacher 最长回文子串 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Manacher 最长回文子串 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「字符串算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
