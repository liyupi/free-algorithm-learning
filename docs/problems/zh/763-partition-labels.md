# #763 划分字母区间 (Partition Labels)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/763-partition-labels?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/763-partition-labels?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/partition-labels/](https://leetcode.cn/problems/partition-labels/)

划分字母区间先用 26 位数组记下每个字母最后一次出现的下标，再从左到右扫描并不断把当前段右边界 end 撑到经过字母的最远末位，指针追上 end 立刻截断，时间 O(n)，空间 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | greedy | `O(n)` | `O(1)` |

## 题目核心要求

给你一条全是小写英文字母的字符串，要求把它切成尽量多段连续的片段，且每一种字母最多只能出现在其中一段里。请你按顺序返回每一段的长度。

## 同一字母绑成一整段

「鱼厂」排项目里程碑时，鱼皮手里有一串带字母标签的任务序列，想切成尽量多段各自独立交付，而且同一个字母标签的任务不能拆散分给两段。

要是每次试着切一刀就去核对左右两边有没有撞脸的字母，光检查重叠就会跑成 $O(n^2)$。

换个画面立马跟前面的「跳跃游戏」接上轨！假设字母 `'a'` 最早出现在下标 `0`、最后一次出现在下标 `8`，那不管怎么切，`0` 到 `8` 这一整段都必须死死绑在同一块里，中间绝对不能下刀。

要是在 `0` 到 `8` 中间又撞见了字母 `'b'`，而 `'b'` 最后一次露面在下标 `11`，那当前这段的终点线就被迫往右撑大到 `11`。

## 两趟线性扫描就能切完

沿着这个直观画面，只需要两趟轻快的遍历。第 1 趟先扫一遍整条字符串，用一个固定 26 格的数组 `lastPos` 记下每个小写字母**最后一次**出现的下标。因为后出现会自然覆盖旧值，扫完之后 `lastPos` 里存的准是每个字母最靠右的末位。

第 2 趟正式动手切片段。我们用 `start` 标出当前段的开头，用 `end` 标出当前段至少得撑到的右边界，一开始全设成 `0`。

每走到下标 `i`，就查一眼当前字母的末位 `lastPos[s[i]]`，拿它撑大边界 `end = Math.max(end, lastPos[s[i]])`。

**只要脚下的指针 `i` 刚好追平了 `end`，就说明 `start` 到 `i` 里见过的所有字母在后面彻底绝迹了！**

为了切出尽量多的段，这一刻就是最早也最稳妥的下刀点。我们把当前长度 `end - start + 1` 存进答案，再把下一段的起点推到 `start = i + 1`，继续往下切就行。

## 手算推演示例

用字符串 `"abacdedf"`（下标 `0` 到 `7`）亲手切一遍。第 1 趟先记好每个字母最靠右的位置，`'a'` 在 `2`、`'b'` 在 `1`、`'c'` 在 `3`、`'d'` 在 `6`、`'e'` 在 `5`、`'f'` 在 `7`。

第 2 趟初始化 `start = 0`、`end = 0`。`i = 0` 遇到 `'a'`，把 `end` 拉到 `2`；`i = 1` 遇到 `'b'`（末位 `1`），`end` 还是 `2`；`i = 2` 遇到 `'a'`（末位 `2`），刚好触发 `i === end (2)`！说明 `"aba"` 里的字母后面再也不出现了，立刻切下第 1 段长度 `2 - 0 + 1 = 3`，新起点 `start = 3`。

接着 `i = 3` 遇到 `'c'`（末位 `3`），`end` 变成 `3` 当场追平，切下长度 `1` 的单字母片段 `"c"`，新起点 `start = 4`。

往后走，`i = 4` 读到 `'d'` 把 `end` 拉到 `6`，`i = 5` 的 `'e'`（末位 `5`）撑不动它，走到 `i = 6` 终于追平 `end = 6`，切下长度 `6 - 4 + 1 = 3` 的 `"ded"`，新起点 `start = 7`。最后 `i = 7` 的 `'f'` 立刻截断出长度 `1`，最终返回 `[3, 1, 3, 1]`。

