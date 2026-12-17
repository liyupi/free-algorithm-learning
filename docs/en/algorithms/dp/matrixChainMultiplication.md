# Matrix Chain Multiplication (矩阵链乘法)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/matrixChainMultiplication?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Matrix Chain Multiplication — The textbook Interval DP: choose optimal parenthesization to minimize scalar multiplications. It runs in O(n³) time and O(n²) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n³)` | `O(n²)` | `O(n³)` |

## Intuition First

**Matrix Chain Multiplication** is a foundational pillar of **Dynamic Programming**. In plain English: The textbook Interval DP: choose optimal parenthesization to minimize scalar multiplications.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n³)` | Core asymptotic runtime |
| Space | `O(n²)` | Auxiliary buffers or recursion call stack |


## When to Reach for Matrix Chain Multiplication

Whenever a problem mentions cues like 矩阵链乘法, Matrix Chain Multiplication, matrixChainMultiplication, 矩阵连乘, or your brute-force draft risks Time Limit Exceeded, check whether **Matrix Chain Multiplication** eliminates the bottleneck.

## Multi-Language Implementations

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

// 计算矩阵链的最小乘法次数
int matrixChainOrder(int p[], int n) {
    n = n - 1; // 矩阵数量
    
    // 创建dp表
    int** dp = (int**)malloc((n + 1) * sizeof(int*));
    for (int i = 0; i <= n; i++) {
        dp[i] = (int*)malloc((n + 1) * sizeof(int));
        // 初始化：单个矩阵的代价为0
        for (int j = 0; j <= n; j++) {
            dp[i][j] = (i == j) ? 0 : 0;
        }
    }
    
    // 填表：自底向上计算所有子链的最优解
    for (int L = 2; L <= n; L++) {
        for (int i = 1; i <= n - L + 1; i++) {
            int j = i + L - 1; // 子链的结束位置
            dp[i][j] = INT_MAX;
            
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
    
    int result = dp[1][n];
    
    // 释放内存
    for (int i = 0; i <= n; i++) {
        free(dp[i]);
    }
    free(dp);
    
    return result;
}

// 获取最优括号方案
char* getOptimalParenthesis(int p[], int n) {
    n = n - 1; // 矩阵数量
    
    // 创建dp表和分割点表
    int** dp = (int**)malloc((n + 1) * sizeof(int*));
    int** split = (int**)malloc((n + 1) * sizeof(int*));
    
    for (int i = 0; i <= n; i++) {
        dp[i] = (int*)malloc((n + 1) * sizeof(int));
        split[i] = (int*)malloc((n + 1) * sizeof(int));
        
        for (int j = 0; j <= n; j++) {
            dp[i][j] = (i == j) ? 0 : 0;
            split[i][j] = 0;
        }
    }
    
    // 填表
    for (int L = 2; L <= n; L++) {
        for (int i = 1; i <= n - L + 1; i++) {
            int j = i + L - 1;
            dp[i][j] = INT_MAX;
            
            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];
                
                if (cost < dp[i][j]) {
                    dp[i][j] = cost;
                    split[i][j] = k; // 记录最优分割点
                }
            }
        }
    }
    
    // 递归构建括号方案的函数
    char* buildParenthesis(int i, int j) {
        if (i == j) {
            char* result = (char*)malloc(10); // 足够存储"A"+数字
            sprintf(result, "A%d", i);
            return result;
        }
        
        int k = split[i][j];
        char* left = buildParenthesis(i, k);
        char* right = buildParenthesis(k + 1, j);
        
        // 计算结果长度
        int len = strlen(left) + strlen(right) + 3; // 额外的括号和终止符
        char* result = (char*)malloc(len);
        
        sprintf(result, "(%s%s)", left, right);
        
        // 释放临时字符串
        free(left);
        free(right);
        
        return result;
    }
    
    char* result = buildParenthesis(1, n);
    
    // 释放内存
    for (int i = 0; i <= n; i++) {
        free(dp[i]);
        free(split[i]);
    }
    free(dp);
    free(split);
    
    return result;
}

int main() {
    int dimensions[] = {30, 35, 15, 5, 10};
    int size = sizeof(dimensions) / sizeof(dimensions[0]);
    
    int minOperations = matrixChainOrder(dimensions, size);
    char* optimalParenthesis = getOptimalParenthesis(dimensions, size);
    
    printf("最小乘法运算次数: %d\n", minOperations);
    printf("最优括号方案: %s\n", optimalParenthesis);
    
    // 另一个例子
    int dimensions2[] = {5, 10, 3, 12, 5, 50, 6};
    int size2 = sizeof(dimensions2) / sizeof(dimensions2[0]);
    
    int minOperations2 = matrixChainOrder(dimensions2, size2);
    char* optimalParenthesis2 = getOptimalParenthesis(dimensions2, size2);
    
    printf("\n另一个例子:\n");
    printf("最小乘法运算次数: %d\n", minOperations2);
    printf("最优括号方案: %s\n", optimalParenthesis2);
    
    // 释放内存
    free(optimalParenthesis);
    free(optimalParenthesis2);
    
    return 0;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Matrix Chain Multiplication?**

Matrix Chain Multiplication operates in O(n³) time and O(n²) space.

**Q: What is the fastest way for beginners to master Matrix Chain Multiplication?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Matrix Chain Multiplication over alternatives?**

The textbook Interval DP: choose optimal parenthesization to minimize scalar multiplications. Reach for it whenever you encounter 矩阵链乘法, Matrix Chain Multiplication, matrixChainMultiplication requirements.

**Q: What is the #1 interview pitfall with Matrix Chain Multiplication?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
