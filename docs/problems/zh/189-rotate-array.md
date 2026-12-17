# #189 轮转数组 (Rotate Array)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/189-rotate-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/189-rotate-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/rotate-array/](https://leetcode.cn/problems/rotate-array/)

轮转数组（LC 189）是原地数组变换经典题。先取模 k % n，再依次整数组翻转、前 k 段翻转与剩余段翻转，靠三次双指针原地交换以 O(n) 时间、O(1) 空间完成右移。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | array | `O(n)` | `O(1)` |

## 题目核心要求

给你一个整数数组和一个非负步数 k，要求把数组里的所有元素统一向右循环平移 k 格，从最右边顶出去的元素依次绕回最左边补位，并且尽量直接修改原数组，不额外开辟新空间。

## 为何死磕 O(1) 空间

鱼皮给「编程导航」首页做推荐卡片轮播时，正好遇到过这个需求，要把排在队尾的 `k` 张卡片整块搬到最前面，其余卡片顺次往后挪。

要是图省事每次只全员右移 1 格、重复搬 `k` 轮，总耗时直接来到 $O(nk)$，数据一大就卡住。要是新开一个等长数组，把原下标 `i` 抄到 `(i + k) % n` 再拷回来，时间虽然降到 $O(n)$，却白白多占了 $O(n)$ 的内存。

面试官出这道题，真正想看的是你怎么在 $O(n)$ 时间、$O(1)$ 额外空间里把卡片原地挪到位。

## 魔术般的三次翻转法

最巧妙、而且面试现场最不容易写挂的绝招叫做「三次翻转法」。

咱们把整个数组看成前后两块积木 `A` 和 `B`，其中后半块 `B` 的长度正好是实际要轮转的有效步数 `k`。向右轮转 `k` 步想达到的最终效果，其实就是把原本的 `[A, B]` 原地换成 `[B, A]`。

怎么只靠「首尾两两交换」就能把 `[A, B]` 变成 `[B, A]` 呢？拆成三步看一眼你就服了。

**第 1 步把整个数组首尾彻底翻个个儿，第 2 步把前 `k` 个元素翻回正序，第 3 步把剩下 `n - k` 个元素也翻回正序！**

咱们跟着积木的朝向验证一遍，整排翻完后两块积木不仅换了前后位置，各自里面也倒过来了，变成 `[rev(B), rev(A)]`。接着单独翻转前 `k` 个元素，`rev(B)` 瞬间负负得正变回 `B`；再单独翻转后面 `n - k` 个元素，`rev(A)` 也变回 `A`。三次简单的双指针原地翻转一结束，数组严丝合缝变成 `[B, A]`！

## 动笔前先处理两边界

第 1 个边界是 `k` 完全可能比数组长度 `n` 还大。比如长度为 `5` 的数组向右转 `12` 步，转满 2 整圈等于回到原点，实际只转了 `12 % 5 = 2` 步！所以动手翻转前必须先写一句 `k %= n`，漏掉这句的话，第 2 次翻转 `[0, k - 1]` 立马下标越界。

第 2 个边界是空数组、单元素数组，或者取模后恰好 `k === 0` 的情况，根本不用动，直接返回最稳妥。

## 手算推演示例

咱们拿数组 `[10, 20, 30, 40, 50]` 和步数 `k = 2` 体验一遍三次翻转。数组长度 `n = 5`，取模后有效步数还是 `k = 2 % 5 = 2`。

第 1 次翻转整个区间 `[0, 4]`，两头元素成对互换，数组变成 `[50, 40, 30, 20, 10]`。你看，原本躲在尾巴上的 `40、50` 已经跑到最前头了，只是顺序颠倒了。

第 2 次单独翻转前 `k = 2` 个数（区间 `[0, 1]`），`50` 和 `40` 对调，数组变成 `[40, 50, 30, 20, 10]`。

第 3 次单独翻转后半段区间 `[2, 4]`，`30` 和 `10` 对调，数组变成 `[40, 50, 10, 20, 30]`。前后两块积木全部回正，精准完成向右轮转 2 步！

**复杂度分析**: `O(n)` / `O(1)` — 第 1 次整数组翻转扫过所有元素 1 遍，后两次分段翻转合起来正好再把所有元素扫 1 遍，总共执行大约 n 次交换，总时间复杂度为 O(n)。翻转辅助函数只用到左右两个下标和 1 个临时变量，额外空间复杂度为 O(1)。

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

**Q: 如果面试官把题目改成「向左轮转 `k` 步」，三次翻转法怎么改最快？**

有两种完全等价的改法。最省脑子的一招是直接套公式，向左轮转 `k` 步就等于向右轮转 `n - (k % n)` 步，原本的代码一行都不用改就能复用。如果想正面写，也可以先分别翻转前 `k` 段和后 `n - k` 段，最后再把整个数组翻一遍，效果分毫不差。

**Q: 听说除了三次翻转法还有「环状替换法」，面试应该优先写哪一种？**

强烈建议优先写三次翻转法。环状替换法虽然每个元素只写入 1 次，可它得盯着最大公约数 `gcd(n, k)` 个独立环的收尾条件，稍微走神就会写出死循环。三次翻转法同样稳占 O(n) 时间和 O(1) 空间，代码一共没几行，高压面试环境下几乎不会写错。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
