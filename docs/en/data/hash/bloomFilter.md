# Bloom Filter (布隆过滤器)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bloom Filter — Bit array + k hash functions guaranteeing zero false negatives in tiny RAM — stops Redis cache penetration. Typical complexities: Access —, Search O(k), Insert O(k), Delete 不支持, Space O(m bits). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(k)` | `O(m bits)` | `O(k)` |

## A Memory-Pinching Bouncer

Late one night, Yupi's monitoring alerts went off because a scraper was hammering user profile endpoints with millions of fake IDs. Every miss bypassed Redis and slammed straight into MySQL.

Loading 100 million valid user IDs into a standard in-memory hash set would burn several gigabytes of RAM. A Bloom Filter solves the same problem in a fraction of that footprint by keeping a compact probabilistic summary instead of the actual keys.

## Zero False Negatives

A Bloom Filter consists of a bit array initialized to all `0`s plus `k` independent hash functions.

To insert an element, run all `k` hash functions and flip those `k` bit positions to `1`. To query an element, inspect those same `k` positions. **If even a single bit is `0`, the item is guaranteed 100% absent.** If all `k` bits are `1`, the item is probably present, though unrelated items might have flipped those same bits by coincidence (a false positive).

## Hand-Tracing a False Positive

Start with an 8-bit array `[0, 0, 0, 0, 0, 0, 0, 0]` and 2 hash functions.

1. Insert `yupi`, hashing to positions `1` and `5`. Bits become `[0, 1, 0, 0, 0, 1, 0, 0]`.
2. Insert `java`, hashing to positions `3` and `5`. Bits become `[0, 1, 0, 1, 0, 1, 0, 0]`.
3. Query `go`, hashing to `2` and `5`. Bit `2` is `0`, so the filter rejects it immediately without touching the database.
4. Query `rust`, which happens to hash to `1` and `3`. Both bits are `1` thanks to `yupi` and `java`, producing a false positive.

With proper sizing, 100 million items take roughly 120 MB at a 1% false-positive rate, blocking 99% of bogus traffic at the gate.

## Real-World Uses and Pitfalls

Bloom Filters defend Redis caches from cache penetration, check malicious URLs in web browsers, skip unneeded SSTable disk files in RocksDB and HBase, and deduplicate massive web crawls.

Watch out for two limitations. First, **standard Bloom Filters cannot delete items**, because clearing a bit to `0` could corrupt another item sharing that bit; use a Counting Bloom Filter or Cuckoo Filter if deletions are required. Second, size the bit array upfront for your peak item count, since an overfilled filter gradually turns all `1`s and loses accuracy.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
# 布隆过滤器实现
class BloomFilter:
    """
    布隆过滤器实现
    """
    
    def __init__(self, size=100, num_hash_functions=3):
        """
        初始化布隆过滤器
        
        Args:
            size (int): 位数组大小
            num_hash_functions (int): 哈希函数数量
        """
        self.size = size
        self.num_hash_functions = num_hash_functions
        self.bit_array = [0] * size
    
    def hash1(self, value):
        """
        哈希函数1: 简单取模
        
        Args:
            value: 要哈希的值
        
        Returns:
            int: 哈希结果
        """
        # 对于字符串，首先转换为数字
        if isinstance(value, str):
            num_value = sum(ord(char) for char in value)
        else:
            num_value = value
        return abs(num_value % self.size)
    
    def hash2(self, value):
        """
        哈希函数2: 乘法散列法
        
        Args:
            value: 要哈希的值
        
        Returns:
            int: 哈希结果
        """
        A = 0.6180339887  # 黄金分割比例
        if isinstance(value, str):
            num_value = sum(ord(char) for char in value)
        else:
            num_value = value
        return int(self.size * ((num_value * A) % 1))
    
    def hash3(self, value):
        """
        哈希函数3: 位移散列法
        
        Args:
            value: 要哈希的值
        
        Returns:
            int: 哈希结果
        """
        if isinstance(value, str):
            num_value = sum(ord(char) for char in value)
        else:
            num_value = value
        hash_val = num_value
        hash_val = ((hash_val << 5) + hash_val) % self.size  # 左移5位后加上原值
        return abs(hash_val)
    
    def get_hash_indexes(self, value):
        """
        获取所有哈希函数计算的索引
        
        Args:
            value: 要哈希的值
        
        Returns:
            list: 哈希索引数组
        """
        indexes = []
        if self.num_hash_functions >= 1:
            indexes.append(self.hash1(value))
        if self.num_hash_functions >= 2:
            indexes.append(self.hash2(value))
        if self.num_hash_functions >= 3:
            indexes.append(self.hash3(value))
        return indexes
    
    def add(self, value):
        """
        向布隆过滤器中添加元素
        
        Args:
            value: 要添加的元素
        """
        indexes = self.get_hash_indexes(value)
        for index in indexes:
            self.bit_array[index] = 1
    
    def contains(self, value):
        """
        查询元素是否可能存在于布隆过滤器中
        
        Args:
            value: 要查询的元素
        
        Returns:
            bool: 如果返回False，元素一定不存在；如果返回True，元素可能存在
        """
        indexes = self.get_hash_indexes(value)
        for index in indexes:
            if self.bit_array[index] == 0:
                return False  # 如果任何一个位为0，元素一定不存在
        return True  # 所有位都为1，元素可能存在
    
    def get_info(self):
        """
        获取布隆过滤器的当前状态信息
        
        Returns:
            dict: 包含当前状态的字典
        """
        set_bits = sum(self.bit_array)
        fill_ratio = set_bits / self.size
        
        # 假阳性概率估计: (1 - e^(-k*n/m))^k
        # 其中k是哈希函数数量，n是已插入元素数量，m是位数组大小
        # 这里我们无法确切知道插入了多少元素，所以只能根据填充率估计
        import math
        estimated_false_positive_rate = fill_ratio ** self.num_hash_functions
        
        return {
            'size': self.size,
            'num_hash_functions': self.num_hash_functions,
            'set_bits': set_bits,
            'fill_ratio': fill_ratio,
            'estimated_false_positive_rate': estimated_false_positive_rate
        }

