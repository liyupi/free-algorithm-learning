# 最大子数组（分治法） (Maximum Subarray (D&C))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最大子数组（分治法）（Maximum Subarray (D&C)）是拆成左半、右半与跨中点三种情况求解，并引申至线段树动态维护区间最大子段和。时间复杂度为 O(n log n)，空间复杂度为 O(log n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(n log n)` | `O(log n)` | `O(n log n)` |

## 一句话建立直觉

**最大子数组（分治法）**属于「递归与分治」核心板块。用最通俗的话来说：拆成左半、右半与跨中点三种情况求解，并引申至线段树动态维护区间最大子段和。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **最大子数组（分治法）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(log n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「最大子数组（分治法）、Maximum Subarray (D&C)、maximumSubarray、跨中点最大和」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **最大子数组（分治法）** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 最大子数组（分治法） 的时间和空间复杂度分别是多少？**

最大子数组（分治法） 的核心时间复杂度为 O(n log n)，空间复杂度为 O(log n)。

**Q: 零基础怎么最快掌握 最大子数组（分治法）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 最大子数组（分治法）？**

拆成左半、右半与跨中点三种情况求解，并引申至线段树动态维护区间最大子段和。 遇到 最大子数组（分治法）、Maximum Subarray (D&C)、maximumSubarray 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 最大子数组（分治法） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
