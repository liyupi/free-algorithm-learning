# 最长递增子序列（LIS） (Longest Increasing Subsequence)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最长递增子序列（LIS）（Longest Increasing Subsequence）是从 O(n²) 经典 DP 进阶到 O(n log n) 贪心 + 二分耐心排序，面试高频双解法必考。时间复杂度为 O(n log n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n log n)` | `O(n)` | `O(n log n)` |

## 一句话建立直觉

**最长递增子序列（LIS）** 属于「动态规划」核心板块。用最通俗的大白话来理解，从 O(n²) 经典 DP 进阶到 O(n log n) 贪心 + 二分耐心排序，面试高频双解法必考。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **最长递增子序列（LIS）**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「最长递增子序列（LIS）、Longest Increasing Subsequence、longestIncreasingSubsequence、LIS」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **最长递增子序列（LIS）** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def length_of_lis(nums):
    """
    最长递增子序列的动态规划实现
    :param nums: 输入数组
    :return: 最长递增子序列的长度
    """
    if not nums:
        return 0
    
    n = len(nums)
    dp = [1] * n
    maxans = 1
    
    # 计算每个位置的LIS长度
    for i in range(1, n):
        for j in range(i):
            if nums[i] > nums[j]:
                dp[i] = max(dp[i], dp[j] + 1)
        maxans = max(maxans, dp[i])
    
    return maxans

def get_lis(nums):
    """
    获取最长递增子序列（包含具体序列）
    :param nums: 输入数组
    :return: 包含长度和具体序列的字典
    """
    if not nums:
        return {"length": 0, "sequence": []}
    
    n = len(nums)
    dp = [1] * n
    prev = [-1] * n
    
    # 记录最大长度和对应索引
    max_length = 1
    max_index = 0
    
    # 计算dp和prev数组
    for i in range(1, n):
        for j in range(i):
            if nums[i] > nums[j] and dp[j] + 1 > dp[i]:
                dp[i] = dp[j] + 1
                prev[i] = j
        
        # 更新最大长度和索引
        if dp[i] > max_length:
            max_length = dp[i]
            max_index = i
    
    # 重建最长递增子序列
    sequence = []
    curr_index = max_index
    
    while curr_index != -1:
        sequence.insert(0, nums[curr_index])
        curr_index = prev[curr_index]
    
    return {"length": max_length, "sequence": sequence}
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 最长递增子序列 (LIS) 的动态规划实现
 * @param {number[]} nums - 输入数组
 * @return {number} - 最长递增子序列的长度
 */
function lengthOfLIS(nums) {
  if (nums.length === 0) return 0;
  
  const n = nums.length;
  
  // dp[i]表示以nums[i]结尾的最长递增子序列的长度
  const dp = new Array(n).fill(1);
  
  // 记录最大长度
  let maxans = 1;
  
  // 计算每个位置的LIS长度
  for (let i = 1; i < n; i++) {
    // 检查所有前面的元素
    for (let j = 0; j < i; j++) {
      // 如果当前元素大于前面的元素，则可以形成更长的递增子序列
      if (nums[i] > nums[j]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
    maxans = Math.max(maxans, dp[i]);
  }
  
  return maxans;
}

/**
 * 获取最长递增子序列（包含具体序列）
 * @param {number[]} nums - 输入数组
 * @return {Object} - 包含长度和具体序列的对象
 */
function getLIS(nums) {
  if (nums.length === 0) return { length: 0, sequence: [] };
  
  const n = nums.length;
  const dp = new Array(n).fill(1);
  const prev = new Array(n).fill(-1);
  
  // 记录最大长度和对应索引
  let maxLength = 1;
  let maxIndex = 0;
  
  // 计算dp和prev数组
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[i] > nums[j] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
        prev[i] = j;
      }
    }
    
    // 更新最大长度和索引
    if (dp[i] > maxLength) {
      maxLength = dp[i];
      maxIndex = i;
    }
  }
  
  // 重建最长递增子序列
  const sequence = [];
  let currIndex = maxIndex;
  
  while (currIndex !== -1) {
    sequence.unshift(nums[currIndex]);
    currIndex = prev[currIndex];
  }
  
  return { length: maxLength, sequence };
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Longest Increasing Subsequence
/**
 * 最长递增子序列 (LIS) 的动态规划实现
 * @param {number[]} nums - 输入数组
 * @return {number} - 最长递增子序列的长度
 */
