# Stack vs Queue / 栈 Stack vs 队列 Queue

> Live interactive comparison: [https://algo.codefather.cn/en/compare/stack-vs-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/stack-vs-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/stack-vs-queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** A Stack is Last-In-First-Out (LIFO) with O(1) push/pop at one end, powering call stacks, parentheses matching, and DFS. A Queue is First-In-First-Out (FIFO) with O(1) enqueue/dequeue at opposite ends, powering BFS, task scheduling, and message buffers.

**核心结论 (ZH):** 栈遵循后进先出（LIFO），仅在栈顶做 O(1) 入栈和出栈，核心用于函数调用栈、括号匹配、表达式求值与 DFS；队列遵循先进先出（FIFO），队尾入队、队头出队均为 O(1)，核心用于 BFS 层序遍历、任务调度与异步消息缓冲。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Ordering (存取顺序) | LIFO (Last In, First Out) / LIFO（后进先出） | FIFO (First In, First Out) / FIFO（先进先出） |
| Active Ends (操作端点) | Single end (top) / 同一端（栈顶） | Both ends (rear in, front out) / 两端（队尾入、队头出） |
| Push / Pop Time (增删复杂度) | Amortized O(1) / 均摊 O(1) | O(1) (linked list or ring buffer) / O(1)（链表或循环数组） |
| Interview Variant (面试延伸武器) | Monotonic Stack / 单调栈（下一个更大元素） | Monotonic Queue / 单调队列（滑动窗口最大值） |
