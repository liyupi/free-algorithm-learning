# #763 划分字母区间 (Partition Labels)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/763-partition-labels?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/763-partition-labels?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/partition-labels/](https://leetcode.cn/problems/partition-labels/)

划分字母区间先用 26 位数组预处理每个字母最后一次出现的下标，再从左到右扫描并不断用当前字符的末位扩张片段右边界 end，每当遍历指针追上 end 便立刻截断成段，时间 O(n)，空间 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | greedy | `O(n)` | `O(1)` |

## 题目核心要求

给定一条由小写英文字母组成的字符串，请你把它拆分成尽可能多段的连续片段，要求每一种字母最多只允许出现在其中一段里，并返回每一段的长度列表。

要把字符串划分成尽可能多的互不串门的片段，每一种字母都必须被完整地包进同一段里。如果采用最笨的办法，每试探一个断开位置就检查左右两边有没有共享的字母，光是检查重叠就要耗费大量重复扫描，时间复杂度会滑向 O(n²)。

其实只要把视角切换成「区间合并与最远边界」，这道题就会瞬间和跳跃游戏产生惊人的共鸣。想象字符串里的字母 'a'：如果它第一次出现在下标 0，最后一次出现在下标 8，那么无论如何划分，下标 0 到下标 8 这整段区域都必须紧紧绑在同一段里，绝对不能在中间断开。进一步看，在这个必须绑在一起的区间内部，如果又冒出了一个字母 'b'，而 'b' 最后一次出现在下标 11，那么当前这段片段的右边界就被迫继续向右撑大到 11。

沿着这个直观的画面，我们只需要两趟极其轻快的线性遍历就能拿到最优解。第一趟遍历整条字符串，用一个长度固定为 26 的整型数组 lastPos 记录每个小写字母最后一次露面的下标位置。因为每次遇到同一个字母都会覆盖更新，遍历结束后 lastPos 存的自然就是最靠右的末位下标。

第二趟遍历开始真正划分片段。我们用 start 标记当前片段的起点，用 end 标记当前片段至少必须延伸到的右边界，初始都设为 0。每走到下标 i，我们就查看当前字符 s[i] 的最后出现位置 lastPos[s[i]]，用它把右边界撑到 end = Math.max(end, lastPos[s[i]])。一旦遍历指针 i 终于追平了 end，这意味着从 start 到 i 这段区间里出现过的所有字母，它们在后面再也不会露面了！为了得到尽可能多的片段，此刻就是最早也最完美的截断时机：我们把片段长度 end - start + 1 记入答案，然后把新片段的起点推进到 start = i + 1，继续划分剩余部分。

## 手算推演示例

我们用字符串 "abacdedf"（下标 0 到 7）来手算一遍两趟扫描。第一趟预处理完各字母的最末出现下标：'a' 是 2、'b' 是 1、'c' 是 3、'd' 是 6、'e' 是 5、'f' 是 7。

第二趟初始化 start = 0、end = 0。i = 0 读到 'a'，end 扩张到 max(0, 2) = 2；i = 1 读到 'b'，末位是 1，end 保持 2；i = 2 读到 'a'，末位是 2，end 仍为 2。此刻 i === end (2)，说明 "aba" 里所有字母在后面都绝迹了！我们记录第一段长度 2 - 0 + 1 = 3，并将起点推进到 start = 3。

接着 i = 3 读到 'c'，末位就是 3，end 更新为 3 且立刻满足 i === end，于是立刻截断出长度为 3 - 3 + 1 = 1 的单字母片段 "c"，start 更新为 4。

继续向后，i = 4 读到 'd'，末位为 6，end 撑开到 6；i = 5 读到 'e'，末位为 5，end 保持 6；i = 6 读到 'd'，末位为 6，此刻 i === end (6)，记录长度 6 - 4 + 1 = 3（对应 "ded"），start 更新为 7。最后 i = 7 读到 'f'，末位 7 立刻满足 i === end，记录长度 1（对应 "f"）。最终返回 [3, 1, 3, 1]。

**复杂度分析**: `O(n)` / `O(1)` — 算法对长度为 n 的字符串前后各执行一次线性遍历，时间复杂度严格为 O(n)。辅助数组 lastPos 长度恒定为 26 个英文字母槽位，不随输入规模增长，因此除输出列表外的辅助空间复杂度为 O(1)。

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

**Q: 为什么把这道题看成「合并区间（第 56 题）」的特例也能得出完全相同的结果？**

把每种字母的 [首次出现下标, 末次出现下标] 视作一条线段，原问题就完全等价于「合并所有相互重叠的线段并输出每条最终线段的长度」。由于我们按字符从左到右遍历，每条线段的左端点已经天然有序，因此省去了 O(k log k) 排序，直接用单指针维护最远右端点 end 就完成了区间合并。

**Q: 如果输入字符串包含任意 Unicode 字符而不仅是小写字母，代码应该怎么调整？**

只需把长度为 26 的固定数组 lastPos 替换为动态哈希表（例如 JavaScript 的 Map 或 Java 的 HashMap）即可。时间复杂度依然保持线性 O(n)，空间复杂度变为 O(U)，其中 U 是输入字符串里实际出现的不同字符种类数。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
