# 桶排序 (Bucket Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

桶排序（Bucket Sort）是按值域把数据均匀装进若干个桶分别排序再拼接，数据均匀分布时接近 O(n)。时间复杂度为 O(n + k)，空间复杂度为 O(n + k)，属于稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n + k)` | `O(n + k)` | `O(n²)` |

## 一句话建立直觉

**桶排序** 属于「排序算法」核心板块。用最通俗的大白话来理解，按值域把数据均匀装进若干个桶分别排序再拼接，数据均匀分布时接近 O(n)。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **桶排序**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n + k)` | 最好 O(n + k)，最坏 O(n²) |
| 空间复杂度 | `O(n + k)` | 辅助数组、哈希表或递归调用栈占用 |
| 稳定性 | 稳定 | 相等元素在排序后是否保持原有相对顺序 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「桶排序、Bucket Sort、bucketSort、分桶排序」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **桶排序** 来打破性能瓶颈。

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
