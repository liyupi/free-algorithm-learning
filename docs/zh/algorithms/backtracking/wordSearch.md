# 网格单词搜索 (Word Search (Grid Backtracking))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

网格单词搜索（Word Search (Grid Backtracking)），在二维字符矩阵上四方向 DFS 回溯并原地标记已访问路径，矩阵搜索高频模板。它的典型时间复杂度为 O(mn · 3^L)，空间复杂度为 O(L)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(mn · 3^L)` | `O(L)` | `O(mn · 3^L)` |

## 先从一个小游戏说起

鱼皮周末逛书店翻到一本解谜杂志，里面有道「字母迷宫找单词」游戏。页面上是一个 `2 × 3` 或 `3 × 4` 的字母方格表，要从里面找出单词 `"CAT"`。

游戏规矩很清楚，你可以从网格里任意一个格子出发，每走一步只能往上、下、左、右四个紧挨着的方向移动 1 格，不能斜着跳，而且一趟走过的格子不能重复踩第二次。

## 二维网格比数组难在哪

前面写排列组合的时候，我们只要沿着数组从左往右推进，方向只有一条，天然不会走回头路。

到了二维字符网格里，每个格子周围都连着 4 个邻居。如果不做好「已踩过」的标记，程序从 `(0, 1)` 走到 `(0, 0)` 后，下一步又往右走回 `(0, 1)`，俩格子之间反复横跳，立马死循环爆栈。

另外，单词的开头字母可能藏在网格的任意角落，甚至会出现好几个一样的开头字母，我们必须把每个符合首字母的格子都当成候选起点去试探一遍。

## 原地标记加四方向回溯

拆解开来，整套解法分成两层配合。

外层是两重循环，逐个检查网格里的每个坐标 `(r, c)`。只要当前格子的字母刚好等于目标单词的第 0 个字母，就从这里启动一次深度优先搜索（DFS）回溯。

内层的递归函数手里拿着三个信息，当前行 `r`、当前列 `c`，以及正准备匹配的单词下标 `k`。一进函数先过三道安检。

1. 如果下标越界，或者当前格子的字母跟 `word[k]` 对不上，说明这条路不通，立刻返回 `false`。
2. 如果字母对上了，而且 `k` 刚好是单词的最后一位（`k === word.length - 1`），恭喜直接凑齐整串单词，立刻返回 `true`！
3. 还没到结尾的话，把当前格子临时改写成特殊占位符 `'#'`（表示「这一趟已经踩过，严禁回头踩」），然后依次朝上、下、左、右 4 个方向递归去匹配第 `k + 1` 个字母。

**千万记住最后一步，不管四个方向找没找到，离开当前格子之前，必须把 `'#'` 恢复成原来的字母！** 否则这个格子就永远毁掉了，万一后面的起点需要路过它就会出错。

## 慢动作走一遍

拿一个迷你 `2 × 3` 网格来找单词 `"CAT"`。

```text
A  C  E
B  A  T
```

1. 外层遍历到 `(0, 0)` 是 `'A'`，跟首字母 `'C'` 不符，跳过。
2. 遍历到 `(0, 1)` 是 `'C'`，匹配 `k = 0`！把 `(0, 1)` 临时改成 `'#'`。
3. 往左看 `(0, 0)` 是 `'A'`，正好匹配 `k = 1`！踩进 `(0, 0)` 改成 `'#'`。接着找 `'T'`，上和左越界，右是 `'#'` 已踩过，下是 `'B'` 不符。死胡同！把 `(0, 0)` 恢复成 `'A'`，退回 `(0, 1)`。
4. 回到 `(0, 1)` 换方向试往下，看到 `(1, 1)` 是 `'A'`，匹配 `k = 1`！把 `(1, 1)` 改成 `'#'`。
5. 从 `(1, 1)` 往右看 `(1, 2)` 是 `'T'`，正好匹配最后一个字母 `k = 2`！直接返回 `true`，顺着调用栈逐层把网格恢复原状，游戏通关。

因为每个格子第一步有 4 个方向，后面每步不能原路返回最多剩 3 个方向，如果网格大小是 `m × n`、单词长度是 `L`，最坏时间复杂度就是 `O(m · n · 3^L)`，额外空间复杂度仅仅来自递归栈 `O(L)`。

## 实战里怎么用

面试高频题「单词搜索」（LC 79）就是这道原题。如果面试官升级难度，让你一次在网格里同时查找成百上千个单词（LC 212），可以把所有单词先塞进一棵字典树（Trie），再配合这套四方向网格回溯，一次遍历同时匹配多个单词，效率会提升好几个量级。

## 写代码容易踩的坑

最容易翻车的坑是找到答案提前返回 `true` 时，或者四个方向全失败准备返回 `false` 时，忘记把当前格子从 `'#'` 还原回原来的字符。养成习惯，把四个方向的递归结果先存进一个布尔变量 `found`，先还原字符，再 `return found`，就永远不会漏。

第二个坑是先递归进去再忘了检查四个边界 `r < 0 || r >= rows || c < 0 || c >= cols`，直接引发数组越界崩溃。

第三个坑是习惯性地新开一个 `m × n` 的 `visited` 布尔矩阵。虽然逻辑没错，但在允许临时修改输入矩阵的情况下，用 `'#'` 原地标记既能省下整张辅助表内存，代码还更清爽。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def exist(board: list[list[str]], word: str) -> bool:
    m, n = len(board), len(board[0])
    def dfs(r: int, c: int, k: int) -> bool:
        if k == len(word): return True
        if not (0 <= r < m and 0 <= c < n) or board[r][c] != word[k]: return False
        ch, board[r][c] = board[r][c], "#"
        ok = any(dfs(r + dr, c + dc, k + 1) for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)))
        board[r][c] = ch
        return ok
    return any(dfs(r, c, 0) for r in range(m) for c in range(n))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function exist(board, word) {
  const m = board.length, n = board[0].length;
  function dfs(r, c, k) {
    if (k === word.length) return true;
    if (r < 0 || c < 0 || r >= m || c >= n || board[r][c] !== word[k]) return false;
    const ch = board[r][c];
    board[r][c] = "#"; // 原地标记已访问
    const found = dfs(r + 1, c, k + 1) || dfs(r - 1, c, k + 1)
               || dfs(r, c + 1, k + 1) || dfs(r, c - 1, k + 1);
    board[r][c] = ch;  // 撤销选择
    return found;
  }
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++)
      if (dfs(r, c, 0)) return true;
  return false;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Word Search (Grid Backtracking)
function exist(board, word) {
  const m = board.length, n = board[0].length;
  function dfs(r, c, k) {
    if (k === word.length) return true;
    if (r < 0 || c < 0 || r >= m || c >= n || board[r][c] !== word[k]) return false;
    const ch = board[r][c];
    board[r][c] = "#"; // 原地标记已访问
    const found = dfs(r + 1, c, k + 1) || dfs(r - 1, c, k + 1)
               || dfs(r, c + 1, k + 1) || dfs(r, c - 1, k + 1);
    board[r][c] = ch;  // 撤销选择
    return found;
  }
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++)
      if (dfs(r, c, 0)) return true;
  return false;
}
```

</details>

## 配套 LeetCode 真题

- [#79 单词搜索](https://leetcode.cn/problems/word-search/) (Medium)
- [#212 单词搜索 II](https://leetcode.cn/problems/word-search-ii/) (Hard)

## 常见问题 (FAQ)

**Q: 网格单词搜索 的时间和空间复杂度分别是多少？**

网格单词搜索 的核心时间复杂度为 O(mn · 3^L)，空间复杂度为 O(L)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 网格单词搜索？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 网格单词搜索？**

在二维字符矩阵上四方向 DFS 回溯并原地标记已访问路径，矩阵搜索高频模板。在回溯算法相关的刷题或工程研发中，当你遇到与 网格单词搜索、Word Search (Grid Backtracking)、wordSearch 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，网格单词搜索 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 网格单词搜索 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 网格单词搜索 在真实后端或前端软件工程中有哪些应用？**

作为回溯算法中的基础构建模块，网格单词搜索 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 网格单词搜索 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「回溯算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
