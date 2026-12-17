# 双向 BFS (Bidirectional BFS)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

双向 BFS（Bidirectional BFS），同时从起点和终点向中间夹击搜索，把状态爆炸从 bᵈ 骤降至 2·b^(d/2)，单词接龙加速百倍。它的典型时间复杂度为 O(b^(d/2))，空间复杂度为 O(b^(d/2))，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(b^(d/2))` | `O(b^(d/2))` | `O(b^(d/2))` |

## 漫展两人怎么最快碰头

周末鱼皮和朋友约在人山人海的大漫展里碰头，偏偏场馆里信号差，两人都只知道对方的固定位置却隔着好几个展厅。

如果朋友傻站着不动，只靠鱼皮一个人从入口一圈一圈往外找，每多走一步，要排查的面积就按平方甚至指数往外炸。

换成两人同时出发呢？鱼皮从起点往外扩，朋友从终点往回扩，两个小圆圈只需要各自走一半路程，就能在半路稳稳撞上，搜过的面积瞬间砍掉一大截！

这就是双向 BFS 的核心直觉。

## 省掉的计算量有多夸张

算一笔简单的账你就明白它为什么能提速几百倍。假设每个状态能衍生出 10 个新状态，从起点到终点最短需要 6 步。

普通单向 BFS 从起点一层层往外扑，6 层下来大约要遍历 $10^6 = 1,000,000$ 个状态。

换成双向 BFS，起点只扩 3 层，终点也只扩 3 层，两头加起来一共才遍历 $10^3 + 10^3 = 2,000$ 个状态！搜索规模从 100 万骤降到 2 千，足足省了 **500 倍** 的工作量，时间与空间复杂度一起从 $O(b^d)$ 压缩到 $O(b^{d/2})$。

## 单词接龙手算演练

我们来玩一局迷你单词接龙。要把 `cat` 变成 `dog`，每次只能替换 1 个字母，且中间单词必须在词典 `["bat", "cot", "dot", "bog", "cog", "dog", "mat"]` 里，最少需要几步？

维护两个集合，起点阵营 `front = {cat}`，终点阵营 `back = {dog}`，步数 `step = 0`。每次选人数更少的那一边往外扩一整层。

1. 第 1 步，两边都是 1 个词，扩展 `front` 里的 `cat`，一步能变出词典里的 `{bat, cot, mat}`。检查里面有没有词在 `back` 中，没有。此时 `front = {bat, cot, mat}`，`step = 1`。
2. 第 2 步，比一下两边大小！`front` 有 3 个词，`back` 只有 1 个词（`dog`），**果断挑更小的 `back` 来扩展**！从 `dog` 变出 `{dot, cog, bog}`，还是没和 `front` 重合，此时 `back = {dot, cog, bog}`，`step = 2`。
3. 第 3 步，两边都是 3 个词，扩展 `front`。轮到 `cot` 时，变出了 `dot`，一看 `dot` 早就躺在 `back` 集合里了！两支队伍成功会师，立刻返回 `step + 1 = 3` 步（对应路径 `cat -> cot -> dot -> dog`）。

注意第 2 步那个「谁小扩谁」的策略特别关键，它能保证两边的搜索圈始终保持均衡，不会出现一头已经膨胀成几万个节点还在硬扩的惨剧。

## 什么时候能派上用场

双向 BFS 简直是「单词接龙」「打开转盘锁」「八数码拼图」「社交网络六度好友关系」这类状态空间大、起点和终点都明明白白的题目的提速神器。

但它也有一个硬门槛，**你必须提前知道确切的终点状态**。如果题目问的是「离你最近的任意一家奶茶店在哪」，终点事先不知道具体坐标，就没法从终点倒着扩，这时还是得老老实实用普通单向 BFS。

## 动手写时防踩坑

第一个坑是按节点扩，忘了按「整层」扩。双向 BFS 必须一口气把当前较小集合里的所有节点全部扩出下一层，用新集合替换掉旧集合，这样才能保证第一次相遇时步数一定是最短的。

第二个坑出现在有向图里。无向图里正着走和倒着走用的是同一批边；但如果是单行道组成的有向图，终点阵营往回扩时，必须沿着**反向边**走，千万别直接拿正向邻接表去扩。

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

双向 BFS 的核心时间复杂度为 O(b^(d/2))，空间复杂度为 O(b^(d/2))。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 双向 BFS？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 双向 BFS？**

同时从起点和终点向中间夹击搜索，把状态爆炸从 bᵈ 骤降至 2·b^(d/2)，单词接龙加速百倍。在图论算法相关的刷题或工程研发中，当你遇到与 双向 BFS、Bidirectional BFS、bidirectionalBfs 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，双向 BFS 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 双向 BFS 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 双向 BFS 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，双向 BFS 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 双向 BFS 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
