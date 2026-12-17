# #11 盛最多水的容器 (Container With Most Water)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/11-container-with-most-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/11-container-with-most-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/container-with-most-water/](https://leetcode.cn/problems/container-with-most-water/)

盛最多水的容器（LC 11）是相向双指针结合贪心剪枝的经典题。左右指针从数组两端出发，每步收缩较矮一侧以在宽度减小的前提下争取更高木板，在 O(n) 时间与 O(1) 额外空间内求得最大容量。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | two-pointers | `O(n)` | `O(1)` |

## 题目核心要求

假设横轴上等间距竖立着一排不同高度的木板，我们需要从中挑选两块木板，让它们和底部横轴一起围成一个蓄水槽。水槽能装下的最大水量等于两块木板之间的水平距离乘以较矮那块木板的高度，且水槽不能倾斜，请计算所能装下的最大水量。

如果用暴力方法枚举任意两块木板的组合，我们需要写两层嵌套循环去计算每一对围成的面积并取最大值，这样会花费 O(n²) 的时间。当木板数量上万时，显然不够快。

我们换个角度来思考蓄水量的决定因素。容量等于「宽度乘以较矮木板的高度」，如果我们把左指针 `left` 放在最左端，把右指针 `right` 放在最右端，此时两块木板之间的宽度已经是所有组合里的最大值了。接下来无论我们往里移动哪一边的指针，宽度都必然会严格变小。

既然宽度一定会缩小，我们唯一能指望让容量变大的方式，就是让「较矮那块木板的高度」有所提升。这里藏着决定胜负的木桶效应：如果我们在当前这一步去移动较高的那块木板，新的较矮高度绝对不可能超过原本那块矮木板，而宽度却变小了，所以移动高木板绝不可能得到更大的容量。换句话说，对于当前那块较矮的木板而言，它和另一端的高木板配对，就已经是它这辈子能拿到的最大宽度组合了，把它和其他更靠里的木板配对只会越来越差，因此我们可以放心地把矮木板这一侧的指针向内收缩一格。

按照这个规则，每一步我们都淘汰掉当前较矮的边界并记录过程中的最大面积，直到左右指针相遇为止。整个过程只需要左右相向遍历一次，就能在不漏掉最优解的前提下把时间复杂度从平方降到线性。当左右两块木板恰好一样高时，移动任意一侧都可以，因为就算留下其中一块，它能支撑的最大高度上限也已经被锁死在这个高度上了，除非未来左右两侧同时遇到更高的木板才可能突破当前面积。

## 手算推演示例

我们拿高度数组 `[3, 7, 2, 5, 8, 4]` 来手算一遍。一开始 `left = 0`（高度 `3`），`right = 5`（高度 `4`），宽度是 `5`，容量为 `min(3, 4) * 5 = 15`。因为左边 `3` 更矮，我们将 `left` 移动到 `1`。

现在 `left = 1`（高度 `7`），`right = 5`（高度 `4`），宽度是 `4`，容量为 `min(7, 4) * 4 = 16`，刷新最大值。此时右边 `4` 更矮，我们将 `right` 移动到 `4`。

接着 `left = 1`（高度 `7`），`right = 4`（高度 `8`），宽度是 `3`，容量为 `min(7, 8) * 3 = 21`，再次刷新最大值。因为左边 `7` 较矮，我们把 `left` 移到 `2`（高度 `2`，容量 `4`），再移到 `3`（高度 `5`，容量 `5`），随后 `left` 移到 `4` 与 `right` 相遇，循环结束。最终答案就是 `21`。

**复杂度分析**: `O(n)` / `O(1)` — 左右指针总共向中间移动 n - 1 步，每步只做常数次比较和乘法运算，所以时间复杂度为 O(n)。算法只维护左右下标与最大面积变量，额外空间复杂度为 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def max_area(height: List[int]) -> int:
    left, right = 0, len(height) - 1
    best = 0
    while left < right:
        width = right - left
        h = min(height[left], height[right])
        best = max(best, width * h)
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return best
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;
  while (left < right) {
    const width = right - left;
    const h = Math.min(height[left], height[right]);
    const area = width * h;
    if (area > best) {
      best = area;
    }
    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }
  return best;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function maxArea(height: number[]): number {
  let left = 0;
  let right = height.length - 1;
  let best = 0;
  while (left < right) {
    const width = right - left;
    const h = Math.min(height[left], height[right]);
    const area = width * h;
    if (area > best) {
      best = area;
    }
    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }
  return best;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int maxArea(int[] height) {
        int left = 0;
        int right = height.length - 1;
        int best = 0;
        while (left < right) {
            int width = right - left;
            int h = Math.min(height[left], height[right]);
            best = Math.max(best, width * h);
            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }
        return best;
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
    int maxArea(vector<int>& height) {
        int left = 0;
        int right = static_cast<int>(height.size()) - 1;
        int best = 0;
        while (left < right) {
            int width = right - left;
            int h = min(height[left], height[right]);
            best = max(best, width * h);
            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }
        return best;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func maxArea(height []int) int {
	left, right := 0, len(height)-1
	best := 0
	for left < right {
		width := right - left
		h := height[left]
		if height[right] < h {
			h = height[right]
		}
		if area := width * h; area > best {
			best = area
		}
		if height[left] < height[right] {
			left++
		} else {
			right--
		}
	}
	return best
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 当左右两块木板一样高时，应该移动左边、右边，还是两边同时移动？**

移动任意一侧甚至同时移动两侧都是正确的。因为当前容量的瓶颈已经是这个共同高度，接下来若想突破当前面积，新选出的两块木板必须全都严格高于当前高度，也就意味着当前的左右两块木板都不可能再参与构成更优解。

**Q: 这道题和「接雨水」看起来很像，它们的核心区别是什么？**

本题只需要挑出两块木板，并且忽略它们中间的其他木板来算一个大矩形的面积；而「接雨水」里所有柱子都真实存在并占据空间，我们要计算的是每一列上方能蓄住的雨水总和。因此两者的计算公式和指针推进逻辑完全不同。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
