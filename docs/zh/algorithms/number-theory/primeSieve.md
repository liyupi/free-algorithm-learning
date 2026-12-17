# 埃拉托斯特尼筛法 (Sieve of Eratosthenes)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

埃拉托斯特尼筛法（Sieve of Eratosthenes）是遇到质数就划掉它从 p² 开始的全部倍数，O(n log log n) 批量筛出 n 以内所有质数。时间复杂度为 O(n log log n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(n log log n)` | `O(n)` | `O(n log log n)` |

## 一句话建立直觉

**埃拉托斯特尼筛法**属于「数论算法」核心板块。用最通俗的话来说：遇到质数就划掉它从 p² 开始的全部倍数，O(n log log n) 批量筛出 n 以内所有质数。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **埃拉托斯特尼筛法** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「埃拉托斯特尼筛法、Sieve of Eratosthenes、primeSieve、埃氏筛」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **埃拉托斯特尼筛法** 能否把瓶颈降维打击。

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

埃拉托斯特尼筛法 的核心时间复杂度为 O(n log log n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 埃拉托斯特尼筛法？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 埃拉托斯特尼筛法？**

遇到质数就划掉它从 p² 开始的全部倍数，O(n log log n) 批量筛出 n 以内所有质数。 遇到 埃拉托斯特尼筛法、Sieve of Eratosthenes、primeSieve 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 埃拉托斯特尼筛法 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
