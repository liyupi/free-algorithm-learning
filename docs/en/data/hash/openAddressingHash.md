# Hash Table (Open Addressing) (哈希表（开放寻址法）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Hash Table (Open Addressing) — Resolve collisions in-place via linear or quadratic probing for superior cache locality (Python dict). Typical complexities: Access O(1), Search O(1), Insert O(1), Delete O(1), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(1)` | `O(n)` | `O(1)` |

## The Parking Lot Strategy

When people learn hash tables, they usually learn chaining first, where colliding keys hang off a linked list. Yet linked list nodes scatter across memory, forcing the CPU to chase pointers and miss its cache constantly.

Open addressing throws away linked lists entirely. Every single key-value pair lives right inside one contiguous array.

## Probing for an Open Spot

Picture a one-way parking lot. Your hash function hands you a preferred parking spot. If someone is already parked there, you do not stack your car on top of theirs; you simply drive forward along a deterministic probe sequence until you find an empty slot.

Three probe strategies are standard. Linear probing checks the next slot one by one (`+1, +2, +3`). Quadratic probing jumps by squares (`+1, +4, +9`) to spread cars out. Double hashing uses a second hash function to assign each key its own step size.

## Hand-Tracing Insert and Delete

Create an array of size `5` (indices 0 to 4) using `key % 5` and linear probing. Let us insert `6`, `11`, and `16`.

1. `6 % 5 = 1`, so `6` parks at index `1`.
2. `11 % 5 = 1`, taken by `6`, so `11` probes forward and parks at index `2`.
3. `16 % 5 = 1`, taken at `1` and `2`, so `16` probes forward and parks at index `3`.

Now suppose Yupi deletes `11` from index `2`. **Never wipe index `2` back to a plain empty slot!** If you did, a future lookup for `16` would start at index `1`, hit the empty gap at index `2`, and wrongly quit before reaching index `3`.

Instead, place a special **tombstone** marker at index `2`. Lookups keep probing right past tombstones, while future insertions can safely reuse that slot.

## Real-World Uses and Pitfalls

Because flat arrays maximize CPU cache locality, open addressing powers Python's `dict`, Rust's `HashMap`, and Google's `SwissTable`.

