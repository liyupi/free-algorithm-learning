# 堆排序 (Heap Sort)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

堆排序是把待排数组原地改造成一棵完全二叉树（大根堆），反复把堆顶最大值交换到数组末尾并缩窄堆范围、重新下沉维护堆性质的高效排序算法。

它的突出特点是时间与空间上限双双封顶，无论输入多么极端、是否刻意构造恶意顺序，最好、平均与最坏时间复杂度都严格锁死在 O(n log n)，且全程原地执行只需 O(1) 额外空间；短板在于父子节点下标按倍增跨步跳跃访问导致 CPU 缓存命中率偏低，实战吞吐往往慢于快速排序，并且属于不稳定排序。

正因为零退化风险和零递归栈消耗，堆排序成为 C++ std::sort 内省排序的防超时兜底、Linux 内核排序函数以及内存极度紧张的嵌入式设备里的常青树。

刚开始学堆排序时，第一时间记住「升序建大根堆、降序建小根堆，每次把擂主请到末尾再让新人下沉」这条核心逻辑，你就能一口气打通数组下标映射、O(n) 建堆和局部 Top-K 排序。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n log n)` | `O(1)` | `O(n log n)` |

![堆排序 Whiteboard Diagram](../../../../assets/whiteboard/heapSort-zh.jpg)

## 从擂台淘汰赛看懂堆排序

鱼皮在编程导航组织了一场算法擂台赛，有 `5` 位选手的战力分别是 `[4, 10, 3, 5, 1]`。比赛场地很小，不允许借用额外房间，要求直接在原地按战力从低到高排成一排领奖。

如果用朴素的选择排序，每一轮都要让剩下所有选手从头到尾两两比一遍，上一轮比过的胜负关系全白扔了，总耗时只能停在 $O(n^2)$。

堆排序（Heap Sort）把场地改造成了一座**锦标赛擂台**。我们把一维数组原地看成一棵紧凑的完全二叉树，规定每个父节点的战力都必须大于等于它的左右两个孩子，这就是 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里的**大根堆**。只要把这座擂台搭好，全场最强的冠军（最大值 `10`）立刻就稳稳站在下标 `0` 的山顶上。

接下来每轮领奖只需要做两件极简动作。第一步把山顶的冠军 `10` 和当前擂台最末尾的选手 `1` 互换位置，让 `10` 永久落座在领奖台最右边，不再参与后续比拼。第二步把临时顶替上山顶的 `1` 沿着较强的那一侧孩子一路「下沉（Sift Down）」，只需要对比树高 $\log_2 n$ 次，新一任全场最强擂主立刻重新登顶！

很多新手第一次写堆排序都会犯一个直觉上的疑惑，既然我们要从小到大**升序**排列，为什么偏偏要建**大根堆**，怎么不建小根堆呢？

想一下数组下标就恍然大悟了。如果我们建小根堆，最小值躺在下标 `0`，可要把它挪走腾出开头就会触发整片数组搬移；而建大根堆时，每次把堆顶最大值直接换到未排序区间的**最末尾**，末尾立刻锁死、剩余前缀刚好继续当一棵完整的二叉树用，一丁点额外内存都不用花！反过来，如果你想原地排成降序数组，建小根堆把最小值陆续请到末尾就行。

## 原地建堆为什么只需要 $O(n)$ 时间

依靠完全二叉树的紧凑排布，堆排序压根不需要 `left` 和 `right` 指针对象，只凭三条算术公式就能在普通数组里精准定位亲戚关系。对于下标为 `i` 的节点，它的左孩子在 `2 * i + 1`，右孩子在 `2 * i + 2`，父节点在 `Math.floor((i - 1) / 2)`。

![Floyd 自底向上建堆各层节点数与最大下沉高度加权收敛到 O(n)](../../../../assets/whiteboard/heapSort-floyd-build-zh.jpg)

说到建堆，不少同学会顺口说出「把 $n$ 个元素依次插入堆，每次上浮 $O(\log n)$，所以建堆耗时 $O(n \log n)$」。这句话只对了一半，如果你用**自底向上下沉法（Floyd 建堆算法）**，建堆其实严格只需要 $O(n)$ 线性时间！

原因非常直观。一棵有 $n$ 个节点的完全二叉树里，最底层那一半的节点全都是没有孩子的叶子节点，它们天生满足堆性质，一步下沉都不用做。倒数第二层约有 $\frac{n}{4}$ 个节点，最多只需下沉 `1` 层；倒数第三层约有 $\frac{n}{8}$ 个节点，最多只需下沉 `2` 层，越往上节点数量翻倍减少，只有根节点这 `1` 个独苗需要下沉完整的 $\log_2 n$ 层。

把所有层的最大下沉步数加在一起，就得到下面这条收敛极快的级数。

$$\sum_{h=1}^{\lfloor \log_2 n \rfloor} \frac{n}{2^{h+1}} \cdot h < n$$

**整座二叉树绝大多数节点都挤在靠近底部的浅层，自底向上建堆的累计比较次数严格小于 $2n$，真正的时间复杂度就是线性 $O(n)$。**

整套堆排序的总耗时由两部分组成。第一阶段自底向上建堆花掉 $O(n)$；第二阶段重复 $n - 1$ 次「交换堆顶到末尾并下沉调整」，每次下沉最多走树高 $\log_2 n$ 步，合计 $O(n \log n)$。两段相加，总时间复杂度稳稳落在 $O(n \log n)$。

## 一步步手算建堆与逐个弹出排序

我们把擂台赛的 `[4, 10, 3, 5, 1]` 完整走一遍，看清建堆阶段和弹出阶段每一步的变化。这里 `n = 5`，倒数第一个非叶子节点的下标是 `Math.floor(5 / 2) - 1 = 1`，所以建堆从 `i = 1` 倒着处理到 `i = 0`。

| 阶段与步骤 | 当前操作说明 | 数组状态（`|` 右侧为已锁定有序区） |
| --- | --- | --- |
| 建堆 `i = 1` | 节点 `10` 大于左右孩子 `5` 与 `1`，无需下沉 | `[4, 10, 3, 5, 1]` |
| 建堆 `i = 0` | 节点 `4` 先和较大孩子 `10` 交换，再和孩子 `5` 交换 | `[10, 5, 3, 4, 1]`（大根堆建成） |
| 弹出第 1 轮 | 换堆顶 `10` 到下标 `4`，对 `1` 在前 4 格下沉 | `[5, 4, 3, 1 | 10]` |
| 弹出第 2 轮 | 换堆顶 `5` 到下标 `3`，对 `1` 在前 3 格下沉 | `[4, 1, 3 | 5, 10]` |
| 弹出第 3 轮 | 换堆顶 `4` 到下标 `2`，`3 >= 1` 无需继续下沉 | `[3, 1 | 4, 5, 10]` |
| 弹出第 4 轮 | 换堆顶 `3` 到下标 `1`，仅剩 `1` 自动归位 | `[1, 3, 4, 5, 10]`（排序完成） |

再顺手抓出一个经典面试考点，为什么堆排序**不稳定**？只用三个元素 `[5a, 5b, 1]` 就能当场证伪。它本身已经是大根堆，第 1 轮弹出直接把堆顶 `5a` 跨过 `5b` 换到了数组末尾，得到 `[1, 5b | 5a]`；下沉整理并完成第 2 轮交换后，最终结果变成 `[1, 5b, 5a]`，原本排在前面的 `5a` 硬生生跑到了 `5b` 后面。

我们用一张精简速查表把堆排序的核心指标固定下来。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(n \log n)$ | 就算输入早已排好序，建堆并逐个弹出下沉仍需对数级调整 |
| 平均时间复杂度 | $O(n \log n)$ | $O(n)$ 建堆加上 $n - 1$ 次深度不超过 $\log_2 n$ 的下沉 |
| 最坏时间复杂度 | $O(n \log n)$ | 完全二叉树高度恒定受限于 $\lfloor \log_2 n \rfloor$，绝不退化 |
| 额外空间复杂度 | $O(1)$ | 迭代下沉零递归栈，全程在原数组原地交换 |
| 排序稳定性 | 不稳定 | 堆顶与末尾跨距离交换会颠倒相等元素的原始次序 |

## 工业界四大硬核场景为什么离不开堆排序

既然堆排序在普通基准测试里常比快排慢一截，那它凭什么在操作系统内核和顶级编程语言标准库里稳坐核心交椅？四个真实工程战场给出了响亮的回答。

第一个战场是 **C++ `std::sort`、Go `pdqsort` 等工业混合排序（Introsort）的最坏防线**。纯粹的快速排序如果遭遇黑客构造的恶意对抗数据，递归深度可能飙到 $O(n)$ 引发服务器 CPU 100% 拒绝服务攻击。内省排序（Introsort）先让快排全速冲刺，一旦检测到递归层数超过 `2 * log2(n)`，立刻无缝切换成堆排序接管当前子区间，靠堆排序铁板一块的最坏 $O(n \log n)$ 与 $O(1)$ 空间把安全底线彻底焊死。

第二个战场是 **Linux 内核与嵌入式实时系统（RTOS）**。Linux 内核源码的 `lib/sort.c` 提供的通用内核排序函数底层就是纯粹的堆排序！原因非常现实，操作系统内核态的调用栈空间极其娇贵（通常只有 8KB 到 16KB），而且绝对不允许在排序中途动态 `malloc` 分配内存或出现不可预测的 $O(n^2)$ 延迟毛刺，原地零栈耗、最坏严格 $O(n \log n)$ 的堆排序几乎是唯一稳妥的选择。

第三个战场是**数据库与日志系统的部分排序（Partial Sort）**。当你只需要从 100 万条记录里按升序拿出最小的前 50 条时，完整排序要付出 $1000000 \times 20$ 级代价；而用堆排序思路，先花 $O(n)$ 建好堆，只弹出前 $K = 50$ 个堆顶立刻收工，总耗时直降到 $O(n + K \log n)$，C++ 标准库的 `std::partial_sort` 正是基于这套机制打造的。

第四个战场是**多路归并外部排序与实时任务调度器**。虽然归并大文件或定时任务调度用的是动态维护的 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，但它们最核心的底层原语，正是你在堆排序里亲手写下的 `siftDown` 下沉和 `buildHeap` 建堆操作。

## 堆排序最坏更稳，为什么实战常输给快排

这是大厂后端一面几乎必问的灵魂拷问，堆排序最坏时间比快排好、额外空间也比快排省，那为什么日常排一百万个整数时，快速排序实测往往比堆排序快上两到三倍？

![快排连续扫描高缓存命中 vs 堆排父子倍增下标跳跃引发缓存未命中](../../../../assets/whiteboard/heapSort-cache-jump-zh.jpg)

核心原因藏在**现代 CPU 缓存局部性**和**实际比较次数**这两笔账里。

快排分区时，指针顺着连续数组一格接一格顺序扫描，CPU 每次从内存条搬回一整条 64 字节缓存行，后面十几个元素直接躺在一级缓存（L1 Cache）里随取随用。反观堆排序，下沉过程是从 `0` 跳到 `1`，再跳到 `3`、`7`、`15`、`31`、`63`……数组规模稍微大一点，父节点和子节点在内存里隔着成千上万字节，几乎每跳一层都会触发一次昂贵的缓存未命中（Cache Miss），CPU 只能干等着内存条慢悠悠送数过来。

另一方面，堆排序每次把数组最末尾（本来就偏小）的叶子节点提到堆顶，这个小值几乎注定要从山顶一路下沉回山脚，平均比较次数差不多是快排的两倍左右。哪怕面对原本已经完全排好序的数组，堆排序也得先把它打散建成大根堆再一点点拆回来，丝毫占不到有序输入的便宜。想系统横向对比这两大原地排序之王，推荐细读 [快速排序 vs 堆排序深度对比](https://algo.codefather.cn/compare/quick-sort-vs-heap-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，也可以顺便看下 [二叉堆 vs 二叉搜索树](https://algo.codefather.cn/compare/heap-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现标准大根堆排序与局部 Top-K 堆排

理解底层之后，亲手敲出不依赖递归、严格 $O(1)$ 空间的下沉循环至关重要。下面先写出最纯粹的标准升序大根堆排序，再升级成只提取有序前 $K$ 大元素的局部堆排序。

### 1、先写原地 $O(1)$ 空间标准堆排序

手写 `siftDown(arr, start, heapSize)` 时重点盯牢两件事。第一，用 `while` 循环原地迭代下沉，不要写递归下沉，这样才能真正把额外空间压成严格 $O(1)$。第二，每次比较左右孩子前必须校验 `left < heapSize` 和 `right < heapSize`，绝对不能越界碰到右边已经锁定排好的有序后缀！

下面这份代码支持六种主流语言切换，在 JavaScript 标签页点「运行代码」即可跑完包含空数组、单元素、负数、全重复和大数组在内的全套断言测试。

#### 💻 原地 O(1) 空间标准大根堆排序

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def heap_sort(nums: List[int]) -> List[int]:
    arr = nums[:]
    n = len(arr)

    def sift_down(root: int, heap_size: int) -> None:
        while True:
            largest = root
            left = 2 * root + 1
            right = 2 * root + 2
            if left < heap_size and arr[left] > arr[largest]:
                largest = left
            if right < heap_size and arr[right] > arr[largest]:
                largest = right
            if largest == root:
                break
            arr[root], arr[largest] = arr[largest], arr[root]
            root = largest

    # 自底向上 O(n) 建大根堆
    for i in range(n // 2 - 1, -1, -1):
        sift_down(i, n)

    # 逐个将堆顶最大值换至末尾并恢复堆序
    for end in range(n - 1, 0, -1):
        arr[0], arr[end] = arr[end], arr[0]
        sift_down(0, end)
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 标准原地堆排序：Floyd O(n) 建堆 + 迭代 siftDown，严格 O(1) 额外空间
function heapSort(nums) {
  const arr = nums.slice();
  const n = arr.length;

  // 迭代下沉：在 [0, heapSize) 范围内维护大根堆性质
  function siftDown(root, heapSize) {
    while (true) {
      let largest = root;
      const left = 2 * root + 1;
      const right = 2 * root + 2;

      if (left < heapSize && arr[left] > arr[largest]) largest = left;
      if (right < heapSize && arr[right] > arr[largest]) largest = right;
      if (largest === root) break;

      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      root = largest;
    }
  }

  // 阶段 1：从倒数第一个非叶子节点自底向上 O(n) 建大根堆
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(i, n);
  }

  // 阶段 2：反复把堆顶最大值换到末尾并缩窄堆大小
  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    siftDown(0, end);
  }
  return arr;
}

// 运行演示与自测断言
const demo = [4, 10, 3, 5, 1];
console.log("排序前:", demo, "排序后:", heapSort(demo));

const cases = [
  [],
  [7],
  [5, 5, 5, 1, 5],
  [9, -3, 0, 14, -8, 2, 2],
  [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
];
const ok = cases.every((c) => {
  const got = heapSort(c);
  const exp = c.slice().sort((a, b) => a - b);
  return JSON.stringify(got) === JSON.stringify(exp);
});
console.log(ok ? "✅ 标准原地堆排序全部自测通过" : "❌ 自测失败，请检查边界条件");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function heapSort(nums: number[]): number[] {
  const arr = [...nums];
  const n = arr.length;

  const siftDown = (root: number, heapSize: number): void => {
    while (true) {
      let largest = root;
      const left = 2 * root + 1;
      const right = 2 * root + 2;
      if (left < heapSize && arr[left] > arr[largest]) largest = left;
      if (right < heapSize && arr[right] > arr[largest]) largest = right;
      if (largest === root) break;
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      root = largest;
    }
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(i, n);
  }
  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    siftDown(0, end);
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class HeapSortBasic {
    public static int[] heapSort(int[] nums) {
        int[] arr = nums.clone();
        int n = arr.length;

        for (int i = n / 2 - 1; i >= 0; i--) {
            siftDown(arr, i, n);
        }
        for (int end = n - 1; end > 0; end--) {
            swap(arr, 0, end);
            siftDown(arr, 0, end);
        }
        return arr;
    }

    private static void siftDown(int[] arr, int root, int heapSize) {
        while (true) {
            int largest = root;
            int left = 2 * root + 1;
            int right = 2 * root + 2;
            if (left < heapSize && arr[left] > arr[largest]) largest = left;
            if (right < heapSize && arr[right] > arr[largest]) largest = right;
            if (largest == root) break;
            swap(arr, root, largest);
            root = largest;
        }
    }

    private static void swap(int[] arr, int i, int j) {
        int tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

void siftDown(std::vector<int>& arr, int root, int heapSize) {
    while (true) {
        int largest = root;
        int left = 2 * root + 1;
        int right = 2 * root + 2;
        if (left < heapSize && arr[left] > arr[largest]) largest = left;
        if (right < heapSize && arr[right] > arr[largest]) largest = right;
        if (largest == root) break;
        std::swap(arr[root], arr[largest]);
        root = largest;
    }
}

std::vector<int> heapSort(std::vector<int> arr) {
    int n = static_cast<int>(arr.size());
    for (int i = n / 2 - 1; i >= 0; --i) {
        siftDown(arr, i, n);
    }
    for (int end = n - 1; end > 0; --end) {
        std::swap(arr[0], arr[end]);
        siftDown(arr, 0, end);
    }
    return arr;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func siftDown(arr []int, root, heapSize int) {
	for {
		largest := root
		left := 2*root + 1
		right := 2*root + 2
		if left < heapSize && arr[left] > arr[largest] {
			largest = left
		}
		if right < heapSize && arr[right] > arr[largest] {
			largest = right
		}
		if largest == root {
			break
		}
		arr[root], arr[largest] = arr[largest], arr[root]
		root = largest
	}
}

func heapSort(nums []int) []int {
	arr := append([]int(nil), nums...)
	n := len(arr)
	for i := n/2 - 1; i >= 0; i-- {
		siftDown(arr, i, n)
	}
	for end := n - 1; end > 0; end-- {
		arr[0], arr[end] = arr[end], arr[0]
		siftDown(arr, 0, end)
	}
	return arr
}

func main() {
	fmt.Println(heapSort([]int{4, 10, 3, 5, 1}))
}
```

