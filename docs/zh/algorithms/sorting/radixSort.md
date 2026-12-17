# 基数排序 (Radix Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

基数排序（Radix Sort）是从低位到高位逐位稳定排序，适合固定长度整数、手机号或日期的 O(d(n + k)) 极速排序。时间复杂度为 O(d(n + k))，空间复杂度为 O(n + k)，属于稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(d(n + k))` | `O(n + k)` | `O(d(n + k))` |

## 一句话建立直觉

**基数排序** 属于「排序算法」核心板块。用最通俗的大白话来理解，从低位到高位逐位稳定排序，适合固定长度整数、手机号或日期的 O(d(n + k)) 极速排序。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **基数排序**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(d(n + k))` | 最好 O(d(n + k))，最坏 O(d(n + k)) |
| 空间复杂度 | `O(n + k)` | 辅助数组、哈希表或递归调用栈占用 |
| 稳定性 | 稳定 | 相等元素在排序后是否保持原有相对顺序 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「基数排序、Radix Sort、radixSort、按位排序」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **基数排序** 来打破性能瓶颈。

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

基数排序 的核心时间复杂度为 O(d(n + k))，空间复杂度为 O(n + k)。在极端最坏输入下时间复杂度可能退化到 O(d(n + k))，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 基数排序？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 基数排序？**

从低位到高位逐位稳定排序，适合固定长度整数、手机号或日期的 O(d(n + k)) 极速排序。在排序算法相关的刷题或工程研发中，当你遇到与 基数排序、Radix Sort、radixSort 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，基数排序 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 基数排序 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 基数排序 在真实后端或前端软件工程中有哪些应用？**

作为排序算法中的基础构建模块，基数排序 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 基数排序 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「排序算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
