# 布隆过滤器 (Bloom Filter)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

布隆过滤器（Bloom Filter）是一种极其节省空间的概率型数据结构，底层由一长条二进制位数组和多个互相独立的哈希函数组成。它只用极少的比特位就能在 $O(k)$ 时间内告诉你某个元素「一定不存在」或者「可能存在」，代价比普通哈希表省出几十倍内存，但不能直接删除元素，也存在极低概率的误判。

大厂高并发架构里的 Redis 防缓存穿透大门、Chrome 恶意网址拦截、海量爬虫 URL 去重以及 RocksDB 磁盘 SSTable 过滤，全都在用布隆过滤器。

初学布隆过滤器，第一时间记住「判断不存在 100% 靠谱，判断存在有极小概率误报」这一条核心直觉。只要想通多个元素可能把同一批比特位先后踩成 1，你就能彻底明白它为什么快、为什么省内存，以及为什么不能随便把 1 改回 0。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(k)` | `O(m bits)` | `O(k)` |

![布隆过滤器 Whiteboard Diagram](../../../../assets/whiteboard/bloomFilter-zh.jpg)

## 演唱会检票口的手背荧光印章

鱼皮策划了一场 10 万人参加的编程嘉年华，门口需要快速拦截「没买过票却想混进来」或者「已经刷过票重复进场」的人。要是把 10 亿条黑名单网址、或者上亿个已爬取的网页链接统统放进普通 [链地址法哈希表](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，哪怕每条 URL 只占 64 字节，光内存就得吃掉 60 多 GB，服务器直接扛不住。

布隆过滤器（Bloom Filter）换了一个极其大胆的省钱脑洞，干脆**一条原始数据都不存**！

它在内存里申请一长排初始全为 `0` 的二进制位数组（Bit Array），每个格子只占 **1 个比特**（1 字节能塞下 8 个格子）。同时准备 $k$ 个彼此独立的哈希函数 `h1、h2、...、hk`。

每当要存入一个元素 `"yupi"` 时，分别用这 $k$ 个哈希函数算出 $k$ 个下标（比如 `1、4、8`），然后把位数组里对应这 3 个位置的比特全部翻成 `1`，存入动作就结束了。整个过程既不存 `"yupi"` 这四个字母，也不用管冲突链表，时间和空间都压缩到了极致。

## 为什么「不存在」绝对准确而「存在」会误判

等到需要查询某个元素在不在集合里时，我们把待查元素喂给同一批 $k$ 个哈希函数，再去检查位数组里对应的 $k$ 个位置。

此时只会出现两种情况。

只要这 $k$ 个位置里**哪怕只有 1 个位置依然是 `0`**，那这个元素**100% 一定没存入过**。因为如果它当年真的存过，这几个位置早就被翻成 `1` 了，不可能还是 `0`。

反过来，如果这 $k$ 个位置查出来**全都是 `1`**，程序只能谨慎地回答「可能存在」，并不能拍胸脯打包票。为什么呢？看一眼下面这张比特位重叠图你就秒懂了。

![布隆过滤器比特位重叠导致误判与零漏报原理](../../../../assets/whiteboard/bloomFilter-false-positive-zh.jpg)

你看，系统之前只存过 `"yupi"`（把 `1、4` 置 `1`）和 `"algo"`（把 `4、8` 置 `1`），压根从来没存过 `"cat"`。可凑巧 `"cat"` 算出来的两个哈希位置正好落在 `1` 号和 `8` 号，这两个坑偏偏已经被前面两个老熟人合力踩成了 `1`。布隆过滤器一看全是 `1`，就会误报 `"cat"` 可能存在，这种现象就是**假阳性（False Positive）**。

正因为比特位是被大家共享的，**标准布隆过滤器天然不支持删除操作**。假设你想删掉 `"yupi"`，贸然把 `4` 号位从 `1` 改回 `0`，会把共用 `4` 号位的 `"algo"` 一并误杀，直接打破「零漏报」的底线。

我们可以把布隆过滤器和普通 `HashSet` 的核心特性并排对比一下，差距一眼就能看清。

| 对比维度 | 布隆过滤器（Bloom Filter） | 普通哈希集合（HashSet） |
| --- | --- | --- |
| 插入与查询耗时 | 严格 $O(k)$（通常 $k$ 为 3 到 10） | 平均 $O(1)$ |
| 1 亿条 URL 内存占用（1% 误判） | 约 114 MB（仅约 9.6 比特/元素） | 通常 6 GB 以上（存完整字符串与指针） |
| 判断「不存在」 | 100% 准确，绝无漏报 | 100% 准确 |
| 判断「存在」 | 存在极小可控误判率 $p$ | 100% 准确 |
| 删除单个元素 | 标准版不支持（需换计数布隆或布谷鸟） | 直接 $O(1)$ 删除 |

**用 1% 的极小误判率换取 50 倍以上的内存压缩，这就是布隆过滤器在大数据与高并发架构里封神的根本原因。**

## 真实大厂架构里布隆过滤器都在守哪几道门

别以为「会误判」听起来很鸡肋，在实际工程里，只要放在「前置拦截过滤」的位置上，1% 的误判几乎零成本，省下的资源却是天文数字。

![布隆过滤器拦截恶意不存在 ID 防止 Redis 缓存穿透](../../../../assets/whiteboard/bloomFilter-cache-shield-zh.jpg)

最高频的面试和实战场景是 **Redis 防缓存穿透**。假设黑客写了个脚本，每秒发 10 万次商品查询请求，参数全是数据库里根本不存在的非法编号 `id = -999`、`id = 99999999`。这类请求在 Redis 缓存里肯定查不到，于是流量长驱直入全部打在 MySQL 数据库上，几秒钟就能把主库 CPU 打爆宕机。

我们在业务入口提前把所有合法商品 ID 全部预热塞进布隆过滤器（1000 万个商品 ID 在 1% 误判率下只占约 12 MB 内存！）。当非法请求 `id = -999` 撞上来时，布隆过滤器算完 $k$ 个位发现有 `0`，瞬间确认「一定不存在」，直接原地返回空结果，连 Redis 和 MySQL 的门都摸不着。哪怕极少数非法 ID 撞上 1% 误判漏过去，再配合 Redis 缓存短时效空值兜底，MySQL 稳如泰山。

第二个经典落地场景是 **LSM-Tree 存储引擎（RocksDB、LevelDB、HBase）**。这类数据库会把数据按时间刷成磁盘上几十个有序只读文件（SSTable）。查询一个冷门键时，如果挨个把磁盘文件读进来二分查找，磁盘 I/O 开销极大。RocksDB 会给每个 SSTable 文件附带一小块常驻内存的布隆过滤器，查之前先过一遍过滤器，99% 不包含目标键的磁盘文件直接跳过，把磁盘随机读次数大幅压低。

第三个常见场景是**大规模网络爬虫去重与反垃圾过滤**。搜索引擎爬虫每天要抓取数十亿个网页，把抓过的 URL 放进布隆过滤器里判重，极小内存就能防止死循环重复抓取；Chrome 浏览器早期也把恶意外链黑名单压缩成布隆过滤器下发到本地，先本地零延迟筛查，命中有嫌疑再发往云端二次精准核验，既保护用户隐私又极省流量。

第四个常见场景是**信息流推荐去重**。像刷短视频或我们在 [编程导航](https://www.codefather.cn) 做刷题推荐流时，需要尽量避免把用户刚看过的几千条内容反复推给同一个人，用轻量布隆过滤器记录用户历史曝光 ID，哪怕偶尔误判漏推了 1% 的新内容，用户压根无感，却省下了巨额缓存集群费用。

## 位数组长度和哈希个数怎么科学拍板

工程里用布隆过滤器千万不能拍脑袋随便定参数。位数组太短很快就会全变成 `1`，误判率飙升到 100% 彻底失效；哈希函数个数 $k$ 太少区分度不够，太多又会把位数组过快填满还白费 CPU。

给定预期要存入的元素总数 $n$ 和你能接受的误判率 $p$（比如 `0.01` 代表 1%），数学家早就给出了最优位数组长度 $m$ 和最优哈希个数 $k$ 的闭式公式。

$$m = -\frac{n \ln p}{(\ln 2)^2} \approx 1.44 \, n \log_2\left(\frac{1}{p}\right), \qquad k = \frac{m}{n} \ln 2 \approx 0.693 \frac{m}{n}$$

实战里可以直接背下一组非常顺手的经验数字。目标误判率 `1%` 时，平均每个元素只需要大约 **9.6 个比特**，搭配 **7 个哈希函数**；目标误判率压到 `0.1%`（千分之一）时，每个元素也只需要约 **14.4 个比特**，搭配 **10 个哈希函数**。

还有个工程小巧思，写代码时不需要真的去硬凑 10 套完全不同的哈希算法。论文早已证明，只要用两个高质量独立哈希值 `h1(key)` 和 `h2(key)`，按线性组合 `(h1 + i * h2) % m` 派生出 $k$ 个位置（这就是著名的 **Kirsch-Mitzenmacher 双重哈希技巧**），误判率表现与 $k$ 个完全独立哈希函数几乎一模一样，计算速度快得多。

## 动手实现位紧凑版布隆过滤器

理解了公式和双重哈希之后，我们亲手写一个真正按比特紧密存储的 `BloomFilter`。为了不浪费 8 倍内存，底层统一使用按位打包的字节数组（例如 JavaScript 的 `Uint8Array`），通过 `bitIdx >> 3` 找字节下标、`1 << (bitIdx & 7)` 读写单个比特位，同时自带最优 `m` 和 `k` 自动推导。

#### 💻 位紧凑布隆过滤器（双哈希派生 k 个位置）

<details open>
<summary><b>Python</b></summary>

```python
import hashlib
import math