# 使用示例
filter = BloomFilter(100, 3)
filter.add('apple')
filter.add('banana')
filter.add('orange')

print(filter.contains('apple'))  # True，元素存在
print(filter.contains('grape'))  # False，元素不存在
print(filter.contains('watermelon'))  # False，元素不存在
print(filter.get_info())  # 输出当前状态信息
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 布隆过滤器实现
class BloomFilter {
  /**
   * 创建一个布隆过滤器
   * @param {number} size - 位数组大小
   * @param {number} numHashFunctions - 哈希函数数量
   */
  constructor(size = 12, numHashFunctions = 3) {
    this.size = size;
    this.numHashFunctions = numHashFunctions;
    this.bitArray = new Array(size).fill(0);
  }
  
  /**
   * 哈希函数1: 简单取模
   * @param {string|number} value - 要哈希的值
   * @returns {number} 哈希结果
   */
  hash1(value) {
    // 对于字符串，首先转换为数字
    let numValue = typeof value === 'string' 
      ? value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
      : value;
    return Math.abs(numValue % this.size);
  }
  
  /**
   * 哈希函数2: 乘法散列法
   * @param {string|number} value - 要哈希的值
   * @returns {number} 哈希结果
   */
  hash2(value) {
    const A = 0.6180339887; // 黄金分割比例
    let numValue = typeof value === 'string' 
      ? value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
      : value;
    return Math.floor(this.size * ((numValue * A) % 1));
  }
  
  /**
   * 哈希函数3: 位移散列法
   * @param {string|number} value - 要哈希的值
   * @returns {number} 哈希结果
   */
  hash3(value) {
    let numValue = typeof value === 'string' 
      ? value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
      : value;
    let hash = numValue;
    hash = ((hash << 5) + hash) % this.size; // 左移5位后加上原值
    return Math.abs(hash);
  }
  
  /**
   * 获取所有哈希函数计算的索引
   * @param {string|number} value - 要哈希的值
   * @returns {number[]} 哈希索引数组
   */
  getHashIndexes(value) {
    // 根据哈希函数数量，返回对应数量的哈希结果
    const indexes = [];
    if (this.numHashFunctions >= 1) indexes.push(this.hash1(value));
    if (this.numHashFunctions >= 2) indexes.push(this.hash2(value));
    if (this.numHashFunctions >= 3) indexes.push(this.hash3(value));
    return indexes;
  }
  
