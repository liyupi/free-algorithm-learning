# 计数排序 (Counting Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

计数排序（Counting Sort），不靠元素比较，直接统计每个整数出现次数并还原，值域较小时可达 O(n + k) 线性速度。它的典型时间复杂度为 O(n + k)，空间复杂度为 O(n + k)，属于稳定算法，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n + k)` | `O(n + k)` | `O(n + k)` |

## 批改 5 分制小测

鱼皮刚给「编程导航」的新手训练营出了一套 5 分制随堂小测，收上来的 6 份分数是 `[4, 2, 2, 5, 0, 2]`。

如果要给这几份试卷按分数从低到高排个队，你会拿两份卷子互相比较谁高谁低吗？根本用不着！

你直接在桌上划出 6 个小格子，分别贴上标签 `0, 1, 2, 3, 4, 5`，把试卷按分数扔进对应格子统计出每个分数各有几份，最后从 `0` 号格到 `5` 号格依次倒出来，顺序就天然排好了！

## 怎么打破速度上限

计算机理论早就证明过，任何只靠「两两比较大小」来排序的算法，最坏时间复杂度都不可能快过 $O(n \log n)$。

计数排序直接跳出了这个框框，它压根不做元素之间的大小比较，而是把整数值直接映射成计数数组的下标。如果数据量是 $n$，数值跨度是 $k$（即 `max - min + 1`），总耗时只要 $O(n + k)$，在值域紧凑时快得像坐火箭！

## 手算一遍稳定写法

单纯统计次数再平铺输出虽然简单，但如果每个分数还绑定着学生姓名，就需要保证同分学生的原始顺序不变（稳定排序）。我们拿 `[4, 2, 2, 5, 0, 2]` 走一遍教科书级稳定写法。

第一步统计频次，得到 `count` 数组（下标 `0` 到 `5`）为 `[1, 0, 3, 0, 1, 1]`。

第二步对 `count` 做前缀累加，算出「小于等于当前分数的试卷总共有多少份」，`count` 变成 `[1, 1, 4, 4, 5, 6]`。这意味着 `0` 分排在第 1 位，`2` 分占领第 2 到第 4 位，`4` 分在第 5 位，`5` 分在第 6 位。

第三步从原数组**从右往左倒序遍历**，按 `count[val] - 1` 把元素放进结果数组 `output`，每放一个就把 `count[val]` 减 1。

| 倒序读到的元素 | 当前 `count[val]` | 写入 `output` 下标 | 更新后的 `output` |
| --- | --- | --- | --- |
| `2`（下标 `5`） | `4` 减为 `3` | `3` | `[_, _, _, 2, _, _]` |
| `0`（下标 `4`） | `1` 减为 `0` | `0` | `[0, _, _, 2, _, _]` |
| `5`（下标 `3`） | `6` 减为 `5` | `5` | `[0, _, _, 2, _, 5]` |
| `2`（下标 `2`） | `3` 减为 `2` | `2` | `[0, _, 2, 2, _, 5]` |
| `2`（下标 `1`） | `2` 减为 `1` | `1` | `[0, 2, 2, 2, _, 5]` |
| `4`（下标 `0`） | `5` 减为 `4` | `4` | `[0, 2, 2, 2, 4, 5]` |

你看，原来排在最右侧的那个 `2` 被放到了 3 个 `2` 里的最右侧，原本的先后次序纹丝不动！时间和空间复杂度都是 $O(n + k)$。

## 什么时候该用它

只要待排数据是**整数**，而且**最大值和最小值的跨度很小**，比如全国高考分数排序（0 到 750 分）、用户年龄排序（0 到 150 岁）、颜色编号归类，计数排序都是绝对的王者，也是后面基数排序不可或缺的底层零件。

## 写代码容易踩的坑

第一个致命坑是**值域跨度过大**。如果数组是 `[1, 2, 100000000]`，只有 3 个数但跨度高达 1 亿，硬用计数排序会瞬间开出 1 亿个格子把内存直接炸穿！

第二个坑是遇到负数或者整体偏大的区间（比如年份 `2020` 到 `2026`），不能直接拿原值当下标，必须统一减去最小值偏移量 `val - minVal` 再存入 `count`。

第三个细节是写稳定版本时，最后回填必须**倒序遍历原数组**；一旦写成正序，相等元素的相对顺序就会彻底反过来。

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

计数排序 的核心时间复杂度为 O(n + k)，空间复杂度为 O(n + k)。在极端最坏输入下时间复杂度可能退化到 O(n + k)，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 计数排序？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 计数排序？**

不靠元素比较，直接统计每个整数出现次数并还原，值域较小时可达 O(n + k) 线性速度。在排序算法相关的刷题或工程研发中，当你遇到与 计数排序、Counting Sort、countingSort 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，计数排序 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 计数排序 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 计数排序 在真实后端或前端软件工程中有哪些应用？**

作为排序算法中的基础构建模块，计数排序 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 计数排序 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「排序算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
