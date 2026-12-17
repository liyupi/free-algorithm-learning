# #139 单词拆分 (Word Break)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/word-break/](https://leetcode.cn/problems/word-break/)

单词拆分用一维动态规划判断前缀能否被词典拼出，配合哈希集合查询和最长单词长度剪枝，O(n * L^2) 时间和 O(n + D) 空间稳稳求解。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | dp | `O(n * L^2)` | `O(n + D)` |

## 题目核心要求

给你一个不含空格的字符串 s 和一份词典 wordDict，词典里的词条可以重复用，也不用全部用完。请你判断字符串 s 能不能恰好拆成词典里的一个或多个词条拼出来。比如 s 是「algonav」、词典是 ["al", "go", "nav", "alg"] 时，可以拆成 "al" + "go" + "nav"，返回 true。

## 贪心匹配为什么卡死

鱼皮平时给工具起英文名，经常把好几个短词拼成一串，比如 `"algonav"`。面对这道拆分题，很多同学一上来会想用贪心，从左到右每次尽量抢一个最长的词条。

结果拿 `s = "algonav"` 和词典 `["al", "go", "nav", "alg"]` 一试就卡壳了。贪心先抢走更长的前缀 `"alg"`，留下的 `"onav"` 在词典里根本拼不出来。

如果退一步先拿更短的 `"al"`，后面的 `"go"` 和 `"nav"` 就能严丝合缝接上。那改用纯回溯把所有拆分点全试一遍行不行？碰到 `"aaaaaa...b"` 这种恶意用例，重叠前缀会被反复试错，时间复杂度直接炸成指数级。

## 用前缀状态存结果

想彻底省掉重复试错，就得请出动态规划。我们定义一个布尔数组 $dp[i]$，表示字符串 $s$ 的前 $i$ 个字符（也就是子串 $s[0 \dots i - 1]$）能不能用词典完美拼出来。

空字符串可以当成用了 0 个词条，天然合法，所以我们把起点设成 $dp[0] = true$。

接下来从 1 遍历到 $n$，逐个判断前 $i$ 个字符能不能拼成。咱们在前面找一个切分点 $j$（满足 $0 \le j < i$），只要前半段已经能拼成（也就是 $dp[j]$ 为真），而且切下来的后半段 $s[j \dots i - 1]$ 正好在词典里，那整个前 $i$ 个字符就一定能拼成。

**一旦找到任意一个合法切分点，程序直接把 $dp[i]$ 置为 `true` 并跳出内层循环，不用继续瞎忙活了。**

## 两个加速小优化

动手写循环前，预处理词典时可以顺手做两件特别划算的事。先把词典丢进哈希集合 `wordSet` 里，查单词就能做到均摊 $O(1)$ 时间。

同时再顺手记下词典里最长单词的长度 `maxLen`。枚举切分点 $j$ 时，一旦后半段子串长度超过了 `maxLen`，它在词典里压根不可能存在，所以我们只需要让 $j$ 从 $\max(0, i - maxLen)$ 往后查到 $i - 1$ 就够了。等外层循环跑到末尾，返回 $dp[n]$ 就是最终答案。

## 手算推演示例

咱们拿 `s = "algonav"`（长度 7）和词典 `["al", "go", "nav", "alg"]`（最长词长 `maxLen = 3`）手算一遍。起步设 `dp[0] = true`，其余位置全是 `false`。

看 `i = 1`，子串 `"a"` 不在词典里，`dp[1]` 维持 `false`。看 `i = 2`，切分点 `j = 0` 满足 `dp[0] = true` 且 `"al"` 在词典中，立刻点亮 `dp[2] = true`。看 `i = 3`，`j = 0` 切出的 `"alg"` 也在词典中，于是 `dp[3] = true`。

走到 `i = 4` 时，虽然 `dp[3]` 是 `true`，但 `"o"` 不在词典里。还好切分点 `j = 2` 满足 `dp[2] = true` 且 `s[2..4) = "go"` 命中词典，程序顺利把 `dp[4]` 标成 `true`。

接着检查 `i = 5` 和 `i = 6`，所有合法后缀都匹配失败，`dp[5]` 和 `dp[6]` 保持 `false`。最后来到 `i = 7`，因为 `maxLen = 3`，内层直接从 `j = 4` 起查，恰好发现 `dp[4] = true` 且 `s[4..7) = "nav"` 在词典里，点亮 `dp[7] = true` 并返回 `true`。

**复杂度分析**: `O(n * L^2)` / `O(n + D)` — 设字符串长度为 n、词典最长词长为 L、词典总字符数为 D。外层循环跑 n 轮，内层最多看 L 个切分点，每次切片加哈希耗时 O(L)，所以总时间复杂度是 O(n * L^2)。布尔数组 dp 占 O(n)，词典哈希集合占 O(D)，空间复杂度是 O(n + D)。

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

**Q: 如果词典里的单词特别长，怎么把子串拷贝的 O(L) 开销也省掉？**

可以把词典建成一棵前缀树（Trie）。每当遍历到某个 `dp[j]` 为真的位置，就顺着 `s[j]`、`s[j + 1]` 往前缀树里逐字符往下走，踩到单词结尾标记就把对应的 `dp[k]` 标为 `true`，彻底告别反复切子串，总时间能压到 `O(n * L)`。

**Q: 为什么这道题也常被归到完全背包的变形里？**

把整个字符串当成容量为 `n` 的背包，词典里的单词就是可以无限次挑的物品。因为单词拼接讲究先后顺序，所以外层必须遍历背包容量（字符串位置 `i`），内层再去试词典里的单词，和完全背包求排列数的循环顺序一模一样。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
