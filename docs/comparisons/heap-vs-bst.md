# Binary Heap vs Binary Search Tree / 二叉堆（Heap）vs 二叉搜索树（BST）

> Live interactive comparison: [https://algo.codefather.cn/en/compare/heap-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/heap-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/heap-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** A Binary Heap enforces only partial parent-child ordering inside a compact array, delivering O(1) peek-min/max and O(n) heapify, but O(n) arbitrary search. A Balanced BST maintains full sorted order to support O(log n) arbitrary lookup, predecessor/successor, and ordered range scans.

**核心结论 (ZH):** 二叉堆只维持「父节点优于子节点」的偏序关系，因此能够紧凑地存进一维数组里，实现 O(1) 读取极值与 O(n) 线性建堆，但无法高效查找任意元素；平衡二叉搜索树维持严格的全序关系，虽然占用左右指针内存且建树需 O(n log n)，却能以 O(log n) 回答任意元素查找、前驱后继和区间范围输出。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Ordering Property (有序程度) | Partial order (only root is min/max) / 偏序（仅保证堆顶是全局最大或最小） | Total order (inorder traversal is sorted) / 全序（左子树全小于根、右子树全大于根） |
| Peek Min / Max (读取最大/最小值) | Array index 0 in strict O(1) / 直接读取数组第 0 项，严格 O(1) | Walk leftmost/rightmost edge in O(log n) / 需走到最左或最右节点，O(log n) |
| Bulk Build Time (批量建树耗时) | O(n) via Floyd's bottom-up heapify / Floyd 自底向上建堆仅需 O(n) | O(n log n) via repeated insertion / 逐个插入平衡树需 O(n log n) |
