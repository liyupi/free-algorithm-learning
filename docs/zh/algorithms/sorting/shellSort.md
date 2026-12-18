# 希尔排序 (Shell Sort)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/shellSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

希尔排序又叫缩小增量排序，是插入排序的跨步升级版。它先按较大步长 gap 把数组分成若干交错子序列各自做插入排序，让远离目标位置的元素大步跳跃，再逐步缩小 gap 直到 1 完成精细收尾。

它是计算机历史上第一个冲破 O(n²) 魔咒的排序算法，全程原地运行只占 O(1) 额外空间且完全不用递归栈，搭配 Knuth 或 Ciura 增量序列时平均复杂度可达约 O(n^1.3)；代价是跨组远距离跳跃会破坏排序稳定性，时间复杂度高度依赖增量序列的选择。

在内存和调用栈极度受限的嵌入式固件、单片机和精简内核工具里，只需十几行代码的希尔排序至今依然实用。记住「先迈大步粗调，再迈小步精修」这条核心直觉，你就能一眼看透它怎么把插入排序的最坏倒序噩梦变成最拿手的近乎有序美梦。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n^1.3)` | `O(1)` | `O(n²)` |

![希尔排序 Whiteboard Diagram](../../../../assets/whiteboard/shellSort-zh.jpg)

## 一份倒序榜单暴露的挪步痛点

前面夸完 [插入排序](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 对基本有序的数据快得飞起，可鱼皮拿一份完全倒序的成绩榜单 `[8, 5, 9, 2, 6, 1]` 一测，插入排序立马现出原形。

排在最末尾的最小值 `1` 想回到下标 `0`，可标准插入排序一次只肯跟紧挨着的左邻居比较，每回只能往前挪 1 格，走完这趟长征得吭哧吭哧平移 $n - 1$ 次。

1959 年计算机科学家 Donald Shell 盯着这个痛点灵机一动。既然插入排序在「基本有序」时快到 $O(n)$，慢只慢在「一次挪 1 格」消除逆序对太慢，那前半程干脆**迈大步跳着做插入排序**不就行了？

只要先让躲在数组后半截的小数字几大步蹦到前排，顺手把大数字甩到后排，等整份数组变得差不多有序了，再跑一轮步长为 `1` 的纯正插入排序收尾，问题迎刃而解！

## 缩小增量到底是怎么分组的

希尔排序（Shell Sort）的唯一新增零件，就是一个从大往小逐步缩小的步长变量 `gap`（也叫增量）。

![步长为 gap 的交错原地扫描无需额外开辟子数组](../../../../assets/whiteboard/shellSort-gap-groups-zh.jpg)

举个直观的例子，拿到 6 个数字 `[8, 5, 9, 2, 6, 1]`，我们先把初始步长设成长度的一半 `gap = 3`。这意味着下标相距 `3` 的元素被划进同一条快车道，也就是下标 `(0, 3)` 一组、`(1, 4)` 一组、`(2, 5)` 一组，每组内部各自做一次插入排序。

| 步长 `gap` | 交错分组与各组内部插排结果 | 本轮结束后的完整数组 |
| --- | --- | --- |
| `gap = 3` | 组 0 `[8, 2]` 变 `[2, 8]`，组 1 `[5, 6]` 不变，组 2 `[9, 1]` 变 `[1, 9]` | `[2, 5, 1, 8, 6, 9]` |
| `gap = 1` | 全数组直接做标准插入排序，`1` 移到 `0` 号位，`6` 插到 `8` 之前 | `[1, 2, 5, 6, 8, 9]` |

对比一下 `gap = 3` 刚结束时的 `[2, 5, 1, 8, 6, 9]`，原本缩在末尾的 `1` 和 `2` 一步就蹿到了前半段，原本堵在开头的 `8` 和 `9` 一步退到了后半段。到了 `gap = 1` 收尾轮，整个数组已经高度接近有序，只挪动了寥寥几格就大功告成！

从逆序对的角度算一笔账更震撼。前面讲冒泡排序时说过，相邻交换一次顶多消掉 1 个逆序对；而希尔排序在步长为 `gap` 时做一次跨步挪动，一口气最多可以消除 `2 * gap - 1` 个逆序对，效率跃升根本不在一个量级。

## 增量序列选不好照样掉进 $O(n^2)$

**希尔排序是计算机史上第一个打破简单排序 $O(n^2)$ 魔咒的算法，但它的真实快慢和 `gap` 怎么缩小息息相关。**

![折半序列的奇偶下标隔绝陷阱对比 Knuth 互质增量混合效果](../../../../assets/whiteboard/shellSort-gap-sequences-zh.jpg)

最朴素的写法是 Shell 本人当年提出的一直折半序列 `n/2, n/4, ..., 1`。这套写法好懂好记，可藏着一个隐蔽毛病。如果数组长度是 2 的幂（比如 8、16、1024），`gap` 在缩到 `1` 之前全是偶数！这会导致所有**偶数下标**元素始终只跟偶数下标比，所有**奇数下标**元素始终只跟奇数下标比，两边老死不相往来。

比如像 `[2, 1, 4, 3, 6, 5, 8, 7]` 的变体（把大数全放偶数位、小数全放奇数位），直到 `gap = 1` 那一轮两拨元素才第一次碰面，最坏时间复杂度依然会被卡回 $O(n^2)$！

为了打破奇偶下标隔绝，数学家和工程师发明了更科学的互质增量序列。

| 增量序列名称 | 生成公式与典型值 | 最坏时间复杂度 | 实战平均表现 |
| --- | --- | --- | --- |
| Shell 折半序列 | `n/2, n/4, ..., 1` | $O(n^2)$ | 约 $O(n^{1.5})$，易受奇偶分布影响 |
| Hibbard 序列 | $2^k - 1$（`1, 3, 7, 15, 31...`） | $O(n^{1.5})$ | 明显消除奇偶隔离 |
| Knuth 序列 | $(3^k - 1)/2$（`1, 4, 13, 40, 121...`） | $O(n^{1.5})$ | 约 $O(n^{1.25} \sim n^{1.3})$，编码极简 |
| Sedgewick / Ciura 序列 | Ciura 经验值 `1, 4, 10, 23, 57, 132, 301, 701` | $O(n^{4/3})$（Sedgewick） | 工业实战速度最快 |

另外别忘检查**稳定性**。因为元素会被拆进不同步长小组里跨距离跳跃，相等元素可能直接错位。拿 4 个数 `[3, 5a, 5b, 1]` 在 `gap = 2` 下跑一遍就能当场抓包。下标 `(0, 2)` 的 `[3, 5b]` 保持不动，下标 `(1, 3)` 的 `[5a, 1]` 排成 `[1, 5a]`，整组立刻变成 `[3, 1, 5b, 5a]`。接着 `gap = 1` 排完得到 `[1, 3, 5b, 5a]`，原本靠前的 `5a` 已经跑到了 `5b` 后面，铁证说明希尔排序是**不稳定排序**。

## 真实工程里谁还在用希尔排序

到了十万级以上大规模数组，[快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的 $O(n \log n)$ 优势无可争议。可下面四个工程场景里，十几行就能写完的希尔排序依然相当能打。

第一个场景是**内存与栈空间极度吃紧的嵌入式固件与单片机**。不少工业控制芯片不允许递归（怕调用栈溢出宕机），也没有多余堆内存开归并缓冲数组。希尔排序全程纯迭代、辅助空间严格 $O(1)$、编译出来的指令体积只有几十字节，排几千条传感器采样值轻松够用。

第二个场景是**精简 C 标准库与操作系统内核早期模块**。像面向嵌入式 Linux 的轻量化 C 库 uClibc 的早期实现和部分无堆环境工具函数，就采用希尔排序作为零依赖、零动态分配的内置排序方案。

第三个场景是**中等规模数组的轻量脚本与算法原型**。当你手头只需要排几千条数字且不在乎稳定性，又不想手写复杂的快排三路分区或堆下沉时，十几行 Knuth 希尔排序写起来几乎不会出错，实测速度也能甩开普通插入排序一大截。

第四个场景是**算法设计里的「降维预处理」思维**。希尔排序教会工程师一个非常通用的优化套路，先把最坏输入低成本改造成算法最擅长的形态（基本有序），再放行原本在好形态下接近线性的简单算法收尾。

## 希尔排序和插入排序、快排怎么比

对比 [插入排序](https://algo.codefather.cn/algorithms/sorting/insertionSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，希尔排序的代码改动简直小到不可思议，你不需要真的去新建 `gap` 个子数组，只需要把标准插入排序代码里的 `1` 统统换成 `gap`，再在最外层包一层缩小 `gap` 的循环即可。代价比插入排序多了一个「不稳定」属性，换来的是中等规模数据上数倍甚至几十倍的速度飞跃。

对比 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [堆排序](https://algo.codefather.cn/algorithms/sorting/heapSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，当数据规模迈过几万甚至百万大关时，$O(n \log n)$ 会稳稳反超希尔排序的 $O(n^{1.3})$。因此大规模通用内存排序依然首选快排或内省排序，希尔排序则牢牢守住「极简代码 + 零递归栈 + 中小规模原地排序」这块自留地。

## 动手实现折半基础版与 Knuth 增量优化版

接下来我们照例分两步亲手写代码。先写出最直观的折半增量基础版，顺便在代码里跑一遍 `[3, 5a, 5b, 1]` 亲眼验证不稳定性；再升级成工程里更推荐的 Knuth 增量序列版，对比两者在大数组上的搬移次数差距。

![希尔排序在 (3, 5a, 5b, 1) 上跨组跳跃导致相等元素错位](../../../../assets/whiteboard/shellSort-unstable-jump-zh.jpg)

### 1、先写基础折半增量希尔排序

盯紧内层循环结构，你会发现只要把 `gap` 代入 `1`，里面的代码和刚才写的标准插入排序一字不差！外层循环每次让 `gap = Math.floor(gap / 2)`，保证收敛到 `gap = 1` 完成全局有序。

#### 💻 基础折半增量希尔排序（含不稳定性验证）

<details open>
<summary><b>Python</b></summary>

```python
def shell_sort_basic(arr: list[int]) -> list[int]:
    n = len(arr)
    gap = n // 2
    while gap > 0:
        for i in range(gap, n):
            key = arr[i]
            j = i
            while j >= gap and arr[j - gap] > key:
                arr[j] = arr[j - gap]
                j -= gap
            arr[j] = key
        gap //= 2
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function shellSortBasic(arr) {
  const n = arr.length;
  let shifts = 0;
  // 从 n / 2 开始每次折半，直到 gap = 1 收尾
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const key = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > key) {
        arr[j] = arr[j - gap];
        j -= gap;
        shifts++;
      }
      arr[j] = key;
    }
  }
  return { result: arr, shifts };
}