function lengthOfLIS(nums) {
  if (nums.length === 0) return 0;
  
  const n = nums.length;
  
  // dp[i]表示以nums[i]结尾的最长递增子序列的长度
  const dp = new Array(n).fill(1);
  
  // 记录最大长度
  let maxans = 1;
  
  // 计算每个位置的LIS长度
  for (let i = 1; i < n; i++) {
    // 检查所有前面的元素
    for (let j = 0; j < i; j++) {
      // 如果当前元素大于前面的元素，则可以形成更长的递增子序列
      if (nums[i] > nums[j]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
    maxans = Math.max(maxans, dp[i]);
  }
  
  return maxans;
}

/**
 * 获取最长递增子序列（包含具体序列）
 * @param {number[]} nums - 输入数组
 * @return {Object} - 包含长度和具体序列的对象
 */
function getLIS(nums) {
  if (nums.length === 0) return { length: 0, sequence: [] };
  
  const n = nums.length;
  const dp = new Array(n).fill(1);
  const prev = new Array(n).fill(-1);
  
  // 记录最大长度和对应索引
  let maxLength = 1;
  let maxIndex = 0;
  
  // 计算dp和prev数组
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[i] > nums[j] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
        prev[i] = j;
      }
    }
    
    // 更新最大长度和索引
    if (dp[i] > maxLength) {
      maxLength = dp[i];
      maxIndex = i;
    }
  }
  
  // 重建最长递增子序列
  const sequence = [];
  let currIndex = maxIndex;
  
  while (currIndex !== -1) {
    sequence.unshift(nums[currIndex]);
    currIndex = prev[currIndex];
  }
  
  return { length: maxLength, sequence };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LongestIncreasingSubsequence {
    /**
     * 最长递增子序列 (LIS) 的动态规划实现
     * @param nums 输入数组
     * @return 最长递增子序列的长度
     */
    public static int lengthOfLIS(int[] nums) {
        if (nums == null || nums.length == 0) {
            return 0;
        }
        
        int n = nums.length;
        
        // dp[i]表示以nums[i]结尾的最长递增子序列的长度
        int[] dp = new int[n];
        
        // 初始化：每个元素自身构成长度为1的递增子序列
        for (int i = 0; i < n; i++) {
            dp[i] = 1;
        }
        
        // 记录最大长度
        int maxLen = 1;
        
        // 计算每个位置的LIS长度
        for (int i = 1; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[i] > nums[j]) {
                    dp[i] = Math.max(dp[i], dp[j] + 1);
                }
            }
            maxLen = Math.max(maxLen, dp[i]);
        }
        
        return maxLen;
    }
    
    /**
     * 获取最长递增子序列（包含具体序列）
     * @param nums 输入数组
     * @return 最长递增子序列，需要手动释放
     */
    public static int[] getLIS(int[] nums) {
        if (nums == null || nums.length == 0) {
            return new int[0];
        }
        
        int n = nums.length;
        
        // dp[i]表示以nums[i]结尾的最长递增子序列的长度
        int[] dp = new int[n];
        
        // 记录前驱节点，用于重建最长递增子序列
        int[] prev = new int[n];
        
        // 初始化
        for (int i = 0; i < n; i++) {
            dp[i] = 1;
            prev[i] = -1;
        }
        
        // 记录最大长度和对应的结束索引
        int maxLen = 1;
        int maxIdx = 0;
        
        // 计算每个位置的LIS长度和前驱节点
        for (int i = 1; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[i] > nums[j] && dp[j] + 1 > dp[i]) {
                    dp[i] = dp[j] + 1;
                    prev[i] = j;
                }
            }
            
            if (dp[i] > maxLen) {
                maxLen = dp[i];
                maxIdx = i;
            }
        }
        
        // 重建最长递增子序列
        int[] sequence = new int[maxLen];
        int currIndex = maxIdx;
        
        for (int i = maxLen - 1; i >= 0; i--) {
            sequence[i] = nums[currIndex];
            currIndex = prev[currIndex];
        }
        
        return sequence;
    }
    
    /**
     * 返回最长递增子序列的长度和序列本身
     * @param nums 输入数组
     * @return 长度和序列组成的数组，其中第一个元素是长度，后面的元素是序列内容
     */
    public static int[] getLISWithLength(int[] nums) {
        if (nums == null || nums.length == 0) {
            return new int[]{0};
        }
        
        int[] sequence = getLIS(nums);
        int[] result = new int[sequence.length + 1];
        
        result[0] = sequence.length;
        for (int i = 0; i < sequence.length; i++) {
            result[i + 1] = sequence[i];
        }
        
        return result;
    }
    
    public static void main(String[] args) {
        int[] nums = {10, 9, 2, 5, 3, 7, 101, 18};
        
        int lisLength = lengthOfLIS(nums);
        int[] lis = getLIS(nums);
        
        System.out.println("数组: [10, 9, 2, 5, 3, 7, 101, 18]");
        System.out.println("最长递增子序列的长度: " + lisLength);
        
        System.out.print("最长递增子序列: [");
        for (int i = 0; i < lis.length; i++) {
            System.out.print(lis[i]);
            if (i < lis.length - 1) {
                System.out.print(", ");
            }
        }
        System.out.println("]");
        
        // 另一个例子
        int[] nums2 = {0, 1, 0, 3, 2, 3};
        int lisLength2 = lengthOfLIS(nums2);
        int[] lis2 = getLIS(nums2);
        
        System.out.println("\n数组: [0, 1, 0, 3, 2, 3]");
        System.out.println("最长递增子序列的长度: " + lisLength2);
        
        System.out.print("最长递增子序列: [");
        for (int i = 0; i < lis2.length; i++) {
            System.out.print(lis2[i]);
            if (i < lis2.length - 1) {
                System.out.print(", ");
            }
        }
        System.out.println("]");
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

/**
 * 最长递增子序列 (LIS) 的动态规划实现
 * @param nums 输入数组
 * @return 最长递增子序列的长度
 */
int lengthOfLIS(const vector<int>& nums) {
    if (nums.empty()) {
        return 0;
    }
    
    int n = nums.size();
    
    // dp[i]表示以nums[i]结尾的最长递增子序列的长度
    vector<int> dp(n, 1);
    
    // 记录最大长度
    int maxLen = 1;
    
    // 计算每个位置的LIS长度
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[i] > nums[j]) {
                dp[i] = max(dp[i], dp[j] + 1);
            }
        }
        maxLen = max(maxLen, dp[i]);
    }
    
    return maxLen;
}

