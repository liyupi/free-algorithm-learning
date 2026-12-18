# 树状数组（Fenwick Tree） (Fenwick Tree (BIT))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

树状数组（Binary Indexed Tree，简称 BIT，也叫 Fenwick Tree）是一种巧用二进制位运算 `lowbit(x) = x & -x` 维护动态前缀和的轻量级数组结构。它只占与原数组等大的 $O(n)$ 空间，核心代码不到 15 行，就能以极小常数的 $O(\log n)$ 同时完成单点增减和任意区间求和。

实时成交额累计统计、算法面试里的「逆序对计数」与「右侧更小元素统计」，以及游戏动态抽奖加权采样，都能靠树状数组用极短代码跑出惊人速度。

零基础学树状数组，千万别被名字里的「树」吓住。第一时间牢记「下标必须从 1 开始」和「`lowbit(i)` 决定 `tree[i]` 管辖几格，查前缀左跳减、改单点右跳加」这两句口诀，15 行代码当场就能背下来并理解透。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

![树状数组（Fenwick Tree） Whiteboard Diagram](../../../../assets/whiteboard/binary-indexed-tree-zh.jpg)

## 从二进制规格货盘看懂树状数组

鱼皮帮朋友盘点仓库，库房里整齐排着 8 箱货物。如果每来一笔盘点请求都要把前 7 箱逐个搬上秤称重，一趟要称 7 次；可要是把每箱单独加个大号 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 管理台，又得白白多占 4 倍场地、写七八十行递归代码。

仓管员想了一个贼聪明的打包办法，把货物按「1 箱、2 箱、4 箱、8 箱」的二进制 2 的幂规格提前打捆并贴好总重标签。比如 `4` 号货盘记录 `1..4` 箱总重，`6` 号货盘记录 `5..6` 箱总重，`7` 号货盘记录第 `7` 箱自重。

现在老板来问「前 7 箱一共多重？」因为数字 `7` 的二进制是 `(0111)₂ = 4 + 2 + 1`，仓管员只要顺手把 `7 号(1箱) + 6 号(2箱) + 4 号(4箱)` 三个标签一相加，区区 3 步就算出答案！

树状数组（Fenwick Tree）正是把这套「按二进制拆分管辖长度」的绝活搬进了计算机内存里。它表面上只是一个和原数组一样长的普通一维数组 `tree[1..n]`，逻辑上却靠巧妙的下标跳跃织出了一张隐形树网。

## 一行位运算 lowbit 掌控全局