</details>


跑通标准版之后，我们立刻把堆排序的另一项王牌技能练出来。

### 2、再写局部堆排序快速提取前 K 大

如果业务只需要「按从大到小整齐排好的前 $K$ 名榜单」（比如面试鸭热门题库按热度排前 10 题），我们压根没必要把剩下的 $n - K$ 个元素也全部弹出下沉。先花 $O(n)$ 自底向上建成大根堆，接着只循环弹出 $K$ 次堆顶收集到结果列表，总耗时直接降到 $O(n + K \log n)$。

#### 💻 局部堆排序提取有序前 K 大（O(n + K log n)）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def partial_heap_top_k(nums: List[int], k: int) -> List[int]:
    n = len(nums)
    limit = min(max(0, k), n)
    if limit == 0:
        return []
    arr = nums[:]

    def sift_down(root: int, heap_size: int) -> None:
        while True:
            largest = root
            left = 2 * root + 1
            right = 2 * root + 2
            if left < heap_size and arr[left] > arr[largest]:
                largest = left
            if right < heap_size and arr[right] > arr[largest]:
                largest = right
            if largest == root:
                break
            arr[root], arr[largest] = arr[largest], arr[root]
            root = largest

    for i in range(n // 2 - 1, -1, -1):
        sift_down(i, n)

    top_k: List[int] = []
    heap_size = n
    for _ in range(limit):
        top_k.append(arr[0])
        heap_size -= 1
        if heap_size > 0:
            arr[0] = arr[heap_size]
            sift_down(0, heap_size)
    return top_k
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 局部堆排序：O(n) 建堆 + 仅弹出 K 次堆顶，直接返回严格降序的 Top-K 榜单
function partialHeapTopK(nums, k) {
  const n = nums.length;
  const limit = Math.min(Math.max(0, k), n);
  if (limit === 0) return [];
  const arr = nums.slice();

  function siftDown(root, heapSize) {
    while (true) {
      let largest = root;
      const left = 2 * root + 1;
      const right = 2 * root + 2;
      if (left < heapSize && arr[left] > arr[largest]) largest = left;
      if (right < heapSize && arr[right] > arr[largest]) largest = right;
      if (largest === root) break;
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      root = largest;
    }
  }

  // O(n) 自底向上建大根堆
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(i, n);
  }

  // 只执行 limit 次提取，不浪费时间排序剩余 n - k 个元素
  const topK = [];
  let heapSize = n;
  for (let step = 0; step < limit; step++) {
    topK.push(arr[0]);
    heapSize--;
    if (heapSize > 0) {
      arr[0] = arr[heapSize];
      siftDown(0, heapSize);
    }
  }
  return topK;
}

