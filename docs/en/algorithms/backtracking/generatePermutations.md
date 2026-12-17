# Permutations (全排列)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Permutations — The canonical backtracking tree: pick unused elements, recurse, and undo to enumerate all n! permutations. It runs in O(n · n!) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(n · n!)` | `O(n)` | `O(n · n!)` |

## Start with a Simple Lineup

Suppose Yupi has three core course modules (Algorithms, Projects, and Interviews) and wants to list every possible order to publish them. Because order matters, `[1, 2, 3]` and `[1, 3, 2]` count as two distinct plans. For `n` distinct items, there are `n!` total arrangements, known as **permutations**.

## Why Hardcoded Loops Fall Short

With three items, three nested `for` loops get the job done. Once `n` is passed dynamically at runtime, you cannot know how many loops to nest in advance. That is why permutations serve as the gateway lesson to **backtracking**.

## Think of Choices as a Decision Tree

Keep two tiny helpers as you fill slots from left to right: a working list `path` for the partial lineup, and a boolean array `used` tracking which indices are already taken. At every recursion level, repeat the exact same three-beat rhythm:

1. **Choose**: loop through the array, pick an index where `used[i]` is `false`, push `nums[i]` into `path`, and mark `used[i] = true`.
2. **Explore**: recurse to fill the next slot.
3. **Undo**: once the deeper call returns, pop `nums[i]` from `path` and reset `used[i] = false` so the next candidate can take its turn.

Whenever `path.length === n`, save a **copy** of `path` into your answer list and return.

## Hand Trace on `[1, 2, 3]`

1. Start with `path = []`, `used = [F, F, F]`. Pick `1` -> `path = [1]`.
2. Next level skips `1` and picks `2` -> `path = [1, 2]`.
3. Next level picks `3` -> `path = [1, 2, 3]`. Full length reached, record `[1, 2, 3]`.
4. Undo `3` back to `[1, 2]` (no options left), then undo `2` back to `[1]`.
5. Now pick `3` -> `[1, 3]`, then `2` -> record `[1, 3, 2]`.

Repeating with `2` and `3` at the first slot produces all 6 permutations. Because there are `n!` answers and copying each takes `O(n)`, the total runtime is `O(n * n!)`, with `O(n)` call-stack space.

## When to Reach for It

Use this pattern whenever order matters and `n` is small (typically `n <= 10`), such as testing all orderings of tasks, generating rearrangements, or solving LeetCode 46 and 47.

## Common Coding Pitfalls

The number-one beginner bug is pushing the mutable `path` reference directly into `result` without copying it, leaving every recorded answer empty once backtracking finishes. Also double-check that you reset `used[i] = false` right after popping from `path`. When the input contains duplicate numbers like `[1, 1, 2]`, sort the array first and skip `nums[i] === nums[i - 1]` whenever `!used[i - 1]` to prevent duplicate permutations.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Permutations?**

Permutations operates in O(n · n!) time and O(n) space.

**Q: What is the fastest way for beginners to master Permutations?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Permutations over alternatives?**

The canonical backtracking tree: pick unused elements, recurse, and undo to enumerate all n! permutations. Inside Backtracking workflows, reach for Permutations whenever you see 全排列, Permutations, generatePermutations requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Permutations?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Permutations actually used in real-world software engineering?**

As a core building block of Backtracking, Permutations powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Permutations?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Backtracking, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
