# #20 有效的括号 (Valid Parentheses)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/20-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/20-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/valid-parentheses/](https://leetcode.cn/problems/valid-parentheses/)

有效的括号是栈（LIFO）最经典的入门应用：遍历字符串时将左括号压入栈，遇到右括号即与栈顶配对并弹出，最终栈空则合法，时间复杂度 O(n)，空间复杂度 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | stack | `O(n)` | `O(n)` |

## 题目核心要求

给定一段只包含圆括号、方括号和花括号的字符串，请你检查所有括号是否成对出现并且嵌套顺序完全合规，即后打开的左括号必须先被对应类型的右括号闭合。

刚开始接触括号匹配时，不少人会试着用三个计数器分别统计圆括号、方括号和花括号的左右差值。如果字符串里只有一种括号，计数器确实够用；可一旦三种括号混在一起，像 "([)]" 这样虽然各类括号数量都对得上，但嵌套顺序却互相打架的非法字符串，就会轻易骗过计数器。

真正能描述「嵌套」结构的数据结构是后进先出（LIFO）的栈。你想一想写代码时的真实感受：越晚打开的那一层括号，就越应该在最里面被最先闭合。栈顶元素永远记录着「最近刚刚打开、此刻最迫切等待闭合」的那一个左括号，这与括号嵌套的规则严丝合缝。

具体执行起来非常流畅。我们可以先加一个常数级小剪枝：如果字符串总长度为奇数，那么无论怎么配对都必然落单，直接返回 false 即可。随后我们准备一张映射表记录每种右括号对应的左括号，并从左到右逐字符遍历字符串。

每当读到左括号时，我们就把它压入栈中等待将来的配对；每当读到右括号时，我们立刻检查栈是否为空以及栈顶元素是否正好等于它期待的左括号。只要栈已经空了（说明多出了无主的右括号），或者栈顶类型不匹配（说明发生了交错嵌套），算法就能立刻判定失败并返回 false。遍历完整个字符串之后，别忘了做最后一道把关：只有当栈完全清空时才返回 true，如果栈里还残存着未闭合的左括号，同样必须返回 false。

## 手算推演示例

我们先跟踪合法用例 "{[()]}"。一开始栈为空。遍历前三个字符 '{'、'[' 和 '(' 时，它们全是左括号，依次入栈后栈内自底向上为 ['{', '[', '(']。

读到第四个字符 ')' 时，它在映射表中对应的左括号是 '('，正好与当前栈顶相同，于是弹出 '('，栈变为 ['{', '[']。接着读到 ']'，与栈顶 '[' 完美配对并弹出，栈剩下 ['{']。最后读到 '}'，与栈顶 '{' 匹配并弹出，栈彻底清空。循环结束且栈为空，返回 true。

再对照非法用例 "([)]"：读完 '(' 和 '[' 后栈为 ['(', '[']，接着读到 ')'，映射表要求栈顶必须是 '('，但当前栈顶却是 '['，类型发生冲突，程序当场返回 false，不会再浪费多余的遍历。

**复杂度分析**: `O(n)` / `O(n)` — 每个字符最多入栈一次、出栈一次，整趟扫描的时间复杂度严格为 O(n)。最坏情况下（例如全为左括号的字符串），所有字符都会留在栈里，因此空间复杂度为 O(n)。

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

**Q: 看到 Java 和 C++ 版本在遇到左括号时直接把对应的右括号压栈，这种写法和用哈希表映射相比有什么优势？**

遇到左括号就预先把期待匹配的右括号压栈，在遇到右括号时只需做一次直接字符相等比较即可，完全省去了哈希表构建与查询的常数开销。两种写法的时间和空间复杂度完全等价，面试中挑自己最不容易写错的那一种即可。

**Q: 如果题目中只包含圆括号一种字符，能不能把空间复杂度降到 O(1)？**

可以的。只有一种括号时不会发生跨类型交错嵌套，我们只需要用一个整型变量 balance 记录当前尚未闭合的左括号个数：遇到 '(' 加一，遇到 ')' 减一，只要中途 balance 变成负数就立刻返回 false，结束时判断 balance == 0 即可做到 O(1) 空间。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
