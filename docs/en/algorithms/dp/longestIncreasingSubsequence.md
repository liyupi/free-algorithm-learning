# Longest Increasing Subsequence (最长递增子序列（LIS）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Longest Increasing Subsequence — Master both the O(n²) DP and the O(n log n) tails-array + Binary Search optimization. It runs in O(n log n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n log n)` | `O(n)` | `O(n log n)` |

## Finding the Longest Upward Trend

Suppose Yupi reviews 6 months of video view counts (in ten-thousands), `[10, 9, 2, 5, 3, 7]`, and wants to pick the longest **strictly increasing subsequence**. Unlike a contiguous subarray, a subsequence may skip months as long as the remaining entries stay in chronological order, such as `[2, 3, 7]` of length `3`.

## Classic $O(n^2)$ Dynamic Programming

Define `dp[i]` as the length of the longest strictly increasing subsequence **ending exactly at index `i`**, initialized to `1` everywhere. For each `i`, check every earlier `j < i`; whenever `nums[j] < nums[i]`, update `dp[i] = max(dp[i], dp[j] + 1)`.

| Index `i` & Value | Smaller Earlier Values | `dp[i]` | Sample Ending Subsequence |
| --- | --- | --- | --- |
| `0` (`10`) | None | `1` | `[10]` |
| `1` (`9`) | None | `1` | `[9]` |
| `2` (`2`) | None | `1` | `[2]` |
| `3` (`5`) | `2` | `2` | `[2, 5]` |
| `4` (`3`) | `2` | `2` | `[2, 3]` |
| `5` (`7`) | `2, 5, 3` | `3` | `[2, 3, 7]` |

The overall answer is `max(dp) = 3`.

## Interview Upgrade to $O(n \log n)$ With Binary Search

For `n = 100,000`, $O(n^2)$ times out. Instead, maintain a sorted array `tails` where `tails[k]` stores the **smallest possible tail value** of any increasing subsequence of length `k + 1`. Smaller tails leave more room for future elements.

For each `x`, if `x` exceeds the back of `tails`, append it; otherwise binary-search the first entry `>= x` and replace it with `x`. On `[10, 9, 2, 5, 3, 7]`, `tails` evolves as `[10]` -> `[9]` -> `[2]` -> `[2, 5]` -> `[2, 3]` -> `[2, 3, 7]`, giving length `3` in **$O(n \log n)$** time and $O(n)$ space.

## Common Pitfalls to Avoid

In the $O(n^2)$ DP, return `max(dp)` rather than `dp[n - 1]` (consider `[1, 2, 3, 0]`). In the Binary Search method, `tails.length` always equals the LIS length, yet `tails` itself may not be a valid subsequence (e.g., `[2, 5, 1]` ends with `[1, 5]`). Finally, use lower-bound (`>= x`) for strictly increasing sequences and upper-bound (`> x`) when equal values are allowed.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Longest Increasing Subsequence?**

Longest Increasing Subsequence operates in O(n log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Longest Increasing Subsequence?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Longest Increasing Subsequence over alternatives?**

Master both the O(n²) DP and the O(n log n) tails-array + Binary Search optimization. Inside Dynamic Programming workflows, reach for Longest Increasing Subsequence whenever you see 最长递增子序列（LIS）, Longest Increasing Subsequence, longestIncreasingSubsequence requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Longest Increasing Subsequence?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Longest Increasing Subsequence actually used in real-world software engineering?**

As a core building block of Dynamic Programming, Longest Increasing Subsequence powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Longest Increasing Subsequence?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Dynamic Programming, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
