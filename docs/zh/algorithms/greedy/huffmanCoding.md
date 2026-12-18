# 哈夫曼编码 (Huffman Coding)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

哈夫曼编码是一种依据字符出现频次动态分配变长二进制码的无损数据压缩算法，核心思路是给高频字符配极短编码、给生僻字符配较长编码，让整段文本的总比特数降到理论前缀码的最小值。它借助小根堆不断取出当前权值最小的两个节点合并成新父节点，自底向上构造出一棵带权路径长度（WPL）最小的二叉树，建树复杂度为 O(k log k)。

从你日常解压的 ZIP 和 GZIP 文件、PNG 与 JPEG 图片、MP3 音频，到 HTTP/2 的 HPACK 协议头压缩，底层都离不开哈夫曼编码的身影。

刚开始学树形贪心的同学，记住「所有字符都住叶子节点，保证绝不撞前缀」和「每次把最冷门的两个节点塞到最底层合并」这两条直觉，就能彻底看穿哈夫曼编码为什么既省空间又绝不会解码歧义。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n log n)` | `O(n)` | `O(n log n)` |

![哈夫曼编码 Whiteboard Diagram](../../../../assets/whiteboard/huffmanCoding-zh.jpg)

## 别给生僻字和常用字分一样宽的地盘

鱼皮给编程导航做了一套前端埋点日志上报系统，仔细一分析发现上报的报文特别偏科。拿一段 100 个字符的样本举例，字母 `'a'` 足足出现了 45 次，`'d'` 出现 16 次，`'b'` 出现 13 次，`'c'` 出现 12 次，`'e'` 出现 9 次，冷门的 `'f'` 只有可怜的 5 次。

如果按常规固定长度编码，6 种字母至少要 3 个比特才能区分开，传完这 100 个字符得花 $100 \times 3 = 300$ 比特；要是直接传标准 ASCII 字节，更是高达 800 比特。

鱼皮看着账单直皱眉，既然 `'a'` 占了快一半篇幅，为什么还要和只露面 5 次的 `'f'` 一样各占 3 比特呢？就像老式电报的摩斯电码把高频字母 `E` 编成短短一个点，把生僻字母 `Q` 编成长长四划一样，只要**让高频字符用超短编码、低频字符用长编码**，文件体积立刻就能狠狠瘦身。

这套由大卫·哈夫曼在 1952 年还是研究生时为了免考期末考试想出来的神来之笔，就是鼎鼎大名的**哈夫曼编码（Huffman Coding）**。

## 前缀码规则与为什么不会解码打架

动手缩短编码前，咱们先避开一个致命陷阱。假设你拍脑袋把 `'a'` 编成 `0`、`'b'` 编成 `1`、`'c'` 编成 `01`，结果收到一串比特流 `01` 时，解压器当场就傻眼了，这到底是 `"ab"` 还是 `"c"` 呢？

![非前缀码比特流歧义对比全叶子哈夫曼树零歧义解码](../../../../assets/whiteboard/huffmanCoding-prefix-free-zh.jpg)

为了彻底消除歧义且不在字符之间浪费分隔符，变长编码必须严守一条铁律，也就是**前缀性质（Prefix-Free Property）**，任何字符的二进制编码绝对不能是另一个字符编码的开头前缀。

怎么天然满足这条铁律？把编码画成一棵二叉树！规定从根节点往左拐记作 `0`、往右拐记作 `1`，**并且强行规定所有真实字符都只能住在最底下的叶子节点里，中间的内部节点一个字符都不存**。

既然叶子节点底下再也没有分支，任何一条「从根走到某个叶子」的路径就绝不可能成为另一条根到叶路径的前缀。解码器读到一长串密密麻麻的 `010011...` 时，只要从根节点出发逢 `0` 走左、逢 `1` 走右，一撞见叶子就吐出字符并瞬间弹回树根继续读下一位，严丝合缝零歧义。

## 自底向上合并为什么能拿到最小比特数

一棵编码树压缩整段文本需要消耗的总比特数，等于每个字符的「出现频次 $\times$ 编码长度（叶子深度）」之和，这在数据结构里叫做树的**带权路径长度（WPL）**。

$$\text{WPL} = \sum_{i=1}^{k} \text{freq}_i \times \text{depth}_i$$

想把 WPL 压到全局最低，贪心的直觉极其纯粹，**把频次最低的两个字符 `x` 和 `y` 拎出来，配成一对放在树的最底层当亲兄弟！**

用交换论证一下就能证得明明白白。假设某棵最优压缩树的最底层住着高频字符 `a`，而频次更低的 `f` 却住在较浅的上层，咱们把 `a` 和 `f` 的位置对调一下。高频的 `a` 深度变浅省下大把比特，低频的 `f` 深度变深只多花一点比特，算总账 WPL 必然变小或打平。

既然频次最低的 `x` 和 `y` 铁定应该抱团住最底层，咱们直接把它们合并成一棵小子树，父节点权值等于 `freq(x) + freq(y)`，再把这个新父节点当成一颗普通节点塞回 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（小根堆）里。每合并一次，森林里的树就少 1 棵，重复 $k - 1$ 轮之后，森林就会汇聚成唯一一棵最优哈夫曼树。

**每次把两个最冷门的节点抱团沉底，等价于把所有高位短码名额精准留给最热的高频字符。**

## 一步步手算 100 字符日志的压缩账本

咱们拿开头那组经典的 6 字符样本 `{a:45, b:13, c:12, d:16, e:9, f:5}` 亲手走完 5 轮小根堆合并。

![小根堆每轮弹出两个最小权值节点自底向上合并成哈夫曼树](../../../../assets/whiteboard/huffmanCoding-heap-merge-zh.jpg)

| 合并轮次 | 弹出最小两项 | 合并后的新父节点 | 小根堆剩余权值（由小到大） |
| --- | --- | --- | --- |
| 初始建堆 | 无 | 无 | `f(5), e(9), c(12), b(13), d(16), a(45)` |
| 第 1 轮 | `f(5)` 与 `e(9)` | `N1(14)` | `c(12), b(13), N1(14), d(16), a(45)` |
| 第 2 轮 | `c(12)` 与 `b(13)` | `N2(25)` | `N1(14), d(16), N2(25), a(45)` |
| 第 3 轮 | `N1(14)` 与 `d(16)` | `N3(30)` | `N2(25), N3(30), a(45)` |
| 第 4 轮 | `N2(25)` 与 `N3(30)` | `N4(55)` | `a(45), N4(55)` |
| 第 5 轮 | `a(45)` 与 `N4(55)` | `Root(100)` | `Root(100)`（建树完成） |

按左 `0` 右 `1` 从根往下读出每个叶子的编码，`a` 独享超短 1 比特 `0`，`c = 100`、`b = 101`、`d = 111` 各占 3 比特，冷门的 `f = 1100` 和 `e = 1101` 各占 4 比特。

算一笔总账，$45 \times 1 + 13 \times 3 + 12 \times 3 + 16 \times 3 + 9 \times 4 + 5 \times 4 = 224$ 比特！对比 3 比特定长编码（300 比特）立省 **25.3%**，对比 8 比特 ASCII（800 比特）更是狂省 **72%**。

下表汇总了哈夫曼编码各个阶段的时间与空间开销（记文本总长度为 $N$，不同字符种类数为 $k$）。

| 阶段操作 | 核心数据结构 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| 统计字符频次 | 哈希表或定长 256 计数数组 | $O(N)$ | $O(k)$ |
| 小根堆建哈夫曼树 | 最小 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(k \log k)$ | $O(k)$ |
| 已排序频次建树优化 | 双普通队列（原队列加合并队列） | $O(k)$ | $O(k)$ |
| 编码压缩与逐位解码 | 编码哈希表与哈夫曼树指针 | $O(N)$（严格为 $O(\text{WPL})$） | $O(k)$ |

## 真实工程里哈夫曼编码都在压缩什么

打开你电脑上任意一个主流文件格式，底层十有八九藏着哈夫曼编码。

第一个无处不在的场景是 **ZIP、GZIP 与 PNG 图片背后的 DEFLATE 引擎**。DEFLATE 先用 LZ77 滑动窗口把重复出现的词组替换成「距离和长度」引用，再把剩下的字面量与长度码全部丢进哈夫曼编码挤干熵冗余，成就了互联网最普及的通用无损压缩标准。

第二个高频网络场景是 **HTTP/2 的 HPACK 协议头压缩**。每次打开网页浏览器都要传输大批重复的 `User-Agent`、`Accept-Encoding` 和 URL 路径，HTTP/2 协议规范里直接内置了一张针对英文网页头统计好的全局静态哈夫曼表，省去了每次传输整棵编码树的开销，直接帮移动网络省下可观的首屏流量。

第三个多媒体场景是 **JPEG 图像与 MP3 音频编码的末级熵编码**。图片经过离散余弦变换（DCT）和量化之后会产生大量连片 `0` 和高频小系数，JPEG 标准正是靠范式哈夫曼编码把这些频偏极大的系数组合成极紧凑的比特流落盘。

第四个底层存储场景是**搜索引擎倒排索引与数据库列式存储压缩**。当日志字段或枚举列取值高度集中时，对编码后的符号标识应用哈夫曼变长编码能大幅压低磁盘体积和内存缓存占用。

## 哈夫曼树、字典树和算术编码怎么分清

很多同学刚看见「按 0/1 沿树往下走」就会联想到 [字典树（Trie）](https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，其实它俩的构造逻辑完全相反。字典树是按固定字符串前缀自顶向下插出来的，内部节点也能标记单词结尾；而哈夫曼树是按字符频次自底向上贪心合并出来的，字符**严格只住在叶子节点**里。

另一个常被面试官问到的工程进阶话题是，既然哈夫曼这么经典，为什么 Facebook 的 Zstd 和苹果的 LZFSE 会升级成 **ANS（非对称数字系统）或算术编码**？

原因藏在整数比特的限制里。在哈夫曼编码里，哪怕字符 `'a'` 出现概率高达 99%，它最短也得占满整整 **1 个比特**，无法进一步压缩成 0.08 比特；而算术编码和 tANS 允许把多个符号联合编码到分数比特精度，在极度偏斜的数据分布下更逼近香农信息熵极限。不过哈夫曼胜在解码极简单、零专利风险、硬件友好，依然稳坐压缩界常青树位置。

## 动手实现建树算 WPL 与完整编解码器

下面两份代码工坊带你从核心贪心建树一路升级到真正能压能解的端到端编解码工具。两份代码都自带极简干净的手写小根堆实现，六大语言全覆盖。

### 1、先写小根堆建树与 WPL 计算

写哈夫曼建树时千万注意一个高频单字符坑，如果输入文本全是由同一种字符组成（例如 `"aaaaa"`），小根堆里一开始只有 1 个叶子节点，根本不会进入 `while (heap.size > 1)` 循环。此时如果不做特判，该字符的路径会变成空字符串 `""` 导致编码消失，正确做法是单字符时显式分配编码 `"0"`。

#### 💻 小根堆构建哈夫曼树与计算 WPL（O(k log k)）

<details open>
<summary><b>Python</b></summary>

```python
import heapq
from typing import Dict, Optional, Tuple

