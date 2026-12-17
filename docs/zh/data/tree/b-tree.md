# B 树 (B-Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

B 树（B-Tree），面向磁盘页设计的多路平衡搜索树，每个节点存放多个有序键与真实数据指针，极大压缩树高与磁盘 I/O。它的典型操作复杂度为访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 硬盘为何怕高树

鱼皮之前排查公司后台一条慢查询时，突然冒出一个问题。数据库表里塞了几千万条用户数据，为什么查询一条记录只要几毫秒，换作红黑树直接存硬盘行不行？

算一笔账你就明白了。红黑树每个节点最多只有 2 个分支，存 1000 万条数据，树高大概在 24 层左右。

在内存里跳 24 次指针也就一眨眼的事，可数据放在磁盘上完全不同。机械硬盘每次随机寻道都要花好几毫秒，从根往下做 24 次磁盘读取，查询一条数据就要等上两百毫秒，大促流量一来数据库直接瘫痪。

**内存怕算得慢，磁盘怕读得勤。为了让磁盘读写降到最低，树必须长得「又矮又胖」，这就是 B 树的诞生原因。**

## 把节点撑宽装满一页

红黑树太「瘦高」，是因为每个节点只放 1 个数字、生出 2 个孩子。B 树反其道而行之，让一个节点一次性装下成百上千个有序键，同时长出几百上千个分支。

操作系统从硬盘读取数据，每次最少读取一整页（比如 4 KB 或 16 KB）。B 树特意把节点大小对齐一整页，一次磁盘读取就能把几百个键同时拉进内存，再在内存里二分定位下一跳。

如果每个节点分出 1000 个叉，一棵只有 3 层的 B 树就能存下 10 亿条数据！查询 10 亿条记录最多只要 3 次磁盘读取。

## 亲手推演节点分裂

咱们拿一棵极小的 3 阶 B 树来练手，规定每个节点最多放 `2` 个键、分出 `3` 个孩子，放进第 3 个键就立刻分裂。鱼皮依次插入 `10、20、30、40、50`。

1. 先插入 `10` 和 `20`，根节点变成 `[10, 20]`。
2. 再插入 `30`，挤成 `[10, 20, 30]` 超标！把中间的 `20` 顶成新根，左边拆成 `[10]`，右边拆成 `[30]`。
3. 接着插入 `40`，落进右边变成 `[30, 40]`，合规。
4. 最后插入 `50`，右边挤成 `[30, 40, 50]` 再次分裂，把 `40` 顶进根节点变成 `[20, 40]`，下面挂着 `[10]`、`[30]`、`[50]`。

二叉树是往下长新叶子，B 树是底下塞满了往上顶，只有根撑爆时树高才加 1，所以所有叶子天生永远在同一层！

## 工程实战与排坑

MongoDB 的文档索引、NTFS 和 ext4 文件系统目录管理，底层全靠 B 树家族撑场子。

面试里最常踩的坑，是把 B 树和 MySQL InnoDB 用的 B+ 树混为一谈。标准 B 树内部节点也存完整记录，B+ 树把真实数据全赶到最底层叶子节点并用链表串起来。这样内部节点能塞进更多分支让树更矮，做范围查询时直接沿着叶子链表往右遍历，不用来回爬树。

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

B 树 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 B 树？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 B 树？**

面向磁盘页设计的多路平衡搜索树，每个节点存放多个有序键与真实数据指针，极大压缩树高与磁盘 I/O。在树形结构相关的刷题或工程研发中，当你遇到与 B 树、B-Tree、b-tree 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，B 树 往往是兼顾代码可读性与执行效率的优选方案。

**Q: B 树 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: B 树 在真实后端或前端软件工程中有哪些应用？**

作为树形结构中的基础构建模块，B 树 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 B 树 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「树形结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
