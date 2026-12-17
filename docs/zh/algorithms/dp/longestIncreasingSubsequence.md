# 最长递增子序列（LIS） (Longest Increasing Subsequence)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最长递增子序列（LIS）（Longest Increasing Subsequence）是从 O(n²) 经典 DP 进阶到 O(n log n) 贪心 + 二分耐心排序，面试高频双解法必考。时间复杂度为 O(n log n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n log n)` | `O(n)` | `O(n log n)` |

## 一句话建立直觉

**最长递增子序列（LIS）**属于「动态规划」核心板块。用最通俗的话来说：从 O(n²) 经典 DP 进阶到 O(n log n) 贪心 + 二分耐心排序，面试高频双解法必考。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **最长递增子序列（LIS）** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「最长递增子序列（LIS）、Longest Increasing Subsequence、longestIncreasingSubsequence、LIS」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **最长递增子序列（LIS）** 能否把瓶颈降维打击。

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

最长递增子序列（LIS） 的核心时间复杂度为 O(n log n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 最长递增子序列（LIS）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 最长递增子序列（LIS）？**

从 O(n²) 经典 DP 进阶到 O(n log n) 贪心 + 二分耐心排序，面试高频双解法必考。 遇到 最长递增子序列（LIS）、Longest Increasing Subsequence、longestIncreasingSubsequence 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 最长递增子序列（LIS） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