// 运行演示与自测断言
const scores = [62, 98, 75, 100, 84, 91, 55, 88, 98, 43];
const top4 = partialHeapTopK(scores, 4);
console.log("全部成绩:", scores);
console.log("局部堆排序有序 Top-4:", top4);

const ok =
  JSON.stringify(top4) === JSON.stringify([100, 98, 98, 91]) &&
  JSON.stringify(partialHeapTopK([3, 1, 2], 0)) === JSON.stringify([]) &&
  JSON.stringify(partialHeapTopK([3, 1, 2], 10)) === JSON.stringify([3, 2, 1]);
console.log(ok ? "✅ 局部堆排序有序 Top-K 全部自测通过" : "❌ 自测失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function partialHeapTopK(nums: number[], k: number): number[] {
  const n = nums.length;
  const limit = Math.min(Math.max(0, k), n);
  if (limit === 0) return [];
  const arr = [...nums];

  const siftDown = (root: number, heapSize: number): void => {
    while (true) {
      let largest = root;
      const left = 2 * root + 1;
      const right = 2 * root + 2;
      if (left < heapSize && arr[left] > arr[largest]) largest = left;
      if (right < heapSize && arr[right] > arr[largest]) largest = right;
      if (largest === root) break;
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      root = largest;
    }
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(i, n);

  const topK: number[] = [];
  let heapSize = n;
  for (let step = 0; step < limit; step++) {
    topK.push(arr[0]);
    heapSize--;
    if (heapSize > 0) {
      arr[0] = arr[heapSize];
      siftDown(0, heapSize);
    }
  }
  return topK;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class PartialHeapTopK {
    public static int[] partialHeapTopK(int[] nums, int k) {
        int n = nums.length;
        int limit = Math.min(Math.max(0, k), n);
        if (limit == 0) return new int[0];
        int[] arr = nums.clone();

        for (int i = n / 2 - 1; i >= 0; i--) {
            siftDown(arr, i, n);
        }

        int[] topK = new int[limit];
        int heapSize = n;
        for (int step = 0; step < limit; step++) {
            topK[step] = arr[0];
            heapSize--;
            if (heapSize > 0) {
                arr[0] = arr[heapSize];
                siftDown(arr, 0, heapSize);
            }
        }
        return topK;
    }

    private static void siftDown(int[] arr, int root, int heapSize) {
        while (true) {
            int largest = root;
            int left = 2 * root + 1;
            int right = 2 * root + 2;
            if (left < heapSize && arr[left] > arr[largest]) largest = left;
            if (right < heapSize && arr[right] > arr[largest]) largest = right;
            if (largest == root) break;
            int tmp = arr[root];
            arr[root] = arr[largest];
            arr[largest] = tmp;
            root = largest;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>
#include <vector>

std::vector<int> partialHeapTopK(std::vector<int> arr, int k) {
    int n = static_cast<int>(arr.size());
    int limit = std::min(std::max(0, k), n);
    if (limit == 0) return {};

    auto siftDown = [&](int root, int heapSize) {
        while (true) {
            int largest = root;
            int left = 2 * root + 1;
            int right = 2 * root + 2;
            if (left < heapSize && arr[left] > arr[largest]) largest = left;
            if (right < heapSize && arr[right] > arr[largest]) largest = right;
            if (largest == root) break;
            std::swap(arr[root], arr[largest]);
            root = largest;
        }
    };

    for (int i = n / 2 - 1; i >= 0; --i) siftDown(i, n);

    std::vector<int> topK;
    topK.reserve(limit);
    int heapSize = n;
    for (int step = 0; step < limit; ++step) {
        topK.push_back(arr[0]);
        --heapSize;
        if (heapSize > 0) {
            arr[0] = arr[heapSize];
            siftDown(0, heapSize);
        }
    }
    return topK;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func partialHeapTopK(nums []int, k int) []int {
	n := len(nums)
	if k <= 0 || n == 0 {
		return nil
	}
	if k > n {
		k = n
	}
	arr := append([]int(nil), nums...)

	siftDown := func(root, heapSize int) {
		for {
			largest := root
			left := 2*root + 1
			right := 2*root + 2
			if left < heapSize && arr[left] > arr[largest] {
				largest = left
			}
			if right < heapSize && arr[right] > arr[largest] {
				largest = right
			}
			if largest == root {
				break
			}
			arr[root], arr[largest] = arr[largest], arr[root]
			root = largest
		}
	}

	for i := n/2 - 1; i >= 0; i-- {
		siftDown(i, n)
	}

	topK := make([]int, 0, k)
	heapSize := n
	for step := 0; step < k; step++ {
		topK = append(topK, arr[0])
		heapSize--
		if heapSize > 0 {
			arr[0] = arr[heapSize]
			siftDown(0, heapSize)
		}
	}
	return topK
}

func main() {
	fmt.Println(partialHeapTopK([]int{62, 98, 75, 100, 84, 91, 55, 88}, 4))
}
```

</details>


运行这段代码可以看到，无论原数组多大，只提取前 $K$ 大时根本不会浪费时间去排后面那一大截落选数据，而且交付的 Top-K 榜单天生就是严格有序的，刚好补上了 [快速选择](https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 返回无序 Top-K 的另一半拼图。

## 常见变种与下一步学习路线

工业界为了缓解普通二叉堆缓存命中率偏低的短板，演化出了几个很酷的实战变种。

第一种是 **d 叉堆排序（d-ary Heap Sort，常见 4 叉堆）**。把每个父节点从 2 个孩子改成 4 个孩子，树高直接砍掉一半（从 $\log_2 n$ 降到 $\log_4 n$），并且 4 个紧挨着的孩子刚好落进同一条 CPU 缓存行里，能显著减少缓存未命中次数，在部分高频引擎里速度优于传统二叉堆排序。

第二种是 **Bottom-Up Heapsort（自底向上优化堆排）**。传统下沉每降一层要做 2 次比较（先比左右孩子谁大，再比大孩子和当前值谁大）；优化版直接沿着较大孩子一路冲到底部再往回找正确落点，把第二阶段的比较次数从 $2n \log_2 n$ 砍到接近 $n \log_2 n$，大幅缩小了和快排的常数差距。

第三种是 **平滑排序（Smoothsort）**，由图灵奖得主 Dijkstra 发明，用莱昂纳多堆替代普通二叉堆，在保持最坏 $O(n \log n)$ 和 $O(1)$ 空间的前提下，让原本接近有序的数据最快能跑到 $O(n)$。

学完堆排序之后，推荐顺着下面这条路线继续打通排序与堆专题。

第一步立刻把 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 吃透，掌握动态流式插入、删除以及懒删除技巧。

第二步进入非比较排序的世界，学习打破 $\Omega(n \log n)$ 下界的 [计数排序](https://algo.codefather.cn/algorithms/sorting/countingSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[桶排序](https://algo.codefather.cn/algorithms/sorting/bucketSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [基数排序](https://algo.codefather.cn/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第三步趁热打铁刷两道堆与排序高频真题，先用 [数组中的第 K 个最大元素](https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 分别体验堆解法与快速选择解法，再挑战 [数据流的中位数](https://algo.codefather.cn/problems/295-find-median-from-data-stream?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [合并 K 个升序链表](https://algo.codefather.cn/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把堆在动态最值场景里的威力彻底发挥出来。

## 配套 LeetCode 真题

- [#912 排序数组](https://leetcode.cn/problems/sort-an-array/) (Medium)
- [#215 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) (Medium)
- [#23 合并 K 个升序链表](https://leetcode.cn/problems/merge-k-sorted-lists/) (Hard)
- [#295 数据流的中位数](https://leetcode.cn/problems/find-median-from-data-stream/) (Hard)

## 常见问题 (FAQ)

**Q: 堆排序为什么叫「原地排序」，明明画出来是一棵二叉树，不占额外空间吗？**

因为二叉堆属于完全二叉树，节点按层从左到右紧凑排列，没有任何空洞，直接就能映射到原数组的连续下标里（下标 i 的左孩子固定是 2i + 1，右孩子是 2i + 2）。整个过程根本不用创建树节点对象，也不用开辅助数组，只要 siftDown 用循环实现，额外空间就严格是 O(1)。

**Q: 如果输入数组本来就是完全有序的，堆排序会变快吗？**

不会变快，甚至可能略慢一点。无论原数组是否已经升序，堆排序都必须先把它调整成父大子小的大根堆（把大数全搬到前面），然后再逐个把堆顶换回末尾并下沉恢复堆序，最好和最坏时间复杂度都死死卡在 O(n log n)，缺乏插入排序或 TimSort 那样的自适应提速能力。

**Q: C++ 的 std::sort 为什么不直接全用堆排序，非要搞一套 Introsort 混合方案？**

这是在「平均极致速度」和「最坏绝对安全」之间做的工程平衡。常规数据下快速排序因为顺序扫描缓存命中极高，能比堆排序快两三倍；但快排害怕极端输入退化成 O(n²)。Introsort 平时全靠快排飙车，只在递归层数异常加深时才请堆排序出马兜底，从而兼得快排的速度与堆排的最坏保障。

**Q: 能不能用最小的三元素例子证明堆排序是不稳定排序？**

拿 [5a, 5b, 1] 走一遍升序堆排序就能一眼看清。它本身已经满足大根堆条件，第一轮直接把堆顶 5a 与末尾元素 1 交换变成 [1, 5b | 5a]，对前两格下沉得到 [5b, 1 | 5a]，第二轮交换后最终结果变成 [1, 5b, 5a]。原本排在前面的 5a 最终落在了 5b 后面，稳定性被破坏。

**Q: 堆排序和 LeetCode 里常用的 PriorityQueue（优先队列）求 Top-K 有什么区别？**

两者的底层数据结构都是二叉堆，核心操作都是 siftDown 下沉。完整堆排序是在原数组上建大小为 n 的堆并排出全部有序元素，耗时 O(n log n)、空间 O(1)；而流式 Top-K 是在外部维护一个容量仅为 K 的小根堆，每来一个新数只和堆顶比大小，适合数据装不进内存或持续流入的场景，耗时 O(n log K)、空间 O(K)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
