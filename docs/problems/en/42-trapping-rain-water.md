# #42 Trapping Rain Water (接雨水)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/42-trapping-rain-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/42-trapping-rain-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/trapping-rain-water/](https://leetcode.com/problems/trapping-rain-water/)

Trapping Rain Water (LC 42) is an iconic interview Hard problem. Using converging two pointers that track `leftMax` and `rightMax` and always settle the shorter side, it eliminates prefix arrays to compute total trapped water in O(n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Hard | two-pointers | `O(n)` | `O(1)` |

![#42 Trapping Rain Water Whiteboard](../../../assets/whiteboard/prob-trap-rain-en.jpg)

## Original Summary

Given an array of non-negative integers representing the heights of unit-width vertical bars placed side by side, compute the total volume of rainwater trapped in the basins between bars after rain falls.

The cleanest way to think about rainwater is column by column rather than basin by basin. Above any column `i`, the water surface rises to `min(leftMax[i], rightMax[i])`, where `leftMax[i]` is the tallest bar to its left and `rightMax[i]` is the tallest bar to its right. Subtracting `height[i]` gives the exact water held on top of column `i`.

Scanning left and right for every column takes O(n^2) time. Precomputing prefix-max and suffix-max arrays brings time down to O(n), but uses O(n) extra memory.

We can drop that extra space to O(1) with two converging pointers `left` and `right` tracking running highs `leftMax` and `rightMax`. At first glance it may seem premature to finalize a column before seeing the middle bars, yet the bottleneck principle makes it airtight. Whenever `height[left] < height[right]`, we already know a wall on the right stands strictly taller than `height[left]`—and because we always advance whichever side is shorter, the true maximum to the right of `left` is guaranteed to be at least `leftMax`. No future bar in the middle can lower the right side below `leftMax`, so `leftMax` alone dictates column `left`'s water level.

Thus, when `height[left] < height[right]`, we either raise `leftMax` or add `leftMax - height[left]` to our total and advance `left`. Otherwise we handle `right` symmetrically using `rightMax` and step `right` inward. When the pointers meet, every column has been accounted for in one linear pass.

## Fresh Dry-Run Example

Trace `[2, 0, 3, 1, 0, 2]` with `left = 0`, `right = 5`, `leftMax = 0`, `rightMax = 0`, `water = 0`.

First, `height[0] = 2` is not less than `height[5] = 2`, so we process `right`: set `rightMax = 2` and move `right` to `4` (`0`). Next, `2 >= 0`, so we add `rightMax - 0 = 2` (`water = 2`) and move `right` to `3` (`1`). Next, `2 >= 1`, so we add `rightMax - 1 = 1` (`water = 3`) and move `right` to `2` (`3`).

Now `height[0] = 2 < height[2] = 3`, so we switch to `left`: set `leftMax = 2` and move `left` to `1` (`0`). Again `0 < 3`, so we add `leftMax - 0 = 2` (`water = 5`) and move `left` to `2`, meeting `right`. The total trapped water is `5`.

**Complexity**: `O(n)` / `O(1)` — Either `left` or `right` moves inward on every iteration for n - 1 steps total, taking O(n) time. Only four scalar variables are stored, using O(1) extra space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: Both monotonic stack and two pointers run in O(n)—which one is better in interviews?**

Two pointers sum water vertically column by column in O(1) space, whereas a monotonic stack fills concave layers horizontally using O(n) space. Coding the O(1)-space two-pointer solution while being able to explain the monotonic stack alternative is the gold standard in interviews.

**Q: Could the two-pointer loop go out of bounds when the array has fewer than 3 bars?**

Not at all. For an empty array `left = 0` and `right = -1`, so the loop never executes and returns `0`. For lengths 1 or 2, the pointers only update a running max without adding water, returning `0` safely.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
