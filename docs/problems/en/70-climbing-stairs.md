# #70 Climbing Stairs (爬楼梯)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/70-climbing-stairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/70-climbing-stairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/climbing-stairs/](https://leetcode.com/problems/climbing-stairs/)

Climbing Stairs is the foundational 1D dynamic programming problem built on the Fibonacci recurrence dp[i] = dp[i - 1] + dp[i - 2], derived from the last move being 1 or 2 steps. Using two rolling variables runs in O(n) time and O(1) auxiliary space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Easy | dp | `O(n)` | `O(1)` |

## Original Summary

You stand at the bottom of a staircase with n steps and may climb either 1 or 2 steps per move. Count how many distinct ways you can reach the top of step n. For example, a 5-step staircase has 8 distinct ways to climb.

When approaching this problem for the first time, it is natural to think of plain recursion that tries taking 1 step and 2 steps at every position. Although that mirrors the rules directly, it recomputes the same subproblems over and over. Reaching step 5 asks for steps 4 and 3, and step 4 asks for step 3 again, causing the call tree to explode exponentially in $O(2^n)$ time once $n$ grows beyond around 40.

We can eliminate that redundant work by looking backward from the final step. Because every move covers either 1 or 2 steps, any valid sequence landing on step $i$ must have come directly from step $i - 1$ or step $i - 2$. Those two groups of paths end with different final jumps, so they never overlap and together cover every possible way to reach step $i$.

Defining $dp[i]$ as the number of distinct ways to reach step $i$ immediately yields the recurrence $dp[i] = dp[i - 1] + dp[i - 2]$, with base values $dp[1] = 1$ and $dp[2] = 2$. Stepping upward from $3$ to $n$ computes every state once in linear $O(n)$ time.

Notice one more optimization before writing code: each state looks back at only the two immediately preceding values. Rather than allocating a full array of size $n + 1$, we can hold two rolling variables `prev2` and `prev1` and shift them forward on every iteration, bringing auxiliary memory all the way down to $O(1)$.

## Fresh Dry-Run Example

Let us trace $n = 5$ by hand with our two rolling variables. Because $n > 2$, we initialize `prev2 = 1` (step 1) and `prev1 = 2` (step 2).

At step 3, we add the previous two counts to get `curr = 1 + 2 = 3`, then shift the window to `prev2 = 2` and `prev1 = 3`. At step 4, we compute `curr = 2 + 3 = 5` and shift to `prev2 = 3` and `prev1 = 5`. Finally at step 5, we compute `curr = 3 + 5 = 8` and set `prev1 = 8`. The loop finishes and returns `8`, matching all 8 distinct climbs for 5 steps.

**Complexity**: `O(n)` / `O(1)` — A single loop runs from step 3 to n doing constant work per step, giving O(n) time. Only a constant number of scalar variables track the last two states, giving O(1) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def climb_stairs(n: int) -> int:
    if n <= 2:
        return n
    prev2, prev1 = 1, 2
    for _ in range(3, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function climbStairs(n) {
  if (n <= 2) return n;
  let prev2 = 1;
  let prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function climbStairs(n: number): number {
  if (n <= 2) return n;
  let prev2 = 1;
  let prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int climbStairs(int n) {
        if (n <= 2) {
            return n;
        }
        int prev2 = 1;
        int prev1 = 2;
        for (int i = 3; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
class Solution {
public:
    int climbStairs(int n) {
        if (n <= 2) return n;
        int prev2 = 1;
        int prev1 = 2;
        for (int i = 3; i <= n; ++i) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func climbStairs(n int) int {
	if n <= 2 {
		return n
	}
	prev2, prev1 := 1, 2
	for i := 3; i <= n; i++ {
		prev2, prev1 = prev1, prev1+prev2
	}
	return prev1
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: How does the recurrence change if we can climb 1, 2, or 3 steps at a time?**

Simply sum the previous three states: dp[i] = dp[i - 1] + dp[i - 2] + dp[i - 3], starting from dp[0] = 1, dp[1] = 1, dp[2] = 2. For an arbitrary set of allowed step sizes, the problem generalizes to counting permutations in an unbounded knapsack.

**Q: Can we compute the answer faster than O(n) when n is huge (e.g., 10^9)?**

Yes. You can express the recurrence as a 2x2 transformation matrix and raise it to the (n - 1)-th power using binary exponentiation in O(log n) time, applying modulo arithmetic at each multiplication when required.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
