# Two Pointers (双指针技巧)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Two Pointers coordinates two indices or node references across an array or linked list to solve sorted-pair matching, in-place deduplication, cycle detection, and merges in O(n) time and O(1) extra space. Rather than allocating auxiliary buffers or running nested loops, each pointer move discards impossible candidates in bulk.

It powers database sort-merge joins, compacting garbage collectors, Git diff trimming, and staple interview problems like 3Sum and Move Zeroes.

To master this pattern quickly, define an exact role for each pointer before coding—once their invariants are clear, every movement shrinks the search space decisively.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Interview Patterns | `O(n)` | `O(1)` | `O(n)` |

![Two Pointers Whiteboard Diagram](../../../../assets/whiteboard/twoPointers-en.jpg)

## Picking Two Souvenirs Along a Sorted Aisle

Picture walking with a teammate down a souvenir aisle sorted by price: `[2, 7, 11, 15]`. You have an exact budget of `9` and want two items that sum to `9`.

Checking every pair with nested loops tests nearly $n^2 / 2$ combinations, and even a hash table requires $O(n)$ extra memory. **Two Pointers** is not a new data structure at all—it simply places two indices at smart starting positions so they cooperate and eliminate huge swaths of pairs in a single pass.

Stand at the cheapest item `2` (left pointer `L`) while your teammate stands at the most expensive item `15` (right pointer `R`). Compare `2 + 15` against `9`, and you know in one addition which side must move inward.

## Three Core Formations and Dry-Run Trace

Almost every Two Pointers problem reduces to one of three clean formations.

![Why advancing the shorter wall in Container With Most Water prunes strictly suboptimal pairs](../../../../assets/whiteboard/twoPointers-water-prune-en.jpg)

**Converging (Opposite-Direction) Pointers** start at both ends of a sorted array and walk toward each other—ideal for pair sums, 3Sum, container water area, and palindrome checks. Trace `[2, 7, 11, 15]` targeting `9`:

| Step | Left `L` (val) | Right `R` (val) | Current sum | Pruning logic & move |
| --- | --- | --- | --- | --- |
| 1 | `0` (`2`) | `3` (`15`) | `17 > 9` | Even the smallest item `2` exceeds `9` with `15`; discard `15`, move `R` left |
| 2 | `0` (`2`) | `2` (`11`) | `13 > 9` | `2 + 11` is still too large; discard `11`, move `R` left |
| 3 | `0` (`2`) | `1` (`7`) | `9 === 9` | Exact match found—return `[0, 1]` |

Every left shift of `R` proves `nums[R]` cannot pair with any remaining element, slicing an $O(n^2)$ search matrix into a single $O(n)$ path. The same elimination proof governs Container With Most Water: moving the taller wall inward can never beat the shorter wall's bottleneck, so advancing the shorter pointer never discards the global optimum.

**Fast & Slow Pointers** move in the same direction with distinct roles. On arrays, `fast` scouts every element while `slow` marks the next write slot for valid items, enabling $O(1)$-space in-place filtering such as deduplicating `[1, 1, 2, 3]` or moving zeroes to the tail. On a [Singly Linked List](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), advancing `fast` by 2 steps and `slow` by 1 step finds the midpoint in one pass or detects cycles via Floyd's tortoise-and-hare proof without a visited set.

