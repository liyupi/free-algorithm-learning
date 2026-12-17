# 全排列 (Permutations)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

全排列（Permutations）是回溯决策树入门必刷：用 used 数组记录已选元素，掌握「做选择 → 递归 → 撤销选择」标准模板。时间复杂度为 O(n · n!)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(n · n!)` | `O(n)` | `O(n · n!)` |

## 一句话建立直觉

**全排列** 属于「回溯算法」核心板块。用最通俗的大白话来理解，回溯决策树入门必刷：用 used 数组记录已选元素，掌握「做选择 → 递归 → 撤销选择」标准模板。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **全排列**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n · n!)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「全排列、Permutations、generatePermutations、排列」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **全排列** 来打破性能瓶颈。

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

全排列 的核心时间复杂度为 O(n · n!)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 全排列？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 全排列？**

回溯决策树入门必刷：用 used 数组记录已选元素，掌握「做选择 → 递归 → 撤销选择」标准模板。在回溯算法相关的刷题或工程研发中，当你遇到与 全排列、Permutations、generatePermutations 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，全排列 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 全排列 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 全排列 在真实后端或前端软件工程中有哪些应用？**

作为回溯算法中的基础构建模块，全排列 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 全排列 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「回溯算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