function shellSortTagged(items) {
  const n = items.length;
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const key = items[i];
      let j = i;
      while (j >= gap && items[j - gap].val > key.val) {
        items[j] = items[j - gap];
        j -= gap;
      }
      items[j] = key;
    }
  }
  return items;
}

const sample = [8, 5, 9, 2, 6, 1];
const r1 = shellSortBasic(sample.slice());
const unstable = shellSortTagged([
  { val: 3, tag: "x" },
  { val: 5, tag: "a" },
  { val: 5, tag: "b" },
  { val: 1, tag: "y" },
]);

console.log("排序结果:", JSON.stringify(r1.result), "总平移次数:", r1.shifts);
console.log("不稳定性演示:", unstable.map((x) => x.val + x.tag).join(", "));

const ok =
  JSON.stringify(r1.result) === "[1,2,5,6,8,9]" &&
  JSON.stringify(shellSortBasic([]).result) === "[]" &&
  unstable[2].tag === "b" &&
  unstable[3].tag === "a";
console.log(ok ? "✅ 基础希尔排序与不稳定性反例全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function shellSortBasic(arr: number[]): number[] {
  const n = arr.length;
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const key = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > key) {
        arr[j] = arr[j - gap];
        j -= gap;
      }
      arr[j] = key;
    }
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class ShellSortBasic {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int gap = n / 2; gap > 0; gap /= 2) {
            for (int i = gap; i < n; i++) {
                int key = arr[i];
                int j = i;
                while (j >= gap && arr[j - gap] > key) {
                    arr[j] = arr[j - gap];
                    j -= gap;
                }
                arr[j] = key;
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

void shellSortBasic(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; ++i) {
            int key = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > key) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = key;
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func ShellSortBasic(arr []int) {
	n := len(arr)
	for gap := n / 2; gap > 0; gap /= 2 {
		for i := gap; i < n; i++ {
			key := arr[i]
			j := i
			for j >= gap && arr[j-gap] > key {
				arr[j] = arr[j-gap]
				j -= gap
			}
			arr[j] = key
		}
	}
}
```

</details>


点击运行看输出，你可以直观验证 `[3, 5a, 5b, 1]` 排序后变成了 `1, 3, 5b, 5a`，彻底告别死记硬背稳定性结论。

### 2、再升级成 Knuth 增量序列版

只需加三行代码，先把初始 `gap` 按 `gap = 3 * gap + 1` 推到小于 `n / 3` 的最大 Knuth 数（序列 `1, 4, 13, 40, 121...`），每轮结束后按 `gap = Math.floor(gap / 3)` 收缩回 `1`。由于相邻增量互质，彻底消除了偶奇下标隔绝陷阱。

#### 💻 Knuth 增量序列希尔排序（规避奇偶退化）

<details open>
<summary><b>Python</b></summary>

```python
def shell_sort_knuth(arr: list[int]) -> list[int]:
    n = len(arr)
    gap = 1
    while gap < n // 3:
        gap = 3 * gap + 1

    while gap >= 1:
        for i in range(gap, n):
            key = arr[i]
            j = i
            while j >= gap and arr[j - gap] > key:
                arr[j] = arr[j - gap]
                j -= gap
            arr[j] = key
        gap //= 3
    return arr
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function shellSortKnuth(arr) {
  const n = arr.length;
  let shifts = 0;
  // 生成不超过 n / 3 的最大 Knuth 步长：1, 4, 13, 40, 121...
  let gap = 1;
  while (gap < Math.floor(n / 3)) {
    gap = 3 * gap + 1;
  }

  while (gap >= 1) {
    for (let i = gap; i < n; i++) {
      const key = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > key) {
        arr[j] = arr[j - gap];
        j -= gap;
        shifts++;
      }
      arr[j] = key;
    }
    gap = Math.floor(gap / 3);
  }
  return { result: arr, shifts };
}

// 构造长度为 64 的奇偶对抗数组：偶数位全是大数，奇数位全是小数
const parityTrap = [];
for (let i = 0; i < 32; i++) {
  parityTrap.push(100 + i);
  parityTrap.push(i);
}

const rKnuth = shellSortKnuth(parityTrap.slice());
let isSorted = true;
for (let i = 1; i < rKnuth.result.length; i++) {
  if (rKnuth.result[i - 1] > rKnuth.result[i]) isSorted = false;
}

console.log("64 元素奇偶对抗数组 Knuth 平移次数:", rKnuth.shifts, "前 6 项:", JSON.stringify(rKnuth.result.slice(0, 6)));
console.log(isSorted && rKnuth.shifts < 400 ? "✅ Knuth 增量希尔排序自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function shellSortKnuth(arr: number[]): number[] {
  const n = arr.length;
  let gap = 1;
  while (gap < Math.floor(n / 3)) gap = 3 * gap + 1;

  while (gap >= 1) {
    for (let i = gap; i < n; i++) {
      const key = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > key) {
        arr[j] = arr[j - gap];
        j -= gap;
      }
      arr[j] = key;
    }
    gap = Math.floor(gap / 3);
  }
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class ShellSortKnuth {
    public static void sort(int[] arr) {
        int n = arr.length;
        int gap = 1;
        while (gap < n / 3) gap = 3 * gap + 1;

        while (gap >= 1) {
            for (int i = gap; i < n; i++) {
                int key = arr[i];
                int j = i;
                while (j >= gap && arr[j - gap] > key) {
                    arr[j] = arr[j - gap];
                    j -= gap;
                }
                arr[j] = key;
            }
            gap /= 3;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

void shellSortKnuth(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    int gap = 1;
    while (gap < n / 3) gap = 3 * gap + 1;

    while (gap >= 1) {
        for (int i = gap; i < n; ++i) {
            int key = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > key) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = key;
        }
        gap /= 3;
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package sortalgo

func ShellSortKnuth(arr []int) {
	n := len(arr)
	gap := 1
	for gap < n/3 {
		gap = 3*gap + 1
	}

	for gap >= 1 {
		for i := gap; i < n; i++ {
			key := arr[i]
			j := i
			for j >= gap && arr[j-gap] > key {
				arr[j] = arr[j-gap]
				j -= gap
			}
			arr[j] = key
		}
		gap /= 3
	}
}
```

</details>


运行上面这段代码，观察对抗分布数组下 Knuth 序列比折半序列少搬移了多少次元素，你会立刻体会到「选对增量序列」对希尔排序有多关键。

## 希尔排序的增量家族与衍生变种

除了折半序列和 Knuth 序列，学术界与工程界还打磨出了 **Hibbard 序列**（$2^k - 1$）、**Sedgewick 序列**（最坏严格压到 $O(n^{4/3})$）以及目前实测综合性能冠军 **Ciura 经验序列**（`[1, 4, 10, 23, 57, 132, 301, 701, 1750]`，超出部分按约 `2.25` 倍外推）。如果你在嵌入式项目里真要上线希尔排序，直接把 Ciura 序列硬编码成一个 15 个元素的常量数组就行，速度极其惊艳。

## 学完希尔排序后推荐继续学什么

冲破了 $O(n^2)$ 门槛之后，你的排序视野已经正式打开，接下来推荐一口气迈入真正主宰大厂面试与工业界标准库的 $O(n \log n)$ 分治双雄。

第一步马上学习 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，掌握严格保证 $O(n \log n)$ 且稳定的分治合并套路。

第二步紧接着攻克 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [分治算法思想](https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，彻底打通大厂排序面试的核心版图。

第三步动手去站内刷 [数组中的第 K 个最大元素](https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [合并区间](https://algo.codefather.cn/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把排序思维真正用到刷题实战里。

## 配套 LeetCode 真题

- [#912 排序数组](https://leetcode.cn/problems/sort-an-array/) (Medium)
- [#506 相对名次](https://leetcode.cn/problems/relative-ranks/) (Easy)
- [#1051 高度检查器](https://leetcode.cn/problems/height-checker/) (Easy)
- [#215 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) (Medium)

## 常见问题 (FAQ)

**Q: 希尔排序的时间复杂度为什么没有一个唯一的固定公式？**

因为希尔排序的运行效率强烈取决于你采用的增量序列（gap sequence）。朴素折半序列最坏会退化到 O(n²)，Hibbard 与 Knuth 序列把最坏压到 O(n^1.5) 且平均约 O(n^1.3)，Sedgewick 序列最坏可达 O(n^(4/3))。寻找理论上最优的通用增量序列甚至至今仍是算法分析里的开放难题。

**Q: 希尔排序怎么做到不开辟子数组就完成「分组插入排序」的？**

它采用交错扫描技巧。下标 i 从 gap 一路线性递增到 n - 1，每次对 arr[i] 往前找左邻居时不再减 1 而是减 gap（即比较 arr[j - gap]）。这种写法把原本分散在 gap 个小组里的插入排序交叉推进，既省掉了 O(n) 临时空间，又让循环极简且对 CPU 缓存更友好。

**Q: 能举一个极简反例证明希尔排序为什么是不稳定排序吗？**

拿 4 个元素 [3, 5a, 5b, 1] 即可证明。初始步长 gap = 2 时，偶数位 [3, 5b] 保持不变，奇数位 [5a, 1] 排序变成 [1, 5a]，整组变成 [3, 1, 5b, 5a]。随后 gap = 1 跑完得到 [1, 3, 5b, 5a]，原本在前的 5a 落在了 5b 后面。

**Q: 实战里如果真要写希尔排序，推荐选用哪一套增量序列？**

面试手写或者追求极简动态计算，推荐 Knuth 序列（3h + 1，即 1, 4, 13, 40, 121...），三行循环就能生成且平均速度接近 O(n^1.3)；如果是嵌入式工程追求极致实测速度，可以直接内置 Ciura 经验序列 [1, 4, 10, 23, 57, 132, 301, 701, 1750]。

**Q: 有了快速排序和归并排序，为什么还要学希尔排序？**

一方面它在栈空间和代码体积严苛受限的嵌入式、内核模块里依然有现实用武之地（零递归、O(1) 空间、十几行代码）；另一方面它揭示了算法演进里最关键的一步，如何通过打破「只比相邻元素」的局部限制，让原本 O(n²) 的插入排序脱胎换骨。

**Q: 希尔排序遇到本来就完全有序的数组，时间复杂度是多少？**

每一轮步长 gap 下，每个元素跟左邻居 arr[j - gap] 比一次发现已经有序就会立刻停止内层循环，单轮耗时 O(n)。因为增量序列通常包含 O(log n) 轮步长，所以希尔排序在最好情况下的时间复杂度约为 O(n log n)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
