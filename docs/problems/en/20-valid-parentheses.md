# #20 Valid Parentheses (有效的括号)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/20-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/20-valid-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/valid-parentheses/](https://leetcode.com/problems/valid-parentheses/)

Valid Parentheses is the signature LIFO stack problem: push opening brackets onto a stack, match and pop whenever a closing bracket arrives, and verify the stack ends empty in O(n) time and O(n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | stack | `O(n)` | `O(n)` |

## Original Summary

Given a string made exclusively of round, square, and curly brackets, verify that every opening bracket is closed by the same type in proper last-opened-first-closed nesting order.

A tempting shortcut is keeping three counters—one per bracket type—incrementing on opens and decrementing on closes. Counters work when only one kind of bracket exists, yet they fail completely on interleaved strings like "([)]", where every type balances in count even though the nesting order is broken.

The exact abstraction for nested structures is a Last-In, First-Out (LIFO) stack. Whenever multiple scopes are open, the most recently opened bracket must be the very first one closed. The top of a stack naturally tracks that most recent unmatched opener at every instant.

We can start with a quick O(1) sanity check: any odd-length string can never pair completely, so we return false immediately. Next we store a tiny lookup table mapping each closing bracket to its matching opening bracket, and walk through the string from left to right.

Whenever we see an opening bracket, we push it onto the stack. Whenever we see a closing bracket, we check that the stack is non-empty and its top element equals the expected opener; if either condition fails, we immediately return false, otherwise we pop the matched pair. After finishing the string, one final check seals every edge case: return stack.length === 0 so leftover unclosed openers such as "((" are properly rejected.

## Fresh Dry-Run Example

First trace the valid string "{[()]}". Starting with an empty stack, the first three characters '{', '[', and '(' are openers and get pushed in order, leaving the stack as ['{', '[', '('].

Next comes ')': its required opener '(' matches the stack top, so we pop '(' to get ['{', '[']. Then ']' matches and pops '[', leaving ['{']. Finally '}' matches and pops '{', emptying the stack. Because the loop ends with an empty stack, we return true.

Contrast that with "([)]": pushing '(' and '[' produces ['(', '['], and when ')' arrives it expects '(' on top but finds '[' instead, returning false on the spot.

**Complexity**: `O(n)` / `O(n)` — Every character is pushed and popped at most once during the single linear pass, taking O(n) time. In the worst case—such as all opening brackets—the stack holds up to n characters, taking O(n) space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: In the Java and C++ code we push the expected closing bracket instead of using a map—why is that helpful?**

Pushing the expected closing bracket avoids allocating or querying a hash map altogether, reducing every closing check to a single character comparison. Both variants share the same O(n) complexity, so use whichever reads cleanest in your language.

**Q: If the string only contains round parentheses '(' and ')', can we reduce space to O(1)?**

Yes! With only one bracket type, mismatched interleaving cannot occur. A single integer balance—incremented on '(', decremented on ')', failing immediately if it dips below zero, and checked for zero at the end—solves it in O(1) space.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
