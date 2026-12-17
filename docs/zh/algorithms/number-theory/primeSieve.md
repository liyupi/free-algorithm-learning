# 埃拉托斯特尼筛法 (Sieve of Eratosthenes)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

埃拉托斯特尼筛法（Sieve of Eratosthenes），遇到质数就划掉它从 p² 开始的全部倍数，O(n log log n) 批量筛出 n 以内所有质数。它的典型时间复杂度为 O(n log log n)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(n log log n)` | `O(n)` | `O(n log log n)` |

## 一个个数去试除有多慢

鱼皮在做算法练习时遇到一个经典需求，要找出 `1` 到 `1000000` 之间一共有多少个质数（也就是只能被 `1` 和它自己整除的大于 `1` 的整数）。

最容易想到的做法是逐个检验。每拿到一个数 `x`，就从 `2` 开始一直试除到 $\sqrt{x}$，只要都没整除，就记下来算一个质数。

数字只到几千的时候这样写完全够用，可一旦范围扩大到一百万，每个数都要跑一轮试除，总时间接近 $O(n \sqrt{n})$，运行起来明显发卡。

## 换个方向去排除合数

两千多年前的古希腊学者埃拉托斯特尼提出了一个反向思路，也就是大名鼎鼎的「埃拉托斯特尼筛法」（大家常简称「埃氏筛」）。

既然挨个检验谁是质数太累，那我们干脆准备一张写满 `2` 到 `n` 的表，反过来把所有**合数**批量划掉，最后剩下的不就全是质数了吗！

具体操作像筛沙子一样顺畅。我们开一个布尔数组 `isPrime`，默认把 `2` 到 `n` 全标成质数。

从 `p = 2` 开始往后遍历，每遇到一个还没被划掉的数 `p`，它肯定就是质数。紧接着我们顺手把 `p` 的倍数统统标成合数，因为它们都能被 `p` 整除。

这里还有两个特别提速的小优化。

第一个优化是划倍数时不用从 `2 * p` 开始，直接从 `p * p` 开始划就行！拿 `p = 5` 举例子，比 `25` 小的倍数有 `10`、`15`、`20`，其实它们分别是 `2 * 5`、`3 * 5`、`4 * 5`，早就已经在处理 `2` 和 `3` 的时候被划得干干净净了。

第二个优化是外层循环只需要枚举到 $\sqrt{n}$。因为超过 $\sqrt{n}$ 的质数，它的平方已经大于 `n` 了，根本没有新倍数需要划。

**整套筛法的时间复杂度只有 $O(n \log \log n)$，几乎贴近线性，空间复杂度是 $O(n)$。**

## 筛出 20 以内质数

我们拿 `n = 20` 在纸上筛一遍，一开始 `2` 到 `20` 全部处于待定状态。

先看 `p = 2`，没被划掉，确认它是质数。从 $2^2 = 4$ 开始，每隔 `2` 划掉一个，于是 `4, 6, 8, 10, 12, 14, 16, 18, 20` 全部出局。

接着看 `p = 3`，没被划掉，确认它是质数。从 $3^2 = 9$ 开始，每隔 `3` 划掉一个，划掉 `9, 12, 15, 18`。留意一下，这里 `12` 和 `18` 其实被重复划了一次。

再看 `p = 4`，早就已经被划掉了，直接跳过。

轮到 `p = 5`，此时 $5^2 = 25$ 已经超过 `20`，外层循环直接结束！

最后把表里所有没被划掉的数字收起来，得到 `2, 3, 5, 7, 11, 13, 17, 19`，正好 8 个质数，一个不多一个不少。

## 适用场景与常见坑

只要题目需要批量判断某范围内多个数是不是质数（比如 LC 204「计数质数」），或者需要预处理质数表给后续分解质因数使用，埃氏筛通常是首选，因为它代码极短，只有十来行，而且在实际内存缓存表现上快得惊人。

新手写埃氏筛容易踩中三个小坑。

第一是忘记把 `0` 和 `1` 提前标记成非质数，导致输入 `n = 0` 或 `n = 1` 时统计出错。

第二是内层循环起点写成 `int j = p * p` 时，如果 `n` 比较大（比如 `p` 超过 `46340`），`p * p` 会超出 32 位整型上限变成负数导致数组越界。安全做法是外层写成 `p <= n / p` 或者把乘积转成 64 位整数。

第三是如果只需要筛选超大区间里的一小段（比如 `[L, R]`，其中 `R` 到了 $10^{12}$ 但区间宽度 `R - L` 只有 $10^6$），普通筛法开不下这么大的数组，这时可以改用「区间筛」，先筛出 $\sqrt{R}$ 以内的质数，再去划掉 `[L, R]` 里的倍数。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def sieve_of_eratosthenes(n):
    """
    埃拉托斯特尼筛法实现 - 用于找出指定范围内的所有素数
    
    Args:
        n: 要筛选素数的范围上限，可以是单个数或[min, max]列表
        
    Returns:
        list: 指定范围内的所有素数列表
    """
    # 处理输入参数
    if isinstance(n, list) and len(n) == 2:
        min_val, max_val = n
    else:
        min_val, max_val = 0, n
    
    # 验证输入
    if max_val <= 1:
        return []
    
    # 创建大小为n+1的数组，初始假设所有数字都是素数
    is_prime = [True] * (max_val + 1)
    
    # 0和1不是素数
    is_prime[0] = is_prime[1] = False
    
    # 从2开始筛选过程
    p = 2
    while p * p <= max_val:
        # 如果p是素数，则标记其倍数
        if is_prime[p]:
            # 优化：如果有范围，从范围内第一个p的倍数开始
            start = max(p * p, (min_val // p + (1 if min_val % p else 0)) * p)
            
            # 标记p的所有倍数为非素数
            for i in range(start, max_val + 1, p):
                is_prime[i] = False
        p += 1
    
    # 收集范围内的所有素数
    primes = [i for i in range(max(2, min_val), max_val + 1) if is_prime[i]]
    
    return primes
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 埃拉托斯特尼筛法实现 - 用于找出指定范围内的所有素数
 * @param {number[]|number} input - 要筛选素数的范围[min, max]或范围上限
 * @returns {number[]} - 返回指定范围内的所有素数数组
 */
function sieveOfEratosthenes(input) {
  let min = 0, max = 0;
  
  // 处理输入参数
  if (Array.isArray(input) && input.length === 2) {
    [min, max] = input;
    if (min > max) [min, max] = [max, min];
  } else if (typeof input === 'number') {
    max = input;
  } else {
    return [];
  }
  
  // 验证输入
  if (max <= 1) return [];
  
  // 创建大小为max+1的数组，初始假设所有数字都是素数
  const isPrime = Array(max + 1).fill(true);
  
  // 0和1不是素数，标记为false
  isPrime[0] = isPrime[1] = false;
  
  // 从2开始筛选过程
  for (let p = 2; p * p <= max; p++) {
    // 如果p是素数，则标记其倍数
    if (isPrime[p]) {
      // 优化：如果有范围，从范围内第一个p的倍数开始
      const start = Math.max(p * p, Math.ceil(min / p) * p);
      
      // 从start开始标记p的所有倍数为非素数
      for (let i = start; i <= max; i += p) {
        isPrime[i] = false;
      }
    }
  }
  
  // 收集范围内的所有素数
  const primes = [];
  for (let i = Math.max(2, min); i <= max; i++) {
    if (isPrime[i]) {
      primes.push(i);
    }
  }
  
  return primes;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Sieve of Eratosthenes
/**
 * 埃拉托斯特尼筛法实现 - 用于找出指定范围内的所有素数
 * @param {number[]|number} input - 要筛选素数的范围[min, max]或范围上限
 * @returns {number[]} - 返回指定范围内的所有素数数组
 */
function sieveOfEratosthenes(input) {
  let min = 0, max = 0;
  
  // 处理输入参数
  if (Array.isArray(input) && input.length === 2) {
    [min, max] = input;
    if (min > max) [min, max] = [max, min];
  } else if (typeof input === 'number') {
    max = input;
  } else {
    return [];
  }
  
  // 验证输入
  if (max <= 1) return [];
  
  // 创建大小为max+1的数组，初始假设所有数字都是素数
  const isPrime = Array(max + 1).fill(true);
  
  // 0和1不是素数，标记为false
  isPrime[0] = isPrime[1] = false;
  
  // 从2开始筛选过程
  for (let p = 2; p * p <= max; p++) {
    // 如果p是素数，则标记其倍数
    if (isPrime[p]) {
      // 优化：如果有范围，从范围内第一个p的倍数开始
      const start = Math.max(p * p, Math.ceil(min / p) * p);
      
      // 从start开始标记p的所有倍数为非素数
      for (let i = start; i <= max; i += p) {
        isPrime[i] = false;
      }
    }
  }
  
  // 收集范围内的所有素数
  const primes = [];
  for (let i = Math.max(2, min); i <= max; i++) {
    if (isPrime[i]) {
      primes.push(i);
    }
  }
  
  return primes;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

/**
 * 埃拉托斯特尼筛法实现
 */
public class SieveOfEratosthenes {
    
    /**
     * 使用埃拉托斯特尼筛法找出指定范围内的所有素数
     * 
     * @param input 要筛选素数的范围，可以是单个上限值或包含[min, max]的数组
     * @return 范围内的所有素数列表
     */
    public static List<Integer> sieveOfEratosthenes(Object input) {
        int min = 0, max = 0;
        
        // 处理输入参数
        if (input instanceof int[]) {
            int[] range = (int[]) input;
            if (range.length == 2) {
                min = range[0];
                max = range[1];
            }
        } else if (input instanceof Integer) {
            max = (Integer) input;
        } else {
            return new ArrayList<>();
        }
        
        // 验证输入
        if (max <= 1) {
            return new ArrayList<>();
        }
        
        // 创建大小为max+1的布尔数组，初始假设所有数字都是素数
        boolean[] isPrime = new boolean[max + 1];
        for (int i = 2; i <= max; i++) {
            isPrime[i] = true;
        }
        
        // 从2开始筛选过程
        for (int p = 2; p * p <= max; p++) {
            // 如果p是素数，则标记其倍数
            if (isPrime[p]) {
                // 优化：如果有范围，从范围内第一个p的倍数开始
                int start = Math.max(p * p, (min / p + (min % p == 0 ? 0 : 1)) * p);
                
                // 标记p的所有倍数为非素数
                for (int i = start; i <= max; i += p) {
                    isPrime[i] = false;
                }
            }
        }
        
        // 收集范围内的所有素数
        List<Integer> primes = new ArrayList<>();
        for (int i = Math.max(2, min); i <= max; i++) {
            if (isPrime[i]) {
                primes.add(i);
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
#include <iostream>
#include <vector>

// 查找小于等于n的所有素数
std::vector<int> findPrimes(int n) {
    // 创建一个布尔数组，初始假设所有数都是素数
    std::vector<bool> isPrime(n + 1, true);
    
    // 0和1不是素数
    if (n >= 0) isPrime[0] = false;
    if (n >= 1) isPrime[1] = false;
    
    // 埃氏筛法核心逻辑
    for (int i = 2; i * i <= n; i++) {
        // 如果i是素数
        if (isPrime[i]) {
            // 将i的倍数标记为合数，从i*i开始
            for (int j = i * i; j <= n; j += i) {
                isPrime[j] = false;
            }
        }
    }
    
    // 收集所有素数
    std::vector<int> primes;
    for (int i = 2; i <= n; i++) {
        if (isPrime[i]) {
            primes.push_back(i);
        }
    }
    
    return primes;
}

// 查找指定范围[min, max]内的所有素数
std::vector<int> findPrimesInRange(int min, int max) {
    // 验证输入
    if (max <= 1) {
        return std::vector<int>();
    }
    
    // 创建一个布尔数组，初始假设所有数都是素数
    std::vector<bool> isPrime(max + 1, true);
    
    // 0和1不是素数
    isPrime[0] = isPrime[1] = false;
    
    // 埃氏筛法核心逻辑
    for (int p = 2; p * p <= max; p++) {
        if (isPrime[p]) {
            // 优化：计算大于等于min的第一个p的倍数
            int start = std::max(p * p, ((min + p - 1) / p) * p);
            
            // 标记p的所有倍数为非素数
            for (int i = start; i <= max; i += p) {
                isPrime[i] = false;
            }
        }
    }
    
    // 收集范围内的所有素数
    std::vector<int> primes;
    for (int i = std::max(2, min); i <= max; i++) {
        if (isPrime[i]) {
            primes.push_back(i);
        }
    }
    
    return primes;
}

int main() {
    int n = 100;
    std::vector<int> primes = findPrimes(n);
    
    std::cout << "小于等于 " << n << " 的素数有:" << std::endl;
    
    // 打印所有素数
    std::cout << "[";
    for (size_t i = 0; i < primes.size(); i++) {
        std::cout << primes[i];
        if (i < primes.size() - 1) {
            std::cout << ", ";
        }
    }
    std::cout << "]" << std::endl;
    
    std::cout << "共 " << primes.size() << " 个素数" << std::endl;
    
    // 测试范围查询
    int min = 50, max = 100;
    std::vector<int> rangeprimes = findPrimesInRange(min, max);
    
    std::cout << "范围 [" << min << ", " << max << "] 内的素数有:" << std::endl;
    std::cout << "[";
    for (size_t i = 0; i < rangeprimes.size(); i++) {
        std::cout << rangeprimes[i];
        if (i < rangeprimes.size() - 1) {
            std::cout << ", ";
        }
    }
    std::cout << "]" << std::endl;
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "fmt"
)

// 查找小于等于n的所有素数
func findPrimes(n int) []int {
    // 创建一个布尔数组，初始假设所有数都是素数
    isPrime := make([]bool, n+1)
    for i := range isPrime {
        isPrime[i] = true
    }
    
    // 0和1不是素数
    if n >= 0 {
        isPrime[0] = false
    }
    if n >= 1 {
        isPrime[1] = false
    }
    
    // 埃氏筛法核心逻辑
    for i := 2; i*i <= n; i++ {
        // 如果i是素数
        if isPrime[i] {
            // 将i的倍数标记为合数，从i*i开始
            for j := i * i; j <= n; j += i {
                isPrime[j] = false
            }
        }
    }
    
    // 收集所有素数
    primes := []int{}
    for i := 2; i <= n; i++ {
        if isPrime[i] {
            primes = append(primes, i)
        }
    }
    
    return primes
}

// 支持范围查询的素数筛法
func findPrimesInRange(min, max int) []int {
    // 验证输入
    if max <= 1 {
        return []int{}
    }
    
    // 创建一个布尔数组，初始假设所有数都是素数
    isPrime := make([]bool, max+1)
    for i := range isPrime {
        isPrime[i] = true
    }
    
    // 0和1不是素数
    isPrime[0] = false
    isPrime[1] = false
    
    // 埃氏筛法核心逻辑
    for p := 2; p*p <= max; p++ {
        if isPrime[p] {
            // 优化：从范围内第一个p的倍数开始
            start := p * p
            if min > p*p {
                // 计算大于等于min的第一个p的倍数
                start = (min + p - 1) / p * p
            }
            
            // 标记p的所有倍数为非素数
            for i := start; i <= max; i += p {
                isPrime[i] = false
            }
        }
    }
    
    // 收集范围内的所有素数
    primes := []int{}
    for i := max(2, min); i <= max; i++ {
        if isPrime[i] {
            primes = append(primes, i)
        }
    }
    
    return primes
}

// 辅助函数：返回两个数中的较大值
func max(a, b int) int {
    if a > b {
        return a
    }
    return b
}
```

</details>

## 常见问题 (FAQ)

**Q: 埃拉托斯特尼筛法 的时间和空间复杂度分别是多少？**

埃拉托斯特尼筛法 的核心时间复杂度为 O(n log log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 埃拉托斯特尼筛法？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 埃拉托斯特尼筛法？**

遇到质数就划掉它从 p² 开始的全部倍数，O(n log log n) 批量筛出 n 以内所有质数。在数论算法相关的刷题或工程研发中，当你遇到与 埃拉托斯特尼筛法、Sieve of Eratosthenes、primeSieve 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，埃拉托斯特尼筛法 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 埃拉托斯特尼筛法 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 埃拉托斯特尼筛法 在真实后端或前端软件工程中有哪些应用？**

作为数论算法中的基础构建模块，埃拉托斯特尼筛法 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 埃拉托斯特尼筛法 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「数论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
