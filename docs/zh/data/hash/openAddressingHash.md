# 哈希表（开放寻址法） (Hash Table (Open Addressing))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

哈希表（开放寻址法）（Hash Table (Open Addressing)）是冲突时不挂链表，直接在数组内部线性/二次探测找空槽，Python dict 与 ThreadLocalMap 底层方案。典型操作复杂度：访问 O(1)、查找 O(1)、插入 O(1)、删除 O(1)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(1)` | `O(n)` | `O(1)` |

## 一句话建立直觉

**哈希表（开放寻址法）** 属于「哈希与缓存」核心板块。用最通俗的大白话来理解，冲突时不挂链表，直接在数组内部线性/二次探测找空槽，Python dict 与 ThreadLocalMap 底层方案。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **哈希表（开放寻址法）**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(1)` | 按位置或键读取元素 |
| 查找（Search） | `O(1)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(1)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(1)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「哈希表（开放寻址法）、Hash Table (Open Addressing)、openAddressingHash、线性探测」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **哈希表（开放寻址法）** 来打破性能瓶颈。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 哈希表（开放寻址法） 的时间和空间复杂度分别是多少？**

哈希表（开放寻址法） 的核心时间复杂度为 O(1)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 哈希表（开放寻址法）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 哈希表（开放寻址法）？**

冲突时不挂链表，直接在数组内部线性/二次探测找空槽，Python dict 与 ThreadLocalMap 底层方案。在哈希与缓存相关的刷题或工程研发中，当你遇到与 哈希表（开放寻址法）、Hash Table (Open Addressing)、openAddressingHash 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，哈希表（开放寻址法） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 哈希表（开放寻址法） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 哈希表（开放寻址法） 在真实后端或前端软件工程中有哪些应用？**

作为哈希与缓存中的基础构建模块，哈希表（开放寻址法） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 哈希表（开放寻址法） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「哈希与缓存」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
