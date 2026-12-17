# B 树 (B-Tree)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

B 树（B-Tree）是面向磁盘页设计的多路平衡搜索树：每个节点存放多个有序键与真实数据指针，极大压缩树高与磁盘 I/O。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**B 树** 属于「树形结构」核心板块。用最通俗的大白话来理解，面向磁盘页设计的多路平衡搜索树：每个节点存放多个有序键与真实数据指针，极大压缩树高与磁盘 I/O。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **B 树**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log n)` | 按位置或键读取元素 |
| 查找（Search） | `O(log n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「B 树、B-Tree、b-tree、多路平衡树」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **B 树** 来打破性能瓶颈。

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

面向磁盘页设计的多路平衡搜索树：每个节点存放多个有序键与真实数据指针，极大压缩树高与磁盘 I/O。在树形结构相关的刷题或工程研发中，当你遇到与 B 树、B-Tree、b-tree 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，B 树 往往是兼顾代码可读性与执行效率的优选方案。

**Q: B 树 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: B 树 在真实后端或前端软件工程中有哪些应用？**

作为树形结构中的基础构建模块，B 树 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 B 树 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「树形结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
