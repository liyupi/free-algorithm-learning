# 基数排序 (Radix Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

基数排序（Radix Sort）是从低位到高位逐位稳定排序，适合固定长度整数、手机号或日期的 O(d(n + k)) 极速排序。时间复杂度为 O(d(n + k))，空间复杂度为 O(n + k)，属于稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(d(n + k))` | `O(n + k)` | `O(d(n + k))` |

## 一句话建立直觉

**基数排序**属于「排序算法」核心板块。用最通俗的话来说：从低位到高位逐位稳定排序，适合固定长度整数、手机号或日期的 O(d(n + k)) 极速排序。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **基数排序** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(d(n + k))` | 最好 O(d(n + k))，最坏 O(d(n + k)) |
| 空间复杂度 | `O(n + k)` | 辅助数组、哈希表或递归调用栈占用 |
| 稳定性 | 稳定 | 相等元素在排序后是否保持原有相对顺序 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「基数排序、Radix Sort、radixSort、按位排序」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **基数排序** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def radix_sort(arr):
    # 找到最大值，确定位数
    max_num = max(arr)
    exp = 1  # 从个位开始
    
    # 逐位排序，直到处理完最大数的所有位
    while max_num // exp > 0:
        counting_sort_by_digit(arr, exp)
        exp *= 10
        
    return arr

