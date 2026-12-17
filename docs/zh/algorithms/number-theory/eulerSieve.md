# 欧拉线性筛 (Euler Linear Sieve)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

欧拉线性筛（Euler Linear Sieve）是确保每个合数只被它的最小质因子筛掉一次，把质数筛选复杂度彻底压到严格 O(n)。时间复杂度为 O(n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(n)` | `O(n)` | `O(n)` |

## 一句话建立直觉

**欧拉线性筛**属于「数论算法」核心板块。用最通俗的话来说：确保每个合数只被它的最小质因子筛掉一次，把质数筛选复杂度彻底压到严格 O(n)。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **欧拉线性筛** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「欧拉线性筛、Euler Linear Sieve、eulerSieve、线性筛」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **欧拉线性筛** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def euler_sieve(n: int) -> list[int]:
    is_composite = bytearray(n + 1)
    primes: list[int] = []
    for i in range(2, n + 1):
        if not is_composite[i]:
            primes.append(i)
        for p in primes:
            if i * p > n:
                break
            is_composite[i * p] = 1
            if i % p == 0:
                break
    return primes
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 欧拉线性筛：每个合数只会被其最小质因子筛掉一次，严格 O(n)
function eulerSieve(n) {
  const isComposite = new Uint8Array(n + 1);
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (!isComposite[i]) primes.push(i);
    for (const p of primes) {
      if (i * p > n) break;
      isComposite[i * p] = 1;
      if (i % p === 0) break; // 关键：保证每个合数仅由最小质因子筛除
    }
  }
  return primes;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function eulerSieve(n: number): number[] {
  const isComposite = new Uint8Array(n + 1);
  const primes: number[] = [];
  for (let i = 2; i <= n; i++) {
    if (!isComposite[i]) primes.push(i);
    for (const p of primes) {
      if (i * p > n) break;
      isComposite[i * p] = 1;
      if (i % p === 0) break;
    }
  }
  return primes;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class EulerSieve {
    public static List<Integer> sieve(int n) {
        boolean[] comp = new boolean[n + 1];
        List<Integer> primes = new ArrayList<>();
        for (int i = 2; i <= n; i++) {
            if (!comp[i]) primes.add(i);
            for (int p : primes) {
                if ((long) i * p > n) break;
                comp[i * p] = true;
                if (i % p == 0) break;
            }
        }
        return primes;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

std::vector<int> eulerSieve(int n) {
    std::vector<bool> comp(n + 1, false);
    std::vector<int> primes;
    for (int i = 2; i <= n; ++i) {
        if (!comp[i]) primes.push_back(i);
        for (int p : primes) {
            if (1LL * i * p > n) break;
            comp[i * p] = true;
            if (i % p == 0) break;
        }
    }
    return primes;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package mathalgo

func EulerSieve(n int) []int {
	comp := make([]bool, n+1)
	var primes []int
	for i := 2; i <= n; i++ {
		if !comp[i] {
			primes = append(primes, i)
		}
		for _, p := range primes {
			if i*p > n {
				break
			}
			comp[i*p] = true
			if i%p == 0 {
				break
			}
		}
	}
	return primes
}
```

</details>

## 配套 LeetCode 真题

- [#204 计数质数](https://leetcode.cn/problems/count-primes/) (Medium)

## 常见问题 (FAQ)

**Q: 欧拉线性筛 的时间和空间复杂度分别是多少？**

欧拉线性筛 的核心时间复杂度为 O(n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 欧拉线性筛？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 欧拉线性筛？**

确保每个合数只被它的最小质因子筛掉一次，把质数筛选复杂度彻底压到严格 O(n)。 遇到 欧拉线性筛、Euler Linear Sieve、eulerSieve 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 欧拉线性筛 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
