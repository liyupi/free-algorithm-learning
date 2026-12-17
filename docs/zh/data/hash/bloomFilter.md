# 布隆过滤器 (Bloom Filter)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

布隆过滤器（Bloom Filter），用位数组 + 多哈希函数极省内存判断「一定不存在」或「可能存在」，Redis 防缓存穿透标配。它的典型操作复杂度为访问 —、查找 O(k)、插入 O(k)、删除 不支持，空间复杂度为 O(m bits)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(k)` | `O(m bits)` | `O(k)` |

## 省下九成内存的门卫

有天半夜，鱼皮的网站告警突然狂响。原来有恶意爬虫伪造了上千万个不存在的用户 ID 疯狂刷接口，每次 Redis 缓存都查询不到，全部穿透打到 MySQL 上。

把 1 亿个合法 ID 放进内存哈希表拦截，光内存就得吃掉五六个 GB。有没有只占几百兆内存的门卫？布隆过滤器正是干这活儿的高手。

## 宁可错放绝不冤枉

布隆过滤器只有一排初始全为 `0` 的二进制位数组，加上几个互不相同的哈希函数。存入元素时，把这几个哈希算出的位置全部涂成 `1`。

查询时再用同样几个哈希函数检查对应位置。只要**哪怕有 1 个格子还是 `0`**，这个元素就**百分之百不存在**。如果全是 `1`，它大概率存在，但也可能刚好被别人撞黑了。

**记住这句核心口诀，布隆过滤器说不存在就绝对不存在，说存在只是大概率存在。**

## 跟着手算一次误判

拿长度 `8` 的位数组 `[0, 0, 0, 0, 0, 0, 0, 0]` 配上 2 个哈希函数体验一下。

1. 加入 `yupi`，算出位置 `1` 和 `5`，数组变成 `[0, 1, 0, 0, 0, 1, 0, 0]`。
2. 加入 `java`，算出位置 `3` 和 `5`，数组变成 `[0, 1, 0, 1, 0, 1, 0, 0]`。
3. 爬虫查询 `go`，算出位置 `2` 和 `5`，2 号位是 `0`，当场拦截。
4. 爬虫查询没存过的 `rust`，碰巧算出 `1` 和 `3`，两位都是 `1`，只好放行查询数据库，这就是一次「误判」。

工程里合理配置空间后，存 1 亿条数据大概只要 100 多 MB，就能把误判率压在 1% 以内，挡掉 99% 的恶意穿透！

## 线上落地和踩坑

Redis 防缓存穿透、Chrome 检测恶意网址黑名单、RocksDB 跳过无效磁盘文件、爬虫 URL 去重，全都在用布隆过滤器。

落地有两个硬坑必须避开。第一是**标准布隆过滤器不支持删除操作**，把 `yupi` 占用的 5 号位改回 `0` 会顺手毁掉共享它的 `java`，真要删除得换计数布隆过滤器。

第二是空间估算不能太抠门，一旦塞得太满整排几乎全是 `1`，查询任何数据都会放行，上线前务必按预期数据量留足位数组长度。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 布隆过滤器 的时间和空间复杂度分别是多少？**

布隆过滤器 的核心时间复杂度为 O(k)，空间复杂度为 O(m bits)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 布隆过滤器？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 布隆过滤器？**

用位数组 + 多哈希函数极省内存判断「一定不存在」或「可能存在」，Redis 防缓存穿透标配。在哈希与缓存相关的刷题或工程研发中，当你遇到与 布隆过滤器、Bloom Filter、bloomFilter 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，布隆过滤器 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 布隆过滤器 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 布隆过滤器 在真实后端或前端软件工程中有哪些应用？**

作为哈希与缓存中的基础构建模块，布隆过滤器 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 布隆过滤器 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「哈希与缓存」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
