# #11 Container With Most Water (盛最多水的容器)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/11-container-with-most-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/11-container-with-most-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/container-with-most-water/](https://leetcode.com/problems/container-with-most-water/)

Container With Most Water (LC 11) combines inward two pointers with greedy pruning. Starting from the widest span and always advancing the shorter boundary eliminates suboptimal pairs in O(n) time and O(1) extra space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | two-pointers | `O(n)` | `O(1)` |

## Original Summary

Imagine a row of vertical boards of varying heights spaced one unit apart along the x-axis. Choose two boards to form a rectangular water container with the ground, where capacity equals the horizontal distance between them times the shorter board's height, and find the maximum possible capacity.

Checking every pair of boards with a nested loop takes O(n^2) time, which is far too slow for large inputs.

Instead, start with the widest possible container by placing `left` at the first board and `right` at the last board. Every inward step shrinks the horizontal width, so the only way to discover a larger area is to increase the limiting height—the shorter of the two boards.

Here is why greedily moving the shorter side never misses the global optimum. Suppose `height[left] <= height[right]`. If we kept `left` fixed and moved `right` inward, the width would decrease while the water height could never exceed `height[left]`. Therefore, no narrower container paired with this `left` board can ever beat the current area. We have completely exhausted `left`'s potential, so advancing `left` inward is safe and provably optimal.

Repeating this comparison until `left` meets `right` eliminates one candidate board at every step, reducing the search from O(n^2) to a single O(n) pass. If both sides have equal height, moving either pointer is equally valid because improving on the current area requires finding two strictly taller boards inside the remaining range anyway.

## Fresh Dry-Run Example

Trace `[3, 7, 2, 5, 8, 4]`. Start at `left = 0` (height `3`) and `right = 5` (height `4`): width `5`, area `min(3, 4) * 5 = 15`. Since `3 < 4`, advance `left` to `1`.

Now `left = 1` (`7`) and `right = 5` (`4`): width `4`, area `min(7, 4) * 4 = 16` (new best). Since `4 < 7`, move `right` to `4`.

Now `left = 1` (`7`) and `right = 4` (`8`): width `3`, area `min(7, 8) * 3 = 21` (new best). Move `left` to `2` (`2`, area `4`), then to `3` (`5`, area `5`), and finally to `4` where the pointers meet. The maximum capacity is `21`.

**Complexity**: `O(n)` / `O(1)` — The two pointers take exactly n - 1 combined inward steps with O(1) work per step, giving O(n) time and O(1) extra space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: When both boundary boards have the same height, should we move left, right, or both?**

Moving either side—or both—is mathematically sound. Any strictly larger container inside a narrower span must use two boards strictly taller than the current shared height, so neither current endpoint can be part of a better solution.

**Q: This looks similar to Trapping Rain Water—what is the core difference?**

Here you pick just two walls and ignore everything between them to maximize a single rectangle's area. In Trapping Rain Water, every bar occupies space and you sum the water held above each individual column.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