/**
 * 获取最长递增子序列（包含具体序列）
 * @param nums 输入数组
 * @return 一个pair：<长度，序列>
 */
pair<int, vector<int>> getLIS(const vector<int>& nums) {
    if (nums.empty()) {
        return {0, {}};
    }
    
    int n = nums.size();
    
    // dp[i]表示以nums[i]结尾的最长递增子序列的长度
    vector<int> dp(n, 1);
    
    // 记录前驱节点，用于重建最长递增子序列
    vector<int> prev(n, -1);
    
    // 记录最大长度和对应的结束索引
    int maxLen = 1;
    int maxIdx = 0;
    
    // 计算每个位置的LIS长度和前驱节点
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[i] > nums[j] && dp[j] + 1 > dp[i]) {
                dp[i] = dp[j] + 1;
                prev[i] = j;
            }
        }
        
        if (dp[i] > maxLen) {
            maxLen = dp[i];
            maxIdx = i;
        }
    }
    
    // 重建最长递增子序列
    vector<int> sequence;
    for (int i = maxIdx; i != -1; i = prev[i]) {
        sequence.push_back(nums[i]);
    }
    
    // 因为是从后向前构建的，需要反转
    reverse(sequence.begin(), sequence.end());
    
    return {maxLen, sequence};
}

int main() {
    vector<int> nums = {10, 9, 2, 5, 3, 7, 101, 18};
    
    int lisLength = lengthOfLIS(nums);
    auto lis = getLIS(nums);
    
    cout << "数组: [10, 9, 2, 5, 3, 7, 101, 18]" << endl;
    cout << "最长递增子序列的长度: " << lisLength << endl;
    
    cout << "最长递增子序列: [";
    for (size_t i = 0; i < lis.second.size(); i++) {
        cout << lis.second[i];
        if (i < lis.second.size() - 1) {
            cout << ", ";
        }
    }
    cout << "]" << endl;
    
    // 另一个例子
    vector<int> nums2 = {0, 1, 0, 3, 2, 3};
    int lisLength2 = lengthOfLIS(nums2);
    auto lis2 = getLIS(nums2);
    
    cout << "\n数组: [0, 1, 0, 3, 2, 3]" << endl;
    cout << "最长递增子序列的长度: " << lisLength2 << endl;
    
    cout << "最长递增子序列: [";
    for (size_t i = 0; i < lis2.second.size(); i++) {
        cout << lis2.second[i];
        if (i < lis2.second.size() - 1) {
            cout << ", ";
        }
    }
    cout << "]" << endl;
    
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
)