class BloomFilter:
    def __init__(self, expected_items: int = 1000, fp_rate: float = 0.01):
        self.m = max(16, math.ceil(-(expected_items * math.log(fp_rate)) / (math.log(2) ** 2)))
        self.k = max(1, round((self.m / expected_items) * math.log(2)))
        self.bits = bytearray((self.m + 7) // 8)

    def _hashes(self, item: str) -> tuple[int, int]:
        digest = hashlib.sha256(item.encode("utf-8")).digest()
        h1 = int.from_bytes(digest[:8], "little")
        h2 = int.from_bytes(digest[8:16], "little") | 1
        return h1, h2

    def add(self, item: str) -> None:
        h1, h2 = self._hashes(item)
        for i in range(self.k):
            pos = (h1 + i * h2) % self.m
            self.bits[pos >> 3] |= 1 << (pos & 7)

    def might_contain(self, item: str) -> bool:
        h1, h2 = self._hashes(item)
        for i in range(self.k):
            pos = (h1 + i * h2) % self.m
            if (self.bits[pos >> 3] & (1 << (pos & 7))) == 0:
                return False
        return True
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class BloomFilter {
  constructor(expectedItems = 1000, falsePositiveRate = 0.01) {
    // 按最优公式自动推导位长 m 与哈希个数 k
    this.m = Math.max(16, Math.ceil(-(expectedItems * Math.log(falsePositiveRate)) / (Math.LN2 * Math.LN2)));
    this.k = Math.max(1, Math.round((this.m / expectedItems) * Math.LN2));
    this.bits = new Uint8Array(Math.ceil(this.m / 8));
  }

  _hash1(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  _hash2(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i++) {
      h = (Math.imul(h, 33) ^ str.charCodeAt(i)) >>> 0;
    }
    return (h | 1) >>> 0; // 保持奇数减少周期重合
  }

  add(item) {
    const s = String(item);
    const h1 = this._hash1(s);
    const h2 = this._hash2(s);
    for (let i = 0; i < this.k; i++) {
      const pos = (h1 + i * h2) % this.m;
      this.bits[pos >> 3] |= 1 << (pos & 7);
    }
  }

  mightContain(item) {
    const s = String(item);
    const h1 = this._hash1(s);
    const h2 = this._hash2(s);
    for (let i = 0; i < this.k; i++) {
      const pos = (h1 + i * h2) % this.m;
      if ((this.bits[pos >> 3] & (1 << (pos & 7))) === 0) return false;
    }
    return true;
  }
}

// 运行演示与零漏报 / 误判率实测
const bf = new BloomFilter(1000, 0.01);
for (let i = 0; i < 1000; i++) bf.add("sku_" + i);

let falseNegatives = 0;
for (let i = 0; i < 1000; i++) {
  if (!bf.mightContain("sku_" + i)) falseNegatives++;
}
let falsePositives = 0;
for (let i = 1000; i < 2000; i++) {
  if (bf.mightContain("sku_" + i)) falsePositives++;
}
console.log("位长 m =", bf.m, "哈希数 k =", bf.k, "内存字节 =", bf.bits.length);
console.log("漏报数:", falseNegatives, "抽样 1000 个非法 ID 误报数:", falsePositives);
console.log(falseNegatives === 0 && falsePositives < 40
  ? "✅ 布隆过滤器零漏报与低误判测试通过"
  : "❌ 检查哈希或位操作");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class BloomFilter {
  public readonly m: number;
  public readonly k: number;
  private readonly bits: Uint8Array;

  constructor(expectedItems = 1000, falsePositiveRate = 0.01) {
    this.m = Math.max(16, Math.ceil(-(expectedItems * Math.log(falsePositiveRate)) / (Math.LN2 ** 2)));
    this.k = Math.max(1, Math.round((this.m / expectedItems) * Math.LN2));
    this.bits = new Uint8Array(Math.ceil(this.m / 8));
  }

  private hash1(s: string): number {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  private hash2(s: string): number {
    let h = 5381;
    for (let i = 0; i < s.length; i++) {
      h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0;
    }
    return (h | 1) >>> 0;
  }

  add(item: string): void {
    const h1 = this.hash1(item);
    const h2 = this.hash2(item);
    for (let i = 0; i < this.k; i++) {
      const pos = (h1 + i * h2) % this.m;
      this.bits[pos >> 3] |= 1 << (pos & 7);
    }
  }

  mightContain(item: string): boolean {
    const h1 = this.hash1(item);
    const h2 = this.hash2(item);
    for (let i = 0; i < this.k; i++) {
      const pos = (h1 + i * h2) % this.m;
      if ((this.bits[pos >> 3] & (1 << (pos & 7))) === 0) return false;
    }
    return true;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.BitSet;

public class BloomFilter {
    private final int m;
    private final int k;
    private final BitSet bits;

    public BloomFilter(int expectedItems, double fpRate) {
        this.m = Math.max(16, (int) Math.ceil(-(expectedItems * Math.log(fpRate)) / (Math.log(2) * Math.log(2))));
        this.k = Math.max(1, (int) Math.round(((double) m / expectedItems) * Math.log(2)));
        this.bits = new BitSet(m);
    }

    private int hash1(String s) {
        int h = 0x811c9dc5;
        for (int i = 0; i < s.length(); i++) {
            h ^= s.charAt(i);
            h *= 16777619;
        }
        return h & 0x7fffffff;
    }

    private int hash2(String s) {
        int h = 5381;
        for (int i = 0; i < s.length(); i++) h = h * 33 ^ s.charAt(i);
        return (h & 0x7fffffff) | 1;
    }

    public void add(String item) {
        int h1 = hash1(item), h2 = hash2(item);
        for (int i = 0; i < k; i++) {
            int pos = Math.floorMod(h1 + (long) i * h2, m);
            bits.set(pos);
        }
    }

    public boolean mightContain(String item) {
        int h1 = hash1(item), h2 = hash2(item);
        for (int i = 0; i < k; i++) {
            int pos = Math.floorMod(h1 + (long) i * h2, m);
            if (!bits.get(pos)) return false;
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cmath>
#include <cstdint>
#include <string>
#include <vector>

class BloomFilter {
    size_t m, k;
    std::vector<uint8_t> bits;

    static uint32_t hash1(const std::string& s) {
        uint32_t h = 2166136261u;
        for (unsigned char c : s) { h ^= c; h *= 16777619u; }
        return h;
    }

    static uint32_t hash2(const std::string& s) {
        uint32_t h = 5381u;
        for (unsigned char c : s) h = (h * 33u) ^ c;
        return h | 1u;
    }

public:
    BloomFilter(size_t expectedItems = 1000, double fpRate = 0.01) {
        m = std::max<size_t>(16, static_cast<size_t>(std::ceil(-(expectedItems * std::log(fpRate)) / (std::log(2.0) * std::log(2.0)))));
        k = std::max<size_t>(1, static_cast<size_t>(std::llround((static_cast<double>(m) / expectedItems) * std::log(2.0))));
        bits.assign((m + 7) / 8, 0);
    }

    void add(const std::string& item) {
        uint64_t h1 = hash1(item), h2 = hash2(item);
        for (size_t i = 0; i < k; ++i) {
            size_t pos = static_cast<size_t>((h1 + i * h2) % m);
            bits[pos >> 3] |= static_cast<uint8_t>(1u << (pos & 7));
        }
    }

    bool mightContain(const std::string& item) const {
        uint64_t h1 = hash1(item), h2 = hash2(item);
        for (size_t i = 0; i < k; ++i) {
            size_t pos = static_cast<size_t>((h1 + i * h2) % m);
            if ((bits[pos >> 3] & (1u << (pos & 7))) == 0) return false;
        }
        return true;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"hash/fnv"
	"math"
)

type BloomFilter struct {
	m    uint64
	k    uint64
	bits []byte
}

func NewBloomFilter(expected int, fpRate float64) *BloomFilter {
	m := uint64(math.Max(16, math.Ceil(-float64(expected)*math.Log(fpRate)/(math.Ln2*math.Ln2))))
	k := uint64(math.Max(1, math.Round(float64(m)/float64(expected)*math.Ln2)))
	return &BloomFilter{m: m, k: k, bits: make([]byte, (m+7)/8)}
}

func bloomHashes(item string) (uint64, uint64) {
	h1 := fnv.New64a()
	h1.Write([]byte(item))
	h2 := fnv.New64()
	h2.Write([]byte(item))
	return h1.Sum64(), h2.Sum64() | 1
}

func (bf *BloomFilter) Add(item string) {
	h1, h2 := bloomHashes(item)
	for i := uint64(0); i < bf.k; i++ {
		pos := (h1 + i*h2) % bf.m
		bf.bits[pos>>3] |= 1 << (pos & 7)
	}
}

func (bf *BloomFilter) MightContain(item string) bool {
	h1, h2 := bloomHashes(item)
	for i := uint64(0); i < bf.k; i++ {
		pos := (h1 + i*h2) % bf.m
		if bf.bits[pos>>3]&(1<<(pos&7)) == 0 {
			return false
		}
	}
	return true
}
```

</details>


点一下上面的「运行代码」，可以看到存入 1000 个元素后，全部已存元素 100% 召回零漏报，同时对 1000 个未存入元素做抽样测算，实测误判率稳稳贴近我们设定的目标值。

## 支持删除的常见变种与下一步学习路线

如果你的业务实在绕不开「需要删除元素」或者「数据量会无限增长」，工程界准备了三款高阶变种来接盘。

第一款是**计数布隆过滤器（Counting Bloom Filter）**，把每个 1 比特格子换成 4 比特的小计数器，插入时对应位置加 `1`，删除时减 `1`。缺点也很直白，内存立刻膨胀 4 倍，而且还要提防计数器溢出。

第二款是**布谷鸟过滤器（Cuckoo Filter）**，借鉴布谷鸟哈希的思想在槽位里存短指纹，不仅原生支持精准删除，在极低误判率（如低于 3%）下空间利用率甚至比布隆过滤器更高。

第三款是**可扩展布隆过滤器（Scalable Bloom Filter）**，像 Redis Stack 的 `RedisBloom` 模块一样，当第一层位数组装满到预设容量时，自动追加一块更大、误判率更严的新位数组串起来查询，彻底解决固定容量不够用的烦恼。

把布隆过滤器拿下之后，你对哈希表和位运算的结合已经有很深的体感了。

下一步建议先补强 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 吃透掩码读写，再接着进入大厂面试含金量最高的手撕设计双雄，也就是 [LRU 缓存](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [LFU 缓存](https://algo.codefather.cn/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，顺手在刷题区把 [两数之和](https://algo.codefather.cn/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [寻找重复数](https://algo.codefather.cn/problems/287-find-the-duplicate-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的空间优化思路再串一遍。

## 配套 LeetCode 真题

- [#705 设计哈希集合](https://leetcode.cn/problems/design-hashset/) (Easy)
- [#217 存在重复元素](https://leetcode.cn/problems/contains-duplicate/) (Easy)
- [#287 寻找重复数](https://leetcode.cn/problems/find-the-duplicate-number/) (Medium)
- [#128 最长连续序列](https://leetcode.cn/problems/longest-consecutive-sequence/) (Medium)

## 常见问题 (FAQ)

**Q: 布隆过滤器防缓存穿透时，数据库里新增或删除了商品怎么同步更新？**

新增商品时直接往布隆过滤器异步追加对应 ID（例如通过监听 Binlog 或消息队列）；如果业务有硬删除需求，要么允许已删 ID 偶尔穿过过滤器并靠 Redis 短期空值兜底，要么定期在后台离线重建一份全新位数组原子替换，或者改用支持删除的布谷鸟过滤器。

**Q: 布隆过滤器里的哈希函数数量 k 是越多越好吗？**

不是！k 太少时每个元素留下的指纹特征太弱，容易撞车；可一旦 k 过多，每插入一个元素就要把大批比特位踩成 1，位数组会迅速变得密密麻麻，误判率反而回升，还会拖慢查询 CPU。最优值在 k = (m / n) × ln 2 附近，此时位数组大约一半是 1、一半是 0。

**Q: 布隆过滤器和普通位图（BitMap / BitSet）到底有什么区别？**

普通位图把每个整数 ID 直接一一映射到对应比特位，优点是 100% 精准零误判且支持删除，但只适合连续紧凑的非负整数（遇到字符串 URL 或稀疏 64 位雪花 ID 就会爆内存）。布隆过滤器通过 k 个哈希函数把任意字符串或超大稀疏键压缩进紧凑位数组，换取极低内存，代价是接受极小误判率。

**Q: 工业界在 Redis 里一般怎么落地布隆过滤器，需要自己手写吗？**

线上一般直接使用成熟方案，Redis 官方提供了 RedisBloom 模块（BF.RESERVE / BF.ADD / BF.EXISTS 命令），单机 Java 服务也可以直接用 Google Guava 的 BloomFilter 或 Redisson 的 RBloomFilter，无需自己手写底层哈希和位操作，但理解原理才能正确配置预期容量和误判率。

**Q: 布谷鸟过滤器（Cuckoo Filter）相比布隆过滤器有哪些优势？**

布谷鸟过滤器把元素的短指纹存进两个候选桶里，天然支持安全删除、查询只需要探测固定的 2 个桶（缓存局部性更好），且在误判率要求低于 3% 时往往比布隆过滤器更省空间；缺点是插入负载极高时可能触发踢出链失败，需要提前留出合理余量。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
