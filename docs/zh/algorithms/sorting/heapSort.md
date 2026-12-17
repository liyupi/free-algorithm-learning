# 堆排序 (Heap Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

堆排序（Heap Sort），把数组原地建成大根堆，每次把堆顶最大值换到末尾并下沉调整，最坏也是 O(n log n) 且 O(1) 空间。它的典型时间复杂度为 O(n log n)，空间复杂度为 O(1)，属于不稳定算法，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n log n)` | `O(1)` | `O(n log n)` |

## 先看一个工程难题

假设鱼皮正在写一个内存非常紧张的嵌入式程序，需要把传感器采集的一批数据 `[4, 10, 3, 5, 1]` 从小到大排好。

归并排序虽然稳，但它需要额外开辟一块同样大小的辅助数组（$O(n)$ 空间），内存直接告急；快速排序省空间，可万一撞上极端数据最坏会退化成 $O(n^2)$。

有没有一种排序，**既能严格锁死最坏情况也是 $O(n \log n)$，又只需要 $O(1)$ 额外空间呢？**

堆排序就是奔着这两个硬指标来的。

## 把数组想象成一棵树

之前学选择排序时，每一轮都要傻傻地遍历完所有未排序元素，才能挑出最大或最小的那个，把之前比过的大小关系全都扔了。

堆排序把数组原地想象成一棵「完全二叉树」，根本不用真去建指针节点，光靠下标公式就能找到亲戚关系。下标 `i` 的左孩子在 `2i + 1`，右孩子在 `2i + 2`，父节点在 `Math.floor((i - 1) / 2)`。

我们要求每个父节点都必须大于等于它的两个孩子，这就叫**大根堆**。一旦建成大根堆，整个数组的最大值就会自动稳稳坐在最顶端的 `arr[0]` 位置！

整个堆排序只分两步走。第一步是原地建堆，从最后一个非叶子节点 `Math.floor(n / 2) - 1` 倒着往前做「下沉调整（Heapify）」，只要 $O(n)$ 就能把乱序数组变成大根堆。第二步是循环摘顶，每次把堆顶最大值 `arr[0]` 换到当前末尾，把有效堆长度减 1，再对新换上来的堆顶做一次 $O(\log n)$ 下沉恢复规矩，重复 `n - 1` 次就全部排完了！

## 一步步手算演示

我们拿 `[4, 10, 3, 5, 1]`（`n = 5`）完整演练两阶段，看看堆区和末尾已排区是怎么一步步交接的。

| 阶段与动作 | 下沉调整过程 | 调整后的数组状态 |
| --- | --- | --- |
| 建堆 `i = 1` | `10` 大于孩子 `5, 1`，无需移动 | `[4, 10, 3, 5, 1]` |
| 建堆 `i = 0` | `4` 先和 `10` 换，再和孩子 `5` 换 | `[10, 5, 3, 4, 1]` |
| 第 1 次摘顶 | 换 `10` 和末尾 `1`，对前 4 个下沉 `1` | 堆 `[5, 4, 3, 1]` 已排 `[10]` |
| 第 2 次摘顶 | 换 `5` 和 `1`，对前 3 个下沉 `1` | 堆 `[4, 1, 3]` 已排 `[5, 10]` |
| 第 3 次摘顶 | 换 `4` 和 `3`，对前 2 个下沉 `3`（不动） | 堆 `[3, 1]` 已排 `[4, 5, 10]` |
| 第 4 次摘顶 | 换 `3` 和 `1`，排序结束 | `[1, 3, 4, 5, 10]` |

建堆耗时 $O(n)$，后面 `n - 1` 次摘顶加下沉总耗时 $O(n \log n)$。不管输入数据有多刁钻，最好、平均、最坏时间复杂度全都是 $O(n \log n)$，原地空间 $O(1)$，属于不稳定排序。

## 为什么常给快排兜底

既然最坏也是 $O(n \log n)$ 还只占 $O(1)$ 空间，为什么主流语言默认排序还是偏爱快排呢？

秘密在 CPU 缓存上。快排分区时指针沿着连续内存顺序走，缓存命中率极高；而堆排序下沉时下标按 `2i + 1` 大跳着访问内存，缓存频频未命中，实际跑起来通常比快排慢上一截。

不过它特别擅长当安全垫！比如 C++ 标准库的 Introsort，平时先跑快排追求极致速度，一旦发现递归深度太深有退化苗头，立马切换成堆排序兜底，稳得一批。

## 写代码容易踩的坑

第一，**升序排序要建大根堆，降序排序才建小根堆**。很多同学第一反应觉得升序要建小根堆，结果每次把最小数换到数组末尾，排出来反而是降序的。

第二，每次把堆顶换到末尾后，调用下沉函数务必传入缩小后的有效堆长度 `heapSize`，否则下沉时又会把末尾已经排好的最大值捞回来。

第三，记住 0 起始数组的左孩子是 `2i + 1`，别和教科书里 1 起始下标的 `2i` 写串了。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def heap_sort(arr):
    n = len(arr)
    
    # 构建最大堆
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    
    # 一个个从堆顶取出元素
    for i in range(n - 1, 0, -1):
        # 将当前堆顶（最大值）与末尾元素交换
        arr[0], arr[i] = arr[i], arr[0]
        
        # 对剩余元素重新堆化
        heapify(arr, i, 0)
    
    return arr

def heapify(arr, n, i):
    largest = i      # 初始化最大值为根节点
    left = 2 * i + 1    # 左子节点
    right = 2 * i + 2   # 右子节点
    
    # 如果左子节点大于根节点
    if left < n and arr[left] > arr[largest]:
        largest = left
    
    # 如果右子节点大于根节点
    if right < n and arr[right] > arr[largest]:
        largest = right
    
    # 如果最大值不是根节点
    if largest != i:
        # 交换根节点和最大值
        arr[i], arr[largest] = arr[largest], arr[i]
        
        # 递归地堆化受影响的子树
        heapify(arr, n, largest)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function heapSort(arr) {
  const n = arr.length;
  
  // 构建最大堆
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }
  
  // 一个个从堆顶取出元素
  for (let i = n - 1; i > 0; i--) {
    // 将当前堆顶（最大值）与末尾元素交换
    [arr[0], arr[i]] = [arr[i], arr[0]];
    
    // 对剩余元素重新堆化
    heapify(arr, i, 0);
  }
  
  return arr;
}

function heapify(arr, n, i) {
  let largest = i;      // 初始化最大值为根节点
  const left = 2 * i + 1;  // 左子节点
  const right = 2 * i + 2; // 右子节点
  
  // 如果左子节点大于根节点
  if (left < n && arr[left] > arr[largest]) {
    largest = left;
  }
  
  // 如果右子节点大于根节点
  if (right < n && arr[right] > arr[largest]) {
    largest = right;
  }
  
  // 如果最大值不是根节点
  if (largest !== i) {
    // 交换根节点和最大值
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    
    // 递归地堆化受影响的子树
    heapify(arr, n, largest);
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Heap Sort
function heapSort(arr) {
  const n = arr.length;
  
  // 构建最大堆
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }
  
  // 一个个从堆顶取出元素
  for (let i = n - 1; i > 0; i--) {
    // 将当前堆顶（最大值）与末尾元素交换
    [arr[0], arr[i]] = [arr[i], arr[0]];
    
    // 对剩余元素重新堆化
    heapify(arr, i, 0);
  }
  
  return arr;
}

function heapify(arr, n, i) {
  let largest = i;      // 初始化最大值为根节点
  const left = 2 * i + 1;  // 左子节点
  const right = 2 * i + 2; // 右子节点
  
  // 如果左子节点大于根节点
  if (left < n && arr[left] > arr[largest]) {
    largest = left;
  }
  
  // 如果右子节点大于根节点
  if (right < n && arr[right] > arr[largest]) {
    largest = right;
  }
  
  // 如果最大值不是根节点
  if (largest !== i) {
    // 交换根节点和最大值
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    
    // 递归地堆化受影响的子树
    heapify(arr, n, largest);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void heapSort(int[] arr) {
    int n = arr.length;
    
    // 构建最大堆
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // 一个个从堆顶取出元素
    for (int i = n - 1; i > 0; i--) {
        // 将当前堆顶（最大值）与末尾元素交换
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;
        
        // 对剩余元素重新堆化
        heapify(arr, i, 0);
    }
}

private static void heapify(int[] arr, int n, int i) {
    int largest = i;      // 初始化最大值为根节点
    int left = 2 * i + 1;    // 左子节点
    int right = 2 * i + 2;   // 右子节点
    
    // 如果左子节点大于根节点
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    // 如果右子节点大于根节点
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    // 如果最大值不是根节点
    if (largest != i) {
        // 交换根节点和最大值
        int temp = arr[i];
        arr[i] = arr[largest];
        arr[largest] = temp;
        
        // 递归地堆化受影响的子树
        heapify(arr, n, largest);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void heapify(std::vector<int>& arr, int n, int i) {
    int largest = i;      // 初始化最大值为根节点
    int left = 2 * i + 1; // 左子节点
    int right = 2 * i + 2; // 右子节点
    
    // 如果左子节点大于根节点
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    // 如果右子节点大于当前最大值
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    // 如果最大值不是根节点
    if (largest != i) {
        // 交换根节点和最大值
        std::swap(arr[i], arr[largest]);
        
        // 递归调整被影响的子树
        heapify(arr, n, largest);
    }
}

void heapSort(std::vector<int>& arr) {
    int n = arr.size();
    
    // 构建最大堆
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // 逐个从堆顶取出元素
    for (int i = n - 1; i > 0; i--) {
        // 将当前堆顶（最大值）移到末尾
        std::swap(arr[0], arr[i]);
        
        // 对剩余元素重新构建最大堆
        heapify(arr, i, 0);
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func heapSort(arr []int) []int {
    n := len(arr)
    
    // 构建最大堆
    for i := n/2 - 1; i >= 0; i-- {
        heapify(arr, n, i)
    }
    
    // 逐个从堆顶取出元素
    for i := n - 1; i > 0; i-- {
        // 将当前堆顶（最大值）移到末尾
        arr[0], arr[i] = arr[i], arr[0]
        
        // 对剩余元素重新构建最大堆
        heapify(arr, i, 0)
    }
    
    return arr
}

func heapify(arr []int, n, i int) {
    largest := i      // 初始化最大值为根节点
    left := 2*i + 1   // 左子节点
    right := 2*i + 2  // 右子节点
    
    // 如果左子节点大于根节点
    if left < n && arr[left] > arr[largest] {
        largest = left
    }
    
    // 如果右子节点大于当前最大值
    if right < n && arr[right] > arr[largest] {
        largest = right
    }
    
    // 如果最大值不是根节点
    if largest != i {
        // 交换根节点和最大值
        arr[i], arr[largest] = arr[largest], arr[i]
        
        // 递归调整被影响的子树
        heapify(arr, n, largest)
    }
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void heapify(int arr[], int n, int i) {
    int largest = i;      // 初始化最大值为根节点
    int left = 2 * i + 1; // 左子节点
    int right = 2 * i + 2; // 右子节点
    
    // 如果左子节点大于根节点
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    // 如果右子节点大于当前最大值
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    // 如果最大值不是根节点
    if (largest != i) {
        // 交换根节点和最大值
        int swap = arr[i];
        arr[i] = arr[largest];
        arr[largest] = swap;
        
        // 递归调整被影响的子树
        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {
    // 构建最大堆
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // 逐个从堆顶取出元素
    for (int i = n - 1; i > 0; i--) {
        // 将当前堆顶（最大值）移到末尾
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;
        
        // 对剩余元素重新构建最大堆
        heapify(arr, i, 0);
    }
}
```

</details>

## 常见问题 (FAQ)

**Q: 堆排序 的时间和空间复杂度分别是多少？**

堆排序 的核心时间复杂度为 O(n log n)，空间复杂度为 O(1)。在极端最坏输入下时间复杂度可能退化到 O(n log n)，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 堆排序？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 堆排序？**

把数组原地建成大根堆，每次把堆顶最大值换到末尾并下沉调整，最坏也是 O(n log n) 且 O(1) 空间。在排序算法相关的刷题或工程研发中，当你遇到与 堆排序、Heap Sort、heapSort 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，堆排序 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 堆排序 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 堆排序 在真实后端或前端软件工程中有哪些应用？**

作为排序算法中的基础构建模块，堆排序 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 堆排序 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「排序算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
