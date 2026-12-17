# 双向 BFS (Bidirectional BFS)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

双向 BFS（Bidirectional BFS）是同时从起点和终点向中间夹击搜索，把状态爆炸从 bᵈ 骤降至 2·b^(d/2)，单词接龙加速百倍。时间复杂度为 O(b^(d/2))，空间复杂度为 O(b^(d/2))。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(b^(d/2))` | `O(b^(d/2))` | `O(b^(d/2))` |

## 一句话建立直觉

**双向 BFS**属于「图论算法」核心板块。用最通俗的话来说：同时从起点和终点向中间夹击搜索，把状态爆炸从 bᵈ 骤降至 2·b^(d/2)，单词接龙加速百倍。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **双向 BFS** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(b^(d/2))` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(b^(d/2))` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「双向 BFS、Bidirectional BFS、bidirectionalBfs、双向广搜」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **双向 BFS** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 配套 LeetCode 真题

- [#127 单词接龙](https://leetcode.cn/problems/word-ladder/) (Hard)
- [#752 打开转盘锁](https://leetcode.cn/problems/open-the-lock/) (Medium)

## 常见问题 (FAQ)

**Q: 双向 BFS 的时间和空间复杂度分别是多少？**

双向 BFS 的核心时间复杂度为 O(b^(d/2))，空间复杂度为 O(b^(d/2))。

**Q: 零基础怎么最快掌握 双向 BFS？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 双向 BFS？**

同时从起点和终点向中间夹击搜索，把状态爆炸从 bᵈ 骤降至 2·b^(d/2)，单词接龙加速百倍。 遇到 双向 BFS、Bidirectional BFS、bidirectionalBfs 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 双向 BFS 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
