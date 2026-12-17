# #22 括号生成 (Generate Parentheses)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/22-generate-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/22-generate-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/generate-parentheses/](https://leetcode.cn/problems/generate-parentheses/)

括号生成（LC 22）通过剪枝回溯维护已放左括号数 open 和右括号数 close，只在 open < n 时放左括号、只在 close < open 时放右括号，直接零浪费生成全部合法括号串。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(4^n / sqrt(n))` | `O(n)` |

## 题目核心要求

给你一个正整数 n，代表你手里有 n 对圆括号，请你生成并返回全部能够正确配对、合法闭合的长度为 2n 的括号字符串。

写代码时少敲半个括号报语法错有多让人抓狂，写过代码的朋友肯定深有体会。这道题让你把 `n` 对圆括号的所有合法闭合拼法统统列出来。

最笨的办法当然是先把长度为 `2n` 的全部 $2^{2n}$ 种拼法盲目穷举出来，再拿栈挨个验货。可你琢磨琢磨，像 `")))))("` 或者 `"())("` 这种一开头就已经彻底报废的串，居然还要傻傻拼到最后再扔掉，算力全白烧了！

如果我们把「合法性检查」直接提前到放每一个括号的瞬间，就能让搜索树从头到尾只长出合法的好枝丫！

一个括号串要想在每一步前缀都站得住脚，只需要死死盯住两条极简的小规矩。

第一条管左括号，只要目前放进去的左括号数量 `open` 严格小于 `n`，咱们就能放心再塞一个 `'('`。

第二条管右括号，右括号数量绝不能反超左括号，也就是说，只有当已放的右括号数量 `close` 严格小于 `open` 时，才允许放一个 `')'`，确保每个右括号前面都有未配对的左括号接应。

**把这两条守卫条件写进回溯函数，整棵决策树压根儿不会生出哪怕一个非法前缀！**

等字符缓冲区 `path` 凑满长度 `2 * n` 时，`open` 和 `close` 必然正好双双等于 `n`。每一条走到终点的路径百分之百都是合法且不重复的括号串，连事后拿栈验货的步骤都彻底省了！

## 手算推演示例

我们来跟一遍 `n = 2` 的完整生成过程，目标长度是 `4`。

起步时 `path = []`，`open = 0`，`close = 0`。此时 `close` 并不小于 `open`，不能放右括号，只能按 `open < 2` 放入 `'('`，来到状态 `"("`（`open = 1, close = 0`）。

在 `"("` 这里，两条守卫条件同时亮绿灯，搜索树当场一分为二！先走左分支再放一个 `'('`，变成 `"(("`（`open = 2, close = 0`）。此时左括号配额已经用完，只能顺着 `close < open` 连续放两次 `')'`，经 `"(()"` 到达 `"(())"`（`open = 2, close = 2`），凑满长度 `4`，收下第 1 个合法解 `"(())"`！

回溯退回 `"("`（`open = 1, close = 0`），改走右分支放一个 `')'`，得到 `"()"`（`open = 1, close = 1`）。此时 `close` 追平了 `open`，不能再放右括号（自动绕开了非法的 `"())"`），只能放 `'('` 得到 `"()("`（`2, 1`），最后一步放 `')'` 得到 `"()()"`（`2, 2`），收下第 2 个合法解 `"()()"`！

整棵树一步冤枉路都没走，干净利落返回 `["(())", "()()"]`。

**复杂度分析**: `O(4^n / sqrt(n))` / `O(n)` — n 对合法括号的组合总数恰好是组合数学里的第 n 个卡特兰数 C_n ≈ 4^n / (n * sqrt(n))。每次在叶子节点把长度为 2n 的缓冲区拼成字符串要花 O(n) 时间，两者相乘得到时间复杂度 O(4^n / sqrt(n))。不算最终结果列表，递归栈深度和字符缓冲区长度都是 2n，辅助空间是 O(n)。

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

**Q: 光靠 `open < n` 和 `close < open` 这两个计数条件，怎么就能保证既不出错又不漏解？**

任何合法括号串的任意前缀，左括号总数一定不超过 `n`，而且右括号数绝不会超过左括号数。反过来，只要每一步都尝试这两条允许的走法，就能不重不漏地走遍全部合法前缀构成的搜索树，和所有合法括号串一一对应。

**Q: 听说这道题还能用动态规划按卡特兰数递推来写，跟回溯比怎么样？**

确实可以。任意 `n` 对合法括号都能唯一拆成 `(A)B` 的样子，其中 `A` 占 `p` 对、`B` 占 `n - 1 - p` 对（`p` 从 `0` 到 `n - 1`），从小到大递推出 `dp[0]` 到 `dp[n]` 就行。不过回溯代码更短、辅助空间也更省，面试里优先推荐写回溯。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
