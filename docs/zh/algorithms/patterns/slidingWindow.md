# 滑动窗口 (Sliding Window)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

滑动窗口（Sliding Window），用左右双指针维护动态区间，单次遍历把 O(n²) 暴力子串/子数组查找降到 O(n)。它的典型时间复杂度为 O(n)，空间复杂度为 O(k)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(k)` | `O(n)` |

![滑动窗口 Whiteboard Diagram](../../../../assets/whiteboard/slidingWindow-zh.jpg)

## 夜市美食街的打卡挑战

周末晚上，鱼皮逛进了一条笔直的夜市美食街，路边并排摆着一溜小吃摊，每家只卖一种特色风味。用字母来代表不同风味，从左到右依次是 `"abcbda"`。

鱼皮想挑战一项打卡任务，顺着街道连续往前走，中间不能跳过任何一家摊位，也不能吃到重复的风味，最多能连吃几家？

你可以想象手里举着一个能自由拉伸、也能随时收紧的长方形取景框。右边框往右推，就把前面一家新摊位框进视野；左边框往右拉，就把最前面看过的摊位移出视野。

在代码里，这个不断向右移动的取景框就是**滑动窗口（Sliding Window）**。我们只需要两个下标 `left` 和 `right`，就能精准框住当前这段连续区间 `[left, right]`。

## 暴力做法到底慢在哪

在直接上滑动窗口之前，先跟着最朴素的直觉走一遍，看看暴力枚举到底浪费在哪里。面对 `"abcbda"`，大家最容易想到把每个位置都当成起点，挨个往后试探。

从下标 `0` 的 `'a'` 出发，你会依次经过 `"a"`、`"ab"`、`"abc"`，直到撞上位置 `3` 的 `'b'` 发现重复，记下起点 `0` 的最好成绩是 `3`。

接着，暴力做法会把刚才的记忆清个精光，退回下标 `1` 的 `'b'` 重新起步，再一次检查 `'b'` 和 `'c'`，又一次在下标 `3` 的 `'b'` 处撞墙，拿到长度 `2`，然后继续退回下标 `2` 重来。

停下来想想刚才那一步，是不是特别冤枉？

第一轮探索 `"abc"` 时，我们已经确认下标 `0` 到 `2` 之间没有任何重复，它里面的 `"bc"` 天然也不可能有重复。可暴力做法把这份验证好的情报全扔掉了，傻傻退回下标 `1` 重查一遍。要是这条街有十万家摊位，来回倒退就会触发 $O(n^2)$ 次比较，程序当场超时。

## 为什么右边界不用回头

滑动窗口的精明之处，就是绝不做重复劳动。回到刚才卡住的瞬间，取景框正框着 `[0, 2]`（`"abc"`），右边框 `right` 刚准备向右吃进下标 `3` 的 `'b'`，发现框里已经躺着一个旧 `'b'` 挡路了。

这时候压根不用把 `right` 退回去重扫，站在原地把左边框 `left` 往右挪就行。

原来的 `[0, 2]` 内部本来就没重复，踢掉最左边的 `'a'` 后，剩下的 `[1, 2]`（`"bc"`）照样不会内部冲突。既然挡路的只有下标 `1` 那个旧 `'b'`，我们再把 `left` 右移一步把旧 `'b'` 请出去，窗口变成 `[2, 2]`（`"c"`），冲突瞬间解除！新来的 `'b'` 顺顺当当进框，组成合法的 `[2, 3]`（`"cb"`）。

看看两个指针一辈子的轨迹，右指针 `right` 从 `0` 走到 `n - 1` 从没回过头，左指针 `left` 也只往右挪。

**每个元素最多进框一次、出框一次，总移动步数严格不超过 $2n$。**

这就是为什么滑动窗口代码里写着 `for` 套 `while`，最终时间复杂度依然稳稳是 $O(n)$。

## 一步步手算演示

准备一个集合 `seen` 记录框里当前的字符，初始 `left = 0`、历史最长纪录 `best = 0`，让 `right` 从 `0` 走到 `5`，把每一步的变化拆开看清楚。

| 步骤 | `right` 与新字符 | 是否冲突及左边界收缩过程 | 收缩后的 `left` | 当前合法窗口 | 当前长度与 `best` |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `right = 0`（`'a'`） | 不冲突，直接加入 `'a'` | `0` | `"a"`（`[0..0]`） | 长度 `1`，`best = 1` |
| 第 2 步 | `right = 1`（`'b'`） | 不冲突，直接加入 `'b'` | `0` | `"ab"`（`[0..1]`） | 长度 `2`，`best = 2` |
| 第 3 步 | `right = 2`（`'c'`） | 不冲突，直接加入 `'c'` | `0` | `"abc"`（`[0..2]`） | 长度 `3`，`best = 3` |
| 第 4 步 | `right = 3`（`'b'`） | 冲突！依次移除 `'a'` 与旧 `'b'`，再加入新 `'b'` | `2` | `"cb"`（`[2..3]`） | 长度 `2`，`best = 3` |
| 第 5 步 | `right = 4`（`'d'`） | 不冲突，直接加入 `'d'` | `2` | `"cbd"`（`[2..4]`） | 长度 `3`，`best = 3` |
| 第 6 步 | `right = 5`（`'a'`） | 不冲突，直接加入 `'a'` | `2` | `"cbda"`（`[2..5]`） | 长度 `4`，`best = 4` |

重点回味一下第 4 步。新来的 `'b'` 撞上集合里已有的 `'b'` 时，`while` 循环连着移除了 `'a'` 和旧 `'b'`，`left` 顺势从 `0` 推到了 `2`，直到集合里清干净才把新 `'b'` 放进去。

紧接着第 5 步和第 6 步一路顺滑扩张到 `"cbda"`，把最终答案刷新到了 `4`。

## 两种常见窗口形态

看懂取景框怎么滑之后，刷题和面试里遇到的滑动窗口基本都落在下面两种形态里，顺手还能把新手最容易写错的「答案到底更新在哪」一次理清。

### 固定长度的窗口

还是那条夜市美食街，这回我们盯紧每家摊位的价格标签 `[2, 3, 1, 2, 4, 3]`。假如你想知道连续经过任意 `3` 家摊位，花掉的总金额最高是多少，该怎么算？

套上一个宽度锁死为 `3` 的取景框就特别轻松。先算出前 `3` 家 `[2, 3, 1]` 的总和 `6`。

当取景框整体向右滑一格盖住 `[3, 1, 2]` 时，中间的 `3` 和 `1` 压根没出框！只需要把新进来的右边价格 `2` 加上，再减去滑出去的左边价格 `2`，在 $O(1)$ 内就拿到新总和 `6`。

继续右滑盖住 `[1, 2, 4]` 得 `6 + 4 - 3 = 7`，再滑到 `[2, 4, 3]` 得 `7 + 3 - 1 = 9`。全程连内层 `while` 都用不上，每一步只做一加一减。

### 长度会变的窗口

窗口宽度不固定时，新手往往能写出外层 `for` 和内层 `while`，却总在最后一步犯迷糊，更新答案 `best` 到底该写在 `while` 外面还是里面？

其实不用死背，只要问自己一句，**窗口在什么时候才算满足条件？**

做**求最长合法窗口**的题（比如刚才的无重复字符最长子串），只有窗口「违规」了才被迫收缩 `left`。待在 `while` 里面时窗口还是坏的，只有等 `while` 跑完、窗口重新变合法的那一刻，才能放心地在循环**外面**更新 `best = Math.max(best, right - left + 1)`。

做**求最短达标窗口**的题，逻辑刚好反过来。继续拿价格数组 `[2, 3, 1, 2, 4, 3]` 举个例子，鱼皮手里有张「满 `7` 元立减」的券，想挑出总价至少 `7` 元、但经过摊位**最少**的连续一段（这就是经典的 LeetCode 209）。

只要窗口总和还不够 `7` 元，只能让右边界继续扩张。一旦总和冲到了 `7` 元及以上，当前窗口就已经「达标」了！这时候趁它还达标，赶紧收紧左边界试试踢掉最左边那家摊位后还能不能保住 `7` 元。

拿 `[2, 3, 1, 2, 4, 3]`、目标 `target = 7` 走一遍，立刻就能感受到在循环里面记答案的节奏。

| 步骤 | 右边界加入元素 | 当前窗口与总和 | `while (sum >= 7)` 内部记录并收缩的过程 |
| --- | --- | --- | --- |
| 第 1–3 步 | 依次加入 `2, 3, 1` | `[2, 3, 1]`，和为 `6` | 未达标，继续向右扩张 |
| 第 4 步 | 加入 `2` | `[2, 3, 1, 2]`，和为 `8` | 达标！记下长度 `4`，移出 `2` 后剩 `[3, 1, 2]`（和 `6`），退出收缩 |
| 第 5 步 | 加入 `4` | `[3, 1, 2, 4]`，和为 `10` | 达标！记下长度 `4`，移出 `3` 后剩 `[1, 2, 4]`（和 `7`）仍达标！记下长度 `3`，移出 `1` 后剩 `[2, 4]`（和 `6`），退出收缩 |
| 第 6 步 | 加入 `3` | `[2, 4, 3]`，和为 `9` | 达标！记下长度 `3`，移出 `2` 后剩 `[4, 3]`（和 `7`）仍达标！记下长度 `2`，移出 `4` 后剩 `[3]`（和 `3`），退出收缩 |

你看，只有待在 `while (sum >= 7)` **里面**时窗口才达标，一旦退出循环总和就掉回 `7` 以下了。所以求最短达标窗口时，必须先在 `while` **内部**更新 `best = Math.min(best, right - left + 1)`，再把左边界移出窗口。

| 窗口类型 | 什么时候移动左边界 `left` | 什么时候更新最终答案 | 经典代表题目 |
| --- | --- | --- | --- |
| 固定长度窗口 | 窗口长度超过 `k` 时向右挪动 `1` 格 | 窗口长度刚好等于 `k` 时更新 | 定长子串中元音的最大数目（LC 1456） |
| 可变长度·求最长合法 | 窗口变得不合法时用 `while` 持续收缩 | `while` 结束、窗口重新合法后在外部更新 | 无重复字符的最长子串（LC 3） |
| 可变长度·求最短达标 | 窗口已经达标时用 `while` 持续尝试压短 | 待在 `while` 内部、窗口仍达标时先更新再收缩 | 长度最小的子数组（LC 209）、最小覆盖子串（LC 76） |

## 滑动窗口什么时候失效

刚学会滑动窗口，最容易犯的毛病就是见到连续子数组题就往上套。其实滑动窗口成立背后有一条铁前提，就是**单调性**。

右边界往右扩，窗口里的指标必须朝同一个方向变（比如全是非负数，多加一个数总和一定变大或不变）；左边界往右缩，指标必须朝反方向退回来。

一旦数组里混进了**负数**，单调性当场就塌了。拿 4 个数 `[1, 2, -5, 4]` 来找「和至少为 `4` 的最短连续子数组」，如果硬套刚才的模板，右指针扫过去窗口和依次是 `1`、`3`、`-2`、`2`，从头到尾压根没到过 `4`！

循环跑完程序会直接汇报无解，可肉眼一眼就能看到末尾那个 `[4]` 明明达标了。罪魁祸首就是中间的 `-5` 把总和往下拽，导致窗口不知道该什么时候提前扔掉前面拖后腿的元素。

遇到含负数的子数组求和题，果断换工具。求「和恰好等于 `k` 的子数组个数」（LeetCode 560）请改用**前缀和配合哈希表**；求「含负数且和至少为 `k` 的最短子数组」（LeetCode 862）则升级成**前缀和配合单调双端队列**。

顺便提醒一句审题细节，滑动窗口只处理元素紧挨着的「连续子数组」或「连续子串」。如果题目允许跳着选元素（也就是「子序列」），一般就该去想动态规划或贪心了。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def length_of_longest_substring(s: str) -> int:
    seen: set[str] = set()
    left = best = 0
    for right, ch in enumerate(s):
        while ch in seen:
            seen.remove(s[left])
            left += 1
        seen.add(ch)
        best = max(best, right - left + 1)
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 3: 无重复字符的最长子串
function lengthOfLongestSubstring(s) {
  const seen = new Set();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }
    seen.add(s[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function lengthOfLongestSubstring(s: string): number {
  const seen = new Set<string>();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left++]);
    }
    seen.add(s[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SlidingWindow {
    public static int lengthOfLongestSubstring(String s) {
        Set<Character> seen = new HashSet<>();
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            while (seen.contains(c)) {
                seen.remove(s.charAt(left++));
            }
            seen.add(c);
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <unordered_set>
#include <algorithm>

int lengthOfLongestSubstring(const std::string& s) {
    std::unordered_set<char> seen;
    int left = 0, best = 0;
    for (int right = 0; right < (int)s.size(); ++right) {
        while (seen.count(s[right])) seen.erase(s[left++]);
        seen.insert(s[right]);
        best = std::max(best, right - left + 1);
    }
    return best;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func LengthOfLongestSubstring(s string) int {
	seen := make(map[byte]bool)
	left, best := 0, 0
	for right := 0; right < len(s); right++ {
		for seen[s[right]] {
			delete(seen, s[left])
			left++
		}
		seen[s[right]] = true
		if cur := right - left + 1; cur > best {
			best = cur
		}
	}
	return best
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <string.h>

int lengthOfLongestSubstring(const char *s) {
    int freq[128] = {0}, left = 0, best = 0;
    int n = (int)strlen(s);
    for (int right = 0; right < n; right++) {
        freq[(unsigned char)s[right]]++;
        while (freq[(unsigned char)s[right]] > 1) {
            freq[(unsigned char)s[left++]]--;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    return best;
}
```

