# 插值查找 (Interpolation Search)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

插值查找（Interpolation Search）是像翻字典一样按目标值大小比例估算位置，在均匀分布有序数组上平均可达 O(log log n)。时间复杂度为 O(log log n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(log log n)` | `O(1)` | `O(n)` |

## 一句话建立直觉

**插值查找**属于「查找算法」核心板块。用最通俗的话来说：像翻字典一样按目标值大小比例估算位置，在均匀分布有序数组上平均可达 O(log log n)。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **插值查找** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(log log n)` | 最好 O(1)，最坏 O(n) |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「插值查找、Interpolation Search、interpolationSearch、按比例查找」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **插值查找** 能否把瓶颈降维打击。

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

插值查找 的核心时间复杂度为 O(log log n)，空间复杂度为 O(1)。在最坏输入下时间可能达到 O(n)。

**Q: 零基础怎么最快掌握 插值查找？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 插值查找？**

像翻字典一样按目标值大小比例估算位置，在均匀分布有序数组上平均可达 O(log log n)。 遇到 插值查找、Interpolation Search、interpolationSearch 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 插值查找 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
