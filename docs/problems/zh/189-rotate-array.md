# #189 轮转数组 (Rotate Array)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/189-rotate-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/189-rotate-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/rotate-array/](https://leetcode.cn/problems/rotate-array/)

轮转数组（LC 189）是原地数组变换的经典面试题。先对步数取模 `k % n`，再依次执行全数组翻转、前 k 段翻转和剩余段翻转，仅需三次双指针原地交换即可在 O(n) 时间与 O(1) 额外空间内完成循环右移。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | array | `O(n)` | `O(1)` |

## 题目核心要求

给定一个整数数组和一个非负步数 `k`，我们需要把数组里的所有元素统一向右循环平移 `k` 个位置，从右端移出的元素会依次补回到数组最左端，并且尽可能在原地修改而不开辟额外数组。

如果我们每次只把数组向右挪动一格并重复执行 `k` 次，时间复杂度会高达 O(nk)；如果新开一个等长数组，把原下标 `i` 放到新下标 `(i + k) % n` 处再拷贝回来，虽然时间是 O(n)，却占用了 O(n) 的额外内存。面试官考这道题时，真正想看的是如何在 O(n) 时间与 O(1) 额外空间内原地完成轮转。

最优雅也最容易写对的 O(1) 空间解法叫做「三次翻转法」。我们可以把整个数组想象成前后两块积木 `A` 和 `B`，其中后半块 `B` 的长度恰好是实际需要轮转的有效步数 `k`（注意先对数组长度取模 `k = k % n`）。向右轮转 `k` 步的本质，其实就是把原本的顺序 `[A, B]` 整体挪动成 `[B, A]`。

怎么在原地把 `[A, B]` 变成 `[B, A]` 呢？第一步，我们把整个数组首尾彻底翻转一遍，此时不仅两块积木交换了前后大位置，各自内部的顺序也颠倒了，数组变成了 `[rev(B), rev(A)]`。第二步，我们单独把前半段前 `k` 个元素翻转回来，于是 `rev(B)` 恢复成了正序的 `B`。第三步，我们再单独把后半段剩余的 `n - k` 个元素翻转回来，`rev(A)` 也恢复成了正序的 `A`。经过这三次极其简单的双指针原地翻转，数组就严丝合缝地变成了 `[B, A]`！

实现时一定要第一时间处理两个边界情况。第一，题目给的 `k` 完全可能大于甚至远大于数组长度 `n`，例如长度为 5 的数组轮转 12 步，其实和轮转 `12 % 5 = 2` 步完全等价，所以我们必须在翻转之前先执行 `k %= n`，否则第二次翻转 `0` 到 `k - 1` 时会直接下标越界。第二，如果数组长度为 0 或 1，或者取模之后 `k === 0`，数组根本不需要动，直接返回即可。

## 手算推演示例

我们拿数组 `[10, 20, 30, 40, 50]` 和步数 `k = 2` 来走一遍三次翻转。数组长度 `n = 5`，取模后有效步数 `k = 2 % 5 = 2`。

第一次翻转整个区间 `[0, 4]`：两端元素两两交换，数组变成 `[50, 40, 30, 20, 10]`。此时原本在末尾的 `40, 50` 已经跑到了前面，只是顺序反了。

第二次翻转前 `k = 2` 个元素，即区间 `[0, 1]`：`50` 和 `40` 交换，数组变成 `[40, 50, 30, 20, 10]`。第三次翻转后半段区间 `[2, 4]`：`30` 和 `10` 交换，数组变成 `[40, 50, 10, 20, 30]`。前后两段全部回正，精准完成向右轮转 2 步。

**复杂度分析**: `O(n)` / `O(1)` — 全数组翻转访问每个元素一次，随后的前后两段翻转合起来再次访问每个元素一次，总共执行大约 n 次交换，因此时间复杂度为 O(n)。辅助翻转函数只用左右两个下标和一个临时变量，额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def rotate(nums: List[int], k: int) -> None:
    n = len(nums)
    if n <= 1:
        return
    steps = k % n
    if steps == 0:
        return

    def reverse_range(left: int, right: int) -> None:
        while left < right:
            nums[left], nums[right] = nums[right], nums[left]
            left += 1
            right -= 1

    reverse_range(0, n - 1)
    reverse_range(0, steps - 1)
    reverse_range(steps, n - 1)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function rotate(nums, k) {
  const n = nums.length;
  if (n <= 1) return;
  const steps = k % n;
  if (steps === 0) return;

  function reverseRange(left, right) {
    while (left < right) {
      const temp = nums[left];
      nums[left] = nums[right];
      nums[right] = temp;
      left++;
      right--;
    }
  }

  reverseRange(0, n - 1);
  reverseRange(0, steps - 1);
  reverseRange(steps, n - 1);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function rotate(nums: number[], k: number): void {
  const n = nums.length;
  if (n <= 1) return;
  const steps = k % n;
  if (steps === 0) return;

  const reverseRange = (left: number, right: number): void => {
    while (left < right) {
      const temp = nums[left];
      nums[left] = nums[right];
      nums[right] = temp;
      left++;
      right--;
    }
  };

  reverseRange(0, n - 1);
  reverseRange(0, steps - 1);
  reverseRange(steps, n - 1);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public void rotate(int[] nums, int k) {
        int n = nums.length;
        if (n <= 1) return;
        int steps = k % n;
        if (steps == 0) return;
        reverseRange(nums, 0, n - 1);
        reverseRange(nums, 0, steps - 1);
        reverseRange(nums, steps, n - 1);
    }

    private void reverseRange(int[] nums, int left, int right) {
        while (left < right) {
            int temp = nums[left];
            nums[left] = nums[right];
            nums[right] = temp;
            left++;
            right--;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    void rotate(vector<int>& nums, int k) {
        int n = static_cast<int>(nums.size());
        if (n <= 1) return;
        int steps = k % n;
        if (steps == 0) return;
        reverse(nums.begin(), nums.end());
        reverse(nums.begin(), nums.begin() + steps);
        reverse(nums.begin() + steps, nums.end());
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func rotate(nums []int, k int) {
	n := len(nums)
	if n <= 1 {
		return
	}
	steps := k % n
	if steps == 0 {
		return
	}
	reverseRange(nums, 0, n-1)
	reverseRange(nums, 0, steps-1)
	reverseRange(nums, steps, n-1)
}

func reverseRange(nums []int, left, right int) {
	for left < right {
		nums[left], nums[right] = nums[right], nums[left]
		left++
		right--
	}
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果题目改成「向左轮转 `k` 步」，三次翻转法怎么调整？**

有两种等价的改法。第一种最省脑子：向左轮转 `k` 步就等价于向右轮转 `n - (k % n)` 步，直接复用同一套代码就行；第二种是先分别翻转前 `k` 段和后 `n - k` 段，最后再翻转整个数组，效果完全一样。

**Q: 除了三次翻转法，听说还有「环状替换法」，面试应该优先写哪一种？**

强烈建议优先写三次翻转法。环状替换法虽然每个元素只写一次，但需要仔细处理最大公约数 `gcd(n, k)` 个独立环的退出条件，稍微写漏就会死循环；而三次翻转法同样是严格的 O(n) 时间与 O(1) 空间，逻辑只有几行，在高压面试下几乎零出错率。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
