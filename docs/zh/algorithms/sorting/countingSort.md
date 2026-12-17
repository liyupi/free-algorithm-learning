# 计数排序 (Counting Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

计数排序（Counting Sort）是不靠元素比较，直接统计每个整数出现次数并还原，值域较小时可达 O(n + k) 线性速度。时间复杂度为 O(n + k)，空间复杂度为 O(n + k)，属于稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n + k)` | `O(n + k)` | `O(n + k)` |

## 一句话建立直觉

**计数排序** 属于「排序算法」核心板块。用最通俗的大白话来理解，不靠元素比较，直接统计每个整数出现次数并还原，值域较小时可达 O(n + k) 线性速度。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **计数排序**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n + k)` | 最好 O(n + k)，最坏 O(n + k) |
| 空间复杂度 | `O(n + k)` | 辅助数组、哈希表或递归调用栈占用 |
| 稳定性 | 稳定 | 相等元素在排序后是否保持原有相对顺序 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「计数排序、Counting Sort、countingSort、非比较排序」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **计数排序** 来打破性能瓶颈。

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
