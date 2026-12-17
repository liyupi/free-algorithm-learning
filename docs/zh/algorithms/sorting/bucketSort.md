# 桶排序 (Bucket Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

桶排序（Bucket Sort）是按值域把数据均匀装进若干个桶分别排序再拼接，数据均匀分布时接近 O(n)。时间复杂度为 O(n + k)，空间复杂度为 O(n + k)，属于稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n + k)` | `O(n + k)` | `O(n²)` |

## 一句话建立直觉

**桶排序**属于「排序算法」核心板块。用最通俗的话来说：按值域把数据均匀装进若干个桶分别排序再拼接，数据均匀分布时接近 O(n)。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **桶排序** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n + k)` | 最好 O(n + k)，最坏 O(n²) |
| 空间复杂度 | `O(n + k)` | 辅助数组、哈希表或递归调用栈占用 |
| 稳定性 | 稳定 | 相等元素在排序后是否保持原有相对顺序 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「桶排序、Bucket Sort、bucketSort、分桶排序」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **桶排序** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def bucket_sort(arr, bucket_size=5):
    if len(arr) == 0:
        return arr

    # 寻找最小值和最大值
    min_value, max_value = min(arr), max(arr)
    
    # 计算桶的数量
    bucket_count = (max_value - min_value) // bucket_size + 1
    buckets = [[] for _ in range(bucket_count)]
    
    # 将元素分配到桶中
    for num in arr:
        bucket_index = (num - min_value) // bucket_size
        buckets[bucket_index].append(num)
    
    # 对每个桶进行排序，并合并结果
    result = []
    for bucket in buckets:
        # 使用插入排序对桶内元素排序
        insertion_sort(bucket)
        result.extend(bucket)
    
    return result

def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 插入排序函数 - 用于对每个桶内的元素进行排序
 * @param {Array} arr - 需要排序的数组
 * @returns {Array} - 排序后的数组
 */
function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let current = arr[i];    // 当前要插入的元素
        let j = i - 1;           // 从当前元素的前一个位置开始比较
        
        // 当前面的元素大于current时，将其向后移动
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j]; // 元素后移一位
            j--;                 // 继续向前比较
        }
        
        arr[j + 1] = current;    // 找到合适位置，插入元素
    }
    return arr;
}

/**
 * 桶排序算法
 * @param {Array} arr - 需要排序的数组
 * @param {number} bucketSize - 桶的大小范围（可选）
 * @returns {Array} - 排序后的数组
 */
function bucketSort(arr, bucketSize) {
    // 空数组判断
    if (arr.length === 0) {
      return arr;
    }

    var i;
    // 初始化最小值和最大值
    var minValue = arr[0];
    var maxValue = arr[0];
    
    // 遍历数组找出最大值和最小值
    for (i = 1; i < arr.length; i++) {
      if (arr[i] < minValue) {
          minValue = arr[i];                // 输入数据的最小值
      } else if (arr[i] > maxValue) {
          maxValue = arr[i];                // 输入数据的最大值
      }
    }

    // 桶的初始化
    var DEFAULT_BUCKET_SIZE = 10;           // 设置桶的默认大小为10
    bucketSize = bucketSize || DEFAULT_BUCKET_SIZE;
    
    // 计算需要的桶数量：(最大值-最小值)/桶大小 + 1
    var bucketCount = Math.floor((maxValue - minValue) / bucketSize) + 1;   
    
    // 创建桶数组
    var buckets = new Array(bucketCount);
    for (i = 0; i < buckets.length; i++) {
        buckets[i] = [];          // 初始化每个桶为空数组
    }

    // 利用映射函数将数据分配到各个桶中
    for (i = 0; i < arr.length; i++) {
        // 计算元素应该放入哪个桶
        var bucketIndex = Math.floor((arr[i] - minValue) / bucketSize);
        buckets[bucketIndex].push(arr[i]);  // 将元素加入对应的桶
    }

    // 清空原数组，准备接收排序后的元素
    arr.length = 0;
    
    // 对每个桶进行排序，并将元素依次放回原数组
    for (i = 0; i < buckets.length; i++) {
        insertionSort(buckets[i]);           // 对每个桶进行排序，这里使用了插入排序
        
        // 将排序后的桶内元素依次加入原数组
        for (var j = 0; j < buckets[i].length; j++) {
            arr.push(buckets[i][j]);         // 元素按顺序放回原数组
        }
    }

    return arr;  // 返回排序后的数组
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Bucket Sort
/**
 * 插入排序函数 - 用于对每个桶内的元素进行排序
 * @param {Array} arr - 需要排序的数组
 * @returns {Array} - 排序后的数组
 */
function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let current = arr[i];    // 当前要插入的元素
        let j = i - 1;           // 从当前元素的前一个位置开始比较
        
        // 当前面的元素大于current时，将其向后移动
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j]; // 元素后移一位
            j--;                 // 继续向前比较
        }
        
        arr[j + 1] = current;    // 找到合适位置，插入元素
    }
    return arr;
}