/**
 * 最长递增子序列 (LIS) 的动态规划实现
 * @param nums 输入数组
 * @return 最长递增子序列的长度
 */
func lengthOfLIS(nums []int) int {
    if len(nums) == 0 {
        return 0
    }
    
    n := len(nums)
    
    // dp[i]表示以nums[i]结尾的最长递增子序列的长度
    dp := make([]int, n)
    for i := range dp {
        dp[i] = 1
    }
    
    // 记录最大长度
    maxLen := 1
    
    // 计算每个位置的LIS长度
    for i := 1; i < n; i++ {
        for j := 0; j < i; j++ {
            if nums[i] > nums[j] {
                if dp[j]+1 > dp[i] {
                    dp[i] = dp[j] + 1
                }
            }
        }
        if dp[i] > maxLen {
            maxLen = dp[i]
        }
    }
    
    return maxLen
}

/**
 * 获取最长递增子序列（包含具体序列）
 * @param nums 输入数组
 * @return 长度和序列
 */
func getLIS(nums []int) (int, []int) {
    if len(nums) == 0 {
        return 0, []int{}
    }
    
    n := len(nums)
    
    // dp[i]表示以nums[i]结尾的最长递增子序列的长度
    dp := make([]int, n)
    
    // 记录前驱节点，用于重建最长递增子序列
    prev := make([]int, n)
    
    // 初始化
    for i := range dp {
        dp[i] = 1
        prev[i] = -1
    }
    
    // 记录最大长度和对应的结束索引
    maxLen := 1
    maxIdx := 0
    
    // 计算每个位置的LIS长度和前驱节点
    for i := 1; i < n; i++ {
        for j := 0; j < i; j++ {
            if nums[i] > nums[j] && dp[j]+1 > dp[i] {
                dp[i] = dp[j] + 1
                prev[i] = j
            }
        }
        
        if dp[i] > maxLen {
            maxLen = dp[i]
            maxIdx = i
        }
    }
    
    // 重建最长递增子序列
    sequence := make([]int, 0, maxLen)
    for i := maxIdx; i != -1; i = prev[i] {
        sequence = append([]int{nums[i]}, sequence...)
    }
    
    return maxLen, sequence
}

func main() {
    nums := []int{10, 9, 2, 5, 3, 7, 101, 18}
    
    lisLength := lengthOfLIS(nums)
    _, lis := getLIS(nums)
    
    fmt.Println("数组:", nums)
    fmt.Println("最长递增子序列的长度:", lisLength)
    fmt.Println("最长递增子序列:", lis)
    
    // 另一个例子
    nums2 := []int{0, 1, 0, 3, 2, 3}
    lisLength2 := lengthOfLIS(nums2)
    _, lis2 := getLIS(nums2)
    
    fmt.Println("\n数组:", nums2)
    fmt.Println("最长递增子序列的长度:", lisLength2)
    fmt.Println("最长递增子序列:", lis2)
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>

/**
 * 最长递增子序列 (LIS) 的动态规划实现
 * @param nums 输入数组
 * @param numsSize 数组长度
 * @return 最长递增子序列的长度
 */
int lengthOfLIS(int* nums, int numsSize) {
    if (nums == NULL || numsSize == 0) {
        return 0;
    }
    
    // dp[i]表示以nums[i]结尾的最长递增子序列的长度
    int* dp = (int*)malloc(numsSize * sizeof(int));
    
    // 初始化：每个元素自身构成长度为1的递增子序列
    for (int i = 0; i < numsSize; i++) {
        dp[i] = 1;
    }
    
    // 记录最大长度
    int maxLen = 1;
    
    // 计算每个位置的LIS长度
    for (int i = 1; i < numsSize; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[i] > nums[j]) {
                dp[i] = (dp[i] > dp[j] + 1) ? dp[i] : (dp[j] + 1);
            }
        }
        maxLen = (maxLen > dp[i]) ? maxLen : dp[i];
    }
    
    free(dp);
    return maxLen;
}

