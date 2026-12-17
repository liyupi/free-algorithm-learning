# Radix Sort (基数排序)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/sorting/radixSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Radix Sort — Sort numbers digit-by-digit from least to most significant using a stable pass for O(d(n + k)) time. It runs in O(d(n + k)) time and O(n + k) space and is stable, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Sorting Algorithms | `O(d(n + k))` | `O(n + k)` | `O(d(n + k))` |

## Sorting Multi-Digit IDs One Digit at a Time

Suppose Yupi needs to sort 5 ticket numbers `[170, 45, 75, 90, 2]`. Creating a Counting Sort table up to the maximum ID wastes huge memory when real IDs have 8 or 11 digits.

Radix Sort breaks each integer into individual digits (ones, tens, hundreds) and sorts one digit position per pass using only 10 buckets (`0` through `9`).

## Why Least Significant Digit First Works

Starting from the **rightmost digit (LSD)** feels backwards at first glance, yet stability makes it click.

After pass 1 sorts by the ones digit, pass 2 runs a **stable** sort on the tens digit. Whenever two numbers share the same tens digit, stability preserves their already-sorted ones-digit order. By the time the most significant digit finishes, every tie at every higher place value has already been resolved cleanly.

## Step-by-Step Hand Trace

Think of `[170, 45, 75, 90, 2]` as `170, 045, 075, 090, 002` and run 3 stable passes.

| Pass | Digit Used | Non-Empty Buckets (In Order) | Collected Array |
| --- | --- | --- | --- |
| Pass 1 | Ones | `0: [170, 90]`, `2: [2]`, `5: [45, 75]` | `[170, 90, 2, 45, 75]` |
| Pass 2 | Tens | `0: [2]`, `4: [45]`, `7: [170, 75]`, `9: [90]` | `[2, 45, 170, 75, 90]` |
| Pass 3 | Hundreds | `0: [2, 45, 75, 90]`, `1: [170]` | `[2, 45, 75, 90, 170]` |

With `d` digits and base `k` (typically `10` or `256` for byte-wise passes), Radix Sort runs in $O(d(n + k))$ time and $O(n + k)$ space, and stays completely stable.

## When to Use It and Common Pitfalls

Radix Sort shines on fixed-width keys such as phone numbers, timestamps, IPv4 addresses, and dense integer arrays.

Watch three pitfalls. **Every per-digit pass must be stable**, or earlier passes get scrambled. Negative integers break simple `num % 10` indexing, so either offset all values to be non-negative or split negatives and positives before sorting. And if keys vary wildly in length with huge `d`, standard comparison sorts perform better.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def radix_sort(arr):
    # 找到最大值，确定位数
    max_num = max(arr)
    exp = 1  # 从个位开始
    
    # 逐位排序，直到处理完最大数的所有位
    while max_num // exp > 0:
        counting_sort_by_digit(arr, exp)
        exp *= 10
        
    return arr