def counting_sort_by_digit(arr, exp):
    n = len(arr)
    output = [0] * n
    count = [0] * 10
    
    # 统计每个数字出现的次数
    for i in range(n):
        digit = (arr[i] // exp) % 10
        count[digit] += 1
    
    # 计算每个数字的结束位置
    for i in range(1, 10):
        count[i] += count[i - 1]
    
    # 构建输出数组（从后向前，保证稳定性）
    i = n - 1
    while i >= 0:
        digit = (arr[i] // exp) % 10
        output[count[digit] - 1] = arr[i]
        count[digit] -= 1
        i -= 1
    
    # 将排序结果复制回原数组
    for i in range(n):
        arr[i] = output[i]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 定义桶数组
var counter = [];

/**
 * 基数排序算法
 * @param {number[]} arr - 要排序的数组
 * @param {number} maxDigit - 最大位数
 * @returns {number[]} - 排序后的数组
 */
function radixSort(arr, maxDigit) {
  // 初始化位数处理变量
  var mod = 10;    // 用于获取当前位的余数
  var dev = 1;     // 当前处理的位数(个位、十位、百位...)

  // 对每一位进行排序(从个位到最高位)
  for (var i = 0; i < maxDigit; i++, dev *= 10, mod *= 10) {
    // 遍历数组，将元素分配到对应的桶中
    for(var j = 0; j < arr.length; j++) {
      // 计算当前位的数字(0-9)
      var bucket = parseInt((arr[j] % mod) / dev);
      
      // 确保桶已初始化
      if(counter[bucket]==null) {
        counter[bucket] = [];
      }
      
      // 将元素放入对应的桶
      counter[bucket].push(arr[j]);
    }
    
    // 收集桶中的元素
    var pos = 0;  // 结果数组的位置指针
    
    // 按顺序(0-9)遍历所有桶
    for(var j = 0; j < counter.length; j++) {
      var value = null;
      
      // 从当前桶中取出所有元素
      if(counter[j]!=null) {
        while ((value = counter[j].shift()) != null) {
          // 将元素放回原数组
          arr[pos++] = value;
        }
      }
    }
  }
  
  // 返回排序后的数组
  return arr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Radix Sort
// 定义桶数组
var counter = [];

/**
 * 基数排序算法
 * @param {number[]} arr - 要排序的数组
 * @param {number} maxDigit - 最大位数
 * @returns {number[]} - 排序后的数组
 */
function radixSort(arr, maxDigit) {
  // 初始化位数处理变量
  var mod = 10;    // 用于获取当前位的余数
  var dev = 1;     // 当前处理的位数(个位、十位、百位...)

  // 对每一位进行排序(从个位到最高位)
  for (var i = 0; i < maxDigit; i++, dev *= 10, mod *= 10) {
    // 遍历数组，将元素分配到对应的桶中
    for(var j = 0; j < arr.length; j++) {
      // 计算当前位的数字(0-9)
      var bucket = parseInt((arr[j] % mod) / dev);
      
      // 确保桶已初始化
      if(counter[bucket]==null) {
        counter[bucket] = [];
      }
      
      // 将元素放入对应的桶
      counter[bucket].push(arr[j]);
    }
    
    // 收集桶中的元素
    var pos = 0;  // 结果数组的位置指针
    
    // 按顺序(0-9)遍历所有桶
    for(var j = 0; j < counter.length; j++) {
      var value = null;
      
      // 从当前桶中取出所有元素
      if(counter[j]!=null) {
        while ((value = counter[j].shift()) != null) {
          // 将元素放回原数组
          arr[pos++] = value;
        }
      }
    }
  }
  
  // 返回排序后的数组
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void radixSort(int[] arr) {
    // 找到最大值，确定位数
    int max = Arrays.stream(arr).max().getAsInt();
    
    // 从个位开始，逐位排序
    for (int exp = 1; max / exp > 0; exp *= 10) {
        countingSortByDigit(arr, exp);
    }
}

private static void countingSortByDigit(int[] arr, int exp) {
    int n = arr.length;
    int[] output = new int[n];
    int[] count = new int[10];
    
    // 初始化计数数组
    Arrays.fill(count, 0);
    
    // 统计每个数字出现的次数
    for (int i = 0; i < n; i++) {
        int digit = (arr[i] / exp) % 10;
        count[digit]++;
    }
    
    // 计算每个数字的结束位置
    for (int i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }
    
    // 构建输出数组（从后向前，保证稳定性）
    for (int i = n - 1; i >= 0; i--) {
        int digit = (arr[i] / exp) % 10;
        output[count[digit] - 1] = arr[i];
        count[digit]--;
    }
    
    // 将排序结果复制回原数组
    for (int i = 0; i < n; i++) {
        arr[i] = output[i];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
// 对数组按照特定数位进行计数排序
void countingSortByDigit(std::vector<int>& arr, int exp) {
    int n = arr.size();
    std::vector<int> output(n);
    std::vector<int> count(10, 0); // 计数数组，默认为10
    
    // 统计当前位上每个数字出现的次数
    for (int i = 0; i < n; i++) {
        count[(arr[i] / exp) % 10]++;
    }
    
    // 计算累加数组，确定每个数字在输出数组中的位置
    for (int i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }
    
    // 构建输出数组，从后向前遍历以保持稳定性
    for (int i = n - 1; i >= 0; i--) {
        output[count[(arr[i] / exp) % 10] - 1] = arr[i];
        count[(arr[i] / exp) % 10]--;
    }
    
    // 将排序好的数组复制回原数组
    for (int i = 0; i < n; i++) {
        arr[i] = output[i];
    }
}

// 基数排序
void radixSort(std::vector<int>& arr) {
    if (arr.size() <= 1) {
        return;
    }
    
    // 找出最大值，确定最大位数
    int max = *std::max_element(arr.begin(), arr.end());
    
    // 对每一位进行计数排序
    for (int exp = 1; max / exp > 0; exp *= 10) {
        countingSortByDigit(arr, exp);
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func radixSort(arr []int) []int {
    if len(arr) <= 1 {
        return arr
    }
    
    // 找出最大值，确定最大位数
    max := arr[0]
    for i := 1; i < len(arr); i++ {
        if arr[i] > max {
            max = arr[i]
        }
    }
    
    // 对每一位进行计数排序
    for exp := 1; max/exp > 0; exp *= 10 {
        countingSortByDigit(arr, exp)
    }
    
    return arr
}

func countingSortByDigit(arr []int, exp int) {
    n := len(arr)
    output := make([]int, n)
    count := make([]int, 10) // 计数数组，默认为10
    
    // 统计当前位上每个数字出现的次数
    for i := 0; i < n; i++ {
        digit := (arr[i] / exp) % 10
        count[digit]++
    }
    
    // 计算累加数组，确定每个数字在输出数组中的位置
    for i := 1; i < 10; i++ {
        count[i] += count[i-1]
    }
    
    // 构建输出数组，从后向前遍历以保持稳定性
    for i := n - 1; i >= 0; i-- {
        digit := (arr[i] / exp) % 10
        output[count[digit]-1] = arr[i]
        count[digit]--
    }
    
    // 将排序好的数组复制回原数组
    for i := 0; i < n; i++ {
        arr[i] = output[i]
    }
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
// 获取数组中的最大值
int getMax(int arr[], int n) {
    int max = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// 对数组按照特定数位进行计数排序
void countingSortByDigit(int arr[], int n, int exp) {
    int* output = (int*)malloc(n * sizeof(int));
    int count[10] = {0}; // 计数数组，默认为10
    
    // 统计当前位上每个数字出现的次数
    for (int i = 0; i < n; i++) {
        count[(arr[i] / exp) % 10]++;
    }
    
    // 计算累加数组，确定每个数字在输出数组中的位置
    for (int i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }
    
    // 构建输出数组，从后向前遍历以保持稳定性
    for (int i = n - 1; i >= 0; i--) {
        output[count[(arr[i] / exp) % 10] - 1] = arr[i];
        count[(arr[i] / exp) % 10]--;
    }
    
    // 将排序好的数组复制回原数组
    for (int i = 0; i < n; i++) {
        arr[i] = output[i];
    }
    
    free(output);
}

// 基数排序
void radixSort(int arr[], int n) {
    if (n <= 1) {
        return;
    }
    
    // 找出最大值，确定最大位数
    int max = getMax(arr, n);
    
    // 对每一位进行计数排序
    for (int exp = 1; max / exp > 0; exp *= 10) {
        countingSortByDigit(arr, n, exp);
    }
}
```

</details>

## 常见问题 (FAQ)

**Q: 基数排序 的时间和空间复杂度分别是多少？**

基数排序 的核心时间复杂度为 O(d(n + k))，空间复杂度为 O(n + k)。在最坏输入下时间可能达到 O(d(n + k))。

**Q: 零基础怎么最快掌握 基数排序？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 基数排序？**

从低位到高位逐位稳定排序，适合固定长度整数、手机号或日期的 O(d(n + k)) 极速排序。 遇到 基数排序、Radix Sort、radixSort 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 基数排序 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