Keep two caveats in mind. Linear probing suffers from primary clustering as occupied runs snowball together. Even more importantly, resize and rehash once the load factor crosses roughly `0.7`, because probe chains explode as the table nears full capacity.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
# 开放寻址法（线性探测）哈希表简化实现
class HashTable:
    # 状态枚举
    EMPTY = 0     # 空槽位
    OCCUPIED = 1  # 已占用
    DELETED = 2   # 已删除
    
    def __init__(self, size=11):
        # 创建哈希表数组，每个位置有值和状态
        self.table = [{'key': None, 'value': None, 'status': self.EMPTY} for _ in range(size)]
        self.size = size
        self.count = 0  # 记录实际元素数量
        
        # 负载因子阈值，超过此值需要扩容
        self.load_factor_threshold = 0.7
    
    # 哈希函数 - 除法散列法
    def hash(self, key):
        # 数字直接取模
        if isinstance(key, (int, float)):
            return int(key) % self.size
        
        # 字符串计算ASCII码总和再取模
        if isinstance(key, str):
            hash_code = sum(ord(char) for char in key)
            return hash_code % self.size
        
        # 其他类型转为字符串处理
        return len(str(key)) % self.size
    
    # 获取负载因子
    def load_factor(self):
        return self.count / self.size
    
    # 查找下一个素数（简化版）
    def next_prime(self, num):
        while not self._is_prime(num):
            num += 1
        return num
    
    # 判断是否为素数（简化版）
    def _is_prime(self, num):
        if num <= 1:
            return False
        for i in range(2, int(num**0.5) + 1):
            if num % i == 0:
                return False
        return True
    
    # 扩容并重新哈希
    def resize(self):
        old_table = self.table
        
        # 找到下一个合适的大小（通常是当前大小的2倍左右的素数）
        self.size = self.next_prime(self.size * 2)
        self.table = [{'key': None, 'value': None, 'status': self.EMPTY} for _ in range(self.size)]
        self.count = 0
        
        # 重新插入所有元素
        for slot in old_table:
            if slot['status'] == self.OCCUPIED:
                self.set(slot['key'], slot['value'])
    
    # 查找键的位置或应插入的位置
    def find_position(self, key, is_searching=False):
        index = self.hash(key)
        original_index = index
        deleted_index = -1
        
        # 线性探测
        while self.table[index]['status'] != self.EMPTY:
            # 如果找到键
            if self.table[index]['status'] == self.OCCUPIED and self.table[index]['key'] == key:
                return {'index': index, 'found': True}
            
            # 记录第一个删除位置
            if self.table[index]['status'] == self.DELETED and deleted_index == -1:
                deleted_index = index
            
            # 线性探测：移动到下一个位置
            index = (index + 1) % self.size
            
            # 如果回到原点，表示表已满
            if index == original_index:
                return {'index': -1, 'found': False}
        
        # 如果是插入操作并且找到了删除位置，使用该位置
        if not is_searching and deleted_index != -1:
            return {'index': deleted_index, 'found': False}
        
        return {'index': index, 'found': False}
    
    # 设置键值对
    def set(self, key, value):
        # 检查是否需要扩容
        if self.load_factor() >= self.load_factor_threshold:
            self.resize()
        
        result = self.find_position(key)
        index, found = result['index'], result['found']
        
        # 表已满
        if index == -1:
            return False
        
        # 更新现有键或插入新键
        self.table[index]['key'] = key
        self.table[index]['value'] = value
        self.table[index]['status'] = self.OCCUPIED
        
        # 仅当是新键时增加计数
        if not found:
            self.count += 1
        
        return True
    
    # 获取键对应的值
    def get(self, key):
        result = self.find_position(key, True)
        index, found = result['index'], result['found']
        
        if found:
            return self.table[index]['value']
        
        return None  # 键不存在
    
    # 删除键值对
    def delete(self, key):
        result = self.find_position(key, True)
        index, found = result['index'], result['found']
        
        if found:
            # 惰性删除：仅标记为已删除，不实际移除
            self.table[index]['status'] = self.DELETED
            self.count -= 1
            return True
        
        return False  # 键不存在
    
    # 检查键是否存在
    def has(self, key):
        return self.find_position(key, True)['found']

# 使用示例
hash_table = HashTable()
hash_table.set('name', 'Alice')
hash_table.set('age', 25)
print(hash_table.get('name'))  # 输出: Alice
hash_table.delete('name')
print(hash_table.has('name'))  # 输出: False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 开放寻址法（线性探测）哈希表简化实现
class HashTable {
  constructor(size = 11) {
    // 状态枚举
    this.EMPTY = 0;     // 空槽位
    this.OCCUPIED = 1;  // 已占用
    this.DELETED = 2;   // 已删除
    
    // 创建哈希表数组，每个位置有值和状态
    this.table = new Array(size).fill().map(() => ({
      key: null,
      value: null,
      status: this.EMPTY
    }));
    this.size = size;
    this.count = 0;  // 记录实际元素数量
    
    // 负载因子阈值，超过此值需要扩容
    this.loadFactorThreshold = 0.7;
  }
  
  // 哈希函数 - 除法散列法
  hash(key) {
    // 数字直接取模
    if (typeof key === 'number') {
      return key % this.size;
    }
    
    // 字符串计算ASCII码总和再取模
    if (typeof key === 'string') {
      let hashCode = 0;
      for (let i = 0; i < key.length; i++) {
        hashCode += key.charCodeAt(i);
      }
      return hashCode % this.size;
    }
    
    // 其他类型转为字符串处理
    return String(key).length % this.size;
  }
  
  // 获取负载因子
  loadFactor() {
    return this.count / this.size;
  }
  
  // 扩容并重新哈希
  resize() {
    const oldTable = this.table;
    
    // 找到下一个合适的大小（通常是当前大小的2倍左右的素数）
    this.size = this.nextPrime(this.size * 2);
    this.table = new Array(this.size).fill().map(() => ({
      key: null,
      value: null,
      status: this.EMPTY
    }));
    this.count = 0;
    
    // 重新插入所有元素
    for (const slot of oldTable) {
      if (slot.status === this.OCCUPIED) {
        this.set(slot.key, slot.value);
      }
    }
  }
  
  // 查找下一个素数（简化版）
  nextPrime(num) {
    while (!this.isPrime(num)) {
      num++;
    }
    return num;
  }
  
