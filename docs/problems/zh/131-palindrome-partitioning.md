# #131 分割回文串 (Palindrome Partitioning)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/palindrome-partitioning/](https://leetcode.cn/problems/palindrome-partitioning/)

分割回文串采用回溯搜索枚举每个起始位置对应的回文前缀，在递归分支中立即剪枝非回文片段，时间复杂度为 O(n · 2^n)，辅助空间复杂度为 O(n)，是掌握组合型回溯与剪枝边界的经典模板题。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n · 2^n)` | `O(n)` |

## 题目核心要求

给定一个由小写字母组成的字符串，请你将它拆分成若干段连续子串，使得每一段从左向右读和从右向左读完全一致，并返回所有可能的拆分方案。

面对拆分字符串这类需要列出全部方案的问题，很多初学者最先想到的做法是先在所有相邻字符的缝隙中暴力枚举「断开」或「不断开」的全部组合，等把整条字符串拆完之后，再逐个检验每一段是不是回文。如果字符串长度为 n，相邻缝隙一共有 n - 1 处，这种做法会把大量前半段根本不是回文的无效方案也完整拆到底，白白消耗了无数次不必要的递归与拼接操作。

我们可以把思路调整为边探索边剪枝的回溯搜索。我们定义一个起始下标 start，表示当前还没有处理的剩余后缀起点。每当递归进入 start 位置时，我们就从 start 开始依次向右延伸终点下标 end，截取区间 [start, end] 这一段前缀。只要这一段前缀不是回文，我们就可以直接跳过当前分支，绝对不需要继续往后拆分剩余的字符，因为无论后面拆得再漂亮，前面这段非法子串都已经注定了整条路径失败。

如果区间 [start, end] 确实是一个回文子串，我们就把它放进当前路径数组 path 中，然后把处理起点推进到 end + 1，递归去解决规模更小的子问题。当 start 恰好抵达字符串末尾时，说明整条字符串已经被完美拆成了若干段合法回文，此时我们把 path 的一份浅拷贝存入答案列表。递归返回之后，我们必须把刚刚加入 path 的末尾子串弹出，恢复现场，再去尝试更长的回文前缀。

这里有一个在面试中非常容易写错的细节，那就是把 path 加入最终答案时一定要复制一份新数组，而不能直接存入 path 的引用。因为回溯过程全程复用同一个 path 数组，如果我们直接存入引用，后续弹出元素时就会把已经收集好的答案也一并清空。另外，当字符串长度较长或者重复子串很多时，我们还可以提前用动态规划表缓存任意区间是否为回文，把单次判断降为常数时间。

## 手算推演示例

让我们用字符串 "abba" 来完整走一遍回溯过程。递归从 start = 0 出发，此时路径 path 为空。当 end = 0 时，子串 "a" 是回文，我们把 "a" 放进 path，进入 start = 1 的子问题。在 start = 1 处，先尝试 end = 1 得到回文 "b"，放进 path 后继续向下；接着在 start = 2 处取 "b"，再在 start = 3 处取 "a"，此时 start 来到 4 抵达末尾，我们收获第一组完整方案 ["a", "b", "b", "a"]。

随后递归逐层回退并弹出末尾元素。回到 start = 2 时，程序尝试把终点延伸到 end = 3，检查子串 "ba"，发现它不是回文，于是直接跳过。退回到 start = 1 后，程序把终点延伸到 end = 2，子串 "bb" 恰好是回文，我们将 "bb" 加入 path，再从 start = 3 取出最后的 "a"，到达末尾后收集第二组方案 ["a", "bb", "a"]。继续在 start = 1 尝试 "bba"，它不是回文，被立刻剪枝。

最后程序回到最初的 start = 0，此时 path 已经恢复为空。我们继续尝试更长的前缀：end = 1 对应的 "ab" 与 end = 2 对应的 "abb" 都不是回文，程序直接忽略它们；直到 end = 3 时，整个子串 "abba" 是回文，放入 path 并抵达末尾，收获第三组方案 ["abba"]。所有分支探索完毕，最终返回 [["a", "b", "b", "a"], ["a", "bb", "a"], ["abba"]]。

**复杂度分析**: `O(n · 2^n)` / `O(n)` — 长度为 n 的字符串最多存在 2^(n-1) 种拆分方案（例如全由相同字符组成的字符串），每种方案在复制路径与检验回文时都需要 O(n) 时间，因此总时间复杂度为 O(n · 2^n)。若不计入保存最终答案所需的输出空间，递归调用栈深度和路径数组 path 的最大长度都不超过 n，所以辅助空间复杂度为 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def partition(s: str) -> list[list[str]]:
    result: list[list[str]] = []
    path: list[str] = []
    n = len(s)

    def is_palindrome(left: int, right: int) -> bool:
        while left < right:
            if s[left] != s[right]:
                return False
            left += 1
            right -= 1
        return True

    def backtrack(start: int) -> None:
        if start == n:
            result.append(path[:])
            return
        for end in range(start, n):
            if not is_palindrome(start, end):
                continue
            path.append(s[start : end + 1])
            backtrack(end + 1)
            path.pop()

    backtrack(0)
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function partition(s) {
  const result = [];
  const path = [];

  function isPalindrome(left, right) {
    while (left < right) {
      if (s[left] !== s[right]) return false;
      left++;
      right--;
    }
    return true;
  }

  function backtrack(start) {
    if (start === s.length) {
      result.push([...path]);
      return;
    }
    for (let end = start; end < s.length; end++) {
      if (!isPalindrome(start, end)) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function partition(s: string): string[][] {
  const result: string[][] = [];
  const path: string[] = [];

  function isPalindrome(left: number, right: number): boolean {
    while (left < right) {
      if (s[left] !== s[right]) return false;
      left++;
      right--;
    }
    return true;
  }

  function backtrack(start: number): void {
    if (start === s.length) {
      result.push([...path]);
      return;
    }
    for (let end = start; end < s.length; end++) {
      if (!isPalindrome(start, end)) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<String>> partition(String s) {
        List<List<String>> result = new ArrayList<>();
        List<String> path = new ArrayList<>();
        backtrack(s, 0, path, result);
        return result;
    }

    private void backtrack(String s, int start, List<String> path, List<List<String>> result) {
        if (start == s.length()) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int end = start; end < s.length(); end++) {
            if (!isPalindrome(s, start, end)) continue;
            path.add(s.substring(start, end + 1));
            backtrack(s, end + 1, path, result);
            path.remove(path.size() - 1);
        }
    }

    private boolean isPalindrome(String s, int left, int right) {
        while (left < right) {
            if (s.charAt(left++) != s.charAt(right--)) return false;
        }
        return true;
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
    vector<vector<string>> partition(string s) {
        vector<vector<string>> result;
        vector<string> path;
        backtrack(s, 0, path, result);
        return result;
    }

private:
    bool isPalindrome(const string& s, int left, int right) {
        while (left < right) {
            if (s[left++] != s[right--]) return false;
        }
        return true;
    }

    void backtrack(const string& s, int start, vector<string>& path, vector<vector<string>>& result) {
        int n = static_cast<int>(s.size());
        if (start == n) {
            result.push_back(path);
            return;
        }
        for (int end = start; end < n; ++end) {
            if (!isPalindrome(s, start, end)) continue;
            path.push_back(s.substr(start, end - start + 1));
            backtrack(s, end + 1, path, result);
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

func partition(s string) [][]string {
	var result [][]string
	var path []string
	n := len(s)

	isPalindrome := func(left, right int) bool {
		for left < right {
			if s[left] != s[right] {
				return false
			}
			left++
			right--
		}
		return true
	}

	var backtrack func(start int)
	backtrack = func(start int) {
		if start == n {
			snapshot := make([]string, len(path))
			copy(snapshot, path)
			result = append(result, snapshot)
			return
		}
		for end := start; end < n; end++ {
			if !isPalindrome(start, end) {
				continue
			}
			path = append(path, s[start:end+1])
			backtrack(end + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return result
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 用动态规划预处理回文表能把时间复杂度降到更低级别吗？**

动态规划预处理可以把每次回文判断从 O(n) 降到 O(1)，在实际运行中能够显著减少重复字符比较。不过因为最坏情况下仍然需要构造并复制多达 2^(n-1) 组长度为 O(n) 的拆分方案，整体的渐进时间复杂度依然保持在 O(n · 2^n)，而辅助空间复杂度会从 O(n) 上升到 O(n²)。

**Q: 如果题目只要求返回最少的分割次数而不是全部方案，还能继续用回溯吗？**

如果只需要最少分割次数，我们就不应该继续用回溯去枚举指数级方案，而应当切换为动态规划。我们可以定义 dp[i] 表示前 i 个字符最少需要多少次分割，结合回文判断表在 O(n²) 时间内直接算出最优解，这正好对应经典进阶题「分割回文串 II」。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
