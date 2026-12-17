# Array (数组)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Array — Contiguous memory block delivering O(1) indexed access and superior CPU cache locality. Typical complexities: Access O(1), Search O(n), Insert O(n), Delete O(n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Linear Data Structures | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

## A Row of Side-by-Side Lockers

An Array is a contiguous row of identical lockers numbered from `0`. Because every slot has the same byte width and sits side-by-side, the CPU computes any element's memory address with one multiplication:

$$\text{address}(i) = \text{base} + i \times \text{slotSize}$$

That gives guaranteed **$O(1)$ random access** whether the array holds 10 items or 10 million, along with top-tier CPU cache locality.

## Step-by-Step Operation Trace

Watch what happens to `[10, 20, 30, 40, 50]` across three basic operations:

| Operation | What moves in memory | Resulting array | Cost |
| --- | --- | --- | --- |
| Read `arr[2]` | Jump straight to `30` | `[10, 20, 30, 40, 50]` | $O(1)$ |
| Tail `push(60)` | Write into trailing slot | `[10, 20, 30, 40, 50, 60]` | Amortized $O(1)$ |
| Insert `15` at index `1` | Shift `20..60` right by 1 | `[10, 15, 20, 30, 40, 50, 60]` | $O(n)$ |

## Why Dynamic Array Resizing Is Amortized $O(1)$

`ArrayList`, `std::vector`, and Go slices grow geometrically (1.5×–2×) when full. Although one resize copies $n$ items, it funds the next $n$ tail appends in $O(1)$, keeping the amortized append cost at $O(1)$.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
# 创建数组（在Python中称为列表）
arr = [0] * 5  # 创建指定大小的数组，初始值为0
arr2 = [10, 20, 30, 40, 50]  # 使用字面量创建并初始化数组

# 访问元素 - O(1)
value = arr2[2]  # 访问索引2的元素，得到30

# 修改元素 - O(1)
arr2[1] = 25  # 将索引1的元素修改为25

# 在末尾插入元素 - O(1)
arr2.append(60)  # 数组变为[10, 25, 30, 40, 50, 60]

# 在开头插入元素 - O(n)
arr2.insert(0, 5)  # 数组变为[5, 10, 25, 30, 40, 50, 60]

# 在指定位置插入元素 - O(n)
arr2.insert(3, 27)  # 数组变为[5, 10, 25, 27, 30, 40, 50, 60]

# 删除末尾元素 - O(1)
arr2.pop()  # 移除最后一个元素

# 删除开头元素 - O(n)
first_element = arr2.pop(0)  # 移除并返回第一个元素

# 从指定位置删除元素 - O(n)
del arr2[3]  # 删除索引3的元素
# 或者
removed_element = arr2.pop(3)  # 删除并返回索引3的元素

# 查找元素 - O(n)
try:
    index = arr2.index(25)  # 返回元素25的索引，如果不存在会抛出ValueError
except ValueError:
    index = -1  # 元素不存在
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 创建数组
const arr = new Array(5); // 创建指定大小的数组
const arr2 = [10, 20, 30, 40, 50]; // 使用字面量创建并初始化数组

// 遍历数组中的所有元素
for (let i = 0; i < arr2.length; i++) {
  console.log(`索引 ${i} 的元素: ${arr2[i]}`);
}

// 2. 插入元素
// 在末尾插入元素 - O(1)
arr2.push(99); // 在数组末尾添加元素99
console.log(arr2); // 输出: [10, 20, 30, 40, 50, 99]

// 在开头插入元素 - O(n)
arr2.unshift(0); // 在数组开头添加元素0
console.log(arr2); // 输出: [0, 10, 20, 30, 40, 50, 99]

// 3. 删除元素
// 删除末尾元素 - O(1)
const poppedValue = arr2.pop(); // 移除并返回最后一个元素
console.log(`移除的元素: ${poppedValue}, 剩余数组: ${arr2}`);
// 输出: 移除的元素: 99, 剩余数组: 0,10,20,30,40,50

// 删除开头元素 - O(n)
const shiftedValue = arr2.shift(); // 移除并返回第一个元素
console.log(`移除的元素: ${shiftedValue}, 剩余数组: ${arr2}`);
// 输出: 移除的元素: 0, 剩余数组: 10,20,30,40,50

// 4. 修改元素 - O(1)
arr2[1] = 100; // 将索引1的元素修改为100
console.log(arr2); // 输出: [10, 100, 30, 40, 50]

