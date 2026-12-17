# #31 下一个排列 (Next Permutation)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/31-next-permutation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/31-next-permutation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/next-permutation/](https://leetcode.cn/problems/next-permutation/)

下一个排列通过三步线性原地操作完成：从右向左找首个上升拐点 i，再从右向左找首个大于 nums[i] 的元素并交换，最后反转右侧原本降序的后缀使其升序化，时间复杂度 O(n)，空间复杂度 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | tricks | `O(n)` | `O(1)` |

## 题目核心要求

给定一个整数数组 nums，请你原地把数组重排成按字典序紧挨着的下一个更大排列；如果当前数组已经是所有排列中字典序最大的情况，则将它重排为字典序最小的升序排列。例如 [1, 4, 6, 5, 2] 的下一个排列是 [1, 5, 2, 4, 6]。

要把一个数字序列调大到「紧挨着的下一个更大排列」，我们的目标其实非常明确：一方面，整个排列必须比原来大；另一方面，增大的幅度要尽可能小。为了把改动的影响压到最低，我们应该尽量不动高位（左侧前缀），只去微调尽量靠右（低位）的后缀。

顺着这个思路，我们先从右往左观察序列的尾巴。如果某一段后缀已经是从左到右单调递减的（比如 `[6, 5, 2]`），那么仅靠重排这一段尾巴本身，是绝对不可能拼出更大排列的，因为递减排列已经是这段数字所能构成的字典序天花板。因此，我们从下标 `n - 2` 开始向左遍历，寻找第一个打破降序趋势的位置 `i`，也就是满足 `nums[i] < nums[i + 1]` 的最右拐点。

找到这个拐点 `i` 之后，说明 `nums[i]` 右侧整段后缀 `nums[i + 1 .. n - 1]` 全都处于非递增（降序）状态。为了让整体变大且增幅最小，我们需要在右侧这段降序尾巴里，挑出一个「严格大于 `nums[i]` 但又尽可能小」的数字来顶替 `nums[i]`。由于右侧尾巴本来就是降序排列的，我们只要再从最右端 `n - 1` 开始向左遍历，遇到的第一个满足 `nums[j] > nums[i]` 的位置 `j` 就恰好是那个最接近 `nums[i]` 的最小候补！我们把 `nums[i]` 和 `nums[j]` 交换位置。

交换完成之后，这一步最精妙的收尾来了：因为换过来的新数字已经让第 `i` 位变大了，为了确保最终结果是「紧挨着的」下一个排列，我们需要把 `i` 右边剩下的整段后缀变成字典序最小的升序排列。原本你可能会以为还得对后缀调用一次排序，但仔细检查一下交换后的右侧后缀就会发现，把稍大的 `nums[j]` 换成稍小的 `nums[i]` 之后，后缀依然严格保持降序！所以根本不需要排序，只需要用双指针把区间 `[i + 1, n - 1]` 直接原地反转即可。

再顺便检查一下边界情况：如果原数组从头到尾都是降序（例如 `[3, 2, 1]`），第一次从右向左遍历会让 `i` 一直减到 `-1`。此时我们跳过交换步骤，直接执行最后一步把区间 `[i + 1, n - 1]` 也就是整个数组 `[0, n - 1]` 原地反转，刚好就得到了字典序最小的升序排列 `[1, 2, 3]`，连额外的分支代码都省去了。

## 手算推演示例

我们来以 `nums = [1, 4, 6, 5, 2]` 为例，完整演示这三步原地变换。

先从右向左寻找第一个升序对：`5 > 2`，`6 > 5`，继续向左看到 `4 < 6`，于是锁死拐点下标 `i = 1`（数值 4），其右侧 `[6, 5, 2]` 是一段完整的降序后缀。

接着在后缀里从右向左寻找第一个严格大于 4 的元素：最右边的 `nums[4] = 2` 不大于 4，再往左看 `nums[3] = 5 > 4`，立刻锁定 `j = 3`。交换 `nums[1]` 和 `nums[3]`，数组变为 `[1, 5, 6, 4, 2]`。注意观察后缀 `[6, 4, 2]`，它果然仍然保持着完美的降序。

最后用左右双指针原地反转下标 `[2, 4]` 区间，把 `[6, 4, 2]` 翻转为 `[2, 4, 6]`，整个数组顺利变成 `[1, 5, 2, 4, 6]`，这正是字典序紧接在后的下一个排列。

**复杂度分析**: `O(n)` / `O(1)` — 寻找拐点、寻找交换目标以及反转后缀各自最多线性遍历数组一次，总体时间复杂度为 O(n)；全部操作在原数组上通过双指针交换完成，额外空间复杂度为 O(1)。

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

**Q: 数组里有重复元素时，判断条件里的 >= 和 <= 能不能漏掉等号？**

绝对不能漏掉等号。例如遇到 [1, 5, 5, 2]，寻找拐点 i 时只有遇到严格上升 nums[i] < nums[i + 1] 才能停下（所以跳过条件是 >=）；寻找交换目标 j 时也必须找到严格大于 nums[i] 的元素（所以跳过条件是 <=），否则把两个相等的数互换根本无法让排列变大。

**Q: 交换 nums[i] 和 nums[j] 之后，怎么证明右侧后缀一定还是非递增（降序）的？**

因为 j 是从右往左找到的第一个大于 nums[i] 的位置，所以位于 j 右侧的所有元素都小于等于 nums[i]，而位于 j 左侧的后缀元素都大于等于 nums[j] > nums[i]。把 nums[i] 放进位置 j 后，它正好夹在左侧更大值与右侧更小值之间，降序性质纹丝不动。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
