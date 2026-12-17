# Hash Table (Separate Chaining) (哈希表（链地址法）)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Hash Table (Separate Chaining) — Bucket array with linked lists (or red-black trees in Java) resolving collisions for amortized O(1) operations. Typical complexities: Access O(1), Search O(1), Insert O(1), Delete O(1), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(1)` | `O(n)` | `O(1)` |

## Finding Packages by Shelf Number

A Hash Table works like a parcel locker room: a hash function turns any key straight into an array bucket index, delivering **amortized $O(1)$** lookup, insertion, and deletion.

## Handling Collisions with Separate Chaining

When two keys land on the same bucket, **Separate Chaining** links them together inside that bucket. Tracing keys `2`, `10`, and `7` on a 5-bucket table using `key % 5`:

| Step | Insert `key` | Bucket `key % 5` | Chain in bucket |
| --- | --- | --- | --- |
| 1 | `2` | `2` | `bucket 2 -> [2]` |
| 2 | `10` | `0` | `bucket 0 -> [10]` |
| 3 | `7` | `2` (collision!) | `bucket 2 -> [2] -> [7]` |

## Treeification & Rehashing

To defend against long chains degrading lookup to $O(n)$, Java 8's `HashMap` converts any bucket with more than **8 nodes** (when capacity ≥ 64) into a **Red-Black Tree** for $O(\log n)$ worst-case lookup. Meanwhile, once the load factor (`size / buckets`) passes `0.75`, the table doubles its bucket array and rehashes entries to keep chains short.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
# 链地址法哈希表简化实现
class HashTable:
    def __init__(self, size=7):
        # 创建桶数组，每个桶初始化为空列表
        self.buckets = [[] for _ in range(size)]
        self.size = size
    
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
    
    # 设置键值对
    def set(self, key, value):
        index = self.hash(key)
        bucket = self.buckets[index]
        
        # 检查键是否已存在
        for i, (k, v) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)  # 更新现有值
                return
        
        # 添加新键值对
        bucket.append((key, value))
    
    # 获取键对应的值
    def get(self, key):
        index = self.hash(key)
        bucket = self.buckets[index]
        
        # 遍历链表查找键
        for k, v in bucket:
            if k == key:
                return v
        
        return None  # 键不存在
    
    # 删除键值对
    def delete(self, key):
        index = self.hash(key)
        bucket = self.buckets[index]
        
        # 遍历查找并删除
        for i, (k, v) in enumerate(bucket):
            if k == key:
                del bucket[i]
                return True
        
        return False  # 键不存在
    
    # 检查键是否存在
    def has(self, key):
        index = self.hash(key)
        return any(k == key for k, _ in self.buckets[index])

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
// 链地址法哈希表简化实现
class HashTable {
  constructor(size = 7) {
    // 创建桶数组，每个桶初始化为空数组
    this.buckets = Array(size).fill().map(() => []);
    this.size = size;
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
  
  // 设置键值对
  set(key, value) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // 检查键是否已存在
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket[i].value = value; // 更新现有值
        return;
      }
    }
    
    // 添加新键值对
    bucket.push({ key, value });
  }
  
  // 获取键对应的值
  get(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // 遍历链表查找键
    for (const entry of bucket) {
      if (entry.key === key) {
        return entry.value;
      }
    }
    
    return undefined; // 键不存在
  }
  
  // 删除键值对
  delete(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // 遍历查找并删除
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1);
        return true;
      }
    }
    
    return false; // 键不存在
  }
  
  // 检查键是否存在
  has(key) {
    const index = this.hash(key);
    return this.buckets[index].some(entry => entry.key === key);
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
// TypeScript edition of Hash Table (Separate Chaining)
// 链地址法哈希表简化实现
class HashTable {
  constructor(size = 7) {
    // 创建桶数组，每个桶初始化为空数组
    this.buckets = Array(size).fill().map(() => []);
    this.size = size;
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
  
  // 设置键值对
  set(key, value) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // 检查键是否已存在
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket[i].value = value; // 更新现有值
        return;
      }
    }
    
    // 添加新键值对
    bucket.push({ key, value });
  }
  
  // 获取键对应的值
  get(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // 遍历链表查找键
    for (const entry of bucket) {
      if (entry.key === key) {
        return entry.value;
      }
    }
    
    return undefined; // 键不存在
  }
  
  // 删除键值对
  delete(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // 遍历查找并删除
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1);
        return true;
      }
    }
    
    return false; // 键不存在
  }
  
  // 检查键是否存在
  has(key) {
    const index = this.hash(key);
    return this.buckets[index].some(entry => entry.key === key);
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
// 链地址法哈希表简化实现
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

public class HashTable<K, V> {
    private List<LinkedList<Entry<K, V>>> buckets;
    private int size;
    
    // 键值对节点类
    private static class Entry<K, V> {
        K key;
        V value;
        
        Entry(K key, V value) {
            this.key = key;
            this.value = value;
        }
    }
    
    // 构造函数
    public HashTable(int size) {
        this.size = size;
        this.buckets = new ArrayList<>(size);
        
        // 初始化所有桶
        for (int i = 0; i < size; i++) {
            buckets.add(new LinkedList<>());
        }
    }
    
    public HashTable() {
        this(7);  // 默认大小为7
    }
    
    // 哈希函数
    private int hash(K key) {
        return Math.abs(key.hashCode()) % size;
    }
    
    // 设置键值对
    public void put(K key, V value) {
        int index = hash(key);
        LinkedList<Entry<K, V>> bucket = buckets.get(index);
        
        // 检查键是否已存在
        for (Entry<K, V> entry : bucket) {
            if (entry.key.equals(key)) {
                entry.value = value;  // 更新现有值
                return;
            }
        }
        
        // 添加新键值对
        bucket.add(new Entry<>(key, value));
    }
    
    // 获取键对应的值
    public V get(K key) {
        int index = hash(key);
        LinkedList<Entry<K, V>> bucket = buckets.get(index);
        
        // 遍历链表查找键
        for (Entry<K, V> entry : bucket) {
            if (entry.key.equals(key)) {
                return entry.value;
            }
        }
        
        return null;  // 键不存在
    }
    
    // 删除键值对
    public boolean remove(K key) {
        int index = hash(key);
        LinkedList<Entry<K, V>> bucket = buckets.get(index);
        
        // 遍历查找并删除
        for (Entry<K, V> entry : bucket) {
            if (entry.key.equals(key)) {
                return bucket.remove(entry);
            }
        }
        
        return false;  // 键不存在
    }
    
    // 检查键是否存在
    public boolean containsKey(K key) {
        int index = hash(key);
        LinkedList<Entry<K, V>> bucket = buckets.get(index);
        
        for (Entry<K, V> entry : bucket) {
            if (entry.key.equals(key)) {
                return true;
            }
        }
        
        return false;
    }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Hash Table (Separate Chaining)?**

Hash Table (Separate Chaining) operates in O(1) time and O(n) space.

**Q: What is the fastest way for beginners to master Hash Table (Separate Chaining)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Hash Table (Separate Chaining) over alternatives?**

Bucket array with linked lists (or red-black trees in Java) resolving collisions for amortized O(1) operations. Inside Hashing & Caching workflows, reach for Hash Table (Separate Chaining) whenever you see 哈希表（链地址法）, Hash Table (Separate Chaining), chainedHash requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Hash Table (Separate Chaining)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Hash Table (Separate Chaining) actually used in real-world software engineering?**

As a core building block of Hashing & Caching, Hash Table (Separate Chaining) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Hash Table (Separate Chaining)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Hashing & Caching, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
