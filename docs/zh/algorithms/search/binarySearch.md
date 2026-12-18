# 二分查找 (Binary Search)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二分查找（Binary Search）是在有序序列或具备「二段性」的区间里，每次检查正中间元素并直接淘汰一半候选范围的高效查找算法。它只需要 O(1) 额外空间，就能把 O(n) 的线性扫描压缩到 O(log n)，面对 10 亿条有序数据最多只需 30 次比较就能锁定结果。

它的最大优势是查询速度极快且零额外内存开销，主要前提则是数据必须满足单调有序（或局部可判定二段性）并支持按下标 O(1) 随机访问，因此单向链表无法直接靠二分做到对数级查询。

在真实工程里，MySQL InnoDB 的 B+ 树页内槽位定位、RocksDB 的 SSTable 有序索引块、git bisect 排查回归 Bug 以及加权负载均衡路由都在重度依赖二分查找。新手最先需要刻进脑子里的核心直觉，是「选定一套区间定义就绝不混用」，守住循环不变量就能彻底告别死循环与 off-by-one 越界。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(log n)` | `O(1)` | `O(log n)` |

![二分查找 Whiteboard Diagram](../../../../assets/whiteboard/binarySearch-zh.jpg)

## 猜价格游戏里的折半直觉

鱼皮周末去逛数码展会，展台前正搞一场「猜价格赢机械键盘」的小游戏。主持人把键盘的真实价格封在信封里，只透露区间在 `1` 元到 `1000` 元之间，每次报完价她只会给出三种反馈，偏高、偏低或者命中。

要是老老实实从 `1` 元开始逐个往上报，运气不好得喊满 `1000` 次，嗓子都哑了还没猜完。稍微换个策略，鱼皮第一轮直接报出区间正中间的 `500` 元。

只要主持人回一句「偏高了」，从 `500` 到 `1000` 这整整 `501` 个数字当场全部出局，下一轮鱼皮直接去猜 `1` 到 `499` 中间的 `250` 元。

像这样每问一次就把候选范围砍掉整整一半的办法，就是**二分查找（Binary Search）**。别小看「每次减半」的威力，哪怕价格范围扩大到 `10` 亿（$10^9$），因为 $2^{30} = 1{,}073{,}741{,}824 > 10^9$，最多也只需要问 **30 次**就能把答案死死摁住！

## 为什么必须有序且连续

很多刚学算法的同学会问，既然二分查找把 $O(n)$ 直接压成了 $O(\log n)$，额外空间还只有 $O(1)$，那平时查数据干脆全用二分行不行？

还真不行，二分查找要想跑出对数级速度，必须同时满足两道硬门槛。

第一道门槛是**区间满足单调有序（或二段性）**。你之所以敢在看到 `nums[mid] < target` 时果断把左半段全扔掉，前提是你能百分之百确定左边所有数字都比 `nums[mid]` 更小。如果数组里数字乱七八糟毫无规律，看一眼中间元素压根给不出往左还是往右的线索。

第二道门槛是**支持 $O(1)$ 按下标随机访问**。二分查找每一轮都要一步跳到正中点 `nums[mid]`，这在物理内存连续的 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 上轻轻松松就能做到。可如果底层换成了 [单向链表](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，虽然节点值排得整整齐齐，但每找一次中点都得从头节点顺着 `next` 指针一步步数过去，所有步骤加起来照样退化成 $O(n)$。想在链表上享受对数查找，就得给它加多层快车道索引，也就是后面会学到的 [跳表](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

我们可以先把二分查找的各项表现整理成一张速查表，心里有底再去看具体细节。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好时间复杂度 | $O(1)$ | 第一轮中点 `mid` 恰好命中目标值 |
| 平均时间复杂度 | $O(\log n)$ | 每轮比较都把候选区间长度严格减半 |
| 最坏时间复杂度 | $O(\log n)$ | 区间缩到空为止最多迭代 $\lfloor \log_2 n \rfloor + 1$ 轮 |
| 额外空间复杂度 | $O(1)$ | 迭代写法只需 `left`、`right`、`mid` 三个变量 |
| 前置依赖条件 | 有序 + 随机访问 | 依赖区间可淘汰性与下标一步定位能力 |

## 手算一次精确查找全过程

为了看清左右指针每一步怎么收紧，我们拿升序数组 `[2, 5, 8, 11, 14, 19, 23]`（下标 `0` 到 `6`）查找目标值 `14` 完整走一遍。我们用 `left` 和 `right` 框住还没被排除的闭区间 `[left, right]`，起始设为 `left = 0`、`right = 6`。

![二分查找在升序数组中三轮对半收缩精准命中目标 14](../../../../assets/whiteboard/binarySearch-halving-trace-zh.jpg)

| 查找轮次 | 左边界 `left` | 右边界 `right` | 中点 `mid` 与 `nums[mid]` | 判断与区间收缩动作 |
| --- | --- | --- | --- | --- |
| 第 1 轮 | `0` | `6` | `mid = 3`（值 `11`） | `11 < 14`，左半段全不够大，`left` 移到 `mid + 1 = 4` |
| 第 2 轮 | `4` | `6` | `mid = 5`（值 `19`） | `19 > 14`，右半段全偏大，`right` 退到 `mid - 1 = 4` |
| 第 3 轮 | `4` | `4` | `mid = 4`（值 `14`） | `14 == 14`，精准命中目标，返回下标 `4` |

把目光停在第 3 轮上。当 `left` 和 `right` 刚好都停在 `4` 时，闭区间 `[4, 4]` 里依然剩着唯一一个还没查过的元素 `nums[4]`。如果粗心把循环条件少写了一个等号写成 `while (left < right)`，程序就会在进入第 3 轮前直接退出，把明明存在的 `14` 误判成不存在！

## 告别死循环的两套区间规矩

不少同学刷题时跟我吐槽，二分查找的原理三分钟就能听懂，一到自己写代码就陷入死循环，要么边界多一格少一格，改来改去全靠碰运气。

![左闭右开 lowerBound 与 upperBound 一次框出重复元素区间](../../../../assets/whiteboard/binarySearch-lower-upper-bound-zh.jpg)

其实根本原因只有一个，写循环条件、收缩边界和计算中点时，把两套不同的区间语义混着写了。**只要你立好「循环不变量」，明确告诉自己 `left` 和 `right` 到底包不包含端点，死循环就会立刻消失。**

### 左闭右闭查精确值

当你只想确认某个值在不在有序数组里，用左闭右闭区间 `[left, right]` 最直觉。初始设为 `left = 0`、`right = nums.length - 1`，因为 `left == right` 时区间里还有 1 个候选元素，循环条件必须写 `while (left <= right)`。

每次拿 `nums[mid]` 跟 `target` 对比完，只要没命中，`mid` 自己就已经彻底排除掉了。所以往右缩一定写 `left = mid + 1`，往左缩一定写 `right = mid - 1`。候选区间每轮都在实打实变短，绝不可能原地打转。

### 左闭右开求左右边界

真实面试里，数组里几乎总会带重复元素，比如 `[1, 3, 5, 5, 5, 9, 14]`，题目要求你同时找出 `5` 首次出现和最靠右出现的下标（LeetCode 34）。这时候一撞见 `nums[mid] == 5` 就立刻返回肯定行不通，因为你压根不知道左边或右边还有几个 `5`。

解决一切边界查找问题的万能武器，叫 **`lowerBound`**，意思是「找出第一个大于等于 `target` 的下标」。

这次我们改用左闭右开区间 `[left, right)`，初始 `left = 0`、`right = nums.length`（注意右端点多留一位，用来承接目标比所有元素都大的情况）。当 `left == right` 时，左闭右开区间 `[left, left)` 已经空了，所以循环条件顺理成章写成 `while (left < right)`。

进循环后只要两条分支。如果 `nums[mid] >= target`，说明 `mid` 自己**仍然有可能是第一个达标的位置**，绝对不能越过它，右边界收紧到 `right = mid`；如果 `nums[mid] < target`，`mid` 连带左边所有数都不够格，左边界直接跨到 `left = mid + 1`。因为中点向下取整永远满足 `mid < right`，无论走哪条分支区间都在严格缩短，退出时 `left` 就是精准左边界！

拿 `[1, 3, 5, 5, 5, 9, 14]` 找 `target = 5` 跑一遍看看。初始 `[0, 7)`，`mid = 3`（值 `5 >= 5`）缩成 `[0, 3)`；接着 `mid = 1`（值 `3 < 5`）推成 `[2, 3)`；再查 `mid = 2`（值 `5 >= 5`）缩成 `[2, 2)`，循环结束返回 `2`，正是第一个 `5` 的位置！

那怎么找最靠右那个 `5` 呢？压根不用再死记第二套容易写错的模板！只要查「第一个严格大于 `5` 的位置」再往左退一格就行，也就是调用 `upperBound(nums, 5) - 1`（针对整数数组等价于 `lowerBound(nums, 5 + 1) - 1`），返回 `5 - 1 = 4`，整段区间 `[2, 4]` 一招全收。

顺带叮嘱一个所有强类型语言必记的防坑公式。在 Java、C++、Go 这些定长整数环境里，千万别写 `(left + right) / 2`，当数组极大、两个下标都接近 $2^{30}$ 时，相加会直接溢出变成负数触发越界崩溃。把它养成肌肉记忆，一律写成 `left + ((right - left) >> 1)`（Java 用无符号右移 `>>> 1`），先减后加永远安全，同时记得给右移加上括号，因为加号优先级高于位运算。

## 大厂系统里二分查找的四个战场

千万别以为二分查找只是刷题工具，它在数据库、分布式存储、版本控制和网关调度里几乎天天都在为你打工。

第一个经典战场是关系型数据库的页内定位。MySQL InnoDB 的 [B+ 树](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把整张表拆成一个个 16KB 数据页，每个数据页里可能塞着几百条按主键排好序的记录。页内维护着一份稀疏「页目录（Page Directory）」槽位数组，查找记录时 InnoDB 先在槽位数组里跑二分查找瞬间锁定小分组，再在 4 到 8 条记录的小组里顺序瞄一眼就拿到行数据，省下大量 CPU 比较时间。

第二个战场是现代键值引擎与日志存储检索。像 RocksDB、LevelDB 这类 LSM-Tree 引擎，磁盘上的 SSTable 文件按 Key 严格有序，文件尾部放着有序索引块；每次读取数据时，引擎先对索引块做二分查找锁定目标数据块偏移量，再把那一块读进内存。同样的套路也用在海量按时间戳追加的监控日志定位上。

第三个战场是程序员排查线上事故的神器 `git bisect`。之前鱼皮在维护「面试鸭」后台时，测试发现某个展示功能在最近几百次代码提交里不知哪一次改坏了。人工逐条切版本编译排查能累到怀疑人生，而 `git bisect` 直接把提交历史当成有序序列做二分查找，每次跳到中间那次提交跑一遍单测，1024 次提交里最多只要测 10 次就能把引入 Bug 的那条 commit 精准拎出来。

第四个战场是高并发网关的加权随机路由。假设集群里有三台服务器权重分别是 `[2, 5, 3]`，后端先用 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 预处理成递增区间数组 `[2, 7, 10]`，每次请求生成 `1` 到 `10` 的随机数 `r`，直接用 `lowerBound` 二分找到第一个大于等于 `r` 的下标，在 $O(\log k)$ 时间内就能把流量按精确权重分配到对应机器。

## 容易搞混的三种查找怎么选

日常写业务代码或架构选型时，大家最常在二分查找、[线性查找](https://algo.codefather.cn/algorithms/search/linearSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [哈希查找](https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 之间纠结，有时候还会拿它跟 [二叉搜索树](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 做比较。

如果你手头的数据本身无序，而且只需要查一两次，直接跑线性查找 $O(n)$ 最划算；千万别为了用二分查找，专门花 $O(n \log n)$ 排完序再查一次，那样纯属花大钱办小事。

如果数据无序但后续要反复高频精确查 Key，并且内存充裕、不需要范围查询，直接建哈希表享均摊 $O(1)$ 的哈希查找最痛快。

反过来，如果数据本来就是有序数组（或者一次排序后长期只读查询），又经常要做「找大于等于某值的第一条」「统计区间 `[L, R]` 内有多少条」这类范围与边界检索，二分查找既不额外占哈希表内存，又能稳稳保住 $O(\log n)$ 延迟。如果有序数据还需要高频动态插入删除，那就顺势升级成红黑树或跳表，详细对比可以顺手看一眼 [哈希表 vs 二叉搜索树](https://algo.codefather.cn/compare/hash-table-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现精确版与边界通用版

吃透区间不变量之后，我们分两步把二分查找的两大核心模板亲手敲出来。第一步写干净利落的精确查找版，第二步升级成面试里能通杀重复元素和插入位置题的 `lowerBound` 与 `upperBound` 通用边界版。

### 1、先写左闭右闭的精确查找

写精确版时请盯紧三个细节。左右边界初始化为 `0` 和 `n - 1`，循环条件写 `left <= right`，中点用 `left + ((right - left) >> 1)` 防溢出，未命中时严格跨过 `mid`。你可以切换六种语言对照语法差异，在 JavaScript 标签页点击「运行代码」立刻验收空数组、单元素、首尾命中与未命中全部用例。

#### 💻 标准精确二分查找（左闭右闭防溢出）

<details open>
<summary><b>Python</b></summary>

```python
def binary_search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    // 先减后加防溢出，位运算加括号防优先级出错
    const mid = left + ((right - left) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

// 运行演示与自测
const nums = [2, 5, 8, 11, 14, 19, 23];
const r1 = binarySearch(nums, 14);
const r2 = binarySearch(nums, 2);
const r3 = binarySearch(nums, 23);
const r4 = binarySearch(nums, 12);
const r5 = binarySearch([], 5);
console.log("查找 14 下标:", r1, "| 首元素 2:", r2, "| 尾元素 23:", r3, "| 缺失 12:", r4);
const ok = r1 === 4 && r2 === 0 && r3 === 6 && r4 === -1 && r5 === -1;
console.log(ok ? "✅ 标准精确二分查找自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function binarySearch(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinarySearchExact {
    public static int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

int binarySearch(const std::vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func BinarySearch(nums []int, target int) int {
	left, right := 0, len(nums)-1
	for left <= right {
		mid := left + (right-left)/2
		if nums[mid] == target {
			return mid
		}
		if nums[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return -1
}
```

</details>


跑通精确版后，试着思考一个进阶问题。如果数组变成 `[1, 3, 5, 5, 5, 9, 14]`，你要统计数字 `5` 一共出现了几次，或者找出它完整的起止范围，上面的精确版一旦撞到下标 `3` 就直接返回了，根本给不出边界答案。

### 2、再升级成通杀重复元素的边界模板

这套左闭右开边界模板值得你练成肌肉记忆。`lowerBound` 找第一个 `>= target` 的下标，`upperBound` 找第一个 `> target` 的下标。两者一搭配，不仅能直接拿到 `target` 首次出现位置 `first = lowerBound` 和最靠右位置 `last = upperBound - 1`，连出现次数都直接等于 `upperBound - lowerBound`，还天然兼容「找有序插入位置（LeetCode 35）」。

#### 💻 万能左右边界模板（lowerBound / upperBound）

<details open>
<summary><b>Python</b></summary>

```python
def lower_bound(nums: list[int], target: int) -> int:
    left, right = 0, len(nums)
    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] >= target:
            right = mid
        else:
            left = mid + 1
    return left

def upper_bound(nums: list[int], target: int) -> int:
    left, right = 0, len(nums)
    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] > target:
            right = mid
        else:
            left = mid + 1
    return left

def search_range(nums: list[int], target: int) -> tuple[int, int]:
    first = lower_bound(nums, target)
    if first == len(nums) or nums[first] != target:
        return (-1, -1)
    return (first, upper_bound(nums, target) - 1)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 返回第一个 >= target 的下标（左闭右开 [left, right)）
function lowerBound(nums, target) {
  let left = 0;
  let right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] >= target) right = mid;
    else left = mid + 1;
  }
  return left;
}

