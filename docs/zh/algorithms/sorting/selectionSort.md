# 选择排序 (Selection Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/selectionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

选择排序（Selection Sort），每轮从剩余未排序区间挑出最小值放到最前面，交换次数极少但不稳定。它的典型时间复杂度为 O(n²)，空间复杂度为 O(1)，属于不稳定算法，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n²)` | `O(1)` | `O(n²)` |

## 怎么少搬大文件

鱼皮在整理电脑里 5 个体积很大的录屏素材，大小分别是 `[6, 2, 5, 1, 4]` GB，想按从小到大归档到 5 个固定目录里。

如果照搬冒泡排序，比较一次就搬动一次大文件，硬盘读写得冒烟。鱼皮换了个更省事的招式，先用眼睛把 5 个文件全部看一遍，记住最小的那个是 `1` GB，然后**只搬动 1 次**，直接把它和第 1 个位置的 `6` GB 互换。

这正是选择排序的精髓，多看少动，每轮选出最小值再一锤定音。

## 它和冒泡排序差在哪

冒泡排序边遍历边交换，最坏情况下光交换次数就达到 $O(n^2)$。

选择排序则把「找最小值」和「交换」彻底拆开了。每一轮我们只用一个变量 `minIdx` 记下当前见过的最小值下标，整轮遍历完剩下所有未排序元素后，最多只做 1 次交换，把最小值稳稳送到未排序区间的最前面。

整个排序跑下来，交换次数严格不超过 $n - 1$ 次，空间复杂度也只要 $O(1)$。

不过也因为每轮都必须把剩下的所有元素看完才能确认谁最小，就算数组本来就已经排好序，它也没办法提前停手，所以最好、平均、最坏时间复杂度全都是 $O(n^2)$。

## 一步步手算演示

拿 `[6, 2, 5, 1, 4]` 跟着演练一遍，看看它到底换了几次。

| 轮次 | 待查找区间 | 找到的最小值与下标 | 本轮交换动作 | 轮末数组状态 |
| --- | --- | --- | --- | --- |
| 第 1 轮 | `[0..4]` | `1`（下标 `3`） | 交换下标 `0` 与 `3` | `[1, 2, 5, 6, 4]` |
| 第 2 轮 | `[1..4]` | `2`（下标 `1`） | 已在原位不用换 | `[1, 2, 5, 6, 4]` |
| 第 3 轮 | `[2..4]` | `4`（下标 `4`） | 交换下标 `2` 与 `4` | `[1, 2, 4, 6, 5]` |
| 第 4 轮 | `[3..4]` | `5`（下标 `4`） | 交换下标 `3` 与 `4` | `[1, 2, 4, 5, 6]` |

你看，5 个元素排序完成，全程只动手交换了 3 次！

## 为什么它不稳定

很多零基础同学容易猜错选择排序的稳定性，其实拿 3 个数就能一眼看破。

假设数组是 `[5a, 5b, 1]`，这里 `5a` 和 `5b` 数值一样，原本 `5a` 排在 `5b` 前面。第 1 轮选出最小值 `1`，需要和下标 `0` 的 `5a` 直接跨距离交换，换完数组变成 `[1, 5b, 5a]`。

**远距离交换直接把 `5a` 甩到了 `5b` 后面，相等元素的原始相对顺序被破坏了，所以选择排序是不稳定排序。**

## 什么时候该用它

如果数据量非常小，同时每一次「写入或交换」的硬件代价远高于「读取比较」（比如某些受限的闪存写入场景），选择排序因为写入次数极少，会比冒泡排序划算得多。日常大规模排序依然交给 $O(n \log n)$ 算法。

## 写代码容易踩的坑

第一个易错点是内层循环开始前忘记重置 `minIdx = i`，如果把它初始化成 `0`，后面几轮就会把已经排好的元素又翻出来比。

第二个误区是想给选择排序加「提前退出开关」。记住，就算某一轮没发生交换，也只代表当前位刚好是最小的，后面的元素依然可能是乱序的（比如刚才手算的第 2 轮），绝对不能提前跳出。

第三个坑是业务需要保留相同键值原有顺序时（比如订单先按时间排好再按金额排），误选了选择排序会导致顺序错乱。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def selection_sort(arr):
    n = len(arr)
    
    for i in range(n - 1):
        # 找出未排序部分中的最小值
        min_index = i
        
        for j in range(i + 1, n):
            # 比较找到最小的元素
            if arr[j] < arr[min_index]:
                min_index = j
        
        # 如果找到了更小的元素，交换它们
        if min_index != i:
            arr[i], arr[min_index] = arr[min_index], arr[i]
    
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function selectionSort(arr) {
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    // 找出未排序部分中的最小值
    let minIndex = i;
    
    for (let j = i + 1; j < n; j++) {
      // 比较找到最小的元素
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    
    // 如果找到了更小的元素，交换它们
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Selection Sort
function selectionSort(arr) {
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    // 找出未排序部分中的最小值
    let minIndex = i;
    
    for (let j = i + 1; j < n; j++) {
      // 比较找到最小的元素
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    
    // 如果找到了更小的元素，交换它们
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void selectionSort(int[] arr) {
    int n = arr.length;
    
    for (int i = 0; i < n - 1; i++) {
        // 找出未排序部分中的最小值
        int minIndex = i;
        
        for (int j = i + 1; j < n; j++) {
            // 比较找到最小的元素
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }
        
        // 如果找到了更小的元素，交换它们
        if (minIndex != i) {
            int temp = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = temp;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void selectionSort(std::vector<int>& arr) {
    int n = arr.size();
    
    for (int i = 0; i < n-1; i++) {
        // 找出未排序部分的最小值索引
        int min_idx = i;
        for (int j = i+1; j < n; j++) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }
        
        // 将找到的最小值与未排序数组的第一个元素交换
        if (min_idx != i) {
            std::swap(arr[i], arr[min_idx]);
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func selectionSort(arr []int) []int {
    n := len(arr)
    
    for i := 0; i < n-1; i++ {
        // 找出未排序部分的最小值索引
        minIndex := i
        for j := i+1; j < n; j++ {
            if arr[j] < arr[minIndex] {
                minIndex = j
            }
        }
        
        // 将找到的最小值与未排序数组的第一个元素交换
        arr[i], arr[minIndex] = arr[minIndex], arr[i]
    }
    
    return arr
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void selectionSort(int arr[], int n) {
    int i, j, min_idx, temp;
    
    for (i = 0; i < n-1; i++) {
        // 找出未排序部分的最小值索引
        min_idx = i;
        for (j = i+1; j < n; j++) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }
        
        // 将找到的最小值与未排序数组的第一个元素交换
        if (min_idx != i) {
            temp = arr[i];
            arr[i] = arr[min_idx];
            arr[min_idx] = temp;
        }
    }
}
```

</details>

## 常见问题 (FAQ)

**Q: 选择排序 的时间和空间复杂度分别是多少？**

选择排序 的核心时间复杂度为 O(n²)，空间复杂度为 O(1)。在极端最坏输入下时间复杂度可能退化到 O(n²)，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 选择排序？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 选择排序？**

每轮从剩余未排序区间挑出最小值放到最前面，交换次数极少但不稳定。在排序算法相关的刷题或工程研发中，当你遇到与 选择排序、Selection Sort、selectionSort 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，选择排序 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 选择排序 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 选择排序 在真实后端或前端软件工程中有哪些应用？**

作为排序算法中的基础构建模块，选择排序 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 选择排序 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「排序算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
