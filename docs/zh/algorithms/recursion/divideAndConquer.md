# 分治算法思想 (Divide and Conquer)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

分治算法（Divide and Conquer）是一种把大问题拆分成若干规模更小、结构相同且彼此独立的子问题，分别递归求解后再把答案合并成全局解的经典算法范式。

它的核心威力在于通过均衡拆分大幅削减冗余计算，常常把 O(n²) 暴力直接压到 O(n log n) 甚至 O(log n)，同时各子问题互不干扰，天然适合多核并行与集群分布式处理；需要注意的短板在于递归拆合存在一定栈与常数开销，一旦切分严重失衡还会退化。

归并排序、快速排序、快速傅里叶变换 FFT、大数据 MapReduce 计算框架以及搜索引擎多路归并背后全都是分治思想。新手学习分治时，先记住「分解、独立求解、合并结果」三步骨架，再顺手掌握主定理的「逐层工作量拔河」直觉，就能三秒心算几乎所有分治算法的时间复杂度。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(n log n)` | `O(log n)` | `O(n log n)` |

![分治算法思想 Whiteboard Diagram](../../../../assets/whiteboard/divideAndConquer-zh.jpg)

## 拆分整理千份简历的分治直觉

秋招季到了，鱼皮的 [老鱼简历](https://www.laoyujianli.com) 后台一口气收进来 1024 份待评分的简历，需要按综合分从高到低排好榜单。

如果只安排一位同事埋头把每份简历跟其余简历逐一比对，比较次数直接冲破百万级（$O(n^2)$），排到深夜也弄不完。

换个聪明的团队管理思路。鱼皮把 1024 份简历对半切开，512 份交给左组长，512 份交给右组长；两位组长照样各切一半交给下属。一路往下对半拆，不到 10 层，每个小伙伴手里只剩孤零零的 1 份简历，1 份简历天生有序，压根不用排！

接着从最底层开始逐级往上交差。每级主管拿到左右下属递上来的两摞有序简历，像拉拉链一样每次挑出两摞最上面分数更高的那份放进结果堆，很快就能拼出整张 1024 人的全局榜单。这套「大活拆小、小活独干、结果拼回」的协作法则，就是算法世界最核心的设计范式之一，**分治（Divide and Conquer）**。

## 分治三步曲与独立子问题

不论面对排序、求幂、统计逆序对还是计算几何，分治算法都稳稳沿着三步骨架运转。

第一步是**分解（Divide）**。把当前规模为 $n$ 的原问题，切分成 $a$ 个规模大约为 $n / b$ 的小问题，而且这些小问题的规则和原问题一模一样。最关键的一条隐形前提是**各个子问题必须彼此独立、互不重叠**，左半边怎么算都不会篡改右半边的数据。

第二步是**治理（Conquer）**。当子问题缩小到极简边界（比如区间只剩 0 个或 1 个元素、指数降到 0）时，直接给出答案触底返回；否则递归调用自身把每个子问题逐个攻破。

第三步是**合并（Combine）**。把子问题交回来的局部答案拼装成当前层的全局答案。

这里有个很有意思的观察。不同分治算法的「重头戏」落在不同阶段。像 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把全部力气花在分解阶段的「左右分区」上，等左右两边各自排好后，合并阶段一行代码都不用写；而 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 正好反过来，分解阶段只算了一句 `mid = (left + right) >> 1` 几乎零成本，真正的功夫全压在合并阶段的双指针拉链归并上。

## 用拔河直觉秒懂主定理

很多同学一看到教材里 **主定理（Master Theorem）** 那三大坨带着对数和 $\epsilon$ 的数学公式就头皮发麻。其实彻底抛开死记硬背，把它想象成一场「顶层和底层抢总耗时」的拔河比赛，三秒钟就能心算出来。

![主定理三种情形的逐层工作量形态对比（顶层胜、每层平、底层胜）](../../../../assets/whiteboard/divideAndConquer-master-theorem-zh.jpg)

绝大多数均匀切分的分治算法，耗时递推式都可以写成同一副模样。

$$T(n) = a \cdot T\!\left(\frac{n}{b}\right) + O(n^d)$$

这三个字母的含义极其直白。$a$ 代表每一层裂变出几个子问题，$b$ 代表子问题规模缩小了几倍，$O(n^d)$ 代表单层做拆分加上合并一共花了多少功夫。

沿着递归树一层层往下看，每往下走 1 层，子问题个数会乘以 $a$，可每个子问题干的活会缩水为原来的 $(1 / b)^d = 1 / b^d$。因此**下一层的总工作量恰好是上一层的 $\frac{a}{b^d}$ 倍**！整棵递归树的总耗时只取决于这个比值是小于 1、等于 1 还是大于 1。

1. **顶层压倒底层（$a < b^d$，即 $d > \log_b a$）**。越往下总工作量按等比数列飞速缩水，整棵树干的活加起来顶多是顶层的常数倍，总时间直接由顶层决定，为 $O(n^d)$。比如 [快速选择](https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 每次分区花 $O(n)$（$d = 1$），之后只钻进目标那一侧（$a = 1, b = 2$），满足 $1 < 2^1$，总时间稳稳落在线性 $O(n)$。
2. **每层势均力敌（$a = b^d$，即 $d = \log_b a$）**。每一层所有子问题加起来干的活正好一样多，都是 $O(n^d)$。整棵树一共高 $\log_b n$ 层，两者一乘就是 $O(n^d \log n)$。像 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（$a = 2, b = 2, d = 1$）恰好满足 $2 = 2^1$，所以是 $O(n \log n)$；[二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（$a = 1, b = 2, d = 0$）满足 $1 = 2^0$，所以是 $O(\log n)$。
3. **底层叶子反杀（$a > b^d$，即 $d < \log_b a$）**。越往下子问题翻倍越猛，总工作量全堆在最底层的叶子节点上，总时间等于叶子总个数 $O(n^{\log_b a})$。著名的 Karatsuba 大整数乘法硬是靠代数配方把 4 次半长乘法砍成 3 次（$a = 3, b = 2, d = 1$），满足 $3 > 2^1$，总时间一举从小学竖式的 $O(n^2)$ 降到了 $O(n^{\log_2 3}) \approx O(n^{1.585})$！

**主定理的灵魂只看一句话，比较「分支繁殖倍数 $a$」和「单层缩水倍数 $b^d$」谁更大。**

为了方便你刷题和面试前随时对照，下面把高频分治算法的主定理参数直接列成一张速查表。

| 算法名称 | 递推式 $T(n)$ | 参数 $(a, b, d)$ | 拔河胜负 | 时间复杂度 |
| --- | --- | --- | --- | --- |
| [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) / [快速幂](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $T(n/2) + O(1)$ | $(1, 2, 0)$ | $a = b^d$ 打平 | $O(\log n)$ |
| [快速选择](https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（平均） | $T(n/2) + O(n)$ | $(1, 2, 1)$ | $a < b^d$ 顶层胜 | $O(n)$ |
| [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) / 逆序对 | $2T(n/2) + O(n)$ | $(2, 2, 1)$ | $a = b^d$ 打平 | $O(n \log n)$ |
| 二叉树全量遍历 | $2T(n/2) + O(1)$ | $(2, 2, 0)$ | $a > b^d$ 底层胜 | $O(n)$ |
| Karatsuba 大数乘法 | $3T(n/2) + O(n)$ | $(3, 2, 1)$ | $a > b^d$ 底层胜 | $O(n^{1.585})$ |
| Strassen 矩阵乘法 | $7T(n/2) + O(n^2)$ | $(7, 2, 2)$ | $a > b^d$ 底层胜 | $O(n^{2.807})$ |

有一点千万别忽略，主定理成立的前提是**每次拆分比较均衡**。如果像无随机基准的快速排序遇到有序数组那样，每次只能剥掉 1 个元素变成 $T(n) = T(n - 1) + O(n)$，那就不再是成倍缩小，时间会立刻退化回 $O(n^2)$。

## 真实工程里的四个分治战场

分治绝不只是竞赛和面试里的纸上技巧，它几乎定义了现代大规模计算体系的底层架构。

第一个震撼级战场是**大数据分布式计算引擎（MapReduce 与 Spark）**。面对几十 TB 的用户行为日志，单台服务器连内存都塞不下。分布式引擎干脆把海量文件按块切分分发给几百台机器并行做 `Map` 计算（分解与独立治理），随后通过 `Shuffle` 和 `Reduce` 把各节点中间统计结果汇总成全局报表（合并），这就是把分治直接铺到了整个数据中心集群上。

第二个战场是**音视频编解码与无线通信里的快速傅里叶变换（FFT）**。无论是实时语音降噪、MP3 音频压缩，还是手机 5G 基带信号调制，核心都离不开把时域信号转换成频域的离散傅里叶变换。直接按定义算需要 $O(n^2)$，面对每秒四万八千个音频采样点根本跑不动实时处理；Cooley-Tukey 分治算法按奇偶下标二分拆分，把复杂度一举劈成 $O(n \log n)$，才撑起了整个数字多媒体时代。

第三个战场是**分布式搜索引擎与数据库分片聚合**。像鱼皮团队维护的 [面试鸭](https://www.mianshiya.com) 题库检索，或者 Elasticsearch 跨几十个分片查全站 Top 20 热门内容时，协调节点会把查询请求同时发往各个分片，每个分片独立排好本地前 20 条交回来，协调节点再用 K 路归并合并出全局前 20 名返回给用户。

第四个战场是**密码学大整数运算与 3D 游戏引擎空间加速**。HTTPS 加密握手时涉及几千位大整数的模幂与乘法，底层库（如 GMP、OpenSSL）会使用 Karatsuba 与 Toom-Cook 分治乘法提速；大型 3D 游戏在渲染上百万个三角面之前，也会用四叉树、八叉树和 BVH 层次包围盒把空间不断对半分治，瞬间剔除摄像机视野之外的物体。

## 分治、动态规划和减治怎么分清

面试官特别喜欢让你把分治和另外两个「近亲概念」放到一起对比。

![分治独立无重叠子问题树对比动态规划高度重叠状态图](../../../../assets/whiteboard/divideAndConquer-vs-dp-zh.jpg)

第一对是**分治 vs [动态规划](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**。两者都把大问题拆成小问题，本质分水岭就在于**子问题之间有没有重叠**。分治切出来的子问题各自独立、井水不犯河水（比如归并排序的左半数组和右半数组），每个子问题只算 1 次，自顶向下递归最顺手；动态规划面对的是高度重叠的子问题（比如 [斐波那契与 DP 入门](https://algo.codefather.cn/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和背包问题），硬用朴素分治会疯狂重复计算，必须靠记忆化缓存或自底向上填表把已经算过的结果存起来复用。

第二对是**分治 vs 减治（Decrease and Conquer）**。像 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[快速幂](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [快速选择](https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 虽然每次也会把区间一分为二，但它们看一眼条件就能直接扔掉没用的那一半，只沿着 1 条分支往下走（即主定理里 $a = 1$）。很多算法教材会把这类单分支剪枝叫做「减治」，它本质上属于分治家族里最省时间的一支精锐部队。

另外在排序内部，归并排序的「先无脑平分、再重兵合并」和快速排序的「先重兵分区、再零成本合并」也是分治里最经典的双峰对决，推荐搭配 [快速排序 vs 归并排序深度对比](https://algo.codefather.cn/compare/quick-sort-vs-merge-sort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 一起吃透。

## 动手实现快速幂与逆序对统计

为了真正把分治思想变成手里能随时掏出的代码武器，我们分两步实操。先写一段精巧的 $O(\log n)$ 快速幂热身，体会「规模对半缩水」的威力；再进阶到面试高频压轴题，借归并分治的合并阶段顺手统计全局逆序对个数。

![归并分治合并阶段遇左元素大于右元素时一步累加全部跨区逆序对](../../../../assets/whiteboard/divideAndConquer-inversion-merge-zh.jpg)

### 1、先用分治写出对数级快速幂

算 $x^n$ 时，如果写个循环把 $x$ 连乘 $n$ 次，当 $n = 2^{30}$ 时循环十亿次直接超时。套用分治拆解瞬间柳暗花明，把 $x^n$ 拆成两半 $x^{\lfloor n/2 \rfloor}$ 相乘，只算一次 `half = pow(x, n / 2)`，偶数直接返回 `half * half`，奇数再补乘一个 `x`！记得处理好 `n = 0`、负数指数（转为 `1 / pow(x, -n)`）以及 32 位最小负整数取反溢出的工程细节。

#### 💻 分治快速幂 myPow(x, n)（处理负指数与边界）

<details open>
<summary><b>Python</b></summary>

```python
def my_pow(x: float, n: int) -> float:
    def fast_pow(base: float, exp: int) -> float:
        if exp == 0:
            return 1.0
        # 缓存 half 避免重复递归，保证严格 O(log n)
        half = fast_pow(base, exp // 2)
        return half * half if exp % 2 == 0 else half * half * base

    if n < 0:
        return 1.0 / fast_pow(x, -n)
    return fast_pow(x, n)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 分治版快速幂：每次将指数对半拆分，时间 O(log |n|)，空间 O(log |n|)
function myPow(x, n) {
  function fastPow(base, exp) {
    if (exp === 0) return 1.0;
    // 关键：只递归调用 1 次并缓存 half，避免写成 fastPow * fastPow 退化成 O(n)
    const half = fastPow(base, Math.floor(exp / 2));
    return exp % 2 === 0 ? half * half : half * half * base;
  }

  if (n < 0) {
    return 1.0 / fastPow(x, -n);
  }
  return fastPow(x, n);
}

const p1 = myPow(2, 10);
const p2 = myPow(2, -2);
const p3 = myPow(3, 0);
const p4 = myPow(2, 30);

console.log("2^10 =", p1, "| 2^-2 =", p2, "| 3^0 =", p3, "| 2^30 =", p4);

const ok =
  p1 === 1024 &&
  Math.abs(p2 - 0.25) < 1e-9 &&
  p3 === 1 &&
  p4 === 1073741824;
console.log(ok ? "✅ 分治快速幂自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function myPow(x: number, n: number): number {
  const fastPow = (base: number, exp: number): number => {
    if (exp === 0) return 1.0;
    const half = fastPow(base, Math.floor(exp / 2));
    return exp % 2 === 0 ? half * half : half * half * base;
  };
  return n < 0 ? 1.0 / fastPow(x, -n) : fastPow(x, n);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class FastPowerDC {
    public static double myPow(double x, int n) {
        // 先转为 long，避免 n = Integer.MIN_VALUE 时 -n 溢出
        long exp = n;
        if (exp < 0) {
            x = 1.0 / x;
            exp = -exp;
        }
        return fastPow(x, exp);
    }

    private static double fastPow(double base, long exp) {
        if (exp == 0) return 1.0;
        double half = fastPow(base, exp / 2);
        return (exp % 2 == 0) ? half * half : half * half * base;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
class FastPowerDC {
    static double fastPow(double base, long long exp) {
        if (exp == 0) return 1.0;
        double half = fastPow(base, exp / 2);
        return (exp % 2 == 0) ? half * half : half * half * base;
    }
public:
    static double myPow(double x, int n) {
        long long exp = n;
        if (exp < 0) {
            x = 1.0 / x;
            exp = -exp;
        }
        return fastPow(x, exp);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package divideconquer

func MyPow(x float64, n int) float64 {
	exp := int64(n)
	if exp < 0 {
		x = 1.0 / x
		exp = -exp
	}
	var fastPow func(float64, int64) float64
	fastPow = func(base float64, e int64) float64 {
		if e == 0 {
			return 1.0
		}
		half := fastPow(base, e/2)
		if e%2 == 0 {
			return half * half
		}
		return half * half * base
	}
	return fastPow(x, exp)
}
```

</details>


运行一下自测日志，计算 $2^{30}$ 只需要区区 5 层递归就瞬间出结果，这就是把 $O(n)$ 压缩到 $O(\log n)$ 的快感。

### 2、再借合并阶段统计全局逆序对

光把左右数组各自排好序还不够过瘾，分治真正值钱的高阶用法，是在**合并（Combine）阶段顺手把横跨左右两半的统计信息一并算出来**。

假设数组里某个靠前的数字严格大于靠后的数字（`i < j` 且 `arr[i] > arr[j]`），它们就组成一对「逆序对」，常用来衡量榜单乱序程度或推荐系统排序一致性。暴力双重循环要 $O(n^2)$，但放到分治框架里，整段数组的逆序对总数精准等于三块之和，也就是左半边内部逆序对、右半边内部逆序对，加上「左边元素 > 右边元素」的跨区逆序对。

绝妙之处就在归并排序的双指针合并里。因为此时左半段 `[left..mid]` 和右半段 `[mid+1..right]` 各自已经升序排好了，一旦发现 `arr[i] > arr[j]`，那么左半段里从 `i` 到 `mid` 的所有剩余元素全都比 `arr[j]` 大！一行 `count += mid - i + 1` 就能以 $O(1)$ 一次性收割一整批跨区逆序对，整体复杂度直接压到 $O(n \log n)$。

#### 💻 分治合并统计数组逆序对（O(n log n)）

<details open>
<summary><b>Python</b></summary>

```python
def count_inversions(nums: list[int]) -> int:
    n = len(nums)
    if n <= 1:
        return 0
    arr = nums[:]
    buf = [0] * n

    def sort_and_count(left: int, right: int) -> int:
        if left >= right:
            return 0
        mid = (left + right) // 2
        total = sort_and_count(left, mid) + sort_and_count(mid + 1, right)
        i, j, k = left, mid + 1, left
        while i <= mid and j <= right:
            if arr[i] <= arr[j]:
                buf[k] = arr[i]
                i += 1
            else:
                total += mid - i + 1
                buf[k] = arr[j]
                j += 1
            k += 1
        while i <= mid:
            buf[k] = arr[i]
            i += 1
            k += 1
        while j <= right:
            buf[k] = arr[j]
            j += 1
            k += 1
        arr[left : right + 1] = buf[left : right + 1]
        return total

    return sort_and_count(0, n - 1)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 借归并分治的合并阶段 O(n log n) 统计逆序对总数
function countInversions(nums) {
  if (nums.length <= 1) return 0;
  const arr = nums.slice();
  const buf = new Array(arr.length);

  function sortAndCount(left, right) {
    if (left >= right) return 0;
    const mid = left + Math.floor((right - left) / 2);
    let total = sortAndCount(left, mid) + sortAndCount(mid + 1, right);

    // 合并两个已排序区间 [left..mid] 和 [mid+1..right]
    let i = left;
    let j = mid + 1;
    let k = left;
    while (i <= mid && j <= right) {
      if (arr[i] <= arr[j]) {
        buf[k++] = arr[i++];
      } else {
        // arr[i] > arr[j] 说明左半段从 i 到 mid 的全部元素均大于 arr[j]
        total += mid - i + 1;
        buf[k++] = arr[j++];
      }
    }
    while (i <= mid) buf[k++] = arr[i++];
    while (j <= right) buf[k++] = arr[j++];
    for (let p = left; p <= right; p++) arr[p] = buf[p];
    return total;
  }

  return sortAndCount(0, arr.length - 1);
}

// 暴力 O(n^2) 对拍函数用于交叉校验
function countInversionsBrute(nums) {
  let cnt = 0;
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] > nums[j]) cnt++;
    }
  }
  return cnt;
}

const cases = [
  [],
  [1, 2, 3, 4],
  [5, 4, 3, 2, 1],
  [7, 5, 6, 4],
  [3, 3, 1, 2, 3],
];

let allMatch = true;
for (const c of cases) {
  const fast = countInversions(c);
  const brute = countInversionsBrute(c);
  console.log("样例", JSON.stringify(c), "-> 分治:", fast, "| 暴力:", brute);
  if (fast !== brute) allMatch = false;
}

console.log(allMatch ? "✅ 分治统计逆序对与暴力对拍全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function countInversions(nums: number[]): number {
  if (nums.length <= 1) return 0;
  const arr = nums.slice();
  const buf = new Array<number>(arr.length);

  const sortAndCount = (left: number, right: number): number => {
    if (left >= right) return 0;
    const mid = left + Math.floor((right - left) / 2);
    let total = sortAndCount(left, mid) + sortAndCount(mid + 1, right);
    let i = left;
    let j = mid + 1;
    let k = left;
    while (i <= mid && j <= right) {
      if (arr[i] <= arr[j]) {
        buf[k++] = arr[i++];
      } else {
        total += mid - i + 1;
        buf[k++] = arr[j++];
      }
    }
    while (i <= mid) buf[k++] = arr[i++];
    while (j <= right) buf[k++] = arr[j++];
    for (let p = left; p <= right; p++) arr[p] = buf[p];
    return total;
  };

  return sortAndCount(0, arr.length - 1);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class InversionCounter {
    public static long countInversions(int[] nums) {
        if (nums.length <= 1) return 0L;
        int[] arr = nums.clone();
        int[] buf = new int[arr.length];
        return sortAndCount(arr, buf, 0, arr.length - 1);
    }

    private static long sortAndCount(int[] arr, int[] buf, int left, int right) {
        if (left >= right) return 0L;
        int mid = left + (right - left) / 2;
        long total = sortAndCount(arr, buf, left, mid)
                   + sortAndCount(arr, buf, mid + 1, right);
        int i = left, j = mid + 1, k = left;
        while (i <= mid && j <= right) {
            if (arr[i] <= arr[j]) {
                buf[k++] = arr[i++];
            } else {
                total += (mid - i + 1);
                buf[k++] = arr[j++];
            }
        }
        while (i <= mid) buf[k++] = arr[i++];
        while (j <= right) buf[k++] = arr[j++];
        System.arraycopy(buf, left, arr, left, right - left + 1);
        return total;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

long long sortAndCount(std::vector<int>& arr, std::vector<int>& buf, int left, int right) {
    if (left >= right) return 0LL;
    int mid = left + (right - left) / 2;
    long long total = sortAndCount(arr, buf, left, mid)
                    + sortAndCount(arr, buf, mid + 1, right);
    int i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) {
            buf[k++] = arr[i++];
        } else {
            total += (mid - i + 1);
            buf[k++] = arr[j++];
        }
    }
    while (i <= mid) buf[k++] = arr[i++];
    while (j <= right) buf[k++] = arr[j++];
    for (int p = left; p <= right; ++p) arr[p] = buf[p];
    return total;
}

long long countInversions(const std::vector<int>& nums) {
    if (nums.size() <= 1) return 0LL;
    std::vector<int> arr = nums;
    std::vector<int> buf(nums.size());
    return sortAndCount(arr, buf, 0, static_cast<int>(arr.size()) - 1);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package divideconquer

func CountInversions(nums []int) int64 {
	n := len(nums)
	if n <= 1 {
		return 0
	}
	arr := append([]int(nil), nums...)
	buf := make([]int, n)

	var sortAndCount func(int, int) int64
	sortAndCount = func(left, right int) int64 {
		if left >= right {
			return 0
		}
		mid := left + (right-left)/2
		total := sortAndCount(left, mid) + sortAndCount(mid+1, right)
		i, j, k := left, mid+1, left
		for i <= mid && j <= right {
			if arr[i] <= arr[j] {
				buf[k] = arr[i]
				i++
			} else {
				total += int64(mid - i + 1)
				buf[k] = arr[j]
				j++
			}
			k++
		}
		for i <= mid {
			buf[k] = arr[i]
			i++
			k++
		}
		for j <= right {
			buf[k] = arr[j]
			j++
			k++
		}
		copy(arr[left:right+1], buf[left:right+1])
		return total
	}

	return sortAndCount(0, n-1)
}
```

</details>


点击运行可以看到，分治版算出的逆序对数量与 $O(n^2)$ 暴力参照版在空数组、有序数组、完全逆序数组和随机样例上严丝合缝完全一致。

## 分治思想的常见高阶变种

顺着这套「拆、治、合」骨架继续深造，你还会碰到四类极具威力的进阶变种。

第一种是**多路分治（K-Way Divide and Conquer）**。比如把 $k$ 条有序链表合并成一条有序链表（LeetCode 23），两两配对归并比一条条顺序合并少做海量重复扫描，时间直接压到 $O(N \log k)$。

第二种是**代数减枝分治**。通过巧妙的恒等变换硬生生把主定理里的分支数 $a$ 降下来，典型代表就是 Karatsuba 大整数乘法（$a$ 从 4 降为 3）和 Strassen 矩阵乘法（$a$ 从 8 降为 7）。

第三种是**跨中点扫描型分治**。有些问题光看左右局部最优还不够，真正的全局冠军可能正好横跨在中点线上，这正是接下来的 [最大子数组（分治法）](https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [平面最近点对](https://algo.codefather.cn/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 要重点拆解的经典模型。

第四种是**离线 CDQ 分治**。在算法竞赛与高级查询优化里，面对包含「时间、横坐标、纵坐标」的三维偏序问题，先按时间分治，再用合并阶段计算左半段修改对右半段查询的贡献，堪称分治思维的集大成者。

## 学完分治后推荐继续学什么

手握分治三步曲和主定理之后，接下来的学习路线会非常通透。

第一步立刻把分治思想最经典的三大落地案例串起来看，先过一遍 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固双指针合并模板，再连续攻克 [最大子数组（分治法）](https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [平面最近点对](https://algo.codefather.cn/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会跨中点合并的几何与代数之美。

第二步直接刷站内三道分治高频面试真题练手，推荐先刷 [多数元素](https://algo.codefather.cn/problems/169-majority-element?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 感受分治投票合并，再挑战 [数组中的第 K 个最大元素](https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [合并 K 个升序链表](https://algo.codefather.cn/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把主定理和分治模板彻底内化成面试肌肉记忆。

## 配套 LeetCode 真题

- [#50 Pow(x, n)](https://leetcode.cn/problems/powx-n/) (Medium)
- [#169 多数元素](https://leetcode.cn/problems/majority-element/) (Easy)
- [#23 合并 K 个升序链表](https://leetcode.cn/problems/merge-k-sorted-lists/) (Hard)
- [#215 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) (Medium)
- [#4 寻找两个正序数组的中位数](https://leetcode.cn/problems/median-of-two-sorted-arrays/) (Hard)

## 常见问题 (FAQ)

**Q: 怎么用大白话记住主定理（Master Theorem）的三种情况？**

对于 T(n) = aT(n/b) + O(n^d)，只要比较分支数 a 和每层缩水倍数 b^d 就够了。a < b^d 说明越往下活越少，顶层主宰为 O(n^d)；a = b^d 说明每层干的活一样多，乘上 log n 层为 O(n^d log n)；a > b^d 说明底层叶子数量压倒一切，总耗时等于叶子数 O(n^(log_b a))。

**Q: 为什么 Karatsuba 大整数乘法仅仅把 4 次子乘法减成 3 次，就能把复杂度从 O(n²) 降到 O(n^1.585)？**

在递归树里，每层分支数 a 处于复杂度的指数位置 O(n^(log_2 a))。当 a = 4 时 log_2 4 = 2，正好是 O(n²)；只要借助代数配方把每层的子乘法从 4 次压成 3 次，每一层都少裂变四分之一，累乘 log n 层后指数直接降到 log_2 3 ≈ 1.585，面对几千位密码学大数时提速极其显著。

**Q: 为什么分治算法特别适合多核 CPU 和分布式集群并行加速？**

因为分治拆出来的子问题彼此独立、操作互不重叠的数据区段，天然不存在写竞争与锁冲突。左右两个子任务可以无锁地派发给两个 CPU 线程（如 Java Fork/Join 框架）或者两台物理服务器同时执行，等各自算完只需在合并阶段做一次同步汇总。

**Q: 小规模数据下分治算法一定比朴素循环更快吗？**

恰恰相反！当子问题长度缩到 16 或 32 以下时，分治频繁压栈、弹栈与创建辅助缓冲的常数开销反而大于简单的原地插入排序或直接循环。因此像 C++ std::sort、Java TimSort 等工业级实现都会在分治递归缩小到小阈值时，主动切换成插入排序收尾。

**Q: 什么是「减治法（Decrease and Conquer）」，它和分治有什么联系？**

减治法是分治法的特例，每一步同样把问题规模大幅缩小（通常折半），但只递归进入其中 1 个有效子问题（对应主定理 a = 1），另一半直接丢弃不再处理。代表案例有二分查找、快速幂和快速选择，因为单分支推进，它们还能非常轻松地改成 O(1) 空间的 while 循环。

**Q: 哪些经典面试信号提示我可以尝试用分治算法解题？**

当你看到以下四类特征时可以优先考虑分治，分别是要求把 O(n²) 降到 O(n log n) 且涉及排序或配对统计（如逆序对、区间和计数）、数据可以按中点切分成对称两半且合并逻辑清晰（如合并 K 个链表、最大子数组）、大指数或大矩阵连乘（快速幂），以及平面点集几何距离划分（最近点对）。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