// 返回第一个 > target 的下标
function upperBound(nums, target) {
  let left = 0;
  let right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] > target) right = mid;
    else left = mid + 1;
  }
  return left;
}

// 一次求出重复元素的 [首次下标, 末尾下标] 与出现次数
function searchRange(nums, target) {
  const first = lowerBound(nums, target);
  if (first === nums.length || nums[first] !== target) {
    return { range: [-1, -1], count: 0 };
  }
  const end = upperBound(nums, target);
  return { range: [first, end - 1], count: end - first };
}

// 运行演示与自测
const nums = [1, 3, 5, 5, 5, 9, 14];
const hit = searchRange(nums, 5);
const miss = searchRange(nums, 6);
const insertPos = lowerBound(nums, 6);
const allSame = searchRange([7, 7, 7, 7], 7);
console.log("数字 5 的区间与次数:", hit, "| 插入 6 的位置:", insertPos);
console.log("缺失值 6:", miss, "| 全相等数组 [7,7,7,7]:", allSame);
const ok =
  hit.range[0] === 2 &&
  hit.range[1] === 4 &&
  hit.count === 3 &&
  miss.count === 0 &&
  insertPos === 5 &&
  allSame.range[0] === 0 &&
  allSame.range[1] === 3;
console.log(ok ? "✅ 万能左右边界模板自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function lowerBound(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] >= target) right = mid;
    else left = mid + 1;
  }
  return left;
}

