# Binary Tree Traversals (二叉树遍历专题)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Binary Tree Traversals — Master Preorder, Inorder, Postorder (recursive, iterative stack, Morris O(1)) and BFS Level-Order. Typical complexities: Access O(n), Search O(n), Insert O(n), Delete O(n), Space O(h). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(n)` | `O(h)` | `O(n)` |

## Intuition First

**Binary Tree Traversals** is a foundational pillar of **Tree Data Structures**. In plain English: Master Preorder, Inorder, Postorder (recursive, iterative stack, Morris O(1)) and BFS Level-Order.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(n)` | Read an element by position or key |
| Search | `O(n)` | Check membership or locate a target |
| Insert | `O(n)` | Add an item while preserving invariants |
| Delete | `O(n)` | Remove an item and restore structure |
| Space | `O(h)` | Total memory footprint |

## When to Reach for Binary Tree Traversals

Whenever a problem mentions cues like 二叉树遍历专题, Binary Tree Traversals, binaryTreeTraversal, 前序遍历, or your brute-force draft risks Time Limit Exceeded, check whether **Binary Tree Traversals** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def inorder_traversal(root) -> list[int]:
    res, st, cur = [], [], root
    while cur or st:
        while cur:
            st.append(cur); cur = cur.left
        cur = st.pop()
        res.append(cur.val)
        cur = cur.right
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 迭代中序遍历 + 层序遍历
function inorderTraversal(root) {
  const res = [], st = [];
  let cur = root;
  while (cur || st.length) {
    while (cur) { st.push(cur); cur = cur.left; }
    cur = st.pop();
    res.push(cur.val);
    cur = cur.right;
  }
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Binary Tree Traversals
// 迭代中序遍历 + 层序遍历
function inorderTraversal(root) {
  const res = [], st = [];
  let cur = root;
  while (cur || st.length) {
    while (cur) { st.push(cur); cur = cur.left; }
    cur = st.pop();
    res.push(cur.val);
    cur = cur.right;
  }
  return res;
}
```

</details>

## Curated LeetCode Practice

- [#94 Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/) (Easy)
- [#102 Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) (Medium)
- [#144 Binary Tree Preorder Traversal](https://leetcode.com/problems/binary-tree-preorder-traversal/) (Easy)

## Frequently Asked Questions

**Q: What are the time and space complexities of Binary Tree Traversals?**

Binary Tree Traversals operates in O(n) time and O(h) space.

**Q: What is the fastest way for beginners to master Binary Tree Traversals?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Binary Tree Traversals over alternatives?**

Master Preorder, Inorder, Postorder (recursive, iterative stack, Morris O(1)) and BFS Level-Order. Inside Tree Data Structures workflows, reach for Binary Tree Traversals whenever you see 二叉树遍历专题, Binary Tree Traversals, binaryTreeTraversal requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Binary Tree Traversals?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Binary Tree Traversals actually used in real-world software engineering?**

As a core building block of Tree Data Structures, Binary Tree Traversals powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Binary Tree Traversals?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Tree Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