  // 判断是否为素数（简化版）
  isPrime(num) {
    for (let i = 2, sqrt = Math.sqrt(num); i <= sqrt; i++) {
      if (num % i === 0) {
        return false;
      }
    }
    return num > 1;
  }
  
  // 查找键的位置或应插入的位置
  findPosition(key, isSearching = false) {
    let index = this.hash(key);
    let originalIndex = index;
    let deletedIndex = -1;
    
    // 线性探测
    while (this.table[index].status !== this.EMPTY) {
      // 如果找到键
      if (this.table[index].status === this.OCCUPIED && 
          this.table[index].key === key) {
        return { index, found: true };
      }
      
      // 记录第一个删除位置
      if (this.table[index].status === this.DELETED && deletedIndex === -1) {
        deletedIndex = index;
      }
      
      // 线性探测：移动到下一个位置
      index = (index + 1) % this.size;
      
      // 如果回到原点，表示表已满
      if (index === originalIndex) {
        return { index: -1, found: false };
      }
    }
    
    // 如果是插入操作并且找到了删除位置，使用该位置
    if (!isSearching && deletedIndex !== -1) {
      return { index: deletedIndex, found: false };
    }
    
    return { index, found: false };
  }
  
  // 设置键值对
  set(key, value) {
    // 检查是否需要扩容
    if (this.loadFactor() >= this.loadFactorThreshold) {
      this.resize();
    }
    
    const { index, found } = this.findPosition(key);
    
    // 表已满
    if (index === -1) {
      return false;
    }
    
    // 更新现有键或插入新键
    this.table[index].key = key;
    this.table[index].value = value;
    this.table[index].status = this.OCCUPIED;
    
    // 仅当是新键时增加计数
    if (!found) {
      this.count++;
    }
    
    return true;
  }
  
  // 获取键对应的值
  get(key) {
    const { index, found } = this.findPosition(key, true);
    
    if (found) {
      return this.table[index].value;
    }
    
    return undefined; // 键不存在
  }
  
  // 删除键值对
  delete(key) {
    const { index, found } = this.findPosition(key, true);
    
    if (found) {
      // 惰性删除：仅标记为已删除，不实际移除
      this.table[index].status = this.DELETED;
      this.count--;
      return true;
    }
    
    return false; // 键不存在
  }
  
  // 检查键是否存在
  has(key) {
    const { found } = this.findPosition(key, true);
    return found;
  }
}

// 使用示例
const hashTable = new HashTable();
hashTable.set('name', 'Alice');
hashTable.set('age', 25);
console.log(hashTable.get('name')); // 输出: Alice
hashTable.delete('name');
console.log(hashTable.has('name')); // 输出: false
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Hash Table (Open Addressing)
// 开放寻址法（线性探测）哈希表简化实现
class HashTable {
  constructor(size = 11) {
    // 状态枚举
    this.EMPTY = 0;     // 空槽位
    this.OCCUPIED = 1;  // 已占用
    this.DELETED = 2;   // 已删除
    
    // 创建哈希表数组，每个位置有值和状态
    this.table = new Array(size).fill().map(() => ({
      key: null,
      value: null,
      status: this.EMPTY
    }));
    this.size = size;
    this.count = 0;  // 记录实际元素数量
    
    // 负载因子阈值，超过此值需要扩容
    this.loadFactorThreshold = 0.7;
  }
  
  // 哈希函数 - 除法散列法
  hash(key) {
    // 数字直接取模
    if (typeof key === 'number') {
      return key % this.size;
    }
    
    // 字符串计算ASCII码总和再取模
    if (typeof key === 'string') {
      let hashCode = 0;
      for (let i = 0; i < key.length; i++) {
        hashCode += key.charCodeAt(i);
      }
      return hashCode % this.size;
    }
    
    // 其他类型转为字符串处理
    return String(key).length % this.size;
  }
  
  // 获取负载因子
  loadFactor() {
    return this.count / this.size;
  }
  
  // 扩容并重新哈希
  resize() {
    const oldTable = this.table;
    
    // 找到下一个合适的大小（通常是当前大小的2倍左右的素数）
    this.size = this.nextPrime(this.size * 2);
    this.table = new Array(this.size).fill().map(() => ({
      key: null,
      value: null,
      status: this.EMPTY
    }));
    this.count = 0;
    
    // 重新插入所有元素
    for (const slot of oldTable) {
      if (slot.status === this.OCCUPIED) {
        this.set(slot.key, slot.value);
      }
    }
  }
  
