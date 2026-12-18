# 滑动窗口 (Sliding Window)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

滑动窗口是用左右两个同向移动的指针维护一段动态连续区间，在单次扫描里把子数组和子串的暴力搜索从 $O(n^2)$ 降到 $O(n)$ 的高频算法模式。它的核心特点在于右边界负责纳入新元素、左边界负责按需剔除旧元素，每次滑动都只增量更新状态而不用推倒重算。

日常开发中的 TCP 流量控制、API 网关防刷限流以及实时监控滚动均值统计，底层全都依赖滑动窗口思想。

刚开始刷子串和子数组题的同学，最先要牢记的核心直觉是「单调扩张加按需收缩」。只要窗口满足合法性随长度单调变化，左右两个指针各走一遍数组，就能稳稳跑出线性速度。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(k)` | `O(n)` |

![滑动窗口 Whiteboard Diagram](../../../../assets/whiteboard/slidingWindow-zh.jpg)

## 夜市美食街的打卡挑战

周末晚上，鱼皮逛进了一条笔直的夜市美食街，路边并排摆着一溜小吃摊，每家只卖一种特色风味。用字母代表不同风味，从左到右排成 `"abcbda"`。

鱼皮想挑战一项打卡任务，顺着街道连续往前走，中间不能跳过任何一家摊位，也不能吃到重复的风味，最多能连吃几家？

如果按最直觉的笨办法来算，大家会把每个位置都当成起点，逐家往后试探。从位置 `0` 的 `'a'` 出发，走到位置 `3` 撞见重复的 `'b'` 停下来记下长度 `3`；接着又倒回位置 `1` 重新从零开始往后数。一旦街道拉长到十万家摊位，嵌套循环的计算量就会飙到 $O(n^2)$ 甚至 $O(n^3)$，程序立刻超时。

其实仔细想想，刚才走到位置 `3` 撞见重复的 `'b'` 时，中间的 `"bc"` 明明已经确认互不重复了，直接丢掉重数实在太冤。

你可以想象手里举着一个长方形取景框，把当前正在打卡的连续摊位框在里面。右边框往右推一格，新摊位就进了框；一旦框里出现重复风味，就把左边框顺着往右收，直到把前面那家冲突的 `'b'` 移出视野为止。

在代码里，这个不断向右滑动的取景框就是**滑动窗口（Sliding Window）**。我们只需要左右两个下标 `left` 和 `right`，就能精准框住当前这段连续区间 `[left, right]`。

## 定长与不定长窗口的底层直觉

为了把窗口增量更新的省力之处看透，我们可以把滑动窗口分成「定长窗口」和「不定长窗口」两种基本形态。

![不定长滑动窗口在 "abcbda" 中遇重复字符 b 时右扩左缩恢复合法](../../../../assets/whiteboard/slidingWindow-variable-shrink-zh.jpg)

最容易上手的是定长窗口。假设要从数组 `[2, 1, 5, 1, 3, 2, 4]` 里找出长度固定为 `3` 的最大连续子数组和，你可以对照页面上方的白板示意图来感受。当窗口从 `[1, 5, 1]`（窗口和为 `7`）向右挪动一格变成 `[5, 1, 3]` 时，中间重叠的 `5` 和 `1` 压根没变，只要减去滑出左边的 `1`、加上滑进右边的 `3`，用 `7 - 1 + 3 = 9` 一步 $O(1)$ 就算出了新窗口和。

不定长窗口则更灵活，多用于寻找「满足条件的最长子串」或者「满足条件的最短子数组」。我们拿前面的 `"abcbda"` 走一遍完整过程，亲眼看看左右指针是怎么默契配合的。

| 步骤 | 右指针 `right`（新进字符） | 窗口是否合法 | 左指针 `left` 收缩动作 | 稳定后的窗口 | 历史最长长度 |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `0`（`'a'`） | 无重复 | 保持 `0` | `"a"` | `1` |
| 第 2 步 | `1`（`'b'`） | 无重复 | 保持 `0` | `"ab"` | `2` |
| 第 3 步 | `2`（`'c'`） | 无重复 | 保持 `0` | `"abc"` | `3` |
| 第 4 步 | `3`（`'b'`） | `'b'` 重复 | 移出 `'a'`、`'b'`，`left` 停在 `2` | `"cb"` | `3` |
| 第 5 步 | `4`（`'d'`） | 无重复 | 保持 `2` | `"cbd"` | `3` |
| 第 6 步 | `5`（`'a'`） | 无重复 | 保持 `2` | `"cbda"` | `4` |

很多新手第一次看见滑动窗口代码里写着「`for` 循环套一个 `while` 循环」，心里都会咯噔一下，这难道不是 $O(n^2)$ 吗？

别被代码缩进骗了。估算复杂度要看指针走过的总步数。整段程序跑下来，`right` 从 `0` 走到 `n - 1` 走了 $n$ 步，`left` 也只往右走绝不回头，全程累计最多也只走 $n$ 步。两个指针加起来总移动次数不会超过 $2n$，所以均摊时间复杂度是实打实的线性 $O(n)$。

**只要左右两个指针都只朝前走绝不后退，外层套内层的双层循环总步数依然被死死锁在 $2n$ 以内。**

我们可以把几种常见滑动窗口变体的时间和空间开销汇总成一张速查表，方便对照选用。

| 窗口类型 | 典型代表问题 | 维护状态常用结构 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- | --- |
| 暴力双层枚举 | 枚举全部起止下标并重算 | 无额外结构 | $O(n^2)$ 或 $O(n^3)$ | $O(1)$ |
| 定长滑动窗口 | 长为 $k$ 的最大子数组和、字母异位词 | 累加变量或定长频次数组 | $O(n)$ | $O(1)$ 或 $O(|\Sigma|)$ |
| 不定长求最长 | 无重复字符的最长子串 | 哈希表或 ASCII 计数数组 | $O(n)$ | $O(|\Sigma|)$ |
| 不定长求最短 | 最小覆盖子串、和大于等于目标的最短子数组 | 双频次表加达标计数器 | $O(n)$ | $O(|\Sigma|)$ |

## 真实工程里滑动窗口都在干什么

滑动窗口绝不只是面试场上的解题套路，在网络通信、高并发后端和实时流计算里，它每天都在默默扛着海量流量。

![固定整点限流临界突刺对比滑动时间窗口平滑限流](../../../../assets/whiteboard/slidingWindow-rate-limiter-zh.jpg)

互联网基石之一的 TCP 协议就内置了滑动窗口流量控制。发送端把待发数据包排成一条长队，窗口大小由接收端的剩余缓冲区和网络拥塞状况共同决定。每收到接收端发回的一条确认回执，窗口左边界就向右滑过已确认的报文，右边界顺势把新数据包放行出去，既保证了高吞吐又不至于把对端内存冲爆。

到了高并发后端网关里，滑动窗口更是防刷限流的主力方案。像 [编程导航](https://www.codefather.cn) 和 [面试鸭](https://www.mianshiya.com) 的搜索接口，为了防爬虫恶意高频请求，通常要限制「任意连续 60 秒内最多调用 100 次」。如果采用简单的固定整点计数器，攻击者只要在第 59 秒打满 100 次、第 61 秒再打满 100 次，2 秒内就能轻松穿透双倍流量；换用基于 Redis 有序集合或环形时间桶的滑动窗口限流器，每次请求都只统计当前时刻往前推 60 秒的真实计数，就能把临界突刺压得服服帖帖。

在可观测性与实时监控领域，像 Prometheus、Apache Flink 和 Kafka Streams 都会持续消费服务器指标流。运维大盘上常见的「最近 5 分钟平均接口耗时」或「最近 1 分钟错误率曲线」，正是靠滑动窗口在每条新日志到达时减去过期桶、累加最新桶，用极低内存和 $O(1)$ 延迟实时刷新指标。

除此之外，在网络安全入侵检测和生物信息学序列比对中，扫描引擎也会用定长滑动窗口按字节或固定长度的基因片段顺次滑移，结合滚动哈希快速筛查恶意特征码和重复基因段。

## 滑动窗口和双指针怎么分清

刷题时大家最容易把滑动窗口和广义的双指针混在一起，甚至碰到带负数的子数组求和也想硬套滑动窗口结果直接翻车。

![纯正数保持单调性对比含负数打破滑动窗口缩窗前提](../../../../assets/whiteboard/slidingWindow-negative-trap-zh.jpg)

从本质上讲，滑动窗口是双指针在「连续子数组或连续子串」上的专门形态。滑动窗口要求左右指针同向往前推，保留原始顺序不排序，重点维护窗口内部的聚合信息；而广义双指针既包含排序后的两头对撞夹逼，也包含链表上的快慢指针。想系统梳理两者的适用边界，可以翻一翻 [滑动窗口 vs 双指针深度对比](https://algo.codefather.cn/compare/sliding-window-vs-two-pointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

这里有一个必须刻进骨子里的避坑前提，那就是**滑动窗口强依赖单调性**。

比如题目让你在全是正整数的数组里找「和等于 $k$ 的最短子数组」，右边界一扩，窗口和肯定变大；左边界一缩，窗口和肯定变小，单调性稳稳成立，滑动窗口一跑一个准。可一旦数组里混进了负数，右扩可能让总和变小、左缩反而让总和变大，你就完全不知道该扩还是该缩了。遇到包含负数的子数组和问题，一定要果断切换成 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 配合哈希表来解。

## 动手写出定长与不定长滑动窗口

理解了核心原理之后，我们分两步把滑动窗口最通用的两套代码模板亲手写出来。先拿定长窗口练熟「加新减旧」的节奏，再升级到不定长窗口处理动态收缩。

### 1、先写定长窗口的最大子数组和

定长窗口的结构非常规整，第一步先把前 `k` 个元素累加出初始窗口和，接着让右指针从 `k` 走到末尾，每一步都加上新进来的 `nums[right]`、减去刚好滑出去的 `nums[right - k]`，顺手刷新历史最大值。

下面这份多语言代码工坊支持六种主流语言切换，在 JavaScript 标签页点击「运行代码」即可立刻验证页面白板图上的 `[2, 1, 5, 1, 3, 2, 4]` 样例。

#### 💻 定长滑动窗口求长为 K 的最大子数组和

<details open>
<summary><b>Python</b></summary>

```python
def max_subarray_sum_k(nums: list[int], k: int) -> int:
    if len(nums) < k or k <= 0:
        return 0

    window_sum = sum(nums[:k])
    best = window_sum

    # 窗口右移一步：加新减旧 O(1)
    for right in range(k, len(nums)):
        window_sum += nums[right] - nums[right - k]
        if window_sum > best:
            best = window_sum
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function maxSubarraySumK(nums, k) {
  if (nums.length < k || k <= 0) return 0;

  // 先算出首个长为 k 的窗口和
  let windowSum = 0;
  for (let i = 0; i < k; i++) {
    windowSum += nums[i];
  }
  let best = windowSum;

  // 每次右移一格：加新进来的 nums[right]，减滑出去的 nums[right - k]
  for (let right = k; right < nums.length; right++) {
    windowSum += nums[right] - nums[right - k];
    if (windowSum > best) best = windowSum;
  }
  return best;
}

