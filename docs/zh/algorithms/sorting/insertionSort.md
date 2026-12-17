# 插入排序 (Insertion Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

插入排序（Insertion Sort）是像手里整理扑克牌一样，把新牌插进左侧有序区间；对小数组和几乎有序的数据快得惊人。时间复杂度为 O(n²)，空间复杂度为 O(1)，属于稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n²)` | `O(1)` | `O(n²)` |

## 一句话建立直觉

**插入排序**属于「排序算法」核心板块。用最通俗的话来说：像手里整理扑克牌一样，把新牌插进左侧有序区间；对小数组和几乎有序的数据快得惊人。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **插入排序** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n²)` | 最好 O(n)，最坏 O(n²) |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |
| 稳定性 | 稳定 | 相等元素在排序后是否保持原有相对顺序 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「插入排序、Insertion Sort、insertionSort、插排」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **插入排序** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def insertion_sort(arr):
    for i in range(1, len(arr)):
        # 保存当前元素
        current = arr[i]
        
        # 寻找插入位置
        j = i - 1
        while j >= 0 and arr[j] > current:
            arr[j + 1] = arr[j]  # 向右移动元素
            j -= 1
        
        # 插入当前元素到正确位置
        arr[j + 1] = current
    
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function insertionSort(arr) {
  const n = arr.length;
  
  for (let i = 1; i < n; i++) {
    // 保存当前元素
    const current = arr[i];
    
    // 寻找插入位置
    let j = i - 1;
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j]; // 向右移动元素
      j--;
    }
    
    // 插入当前元素到正确位置
    arr[j + 1] = current;
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Insertion Sort
function insertionSort(arr) {
  const n = arr.length;
  
  for (let i = 1; i < n; i++) {
    // 保存当前元素
    const current = arr[i];
    
    // 寻找插入位置
    let j = i - 1;
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j]; // 向右移动元素
      j--;
    }
    
    // 插入当前元素到正确位置
    arr[j + 1] = current;
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void insertionSort(int[] arr) {
    int n = arr.length;
    
    for (int i = 1; i < n; i++) {
        // 保存当前元素
        int current = arr[i];
        
        // 寻找插入位置
        int j = i - 1;
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j]; // 向右移动元素
            j--;
        }
        
        // 插入当前元素到正确位置
        arr[j + 1] = current;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void insertionSort(std::vector<int>& arr) {
    int n = arr.size();
    
    for (int i = 1; i < n; i++) {
        int key = arr[i];  // 当前待插入元素
        int j = i - 1;
        
        // 将大于key的元素向后移动
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        
        // 插入元素
        arr[j + 1] = key;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func insertionSort(arr []int) []int {
    n := len(arr)
    
    for i := 1; i < n; i++ {
        key := arr[i]  // 当前待插入元素
        j := i - 1
        
        // 将大于key的元素向后移动
        for j >= 0 && arr[j] > key {
            arr[j+1] = arr[j]
            j--
        }
        
        // 插入元素
        arr[j+1] = key
    }
    
    return arr
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void insertionSort(int arr[], int n) {
    int i, key, j;
    
    for (i = 1; i < n; i++) {
        key = arr[i];  // 当前待插入元素
        j = i - 1;
        
        // 将大于key的元素向后移动
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        
        // 插入元素
        arr[j + 1] = key;
    }
}
```

</details>

## 常见问题 (FAQ)

**Q: 插入排序 的时间和空间复杂度分别是多少？**

插入排序 的核心时间复杂度为 O(n²)，空间复杂度为 O(1)。在最坏输入下时间可能达到 O(n²)。

**Q: 零基础怎么最快掌握 插入排序？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 插入排序？**

像手里整理扑克牌一样，把新牌插进左侧有序区间；对小数组和几乎有序的数据快得惊人。 遇到 插入排序、Insertion Sort、insertionSort 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 插入排序 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
