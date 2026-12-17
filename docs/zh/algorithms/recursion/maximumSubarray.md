# 最大子数组（分治法） (Maximum Subarray (D&C))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最大子数组（分治法）（Maximum Subarray (D&C)），拆成左半、右半与跨中点三种情况求解，并引申至线段树动态维护区间最大子段和。它的典型时间复杂度为 O(n log n)，空间复杂度为 O(log n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(n log n)` | `O(log n)` | `O(n log n)` |

## 复盘模拟炒股账本

鱼皮做了一个模拟炒股账本，记下了连续几天每天的盈亏金额（正数是赚、负数是亏），排成一串数组，比如 `[2, -1, 3, -2]`。

复盘的时候鱼皮冒出一个问题，如果挑一段**连续不断的天数**买入持有、到某天卖出，最多能连续赚到多少钱？

换成算法术语，这就是大名鼎鼎的「最大子数组和」（LC 53），要求从数组里挑出至少包含 1 个元素的连续片段，让它们的总和达到最大。

## 为什么还要学分治法

很多刷过题的同学可能会嘀咕，这道题用暴力两重循环是 `O(n²)`，但用 Kadane 贪心或者动态规划一遍遍历就能 `O(n)` 搞定，干嘛还要费劲学复杂度是 `O(n log n)` 的分治法呢？

道理特别实在，因为这道题的分治拆法含金量太高了！

普通 Kadane 算法只能回答「整段数组」的全局答案。可一旦业务升级，比如股票系统要随时回答「第 100 天到第 500 天之间最大连续收益是多少」，或者中途改了某一天的数据还要瞬间重算，Kadane 每次都得重头跑一遍。而分治法拆出来的区间合并思路，**直接就能升级成「线段树」的区间信息合并模板**，让动态区间查询变成毫秒级！

## 一刀劈开只剩三种可能

拿一把刀，从当前区间 `[left, right]` 的正中间 `mid` 劈开，分成左半段 `[left, mid]` 和右半段 `[mid + 1, right]`。

你仔细琢磨一下，那个总和最大的连续子数组，在整张图里只可能藏在三个地方之一。

1. 完整地躲在左半段里面，碰都没碰右半段。
2. 完整地躲在右半段里面，碰都没碰左半段。
3. **横跨了中间那条线**，左边紧挨着 `mid` 占了一截，右边紧挨着 `mid + 1` 也占了一截！

前两种情况特别好办，直接递归丢给左半段和右半段去算就行！

真正的精彩戏份在第三种情况「跨中点最大和」。既然它一定跨过了中线，那就说明它肯定包含下标 `mid` 和 `mid + 1`。于是我们分两头往外伸展，一边从 `mid` 紧贴着往左一步步累加并记下最大累加和 `leftMax`，另一边从 `mid + 1` 紧贴着往右一步步累加并记下最大累加和 `rightMax`。

把 `leftMax + rightMax` 拼在一起，就一定是所有横跨中点的连续子数组里总和最大的那一个！

最后在「左半段答案」「右半段答案」「跨中点答案」这三个数字里挑出最大的返回。每一层计算跨中点都要线性遍历当前区间一次 `O(n)`，递归一共拆 `log n` 层，套上主定理，总时间复杂度稳稳是 `O(n log n)`，递归栈空间 `O(log n)`。

## 拿四天盈亏演练

拿迷你盈亏表 `[2, -1, 3, -2]` 亲手走完一遍分治全过程。

1. 把 `[2, -1, 3, -2]` 从中点 `mid = 1` 劈成左半段 `[2, -1]` 和右半段 `[3, -2]`。
2. 先算左半段 `[2, -1]`，继续劈成 `[2]` 和 `[-1]`。左答案 `2`，右答案 `-1`，跨中点 `2 + (-1) = 1`，三者取大得到左半段最优 `2`。
3. 再算右半段 `[3, -2]`，继续劈成 `[3]` 和 `[-2]`。左答案 `3`，右答案 `-2`，跨中点 `3 + (-2) = 1`，三者取大得到右半段最优 `3`。
4. 回到顶层算跨中点，从 `mid = 1`（数值 `-1`）往左累加，第 1 步 `-1`，第 2 步 `-1 + 2 = 1`，所以 `leftMax = 1`；从 `mid + 1 = 2`（数值 `3`）往右累加，第 1 步 `3`，第 2 步 `3 + (-2) = 1`，所以 `rightMax = 3`。拼出跨中点最大和 `1 + 3 = 4`！
5. 顶层三选一，对比左 `2`、右 `3`、跨中点 `4`，胜出的是 `4`（对应连续子数组 `[2, -1, 3]`）！

## 实际里用在哪

除了搞定 LC 53 的进阶追问「请再写一个分治版本」，这套「左、右、跨中点」的拆分思维，更是理解高级数据结构「线段树维护区间最大子段和」的必经桥梁。在金融 K 线分析、传感器信号峰值区间检索里也经常用到。

## 写代码容易踩的坑

头号隐蔽大坑，是把 `leftMax` 和 `rightMax` 错误地初始化成了 `0`！如果遇到全都是负数的数组（比如 `[-3, -2, -5]`），正确答案应该是最大单个负数 `-2`；可一旦初始化成 `0`，跨中点一算就错误地拼出了 `0`，把真实答案盖掉了！切记把 `leftMax` 和 `rightMax` 都初始化为负无穷 `-Infinity`。

第二个坑是求跨中点最大和时遍历方向搞反。左半边**必须从 `mid` 开始倒着往 `left` 走**，不能从 `left` 往 `mid` 走，这样才能保证选出来的片段一定紧贴着中线 `mid`、跟右边拼起来不会中间断层！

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
