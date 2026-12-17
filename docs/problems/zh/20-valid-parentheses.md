# #20 有效的括号 (Valid Parentheses)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/20-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/20-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/valid-parentheses/](https://leetcode.cn/problems/valid-parentheses/)

有效的括号是栈（后进先出）最经典的入门题，遍历时把左括号压入栈，遇到右括号就跟栈顶配对并弹出，最后栈恰好清空才算合法，时间复杂度 O(n)，空间复杂度 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | stack | `O(n)` | `O(n)` |

## 题目核心要求

给你一段只包含小括号、中括号和大括号的字符串，请你判断里面的括号是不是成对出现且嵌套顺序完全正确，也就是后打开的左括号必须最先被同类型右括号关上。

## 计数器为什么会翻车

刚开始接触括号匹配，很多人第一反应是开三个计数器，分别记录小括号、中括号和大括号的左右数量差。

如果题目里只有一种括号，计数器确实能搞定。可一旦三种括号混着来，像 `"([)]"` 这种每种括号数量全对得上、但顺序互相穿插打架的字符串，立马就能把计数器骗过去。

## 用栈管好「后开先关」的规矩

想看懂括号嵌套，可以想象鱼皮在收拾一套大小不一的收纳盒。最晚打开盖子的那个小盒子，必须最先盖上盖子，不然外面的大盒子压根合不上。

计算机里天生就用来表达「后进先出（LIFO）」的数据结构，正是**栈**。

**栈顶永远站着「最近刚刚打开、眼下最着急等配对」的那个左括号。**

## 一趟扫描收工

写代码前可以先加一个小剪枝，如果字符串长度本身是奇数，肯定有括号落单，直接返回 `false` 省得白跑。

接着准备一张小映射表，记下每种右括号各自期待哪个左括号，然后从左到右逐个字符扫描。遇到左括号就压进栈里先等着，遇到右括号就立刻看一眼栈顶。

只要发现栈已经空了（凭空多出一个右括号），或者栈顶不是它期待的那个左括号（嵌套错位了），当场返回 `false` 就行。要是正好对上了，就把栈顶弹出消掉。

整条字符串扫完，别忘最后把一道关，只有栈里彻底空空如也才返回 `true`。万一栈里还剩着没关上的左括号（比如 `"(("`），同样得判失败。

## 手算推演示例

先看合法用例 `"{[()]}"`。一开始栈是空的，前三个字符 `'{'`、`'['`、`'('` 全是左括号，按顺序压栈后变成 `['{', '[', '(']`。

读到第 4 个字符 `')'`，查表发现它要找 `'('`，正好就是当前栈顶！弹出 `'('` 后，栈剩下 `['{', '[']`。

接着读到 `']'`，和栈顶 `'['` 配对并弹出，栈剩下 `['{']`。最后读到 `'}'`，和 `'{'` 配对弹出，栈彻底清空。扫描结束且栈为空，返回 `true`。

再看非法用例 `"([)]"`。前两个字符压栈后得到 `['(', '[']`，紧接着读到 `')'`，它满心期待栈顶是 `'('`，结果看到的却是 `'['`，类型直接撞车，立刻返回 `false`。

**复杂度分析**: `O(n)` / `O(n)` — 每个字符最多入栈 1 次、出栈 1 次，整趟扫描的时间复杂度严格是 O(n)。最坏情况（比如全是左括号）下所有字符都会留在栈里，空间复杂度也是 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def is_valid(s: str) -> bool:
    if len(s) % 2 == 1:
        return False
    pairs = {")": "(", "]": "[", "}": "{"}
    stack: list[str] = []

    for ch in s:
        if ch in pairs:
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
        else:
            stack.append(ch)
    return not stack
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function isValid(s) {
  if (s.length % 2 === 1) return false;
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];

  for (const ch of s) {
    if (ch in pairs) {
      if (stack.length === 0 || stack[stack.length - 1] !== pairs[ch]) {
        return false;
      }
      stack.pop();
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function isValid(s: string): boolean {
  if (s.length % 2 === 1) return false;
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: string[] = [];

  for (const ch of s) {
    if (ch in pairs) {
      if (stack.length === 0 || stack[stack.length - 1] !== pairs[ch]) {
        return false;
      }
      stack.pop();
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public boolean isValid(String s) {
        if (s.length() % 2 == 1) return false;
        Deque<Character> stack = new ArrayDeque<>();

        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch == '(') {
                stack.push(')');
            } else if (ch == '[') {
                stack.push(']');
            } else if (ch == '{') {
                stack.push('}');
            } else if (stack.isEmpty() || stack.pop() != ch) {
                return false;
            }
        }
        return stack.isEmpty();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stack>
#include <string>
using namespace std;

class Solution {
public:
    bool isValid(string s) {
        if (s.size() % 2 == 1) return false;
        stack<char> st;

        for (char ch : s) {
            if (ch == '(') {
                st.push(')');
            } else if (ch == '[') {
                st.push(']');
            } else if (ch == '{') {
                st.push('}');
            } else {
                if (st.empty() || st.top() != ch) return false;
                st.pop();
            }
        }
        return st.empty();
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func isValid(s string) bool {
	if len(s)%2 == 1 {
		return false
	}
	pairs := map[byte]byte{')': '(', ']': '[', '}': '{'}
	stack := make([]byte, 0, len(s)/2)

	for i := 0; i < len(s); i++ {
		ch := s[i]
		if expected, isClose := pairs[ch]; isClose {
			if len(stack) == 0 || stack[len(stack)-1] != expected {
				return false
			}
			stack = stack[:len(stack)-1]
		} else {
			stack = append(stack, ch)
		}
	}
	return len(stack) == 0
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 看到 Java 和 C++ 版本在遇左括号时直接把对应右括号压栈，跟哈希表比有啥好处？**

遇到左括号就提前把期待的右括号放进栈里，后面撞见右括号时直接对比两个字符相不相等就行，连建哈希表和查表的开销都省了。两种写法的时间空间复杂度完全一样，面试时挑自己最顺手、不容易写错的就行。

**Q: 如果题目里只有小括号一种字符，空间复杂度能压到 `O(1)` 吗？**

完全可以。只有一种括号就不会发生不同类型交叉打架，直接拿一个整型变量 `balance` 记当前未闭合的左括号个数就行，遇到 `(` 加 1、遇到 `)` 减 1，中途变负就立刻返回 `false`，走完判断 `balance == 0` 即可做到 `O(1)` 空间。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
