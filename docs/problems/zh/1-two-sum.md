# #1 两数之和 (Two Sum)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/two-sum/](https://leetcode.cn/problems/two-sum/)

两数之和（LC 1）是哈希表入门第一题。单次遍历边走边存「数值到下标」映射，每步 O(1) 查补数，把耗时从 O(n²) 压到 O(n)，空间为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | hash | `O(n)` | `O(n)` |

![#1 两数之和 Whiteboard](../../../assets/whiteboard/prob-two-sum-zh.jpg)

## 题目核心要求

给你一组顺序打乱的整数和一个目标总和，要在里面找出两个不同位置的数，让它们加起来正好等于目标总和，最后返回这两个数各自的下标。题目保证每组有效输入恰好只有一对答案，而且同一个位置上的数字不能重复拿来用两次。

## 暴力两层循环为什么慢

刚接触算法时，大家看到这道题的第一反应几乎都是写两层循环。外层先抓起第 1 个数，内层再把后面剩下的数挨个加一遍，看看能不能凑出目标值 `target`。

数组只有几十个数时，这种写法确实一眨眼就算完了。可一旦数组长度冲到几万甚至几十万，几乎每两个数都要互相碰一次面，比较次数会暴涨到 $O(n^2)$ 级别，程序立马卡顿。

## 用「登记簿」秒找搭档

咱们把这道题换成生活场景就特别好懂。假设鱼皮在「编程导航」线下见面会搞破冰游戏，给每位到场的小伙伴发了一张数字牌，规定两张牌加起来正好等于 `target` 才能组队。

如果你站在门口，每进来一位新朋友，就拉着他把全场已经坐下的人挨个问一遍，那肯定慢得要命。更聪明的办法是在门口摆一本「签到登记簿」，也就是咱们代码里的哈希表，专门记下每个已经入场的人「手里拿着几号牌，坐在哪个座位」。

**其实内层循环费劲折腾了半天，核心就为了问一件事，我想要的那个「补数」到底来过没有。**

有了这本登记簿，咱们从左到右把数组走一遍就够了。每走到一个新数字 `num`，先心算出它需要的搭档 `need = target - num`，接着去登记簿里翻一眼。

如果登记簿里正好躺着 `need`，直接把登记簿记的旧下标和当前下标凑成答案返回。如果还没人来认领，再把当前数字和它的下标写进登记簿，放心地走向下一个位置。

## 容易踩的顺序坑

实现时有一个细节千万别写反，一定要坚持「先查登记簿，再把自己写进去」。

举个具体的例子，假如目标总和是 `10`，当前走到下标 `2` 拿到的数字刚好是 `5`。如果你手快先把 `5` 写进了哈希表，再去查 `10 - 5 = 5`，程序就会把同一个位置的 `5` 跟自己配成一对，直接违反「不能重复用同一元素」的规矩。

坚持先查后存的话，只有数组里真的出现了另一个 `5` 才会配对成功。而且就算数组里混着负数或者重复数字，这套逻辑照样稳稳跑通，完全不用多写特殊判断。

## 手算推演示例

咱们拿数组 `[4, 9, 13, 6]` 和目标总和 `15` 亲手走一遍。一开始哈希表是空的，咱们从下标 `0` 出发。

下标 `0` 的数字是 `4`，它需要的补数是 `15 - 4 = 11`。咱们查了一圈哈希表，里面空空如也，于是把 `4 -> 0` 记进哈希表。

来到下标 `1`，数字是 `9`，补数是 `15 - 9 = 6`。哈希表里目前只有 `4`，还没命中，咱们顺手记下 `9 -> 1`。

走到下标 `2`，数字是 `13`，补数是 `15 - 13 = 2`。查询再次落空，继续把 `13 -> 2` 写进哈希表。

最后走到下标 `3`，数字是 `6`，它要找的补数是 `15 - 6 = 9`。这一次去查哈希表，瞬间命中了刚才记下的 `9 -> 1`！程序立刻返回 `[1, 3]`，验算 `9 + 6 = 15`，只逛了一遍数组就把答案收入囊中。

**复杂度分析**: `O(n)` / `O(n)` — 我们最多把数组从头到尾遍历 1 遍，每一步在哈希表里查询和写入的均摊耗时都是 O(1)，所以总时间复杂度是 O(n)。最坏情况下答案藏在最后一位，哈希表要存下前面 n - 1 个数字，因此额外空间复杂度也是 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List

def two_sum(nums: List[int], target: int) -> List[int]:
    seen = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    const prevIndex = seen.get(need);
    if (prevIndex !== undefined) {
      return [prevIndex, i];
    }
    seen.set(nums[i], i);
  }
  return [];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) {
                return new int[] { seen.get(need), i };
            }
            seen.put(nums[i], i);
        }
        return new int[0];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < static_cast<int>(nums.size()); i++) {
            int need = target - nums[i];
            auto it = seen.find(need);
            if (it != seen.end()) {
                return {it->second, i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func twoSum(nums []int, target int) []int {
	seen := make(map[int]int, len(nums))
	for i, num := range nums {
		need := target - num
		if j, ok := seen[need]; ok {
			return []int{j, i}
		}
		seen[num] = i
	}
	return nil
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么不先把数组排序，再用左右双指针去找这两个数？**

题目要咱们返回的是原始数组里的下标，直接排序会把元素原本的位置彻底打乱。就算额外打包记录原始下标再排序，排序本身也要花掉 O(n log n) 的时间，不如单次遍历搭配哈希表的 O(n) 方案既快又省事。

**Q: 数组里出现重复数字时，哈希表把旧下标覆盖掉会不会漏解？**

完全不会漏解。如果这两个相同的数字正好凑成正确答案，那遍历到第 2 个数时，先查哈希表就会直接命中第 1 个数的下标并返回。如果它们压根不是一起配对的答案，说明这个数值在唯一解里最多出现 1 次，留着最新的下标照样能和后面的补数顺利牵手。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
