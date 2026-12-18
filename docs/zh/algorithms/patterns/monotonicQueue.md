# 单调队列 (Monotonic Queue)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/monotonicQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

单调队列是基于双端队列维持内部元素单调递增或递减的算法模式，专门用来在 $O(n)$ 线性时间内动态回答每一个滑动窗口里的最大值或最小值。它同时支持队尾淘汰无用弱者和队头淘汰过期下标，把窗口极值查询的均摊耗时压到了 $O(1)$。

实时流计算引擎的滚动峰值监控、量化行情的移动极值通道以及动态规划状态转移加速，都广泛使用单调队列。

新手上手单调队列最核心的直觉是「既老又弱的候选人永无出头之日」。只要新元素比队尾更大且活得更久，队尾那些旧弱元素就可以立刻清退，队头永远坐着当前窗口的真老大。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(k)` | `O(n)` |

![单调队列 Whiteboard Diagram](../../../../assets/whiteboard/monotonicQueue-zh.jpg)

## 直播间实时峰值大屏怎么盯

鱼皮在给 [编程导航](https://www.codefather.cn) 的技术直播间做实时监控大屏，后台每秒上报一个并发在线指标 `[1, 3, -1, -3, 5, 3, 6, 7]`，产品经理希望屏幕上始终展示「最近 3 秒滑动窗口里的最高峰值」。

如果你拿普通 [滑动窗口](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 算窗口总和，左边滑出去一个数直接减掉就行。可到了算「窗口最大值」时，普通滑窗立刻抓瞎，因为一旦滑出左边界的刚好是刚才的最大值，你根本不知道剩下的数字里谁才是新的老二，只能回头把整个窗口重扫一遍，总耗时瞬间飙成 $O(nk)$。

有人可能会想到用大顶堆（优先队列）维护窗口最大值，插入和弹出加上懒删除能做到 $O(n \log k)$，其实已经不错了。可如果每秒进来上百万条实时指标，能不能再榨干一点，做到真正线性的 $O(n)$ 呢？

答案就是**单调队列（Monotonic Queue）**。它借助两端都能进出的 [双端队列（Deque）](https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，组建了一支只留实力派候选人的替补队，让队头永远坐着当前窗口的最大值。

## 为什么老弱候选人可以直接请走

单调队列的精髓藏在一条特别接地气的淘汰铁律里。

![新元素比队尾更强且存活更久时旧弱候选人永久无出头之日](../../../../assets/whiteboard/monotonicQueue-eviction-rule-zh.jpg)

假设窗口大小是 `3`，现在窗口里正坐着 `3` 和 `-1`，下一秒又来了一个更年轻、数值也更大的 `5`。站在 `5` 进来的那一刻回头看看前面排队的 `3` 和 `-1`，你会发现它们同时背着两项死伤，一方面实力不如新人（数值比 `5` 小），另一方面年纪比新人大（比 `5` 更早滑出窗口左边界）。

既然 `5` 既比它们强又比它们在窗口里活得久，那在它们退役之前，队里老大怎么轮也轮不到 `3` 和 `-1` 头上！既然一辈子永无出头之日，何必还占着内存呢？干脆从队尾直接把它们清退。

于是每当新下标 `i` 到来时，单调递减队列只需要按顺序做完三件极其干净的小事。

第一步**队尾淘汰弱者**，只要队尾下标对应的数值小于等于 `nums[i]`，就不断从队尾弹出，确保队列从头到尾严格单调递减。第二步**新下标入队尾**，把 `i` 放进队尾。第三步**队头过期退役**，检查队头下标是不是已经小于等于 `i - k`，一旦滑出当前窗口 `[i - k + 1, i]` 的左边界就立刻从队头移出。等遍历走到 `i >= k - 1`，队头对应的数值 `nums[deque[head]]` 永远就是本窗口的精确最大值。

我们拿 `nums = [1, 3, -1, -3, 5, 3, 6, 7]`、`k = 3` 完整手算一遍，看着队尾清退和队头退役怎么配合。

| 当前下标 `i`（新值） | 队尾淘汰动作 | 队头过期检查（`<= i - 3`） | 队列留存下标（对应值） | 当前窗口最大值 |
| --- | --- | --- | --- | --- |
| `0`（`1`） | 队空 | 无 | `[0]`（`1`） | 窗口未满 |
| `1`（`3`） | 淘汰 `0`（`1 <= 3`） | 无 | `[1]`（`3`） | 窗口未满 |
| `2`（`-1`） | `3 > -1`，不淘汰 | 无 | `[1, 2]`（`3, -1`） | `3` |
| `3`（`-3`） | `-1 > -3`，不淘汰 | `1 > 0`，未过期 | `[1, 2, 3]`（`3, -1, -3`） | `3` |
| `4`（`5`） | 依次淘汰 `3, 2, 1` | 队头为 `4`，未过期 | `[4]`（`5`） | `5` |
| `5`（`3`） | `5 > 3`，不淘汰 | `4 > 2`，未过期 | `[4, 5]`（`5, 3`） | `5` |
| `6`（`6`） | 依次淘汰 `5, 4` | 队头为 `6`，未过期 | `[6]`（`6`） | `6` |
| `7`（`7`） | 淘汰 `6` | 队头为 `7`，未过期 | `[7]`（`7`） | `7` |

跑完一趟得到 `[3, 3, 5, 5, 6, 7]`，和肉眼验证的结果一分不差。因为每个元素最多从队尾入队一次，最多从队头或队尾出队一次，总操作次数严格不超过 $2n$，而且队列里同时存放的下标绝不会超过窗口宽度 $k$。

**单调队列用 $O(k)$ 空间换来了均摊 $O(1)$ 的单步窗口极值查询，把整趟计算牢牢按在严格线性 $O(n)$。**

我们可以把求滑动窗口极值的三种方案拉出来做个直观横向对比。

| 实现方案 | 单次窗口极值查询 | 整体时间复杂度 | 空间复杂度 | 工程与面试评价 |
| --- | --- | --- | --- | --- |
| 暴力重扫每个窗口 | $O(k)$ | $O(nk)$ | $O(1)$ | 数据稍大立刻超时，仅适合极小输入 |
| 大顶堆加懒删除 | 均摊 $O(\log k)$ | $O(n \log k)$ | $O(n)$ | 代码好想，但堆调整带对数开销且有过期冗余 |
| 双端单调队列 | 均摊 $O(1)$ | $O(n)$ | $O(k)$ | 最优时间与空间，滑动窗口极值标准答案 |

## 真实工程里单调队列都在干什么

只要系统需要在连续滚动的数据流里追踪极值或给动态规划加速，你都能看到单调队列的身影。

实时流计算引擎（如 Apache Flink 和 Kafka Streams）的滚动极值聚合算子就是典型代表。监控集群每秒吐出成百上千台机器的 CPU 利用率和接口 P99 耗时，大盘需要按秒刷新「过去 60 秒最高峰值」。用单调队列维护每个滑动时间桶的极值候选人，就能在极小的固定内存里做到微秒级响应，彻底告别定时全表扫历史记录。

在金融量化交易领域，经典的唐奇安通道（Donchian Channel）策略需要持续计算每只标的最近 20 个交易日的滚动最高价和最低价。行情撮合引擎同时挂载一条单调递减队列和一条单调递增队列，新成交价一进来就能同时更新通道上下轨，帮策略在毫秒内触发突破信号。

到了嵌入式物联网和实时音频处理端，声音响度峰值包络提取和传感器毛刺滤波芯片的内存往往只有几十 KB。单调队列不需要动态平衡树或复杂堆结构，只靠一块定长环形数组就能以 $O(k)$ 空间实时算出滚动波峰与波谷。

在算法竞赛和工业调度优化里，单调队列更是著名的**动态规划加速神器**。凡是状态转移方程长得像 `dp[i] = max(dp[j]) + val[i]`（其中 `j` 落在固定长度的前置区间 `[i - k, i - 1]` 内），比如资源排班、跳跃得分最大化（LC 1696）或者多重背包拆分优化，直接套上单调队列维护前 `k` 个状态的最大值，就能把 $O(nk)$ 的慢速 DP 瞬间砍到线性 $O(n)$。

## 单调队列、单调栈和优先队列怎么分清

这三者名字长得像兄弟，面试官特别喜欢把它们拎在一起考你的底层辨析能力。

先看单调队列和单调栈的区别。单调栈只有栈顶一个口，只能回答「离我最近的那个更大或更小元素在哪」，不关心时间过期；单调队列左右两头都能弹出，队尾维持单调性、队头清理离开窗口的旧元素，专门回答「当前滑动区间里的全局极值是谁」。想看完整对照表格，可以读一遍 [单调栈 vs 单调队列深度对比](https://algo.codefather.cn/compare/monotonic-stack-vs-monotonic-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

再看单调队列和 [优先队列（堆）](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的区别。堆擅长维护「元素会随机删除、或需要随时取前 $K$ 大」的任意动态集合，代价是每次调整 $O(\log n)$；单调队列只能用于「元素按固定顺序先进先出」的滑动窗口场景，因为利用了过期顺序单调性，换回了更快的 $O(n)$ 线性时间。

## 动手实现单调队列与双单调队列实战

写单调队列代码时有一个在 JavaScript 和 Python 里特别容易中招的隐性坑，那就是**千万别在 JavaScript 里对普通数组反复调用 `arr.shift()` 模拟队头出队**。数组 `shift()` 每次都会触发 $O(k)$ 整体元素左移，会让原本线性的单调队列退化成 $O(nk)$！在 JS 里用数组加一个 `head` 游标指针（或者环形缓冲区），在 Python 里用 `collections.deque`，在 Java 里用 `ArrayDeque`，才能保住真 $O(1)$ 队头出队。

### 1、基础实战滑动窗口最大值

下面这份 LeetCode 239 实现采用数组搭配 `head` 游标指针，确保队头出队是货真价实的 $O(1)$，没有隐藏数组搬移开销。点击 JavaScript 标签页里的「运行代码」立刻跑通白板演算样例。

#### 💻 单调递减队列解滑动窗口最大值（LC 239）

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def max_sliding_window(nums: list[int], k: int) -> list[int]:
    if not nums or k <= 0:
        return []
    dq: deque[int] = deque()  # 存下标，保持对应值单调递减
    res: list[int] = []

    for i, val in enumerate(nums):
        while dq and nums[dq[-1]] <= val:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            res.append(nums[dq[0]])
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function maxSlidingWindow(nums, k) {
  if (nums.length === 0 || k <= 0) return [];
  const deque = []; // 存下标，使用 head 游标避免 Array.shift() 的 O(k) 退化
  let head = 0;
  const res = [];

  for (let i = 0; i < nums.length; i++) {
    // 1. 队尾淘汰更弱的旧候选人
    while (deque.length > head && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop();
    }
    // 2. 当前下标入队尾
    deque.push(i);
    // 3. 队头滑出窗口左边界则逻辑出队
    if (deque[head] <= i - k) {
      head++;
    }
    // 4. 窗口成形后记录队头最大值
    if (i >= k - 1) {
      res.push(nums[deque[head]]);
    }
  }
  return res;
}

// 运行多组自测
const m1 = maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3);
const m2 = maxSlidingWindow([9, 7, 5, 3, 1], 2);
const m3 = maxSlidingWindow([42], 1);
console.log("滑窗最大值:", JSON.stringify(m1), "| 递减:", JSON.stringify(m2), "| 单元素:", JSON.stringify(m3));
const ok = JSON.stringify(m1) === "[3,3,5,5,6,7]" && JSON.stringify(m2) === "[9,7,5,3]" && JSON.stringify(m3) === "[42]";
console.log(ok ? "✅ 单调队列滑动窗口最大值自测通过" : "❌ 请检查队列淘汰与过期条件");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function maxSlidingWindow(nums: number[], k: number): number[] {
  if (nums.length === 0 || k <= 0) return [];
  const deque: number[] = [];
  let head = 0;
  const res: number[] = [];

  for (let i = 0; i < nums.length; i++) {
    while (deque.length > head && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop();
    }
    deque.push(i);
    if (deque[head] <= i - k) head++;
    if (i >= k - 1) res.push(nums[deque[head]]);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class SlidingWindowMaximum {
    public static int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        if (n == 0 || k <= 0) return new int[0];
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) {
                dq.pollLast();
            }
            dq.offerLast(i);
            if (dq.peekFirst() <= i - k) {
                dq.pollFirst();
            }
            if (i >= k - 1) {
                res[i - k + 1] = nums[dq.peekFirst()];
            }
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <deque>
#include <vector>

std::vector<int> maxSlidingWindow(const std::vector<int>& nums, int k) {
    if (nums.empty() || k <= 0) return {};
    std::deque<int> dq;
    std::vector<int> res;
    res.reserve(nums.size() - k + 1);

    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front();
        if (i >= k - 1) res.push_back(nums[dq.front()]);
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func MaxSlidingWindow(nums []int, k int) []int {
	if len(nums) == 0 || k <= 0 {
		return nil
	}
	dq := make([]int, 0, len(nums))
	res := make([]int, 0, len(nums)-k+1)

	for i, val := range nums {
		for len(dq) > 0 && nums[dq[len(dq)-1]] <= val {
			dq = dq[:len(dq)-1]
		}
		dq = append(dq, i)
		if dq[0] <= i-k {
			dq = dq[1:]
		}
		if i >= k-1 {
			res = append(res, nums[dq[0]])
		}
	}
	return res
}
```

