# 矩阵链乘法 (Matrix Chain Multiplication)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

矩阵链乘法（Matrix Chain Multiplication）是区间 DP 教科书鼻祖：找出最优加括号顺序，让一连串矩阵相乘的总标量乘法次数最少。时间复杂度为 O(n³)，空间复杂度为 O(n²)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n³)` | `O(n²)` | `O(n³)` |

## 一句话建立直觉

**矩阵链乘法** 属于「动态规划」核心板块。用最通俗的大白话来理解，区间 DP 教科书鼻祖：找出最优加括号顺序，让一连串矩阵相乘的总标量乘法次数最少。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **矩阵链乘法**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n³)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n²)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「矩阵链乘法、Matrix Chain Multiplication、matrixChainMultiplication、矩阵连乘」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **矩阵链乘法** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def matrix_chain_order(dimensions):
    """
    矩阵链乘法的动态规划实现
    :param dimensions: 矩阵维度数组
    :return: 最小乘法次数和最优括号化方案
    """
    n = len(dimensions) - 1  # 矩阵数量
    
    # dp[i][j]表示计算A[i]×A[i+1]×...×A[j]所需的最小乘法次数
    dp = [[0 for _ in range(n + 1)] for _ in range(n + 1)]
    
    # bracket[i][j]表示A[i...j]的最优括号化位置
    bracket = [[0 for _ in range(n + 1)] for _ in range(n + 1)]
    
    # 初始情况：单个矩阵不需要乘法
    for i in range(1, n + 1):
        dp[i][i] = 0
    
    # l是矩阵链的长度
    for l in range(2, n + 1):
        for i in range(1, n - l + 2):
            j = i + l - 1
            dp[i][j] = float('inf')
            
            # 尝试所有可能的分割点
            for k in range(i, j):
                # 计算当前分割的代价
                cost = dp[i][k] + dp[k+1][j] + dimensions[i-1] * dimensions[k] * dimensions[j]
                
                if cost < dp[i][j]:
                    dp[i][j] = cost
                    bracket[i][j] = k
    
    # 生成最优括号化方案
    def print_optimal_parens(bracket, i, j):
        if i == j:
            return f"A{i}"
        
        k = bracket[i][j]
        left = print_optimal_parens(bracket, i, k)
        right = print_optimal_parens(bracket, k + 1, j)
        
        return f"({left} × {right})"
    
    parenthesization = print_optimal_parens(bracket, 1, n)
    
    return {
        "min_cost": dp[1][n],
        "parenthesization": parenthesization
    }

# 示例使用
dimensions = [30, 35, 15, 5, 10, 20, 25]
result = matrix_chain_order(dimensions)
print(f"最小乘法次数: {result['min_cost']}")
print(f"最优括号化方案: {result['parenthesization']}")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 矩阵链乘法的动态规划实现
 * @param {number[]} dimensions - 矩阵维度数组
 * @return {number} - 最小乘法次数
 */
function matrixChainOrder(dimensions) {
  const n = dimensions.length - 1; // 矩阵数量
  
  // dp[i][j]表示计算A[i]×A[i+1]×...×A[j]所需的最小乘法次数
  const dp = Array(n + 1).fill().map(() => Array(n + 1).fill(0));
  
  // bracket[i][j]表示A[i...j]的最优括号化位置
  const bracket = Array(n + 1).fill().map(() => Array(n + 1).fill(0));
  
  // 初始情况：单个矩阵不需要乘法
  for (let i = 1; i <= n; i++) {
    dp[i][i] = 0;
  }
  
  // l是矩阵链的长度
  for (let l = 2; l <= n; l++) {
    for (let i = 1; i <= n - l + 1; i++) {
      const j = i + l - 1;
      dp[i][j] = Infinity;
      
      // 尝试所有可能的分割点
      for (let k = i; k < j; k++) {
        // 计算当前分割的代价
        const cost = dp[i][k] + dp[k+1][j] + dimensions[i-1] * dimensions[k] * dimensions[j];
        
        if (cost < dp[i][j]) {
          dp[i][j] = cost;
          bracket[i][j] = k;
        }
      }
    }
  }
  
  // 生成最优括号化方案
  function printOptimalParens(bracket, i, j) {
    if (i === j) {
      return `A${i}`;
    }
    
    const k = bracket[i][j];
    const left = printOptimalParens(bracket, i, k);
    const right = printOptimalParens(bracket, k + 1, j);
    
    return `(${left} × ${right})`;
  }
  
  const parenthesization = printOptimalParens(bracket, 1, n);
  
  return {
    minCost: dp[1][n],
    parenthesization: parenthesization
  };
}

// 示例使用
const dimensions = [30, 35, 15, 5, 10, 20, 25];
const result = matrixChainOrder(dimensions);
console.log(`最小乘法次数: ${result.minCost}`);
console.log(`最优括号化方案: ${result.parenthesization}`);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Matrix Chain Multiplication
/**
 * 矩阵链乘法的动态规划实现
 * @param {number[]} dimensions - 矩阵维度数组
 * @return {number} - 最小乘法次数
 */
function matrixChainOrder(dimensions) {
  const n = dimensions.length - 1; // 矩阵数量
  
  // dp[i][j]表示计算A[i]×A[i+1]×...×A[j]所需的最小乘法次数
  const dp = Array(n + 1).fill().map(() => Array(n + 1).fill(0));
  
  // bracket[i][j]表示A[i...j]的最优括号化位置
  const bracket = Array(n + 1).fill().map(() => Array(n + 1).fill(0));
  
  // 初始情况：单个矩阵不需要乘法
  for (let i = 1; i <= n; i++) {
    dp[i][i] = 0;
  }
  
  // l是矩阵链的长度
  for (let l = 2; l <= n; l++) {
    for (let i = 1; i <= n - l + 1; i++) {
      const j = i + l - 1;
      dp[i][j] = Infinity;
      
      // 尝试所有可能的分割点
      for (let k = i; k < j; k++) {
        // 计算当前分割的代价
        const cost = dp[i][k] + dp[k+1][j] + dimensions[i-1] * dimensions[k] * dimensions[j];
        
        if (cost < dp[i][j]) {
          dp[i][j] = cost;
          bracket[i][j] = k;
        }
      }
    }
  }
  
  // 生成最优括号化方案
  function printOptimalParens(bracket, i, j) {
    if (i === j) {
      return `A${i}`;
    }
    
    const k = bracket[i][j];
    const left = printOptimalParens(bracket, i, k);
    const right = printOptimalParens(bracket, k + 1, j);
    
    return `(${left} × ${right})`;
  }
  
  const parenthesization = printOptimalParens(bracket, 1, n);
  
  return {
    minCost: dp[1][n],
    parenthesization: parenthesization
  };
}

// 示例使用
const dimensions = [30, 35, 15, 5, 10, 20, 25];
const result = matrixChainOrder(dimensions);
console.log(`最小乘法次数: ${result.minCost}`);
console.log(`最优括号化方案: ${result.parenthesization}`);
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MatrixChainMultiplication {
    public static int matrixChainOrder(int[] p) {
        int n = p.length - 1; // 矩阵数量
        
        // 创建dp表，dp[i][j]表示从第i个矩阵到第j个矩阵的最小代价
        int[][] dp = new int[n + 1][n + 1];
        
        // 初始化：单个矩阵的代价为0
        for (int i = 1; i <= n; i++) {
            dp[i][i] = 0;
        }
        
        // 填表：自底向上计算所有子链的最优解
        // L是当前考虑的矩阵链长度
        for (int L = 2; L <= n; L++) {
            for (int i = 1; i <= n - L + 1; i++) {
                int j = i + L - 1; // 子链的结束位置
                dp[i][j] = Integer.MAX_VALUE;
                
                // 尝试所有可能的分割点
                for (int k = i; k < j; k++) {
                    // 当前分割的代价 = 左子链代价 + 右子链代价 + 合并两子链的代价
                    int cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];
                    
                    // 更新最小代价
                    if (cost < dp[i][j]) {
                        dp[i][j] = cost;
                    }
                }
            }
        }
        
        // 返回整个链的最小代价
        return dp[1][n];
    }
    
    // 获取最优括号方案
    public static String getOptimalParenthesis(int[] p) {
        int n = p.length - 1;
        int[][] dp = new int[n + 1][n + 1];
        int[][] split = new int[n + 1][n + 1]; // 记录最优分割点
        
        // 初始化
        for (int i = 1; i <= n; i++) {
            dp[i][i] = 0;
        }
        
        // 填表
        for (int L = 2; L <= n; L++) {
            for (int i = 1; i <= n - L + 1; i++) {
                int j = i + L - 1;
                dp[i][j] = Integer.MAX_VALUE;
                
                for (int k = i; k < j; k++) {
                    int cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];
                    
                    if (cost < dp[i][j]) {
                        dp[i][j] = cost;
                        split[i][j] = k; // 记录最优分割点
                    }
                }
            }
        }
        
        // 构建括号方案
        return buildParenthesis(split, 1, n);
    }
    
    private static String buildParenthesis(int[][] split, int i, int j) {
        if (i == j) {
            return "A" + i;
        }
        
        int k = split[i][j];
        String left = buildParenthesis(split, i, k);
        String right = buildParenthesis(split, k + 1, j);
        
        return "(" + left + right + ")";
    }
    
    public static void main(String[] args) {
        int[] dimensions = {30, 35, 15, 5, 10};
        int minOperations = matrixChainOrder(dimensions);
        String optimalParenthesis = getOptimalParenthesis(dimensions);
        
        System.out.println("最小乘法运算次数: " + minOperations);
        System.out.println("最优括号方案: " + optimalParenthesis);
        
        // 另一个例子
        int[] dimensions2 = {5, 10, 3, 12, 5, 50, 6};
        int minOperations2 = matrixChainOrder(dimensions2);
        String optimalParenthesis2 = getOptimalParenthesis(dimensions2);
        
        System.out.println("\n另一个例子:");
        System.out.println("最小乘法运算次数: " + minOperations2);
        System.out.println("最优括号方案: " + optimalParenthesis2);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <climits>
#include <string>
using namespace std;

int matrixChainOrder(const vector<int>& p) {
    int n = p.size() - 1;
    
    // 创建dp表
    vector<vector<int>> dp(n + 1, vector<int>(n + 1, 0));
    
    // 填表
    for (int L = 2; L <= n; L++) {
        for (int i = 1; i <= n - L + 1; i++) {
            int j = i + L - 1;
            dp[i][j] = INT_MAX;
            
            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];
                dp[i][j] = min(dp[i][j], cost);
            }
        }
    }
    
    return dp[1][n];
}

string getOptimalParenthesis(const vector<int>& p) {
    int n = p.size() - 1;
    vector<vector<int>> dp(n + 1, vector<int>(n + 1, 0));
    vector<vector<int>> split(n + 1, vector<int>(n + 1, 0));
    
    // 填表
    for (int L = 2; L <= n; L++) {
        for (int i = 1; i <= n - L + 1; i++) {
            int j = i + L - 1;
            dp[i][j] = INT_MAX;
            
            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];
                if (cost < dp[i][j]) {
                    dp[i][j] = cost;
                    split[i][j] = k;
                }
            }
        }
    }
    
    // 构建括号方案
    function<string(int, int)> buildParenthesis = [&](int i, int j) -> string {
        if (i == j) {
            return "A" + to_string(i);
        }
        
        int k = split[i][j];
        string left = buildParenthesis(i, k);
        string right = buildParenthesis(k + 1, j);
        
        return "(" + left + right + ")";
    };
    
    return buildParenthesis(1, n);
}

int main() {
    vector<int> dimensions = {30, 35, 15, 5, 10};
    int minOperations = matrixChainOrder(dimensions);
    string optimalParenthesis = getOptimalParenthesis(dimensions);
    
    cout << "最小乘法运算次数: " << minOperations << endl;
    cout << "最优括号方案: " << optimalParenthesis << endl;
    
    // 另一个例子
    vector<int> dimensions2 = {5, 10, 3, 12, 5, 50, 6};
    int minOperations2 = matrixChainOrder(dimensions2);
    string optimalParenthesis2 = getOptimalParenthesis(dimensions2);
    
    cout << "\n另一个例子:" << endl;
    cout << "最小乘法运算次数: " << minOperations2 << endl;
    cout << "最优括号方案: " << optimalParenthesis2 << endl;
    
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
    "math"
)

// 计算矩阵链的最小乘法次数
func matrixChainOrder(p []int) int {
    n := len(p) - 1 // 矩阵数量
    
    // 创建dp表，dp[i][j]表示从第i个矩阵到第j个矩阵的最小代价
    dp := make([][]int, n+1)
    for i := 0; i <= n; i++ {
        dp[i] = make([]int, n+1)
    }
    
    // 填表：自底向上计算所有子链的最优解
    for L := 2; L <= n; L++ {
        for i := 1; i <= n-L+1; i++ {
            j := i + L - 1 // 子链的结束位置
            dp[i][j] = math.MaxInt32
            
            // 尝试所有可能的分割点
            for k := i; k < j; k++ {
                // 当前分割的代价 = 左子链代价 + 右子链代价 + 合并两子链的代价
                cost := dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j]
                
                // 更新最小代价
                if cost < dp[i][j] {
                    dp[i][j] = cost
                }
            }
        }
    }
    
    // 返回整个链的最小代价
    return dp[1][n]
}

// 获取最优括号方案
func getOptimalParenthesis(p []int) string {
    n := len(p) - 1 // 矩阵数量
    
    // 创建dp表和分割点表
    dp := make([][]int, n+1)
    split := make([][]int, n+1)
    
    for i := 0; i <= n; i++ {
        dp[i] = make([]int, n+1)
        split[i] = make([]int, n+1)
    }
    
    // 填表
    for L := 2; L <= n; L++ {
        for i := 1; i <= n-L+1; i++ {
            j := i + L - 1
            dp[i][j] = math.MaxInt32
            
            for k := i; k < j; k++ {
                cost := dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j]
                
                if cost < dp[i][j] {
                    dp[i][j] = cost
                    split[i][j] = k // 记录最优分割点
                }
            }
        }
    }
    
    // 构建括号方案
    var buildParenthesis func(int, int) string
    buildParenthesis = func(i, j int) string {
        if i == j {
            return fmt.Sprintf("A%d", i)
        }
        
        k := split[i][j]
        left := buildParenthesis(i, k)
        right := buildParenthesis(k+1, j)
        
        return "(" + left + right + ")"
    }
    
    return buildParenthesis(1, n)
}

func main() {
    dimensions := []int{30, 35, 15, 5, 10}
    
    minOperations := matrixChainOrder(dimensions)
    optimalParenthesis := getOptimalParenthesis(dimensions)
    
    fmt.Println("最小乘法运算次数:", minOperations)
    fmt.Println("最优括号方案:", optimalParenthesis)
    
    // 另一个例子
    dimensions2 := []int{5, 10, 3, 12, 5, 50, 6}
    
    minOperations2 := matrixChainOrder(dimensions2)
    optimalParenthesis2 := getOptimalParenthesis(dimensions2)
    
    fmt.Println("\n另一个例子:")
    fmt.Println("最小乘法运算次数:", minOperations2)
    fmt.Println("最优括号方案:", optimalParenthesis2)
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <limits.h>

int matrixChainOrder(int p[], int n) {
    n = n - 1;
    int** dp = (int**)malloc((n + 1) * sizeof(int*));
    for (int i = 0; i <= n; i++) {
        dp[i] = (int*)calloc(n + 1, sizeof(int));
    }

    for (int L = 2; L <= n; L++) {
        for (int i = 1; i <= n - L + 1; i++) {
            int j = i + L - 1;
            dp[i][j] = INT_MAX;
            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];
                if (cost < dp[i][j]) dp[i][j] = cost;
            }
        }
    }

    int result = dp[1][n];
    for (int i = 0; i <= n; i++) free(dp[i]);
    free(dp);
    return result;
}

static char* buildParenthesis(int** split, int i, int j) {
    if (i == j) {
        char* res = (char*)malloc(16);
        sprintf(res, "A%d", i);
        return res;
    }
    int k = split[i][j];
    char* left = buildParenthesis(split, i, k);
    char* right = buildParenthesis(split, k + 1, j);
    size_t len = strlen(left) + strlen(right) + 3;
    char* res = (char*)malloc(len);
    sprintf(res, "(%s%s)", left, right);
    free(left);
    free(right);
    return res;
}

char* getOptimalParenthesis(int p[], int n) {
    n = n - 1;
    int** dp = (int**)malloc((n + 1) * sizeof(int*));
    int** split = (int**)malloc((n + 1) * sizeof(int*));
    for (int i = 0; i <= n; i++) {
        dp[i] = (int*)calloc(n + 1, sizeof(int));
        split[i] = (int*)calloc(n + 1, sizeof(int));
    }

    for (int L = 2; L <= n; L++) {
        for (int i = 1; i <= n - L + 1; i++) {
            int j = i + L - 1;
            dp[i][j] = INT_MAX;
            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];
                if (cost < dp[i][j]) {
                    dp[i][j] = cost;
                    split[i][j] = k;
                }
            }
        }
    }

    char* result = buildParenthesis(split, 1, n);
    for (int i = 0; i <= n; i++) {
        free(dp[i]);
        free(split[i]);
    }
    free(dp);
    free(split);
    return result;
}

int main() {
    int dims[] = {30, 35, 15, 5, 10};
    int size = (int)(sizeof(dims) / sizeof(dims[0]));
    printf("最小乘法次数: %d\n", matrixChainOrder(dims, size));
    char* expr = getOptimalParenthesis(dims, size);
    printf("最优括号方案: %s\n", expr);
    free(expr);
    return 0;
}
```

</details>

## 常见问题 (FAQ)

**Q: 矩阵链乘法 的时间和空间复杂度分别是多少？**

矩阵链乘法 的核心时间复杂度为 O(n³)，空间复杂度为 O(n²)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 矩阵链乘法？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 矩阵链乘法？**

区间 DP 教科书鼻祖：找出最优加括号顺序，让一连串矩阵相乘的总标量乘法次数最少。在动态规划相关的刷题或工程研发中，当你遇到与 矩阵链乘法、Matrix Chain Multiplication、matrixChainMultiplication 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，矩阵链乘法 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 矩阵链乘法 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 矩阵链乘法 在真实后端或前端软件工程中有哪些应用？**

作为动态规划中的基础构建模块，矩阵链乘法 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 矩阵链乘法 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「动态规划」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
