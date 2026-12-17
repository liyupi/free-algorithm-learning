# #394 字符串解码 (Decode String)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/394-decode-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/394-decode-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/decode-string/](https://leetcode.cn/problems/decode-string/)

字符串解码利用双栈（倍数栈与前缀字符串栈）保存外层上下文：遇左括号入栈暂存并清零当前状态，遇右括号弹栈拼接重复片段，以 O(outputLen) 时间与空间优雅化解多层嵌套。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | stack | `O(n + m)` | `O(n + m)` |

## 题目核心要求

给定一条按「数字[子串]」规则压缩编码的字符串，方括号内的子串需要重复前面正整数指定的次数，且括号之间允许任意多层嵌套。请你还原出解码后的完整字符串。

遇到带括号嵌套的展开问题，初学者常常想用正则替换或者循环从里往外反复寻找最内层的方括号再拼接新字符串。可是如果嵌套层数很深或者重复次数很大，反复扫描并重造整条长字符串会导致时间复杂度膨胀，代码里还充斥着棘手的下标维护。

更清晰也更贴近编译器词法分析思路的做法，是把每一对「[ ... ]」看成一次子作用域的进入与退出，用栈来保存外层的现场状态。我们在遍历字符串时只需要维护两个实时变量：currNum 用来累加正在读取的多位重复次数，currStr 用来拼接当前括号层级里已经解码出来的文字。同时准备两座栈 countStack 和 strStack，分别存放尚未结算的外层倍数与外层前缀。

遍历过程中每一个字符只可能落入四种清晰的情形。读到数字字符时，千万别忘了倍数可能是两位甚至三位数（比如 12[a]），所以我们要用 currNum = currNum * 10 + Number(ch) 持续累加。读到普通英文字母时，直接把它追加到 currStr 末尾。

真正的魔法发生在方括号处：每当遇到左括号 '['，说明我们即将钻进更深一层子串，我们立刻把外层攒好的 currNum 压入 countStack，把外层拼好的 currStr 压入 strStack，然后把 currNum 归零、currStr 置空，轻装进入内层。等到终于遇见匹配的右括号 ']' 时，说明内层已经全部解码完毕，我们从 countStack 弹出重复次数 k，从 strStack 弹出外层前缀 prevStr，然后把当前的 currStr 重复 k 遍接在 prevStr 后面，赋值给新的 currStr。整条输入遍历结束时，currStr 里装的就是最终解码结果。

## 手算推演示例

我们用嵌套用例 "2[x3[y]]" 来手算一遍状态流转。初始时 currStr = ""、currNum = 0，两座栈都为空。

读到 '2'，currNum 变为 2。接着遇到 '['，我们把倍数 2 压入 countStack（[2]），把空前缀 "" 压入 strStack（[""]），然后重置 currNum = 0、currStr = ""。读到 'x'，currStr 变为 "x"。读到 '3'，currNum 变为 3。

再次遇到 '['，我们把 3 压入 countStack（[2, 3]），把当前前缀 "x" 压入 strStack（["", "x"]），随即重置 currNum = 0、currStr = ""。读到 'y'，currStr 变为 "y"。

紧接着遇见第一个 ']'：我们弹出 k = 3 和 prevStr = "x"，把 "y" 重复 3 遍拼接在 "x" 后面，于是 currStr 变成 "xyyy"，两座栈回退到 [2] 和 [""]。随后遇见第二个 ']'：我们弹出 k = 2 和 prevStr = ""，把 "xyyy" 重复 2 遍拼接在 "" 后面，currStr 变成 "xyyyxyyy"。输入扫描结束，最终输出 "xyyyxyyy"。