**复杂度分析**: `O(n)` / `O(1)` — 前后对长度为 n 的字符串各扫 1 趟，总时间复杂度严格是 O(n)。用来记录末位下标的数组 lastPos 固定只有 26 格，不随字符串变长而变大，所以额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def partition_labels(s: str) -> list[int]:
    last_pos = {ch: i for i, ch in enumerate(s)}
    result: list[int] = []
    start = 0
    end = 0

    for i, ch in enumerate(s):
        if last_pos[ch] > end:
            end = last_pos[ch]
        if i == end:
            result.append(end - start + 1)
            start = i + 1
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function partitionLabels(s) {
  const lastPos = new Array(26).fill(0);
  const base = "a".charCodeAt(0);
  for (let i = 0; i < s.length; i++) {
    lastPos[s.charCodeAt(i) - base] = i;
  }

  const result = [];
  let start = 0;
  let end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, lastPos[s.charCodeAt(i) - base]);
    if (i === end) {
      result.push(end - start + 1);
      start = i + 1;
    }
  }
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function partitionLabels(s: string): number[] {
  const lastPos: number[] = new Array(26).fill(0);
  const base = "a".charCodeAt(0);
  for (let i = 0; i < s.length; i++) {
    lastPos[s.charCodeAt(i) - base] = i;
  }

  const result: number[] = [];
  let start = 0;
  let end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, lastPos[s.charCodeAt(i) - base]);
    if (i === end) {
      result.push(end - start + 1);
      start = i + 1;
    }
  }
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public List<Integer> partitionLabels(String s) {
        int[] lastPos = new int[26];
        for (int i = 0; i < s.length(); i++) {
            lastPos[s.charAt(i) - 'a'] = i;
        }

        List<Integer> result = new ArrayList<>();
        int start = 0, end = 0;
        for (int i = 0; i < s.length(); i++) {
            end = Math.max(end, lastPos[s.charAt(i) - 'a']);
            if (i == end) {
                result.add(end - start + 1);
                start = i + 1;
            }
        }
        return result;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> partitionLabels(string s) {
        array<int, 26> lastPos{};
        int n = static_cast<int>(s.size());
        for (int i = 0; i < n; ++i) {
            lastPos[s[i] - 'a'] = i;
        }

        vector<int> result;
        int start = 0, end = 0;
        for (int i = 0; i < n; ++i) {
            end = max(end, lastPos[s[i] - 'a']);
            if (i == end) {
                result.push_back(end - start + 1);
                start = i + 1;
            }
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

func partitionLabels(s string) []int {
	var lastPos [26]int
	for i := 0; i < len(s); i++ {
		lastPos[s[i]-'a'] = i
	}

	var result []int
	start, end := 0, 0
	for i := 0; i < len(s); i++ {
		if lastPos[s[i]-'a'] > end {
			end = lastPos[s[i]-'a']
		}
		if i == end {
			result = append(result, end-start+1)
			start = i + 1
		}
	}
	return result
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么把这道题当成「合并区间（第 56 题）」的特例也能算出一样的结果？**

把每种字母的 `[首次出现下标, 末次出现下标]` 看成一条线段，整道题就完全等价于「合并所有重叠线段，再输出每条最终线段的长度」。因为我们本身就是从左到右扫描字符，每条线段的左端点天然排好了序，直接省掉 `O(k log k)` 排序，拿一个指针维护最远右端点 `end` 就合并完了。

**Q: 如果输入包含中文、表情符号这类任意 Unicode 字符，代码要怎么改？**

把固定 26 格的数组 `lastPos` 换成动态哈希表（比如 JavaScript 的 `Map` 或 Java 的 `HashMap`）就能搞定。时间复杂度照样是 `O(n)`，空间复杂度变成 `O(U)`，其中 `U` 是字符串里实际出现过的不同字符种类数。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
