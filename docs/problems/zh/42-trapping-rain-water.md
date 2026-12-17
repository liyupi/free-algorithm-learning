# #42 接雨水 (Trapping Rain Water)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/42-trapping-rain-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/42-trapping-rain-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/trapping-rain-water/](https://leetcode.cn/problems/trapping-rain-water/)

接雨水（LC 42）是双指针和单调栈领域的大厂压轴高频题。相向双指针边走边维护左右最高墙，始终结算较矮那一侧，直接甩掉前后缀数组，以 O(n) 时间与 O(1) 额外空间精准算出总储水量。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Hard | two-pointers | `O(n)` | `O(1)` |

![#42 接雨水 Whiteboard](../../../assets/whiteboard/prob-trap-rain-zh.jpg)

## 题目核心要求

给你一组非负整数，代表一排宽度都为 1 的实心立柱高度。一场大雨过后，低洼处会被左右两侧更高的立柱兜住积水，请算出整排立柱之间总共能留住多少单位的雨水。

## 从大水坑切到每一列

刚看到接雨水这道 Hard 题，很多人下意识会去数图里有几个大水坑、每个坑长什么奇形怪状，越数脑子越乱。

鱼皮教你一招化繁为简的视角切换。下大雨后小区院子里高低错落的矮墙蓄满雨水，别管水坑弯弯绕绕长啥样，咱们只盯着**单独某一列柱子头顶上能存多深的水**！

站在第 `i` 列柱子上往左右张望，决定你头顶水面天花板的，其实是「你左边最高的那堵墙 `leftMax`」和「你右边最高的那堵墙 `rightMax`」里较矮的那一边。水面高度减去你脚下柱子自身的高度，就是这一列贡献的雨水。

## 进化到 O(1) 双指针

如果每一列都傻傻地往左往右各扫一遍找最高墙，时间会飙到 $O(n^2)$。稍微聪明一点的做法，是提前开两个数组，先从左往右记下所有前缀最高墙，再从右往左记下所有后缀最高墙，时间降到 $O(n)$，但得搭进去 $O(n)$ 额外内存。

想要把额外空间彻底压成 $O(1)$，咱们请出左右双指针 `left` 和 `right` 从两头往中间走，同时只用两个变量 `leftMax` 和 `rightMax` 分别记下「左边走过区域的最高墙」和「右边走过区域的最高墙」。

## 凭什么能直接结算矮边

这是零基础同学看双指针接雨水最容易懵的地方，咱们一口气把这层窗户纸捅破。

假设此刻右边柱子比左边高（也就是 `height[left] < height[right]`）。因为咱们每步都只挪动较矮那一侧的指针，这意味着右边已经出现过的最高墙，铁定大于等于咱们手里记着的 `leftMax`。

**对于 `left` 这一列，决定水面天花板的短板已经 100% 焊死在 `leftMax` 上了。**

就算中间那些还没看过的区域里以后冒出 100 米高的摩天大楼，那也只会把右边最高墙拉得更高，完全改不了「较矮的一边是 `leftMax`」这个铁事实！

所以只要 `height[left] < height[right]`，咱们就能放心结算 `left` 这一列。如果当前柱子比 `leftMax` 还高，它头顶存不住水，顺手刷新 `leftMax` 就行；如果它比 `leftMax` 矮，立刻把 `leftMax - height[left]` 攒进总水量，然后 `left` 右移 1 格。右边更矮时对称处理，直到两根指针碰头，每一滴雨水都不重不漏。

## 手算推演示例

咱们拿高度数组 `[2, 0, 3, 1, 0, 2]` 走一遍双指针。开局 `left = 0`（高 `2`）、`right = 5`（高 `2`），`leftMax = 0`，`rightMax = 0`，总水量 `water = 0`。

第 1 步对比 `height[0]`（`2`）和 `height[5]`（`2`），左边没有严格小于右边，于是先处理右侧。刷新 `rightMax = 2`，`right` 左移到 `4`（高 `0`）。

第 2 步对比 `2` 和 `0`，继续处理右侧，`0` 比 `rightMax`（`2`）矮，头顶存水 `2 - 0 = 2`，总水量来到 `2`，`right` 移到 `3`（高 `1`）。第 3 步对比 `2` 和 `1`，还是处理右侧，`1` 比 `rightMax`（`2`）矮，再存水 `2 - 1 = 1`，总水量涨到 `3`，`right` 移到 `2`（高 `3`）。

第 4 步对比 `height[0]`（`2`）和 `height[2]`（`3`），这回左边更矮，切换到左侧处理。刷新 `leftMax = 2`，`left` 右移到 `1`（高 `0`）。

第 5 步对比 `height[1]`（`0`）和 `height[2]`（`3`），左边依旧更矮，头顶存水 `leftMax(2) - 0 = 2`，总水量飙到 `5`。紧接着 `left` 来到 `2` 和 `right` 碰头，循环结束，精准输出总水量 `5`。

**复杂度分析**: `O(n)` / `O(1)` — 左右两根指针从数组两头往中间推进，每轮循环稳稳移动其中一根，总共只走 n - 1 步，因此总时间复杂度为 O(n)。全程只维护 4 个整型状态变量，没有任何辅助数组，额外空间复杂度为 O(1)。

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

**Q: 单调栈和双指针都能在 O(n) 时间内解接雨水，面试时推荐写哪一种？**

两者的核心差别在计算方向，双指针是「按列竖着算」，代码极短且空间做到最优的 O(1)；单调栈是「按层横着算」，每碰见更高的右墙就一层层填平凹槽，空间要花 O(n)。面试现场优先写双指针秀出 O(1) 空间优化，嘴上顺便补充单调栈按行蓄水的思路，面试官往往眼前一亮。

**Q: 如果传进来的数组是空的，或者长度只有 1 和 2，这套双指针代码会越界吗？**

完全不会越界。数组为空时 `left = 0`、`right = -1`，`while (left < right)` 压根进不去，直接安全返回 `0`。长度为 1 或 2 时，最多刷新一次 `leftMax` 或 `rightMax`，一滴水都不会误加，同样稳稳返回 `0`。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