  /**
   * 向布隆过滤器中添加元素
   * @param {string|number} value - 要添加的元素
   */
  add(value) {
    const indexes = this.getHashIndexes(value);
    for (const index of indexes) {
      this.bitArray[index] = 1;
    }
  }
  
  /**
   * 查询元素是否可能存在于布隆过滤器中
   * @param {string|number} value - 要查询的元素
   * @returns {boolean} 如果返回false，元素一定不存在；如果返回true，元素可能存在
   */
  contains(value) {
    const indexes = this.getHashIndexes(value);
    for (const index of indexes) {
      if (this.bitArray[index] === 0) {
        return false; // 如果任何一个位为0，元素一定不存在
      }
    }
    return true; // 所有位都为1，元素可能存在
  }
  
  /**
   * 获取布隆过滤器的当前状态信息
   * @returns {Object} 包含当前状态的对象
   */
  getInfo() {
    const setBits = this.bitArray.filter(bit => bit === 1).length;
    const fillRatio = setBits / this.size;
    
    return {
      size: this.size,
      numHashFunctions: this.numHashFunctions,
      setBits,
      fillRatio,
      // 假阳性概率估计: (1 - e^(-k*n/m))^k
      // 其中k是哈希函数数量，n是已插入元素数量，m是位数组大小
      // 这里我们无法确切知道插入了多少元素，所以只能根据填充率估计
      estimatedFalsePositiveRate: Math.pow(fillRatio, this.numHashFunctions)
    };
  }
}

// 使用示例
const filter = new BloomFilter(100, 3);
filter.add('apple');
filter.add('banana');
filter.add('orange');

console.log(filter.contains('apple')); // true，元素存在
console.log(filter.contains('grape')); // false，元素不存在
console.log(filter.contains('watermelon')); // false，元素不存在
console.log(filter.getInfo()); // 输出当前状态信息
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Bloom Filter
// 布隆过滤器实现
class BloomFilter {
  /**
   * 创建一个布隆过滤器
   * @param {number} size - 位数组大小
   * @param {number} numHashFunctions - 哈希函数数量
   */
  constructor(size = 12, numHashFunctions = 3) {
    this.size = size;
    this.numHashFunctions = numHashFunctions;
    this.bitArray = new Array(size).fill(0);
  }
  
  /**
   * 哈希函数1: 简单取模
   * @param {string|number} value - 要哈希的值
   * @returns {number} 哈希结果
   */
  hash1(value) {
    // 对于字符串，首先转换为数字
    let numValue = typeof value === 'string' 
      ? value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
      : value;
    return Math.abs(numValue % this.size);
  }
  
  /**
   * 哈希函数2: 乘法散列法
   * @param {string|number} value - 要哈希的值
   * @returns {number} 哈希结果
   */
  hash2(value) {
    const A = 0.6180339887; // 黄金分割比例
    let numValue = typeof value === 'string' 
      ? value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
      : value;
    return Math.floor(this.size * ((numValue * A) % 1));
  }
  
  /**
   * 哈希函数3: 位移散列法
   * @param {string|number} value - 要哈希的值
   * @returns {number} 哈希结果
   */
  hash3(value) {
    let numValue = typeof value === 'string' 
      ? value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
      : value;
    let hash = numValue;
    hash = ((hash << 5) + hash) % this.size; // 左移5位后加上原值
    return Math.abs(hash);
  }
  
  /**
   * 获取所有哈希函数计算的索引
   * @param {string|number} value - 要哈希的值
   * @returns {number[]} 哈希索引数组
   */
  getHashIndexes(value) {
    // 根据哈希函数数量，返回对应数量的哈希结果
    const indexes = [];
    if (this.numHashFunctions >= 1) indexes.push(this.hash1(value));
    if (this.numHashFunctions >= 2) indexes.push(this.hash2(value));
    if (this.numHashFunctions >= 3) indexes.push(this.hash3(value));
    return indexes;
  }
  
  /**
   * 向布隆过滤器中添加元素
   * @param {string|number} value - 要添加的元素
   */
  add(value) {
    const indexes = this.getHashIndexes(value);
    for (const index of indexes) {
      this.bitArray[index] = 1;
    }
  }
  
