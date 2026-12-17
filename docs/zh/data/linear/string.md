# 字符串 (String)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

字符串（String），掌握字符序列存储方式、不可变字符串特性、StringBuilder 均摊 O(1) 拼接与 UTF-8 编码避坑。它的典型操作复杂度为访问 O(1)、查找 O(n)、插入 O(n)、删除 O(n)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## 拼接为什么这么慢

鱼皮之前帮新手排查过一段再普通不过的日志导出脚本。代码逻辑极其简单，就是在循环里跑 10 万次，每次把新的一行文字用 `s = s + line` 拼接到结果字符串后面。

结果一运行，程序竟然卡了十几秒才吭哧吭哧吐出结果，内存占用也蹭蹭往上涨。

明明只是在末尾追加文字，怎么会慢成这样？想要彻底避开这类隐蔽性能坑，必须把字符串在内存里的真实脾气摸清楚。

## 字符串的三个真相

第一个真相是，字符串本质上就是按顺序紧密排列的一串字符数组。正因为内存连续，按位置读取第 `i` 个字符只需要 $O(1)$，速度飞快。

第二个真相最容易被零基础忽略。在 Java、Python、JavaScript、Go 这些主流语言里，字符串生来就是**不可变（Immutable）**的！

你写下一句 `s = s + "a"`，以为程序是在原字符串末尾顺手添了一个字母。实际上因为旧字符串不能被修改，程序只能重新向内存申请一块更大的空间，把旧字符串里的每个字符老老实实复制过去，最后再写上 `"a"`，再把旧内存扔掉。

循环拼 `n` 次下来，复制的字符总数是 $1 + 2 + 3 + \dots + n$，时间复杂度不知不觉就炸成了 $O(n^2)$！

**想在循环里高效拼接，一定要用可变缓冲区（像 Java 的 `StringBuilder`、Go 的 `strings.Builder`，或者 Python 先把片段 `append` 进列表最后统一 `"".join()`），把单次追加拉回均摊 $O(1)$，整体复杂度降到 $O(n)$。**

第三个真相藏在编码里。很多初学者默认「1 个字符等于 1 个字节」，在纯英文字母里确实如此，可碰到中文和表情符号就全乱套了。现在互联网通用 UTF-8 变长编码，一个英文字母占 1 字节，一个常用汉字通常占 3 字节，一个 Emoji 表情甚至占 4 字节。如果按字节下标生硬截取中文字符串，把一个汉字的 3 个字节从中间劈开，屏幕立刻就会吐出乱码。

## 算一笔拼接账和字节账

拿拼接 `"a"`、`"b"`、`"c"`、`"d"` 四个字母来算笔账。

如果用不可变字符串直接 `+` 拼接，第 1 步写 1 个字符得到 `"a"`；第 2 步复制 `"a"` 再写 `"b"`，动了 2 个字符；第 3 步复制 `"ab"` 再写 `"c"`，动了 3 个字符；第 4 步复制 `"abc"` 再写 `"d"`，动了 4 个字符。区区 4 个字母，一共搬运了 `10` 次！如果换成 1 万次拼接，就要白白搬运大约 5000 万次字符。

换成动态扩容的 `StringBuilder` 就不一样了，底层是一块提前多留空位的数组，空间不够时直接把容量翻倍，平时追加只是往空槽里写 1 个字符，4 个字母几乎就是 4 次写入搞定。

再算一笔 UTF-8 字节账，看字符串 `"Hi鱼皮"`。数人眼看到的字符个数，一共是 `4` 个；可数它在 UTF-8 里的字节长度，`'H'` 占 1 字节、`'i'` 占 1 字节、`'鱼'` 占 3 字节、`'皮'` 占 3 字节，加起来足足 `8` 个字节！

## 高频场景与避坑

字符串几乎是面试和业务开发里出镜率最高的数据结构，搭配双指针、滑动窗口、哈希表就能解决一大片经典题目。

动手写代码时记住四个高频坑。

第一是切忌在循环里反复用 `+` 拼接不可变字符串，养成顺手用 `Builder` 或数组 `join` 的习惯。

第二是在 Java 里比较两个字符串内容是否相等，必须用 `.equals()`，写 `==` 比较的是内存地址，经常因为常量池缓存机制时灵时不灵，坑死人。

第三是在 Go、Rust、C++ 这类默认按字节处理字符串的语言里，遍历或切分中文时，要先转成字符序列（比如 Go 的 `[]rune` 或 Rust 的 `.chars()`），别直接拿字节下标硬截取。

第四是在 JavaScript 里，`length` 属性按 UTF-16 码元计数，遇到 Emoji 表情时 `"😀".length` 会返回 `2`，统计真实字符数或者反转含表情的字符串时，建议先用 `Array.from(str)` 拆分。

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

掌握字符序列存储方式、不可变字符串特性、StringBuilder 均摊 O(1) 拼接与 UTF-8 编码避坑。在线性结构相关的刷题或工程研发中，当你遇到与 字符串、String、string 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，字符串 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 字符串 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 字符串 在真实后端或前端软件工程中有哪些应用？**

作为线性结构中的基础构建模块，字符串 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 字符串 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「线性结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
