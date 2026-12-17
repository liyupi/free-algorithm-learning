# Bucket Sort (桶排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bucket Sort — Distribute values into ranged buckets, sort each bucket, and concatenate for near-O(n) average speed. It runs in O(n + k) time and O(n + k) space and is stable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(n + k)` | `O(n + k)` | `O(n²)` |

## Sorting Decimals That Counting Sort Cannot Touch

Suppose Yupi collects 6 product satisfaction ratings between `0` and `1`, namely `[0.78, 0.17, 0.39, 0.26, 0.72, 0.94]`.

Counting Sort breaks down here because decimals cannot index an array directly. Bucket Sort solves that by splitting `[0, 1)` into evenly spaced range buckets, dropping each value into its matching bucket, sorting each small bucket individually, and concatenating the buckets in order.

## Why Uniform Data Runs Near Linear Time

When inputs are spread fairly evenly across their range, each bucket ends up holding only a handful of numbers. Sorting tiny buckets with Insertion Sort takes nearly constant work per bucket, giving $O(n + k)$ average time and $O(n + k)$ space. If the per-bucket sorter is stable, the full Bucket Sort stays stable too.

## Step-by-Step Hand Trace

Divide `[0.78, 0.17, 0.39, 0.26, 0.72, 0.94]` across 5 buckets using `bucketIndex = floor(val * 5)`.

| Bucket & Range | Items Dropped In | Sorted Bucket |
| --- | --- | --- |
| Bucket 0 `[0.0, 0.2)` | `[0.17]` | `[0.17]` |
| Bucket 1 `[0.2, 0.4)` | `[0.39, 0.26]` | `[0.26, 0.39]` |
| Bucket 2 `[0.4, 0.6)` | `[]` | `[]` |
| Bucket 3 `[0.6, 0.8)` | `[0.78, 0.72]` | `[0.72, 0.78]` |
| Bucket 4 `[0.8, 1.0)` | `[0.94]` | `[0.94]` |

Reading buckets `0` through `4` yields `[0.17, 0.26, 0.39, 0.72, 0.78, 0.94]`.

## When to Use It and Common Pitfalls

Bucket Sort excels on uniformly distributed floating-point values, frequency-bucket problems like Top K Frequent Elements, and external sorting where huge files on disk are partitioned into smaller range chunks.

Keep three hazards in mind. **Heavily skewed data piles into one bucket and degrades runtime to $O(n^2)$.** For general ranges `[min, max]`, clamp the computed index with `min(idx, bucketCount - 1)` so the maximum element never overflows. And exit early when `max == min` to prevent division by zero.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Bucket Sort?**

Bucket Sort operates in O(n + k) time and O(n + k) space. Worst-case time can reach O(n²), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Bucket Sort?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Bucket Sort over alternatives?**

Distribute values into ranged buckets, sort each bucket, and concatenate for near-O(n) average speed. Inside Sorting Algorithms workflows, reach for Bucket Sort whenever you see 桶排序, Bucket Sort, bucketSort requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Bucket Sort?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Bucket Sort actually used in real-world software engineering?**

As a core building block of Sorting Algorithms, Bucket Sort powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Bucket Sort?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Sorting Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