/**
 * 获取最长递增子序列（包含具体序列）
 * @param nums 输入数组
 * @param numsSize 数组长度
 * @param resultSize 输出参数，存储结果数组的长度（即LIS的长度）
 * @return 最长递增子序列，需要手动释放
 */
int* getLIS(int* nums, int numsSize, int* resultSize) {
    if (nums == NULL || numsSize == 0 || resultSize == NULL) {
        *resultSize = 0;
        return NULL;
    }
    
    // dp[i]表示以nums[i]结尾的最长递增子序列的长度
    int* dp = (int*)malloc(numsSize * sizeof(int));
    
    // 记录前驱节点，用于重建最长递增子序列
    int* prev = (int*)malloc(numsSize * sizeof(int));
    
    // 初始化
    for (int i = 0; i < numsSize; i++) {
        dp[i] = 1;
        prev[i] = -1;
    }
    
    // 记录最大长度和对应的结束索引
    int maxLen = 1;
    int maxIdx = 0;
    
    // 计算每个位置的LIS长度和前驱节点
    for (int i = 1; i < numsSize; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[i] > nums[j] && dp[j] + 1 > dp[i]) {
                dp[i] = dp[j] + 1;
                prev[i] = j;
            }
        }
        
        if (dp[i] > maxLen) {
            maxLen = dp[i];
            maxIdx = i;
        }
    }
    
    // 分配存储结果的空间
    int* result = (int*)malloc(maxLen * sizeof(int));
    *resultSize = maxLen;
    
    // 重建最长递增子序列
    int currIndex = maxIdx;
    for (int i = maxLen - 1; i >= 0; i--) {
        result[i] = nums[currIndex];
        currIndex = prev[currIndex];
    }
    
    // 释放临时内存
    free(dp);
    free(prev);
    
    return result;
}

int main() {
    int nums[] = {10, 9, 2, 5, 3, 7, 101, 18};
    int numsSize = sizeof(nums) / sizeof(nums[0]);
    
    int lisLength = lengthOfLIS(nums, numsSize);
    
    int resultSize;
    int* lis = getLIS(nums, numsSize, &resultSize);
    
    printf("数组: [10, 9, 2, 5, 3, 7, 101, 18]\n");
    printf("最长递增子序列的长度: %d\n", lisLength);
    
    printf("最长递增子序列: [");
    for (int i = 0; i < resultSize; i++) {
        printf("%d", lis[i]);
        if (i < resultSize - 1) {
            printf(", ");
        }
    }
    printf("]\n");
    
    // 释放结果内存
    free(lis);
    
    // 另一个例子
    int nums2[] = {0, 1, 0, 3, 2, 3};
    int numsSize2 = sizeof(nums2) / sizeof(nums2[0]);
    
    int lisLength2 = lengthOfLIS(nums2, numsSize2);
    
    int resultSize2;
    int* lis2 = getLIS(nums2, numsSize2, &resultSize2);
    
    printf("\n数组: [0, 1, 0, 3, 2, 3]\n");
    printf("最长递增子序列的长度: %d\n", lisLength2);
    
    printf("最长递增子序列: [");
    for (int i = 0; i < resultSize2; i++) {
        printf("%d", lis2[i]);
        if (i < resultSize2 - 1) {
            printf(", ");
        }
    }
    printf("]\n");
    
    // 释放结果内存
    free(lis2);
    
    return 0;
}
```

</details>

## 常见问题 (FAQ)

**Q: 最长递增子序列（LIS） 的时间和空间复杂度分别是多少？**

最长递增子序列（LIS） 的核心时间复杂度为 O(n log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 最长递增子序列（LIS）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 最长递增子序列（LIS）？**

从 O(n²) 经典 DP 进阶到 O(n log n) 贪心 + 二分耐心排序，面试高频双解法必考。在动态规划相关的刷题或工程研发中，当你遇到与 最长递增子序列（LIS）、Longest Increasing Subsequence、longestIncreasingSubsequence 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，最长递增子序列（LIS） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 最长递增子序列（LIS） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 最长递增子序列（LIS） 在真实后端或前端软件工程中有哪些应用？**

作为动态规划中的基础构建模块，最长递增子序列（LIS） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 最长递增子序列（LIS） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「动态规划」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
