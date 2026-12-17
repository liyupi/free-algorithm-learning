# #11 盛最多水的容器 (Container With Most Water)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/11-container-with-most-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/11-container-with-most-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/container-with-most-water/](https://leetcode.cn/problems/container-with-most-water/)

盛最多水的容器（LC 11）是相向双指针配合贪心淘汰的代表题。左右指针从两端起步，每步果断向内收缩较矮的那块木板，既不漏掉最优解又把时间从 O(n²) 降到 O(n)，额外空间只要 O(1)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | two-pointers | `O(n)` | `O(1)` |

## 题目核心要求

横轴上等间距竖着一排高低不一的木板，咱们要从中挑出两块，让它们和底部的横轴围成一个蓄水槽。水槽不能倾斜，能装多少水由两块板的水平间距乘以较矮那块板的高度决定，请算出最大能装多少水。

## 为什么暴力枚举撑不住

鱼皮如果想在阳台挑两块挡板围个简易鱼缸，最朴素的做法当然是两两配对全试一遍，算完每一对的容积再挑最大的。

写进代码就是两层嵌套循环，耗时直接来到 $O(n^2)$。挡板一多到上万块，光算配对就得算几千万次，明显太慢了。

## 木桶短板决定挪哪边

咱们拆开容积公式来看，蓄水量等于「两板之间的宽度 × 较矮那块板的高度」。

一开始把左指针 `left` 放在最左头，右指针 `right` 放在最右头，这时候宽度已经拉到了全场的极限值。接下来不管咱们往里挪哪一边，宽度都必然会严格变小。

宽度铁定缩水了，想让容积不降反升，唯一的指望就是让「较矮那块板的高度」变高。这时候经典的木桶效应就派上用场了。

假如左边木板比右边矮，你还非要去往里挪右边那块高板，会怎么样？新配出来的高度上限依然被左边那块矮板死死压着，绝不可能变高，可宽度却实打实变窄了，算出来的面积只可能更小。

**换句话说，对于当前较矮的那块木板，它跟对面高板搭档已经是它这辈子能拿到最宽的组合了。**

再让它跟更靠里的木板配对只会越来越亏，咱们完全可以放心地把它直接淘汰出局，把较矮那一侧的指针往里迈 1 步！

## 两边一样高时该怎么挪

每一步淘汰掉当前较矮的边界，顺手更新最大面积，直到左右指针碰头，只遍历一趟就拿到了全局最优解。

很多零基础小伙伴会卡在一个问题上，万一左右两块木板正好一样高，该挪左边还是挪右边？其实挪哪边都行，因为当前两块板已经把高度天花板锁死在这个值上了，以后要想面积反超，新挑出的两块板必须全都严格比现在高，当前这两块谁也留不住。

## 手算推演示例

咱们拿高度数组 `[3, 7, 2, 5, 8, 4]` 手算一遍。起跑时 `left = 0`（高 `3`）、`right = 5`（高 `4`），宽度是 `5`，容积为 `min(3, 4) * 5 = 15`。左边 `3` 较矮，把 `left` 往右挪到 `1`。

现在 `left = 1`（高 `7`）、`right = 5`（高 `4`），宽度变成 `4`，容积为 `min(7, 4) * 4 = 16`，刷新最大纪录。这回右边 `4` 较矮，把 `right` 往左挪到 `4`。

接着 `left = 1`（高 `7`）、`right = 4`（高 `8`），宽度是 `3`，容积飙到 `min(7, 8) * 3 = 21`，再次刷新纪录！左边 `7` 略矮，咱们把 `left` 挪到 `2`（高 `2`，容积 `4`），再挪到 `3`（高 `5`，容积 `5`）。

下一步 `left` 移到 `4` 与 `right` 碰头，循环结束，最终稳稳输出最大水量 `21`。

**复杂度分析**: `O(n)` / `O(1)` — 左右指针一左一右往中间靠拢，合起来正好移动 n - 1 步，每步只做常数次比较和乘法，所以总时间复杂度为 O(n)。全程只用到左右下标和最大容量这几个变量，额外空间复杂度是 O(1)。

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

**Q: 左右两块木板恰好一样高时，应该挪左边、挪右边，还是两边一起挪？**

挪任意一边，甚至两边一起往里挪 1 格都是对的。因为容积瓶颈已经卡死在这个共同高度上了，后面宽度只会越来越窄，要想超越当前面积，新的左右两块板必须同时严格高于现在的高度，所以眼前这两块板都不可能再参与构成更优解。

**Q: 这道题和「接雨水」长得很像，它们的本质区别在哪？**

这道题只挑 2 块板，并且把它们中间的其他板全部当空气忽略掉，算的是 1 个大矩形的面积。而「接雨水」里每一根柱子都实打实占着坑位，咱们算的是每一列柱子头顶能兜住多少水再求和，所以计算公式和指针逻辑完全不同。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
