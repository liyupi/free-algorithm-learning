# #283 移动零 (Move Zeroes)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/move-zeroes/](https://leetcode.cn/problems/move-zeroes/)

移动零（LC 283）是同向快慢双指针原地分区的代表题。通过慢指针维护非零区尾端、快指针探测非零元素并原地交换，算法仅需单次遍历即可在 O(n) 时间与 O(1) 额外空间内保序移动所有零。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | two-pointers | `O(n)` | `O(1)` |

## 题目核心要求

给定一个整数数组，我们需要在不使用额外数组的前提下，把里面所有的 0 都挪到数组的末尾，同时严格保持所有非零元素彼此之间的原始先后顺序不变。

如果允许额外开辟一个新数组，这道题几乎没有难度：我们只需要把所有非零元素按顺序抄进新数组，剩下的空位全部填 0 即可。可是题目要求原地修改，如果我们每次发现一个 0 就把它后面的所有元素统统往前搬移一格，那么当数组前面连续堆着很多 0 时，反复搬移数据的总次数就会变成 O(n²)。

要想只遍历一遍就完成原地整理，我们可以请出同向快慢双指针。我们把慢指针 `slow` 想象成「整理好区域的边界」，它的左边全部都是已经按原顺序排好的非零元素，而 `slow` 当前指着的位置就是下一个非零元素应该落脚的空位。快指针 `fast` 则像侦察兵一样从左到右逐个检查每个元素。

每当快指针 `fast` 遇到一个非零数字时，我们就把它交换到慢指针 `slow` 所在的位置，然后把 `slow` 向前推进一格。为什么直接交换不会打乱顺序呢？因为只要数组里出现过 0，`slow` 指向的一定是之前留在前面的某个 0，把后面的非零数字和它对调，既把非零元素紧凑地放到了它该去的地方，又顺手把那个 0 甩到了后面。如果数组开头压根没有 0，那么 `slow` 和 `fast` 一直重合，我们只要判断两者不相等时才执行交换，就能省掉多余的自我赋值。

也有同学习惯采用「先覆盖非零、最后统一补零」的两步写法。两种做法的时间复杂度都是 O(n)，但当数组里绝大多数元素都是 0、只有极少数非零数字时，交换法写入内存的总次数明显更少，因为我们不需要在末尾把原本就是 0 的位置再重写一遍。

## 手算推演示例

我们拿数组 `[0, 4, 0, 7, 2]` 来跟踪快慢指针的变化。初始时 `slow = 0`，`fast` 从下标 `0` 开始向右移动。

当 `fast = 0` 时，`nums[0]` 是 `0`，我们什么都不做，`slow` 保持在 `0`。当 `fast = 1` 时，`nums[1]` 是 `4`，它是非零元素，于是我们交换下标 `0` 和 `1`，数组变为 `[4, 0, 0, 7, 2]`，`slow` 前进到 `1`。

当 `fast = 2` 时，`nums[2]` 是 `0`，直接跳过。当 `fast = 3` 时，`nums[3]` 是 `7`，我们交换下标 `1` 和 `3`，数组变为 `[4, 7, 0, 0, 2]`，`slow` 前进到 `2`。最后 `fast = 4` 时遇到 `2`，我们交换下标 `2` 和 `4`，数组变成 `[4, 7, 2, 0, 0]`，`slow` 前进到 `3`。遍历结束，所有非零元素保持 `4, 7, 2` 的原始顺序，两个 `0` 全部整齐排在末尾。

**复杂度分析**: `O(n)` / `O(1)` — 快指针从头到尾严格遍历数组一次，每次比较与交换都是常数时间操作，总时间复杂度为 O(n)。整个过程只使用了两个整型下标变量，额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def move_zeroes(nums: List[int]) -> None:
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != 0:
            if slow != fast:
                nums[slow], nums[fast] = nums[fast], nums[slow]
            slow += 1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function moveZeroes(nums) {
  let slow = 0;
  for (let fast = 0; fast < nums.length; fast++) {
    if (nums[fast] !== 0) {
      if (slow !== fast) {
        const temp = nums[slow];
        nums[slow] = nums[fast];
        nums[fast] = temp;
      }
      slow++;
    }
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function moveZeroes(nums: number[]): void {
  let slow = 0;
  for (let fast = 0; fast < nums.length; fast++) {
    if (nums[fast] !== 0) {
      if (slow !== fast) {
        const temp = nums[slow];
        nums[slow] = nums[fast];
        nums[fast] = temp;
      }
      slow++;
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public void moveZeroes(int[] nums) {
        int slow = 0;
        for (int fast = 0; fast < nums.length; fast++) {
            if (nums[fast] != 0) {
                if (slow != fast) {
                    int temp = nums[slow];
                    nums[slow] = nums[fast];
                    nums[fast] = temp;
                }
                slow++;
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>
using namespace std;

class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        int slow = 0;
        for (int fast = 0; fast < static_cast<int>(nums.size()); fast++) {
            if (nums[fast] != 0) {
                if (slow != fast) {
                    swap(nums[slow], nums[fast]);
                }
                slow++;
            }
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func moveZeroes(nums []int) {
	slow := 0
	for fast := 0; fast < len(nums); fast++ {
		if nums[fast] != 0 {
			if slow != fast {
				nums[slow], nums[fast] = nums[fast], nums[slow]
			}
			slow++
		}
	}
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 交换法和「先覆盖非零再尾部补零」哪种写操作更少？**

两者都是 O(n) 时间复杂度。当数组里非零元素很少、大部分是 0 时，交换法只会在遇到非零元素时写入两次，总写入次数和 0 的数量无关；而当数组里几乎全是非零元素、只有极少数 0 时，覆盖法每个元素只写一次，写入次数会略少一些。面试时能讲清楚这两种场景的权衡会非常加分。

**Q: 为什么把 `nums[slow]` 和 `nums[fast]` 交换后，中间的非零元素顺序不会被破坏？**

我们始终维持一个循环不变量：区间 `[0, slow - 1]` 全部是按原顺序排好的非零元素，而区间 `[slow, fast - 1]` 里装的全都是 0。因此 `slow` 要么和 `fast` 重合，要么指向最靠左的那个 0，把 `fast` 处的非零元素换到 `slow` 只会紧接在已有非零区的后面，绝不会越过任何其他非零元素。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
