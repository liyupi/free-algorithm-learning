# B-Tree (B 树)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

B-Tree — Multi-way balanced search tree sized to disk pages, storing keys and payloads in every node to cut I/O. Typical complexities: Access O(log n), Search O(log n), Insert O(log n), Delete O(log n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Tree Data Structures | `O(log n)` | `O(n)` | `O(log n)` |

## Why Disks Hate Tall Trees

When Yupi looked into how databases fetch one record out of tens of millions in just a few milliseconds, a natural question popped up. Why not simply store a Red-Black tree on disk?

A binary tree holding 10 million rows stands roughly 24 levels tall. Following 24 pointers in RAM is instant, while jumping to 24 random disk locations triggers 24 slow I/O reads and stalls the database.

**Disks reward wide, shallow trees that read big blocks at once. That exact hardware reality gave birth to the B-Tree.**

## Packing One Node Per Disk Page

Instead of holding one key and two children per node, a B-Tree packs hundreds of sorted keys and hundreds of child pointers into a single node, sized precisely to match one disk page (such as 4 KB or 16 KB).

One disk fetch brings hundreds of keys into RAM together, where binary search picks the right child branch in nanoseconds. With a branching factor of 1,000, a tree only 3 levels deep can index a billion records in at most 3 disk reads.

## Hand-Tracing a Split

Take a tiny B-Tree where each node holds at most 2 keys and up to 3 children. Let us insert `10, 20, 30, 40, 50`.

1. Insert `10` and `20` into the root node as `[10, 20]`.
2. Insert `30`, overflowing the root to `[10, 20, 30]`. Split immediately by promoting the middle key `20` to become a new root, leaving `[10]` on the left and `[30]` on the right.
3. Insert `40` into the right leaf, forming `[30, 40]`.
4. Insert `50`, overflowing that leaf to `[30, 40, 50]`. Promote `40` up into the root so the root becomes `[20, 40]` with three leaves `[10]`, `[30]`, and `[50]`.

Because the tree grows upward only when the root splits, every leaf stays on the exact same level automatically.

## Real-World Uses and Pitfalls

B-Trees power MongoDB indexes and filesystems like NTFS and ext4. Their famous sibling, the B+ Tree, drives MySQL InnoDB and PostgreSQL.

A common interview mix-up is confusing B-Trees with B+ Trees. Standard B-Trees store payload records inside internal nodes too, while B+ Trees push all payloads to linked leaf nodes. That keeps internal nodes smaller for higher fan-out and turns range scans into a fast sequential walk across the leaf list.

## Multi-Language Implementations

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// B树节点类
class Node {
  constructor(isLeaf = true, order = 3) {
    this.keys = []; // 存储键值
    this.values = []; // 存储与键值对应的数据
    this.children = []; // 存储子节点
    this.isLeaf = isLeaf; // 是否为叶子节点
    this.order = order; // B树的阶数
  }
}

// B树类实现
class BTree {
  constructor(order = 3) {
    this.root = new Node(true, order);
    this.order = order; // 树的阶数
    this.minKeys = Math.floor(order / 2) - 1; // 非根节点的最小键数
    this.maxKeys = order - 1; // 节点的最大键数
  }

  // 查找特定键值
  search(key) {
    return this._search(this.root, key);
  }

  // 内部查找方法，递归查找键值
  _search(node, key) {
    let i = 0;
    while (i < node.keys.length && key > node.keys[i]) {
      i++;
    }

    if (i < node.keys.length && key === node.keys[i]) {
      return { node, index: i };
    }

    if (node.isLeaf) {
      return null;
    }

    return this._search(node.children[i], key);
  }

  // 插入键值到B树
  insert(key, value = key) {
    // 如果根节点已满，需要分裂
    if (this.root.keys.length === this.maxKeys) {
      const newRoot = new Node(false, this.order);
      newRoot.children.push(this.root);
      this._splitChild(newRoot, 0);
      this.root = newRoot;
    }
    this._insertNonFull(this.root, key, value);
  }

  // 向非满节点中插入键值
  _insertNonFull(node, key, value) {
    let i = node.keys.length - 1;

    // 叶子节点：直接插入
    if (node.isLeaf) {
      while (i >= 0 && key < node.keys[i]) {
        i--;
      }
      if (i >= 0 && key === node.keys[i]) {
        node.values[i] = value;
        return;
      }
      node.keys.splice(i + 1, 0, key);
      node.values.splice(i + 1, 0, value);
    } else {
      // 非叶子节点：找到合适的子节点
      while (i >= 0 && key < node.keys[i]) {
        i--;
      }
      i++;

      // 如果子节点已满，需要分裂
      if (node.children[i].keys.length === this.maxKeys) {
        this._splitChild(node, i);
        if (key > node.keys[i]) {
          i++;
        }
      }
      this._insertNonFull(node.children[i], key, value);
    }
  }

  // 分裂子节点 - 关键操作
  _splitChild(parent, index) {
    const child = parent.children[index];
    const newChild = new Node(child.isLeaf, this.order);
    
    // 中间值索引
    const mid = Math.floor(this.maxKeys / 2);
    
    // 获取中间键和值
    const midKey = child.keys[mid];
    const midValue = child.values[mid];
    
    // 将中间键后面的键和值移动到新节点
    newChild.keys = child.keys.splice(mid + 1);
    newChild.values = child.values.splice(mid + 1);
    
    // 如果不是叶子节点，移动子节点
    if (!child.isLeaf) {
      newChild.children = child.children.splice(mid + 1);
    }
    
    // 从原节点中移除中间键和值（在B树中，中间键上升到父节点）
    child.keys.splice(mid, 1);
    child.values.splice(mid, 1);
    
    // 将中间键和值插入到父节点
    parent.keys.splice(index, 0, midKey);
    parent.values.splice(index, 0, midValue);
    
    // 将新节点加入到父节点的子节点列表
    parent.children.splice(index + 1, 0, newChild);
  }

  // 删除键值
  delete(key) {
    if (!this.root) return;
    
    // 执行删除操作
    this._delete(this.root, key);
    
    // 如果根节点为空，且有子节点，更新根节点
    if (this.root.keys.length === 0 && !this.root.isLeaf) {
      this.root = this.root.children[0];
    }
  }

  // 删除操作的内部实现
  _delete(node, key) {
    let index = this._findKey(node, key);
    
    // 如果键值在当前节点中
    if (index < node.keys.length && node.keys[index] === key) {
      // 如果是叶子节点，直接删除
      if (node.isLeaf) {
        this._deleteFromLeaf(node, index);
      } else {
        // 如果是内部节点，使用前驱或后继替换
        this._deleteFromNonLeaf(node, index);
      }
    } else {
      // 键值不在当前节点，可能在子节点中
      if (node.isLeaf) {
        return; // 键不存在
      }
      
      // 确保子节点有足够的键值
      if (node.children[index].keys.length <= this.minKeys) {
        this._fillChild(node, index);
      }
      
      // 递归到子节点删除
      if (index >= node.children.length) {
        index--;
      }
      this._delete(node.children[index], key);
    }
  }
  
  // 从叶子节点删除键值
  _deleteFromLeaf(node, index) {
    node.keys.splice(index, 1);
    node.values.splice(index, 1);
  }
  
  // 合并节点 - 关键操作
  _mergeNodes(node, index) {
    const leftChild = node.children[index];
    const rightChild = node.children[index + 1];
    
    // 将父节点的键值下移到左子节点
    leftChild.keys.push(node.keys[index]);
    leftChild.values.push(node.values[index]);
    
    // 合并键值和子节点
    leftChild.keys = leftChild.keys.concat(rightChild.keys);
    leftChild.values = leftChild.values.concat(rightChild.values);
    
    // 如果不是叶子节点，合并子节点
    if (!leftChild.isLeaf) {
      leftChild.children = leftChild.children.concat(rightChild.children);
    }
    
    // 从父节点移除分隔键和右子节点
    node.keys.splice(index, 1);
    node.values.splice(index, 1);
    node.children.splice(index + 1, 1);
  }
  
  // 从兄弟节点借键 - 关键操作
  _borrowFromPrev(node, index) {
    const child = node.children[index];
    const leftSibling = node.children[index - 1];
    
    // 为子节点腾出空间
    child.keys.unshift(node.keys[index - 1]);
    child.values.unshift(node.values[index - 1]);
    
    // 如果不是叶子节点，移动子节点
    if (!child.isLeaf) {
      child.children.unshift(leftSibling.children.pop());
    }
    
    // 更新父节点键值
    node.keys[index - 1] = leftSibling.keys.pop();
    node.values[index - 1] = leftSibling.values.pop();
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of B-Tree
// B树节点类
class Node {
  constructor(isLeaf = true, order = 3) {
    this.keys = []; // 存储键值
    this.values = []; // 存储与键值对应的数据
    this.children = []; // 存储子节点
    this.isLeaf = isLeaf; // 是否为叶子节点
    this.order = order; // B树的阶数
  }
}

// B树类实现
class BTree {
  constructor(order = 3) {
    this.root = new Node(true, order);
    this.order = order; // 树的阶数
    this.minKeys = Math.floor(order / 2) - 1; // 非根节点的最小键数
    this.maxKeys = order - 1; // 节点的最大键数
  }

  // 查找特定键值
  search(key) {
    return this._search(this.root, key);
  }

  // 内部查找方法，递归查找键值
  _search(node, key) {
    let i = 0;
    while (i < node.keys.length && key > node.keys[i]) {
      i++;
    }

    if (i < node.keys.length && key === node.keys[i]) {
      return { node, index: i };
    }

    if (node.isLeaf) {
      return null;
    }

    return this._search(node.children[i], key);
  }

  // 插入键值到B树
  insert(key, value = key) {
    // 如果根节点已满，需要分裂
    if (this.root.keys.length === this.maxKeys) {
      const newRoot = new Node(false, this.order);
      newRoot.children.push(this.root);
      this._splitChild(newRoot, 0);
      this.root = newRoot;
    }
    this._insertNonFull(this.root, key, value);
  }

  // 向非满节点中插入键值
  _insertNonFull(node, key, value) {
    let i = node.keys.length - 1;

    // 叶子节点：直接插入
    if (node.isLeaf) {
      while (i >= 0 && key < node.keys[i]) {
        i--;
      }
      if (i >= 0 && key === node.keys[i]) {
        node.values[i] = value;
        return;
      }
      node.keys.splice(i + 1, 0, key);
      node.values.splice(i + 1, 0, value);
    } else {
      // 非叶子节点：找到合适的子节点
      while (i >= 0 && key < node.keys[i]) {
        i--;
      }
      i++;

      // 如果子节点已满，需要分裂
      if (node.children[i].keys.length === this.maxKeys) {
        this._splitChild(node, i);
        if (key > node.keys[i]) {
          i++;
        }
      }
      this._insertNonFull(node.children[i], key, value);
    }
  }

  // 分裂子节点 - 关键操作
  _splitChild(parent, index) {
    const child = parent.children[index];
    const newChild = new Node(child.isLeaf, this.order);
    
    // 中间值索引
    const mid = Math.floor(this.maxKeys / 2);
    
    // 获取中间键和值
    const midKey = child.keys[mid];
    const midValue = child.values[mid];
    
    // 将中间键后面的键和值移动到新节点
    newChild.keys = child.keys.splice(mid + 1);
    newChild.values = child.values.splice(mid + 1);
    
    // 如果不是叶子节点，移动子节点
    if (!child.isLeaf) {
      newChild.children = child.children.splice(mid + 1);
    }
    
    // 从原节点中移除中间键和值（在B树中，中间键上升到父节点）
    child.keys.splice(mid, 1);
    child.values.splice(mid, 1);
    
    // 将中间键和值插入到父节点
    parent.keys.splice(index, 0, midKey);
    parent.values.splice(index, 0, midValue);
    
    // 将新节点加入到父节点的子节点列表
    parent.children.splice(index + 1, 0, newChild);
  }

  // 删除键值
  delete(key) {
    if (!this.root) return;
    
    // 执行删除操作
    this._delete(this.root, key);
    
    // 如果根节点为空，且有子节点，更新根节点
    if (this.root.keys.length === 0 && !this.root.isLeaf) {
      this.root = this.root.children[0];
    }
  }

  // 删除操作的内部实现
  _delete(node, key) {
    let index = this._findKey(node, key);
    
    // 如果键值在当前节点中
    if (index < node.keys.length && node.keys[index] === key) {
      // 如果是叶子节点，直接删除
      if (node.isLeaf) {
        this._deleteFromLeaf(node, index);
      } else {
        // 如果是内部节点，使用前驱或后继替换
        this._deleteFromNonLeaf(node, index);
      }
    } else {
      // 键值不在当前节点，可能在子节点中
      if (node.isLeaf) {
        return; // 键不存在
      }
      
      // 确保子节点有足够的键值
      if (node.children[index].keys.length <= this.minKeys) {
        this._fillChild(node, index);
      }
      
      // 递归到子节点删除
      if (index >= node.children.length) {
        index--;
      }
      this._delete(node.children[index], key);
    }
  }
  
  // 从叶子节点删除键值
  _deleteFromLeaf(node, index) {
    node.keys.splice(index, 1);
    node.values.splice(index, 1);
  }
  
  // 合并节点 - 关键操作
  _mergeNodes(node, index) {
    const leftChild = node.children[index];
    const rightChild = node.children[index + 1];
    
    // 将父节点的键值下移到左子节点
    leftChild.keys.push(node.keys[index]);
    leftChild.values.push(node.values[index]);
    
    // 合并键值和子节点
    leftChild.keys = leftChild.keys.concat(rightChild.keys);
    leftChild.values = leftChild.values.concat(rightChild.values);
    
    // 如果不是叶子节点，合并子节点
    if (!leftChild.isLeaf) {
      leftChild.children = leftChild.children.concat(rightChild.children);
    }
    
    // 从父节点移除分隔键和右子节点
    node.keys.splice(index, 1);
    node.values.splice(index, 1);
    node.children.splice(index + 1, 1);
  }
  
  // 从兄弟节点借键 - 关键操作
  _borrowFromPrev(node, index) {
    const child = node.children[index];
    const leftSibling = node.children[index - 1];
    
    // 为子节点腾出空间
    child.keys.unshift(node.keys[index - 1]);
    child.values.unshift(node.values[index - 1]);
    
    // 如果不是叶子节点，移动子节点
    if (!child.isLeaf) {
      child.children.unshift(leftSibling.children.pop());
    }
    
    // 更新父节点键值
    node.keys[index - 1] = leftSibling.keys.pop();
    node.values[index - 1] = leftSibling.values.pop();
  }
}
```

</details>

## Curated LeetCode Practice

- [#700 Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/) (Easy)

## Frequently Asked Questions

**Q: What are the time and space complexities of B-Tree?**

B-Tree operates in O(log n) time and O(n) space.

**Q: What is the fastest way for beginners to master B-Tree?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose B-Tree over alternatives?**

Multi-way balanced search tree sized to disk pages, storing keys and payloads in every node to cut I/O. Inside Tree Data Structures workflows, reach for B-Tree whenever you see B 树, B-Tree, b-tree requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with B-Tree?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is B-Tree actually used in real-world software engineering?**

As a core building block of Tree Data Structures, B-Tree powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering B-Tree?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Tree Data Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
