# 全排列 (Permutations)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

全排列（Permutations）是回溯决策树入门必刷：用 used 数组记录已选元素，掌握「做选择 → 递归 → 撤销选择」标准模板。时间复杂度为 O(n · n!)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(n · n!)` | `O(n)` | `O(n · n!)` |

## 一句话建立直觉

**全排列**属于「回溯算法」核心板块。用最通俗的话来说：回溯决策树入门必刷：用 used 数组记录已选元素，掌握「做选择 → 递归 → 撤销选择」标准模板。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **全排列** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n · n!)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「全排列、Permutations、generatePermutations、排列」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **全排列** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def permute(nums):
    """
    生成数组的全排列
    
    Args:
        nums: 待生成排列的数组
    
    Returns:
        所有可能的排列
    """
    result = []
    
    def backtrack(current, remaining):
        # 基本情况：如果没有剩余元素，找到一个完整排列
        if not remaining:
            result.append(current[:])
            return
        
        # 对每个剩余元素进行尝试
        for i in range(len(remaining)):
            # 选择一个元素
            num = remaining[i]
            
            # 将元素添加到当前排列
            current.append(num)
            
            # 创建不包含当前选择元素的新剩余数组
            new_remaining = remaining[:i] + remaining[i+1:]
            
            # 递归生成剩余元素的排列
            backtrack(current, new_remaining)
            
            # 回溯：撤销选择
            current.pop()
    
    # 从空列表开始回溯
    backtrack([], nums)
    
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 生成数组的全排列
 * @param {number[]} nums - 待生成排列的数组
 * @return {number[][]} - 所有可能的排列
 */
function permute(nums) {
  const result = [];
  
  // 回溯函数
  function backtrack(current, remaining) {
    // 基本情况：如果没有剩余元素，找到一个完整排列
    if (remaining.length === 0) {
      result.push([...current]);
      return;
    }
    
    // 对每个剩余元素进行尝试
    for (let i = 0; i < remaining.length; i++) {
      // 选择一个元素
      const num = remaining[i];
      
      // 将元素添加到当前排列
      current.push(num);
      
      // 创建不包含当前选择元素的新剩余数组
      const newRemaining = remaining.filter((_, index) => index !== i);
      
      // 递归生成剩余元素的排列
      backtrack(current, newRemaining);
      
      // 回溯：撤销选择
      current.pop();
    }
  }
  
  // 从空数组开始回溯
  backtrack([], nums);
  
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Permutations
/**
 * 生成数组的全排列
 * @param {number[]} nums - 待生成排列的数组
 * @return {number[][]} - 所有可能的排列
 */
function permute(nums) {
  const result = [];
  
  // 回溯函数
  function backtrack(current, remaining) {
    // 基本情况：如果没有剩余元素，找到一个完整排列
    if (remaining.length === 0) {
      result.push([...current]);
      return;
    }
    
    // 对每个剩余元素进行尝试
    for (let i = 0; i < remaining.length; i++) {
      // 选择一个元素
      const num = remaining[i];
      
      // 将元素添加到当前排列
      current.push(num);
      
      // 创建不包含当前选择元素的新剩余数组
      const newRemaining = remaining.filter((_, index) => index !== i);
      
      // 递归生成剩余元素的排列
      backtrack(current, newRemaining);
      
      // 回溯：撤销选择
      current.pop();
    }
  }
  
  // 从空数组开始回溯
  backtrack([], nums);
  
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

/**
 * 全排列生成算法
 */
public class Permutations {
    /**
     * 生成数组的全排列
     * 
     * @param nums 待生成排列的数组
     * @return 所有可能的排列
     */
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        List<Integer> current = new ArrayList<>();
        List<Integer> remaining = new ArrayList<>();
        
        // 将数组转换为列表以便操作
        for (int num : nums) {
            remaining.add(num);
        }
        
        // 开始回溯生成排列
        backtrack(result, current, remaining);
        
        return result;
    }
    
    /**
     * 回溯法生成排列
     * 
     * @param result 存储所有排列的结果列表
     * @param current 当前正在构建的排列
     * @param remaining 剩余可选的元素
     */
    private void backtrack(List<List<Integer>> result, List<Integer> current, List<Integer> remaining) {
        // 基本情况：如果没有剩余元素，找到一个完整排列
        if (remaining.isEmpty()) {
            result.add(new ArrayList<>(current));
            return;
        }
        
        // 对每个剩余元素进行尝试
        for (int i = 0; i < remaining.size(); i++) {
            // 选择一个元素
            int num = remaining.get(i);
            
            // 将元素添加到当前排列
            current.add(num);
            
            // 创建不包含当前选择元素的新剩余列表
            List<Integer> newRemaining = new ArrayList<>(remaining);
            newRemaining.remove(i);
            
            // 递归生成剩余元素的排列
            backtrack(result, current, newRemaining);
            
            // 回溯：撤销选择
            current.remove(current.size() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <iostream>
using namespace std;

/**
 * 生成数组的全排列
 * @param nums 待生成排列的数组
 * @return 所有可能的排列
 */
class PermutationGenerator {
public:
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> result;
        vector<int> current;
        vector<bool> used(nums.size(), false);
        
        backtrack(nums, result, current, used);
        
        return result;
    }
    
private:
    // 回溯法生成排列
    void backtrack(const vector<int>& nums, vector<vector<int>>& result, vector<int>& current, vector<bool>& used) {
        // 基本情况：如果当前排列长度等于nums长度，找到一个完整排列
        if (current.size() == nums.size()) {
            result.push_back(current);
            return;
        }
        
        // 尝试每个未使用的元素
        for (int i = 0; i < nums.size(); i++) {
            // 跳过已使用的元素
            if (used[i]) {
                continue;
            }
            
            // 标记为已使用
            used[i] = true;
            
            // 将元素添加到当前排列
            current.push_back(nums[i]);
            
            // 递归生成剩余元素的排列
            backtrack(nums, result, current, used);
            
            // 回溯：撤销选择
            current.pop_back();
            used[i] = false;
        }
    }
};

// 打印排列结果的辅助函数
void printPermutations(const vector<vector<int>>& permutations) {
    cout << "全排列结果：" << endl;
    for (const auto& perm : permutations) {
        cout << "[";
        for (size_t i = 0; i < perm.size(); i++) {
            cout << perm[i];
            if (i < perm.size() - 1) {
                cout << ", ";
            }
        }
        cout << "]" << endl;
    }
}

// 主函数示例
int main() {
    vector<int> nums = {1, 2, 3};
    
    PermutationGenerator generator;
    vector<vector<int>> permutations = generator.permute(nums);
    
    cout << "原始数组: [1, 2, 3]" << endl;
    printPermutations(permutations);
    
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

// permute 生成数组的全排列
func permute(nums []int) [][]int {
	result := [][]int{}
	current := []int{}
	used := make([]bool, len(nums))
	
	// 定义回溯函数
	var backtrack func()
	backtrack = func() {
		// 基本情况：如果当前排列长度等于nums长度，找到一个完整排列
		if len(current) == len(nums) {
			// 创建当前排列的副本添加到结果中
			permutation := make([]int, len(current))
			copy(permutation, current)
			result = append(result, permutation)
			return
		}
		
		// 尝试每个未使用的元素
		for i := 0; i < len(nums); i++ {
			// 跳过已使用的元素
			if used[i] {
				continue
			}
			
			// 标记为已使用
			used[i] = true
			
			// 将元素添加到当前排列
			current = append(current, nums[i])
			
			// 递归生成剩余元素的排列
			backtrack()
			
			// 回溯：撤销选择
			current = current[:len(current)-1]
			used[i] = false
		}
	}
	
	// 从空数组开始回溯
	backtrack()
	
	return result
}

// 打印排列结果的辅助函数
func printPermutations(permutations [][]int) {
	fmt.Println("全排列结果：")
	for _, perm := range permutations {
		fmt.Println(perm)
	}
}

func main() {
	nums := []int{1, 2, 3}
	
	fmt.Println("原始数组:", nums)
	permutations := permute(nums)
	printPermutations(permutations)
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

/**
 * 打印一个排列
 */
void printArray(int *arr, int size) {
    printf("[");
    for (int i = 0; i < size; i++) {
        printf("%d", arr[i]);
        if (i < size - 1) {
            printf(", ");
        }
    }
    printf("]\n");
}

/**
 * 交换数组中的两个元素
 */
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

/**
 * 回溯法生成排列
 * @param nums 原始数组
 * @param start 当前处理的位置
 * @param size 数组大小
 */
void backtrack(int *nums, int start, int size) {
    // 基本情况：如果start已经到达数组末尾，找到一个完整排列
    if (start == size) {
        printArray(nums, size);
        return;
    }
    
    // 对剩余元素进行尝试
    for (int i = start; i < size; i++) {
        // 交换当前元素到start位置
        swap(&nums[start], &nums[i]);
        
        // 递归生成剩余元素的排列
        backtrack(nums, start + 1, size);
        
        // 回溯：恢复原状
        swap(&nums[start], &nums[i]);
    }
}

/**
 * 生成并打印数组的全排列
 * @param nums 原始数组
 * @param size 数组大小
 */
void permute(int *nums, int size) {
    printf("全排列结果：\n");
    backtrack(nums, 0, size);
}

int main() {
    int nums[] = {1, 2, 3};
    int size = sizeof(nums) / sizeof(nums[0]);
    
    printf("原始数组: [1, 2, 3]\n");
    permute(nums, size);
    
    return 0;
}
```

</details>

## 常见问题 (FAQ)

**Q: 全排列 的时间和空间复杂度分别是多少？**

全排列 的核心时间复杂度为 O(n · n!)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 全排列？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 全排列？**

回溯决策树入门必刷：用 used 数组记录已选元素，掌握「做选择 → 递归 → 撤销选择」标准模板。 遇到 全排列、Permutations、generatePermutations 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 全排列 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
