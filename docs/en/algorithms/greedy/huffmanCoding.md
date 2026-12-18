# Huffman Coding (哈夫曼编码)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Huffman Coding is a lossless data compression algorithm that assigns shorter variable-length bitstrings to frequent symbols and longer codes to rare ones, achieving the minimum possible total bit length among all prefix-free codes. Using a min-heap, it repeatedly merges the two lowest-frequency nodes from the bottom up in O(k log k) time to minimize the tree's Weighted Path Length (WPL).

It sits inside everyday infrastructure including ZIP/GZIP (DEFLATE), PNG, JPEG, MP3, and HTTP/2 HPACK header compression.

Anchor on two core insights: placing every symbol strictly at a leaf guarantees unambiguous prefix-free decoding with zero delimiters, and merging the two rarest nodes first pushes low-frequency symbols deepest where long codes cost the least.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(n log n)` | `O(n)` | `O(n log n)` |

![Huffman Coding Whiteboard Diagram](../../../../assets/whiteboard/huffmanCoding-en.jpg)

## Stop Giving Rare Characters as Many Bits as Frequent Ones

Suppose a 100-character log snippet is heavily skewed: `'a'` appears 45 times, `'d'` 16 times, `'b'` 13 times, `'c'` 12 times, `'e'` 9 times, and `'f'` just 5 times. Fixed-width 3-bit encoding spends $100 \times 3 = 300$ bits (and standard 8-bit ASCII spends 800 bits) by giving rare `'f'` the exact same width as dominant `'a'`.

Just as Morse code gives common `E` a single dot and rare `Q` four symbols, **Huffman Coding** assigns the shortest binary codes to the most frequent symbols and longer codes to rare ones—achieving optimal lossless compression among all prefix-free codes.

## Prefix-Free Codes and Zero-Ambiguity Decoding

Assigning variable lengths naively breaks decoding immediately: if `'a' = 0`, `'b' = 1`, and `'c' = 01`, the bitstring `01` could mean either `"ab"` or `"c"`.

![Ambiguous non-prefix code collision vs. unambiguous leaf-only Huffman decoding](../../../../assets/whiteboard/huffmanCoding-prefix-free-en.jpg)

To decode without delimiter bits, codes must be **prefix-free**: no symbol's code may be a prefix of another symbol's code. Representing codes as a binary tree (left = `0`, right = `1`) and placing **every symbol strictly at a leaf** guarantees this automatically, because no leaf has descendants below it. Decoding simply walks from the root bit by bit, emits a character upon hitting any leaf, and snaps straight back to the root.

## Why Bottom-Up Min-Heap Merging Minimizes WPL

Total encoded bit length equals the tree's **Weighted Path Length (WPL)**:

$$\text{WPL} = \sum_{i=1}^{k} \text{freq}_i \times \text{depth}_i$$

By an exchange argument, placing the two lowest-frequency symbols `x` and `y` as sibling leaves at the deepest level can never hurt an optimal tree: swapping a rare symbol downward with a more frequent symbol strictly lowers or preserves total WPL. Merging `x` and `y` into one combined node of weight `freq(x) + freq(y)` and pushing it back into a [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) (min-heap) reduces the problem size by 1. Repeating $k - 1$ times yields a provably optimal Huffman tree.

## Step-by-Step Trace on the 100-Character Log

Merging `{a:45, b:13, c:12, d:16, e:9, f:5}` with a min-heap takes 5 clean steps:

![Min-heap repeatedly popping the two smallest weights and pushing their merged parent](../../../../assets/whiteboard/huffmanCoding-heap-merge-en.jpg)

| Round | Two Smallest Popped | Merged Node | Min-Heap After Push |
| --- | --- | --- | --- |
| Init | — | — | `f(5), e(9), c(12), b(13), d(16), a(45)` |
| 1 | `f(5)`, `e(9)` | `N1(14)` | `c(12), b(13), N1(14), d(16), a(45)` |
| 2 | `c(12)`, `b(13)` | `N2(25)` | `N1(14), d(16), N2(25), a(45)` |
| 3 | `N1(14)`, `d(16)` | `N3(30)` | `N2(25), N3(30), a(45)` |
| 4 | `N2(25)`, `N3(30)` | `N4(55)` | `a(45), N4(55)` |
| 5 | `a(45)`, `N4(55)` | `Root(100)` | `Root(100)` (Done) |

Reading left = `0`, right = `1` gives `a: 0`, `c: 100`, `b: 101`, `d: 111`, `f: 1100`, and `e: 1101`. Total WPL is $45\cdot 1 + 13\cdot 3 + 12\cdot 3 + 16\cdot 3 + 9\cdot 4 + 5\cdot 4 = 224$ bits—saving **25.3%** over 3-bit fixed codes and **72%** over ASCII!

| Stage | Structure | Time | Space |
| --- | --- | --- | --- |
| Frequency count | Hash map or 256-slot array | $O(N)$ | $O(k)$ |
| Build tree (unsorted) | Min [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | $O(k \log k)$ | $O(k)$ |
| Build tree (pre-sorted) | Two FIFO queues | $O(k)$ | $O(k)$ |
| Encode / Decode | Lookup table / Tree walk | $O(N)$ ($O(\text{WPL})$) | $O(k)$ |

## Where Huffman Coding Powers Real-World Engineering

**DEFLATE (ZIP, GZIP, PNG)** pairs LZ77 duplicate-phrase elimination with static or dynamic Huffman trees to deliver fast, patent-free universal lossless compression.

**HTTP/2 HPACK header compression** ships a pre-built static Huffman table tuned to common HTTP headers so browsers and servers shrink headers without transmitting a tree every request.

**JPEG and MP3 codecs** run canonical Huffman coding as their final entropy-coding pass to pack heavily skewed quantized DCT coefficients tightly on disk.

**Search-engine inverted indexes and columnar databases** apply variable-length Huffman codes to skewed categorical columns and token deltas to slash storage I/O.

## Huffman Trees vs. Tries and Modern Entropy Coders

Unlike a [Trie](https://algo.codefather.cn/en/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—which grows top-down by string prefixes and allows internal word-end markers—a Huffman tree builds bottom-up by frequency and stores symbols strictly in leaves.

Why do modern compressors like Zstd upgrade from Huffman to **ANS (Asymmetric Numeral Systems)** or Arithmetic Coding? Because Huffman must spend at least 1 whole bit even on a 99%-probable symbol, whereas ANS/Arithmetic Coding pack fractional bits per symbol closer to Shannon entropy. Even so, Huffman's speed and simplicity keep it ubiquitous.

## Hands-On From Tree Construction to Full Bitstream Codec

Both labs include a clean self-contained min-heap implementation across all six languages.

### 1. Build the Optimal Huffman Tree and Compute WPL

Watch the classic single-unique-character edge case (`"aaaaa"`): with only 1 leaf, assign code `"0"` explicitly instead of an empty string `""`.

#### 💻 Min-Heap Huffman Tree Construction & WPL (O(k log k))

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


### 2. End-to-End Lossless Huffman Encoder and Decoder

Chain frequency counting, tree construction, bitstring encoding, compression-ratio reporting, and root-to-leaf lossless decoding together in one self-checked pipeline.

#### 💻 End-to-End Lossless Huffman Encoder & Decoder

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


## Classic Variations and What to Learn Next

Production formats rely on **Canonical Huffman Coding**—storing only bit lengths per symbol in the file header to reconstruct the exact codebook compactly. In interviews, **Minimum Cost to Connect Sticks (LC 1167)** computes the exact Huffman WPL using a plain min-heap without ever allocating tree nodes, while **k-ary Huffman Trees** pad dummy zero-weight leaves when $(n - 1) \bmod (k - 1) \ne 0$.

Solidify the heap engine behind Huffman in [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), advance to [Task Scheduler](https://algo.codefather.cn/en/algorithms/greedy/taskScheduling?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and practice heap fluency on [Top K Frequent Elements (LC 347)](https://algo.codefather.cn/en/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Kth Largest Element (LC 215)](https://algo.codefather.cn/en/problems/215-kth-largest-element-in-an-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#1167 Minimum Cost to Connect Sticks](https://leetcode.com/problems/minimum-cost-to-connect-sticks/) (Medium)
- [#692 Top K Frequent Words](https://leetcode.com/problems/top-k-frequent-words/) (Medium)
- [#1199 Minimum Time to Build Blocks](https://leetcode.com/problems/minimum-time-to-build-blocks/) (Hard)
- [#347 Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) (Medium)

## Frequently Asked Questions

**Q: Why does a Huffman tree's WPL always equal the sum of all internal merged node weights?**

Each leaf at depth d has d internal ancestors, so its frequency is added into internal merge totals exactly d times—making the sum of internal node weights identically equal to sum(freq * depth) = WPL.

**Q: How does a Huffman decoder know which tree to use when decompressing a file?**

Static Huffman (like HTTP/2 HPACK) uses a pre-agreed table, while dynamic formats (ZIP/GZIP) store compact Canonical Huffman code lengths in the file header so the decoder rebuilds the exact tree.

**Q: How can a Huffman tree be built in O(k) linear time if frequencies are already sorted?**

Keep two FIFO queues: Q1 holds the pre-sorted leaves and Q2 holds newly merged internal nodes (which arrive in monotonically non-decreasing weight order). Comparing only the two queue fronts finds each minimum in O(1), yielding O(k) total time.

**Q: Is Huffman Coding lossless, and does it compress encrypted or random data?**

Huffman Coding is 100% lossless, but it relies on skewed symbol frequencies. Uniformly random or encrypted data produces an almost flat tree, offering zero savings (and slight overhead for header metadata).

**Q: Is it normal for two Huffman implementations to generate different bitstrings for the same text?**

Completely normal. Tied weights and left/right child ordering can yield different bitstrings, yet every valid Huffman tree is prefix-free, lossless, and achieves the exact same optimal WPL.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