</details>


### 2、进阶实战双单调队列控极差

很多面试官考完基础滑动窗口最大值，会立刻追问一道升级题，也就是 LeetCode 1438「绝对差不超过限制的最长连续子数组」。题目要求你找出最长的连续区间，使得区间里「最大值减去最小值不超过 `limit`」。

![双单调队列并行维护窗口最大值与最小值并校验极差不超 limit](../../../../assets/whiteboard/monotonicQueue-dual-deque-zh.jpg)

这道题把不定长滑动窗口和两条单调队列完美缝合在了一起。我们同时维护一条单调递减队列 `maxQ` 盯住当前窗口最大值，再维护一条单调递增队列 `minQ` 盯住当前窗口最小值。每当右指针进来新元素导致 `nums[maxQ队头] - nums[minQ队头] > limit` 时，就向右收缩 `left`，如果哪条队列的队头下标刚好等于被踢出的 `left` 就顺手出队，全程依然是干脆利落的 $O(n)$！

#### 💻 双单调队列解绝对差不超限的最长子数组（LC 1438）

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque

def longest_subarray(nums: list[int], limit: int) -> int:
    max_q: deque[int] = deque()
    min_q: deque[int] = deque()
    left = 0
    best = 0

    for right, val in enumerate(nums):
        while max_q and nums[max_q[-1]] <= val:
            max_q.pop()
        while min_q and nums[min_q[-1]] >= val:
            min_q.pop()
        max_q.append(right)
        min_q.append(right)

        while nums[max_q[0]] - nums[min_q[0]] > limit:
            if max_q[0] == left:
                max_q.popleft()
            if min_q[0] == left:
                min_q.popleft()
            left += 1
        best = max(best, right - left + 1)
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function longestSubarray(nums, limit) {
  const maxQ = []; // 单调递减队列存下标，队头是窗口最大值
  const minQ = []; // 单调递增队列存下标，队头是窗口最小值
  let maxHead = 0;
  let minHead = 0;
  let left = 0;
  let best = 0;

  for (let right = 0; right < nums.length; right++) {
    while (maxQ.length > maxHead && nums[maxQ[maxQ.length - 1]] <= nums[right]) maxQ.pop();
    while (minQ.length > minHead && nums[minQ[minQ.length - 1]] >= nums[right]) minQ.pop();
    maxQ.push(right);
    minQ.push(right);

    // 极差超标时收缩左边界，顺手清理离开窗口的队头
    while (nums[maxQ[maxHead]] - nums[minQ[minHead]] > limit) {
      if (maxQ[maxHead] === left) maxHead++;
      if (minQ[minHead] === left) minHead++;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// 运行多组自测
const b1 = longestSubarray([8, 2, 4, 7], 4);               // [2, 4] 或 [4, 7] -> 2
const b2 = longestSubarray([10, 1, 2, 4, 7, 2], 5);        // [2, 4, 7, 2] -> 4
const b3 = longestSubarray([4, 2, 2, 2, 4, 4, 2, 2], 0);   // [2, 2, 2] -> 3
console.log("双单调队列结果:", { b1, b2, b3 });
console.log(b1 === 2 && b2 === 4 && b3 === 3 ? "✅ 双单调队列极差控制自测通过" : "❌ 请检查双队列缩窗逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function longestSubarray(nums: number[], limit: number): number {
  const maxQ: number[] = [];
  const minQ: number[] = [];
  let maxHead = 0;
  let minHead = 0;
  let left = 0;
  let best = 0;

  for (let right = 0; right < nums.length; right++) {
    while (maxQ.length > maxHead && nums[maxQ[maxQ.length - 1]] <= nums[right]) maxQ.pop();
    while (minQ.length > minHead && nums[minQ[minQ.length - 1]] >= nums[right]) minQ.pop();
    maxQ.push(right);
    minQ.push(right);

    while (nums[maxQ[maxHead]] - nums[minQ[minHead]] > limit) {
      if (maxQ[maxHead] === left) maxHead++;
      if (minQ[minHead] === left) minHead++;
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
import java.util.ArrayDeque;
import java.util.Deque;

public class BoundedDiffSubarray {
    public static int longestSubarray(int[] nums, int limit) {
        Deque<Integer> maxQ = new ArrayDeque<>();
        Deque<Integer> minQ = new ArrayDeque<>();
        int left = 0, best = 0;

        for (int right = 0; right < nums.length; right++) {
            while (!maxQ.isEmpty() && nums[maxQ.peekLast()] <= nums[right]) maxQ.pollLast();
            while (!minQ.isEmpty() && nums[minQ.peekLast()] >= nums[right]) minQ.pollLast();
            maxQ.offerLast(right);
            minQ.offerLast(right);

            while (nums[maxQ.peekFirst()] - nums[minQ.peekFirst()] > limit) {
                if (maxQ.peekFirst() == left) maxQ.pollFirst();
                if (minQ.peekFirst() == left) minQ.pollFirst();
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
#include <deque>
#include <vector>

int longestSubarray(const std::vector<int>& nums, int limit) {
    std::deque<int> maxQ, minQ;
    int left = 0, best = 0;

    for (int right = 0; right < static_cast<int>(nums.size()); ++right) {
        while (!maxQ.empty() && nums[maxQ.back()] <= nums[right]) maxQ.pop_back();
        while (!minQ.empty() && nums[minQ.back()] >= nums[right]) minQ.pop_back();
        maxQ.push_back(right);
        minQ.push_back(right);

        while (nums[maxQ.front()] - nums[minQ.front()] > limit) {
            if (maxQ.front() == left) maxQ.pop_front();
            if (minQ.front() == left) minQ.pop_front();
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

func LongestSubarray(nums []int, limit int) int {
	var maxQ, minQ []int
	left, best := 0, 0

	for right, val := range nums {
		for len(maxQ) > 0 && nums[maxQ[len(maxQ)-1]] <= val {
			maxQ = maxQ[:len(maxQ)-1]
		}
		for len(minQ) > 0 && nums[minQ[len(minQ)-1]] >= val {
			minQ = minQ[:len(minQ)-1]
		}
		maxQ = append(maxQ, right)
		minQ = append(minQ, right)

		for nums[maxQ[0]]-nums[minQ[0]] > limit {
			if maxQ[0] == left {
				maxQ = maxQ[1:]
			}
			if minQ[0] == left {
				minQ = minQ[1:]
			}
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


## 常见单调队列变种与下一步路线

除了上面的定长窗口最大值和双队列极差控制，还有两款高难度进阶变种非常值得了解。

第一种是**前缀和搭配单调递增队列**（对应 LeetCode 862 和至少为 K 的最短子数组）。前面学 [滑动窗口](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 时我们说过，数组里一旦出现负数，普通滑窗就失效了。但把原数组先转成 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 数组 `pre`，问题变成找最短的一对 `(i, j)` 满足 `pre[j] - pre[i] >= k`。此时用单调递增队列维护候选左端点 `i`，既能从队头收割满足条件的更短左端点，又能从队尾淘汰「位置更靠前、前缀和却更大」的劣质左端点，一举破解含负数的最短子数组难题！

第二种是**单调队列优化动态规划**（对应 LeetCode 1696 跳跃游戏 VI）。每步最多向前跳 `k` 格求最大得分时，只需用单调递减队列维护最近 `k` 个 `dp` 状态下标，每格转移从 $O(k)$ 缩成均摊 $O(1)$。

接下来建议把底层工具和姊妹模式串联复盘。先顺手看一遍 [双端队列](https://algo.codefather.cn/data/linear/deque?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [滑动窗口](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 夯实底层容器，再通过 [单调栈 vs 单调队列深度对比](https://algo.codefather.cn/compare/monotonic-stack-vs-monotonic-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 彻底区分两者边界。题库实战方面，立刻攻克站内精讲 [滑动窗口最大值](https://algo.codefather.cn/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，并回头对照 [无重复字符的最长子串](https://algo.codefather.cn/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 感受两种窗口维护方式的差异。

## 配套 LeetCode 真题

- [#239 滑动窗口最大值](https://leetcode.cn/problems/sliding-window-maximum/) (Hard)
- [#1438 绝对差不超过限制的最长连续子数组](https://leetcode.cn/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/) (Medium)
- [#862 和至少为 K 的最短子数组](https://leetcode.cn/problems/shortest-subarray-with-sum-at-least-k/) (Hard)
- [#1696 跳跃游戏 VI](https://leetcode.cn/problems/jump-game-vi/) (Medium)

## 常见问题 (FAQ)

**Q: 单调队列和普通双端队列（Deque）有什么关系？**

双端队列是底层的物理数据结构，只提供头尾 O(1) 增删能力；单调队列是建立在双端队列之上的算法使用模式，它在入队前强制从队尾弹出破坏单调性的元素、在查询前从队头清理滑出窗口的过期元素，从而让队头永远保持当前窗口的最值。

**Q: 为什么单调队列优化动态规划能把 O(nk) 压到 O(n)？**

当状态转移需要从前面连续 k 个状态 dp[i - k] .. dp[i - 1] 里挑出最大值或最小值时，朴素写法对每个 i 都要回扫 k 格，耗时 O(nk)。把这 k 个前置状态看成宽度为 k 的滑动窗口，改用单调队列维护窗口最值，每次转移只需 O(1) 读取队头，整体直接降为 O(n)。

**Q: 单调队列能直接求滑动窗口里的「第 K 大元素」或「中位数」吗？**

不能，因为单调队列把所有小于新元素的旧候选人都提前丢掉了，窗口里完整的排名信息并不保留。如果你需要维护滑动窗口中位数（如 LC 480），应该改用「对顶双堆（大根堆配小根堆）加懒删除」或者平衡二叉搜索树。

**Q: 如果题目要求同时求窗口最大值和最小值，应该怎么组织单调队列？**

最清晰的写法是并行维护两条独立的单调队列，一条单调递减队列专门盯住最大值，另一条单调递增队列专门盯住最小值。两者的代码结构高度对称，只在队尾比较符号（<= 与 >=）上相反，整体依然保持 O(n) 时间复杂度。

**Q: 处理 LC 862「和至少为 K 的最短子数组」时，为什么含负数也能用单调队列解决？**

先算出前缀和数组 pre，目标转化为找最小的 j - i 满足 pre[j] - pre[i] >= K。如果存在两个左端点 i1 < i2 且 pre[i2] <= pre[i1]，那么 i2 既离后面的 j 更近（子数组更短），减去的数又更小（差值更大），全面压制 i1！因此队尾可以把所有 pre 值更大的旧下标淘汰掉，维持前缀和单调递增，队头一旦满足差值 >= K 也能立刻弹出收割最短长度。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