  /**
   * 查询元素是否可能存在于布隆过滤器中
   * @param {string|number} value - 要查询的元素
   * @returns {boolean} 如果返回false，元素一定不存在；如果返回true，元素可能存在
   */
  contains(value) {
    const indexes = this.getHashIndexes(value);
    for (const index of indexes) {
      if (this.bitArray[index] === 0) {
        return false; // 如果任何一个位为0，元素一定不存在
      }
    }
    return true; // 所有位都为1，元素可能存在
  }
  
  /**
   * 获取布隆过滤器的当前状态信息
   * @returns {Object} 包含当前状态的对象
   */
  getInfo() {
    const setBits = this.bitArray.filter(bit => bit === 1).length;
    const fillRatio = setBits / this.size;
    
    return {
      size: this.size,
      numHashFunctions: this.numHashFunctions,
      setBits,
      fillRatio,
      // 假阳性概率估计: (1 - e^(-k*n/m))^k
      // 其中k是哈希函数数量，n是已插入元素数量，m是位数组大小
      // 这里我们无法确切知道插入了多少元素，所以只能根据填充率估计
      estimatedFalsePositiveRate: Math.pow(fillRatio, this.numHashFunctions)
    };
  }
}

// 使用示例
const filter = new BloomFilter(100, 3);
filter.add('apple');
filter.add('banana');
filter.add('orange');

console.log(filter.contains('apple')); // true，元素存在
console.log(filter.contains('grape')); // false，元素不存在
console.log(filter.contains('watermelon')); // false，元素不存在
console.log(filter.getInfo()); // 输出当前状态信息
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.BitSet;
import java.util.function.Function;

public class BloomFilter<T> {
    private BitSet bitSet;
    private int size;
    private int numberOfHashFunctions;
    
    // 哈希函数数组
    private Function<T, Integer>[] hashFunctions;
    
    @SuppressWarnings("unchecked")
    public BloomFilter(int size, int numberOfHashFunctions) {
        this.size = size;
        this.numberOfHashFunctions = numberOfHashFunctions;
        this.bitSet = new BitSet(size);
        this.hashFunctions = new Function[numberOfHashFunctions];
        
        // 创建多个哈希函数（这里用简单方式模拟多个哈希函数）
        for (int i = 0; i < numberOfHashFunctions; i++) {
            final int seed = i + 1;
            hashFunctions[i] = item -> Math.abs((item.hashCode() * seed) % size);
        }
    }
    
    // 添加元素
    public void add(T item) {
        for (Function<T, Integer> hashFunction : hashFunctions) {
            int hash = hashFunction.apply(item);
            bitSet.set(hash);
        }
    }
    
    // 查询元素
    public boolean mightContain(T item) {
        for (Function<T, Integer> hashFunction : hashFunctions) {
            int hash = hashFunction.apply(item);
            if (!bitSet.get(hash)) {
                return false; // 如果有一个位是0，则元素一定不存在
            }
        }
        return true; // 所有位都是1，元素可能存在
    }
    
    // 获取当前设置为1的位的数量
    public int getBitCount() {
        return bitSet.cardinality();
    }
    
    // 清空过滤器
    public void clear() {
        bitSet.clear();
    }
    
