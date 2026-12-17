# #31 下一个排列 (Next Permutation)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/31-next-permutation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/31-next-permutation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/next-permutation/](https://leetcode.cn/problems/next-permutation/)

下一个排列用三步原地操作就能搞定，先从右往左找首个上升拐点 i，再从右往左找首个大于 nums[i] 的数交换，最后直接反转降序后缀，O(n) 时间和 O(1) 空间收工。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | tricks | `O(n)` | `O(1)` |

## 题目核心要求

给你一个整数数组 nums，请你原地把它重排成字典序紧挨着的下一个更大排列。要是它本身已经是字典序最大的排列了，就把它翻回字典序最小的升序排列。比如 [1, 4, 6, 5, 2] 的下一个排列就是 [1, 5, 2, 4, 6]。

## 怎么让增幅最小

你可以把这道题想象成拨动行李箱的数字密码锁，我们要用同一批数字拼出「刚好比现在大一点点」的下一个组合。

想让增幅压到最小，策略就两条。高位（左边）能不动就坚决不动，尽量只去微调最靠右（低位）的那一小段尾巴。

## 从右往左找拐点和替补

咱们先从尾巴往左扫。如果某段后缀本身已经是从左到右递减的，比如 `[6, 5, 2]`，那光靠重排这段尾巴绝对拼不出更大的数，因为它早就顶到字典序天花板了。

所以程序从 `n - 2` 开始向左遍历，找到第一个打破降序趋势的拐点 `i`，也就是满足 `nums[i] < nums[i + 1]` 的最右位置。

找到拐点 `i` 后，它右边的整段尾巴 `nums[i + 1 .. n - 1]` 全是降序排好的。为了把第 `i` 位抬高且涨幅最小，咱们得在右边尾巴里挑一个「严格大于 `nums[i]` 但又尽可能小」的数字来顶班。

因为右边尾巴本来就是降序的，直接从最右端 `n - 1` 往左扫，撞见的第一个满足 `nums[j] > nums[i]` 的位置 `j` 就是最合适的替补！程序直接把 `nums[i]` 和 `nums[j]` 互换位置。

## 反转后缀不用排序

交换完之后，第 `i` 位已经变大了。为了拿到「紧挨着的」下一个排列，咱们得把 `i` 右边剩下的整段尾巴排成字典序最小的升序。

**仔细一看你会惊喜地发现，把稍大的 `nums[j]` 换成稍小的 `nums[i]` 之后，右边尾巴依然稳稳保持降序！**

所以根本不用重新排序，拿双指针把区间 `[i + 1, n - 1]` 直接原地反转就变成升序了。顺带一提，如果原数组从头到尾都是降序（比如 `[3, 2, 1]`），`i` 会一直退到 `-1`，跳过交换后反转 `[0, n - 1]`，刚好就翻回了 `[1, 2, 3]`，连特殊分支都省了。

## 手算推演示例

咱们拿 `nums = [1, 4, 6, 5, 2]` 来走一遍这三步原地变换。

第一步从右往左找首个升序对。`5 > 2`，`6 > 5`，再往左看到 `4 < 6`，稳稳锁死拐点 `i = 1`（数值 4），它右边 `[6, 5, 2]` 正是一段完整降序后缀。

第二步在后缀里从右往左找第一个严格大于 4 的数。最右边的 `nums[4] = 2` 不够大，往左看 `nums[3] = 5 > 4`，立刻锁定 `j = 3`。交换 `nums[1]` 和 `nums[3]`，数组变成 `[1, 5, 6, 4, 2]`，你会发现后缀 `[6, 4, 2]` 依然严丝合缝保持着降序。

第三步用左右双指针原地反转下标 `[2, 4]`，把 `[6, 4, 2]` 翻成 `[2, 4, 6]`。整条数组顺理成章变成 `[1, 5, 2, 4, 6]`，正好是字典序紧挨着的下一个排列。

**复杂度分析**: `O(n)` / `O(1)` — 找拐点、找替补以及反转后缀三步各自最多线性扫一遍数组，总时间复杂度是 O(n)。所有改动都在原数组里靠双指针交换完成，额外空间复杂度是 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def next_permutation(nums: list[int]) -> None:
    n = len(nums)
    i = n - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    if i >= 0:
        j = n - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    left, right = i + 1, n - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function nextPermutation(nums) {
  const n = nums.length;
  let i = n - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) {
    i--;
  }
  if (i >= 0) {
    let j = n - 1;
    while (nums[j] <= nums[i]) {
      j--;
    }
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  let left = i + 1;
  let right = n - 1;
  while (left < right) {
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left++;
    right--;
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function nextPermutation(nums: number[]): void {
  const n = nums.length;
  let i = n - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) {
    i--;
  }
  if (i >= 0) {
    let j = n - 1;
    while (nums[j] <= nums[i]) {
      j--;
    }
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  let left = i + 1;
  let right = n - 1;
  while (left < right) {
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left++;
    right--;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public void nextPermutation(int[] nums) {
        int n = nums.length;
        int i = n - 2;
        while (i >= 0 && nums[i] >= nums[i + 1]) {
            i--;
        }
        if (i >= 0) {
            int j = n - 1;
            while (nums[j] <= nums[i]) {
                j--;
            }
            swap(nums, i, j);
        }
        int left = i + 1;
        int right = n - 1;
        while (left < right) {
            swap(nums, left, right);
            left++;
            right--;
        }
    }

    private void swap(int[] nums, int a, int b) {
        int tmp = nums[a];
        nums[a] = nums[b];
        nums[b] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    void nextPermutation(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        int i = n - 2;
        while (i >= 0 && nums[i] >= nums[i + 1]) {
            --i;
        }
        if (i >= 0) {
            int j = n - 1;
            while (nums[j] <= nums[i]) {
                --j;
            }
            swap(nums[i], nums[j]);
        }
        reverse(nums.begin() + i + 1, nums.end());
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func nextPermutation(nums []int) {
	n := len(nums)
	i := n - 2
	for i >= 0 && nums[i] >= nums[i+1] {
		i--
	}
	if i >= 0 {
		j := n - 1
		for nums[j] <= nums[i] {
			j--
		}
		nums[i], nums[j] = nums[j], nums[i]
	}
	for left, right := i+1, n-1; left < right; left, right = left+1, right-1 {
		nums[left], nums[right] = nums[right], nums[left]
	}
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 数组里有重复数字时，循环条件里的 >= 和 <= 能不能漏掉等号？**

千万不能漏掉等号！拿 `[1, 5, 5, 2]` 来说，找拐点 `i` 必须碰到严格上升 `nums[i] < nums[i + 1]` 才能停（跳过条件是 `>=`），找替补 `j` 也必须找到严格大于 `nums[i]` 的数（跳过条件是 `<=`），不然把两个一样的 5 换来换去压根没变大。

**Q: 换完 nums[i] 和 nums[j] 之后，怎么证明右边后缀一定还是降序的？**

因为 `j` 是从右往左找到的第一个大于 `nums[i]` 的位置，所以 `j` 右边所有数都小于等于 `nums[i]`，而 `j` 左边后缀里的数都大于等于 `nums[j] > nums[i]`。把 `nums[i]` 放进 `j` 位置后，它刚好卡在左边更大值和右边更小值中间，降序格局纹丝不动。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