def counting_sort_by_digit(arr, exp):
    n = len(arr)
    output = [0] * n
    count = [0] * 10
    
    # 统计每个数字出现的次数
    for i in range(n):
        digit = (arr[i] // exp) % 10
        count[digit] += 1
    
    # 计算每个数字的结束位置
    for i in range(1, 10):
        count[i] += count[i - 1]
    
    # 构建输出数组（从后向前，保证稳定性）
    i = n - 1
    while i >= 0:
        digit = (arr[i] // exp) % 10
        output[count[digit] - 1] = arr[i]
        count[digit] -= 1
        i -= 1
    
    # 将排序结果复制回原数组
    for i in range(n):
        arr[i] = output[i]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 定义桶数组
var counter = [];

/**
 * 基数排序算法
 * @param {number[]} arr - 要排序的数组
 * @param {number} maxDigit - 最大位数
 * @returns {number[]} - 排序后的数组
 */
function radixSort(arr, maxDigit) {
  // 初始化位数处理变量
  var mod = 10;    // 用于获取当前位的余数
  var dev = 1;     // 当前处理的位数(个位、十位、百位...)

  // 对每一位进行排序(从个位到最高位)
  for (var i = 0; i < maxDigit; i++, dev *= 10, mod *= 10) {
    // 遍历数组，将元素分配到对应的桶中
    for(var j = 0; j < arr.length; j++) {
      // 计算当前位的数字(0-9)
      var bucket = parseInt((arr[j] % mod) / dev);
      
      // 确保桶已初始化
      if(counter[bucket]==null) {
        counter[bucket] = [];
      }
      
      // 将元素放入对应的桶
      counter[bucket].push(arr[j]);
    }
    
    // 收集桶中的元素
    var pos = 0;  // 结果数组的位置指针
    
    // 按顺序(0-9)遍历所有桶
    for(var j = 0; j < counter.length; j++) {
      var value = null;
      
      // 从当前桶中取出所有元素
      if(counter[j]!=null) {
        while ((value = counter[j].shift()) != null) {
          // 将元素放回原数组
          arr[pos++] = value;
        }
      }
    }
  }
  
  // 返回排序后的数组
  return arr;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Radix Sort
// 定义桶数组
var counter = [];

/**
 * 基数排序算法
 * @param {number[]} arr - 要排序的数组
 * @param {number} maxDigit - 最大位数
 * @returns {number[]} - 排序后的数组
 */
function radixSort(arr, maxDigit) {
  // 初始化位数处理变量
  var mod = 10;    // 用于获取当前位的余数
  var dev = 1;     // 当前处理的位数(个位、十位、百位...)

  // 对每一位进行排序(从个位到最高位)
  for (var i = 0; i < maxDigit; i++, dev *= 10, mod *= 10) {
    // 遍历数组，将元素分配到对应的桶中
    for(var j = 0; j < arr.length; j++) {
      // 计算当前位的数字(0-9)
      var bucket = parseInt((arr[j] % mod) / dev);
      
      // 确保桶已初始化
      if(counter[bucket]==null) {
        counter[bucket] = [];
      }
      
      // 将元素放入对应的桶
      counter[bucket].push(arr[j]);
    }
    
    // 收集桶中的元素
    var pos = 0;  // 结果数组的位置指针
    
    // 按顺序(0-9)遍历所有桶
    for(var j = 0; j < counter.length; j++) {
      var value = null;
      
      // 从当前桶中取出所有元素
      if(counter[j]!=null) {
        while ((value = counter[j].shift()) != null) {
          // 将元素放回原数组
          arr[pos++] = value;
        }
      }
    }
  }
  
  // 返回排序后的数组
  return arr;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public static void radixSort(int[] arr) {
    // 找到最大值，确定位数
    int max = Arrays.stream(arr).max().getAsInt();
    
    // 从个位开始，逐位排序
    for (int exp = 1; max / exp > 0; exp *= 10) {
        countingSortByDigit(arr, exp);
    }
}

private static void countingSortByDigit(int[] arr, int exp) {
    int n = arr.length;
    int[] output = new int[n];
    int[] count = new int[10];
    
    // 初始化计数数组
    Arrays.fill(count, 0);
    
    // 统计每个数字出现的次数
    for (int i = 0; i < n; i++) {
        int digit = (arr[i] / exp) % 10;
        count[digit]++;
    }
    
    // 计算每个数字的结束位置
    for (int i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }
    
    // 构建输出数组（从后向前，保证稳定性）
    for (int i = n - 1; i >= 0; i--) {
        int digit = (arr[i] / exp) % 10;
        output[count[digit] - 1] = arr[i];
        count[digit]--;
    }
    
    // 将排序结果复制回原数组
    for (int i = 0; i < n; i++) {
        arr[i] = output[i];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
// 对数组按照特定数位进行计数排序
void countingSortByDigit(std::vector<int>& arr, int exp) {
    int n = arr.size();
    std::vector<int> output(n);
    std::vector<int> count(10, 0); // 计数数组，默认为10
    
    // 统计当前位上每个数字出现的次数
    for (int i = 0; i < n; i++) {
        count[(arr[i] / exp) % 10]++;
    }
    
    // 计算累加数组，确定每个数字在输出数组中的位置
    for (int i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }
    
    // 构建输出数组，从后向前遍历以保持稳定性
    for (int i = n - 1; i >= 0; i--) {
        output[count[(arr[i] / exp) % 10] - 1] = arr[i];
        count[(arr[i] / exp) % 10]--;
    }
    
    // 将排序好的数组复制回原数组
    for (int i = 0; i < n; i++) {
        arr[i] = output[i];
    }
}

// 基数排序
void radixSort(std::vector<int>& arr) {
    if (arr.size() <= 1) {
        return;
    }
    
    // 找出最大值，确定最大位数
    int max = *std::max_element(arr.begin(), arr.end());
    
    // 对每一位进行计数排序
    for (int exp = 1; max / exp > 0; exp *= 10) {
        countingSortByDigit(arr, exp);
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
func radixSort(arr []int) []int {
    if len(arr) <= 1 {
        return arr
    }
    
    // 找出最大值，确定最大位数
    max := arr[0]
    for i := 1; i < len(arr); i++ {
        if arr[i] > max {
            max = arr[i]
        }
    }
    
    // 对每一位进行计数排序
    for exp := 1; max/exp > 0; exp *= 10 {
        countingSortByDigit(arr, exp)
    }
    
    return arr
}

func countingSortByDigit(arr []int, exp int) {
    n := len(arr)
    output := make([]int, n)
    count := make([]int, 10) // 计数数组，默认为10
    
    // 统计当前位上每个数字出现的次数
    for i := 0; i < n; i++ {
        digit := (arr[i] / exp) % 10
        count[digit]++
    }
    
    // 计算累加数组，确定每个数字在输出数组中的位置
    for i := 1; i < 10; i++ {
        count[i] += count[i-1]
    }
    
    // 构建输出数组，从后向前遍历以保持稳定性
    for i := n - 1; i >= 0; i-- {
        digit := (arr[i] / exp) % 10
        output[count[digit]-1] = arr[i]
        count[digit]--
    }
    
    // 将排序好的数组复制回原数组
    for i := 0; i < n; i++ {
        arr[i] = output[i]
    }
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
// 获取数组中的最大值
int getMax(int arr[], int n) {
    int max = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// 对数组按照特定数位进行计数排序
void countingSortByDigit(int arr[], int n, int exp) {
    int* output = (int*)malloc(n * sizeof(int));
    int count[10] = {0}; // 计数数组，默认为10
    
    // 统计当前位上每个数字出现的次数
    for (int i = 0; i < n; i++) {
        count[(arr[i] / exp) % 10]++;
    }
    
    // 计算累加数组，确定每个数字在输出数组中的位置
    for (int i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }
    
    // 构建输出数组，从后向前遍历以保持稳定性
    for (int i = n - 1; i >= 0; i--) {
        output[count[(arr[i] / exp) % 10] - 1] = arr[i];
        count[(arr[i] / exp) % 10]--;
    }
    
    // 将排序好的数组复制回原数组
    for (int i = 0; i < n; i++) {
        arr[i] = output[i];
    }
    
    free(output);
}

// 基数排序
void radixSort(int arr[], int n) {
    if (n <= 1) {
        return;
    }
    
    // 找出最大值，确定最大位数
    int max = getMax(arr, n);
    
    // 对每一位进行计数排序
    for (int exp = 1; max / exp > 0; exp *= 10) {
        countingSortByDigit(arr, n, exp);
    }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Radix Sort?**

Radix Sort operates in O(d(n + k)) time and O(n + k) space. Worst-case time can reach O(d(n + k)), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Radix Sort?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Radix Sort over alternatives?**

Sort numbers digit-by-digit from least to most significant using a stable pass for O(d(n + k)) time. Inside Sorting Algorithms workflows, reach for Radix Sort whenever you see 基数排序, Radix Sort, radixSort requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Radix Sort?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Radix Sort actually used in real-world software engineering?**

As a core building block of Sorting Algorithms, Radix Sort powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Radix Sort?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Sorting Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
