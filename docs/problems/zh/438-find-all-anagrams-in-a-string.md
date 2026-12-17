# #438 找到字符串中所有字母异位词 (Find All Anagrams in a String)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/438-find-all-anagrams-in-a-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/438-find-all-anagrams-in-a-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/find-all-anagrams-in-a-string/](https://leetcode.cn/problems/find-all-anagrams-in-a-string/)

找到字符串中所有字母异位词（LC 438）是定长滑动窗口与频次差值计数的经典题。利用 26 位差值数组配合非零差值计数器 differ，每步仅需 O(1) 更新即可判断窗口匹配，在 O(n + m) 时间与 O(1) 额外空间内找出全部起始下标。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | sliding-window | `O(n + m)` | `O(1)` |

## 题目核心要求

给定一段较长的主串 `s` 和一段目标模式串 `p`（两者都只含小写英文字母），我们需要在主串里找出所有和 `p` 互为字母异位词的连续子串，并按顺序返回这些子串在主串中的起始下标。

由于字母异位词必须拥有完全相同的字符总数，我们要在主串 `s` 里寻找的候选子串长度一定是固定的，恰好等于模式串 `p` 的长度 `m`。如果采用朴素做法，每往右移动一个起点就重新截取长度为 `m` 的子串并排序或者重新统计字母频次，整体耗时就会达到 O(nm)，主串和模式串都很长时会明显吃力。

把相邻两个长度为 `m` 的窗口放在一起对照，我们马上就能发现优化的切入口：窗口往右滑动一格时，中间整整 `m - 1` 个字符纹丝不动，真正发生变化的只有最左边滑出的那一个旧字符，以及最右边滑进来的那一个新字符。这就意味着我们只需要维护一个长度为 `m` 的定长滑动窗口，每一步做一次减一和一次加一，就能把频次表同步到最新状态。

我们还可以再往前优化一步，连每次比较两个长度 26 的计数数组都省掉。具体做法是只开一个长度为 26 的差值数组 `diff`，用 `diff[c]` 表示「当前窗口里字母 `c` 的个数减去模式串 `p` 里字母 `c` 的个数」，再配上一个整型计数器 `differ`，专门统计 `diff` 里目前有多少个字母的差值还不为 0。只要 `differ` 恰好等于 0，就说明 26 个字母的频次分毫不差，当前窗口一定是一个合法的异位词。

每次窗口向右滑动时，我们先处理滑出的左端点字符：如果它滑出前差值是 `1`，减一后就会归零，所以 `differ` 减一；如果它滑出前差值是 `0`，减一后就会打破平衡变成 `-1`，所以 `differ` 加一。接着我们对滑入的右端点字符执行对称判断：加一前是 `-1` 就让 `differ` 减一，加一前是 `0` 就让 `differ` 加一。这样即使滑出和滑入恰好是同一个字母，先减后加也能准确还原 `differ` 的真实值。另外如果一开始主串比模式串还短，我们直接返回空列表即可。

## 手算推演示例

我们拿主串 `s = "bacdabcd"` 和模式串 `p = "abc"` 来跟踪 `differ` 的变化。模式串长度为 `3`，先看初始窗口 `[0, 2]` 即 `"bac"`，它和 `"abc"` 的字母个数完全一致，26 个差值全为 `0`，因此 `differ = 0`，我们立刻记录起始下标 `0`。

接下来窗口往右滑动。从下标 `0` 滑到 `1` 时，滑出 `b` 使 `diff[b]` 从 `0` 变为 `-1`（`differ` 升到 `1`），滑入 `d` 使 `diff[d]` 从 `0` 变为 `1`（`differ` 升到 `2`）。滑到 `2` 时，滑出 `a` 再滑入 `a`，`differ` 先变 `3` 又回到 `2`。滑到 `3` 时，滑出 `c` 使 `diff[c]` 变 `-1`（`differ` 变 `3`），滑入 `b` 使 `diff[b]` 从 `-1` 归零（`differ` 降到 `2`）。

当窗口滑到起始下标 `4`（子串 `"abc"`）时，滑出 `d` 使 `diff[d]` 从 `1` 归零（`differ` 降到 `1`），滑入 `c` 使 `diff[c]` 从 `-1` 归零（`differ` 降到 `0`），我们记录下标 `4`。最后一步滑到下标 `5`（`"bcd"`），滑出 `a` 滑入 `d` 使 `differ` 回到 `2`。遍历结束，返回 `[0, 4]`。

