# 欧拉线性筛 (Euler Linear Sieve)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/eulerSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

欧拉线性筛（Euler Linear Sieve），确保每个合数只被它的最小质因子筛掉一次，把质数筛选复杂度彻底压到严格 O(n)。它的典型时间复杂度为 O(n)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(n)` | `O(n)` | `O(n)` |

## 埃氏筛的小遗憾

刚跑完埃拉托斯特尼筛法，细心的鱼皮盯着刚才的手算记录发现了浪费的地方。

数字 `12` 在 `p = 2` 那一轮被划掉了一次，到了 `p = 3` 那一轮又被重复划掉了一次。

要是范围拉到 1000 万，像 `30` 这种合数会被 `2`、`3`、`5` 反复划掉三次，像 `210` 会被划掉四次。

这些重复动作拖慢了效率，让埃氏筛停留在 $O(n \log \log n)$。能不能设计一种筛法，让每个合数**有且只被划掉一次**呢？

## 只让最小质因子动手

欧拉线性筛就是冲着这个极致目标去的，它的核心铁律只有一句话。

**每个合数只能由它的「最小质因子」亲手筛掉，其他质因子一律不许插手。**

具体怎么做呢？除了标记数组 `isComposite`，我们再维护一个动态数组 `primes`，按从小到大的顺序存下已经找到的质数。

外层循环让 `i` 从 `2` 一路走到 `n`。如果 `i` 没被标记成合数，说明它是质数，直接放进 `primes`。

接着重点来了，不管当前的 `i` 是质数还是合数，我们都遍历 `primes` 里的每个质数 `p`（只要 `i * p <= n`），把 `i * p` 标成合数。

最灵魂的一行代码紧跟在标记后面，就是 `if (i % p == 0) break`。

为什么 `i` 一旦能被 `p` 整除，就必须立刻跳出内层循环呢？

我们来推一下。假设 `i` 已经包含因子 `p` 了，那么 `i` 自己可以写成 `p * k`。如果我们不刹车，继续拿 `primes` 里排在 `p` 后面的更大质数 `q` 去乘 `i`，得到的合数 `i * q` 其实就是 `p * (k * q)`。

你发现了吗？这个数的最小质因子明明是更小的 `p`，不是 `q`！如果现在让 `q` 把它筛掉，等以后遍历到 `k * q` 时又会被 `p` 筛一遍，就违背了铁律。

及时 `break` 之后，每一个合数都精准地只被标记 1 次，总操作次数严格压到了 $O(n)$，空间复杂度是 $O(n)$。

## 手算 12 以内零重复

让我们拿 `n = 12` 慢动作追踪一遍，看看 `12` 到底被谁筛掉的。

走到 `i = 2`，未标记，收入 `primes = [2]`。拿 `p = 2` 标记 `2 * 2 = 4`。因为 `2 % 2 == 0`，立刻跳出。

走到 `i = 3`，未标记，收入 `primes = [2, 3]`。先拿 `p = 2` 标记 `3 * 2 = 6`，`3 % 2` 不为 `0` 继续。再拿 `p = 3` 标记 `3 * 3 = 9`，`3 % 3 == 0`，跳出。

走到 `i = 4`，已经被标成合数，不加入 `primes`，但依然要进内层循环！拿 `p = 2` 标记 `4 * 2 = 8`。紧接着判断 `4 % 2 == 0`，立刻刹车跳出！留意看，我们成功阻止了用 `p = 3` 去标记 `4 * 3 = 12`。

走到 `i = 5`，未标记，收入 `primes = [2, 3, 5]`。拿 `p = 2` 标记 `5 * 2 = 10`；下一个 `5 * 3 = 15` 超过 `12`，结束。

走到 `i = 6`，已是合数，进内层循环。拿 `p = 2` 标记 `6 * 2 = 12`！看，合数 `12` 刚好在这里被它的最小质因子 `2` 精准筛掉了。随后 `6 % 2 == 0` 跳出。

往后 `i = 7` 加入质数表，`i = 11` 加入质数表，乘 `2` 都已超过 `12`。

回头检查一遍 `12` 以内的全部 6 个合数 `4, 6, 8, 9, 10, 12`，每一个都被不多不少恰好划掉了 1 次！

## 适用场景和常见坑

平时刷普通面试题，埃氏筛够快也好写。可到了算法竞赛、或者你需要一边筛质数一边顺手算出每个数的**最小质因子、欧拉函数 $\varphi(n)$、约数个数**这类积性函数时，欧拉筛几乎是无可替代的利器。

写欧拉筛时有三个特别容易搞反的坑。

第一个是把 `if (i % p == 0) break` 写到了标记 `isComposite[i * p] = true` 前面。千万不能换顺序，必须先把当前的 `i * p` 标掉再刹车，不然像 `4 = 2 * 2`、`8 = 4 * 2` 这些数全都漏筛了。

第二个是以为只有 `i` 是质数才进内层循环，如果跳过合数 `i`，那 `8` 和 `12` 永远不会被生成出来。

第三个是内层条件写 `i * p <= n` 容易溢出，最好写成 `p <= n / i` 来守住整数边界。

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

欧拉线性筛 的核心时间复杂度为 O(n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 欧拉线性筛？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 欧拉线性筛？**

确保每个合数只被它的最小质因子筛掉一次，把质数筛选复杂度彻底压到严格 O(n)。在数论算法相关的刷题或工程研发中，当你遇到与 欧拉线性筛、Euler Linear Sieve、eulerSieve 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，欧拉线性筛 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 欧拉线性筛 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 欧拉线性筛 在真实后端或前端软件工程中有哪些应用？**

作为数论算法中的基础构建模块，欧拉线性筛 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 欧拉线性筛 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「数论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