export function upperBound(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (nums[mid] > target) right = mid;
    else left = mid + 1;
  }
  return left;
}

export function searchRange(nums: number[], target: number): [number, number] {
  const first = lowerBound(nums, target);
  if (first === nums.length || nums[first] !== target) return [-1, -1];
  return [first, upperBound(nums, target) - 1];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinarySearchBounds {
    public static int lowerBound(int[] nums, int target) {
        int left = 0, right = nums.length;
        while (left < right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] >= target) right = mid;
            else left = mid + 1;
        }
        return left;
    }

    public static int upperBound(int[] nums, int target) {
        int left = 0, right = nums.length;
        while (left < right) {
            int mid = left + ((right - left) >>> 1);
            if (nums[mid] > target) right = mid;
            else left = mid + 1;
        }
        return left;
    }

    public static int[] searchRange(int[] nums, int target) {
        int first = lowerBound(nums, target);
        if (first == nums.length || nums[first] != target) return new int[]{-1, -1};
        return new int[]{first, upperBound(nums, target) - 1};
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

int lowerBound(const std::vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size());
    while (left < right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] >= target) right = mid;
        else left = mid + 1;
    }
    return left;
}

int upperBound(const std::vector<int>& nums, int target) {
    int left = 0, right = static_cast<int>(nums.size());
    while (left < right) {
        int mid = left + ((right - left) >> 1);
        if (nums[mid] > target) right = mid;
        else left = mid + 1;
    }
    return left;
}

