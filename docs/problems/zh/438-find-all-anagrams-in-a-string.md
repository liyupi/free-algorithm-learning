# #438 找到字符串中所有字母异位词 (Find All Anagrams in a String)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/438-find-all-anagrams-in-a-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/438-find-all-anagrams-in-a-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/find-all-anagrams-in-a-string/](https://leetcode.cn/problems/find-all-anagrams-in-a-string/)

找到字符串中所有字母异位词（LC 438）是定长滑动窗口经典题。用 26 位差值数组配非零计数器 differ，每步 O(1) 判满匹配，总耗时 O(n + m)，空间 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | sliding-window | `O(n + m)` | `O(1)` |

## 题目核心要求

给你一段较长的主串 s 和一段模式串 p（都只包含小写英文字母），要在主串里找出所有和 p 互为字母异位词的连续子串，最后按顺序返回这些子串在主串中的起始下标。

## 窗口锁死不用重头数

鱼皮在排查一段聊天日志 `s` 时，想把里面所有和关键词 `p` 字母零件完全相同、只是被打乱顺序的片段全找出来。

因为字母异位词的字数必须跟 `p` 一模一样，所以咱们要找的候选子串长度从一开始就锁死了，恰好等于 `p` 的长度 `m`。要是每往右移 1 个起点，就把这 `m` 个字符重新截出来排序或者重数频次，总耗时直接来到 $O(nm)$，长文本一下就扛不住。

把相邻两个长度为 `m` 的窗口上下一对齐，答案立马呼之欲出。窗口往右挪 1 格时，中间整整 `m - 1` 个字符纹丝不动，真正变脸的只有**最左边滑出去的那 1 个旧字符，和最右边滑进来的那 1 个新字符**。

所以只要在主串上推一个长度固定为 `m` 的滑动窗口，每一步做 1 次减法、1 次加法，就能实时同步字符频次。

## 差值账本省掉循环比对

光有滑动窗口还不够爽，常规写法每滑 1 步都要拿两个长度 `26` 的数组挨个槽位比一圈，其实咱们还能再精简一步。

只开 1 个长度为 `26` 的差值数组 `diff`，用 `diff[c]` 记录「当前窗口里字母 `c` 的个数，减去模式串 `p` 里字母 `c` 的个数」。再配 1 个整型计数器 `differ`，专门记着这 `26` 笔账里，目前还有几个字母没扯平（差值不为 `0`）。

**只要 `differ` 掉到了 `0`，说明 26 个字母的差值全归零了，当前窗口 100% 是合法的字母异位词！**

## 如何精准维护 `differ`

窗口每往右推 1 格，咱们分两步记账。

先处理左边滑出去的字符，如果它滑出前差值刚好是 `1`，减 1 之后就扯平归零了，于是把 `differ` 减 1；如果它滑出前差值本来是 `0`，减 1 之后反而打破平衡变成 `-1`，于是把 `differ` 加 1。

再对称处理右边滑进来的字符，加 1 前差值是 `-1` 就让 `differ` 减 1，加 1 前是 `0` 就让 `differ` 加 1。这套「先减后加」的记账法就算碰到滑出和滑入恰好是同一个字母，也能把 `differ` 精准还原。如果一上来主串 `s` 比模式串 `p` 还短，直接返回空列表收工就行。

## 手算推演示例

咱们拿主串 `s = "bacdabcd"` 和模式串 `p = "abc"` 亲手盯一遍 `differ` 怎么跳动。模式串长度 `m = 3`，先看第 1 个窗口 `[0, 2]` 也就是 `"bac"`，它和 `"abc"` 的字母个数分毫不差，`26` 个差值全为 `0`，因此 `differ = 0`，立刻记下起始下标 `0`。

窗口从下标 `0` 滑到 `1`（变成 `"acd"`），滑出 `b` 让 `diff[b]` 从 `0` 变 `-1`（`differ` 升到 `1`），滑入 `d` 让 `diff[d]` 从 `0` 变 `1`（`differ` 升到 `2`）。滑到 `2`（`"cda"`）时，滑出 `a` 再滑入 `a`，`differ` 先升到 `3` 又立刻回落到 `2`。

滑到 `3`（`"dab"`）时，滑出 `c` 让 `diff[c]` 变 `-1`（`differ` 升到 `3`），滑入 `b` 正好把 `diff[b]` 从 `-1` 拉回 `0`（`differ` 降回 `2`）。

接着滑到起始下标 `4`（窗口 `"abc"`），滑出 `d` 让 `diff[d]` 从 `1` 归零（`differ` 降到 `1`），滑入 `c` 让 `diff[c]` 从 `-1` 归零（`differ` 终于掉回 `0`），赶紧记下起始下标 `4`！

最后滑到下标 `5`（`"bcd"`），滑出 `a` 滑入 `d` 后 `differ` 回到 `2`。全串滑完，稳稳输出 `[0, 4]`。

**复杂度分析**: `O(n + m)` / `O(1)` — 初始化阶段扫过长度为 m 的模式串、主串前 m 个字符以及固定 26 个字母槽位，之后窗口把主串剩下的 n - m 个位置依次滑完，每步只做常数次判断，所以总时间复杂度为 O(n + m)。不算输出结果，只用了长度 26 的固定差值数组和几个整型变量，额外空间复杂度为 O(1)。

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

**Q: 每步比对两个长度 26 的数组，和用 `differ` 计数器相比差别真的大吗？**

如果字符集锁死在 26 个小写字母里，两种做法渐进复杂度都是 O(n + m)，不过 `differ` 把每一步的 26 次循环压缩成了 2 次常数判断。更厉害的是，万一面试官把题目升级成全 ASCII 甚至任意 Unicode 字符集，哈希表搭配 `differ` 照样稳居 O(n + m)，逐槽比对那套就直接失效了。

**Q: 这道题和「最小覆盖子串」都是滑动窗口查字符频次，为什么这题不用内层 while 收缩左边界？**

因为字母异位词要求子串长度严丝合缝等于模式串长度 `m`，一个多余字符都不能夹带，窗口宽度是固定死的，右边走 1 步左边就得同步跟 1 步。而「最小覆盖子串」允许窗口里掺杂无关字符，所以需要变长窗口配内层 while 使劲把左边多余部分挤出去。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
