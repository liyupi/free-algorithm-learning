# 计数排序 (Counting Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

计数排序（Counting Sort）是不靠元素比较，直接统计每个整数出现次数并还原，值域较小时可达 O(n + k) 线性速度。时间复杂度为 O(n + k)，空间复杂度为 O(n + k)，属于稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n + k)` | `O(n + k)` | `O(n + k)` |

## 一句话建立直觉

**计数排序**属于「排序算法」核心板块。用最通俗的话来说：不靠元素比较，直接统计每个整数出现次数并还原，值域较小时可达 O(n + k) 线性速度。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **计数排序** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n + k)` | 最好 O(n + k)，最坏 O(n + k) |
| 空间复杂度 | `O(n + k)` | 辅助数组、哈希表或递归调用栈占用 |
| 稳定性 | 稳定 | 相等元素在排序后是否保持原有相对顺序 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「计数排序、Counting Sort、countingSort、非比较排序」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **计数排序** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def counting_sort(arr):
    # 如果数组为空，直接返回
    if len(arr) == 0:
        return arr
    
    # 1. 找到数组中的最大值和最小值
    max_val = max(arr)
    min_val = min(arr)
    
    # 2. 创建计数数组
    range_val = max_val - min_val + 1
    count = [0] * range_val
    
    # 3. 统计每个元素出现的次数
    for num in arr:
        count[num - min_val] += 1
    
    # 4. 累加计数数组
    for i in range(1, range_val):
        count[i] += count[i - 1]
    
    # 5. 构建排序后的数组
    output = [0] * len(arr)
    for i in range(len(arr) - 1, -1, -1):
        output[count[arr[i] - min_val] - 1] = arr[i]
        count[arr[i] - min_val] -= 1
    
    # 6. 将排序后的数组复制回原始数组
    for i in range(len(arr)):
        arr[i] = output[i]
    
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function countingSort(arr) {
  // 如果数组为空，直接返回
  if (arr.length === 0) return arr;
  
  // 1. 找到数组中的最大值和最小值
  let max = arr[0];
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  
  // 2. 创建计数数组
  const range = max - min + 1;
  const count = new Array(range).fill(0);
  
  // 3. 统计每个元素出现的次数
  for (let i = 0; i < arr.length; i++) {
    count[arr[i] - min]++;
  }
  
  // 4. 累加计数数组
  for (let i = 1; i < range; i++) {
    count[i] += count[i - 1];
  }
  
  // 5. 构建排序后的数组
  const output = new Array(arr.length);
  for (let i = arr.length - 1; i >= 0; i--) {
    output[count[arr[i] - min] - 1] = arr[i];
    count[arr[i] - min]--;
  }
  
  // 6. 将排序后的数组复制回原始数组
  for (let i = 0; i < arr.length; i++) {
    arr[i] = output[i];
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Counting Sort
function countingSort(arr) {
  // 如果数组为空，直接返回
  if (arr.length === 0) return arr;
  
  // 1. 找到数组中的最大值和最小值
  let max = arr[0];
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  
  // 2. 创建计数数组
  const range = max - min + 1;
  const count = new Array(range).fill(0);
  
  // 3. 统计每个元素出现的次数
  for (let i = 0; i < arr.length; i++) {
    count[arr[i] - min]++;
  }
  
  // 4. 累加计数数组
  for (let i = 1; i < range; i++) {
    count[i] += count[i - 1];
  }
  
  // 5. 构建排序后的数组
  const output = new Array(arr.length);
  for (let i = arr.length - 1; i >= 0; i--) {
    output[count[arr[i] - min] - 1] = arr[i];
    count[arr[i] - min]--;
  }
  
  // 6. 将排序后的数组复制回原始数组
  for (let i = 0; i < arr.length; i++) {
    arr[i] = output[i];
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void countingSort(int[] arr) {
    // 如果数组为空，直接返回
    if (arr.length == 0) return;
    
    // 1. 找到数组中的最大值和最小值
    int max = arr[0];
    int min = arr[0];
    for (int i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    
    // 2. 创建计数数组
    int range = max - min + 1;
    int[] count = new int[range];
    
    // 3. 统计每个元素出现的次数
    for (int i = 0; i < arr.length; i++) {
        count[arr[i] - min]++;
    }
    
    // 4. 累加计数数组
    for (int i = 1; i < range; i++) {
        count[i] += count[i - 1];
    }
    
    // 5. 构建排序后的数组
    int[] output = new int[arr.length];
    for (int i = arr.length - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }
    
    // 6. 将排序后的数组复制回原始数组
    for (int i = 0; i < arr.length; i++) {
        arr[i] = output[i];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void countingSort(std::vector<int>& arr) {
    // 如果数组为空，直接返回
    if (arr.empty()) return;
    
    // 1. 找到数组中的最大值和最小值
    int max = *std::max_element(arr.begin(), arr.end());
    int min = *std::min_element(arr.begin(), arr.end());
    
    // 2. 创建计数数组
    int range = max - min + 1;
    std::vector<int> count(range, 0);
    
    // 3. 统计每个元素出现的次数
    for (int i = 0; i < arr.size(); i++) {
        count[arr[i] - min]++;
    }
    
    // 4. 累加计数数组
    for (int i = 1; i < range; i++) {
        count[i] += count[i - 1];
    }
    
    // 5. 构建排序后的数组
    std::vector<int> output(arr.size());
    for (int i = arr.size() - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }
    
    // 6. 将排序后的数组复制回原始数组
    for (int i = 0; i < arr.size(); i++) {
        arr[i] = output[i];
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func countingSort(arr []int) []int {
    // 如果数组为空，直接返回
    if len(arr) == 0 {
        return arr
    }
    
    // 1. 找到数组中的最大值和最小值
    max, min := arr[0], arr[0]
    for i := 1; i < len(arr); i++ {
        if arr[i] > max {
            max = arr[i]
        }
        if arr[i] < min {
            min = arr[i]
        }
    }
    
    // 2. 创建计数数组
    rangeSize := max - min + 1
    count := make([]int, rangeSize)
    
    // 3. 统计每个元素出现的次数
    for i := 0; i < len(arr); i++ {
        count[arr[i] - min]++
    }
    
    // 4. 累加计数数组
    for i := 1; i < rangeSize; i++ {
        count[i] += count[i-1]
    }
    
    // 5. 构建排序后的数组
    output := make([]int, len(arr))
    for i := len(arr) - 1; i >= 0; i-- {
        output[count[arr[i]-min]-1] = arr[i]
        count[arr[i]-min]--
    }
    
    // 6. 将排序后的数组复制回原始数组
    for i := 0; i < len(arr); i++ {
        arr[i] = output[i]
    }
    
    return arr
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void countingSort(int arr[], int n) {
    // 如果数组为空，直接返回
    if (n <= 0) return;
    
    // 1. 找到数组中的最大值和最小值
    int max = arr[0];
    int min = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    
    // 2. 创建计数数组
    int range = max - min + 1;
    int* count = (int*)malloc(range * sizeof(int));
    memset(count, 0, range * sizeof(int));
    
    // 3. 统计每个元素出现的次数
    for (int i = 0; i < n; i++) {
        count[arr[i] - min]++;
    }
    
    // 4. 累加计数数组
    for (int i = 1; i < range; i++) {
        count[i] += count[i - 1];
    }
    
    // 5. 构建排序后的数组
    int* output = (int*)malloc(n * sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }
    
    // 6. 将排序后的数组复制回原始数组
    for (int i = 0; i < n; i++) {
        arr[i] = output[i];
    }
    
    // 释放内存
    free(count);
    free(output);
}
```

</details>

## 常见问题 (FAQ)

**Q: 计数排序 的时间和空间复杂度分别是多少？**

计数排序 的核心时间复杂度为 O(n + k)，空间复杂度为 O(n + k)。在最坏输入下时间可能达到 O(n + k)。

**Q: 零基础怎么最快掌握 计数排序？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 计数排序？**

不靠元素比较，直接统计每个整数出现次数并还原，值域较小时可达 O(n + k) 线性速度。 遇到 计数排序、Counting Sort、countingSort 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 计数排序 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
