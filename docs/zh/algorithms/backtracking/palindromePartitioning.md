# 分割回文串 (Palindrome Partitioning)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

分割回文串（Palindrome Partitioning）是把「切割点」当成回溯树的分支，搭配回文预处理 DP 表实现极速剪枝。时间复杂度为 O(n · 2ⁿ)，空间复杂度为 O(n²)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(n · 2ⁿ)` | `O(n²)` | `O(n · 2ⁿ)` |

## 一句话建立直觉

**分割回文串**属于「回溯算法」核心板块。用最通俗的话来说：把「切割点」当成回溯树的分支，搭配回文预处理 DP 表实现极速剪枝。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **分割回文串** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n · 2ⁿ)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n²)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「分割回文串、Palindrome Partitioning、palindromePartitioning、回文分割」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **分割回文串** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def partition(s: str) -> list[list[str]]:
    n = len(s)
    dp = [[False] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            dp[i][j] = (s[i] == s[j]) and (j - i <= 2 or dp[i + 1][j - 1])
    res, path = [], []
    def dfs(start: int):
        if start == n:
            res.append(path[:])
            return
        for end in range(start, n):
            if dp[start][end]:
                path.append(s[start:end + 1])
                dfs(end + 1)
                path.pop()
    dfs(0)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function partitionPalindrome(s) {
  const n = s.length;
  // 预处理区间 [i..j] 是否回文
  const isPal = Array.from({ length: n }, () => Array(n).fill(false));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      isPal[i][j] = s[i] === s[j] && (j - i <= 2 || isPal[i + 1][j - 1]);
    }
  }
  const res = [], path = [];
  function dfs(start) {
    if (start === n) { res.push([...path]); return; }
    for (let end = start; end < n; end++) {
      if (!isPal[start][end]) continue;
      path.push(s.slice(start, end + 1));
      dfs(end + 1);
      path.pop();
    }
  }
  dfs(0);
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function partitionPalindrome(s: string): string[][] {
  const n = s.length;
  const isPal = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      isPal[i][j] = s[i] === s[j] && (j - i <= 2 || isPal[i + 1][j - 1]);
    }
  }
  const res: string[][] = [], path: string[] = [];
  const dfs = (start: number) => {
    if (start === n) { res.push([...path]); return; }
    for (let end = start; end < n; end++) {
      if (!isPal[start][end]) continue;
      path.push(s.slice(start, end + 1));
      dfs(end + 1);
      path.pop();
    }
  };
  dfs(0);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PalindromePartitioning {
    public static List<List<String>> partition(String s) {
        int n = s.length();
        boolean[][] dp = new boolean[n][n];
        for (int i = n - 1; i >= 0; i--) {
            for (int j = i; j < n; j++) {
                dp[i][j] = s.charAt(i) == s.charAt(j) && (j - i <= 2 || dp[i + 1][j - 1]);
            }
        }
        List<List<String>> res = new ArrayList<>();
        dfs(s, 0, dp, new ArrayList<>(), res);
        return res;
    }
    private static void dfs(String s, int start, boolean[][] dp, List<String> path, List<List<String>> res) {
        if (start == s.length()) { res.add(new ArrayList<>(path)); return; }
        for (int end = start; end < s.length(); end++) {
            if (!dp[start][end]) continue;
            path.add(s.substring(start, end + 1));
            dfs(s, end + 1, dp, path, res);
            path.remove(path.size() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <string>

void dfsPal(const std::string& s, int start, const std::vector<std::vector<bool>>& dp,
            std::vector<std::string>& path, std::vector<std::vector<std::string>>& res) {
    if (start == (int)s.size()) { res.push_back(path); return; }
    for (int end = start; end < (int)s.size(); ++end) {
        if (!dp[start][end]) continue;
        path.push_back(s.substr(start, end - start + 1));
        dfsPal(s, end + 1, dp, path, res);
        path.pop_back();
    }
}

std::vector<std::vector<std::string>> partitionPalindrome(const std::string& s) {
    int n = (int)s.size();
    std::vector<std::vector<bool>> dp(n, std::vector<bool>(n, false));
    for (int i = n - 1; i >= 0; --i)
        for (int j = i; j < n; ++j)
            dp[i][j] = s[i] == s[j] && (j - i <= 2 || dp[i + 1][j - 1]);
    std::vector<std::vector<std::string>> res;
    std::vector<std::string> path;
    dfsPal(s, 0, dp, path, res);
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtrack

func PartitionPalindrome(s string) [][]string {
	n := len(s)
	dp := make([][]bool, n)
	for i := range dp {
		dp[i] = make([]bool, n)
	}
	for i := n - 1; i >= 0; i-- {
		for j := i; j < n; j++ {
			dp[i][j] = s[i] == s[j] && (j-i <= 2 || dp[i+1][j-1])
		}
	}
	var res [][]string
	var path []string
	var dfs func(int)
	dfs = func(start int) {
		if start == n {
			res = append(res, append([]string(nil), path...))
			return
		}
		for end := start; end < n; end++ {
			if dp[start][end] {
				path = append(path, s[start:end+1])
				dfs(end + 1)
				path = path[:len(path)-1]
			}
		}
	}
	dfs(0)
	return res
}
```

</details>

## 配套 LeetCode 真题

- [#131 分割回文串](https://leetcode.cn/problems/palindrome-partitioning/) (Medium)
- [#132 分割回文串 II](https://leetcode.cn/problems/palindrome-partitioning-ii/) (Hard)

## 常见问题 (FAQ)

**Q: 分割回文串 的时间和空间复杂度分别是多少？**

分割回文串 的核心时间复杂度为 O(n · 2ⁿ)，空间复杂度为 O(n²)。

**Q: 零基础怎么最快掌握 分割回文串？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 分割回文串？**

把「切割点」当成回溯树的分支，搭配回文预处理 DP 表实现极速剪枝。 遇到 分割回文串、Palindrome Partitioning、palindromePartitioning 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 分割回文串 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
