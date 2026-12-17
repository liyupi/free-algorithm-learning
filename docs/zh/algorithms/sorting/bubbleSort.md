# 冒泡排序 (Bubble Sort)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/bubbleSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

冒泡排序（Bubble Sort），相邻元素两两比较交换，每一轮把最大值像气泡一样推到末尾，排序入门第一课。它的典型时间复杂度为 O(n²)，空间复杂度为 O(1)，属于稳定算法，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n²)` | `O(1)` | `O(n²)` |

## 整理书桌的启发

鱼皮的书桌上乱七八糟摆着 5 本技术书，厚度分别是 `[5, 3, 4, 1, 2]`（单位厘米），强迫症犯了想按从薄到厚排整齐。

如果规定每次只能拿相邻两本书比一比，发现左边那本比右边厚就对调位置，一路从最左边比到最右边。等走完这一趟，最厚的那本 `5` 肯定已经被推到最右侧了，就像水底最大的气泡咕嘟咕嘟冒到水面一样。

这就是几乎所有程序员学排序的第一课，冒泡排序。

## 为什么它不够快

第一趟走完后，最大的数已经落座在末尾，接下来第 2 趟只需要看前面剩下的 4 个数，把次大的推到倒数第 2 位，以此类推直到全部排好。

这套动作非常直观，完全不需要开额外数组，空间复杂度只有 $O(1)$。

可代价也很明显，如果数组有 $n$ 个元素，第 1 趟要比 $n - 1$ 次，第 2 趟要比 $n - 2$ 次，加起来总共要比较将近 $n^2 / 2$ 次。数据一上万，比较和交换次数就会暴涨到几千万级，平均和最坏时间复杂度都是 $O(n^2)$。

## 动手排一遍看看

拿书桌上的 `[5, 3, 4, 1, 2]` 完整走一遍。

| 轮次 | 本轮关键比较与交换过程 | 轮末数组状态 | 归位元素 |
| --- | --- | --- | --- |
| 第 1 轮 | `5` 依次大于 `3, 4, 1, 2`，连续右移 4 次 | `[3, 4, 1, 2, 5]` | `5` |
| 第 2 轮 | `3 < 4` 不动，`4` 依次大于 `1, 2` 右移 2 次 | `[3, 1, 2, 4, 5]` | `4, 5` |
| 第 3 轮 | `3` 依次大于 `1, 2` 右移 2 次 | `[1, 2, 3, 4, 5]` | `3, 4, 5` |
| 第 4 轮 | 比较 `1 < 2`，整轮 0 次交换，提前结束 | `[1, 2, 3, 4, 5]` | 全部完成 |

仔细看第 4 轮，其实第 3 轮结束后数组已经完全有序了。如果我们加一个布尔开关 `swapped` 记录本轮有没有发生过交换，只要某一轮一次都没换，就说明全都排好了，直接跳出循环！

**加上这个小开关后，冒泡排序遇到本身就有序的数组，走完第 1 轮就能收工，最好时间复杂度降到 $O(n)$。**

另外，我们在两两比较时，只在左边**严格大于**右边时才交换，两个相等的数永远不会互相跨过对方，所以冒泡排序是**稳定排序**。

## 什么时候该用它

老实说，真实生产项目里几乎不会直接拿冒泡排序去排大数据，快排、归并排序和语言内置排序远比它快。

它真正的价值在于教学入门，帮你建立「循环不变量」「原地交换」「排序稳定性」和「时间复杂度分析」这些底层直觉。偶尔处理几个元素的小列表或者几乎已经排好的极小数组，它也能应付。

## 写代码容易踩的坑

第一个常见错误是内层循环的结束边界没扣掉 `i`，甚至直接写到 `n - 1`，导致访问 `arr[j + 1]` 时数组越界，正确上界应该是 `n - 1 - i`。

第二个坑是把比较条件 `arr[j] > arr[j + 1]` 顺手写成 `>=`，相等也去交换的话，不但白费力气，还把冒泡排序原本的稳定性直接毁掉了。

第三个细节是忘记加 `swapped` 提前终止标记，面试官问「如果输入本来就有序，你的冒泡排序还能优化吗」，答出这一招立马就能加分。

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

冒泡排序 的核心时间复杂度为 O(n²)，空间复杂度为 O(1)。在极端最坏输入下时间复杂度可能退化到 O(n²)，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 冒泡排序？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 冒泡排序？**

相邻元素两两比较交换，每一轮把最大值像气泡一样推到末尾，排序入门第一课。在排序算法相关的刷题或工程研发中，当你遇到与 冒泡排序、Bubble Sort、bubbleSort 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，冒泡排序 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 冒泡排序 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 冒泡排序 在真实后端或前端软件工程中有哪些应用？**

作为排序算法中的基础构建模块，冒泡排序 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 冒泡排序 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「排序算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
