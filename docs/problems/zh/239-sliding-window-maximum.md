# #239 滑动窗口最大值 (Sliding Window Maximum)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/sliding-window-maximum/](https://leetcode.cn/problems/sliding-window-maximum/)

滑动窗口最大值（LC 239）是单调双端队列招牌难题。队列按数值递减存下标，队尾汰弱、队头清过期，每个数最多进出 1 次，以 O(n) 时间与 O(k) 空间输出全部峰值。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | substring | `O(n)` | `O(k)` |

## 题目核心要求

给你一个整数数组和一个固定窗口宽度 k，想象一个长度为 k 的观察窗从数组最左边起步，每次向右平移 1 格直到滑到末尾。要求按顺序记下窗口在每一个停靠位置时的最大数字，最后把所有最大值拼成数组返回。

## 暴力扫描和大顶堆的短板

鱼皮之前看「编程导航」服务器实时监控大屏时，就有个一模一样的需求，窗口宽 `k` 分钟，每过 1 分钟都要报出「最近 `k` 分钟的流量最高峰」。

最直白的办法是窗口每右滑 1 格，就把窗口里 `k` 个数字从头到尾比一遍，碰到大数组和超大 `k` 直接退化成 $O(nk)$ 超时。哪怕搬出大顶堆来维护最大值，耗时也还得 $O(n \log n)$，离最优解还差临门一脚。

## 单调队列的淘汰法则

咱们换个视角观察一下，窗口往前滑动时，到底哪些老数字压根没资格留下来？

假设窗口里先后来了两个数，前面那个老数字不仅比后面新来的数小，而且它还会比新来的数更早滑出窗口。这种「资历老、本事小、还先退役」的数字，从这一刻起就永远不可能再当选窗口老大了，留着纯占位置！

**只要新来的数字大于等于队尾的老数字，直接把队尾老数字一脚踢掉就行。**

顺着这条铁规矩，咱们请出一个双端队列 `deque` 来存候选元素的下标，并且始终保持队列里下标对应的数值「从队头到队尾严格递减」。

每当右边新进来一个元素 `nums[i]`，咱们先从队尾把所有数值小于等于 `nums[i]` 的弱者统统弹出，再把 `i` 塞进队尾。接着瞄一眼队头有没有过期，如果队头下标已经小于等于 `i - k`，说明它早就掉出当前窗口左边了，立刻从队头清走。

做完这两步之后，只要窗口凑满了 `k` 个数（也就是 `i >= k - 1`），此时稳坐队头位置的那个下标对应的数值，就是当前窗口里的最大值！

## 写代码时别踩这两个坑

第 1 个坑是队列里千万要存「下标」，别直接存数值。要是只存数值，等到队头该滑出窗口时你压根分不清它过期了没有，存下标才能拿 `deque[0] <= i - k` 精准判定。

第 2 个坑跟语言特性有关。在 JavaScript 这类没有内置双向链表的语言里，要是每次都直接拿 `Array.shift()` 弹队头，数组整体前移会把性能拖垮；咱们顺手加个 `head` 游标指针往右挪来假装出队，就能把每次出队牢牢压在 $O(1)$。

## 手算推演示例

咱们拿数组 `[4, 2, 6, 3, 5, 1]` 和窗口宽度 `k = 3` 盯一遍单调队列的变化（括号里顺手标上对应数值）。

`i = 0`（值 `4`）进场，队列为空直接入队，变成 `[0(4)]`。`i = 1`（值 `2`）进场，`2 < 4` 没法淘汰谁，乖乖排在队尾，变成 `[0(4), 1(2)]`。

`i = 2`（值 `6`）霸气登场，先把队尾比它小的 `1(2)` 和 `0(4)` 统统清走，自己独占队列 `[2(6)]`。这时窗口刚好凑齐 3 个数，队头给出第 1 个最大值 `6`。

接着 `i = 3`（值 `3`）进场，队列变成 `[2(6), 3(3)]`，队头没过期，输出第 2 个最大值 `6`。`i = 4`（值 `5`）进场，顺手淘汰掉队尾较小的 `3(3)`，队列变成 `[2(6), 4(5)]`，输出第 3 个最大值 `6`。

最后 `i = 5`（值 `1`）排进队尾变成 `[2(6), 4(5), 5(1)]`，可一查队头下标 `2`，发现 `2 <= 5 - 3`，说明 `6` 已经滑出窗口过期了！把 `2` 从队头请出去后，新队头 `4(5)` 立刻接班，输出第 4 个最大值 `5`。最终返回 `[6, 6, 6, 5]`。

**复杂度分析**: `O(n)` / `O(k)` — 数组里的每个下标最多从队尾进队列 1 次，最多从队头或队尾出队列 1 次，所有进出队操作合起来绝不超过 2n 次，因此总时间复杂度是均摊 O(n)。队列里同时留着的下标个数不会超过窗口宽度 k，不算返回数组的话额外空间复杂度为 O(k)（JS 用游标模拟队列时底层数组会占 O(n)，想严格卡死 O(k) 可以改用定长环形数组）。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque
from typing import List

def max_sliding_window(nums: List[int], k: int) -> List[int]:
    dq = deque()
    res: List[int] = []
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
  const dq = [];
  let head = 0;
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) {
      dq.pop();
    }
    dq.push(i);
    if (dq[head] <= i - k) {
      head++;
    }
    if (i >= k - 1) {
      res.push(nums[dq[head]]);
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function maxSlidingWindow(nums: number[], k: number): number[] {
  const dq: number[] = [];
  let head = 0;
  const res: number[] = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) {
      dq.pop();
    }
    dq.push(i);
    if (dq[head] <= i - k) {
      head++;
    }
    if (i >= k - 1) {
      res.push(nums[dq[head]]);
    }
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
    public int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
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
using namespace std;

class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        deque<int> dq;
        vector<int> res;
        int n = static_cast<int>(nums.size());
        res.reserve(n - k + 1);
        for (int i = 0; i < n; i++) {
            while (!dq.empty() && nums[dq.back()] <= nums[i]) {
                dq.pop_back();
            }
            dq.push_back(i);
            if (dq.front() <= i - k) {
                dq.pop_front();
            }
            if (i >= k - 1) {
                res.push_back(nums[dq.front()]);
            }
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

func maxSlidingWindow(nums []int, k int) []int {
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

## 面试追问与常见疑惑 (FAQ)

**Q: 从队尾淘汰元素时，判断条件写 `<=` 和写 `<` 有区别吗？**

两种写法算出来的窗口最大值完全一样，但更推荐写 `<=`。遇到两个一模一样的数字时，后面新进来的那位在窗口里能活得更久，用 `<=` 把前面寿命更短的相等元素直接清掉，能让队列更苗条，哪怕碰上全数组都相等的极端用例，队列长度也始终压在 1。

**Q: 检查队头是否过期时，为什么只写 1 次 `if` 判断就够了，不用写 `while` 循环？**

因为窗口每一轮只往右挪动恰好 1 格，而且队列里的下标天然从小到大排着队。上一轮结束时留下的下标全都在合法范围内，所以这一轮往右移 1 格后，最多只会有最靠前的那 1 个队头下标正好掉到 `i - k` 过期，用 1 次 `if` 把它踢掉就万事大吉。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