// 在指定位置插入元素 - O(n)
function insertAt(arr, index, value) {
  // 方法1: 使用splice
  arr.splice(index, 0, value);
  return arr;
  
  // 方法2: 手动实现
  // for (let i = arr.length; i > index; i--) {
  //   arr[i] = arr[i - 1]; // 将index之后的元素向右移动
  // }
  // arr[index] = value; // 在指定索引处插入新元素
  // return arr;
}

// 从指定位置删除元素 - O(n)
function deleteAt(arr, index) {
  // 方法1: 使用splice
  const deletedItem = arr.splice(index, 1)[0];
  return { arr, value: deletedItem };
  
  // 方法2: 手动实现
  // const value = arr[index]; // 保存要删除的值
  // for (let i = index; i < arr.length - 1; i++) {
  //   arr[i] = arr[i + 1]; // 将index之后的元素向左移动
  // }
  // arr.length--; // 减少数组长度
  // return { arr, value };
}

// 查找元素 - O(n)
function search(arr, value) {
  // 方法1: 使用indexOf
  return arr.indexOf(value); // 找到返回索引，未找到返回-1
  
  // 方法2: 手动实现
  // for (let i = 0; i < arr.length; i++) {
  //   if (arr[i] === value) {
  //     return i; // 返回找到的索引
  //   }
  // }
  // return -1; // 未找到返回-1
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Array
// 创建数组
const arr = new Array(5); // 创建指定大小的数组
const arr2 = [10, 20, 30, 40, 50]; // 使用字面量创建并初始化数组

// 遍历数组中的所有元素
for (let i = 0; i < arr2.length; i++) {
  console.log(`索引 ${i} 的元素: ${arr2[i]}`);
}

// 2. 插入元素
// 在末尾插入元素 - O(1)
arr2.push(99); // 在数组末尾添加元素99
console.log(arr2); // 输出: [10, 20, 30, 40, 50, 99]

// 在开头插入元素 - O(n)
arr2.unshift(0); // 在数组开头添加元素0
console.log(arr2); // 输出: [0, 10, 20, 30, 40, 50, 99]

// 3. 删除元素
// 删除末尾元素 - O(1)
const poppedValue = arr2.pop(); // 移除并返回最后一个元素
console.log(`移除的元素: ${poppedValue}, 剩余数组: ${arr2}`);
// 输出: 移除的元素: 99, 剩余数组: 0,10,20,30,40,50

// 删除开头元素 - O(n)
const shiftedValue = arr2.shift(); // 移除并返回第一个元素
console.log(`移除的元素: ${shiftedValue}, 剩余数组: ${arr2}`);
// 输出: 移除的元素: 0, 剩余数组: 10,20,30,40,50

// 4. 修改元素 - O(1)
arr2[1] = 100; // 将索引1的元素修改为100
console.log(arr2); // 输出: [10, 100, 30, 40, 50]

// 在指定位置插入元素 - O(n)
function insertAt(arr, index, value) {
  // 方法1: 使用splice
  arr.splice(index, 0, value);
  return arr;
  
  // 方法2: 手动实现
  // for (let i = arr.length; i > index; i--) {
  //   arr[i] = arr[i - 1]; // 将index之后的元素向右移动
  // }
  // arr[index] = value; // 在指定索引处插入新元素
  // return arr;
}

// 从指定位置删除元素 - O(n)
function deleteAt(arr, index) {
  // 方法1: 使用splice
  const deletedItem = arr.splice(index, 1)[0];
  return { arr, value: deletedItem };
  
  // 方法2: 手动实现
  // const value = arr[index]; // 保存要删除的值
  // for (let i = index; i < arr.length - 1; i++) {
  //   arr[i] = arr[i + 1]; // 将index之后的元素向左移动
  // }
  // arr.length--; // 减少数组长度
  // return { arr, value };
}

// 查找元素 - O(n)
function search(arr, value) {
  // 方法1: 使用indexOf
  return arr.indexOf(value); // 找到返回索引，未找到返回-1
  
  // 方法2: 手动实现
  // for (let i = 0; i < arr.length; i++) {
  //   if (arr[i] === value) {
  //     return i; // 返回找到的索引
  //   }
  // }
  // return -1; // 未找到返回-1
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

public class ArrayDemo {
    public static int[] insertAtBeginning(int[] arr, int value) {
        int[] newArr = new int[arr.length + 1];
        newArr[0] = value;
        System.arraycopy(arr, 0, newArr, 1, arr.length);
        return newArr;
    }

    public static int[] insertAt(int[] arr, int index, int value) {
        if (index < 0 || index > arr.length) {
            throw new IndexOutOfBoundsException("Index out of bounds");
        }
        int[] newArr = new int[arr.length + 1];
        System.arraycopy(arr, 0, newArr, 0, index);
        newArr[index] = value;
        System.arraycopy(arr, index, newArr, index + 1, arr.length - index);
        return newArr;
    }

    public static int[] deleteAt(int[] arr, int index) {
        if (index < 0 || index >= arr.length) {
            throw new IndexOutOfBoundsException("Index out of bounds");
        }
        int[] newArr = new int[arr.length - 1];
        for (int i = 0, j = 0; i < arr.length; i++) {
            if (i != index) newArr[j++] = arr[i];
        }
        return newArr;
    }

    public static int search(int[] arr, int value) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == value) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40, 50};
        arr[1] = 25; // O(1) 随机修改
        arr = insertAtBeginning(arr, 5); // O(n) 头部插入
        System.out.println(Arrays.toString(arr) + ", index of 30 = " + search(arr, 30));
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <array>
#include <vector>

int main() {
    // 传统C风格数组
    int numbers[5] = {0};  // 创建一个长度为5的int数组，所有元素为0
    int primes[5] = {2, 3, 5, 7, 11};  // 直接使用初始值创建数组
    
    // C++ std::array（固定大小）
    std::array<int, 5> stdNumbers = {0, 0, 0, 0, 0};
    std::array<int, 5> stdPrimes = {2, 3, 5, 7, 11};
    
    // C++ std::vector（动态大小）
    std::vector<int> vecNumbers(5, 0);  // 5个元素，都是0
    std::vector<int> vecPrimes = {2, 3, 5, 7, 11};

    // 访问元素
    int firstPrime = primes[0];  // 得到2
    int firstStdPrime = stdPrimes[0];
    int firstVecPrime = vecPrimes[0];

    // 更新元素
    numbers[0] = 10;
    stdNumbers[0] = 10;
    vecNumbers[0] = 10;

    // 获取数组长度
    int length1 = sizeof(primes) / sizeof(primes[0]);  // C风格
    size_t length2 = stdPrimes.size();  // std::array
    size_t length3 = vecPrimes.size();  // std::vector

    // 遍历数组
    // C风格
    for (int i = 0; i < length1; i++) {
        std::cout << primes[i] << std::endl;
    }

    // 使用基于范围的for循环（C++11，类似Java的增强for循环）
    for (int prime : stdPrimes) {
        std::cout << prime << std::endl;
    }
    
    // 使用迭代器
    for (auto it = vecPrimes.begin(); it != vecPrimes.end(); ++it) {
        std::cout << *it << std::endl;
    }
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func main() {
    // 声明和初始化
    var numbers [5]int  // 创建一个长度为5的int数组，默认值都是0
    primes := [5]int{2, 3, 5, 7, 11}  // 直接使用初始值创建数组
    // 自动计算长度
    primes2 := [...]int{2, 3, 5, 7, 11}

    // 访问元素
    firstPrime := primes[0]  // 得到2

    // 更新元素
    numbers[0] = 10

    // 获取数组长度
    length := len(primes)

    // 遍历数组
    for i := 0; i < len(primes); i++ {
        fmt.Println(primes[i])
    }

    // 使用range遍历（类似Java的增强for循环）
    for _, prime := range primes {
        fmt.Println(prime)
    }

    // 同时获取索引和值
    for i, prime := range primes {
        fmt.Printf("primes[%d] = %d\n", i, prime)
    }
    
    // 输出变量避免未使用错误
    fmt.Println(firstPrime, numbers, length, primes2)
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>

int main() {
    // 声明和初始化
    int numbers[5] = {0};  // 创建一个长度为5的int数组，所有元素为0
    int primes[5] = {2, 3, 5, 7, 11};  // 直接使用初始值创建数组

    // 访问元素
    int firstPrime = primes[0];  // 得到2

    // 更新元素
    numbers[0] = 10;

    // 获取数组长度（C中需要手动计算或记住）
    int length = sizeof(primes) / sizeof(primes[0]);

    // 遍历数组
    for (int i = 0; i < length; i++) {
        printf("%d\n", primes[i]);
    }

    // C没有内置的增强for循环，只能用传统for循环
    
    // 避免未使用变量的警告
    printf("First prime: %d, Modified number: %d, Array length: %d\n", 
           firstPrime, numbers[0], length);
    
    return 0;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Array?**

Array operates in O(1) / O(n) time and O(n) space.

**Q: What is the fastest way for beginners to master Array?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Array over alternatives?**

Contiguous memory block delivering O(1) indexed access and superior CPU cache locality. Inside Linear Data Structures workflows, reach for Array whenever you see 数组, Array, array requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Array?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Array actually used in real-world software engineering?**

As a core building block of Linear Data Structures, Array powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Array?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Linear Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