**复杂度分析**: `O(n + m)` / `O(n + m)` — 设输入字符串长度为 n，最终解码生成的输出字符串长度为 m。每个输入字符只遍历一次，而每次拼接与重复操作产出的字符都会构成输出或其前缀，总时间与栈中暂存的字符总空间均为 O(n + m)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def decode_string(s: str) -> str:
    count_stack: list[int] = []
    str_stack: list[str] = []
    curr_str: list[str] = []
    curr_num = 0

    for ch in s:
        if ch.isdigit():
            curr_num = curr_num * 10 + int(ch)
        elif ch == "[":
            count_stack.append(curr_num)
            str_stack.append("".join(curr_str))
            curr_num = 0
            curr_str = []
        elif ch == "]":
            k = count_stack.pop()
            prev_str = str_stack.pop()
            curr_str = [prev_str + "".join(curr_str) * k]
        else:
            curr_str.append(ch)
    return "".join(curr_str)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function decodeString(s) {
  const countStack = [];
  const strStack = [];
  let currStr = "";
  let currNum = 0;

  for (const ch of s) {
    if (ch >= "0" && ch <= "9") {
      currNum = currNum * 10 + Number(ch);
    } else if (ch === "[") {
      countStack.push(currNum);
      strStack.push(currStr);
      currNum = 0;
      currStr = "";
    } else if (ch === "]") {
      const k = countStack.pop();
      const prevStr = strStack.pop();
      currStr = prevStr + currStr.repeat(k);
    } else {
      currStr += ch;
    }
  }
  return currStr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function decodeString(s: string): string {
  const countStack: number[] = [];
  const strStack: string[] = [];
  let currStr = "";
  let currNum = 0;

  for (const ch of s) {
    if (ch >= "0" && ch <= "9") {
      currNum = currNum * 10 + Number(ch);
    } else if (ch === "[") {
      countStack.push(currNum);
      strStack.push(currStr);
      currNum = 0;
      currStr = "";
    } else if (ch === "]") {
      const k = countStack.pop()!;
      const prevStr = strStack.pop()!;
      currStr = prevStr + currStr.repeat(k);
    } else {
      currStr += ch;
    }
  }
  return currStr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public String decodeString(String s) {
        Deque<Integer> countStack = new ArrayDeque<>();
        Deque<StringBuilder> strStack = new ArrayDeque<>();
        StringBuilder currStr = new StringBuilder();
        int currNum = 0;

        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (Character.isDigit(ch)) {
                currNum = currNum * 10 + (ch - '0');
            } else if (ch == '[') {
                countStack.push(currNum);
                strStack.push(currStr);
                currNum = 0;
                currStr = new StringBuilder();
            } else if (ch == ']') {
                int k = countStack.pop();
                StringBuilder prev = strStack.pop();
                for (int r = 0; r < k; r++) {
                    prev.append(currStr);
                }
                currStr = prev;
            } else {
                currStr.append(ch);
            }
        }
        return currStr.toString();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cctype>
#include <stack>
#include <string>
using namespace std;

class Solution {
public:
    string decodeString(string s) {
        stack<int> countStack;
        stack<string> strStack;
        string currStr;
        int currNum = 0;

        for (char ch : s) {
            if (isdigit(static_cast<unsigned char>(ch))) {
                currNum = currNum * 10 + (ch - '0');
            } else if (ch == '[') {
                countStack.push(currNum);
                strStack.push(currStr);
                currNum = 0;
                currStr.clear();
            } else if (ch == ']') {
                int k = countStack.top();
                countStack.pop();
                string prev = strStack.top();
                strStack.pop();
                prev.reserve(prev.size() + currStr.size() * k);
                for (int r = 0; r < k; ++r) {
                    prev += currStr;
                }
                currStr = move(prev);
            } else {
                currStr.push_back(ch);
            }
        }
        return currStr;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

import "strings"

func decodeString(s string) string {
	var countStack []int
	var strStack []string
	currStr := ""
	currNum := 0

	for i := 0; i < len(s); i++ {
		ch := s[i]
		if ch >= '0' && ch <= '9' {
			currNum = currNum*10 + int(ch-'0')
		} else if ch == '[' {
			countStack = append(countStack, currNum)
			strStack = append(strStack, currStr)
			currNum = 0
			currStr = ""
		} else if ch == ']' {
			k := countStack[len(countStack)-1]
			countStack = countStack[:len(countStack)-1]
			prev := strStack[len(strStack)-1]
			strStack = strStack[:len(strStack)-1]
			currStr = prev + strings.Repeat(currStr, k)
		} else {
			currStr += string(ch)
		}
	}
	return currStr
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 用递归下降解析器来写这道题，和双栈迭代写法有什么区别？**

两者的核心逻辑完全等价，递归只是借用了程序自带的调用栈来保存外层前缀与倍数。迭代双栈法的优势在于不会因为极端深层的嵌套括号触发调用栈溢出，而且每一步状态转移都显式可见，在面试白板上更容易向面试官清晰推演。

**Q: 为什么读到左括号 '[' 后必须把 currNum 和 currStr 立即清零重置？**

左括号标志着一个全新子串作用域的起点，外层的重复次数和外层前缀已经安全备份到了两座栈里。如果不清空 currNum，内层再遇到数字时就会错误拼接在外层倍数后面；如果不清空 currStr，内层结算重复 k 遍时就会把外层的前缀也一并重复放大。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
