# #136 Single Number (只出现一次的数字)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/136-single-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/136-single-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/single-number/](https://leetcode.com/problems/single-number/)

Single Number leverages bitwise XOR properties (a ^ a = 0, a ^ 0 = a, commutativity, and associativity) to cancel every duplicate pair in a single pass, finding the unique integer in O(n) time and O(1) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | tricks | `O(n)` | `O(1)` |

## Original Summary

Given a non-empty integer array nums where every element appears exactly twice except for one unique element, find that single number in linear time using constant extra space. For [7, 3, 5, 3, 7], the lone element is 5.

Without memory constraints, a hash map counts frequencies in $O(n)$ space, or sorting pairs up neighbors in $O(n \log n)$ time. Meeting both $O(n)$ time and $O(1)$ space simultaneously requires a sharper algebraic tool: bitwise XOR (`^`).

Bitwise XOR outputs `0` when two bits match and `1` when they differ, yielding three clean identities. Any integer XORed with itself cancels to zero ($a \oplus a = 0$); any integer XORed with zero stays unchanged ($a \oplus 0 = a$); and XOR is both commutative and associative, so the order of elements in the array does not matter at all.

Combining those three rules solves the problem effortlessly. Start an accumulator `ans = 0` and XOR it with every element in `nums`. Every duplicated pair cancels itself out to `0` no matter how far apart the two copies sit, leaving `0 ^ unique = unique` in `ans` at the end of a single pass.

## Fresh Dry-Run Example

Let us trace `[7, 3, 5, 3, 7]` in binary starting from `ans = 0 (000)`.

XOR `7 (111)`: `000 ^ 111 = 111` (`7`). XOR `3 (011)`: `111 ^ 011 = 100` (`4`). XOR `5 (101)`: `100 ^ 101 = 001` (`1`).

XOR the second `3 (011)`: `001 ^ 011 = 010` (`2`), canceling out both 3s. Finally XOR the second `7 (111)`: `010 ^ 111 = 101` (`5`), canceling out both 7s. The loop finishes with `ans = 5`.

**Complexity**: `O(n)` / `O(1)` — A single linear pass applies one XOR operation per element for O(n) time, using a single scalar accumulator for O(1) space.

## Verified 6-Language Solutions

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

## Interview Follow-Ups & FAQ

**Q: Does plain XOR still work if every other number appears three times instead of twice?**

No, because a ^ a ^ a equals a instead of 0. Instead, count how many numbers have bit k set across all 32 bit positions and take each count modulo 3; the remaining bits assemble the unique integer.

**Q: How can bit manipulation isolate two unique numbers when all other elements appear twice?**

XOR all elements to obtain diff = x ^ y. Extract any set bit such as the lowest set bit mask = diff & -diff—where x and y must differ—and partition the array into two buckets by (num & mask) to XOR each bucket separately.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
