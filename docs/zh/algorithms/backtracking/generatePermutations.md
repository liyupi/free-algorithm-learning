# 全排列 (Permutations)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

全排列（Permutations），回溯决策树入门必刷题型，用 used 数组记录已选元素，掌握「做选择、递归、撤销选择」标准模板。它的典型时间复杂度为 O(n · n!)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(n · n!)` | `O(n)` | `O(n · n!)` |

## 排课顺序怎么算

鱼皮打算把编程导航里的 3 门主打课「算法」「项目」「面试」排成学习顺序表，想知道一共有多少种不同的排法。

先学算法再做项目，和先做项目再学算法，体验完全不一样，所以顺序变了就算一种新方案。拿数字 `[1, 2, 3]` 来代表这 3 门课，一共有 `3 × 2 × 1 = 6` 种排法，像 `[1, 2, 3]`、`[1, 3, 2]` 等等，这就是「全排列」。

## 为什么不能写死循环

如果题目固定死了只有 3 个数字，你写 3 层 `for` 循环，再加个判断避开重复数字，确实也能把 6 种结果凑出来。

可实际写代码时，数组的长度 `n` 是运行的时候才传进来的。`n = 5` 要 5 层循环，`n = 10` 要 10 层循环，你压根没法把循环层数提前写死在代码里。

这时候就要请出算法界的大管家「回溯算法」了，全排列就是吃透回溯思维最经典的第一课。

## 把排顺序画成分叉树

想象你手里拿着两件装备。第一件是一张草稿纸 `path`，用来按顺序记下你目前排好的数字；第二件是一个打卡表 `used`，记录原数组里哪些位置的数字已经被挑走了。

现在我们要逐个填满这 `n` 个坑位。站在任意一个坑位前，你的动作永远只有规规矩矩的三步。

1. 做选择，遍历数组，挑一个 `used` 还是 `false` 的数字，放进 `path`，再把它的 `used` 改成 `true`。
2. 往下钻，递归进入下一层，去填后面的坑位。
3. 撤销选择，等下一层把所有分支全都试探完退回来后，把刚才那个数字从 `path` 末尾弹出来，同时把它的 `used` 改回 `false`，好腾出位置试下一个候选数字。

只要发现 `path` 的长度刚好等于数组总长度 `n`，说明一整套排法凑齐了，赶紧抄一份存进答案列表里，然后退回上一层继续试别的分支。

## 跟着手算前几步

拿 `[1, 2, 3]` 走一遍前两份答案的诞生过程，你立刻就能看懂回溯的节奏。

1. 初始状态 `path = []`，`used = [F, F, F]`。第 1 坑位先挑 `1`，状态变成 `path = [1]`，`used = [T, F, F]`。
2. 钻进第 2 坑位，跳过已用的 `1`，挑 `2`，状态变成 `path = [1, 2]`，`used = [T, T, F]`。
3. 钻进第 3 坑位，只剩 `3` 能挑，状态变成 `path = [1, 2, 3]`。长度满了 3，把副本 `[1, 2, 3]` 收进结果！
4. 开始回退，撤销 `3` 回到 `[1, 2]`，第 3 坑位已经没有别的候选了；继续回退，撤销 `2` 回到 `[1]`。
5. 这回在第 2 坑位改挑 `3`，`path = [1, 3]`，再钻进第 3 坑位挑 `2`，凑齐 `[1, 3, 2]` 收进结果！

按这个套路把第 1 坑位轮流换成 `2` 和 `3`，6 种排法就会一个不漏、井然有序地全部跑出来。

**全排列的时间复杂度是 `O(n · n!)`，因为总共有 `n!` 种排法，每抄写一份完整排列还要花 `O(n)` 时间。**

## 什么时候该用它

只要遇到「把所有元素重新排队」「顺序不同就算不同方案」的问题，像密码字符全顺序尝试、任务执行先后顺序穷举、或者面试必刷的 LC 46 与 LC 47，套上这套三步模板就能稳稳拿下。

不过也要心里有数，阶乘增长非常恐怖，`10!` 就已经超过 360 万了，所以全排列通常只适用于 `n` 不超过 10 左右的小规模枚举。

## 新手常踩的坑

头号新手大坑，是收集答案时直接把 `path` 本身塞进了结果数组，忘记做一次拷贝（比如 `[...path]` 或 `path.slice()`）。因为整个递归过程大家共用同一张草稿纸，最后全部回退完 `path` 会变空，结果数组里也就全变成空数组了。

第二个坑是撤销选择漏了一半，记得把数字从 `path` 弹出去，却忘了把 `used[i]` 重置回 `false`，后面的分支就会莫名其妙少掉好多合法排法。

第三个坑是遇到带重复数字的数组（比如 `[1, 1, 2]`）。直接套模板会产生重复结果，正确做法是先给数组排序，然后在同一层遍历时，只要发现当前数字跟前一个数字相等且前一个数字当前没被使用（说明前一个刚在同一层试完撤回），就直接跳过。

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

回溯决策树入门必刷题型，用 used 数组记录已选元素，掌握「做选择、递归、撤销选择」标准模板。在回溯算法相关的刷题或工程研发中，当你遇到与 全排列、Permutations、generatePermutations 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，全排列 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 全排列 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 全排列 在真实后端或前端软件工程中有哪些应用？**

作为回溯算法中的基础构建模块，全排列 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 全排列 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「回溯算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