class HuffNode:
    def __init__(self, freq: int, ch: Optional[str] = None, left=None, right=None):
        self.freq = freq
        self.ch = ch
        self.left = left
        self.right = right

def build_huffman(freq_map: Dict[str, int]) -> Tuple[Optional[HuffNode], Dict[str, str], int]:
    # 用递增序号 tie 避免频次相等时比较 HuffNode 对象
    heap = []
    tie = 0
    for ch, freq in freq_map.items():
        if freq > 0:
            heapq.heappush(heap, (freq, tie, HuffNode(freq, ch)))
            tie += 1
    if not heap:
        return None, {}, 0
    if len(heap) == 1:
        only = heap[0][2]
        return only, {only.ch: "0"}, only.freq

    wpl = 0
    while len(heap) > 1:
        f1, _, left = heapq.heappop(heap)
        f2, _, right = heapq.heappop(heap)
        merged = f1 + f2
        wpl += merged
        heapq.heappush(heap, (merged, tie, HuffNode(merged, None, left, right)))
        tie += 1

    root = heap[0][2]
    codes: Dict[str, str] = {}
    def dfs(node: Optional[HuffNode], path: str) -> None:
        if node is None:
            return
        if node.ch is not None:
            codes[node.ch] = path
            return
        dfs(node.left, path + "0")
        dfs(node.right, path + "1")
    dfs(root, "")
    return root, codes, wpl