// 运行白板样例与边界自测
const r1 = maxSubarraySumK([2, 1, 5, 1, 3, 2, 4], 3); // [5, 1, 3] 和为 9
const r2 = maxSubarraySumK([-4, -1, -2, -5], 2);      // [-1, -2] 和为 -3
const r3 = maxSubarraySumK([10], 1);                  // 单元素 10
console.log("白板样例最大窗口和:", r1, "| 负数样例:", r2, "| 单元素:", r3);
console.log(r1 === 9 && r2 === -3 && r3 === 10 ? "✅ 定长滑动窗口自测全部通过" : "❌ 请检查窗口加减逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function maxSubarraySumK(nums: number[], k: number): number {
  if (nums.length < k || k <= 0) return 0;

  let windowSum = 0;
  for (let i = 0; i < k; i++) {
    windowSum += nums[i];
  }
  let best = windowSum;

  for (let right = k; right < nums.length; right++) {
    windowSum += nums[right] - nums[right - k];
    if (windowSum > best) best = windowSum;
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class FixedSlidingWindow {
    public static int maxSubarraySumK(int[] nums, int k) {
        if (nums.length < k || k <= 0) return 0;

        int windowSum = 0;
        for (int i = 0; i < k; i++) {
            windowSum += nums[i];
        }
        int best = windowSum;

        for (int right = k; right < nums.length; right++) {
            windowSum += nums[right] - nums[right - k];
            if (windowSum > best) best = windowSum;
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

int maxSubarraySumK(const std::vector<int>& nums, int k) {
    if (static_cast<int>(nums.size()) < k || k <= 0) return 0;

    int windowSum = 0;
    for (int i = 0; i < k; ++i) windowSum += nums[i];
    int best = windowSum;

    for (int right = k; right < static_cast<int>(nums.size()); ++right) {
        windowSum += nums[right] - nums[right - k];
        best = std::max(best, windowSum);
    }
    return best;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func MaxSubarraySumK(nums []int, k int) int {
	if len(nums) < k || k <= 0 {
		return 0
	}
	windowSum := 0
	for i := 0; i < k; i++ {
		windowSum += nums[i]
	}
	best := windowSum
	for right := k; right < len(nums); right++ {
		windowSum += nums[right] - nums[right-k]
		if windowSum > best {
			best = windowSum
		}
	}
	return best
}
```

</details>


### 2、再升级成不定长窗口的最长无重复子串

遇到不定长窗口，把整套逻辑记成四句固定节拍就不会乱，也就是「右元素进窗更新状态、趁着不合法持续缩左窗、确认合法后刷新答案、继续推进右指针」。

下面这份代码用哈希表记录窗口内每个字符当前出现的次数，专门解决 LeetCode 3 无重复字符的最长子串。你也可以点击「编辑代码」把字符计数升级成「记录字符上一次出现的下标」，体验 `left` 一步直跳的优化写法。

#### 💻 不定长滑动窗口解无重复字符的最长子串（LC 3）

<details open>
<summary><b>Python</b></summary>

```python
def length_of_longest_substring(s: str) -> int:
    count: dict[str, int] = {}
    left = 0
    best = 0

    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        while count[ch] > 1:
            out = s[left]
            count[out] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function lengthOfLongestSubstring(s) {
  const count = new Map();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    count.set(ch, (count.get(ch) || 0) + 1);

    // 只要新进来的字符导致重复，就持续向右收缩左边界
    while (count.get(ch) > 1) {
      const out = s[left];
      count.set(out, count.get(out) - 1);
      left++;
    }

    // 退出 while 时窗口 [left, right] 一定合法，刷新最大长度
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// 运行多组边界自测
const c1 = lengthOfLongestSubstring("abcbda");   // "cbda" -> 4
const c2 = lengthOfLongestSubstring("abcabcbb"); // "abc"  -> 3
const c3 = lengthOfLongestSubstring("bbbbb");    // "b"    -> 1
const c4 = lengthOfLongestSubstring("");         // ""     -> 0
console.log("测试结果:", { abcbda: c1, abcabcbb: c2, bbbbb: c3, empty: c4 });
console.log(c1 === 4 && c2 === 3 && c3 === 1 && c4 === 0 ? "✅ 不定长滑动窗口自测全部通过" : "❌ 请检查缩窗边界");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function lengthOfLongestSubstring(s: string): number {
  const count = new Map<string, number>();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    count.set(ch, (count.get(ch) ?? 0) + 1);

    while ((count.get(ch) ?? 0) > 1) {
      const out = s[left];
      count.set(out, (count.get(out) ?? 0) - 1);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.HashMap;
import java.util.Map;

public class LongestUniqueSubstring {
    public static int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> count = new HashMap<>();
        int left = 0, best = 0;

        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            count.put(ch, count.getOrDefault(ch, 0) + 1);

            while (count.get(ch) > 1) {
                char out = s.charAt(left);
                count.put(out, count.get(out) - 1);
                left++;
            }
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
#include <algorithm>
#include <string>
#include <unordered_map>

int lengthOfLongestSubstring(const std::string& s) {
    std::unordered_map<char, int> count;
    int left = 0, best = 0;

    for (int right = 0; right < static_cast<int>(s.size()); ++right) {
        char ch = s[right];
        ++count[ch];
        while (count[ch] > 1) {
            --count[s[left]];
            ++left;
        }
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
	count := make(map[byte]int)
	left, best := 0, 0

	for right := 0; right < len(s); right++ {
		ch := s[right]
		count[ch]++
		for count[ch] > 1 {
			count[s[left]]--
			left++
		}
		if cur := right - left + 1; cur > best {
			best = cur
		}
	}
	return best
}
```

</details>


## 常见滑动窗口变种与下一步路线

把基础定长与不定长模板写顺手之后，面试里还会经常碰到三款高频进阶变种。

第一种是**求最短覆盖窗口**（以最小覆盖子串为代表）。和求最长窗口刚好反过来，求最长是在「窗口不合法时」收缩左边界、出循环后更新答案；求最短则是在「窗口已经合法时」尽量收缩左边界，一边在 `while` 里尝试刷新更短答案，一边把多余字符踢出去。

第二种是**带窗口极值查询的滑动窗口**。普通加减计数在元素滑出时可以直接扣掉，可如果窗口问的是「当前窗口里的最大值」，最大值一旦滑出就没法靠减法推算新老大，这时候需要升级成 [单调队列](https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第三种是**「恰好 $K$ 个」转化技巧**。有些题目要求统计「恰好包含 $K$ 种不同数字的子数组个数」，直接维护恰好等于 $K$ 很难判断何时缩窗，但「至多包含 $K$ 种」完全满足单调性。把原问题拆成 `atMost(K) - atMost(K - 1)`，就能直接复用最基础的不定长窗口秒杀。

趁着现在对左右指针的滑动节拍记忆最清晰，建议你按这条路线顺势巩固。

下一步先去吃透 [双指针技巧](https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [单调队列](https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把同向窗口、相向夹逼和窗口极值三块拼图彻底连起来。接着立刻刷两道站内精选真题检验手感，先做 [无重复字符的最长子串](https://algo.codefather.cn/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固不定长模板，再做 [找到字符串中所有字母异位词](https://algo.codefather.cn/problems/438-find-all-anagrams-in-a-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [最小覆盖子串](https://algo.codefather.cn/problems/76-minimum-window-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 完成进阶通关。

## 配套 LeetCode 真题

- [#3 无重复字符的最长子串](https://leetcode.cn/problems/longest-substring-without-repeating-characters/) (Medium)
- [#438 找到字符串中所有字母异位词](https://leetcode.cn/problems/find-all-anagrams-in-a-string/) (Medium)
- [#76 最小覆盖子串](https://leetcode.cn/problems/minimum-window-substring/) (Hard)
- [#209 长度最小的子数组](https://leetcode.cn/problems/minimum-size-subarray-sum/) (Medium)
- [#1004 最大连续 1 的个数 III](https://leetcode.cn/problems/max-consecutive-ones-iii/) (Medium)

## 常见问题 (FAQ)

**Q: 刷题时看到什么关键词，应该第一时间联想到滑动窗口？**

当你看到题目围绕数组或字符串，并且反复出现「连续子数组」「连续子串」「最长」「最短」「长度固定为 K」这些关键词，同时窗口扩张和收缩对合法性的影响具有单调性时，第一时间就可以尝试滑动窗口。

**Q: 滑动窗口为什么不能直接解决包含负数的子数组求和问题？**

滑动窗口之所以能果断右移左指针，是因为你确定「当前窗口已经超标，继续往右扩只会更超标」。如果后面藏着负数，继续往右扩反而可能把总和拉回目标值，提前缩窗就会漏掉正确答案。此时应该切换成前缀和配合哈希表。

**Q: 写不定长滑动窗口时，为什么很多人把最长模板和最短模板搞反？**

只要记住一句区分口诀就不会乱。找最长合法窗口时，目标是尽量把窗口拉大，只有窗口「不合法」时才被迫进 while 缩左窗，等退出 while 恢复合法再记答案；找最短合法窗口时，目标是把合法窗口尽量压扁，只要窗口「还合法」就进 while 边记答案边缩左窗。

**Q: 遇到「恰好包含 K 个不同元素」的子数组计数题，滑动窗口怎么处理？**

恰好等于 K 不方便直接判定缩窗时机，工程和竞赛里的标准解法是写一个辅助函数 atMost(K) 计算「至多包含 K 种不同元素」的子数组总数，再用 atMost(K) - atMost(K - 1) 就能在 O(n) 时间内得到恰好为 K 的精确数量。

**Q: 在求最长无重复子串时，用哈希表存字符下标直接跳转 left 和用 while 逐步缩窗有什么区别？**

两者时间复杂度都是 O(n)，逐步缩窗逻辑更通用，几乎可以无脑迁移到所有不定长窗口题；记录上次下标让 left 直接跳到 Math.max(left, lastPos + 1) 能省掉中间几步移出操作，但千万别漏掉 Math.max 防止 left 倒退回窗口外面的历史位置。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