    // 示例使用
    public static void main(String[] args) {
        // 创建一个大小为1000，使用3个哈希函数的布隆过滤器
        BloomFilter<String> filter = new BloomFilter<>(1000, 3);
        
        // 添加元素
        filter.add("apple");
        filter.add("banana");
        filter.add("orange");
        
        // 测试元素是否存在
        System.out.println("apple 可能存在: " + filter.mightContain("apple"));    // 应该返回 true
        System.out.println("banana 可能存在: " + filter.mightContain("banana"));  // 应该返回 true
        System.out.println("grape 可能存在: " + filter.mightContain("grape"));    // 很可能返回 false
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <string>
#include <functional>

class BloomFilter {
private:
    std::vector<bool> bitArray;
    int size;
    int hashCount;

    // 简单的哈希函数生成器
    size_t hash(const std::string& item, int seed) const {
        std::hash<std::string> hasher;
        size_t h = hasher(item);
        
        // 混合哈希值和种子
        h ^= seed + 0x9e3779b9 + (h << 6) + (h >> 2);
        return h % size;
    }

public:
    BloomFilter(int size, int hashCount) : size(size), hashCount(hashCount) {
        bitArray.resize(size, false);
    }

    // 添加元素
    void add(const std::string& item) {
        for (int i = 0; i < hashCount; i++) {
            size_t position = hash(item, i);
            bitArray[position] = true;
        }
    }

    // 查询元素
    bool mightContain(const std::string& item) const {
        for (int i = 0; i < hashCount; i++) {
            size_t position = hash(item, i);
            if (!bitArray[position]) {
                return false; // 如果有一个位是0，则元素一定不存在
            }
        }
        return true; // 所有位都是1，元素可能存在
    }

    // 清空过滤器
    void clear() {
        std::fill(bitArray.begin(), bitArray.end(), false);
    }
};

int main() {
    // 创建一个大小为1000，使用3个哈希函数的布隆过滤器
    BloomFilter filter(1000, 3);
    
    // 添加元素
    filter.add("apple");
    filter.add("banana");
    filter.add("orange");
    
    // 测试元素是否存在
    std::cout << "apple 可能存在: " << (filter.mightContain("apple") ? "true" : "false") << std::endl;    // 应该返回 true
    std::cout << "banana 可能存在: " << (filter.mightContain("banana") ? "true" : "false") << std::endl;  // 应该返回 true
    std::cout << "grape 可能存在: " << (filter.mightContain("grape") ? "true" : "false") << std::endl;    // 很可能返回 false
    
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
    "hash/fnv"
    "math"
)

// BloomFilter 布隆过滤器结构
type BloomFilter struct {
    bitArray  []bool
    size      int
    hashCount int
}

// NewBloomFilter 创建一个新的布隆过滤器
func NewBloomFilter(size, hashCount int) *BloomFilter {
    return &BloomFilter{
        bitArray:  make([]bool, size),
        size:      size,
        hashCount: hashCount,
    }
}

// 生成哈希值
func (bf *BloomFilter) hash(item string, seed int) int {
    h := fnv.New32a()
    h.Write([]byte(item))
    h.Write([]byte{byte(seed)})
    return int(h.Sum32()) % bf.size
}

// Add 添加元素到布隆过滤器
func (bf *BloomFilter) Add(item string) {
    for i := 0; i < bf.hashCount; i++ {
        position := bf.hash(item, i)
        bf.bitArray[position] = true
    }
}

// MightContain 检查元素是否可能在集合中
func (bf *BloomFilter) MightContain(item string) bool {
    for i := 0; i < bf.hashCount; i++ {
        position := bf.hash(item, i)
        if !bf.bitArray[position] {
            return false // 如果有一个位是0，则元素一定不存在
        }
    }
    return true // 所有位都是1，元素可能存在
}

// Clear 清空过滤器
func (bf *BloomFilter) Clear() {
    bf.bitArray = make([]bool, bf.size)
}

func main() {
    // 创建一个大小为1000，使用3个哈希函数的布隆过滤器
    filter := NewBloomFilter(1000, 3)
    
    // 添加元素
    filter.Add("apple")
    filter.Add("banana")
    filter.Add("orange")
    
    // 测试元素是否存在
    fmt.Printf("apple 可能存在: %t\n", filter.MightContain("apple"))    // 应该返回 true
    fmt.Printf("banana 可能存在: %t\n", filter.MightContain("banana"))  // 应该返回 true
    fmt.Printf("grape 可能存在: %t\n", filter.MightContain("grape"))    // 很可能返回 false
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Bloom Filter?**

Bloom Filter operates in O(k) time and O(m bits) space.

**Q: What is the fastest way for beginners to master Bloom Filter?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Bloom Filter over alternatives?**

Bit array + k hash functions guaranteeing zero false negatives in tiny RAM — stops Redis cache penetration. Inside Hashing & Caching workflows, reach for Bloom Filter whenever you see 布隆过滤器, Bloom Filter, bloomFilter requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Bloom Filter?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Bloom Filter actually used in real-world software engineering?**

As a core building block of Hashing & Caching, Bloom Filter powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Bloom Filter?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Hashing & Caching, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
