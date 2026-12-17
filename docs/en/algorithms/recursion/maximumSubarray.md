# Maximum Subarray (D&C) (最大子数组（分治法）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Maximum Subarray (D&C) — Combine left, right, and crossing sums via divide-and-conquer — the foundation of segment-tree range max sum. It runs in O(n log n) time and O(log n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Recursion & Divide-Conquer | `O(n log n)` | `O(log n)` | `O(n log n)` |

## Intuition First

**Maximum Subarray (D&C)** is a foundational pillar of **Recursion & Divide-Conquer**. In plain English: Combine left, right, and crossing sums via divide-and-conquer — the foundation of segment-tree range max sum.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n log n)` | Core asymptotic runtime |
| Space | `O(log n)` | Auxiliary buffers or recursion call stack |


## When to Reach for Maximum Subarray (D&C)

Whenever a problem mentions cues like 最大子数组（分治法）, Maximum Subarray (D&C), maximumSubarray, 跨中点最大和, or your brute-force draft risks Time Limit Exceeded, check whether **Maximum Subarray (D&C)** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def max_sub_array(nums):
    """
    使用分治法求解最大子数组问题
    
    Args:
        nums: 输入列表
    
    Returns:
        最大子数组和
    """
    if not nums:
        return 0
    
    def find_max_subarray(nums, left, right):
        # 基本情况：只有一个元素
        if left == right:
            return nums[left]
        
        # 分解问题：计算中点
        mid = (left + right) // 2
        
        # 递归求解三种情况
        left_max = find_max_subarray(nums, left, mid)       # 最大子数组在左半部分
        right_max = find_max_subarray(nums, mid + 1, right) # 最大子数组在右半部分
        cross_max = max_crossing_subarray(nums, left, mid, right) # 最大子数组跨越中点
        
        # 返回三者中的最大值
        return max(left_max, right_max, cross_max)
    
    def max_crossing_subarray(nums, left, mid, right):
        # 计算包含mid的左半部分最大和
        left_sum = 0
        max_left_sum = float('-inf')
        
        for i in range(mid, left - 1, -1):
            left_sum += nums[i]
            max_left_sum = max(max_left_sum, left_sum)
        
        # 计算包含mid+1的右半部分最大和
        right_sum = 0
        max_right_sum = float('-inf')
        
        for i in range(mid + 1, right + 1):
            right_sum += nums[i]
            max_right_sum = max(max_right_sum, right_sum)
        
        # 返回跨中点的最大子数组和
        return max_left_sum + max_right_sum
    
    return find_max_subarray(nums, 0, len(nums) - 1)

# 测试
arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
print("最大子数组和:", max_sub_array(arr))  # 输出: 6
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 使用分治法求解最大子数组问题
 * @param {Array} arr - 输入数组
 * @param {number} low - 起始索引
 * @param {number} high - 结束索引
 * @returns {Object} - 包含最大子数组的边界和和
 */
function findMaxSubarray(arr, low, high) {
  // 基本情况：只有一个元素
  if (low === high) {
    return { left: low, right: high, sum: arr[low] };
  }
  
  // 分解问题
  const mid = Math.floor((low + high) / 2);
  
  // 解决子问题
  const leftResult = findMaxSubarray(arr, low, mid);
  const rightResult = findMaxSubarray(arr, mid + 1, high);
  const crossResult = findMaxCrossingSubarray(arr, low, mid, high);
  
  // 合并结果：返回三者中最大的
  if (leftResult.sum >= rightResult.sum && leftResult.sum >= crossResult.sum) {
    return leftResult;
  } else if (rightResult.sum >= leftResult.sum && rightResult.sum >= crossResult.sum) {
    return rightResult;
  } else {
    return crossResult;
  }
}

/**
 * 寻找跨越中点的最大子数组
 * @param {Array} arr - 输入数组
 * @param {number} low - 子数组的起始索引
 * @param {number} mid - 中点索引
 * @param {number} high - 子数组的结束索引
 * @returns {Object} - 包含跨越中点的最大子数组的边界和和
 */
function findMaxCrossingSubarray(arr, low, mid, high) {
  // 找出左半部分的最大子数组（必须包含mid）
  let leftSum = -Infinity;
  let sum = 0;
  let maxLeft = mid;
  
  for (let i = mid; i >= low; i--) {
    sum += arr[i];
    if (sum > leftSum) {
      leftSum = sum;
      maxLeft = i;
    }
  }
  
  // 找出右半部分的最大子数组（必须包含mid+1）
  let rightSum = -Infinity;
  sum = 0;
  let maxRight = mid + 1;
  
  for (let j = mid + 1; j <= high; j++) {
    sum += arr[j];
    if (sum > rightSum) {
      rightSum = sum;
      maxRight = j;
    }
  }
  
  // 合并左右结果
  return { left: maxLeft, right: maxRight, sum: leftSum + rightSum };
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Maximum Subarray (D&C)
/**
 * 使用分治法求解最大子数组问题
 * @param {Array} arr - 输入数组
 * @param {number} low - 起始索引
 * @param {number} high - 结束索引
 * @returns {Object} - 包含最大子数组的边界和和
 */
function findMaxSubarray(arr, low, high) {
  // 基本情况：只有一个元素
  if (low === high) {
    return { left: low, right: high, sum: arr[low] };
  }
  
  // 分解问题
  const mid = Math.floor((low + high) / 2);
  
  // 解决子问题
  const leftResult = findMaxSubarray(arr, low, mid);
  const rightResult = findMaxSubarray(arr, mid + 1, high);
  const crossResult = findMaxCrossingSubarray(arr, low, mid, high);
  
  // 合并结果：返回三者中最大的
  if (leftResult.sum >= rightResult.sum && leftResult.sum >= crossResult.sum) {
    return leftResult;
  } else if (rightResult.sum >= leftResult.sum && rightResult.sum >= crossResult.sum) {
    return rightResult;
  } else {
    return crossResult;
  }
}

/**
 * 寻找跨越中点的最大子数组
 * @param {Array} arr - 输入数组
 * @param {number} low - 子数组的起始索引
 * @param {number} mid - 中点索引
 * @param {number} high - 子数组的结束索引
 * @returns {Object} - 包含跨越中点的最大子数组的边界和和
 */
function findMaxCrossingSubarray(arr, low, mid, high) {
  // 找出左半部分的最大子数组（必须包含mid）
  let leftSum = -Infinity;
  let sum = 0;
  let maxLeft = mid;
  
  for (let i = mid; i >= low; i--) {
    sum += arr[i];
    if (sum > leftSum) {
      leftSum = sum;
      maxLeft = i;
    }
  }
  
  // 找出右半部分的最大子数组（必须包含mid+1）
  let rightSum = -Infinity;
  sum = 0;
  let maxRight = mid + 1;
  
  for (let j = mid + 1; j <= high; j++) {
    sum += arr[j];
    if (sum > rightSum) {
      rightSum = sum;
      maxRight = j;
    }
  }
  
  // 合并左右结果
  return { left: maxLeft, right: maxRight, sum: leftSum + rightSum };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
/**
 * 使用分治法求解最大子数组问题
 */
public class MaximumSubarray {
    public static int maxSubArray(int[] nums) {
        if (nums == null || nums.length == 0) {
            return 0;
        }
        
        return findMaxSubarray(nums, 0, nums.length - 1);
    }
    
    private static int findMaxSubarray(int[] nums, int left, int right) {
        // 基本情况：只有一个元素
        if (left == right) {
            return nums[left];
        }
        
        // 分解问题：计算中点
        int mid = (left + right) / 2;
        
        // 递归求解三种情况
        int leftMax = findMaxSubarray(nums, left, mid);       // 最大子数组在左半部分
        int rightMax = findMaxSubarray(nums, mid + 1, right); // 最大子数组在右半部分
        int crossMax = maxCrossingSubArray(nums, left, mid, right); // 最大子数组跨越中点
        
        // 返回三者中的最大值
        return Math.max(Math.max(leftMax, rightMax), crossMax);
    }
    
    private static int maxCrossingSubArray(int[] nums, int left, int mid, int right) {
        // 计算包含mid的左半部分最大和
        int leftSum = 0;
        int maxLeftSum = Integer.MIN_VALUE;
        
        for (int i = mid; i >= left; i--) {
            leftSum += nums[i];
            maxLeftSum = Math.max(maxLeftSum, leftSum);
        }
        
        // 计算包含mid+1的右半部分最大和
        int rightSum = 0;
        int maxRightSum = Integer.MIN_VALUE;
        
        for (int i = mid + 1; i <= right; i++) {
            rightSum += nums[i];
            maxRightSum = Math.max(maxRightSum, rightSum);
        }
        
        // 返回跨中点的最大子数组和
        return maxLeftSum + maxRightSum;
    }
    
    public static void main(String[] args) {
        int[] arr = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
        System.out.println("最大子数组和: " + maxSubArray(arr)); // 输出: 6
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <climits>
#include <algorithm>
using namespace std;

// 寻找跨越中点的最大子数组和
int maxCrossingSubarray(const vector<int>& nums, int left, int mid, int right) {
    // 计算包含mid的左半部分最大和
    int leftSum = 0;
    int maxLeftSum = INT_MIN;
    
    for (int i = mid; i >= left; i--) {
        leftSum += nums[i];
        maxLeftSum = max(maxLeftSum, leftSum);
    }
    
    // 计算包含mid+1的右半部分最大和
    int rightSum = 0;
    int maxRightSum = INT_MIN;
    
    for (int i = mid + 1; i <= right; i++) {
        rightSum += nums[i];
        maxRightSum = max(maxRightSum, rightSum);
    }
    
    // 返回跨中点的最大子数组和
    return maxLeftSum + maxRightSum;
}

// 使用分治法求解最大子数组和
int findMaxSubarray(const vector<int>& nums, int left, int right) {
    // 基本情况：只有一个元素
    if (left == right) {
        return nums[left];
    }
    
    // 分解问题：计算中点
    int mid = (left + right) / 2;
    
    // 递归求解三种情况
    int leftMax = findMaxSubarray(nums, left, mid);       // 最大子数组在左半部分
    int rightMax = findMaxSubarray(nums, mid + 1, right); // 最大子数组在右半部分
    int crossMax = maxCrossingSubarray(nums, left, mid, right); // 最大子数组跨越中点
    
    // 返回三者中的最大值
    return max(max(leftMax, rightMax), crossMax);
}

int maxSubArray(const vector<int>& nums) {
    if (nums.empty()) {
        return 0;
    }
    
    return findMaxSubarray(nums, 0, nums.size() - 1);
}

int main() {
    vector<int> arr = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    cout << "最大子数组和: " << maxSubArray(arr) << endl;  // 输出: 6
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "fmt"
    "math"
)

func maxSubArray(nums []int) int {
    if len(nums) == 0 {
        return 0
    }
    
    return findMaxSubarray(nums, 0, len(nums) - 1)
}

func findMaxSubarray(nums []int, left, right int) int {
    // 基本情况：只有一个元素
    if left == right {
        return nums[left]
    }
    
    // 分解问题：计算中点
    mid := (left + right) / 2
    
    // 递归求解三种情况
    leftMax := findMaxSubarray(nums, left, mid)       // 最大子数组在左半部分
    rightMax := findMaxSubarray(nums, mid + 1, right) // 最大子数组在右半部分
    crossMax := maxCrossingSubarray(nums, left, mid, right) // 最大子数组跨越中点
    
    // 返回三者中的最大值
    return int(math.Max(math.Max(float64(leftMax), float64(rightMax)), float64(crossMax)))
}

func maxCrossingSubarray(nums []int, left, mid, right int) int {
    // 计算包含mid的左半部分最大和
    leftSum := 0
    maxLeftSum := math.MinInt32
    
    for i := mid; i >= left; i-- {
        leftSum += nums[i]
        if leftSum > maxLeftSum {
            maxLeftSum = leftSum
        }
    }
    
    // 计算包含mid+1的右半部分最大和
    rightSum := 0
    maxRightSum := math.MinInt32
    
    for i := mid + 1; i <= right; i++ {
        rightSum += nums[i]
        if rightSum > maxRightSum {
            maxRightSum = rightSum
        }
    }
    
    // 返回跨中点的最大子数组和
    return maxLeftSum + maxRightSum
}

func main() {
    arr := []int{-2, 1, -3, 4, -1, 2, 1, -5, 4}
    fmt.Println("最大子数组和:", maxSubArray(arr))  // 输出: 6
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <limits.h>

// 寻找跨越中点的最大子数组和
int maxCrossingSubarray(int* nums, int left, int mid, int right) {
    // 计算包含mid的左半部分最大和
    int leftSum = 0;
    int maxLeftSum = INT_MIN;
    
    for (int i = mid; i >= left; i--) {
        leftSum += nums[i];
        if (leftSum > maxLeftSum) {
            maxLeftSum = leftSum;
        }
    }
    
    // 计算包含mid+1的右半部分最大和
    int rightSum = 0;
    int maxRightSum = INT_MIN;
    
    for (int i = mid + 1; i <= right; i++) {
        rightSum += nums[i];
        if (rightSum > maxRightSum) {
            maxRightSum = rightSum;
        }
    }
    
    // 返回跨中点的最大子数组和
    return maxLeftSum + maxRightSum;
}

// 使用分治法求解最大子数组和
int findMaxSubarray(int* nums, int left, int right) {
    // 基本情况：只有一个元素
    if (left == right) {
        return nums[left];
    }
    
    // 分解问题：计算中点
    int mid = (left + right) / 2;
    
    // 递归求解三种情况
    int leftMax = findMaxSubarray(nums, left, mid);       // 最大子数组在左半部分
    int rightMax = findMaxSubarray(nums, mid + 1, right); // 最大子数组在右半部分
    int crossMax = maxCrossingSubarray(nums, left, mid, right); // 最大子数组跨越中点
    
    // 返回三者中的最大值
    if (leftMax >= rightMax && leftMax >= crossMax) {
        return leftMax;
    } else if (rightMax >= leftMax && rightMax >= crossMax) {
        return rightMax;
    } else {
        return crossMax;
    }
}

int maxSubArray(int* nums, int numsSize) {
    if (numsSize == 0) {
        return 0;
    }
    
    return findMaxSubarray(nums, 0, numsSize - 1);
}

int main() {
    int arr[] = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    int size = sizeof(arr) / sizeof(arr[0]);
    
    printf("最大子数组和: %d\n", maxSubArray(arr, size));  // 输出: 6
    
    return 0;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Maximum Subarray (D&C)?**

Maximum Subarray (D&C) operates in O(n log n) time and O(log n) space.

**Q: What is the fastest way for beginners to master Maximum Subarray (D&C)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Maximum Subarray (D&C) over alternatives?**

Combine left, right, and crossing sums via divide-and-conquer — the foundation of segment-tree range max sum. Inside Recursion & Divide-Conquer workflows, reach for Maximum Subarray (D&C) whenever you see 最大子数组（分治法）, Maximum Subarray (D&C), maximumSubarray requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Maximum Subarray (D&C)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Maximum Subarray (D&C) actually used in real-world software engineering?**

As a core building block of Recursion & Divide-Conquer, Maximum Subarray (D&C) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Maximum Subarray (D&C)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Recursion & Divide-Conquer, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
