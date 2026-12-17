# 哈希表（链地址法） (Hash Table (Separate Chaining))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

哈希表（链地址法）（Hash Table (Separate Chaining)）是数组桶 + 链表（Java HashMap 超过 8 节点转红黑树）化解哈希冲突，工程界最核心的 O(1) 键值结构。典型操作复杂度：访问 O(1)、查找 O(1)、插入 O(1)、删除 O(1)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(1)` | `O(n)` | `O(1)` |

## 一句话听懂哈希表

哈希表就像是快递驿站的货架：给你一个手机号（Key），哈希函数瞬间算出它该放 3 号货架（数组下标），取件直接走过去拿，**均摊 $O(1)$**！

## 两个不同的 Key 算到同一个货架怎么办？（哈希冲突）

最经典的解法叫「**链地址法（拉链法）**」：每个货架桶里挂一条链表，撞车的包裹按顺序挂在同一条链上。

Java 8 的 `HashMap` 还做了精妙升级：当某条链表长度超过 **8** 且数组容量 $\ge 64$ 时，自动把链表转成 **红黑树**，把极端哈希碰撞攻击的最坏查找复杂度从 $O(n)$ 拉回 $O(\log n)$！

## 负载因子与扩容（Rehash）

当 `元素个数 / 桶总数` 超过负载因子（Java 默认 `0.75`）时，桶变太挤了，哈希表就把数组扩容为原来 2 倍，并把所有元素重新计算新桶位。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 哈希表（链地址法） 的时间和空间复杂度分别是多少？**

哈希表（链地址法） 的核心时间复杂度为 O(1)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 哈希表（链地址法）？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 哈希表（链地址法）？**

数组桶 + 链表（Java HashMap 超过 8 节点转红黑树）化解哈希冲突，工程界最核心的 O(1) 键值结构。 遇到 哈希表（链地址法）、Hash Table (Separate Chaining)、chainedHash 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 哈希表（链地址法） 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
