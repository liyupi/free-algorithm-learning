# #136 只出现一次的数字 (Single Number)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/136-single-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/136-single-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/single-number/](https://leetcode.cn/problems/single-number/)

只出现一次的数字利用按位异或的自反性（a ^ a = 0）、零元性（a ^ 0 = a）以及交换结合律，将数组所有元素依次异或即可让成对数字自动抵消，以 O(n) 时间与 O(1) 空间找出唯一元素。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | tricks | `O(n)` | `O(1)` |

## 题目核心要求

给定一个非空整数数组 nums，里面除了某一个数字只出现过 1 次之外，其余每一个数字都恰好成对出现 2 次。请你在不借助额外存储结构的前提下，以线性时间找出那个唯一落单的数字。例如在数组 [7, 3, 5, 3, 7] 中，落单的数字是 5。

如果题目没有限制空间，我们可以用哈希表统计每个数字出现的次数，或者先排个序再成对检查。但哈希表需要 $O(n)$ 额外空间，排序需要 $O(n \log n)$ 时间，两者都没法同时满足「线性时间」和「常数空间」的双重要求。

要做到既不排序又不开哈希表，我们需要请出位运算里最神奇的消除工具，也就是按位异或（XOR，符号 `^`）。异或运算在二进制层面上遵循「相同位得 0、不同位得 1」，由此衍生出三条极其优美的代数性质：第一，任何数字和它自己异或都会彻底归零，也就是 $a \oplus a = 0$；第二，任何数字和 0 异或都保持原样，也就是 $a \oplus 0 = a$；第三，异或运算完全满足交换律与结合律，无论数字在数组里被打乱成什么顺序，我们都可以把相同的数字在脑海中凑到一起先互相抵消。

把这三条性质拼起来看，答案简直呼之欲出。我们只需要准备一个初始值为 0 的变量 `ans`，然后从头到尾把数组里的所有数字依次与 `ans` 做按位异或运算。所有成对出现的数字即便隔得很远，在整体异或过程中也会两两归零、凭空消失，最后留在 `ans` 里的就必然是那个唯一没有伴侣的数字与 0 异或后的结果，也就是它本身。整个算法连分支判断都不需要，几行代码就能以 $O(n)$ 时间和 $O(1)$ 空间优雅收官。

## 手算推演示例

我们来跟踪数组 `[7, 3, 5, 3, 7]` 的逐位异或过程（括号里写出二进制方便对照）。初始时 `ans = 0 (000)`。

读入 7 `(111)`：`000 ^ 111 = 111`，`ans = 7`。读入 3 `(011)`：`111 ^ 011 = 100`，`ans = 4`。读入 5 `(101)`：`100 ^ 101 = 001`，`ans = 1`。

接下来读入第二个 3 `(011)`：`001 ^ 011 = 010`，`ans = 2`，此时两枚 3 的影响已经完全抵消。最后读入第二个 7 `(111)`：`010 ^ 111 = 101`，`ans = 5`，两枚 7 的影响也彻底消去。循环结束，留在 `ans` 中的结果 5 正是唯一落单的数字。

**复杂度分析**: `O(n)` / `O(1)` — 算法只需线性遍历数组一次，对每个元素执行一次硬件级按位异或指令，时间复杂度为 O(n)；仅维护单个整型累积变量，空间复杂度为 O(1)。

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

**Q: 如果题目改成其余数字都出现 3 次、只有一个数字出现 1 次，还能直接全部异或吗？**

不能直接全部异或，因为三个相同的数异或后会剩下它本身而不是 0。此时可以按二进制的 32 个比特位分别统计所有数字在每一位上 1 的总个数，再对 3 取余，剩下的余数拼起来就是那个只出现一次的数字。

**Q: 如果数组里有两个不同的数字各只出现 1 次，其余数字都出现 2 次，该怎么用位运算拆分出来？**

先全部异或得到两个目标数的异或结果 diff = x ^ y。由于 x 与 y 不相等，diff 必然至少有一位是 1，取出最低位的 1（mask = diff & -diff），按该位是否为 1 把原数组分成两组分别异或，x 和 y 就会被分到不同组里并各自浮出水面。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