  // 查找下一个素数（简化版）
  nextPrime(num) {
    while (!this.isPrime(num)) {
      num++;
    }
    return num;
  }
  
  // 判断是否为素数（简化版）
  isPrime(num) {
    for (let i = 2, sqrt = Math.sqrt(num); i <= sqrt; i++) {
      if (num % i === 0) {
        return false;
      }
    }
    return num > 1;
  }
  
  // 查找键的位置或应插入的位置
  findPosition(key, isSearching = false) {
    let index = this.hash(key);
    let originalIndex = index;
    let deletedIndex = -1;
    
    // 线性探测
    while (this.table[index].status !== this.EMPTY) {
      // 如果找到键
      if (this.table[index].status === this.OCCUPIED && 
          this.table[index].key === key) {
        return { index, found: true };
      }
      
      // 记录第一个删除位置
      if (this.table[index].status === this.DELETED && deletedIndex === -1) {
        deletedIndex = index;
      }
      
      // 线性探测：移动到下一个位置
      index = (index + 1) % this.size;
      
      // 如果回到原点，表示表已满
      if (index === originalIndex) {
        return { index: -1, found: false };
      }
    }
    
    // 如果是插入操作并且找到了删除位置，使用该位置
    if (!isSearching && deletedIndex !== -1) {
      return { index: deletedIndex, found: false };
    }
    
    return { index, found: false };
  }
  
  // 设置键值对
  set(key, value) {
    // 检查是否需要扩容
    if (this.loadFactor() >= this.loadFactorThreshold) {
      this.resize();
    }
    
    const { index, found } = this.findPosition(key);
    
    // 表已满
    if (index === -1) {
      return false;
    }
    
    // 更新现有键或插入新键
    this.table[index].key = key;
    this.table[index].value = value;
    this.table[index].status = this.OCCUPIED;
    
    // 仅当是新键时增加计数
    if (!found) {
      this.count++;
    }
    
    return true;
  }
  
  // 获取键对应的值
  get(key) {
    const { index, found } = this.findPosition(key, true);
    
    if (found) {
      return this.table[index].value;
    }
    
    return undefined; // 键不存在
  }
  
  // 删除键值对
  delete(key) {
    const { index, found } = this.findPosition(key, true);
    
    if (found) {
      // 惰性删除：仅标记为已删除，不实际移除
      this.table[index].status = this.DELETED;
      this.count--;
      return true;
    }
    
    return false; // 键不存在
  }
  
  // 检查键是否存在
  has(key) {
    const { found } = this.findPosition(key, true);
    return found;
  }
}

// 使用示例
const hashTable = new HashTable();
hashTable.set('name', 'Alice');
hashTable.set('age', 25);
console.log(hashTable.get('name')); // 输出: Alice
hashTable.delete('name');
console.log(hashTable.has('name')); // 输出: false
```

</details>

<details>
<summary><b>Java</b></summary>

```java
// 开放寻址法（线性探测）哈希表简化实现
import java.util.Arrays;

public class HashTable<K, V> {
    // 状态枚举
    private static final int EMPTY = 0;     // 空槽位
    private static final int OCCUPIED = 1;  // 已占用
    private static final int DELETED = 2;   // 已删除
    
    // 表项内部类
    private static class Entry<K, V> {
        K key;
        V value;
        int status;
        
        Entry() {
            this.status = EMPTY;
        }
        
        Entry(K key, V value) {
            this.key = key;
            this.value = value;
            this.status = OCCUPIED;
        }
    }
    
    private Entry<K, V>[] table;
    private int size;
    private int count;  // 实际元素数量
    private double loadFactorThreshold = 0.7;
    
    // 构造函数
    @SuppressWarnings("unchecked")
    public HashTable(int size) {
        this.size = size;
        this.table = (Entry<K, V>[]) new Entry[size];
        for (int i = 0; i < size; i++) {
            table[i] = new Entry<>();
        }
        this.count = 0;
    }
    
    public HashTable() {
        this(11);  // 默认大小为11（素数）
    }
    
    // 哈希函数
    private int hash(K key) {
        return Math.abs(key.hashCode()) % size;
    }
    
