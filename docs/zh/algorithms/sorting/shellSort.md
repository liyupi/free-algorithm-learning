# 希尔排序 (Shell Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

希尔排序（Shell Sort）是分组跳步执行插入排序并逐步缩小增量 gap，首次打破简单排序 O(n²) 魔咒的算法。时间复杂度为 O(n^1.3)，空间复杂度为 O(1)，属于不稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n^1.3)` | `O(1)` | `O(n²)` |

## 一句话建立直觉

**希尔排序**属于「排序算法」核心板块。用最通俗的话来说：分组跳步执行插入排序并逐步缩小增量 gap，首次打破简单排序 O(n²) 魔咒的算法。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **希尔排序** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n^1.3)` | 最好 O(n log n)，最坏 O(n²) |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |
| 稳定性 | 不稳定 | 相等元素在排序后是否保持原有相对顺序 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「希尔排序、Shell Sort、shellSort、缩小增量排序」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **希尔排序** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def shell_sort(arr):
    n = len(arr)
    gap = 1
    
    # 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    while gap < n // 3:
        gap = gap * 3 + 1  # 生成序列：3^k-1/2
    
    # 外层循环: 逐步缩小间隔，直到间隔为1
    while gap > 0:
        # 对每个间隔为gap的子序列进行插入排序
        for i in range(gap, n):
            # 保存当前要插入的元素
            temp = arr[i]
            
            # 在当前子序列中查找插入位置
            j = i - gap
            # 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            while j >= 0 and arr[j] > temp:
                arr[j + gap] = arr[j]  # 元素后移gap位
                j -= gap
            
            # 将保存的元素插入到正确位置
            arr[j + gap] = temp
        
        # 缩小间隔为原来的1/3
        gap //= 3
    
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function shellSort(arr) {
  const n = arr.length;
  let temp, gap = 1;
  
  // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
  while (gap < n / 3) {
    gap = gap * 3 + 1;  // 生成序列：3^k-1/2
  }
  
  // 外层循环: 逐步缩小间隔，直到间隔为1
  for (; gap > 0; gap = Math.floor(gap / 3)) {
    // 对每个间隔为gap的子序列进行插入排序
    for (let i = gap; i < n; i++) {
      // 保存当前要插入的元素
      temp = arr[i];
      
      // 在当前子序列中查找插入位置
      let j;
      // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
      for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
        arr[j + gap] = arr[j];  // 元素后移gap位
      }
      
      // 将保存的元素插入到正确位置
      arr[j + gap] = temp;
    }
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Shell Sort
function shellSort(arr) {
  const n = arr.length;
  let temp, gap = 1;
  
  // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
  while (gap < n / 3) {
    gap = gap * 3 + 1;  // 生成序列：3^k-1/2
  }
  
  // 外层循环: 逐步缩小间隔，直到间隔为1
  for (; gap > 0; gap = Math.floor(gap / 3)) {
    // 对每个间隔为gap的子序列进行插入排序
    for (let i = gap; i < n; i++) {
      // 保存当前要插入的元素
      temp = arr[i];
      
      // 在当前子序列中查找插入位置
      let j;
      // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
      for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
        arr[j + gap] = arr[j];  // 元素后移gap位
      }
      
      // 将保存的元素插入到正确位置
      arr[j + gap] = temp;
    }
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void shellSort(int[] arr) {
    int n = arr.length;
    int temp, gap = 1;
    
    // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    while (gap < n / 3) {
        gap = gap * 3 + 1;  // 生成序列：3^k-1/2
    }
    
    // 外层循环: 逐步缩小间隔，直到间隔为1
    for (; gap > 0; gap /= 3) {
        // 对每个间隔为gap的子序列进行插入排序
        for (int i = gap; i < n; i++) {
            // 保存当前要插入的元素
            temp = arr[i];
            
            // 在当前子序列中查找插入位置
            int j;
            // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
                arr[j + gap] = arr[j];  // 元素后移gap位
            }
            
            // 将保存的元素插入到正确位置
            arr[j + gap] = temp;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void shellSort(std::vector<int>& arr) {
    int n = arr.size();
    int gap = 1;
    
    // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    while (gap < n / 3) {
        gap = gap * 3 + 1;  // 生成序列：3^k-1/2
    }
    
    // 外层循环: 逐步缩小间隔，直到间隔为1
    for (; gap > 0; gap /= 3) {
        // 对每个间隔为gap的子序列进行插入排序
        for (int i = gap; i < n; i++) {
            // 保存当前要插入的元素
            int temp = arr[i];
            
            // 在当前子序列中查找插入位置
            int j;
            // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
                arr[j + gap] = arr[j];  // 元素后移gap位
            }
            
            // 将保存的元素插入到正确位置
            arr[j + gap] = temp;
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func shellSort(arr []int) []int {
    n := len(arr)
    gap := 1
    
    // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    for gap < n/3 {
        gap = gap*3 + 1  // 生成序列：3^k-1/2
    }
    
    // 外层循环: 逐步缩小间隔，直到间隔为1
    for ; gap > 0; gap = gap/3 {
        // 对每个间隔为gap的子序列进行插入排序
        for i := gap; i < n; i++ {
            // 保存当前要插入的元素
            temp := arr[i]
            
            // 在当前子序列中查找插入位置
            j := i - gap
            // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            for ; j >= 0 && arr[j] > temp; j -= gap {
                arr[j+gap] = arr[j]  // 元素后移gap位
            }
            
            // 将保存的元素插入到正确位置
            arr[j+gap] = temp
        }
    }
    
    return arr
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void shellSort(int arr[], int n) {
    int temp, gap = 1;
    
    // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    while (gap < n / 3) {
        gap = gap * 3 + 1;  // 生成序列：3^k-1/2
    }
    
    // 外层循环: 逐步缩小间隔，直到间隔为1
    for (; gap > 0; gap /= 3) {
        // 对每个间隔为gap的子序列进行插入排序
        for (int i = gap; i < n; i++) {
            // 保存当前要插入的元素
            temp = arr[i];
            
            // 在当前子序列中查找插入位置
            int j;
            // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
                arr[j + gap] = arr[j];  // 元素后移gap位
            }
            
            // 将保存的元素插入到正确位置
            arr[j + gap] = temp;
        }
    }
}
```

</details>

## 常见问题 (FAQ)

**Q: 希尔排序 的时间和空间复杂度分别是多少？**

希尔排序 的核心时间复杂度为 O(n^1.3)，空间复杂度为 O(1)。在最坏输入下时间可能达到 O(n²)。

**Q: 零基础怎么最快掌握 希尔排序？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 希尔排序？**

分组跳步执行插入排序并逐步缩小增量 gap，首次打破简单排序 O(n²) 魔咒的算法。 遇到 希尔排序、Shell Sort、shellSort 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 希尔排序 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
