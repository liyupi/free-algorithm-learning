# #49 字母异位词分组 (Group Anagrams)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/49-group-anagrams?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/49-group-anagrams?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/group-anagrams/](https://leetcode.cn/problems/group-anagrams/)

字母异位词分组（LC 49）考察怎么设计哈希表的统一归类键。给每个单词生成 26 位字母频次签名当身份证，省去逐词排序开销，在 n 个最长为 k 的单词上达到 O(nk) 时间与 O(nk) 空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | hash | `O(nk)` | `O(nk)` |

## 题目核心要求

给你一组全由小写英文字母组成的单词，要求把所有互为「字母异位词」的单词分到同一组，最后把所有分组打包成二维列表返回。所谓字母异位词，就是两个单词用到的字母种类和每个字母出现的次数完全一样，只是排列顺序不同。

## 逐个比对为什么慢

看到要给一堆单词分组，很多人一开始会想着拿每个新单词，去跟已经建好的每一个分组代表词逐一比对，看看它们是不是异位词。

分组只有两三个时还看不出问题，一旦遇到几千个各不相同的单词，几乎每两个词都要互相核对一遍，时间开销立马炸锅。

## 发一张「零件身份证」

鱼皮平时整理「面试鸭」的英文词汇卡时也遇到过类似情况。像 `star`、`arts`、`rats` 这三个词，看起来长相各异，可一旦把字母零件全拆开摊在桌上，全都是 1 个 `a`、1 个 `r`、1 个 `s`、1 个 `t`。

要想把这些词一次性聚到同一个抽屉里，咱们只需要给每一类异位词造一张独一无二的「身份证」。

**只要两个词互为异位词，它们生成的身份证必须分毫不差，非异位词的身份证则绝对不能撞车。**

拿着这张身份证当哈希表的键，遍历单词时直接对号入座，归类就变成了 $O(1)$ 查表操作。

## 两种身份证思路对比

最省脑子的做法，是把每个单词里的字母按字典序重新排好。比如 `star` 和 `arts` 排完序都会变成 `arst`，代码几行就写完了，单个单词耗时 $O(k \log k)$。

如果面试官追问能不能连排序也省掉，咱们就可以端出进阶版的「26 位频次签名」。既然题目限定了只有 26 个小写字母，直接开一个长度为 `26` 的数组，把单词扫一遍数清每个字母出现几次，再把这 26 个数字拼成键就行，单个单词直接压到线性时间 $O(k)$。

## 拼接频次的暗坑

动手写 26 位频次签名时，千万别把 26 个数字无缝直接拼成字符串。

你想想看，假如字母 `b` 出现 `10` 次、`c` 出现 `0` 次，拼出来是 `100`；可另一个单词如果是 `b` 出现 `1` 次、`c` 出现 `0` 次、`d` 出现 `0` 次，拼出来也是 `100`，两个风马牛不相及的词直接撞车了。

解决办法非常省心，在每两个数字中间塞一个 `#` 分隔符（或者在 Python 这类语言里直接转成 26 元组当键），歧义立马消失。顺带一提，遇到空字符串 `""` 也会自然生成全零签名归到同一组，根本不用额外写特判。

## 手算推演示例

咱们拿单词列表 `["star", "arts", "moon", "rats", "tape", "peat"]` 来走一遍 26 位频次分组。

先读入 `star`，数出 `a`、`r`、`s`、`t` 各出现 `1` 次，其余字母都是 `0`。哈希表里还没有这张签名，于是新建第 1 个抽屉 `["star"]`。

接着读入 `arts`，算出来的 26 位频次签名和 `star` 一模一样，直接放进第 1 个抽屉，变成 `["star", "arts"]`。随后遇到 `moon`，它的签名是 `m` 出现 `1` 次、`n` 出现 `1` 次、`o` 出现 `2` 次，哈希表里查无此签，开辟第 2 个抽屉 `["moon"]`。

再往下读到 `rats`，签名再次命中第 1 组，抽屉扩充为 `["star", "arts", "rats"]`。最后 `tape` 和 `peat` 共享 `a`、`e`、`p`、`t` 各 `1` 次的签名，一起落进第 3 个抽屉 `["tape", "peat"]`。

全部扫完后，把哈希表里 3 个抽屉打包倒出来，就是最终分组结果。

**复杂度分析**: `O(nk)` / `O(nk)` — 假设一共有 n 个单词，单个单词最长为 k。统计每个单词的字符频次并拼接固定 26 位签名需要 O(k + 26) 也就是 O(k) 的时间，全部跑完总时间复杂度是 O(nk)。哈希表要存下所有单词和它们对应的键，所以额外空间复杂度也是 O(nk)。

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

**Q: 面试现场应该写「字母排序做键」还是「26 位频次计数做键」？**

如果单词普遍不长，字母排序法的实际运行速度很快，代码也短得不容易写错。要是面试官提醒你单词可能特别长，或者追问怎么把 O(nk log k) 优化到 O(nk)，你顺势切换到 26 位频次签名法，对复杂度的把控立马就体现出来了。

**Q: 如果输入字符串里包含中文或各种 Unicode 字符，不再局限于 26 个小写字母怎么办？**

一旦字符集变大了，长度为 26 的固定数组就装不下了。这时候最稳妥的办法是直接把字符串按字符码点排序后拼成键，或者先用哈希表统计字符频次，再把键值对按字符排好序序列化成统一字符串。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