树状数组所有魔法的开关，都浓缩在 [位运算](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里极其著名的一行表达式上：

![二进制补码推导 lowbit(6) = 6 & -6 = 2 与区间管辖长度对应](../../../../assets/whiteboard/bit-lowbit-coverage-zh.jpg)

$$\text{lowbit}(x) = x \& (-x)$$

这行表达式到底算出来什么？它专门用来**提取正整数 $x$ 的二进制表示中，最右侧那个 `1` 以及后面所有 `0` 组成的 2 的幂**。

为什么 `x & -x` 能精准抠出最低位的 `1`？因为计算机用「补码」存放负数，`-x` 等价于把 `x` 按位取反再加 1（`~x + 1`）。拿 `x = 6` 现场验算一下，`6` 的二进制是 `0110`，按位取反变成 `1001`，再加 1 发生进位变成 `1010`。把 `0110` 和 `1010` 做按位与（`&`），前面所有高位全被取反抵消成了 `0`，唯独最右边那个 `1` 留了下来，结果正好是 `0010`，也就是 `2`！

再试两个数就彻底有画面感了。`lowbit(7) = lowbit(0111₂) = 1`，`lowbit(4) = lowbit(0100₂) = 4`，`lowbit(8) = lowbit(1000₂) = 8`。

树状数组规定：**数组下标必须从 `1` 开始，且 `tree[i]` 专门负责保存以 `i` 结尾、长度恰好为 `lowbit(i)` 的连续区间总和**，也就是闭区间 `[i - lowbit(i) + 1, i]` 的和。

| 节点位置 | 二进制表示 | `lowbit(i)` | `tree[i]` 管辖的原数组区间 |
| --- | --- | --- | --- |
| `tree[1]` | `0001` | `1` | `a[1..1]`（长 1） |
| `tree[2]` | `0010` | `2` | `a[1..2]`（长 2） |
| `tree[3]` | `0011` | `1` | `a[3..3]`（长 1） |
| `tree[4]` | `0100` | `4` | `a[1..4]`（长 4） |
| `tree[5]` | `0101` | `1` | `a[5..5]`（长 1） |
| `tree[6]` | `0110` | `2` | `a[5..6]`（长 2） |
| `tree[7]` | `0111` | `1` | `a[7..7]`（长 1） |
| `tree[8]` | `1000` | `8` | `a[1..8]`（长 8） |

**盯着表格里的管辖区间看三秒，你会惊奇地发现所有区间既不重叠、又无缝衔接，恰好用 $n$ 个格子就把全部动态前缀拼图备齐了！**

## 左跳查询前缀与右跳更新祖先

规则定好后，树状数组的查询和修改就只剩下两条短到离谱的三行 `for` 循环。

![树状数组左跳减 lowbit 查询前缀和与右跳加 lowbit 更新祖先路径](../../../../assets/whiteboard/bit-jump-paths-zh.jpg)

先看**查询前 `i` 个元素的总和 `prefixSum(i)`**。以查前 `7` 项为例，先拿走 `tree[7]`（它管 `a[7..7]`），然后把 `7` 减去自己的 `lowbit(7) = 1` 左跳到 `6`；拿走 `tree[6]`（它管 `a[5..6]`），再减去 `lowbit(6) = 2` 左跳到 `4`；拿走 `tree[4]`（它管 `a[1..4]`），再减去 `lowbit(4) = 4` 落到 `0` 结束！每跳一步都会扒掉二进制里最右边的 `1`，而一个 $n$ 以内的数二进制里最多只有 $\lfloor \log_2 n \rfloor + 1$ 个 `1`，所以查询永远是极快的 $O(\log n)$。想查任意闭区间 `[L, R]` 的和，直接做一次相减 `prefixSum(R) - prefixSum(L - 1)` 就到手了。

再看**给单点 `a[i]` 加上增量 `delta` 的 `add(i, delta)`**。哪些 `tree` 节点把 `a[i]` 盖在自己管辖区间里了呢？刚好是沿着「每次加上 `lowbit(i)`」一路向右往上爬的所有祖先！比如修改 `a[3]`，先改 `tree[3]`，接着 `3 + lowbit(3) = 4` 改 `tree[4]`，接着 `4 + lowbit(4) = 8` 改 `tree[8]`，超过总长 `n` 立刻停止。每一步都会让最低位的 `1` 进位左移，最多同样跳 $O(\log n)$ 次！

| 常见操作 | 核心循环动作 | 时间与空间复杂度 |
| --- | --- | --- |
| 线性建树 `build` | 遍历 `i = 1..n` 累加自身并直接传给直接父亲 `i + lowbit(i)` | 时间 $O(n)$ |
| 单点增减 `add(i, delta)` | `for (; i <= n; i += i & -i) tree[i] += delta` | 时间 $O(\log n)$ |
| 前缀求和 `prefixSum(i)` | `for (; i > 0; i -= i & -i) sum += tree[i]` | 时间 $O(\log n)$ |
| 任意区间和 `rangeSum(L, R)` | `prefixSum(R) - prefixSum(L - 1)` | 时间 $O(\log n)$ |
| 内存占用 | 仅需 1 个长度为 `n + 1` 的平铺数组，零递归栈 | 空间 $O(n)$ |

顺带揭秘一个特别香的技巧，如果你要拿一个现成数组初始化树状数组，没必要循环调用 $n$ 次 `add` 花 $O(n \log n)$。只要从小到大扫一遍 `i = 1..n`，先把 `tree[i] += nums[i - 1]`，再算一眼它的直接父节点 `p = i + (i & -i)`，如果 `p <= n` 就顺手把 `tree[p] += tree[i]` 往上交一份，**整棵树状数组只需严格 $O(n)$ 就能一步建好**！

## 企业级项目与大厂面试里的树状数组

树状数组因为没有递归调用、内存紧凑连续、代码极短，在高频工程与算法面试里非常吃香。

第一个典型工程场景是**实时金融成交额与广告消耗累计统计**。订单或点击事件每秒都在更新某个时间片或商户的增量，统计端又需要随时查询任意起止时间片的累计总额，用树状数组替代笨重的线段树能直接省掉四分之三内存，CPU 缓存命中率也极高。

第二个面试高频大杀器是**逆序对统计与「计算右侧小于当前元素的个数」**（LeetCode 315 / 493）。暴力双重循环比对需要 $O(n^2)$，而把原数组离散化映射到 `1..m` 之后，从右往左倒着扫描每个数 `x`，先用 `prefixSum(rank(x) - 1)` 在 $O(\log n)$ 内查出右边已经扫过的数里有几个比自己小，再调用 `add(rank(x), 1)` 把自己登记进去，瞬间把难题压到优雅的 $O(n \log n)$。

第三个巧妙场景是**游戏抽奖与推荐系统的动态加权随机采样**。当成千上万个奖品的权重会动态微调时，把权重放进树状数组就能实时拿到总权重 `total`，随机掷出一个 `1..total` 的目标值后，在树状数组上用二进制倍增 $O(\log n)$ 就能瞬间锁定命中的奖品编号。

第四个常被忽视的工程优势是**在极低延迟服务中充当轻量级动态区间和组件**。没有对象分配、没有垃圾回收压力、零函数递归开销，在 C++、Go、Rust 甚至高频 Node.js 服务里跑得飞快。

## 树状数组和线段树、前缀和怎么选

三者关系其实用两句话就能讲得明明白白。

对比 [静态前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，前缀和查区间是 $O(1)$ 但改单点要 $O(n)$；树状数组把查询退一小步到 $O(\log n)$，换来了单点修改从 $O(n)$ 暴降到 $O(\log n)$ 的巨大收益。

对比 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，有一句流传很广的选型口诀，**凡是树状数组能做的题，线段树全都能做；但线段树擅长的动态区间最值、区间赋值和复杂合并，基础树状数组扛不住。** 因为区间和满足「可减性」（`[L, R] = [1, R] - [1, L-1]`），而区间最大值减不出来。所以遇到纯单点改 + 区间和（或逆序对），闭眼优先上 15 行代码的树状数组；需要维护最值或通用区间操作，果断切线段树。更多维度对照请看 [线段树 vs 树状数组深度对比](https://algo.codefather.cn/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现树状数组与逆序对统计

下面这份 `FenwickTree` 同时包含了 $O(n)$ 线性建树、单点修改、区间求和，并且在底部顺手写了一段真实的「逆序对计数」自测用例。请务必留意代码里对外 `0` 下标与内部 `1` 下标的转换细节，千万不能把 `0` 直接喂给 `while (i <= n) i += i & -i`，否则 `0 & -0 === 0` 会直接死循环卡死程序！

#### 💻 树状数组核心实现（O(n) 建树、区间和与逆序对统计）

<details open>
<summary><b>Python</b></summary>

```python
class FenwickTree:
    def __init__(self, nums):
        self.n = len(nums)
        self.nums = list(nums)
        self.tree = [0] * (self.n + 1)
        # O(n) 线性建树
        for i in range(1, self.n + 1):
            self.tree[i] += nums[i - 1]
            parent = i + (i & -i)
            if parent <= self.n:
                self.tree[parent] += self.tree[i]

    def add(self, i: int, delta: int) -> None:
        while i <= self.n:
            self.tree[i] += delta
            i += i & -i

    def set(self, index0: int, new_val: int) -> None:
        delta = new_val - self.nums[index0]
        self.nums[index0] = new_val
        self.add(index0 + 1, delta)

    def prefix_sum(self, i: int) -> int:
        total = 0
        while i > 0:
            total += self.tree[i]
            i -= i & -i
        return total

    def range_sum(self, left0: int, right0: int) -> int:
        return self.prefix_sum(right0 + 1) - self.prefix_sum(left0)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class FenwickTree {
  constructor(numsOrSize) {
    if (Array.isArray(numsOrSize)) {
      this.n = numsOrSize.length;
      this.nums = numsOrSize.slice();
      this.tree = new Array(this.n + 1).fill(0);
      // O(n) 线性建树：每个位置累加自身并顺手交给直接父节点 i + lowbit(i)
      for (let i = 1; i <= this.n; i++) {
        this.tree[i] += numsOrSize[i - 1];
        const parent = i + (i & -i);
        if (parent <= this.n) this.tree[parent] += this.tree[i];
      }
    } else {
      this.n = numsOrSize;
      this.nums = new Array(this.n).fill(0);
      this.tree = new Array(this.n + 1).fill(0);
    }
  }

  // O(log n) 1 下标单点增加 delta：向右跳 i += lowbit(i)
  add(i, delta) {
    for (; i <= this.n; i += i & -i) {
      this.tree[i] += delta;
    }
  }

  // 0 下标单点覆写为新值（自动转差值 delta）
  set(index0, newVal) {
    const delta = newVal - this.nums[index0];
    this.nums[index0] = newVal;
    this.add(index0 + 1, delta);
  }

  // O(log n) 1 下标前缀和 [1..i]：向左跳 i -= lowbit(i)
  prefixSum(i) {
    let sum = 0;
    for (; i > 0; i -= i & -i) {
      sum += this.tree[i];
    }
    return sum;
  }

  // O(log n) 0 下标闭区间和 [left..right]
  rangeSum(left0, right0) {
    return this.prefixSum(right0 + 1) - this.prefixSum(left0);
  }
}

// 实战应用：离散化 + 树状数组 O(n log n) 计算数组逆序对总数
function countInversions(arr) {
  const sorted = [...new Set(arr)].sort((a, b) => a - b);
  const rank = new Map(sorted.map((v, idx) => [v, idx + 1]));
  const bit = new FenwickTree(sorted.length);
  let inversions = 0;
  for (let i = arr.length - 1; i >= 0; i--) {
    const r = rank.get(arr[i]);
    inversions += bit.prefixSum(r - 1);
    bit.add(r, 1);
  }
  return inversions;
}

// 运行演示与自测
const bit = new FenwickTree([3, 2, 5, 1, 4, 6]);
const before = bit.rangeSum(1, 4); // 2 + 5 + 1 + 4 = 12
bit.set(3, 10); // 把下标 3 的 1 改成 10 -> [3, 2, 5, 10, 4, 6]
const after = bit.rangeSum(1, 4); // 2 + 5 + 10 + 4 = 21
const inv = countInversions([5, 2, 6, 1]); // (5,2),(5,1),(2,1),(6,1) = 4
console.log("修改前 [1..4] 和:", before, "修改后 [1..4] 和:", after);
console.log("数组 [5, 2, 6, 1] 逆序对总数:", inv);
console.log(before === 12 && after === 21 && inv === 4 ? "✅ 树状数组区间和与逆序对统计全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class FenwickTree {
  private n: number;
  private nums: number[];
  private tree: number[];

  constructor(nums: number[]) {
    this.n = nums.length;
    this.nums = nums.slice();
    this.tree = new Array<number>(this.n + 1).fill(0);
    for (let i = 1; i <= this.n; i++) {
      this.tree[i] += nums[i - 1];
      const p = i + (i & -i);
      if (p <= this.n) this.tree[p] += this.tree[i];
    }
  }

  add(i: number, delta: number): void {
    for (; i <= this.n; i += i & -i) this.tree[i] += delta;
  }

  set(index0: number, newVal: number): void {
    const delta = newVal - this.nums[index0];
    this.nums[index0] = newVal;
    this.add(index0 + 1, delta);
  }

  prefixSum(i: number): number {
    let sum = 0;
    for (; i > 0; i -= i & -i) sum += this.tree[i];
    return sum;
  }

  rangeSum(left0: number, right0: number): number {
    return this.prefixSum(right0 + 1) - this.prefixSum(left0);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class FenwickTree {
    private final int n;
    private final int[] nums;
    private final long[] tree;

    public FenwickTree(int[] nums) {
        this.n = nums.length;
        this.nums = nums.clone();
        this.tree = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            tree[i] += nums[i - 1];
            int p = i + (i & -i);
            if (p <= n) tree[p] += tree[i];
        }
    }

    public void add(int i, long delta) {
        for (; i <= n; i += i & -i) tree[i] += delta;
    }

    public void set(int index0, int newVal) {
        int delta = newVal - nums[index0];
        nums[index0] = newVal;
        add(index0 + 1, delta);
    }

    public long prefixSum(int i) {
        long sum = 0;
        for (; i > 0; i -= i & -i) sum += tree[i];
        return sum;
    }

    public long rangeSum(int left0, int right0) {
        return prefixSum(right0 + 1) - prefixSum(left0);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class FenwickTree {
    int n;
    std::vector<int> nums;
    std::vector<long long> tree;

public:
    explicit FenwickTree(const std::vector<int>& arr)
        : n((int)arr.size()), nums(arr), tree(n + 1, 0) {
        for (int i = 1; i <= n; ++i) {
            tree[i] += arr[i - 1];
            int p = i + (i & -i);
            if (p <= n) tree[p] += tree[i];
        }
    }

    void add(int i, long long delta) {
        for (; i <= n; i += i & -i) tree[i] += delta;
    }

    void set(int index0, int newVal) {
        long long delta = (long long)newVal - nums[index0];
        nums[index0] = newVal;
        add(index0 + 1, delta);
    }

    long long prefixSum(int i) const {
        long long sum = 0;
        for (; i > 0; i -= i & -i) sum += tree[i];
        return sum;
    }

    long long rangeSum(int left0, int right0) const {
        return prefixSum(right0 + 1) - prefixSum(left0);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type FenwickTree struct {
	n    int
	nums []int
	tree []int64
}

func NewFenwickTree(arr []int) *FenwickTree {
	n := len(arr)
	ft := &FenwickTree{
		n:    n,
		nums: append([]int(nil), arr...),
		tree: make([]int64, n+1),
	}
	for i := 1; i <= n; i++ {
		ft.tree[i] += int64(arr[i-1])
		if p := i + (i & -i); p <= n {
			ft.tree[p] += ft.tree[i]
		}
	}
	return ft
}

func (ft *FenwickTree) Add(i int, delta int64) {
	for ; i <= ft.n; i += i & -i {
		ft.tree[i] += delta
	}
}

func (ft *FenwickTree) Set(index0, newVal int) {
	delta := int64(newVal - ft.nums[index0])
	ft.nums[index0] = newVal
	ft.Add(index0+1, delta)
}

func (ft *FenwickTree) PrefixSum(i int) int64 {
	var sum int64
	for ; i > 0; i -= i & -i {
		sum += ft.tree[i]
	}
	return sum
}

func (ft *FenwickTree) RangeSum(left0, right0 int) int64 {
	return ft.PrefixSum(right0+1) - ft.PrefixSum(left0)
}
```

</details>


## 常见变种与下一步路线

千万别以为树状数组只能做「单点改 + 区间和」。结合 [差分数组](https://algo.codefather.cn/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 思想之后，往树状数组里存差分数组就能立刻解锁「**区间批量加 + 单点查询**」；再用两个树状数组分别维护 $d_i$ 和 $i \cdot d_i$，甚至能以 $O(\log n)$ 同时搞定「**区间批量加 + 区间求和**」！另外把单层循环扩成双层嵌套循环就能秒变**二维树状数组**，支持动态子矩阵求和；还能直接在树状数组上按二进制位从高到低倍增查找第 K 小，把二分加查询的 $O(\log^2 n)$ 压回干净的 $O(\log n)$。

学完树状数组，建议立刻回头对照一遍 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [线段树 vs 树状数组深度对比](https://algo.codefather.cn/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把动态区间结构彻底封神，顺手巩固 [位运算专题](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再刷一道 [最长递增子序列](https://algo.codefather.cn/problems/300-longest-increasing-subsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [和为 K 的子数组](https://algo.codefather.cn/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 感受区间预处理思想的威力。

## 配套 LeetCode 真题

- [#307 区域和检索 - 数组可修改](https://leetcode.cn/problems/range-sum-query-mutable/) (Medium)
- [#315 计算右侧小于当前元素的个数](https://leetcode.cn/problems/count-of-smaller-numbers-after-self/) (Hard)
- [#493 翻转对](https://leetcode.cn/problems/reverse-pairs/) (Hard)
- [#300 最长递增子序列](https://leetcode.cn/problems/longest-increasing-subsequence/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么表达式 x & -x 就能精准算出一个正整数二进制最右边的 1（lowbit）？**

计算机用二进制补码表示负数，-x 等于把 x 的所有位按位取反后再加 1（~x + 1）。假设 x 最右边的 1 后面跟着 k 个 0，取反后末尾变成 k 个 1，再加 1 会一路进位恰好停在那个原本的 1 的位置上，导致该位及更右侧保持原样、而它左边的所有位刚好与原数完全相反。两者一做按位与，左边全变 0，只剩下最右侧那一个 1。

**Q: 树状数组能支持「区间批量加上一个数」和「区间求和」吗？**

可以。如果只需要「区间加 + 单点查」，直接对原数组的差分数组建一棵树状数组即可；如果同时需要「区间加 + 区间和」，利用前缀和公式展开后，只需开两棵树状数组分别维护差分值 d[i] 和加权差分值 i * d[i]，代码依然只有二十多行，双操作全部 O(log n)。

**Q: 树状数组里根本没有 left/right 指针，为什么名字里带着「树」字？**

虽然它在物理内存里是一维平铺数组，但每个节点 i 和它的直接父节点 i + lowbit(i) 之间在逻辑上构成了一棵多叉隐式树（和二叉堆用数组存完全二叉树异曲同工），节点深度正好对应二进制里 1 的位数，所以中文叫「树状数组」。

**Q: 树状数组怎么求区间最大值，为什么大家都说它不适合做 RMQ？**

树状数组的高效区间查询依赖前缀可减性（[L, R] = prefix[R] - prefix[L - 1]），而最大值和最小值不能通过两个前缀相减推导出来。虽然强行改写也能做到单次 O(log² n) 区间最值，但代码既绕效率又不如 O(log n) 的线段树，因此遇到动态最值直接用线段树才是正解。

**Q: 面试里遇到求逆序对的题，用归并排序和树状数组哪个更好写？**

如果题目只求整个数组的总逆序对数，归并排序不用额外做离散化，顺手计数很顺滑；如果题目像 LeetCode 315 要求返回「每个元素右侧分别有几个更小的数」或者带动态修改，用「离散化 + 树状数组」逻辑更直观，几乎不会踩下标映射的坑。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
