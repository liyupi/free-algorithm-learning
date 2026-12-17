# #42 接雨水 (Trapping Rain Water)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/42-trapping-rain-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/42-trapping-rain-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/trapping-rain-water/](https://leetcode.cn/problems/trapping-rain-water/)

接雨水（LC 42）是双指针与单调栈领域的必考难题。相向双指针通过动态维护左右最高墙并始终结算较矮一侧，摆脱了前缀最大值数组，仅用 O(n) 时间与 O(1) 额外空间即可精确累加全部储水量。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | two-pointers | `O(n)` | `O(1)` |

![#42 接雨水 Whiteboard](../../../assets/whiteboard/prob-trap-rain-zh.jpg)

## 题目核心要求

给定一组非负整数表示一排宽度均为 1 的实心立柱高度。暴雨过后，低洼处会被两侧更高的立柱拦住从而积水，我们需要计算出整排立柱之间总共能留住多少单位的雨水。

解决接雨水问题最重要的一步，是把视线从「一整片大水坑」聚焦到「单独某一列柱子头顶上能存多少水」。对于第 `i` 列柱子而言，它上方能蓄住的水位完全由左右两边最高的那两堵墙共同决定：它左边所有柱子的最大值 `leftMax` 和右边所有柱子的最大值 `rightMax` 里较矮的那一边，就是这一列的水面天花板。用这个水面高度减去当前柱子自身的高度，就是第 `i` 列贡献的储水量。

如果我们在每一列都分别向左、向右各遍历一遍去寻找最高柱子，总时间会达到 O(n²)。为了提速，我们可以提前开辟两个数组分别记录从左往右的前缀最大值和从右往左的后缀最大值，这样就能在 O(n) 时间内算完答案，但需要付出 O(n) 的额外内存。

想要把额外空间彻底压到 O(1)，我们就要请出相向双指针 `left` 和 `right`，并且同步维护它们各自走过区域里的最高墙 `leftMax` 和 `rightMax`。很多同学第一次看双指针接雨水时会疑惑：明明还没看过中间的柱子，怎么敢直接结算其中一侧的雨水呢？秘诀在于短板效应。假设此刻 `height[left] < height[right]`，这不仅说明右端已经立着一根比当前左柱子更高的柱子，结合我们总是移动较矮一侧的推进规律，右侧已经出现过的最大高度也一定大于等于 `leftMax`。换句话说，对于 `left` 位置来说，它的水位上限已经百分之百被 `leftMax` 锁死了，中间就算以后冒出再高的柱子也只会抬高右侧最高墙，根本不会改变较矮的一边是 `leftMax` 这个事实。

因此只要发现 `height[left] < height[right]`，我们就能立刻安心结算 `left` 这一列：如果当前柱子刷新了 `leftMax`，它上面就存不了水，我们更新 `leftMax`；否则就累加 `leftMax - height[left]`，然后把 `left` 右移一格。反之就对称地结算 `right` 这一列并把 `right` 左移一格。直到两根指针相遇，所有柱子头顶的积水就一滴不漏地统计完毕了。

## 手算推演示例

我们拿高度数组 `[2, 0, 3, 1, 0, 2]` 来走一遍双指针。初始 `left = 0`（`2`），`right = 5`（`2`），`leftMax = 0`，`rightMax = 0`，总水量 `water = 0`。

第一步比较 `height[0]`（`2`）与 `height[5]`（`2`），左边并不严格小于右边，于是我们处理右侧：更新 `rightMax = 2`，`right` 左移到 `4`（`0`）。第二步比较 `2` 与 `0`，继续处理右侧：`0 < rightMax(2)`，累加水量 `2 - 0 = 2`，`right` 移到 `3`（`1`）。第三步比较 `2` 与 `1`，依然处理右侧：`1 < rightMax(2)`，累加水量 `2 - 1 = 1`，此时总水量为 `3`，`right` 移到 `2`（`3`）。

第四步比较 `height[0]`（`2`）与 `height[2]`（`3`），现在左边更矮，于是我们切换到处理左侧：更新 `leftMax = 2`，`left` 右移到 `1`（`0`）。第五步比较 `height[1]`（`0`）与 `height[2]`（`3`），左边仍更矮，累加水量 `leftMax(2) - 0 = 2`，总水量来到 `5`，`left` 移到 `2` 与 `right` 重合，循环结束，返回最终总水量 `5`。

**复杂度分析**: `O(n)` / `O(1)` — 左右两根指针从数组两端出发，每轮循环严格移动其中一根，总共执行 n - 1 步，因此时间复杂度为 O(n)。算法全程只维护四个整型状态变量，额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def trap(height: List[int]) -> int:
    left, right = 0, len(height) - 1
    left_max = 0
    right_max = 0
    water = 0
    while left < right:
        if height[left] < height[right]:
            if height[left] >= left_max:
                left_max = height[left]
            else:
                water += left_max - height[left]
            left += 1
        else:
            if height[right] >= right_max:
                right_max = height[right]
            else:
                water += right_max - height[right]
            right -= 1
    return water
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function trap(height) {
  let left = 0;
  let right = height.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let water = 0;
  while (left < right) {
    if (height[left] < height[right]) {
      if (height[left] >= leftMax) {
        leftMax = height[left];
      } else {
        water += leftMax - height[left];
      }
      left++;
    } else {
      if (height[right] >= rightMax) {
        rightMax = height[right];
      } else {
        water += rightMax - height[right];
      }
      right--;
    }
  }
  return water;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function trap(height: number[]): number {
  let left = 0;
  let right = height.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let water = 0;
  while (left < right) {
    if (height[left] < height[right]) {
      if (height[left] >= leftMax) {
        leftMax = height[left];
      } else {
        water += leftMax - height[left];
      }
      left++;
    } else {
      if (height[right] >= rightMax) {
        rightMax = height[right];
      } else {
        water += rightMax - height[right];
      }
      right--;
    }
  }
  return water;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int trap(int[] height) {
        int left = 0;
        int right = height.length - 1;
        int leftMax = 0;
        int rightMax = 0;
        int water = 0;
        while (left < right) {
            if (height[left] < height[right]) {
                if (height[left] >= leftMax) {
                    leftMax = height[left];
                } else {
                    water += leftMax - height[left];
                }
                left++;
            } else {
                if (height[right] >= rightMax) {
                    rightMax = height[right];
                } else {
                    water += rightMax - height[right];
                }
                right--;
            }
        }
        return water;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
using namespace std;

class Solution {
public:
    int trap(vector<int>& height) {
        int left = 0;
        int right = static_cast<int>(height.size()) - 1;
        int leftMax = 0;
        int rightMax = 0;
        int water = 0;
        while (left < right) {
            if (height[left] < height[right]) {
                if (height[left] >= leftMax) {
                    leftMax = height[left];
                } else {
                    water += leftMax - height[left];
                }
                left++;
            } else {
                if (height[right] >= rightMax) {
                    rightMax = height[right];
                } else {
                    water += rightMax - height[right];
                }
                right--;
            }
        }
        return water;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func trap(height []int) int {
	left, right := 0, len(height)-1
	leftMax, rightMax := 0, 0
	water := 0
	for left < right {
		if height[left] < height[right] {
			if height[left] >= leftMax {
				leftMax = height[left]
			} else {
				water += leftMax - height[left]
			}
			left++
		} else {
			if height[right] >= rightMax {
				rightMax = height[right]
			} else {
				water += rightMax - height[right]
			}
			right--
		}
	}
	return water
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 单调栈和双指针都能在 O(n) 内做接雨水，面试时推荐写哪一种？**

两者的本质区别在于求和方向不同：双指针是「按列竖着算」，代码短且空间是更优的 O(1)；单调栈是「按层横着算」，每当遇到更高的右墙就一层层结算凹槽，空间是 O(n)。面试中优先写出双指针版本展示 O(1) 空间优化，同时口头点出单调栈按行蓄水的思路，会让面试官印象非常深刻。

**Q: 如果输入数组为空或者长度小于 3，这段双指针代码会不会越界？**

完全不会越界。当数组为空时 `left = 0`、`right = -1`，`while (left < right)` 根本不会进入循环直接返回 `0`；当长度为 1 或 2 时，至多更新一次 `leftMax` 或 `rightMax`，不会累加任何雨水，同样安全返回 `0`。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
