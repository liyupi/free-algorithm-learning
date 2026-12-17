# #394 字符串解码 (Decode String)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/394-decode-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/394-decode-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/decode-string/](https://leetcode.cn/problems/decode-string/)

字符串解码用倍数栈和前缀栈一起备份外层进度，遇到左括号就入栈暂存并清零当前状态，遇到右括号就弹栈把内层重复拼接回去，在 O(n + m) 时间和空间内轻松解开多层套娃。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | stack | `O(n + m)` | `O(n + m)` |

## 题目核心要求

给你一段按「数字[子串]」格式压缩过的编码字符串，括号里的子串要重复前面正整数指定的次数，并且括号里还能继续套括号。请你把它彻底展开，还原成完整的明文字符串。

## 别急着从里往外硬抠括号

鱼皮收到一份偷懒写的缩写清单 `"2[x3[y]]"`，意思是把 `y` 抄 3 遍接在 `x` 后面，再把整段抄 2 遍。

碰到这种括号套括号的题目，新手往往想用正则反复替换，或者一轮轮找最里面的方括号硬切拼接。要是嵌套套了十几层、重复次数还很大，每次重新扫整条长串就会越跑越慢，下标也特别容易算错。

## 用两座栈暂存外层草稿

换个思路立马通透，每碰见一对 `[ ... ]`，就当成走进了一个新的房间干活，出门前把外屋做到一半的活先用夹子夹好。

我们在遍历字符串时只维护两个随身变量，`currNum` 用来拼接正在读的多位倍数，`currStr` 用来记录当前这一层已经攒出来的文字。

旁边再备两座栈 `countStack` 和 `strStack`，专门存还没算完的外层倍数和外层前缀。

## 四个分支，逻辑干脆利落

从左到右扫描时，每个字符只会落进四种情况，清清楚楚。

读到数字字符，千万别以为倍数只有一位数（比如 `12[a]`），要用 `currNum = currNum * 10 + Number(ch)` 累加。读到普通字母，直接拼到 `currStr` 尾巴上就行。

遇到左括号 `'['`，说明要钻进更深一层了。我们立马把外层攒好的 `currNum` 压进 `countStack`，把 `currStr` 压进 `strStack`，然后顺手把 `currNum` 归零、`currStr` 置空，轻装去算里层。

**等到撞见右括号 `']'`，里层就算完了，弹出倍数 `k` 和外层前缀 `prevStr`，把 `currStr` 重复 `k` 遍拼在 `prevStr` 后面就无缝合龙！**

整条字符串走完时，`currStr` 里装的正好就是最终展开的完整结果。

## 手算推演示例

拿套娃用例 `"2[x3[y]]"` 亲手推一遍状态流转。开头 `currStr = ""`、`currNum = 0`，两座栈全空。

读到 `'2'`，`currNum` 变成 `2`。紧接着遇到 `'['`，把 `2` 压进 `countStack`（`[2]`），把空前缀 `""` 压进 `strStack`（`[""]`），然后立马把 `currNum` 和 `currStr` 清零置空。

接着读到 `'x'`，`currStr` 变成 `"x"`；读到 `'3'`，`currNum` 变成 `3`。

再次撞见 `'['`，把 `3` 压进 `countStack`（`[2, 3]`），把外层草稿 `"x"` 压进 `strStack`（`["", "x"]`），再次清零置空。接着读到 `'y'`，`currStr` 变成 `"y"`。

遇到第 1 个 `']'` 时开始结算，弹出 `k = 3` 和 `prevStr = "x"`，把 `"y"` 重复 3 遍接在 `"x"` 后面，`currStr` 变成 `"xyyy"`，两座栈退回 `[2]` 和 `[""]`。

紧接着遇到第 2 个 `']'`，弹出 `k = 2` 和 `prevStr = ""`，把 `"xyyy"` 重复 2 遍拼上空前缀，`currStr` 变成 `"xyyyxyyy"`。扫描结束，直接返回结果！

**复杂度分析**: `O(n + m)` / `O(n + m)` — 设输入字符串长度是 n，解码出来的最终字符串长度是 m。每个输入字符只扫描 1 次，每次拼接和重复产出的字符都会构成输出或者中间前缀，总时间和栈里暂存的总空间都是 O(n + m)。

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

**Q: 用递归来解这道题，和双栈迭代写法有什么区别？**

两者的核心逻辑一模一样，递归无非是借用程序自带的调用栈帮你记外层前缀和倍数。双栈迭代的好处是不怕超深嵌套把调用栈撑爆，而且每一步状态变化清清楚楚，面试白板推演时更不容易晕。

**Q: 为什么一遇到左括号 `[` 就必须马上把 `currNum` 和 `currStr` 清零？**

左括号代表即将开启一个全新的内层区域，外层的倍数和前缀刚才已经安全存进两座栈里了。不清空 `currNum` 的话，里层再读到数字就会粘在外层倍数后面；不清空 `currStr` 的话，里层结算重复 `k` 遍时就会把外层前缀也一起多抄几遍。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
