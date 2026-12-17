# B 树 (B-Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

B 树（B-Tree）是面向磁盘页设计的多路平衡搜索树：每个节点存放多个有序键与真实数据指针，极大压缩树高与磁盘 I/O。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**B 树**属于「树形结构」核心板块。用最通俗的话来说：面向磁盘页设计的多路平衡搜索树：每个节点存放多个有序键与真实数据指针，极大压缩树高与磁盘 I/O。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **B 树** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log n)` | 按位置或键读取元素 |
| 查找（Search） | `O(log n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「B 树、B-Tree、b-tree、多路平衡树」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **B 树** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 配套 LeetCode 真题

- [#700 二叉搜索树中的搜索](https://leetcode.cn/problems/search-in-a-binary-search-tree/) (Easy)

## 常见问题 (FAQ)

**Q: B 树 的时间和空间复杂度分别是多少？**

B 树 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 B 树？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 B 树？**

面向磁盘页设计的多路平衡搜索树：每个节点存放多个有序键与真实数据指针，极大压缩树高与磁盘 I/O。 遇到 B 树、B-Tree、b-tree 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: B 树 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
