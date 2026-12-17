# #75 Sort Colors (颜色分类)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/75-sort-colors?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/sort-colors/](https://leetcode.com/problems/sort-colors/)

Sort Colors implements the Dutch National Flag 3-way partition using low, mid, and high pointers to maintain 0s, 1s, unexamined items, and 2s in a single pass with O(n) time and O(1) in-place space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | tricks | `O(n)` | `O(1)` |

## Original Summary

Given an array nums containing only 0, 1, and 2 (representing red, white, and blue), sort it in place without calling any library sort so that all 0s come first, followed by 1s, then 2s. For [2, 1, 0, 2, 0, 1], the result is [0, 0, 1, 1, 2, 2].

A straightforward two-pass counting approach tallies the occurrences of 0, 1, and 2 and overwrites the array in a second pass. When an interviewer asks for a true single-pass in-place solution, the answer is Edsger Dijkstra's Dutch National Flag partition—the exact same 3-way partition used inside modern Quick Sort.

Maintain three pointers `low`, `mid`, and `high` enforcing a strict loop invariant at all times: indices `[0, low - 1]` hold finalized 0s, `[low, mid - 1]` hold finalized 1s, `[mid, high]` hold unexamined elements, and `[high + 1, n - 1]` hold finalized 2s.

Start with `low = 0`, `mid = 0`, and `high = n - 1`, and keep going while `mid <= high`. When `nums[mid] === 0`, swap `nums[low]` with `nums[mid]` and increment both `low` and `mid`—advancing `mid` is safe because any element swapped from `low` was already inspected as a 1 (or `low === mid`). When `nums[mid] === 1`, it already belongs in the middle region, so simply increment `mid`.

When `nums[mid] === 2`, swap `nums[mid]` with `nums[high]` and decrement ONLY `high`, keeping `mid` stationary! The value brought over from `high` has never been inspected yet and might be a 0 or another 2, so the next iteration must examine `nums[mid]` again. Once `mid > high`, the unexamined region is empty and the array is completely partitioned in one pass.

## Fresh Dry-Run Example

Let us trace `[2, 1, 0, 2, 0, 1]` starting at `low = 0, mid = 0, high = 5`.

Step 1: `nums[0] = 2`, swap with `nums[5] = 1` -> `[1, 1, 0, 2, 0, 2]`, decrement `high = 4`, keep `mid = 0`.

Step 2 & 3: `nums[0] = 1` and `nums[1] = 1` both advance `mid` to `2`.

Step 4: `nums[2] = 0`, swap with `nums[0] = 1` -> `[0, 1, 1, 2, 0, 2]`, advance `low = 1, mid = 3`.

Step 5: `nums[3] = 2`, swap with `nums[4] = 0` -> `[0, 1, 1, 0, 2, 2]`, decrement `high = 3`, keep `mid = 3`. Notice how `0` landed right at `mid = 3`, demonstrating why `mid` must stay put!

Step 6: inspect `nums[3] = 0`, swap with `nums[1] = 1` -> `[0, 0, 1, 1, 2, 2]`, advance `low = 2, mid = 4`. Now `mid > high`, ending the loop with the sorted array.

**Complexity**: `O(n)` / `O(1)` — Every iteration either increments mid or decrements high, shrinking the unexamined window by 1 every time for at most n steps (O(n) time). All swaps happen in place using O(1) extra space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def sort_colors(nums: list[int]) -> None:
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function sortColors(nums) {
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++;
      mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    }
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function sortColors(nums: number[]): void {
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++;
      mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public void sortColors(int[] nums) {
        int low = 0;
        int mid = 0;
        int high = nums.length - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                swap(nums, low, mid);
                low++;
                mid++;
            } else if (nums[mid] == 1) {
                mid++;
            } else {
                swap(nums, mid, high);
                high--;
            }
        }
    }

    private void swap(int[] nums, int i, int j) {
        int tmp = nums[i];
        nums[i] = nums[j];
        nums[j] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <utility>
using namespace std;

class Solution {
public:
    void sortColors(vector<int>& nums) {
        int low = 0;
        int mid = 0;
        int high = static_cast<int>(nums.size()) - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                swap(nums[low], nums[mid]);
                ++low;
                ++mid;
            } else if (nums[mid] == 1) {
                ++mid;
            } else {
                swap(nums[mid], nums[high]);
                --high;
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

func sortColors(nums []int) {
	low, mid, high := 0, 0, len(nums)-1
	for mid <= high {
		if nums[mid] == 0 {
			nums[low], nums[mid] = nums[mid], nums[low]
			low++
			mid++
		} else if nums[mid] == 1 {
			mid++
		} else {
			nums[mid], nums[high] = nums[high], nums[mid]
			high--
		}
	}
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Why do we advance mid after swapping a 0 with low, yet keep mid stationary after swapping a 2 with high?**

Since mid >= low, everything in [low, mid - 1] was already verified as 1 (or low == mid itself), so the value swapped from low needs no re-inspection. By contrast, high sits inside the unexamined region, so the value swapped from high could be 0 or 2 and must be checked next.

**Q: How would this approach generalize if there were k distinct colors instead of 3?**

Counting sort handles small k cleanly in O(n + k) time and O(k) space. If strict O(1) extra space is required, recursively partitioning colors around the median color achieves O(n log k) time in place.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
