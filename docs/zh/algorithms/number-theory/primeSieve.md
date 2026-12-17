# 埃拉托斯特尼筛法 (Sieve of Eratosthenes)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/number-theory/primeSieve?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

埃拉托斯特尼筛法（Sieve of Eratosthenes）是遇到质数就划掉它从 p² 开始的全部倍数，O(n log log n) 批量筛出 n 以内所有质数。时间复杂度为 O(n log log n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 数论算法 | `O(n log log n)` | `O(n)` | `O(n log log n)` |

## 一句话建立直觉

**埃拉托斯特尼筛法** 属于「数论算法」核心板块。用最通俗的大白话来理解，遇到质数就划掉它从 p² 开始的全部倍数，O(n log log n) 批量筛出 n 以内所有质数。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **埃拉托斯特尼筛法**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「埃拉托斯特尼筛法、Sieve of Eratosthenes、primeSieve、埃氏筛」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **埃拉托斯特尼筛法** 来打破性能瓶颈。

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
