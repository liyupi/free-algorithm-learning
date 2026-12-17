# 分割回文串 (Palindrome Partitioning)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

分割回文串（Palindrome Partitioning），把「切割点」当成回溯树的分支，搭配回文预处理 DP 表实现极速剪枝。它的典型时间复杂度为 O(n · 2ⁿ)，空间复杂度为 O(n²)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(n · 2ⁿ)` | `O(n²)` | `O(n · 2ⁿ)` |

## 拿剪刀剪纸带

鱼皮手里有一条印着字母的纸带 `"aab"`，手里还拿着一把小剪刀。现在要把这条纸带剪成好几小段，要求剪出来的每一小段都是「回文串」，意思就是正着念、倒着念一模一样，比如 `"a"`、`"aa"`、`"aba"`。

把所有合法的剪法全都找出来，这就是经典的「分割回文串」。

## 切割和组合是一回事

很多新手一看到「切割字符串」就发懵，觉得跟前面学的选数字组合长得完全不像，不知道递归树该怎么画。

其实你换个眼光看就豁然开朗了。组合是从一堆数字里挑出几个下标，切割是从字符之间的缝隙里挑出几个「下刀点」。

从当前起点 `start` 出发，你在后面挑一个落刀位置 `end`，把 `s[start..end]` 这一小段剪下来。只要把「剪一段」当成一次「做选择」，剩下的尾巴 `s[end + 1..]` 就是一个一模一样但更短的新纸带，直接交给下一层递归去继续剪！

## 边剪边查避开废枝

拿到这一小段 `s[start..end]` 之后，千万别急着往下递归，先检查它到底是不是回文串。

如果这一段压根不是回文串，不管后面尾巴怎么剪，整条方案都已经报废了，直接跳过这次落刀，顺手把整片无效分支全部剪掉。

如果它是回文串，就把它放进 `path`，然后把下一层的起点推进到 `end + 1` 继续切分。等某一天发现 `start` 刚好走到了字符串末尾，说明整条纸带一厘米不剩、全被剪成了合格的回文段，赶紧把 `path` 的副本收进答案！

还可以顺手做一层加速。因为在不同的分支里，同一段子串可能会被反复拿来检查是不是回文。如果提前花 `O(n²)` 建一张二维布尔表 `isPal[l][r]`（两端字母相等且里面那截也是回文，它就是回文），回溯时检查回文就能从 `O(n)` 变成 `O(1)` 直接查表。

## 跟着剪一遍试试

拿 `"aab"` 亲手拿剪刀剪一遍，全程清清楚楚。

1. 起点 `start = 0`，第 1 刀试着切长度 1，得到 `"a"`（是回文），放进 `path = ["a"]`，把剩下的 `"ab"`（`start = 1`）交给下一层。
2. 在 `start = 1`，先切 `"a"`（是回文），`path = ["a", "a"]`；剩下的 `"b"` 切出 `"b"`（是回文），`start` 到达末尾 `3`，成功收集 `["a", "a", "b"]`！
3. 退回 `start = 1`，试着一刀切 `"ab"`，正反念不一样，不是回文，直接跳过。
4. 退回起点 `start = 0`，第 1 刀改切长度 2，得到 `"aa"`（是回文），`path = ["aa"]`；剩下的 `"b"` 切出 `"b"`（是回文），到达末尾，成功收集 `["aa", "b"]`！
5. 退回起点 `start = 0`，试着不切直接取整串 `"aab"`，不是回文，跳过。

全部试探结束，一共找到 2 种合法方案，分别是 `["a", "a", "b"]` 和 `["aa", "b"]`。

**长度为 `n` 的字符串有 `n - 1` 个可下刀的间隙，最坏情况下（比如全都是字母 `"a"`）每个间隙切或不切都合法，总共会有 `2^(n-1)` 种方案，总时间复杂度是 `O(n · 2ⁿ)`。**

## 什么时候该用它

只要看到「把字符串拆分成若干符合某种规则的片段」这类需求，都可以立刻套用这套「下刀点回溯」模型。

面试里最经典的几道兄弟题，像分割回文串（LC 131）、复原合法 IP 地址（LC 93，把数字串切成 4 段 `0` 到 `255` 的数字）、以及单词拆分枚举，骨架几乎一模一样。

## 写代码注意什么

第一个坑是切分字符串时把左闭右闭区间和编程语言里的左闭右开切片搞混。比如 JavaScript 的 `s.slice(start, end + 1)` 和 Python 的 `s[start:end + 1]` 都要加 1 才能把 `end` 本身包含进去，少写一个 `+ 1` 就会漏掉最后一个字符。

第二个坑是回溯时不做实时剪枝，傻傻地把字符串全切完，到了末尾才回头逐段检查是不是回文，那样会白白跑完一大堆早已注定失败的分支。

第三个坑是在预处理回文 DP 表时，把外层循环方向写顺了。因为判断 `isPal[l][r]` 需要依赖更短的内部子串 `isPal[l + 1][r - 1]`，所以 `l` 必须从后往前遍历（或者按子串长度从小到大遍历），才能保证查表时里面的值早就已经算好了。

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

分割回文串 的核心时间复杂度为 O(n · 2ⁿ)，空间复杂度为 O(n²)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 分割回文串？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 分割回文串？**

把「切割点」当成回溯树的分支，搭配回文预处理 DP 表实现极速剪枝。在回溯算法相关的刷题或工程研发中，当你遇到与 分割回文串、Palindrome Partitioning、palindromePartitioning 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，分割回文串 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 分割回文串 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 分割回文串 在真实后端或前端软件工程中有哪些应用？**

作为回溯算法中的基础构建模块，分割回文串 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 分割回文串 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「回溯算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
