# #139 单词拆分 (Word Break)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/word-break/](https://leetcode.cn/problems/word-break/)

单词拆分把字符串前缀可达性转化为一维动态规划问题，只要存在分割点 j 使 dp[j] 为真且子串 s[j..i) 在哈希词典中，即可将 dp[i] 置为真。结合最长单词长度剪枝后，时间复杂度为 O(n * L^2)（含子串拷贝），空间复杂度为 O(n + D)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n * L^2)` | `O(n + D)` |

## 题目核心要求

给定一个不含空格的字符串 s 以及一个由若干词条组成的词典 wordDict，词典里的词条允许重复使用，也不必全部用完。请你判断字符串 s 能否恰好被拆分成一个或多个词典中的词条拼接而成。例如当 s 为 "algonav" 且词典为 ["al", "go", "nav", "alg"] 时，它可以拆成 "al" + "go" + "nav"，应返回 true。

初次看到字符串拆分题，不少人会尝试用贪心从左往右每次匹配最长的词条。可惜这种方法极易掉进死胡同。就像我们的例子 `s = "algonav"` 和词典 `["al", "go", "nav", "alg"]`，如果贪心优先拿走更长的前缀 `"alg"`，剩下的 `"onav"` 就怎么也拼不出来了；但如果我们退一步选择更短的 `"al"`，后面的 `"go"` 和 `"nav"` 就能顺畅衔接。

如果为了避免贪心失误而改用纯回溯去尝试每一个可能的拆分点，算法又会在大量重叠前缀上反复试错，遇到类似 `"aaaaaa...b"` 搭配 `["a", "aa", "aaa"]` 的输入时，时间复杂度会直接爆炸到指数级别。解决重叠子问题的标准武器就是动态规划。

我们把目光聚焦在字符串的前缀上，定义布尔数组 $dp[i]$ 表示字符串 $s$ 的前 $i$ 个字符（也就是子串 $s[0 \dots i - 1]$）能否被词典完美拼接出来。空字符串天然可以视作由零个单词拼成，因此我们设定起点 $dp[0] = true$。对于长度从 1 到 $n$ 的每一个前缀 $s[0 \dots i - 1]$，只要我们能在中间找到一个分割点 $j$（$0 \le j < i$），满足前面一段已经可以拼出来（即 $dp[j]$ 为真），而且后面这一段子串 $s[j \dots i - 1]$ 正好存在于词典集合中，那么整个前 $i$ 个字符也就一定能够拼出来，我们立即把 $dp[i]$ 标记为真并跳出当前内层循环。

为了让运行速度更进一步，我们在预处理词典时可以顺手做两件事：把词条放进哈希集合以便用均摊 $O(1)$ 时间查询子串，并记录词典里最长单词的长度 $maxLen$。在枚举分割点 $j$ 时，子串 $s[j \dots i - 1]$ 的长度超过 $maxLen$ 就绝不可能出现在词典里，所以我们只需要让 $j$ 从 $\max(0, i - maxLen)$ 开始向后遍历到 $i - 1$ 即可。遍历完整个字符串后，返回 $dp[n]$ 就能给出精确答案。

## 手算推演示例

我们来跟踪 `s = "algonav"`（长度 7）和词典 `["al", "go", "nav", "alg"]`（最大词长 `maxLen = 3`）的动态规划状态。开始前 `dp[0] = true`，其余位置均为 `false`。

当 `i = 1` 时，子串 `"a"` 不在词典里，`dp[1]` 保持 `false`。来到 `i = 2` 时，分割点 `j = 0` 满足 `dp[0] = true` 且 `s[0..2) = "al"` 在词典里，于是 `dp[2] = true`。来到 `i = 3` 时，`j = 0` 对应的 `"alg"` 也在词典里，于是 `dp[3] = true`。

推进到 `i = 4` 时，`j = 2` 满足 `dp[2] = true` 并且 `s[2..4) = "go"` 在词典里，所以 `dp[4] = true`，而之前的 `"alg"` 分支虽然让 `dp[3]` 为真，但 `"o"` 不在词典中，不会干扰正确路线。继续检查 `i = 5` 和 `i = 6`，所有合法后缀都匹配失败，`dp[5]` 和 `dp[6]` 为 `false`。最后到达 `i = 7`，因为 `maxLen = 3`，内层循环从 `j = 4` 开始检查，正好发现 `dp[4] = true` 且 `s[4..7) = "nav"` 在词典里，于是 `dp[7] = true`，算法返回 `true`。

**复杂度分析**: `O(n * L^2)` / `O(n + D)` — 设字符串长度为 n、词典最长单词长度为 L、词典总字符数为 D。外层循环执行 n 次，内层最多检验 L 个分割点，每次提取并哈希长度不超过 L 的子串耗时 O(L)，因此总体时间复杂度为 O(n * L^2)（最坏不超过 O(n^3)）；dp 数组占 O(n)，哈希集合占 O(D)，空间复杂度为 O(n + D)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def word_break(s: str, word_dict: list[str]) -> bool:
    word_set = set(word_dict)
    max_len = max((len(w) for w in word_dict), default=0)
    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True
    for i in range(1, n + 1):
        start = max(0, i - max_len)
        for j in range(start, i):
            if dp[j] and s[j:i] in word_set:
                dp[i] = True
                break
    return dp[n]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function wordBreak(s, wordDict) {
  const wordSet = new Set(wordDict);
  let maxLen = 0;
  for (const w of wordDict) {
    if (w.length > maxLen) maxLen = w.length;
  }
  const n = s.length;
  const dp = new Array(n + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= n; i++) {
    const start = Math.max(0, i - maxLen);
    for (let j = start; j < i; j++) {
      if (dp[j] && wordSet.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function wordBreak(s: string, wordDict: string[]): boolean {
  const wordSet = new Set<string>(wordDict);
  let maxLen = 0;
  for (const w of wordDict) {
    if (w.length > maxLen) maxLen = w.length;
  }
  const n = s.length;
  const dp: boolean[] = new Array(n + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= n; i++) {
    const start = Math.max(0, i - maxLen);
    for (let j = start; j < i; j++) {
      if (dp[j] && wordSet.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        Set<String> wordSet = new HashSet<>(wordDict);
        int maxLen = 0;
        for (String w : wordDict) {
            maxLen = Math.max(maxLen, w.length());
        }
        int n = s.length();
        boolean[] dp = new boolean[n + 1];
        dp[0] = true;
        for (int i = 1; i <= n; i++) {
            int start = Math.max(0, i - maxLen);
            for (int j = start; j < i; j++) {
                if (dp[j] && wordSet.contains(s.substring(j, i))) {
                    dp[i] = true;
                    break;
                }
            }
        }
        return dp[n];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>
#include <unordered_set>
#include <algorithm>
using namespace std;

class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        unordered_set<string> wordSet(wordDict.begin(), wordDict.end());
        int maxLen = 0;
        for (const string& w : wordDict) {
            maxLen = max(maxLen, static_cast<int>(w.size()));
        }
        int n = static_cast<int>(s.size());
        vector<bool> dp(n + 1, false);
        dp[0] = true;
        for (int i = 1; i <= n; ++i) {
            int start = max(0, i - maxLen);
            for (int j = start; j < i; ++j) {
                if (dp[j] && wordSet.count(s.substr(j, i - j))) {
                    dp[i] = true;
                    break;
                }
            }
        }
        return dp[n];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func wordBreak(s string, wordDict []string) bool {
	wordSet := make(map[string]bool, len(wordDict))
	maxLen := 0
	for _, w := range wordDict {
		wordSet[w] = true
		if len(w) > maxLen {
			maxLen = len(w)
		}
	}
	n := len(s)
	dp := make([]bool, n+1)
	dp[0] = true
	for i := 1; i <= n; i++ {
		start := i - maxLen
		if start < 0 {
			start = 0
		}
		for j := start; j < i; j++ {
			if dp[j] && wordSet[s[j:i]] {
				dp[i] = true
				break
			}
		}
	}
	return dp[n]
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果词典中的单词非常长，怎么进一步消掉子串拷贝的 O(L) 开销？**

我们可以把词典构建成一棵前缀树（Trie）。每当遍历到某个 dp[j] 为真的位置时，顺着 s[j], s[j + 1], ... 在前缀树上逐字符向下走，遇到单词结尾标记就把对应的 dp[k] 设为 true。这样就不需要反复生成子串对象，总时间复杂度会进一步降到 O(n * L)。

**Q: 为什么这道题也可以看成完全背包的变形？**

我们可以把整个字符串看作容量为 n 的背包，把词典里的单词看作可以无限次挑选的物品。只不过这里的物品拼接讲究先后顺序，所以外层循环必须遍历背包容量（字符串位置 i），内层循环尝试拼接词典中的单词，这和完全背包求排列数的循环顺序是一致的。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