/**
 * 桶排序算法
 * @param {Array} arr - 需要排序的数组
 * @param {number} bucketSize - 桶的大小范围（可选）
 * @returns {Array} - 排序后的数组
 */
function bucketSort(arr, bucketSize) {
    // 空数组判断
    if (arr.length === 0) {
      return arr;
    }

    var i;
    // 初始化最小值和最大值
    var minValue = arr[0];
    var maxValue = arr[0];
    
    // 遍历数组找出最大值和最小值
    for (i = 1; i < arr.length; i++) {
      if (arr[i] < minValue) {
          minValue = arr[i];                // 输入数据的最小值
      } else if (arr[i] > maxValue) {
          maxValue = arr[i];                // 输入数据的最大值
      }
    }

    // 桶的初始化
    var DEFAULT_BUCKET_SIZE = 10;           // 设置桶的默认大小为10
    bucketSize = bucketSize || DEFAULT_BUCKET_SIZE;
    
    // 计算需要的桶数量：(最大值-最小值)/桶大小 + 1
    var bucketCount = Math.floor((maxValue - minValue) / bucketSize) + 1;   
    
    // 创建桶数组
    var buckets = new Array(bucketCount);
    for (i = 0; i < buckets.length; i++) {
        buckets[i] = [];          // 初始化每个桶为空数组
    }

    // 利用映射函数将数据分配到各个桶中
    for (i = 0; i < arr.length; i++) {
        // 计算元素应该放入哪个桶
        var bucketIndex = Math.floor((arr[i] - minValue) / bucketSize);
        buckets[bucketIndex].push(arr[i]);  // 将元素加入对应的桶
    }

    // 清空原数组，准备接收排序后的元素
    arr.length = 0;
    
    // 对每个桶进行排序，并将元素依次放回原数组
    for (i = 0; i < buckets.length; i++) {
        insertionSort(buckets[i]);           // 对每个桶进行排序，这里使用了插入排序
        
        // 将排序后的桶内元素依次加入原数组
        for (var j = 0; j < buckets[i].length; j++) {
            arr.push(buckets[i][j]);         // 元素按顺序放回原数组
        }
    }

    return arr;  // 返回排序后的数组
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void bucketSort(int[] arr, int bucketSize) {
    if (arr.length == 0) {
        return;
    }
    
    // 找到最小值和最大值
    int minValue = arr[0];
    int maxValue = arr[0];
    for (int i = 1; i < arr.length; i++) {
        if (arr[i] < minValue) {
            minValue = arr[i];
        } else if (arr[i] > maxValue) {
            maxValue = arr[i];
        }
    }
    
    // 初始化桶
    int DEFAULT_BUCKET_SIZE = 10;
    bucketSize = bucketSize > 0 ? bucketSize : DEFAULT_BUCKET_SIZE;
    int bucketCount = (maxValue - minValue) / bucketSize + 1;
    List<List<Integer>> buckets = new ArrayList<>(bucketCount);
    for (int i = 0; i < bucketCount; i++) {
        buckets.add(new ArrayList<>());
    }
    
    // 将元素分配到桶中
    for (int i = 0; i < arr.length; i++) {
        int bucketIndex = (arr[i] - minValue) / bucketSize;
        buckets.get(bucketIndex).add(arr[i]);
    }
    
    // 对每个桶进行排序并合并到原数组
    int currentIndex = 0;
    for (int i = 0; i < buckets.size(); i++) {
        List<Integer> bucket = buckets.get(i);
        Collections.sort(bucket); // 也可以使用自定义的插入排序
        for (int value : bucket) {
            arr[currentIndex++] = value;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void insertionSort(std::vector<int>& arr) {
    for (int i = 1; i < arr.size(); i++) {
        int key = arr[i];
        int j = i - 1;
        
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        
        arr[j + 1] = key;
    }
}

void bucketSort(std::vector<int>& arr, int bucketSize = 10) {
    if (arr.empty()) return;
    
    // 找到最小值和最大值
    int minValue = arr[0];
    int maxValue = arr[0];
    for (int i = 1; i < arr.size(); i++) {
        if (arr[i] < minValue) {
            minValue = arr[i];
        } else if (arr[i] > maxValue) {
            maxValue = arr[i];
        }
    }
    
    // 初始化桶
    int bucketCount = (maxValue - minValue) / bucketSize + 1;
    std::vector<std::vector<int>> buckets(bucketCount);
    
    // 将元素分配到桶中
    for (int i = 0; i < arr.size(); i++) {
        int bucketIndex = (arr[i] - minValue) / bucketSize;
        buckets[bucketIndex].push_back(arr[i]);
    }
    
    // 对每个桶进行排序，并合并结果
    int index = 0;
    for (int i = 0; i < bucketCount; i++) {
        if (!buckets[i].empty()) {
            insertionSort(buckets[i]);
            for (int j = 0; j < buckets[i].size(); j++) {
                arr[index++] = buckets[i][j];
            }
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func insertionSort(arr []int) {
    for i := 1; i < len(arr); i++ {
        key := arr[i]
        j := i - 1
        
        for j >= 0 && arr[j] > key {
            arr[j+1] = arr[j]
            j--
        }
        
        arr[j+1] = key
    }
}

func bucketSort(arr []int, bucketSize int) []int {
    if len(arr) == 0 {
        return arr
    }
    
    // 找到最小值和最大值
    minValue, maxValue := arr[0], arr[0]
    for i := 1; i < len(arr); i++ {
        if arr[i] < minValue {
            minValue = arr[i]
        } else if arr[i] > maxValue {
            maxValue = arr[i]
        }
    }
    
    // 初始化桶
    defaultBucketSize := 10
    if bucketSize <= 0 {
        bucketSize = defaultBucketSize
    }
    
    bucketCount := (maxValue-minValue)/bucketSize + 1
    buckets := make([][]int, bucketCount)
    for i := 0; i < bucketCount; i++ {
        buckets[i] = make([]int, 0)
    }
    
    // 将元素分配到桶中
    for i := 0; i < len(arr); i++ {
        bucketIndex := (arr[i] - minValue) / bucketSize
        buckets[bucketIndex] = append(buckets[bucketIndex], arr[i])
    }
    
    // 对每个桶进行排序，并合并结果
    result := make([]int, 0, len(arr))
    for i := 0; i < len(buckets); i++ {
        insertionSort(buckets[i])
        result = append(result, buckets[i]...)
    }
    
    return result
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void insertion_sort(int arr[], int n) {
    int i, key, j;
    for (i = 1; i < n; i++) {
        key = arr[i];
        j = i - 1;
        
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        
        arr[j + 1] = key;
    }
}

void bucket_sort(int arr[], int n, int bucket_size) {
    if (n <= 0) return;
    
    // 找到最小值和最大值
    int min_value = arr[0];
    int max_value = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < min_value) {
            min_value = arr[i];
        } else if (arr[i] > max_value) {
            max_value = arr[i];
        }
    }
    
    // 初始化桶
    int DEFAULT_BUCKET_SIZE = 10;
    if (bucket_size <= 0) {
        bucket_size = DEFAULT_BUCKET_SIZE;
    }
    
    int bucket_count = (max_value - min_value) / bucket_size + 1;
    int** buckets = (int**)malloc(bucket_count * sizeof(int*));
    int* bucket_sizes = (int*)calloc(bucket_count, sizeof(int));
    
    // 为每个桶分配足够大的空间
    for (int i = 0; i < bucket_count; i++) {
        buckets[i] = (int*)malloc(n * sizeof(int)); // 最坏情况下，所有元素都在一个桶中
    }
    
    // 将元素分配到桶中
    for (int i = 0; i < n; i++) {
        int bucket_index = (arr[i] - min_value) / bucket_size;
        buckets[bucket_index][bucket_sizes[bucket_index]++] = arr[i];
    }
    
    // 对每个桶进行排序，并合并结果
    int index = 0;
    for (int i = 0; i < bucket_count; i++) {
        if (bucket_sizes[i] > 0) {
            insertion_sort(buckets[i], bucket_sizes[i]);
            for (int j = 0; j < bucket_sizes[i]; j++) {
                arr[index++] = buckets[i][j];
            }
        }
        free(buckets[i]);
    }
    
    free(buckets);
    free(bucket_sizes);
}
```

</details>

## 常见问题 (FAQ)

**Q: 桶排序 的时间和空间复杂度分别是多少？**

桶排序 的核心时间复杂度为 O(n + k)，空间复杂度为 O(n + k)。在最坏输入下时间可能达到 O(n²)。

**Q: 零基础怎么最快掌握 桶排序？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 桶排序？**

按值域把数据均匀装进若干个桶分别排序再拼接，数据均匀分布时接近 O(n)。 遇到 桶排序、Bucket Sort、bucketSort 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 桶排序 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
