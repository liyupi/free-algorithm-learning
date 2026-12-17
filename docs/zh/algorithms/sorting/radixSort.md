# 基数排序 (Radix Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

基数排序（Radix Sort），从低位到高位逐位稳定排序，适合固定长度整数、手机号或日期的 O(d(n + k)) 极速排序。它的典型时间复杂度为 O(d(n + k))，空间复杂度为 O(n + k)，属于稳定算法，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(d(n + k))` | `O(n + k)` | `O(d(n + k))` |

## 按位数整理工单

鱼皮在整理「老鱼简历」后台的 5 个工单编号 `[170, 45, 75, 90, 2]`，想按编号从小到大归档。

如果直接上计数排序，最大编号是 `170`（真实业务里可能是 8 位数的订单号或 11 位数的手机号），为了排几个数开出上亿格计数数组显然太离谱了。

那能不能换个思路，把每个整数拆成「个位、十位、百位」，每次只盯住**其中一位**（取值永远只有 `0` 到 `9` 这 10 种可能），一轮一轮把所有数字排整齐呢？

这就是基数排序的玩法。

## 为什么要从个位排

很多新手第一次听基数排序都会犯嘀咕，咱们人眼比大小不是先看百位再看十位吗，为啥代码要反着从**最低位（个位）排到最高位**？

玄机藏在「稳定性」三个字里。

想象一下，第 1 轮我们先按个位做一次**稳定的计数排序**，此时所有数字已经按个位排好顺序。接着第 2 轮按十位再做一次稳定排序，因为排序是稳定的，如果两个数的十位一模一样，它们就会原封不动保持上一轮按个位排好的先后次序！

等到最高位排完，高位大的肯定排后面，高位相同的看次高位，次高位相同的看低位，整个数组自然就彻底有序了！

**每一轮只靠 10 个小格子就能搞定，压根不需要做元素两两大小比较。**

## 一步步手算演示

把 `[170, 45, 75, 90, 2]` 心里补齐成 3 位数 `170, 045, 075, 090, 002`，从低位到高位走 3 轮。

| 轮次 | 按哪一位分组 | 非空桶内的数字（保持原顺序） | 收集回数组的结果 |
| --- | --- | --- | --- |
| 第 1 轮 | 个位 | 桶 0 `[170, 90]`、桶 2 `[2]`、桶 5 `[45, 75]` | `[170, 90, 2, 45, 75]` |
| 第 2 轮 | 十位 | 桶 0 `[2]`、桶 4 `[45]`、桶 7 `[170, 75]`、桶 9 `[90]` | `[2, 45, 170, 75, 90]` |
| 第 3 轮 | 百位 | 桶 0 `[2, 45, 75, 90]`、桶 1 `[170]` | `[2, 45, 75, 90, 170]` |

盯着第 2 轮里的十位桶 7 仔细看，`170` 和 `75` 十位都是 `7`，但因为第 1 轮早就把个位 `0` 排在了个位 `5` 前面，所以第 2 轮稳定放进桶 7 时，`170` 自动稳稳排在 `75` 前头！

设最大数字有 $d$ 位，进制基数是 $k$（十进制 $k = 10$），每轮计数排序耗时 $O(n + k)$，总时间复杂度就是 $O(d(n + k))$，空间复杂度 $O(n + k)$，整体属于稳定排序。

## 什么时候该用它

只要待排数据是**位数固定且不长的非负整数或等长字符串**，比如海量手机号、身份证号、日期字符串（`20261217`）、IP 地址或者固定长度订单号，基数排序的速度甚至能把快速排序甩在身后。

## 写代码容易踩的坑

第一条铁律，**每一轮按位排序必须使用稳定排序**（通常是倒序回填的计数排序）。如果你图省事换成了不稳定排序，前面低位辛辛苦苦排好的次序当场就会被打散，最终结果全错。

第二个常见坑点是**负数处理**。直接对负数做取模 `num % 10` 会拿到负余数，数组下标立马越界。遇到含负数的输入，要么先拆成正负两组分别排完再反转拼接，要么给所有数统一加上一个偏移量转成非负数，排完再减回来。

第三，如果数据里混着位数极长、长度参差不齐的字符串或超大高精度整数，$d$ 会变得非常大，这时候老老实实用快排或归并排序反而更省心。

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
