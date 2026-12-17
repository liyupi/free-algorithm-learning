# 最大子数组（分治法） (Maximum Subarray (D&C))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最大子数组（分治法）（Maximum Subarray (D&C)）是拆成左半、右半与跨中点三种情况求解，并引申至线段树动态维护区间最大子段和。时间复杂度为 O(n log n)，空间复杂度为 O(log n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(n log n)` | `O(log n)` | `O(n log n)` |

## 一句话建立直觉

**最大子数组（分治法）** 属于「递归与分治」核心板块。用最通俗的大白话来理解，拆成左半、右半与跨中点三种情况求解，并引申至线段树动态维护区间最大子段和。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **最大子数组（分治法）**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(log n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「最大子数组（分治法）、Maximum Subarray (D&C)、maximumSubarray、跨中点最大和」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **最大子数组（分治法）** 来打破性能瓶颈。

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

最大子数组（分治法） 的核心时间复杂度为 O(n log n)，空间复杂度为 O(log n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 最大子数组（分治法）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 最大子数组（分治法）？**

拆成左半、右半与跨中点三种情况求解，并引申至线段树动态维护区间最大子段和。在递归与分治相关的刷题或工程研发中，当你遇到与 最大子数组（分治法）、Maximum Subarray (D&C)、maximumSubarray 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，最大子数组（分治法） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 最大子数组（分治法） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 最大子数组（分治法） 在真实后端或前端软件工程中有哪些应用？**

作为递归与分治中的基础构建模块，最大子数组（分治法） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 最大子数组（分治法） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「递归与分治」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