</details>

## 配套 LeetCode 真题

- [#3 无重复字符的最长子串](https://leetcode.cn/problems/longest-substring-without-repeating-characters/) (Medium)
- [#76 最小覆盖子串](https://leetcode.cn/problems/minimum-window-substring/) (Hard)
- [#209 长度最小的子数组](https://leetcode.cn/problems/minimum-size-subarray-sum/) (Medium)
- [#438 找到字符串中所有字母异位词](https://leetcode.cn/problems/find-all-anagrams-in-a-string/) (Medium)

## 常见问题 (FAQ)

**Q: 滑动窗口代码里明明是 for 循环套着 while 循环，为什么时间复杂度不是 O(n²) 而是 O(n)？**

评估复杂度不能只数循环层数，而要看指针总共移动了多少次。在整个算法执行过程中，右指针 right 从 0 走到 n-1 最多走 n 步，左指针 left 也只向右收缩、绝不后退，同样最多走 n 步。每个元素最多进入窗口 1 次、移出窗口 1 次，总操作次数严格不超过 2n，因此均摊时间复杂度是 O(n)。

**Q: 数组里有负数时为什么不能用滑动窗口？应该改用什么算法？**

滑动窗口依赖单调性：右扩让窗口和增大、左缩让窗口和减小。一旦存在负数，右扩可能让总和变小、左缩反而可能让总和变大，导致你无法判断该不该收缩左边界（例如 [1, 2, -5, 4] 找和 >= 4 会直接漏解）。如果求「和恰好等于 k 的子数组个数」，应改用前缀和配合哈希表（LC 560）；如果求「和至少为 k 的最短子数组」，应改用前缀和配合单调双端队列（LC 862）。

**Q: 做可变长度滑动窗口题时，更新答案的代码到底该写在 while 循环里面还是外面？**

只要看「窗口在什么时候是合法的」就能一眼分清。求最长合法窗口时，while 循环负责把不合法的窗口修回合法，因此要在 while 循环结束后的外部更新最大值；求最短达标窗口时，while 循环是在窗口已经达标的前提下尝试继续缩短，一旦退出循环窗口就不达标了，因此必须在 while 循环内部先记录最小值再收缩左边界。

**Q: 滑动窗口和普通双指针有什么区别？面试时怎么快速分辨？**

滑动窗口本质上是「同向移动的双指针」的一个高频特例，它始终围绕区间 [left, right] 内部所有元素的聚合状态（比如总和、字符频次、种类数）做动态维护，专门解决连续子数组和连续子串问题。而广义的双指针还包括从两端往中间靠拢的对撞指针（如两数之和、盛最多水的容器），以及用于原地修改或链表找环的快慢指针。

**Q: 用哈希表记录字符最后一次出现的位置，能让「无重复字符的最长子串」写得更快吗？**

可以。用集合 Set 时，左指针需要一步步向右移除旧字符；如果改用哈希表记录每个字符最近出现的下标，遇到重复字符时可以把 left 直接跳到 lastIndex + 1。不过一定要写成 left = Math.max(left, lastIndex + 1)，防止遇到窗口左侧早已淘汰的陈旧下标时把 left 往回拉。

**Q: 滑动窗口在真实后端和网络工程里有哪些典型应用？**

最经典的两大场景是 TCP 协议的流量控制与拥塞控制，以及高并发 API 网关的滑动窗口限流器（例如限制同一用户在任意连续 60 秒内最多发起 100 次请求）。此外，实时风控监控与流式指标计算（如 Flink 计算过去 5 分钟的滑动平均延迟）也广泛使用固定或滑动时间窗口。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
