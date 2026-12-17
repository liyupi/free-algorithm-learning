# 希尔排序 (Shell Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

希尔排序（Shell Sort），分组跳步执行插入排序并逐步缩小增量 gap，首次打破简单排序 O(n²) 魔咒的算法。它的典型时间复杂度为 O(n^1.3)，空间复杂度为 O(1)，属于不稳定算法，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n^1.3)` | `O(1)` | `O(n²)` |

## 先看一个痛点场景

刚夸完插入排序对「基本有序」的数据飞快，可鱼皮拿一份完全倒序的成绩榜单测试时，发现插入排序一下就蔫了。

比如最小的数字蹲在数组最末尾，而标准插入排序每次只能跟相邻的左邻居换位，一次往前挪 1 格，想从末尾爬到开头得吭哧吭哧挪 $n - 1$ 次。

1959 年计算机科学家 Donald Shell 想了个绝妙的办法。既然每次挪 1 格太慢，那前半程干脆**迈大步跳着做插入排序**，先把躲在末尾的小数字几大步送到前面来！

## 缩小增量到底怎么跑

希尔排序又叫「缩小增量排序」，核心就是引入一个步长 `gap`。

一开始我们把 `gap` 设得比较大（最常见的是数组长度的一半 `n / 2`），把每隔 `gap` 个位置的元素看作同一组，每组内部各自做插入排序。这样离得很远的元素一步就能完成大跨越。

等这一轮分组排完，我们把 `gap` 折半继续下一轮分组插排，一直缩小到 `gap = 1`。当 `gap` 变成 `1` 时，跑的就是纯正的插入排序，可这时候整个数组早就被前面几轮大跨步梳理得「高度基本有序」了，最后一轮几乎不费吹灰之力就能收尾！

## 一步步手算演示

拿 6 个数字 `[8, 5, 9, 2, 6, 1]` 感受一下大跨步的威力，初始 `gap = 6 / 2 = 3`。

| 步长 `gap` | 分组情况与组内插排结果 | 本轮结束后的完整数组 |
| --- | --- | --- |
| `gap = 3` | 组 0 `[8, 2]` 变 `[2, 8]`，组 1 `[5, 6]` 不变，组 2 `[9, 1]` 变 `[1, 9]` | `[2, 5, 1, 8, 6, 9]` |
| `gap = 1` | 对整组做插入排序，`1` 移到下标 `0`，`6` 插到 `8` 前面，其余不动 | `[1, 2, 5, 6, 8, 9]` |

你仔细瞅瞅 `gap = 3` 结束后的 `[2, 5, 1, 8, 6, 9]`，原本垫底的 `1` 和 `2` 一下蹦到了前排，最大的 `8` 和 `9` 一下站到了后排，整个数组瞬间清爽多了！

## 历史意义与复杂度

**希尔排序是计算机历史上第一个打破简单排序 $O(n^2)$ 魔咒的算法。**

它的时间复杂度和 `gap` 的缩小序列息息相关。如果用最简单的每次折半序列，最坏情况仍可能退化到 $O(n^2)$；如果改用 Knuth 序列（`1, 4, 13, 40...`，即 `3h + 1`）等更科学的增量序列，平均复杂度能降到大约 $O(n^{1.3})$，最好可达 $O(n \log n)$。空间上完全原地操作，只需 $O(1)$。

因为前期元素会跨着组远距离跳跃，原本相等的两个数可能被分到不同组里前后错位，所以希尔排序是**不稳定排序**。

## 什么时候该用它

在代码体积严格受限、不能用递归栈（怕栈溢出）、又希望比插入排序快一大截的嵌入式或底层系统里，十几行就能写完的希尔排序至今依然很香。中等规模数组（几千到几万条）跑起来也非常轻快。

## 写代码容易踩的坑

第一，无论你选用哪种增量序列，最后一轮的 `gap` 必须严格收敛到 `1`，否则数组只能做到局部有序，没法保证全局完全有序。

第二，写代码时千万别傻傻地真的去创建 `gap` 个子数组，那样既浪费内存又难写。你只要把标准插入排序里的步长 `1` 全部替换成 `gap`，从 `i = gap` 开始一路往后推进，就能用 3 层很短的循环原地搞定。

第三，需要稳定排序的场景千万别用希尔排序。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def shell_sort(arr):
    n = len(arr)
    gap = 1
    
    # 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    while gap < n // 3:
        gap = gap * 3 + 1  # 生成序列：3^k-1/2
    
    # 外层循环: 逐步缩小间隔，直到间隔为1
    while gap > 0:
        # 对每个间隔为gap的子序列进行插入排序
        for i in range(gap, n):
            # 保存当前要插入的元素
            temp = arr[i]
            
            # 在当前子序列中查找插入位置
            j = i - gap
            # 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            while j >= 0 and arr[j] > temp:
                arr[j + gap] = arr[j]  # 元素后移gap位
                j -= gap
            
            # 将保存的元素插入到正确位置
            arr[j + gap] = temp
        
        # 缩小间隔为原来的1/3
        gap //= 3
    
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function shellSort(arr) {
  const n = arr.length;
  let temp, gap = 1;
  
  // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
  while (gap < n / 3) {
    gap = gap * 3 + 1;  // 生成序列：3^k-1/2
  }
  
  // 外层循环: 逐步缩小间隔，直到间隔为1
  for (; gap > 0; gap = Math.floor(gap / 3)) {
    // 对每个间隔为gap的子序列进行插入排序
    for (let i = gap; i < n; i++) {
      // 保存当前要插入的元素
      temp = arr[i];
      
      // 在当前子序列中查找插入位置
      let j;
      // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
      for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
        arr[j + gap] = arr[j];  // 元素后移gap位
      }
      
      // 将保存的元素插入到正确位置
      arr[j + gap] = temp;
    }
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Shell Sort
function shellSort(arr) {
  const n = arr.length;
  let temp, gap = 1;
  
  // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
  while (gap < n / 3) {
    gap = gap * 3 + 1;  // 生成序列：3^k-1/2
  }
  
  // 外层循环: 逐步缩小间隔，直到间隔为1
  for (; gap > 0; gap = Math.floor(gap / 3)) {
    // 对每个间隔为gap的子序列进行插入排序
    for (let i = gap; i < n; i++) {
      // 保存当前要插入的元素
      temp = arr[i];
      
      // 在当前子序列中查找插入位置
      let j;
      // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
      for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
        arr[j + gap] = arr[j];  // 元素后移gap位
      }
      
      // 将保存的元素插入到正确位置
      arr[j + gap] = temp;
    }
  }
  
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void shellSort(int[] arr) {
    int n = arr.length;
    int temp, gap = 1;
    
    // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    while (gap < n / 3) {
        gap = gap * 3 + 1;  // 生成序列：3^k-1/2
    }
    
    // 外层循环: 逐步缩小间隔，直到间隔为1
    for (; gap > 0; gap /= 3) {
        // 对每个间隔为gap的子序列进行插入排序
        for (int i = gap; i < n; i++) {
            // 保存当前要插入的元素
            temp = arr[i];
            
            // 在当前子序列中查找插入位置
            int j;
            // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
                arr[j + gap] = arr[j];  // 元素后移gap位
            }
            
            // 将保存的元素插入到正确位置
            arr[j + gap] = temp;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
void shellSort(std::vector<int>& arr) {
    int n = arr.size();
    int gap = 1;
    
    // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    while (gap < n / 3) {
        gap = gap * 3 + 1;  // 生成序列：3^k-1/2
    }
    
    // 外层循环: 逐步缩小间隔，直到间隔为1
    for (; gap > 0; gap /= 3) {
        // 对每个间隔为gap的子序列进行插入排序
        for (int i = gap; i < n; i++) {
            // 保存当前要插入的元素
            int temp = arr[i];
            
            // 在当前子序列中查找插入位置
            int j;
            // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
                arr[j + gap] = arr[j];  // 元素后移gap位
            }
            
            // 将保存的元素插入到正确位置
            arr[j + gap] = temp;
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func shellSort(arr []int) []int {
    n := len(arr)
    gap := 1
    
    // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    for gap < n/3 {
        gap = gap*3 + 1  // 生成序列：3^k-1/2
    }
    
    // 外层循环: 逐步缩小间隔，直到间隔为1
    for ; gap > 0; gap = gap/3 {
        // 对每个间隔为gap的子序列进行插入排序
        for i := gap; i < n; i++ {
            // 保存当前要插入的元素
            temp := arr[i]
            
            // 在当前子序列中查找插入位置
            j := i - gap
            // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            for ; j >= 0 && arr[j] > temp; j -= gap {
                arr[j+gap] = arr[j]  // 元素后移gap位
            }
            
            // 将保存的元素插入到正确位置
            arr[j+gap] = temp
        }
    }
    
    return arr
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
void shellSort(int arr[], int n) {
    int temp, gap = 1;
    
    // 动态定义间隔序列: 使用Knuth序列 1, 4, 13, 40, ...
    while (gap < n / 3) {
        gap = gap * 3 + 1;  // 生成序列：3^k-1/2
    }
    
    // 外层循环: 逐步缩小间隔，直到间隔为1
    for (; gap > 0; gap /= 3) {
        // 对每个间隔为gap的子序列进行插入排序
        for (int i = gap; i < n; i++) {
            // 保存当前要插入的元素
            temp = arr[i];
            
            // 在当前子序列中查找插入位置
            int j;
            // 比较当前元素与子序列中前面的元素，并移动大于temp的元素
            for (j = i - gap; j >= 0 && arr[j] > temp; j -= gap) {
                arr[j + gap] = arr[j];  // 元素后移gap位
            }
            
            // 将保存的元素插入到正确位置
            arr[j + gap] = temp;
        }
    }
}
```

</details>

## 常见问题 (FAQ)

**Q: 希尔排序 的时间和空间复杂度分别是多少？**

希尔排序 的核心时间复杂度为 O(n^1.3)，空间复杂度为 O(1)。在极端最坏输入下时间复杂度可能退化到 O(n²)，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 希尔排序？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 希尔排序？**

分组跳步执行插入排序并逐步缩小增量 gap，首次打破简单排序 O(n²) 魔咒的算法。在排序算法相关的刷题或工程研发中，当你遇到与 希尔排序、Shell Sort、shellSort 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，希尔排序 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 希尔排序 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 希尔排序 在真实后端或前端软件工程中有哪些应用？**

作为排序算法中的基础构建模块，希尔排序 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 希尔排序 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「排序算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
