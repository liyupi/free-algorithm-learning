# 插入排序 (Insertion Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

插入排序（Insertion Sort），像手里整理扑克牌一样，把新牌插进左侧有序区间；对小数组和几乎有序的数据快得惊人。它的典型时间复杂度为 O(n²)，空间复杂度为 O(1)，属于稳定算法，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n²)` | `O(1)` | `O(n²)` |

## 像打扑克一样理牌

周末鱼皮和朋友打扑克牌，右手每摸起一张新牌，都会往左手里插。

左手里原本握着的牌早就按点数从小到大排整齐了，所以摸到新牌时，鱼皮会从左手最右边往左挨个看，遇到比新牌大的就顺手往右挪一格腾出空位，一旦遇到比新牌小或者一样大的牌，立刻停手把新牌插在它后面。

插入排序的代码逻辑，跟咱们摸牌理牌的手感完全一模一样。

## 为什么工程偏爱它

冒泡、选择、插入这哥仨平均时间复杂度都是 $O(n^2)$，空间复杂度也都是 $O(1)$，但真实工程界偏偏最宠爱插入排序，原因非常实在。

如果数组本身已经「基本有序」，选择排序还是会傻傻把后面全遍历一遍，而插入排序每次拿新牌往左一看，发现前面那张本来就比自己小，直接停手，根本不用挪动。遇到完全有序的数组，它只要走 1 趟 $O(n)$ 就能搞定！

而且在写代码时，我们不需要像冒泡那样反复两两交换（每次交换要做 3 次赋值），只要先把新牌 `key` 拎出来，比它大的元素直接往右平移 1 格（每次只做 1 次赋值），最后把 `key` 放回空位，速度常数小得多。

## 一步步手算演示

拿数组 `[5, 2, 4, 6, 1]` 模拟理牌过程，默认第 1 张 `[5]` 已经是有序手牌。

| 步骤 | 新摸的牌 `key` | 左侧有序区对比与右移 | 插入后的完整数组 |
| --- | --- | --- | --- |
| 第 1 步 | `2`（下标 `1`） | `5 > 2` 右移，腾出下标 `0` 放入 `2` | `[2, 5, 4, 6, 1]` |
| 第 2 步 | `4`（下标 `2`） | `5 > 4` 右移，`2 <= 4` 停手，放入下标 `1` | `[2, 4, 5, 6, 1]` |
| 第 3 步 | `6`（下标 `3`） | `5 <= 6` 直接停手，原位不动 | `[2, 4, 5, 6, 1]` |
| 第 4 步 | `1`（下标 `4`） | `6, 5, 4, 2` 依次右移，放入下标 `0` | `[1, 2, 4, 5, 6]` |

看第 3 步摸到 `6` 时，只比较了 1 次就直接结束。因为碰到相等元素就停手不会往前跨，插入排序天然是**稳定排序**。

## 什么时候该用它

**别小看这个 $O(n^2)$ 排序，Python 和 Java 底层自带的 TimSort，以及 C++ 标准库的 `std::sort`，在小区间收尾时全都在偷偷调用插入排序！**

原因很简单，当元素数量很少（比如小于 16 到 32 个）或者数据几乎已经排好序时，快速排序和归并排序的递归开销反而显得笨重，插入排序因为代码极短、连续内存访问缓存命中率极高，实际跑起来比高级排序还要快。

另外，如果数据像流水线一样一条条动态进来、随时要保持有序，插入排序也特别顺手。

## 写代码容易踩的坑

第一个新手高频坑，是忘了先把 `key = arr[i]` 单独存到临时变量里。内层循环一旦开始 `arr[j + 1] = arr[j]` 右移，原来的 `arr[i]` 立马就会被覆盖丢失。

第二个坑是内层 `while` 条件写成了 `arr[j] >= key`，这样遇到相等的牌还会继续往左挤，把原本的稳定性破坏掉，一定要写成严格大于 `arr[j] > key`。

第三个细节是记得先检查 `j >= 0` 再读 `arr[j]`，防止 `j` 减成 `-1` 之后在部分语言里触发数组越界。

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

插入排序 的核心时间复杂度为 O(n²)，空间复杂度为 O(1)。在极端最坏输入下时间复杂度可能退化到 O(n²)，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 插入排序？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 插入排序？**

像手里整理扑克牌一样，把新牌插进左侧有序区间；对小数组和几乎有序的数据快得惊人。在排序算法相关的刷题或工程研发中，当你遇到与 插入排序、Insertion Sort、insertionSort 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，插入排序 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 插入排序 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 插入排序 在真实后端或前端软件工程中有哪些应用？**

作为排序算法中的基础构建模块，插入排序 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 插入排序 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「排序算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
