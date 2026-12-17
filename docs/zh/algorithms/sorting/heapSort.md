# 堆排序 (Heap Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

堆排序（Heap Sort）是把数组原地建成大根堆，每次把堆顶最大值换到末尾并下沉调整，最坏也是 O(n log n) 且 O(1) 空间。时间复杂度为 O(n log n)，空间复杂度为 O(1)，属于不稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n log n)` | `O(1)` | `O(n log n)` |

## 一句话建立直觉

**堆排序**属于「排序算法」核心板块。用最通俗的话来说：把数组原地建成大根堆，每次把堆顶最大值换到末尾并下沉调整，最坏也是 O(n log n) 且 O(1) 空间。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **堆排序** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 最好 O(n log n)，最坏 O(n log n) |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |
| 稳定性 | 不稳定 | 相等元素在排序后是否保持原有相对顺序 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「堆排序、Heap Sort、heapSort、堆排」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **堆排序** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def heap_sort(arr):
    n = len(arr)
    
    # 构建最大堆
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    
    # 一个个从堆顶取出元素
    for i in range(n - 1, 0, -1):
        # 将当前堆顶（最大值）与末尾元素交换
        arr[0], arr[i] = arr[i], arr[0]
        
        # 对剩余元素重新堆化
        heapify(arr, i, 0)
    
    return arr

def heapify(arr, n, i):
    largest = i      # 初始化最大值为根节点
    left = 2 * i + 1    # 左子节点
    right = 2 * i + 2   # 右子节点
    
    # 如果左子节点大于根节点
    if left < n and arr[left] > arr[largest]:
        largest = left
    
    # 如果右子节点大于根节点
    if right < n and arr[right] > arr[largest]:
        largest = right
    
    # 如果最大值不是根节点
    if largest != i:
        # 交换根节点和最大值
        arr[i], arr[largest] = arr[largest], arr[i]
        
        # 递归地堆化受影响的子树
        heapify(arr, n, largest)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function heapSort(arr) {
  const n = arr.length;
  
  // 构建最大堆
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }
  
  // 一个个从堆顶取出元素
  for (let i = n - 1; i > 0; i--) {
    // 将当前堆顶（最大值）与末尾元素交换
    [arr[0], arr[i]] = [arr[i], arr[0]];
    
    // 对剩余元素重新堆化
    heapify(arr, i, 0);
  }
  
  return arr;
}

function heapify(arr, n, i) {
  let largest = i;      // 初始化最大值为根节点
  const left = 2 * i + 1;  // 左子节点
  const right = 2 * i + 2; // 右子节点
  
  // 如果左子节点大于根节点
  if (left < n && arr[left] > arr[largest]) {
    largest = left;
  }
  
  // 如果右子节点大于根节点
  if (right < n && arr[right] > arr[largest]) {
    largest = right;
  }
  
  // 如果最大值不是根节点
  if (largest !== i) {
    // 交换根节点和最大值
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    
    // 递归地堆化受影响的子树
    heapify(arr, n, largest);
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Heap Sort
function heapSort(arr) {
  const n = arr.length;
  
  // 构建最大堆
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }
  
  // 一个个从堆顶取出元素
  for (let i = n - 1; i > 0; i--) {
    // 将当前堆顶（最大值）与末尾元素交换
    [arr[0], arr[i]] = [arr[i], arr[0]];
    
    // 对剩余元素重新堆化
    heapify(arr, i, 0);
  }
  
  return arr;
}

function heapify(arr, n, i) {
  let largest = i;      // 初始化最大值为根节点
  const left = 2 * i + 1;  // 左子节点
  const right = 2 * i + 2; // 右子节点
  
  // 如果左子节点大于根节点
  if (left < n && arr[left] > arr[largest]) {
    largest = left;
  }
  
  // 如果右子节点大于根节点
  if (right < n && arr[right] > arr[largest]) {
    largest = right;
  }
  
  // 如果最大值不是根节点
  if (largest !== i) {
    // 交换根节点和最大值
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    
    // 递归地堆化受影响的子树
    heapify(arr, n, largest);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void heapSort(int[] arr) {
    int n = arr.length;
    
    // 构建最大堆
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // 一个个从堆顶取出元素
    for (int i = n - 1; i > 0; i--) {
        // 将当前堆顶（最大值）与末尾元素交换
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;
        
        // 对剩余元素重新堆化
        heapify(arr, i, 0);
    }
}

private static void heapify(int[] arr, int n, int i) {
    int largest = i;      // 初始化最大值为根节点
    int left = 2 * i + 1;    // 左子节点
    int right = 2 * i + 2;   // 右子节点
    
    // 如果左子节点大于根节点
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    // 如果右子节点大于根节点
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    // 如果最大值不是根节点
    if (largest != i) {
        // 交换根节点和最大值
        int temp = arr[i];
        arr[i] = arr[largest];
        arr[largest] = temp;
        
        // 递归地堆化受影响的子树
        heapify(arr, n, largest);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void heapify(std::vector<int>& arr, int n, int i) {
    int largest = i;      // 初始化最大值为根节点
    int left = 2 * i + 1; // 左子节点
    int right = 2 * i + 2; // 右子节点
    
    // 如果左子节点大于根节点
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    // 如果右子节点大于当前最大值
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    // 如果最大值不是根节点
    if (largest != i) {
        // 交换根节点和最大值
        std::swap(arr[i], arr[largest]);
        
        // 递归调整被影响的子树
        heapify(arr, n, largest);
    }
}

void heapSort(std::vector<int>& arr) {
    int n = arr.size();
    
    // 构建最大堆
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // 逐个从堆顶取出元素
    for (int i = n - 1; i > 0; i--) {
        // 将当前堆顶（最大值）移到末尾
        std::swap(arr[0], arr[i]);
        
        // 对剩余元素重新构建最大堆
        heapify(arr, i, 0);
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func heapSort(arr []int) []int {
    n := len(arr)
    
    // 构建最大堆
    for i := n/2 - 1; i >= 0; i-- {
        heapify(arr, n, i)
    }
    
    // 逐个从堆顶取出元素
    for i := n - 1; i > 0; i-- {
        // 将当前堆顶（最大值）移到末尾
        arr[0], arr[i] = arr[i], arr[0]
        
        // 对剩余元素重新构建最大堆
        heapify(arr, i, 0)
    }
    
    return arr
}

func heapify(arr []int, n, i int) {
    largest := i      // 初始化最大值为根节点
    left := 2*i + 1   // 左子节点
    right := 2*i + 2  // 右子节点
    
    // 如果左子节点大于根节点
    if left < n && arr[left] > arr[largest] {
        largest = left
    }
    
    // 如果右子节点大于当前最大值
    if right < n && arr[right] > arr[largest] {
        largest = right
    }
    
    // 如果最大值不是根节点
    if largest != i {
        // 交换根节点和最大值
        arr[i], arr[largest] = arr[largest], arr[i]
        
        // 递归调整被影响的子树
        heapify(arr, n, largest)
    }
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void heapify(int arr[], int n, int i) {
    int largest = i;      // 初始化最大值为根节点
    int left = 2 * i + 1; // 左子节点
    int right = 2 * i + 2; // 右子节点
    
    // 如果左子节点大于根节点
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    // 如果右子节点大于当前最大值
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    // 如果最大值不是根节点
    if (largest != i) {
        // 交换根节点和最大值
        int swap = arr[i];
        arr[i] = arr[largest];
        arr[largest] = swap;
        
        // 递归调整被影响的子树
        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {
    // 构建最大堆
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // 逐个从堆顶取出元素
    for (int i = n - 1; i > 0; i--) {
        // 将当前堆顶（最大值）移到末尾
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;
        
        // 对剩余元素重新构建最大堆
        heapify(arr, i, 0);
    }
}
```

</details>

## 常见问题 (FAQ)

**Q: 堆排序 的时间和空间复杂度分别是多少？**

堆排序 的核心时间复杂度为 O(n log n)，空间复杂度为 O(1)。在最坏输入下时间可能达到 O(n log n)。

**Q: 零基础怎么最快掌握 堆排序？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 堆排序？**

把数组原地建成大根堆，每次把堆顶最大值换到末尾并下沉调整，最坏也是 O(n log n) 且 O(1) 空间。 遇到 堆排序、Heap Sort、heapSort 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 堆排序 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