    // 获取负载因子
    private double loadFactor() {
        return (double) count / size;
    }
    
    // 扩容并重新哈希
    @SuppressWarnings("unchecked")
    private void resize() {
        Entry<K, V>[] oldTable = table;
        size = nextPrime(size * 2);
        table = (Entry<K, V>[]) new Entry[size];
        
        for (int i = 0; i < size; i++) {
            table[i] = new Entry<>();
        }
        
        count = 0;
        
        // 重新插入所有元素
        for (Entry<K, V> entry : oldTable) {
            if (entry.status == OCCUPIED) {
                put(entry.key, entry.value);
            }
        }
    }
    
    // 找到下一个素数
    private int nextPrime(int n) {
        while (!isPrime(n)) {
            n++;
        }
        return n;
    }
    
    // 判断是否为素数
    private boolean isPrime(int n) {
        if (n <= 1) return false;
        if (n <= 3) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;
        
        for (int i = 5; i * i <= n; i += 6) {
            if (n % i == 0 || n % (i + 2) == 0) {
                return false;
            }
        }
        return true;
    }
    
    // 查找键的位置或应插入的位置
    private FindResult findPosition(K key, boolean isSearching) {
        int index = hash(key);
        int originalIndex = index;
        int deletedIndex = -1;
        
        // 线性探测
        while (table[index].status != EMPTY) {
            // 如果找到键
            if (table[index].status == OCCUPIED && 
                    (key == table[index].key || key.equals(table[index].key))) {
                return new FindResult(index, true);
            }
            
            // 记录第一个删除位置
            if (table[index].status == DELETED && deletedIndex == -1) {
                deletedIndex = index;
            }
            
            // 线性探测：移动到下一个位置
            index = (index + 1) % size;
            
            // 如果回到原点，表示表已满
            if (index == originalIndex) {
                return new FindResult(-1, false);
            }
        }
        
        // 如果是插入操作并且找到了删除位置，使用该位置
        if (!isSearching && deletedIndex != -1) {
            return new FindResult(deletedIndex, false);
        }
        
        return new FindResult(index, false);
    }
    
    // 内部查找结果类
    private static class FindResult {
        final int index;
        final boolean found;
        
        FindResult(int index, boolean found) {
            this.index = index;
            this.found = found;
        }
    }
    
    // 设置键值对
    public boolean put(K key, V value) {
        // 检查是否需要扩容
        if (loadFactor() >= loadFactorThreshold) {
            resize();
        }
        
        FindResult result = findPosition(key, false);
        
        // 表已满
        if (result.index == -1) {
            return false;
        }
        
        boolean isNewKey = !result.found;
        
        // 更新现有键或插入新键
        table[result.index].key = key;
        table[result.index].value = value;
        table[result.index].status = OCCUPIED;
        
        // 仅当是新键时增加计数
        if (isNewKey) {
            count++;
        }
        
        return true;
    }
    
    // 获取键对应的值
    public V get(K key) {
        FindResult result = findPosition(key, true);
        
        if (result.found) {
            return table[result.index].value;
        }
        
        return null;  // 键不存在
    }
    
    // 删除键值对
    public boolean remove(K key) {
        FindResult result = findPosition(key, true);
        
        if (result.found) {
            // 惰性删除：仅标记为已删除，不实际移除
            table[result.index].status = DELETED;
            count--;
            return true;
        }
        
        return false;  // 键不存在
    }
    
    // 检查键是否存在
    public boolean containsKey(K key) {
        return findPosition(key, true).found;
    }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Hash Table (Open Addressing)?**

Hash Table (Open Addressing) operates in O(1) time and O(n) space.

**Q: What is the fastest way for beginners to master Hash Table (Open Addressing)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Hash Table (Open Addressing) over alternatives?**

Resolve collisions in-place via linear or quadratic probing for superior cache locality (Python dict). Inside Hashing & Caching workflows, reach for Hash Table (Open Addressing) whenever you see 哈希表（开放寻址法）, Hash Table (Open Addressing), openAddressingHash requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Hash Table (Open Addressing)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Hash Table (Open Addressing) actually used in real-world software engineering?**

As a core building block of Hashing & Caching, Hash Table (Open Addressing) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Hash Table (Open Addressing)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Hashing & Caching, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
