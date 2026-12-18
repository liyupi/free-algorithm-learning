# 双指针技巧 (Two Pointers)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

双指针技巧是用两个协同移动的下标或节点引用同步扫描线性结构，以 $O(n)$ 时间和 $O(1)$ 额外空间解决有序数组配对、原地去重、链表判环与有序合并的核心方法。它不依赖额外辅助容器，就能直接省掉一层嵌套循环或整块拷贝内存。

无论是数据库归并连接、垃圾回收器内存压缩，还是大厂面试里的三数之和与移动零，核心都在玩转双指针。

刚入门的同学最先要抓住的直觉是「分工明确加上单向剪枝」。想清楚两根指针各自负责什么区间语义，每次移动都能成批排除无效组合，代码自然又短又快。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n)` | `O(1)` | `O(n)` |

![双指针技巧 Whiteboard Diagram](../../../../assets/whiteboard/twoPointers-zh.jpg)

## 纪念品长廊里的双人配合

鱼皮和同事去逛一条按价格从低到高排好的纪念品长廊，商品价格依次是 `[2, 7, 11, 15]`。手里正好捏着 `9` 元预算，想挑出两件总价刚好等于 `9` 元的小礼物。

如果一个人埋头写嵌套循环，拿每件商品和后面所有商品挨个配对，遇到 $n$ 件商品就要试算接近 $n^2 / 2$ 组。哪怕用哈希表提速到 $O(n)$，也得额外开辟一张和商品数量同样大的表格记账。

双指针（Two Pointers）压根不是什么晦涩的新数据结构，就是请两位帮手分别站在合适的起点上打配合。

在这条已经排好序的长廊里，鱼皮站在最便宜的起点 `2` 元旁（左指针 `L`），同事站在最贵的终点 `15` 元旁（右指针 `R`）。两人把眼前的价格加起来一碰头，就能一秒决定接下来该谁往中间走，整条长廊连一趟都没走完就能精准锁定答案。

## 三大核心形态与单步推演

在刷题和工程里，双指针看似花样繁多，拆开看其实就三种基本阵型，每种阵型都有非常固定的分工。

![盛最多水的容器每次移动短板如何成批剪枝淘汰更劣组合](../../../../assets/whiteboard/twoPointers-water-prune-zh.jpg)

第一种叫**对撞指针**，两个指针从数组左右两端相向靠拢，专门对付有序数组配对、盛水极值和回文校验。我们可以顺着上面白板图里的 `[2, 7, 11, 15]` 凑 `9` 元走一遍完整推演。

| 步骤 | 左指针 `L`（价格） | 右指针 `R`（价格） | 当前两数之和 | 剪枝依据与移动方向 |
| --- | --- | --- | --- | --- |
| 第 1 步 | `0`（`2`） | `3`（`15`） | `17 > 9` | 最轻的 `2` 配 `15` 都超预算，`15` 不可能配任何数，`R` 左移 |
| 第 2 步 | `0`（`2`） | `2`（`11`） | `13 > 9` | `2 + 11` 仍超预算，淘汰 `11`，`R` 继续左移 |
| 第 3 步 | `0`（`2`） | `1`（`7`） | `9 === 9` | 精准命中目标，直接返回 `[0, 1]` |

你看，每次把 `R` 左移一格，本质上都在一瞬间排除了 `R` 和当前区间里全部元素的配对可能，这就是对撞指针能把 $O(n^2)$ 矩阵搜索砍成 $O(n)$ 折线搜索的数学底气。同样在经典的「盛最多水的容器」里，容量由较短的那块木板决定，往里移动长板绝不可能让容积变大，所以每次果断移动短板一定不会漏掉全局最优解。

第二种叫**快慢指针**，两个指针从同一侧出发但分工不同。在数组里，`fast` 像侦察兵一样在前面扫描全部元素，`slow` 像施工队一样标记「已经整理好的有效区间末尾」，每当 `fast` 挑出合格元素就搬到 `slow` 所在的位置并让 `slow` 前进一步。像页面白板图下半部分的有序数组 `[1, 1, 2, 3]` 原地去重，或者把数组里所有 `0` 挪到末尾，全都能在原地 $O(1)$ 空间内一口气写完。

到了 [单向链表](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 上，快慢指针还能玩出「龟兔赛跑」的花样。慢指针每次走 1 步，快指针每次走 2 步，快指针走到终点时慢指针正好停在链表正中点；如果链表里存在闭环，快指针早晚会在环里从背后套圈追上慢指针，连哈希集合都不用开。

第三种叫**分离双指针**，两根指针分别站在两个不同的有序数组或链表开头，谁眼前的元素更小就把谁收进结果并往前挪一步，这正是 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 合并阶段的核心动作。

我们可以用一张表汇总三种阵型的适用场景与性能表现。

| 双指针形态 | 移动方向 | 典型问题 | 时间复杂度 | 额外空间 |
| --- | --- | --- | --- | --- |
| 对撞指针 | 从两端向中间靠拢 | 有序两数之和、三数之和、盛水容器、验证回文 | $O(n)$（三数之和为 $O(n^2)$） | $O(1)$ |
| 快慢指针（数组） | 同向快慢分工读写 | 移动零、原地删除重复项、原地移除元素 | $O(n)$ | $O(1)$ |
| 快慢指针（链表） | 步长 1 与步长 2 同向 | 找链表中点、Floyd 判环与找入环口、倒数第 $k$ 个节点 | $O(n)$ | $O(1)$ |
| 分离双指针 | 分别扫描两条有序序列 | 合并两个有序数组、合并有序链表、求数组交集 | $O(m + n)$ | $O(1)$（不含输出） |

**双指针最迷人的地方在于用极其明确的不变量替代辅助内存，既把时间压到线性，又把额外空间死死守在 $O(1)$。**

## 真实工程里双指针都在干什么

双指针之所以是面试官最爱拿来做第一道热身题的技巧，是因为它在底层基础软件里真的每天都在跑。

![Floyd 龟兔快慢指针在链表环内相遇并 O(1) 定位入环节点](../../../../assets/whiteboard/twoPointers-floyd-cycle-zh.jpg)

关系型数据库和存储引擎里的归并连接（Sort-Merge Join）就是分离双指针的教科书级落地。当 PostgreSQL 或 MySQL 要把两张已经按连接键排好序的大表拼在一起，或者 RocksDB 的 LSM-Tree 在后台把多个有序数据文件合并成新文件时，引擎只需要在两路有序流上各挂一个读游标顺序前移，完全不用在内存里塞进庞大的哈希表，就能把磁盘顺序读取吞吐拉满。

在编程语言运行时里，标记压缩垃圾回收器（Mark-Compact GC）用的就是数组快慢指针。当 Java 虚拟机或 V8 引擎清理完堆内存中的废弃对象后，内存里会留下一堆碎片空洞。压缩阶段会用 `fast` 读指针扫描所有存活对象，用 `slow` 写指针紧贴着堆头把存活对象依次紧凑搬移过去，原地消除内存碎片，这套逻辑和 LeetCode 283 移动零几乎一模一样。

开发者天天在用的 Git Diff 也会用对撞双指针做前置加速。对比两份几千行的代码文件时，Diff 算法不会傻傻直接开建庞大的二维动态规划表，而是先派两根指针从文件开头同步往后扫跳过相同的头部行，再从文件末尾同步往前扫跳过相同的尾部行，把真正需要精算的核心差异区压缩到最小。

在后端路由和配置校验系统里，像 [编程导航](https://www.codefather.cn) 的短链跳转配置或任务流依赖链，一旦运维手滑配出了循环重定向，请求就会在线上死循环打满连接池。借助快慢指针判圈检测，服务只需要常数内存就能在加载配置阶段瞬间揪出隐蔽的闭环。

## 双指针、滑动窗口与哈希表怎么选型

新手常会纠结两个选型问题，一个是双指针和滑动窗口的界限，另一个是两数之和到底该写双指针还是哈希表。

如果你要找的是一段「连续子数组或连续子串」，需要边滑边维护区间内部的字符频次或累加和，优先想到 [滑动窗口](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；如果你要找的是「不要求相邻的元素配对」「原地修改数组结构」或者「链表位置与环路判定」，那就是广义双指针的主场。想对照完整案例，可以阅读 [滑动窗口 vs 双指针深度对比](https://algo.codefather.cn/compare/sliding-window-vs-two-pointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

至于两数之和该选哈希表还是对撞指针，要看输入有没有排好序以及题目要你返回什么。如果数组本来就无序，而且要求返回原始下标（比如经典的 LeetCode 1 两数之和），排序会打乱原下标，用哈希表一次 $O(n)$ 扫描是最省事的；反过来，如果数组已经有序，或者题目允许排序且要求返回不重复的数值组合（比如三数之和），排序加对撞双指针就能省掉 $O(n)$ 哈希表空间，去重逻辑也比哈希集合干净得多。

## 动手实现快慢指针与对撞指针

光听概念容易觉得简单，真正写起来，原地覆盖顺序和三数之和的去重边界最容易把人绊倒。我们亲手写两段最具代表性的双指针实战代码。

### 1、快慢指针原地移动零

在移动零（LC 283）里，`slow` 始终指向下一个待填入非零数字的位置，`fast` 负责从左往右探路。每当 `nums[fast]` 不等于 `0`，就把它和 `nums[slow]` 交换并把 `slow` 右移一格。这样做既保持了所有非零元素的原始先后顺序，又把全部 `0` 自然挤到了数组末尾。

#### 💻 快慢指针原地移动零（LC 283）

<details open>
<summary><b>Python</b></summary>

```python
def move_zeroes(nums: list[int]) -> list[int]:
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != 0:
            if slow != fast:
                nums[slow], nums[fast] = nums[fast], nums[slow]
            slow += 1
    return nums
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function moveZeroes(nums) {
  // slow 始终指向下一个待放置非零元素的位置
  let slow = 0;
  for (let fast = 0; fast < nums.length; fast++) {
    if (nums[fast] !== 0) {
      if (slow !== fast) {
        const tmp = nums[slow];
        nums[slow] = nums[fast];
        nums[fast] = tmp;
      }
      slow++;
    }
  }
  return nums;
}

