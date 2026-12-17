# #22 括号生成 (Generate Parentheses)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/22-generate-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/22-generate-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/generate-parentheses/](https://leetcode.cn/problems/generate-parentheses/)

括号生成通过约束剪枝回溯维护已用左括号数 open 与右括号数 close：仅在 open < n 时加左括号、仅在 close < open 时加右括号，直接生成全部第 n 个卡特兰数个合法括号串。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(4^n / sqrt(n))` | `O(n)` |

## 题目核心要求

给你一个正整数 n，代表你手头有 n 对圆括号，请你生成并返回所有能够正确配对、合法闭合的长度为 2n 的括号字符串。

最笨的办法当然是先盲目枚举长度为 2n 的全部 $2^{2n}$ 种括号排列，再用栈把每一个字符串挨个检验是否合法。可你想一想，像 `")))))(" ` 或者 `"())(" ` 这种一开头就已经彻底没救的字符串，居然还要傻傻地拼到最后再丢弃，浪费的算力实在太可惜了。

如果我们把「括号合法性检验」直接前移到每一步放括号的瞬间，就能让决策树从头到尾只长出合法的枝丫！一个括号字符串在任意前缀位置上保持合法，只需要同时盯紧两条极简的黄金约束：

第一条约束针对左括号：只要当前已经放进去的左括号数量 `open` 严格小于 `n`，我们就可以放心追加一个左括号 `'('`。第二条约束针对右括号：我们绝不能让右括号的数量反超左括号，也就是说，只有当已放入的右括号数量 `close` 严格小于 `open` 时，才允许追加一个右括号 `')'`。

把这两条守卫条件写进回溯函数里，奇妙的事情就发生了。只要我们在每次决策时严格遵守这两个条件，路径上永远不可能出现悬空无法匹配的右括号，也永远不会用超左括号配额。当字符缓冲区的长度达到 `2 * n` 时，`open` 和 `close` 必然恰好双双等于 `n`，每一条走到终点的路径百分之百都是合法且互不重复的括号组合，连额外的栈验证都彻底省掉了！

## 手算推演示例

我们来跟踪 n = 2 的完整生成过程（目标长度是 4）。

起始状态是 path = []，open = 0，close = 0。此时 close 不小于 open，不能放右括号，只能满足 open < 2 放入 '('，进入状态 "(" (open=1, close=0)。

在 "(" 处两条守卫条件同时成立，决策树在此一分为二！先走第一条分支放入 '('，变成 "((" (open=2, close=0)。现在 open 已经满额不能再放左括号，只能连续两次满足 close < open 放入 ')'：经过 "(()" (2, 1) 到达 "(())" (2, 2)，长度达到 4，记入第一个合法解 "(())"！

回溯回到 "(" (open=1, close=0)，改走第二条分支放入 ')'，变成 "()" (open=1, close=1)。此时 close 追平了 open，不能再放右括号（从而自动避开了非法的 "())"），只能放入 '(' 得到 "()(" (2, 1)，接着最后一步只能放入 ')' 得到 "()()" (2, 2)，记入第二个合法解 "()()"！整棵搜索树没有多走一步冤枉路，干净利落地返回 ["(())", "()()"]。

**复杂度分析**: `O(4^n / sqrt(n))` / `O(n)` — n 对合法括号的方案总数恰好是组合数学里的第 n 个卡特兰数 C_n ≈ 4^n / (n * sqrt(n))。每次在叶子节点把长度为 2n 的路径转成字符串耗时 O(n)，两者相乘得到时间复杂度 O(4^n / sqrt(n))。不计结果列表，递归栈深度和字符缓冲区的最大长度都是 2n，即 O(n) 辅助空间。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def generate_parenthesis(n: int) -> list[str]:
    result: list[str] = []
    path: list[str] = []

    def backtrack(open_cnt: int, close_cnt: int) -> None:
        if len(path) == 2 * n:
            result.append("".join(path))
            return
        if open_cnt < n:
            path.append("(")
            backtrack(open_cnt + 1, close_cnt)
            path.pop()
        if close_cnt < open_cnt:
            path.append(")")
            backtrack(open_cnt, close_cnt + 1)
            path.pop()

    backtrack(0, 0)
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function generateParenthesis(n) {
  const result = [];
  const path = [];

  function backtrack(open, close) {
    if (path.length === 2 * n) {
      result.push(path.join(""));
      return;
    }
    if (open < n) {
      path.push("(");
      backtrack(open + 1, close);
      path.pop();
    }
    if (close < open) {
      path.push(")");
      backtrack(open, close + 1);
      path.pop();
    }
  }

  backtrack(0, 0);
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function generateParenthesis(n: number): string[] {
  const result: string[] = [];
  const path: string[] = [];

  function backtrack(open: number, close: number): void {
    if (path.length === 2 * n) {
      result.push(path.join(""));
      return;
    }
    if (open < n) {
      path.push("(");
      backtrack(open + 1, close);
      path.pop();
    }
    if (close < open) {
      path.push(")");
      backtrack(open, close + 1);
      path.pop();
    }
  }

  backtrack(0, 0);
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<String> generateParenthesis(int n) {
        List<String> result = new ArrayList<>();
        StringBuilder path = new StringBuilder(2 * n);
        backtrack(n, 0, 0, path, result);
        return result;
    }

    private void backtrack(
        int n,
        int open,
        int close,
        StringBuilder path,
        List<String> result
    ) {
        if (path.length() == 2 * n) {
            result.add(path.toString());
            return;
        }
        if (open < n) {
            path.append('(');
            backtrack(n, open + 1, close, path, result);
            path.deleteCharAt(path.length() - 1);
        }
        if (close < open) {
            path.append(')');
            backtrack(n, open, close + 1, path, result);
            path.deleteCharAt(path.length() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    vector<string> generateParenthesis(int n) {
        vector<string> result;
        string path;
        path.reserve(static_cast<size_t>(2 * n));
        backtrack(n, 0, 0, path, result);
        return result;
    }

private:
    void backtrack(int n, int open, int close,
                   string& path, vector<string>& result) {
        if (static_cast<int>(path.size()) == 2 * n) {
            result.push_back(path);
            return;
        }
        if (open < n) {
            path.push_back('(');
            backtrack(n, open + 1, close, path, result);
            path.pop_back();
        }
        if (close < open) {
            path.push_back(')');
            backtrack(n, open, close + 1, path, result);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func generateParenthesis(n int) []string {
	result := []string{}
	path := make([]byte, 0, 2*n)

	var backtrack func(open, close int)
	backtrack = func(open, close int) {
		if len(path) == 2*n {
			result = append(result, string(path))
			return
		}
		if open < n {
			path = append(path, '(')
			backtrack(open+1, close)
			path = path[:len(path)-1]
		}
		if close < open {
			path = append(path, ')')
			backtrack(open, close+1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0, 0)
	return result
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么这两个简单的计数条件就能保证不漏掉任何一种合法括号组合？**

任何一个合法括号串的任意前缀，都必然满足左括号总数不超过 n 且右括号数不超过左括号数；反过来，只要每一步都只做这两类合法扩展，就能走遍所有合法前缀构成的整棵搜索树，因此与全部合法括号串一一对应。

**Q: 除了回溯，听说这道题还能用动态规划按卡特兰数递推来构造？**

可以。任意 n 对合法括号都可以唯一拆写成 `(A)B` 的形式，其中 A 包含 p 对括号、B 包含 n - 1 - p 对括号（p 从 0 遍历到 n - 1）。只要由小到大递推算出 dp[0] 到 dp[n]，同样能拼出全部结果，但回溯写法在代码简洁度和辅助内存占用上都更有优势。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
