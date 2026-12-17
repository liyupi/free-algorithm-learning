# #239 滑动窗口最大值 (Sliding Window Maximum)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/sliding-window-maximum/](https://leetcode.cn/problems/sliding-window-maximum/)

滑动窗口最大值（LC 239）是单调双端队列的标志性难题。队列按对应数值严格递减维护候选下标，入队前从队尾淘汰更小元素、过期时从队头移除旧下标，使每个元素至多进出队各一次，在 O(n) 时间与 O(k) 空间内输出全部窗口最大值。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | substring | `O(n)` | `O(k)` |

## 题目核心要求

给定一个整数数组和一个固定宽度 `k`，想象一个长度为 `k` 的观察窗从数组最左端出发，每次向右平移一格直到抵达末尾。我们需要依次记录窗口在每一个停靠位置时，窗口内部最大的那个数字，并返回由这些最大值组成的数组。

最容易想到的做法是每滑动一次窗口，就把窗口里的 `k` 个数字全部遍历一遍找最大值。这种暴力思路在 `k` 较大时会退化成 O(nk)，面对十万级别的数组会立刻超时。如果借助大顶堆来维护窗口最大值，虽然能把时间降到 O(n log n)，但依然不是这道题的理论最优解。

我们冷静思考一下，窗口滑动过程中到底哪些数字有资格成为当前或未来窗口的最大值。假设窗口里先后进入了两个数字，前面那个数字不仅比后面新来的数字更小，而且它还会比新来的数字更早滑出窗口。这种「年纪更大、本事还更小」的数字，从此刻起就永远不可能再当选为窗口最大值了，我们可以毫不犹豫地把它们直接淘汰掉。

沿着这个淘汰法则，我们引入一个双端队列 `deque` 来存放候选元素的下标，并且始终维持队列里下标对应的数值「从队头到队尾严格单调递减」。每当右端新来一个元素 `nums[i]` 时，我们先从队尾把所有数值小于等于 `nums[i]` 的旧下标统统弹出，再把 `i` 压入队尾。接下来我们还得检查队头元素是不是已经过期：如果队头下标小于等于 `i - k`，说明它已经落在当前窗口左边界之外了，我们立刻从队头把它移除。做完这两步之后，只要窗口已经凑满 `k` 个元素（也就是 `i >= k - 1`），此时队头下标对应的数值就必然是当前窗口里的最大值。

写代码时有两个特别需要注意的地方。第一，双端队列里一定要存「下标」而不是直接存数值，因为只有存下标，我们才能通过 `deque[0] <= i - k` 准确判断队头元素是否已经滑出窗口。第二，在 JavaScript 等没有内置双向链表的语言里，如果直接调用 `Array.shift()` 弹出队头，最坏情况下每次移动都会触发数组整体搬移导致退化；我们可以用一个简单的 `head` 游标指针代替真正的头部移除操作，把每一次出队都牢牢锁死在 O(1)。

## 手算推演示例

我们拿数组 `[4, 2, 6, 3, 5, 1]` 和窗口大小 `k = 3` 来跟踪单调队列（括号里标出对应数值）。

当 `i = 0`（`4`）进入时，队列变为 `[0(4)]`。当 `i = 1`（`2`）进入时，`2 < 4`，直接入队尾得到 `[0(4), 1(2)]`。当 `i = 2`（`6`）进入时，`6` 先从队尾淘汰掉更小的 `1(2)` 和 `0(4)`，随后自己入队，队列变为 `[2(6)]`；此时窗口凑满 3 个元素，队头给出第一个最大值 `6`。

当 `i = 3`（`3`）进入时，`3 < 6`，队列变为 `[2(6), 3(3)]`，队头仍未过期，输出第二个最大值 `6`。当 `i = 4`（`5`）进入时，`5` 从队尾淘汰掉 `3(3)` 后入队，队列变为 `[2(6), 4(5)]`，输出第三个最大值 `6`。最后 `i = 5`（`1`）进入时，`1` 入队得到 `[2(6), 4(5), 5(1)]`，但此时我们检查队头下标 `2`，发现 `2 <= 5 - 3`，说明 `6` 已经滑出窗口，于是将 `2` 从队头移除，新的队头 `4(5)` 胜出，输出第四个最大值 `5`。最终返回 `[6, 6, 6, 5]`。

**复杂度分析**: `O(n)` / `O(k)` — 数组中的每个下标最多从队尾进入双端队列一次，并且最多从队头或队尾离开一次，因此所有出队入队操作的总次数严格不超过 2n，整体时间复杂度是均摊 O(n)。双端队列里同时保留的下标个数永远不会超过窗口宽度 k，所以除结果数组外的额外空间复杂度是 O(k)（使用游标模拟队列的 JS 写法可视为 O(n) 空间，或用环形数组严格做到 O(k)）。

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

**Q: 队尾淘汰条件写 `<=` 和写 `<` 有什么区别？**

两种写法都能得出正确的最大值，但推荐写 `<=`。如果遇到两个相等的数字，后面新进来的那个生命周期更长，用 `<=` 把前面那个寿命更短的相等元素直接淘汰掉，可以让队列更紧凑，同时保证在所有元素全相等的极端输入下队列长度始终保持为 1。

**Q: 为什么过期检查只需要用 `if` 判断一次队头，而不需要写 `while` 循环？**

因为窗口每轮只向右推进恰好一格，而且队列里的下标天然按从小到大排列。在上一轮窗口结束时，队列里留下的所有下标都已经满足大于 `i - 1 - k`，所以到了当前轮次，至多只有最靠前的那一个队头下标会恰好等于 `i - k` 并过期，用一次 `if` 判断就完全足够了。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
