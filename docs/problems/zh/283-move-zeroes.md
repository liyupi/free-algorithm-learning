# #283 移动零 (Move Zeroes)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/move-zeroes/](https://leetcode.cn/problems/move-zeroes/)

移动零（LC 283）是同向快慢双指针原地分区的经典入门题。用慢指针守住非零区尾端，快指针一路探测非零元素并原地互换，只需 1 次遍历就能以 O(n) 时间、O(1) 空间保序把所有 0 挪到末尾。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | two-pointers | `O(n)` | `O(1)` |

## 题目核心要求

给你一个整数数组，要求在不额外开辟新数组的前提下，把里面所有的 0 都挪到数组最末尾，同时还要保证所有非零数字彼此之间的原始先后顺序一点都不乱。

## 遇到 0 直接前移为什么慢

如果题目允许咱们新开一个数组，那几乎白给。把所有非零数按顺序抄进新数组，后面空出来的格子全填 `0` 就收工了。

可题目偏偏要求「原地修改」。你要是傻傻地每看到一个 `0`，就把它后面的所有数字统统往前搬 1 格，一旦数组开头堆满了一长串 `0`，反复搬运数据的次数会直接飙到 $O(n^2)$。

## 用快慢双指针整理书架

咱们换个贴近日常的画面。周末鱼皮整理书架，一排技术书中间东一块西一块夹着几个空盒子（代表 `0`），鱼皮想把真书按原来的顺序全部靠左挤紧，空盒子统一挪到最右边，而且旁边没有多余的空书架可以中转。

这时候派两个配合默契的指针上场最合适。慢指针 `slow` 站在「已经排好的真书区」紧挨着的下一个空位上，它左边全是排整齐的真书；快指针 `fast` 当侦察兵，从左到右逐个格子扫过去。

每当快指针 `fast` 发现一本真书（非零数字），咱们就把它和 `slow` 所在位置的格子对调，然后把 `slow` 往右挪 1 格。

**只要前面出现过 `0`，`slow` 指着的位置就一定是留在最左边的那个 `0`。**

所以把 `fast` 找到的真书和 `slow` 互换，既让这本真书严丝合缝地接在真书区尾巴后面，又顺手把那个空盒子甩到了后面，一举两得！如果开头压根没有 `0`，`slow` 和 `fast` 会一路肩并肩重合着走，咱们只要加个 `slow !== fast` 的判断再交换，就能省掉无意义的自己换自己。

## 交换法与覆盖法怎么选

不少小伙伴还见过另一种两步写法，也就是先用慢指针把所有非零数一路往左覆盖，最后再把 `slow` 后面剩下的位置统一刷成 `0`。

两种写法的时间复杂度都是 $O(n)$，差别藏在写内存的次数里。如果数组里绝大多数都是 `0`、只有零星几个非零数，交换法只动那几个非零数，写入次数少得多，完全不用把末尾原本就是 `0` 的位置再白白刷一遍。

## 手算推演示例

咱们拿数组 `[0, 4, 0, 7, 2]` 来盯着快慢指针每一步怎么动。刚开始 `slow = 0`，`fast` 从下标 `0` 出发。

当 `fast = 0` 时，`nums[0]` 是 `0`，直接略过，`slow` 停在 `0` 不动。走到 `fast = 1` 时遇到非零数 `4`，把它和 `slow = 0` 交换，数组变成 `[4, 0, 0, 7, 2]`，`slow` 前进到 `1`。

来到 `fast = 2` 时，`nums[2]` 还是 `0`，继续略过。走到 `fast = 3` 时发现 `7`，交换下标 `1` 和 `3`，数组变成 `[4, 7, 0, 0, 2]`，`slow` 前进到 `2`。

最后 `fast = 4` 找到 `2`，交换下标 `2` 和 `4`，数组变成 `[4, 7, 2, 0, 0]`，`slow` 来到 `3`。循环收尾，真书 `4、7、2` 顺序丝毫未乱，两个 `0` 整整齐齐排在了最右端。

**复杂度分析**: `O(n)` / `O(1)` — 快指针把数组从头到尾严格扫了 1 遍，每一步只做常数次判断和交换，总时间复杂度为 O(n)。全程只用到 slow 和 fast 两个整型变量，没有开辟新数组，额外空间复杂度为 O(1)。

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

两者时间复杂度都是 O(n)，具体谁更省写操作要看 0 的比例。如果数组里大部分都是 0、非零元素很少，交换法只在碰到非零数时各写 2 次，总写入量和 0 的数量完全无关；反过来如果数组几乎全是非零数，覆盖法每个位置只写 1 次，写操作会稍微少一点，面试时把这两头权衡讲出来特别加分。

**Q: 把 `nums[slow]` 和 `nums[fast]` 直接互换，为什么不会打乱中间非零元素的顺序？**

咱们全程守着一条铁律，区间 `[0, slow - 1]` 里全是按原顺序排好的非零数，而区间 `[slow, fast - 1]` 里装的全是 0。也就是说 `slow` 要么跟 `fast` 重合，要么正指着最靠左的那个 0，把 `fast` 处的非零数换过去只会紧接在非零区尾巴后头，绝不可能跨过其他非零元素。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
