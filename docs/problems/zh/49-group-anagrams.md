# #49 字母异位词分组 (Group Anagrams)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/49-group-anagrams?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/49-group-anagrams?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/group-anagrams/](https://leetcode.cn/problems/group-anagrams/)

字母异位词分组（LC 49）通过为每个字符串构造规范化键并用哈希表归类来求解。采用 26 字母频次签名作为键可避免逐词排序，在 n 个最长为 k 的单词上达到 O(nk) 时间复杂度与 O(nk) 空间复杂度。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | hash | `O(nk)` | `O(nk)` |

## 题目核心要求

给定一组由小写英文字母组成的单词列表，我们需要把所有互为「字母异位词」的单词归入同一个分组中，最后返回所有分组组成的二维列表。所谓字母异位词，是指两个单词包含的字母种类和每个字母的出现次数完全一致，只是字母排列顺序不同。

如果我们直接拿每个单词去和前面已经建好的每一个分组代表词逐一比对，就要频繁判断两个字符串是不是异位词，最坏情况下几乎每两个单词都要比较一次，时间开销会随着单词数量急剧膨胀。

想要把所有异位词一次性聚到一起，核心思路是给每一类异位词设计一张独一无二的「身份证」。只要两个单词互为异位词，它们生成的身份证就必须一模一样；反过来，只要不是异位词，身份证就一定不同。有了这个统一标识，我们就能直接用哈希表按身份证归类。

最常见的身份证做法有两种。第一种是把单词里的字母按字典序重新排列，比如 `star` 和 `arts` 排序后都会变成 `arst`，代码极其好写，时间复杂度取决于排序长度。第二种更进一步的办法是统计 26 个小写字母各自出现的次数，把这 26 个数字用分隔符拼成固定格式的频次签名（或者在支持数组键的语言里直接拿长度 26 的整型数组当键）。这样我们就彻底省去了对每个单词排序的开销，把单个单词的处理时间压到线性级别。

写频次签名的时候有一个非常隐蔽的坑需要注意。如果我们直接把 26 个数字无缝拼接起来，像 `b` 出现 10 次、`c` 出现 0 次的计数片段 `100`，就有可能和 `b` 出现 1 次、`c` 出现 0 次、`d` 出现 0 次混淆。在每个计数之间加上一个诸如 `#` 的分隔符，就能彻底杜绝这种碰撞问题。另外空字符串也可以自然生成全零签名并正确分组，不需要写额外的特殊判断逻辑。

## 手算推演示例

我们拿单词列表 `["star", "arts", "moon", "rats", "tape", "peat"]` 来模拟频次分组。程序先读取 `star`，统计出字母 `a`、`r`、`s`、`t` 各出现 1 次，其余字母为 0，生成频次签名后在哈希表中创建新分组 `["star"]`。

接着程序读取 `arts`，统计出的 26 位频次签名与 `star` 完全一致，于是直接把 `arts` 追加到同一分组，变成 `["star", "arts"]`。随后读取 `moon`，它的签名记录了 `m:1, n:1, o:2`，哈希表里尚无对应记录，因此开辟第二个分组 `["moon"]`。

继续处理 `rats` 时，它的签名再次命中第一组，第一组扩展为 `["star", "arts", "rats"]`。最后 `tape` 和 `peat` 共享 `a:1, e:1, p:1, t:1` 的签名，共同组成第三组 `["tape", "peat"]`。全部遍历完成后，哈希表中的所有值就是最终的三个分组。

**复杂度分析**: `O(nk)` / `O(nk)` — 设单词总数为 n，单个单词的最大长度为 k。程序遍历每个单词的每个字符来统计 26 个字母的频次，并拼接定长 26 项的键，耗时为 O(k + 26) 即 O(k)，合起来总时间复杂度为 O(nk)。哈希表需要存储全部单词及其对应的键，因此空间复杂度为 O(nk)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from collections import defaultdict
from typing import List

def group_anagrams(strs: List[str]) -> List[List[str]]:
    groups = defaultdict(list)
    for word in strs:
        counts = [0] * 26
        for ch in word:
            counts[ord(ch) - ord("a")] += 1
        groups[tuple(counts)].append(word)
    return list(groups.values())
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function groupAnagrams(strs) {
  const groups = new Map();
  for (const word of strs) {
    const counts = new Array(26).fill(0);
    for (let i = 0; i < word.length; i++) {
      counts[word.charCodeAt(i) - 97]++;
    }
    const key = counts.join("#");
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(word);
  }
  return Array.from(groups.values());
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function groupAnagrams(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();
  for (const word of strs) {
    const counts = new Array<number>(26).fill(0);
    for (let i = 0; i < word.length; i++) {
      counts[word.charCodeAt(i) - 97]++;
    }
    const key = counts.join("#");
    const bucket = groups.get(key);
    if (bucket) {
      bucket.push(word);
    } else {
      groups.set(key, [word]);
    }
  }
  return Array.from(groups.values());
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String word : strs) {
            int[] counts = new int[26];
            for (int i = 0; i < word.length(); i++) {
                counts[word.charAt(i) - 'a']++;
            }
            StringBuilder sb = new StringBuilder();
            for (int c : counts) {
                sb.append('#').append(c);
            }
            groups.computeIfAbsent(sb.toString(), k -> new ArrayList<>()).add(word);
        }
        return new ArrayList<>(groups.values());
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;
        for (const string& word : strs) {
            int counts[26] = {0};
            for (char ch : word) {
                counts[ch - 'a']++;
            }
            string key;
            key.reserve(64);
            for (int c : counts) {
                key.push_back('#');
                key += to_string(c);
            }
            groups[key].push_back(word);
        }
        vector<vector<string>> result;
        result.reserve(groups.size());
        for (auto& entry : groups) {
            result.push_back(move(entry.second));
        }
        return result;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func groupAnagrams(strs []string) [][]string {
	groups := make(map[[26]int][]string)
	for _, word := range strs {
		var counts [26]int
		for i := 0; i < len(word); i++ {
			counts[word[i]-'a']++
		}
		groups[counts] = append(groups[counts], word)
	}
	result := make([][]string, 0, len(groups))
	for _, bucket := range groups {
		result = append(result, bucket)
	}
	return result
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 面试时应该写「字符排序做键」还是「26 位频次计数做键」？**

当单词平均长度较短时，字符排序法在常数开销上往往非常快，而且代码简短不容易出错。如果题目强调单词可能很长或者面试官追问如何把 O(nk log k) 优化到 O(nk)，我们就可以顺理成章地切换到 26 位频次计数法，展示对时间复杂度的把控。

**Q: 如果字符串里包含 Unicode 字符而不只是小写英文字母怎么办？**

一旦字符集不再固定为 26 个小写字母，定长数组就装不下了。此时最稳妥的方案是对字符序列按码点排序后拼接为键，或者先用哈希表统计字符频次再按字符排序序列化成规范字符串。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
