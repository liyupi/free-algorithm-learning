# TypeScript Coding Interview Templates / TypeScript 类型安全算法模板集合

> Interactive version: [https://algo.codefather.cn/en/templates/typescript?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/templates/typescript?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/templates/typescript?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Modern frontend and full-stack interviews increasingly welcome TypeScript. Crisp generic types and strict null narrowing make pointer logic on trees and linked lists easier to reason about and cleaner to review.

越来越多一线互联网团队在前端与全栈面试里直接允许甚至鼓励使用 TypeScript 编写算法题。清晰的参数类型、返回值标注和泛型约束不仅能让面试官一眼看懂你的数据结构设计，还能在写树节点和链表指针时靠编译检查提前拦截空指针漏洞。

## Key Pitfalls / 避坑提醒
- Type tree and list links explicitly as `Node | null` and use early guards instead of scattering `!` assertions. / 在定义二叉树节点或链表节点时，记得明确标注 `TreeNode | null` 并配合早退判断，避免到处堆砌非空断言符号 `!`。
- Create 2D matrices via `Array.from({ length: m }, () => new Array<number>(n).fill(0))` for strict types and independent rows. / 初始化定长二维矩阵时推荐写成 `Array.from({ length: m }, () => new Array<number>(n).fill(0))`，既具备精确类型又不会产生引用共享。

## Generic Priority Queue with Comparator (泛型自定义比较器优先队列)

Pass `(a, b) => a - b` for a min-heap, `(a, b) => b - a` for a max-heap, or compare custom task objects.

```typescript
export class PriorityQueue<T> {
  private data: T[] = [];
  constructor(private readonly cmp: (a: T, b: T) => number) {}
  get size(): number { return this.data.length; }
  peek(): T | undefined { return this.data[0]; }
  push(item: T): void {
    this.data.push(item);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(this.data[p], this.data[i]) <= 0) break;
      [this.data[p], this.data[i]] = [this.data[i], this.data[p]];
      i = p;
    }
  }
  pop(): T | undefined {
    if (!this.data.length) return undefined;
    const top = this.data[0];
    const last = this.data.pop()!;
    if (this.data.length) {
      this.data[0] = last;
      let i = 0;
      const n = this.data.length;
      while (true) {
        let best = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.cmp(this.data[l], this.data[best]) < 0) best = l;
        if (r < n && this.cmp(this.data[r], this.data[best]) < 0) best = r;
        if (best === i) break;
        [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
        i = best;
      }
    }
    return top;
  }
}
```

## Monotonic Stack (Next Greater Element) (单调栈查找右侧下一个更大元素)

Maintain indices of unresolved elements in decreasing order and resolve them as soon as a larger value arrives.

```typescript
export function nextGreaterDistances(nums: number[]): number[] {
  const ans = new Array<number>(nums.length).fill(0);
  const stack: number[] = [];
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
      const prev = stack.pop()!;
      ans[prev] = i - prev;
    }
    stack.push(i);
  }
  return ans;
}
```
