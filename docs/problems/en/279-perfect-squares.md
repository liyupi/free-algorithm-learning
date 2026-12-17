# #279 Perfect Squares (完全平方数)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/perfect-squares/](https://leetcode.com/problems/perfect-squares/)

Perfect Squares maps cleanly to minimum-item unbounded knapsack DP with recurrence dp[i] = min(dp[i - j*j] + 1). Filling the table bottom-up solves the problem in O(n * sqrt(n)) time and O(n) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | dp | `O(n * sqrt(n))` | `O(n)` |

## Original Summary

Given a positive integer n, find the minimum number of perfect squares (such as 1, 4, 9, 16) whose sum equals n. You may reuse the same square any number of times. For example, n = 10 equals 9 + 1, so the answer is 2.

It is tempting to greedily subtract the largest square that fits at every step, yet that heuristic breaks quickly. For 12, greedily picking 9 leaves 3, forcing 9 + 1 + 1 + 1 (4 squares), whereas 4 + 4 + 4 needs only 3 squares.

Greedy fails because taking the largest square locally can strand you at an awkward remainder. Instead, reframe the task as an unbounded knapsack problem: the target capacity is $n$, the available items are all perfect squares $1^2, 2^2, 3^2, \dots \le n$ with unlimited supply, and our goal is the fewest items summing to $n$.

Define $dp[i]$ as the minimum number of perfect squares summing to $i$, with base case $dp[0] = 0$. Because any integer $i$ can always be formed from $i$ copies of $1^2$, initializing $dp[i] = i$ gives a safe upper bound. For each $i$ from $1$ to $n$, consider every possible final square $j^2 \le i$: picking $j^2$ leaves a remainder of $i - j^2$, which costs $dp[i - j^2] + 1$ squares in total.

Taking the smallest cost over all valid $j$ yields $dp[i] = \min_{j^2 \le i}(dp[i - j^2] + 1)$. Each value $i$ inspects at most $\sqrt{i}$ squares, and when the outer loop finishes, $dp[n]$ holds the exact minimum count.

## Fresh Dry-Run Example

Let us trace $n = 6$ with $dp[0] = 0$. At $i = 1$, only $j = 1$ fits, giving $dp[1] = dp[0] + 1 = 1$. At $i = 2$ and $i = 3$, $2^2 = 4$ is still too big, so using $1^2$ yields $dp[2] = 2$ and $dp[3] = 3$.

At $i = 4$, trying $j = 1$ gives $dp[3] + 1 = 4$, while trying $j = 2$ ($2^2 = 4$) gives $dp[0] + 1 = 1$, so $dp[4] = 1$. At $i = 5$, both $j = 1$ ($dp[4] + 1 = 2$) and $j = 2$ ($dp[1] + 1 = 2$) produce $dp[5] = 2$. Finally at $i = 6$, $j = 1$ gives $dp[5] + 1 = 3$ and $j = 2$ gives $dp[2] + 1 = 3$, so $dp[6] = 3$ (representing $4 + 1 + 1$).

**Complexity**: `O(n * sqrt(n))` / `O(n)` — The outer loop runs n times and each inner loop tests at most sqrt(i) squares, totaling O(n * sqrt(n)) time. The 1D dp array holds n + 1 entries, taking O(n) space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def num_squares(n: int) -> int:
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        best = i
        j = 1
        while j * j <= i:
            cand = dp[i - j * j] + 1
            if cand < best:
                best = cand
            j += 1
        dp[i] = best
    return dp[n]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function numSquares(n) {
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    let best = i;
    for (let j = 1; j * j <= i; j++) {
      best = Math.min(best, dp[i - j * j] + 1);
    }
    dp[i] = best;
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function numSquares(n: number): number {
  const dp: number[] = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    let best = i;
    for (let j = 1; j * j <= i; j++) {
      best = Math.min(best, dp[i - j * j] + 1);
    }
    dp[i] = best;
  }
  return dp[n];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    public int numSquares(int n) {
        int[] dp = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            int best = i;
            for (int j = 1; j * j <= i; j++) {
                best = Math.min(best, dp[i - j * j] + 1);
            }
            dp[i] = best;
        }
        return dp[n];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int numSquares(int n) {
        vector<int> dp(n + 1, 0);
        for (int i = 1; i <= n; ++i) {
            int best = i;
            for (int j = 1; j * j <= i; ++j) {
                best = min(best, dp[i - j * j] + 1);
            }
            dp[i] = best;
        }
        return dp[n];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func numSquares(n int) int {
	dp := make([]int, n+1)
	for i := 1; i <= n; i++ {
		best := i
		for j := 1; j*j <= i; j++ {
			cand := dp[i-j*j] + 1
			if cand < best {
				best = cand
			}
		}
		dp[i] = best
	}
	return dp[n]
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: Is there a mathematical shortcut faster than O(n * sqrt(n))?**

Yes. By Lagrange's Four-Square Theorem, every positive integer is the sum of at most 4 squares, so the answer is always 1, 2, 3, or 4. Checking Legendre's 4^k * (8m + 7) condition solves it in O(sqrt(n)) time, though interviewers generally expect the transferable DP or BFS approach first.

**Q: Why does Breadth-First Search (BFS) also solve this problem?**

Treat every remaining sum as a graph node where subtracting a square follows an unweighted edge. Running BFS outward from n guarantees that the very first level reaching 0 corresponds to the minimum number of squares.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