**Parallel (Split-Sequence) Pointers** place one cursor at the head of two separate sorted arrays or lists, repeatedly picking the smaller front element—the exact engine powering the merge step of [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

| Formation | Direction | Classic Problems | Time | Extra Space |
| --- | --- | --- | --- | --- |
| Converging pointers | Ends moving inward | Two Sum II, 3Sum, Container Water, Palindrome | $O(n)$ ($O(n^2)$ for 3Sum) | $O(1)$ |
| Fast / Slow (Array) | Same direction read/write | Move Zeroes, Remove Duplicates, Remove Element | $O(n)$ | $O(1)$ |
| Fast / Slow (List) | 1-step & 2-step same way | Midpoint, Cycle Detection, Kth from End | $O(n)$ | $O(1)$ |
| Parallel pointers | Separate sorted streams | Merge Sorted Arrays, Merge Two Lists, Intersection | $O(m + n)$ | $O(1)$ excl. output |

**Two Pointers trades auxiliary memory for crisp loop invariants—delivering linear speed in strict $O(1)$ extra space.**

## Where Two Pointers Power Real-World Engineering

**Database Sort-Merge Joins and LSM-Tree Compaction** in PostgreSQL, MySQL, and RocksDB scan two sorted streams with parallel read cursors, joining or merging gigabytes sequentially with negligible RAM overhead.

![Floyd tortoise-and-hare pointers meeting inside a cycle and locating the cycle entry in O(1) space](../../../../assets/whiteboard/twoPointers-floyd-cycle-en.jpg)

**Mark-Compact Garbage Collectors** in JVM and V8 compact surviving heap objects toward the start of a memory region using a slow write pointer and fast read pointer—the exact mechanics of Move Zeroes running inside your runtime.

**Diff engines like Git** use converging pointers to strip identical leading and trailing lines before running expensive LCS/Myers alignment on the narrow middle delta. Meanwhile, **Floyd's cycle detector** validates routing tables, symlinks, and redirect chains in $O(1)$ space to catch infinite loops before deployment.

## Choosing Between Two Pointers, Sliding Window, and Hash Maps

Reach for [Sliding Window](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when maintaining aggregate state across a contiguous slice; reach for general Two Pointers when matching non-adjacent pairs in sorted data, partitioning in-place, or inspecting linked lists. Read [Sliding Window vs. Two Pointers](https://algo.codefather.cn/en/compare/sliding-window-vs-two-pointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for side-by-side rules.

Between Hash Map and Two Pointers for sum problems: if the input is unsorted and you need original indices (LC 1 Two Sum), a Hash Map finishes in one $O(n)$ pass without disturbing indices. If the input is already sorted—or you need unique value tuples like 3Sum—sorting plus converging pointers saves $O(n)$ memory and simplifies deduplication dramatically.

## Hands-On: In-Place Fast/Slow and Converging 3Sum

### 1. Fast & Slow In-Place Move Zeroes (LC 283)

Keep `slow` pointing to the next slot for a non-zero element. Whenever `fast` sees a non-zero item, swap `nums[slow]` and `nums[fast]` and advance `slow`, preserving relative order in strict $O(1)$ space.

#### 💻 Fast & Slow Pointers: Move Zeroes In-Place (LC 283)

<details open>
<summary><b>Python</b></summary>

```python
def move_zeroes(nums: list[int]) -> list[int]:
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != 0:
            if slow != fast:
                nums[slow], nums[fast] = nums[fast], nums[slow]
            slow += 1
    return nums
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function moveZeroes(nums) {
  // slow 始终指向下一个待放置非零元素的位置
  let slow = 0;
  for (let fast = 0; fast < nums.length; fast++) {
    if (nums[fast] !== 0) {
      if (slow !== fast) {
        const tmp = nums[slow];
        nums[slow] = nums[fast];
        nums[fast] = tmp;
      }
      slow++;
    }
  }
  return nums;
}

// 运行多组边界自测
const a1 = moveZeroes([0, 1, 0, 3, 12]);
const a2 = moveZeroes([0, 0, 0]);
const a3 = moveZeroes([4, 2, 7]);
console.log("移动零结果:", JSON.stringify(a1), JSON.stringify(a2), JSON.stringify(a3));
const ok = JSON.stringify(a1) === "[1,3,12,0,0]" && JSON.stringify(a2) === "[0,0,0]" && JSON.stringify(a3) === "[4,2,7]";
console.log(ok ? "✅ 快慢指针原地移动零自测通过" : "❌ 请检查交换逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function moveZeroes(nums: number[]): number[] {
  let slow = 0;
  for (let fast = 0; fast < nums.length; fast++) {
    if (nums[fast] !== 0) {
      if (slow !== fast) {
        [nums[slow], nums[fast]] = [nums[fast], nums[slow]];
      }
      slow++;
    }
  }
  return nums;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MoveZeroes {
    public static void moveZeroes(int[] nums) {
        int slow = 0;
        for (int fast = 0; fast < nums.length; fast++) {
            if (nums[fast] != 0) {
                if (slow != fast) {
                    int tmp = nums[slow];
                    nums[slow] = nums[fast];
                    nums[fast] = tmp;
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

void moveZeroes(std::vector<int>& nums) {
    int slow = 0;
    for (int fast = 0; fast < static_cast<int>(nums.size()); ++fast) {
        if (nums[fast] != 0) {
            if (slow != fast) std::swap(nums[slow], nums[fast]);
            ++slow;
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func MoveZeroes(nums []int) {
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


### 2. Converging Pointers: 3Sum With Clean Deduplication (LC 15)

Sort the array, pin `nums[i]`, and run converging `left` and `right` pointers to match `-nums[i]`. Notice the three deduplication guards—skipping duplicate `i`, duplicate `left`, and duplicate `right`—plus early termination once `nums[i] > 0`.

![Sorted 3Sum pinned index i, converging L/R pointers, and three deduplication skips](../../../../assets/whiteboard/twoPointers-3sum-dedup-en.jpg)

#### 💻 Converging Pointers: 3Sum With Deduplication (LC 15)

<details open>
<summary><b>Python</b></summary>

```python
def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res: list[list[int]] = []
    n = len(nums)

    for i in range(n - 2):
        if nums[i] > 0:
            break
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        left, right = i + 1, n - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total == 0:
                res.append([nums[i], nums[left], nums[right]])
                while left < right and nums[left] == nums[left + 1]:
                    left += 1
                while left < right and nums[right] == nums[right - 1]:
                    right -= 1
                left += 1
                right -= 1
            elif total < 0:
                left += 1
            else:
                right -= 1
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  const n = nums.length;

  for (let i = 0; i < n - 2; i++) {
    // 最小数已经大于 0，后面不可能凑出 0，直接剪枝
    if (nums[i] > 0) break;
    // 第 1 处去重：跳过相同的第一个数
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1;
    let right = n - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        res.push([nums[i], nums[left], nums[right]]);
        // 第 2、3 处去重：跳过紧邻的重复左右值
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return res;
}

// 运行多组自测
const r1 = threeSum([-1, 0, 1, 2, -1, -4]);
const r2 = threeSum([0, 0, 0, 0]);
const r3 = threeSum([1, 2, 3]);
console.log("三数之和结果:", JSON.stringify(r1), "| 全零:", JSON.stringify(r2), "| 无解:", JSON.stringify(r3));
const pass = JSON.stringify(r1) === "[[-1,-1,2],[-1,0,1]]" && JSON.stringify(r2) === "[[0,0,0]]" && r3.length === 0;
console.log(pass ? "✅ 对撞指针三数之和自测全部通过" : "❌ 请检查排序与去重逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function threeSum(nums: number[]): number[][] {
  nums.sort((a, b) => a - b);
  const res: number[][] = [];
  const n = nums.length;

  for (let i = 0; i < n - 2; i++) {
    if (nums[i] > 0) break;
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1;
    let right = n - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        res.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class ThreeSum {
    public static List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        int n = nums.length;

        for (int i = 0; i < n - 2; i++) {
            if (nums[i] > 0) break;
            if (i > 0 && nums[i] == nums[i - 1]) continue;

            int left = i + 1, right = n - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum == 0) {
                    res.add(Arrays.asList(nums[i], nums[left], nums[right]));
                    while (left < right && nums[left] == nums[left + 1]) left++;
                    while (left < right && nums[right] == nums[right - 1]) right--;
                    left++;
                    right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    right--;
                }
            }
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

std::vector<std::vector<int>> threeSum(std::vector<int>& nums) {
    std::sort(nums.begin(), nums.end());
    std::vector<std::vector<int>> res;
    int n = static_cast<int>(nums.size());

    for (int i = 0; i < n - 2; ++i) {
        if (nums[i] > 0) break;
        if (i > 0 && nums[i] == nums[i - 1]) continue;

        int left = i + 1, right = n - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                res.push_back({nums[i], nums[left], nums[right]});
                while (left < right && nums[left] == nums[left + 1]) ++left;
                while (left < right && nums[right] == nums[right - 1]) --right;
                ++left;
                --right;
            } else if (sum < 0) {
                ++left;
            } else {
                --right;
            }
        }
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

import "sort"

func ThreeSum(nums []int) [][]int {
	sort.Ints(nums)
	var res [][]int
	n := len(nums)

	for i := 0; i < n-2; i++ {
		if nums[i] > 0 {
			break
		}
		if i > 0 && nums[i] == nums[i-1] {
			continue
		}
		left, right := i+1, n-1
		for left < right {
			sum := nums[i] + nums[left] + nums[right]
			if sum == 0 {
				res = append(res, []int{nums[i], nums[left], nums[right]})
				for left < right && nums[left] == nums[left+1] {
					left++
				}
				for left < right && nums[right] == nums[right-1] {
					right--
				}
				left++
				right--
			} else if sum < 0 {
				left++
			} else {
				right--
			}
		}
	}
	return res
}
```

</details>


## Variants and What to Learn Next

Three natural extensions round out this pattern: **Dutch National Flag 3-way partitioning** (LC 75 Sort Colors, also behind 3-way [Quick Sort](https://algo.codefather.cn/en/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), **Floyd's cycle-entry locator** (reset one pointer to head after meeting and walk both by 1 step), and **$O(1)$-space Trapping Rain Water** using converging `leftMax` / `rightMax` bounds.

Continue by pairing this with [Sliding Window](https://algo.codefather.cn/en/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Singly Linked List](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then practice [Move Zeroes](https://algo.codefather.cn/en/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Container With Most Water](https://algo.codefather.cn/en/problems/11-container-with-most-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [3Sum](https://algo.codefather.cn/en/problems/15-3sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Linked List Cycle](https://algo.codefather.cn/en/problems/141-linked-list-cycle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#283 Move Zeroes](https://leetcode.com/problems/move-zeroes/) (Easy)
- [#11 Container With Most Water](https://leetcode.com/problems/container-with-most-water/) (Medium)
- [#15 3Sum](https://leetcode.com/problems/3sum/) (Medium)
- [#42 Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) (Hard)
- [#141 Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) (Easy)

## Frequently Asked Questions

**Q: Do converging Two Pointers always require the array to be sorted?**

Sum-matching problems (Two Sum II, 3Sum) require sorting so you know which pointer changes the sum in the right direction. Symmetry or boundary-driven problems like palindrome checks, array reversal, and Container With Most Water do not require sorting.

**Q: What is the real difference between Two Pointers and Sliding Window?**

Sliding Window is a subset of Two Pointers focused on maintaining aggregate state across a contiguous slice moving in one direction. General Two Pointers also covers opposite-end convergence, in-place partitioning, linked-list cycle checks, and merging sorted sequences.

**Q: In Floyd's cycle detection, why can't a 2-step fast pointer skip past the 1-step slow pointer inside the loop?**

Once both pointers enter the cycle, the gap shrinks by exactly 2 - 1 = 1 node per step. Because the relative step size is 1, fast can never leap over slow and must meet it within one loop.

**Q: When should I solve Two Sum with a Hash Map vs. sorting + Two Pointers?**

Use a Hash Map when the array is unsorted and original indices are required. Use Two Pointers when input is already sorted or when finding unique value combinations (like 3Sum) in O(1) extra space.

**Q: Why is 3Sum O(n²) and not O(n log n)?**

Sorting takes O(n log n), while fixing each first element and scanning the remaining suffix takes O(n) per element, totaling O(n²)—which is the standard optimal bound for general 3Sum.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
