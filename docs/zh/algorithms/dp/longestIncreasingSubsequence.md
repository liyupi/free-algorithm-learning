# 最长递增子序列（LIS） (Longest Increasing Subsequence)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最长递增子序列（LIS）（Longest Increasing Subsequence），从 O(n²) 经典 DP 进阶到 O(n log n) 贪心 + 二分耐心排序，面试高频双解法必考。它的典型时间复杂度为 O(n log n)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n log n)` | `O(n)` | `O(n log n)` |

## 复盘视频播放趋势

鱼皮在复盘「编程导航」最近 6 个月的短视频播放量（单位万次），数据起起伏伏，依次是 `[10, 9, 2, 5, 3, 7]`。

为了分析账号成长趋势，鱼皮想从这 6 个月里挑出尽量多的月份，要求保持原来的时间先后顺序（中间可以跳过某些低谷月份），但挑出来的播放量必须**严格越来越高**，看看最长的上升子序列有多长。

这里先分清一个高频概念，「子数组」必须连续挨着不能跳过，而「子序列」允许中间跳着选，只要顺序不乱就行。比如 `[2, 5, 7]` 和 `[2, 3, 7]` 都是合法的严格递增子序列，长度都是 `3`。

## 经典 DP 怎么写

暴力穷举每个月选或不选一共有 $2^n$ 种组合，数据稍微大点直接超时。

我们先来看最好懂的经典 $O(n^2)$ 动态规划做法。定义 `dp[i]` 为「**必须以第 `i` 个数结尾**的最长严格递增子序列长度」。因为每个数自己单独站出来也算长度为 1 的递增序列，所以整个 `dp` 数组初始全填 `1`。

计算 `dp[i]` 时，回头把前面所有位置 `j`（`0 <= j < i`）挨个看一遍。只要发现 `nums[j] < nums[i]`，说明 `nums[i]` 可以稳稳接在 `nums[j]` 的队伍后面，把长度拉长成 `dp[j] + 1`，我们取所有能接上的最大值就行！

拿 `[10, 9, 2, 5, 3, 7]` 手算一遍经典 DP 表。

| 下标 `i` 与值 | 前面比它小的元素 | 计算出的 `dp[i]` | 以它结尾的示例序列 |
| --- | --- | --- | --- |
| `0`（`10`） | 无 | `1` | `[10]` |
| `1`（`9`） | 无 | `1` | `[9]` |
| `2`（`2`） | 无 | `1` | `[2]` |
| `3`（`5`） | `2`（`dp=1`） | `2` | `[2, 5]` |
| `4`（`3`） | `2`（`dp=1`） | `2` | `[2, 3]` |
| `5`（`7`） | `2, 5, 3`（最大 `dp=2`） | `3` | `[2, 3, 7]` |

遍历完所有位置后，在 `dp = [1, 1, 1, 2, 2, 3]` 里取最大值 `3`，就是最终答案。

## 进阶的二分提速写法

如果数据量达到 10 万，$O(n^2)$ 会直接超时，这时候就需要祭出面试官最爱的进阶招式「贪心 + 二分查找」（又叫耐心排序思路）。

核心想法特别通俗，如果我们想让递增子序列尽量长得更长，那同样长度的递增子序列里，**末尾那个数字越小，后面就越容易接上新数字！**

于是我们维护一个数组 `tails`，让 `tails[k]` 记录「长度为 `k + 1` 的递增子序列中，目前能做到的**最小末尾值**」。

每来一个新数字 `x`，如果 `x` 比 `tails` 最后一个数还大，直接追加到末尾，最长长度加 1；否则，因为 `tails` 天然严格递增，直接用二分查找在 `tails` 里找到**第一个大于等于 `x` 的位置**，把它替换成更小的 `x`！

拿 `[10, 9, 2, 5, 3, 7]` 走一遍 `tails` 演变过程。来 `10` 变 `[10]`，来 `9` 替换成 `[9]`，来 `2` 替换成 `[2]`，来 `5` 追加成 `[2, 5]`，来 `3` 二分替换 `5` 变成 `[2, 3]`（同样长度 2，结尾 `3` 比 `5` 更有潜力！），来 `7` 追加成 `[2, 3, 7]`，最终数组长度 `3` 就是答案！

每步二分只要 $O(\log n)$，总时间直接压到 $O(n \log n)$，空间 $O(n)$。

## 写代码容易踩的坑

第一，写经典 $O(n^2)$ DP 时，**最终答案是整个 `dp` 数组里的最大值，千万别顺手返回 `dp[n - 1]`**！比如数组 `[1, 2, 3, 0]`，最长递增子序列是 `[1, 2, 3]` 长度 `3`，但末尾 `dp[3]` 只有 `1`。

第二，使用 `tails` 二分版本时，**`tails` 的长度一定等于最长递增子序列长度，但 `tails` 里存的元素本身不一定构成合法子序列**。比如输入 `[2, 5, 1]` 走完 `tails` 会变成 `[1, 5]`，长度 `2` 完全正确，可原数组里 `1` 明明排在 `5` 后面，如果需要还原具体序列得额外记录前驱下标。

第三，看清题目要求的是「严格递增」还是「非严格递增（允许相等）」。严格递增在 `tails` 里二分找第一个**大于等于** `x` 的位置替换；允许相等时要找第一个**严格大于** `x` 的位置替换，一个等号之差就能决定提交过不过。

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
