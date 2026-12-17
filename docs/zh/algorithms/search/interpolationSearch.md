# 插值查找 (Interpolation Search)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

插值查找（Interpolation Search），像翻字典一样按目标值大小比例估算位置，在均匀分布有序数组上平均可达 O(log log n)。它的典型时间复杂度为 O(log log n)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(log log n)` | `O(1)` | `O(n)` |

## 从翻字典说起

假设鱼皮拿出一本厚厚的《新华字典》，想查拼音「zhao」。

你会老老实实先把字典从正中间翻开（二分查找）吗？肯定不会！咱们人类都会下意识直接翻到字典最后面那几页；要是查「ai」，又会直接翻开最前面几页。

为什么人类翻字典比二分查找还准？因为我们心里偷偷算了一个比例，`z` 排在字母表最尾巴上，那它大概率就藏在靠后的页码里。

插值查找（Interpolation Search）做的就是把人类翻字典的直觉写成了一道算术公式。

## 为什么比二分还快

回顾一下二分查找，它每次不管目标值是大是小，都死板地猜正中间下标 `low + Math.floor((high - low) / 2)`，系数永远写死成 `0.5`。

插值查找把这个死板的 `0.5`，换成了目标值在当前区间值域里占的真实比例。

$$pos = low + \left\lfloor \frac{target - arr[low]}{arr[high] - arr[low]} \times (high - low) \right\rfloor$$

你看这个分数，如果 `target` 很靠近 `arr[low]`，比例就接近 `0`，`pos` 自动落在最左边；如果 `target` 很靠近 `arr[high]`，比例就接近 `1`，`pos` 自动落在最右边！

**当有序数组里的数字分布比较均匀时，插值查找几乎一枪就能打中靶心附近，平均时间复杂度能冲到惊人的 $O(\log \log n)$！**

感受一下 $O(\log \log n)$ 有多夸张，10 亿条均匀分布的数据，二分查找大概需要查 30 次，而插值查找平均只需要 4 到 5 次，空间复杂度依然只有 $O(1)$。

## 一步步手算演示

拿一组有序数组 `[10, 12, 20, 35, 50, 60]`（`n = 6`），查找目标 `20`，看看怎么两枪锁定。

| 轮次 | 当前边界 `[low, high]` | 按比例公式算出 `pos` | 检查 `arr[pos]` 与更新边界 |
| --- | --- | --- | --- |
| 第 1 轮 | `[0, 5]`（值 `10` 到 `60`） | `0 + floor((20 - 10) / (60 - 10) × 5) = 1` | `arr[1] = 12 < 20`，左界移到 `low = 2` |
| 第 2 轮 | `[2, 5]`（值 `20` 到 `60`） | `2 + floor((20 - 20) / (60 - 20) × 3) = 2` | `arr[2] = 20 == 20`，命中返回下标 `2` |

如果换成完美等差数列比如 `[10, 20, 30, 40, 50, 60]`，不管查哪个数，第 1 轮公式一算直接 $O(1)$ 一发入魂！

## 什么时候该用它

插值查找非常适合**大规模、已排序、且数值分布高度均匀**的数据，比如按固定间隔采集的物联网时间戳日志、连续递增的订单号或电话簿索引。

不过它也有明显的软肋。如果数据分布极度畸形（比如指数级暴涨的 `[1, 2, 3, 4, 1000000]` 里找 `4`），那个巨大无比的尾巴会把比例压得极小，每次 `pos` 都紧贴着 `low` 往前挪 1 格，最坏时间复杂度会惨烈退化到 $O(n)$，这时候老老实实用二分查找反而稳得多。

## 写代码容易踩的坑

第一个必防崩溃点是**分母为零**。如果收缩区间后出现 `arr[low] == arr[high]`，公式里的分母 `arr[high] - arr[low]` 直接变成 `0` 导致除零异常，所以进入公式前必须先特判 `if (arr[low] == arr[high])`，相等就看它是不是 `target`，不是直接返回 `-1`。

第二个坑是**循环条件漏判值域范围**。插值查找的 `while` 条件不能只写 `low <= high`，必须同时加上 `target >= arr[low] && target <= arr[high]`，不然一旦 `target` 落在区间外，公式算出来的 `pos` 会直接飞出合法数组下标范围！

第三个细节在 C++ 或 Java 这类固定位宽整数语言里，先算 `(target - arr[low]) × (high - low)` 容易发生 32 位整数溢出，记得先转 `long` 或者用浮点比例来算。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def interpolation_search(arr: list[int], target: int) -> int:
    lo, hi = 0, len(arr) - 1
    while lo <= hi and arr[lo] <= target <= arr[hi]:
        if arr[lo] == arr[hi]:
            return lo if arr[lo] == target else -1
        pos = lo + ((target - arr[lo]) * (hi - lo)) // (arr[hi] - arr[lo])
        if arr[pos] == target: return pos
        if arr[pos] < target: lo = pos + 1
        else: hi = pos - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function interpolationSearch(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {
    if (arr[lo] === arr[hi]) return arr[lo] === target ? lo : -1;
    const pos = lo + Math.floor(((target - arr[lo]) * (hi - lo)) / (arr[hi] - arr[lo]));
    if (arr[pos] === target) return pos;
    if (arr[pos] < target) lo = pos + 1;
    else hi = pos - 1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Interpolation Search
function interpolationSearch(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {
    if (arr[lo] === arr[hi]) return arr[lo] === target ? lo : -1;
    const pos = lo + Math.floor(((target - arr[lo]) * (hi - lo)) / (arr[hi] - arr[lo]));
    if (arr[pos] === target) return pos;
    if (arr[pos] < target) lo = pos + 1;
    else hi = pos - 1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class InterpolationSearch {
    // 迭代实现
    public static int interpolationSearch(int[] arr, int target) {
        int low = 0;
        int high = arr.length - 1;
        
        while (low <= high && target >= arr[low] && target <= arr[high]) {
            // 使用插值公式计算位置
            int pos = low + (((target - arr[low]) * (high - low)) / 
                            (arr[high] - arr[low]));
            
            // 找到目标值
            if (arr[pos] == target) {
                return pos;
            }
            
            // 在左半部分继续查找
            if (arr[pos] > target) {
                high = pos - 1;
            }
            // 在右半部分继续查找
            else {
                low = pos + 1;
            }
        }
        
        // 未找到目标值
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
// 迭代实现
int interpolationSearch(const std::vector<int>& arr, int target) {
    int low = 0;
    int high = arr.size() - 1;
    
    while (low <= high && target >= arr[low] && target <= arr[high]) {
        // 避免除零错误
        if (arr[low] == arr[high]) {
            return (arr[low] == target) ? low : -1;
        }
        
        // 使用插值公式计算位置
        int pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low]);
        
        if (arr[pos] == target) {
            return pos;
        }
        
        if (arr[pos] > target) {
            high = pos - 1;
        } else {
            low = pos + 1;
        }
    }
    
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
// 迭代实现
func interpolationSearch(arr []int, target int) int {
    low := 0
    high := len(arr) - 1
    
    for low <= high && target >= arr[low] && target <= arr[high] {
        // 避免除零错误
        if arr[low] == arr[high] {
            if arr[low] == target {
                return low
            }
            return -1
        }
        
        // 使用插值公式计算位置
        pos := low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
        
        if arr[pos] == target {
            return pos
        }
        
        if arr[pos] > target {
            high = pos - 1
        } else {
            low = pos + 1
        }
    }
    
    return -1
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
// 迭代实现
int interpolationSearch(int arr[], int n, int target) {
    int low = 0;
    int high = n - 1;
    
    while (low <= high && target >= arr[low] && target <= arr[high]) {
        // 避免除零错误
        if (arr[low] == arr[high]) {
            return (arr[low] == target) ? low : -1;
        }
        
        // 使用插值公式计算位置
        int pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low]);
        
        if (arr[pos] == target) {
            return pos;
        }
        
        if (arr[pos] > target) {
            high = pos - 1;
        } else {
            low = pos + 1;
        }
    }
    
    return -1;
}
```

</details>

## 常见问题 (FAQ)

**Q: 插值查找 的时间和空间复杂度分别是多少？**

插值查找 的核心时间复杂度为 O(log log n)，空间复杂度为 O(1)。在极端最坏输入下时间复杂度可能退化到 O(n)，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 插值查找？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 插值查找？**

像翻字典一样按目标值大小比例估算位置，在均匀分布有序数组上平均可达 O(log log n)。在查找算法相关的刷题或工程研发中，当你遇到与 插值查找、Interpolation Search、interpolationSearch 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，插值查找 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 插值查找 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 插值查找 在真实后端或前端软件工程中有哪些应用？**

作为查找算法中的基础构建模块，插值查找 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 插值查找 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「查找算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