std::pair<int, int> searchRange(const std::vector<int>& nums, int target) {
    int first = lowerBound(nums, target);
    if (first == static_cast<int>(nums.size()) || nums[first] != target) return {-1, -1};
    return {first, upperBound(nums, target) - 1};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package searchalgo

func LowerBound(nums []int, target int) int {
	left, right := 0, len(nums)
	for left < right {
		mid := left + (right-left)/2
		if nums[mid] >= target {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}

func UpperBound(nums []int, target int) int {
	left, right := 0, len(nums)
	for left < right {
		mid := left + (right-left)/2
		if nums[mid] > target {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}

func SearchRange(nums []int, target int) (int, int) {
	first := LowerBound(nums, target)
	if first == len(nums) || nums[first] != target {
		return -1, -1
	}
	return first, UpperBound(nums, target) - 1
}
```

</details>


你可以点击「编辑代码」，试着把测试数组改成全相等元素 `[7, 7, 7, 7]` 或查询比最小值更小的 `0`、比最大值更大的 `99`，亲眼验证这套模板在各种刁钻边界下都不会越界报错。

## 二分思想的高阶变种与演化

当你把普通有序数组上的二分写顺手后，真正拉开大厂面试差距的是二分思想的三条高阶演化路线。

![旋转排序数组从任意中点劈开必有一半严格有序实现二段性砍半](../../../../assets/whiteboard/binarySearch-bipartite-rotated-zh.jpg)

第一条路线叫**二段性二分**。很多同学误以为数组必须全局严格有序才能用二分，其实二分真正依赖的只是「能根据 `mid` 在 $O(1)$ 时间内笃定扔掉一半区间」。比如旋转排序数组 `[4, 5, 6, 7, 0, 1, 2]`（LeetCode 33），虽然整体断开成了两截，但从任意 `mid` 劈开，左右两半里至少有一半严格有序，判断 `target` 是否落在这段有序区间里，照样 $O(\log n)$ 锁定答案；寻找数组峰值（LeetCode 162）同样靠比较 `nums[mid]` 与 `nums[mid + 1]` 哪边上坡来砍半。

第二条路线是面试高频大招 **[二分答案模板](https://algo.codefather.cn/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)**。这类题压根不给你有序数组，而是让你求「最小化最大值」或「最大化最小值」（比如「爱吃香蕉的珂珂」求最小吃速、「分割数组的最大值」）。只要答案本身具备单调性（速度 `v` 能吃完，比 `v` 更快的一定也能吃完），就能直接在答案值域 `[minAns, maxAns]` 上跑 `lowerBound`，每次调用 `check(mid)` 校验可行性！

第三条路线是结合其他数据结构与查找算法演化出的特种武器。如果有序数组的数据分布非常均匀，把固定折半换成按数值比例估算位置，就进化成了平均 $O(\log \log n)$ 的 [插值查找](https://algo.codefather.cn/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；如果面临只能单向快进的存储介质，可以改用 [跳跃查找](https://algo.codefather.cn/algorithms/search/jumpSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；而在动态规划经典题 [最长递增子序列](https://algo.codefather.cn/algorithms/dp/longestIncreasingSubsequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里，把每轮线性找插入点换成 `lowerBound` 二分，更能把耗时从 $O(n^2)$ 一举提速到 $O(n \log n)$。

## 学完二分查找后推荐继续学什么

趁着循环不变量和 `lowerBound` 的手感还热乎，推荐沿着这条路线顺势打通整个二分与查找专题。

第一步马上攻克 [二分答案模板](https://algo.codefather.cn/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把二分思维从「查数组下标」彻底升级到「搜答案空间」，面试遇到最值规划题再也不会没思路。

第二步横向对比 [插值查找](https://algo.codefather.cn/algorithms/search/interpolationSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [哈希查找](https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看清「比例估算」「折半排除」「直接映射」三种查找思路在不同数据分布下的优劣边界。

第三步直接去站内刷三道递进真题把模板刻进肌肉记忆。先拿 [搜索插入位置](https://algo.codefather.cn/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 检验 `lowerBound`，再用 [在排序数组中查找元素的首尾位置](https://algo.codefather.cn/problems/34-find-first-and-last-position-of-element-in-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 打通双边界，冲关 [搜索旋转排序数组](https://algo.codefather.cn/problems/33-search-in-rotated-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 彻底拿下二段性变体。

## 配套 LeetCode 真题

- [#704 二分查找](https://leetcode.cn/problems/binary-search/) (Easy)
- [#35 搜索插入位置](https://leetcode.cn/problems/search-insert-position/) (Easy)
- [#34 在排序数组中查找元素的首尾位置](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/) (Medium)
- [#33 搜索旋转排序数组](https://leetcode.cn/problems/search-in-rotated-sorted-array/) (Medium)
- [#153 寻找旋转排序数组中的最小值](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/) (Medium)

## 常见问题 (FAQ)

**Q: 写二分查找总是死循环，什么时候写 left <= right，什么时候写 left < right？**

这取决于你选择的区间语义。采用左闭右闭 [left, right] 查找精确值时，left == right 依然包含 1 个待查元素，所以必须写 while (left <= right)，收缩边界写 mid + 1 和 mid - 1。采用左闭右开 [left, right) 找边界（如 lowerBound）时，left == right 代表区间已空，所以写 while (left < right)，收缩写 right = mid 与 left = mid + 1。

**Q: 为什么计算中点要写 left + ((right - left) >> 1)？直接写 (left + right) / 2 有什么风险？**

在 Java、C++、C 等固定 32 位有符号整数环境里，如果数组或答案值域很大，left 与 right 相加可能突破 2,147,483,647 发生溢出变成负数，导致数组越界或死循环。先做减法 right - left 再除以 2（或右移 1 位）就能彻底避开溢出。切记给右移表达式加上括号，因为加号优先级高于位运算。

**Q: 数组里存在重复元素时，怎么只靠一套模板同时找到首次出现和最靠右出现的位置？**

使用 lowerBound(nums, target) 找到第一个大于等于 target 的下标 first，先验证 first < n 且 nums[first] == target；再用 upperBound(nums, target)（把判断条件改成严格大于 target，或整数场景直接调用 lowerBound(nums, target + 1)）减 1 即得到最靠右位置 last，出现次数也直接等于 upperBound - lowerBound。

**Q: 为什么旋转排序数组整体无序，照样能用二分查找做到 O(log n)？**

二分查找真正需要的是「二段性」，只要每一轮能根据 nums[mid] 笃定排除掉一半区间即可。把旋转数组 [4, 5, 6, 7, 0, 1, 2] 从任意 mid 劈开，左右两段里必定至少有一段是严格升序的；判断 target 是否落在该有序半段的极值范围内，就能立刻确定往哪一侧继续收缩。

**Q: 二分查找用递归写好还是用迭代写好？**

工程开发和面试手写强烈推荐迭代版。迭代版只需要几个局部变量，空间复杂度严格为 O(1)，还没有函数调用栈开销；而递归版需要消耗 O(log n) 调用栈空间，在不支持尾调用优化的语言里性能略逊一筹。

**Q: 有序数组特别小（比如只有十几个元素）时，二分查找一定比线性查找快吗？**

不一定。当元素数量只有 16 到 32 个左右时，线性查找顺着连续内存扫描能吃满 CPU 缓存预取且分支预测极其稳定，而二分查找的分支跳转难以预测，实际墙上耗时反而可能略输给线性查找。这也是很多底层库在极小分段直接顺序扫描的原因。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
