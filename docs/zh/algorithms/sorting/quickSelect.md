# 快速选择（Top-K） (Quickselect (Top-K))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/sorting/quickSelect?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

快速选择（Top-K）（Quickselect (Top-K)），借快排分区思想每次只进目标那一侧，平均 O(n) 线性时间找出数组第 K 大元素。它的典型时间复杂度为 O(n)，空间复杂度为 O(1)，属于不稳定算法，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 排序算法 | `O(n)` | `O(1)` | `O(n²)` |

## 怎么挑出第二名

鱼皮在「面试鸭」办了一场周末刷题打卡赛，6 位小伙伴的最终积分分别是 `[32, 15, 48, 20, 55, 28]`。

现在主办方只需要挑出**第 2 高**的分数颁发二等奖，根本不关心倒数第一和倒数第二谁高谁低。

## 为什么全量排序太浪费

很多同学一看到「找第 K 大」，手比脑子快，直接调一遍 `sort()` 从大到小排完，再取下标 `k - 1`。

6 个人这么干当然没压力，可如果参赛的有 100 万用户，全量排序要花 $O(n \log n)$ 的力气把所有人的名次排得清清楚楚，我们明明只想要第 2 名，剩下的 99 万多人排得再整齐也是白忙活！

## 怎么砍掉一半活儿

快速选择（Quickselect）直接借用了快速排序的看家本领「分区（Partition）」。

我们在数组里挑一个基准值 `pivot`，把小于等于它的数全挪到左边，大于它的数全挪到右边，基准值自己稳稳落在新下标 `p` 上。这一步结束，`pivot` 自己在有序数组里的最终排名就已经锁定了！

把「找第 `k` 大」先换算成升序数组里的目标下标 `target = n - k`，接下来只需要拿 `p` 跟 `target` 比大小。

如果 `p == target`，恭喜你直接中奖，立刻返回答案！如果 `p < target`，说明目标肯定躲在右半段，**左半段整块直接扔掉不管**！如果 `p > target`，那就扔掉右半段只搜左边！

快排每轮分区完要把左右两边全都递归排一遍，而快速选择每次只钻进目标所在的那一边。算下来总工作量大约是 $n + n/2 + n/4 + \dots \approx 2n$，平均时间复杂度直接降到惊人的 $O(n)$！

## 一步步手算演示

拿刚才的积分 `[32, 15, 48, 20, 55, 28]`（`n = 6`）找第 2 高分，对应的升序目标下标就是 `target = 6 - 2 = 4`。

| 轮次 | 当前区间 | 选定基准 `pivot` | 分区后的数组状态 | 基准落点 `p` | 下一步决策 |
| --- | --- | --- | --- | --- | --- |
| 第 1 轮 | `[0..5]` | 末尾 `28` | `[15, 20, 28, 32, 55, 48]` | `p = 2` | `2 < 4`，扔掉左边，只看 `[3..5]` |
| 第 2 轮 | `[3..5]` | 末尾 `48` | `[15, 20, 28, 32, 48, 55]` | `p = 4` | `4 == 4`，命中直接返回 `48` |

你看，左边 `[15, 20]` 根本没再碰过，2 轮分区就直接锁定了二等奖分数 `48`！用循环写法替代递归的话，连栈空间都省了，空间复杂度直接压到 $O(1)$。

## 什么时候该用它

面试里凡是问「数组里第 K 大的数」「前 K 个高频元素」「离原点最近的 K 个点」或者「求大数组的中位数」，快速选择都是核心王牌。

注意一个很实用的分水岭，如果数据全都在内存里且只需要算一次 Top-K，快速选择 $O(n)$ 速度最猛；如果数据是源源不断涌来的实时数据流（或者内存装不下全部数据），那改用大小为 `k` 的小根堆会更合适。

## 写代码容易踩的坑

第一，**下标换算千万别算反**。升序分区时，第 `k` 大的元素下标是 `n - k`，第 `k` 小的元素下标才是 `k - 1`，写之前先拿 3 个数在草稿纸上对一遍。

第二，一定要在分区前**随机挑一个基准**交换到末尾！如果死板地永远拿首尾当基准，遇到已经有序的数组每次只能剥掉 1 个元素，时间会悲剧地退化成 $O(n^2)$。

第三，数组里存在大量重复数字时，普通两路分区容易失衡，建议换成三路分区（把小于、等于、大于基准拆成三段）来稳住性能。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
import random

def find_kth_largest(nums: list[int], k: int) -> int:
    target = len(nums) - k
    l, r = 0, len(nums) - 1
    while l <= r:
        ri = random.randint(l, r)
        nums[ri], nums[r] = nums[r], nums[ri]
        pivot, i = nums[r], l
        for j in range(l, r):
            if nums[j] <= pivot:
                nums[i], nums[j] = nums[j], nums[i]
                i += 1
        nums[i], nums[r] = nums[r], nums[i]
        if i == target: return nums[i]
        if i < target: l = i + 1
        else: r = i - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 215: 数组中的第 K 个最大元素 — 平均 O(n) 快速选择
function findKthLargest(nums, k) {
  const target = nums.length - k;
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const rand = l + Math.floor(Math.random() * (r - l + 1));
    [nums[rand], nums[r]] = [nums[r], nums[rand]];
    const pivot = nums[r];
    let i = l;
    for (let j = l; j < r; j++) {
      if (nums[j] <= pivot) { [nums[i], nums[j]] = [nums[j], nums[i]]; i++; }
    }
    [nums[i], nums[r]] = [nums[r], nums[i]];
    if (i === target) return nums[i];
    if (i < target) l = i + 1;
    else r = i - 1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Quickselect (Top-K)
// LC 215: 数组中的第 K 个最大元素 — 平均 O(n) 快速选择
function findKthLargest(nums, k) {
  const target = nums.length - k;
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const rand = l + Math.floor(Math.random() * (r - l + 1));
    [nums[rand], nums[r]] = [nums[r], nums[rand]];
    const pivot = nums[r];
    let i = l;
    for (let j = l; j < r; j++) {
      if (nums[j] <= pivot) { [nums[i], nums[j]] = [nums[j], nums[i]]; i++; }
    }
    [nums[i], nums[r]] = [nums[r], nums[i]];
    if (i === target) return nums[i];
    if (i < target) l = i + 1;
    else r = i - 1;
  }
  return -1;
}
```

</details>

## 配套 LeetCode 真题

- [#215 数组中的第 K 个最大元素](https://leetcode.cn/problems/kth-largest-element-in-an-array/) (Medium)
- [#973 最接近原点的 K 个点](https://leetcode.cn/problems/k-closest-points-to-origin/) (Medium)

## 常见问题 (FAQ)

**Q: 快速选择（Top-K） 的时间和空间复杂度分别是多少？**

快速选择（Top-K） 的核心时间复杂度为 O(n)，空间复杂度为 O(1)。在极端最坏输入下时间复杂度可能退化到 O(n²)，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 快速选择（Top-K）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 快速选择（Top-K）？**

借快排分区思想每次只进目标那一侧，平均 O(n) 线性时间找出数组第 K 大元素。在排序算法相关的刷题或工程研发中，当你遇到与 快速选择（Top-K）、Quickselect (Top-K)、quickSelect 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，快速选择（Top-K） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 快速选择（Top-K） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 快速选择（Top-K） 在真实后端或前端软件工程中有哪些应用？**

作为排序算法中的基础构建模块，快速选择（Top-K） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 快速选择（Top-K） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「排序算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
