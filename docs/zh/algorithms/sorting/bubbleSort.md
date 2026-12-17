# 冒泡排序 (Bubble Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

冒泡排序（Bubble Sort）是相邻元素两两比较交换，每一轮把最大值像气泡一样推到末尾，排序入门第一课。时间复杂度为 O(n²)，空间复杂度为 O(1)，属于稳定算法。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n²)` | `O(1)` | `O(n²)` |

## 一句话建立直觉

**冒泡排序**属于「排序算法」核心板块。用最通俗的话来说：相邻元素两两比较交换，每一轮把最大值像气泡一样推到末尾，排序入门第一课。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **冒泡排序** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n²)` | 最好 O(n)，最坏 O(n²) |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |
| 稳定性 | 稳定 | 相等元素在排序后是否保持原有相对顺序 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「冒泡排序、Bubble Sort、bubbleSort、冒泡」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **冒泡排序** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def bubble_sort(arr: list[int]) -> list[int]:
    res = arr[:]
    n = len(res)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if res[j] > res[j + 1]:
                res[j], res[j + 1] = res[j + 1], res[j]
                swapped = True
        if not swapped:
            break
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function bubbleSort(arr) {
  const res = [...arr];
  const n = res.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (res[j] > res[j + 1]) {
        [res[j], res[j + 1]] = [res[j + 1], res[j]];
        swapped = true;
      }
    }
    if (!swapped) break; // 提前终止：已有序时 O(n)
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function bubbleSort(arr: number[]): number[] {
  const res = [...arr];
  for (let i = 0; i < res.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < res.length - 1 - i; j++) {
      if (res[j] > res[j + 1]) {
        [res[j], res[j + 1]] = [res[j + 1], res[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BubbleSort {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int tmp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = tmp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <utility>

void bubbleSort(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int i = 0; i < n - 1; ++i) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; ++j) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func BubbleSort(arr []int) []int {
	res := append([]int(nil), arr...)
	for i := 0; i < len(res)-1; i++ {
		swapped := false
		for j := 0; j < len(res)-1-i; j++ {
			if res[j] > res[j+1] {
				res[j], res[j+1] = res[j+1], res[j]
				swapped = true
			}
		}
		if !swapped {
			break
		}
	}
	return res
}
```

</details>

## 配套 LeetCode 真题

- [#912 排序数组](https://leetcode.cn/problems/sort-an-array/) (Medium)
- [#283 移动零](https://leetcode.cn/problems/move-zeroes/) (Easy)

## 常见问题 (FAQ)

**Q: 冒泡排序 的时间和空间复杂度分别是多少？**

冒泡排序 的核心时间复杂度为 O(n²)，空间复杂度为 O(1)。在最坏输入下时间可能达到 O(n²)。

**Q: 零基础怎么最快掌握 冒泡排序？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 冒泡排序？**

相邻元素两两比较交换，每一轮把最大值像气泡一样推到末尾，排序入门第一课。 遇到 冒泡排序、Bubble Sort、bubbleSort 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 冒泡排序 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