if __name__ == "__main__":
    _, codes, wpl = build_huffman({"a": 45, "b": 13, "c": 12, "d": 16, "e": 9, "f": 5})
    assert wpl == 224 and len(codes["a"]) == 1
    print("✅ Python 哈夫曼建树自测通过, WPL =", wpl)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 极简小根堆（按节点 freq 升序）
class MinHeap {
  constructor() { this.data = []; }
  get size() { return this.data.length; }
  push(node) {
    this.data.push(node);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[p].freq <= this.data[i].freq) break;
      [this.data[p], this.data[i]] = [this.data[i], this.data[p]];
      i = p;
    }
  }
  pop() {
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = last;
      let i = 0;
      const n = this.data.length;
      while (true) {
        let smallest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.data[l].freq < this.data[smallest].freq) smallest = l;
        if (r < n && this.data[r].freq < this.data[smallest].freq) smallest = r;
        if (smallest === i) break;
        [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
        i = smallest;
      }
    }
    return top;
  }
}

// 传入字符频次对象，返回 { root, codes, wpl }
function buildHuffman(freqMap) {
  const heap = new MinHeap();
  for (const [ch, freq] of Object.entries(freqMap)) {
    if (freq > 0) heap.push({ ch, freq, left: null, right: null });
  }
  if (heap.size === 0) return { root: null, codes: {}, wpl: 0 };

  let wpl = 0;
  // 单字符特判：无需合并，显式分配 1 比特编码 "0"
  if (heap.size === 1) {
    const only = heap.pop();
    return { root: only, codes: { [only.ch]: "0" }, wpl: only.freq };
  }

  while (heap.size > 1) {
    const a = heap.pop();
    const b = heap.pop();
    const mergedFreq = a.freq + b.freq;
    wpl += mergedFreq; // 所有内部合并节点权值之和严格等于 WPL
    heap.push({ ch: null, freq: mergedFreq, left: a, right: b });
  }

  const root = heap.pop();
  const codes = {};
  const dfs = (node, path) => {
    if (!node) return;
    if (node.ch !== null) {
      codes[node.ch] = path;
      return;
    }
    dfs(node.left, path + "0");
    dfs(node.right, path + "1");
  };
  dfs(root, "");
  return { root, codes, wpl };
}

// 自测验证：经典 6 字符日志样本
const sample = { a: 45, b: 13, c: 12, d: 16, e: 9, f: 5 };
const { codes, wpl } = buildHuffman(sample);
console.assert(wpl === 224, "经典样本最优 WPL 必须严格等于 224");
console.assert(codes.a.length === 1, "最高频字符 a 编码长度应为 1");

// 校验前缀无冲突性质
const allCodes = Object.values(codes);
for (let i = 0; i < allCodes.length; i++) {
  for (let j = 0; j < allCodes.length; j++) {
    if (i !== j) console.assert(!allCodes[j].startsWith(allCodes[i]), "存在前缀冲突");
  }
}

// 单字符边界校验
const single = buildHuffman({ z: 6 });
console.assert(single.codes.z === "0" && single.wpl === 6, "单字符特判失败");

