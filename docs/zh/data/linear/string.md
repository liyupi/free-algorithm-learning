# 字符串 (String)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

字符串（String）是字符序列结构：理解不可变字符串、StringBuilder 均摊 O(1) 拼接与 UTF-8 编码避坑。典型操作复杂度：访问 O(1)、查找 O(n)、插入 O(n)、删除 O(n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## 一句话建立直觉

**字符串** 属于「线性结构」核心板块。用最通俗的大白话来理解，字符序列结构：理解不可变字符串、StringBuilder 均摊 O(1) 拼接与 UTF-8 编码避坑。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **字符串**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(1)` | 按位置或键读取元素 |
| 查找（Search） | `O(n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「字符串、String、string、字符数组」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **字符串** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def reverse_chars(chars: list[str]) -> list[str]:
    l, r = 0, len(chars) - 1
    while l < r:
        chars[l], chars[r] = chars[r], chars[l]
        l += 1
        r -= 1
    return chars

def is_anagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    freq = [0] * 26
    for ch_s, ch_t in zip(s, t):
        freq[ord(ch_s) - 97] += 1
        freq[ord(ch_t) - 97] -= 1
    return all(c == 0 for c in freq)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 字符串高频操作：原地双指针反转 + 频次异位词判定
function reverseChars(chars) {
  let l = 0, r = chars.length - 1;
  while (l < r) {
    [chars[l], chars[r]] = [chars[r], chars[l]];
    l++; r--;
  }
  return chars;
}

function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const freq = new Int32Array(26);
  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - 97]++;
    freq[t.charCodeAt(i) - 97]--;
  }
  return freq.every((c) => c === 0);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function reverseChars(chars: string[]): string[] {
  let l = 0, r = chars.length - 1;
  while (l < r) {
    [chars[l], chars[r]] = [chars[r], chars[l]];
    l++; r--;
  }
  return chars;
}

export function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  const freq = new Int32Array(26);
  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - 97]++;
    freq[t.charCodeAt(i) - 97]--;
  }
  return freq.every((c) => c === 0);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class StringOps {
    public static void reverse(char[] s) {
        for (int l = 0, r = s.length - 1; l < r; l++, r--) {
            char tmp = s[l]; s[l] = s[r]; s[r] = tmp;
        }
    }
    public static boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] freq = new int[26];
        for (int i = 0; i < s.length(); i++) {
            freq[s.charAt(i) - 'a']++;
            freq[t.charAt(i) - 'a']--;
        }
        for (int c : freq) if (c != 0) return false;
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <array>
#include <utility>

void reverseString(std::string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) std::swap(s[l++], s[r--]);
}

bool isAnagram(const std::string& s, const std::string& t) {
    if (s.size() != t.size()) return false;
    std::array<int, 26> freq{};
    for (size_t i = 0; i < s.size(); ++i) {
        freq[s[i] - 'a']++;
        freq[t[i] - 'a']--;
    }
    for (int c : freq) if (c != 0) return false;
    return true;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package ds

func ReverseBytes(b []byte) []byte {
	for l, r := 0, len(b)-1; l < r; l, r = l+1, r-1 {
		b[l], b[r] = b[r], b[l]
	}
	return b
}

func IsAnagram(s, t string) bool {
	if len(s) != len(t) {
		return false
	}
	var freq [26]int
	for i := 0; i < len(s); i++ {
		freq[s[i]-'a']++
		freq[t[i]-'a']--
	}
	for _, c := range freq {
		if c != 0 {
			return false
		}
	}
	return true
}
```

</details>

## 配套 LeetCode 真题

- [#344 反转字符串](https://leetcode.cn/problems/reverse-string/) (Easy)
- [#242 有效的字母异位词](https://leetcode.cn/problems/valid-anagram/) (Easy)

## 常见问题 (FAQ)

**Q: 字符串 的时间和空间复杂度分别是多少？**

字符串 的核心时间复杂度为 O(1) / O(n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 字符串？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 字符串？**

字符序列结构：理解不可变字符串、StringBuilder 均摊 O(1) 拼接与 UTF-8 编码避坑。在线性结构相关的刷题或工程研发中，当你遇到与 字符串、String、string 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，字符串 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 字符串 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 字符串 在真实后端或前端软件工程中有哪些应用？**

作为线性结构中的基础构建模块，字符串 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 字符串 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「线性结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
