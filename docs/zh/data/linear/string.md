# 字符串 (String)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

字符串（String）是字符序列结构：理解不可变字符串、StringBuilder 均摊 O(1) 拼接与 UTF-8 编码避坑。典型操作复杂度：访问 O(1)、查找 O(n)、插入 O(n)、删除 O(n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## 一句话建立直觉

**字符串**属于「线性结构」核心板块。用最通俗的话来说：字符序列结构：理解不可变字符串、StringBuilder 均摊 O(1) 拼接与 UTF-8 编码避坑。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **字符串** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(1)` | 按位置或键读取元素 |
| 查找（Search） | `O(n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「字符串、String、string、字符数组」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **字符串** 能否把瓶颈降维打击。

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

字符串 的核心时间复杂度为 O(1) / O(n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 字符串？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 字符串？**

字符序列结构：理解不可变字符串、StringBuilder 均摊 O(1) 拼接与 UTF-8 编码避坑。 遇到 字符串、String、string 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 字符串 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