console.log("✅ 哈夫曼建树与前缀码校验全部通过！WPL =", wpl, "编码表:", JSON.stringify(codes));
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface HuffNode {
  ch: string | null;
  freq: number;
  left: HuffNode | null;
  right: HuffNode | null;
}

class MinHeap {
  private data: HuffNode[] = [];
  get size(): number { return this.data.length; }
  push(node: HuffNode): void {
    this.data.push(node);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[p].freq <= this.data[i].freq) break;
      [this.data[p], this.data[i]] = [this.data[i], this.data[p]];
      i = p;
    }
  }
  pop(): HuffNode {
    const top = this.data[0];
    const last = this.data.pop()!;
    if (this.data.length > 0) {
      this.data[0] = last;
      let i = 0;
      const n = this.data.length;
      while (true) {
        let s = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.data[l].freq < this.data[s].freq) s = l;
        if (r < n && this.data[r].freq < this.data[s].freq) s = r;
        if (s === i) break;
        [this.data[i], this.data[s]] = [this.data[s], this.data[i]];
        i = s;
      }
    }
    return top;
  }
}

export function buildHuffman(freqMap: Record<string, number>): {
  root: HuffNode | null;
  codes: Record<string, string>;
  wpl: number;
} {
  const heap = new MinHeap();
  for (const [ch, freq] of Object.entries(freqMap)) {
    if (freq > 0) heap.push({ ch, freq, left: null, right: null });
  }
  if (heap.size === 0) return { root: null, codes: {}, wpl: 0 };
  if (heap.size === 1) {
    const only = heap.pop();
    return { root: only, codes: { [only.ch!]: "0" }, wpl: only.freq };
  }
  let wpl = 0;
  while (heap.size > 1) {
    const a = heap.pop();
    const b = heap.pop();
    wpl += a.freq + b.freq;
    heap.push({ ch: null, freq: a.freq + b.freq, left: a, right: b });
  }
  const root = heap.pop();
  const codes: Record<string, string> = {};
  const dfs = (node: HuffNode | null, path: string): void => {
    if (!node) return;
    if (node.ch !== null) {
      codes[node.ch] = path;
      return;
    }
    dfs(node.left, path + "0");
    dfs(node.right, path + "1");
  };
  dfs(root, "");
  return { root, codes, wpl };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class HuffmanBuilder {
    static class Node {
        Character ch;
        int freq;
        Node left, right;
        Node(Character ch, int freq, Node l, Node r) {
            this.ch = ch; this.freq = freq; this.left = l; this.right = r;
        }
    }

    public static Map<Character, String> buildCodes(Map<Character, Integer> freqMap) {
        PriorityQueue<Node> pq = new PriorityQueue<>(Comparator.comparingInt(n -> n.freq));
        for (Map.Entry<Character, Integer> e : freqMap.entrySet()) {
            if (e.getValue() > 0) pq.offer(new Node(e.getKey(), e.getValue(), null, null));
        }
        Map<Character, String> codes = new HashMap<>();
        if (pq.isEmpty()) return codes;
        if (pq.size() == 1) {
            codes.put(pq.poll().ch, "0");
            return codes;
        }
        while (pq.size() > 1) {
            Node a = pq.poll();
            Node b = pq.poll();
            pq.offer(new Node(null, a.freq + b.freq, a, b));
        }
        dfs(pq.poll(), "", codes);
        return codes;
    }

    private static void dfs(Node node, String path, Map<Character, String> codes) {
        if (node == null) return;
        if (node.ch != null) {
            codes.put(node.ch, path);
            return;
        }
        dfs(node.left, path + "0", codes);
        dfs(node.right, path + "1", codes);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <memory>
#include <queue>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

struct HuffNode {
    char ch;
    int freq;
    shared_ptr<HuffNode> left, right;
    bool isLeaf() const { return !left && !right; }
};

unordered_map<char, string> buildHuffmanCodes(const unordered_map<char, int>& freqMap) {
    auto cmp = [](const shared_ptr<HuffNode>& a, const shared_ptr<HuffNode>& b) {
        return a->freq > b->freq;
    };
    priority_queue<shared_ptr<HuffNode>, vector<shared_ptr<HuffNode>>, decltype(cmp)> pq(cmp);
    for (const auto& [ch, f] : freqMap) {
        if (f > 0) pq.push(make_shared<HuffNode>(HuffNode{ch, f, nullptr, nullptr}));
    }
    unordered_map<char, string> codes;
    if (pq.empty()) return codes;
    if (pq.size() == 1) {
        codes[pq.top()->ch] = "0";
        return codes;
    }
    while (pq.size() > 1) {
        auto a = pq.top(); pq.pop();
        auto b = pq.top(); pq.pop();
        pq.push(make_shared<HuffNode>(HuffNode{'\0', a->freq + b->freq, a, b}));
    }
    auto dfs = [&](auto&& self, const shared_ptr<HuffNode>& node, const string& path) -> void {
        if (!node) return;
        if (node->isLeaf()) { codes[node->ch] = path; return; }
        self(self, node->left, path + "0");
        self(self, node->right, path + "1");
    };
    dfs(dfs, pq.top(), "");
    return codes;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

import "container/heap"

type HuffNode struct {
	Ch    rune
	Freq  int
	Left  *HuffNode
	Right *HuffNode
}

type nodeHeap []*HuffNode

func (h nodeHeap) Len() int           { return len(h) }
func (h nodeHeap) Less(i, j int) bool { return h[i].Freq < h[j].Freq }
func (h nodeHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *nodeHeap) Push(x any)        { *h = append(*h, x.(*HuffNode)) }
func (h *nodeHeap) Pop() any {
	old := *h
	n := len(old)
	item := old[n-1]
	*h = old[:n-1]
	return item
}

func BuildHuffman(freqMap map[rune]int) (*HuffNode, map[rune]string, int) {
	h := &nodeHeap{}
	heap.Init(h)
	for ch, f := range freqMap {
		if f > 0 {
			heap.Push(h, &HuffNode{Ch: ch, Freq: f})
		}
	}
	codes := make(map[rune]string)
	if h.Len() == 0 {
		return nil, codes, 0
	}
	if h.Len() == 1 {
		only := heap.Pop(h).(*HuffNode)
		codes[only.Ch] = "0"
		return only, codes, only.Freq
	}
	wpl := 0
	for h.Len() > 1 {
		a := heap.Pop(h).(*HuffNode)
		b := heap.Pop(h).(*HuffNode)
		wpl += a.Freq + b.Freq
		heap.Push(h, &HuffNode{Freq: a.Freq + b.Freq, Left: a, Right: b})
	}
	root := heap.Pop(h).(*HuffNode)
	var dfs func(*HuffNode, string)
	dfs = func(node *HuffNode, path string) {
		if node == nil {
			return
		}
		if node.Left == nil && node.Right == nil {
			codes[node.Ch] = path
			return
		}
		dfs(node.Left, path+"0")
		dfs(node.Right, path+"1")
	}
	dfs(root, "")
	return root, codes, wpl
}
```

</details>


### 2、再升级成端到端无损压缩与解压编解码器

有了编码表之后，咱们再把完整链路接上。编码器扫描原文把每个字符拼接成紧凑的 `01` 比特流并算出压缩率；解码器拿着哈夫曼树根节点顺着比特流逢 `0` 走左、逢 `1` 走右，每落到一个叶子就输出字符并瞬间回到树根，完整无损还原原文。

#### 💻 端到端无损压缩与逐位解码器

<details open>
<summary><b>Python</b></summary>

```python
import heapq
from collections import Counter
from typing import Dict, Optional, Tuple

class Node:
    def __init__(self, freq: int, ch: Optional[str] = None, left=None, right=None):
        self.freq, self.ch, self.left, self.right = freq, ch, left, right

def huffman_encode(text: str) -> Tuple[str, Optional[Node], Dict[str, str]]:
    if not text:
        return "", None, {}
    heap = []
    for idx, (ch, cnt) in enumerate(Counter(text).items()):
        heapq.heappush(heap, (cnt, idx, Node(cnt, ch)))
    tie = len(heap)
    if len(heap) == 1:
        only = heap[0][2]
        return "0" * only.freq, only, {only.ch: "0"}
    while len(heap) > 1:
        f1, _, a = heapq.heappop(heap)
        f2, _, b = heapq.heappop(heap)
        heapq.heappush(heap, (f1 + f2, tie, Node(f1 + f2, None, a, b)))
        tie += 1
    root = heap[0][2]
    codes: Dict[str, str] = {}
    def dfs(n: Optional[Node], path: str) -> None:
        if not n:
            return
        if n.ch is not None:
            codes[n.ch] = path
            return
        dfs(n.left, path + "0")
        dfs(n.right, path + "1")
    dfs(root, "")
    return "".join(codes[ch] for ch in text), root, codes

def huffman_decode(bits: str, root: Optional[Node]) -> str:
    if not bits or not root:
        return ""
    if root.ch is not None:
        return root.ch * len(bits)
    out = []
    cur = root
    for bit in bits:
        cur = cur.left if bit == "0" else cur.right
        if cur.ch is not None:
            out.append(cur.ch)
            cur = root
    return "".join(out)

if __name__ == "__main__":
    sample = "a" * 45 + "b" * 13 + "c" * 12 + "d" * 16 + "e" * 9 + "f" * 5
    bits, root, _ = huffman_encode(sample)
    assert len(bits) == 224 and huffman_decode(bits, root) == sample
    print("✅ Python 哈夫曼无损编解码自测通过")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 端到端哈夫曼无损编解码器
class HuffmanCodec {
  _pushHeap(h, node) {
    h.push(node);
    let i = h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (h[p].freq <= h[i].freq) break;
      [h[p], h[i]] = [h[i], h[p]];
      i = p;
    }
  }
  _popHeap(h) {
    const top = h[0];
    const last = h.pop();
    if (h.length > 0) {
      h[0] = last;
      let i = 0;
      while (true) {
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < h.length && h[l].freq < h[s].freq) s = l;
        if (r < h.length && h[r].freq < h[s].freq) s = r;
        if (s === i) break;
        [h[i], h[s]] = [h[s], h[i]];
        i = s;
      }
    }
    return top;
  }

  encode(text) {
    if (!text) return { bits: "", root: null, codes: {} };
    const freq = new Map();
    for (const ch of text) freq.set(ch, (freq.get(ch) || 0) + 1);

    const heap = [];
    for (const [ch, count] of freq.entries()) {
      this._pushHeap(heap, { ch, freq: count, left: null, right: null });
    }
    if (heap.length === 1) {
      const only = heap[0];
      return { bits: "0".repeat(only.freq), root: only, codes: { [only.ch]: "0" } };
    }
    while (heap.length > 1) {
      const a = this._popHeap(heap);
      const b = this._popHeap(heap);
      this._pushHeap(heap, { ch: null, freq: a.freq + b.freq, left: a, right: b });
    }
    const root = heap[0];
    const codes = {};
    const dfs = (node, path) => {
      if (!node) return;
      if (node.ch !== null) { codes[node.ch] = path; return; }
      dfs(node.left, path + "0");
      dfs(node.right, path + "1");
    };
    dfs(root, "");

    let bits = "";
    for (const ch of text) bits += codes[ch];
    return { bits, root, codes };
  }

  decode(bits, root) {
    if (!bits || !root) return "";
    // 单字符树直接按比特长度还原
    if (root.ch !== null) return root.ch.repeat(bits.length);

    let out = "";
    let cur = root;
    for (const bit of bits) {
      cur = bit === "0" ? cur.left : cur.right;
      if (cur.ch !== null) {
        out += cur.ch;
        cur = root; // 撞到叶子立刻弹回树根
      }
    }
    return out;
  }
}

// 自测验证：涵盖英文日志、中文句子与单字符极端样本
const codec = new HuffmanCodec();
const logText = "a".repeat(45) + "b".repeat(13) + "c".repeat(12) + "d".repeat(16) + "e".repeat(9) + "f".repeat(5);
const c1 = codec.encode(logText);
console.assert(c1.bits.length === 224, "100 字符日志应压缩至严格 224 比特");
console.assert(codec.decode(c1.bits, c1.root) === logText, "英文日志解码未能无损还原");

const zhText = "算法导航算法学习贪心算法哈夫曼编码压缩算法";
const c2 = codec.encode(zhText);
console.assert(codec.decode(c2.bits, c2.root) === zhText, "中文文本解码未能无损还原");

const c3 = codec.encode("aaaaaa");
console.assert(c3.bits === "000000" && codec.decode(c3.bits, c3.root) === "aaaaaa", "单字符编解码失败");

const savingPct = ((1 - c1.bits.length / (logText.length * 8)) * 100).toFixed(1);
console.log("✅ 哈夫曼无损编解码自测通过！较 8-bit ASCII 节省体积:", savingPct + "%");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface Node {
  ch: string | null;
  freq: number;
  left: Node | null;
  right: Node | null;
}

export class HuffmanCodec {
  private push(h: Node[], node: Node): void {
    h.push(node);
    let i = h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (h[p].freq <= h[i].freq) break;
      [h[p], h[i]] = [h[i], h[p]];
      i = p;
    }
  }
  private pop(h: Node[]): Node {
    const top = h[0];
    const last = h.pop()!;
    if (h.length > 0) {
      h[0] = last;
      let i = 0;
      while (true) {
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < h.length && h[l].freq < h[s].freq) s = l;
        if (r < h.length && h[r].freq < h[s].freq) s = r;
        if (s === i) break;
        [h[i], h[s]] = [h[s], h[i]];
        i = s;
      }
    }
    return top;
  }

  encode(text: string): { bits: string; root: Node | null; codes: Record<string, string> } {
    if (!text) return { bits: "", root: null, codes: {} };
    const freq = new Map<string, number>();
    for (const ch of text) freq.set(ch, (freq.get(ch) ?? 0) + 1);
    const heap: Node[] = [];
    for (const [ch, count] of freq) this.push(heap, { ch, freq: count, left: null, right: null });
    if (heap.length === 1) {
      return { bits: "0".repeat(heap[0].freq), root: heap[0], codes: { [heap[0].ch!]: "0" } };
    }
    while (heap.length > 1) {
      const a = this.pop(heap), b = this.pop(heap);
      this.push(heap, { ch: null, freq: a.freq + b.freq, left: a, right: b });
    }
    const root = heap[0];
    const codes: Record<string, string> = {};
    const dfs = (n: Node | null, p: string): void => {
      if (!n) return;
      if (n.ch !== null) { codes[n.ch] = p; return; }
      dfs(n.left, p + "0");
      dfs(n.right, p + "1");
    };
    dfs(root, "");
    let bits = "";
    for (const ch of text) bits += codes[ch];
    return { bits, root, codes };
  }

  decode(bits: string, root: Node | null): string {
    if (!bits || !root) return "";
    if (root.ch !== null) return root.ch.repeat(bits.length);
    let out = "";
    let cur: Node = root;
    for (const bit of bits) {
      cur = bit === "0" ? cur.left! : cur.right!;
      if (cur.ch !== null) {
        out += cur.ch;
        cur = root;
      }
    }
    return out;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class HuffmanCodec {
    public static class Node {
        Character ch;
        int freq;
        Node left, right;
        Node(Character ch, int freq, Node l, Node r) {
            this.ch = ch; this.freq = freq; this.left = l; this.right = r;
        }
    }

    public static Node buildTree(String text) {
        Map<Character, Integer> freq = new HashMap<>();
        for (char c : text.toCharArray()) freq.merge(c, 1, Integer::sum);
        PriorityQueue<Node> pq = new PriorityQueue<>(Comparator.comparingInt(n -> n.freq));
        for (var e : freq.entrySet()) pq.offer(new Node(e.getKey(), e.getValue(), null, null));
        if (pq.isEmpty()) return null;
        while (pq.size() > 1) {
            Node a = pq.poll(), b = pq.poll();
            pq.offer(new Node(null, a.freq + b.freq, a, b));
        }
        return pq.poll();
    }

    public static String encode(String text, Node root) {
        if (text.isEmpty() || root == null) return "";
        Map<Character, String> codes = new HashMap<>();
        if (root.ch != null) {
            codes.put(root.ch, "0");
        } else {
            buildMap(root, "", codes);
        }
        StringBuilder sb = new StringBuilder();
        for (char c : text.toCharArray()) sb.append(codes.get(c));
        return sb.toString();
    }

    private static void buildMap(Node n, String path, Map<Character, String> codes) {
        if (n == null) return;
        if (n.ch != null) { codes.put(n.ch, path); return; }
        buildMap(n.left, path + "0", codes);
        buildMap(n.right, path + "1", codes);
    }

    public static String decode(String bits, Node root) {
        if (bits.isEmpty() || root == null) return "";
        if (root.ch != null) return String.valueOf(root.ch).repeat(bits.length());
        StringBuilder out = new StringBuilder();
        Node cur = root;
        for (int i = 0; i < bits.length(); i++) {
            cur = bits.charAt(i) == '0' ? cur.left : cur.right;
            if (cur.ch != null) {
                out.append(cur.ch);
                cur = root;
            }
        }
        return out.toString();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <memory>
#include <queue>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

struct CodecNode {
    char ch;
    int freq;
    shared_ptr<CodecNode> left, right;
    bool isLeaf() const { return !left && !right; }
};

shared_ptr<CodecNode> buildHuffmanTree(const string& text) {
    unordered_map<char, int> freq;
    for (char c : text) ++freq[c];
    auto cmp = [](const shared_ptr<CodecNode>& a, const shared_ptr<CodecNode>& b) {
        return a->freq > b->freq;
    };
    priority_queue<shared_ptr<CodecNode>, vector<shared_ptr<CodecNode>>, decltype(cmp)> pq(cmp);
    for (const auto& [ch, cnt] : freq) {
        pq.push(make_shared<CodecNode>(CodecNode{ch, cnt, nullptr, nullptr}));
    }
    if (pq.empty()) return nullptr;
    while (pq.size() > 1) {
        auto a = pq.top(); pq.pop();
        auto b = pq.top(); pq.pop();
        pq.push(make_shared<CodecNode>(CodecNode{'\0', a->freq + b->freq, a, b}));
    }
    return pq.top();
}

string decodeHuffman(const string& bits, const shared_ptr<CodecNode>& root) {
    if (bits.empty() || !root) return "";
    if (root->isLeaf()) return string(bits.size(), root->ch);
    string out;
    auto cur = root;
    for (char bit : bits) {
        cur = (bit == '0') ? cur->left : cur->right;
        if (cur->isLeaf()) {
            out.push_back(cur->ch);
            cur = root;
        }
    }
    return out;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

import (
	"container/heap"
	"strings"
)

type CodecNode struct {
	Ch    rune
	Freq  int
	Left  *CodecNode
	Right *CodecNode
}

type codecHeap []*CodecNode

func (h codecHeap) Len() int           { return len(h) }
func (h codecHeap) Less(i, j int) bool { return h[i].Freq < h[j].Freq }
func (h codecHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *codecHeap) Push(x any)        { *h = append(*h, x.(*CodecNode)) }
func (h *codecHeap) Pop() any {
	old := *h
	item := old[len(old)-1]
	*h = old[:len(old)-1]
	return item
}

func EncodeText(text string) (string, *CodecNode) {
	if len(text) == 0 {
		return "", nil
	}
	freq := make(map[rune]int)
	for _, r := range text {
		freq[r]++
	}
	h := &codecHeap{}
	heap.Init(h)
	for ch, cnt := range freq {
		heap.Push(h, &CodecNode{Ch: ch, Freq: cnt})
	}
	if h.Len() == 1 {
		only := heap.Pop(h).(*CodecNode)
		return strings.Repeat("0", only.Freq), only
	}
	for h.Len() > 1 {
		a := heap.Pop(h).(*CodecNode)
		b := heap.Pop(h).(*CodecNode)
		heap.Push(h, &CodecNode{Freq: a.Freq + b.Freq, Left: a, Right: b})
	}
	root := heap.Pop(h).(*CodecNode)
	codes := make(map[rune]string)
	var dfs func(*CodecNode, string)
	dfs = func(n *CodecNode, p string) {
		if n == nil {
			return
		}
		if n.Left == nil && n.Right == nil {
			codes[n.Ch] = p
			return
		}
		dfs(n.Left, p+"0")
		dfs(n.Right, p+"1")
	}
	dfs(root, "")
	var sb strings.Builder
	for _, r := range text {
		sb.WriteString(codes[r])
	}
	return sb.String(), root
}

func DecodeText(bits string, root *CodecNode) string {
	if len(bits) == 0 || root == nil {
		return ""
	}
	if root.Left == nil && root.Right == nil {
		return strings.Repeat(string(root.Ch), len(bits))
	}
	var sb strings.Builder
	cur := root
	for i := 0; i < len(bits); i++ {
		if bits[i] == '0' {
			cur = cur.Left
		} else {
			cur = cur.Right
		}
		if cur.Left == nil && cur.Right == nil {
			sb.WriteRune(cur.Ch)
			cur = root
		}
	}
	return sb.String()
}
```

</details>


点击「运行代码」就能亲眼见证那段 100 字符日志被精准压到 224 比特，还能校验中文和单字符极端样本都能 100% 无损还原。

## 常见衍生变种与下一步学习路线

把经典静态哈夫曼练顺之后，工程和竞赛里还会碰到三个超实用的变种。

第一种是**范式哈夫曼编码（Canonical Huffman）**。真实压缩文件里如果把整棵二叉树结构写进文件头太占地方，范式哈夫曼规定同一深度的编码按字符字典序依次递增分配，于是文件头只需要记录「每个字符的码长」，解压端就能 100% 唯一复原出完全一致的编码表，这也是 ZIP 和 PNG 真正落地的格式。

第二种是**面试高频变形题「连接棒材的最低费用（LC 1167）」与「合并果子」**。每次挑两根最短的木棒接在一起并把合并后的长度放回小根堆，总费用恰好就是哈夫曼树的带权路径长度 WPL！连树结构都不用建，几行小根堆累加就秒杀。

第三种是 **$k$ 叉哈夫曼树**。如果编码字母表有 $k$ 个符号（比如三进制或四进制编码），每次从小根堆弹出 $k$ 个最小节点合并；注意如果初始节点数不满足 $(n - 1) \bmod (k - 1) = 0$，需要先补足若干权值为 `0` 的虚拟空叶子，保证顶部根节点刚好凑满 $k$ 个分支不浪费短码位。

建议沿着这条路径继续往前巩固。

第一步复习支撑哈夫曼建树提速的核心底座 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，搞清楚建堆和上浮下沉的细节。第二步顺势进入下一节同样高度依赖堆与贪心结合的 [任务调度器](https://algo.codefather.cn/algorithms/greedy/taskScheduling?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。第三步刷两道站内高频堆实战真题巩固手感，先做 [前 K 个高频元素](https://algo.codefather.cn/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟频次统计配堆，再做 [数组中的第 K 个最大元素](https://algo.codefather.cn/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把堆与选择算法彻底串联起来。

## 配套 LeetCode 真题

- [#1167 连接棒材的最低费用](https://leetcode.cn/problems/minimum-cost-to-connect-sticks/) (Medium)
- [#692 前 K 个高频单词](https://leetcode.cn/problems/top-k-frequent-words/) (Medium)
- [#1199 建造街区的最短时间](https://leetcode.cn/problems/minimum-time-to-build-blocks/) (Hard)
- [#347 前 K 个高频元素](https://leetcode.cn/problems/top-k-frequent-elements/) (Medium)

## 常见问题 (FAQ)

**Q: 哈夫曼树的带权路径长度（WPL）和所有内部合并节点权值之和为什么一定相等？**

每当一个叶子节点向上参与一次合并，它的频次就会被累加进对应父节点的权值里一次。深度为 d 的叶子到根一共经过 d 个祖先内部节点，因此它的频次在内部节点权值总和里刚好被加了 d 次，与 freq × depth 完全恒等！这也是 LC 1167 连接棒材能直接累加堆弹出和的数学依据。

**Q: 哈夫曼编码解压时怎么知道原来的编码树长什么样？**

静态哈夫曼（如 HTTP/2 HPACK）靠收发双方提前约定同一张标准码表；动态哈夫曼（如 ZIP/GZIP）则把紧凑的码表元数据放进文件头。工业界采用「范式哈夫曼编码」，只需在文件头保存每个字符的编码长度，几十个字节就能唯一复原出整张编码表。

**Q: 为什么说如果字符频次已经排好序，哈夫曼树可以在 O(k) 线性时间内建完？**

维护两个普通先进先出队列，Q1 存已按升序排好的原始叶子，Q2 存按合并顺序放入的新父节点（由于每次取最小两项合并，新父节点权值天然单调递增）。每轮只需 O(1) 比较 Q1 队头和 Q2 队头就能选出最小值，全程无需堆调整，总耗时严格 O(k)。

**Q: 哈夫曼编码是无损压缩还是有损压缩，对已经加密或随机的数据有效吗？**

哈夫曼编码是 100% 精确还原的无损压缩。但它依赖字符出现概率的「不均匀性」，如果输入数据本身是均匀随机字节或高强度加密密文，每个字节出现频次几乎相同，哈夫曼树会退化成近乎等长的平衡二叉树，不仅压缩不了，算上文件头反而会略微变大。

**Q: 同一段文本跑哈夫曼编码，不同语言实现出来的编码串不一样正常吗？**

完全正常。只要存在频次相同的字符或子树，堆弹出顺序以及左右子树挂法不同都会产生等价但具体的 0/1 序列不同的编码表。但无论怎么分配，它们都严格满足前缀无冲突、100% 无损解码，且总比特长度（WPL）完全相等且达到理论最优。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
