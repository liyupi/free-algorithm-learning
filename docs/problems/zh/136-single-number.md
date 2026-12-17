# #136 只出现一次的数字 (Single Number)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/136-single-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/136-single-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/single-number/](https://leetcode.cn/problems/single-number/)

只出现一次的数字巧用按位异或「相同归零、遇零不变、可换顺序」三大性质，遍历一遍将全部数字累异或，成对数字自动抵消，O(n) 时间和 O(1) 空间秒出唯一落单数。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | tricks | `O(n)` | `O(1)` |

## 题目核心要求

给你一个非空整数数组 nums，里面除了某一个数字只出现过 1 次之外，其他每个数字都正好成对出现 2 次。要求你在不开额外存储结构的前提下，只用线性时间把那个唯一落单的数字找出来。比如在 [7, 3, 5, 3, 7] 里，落单的数字就是 5。

## 常规解法为何不达标

这题很像鱼皮洗完衣服叠袜子，满筐袜子全都是成双成对的，唯独混进去一只落单的。如果题目不限制内存，随手开个哈希表计数就行；不限制时间，排个序再两两比对也挺轻松。

可哈希表要吃掉 $O(n)$ 空间，排序要花掉 $O(n \log n)$ 时间，两者都没法同时满足「线性时间」和「常数空间」的双重硬指标。

## 位运算消除神器异或

既不能排序又不准开哈希表，咱们得请出位运算里最神奇的消除工具，也就是按位异或（XOR，符号是 `^`）。

在二进制层面上，异或的规则特别好记，两个比特位相同就得 0，不同就得 1。顺着这个规则，马上能推出三条贼好用的性质。

第一条，任何数跟自己异或都会彻底归零，也就是 $a \oplus a = 0$。第二条，任何数跟 0 异或都原封不动，也就是 $a \oplus 0 = a$。

第三条最关键，异或满足交换律和结合律，不管数字在数组里被打得多乱，咱们都可以把相同的数字在脑子里凑成一对先互相消掉。

## 一行循环直接收尾

**把这三条性质拼在一块，只要把数组里的所有数字从头到尾全异或一遍，成对的数字自然两两归零消失。**

落实到代码里，先准备一个初始值为 0 的变量 `ans`，再遍历整个数组依次执行 `ans ^= num`。不管成对的两个数字隔了多远，最后都会互相抵消干净，留在 `ans` 里的铁定就是那个落单数字与 0 异或后的结果，也就是它本身。连一个 `if` 判断都不用写，就能在 $O(n)$ 时间和 $O(1)$ 空间内利落收工。

## 手算推演示例

咱们拿数组 `[7, 3, 5, 3, 7]` 来走一遍逐位异或的过程，括号里写上二进制方便你对照。起步设好 `ans = 0 (000)`。

先读进 7 `(111)`，算出 `000 ^ 111 = 111`，`ans` 变成 7。再读进 3 `(011)`，算出 `111 ^ 011 = 100`，`ans` 变成 4。接着读进 5 `(101)`，算出 `100 ^ 101 = 001`，`ans` 变成 1。

下面精彩的地方来了。读进第二个 3 `(011)`，算出 `001 ^ 011 = 010`，`ans` 变成 2，两个 3 的影响已经彻底抵消。

最后读进第二个 7 `(111)`，算出 `010 ^ 111 = 101`，`ans` 回到 5，两个 7 也灰飞烟灭。循环结束，留在 `ans` 里的 5 就是唯一落单的数字。

**复杂度分析**: `O(n)` / `O(1)` — 程序只需从头到尾遍历数组一次，每个元素执行一次按位异或操作，时间复杂度是 O(n)。全程只维护了一个整型变量 ans，额外空间复杂度是 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def single_number(nums: list[int]) -> int:
    ans = 0
    for num in nums:
        ans ^= num
    return ans
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function singleNumber(nums) {
  let ans = 0;
  for (const num of nums) {
    ans ^= num;
  }
  return ans;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function singleNumber(nums: number[]): number {
  let ans = 0;
  for (const num of nums) {
    ans ^= num;
  }
  return ans;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int singleNumber(int[] nums) {
        int ans = 0;
        for (int num : nums) {
            ans ^= num;
        }
        return ans;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
using namespace std;

class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int ans = 0;
        for (int num : nums) {
            ans ^= num;
        }
        return ans;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func singleNumber(nums []int) int {
	ans := 0
	for _, num := range nums {
		ans ^= num
	}
	return ans
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果题目改成其他数字都出现 3 次、只有一个数字出现 1 次，还能直接全异或吗？**

直接全异或就不好使了，因为三个一样的数异或完会留下它自己，没法归零。这时可以盯着二进制的 32 个比特位，逐位统计所有数字在该位上 1 的总个数再对 3 取余，把余数拼起来就是那个落单的数字。

**Q: 如果数组里有两个不同数字各只出现 1 次，其余都出现 2 次，怎么用位运算拆开？**

先全部异或算出 `diff = x ^ y`。因为 `x` 和 `y` 不同，`diff` 至少有一位是 1，拿 `mask = diff & -diff` 抽出最低位的 1，按这一位是不是 1 把原数组分成两组各自异或，`x` 和 `y` 就会乖乖分家并各自露面。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
