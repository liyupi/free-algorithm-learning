# Bidirectional BFS (双向 BFS)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bidirectional BFS — Expand from start and goal simultaneously, cutting search states from b^d down to 2·b^(d/2). It runs in O(b^(d/2)) time and O(b^(d/2)) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(b^(d/2))` | `O(b^(d/2))` | `O(b^(d/2))` |

## Meeting Halfway at a Crowded Expo

Imagine Yupi and a friend trying to meet inside a massive expo hall. If the friend stands still while Yupi searches outward ring by ring, the search area balloons rapidly with every extra step.

If both walk outward toward each other at the same time, their two smaller circles collide right in the middle after covering only a fraction of the hall. That meet-in-the-middle idea is **Bidirectional BFS**.

## How Huge Is the Speedup

Do the quick math for a graph with branching factor 10 and a shortest path of length 6.

Standard one-way BFS explores roughly $10^6 = 1,000,000$ states before reaching the goal. Bidirectional BFS expands 3 levels from the start and 3 levels from the target, inspecting roughly $10^3 + 10^3 = 2,000$ states. That is a **500x reduction**, shrinking both time and memory from $O(b^d)$ down to $O(b^{d/2})$.

## Hand-Tracing a Tiny Word Ladder

Transform `cat` into `dog` changing one letter at a time using dictionary `["bat", "cot", "dot", "bog", "cog", "dog", "mat"]`. Keep two frontier sets `front = {cat}`, `back = {dog}`, and `step = 0`, always expanding the smaller frontier one full layer at a time.

1. Step 1 expands `front` (`cat`) into `{bat, cot, mat}`. No overlap with `back`, so `step = 1`.
2. Step 2 compares sizes. `back` has 1 word while `front` has 3, so we expand the smaller `back` (`dog`) into `{dot, cog, bog}`. Still no overlap, `step = 2`.
3. Step 3 expands `front`. Mutating `cot` yields `dot`, which already sits inside `back`. The frontiers meet immediately, returning `step + 1 = 3` along `cat -> cot -> dot -> dog`.

Always expanding the smaller set keeps both frontiers balanced and prevents one side from blowing up unnecessarily.

## When to Use Bidirectional BFS

It shines on explicit state-transition shortest paths like Word Ladder, Open the Lock, sliding puzzles, and social network degrees of separation. The strict requirement is knowing the exact goal state up front. If you are searching for the nearest node matching a predicate without a fixed destination, stick to standard BFS.

## Common Bugs to Watch Out For

Always expand one complete layer of the chosen frontier before checking the next step count, so the first intersection truly reflects the shortest path. On directed graphs, remember that the backward frontier must traverse **reversed edges**, not forward edges.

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
