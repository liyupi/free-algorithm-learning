# 桶排序 (Bucket Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

桶排序（Bucket Sort），按值域把数据均匀装进若干个桶分别排序再拼接，数据均匀分布时接近 O(n)。它的典型时间复杂度为 O(n + k)，空间复杂度为 O(n + k)，属于稳定算法，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n + k)` | `O(n + k)` | `O(n²)` |

## 小数评分怎么排

鱼皮给网站的新功能做了个满意度调研，收回来 6 份带小数点的评分 `[0.78, 0.17, 0.39, 0.26, 0.72, 0.94]`，全部分布在 `0` 到 `1` 之间。

刚才学的计数排序碰到小数直接歇菜，因为数组下标只能是整数。可这难不倒我们，既然不能按具体数字建格子，那就把 `[0, 1)` 均匀分成 5 个区间「桶」，先把分数按区间丢进对应的桶里，每个桶里就剩一两个数，排完之后按桶号依次拼起来！

## 分桶怎么跑出高速度

桶排序的逻辑其实像极了快递站的区域分拣。

先按数值范围准备 `k` 个有序排开的桶，保证前面桶里的所有数一定小于后面桶里的所有数。接着遍历一遍原数组，用公式把每个元素映射到对应编号的桶里。

如果原始数据分布得比较均匀，每个桶里大概只落进去寥寥几个元素，直接对每个桶单独调用插入排序快得飞起，最后把各个桶按顺序拼回原数组就大功告成。

均匀分布时，整体平均时间复杂度可以做到 $O(n + k)$，空间复杂度 $O(n + k)$。只要桶内部用的排序算法是稳定的（比如插入排序），整个桶排序也是**稳定排序**。

## 一步步手算演示

拿刚才的 6 个评分 `[0.78, 0.17, 0.39, 0.26, 0.72, 0.94]`，划出 5 个桶，桶号公式用 `Math.floor(val * 5)`（对应区间 `[0, 0.2)`、`[0.2, 0.4)` 直到 `[0.8, 1.0)`）。

| 桶编号与数值区间 | 分发进桶的元素 | 桶内排好序的结果 |
| --- | --- | --- |
| 桶 0 `[0.0, 0.2)` | `[0.17]` | `[0.17]` |
| 桶 1 `[0.2, 0.4)` | `[0.39, 0.26]` | `[0.26, 0.39]` |
| 桶 2 `[0.4, 0.6)` | `[]` | `[]` |
| 桶 3 `[0.6, 0.8)` | `[0.78, 0.72]` | `[0.72, 0.78]` |
| 桶 4 `[0.8, 1.0)` | `[0.94]` | `[0.94]` |

从桶 0 到桶 4 依次倒出来拼接，直接得到最终有序数组 `[0.17, 0.26, 0.39, 0.72, 0.78, 0.94]`！

## 什么时候该用它

桶排序有两个特别出彩的用武之地。第一是处理**均匀分布的浮点数**，比如概率值、规范化后的得分；第二是**海量数据的外部排序**，比如硬盘里有 100GB 订单金额数据、内存只装得下 1GB，可以先按金额区间拆成 100 个小文件（桶），再分别读进内存排好拼起来。

在刷题里，像「前 K 个高频元素」也可以按出现频率建桶，把 $O(n \log n)$ 降到 $O(n)$。

## 写代码容易踩的坑

**第一个大坑是数据扎堆导致的退化。**如果数据分布极度不均匀（比如 99% 的数字都挤在 `0.01` 到 `0.02` 之间），那所有元素都会灌进同一个桶，桶内插排直接退化成 $O(n^2)$，所以用之前一定要确认数据分布特征。

第二个常见 Bug 在映射通用区间 `[minVal, maxVal]` 时，最大值套公式 `Math.floor((val - minVal) / (maxVal - minVal) * bucketCount)` 刚好会算出 `bucketCount`，直接下标越界！记得用 `Math.min(idx, bucketCount - 1)` 兜一下底。

第三个细节是当数组里所有元素完全相等时，`maxVal - minVal` 等于 `0`，做除法会直接报错，动手分桶前先加一句 `if (maxVal === minVal) return arr` 最稳妥。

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

桶排序 的核心时间复杂度为 O(n + k)，空间复杂度为 O(n + k)。在极端最坏输入下时间复杂度可能退化到 O(n²)，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 桶排序？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 桶排序？**

按值域把数据均匀装进若干个桶分别排序再拼接，数据均匀分布时接近 O(n)。在排序算法相关的刷题或工程研发中，当你遇到与 桶排序、Bucket Sort、bucketSort 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，桶排序 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 桶排序 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 桶排序 在真实后端或前端软件工程中有哪些应用？**

作为排序算法中的基础构建模块，桶排序 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 桶排序 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「排序算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