// 运行多组边界自测
const a1 = moveZeroes([0, 1, 0, 3, 12]);
const a2 = moveZeroes([0, 0, 0]);
const a3 = moveZeroes([4, 2, 7]);
console.log("移动零结果:", JSON.stringify(a1), JSON.stringify(a2), JSON.stringify(a3));
const ok = JSON.stringify(a1) === "[1,3,12,0,0]" && JSON.stringify(a2) === "[0,0,0]" && JSON.stringify(a3) === "[4,2,7]";
console.log(ok ? "✅ 快慢指针原地移动零自测通过" : "❌ 请检查交换逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function moveZeroes(nums: number[]): number[] {
  let slow = 0;
  for (let fast = 0; fast < nums.length; fast++) {
    if (nums[fast] !== 0) {
      if (slow !== fast) {
        [nums[slow], nums[fast]] = [nums[fast], nums[slow]];
      }
      slow++;
    }
  }
  return nums;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MoveZeroes {
    public static void moveZeroes(int[] nums) {
        int slow = 0;
        for (int fast = 0; fast < nums.length; fast++) {
            if (nums[fast] != 0) {
                if (slow != fast) {
                    int tmp = nums[slow];
                    nums[slow] = nums[fast];
                    nums[fast] = tmp;
                }
                slow++;
            }
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

void moveZeroes(std::vector<int>& nums) {
    int slow = 0;
    for (int fast = 0; fast < static_cast<int>(nums.size()); ++fast) {
        if (nums[fast] != 0) {
            if (slow != fast) std::swap(nums[slow], nums[fast]);
            ++slow;
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func MoveZeroes(nums []int) {
	slow := 0
	for fast := 0; fast < len(nums); fast++ {
		if nums[fast] != 0 {
			if slow != fast {
				nums[slow], nums[fast] = nums[fast], nums[slow]
			}
			slow++
		}
	}
}
```

</details>


### 2、对撞指针进阶实战三数之和

三数之和（LC 15）是大厂一面出镜率极高的经典题，核心思路只有一句话，先排序把数组变成有序，再枚举第一个数 `nums[i]`，把剩下的两数之和交给 `left = i + 1` 和 `right = n - 1` 的对撞指针。

![三数之和排序后固定首位与三处去重跳过规则示意](../../../../assets/whiteboard/twoPointers-3sum-dedup-zh.jpg)

这道题真正的分水岭在于**三处去重**。外层固定 `i` 时，如果 `nums[i] === nums[i - 1]` 要跳过，避免第一位数重复；内层命中一组解后，`left` 和 `right` 在往中间收缩时也要各自跳过紧挨着的相同数字。还要注意如果最小的 `nums[i]` 本身都已经大于 `0`，后面全都是正数不可能凑出 `0`，直接提前结束循环还能再提速一大截。

#### 💻 对撞指针解三数之和与三处去重（LC 15）

<details open>
<summary><b>Python</b></summary>

```python
def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res: list[list[int]] = []
    n = len(nums)

    for i in range(n - 2):
        if nums[i] > 0:
            break
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        left, right = i + 1, n - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total == 0:
                res.append([nums[i], nums[left], nums[right]])
                while left < right and nums[left] == nums[left + 1]:
                    left += 1
                while left < right and nums[right] == nums[right - 1]:
                    right -= 1
                left += 1
                right -= 1
            elif total < 0:
                left += 1
            else:
                right -= 1
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  const n = nums.length;

  for (let i = 0; i < n - 2; i++) {
    // 最小数已经大于 0，后面不可能凑出 0，直接剪枝
    if (nums[i] > 0) break;
    // 第 1 处去重：跳过相同的第一个数
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1;
    let right = n - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        res.push([nums[i], nums[left], nums[right]]);
        // 第 2、3 处去重：跳过紧邻的重复左右值
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return res;
}

// 运行多组自测
const r1 = threeSum([-1, 0, 1, 2, -1, -4]);
const r2 = threeSum([0, 0, 0, 0]);
const r3 = threeSum([1, 2, 3]);
console.log("三数之和结果:", JSON.stringify(r1), "| 全零:", JSON.stringify(r2), "| 无解:", JSON.stringify(r3));
const pass = JSON.stringify(r1) === "[[-1,-1,2],[-1,0,1]]" && JSON.stringify(r2) === "[[0,0,0]]" && r3.length === 0;
console.log(pass ? "✅ 对撞指针三数之和自测全部通过" : "❌ 请检查排序与去重逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function threeSum(nums: number[]): number[][] {
  nums.sort((a, b) => a - b);
  const res: number[][] = [];
  const n = nums.length;

  for (let i = 0; i < n - 2; i++) {
    if (nums[i] > 0) break;
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1;
    let right = n - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        res.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class ThreeSum {
    public static List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        int n = nums.length;

        for (int i = 0; i < n - 2; i++) {
            if (nums[i] > 0) break;
            if (i > 0 && nums[i] == nums[i - 1]) continue;

            int left = i + 1, right = n - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum == 0) {
                    res.add(Arrays.asList(nums[i], nums[left], nums[right]));
                    while (left < right && nums[left] == nums[left + 1]) left++;
                    while (left < right && nums[right] == nums[right - 1]) right--;
                    left++;
                    right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    right--;
                }
            }
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

std::vector<std::vector<int>> threeSum(std::vector<int>& nums) {
    std::sort(nums.begin(), nums.end());
    std::vector<std::vector<int>> res;
    int n = static_cast<int>(nums.size());

    for (int i = 0; i < n - 2; ++i) {
        if (nums[i] > 0) break;
        if (i > 0 && nums[i] == nums[i - 1]) continue;

        int left = i + 1, right = n - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                res.push_back({nums[i], nums[left], nums[right]});
                while (left < right && nums[left] == nums[left + 1]) ++left;
                while (left < right && nums[right] == nums[right - 1]) --right;
                ++left;
                --right;
            } else if (sum < 0) {
                ++left;
            } else {
                --right;
            }
        }
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

import "sort"

func ThreeSum(nums []int) [][]int {
	sort.Ints(nums)
	var res [][]int
	n := len(nums)

	for i := 0; i < n-2; i++ {
		if nums[i] > 0 {
			break
		}
		if i > 0 && nums[i] == nums[i-1] {
			continue
		}
		left, right := i+1, n-1
		for left < right {
			sum := nums[i] + nums[left] + nums[right]
			if sum == 0 {
				res = append(res, []int{nums[i], nums[left], nums[right]})
				for left < right && nums[left] == nums[left+1] {
					left++
				}
				for left < right && nums[right] == nums[right-1] {
					right--
				}
				left++
				right--
			} else if sum < 0 {
				left++
			} else {
				right--
			}
		}
	}
	return res
}
```

</details>


## 常见双指针变种与下一步路线

吃透两根指针的配合之后，面试场上还有几款衍生形态非常值得顺手收入囊中。

第一款是**荷兰国旗三指针分区**（对应颜色分类 LC 75）。数组里只有 `0`、`1`、`2` 三种值时，用 `p0` 守住左边的 `0` 区、`p2` 守住右边的 `2` 区、`cur` 在中间扫描，一趟 $O(n)$ 原地完成三段切分。这套技巧直接延伸到了工业级 [快速排序](https://algo.codefather.cn/algorithms/sorting/quickSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的三路分区优化。

第二款是**Floyd 判环找入环点**。快慢指针在环内首次相遇后，只要把其中一个指针放回链表头节点，然后两根指针改成每次都走 1 步，它们再次相遇的那个节点，数学上严格就是环的入口节点。

第三款是**接雨水对撞双指针**。把原本需要左右两个前缀最大值数组的 $O(n)$ 空间，压缩成 `leftMax` 和 `rightMax` 两个变量，一边夹逼一边累加较矮那一侧能接住的雨水量，把空间复杂度直接降到 $O(1)$。

趁着双指针手感正好，推荐沿着下面这条路径继续往下打通。

先去复习 [滑动窗口](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会双指针在连续区间上的特化形态，再去看看 [单向链表](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把链表快慢指针一并吃透。刷题方面，立刻打开站内精讲依次拿下 [移动零](https://algo.codefather.cn/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[盛最多水的容器](https://algo.codefather.cn/problems/11-container-with-most-water?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[三数之和](https://algo.codefather.cn/problems/15-3sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [环形链表](https://algo.codefather.cn/problems/141-linked-list-cycle?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，双指针板块就能稳稳过关。

## 配套 LeetCode 真题

- [#283 移动零](https://leetcode.cn/problems/move-zeroes/) (Easy)
- [#11 盛最多水的容器](https://leetcode.cn/problems/container-with-most-water/) (Medium)
- [#15 三数之和](https://leetcode.cn/problems/3sum/) (Medium)
- [#42 接雨水](https://leetcode.cn/problems/trapping-rain-water/) (Hard)
- [#141 环形链表](https://leetcode.cn/problems/linked-list-cycle/) (Easy)

## 常见问题 (FAQ)

**Q: 对撞双指针一定要先把数组排好序吗？**

绝大多数和数值大小比较相关的对撞指针题（如两数之和 II、三数之和）必须先排序，因为只有有序才能靠「和偏大左移右指针、和偏小右移左指针」做正确剪枝。不过像验证回文串、反转数组、盛最多水的容器这类按位置对称或按短板决定的题目，并不需要提前排序。

**Q: 双指针和滑动窗口到底有什么本质区别？**

滑动窗口属于双指针的一个子集，特指左右两个指针同向向右推进、并且重点维护中间那段连续区间聚合状态（如窗口和、字符频次）的写法；而广义双指针覆盖更广，还包括两头对撞夹逼、数组原地读写覆写、链表快慢步长判环以及合并两条有序序列。

**Q: 为什么 Floyd 快慢指针判环时，快指针每次走 2 步、慢指针走 1 步，一定不会在环里跳过慢指针？**

一旦两个指针都进入环内，你可以把慢指针看成静止不动，那么快指针每一轮相对慢指针恰好只前进 2 - 1 = 1 步。相对速度每次只缩小 1 格距离，就像追及问题里一步步逼近，所以绝不可能跨过去，最多在环里绕一圈就必然精准相遇。

**Q: 两数之和题目什么时候用哈希表，什么时候用排序加双指针？**

如果输入无序且要求返回原数组下标，用哈希表一次遍历 O(n) 最方便，排序会破坏原有下标；如果输入本身已排好序，或者要求返回不重复的数值组合（如三数之和、四数之和）且希望省掉 O(n) 辅助内存，排序加对撞双指针更干净省空间。

**Q: 三数之和时间复杂度为什么是 O(n²)，没办法优化到 O(n log n) 吗？**

排序只需要 O(n log n)，但外层需要逐个固定第一个元素（共 n 次），内层对撞指针每次线性扫描 O(n)，两者相乘就是 O(n²)。在常规比较模型下，三数之和在最坏情况下本身就可能输出平方级别的三元组，O(n²) 已经是面试要求的标准最优复杂度。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