**复杂度分析**: `O(n + m)` / `O(1)` — 初始化阶段遍历长度 m 的模式串和前 m 个主串字符并遍历固定 26 槽数组，随后滑动阶段把剩余的 n - m 个位置逐一推进，每步都是严格的 O(1) 操作，总时间复杂度为 O(n + m)。除输出结果外只开辟长度为 26 的定长数组，空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def find_anagrams(s: str, p: str) -> List[int]:
    n, m = len(s), len(p)
    if n < m:
        return []
    diff = [0] * 26
    for i in range(m):
        diff[ord(s[i]) - 97] += 1
        diff[ord(p[i]) - 97] -= 1
    differ = sum(1 for x in diff if x != 0)
    res: List[int] = []
    if differ == 0:
        res.append(0)
    for i in range(n - m):
        out_idx = ord(s[i]) - 97
        if diff[out_idx] == 1:
            differ -= 1
        elif diff[out_idx] == 0:
            differ += 1
        diff[out_idx] -= 1

        in_idx = ord(s[i + m]) - 97
        if diff[in_idx] == -1:
            differ -= 1
        elif diff[in_idx] == 0:
            differ += 1
        diff[in_idx] += 1

        if differ == 0:
            res.append(i + 1)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findAnagrams(s, p) {
  const n = s.length;
  const m = p.length;
  if (n < m) return [];
  const diff = new Array(26).fill(0);
  for (let i = 0; i < m; i++) {
    diff[s.charCodeAt(i) - 97]++;
    diff[p.charCodeAt(i) - 97]--;
  }
  let differ = 0;
  for (let i = 0; i < 26; i++) {
    if (diff[i] !== 0) differ++;
  }
  const res = [];
  if (differ === 0) res.push(0);
  for (let i = 0; i < n - m; i++) {
    const outIdx = s.charCodeAt(i) - 97;
    if (diff[outIdx] === 1) differ--;
    else if (diff[outIdx] === 0) differ++;
    diff[outIdx]--;

    const inIdx = s.charCodeAt(i + m) - 97;
    if (diff[inIdx] === -1) differ--;
    else if (diff[inIdx] === 0) differ++;
    diff[inIdx]++;

    if (differ === 0) res.push(i + 1);
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function findAnagrams(s: string, p: string): number[] {
  const n = s.length;
  const m = p.length;
  if (n < m) return [];
  const diff = new Array<number>(26).fill(0);
  for (let i = 0; i < m; i++) {
    diff[s.charCodeAt(i) - 97]++;
    diff[p.charCodeAt(i) - 97]--;
  }
  let differ = 0;
  for (let i = 0; i < 26; i++) {
    if (diff[i] !== 0) differ++;
  }
  const res: number[] = [];
  if (differ === 0) res.push(0);
  for (let i = 0; i < n - m; i++) {
    const outIdx = s.charCodeAt(i) - 97;
    if (diff[outIdx] === 1) differ--;
    else if (diff[outIdx] === 0) differ++;
    diff[outIdx]--;

    const inIdx = s.charCodeAt(i + m) - 97;
    if (diff[inIdx] === -1) differ--;
    else if (diff[inIdx] === 0) differ++;
    diff[inIdx]++;

    if (differ === 0) res.push(i + 1);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<Integer> findAnagrams(String s, String p) {
        int n = s.length();
        int m = p.length();
        List<Integer> res = new ArrayList<>();
        if (n < m) return res;
        int[] diff = new int[26];
        for (int i = 0; i < m; i++) {
            diff[s.charAt(i) - 'a']++;
            diff[p.charAt(i) - 'a']--;
        }
        int differ = 0;
        for (int x : diff) {
            if (x != 0) differ++;
        }
        if (differ == 0) res.add(0);
        for (int i = 0; i < n - m; i++) {
            int outIdx = s.charAt(i) - 'a';
            if (diff[outIdx] == 1) differ--;
            else if (diff[outIdx] == 0) differ++;
            diff[outIdx]--;

            int inIdx = s.charAt(i + m) - 'a';
            if (diff[inIdx] == -1) differ--;
            else if (diff[inIdx] == 0) differ++;
            diff[inIdx]++;

            if (differ == 0) res.add(i + 1);
        }
        return res;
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
    vector<int> findAnagrams(string s, string p) {
        int n = static_cast<int>(s.size());
        int m = static_cast<int>(p.size());
        vector<int> res;
        if (n < m) return res;
        int diff[26] = {0};
        for (int i = 0; i < m; i++) {
            diff[s[i] - 'a']++;
            diff[p[i] - 'a']--;
        }
        int differ = 0;
        for (int x : diff) {
            if (x != 0) differ++;
        }
        if (differ == 0) res.push_back(0);
        for (int i = 0; i < n - m; i++) {
            int outIdx = s[i] - 'a';
            if (diff[outIdx] == 1) differ--;
            else if (diff[outIdx] == 0) differ++;
            diff[outIdx]--;

            int inIdx = s[i + m] - 'a';
            if (diff[inIdx] == -1) differ--;
            else if (diff[inIdx] == 0) differ++;
            diff[inIdx]++;

            if (differ == 0) res.push_back(i + 1);
        }
        return res;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func findAnagrams(s string, p string) []int {
	n, m := len(s), len(p)
	if n < m {
		return nil
	}
	var diff [26]int
	for i := 0; i < m; i++ {
		diff[s[i]-'a']++
		diff[p[i]-'a']--
	}
	differ := 0
	for _, x := range diff {
		if x != 0 {
			differ++
		}
	}
	var res []int
	if differ == 0 {
		res = append(res, 0)
	}
	for i := 0; i < n-m; i++ {
		outIdx := s[i] - 'a'
		if diff[outIdx] == 1 {
			differ--
		} else if diff[outIdx] == 0 {
			differ++
		}
		diff[outIdx]--

		inIdx := s[i+m] - 'a'
		if diff[inIdx] == -1 {
			differ--
		} else if diff[inIdx] == 0 {
			differ++
		}
		diff[inIdx]++

		if differ == 0 {
			res = append(res, i+1)
		}
	}
	return res
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 用两个长度 26 的数组每步比对一次，和用 `differ` 计数器相比差别大吗？**

在小写字母固定为 26 个的前提下，两种写法的渐进复杂度都是 O(n + m)，但 `differ` 版本把每步的 26 次循环缩减成了 2 次常数判断。更关键的是，如果面试官把字符集扩大到全 ASCII 甚至任意 Unicode 字符，用哈希表配合 `differ` 计数器依然能保持严格的 O(n + m)，而逐槽比对就会退化。

**Q: 这道题和「最小覆盖子串」都是窗口匹配字符频次，为什么这题不需要内层 while 收缩？**

因为字母异位词要求子串长度必须严格等于模式串长度 `m`，不能夹杂任何多余字符，所以窗口宽度是锁死的，右边界每前进一步，左边界就同步前进一步。而「最小覆盖子串」允许窗口里混入无关字符，所以需要变长窗口配合内层 while 尽量把左侧多余部分挤出去。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
