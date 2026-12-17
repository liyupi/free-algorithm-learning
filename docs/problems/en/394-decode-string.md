# #394 Decode String (字符串解码)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/394-decode-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/394-decode-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/decode-string/](https://leetcode.com/problems/decode-string/)

Decode String uses two stacks—one for repeat counts and one for outer prefixes—saving state on '[' and expanding k copies on ']', resolving arbitrary nesting in O(outputLen) time and space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | stack | `O(n + m)` | `O(n + m)` |

## Original Summary

Given an encoded string following the pattern k[encoded_string], where the substring inside brackets repeats k times and brackets may be arbitrarily nested, return the fully decoded string.

Repeatedly scanning for the innermost bracket pair and rebuilding the entire string on every expansion works on tiny inputs, yet becomes slow and fiddly when nesting runs deep. Viewing brackets the way a parser views nested scopes makes the problem far simpler.

As we walk left to right, we track two active registers: currNum accumulates the multi-digit multiplier currently being read, and currStr holds the decoded text built inside the active bracket level. Alongside them, we keep two stacks—countStack and strStack—to freeze outer context whenever we descend into a nested bracket.

Each character falls into one of four clean cases. A digit extends the multiplier via currNum = currNum * 10 + digit so multi-digit numbers like 12[a] parse accurately. A plain letter appends directly onto currStr.

When we hit '[', we save currNum onto countStack and currStr onto strStack, then reset currNum = 0 and currStr = "" to begin a fresh inner scope. When we hit ']', the inner string currStr is complete: we pop k from countStack and prevStr from strStack, then set currStr = prevStr + currStr.repeat(k). By the time the loop reaches the end of the input, currStr contains the fully decoded output.

## Fresh Dry-Run Example

Let us trace "2[x3[y]]". Initially currStr = "", currNum = 0, and both stacks are empty.

Reading '2' sets currNum = 2. Seeing '[' pushes 2 onto countStack ([2]) and "" onto strStack ([""]), resetting currNum = 0 and currStr = "". Reading 'x' sets currStr = "x", and reading '3' sets currNum = 3.

Seeing the second '[' pushes 3 onto countStack ([2, 3]) and "x" onto strStack (["", "x"]), resetting both registers again. Reading 'y' sets currStr = "y".

The first ']' pops k = 3 and prevStr = "x", computing currStr = "x" + "yyy" = "xyyy". The second ']' pops k = 2 and prevStr = "", computing currStr = "" + "xyyyxyyy" = "xyyyxyyy". The loop finishes and returns "xyyyxyyy".

**Complexity**: `O(n + m)` / `O(n + m)` — Let n be the encoded string length and m be the decoded output length. Scanning the input takes O(n) and constructing the repeated segments takes O(m), giving O(n + m) total time and O(n + m) space across the stacks and output buffer.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: How does a recursive descent parser compare with the iterative two-stack approach?**

Both implement the exact same grammar; recursion simply relies on the language call stack instead of explicit arrays. The iterative dual-stack approach avoids call-stack overflow on deeply nested inputs and keeps every state transition transparent during whiteboard walkthroughs.

**Q: Why must we reset both currNum and currStr immediately upon reading '['?**

The opening bracket starts an independent inner scope after backing up the outer state onto the stacks. Failing to reset currNum corrupts any nested multiplier, and failing to clear currStr would mistakenly repeat the outer prefix k times as well.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
