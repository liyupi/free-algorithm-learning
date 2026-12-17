# #131 分割回文串 (Palindrome Partitioning)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/palindrome-partitioning/](https://leetcode.cn/problems/palindrome-partitioning/)

分割回文串用回溯搜索按起点逐段截取回文前缀，遇到不对称的片段立刻剪枝跳过，在 O(n · 2^n) 时间和 O(n) 辅助空间内找齐所有拆分方案，是零基础掌握回溯剪枝的经典入门题。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n · 2^n)` | `O(n)` |

## 题目核心要求

给你一段全是小写字母的字符串，要求把它切成若干段连续的子串，并且切出来的每一段从左往右读、从右往左读都完全一样（也就是回文串）。请找出并返回所有合法的切法。

## 别把无效的刀切到底

拿一条彩带举例，假如鱼皮想把一串印着字母的装饰彩带剪成好几截，要求剪下来的每一截左右对称，正着看倒着看都一样。

刚开始做这道题时，很多人最直接的想法是把相邻字母之间的缝隙全试一遍，每个缝隙都有「剪」和「不剪」两种选择。等整条彩带全剪完，再挨个检查每一截是不是回文。

听起来好像没毛病，可一旦字符串长一点，问题就来了。长度为 $n$ 的字符串有 $n - 1$ 处缝隙，总共会生出 $2^{n-1}$ 种切法，其中绝大多数方案连第一刀切出来的前缀都不对称，硬着头皮把后面全剪完纯属白费力气。

## 边切边查的回溯思路

更聪明的做法是边切边检查，发现前面这段不对称就立刻停手，绝对不往下浪费时间。

我们用下标 `start` 标记「剩下还没切的那截彩带从哪开始」。每次递归走进 `start` 位置，就拿终点 `end` 从 `start` 一格格往右拉，尝试切出 `[start, end]` 这一段。

只要发现 `[start, end]` 不是回文，立刻跳过这个分支。毕竟前面这截已经违规了，后面哪怕切出花来，整条方案也注定不合格。

**只要当前切下的这一段不对称，整条分支就可以直接放弃。**

反过来，如果 `[start, end]` 确实是个回文串，我们就把它放进临时记录本 `path` 里，然后把起点推到 `end + 1`，继续递归切剩下的部分。

等 `start` 刚好走到字符串末尾，说明整条彩带已经被完美分成了若干段回文，我们赶紧把 `path` 复制一份存进结果列表。递归退回来之后，再把刚放进 `path` 的那一段删掉恢复现场，接着去试更长的切法。

## 面试容易踩的坑

这道题写代码时有个特别坑的细节，往答案数组里存 `path` 时，一定要复制一份新数组，千万不能直接塞 `path` 本身的引用。

因为整趟回溯全程只共用同一个 `path` 数组，如果直接存引用，后面回退清空 `path` 时，会把已经存好的答案也一并抹空。

另外，如果题目字符串比较长、重复判断很多，也可以提前用二维动态规划表记下任意区间是不是回文，把单次检查压到 $O(1)$。

## 手算推演示例

我们拿字符串 `"abba"` 亲手剪一遍，看看回溯到底怎么走。递归从 `start = 0` 起步，此时 `path` 是空的。

当 `end = 0` 时，切出 `"a"`，单个字母天然是回文，放进 `path` 后进入 `start = 1`。接着一路顺着切单个字母，在 `start = 1` 取 `"b"`，`start = 2` 取 `"b"`，`start = 3` 取 `"a"`。

这时 `start` 来到 `4` 撞到末尾，我们稳稳收获第 1 组完整方案 `["a", "b", "b", "a"]`。

随后程序开始一层层往回退，把刚放进去的末尾元素弹出来。退到 `start = 2` 时，试着把终点拉到 `end = 3` 切出 `"ba"`，一查不是回文，直接跳过。

继续退回 `start = 1`，这时 `path` 里只剩 `["a"]`。程序尝试 `end = 2` 切出 `"bb"`，恰好是回文，收进 `path` 后再去 `start = 3` 拿最后的 `"a"`，抵达末尾后收获第 2 组方案 `["a", "bb", "a"]`。紧接着在 `start = 1` 试探 `"bba"`，不对称，当场剪枝。

最后一路退回最初的 `start = 0`，`path` 再次变空。`end = 1` 对应的 `"ab"` 和 `end = 2` 对应的 `"abb"` 都不是回文，全部直接忽略。

直到 `end = 3`，整条 `"abba"` 正反读完全一样，放进 `path` 并直接走到末尾，拿到第 3 组方案 `["abba"]`。所有分支走完，最终返回 `[["a", "b", "b", "a"], ["a", "bb", "a"], ["abba"]]`。

**复杂度分析**: `O(n · 2^n)` / `O(n)` — 长度为 n 的字符串在最坏情况下（比如全是相同字母）最多有 2^(n-1) 种拆分方案，每种方案在复制路径和检验回文时都需要 O(n) 时间，所以总时间复杂度是 O(n · 2^n)。不计算最终结果占用的输出空间，递归栈深度和临时数组 path 的长度最多都是 n，辅助空间复杂度为 O(n)。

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

**Q: 用动态规划提前算好回文表，能把时间复杂度降到更低级别吗？**

预处理能把单次回文判断从 `O(n)` 压到 `O(1)`，实际跑起来确实能省掉不少重复比较。不过最坏情况下我们依然要构造并复制多达 `2^(n-1)` 组、每组总长为 `n` 的拆分方案，所以整体时间复杂度还是 `O(n · 2^n)`，而额外空间会从 `O(n)` 涨到 `O(n²)`。

**Q: 如果题目只问最少切几刀，不需要列出全部方案，还能继续用回溯吗？**

只求最少分割次数的话，继续用回溯枚举指数级方案就太慢了，直接切换成动态规划更合适。定义 `dp[i]` 表示前 `i` 个字符最少需要切几刀，配合回文判断表就能在 `O(n²)` 时间内算出答案，这正是进阶题「分割回文串 II」。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
