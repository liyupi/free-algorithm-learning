# Bidirectional BFS (双向 BFS)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bidirectional BFS — Expand from start and goal simultaneously, cutting search states from b^d down to 2·b^(d/2). It runs in O(b^(d/2)) time and O(b^(d/2)) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(b^(d/2))` | `O(b^(d/2))` | `O(b^(d/2))` |

## Intuition First

**Bidirectional BFS** is a foundational pillar of **Graph Algorithms**. In plain English: Expand from start and goal simultaneously, cutting search states from b^d down to 2·b^(d/2).

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(b^(d/2))` | Core asymptotic runtime |
| Space | `O(b^(d/2))` | Auxiliary buffers or recursion call stack |


## When to Reach for Bidirectional BFS

Whenever a problem mentions cues like 双向 BFS, Bidirectional BFS, bidirectionalBfs, 双向广搜, or your brute-force draft risks Time Limit Exceeded, check whether **Bidirectional BFS** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def ladder_length(begin: str, end: str, word_list: list[str]) -> int:
    words = set(word_list)
    if end not in words: return 0
    front, back, steps = {begin}, {end}, 1
    while front and back:
        if len(front) > len(back): front, back = back, front
        nxt = set()
        for w in front:
            for i in range(len(w)):
                for ch in "abcdefghijklmnopqrstuvwxyz":
                    cand = w[:i] + ch + w[i + 1:]
                    if cand in back: return steps + 1
                    if cand in words: nxt.add(cand); words.remove(cand)
        front, steps = nxt, steps + 1
    return 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 127: 单词接龙 — 双向 BFS，每次总是扩展较小的那一端
function ladderLength(beginWord, endWord, wordList) {
  const dict = new Set(wordList);
  if (!dict.has(endWord)) return 0;
  let front = new Set([beginWord]), back = new Set([endWord]);
  let steps = 1;
  while (front.size && back.size) {
    if (front.size > back.size) [front, back] = [back, front];
    const next = new Set();
    for (const word of front) {
      for (let i = 0; i < word.length; i++) {
        for (let c = 97; c <= 122; c++) {
          const cand = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
          if (back.has(cand)) return steps + 1;
          if (dict.has(cand)) { next.add(cand); dict.delete(cand); }
        }
      }
    }
    front = next; steps++;
  }
  return 0;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Bidirectional BFS
// LC 127: 单词接龙 — 双向 BFS，每次总是扩展较小的那一端
function ladderLength(beginWord, endWord, wordList) {
  const dict = new Set(wordList);
  if (!dict.has(endWord)) return 0;
  let front = new Set([beginWord]), back = new Set([endWord]);
  let steps = 1;
  while (front.size && back.size) {
    if (front.size > back.size) [front, back] = [back, front];
    const next = new Set();
    for (const word of front) {
      for (let i = 0; i < word.length; i++) {
        for (let c = 97; c <= 122; c++) {
          const cand = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
          if (back.has(cand)) return steps + 1;
          if (dict.has(cand)) { next.add(cand); dict.delete(cand); }
        }
      }
    }
    front = next; steps++;
  }
  return 0;
}
```

</details>

## Curated LeetCode Practice

- [#127 Word Ladder](https://leetcode.com/problems/word-ladder/) (Hard)
- [#752 Open the Lock](https://leetcode.com/problems/open-the-lock/) (Medium)

## Frequently Asked Questions

**Q: What are the time and space complexities of Bidirectional BFS?**

Bidirectional BFS operates in O(b^(d/2)) time and O(b^(d/2)) space.

**Q: What is the fastest way for beginners to master Bidirectional BFS?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Bidirectional BFS over alternatives?**

Expand from start and goal simultaneously, cutting search states from b^d down to 2·b^(d/2). Inside Graph Algorithms workflows, reach for Bidirectional BFS whenever you see 双向 BFS, Bidirectional BFS, bidirectionalBfs requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Bidirectional BFS?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Bidirectional BFS actually used in real-world software engineering?**

As a core building block of Graph Algorithms, Bidirectional BFS powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Bidirectional BFS?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Graph Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
