# 数组 (Array)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

数组是把相同类型的数据紧挨着放进一整块连续内存里的数据结构，每个位置都带有从 0 开始的编号。它的最大特点是按编号读取和修改都能一步直达，而在头部或中间插入删除元素时则需要移动后面一排数据。

日常写业务代码时的商品列表、排行榜、系统缓冲区和图片像素矩阵，底层几乎全都在用数组。

刚开始学数据结构的同学，最先需要记住的核心直觉就是「内存连续」这四个字。只要把这一点看透，你就能立刻明白数组为什么查得极快、插删偏慢，也能为后面学习链表、栈、队列和哈希表打下最扎实的基础。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

![数组 Whiteboard Diagram](../../../../assets/whiteboard/array-zh.jpg)

## 从一排储物柜认清数组

鱼皮下班去健身房锻炼，门口立着一排编号从 `0` 开始、宽度完全相同的储物柜。记住自己拿的是 `2` 号钥匙之后，鱼皮不用从 `0` 号柜子挨个往后找，迈开步子就能直接走到 `2` 号柜前面打开门。

数组（Array）在计算机内存里的长相和这排储物柜一模一样。操作系统会专门划出一整块**连续不断**的内存区域，把相同类型的数据一个紧挨着一个放进去，而且每个格子占用的字节大小完全相等。

![一排紧挨着的储物柜与连续内存对照](../../../../assets/whiteboard/array-locker-zh.jpg)

举个具体的例子，如果我们定义一个存放 32 位整数的数组，每个整数占 4 个字节，数组起始位置（首地址）在 `0x1000`。那么下标为 `0` 的元素就住在 `0x1000`，下标为 `1` 的元素就住在 `0x1004`，下标为 `2` 的元素自然就住在 `0x1008`。

只要你把下标 `i` 交给计算机，CPU 只需要做一次极其简单的乘法和加法，就能瞬间算出这个元素的准确内存门牌号。

$$\text{地址}(i) = \text{首地址} + i \times \text{单个元素字节数}$$

很多零基础同学第一次写代码都会纳闷，平时数东西都是从 `1` 开始数，为什么编程语言里的数组下标偏偏要从 `0` 开始呢？

答案其实就藏在上面这条公式里。下标本质上表示的是「当前格子距离第一个格子偏离了多少步」。如果从 `0` 开始编号，CPU 直接算 `首地址 + i × 字节数` 就行；要是硬改成从 `1` 开始，CPU 每次读取元素都得多做一次减一运算 `(i - 1)`，在底层高频执行的程序里会白白浪费大量指令周期。

**不管数组里存了 10 个数字还是 1000 万个数字，只要知道下标，读取和修改永远只需要 $O(1)$ 时间。**

## 内存连续带来的两面性

正因为所有元素紧紧挨在一起，数组天生带着两项非常强悍的优势，也伴随一个无法绕开的短板。

![内存连续带来的两面性对照图](../../../../assets/whiteboard/array-cache-queue-zh.jpg)

第一项优势我们已经看到了，按 `arr[i]` 随机访问和修改快到极致。第二项优势在初学阶段很容易被忽略，可到了企业级开发里却极其关键，那就是 **CPU 缓存友好**。

现代 CPU 每次去内存条里搬数据时，并不是只拿孤零零的一个字节，而是会顺手把旁边一整块连续区域（通常是 64 字节，叫做缓存行）一起预加载到高速缓存里。当你顺着数组从前往后遍历时，后面十几个元素早就被 CPU 提前备好在手边了，根本不用反复跑去慢速内存条里取数，所以数组遍历的实际运行速度非常惊人。

不过，凡事都有两面性。连续排布的代价体现在「插入」和「删除」这两个动作上。

你可以把数组想象成奶茶店门口紧挨着排队的人群。如果新来的顾客老老实实排到队尾，前面谁都不用动，耗时就是 $O(1)$。可一旦有人要硬插到队伍最前面或者正中间，他后面那一长串人就全得依次往后退一格，给新人腾出空位。

反过来，如果队伍中间有人突然离开，为了不让内存里留下难看的空洞，后面所有人都得齐刷刷往前补齐一格。遇到数组开头或中间的插删操作，平均要搬动一半元素，最坏情况下要把整个数组全部搬动一遍，时间复杂度也就变成了 $O(n)$。

我们可以把数组常见操作的真实耗时汇总在一起，方便你对照上面互动工坊里的体验加深印象。

| 常见操作 | 底层发生了什么 | 时间复杂度 |
| --- | --- | --- |
| 按下标读取 `arr[i]` | 直接通过首地址加偏移量一步定位 | $O(1)$ |
| 按下标修改 `arr[i] = x` | 定位内存地址后直接覆写新数值 | $O(1)$ |
| 尾部追加元素 | 直接写入数组末尾空闲格子 | 均摊 $O(1)$ |
| 尾部删除元素 | 直接把记录当前长度的变量减一 | $O(1)$ |
| 按值查找（无序数组） | 只能从头到尾逐个比对元素 | $O(n)$ |
| 头部或中间插入 | 插入位置之后的所有元素依次右移一格 | $O(n)$ |
| 头部或中间删除 | 删除位置之后的所有元素依次左移补位 | $O(n)$ |

如果你手里拿的是已经排好序的数组，按值查找就可以配合 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把耗时从 $O(n)$ 一举压到 $O(\log n)$，这也是有序数组在工程里特别受欢迎的重要原因。

## 真实项目里数组都在干什么

不少新手刚学数据结构时，总觉得数组只是做题网站里用来传参数的容器。其实在真实的互联网后端、前端和人工智能工程里，数组几乎无处不在，了解这些场景能帮你快速建立工程直觉。

日常最常见的是业务列表和前端虚拟滚动。你在电商平台刷到的商品流、在 [面试鸭](https://www.mianshiya.com) 浏览的题库列表，后端接口查出来交到前端手里的基本都是数组。当页面需要展示上万条数据时，前端并不会傻傻地把一万个节点全画到屏幕上，而是根据滚动条高度除以单行高度算出起止下标，利用数组 $O(1)$ 切片截取屏幕上能看见的那十几条来渲染，这就是大厂前端高频考点「虚拟列表」的核心原理。

![前端虚拟滚动利用数组下标截取可视区](../../../../assets/whiteboard/array-virtual-list-zh.jpg)

再往底层看，数据库和操作系统的核心缓冲区也离不开数组。MySQL 的 InnoDB 存储引擎读取磁盘数据时，会按 16KB 一整页读进内存里的连续字节数组，操作系统处理网卡数据包和磁盘文件读写也是用连续字节缓冲区，目的就是充分利用顺序读写和 CPU 缓存优势来压低响应延迟。

到了图像音视频和人工智能领域，数组更是绝对的主角。你手机拍下的一张 4K 照片，在计算机眼里就是一个按像素紧密排布的数值数组；而大语言模型在显卡里做训练和推理时，最核心的矩阵乘法底层就是把参数排成高度对齐的连续数值数组，交给 GPU 成千上万个计算核心一口气并行算完。

在高并发后端架构里，像知名开源框架 LMAX Disruptor 和各种高性能消息队列，为了避免在高流量下频繁创建和销毁对象引发垃圾回收卡顿，通常会提前申请好一整块固定长度的数组循环复用，把吞吐量做到单机每秒数百万级。

## 数组和链表总搞混怎么分清

学完数组之后，大家最容易把它和另外两个概念混为一谈。第一个容易混淆的对子是「数组和链表」，第二个是「静态数组和动态数组」。

我们先用一张内存对照图把数组和链表的本质差别彻底看清。

![数组与链表内存布局对比](../../../../assets/whiteboard/array-vs-linked-zh.jpg)

你看图就能一眼明白，数组要求所有元素在物理内存里排排坐，而链表允许每个节点散落在内存的不同角落，彼此靠一根 `next` 指针牵着线。

因此它们俩在性能上刚好互补。如果你的业务主要是频繁按位置查询、遍历统计，或者数据总量比较稳定，优先选用数组准没错，不仅支持 $O(1)$ 下标读取，CPU 缓存命中率也远超链表。反过来，如果你已经握着某个节点的引用，需要在它旁边高频插入删除，而且不关心随机下标访问，链表就能省掉大片元素搬移的开销。想看更细致的面试选型分析，可以顺手读一遍 [数组 vs 链表深度对比](https://algo.codefather.cn/compare/array-vs-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

接下来再分清静态数组和动态数组。像 C 语言里的 `int a[5]`、Java 里的 `int[]` 属于**静态数组**，它们在创建那一刻长度就彻底焊死了，装满之后无法再往里塞第 6 个元素。

平时写业务代码时，我们更常使用的是 Java 的 `ArrayList`、C++ 的 `std::vector`、Go 语言的 `slice`、Python 的 `list` 以及 JavaScript 的 `Array`。这些容器对外表现得像一根可以无限拉长的橡皮筋，它们就是**动态数组**。

## 动态数组是怎么自动变大的

动态数组并没有施展什么魔法，它的底层依然紧紧攥着一个定长的普通静态数组，只不过外层多包了一层「自动换大房子」的管理逻辑。

我们来看看当一个容量为 4 的动态数组已经塞满 `[10, 20, 30, 40]`，此时你又调用 `push(50)` 时，内存里究竟发生了什么。

![动态数组两倍扩容过程](../../../../assets/whiteboard/array-resize-zh.jpg)

由于旧数组后面紧挨着的内存空间可能早被其他程序占用了，动态数组没办法原地拉长，只能老老实实走三步搬家流程。第一步向操作系统申请一块更大的新连续内存，通常是原容量的 1.5 倍或者 2 倍（例如 Java 的 `ArrayList` 按 1.5 倍扩容，C++ `std::vector` 和 Go 小切片常见 2 倍扩容）。第二步把旧数组里的 `10, 20, 30, 40` 逐个拷贝到新空间的前 4 格。第三步释放旧数组占用的内存，再把新来的 `50` 写进下标 `4` 的位置。

看到这里，不少面试官会顺势追问一个经典问题，既然扩容搬家要拷贝全部元素花费 $O(n)$ 时间，为什么教科书都说动态数组尾部追加是**均摊 $O(1)$** 呢？

其实用算总账的方式一算就豁然开朗。假设容量从 1 开始每次翻倍，插入前 8 个元素时，只有在第 2、3、5 次触发了扩容，拷贝次数加起来是 `1 + 2 + 4 = 7` 次，还不到总元素个数 8。扩容一次虽然花了 `n` 步搬家，但它一口气换来了后面连续 `n` 次完全免费、一步直达的尾部追加。把这次搬家开销平摊到每一个元素头上，平均每次尾部追加写入的次数永远小于 3 次，这就是均摊 $O(1)$ 的直观含义。

这里分享两条写企业级代码非常实用的小习惯。第一，如果你提前大致知道要装多少条数据，比如从数据库查 5000 条订单放进列表，一定要在初始化时把容量指定好（如 Java 写 `new ArrayList<>(5000)`，Go 写 `make([]Order, 0, 5000)`，C++ 调用 `reserve(5000)`），这样能直接省掉中途反复申请内存和拷贝数据的性能抖动。第二，动态数组如果支持自动缩容，工程上通常会等元素数量掉到容量的四分之一时再把容量减半，并不会刚掉到一半就立刻动手缩容，这样能避免在临界点反复插入删除触发「刚扩容又缩容」的复杂度震荡。

## 动手实现基础数组与动态数组

光看原理还不够过瘾，亲手从零写出数组的核心代码，你对边界判断、元素搬移方向和内存容量的理解才会彻底落地。我们先从最简单的基础定长数组写起，再顺势把它升级成支持自动扩容的动态数组。

### 1、先写一个基础定长数组

虽然每门编程语言都自带原生数组语法，但在很多底层语言里，定长数组只负责给你划一块固定大小的格子，并不会自动帮你维护「当前装了几个元素」，也不会替你把中间插入和删除时的搬移逻辑写好。

我们可以用三个最基础的成员封装一个简易的定长数组 `MyStaticArray`，也就是固定长度的底层空间 `data`、固定上限 `capacity`，以及记录当前有效元素个数的 `size`。

编写中间插入和删除方法时，有一个零基础同学最容易写反的细节一定要盯紧。往中间下标 `index` 插入新元素时，搬移循环必须**从后往前**逐个右移，否则刚挪过去的值会把后面还没来得及挪的旧值直接覆盖掉。而删除下标 `index` 的元素时，方向刚好相反，必须**从前往后**逐个左移把空洞补上。

![手写数组插入与删除时的搬移方向对比](../../../../assets/whiteboard/array-shift-direction-zh.jpg)

下面这份 `MyStaticArray` 支持直接切换六种主流编程语言阅读，在 JavaScript 标签页点击「运行代码」还能立刻在浏览器里跑一遍自测校验，点击「编辑代码」也能亲手修改数据做实验。

#### 💻 基础定长数组（MyStaticArray）

<details open>
<summary><b>Python</b></summary>

```python
class MyStaticArray:
    def __init__(self, capacity: int = 4):
        self.capacity = capacity
        self.data = [None] * capacity
        self.size = 0

    def get(self, index: int):
        if index < 0 or index >= self.size:
            raise IndexError("下标越界")
        return self.data[index]

    def set(self, index: int, value):
        if index < 0 or index >= self.size:
            raise IndexError("下标越界")
        self.data[index] = value

    def index_of(self, target) -> int:
        for i in range(self.size):
            if self.data[i] == target:
                return i
        return -1

    def insert_at(self, index: int, value):
        if self.size == self.capacity:
            raise OverflowError("数组已满，定长数组无法继续插入")
        if index < 0 or index > self.size:
            raise IndexError("插入位置越界")
        # 从后往前右移，防止覆盖旧数据
        for i in range(self.size, index, -1):
            self.data[i] = self.data[i - 1]
        self.data[index] = value
        self.size += 1

    def remove_at(self, index: int):
        if index < 0 or index >= self.size:
            raise IndexError("删除位置越界")
        removed = self.data[index]
        # 从前往后左移补位
        for i in range(index, self.size - 1):
            self.data[i] = self.data[i + 1]
        self.size -= 1
        self.data[self.size] = None
        return removed
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyStaticArray {
  constructor(capacity = 4) {
    this.capacity = capacity;
    this.data = new Array(capacity);
    this.size = 0;
  }

  // O(1) 按下标读取
  get(index) {
    if (index < 0 || index >= this.size) throw new RangeError("下标越界");
    return this.data[index];
  }

  // O(1) 按下标修改
  set(index, value) {
    if (index < 0 || index >= this.size) throw new RangeError("下标越界");
    this.data[index] = value;
  }

  // O(n) 顺序查找
  indexOf(target) {
    for (let i = 0; i < this.size; i++) {
      if (this.data[i] === target) return i;
    }
    return -1;
  }

  // O(n) 中间插入：从后往前右移，防止覆盖旧数据
  insertAt(index, value) {
    if (this.size === this.capacity) throw new Error("数组已满，定长数组无法继续插入");
    if (index < 0 || index > this.size) throw new RangeError("插入位置越界");
    for (let i = this.size; i > index; i--) {
      this.data[i] = this.data[i - 1];
    }
    this.data[index] = value;
    this.size++;
  }

  // O(n) 中间删除：从前往后左移补位
  removeAt(index) {
    if (index < 0 || index >= this.size) throw new RangeError("删除位置越界");
    const removed = this.data[index];
    for (let i = index; i < this.size - 1; i++) {
      this.data[i] = this.data[i + 1];
    }
    this.data[--this.size] = undefined;
    return removed;
  }

  toArray() {
    return this.data.slice(0, this.size);
  }
}

// 运行演示与自测
const arr = new MyStaticArray(4);
arr.insertAt(0, 10);
arr.insertAt(1, 30);
arr.insertAt(1, 20);
console.log("插入后数组:", arr.toArray(), "查找 20 下标:", arr.indexOf(20));
console.log("删除下标 1:", arr.removeAt(1), "剩余:", arr.toArray());
console.log(arr.get(0) === 10 && arr.get(1) === 30 ? "✅ 基础定长数组运行通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyStaticArray<T> {
  private data: (T | undefined)[];
  public size = 0;

  constructor(public readonly capacity: number = 4) {
    this.data = new Array<T | undefined>(capacity);
  }

  get(index: number): T {
    if (index < 0 || index >= this.size) throw new RangeError("Index out of bounds");
    return this.data[index] as T;
  }

  set(index: number, value: T): void {
    if (index < 0 || index >= this.size) throw new RangeError("Index out of bounds");
    this.data[index] = value;
  }

  indexOf(target: T): number {
    for (let i = 0; i < this.size; i++) {
      if (this.data[i] === target) return i;
    }
    return -1;
  }

  insertAt(index: number, value: T): void {
    if (this.size === this.capacity) throw new Error("Static array is full");
    if (index < 0 || index > this.size) throw new RangeError("Insert index out of bounds");
    for (let i = this.size; i > index; i--) {
      this.data[i] = this.data[i - 1];
    }
    this.data[index] = value;
    this.size++;
  }

  removeAt(index: number): T {
    if (index < 0 || index >= this.size) throw new RangeError("Delete index out of bounds");
    const removed = this.data[index] as T;
    for (let i = index; i < this.size - 1; i++) {
      this.data[i] = this.data[i + 1];
    }
    this.data[--this.size] = undefined;
    return removed;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MyStaticArray {
    private final int[] data;
    private int size = 0;

    public MyStaticArray(int capacity) {
        this.data = new int[capacity];
    }

    public int get(int index) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException("下标越界");
        return data[index];
    }

    public void set(int index, int value) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException("下标越界");
        data[index] = value;
    }

    public int indexOf(int target) {
        for (int i = 0; i < size; i++) {
            if (data[i] == target) return i;
        }
        return -1;
    }

    public void insertAt(int index, int value) {
        if (size == data.length) throw new IllegalStateException("数组已满，无法继续插入");
        if (index < 0 || index > size) throw new IndexOutOfBoundsException("插入位置越界");
        // 从后往前右移
        for (int i = size; i > index; i--) {
            data[i] = data[i - 1];
        }
        data[index] = value;
        size++;
    }

    public int removeAt(int index) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException("删除位置越界");
        int removed = data[index];
        // 从前往后左移补位
        for (int i = index; i < size - 1; i++) {
            data[i] = data[i + 1];
        }
        size--;
        return removed;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stdexcept>

class MyStaticArray {
    int* data;
    int capacity;
    int size = 0;

public:
    explicit MyStaticArray(int cap = 4) : data(new int[cap]), capacity(cap) {}
    ~MyStaticArray() { delete[] data; }

    int get(int index) const {
        if (index < 0 || index >= size) throw std::out_of_range("Index out of bounds");
        return data[index];
    }

    void set(int index, int value) {
        if (index < 0 || index >= size) throw std::out_of_range("Index out of bounds");
        data[index] = value;
    }

    int indexOf(int target) const {
        for (int i = 0; i < size; ++i) {
            if (data[i] == target) return i;
        }
        return -1;
    }

    void insertAt(int index, int value) {
        if (size == capacity) throw std::overflow_error("Static array is full");
        if (index < 0 || index > size) throw std::out_of_range("Insert index out of bounds");
        for (int i = size; i > index; --i) data[i] = data[i - 1];
        data[index] = value;
        ++size;
    }

    int removeAt(int index) {
        if (index < 0 || index >= size) throw std::out_of_range("Delete index out of bounds");
        int removed = data[index];
        for (int i = index; i < size - 1; ++i) data[i] = data[i + 1];
        --size;
        return removed;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "errors"

type MyStaticArray struct {
	data     []int
	capacity int
	size     int
}

func NewStaticArray(cap int) *MyStaticArray {
	return &MyStaticArray{data: make([]int, cap), capacity: cap}
}

func (a *MyStaticArray) Get(index int) (int, error) {
	if index < 0 || index >= a.size {
		return 0, errors.New("index out of bounds")
	}
	return a.data[index], nil
}

func (a *MyStaticArray) IndexOf(target int) int {
	for i := 0; i < a.size; i++ {
		if a.data[i] == target {
			return i
		}
	}
	return -1
}

func (a *MyStaticArray) InsertAt(index, value int) error {
	if a.size == a.capacity {
		return errors.New("static array is full")
	}
	if index < 0 || index > a.size {
		return errors.New("insert index out of bounds")
	}
	for i := a.size; i > index; i-- {
		a.data[i] = a.data[i-1]
	}
	a.data[index] = value
	a.size++
	return nil
}

func (a *MyStaticArray) RemoveAt(index int) (int, error) {
	if index < 0 || index >= a.size {
		return 0, errors.New("delete index out of bounds")
	}
	removed := a.data[index]
	for i := index; i < a.size-1; i++ {
		a.data[i] = a.data[i+1]
	}
	a.size--
	return removed, nil
}
```

</details>


把这段基础定长数组看明白之后，你会立刻发现一个绕不开的限制。定长数组一旦触发 `this.size === this.capacity` 就只能报错拒收新数据，平时写业务代码肯定不够用。

### 2、再升级成自动扩容的动态数组

其实从基础定长数组进化成 Java `ArrayList` 或 C++ `std::vector` 同款的动态数组，核心只差一个 `_resize` 搬家方法。当 `this.size === this.capacity` 时，程序不再抛出满容异常，而是自动申请 2 倍大的新数组把旧数据搬过去，顺便在删除元素跌破四分之一容量时缩容一半。

#### 💻 自动扩容动态数组（MyDynamicArray）

<details open>
<summary><b>Python</b></summary>

```python
class MyDynamicArray:
    def __init__(self, initial_capacity: int = 4):
        self.capacity = max(1, initial_capacity)
        self.data = [None] * self.capacity
        self.size = 0

    def _resize(self, new_capacity: int):
        next_data = [None] * new_capacity
        for i in range(self.size):
            next_data[i] = self.data[i]
        self.data = next_data
        self.capacity = new_capacity

    def get(self, index: int):
        if index < 0 or index >= self.size:
            raise IndexError("下标越界")
        return self.data[index]

    def push(self, value):
        if self.size == self.capacity:
            self._resize(self.capacity * 2)
        self.data[self.size] = value
        self.size += 1

    def insert_at(self, index: int, value):
        if index < 0 or index > self.size:
            raise IndexError("插入位置越界")
        if self.size == self.capacity:
            self._resize(self.capacity * 2)
        for i in range(self.size, index, -1):
            self.data[i] = self.data[i - 1]
        self.data[index] = value
        self.size += 1

    def remove_at(self, index: int):
        if index < 0 or index >= self.size:
            raise IndexError("删除位置越界")
        removed = self.data[index]
        for i in range(index, self.size - 1):
            self.data[i] = self.data[i + 1]
        self.size -= 1
        self.data[self.size] = None
        if 0 < self.size <= self.capacity // 4 and self.capacity > 4:
            self._resize(self.capacity // 2)
        return removed
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyDynamicArray {
  constructor(initialCapacity = 4) {
    this.capacity = Math.max(1, initialCapacity);
    this.data = new Array(this.capacity);
    this.size = 0;
  }

  get(index) {
    if (index < 0 || index >= this.size) throw new RangeError("下标越界");
    return this.data[index];
  }

  _resize(newCapacity) {
    console.log(`[动态数组搬家] 容量 ${this.capacity} -> ${newCapacity}，搬移 ${this.size} 个元素`);
    const nextData = new Array(newCapacity);
    for (let i = 0; i < this.size; i++) nextData[i] = this.data[i];
    this.data = nextData;
    this.capacity = newCapacity;
  }

  // 均摊 O(1) 尾部追加，满容时触发 2 倍扩容
  push(value) {
    if (this.size === this.capacity) this._resize(this.capacity * 2);
    this.data[this.size++] = value;
  }

  insertAt(index, value) {
    if (index < 0 || index > this.size) throw new RangeError("插入位置越界");
    if (this.size === this.capacity) this._resize(this.capacity * 2);
    for (let i = this.size; i > index; i--) this.data[i] = this.data[i - 1];
    this.data[index] = value;
    this.size++;
  }

  removeAt(index) {
    if (index < 0 || index >= this.size) throw new RangeError("删除位置越界");
    const removed = this.data[index];
    for (let i = index; i < this.size - 1; i++) this.data[i] = this.data[i + 1];
    this.data[--this.size] = undefined;
    // 跌到四分之一再缩容一半，防止在临界点反复震荡
    if (this.size > 0 && this.size <= Math.floor(this.capacity / 4) && this.capacity > 4) {
      this._resize(Math.floor(this.capacity / 2));
    }
    return removed;
  }

  toArray() {
    return this.data.slice(0, this.size);
  }
}

// 运行演示与自测（你可以点「编辑代码」试着新增 pop() 方法！）
const dyn = new MyDynamicArray(4);
[10, 20, 30, 40, 50].forEach((n) => dyn.push(n)); // 第 5 个元素触发 4 -> 8 扩容
dyn.insertAt(1, 15);
const removed = dyn.removeAt(2);
console.log("删除", removed, "后内容:", dyn.toArray(), "当前容量:", dyn.capacity);
console.log(dyn.get(1) === 15 && dyn.size === 5 && dyn.capacity === 8 ? "✅ 动态数组扩容与增删全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyDynamicArray<T> {
  private data: (T | undefined)[];
  public capacity: number;
  public size = 0;

  constructor(initialCapacity = 4) {
    this.capacity = Math.max(1, initialCapacity);
    this.data = new Array<T | undefined>(this.capacity);
  }

  private resize(newCapacity: number): void {
    const nextData = new Array<T | undefined>(newCapacity);
    for (let i = 0; i < this.size; i++) nextData[i] = this.data[i];
    this.data = nextData;
    this.capacity = newCapacity;
  }

  get(index: number): T {
    if (index < 0 || index >= this.size) throw new RangeError("Index out of bounds");
    return this.data[index] as T;
  }

  push(value: T): void {
    if (this.size === this.capacity) this.resize(this.capacity * 2);
    this.data[this.size++] = value;
  }

  insertAt(index: number, value: T): void {
    if (index < 0 || index > this.size) throw new RangeError("Insert index out of bounds");
    if (this.size === this.capacity) this.resize(this.capacity * 2);
    for (let i = this.size; i > index; i--) this.data[i] = this.data[i - 1];
    this.data[index] = value;
    this.size++;
  }

  removeAt(index: number): T {
    if (index < 0 || index >= this.size) throw new RangeError("Delete index out of bounds");
    const removed = this.data[index] as T;
    for (let i = index; i < this.size - 1; i++) this.data[i] = this.data[i + 1];
    this.data[--this.size] = undefined;
    if (this.size > 0 && this.size <= Math.floor(this.capacity / 4) && this.capacity > 4) {
      this.resize(Math.floor(this.capacity / 2));
    }
    return removed;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MyDynamicArray {
    private int[] data;
    private int size = 0;

    public MyDynamicArray(int initialCapacity) {
        this.data = new int[Math.max(1, initialCapacity)];
    }

    private void resize(int newCapacity) {
        int[] nextData = new int[newCapacity];
        System.arraycopy(data, 0, nextData, 0, size);
        data = nextData;
    }

    public int get(int index) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException("下标越界");
        return data[index];
    }

    public void push(int value) {
        if (size == data.length) resize(data.length * 2);
        data[size++] = value;
    }

    public void insertAt(int index, int value) {
        if (index < 0 || index > size) throw new IndexOutOfBoundsException("插入位置越界");
        if (size == data.length) resize(data.length * 2);
        for (int i = size; i > index; i--) data[i] = data[i - 1];
        data[index] = value;
        size++;
    }

    public int removeAt(int index) {
        if (index < 0 || index >= size) throw new IndexOutOfBoundsException("删除位置越界");
        int removed = data[index];
        for (int i = index; i < size - 1; i++) data[i] = data[i + 1];
        size--;
        if (size > 0 && size <= data.length / 4 && data.length > 4) {
            resize(data.length / 2);
        }
        return removed;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <stdexcept>

class MyDynamicArray {
    int* data;
    int capacity;
    int size = 0;

    void resize(int newCap) {
        int* nextData = new int[newCap];
        for (int i = 0; i < size; ++i) nextData[i] = data[i];
        delete[] data;
        data = nextData;
        capacity = newCap;
    }

public:
    explicit MyDynamicArray(int initialCap = 4)
        : data(new int[std::max(1, initialCap)]), capacity(std::max(1, initialCap)) {}
    ~MyDynamicArray() { delete[] data; }

    int get(int index) const {
        if (index < 0 || index >= size) throw std::out_of_range("Index out of bounds");
        return data[index];
    }

    void push(int value) {
        if (size == capacity) resize(capacity * 2);
        data[size++] = value;
    }

    void insertAt(int index, int value) {
        if (index < 0 || index > size) throw std::out_of_range("Insert index out of bounds");
        if (size == capacity) resize(capacity * 2);
        for (int i = size; i > index; --i) data[i] = data[i - 1];
        data[index] = value;
        ++size;
    }

    int removeAt(int index) {
        if (index < 0 || index >= size) throw std::out_of_range("Delete index out of bounds");
        int removed = data[index];
        for (int i = index; i < size - 1; ++i) data[i] = data[i + 1];
        --size;
        if (size > 0 && size <= capacity / 4 && capacity > 4) resize(capacity / 2);
        return removed;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "errors"

type MyDynamicArray struct {
	data []int
	size int
}

func NewDynamicArray(initialCap int) *MyDynamicArray {
	if initialCap < 1 {
		initialCap = 4
	}
	return &MyDynamicArray{data: make([]int, initialCap)}
}

func (a *MyDynamicArray) resize(newCap int) {
	nextData := make([]int, newCap)
	copy(nextData, a.data[:a.size])
	a.data = nextData
}

func (a *MyDynamicArray) Push(value int) {
	if a.size == len(a.data) {
		a.resize(len(a.data) * 2)
	}
	a.data[a.size] = value
	a.size++
}

func (a *MyDynamicArray) InsertAt(index, value int) error {
	if index < 0 || index > a.size {
		return errors.New("insert index out of bounds")
	}
	if a.size == len(a.data) {
		a.resize(len(a.data) * 2)
	}
	for i := a.size; i > index; i-- {
		a.data[i] = a.data[i-1]
	}
	a.data[index] = value
	a.size++
	return nil
}

func (a *MyDynamicArray) RemoveAt(index int) (int, error) {
	if index < 0 || index >= a.size {
		return 0, errors.New("delete index out of bounds")
	}
	removed := a.data[index]
	for i := index; i < a.size-1; i++ {
		a.data[i] = a.data[i+1]
	}
	a.size--
	if a.size > 0 && a.size <= len(a.data)/4 && len(a.data) > 4 {
		a.resize(len(a.data) / 2)
	}
	return removed, nil
}
```

</details>


你看，复用基础定长数组的搬移逻辑后，动态数组真正新增的只有二十多行扩容和缩容代码，脉络一下子就清清楚楚。你可以直接在上面的代码块里点「运行代码」观察扩容日志，也可以点「编辑代码」试着自己动手补上一个 `pop()` 方法再跑一遍验证。

## 刷题和工程里常见的数组变种

吃透基础的一维数组和动态数组之后，你会在实际开发和面试刷题中频繁碰到几款基于数组进化出来的实用变种。

第一种是**二维数组与矩阵**，比如游戏地图、棋盘状态和图像网格。在底层内存里，二维数组并不是立体存放的，大多数语言会采用「行优先」的方式把第 0 行、第 1 行、第 2 行依次首尾相连铺平成一长条连续内存。正因为如此，你在写双重循环遍历大矩阵时，外层循环按行、内层循环按列顺着内存走，往往能比反过来按列跳着遍历快出好几倍。

![二维矩阵按行优先铺平与遍历缓存对比](../../../../assets/whiteboard/array-2d-rowmajor-zh.jpg)

第二种是**环形数组（循环缓冲区）**。普通数组只要一删头部元素就得整体搬移耗时 $O(n)$，而环形数组只加了一个 `head` 队头指针，每次移动下标时对容量取模 `(index + 1) % capacity`，把数组的头和尾在逻辑上弯成一个圆环。这样一来队头出队和队尾入队统统变成 $O(1)$，不需要移动任何元素，这就是 [循环队列](https://algo.codefather.cn/data/linear/circularQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和高频消息队列的底层核心。

![环形数组通过取模实现首尾相连与不搬移出队](../../../../assets/whiteboard/array-ring-buffer-zh.jpg)

第三种是**定型数组与位图（BitSet）**。普通高级语言的数组里常常存着一层对象引用，既占内存又多一次寻址。当你处理海量整数去重、音视频二进制流或者网络协议包时，使用 JavaScript 的 `Int32Array`、`Uint8Array` 或者 C++ 和 Redis 里的位图结构，可以把紧凑的字节甚至单个比特直接压进连续数组里，内存消耗能直降好几倍。

![位图用单个比特压缩状态与普通数组内存对比](../../../../assets/whiteboard/array-bitset-zh.jpg)

第四种是刷题提速必备的**前缀和与差分数组**。它们通过在原数组基础上多维护一个预处理数组，把原本每次都要重新遍历的「区间求和」和「区间批量加减」直接加速到 $O(1)$。等你学完基础线性结构，再去攻克 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [差分数组](https://algo.codefather.cn/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 会觉得格外顺手。

![前缀和与差分数组实现区间求和与批量修改](../../../../assets/whiteboard/array-prefix-diff-zh.jpg)

## 学完数组后推荐继续学什么

数据结构和算法最怕东看一篇、西刷一题，趁着脑海里对连续内存的画面感还热乎，推荐你沿着下面这条顺滑的路线继续往下闯关。

第一步马上学习 [单向链表](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把连续数组和分散指针放在一起对照体验，你会真正明白什么叫「没有绝对完美的数据结构，只有贴合场景的取舍」。

第二步顺势解锁数组面试题最核心的两把万能钥匙，也就是 [双指针技巧](https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [滑动窗口](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。面试里八成以上的数组和字符串中等题，其实都是在数组下标上玩转左右两个指针。

第三步直接动手刷两道下方关联的入门真题巩固手感。先做 [两数之和](https://algo.codefather.cn/problems/1-two-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体验数组配合哈希表提速的快感，再做 [移动零](https://algo.codefather.cn/problems/283-move-zeroes?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 亲手练熟双指针原地移动数组元素，这一节就算彻底通关了。

## 配套 LeetCode 真题

- [#1 两数之和](https://leetcode.cn/problems/two-sum/) (Easy)
- [#283 移动零](https://leetcode.cn/problems/move-zeroes/) (Easy)
- [#53 最大子数组和](https://leetcode.cn/problems/maximum-subarray/) (Medium)
- [#56 合并区间](https://leetcode.cn/problems/merge-intervals/) (Medium)
- [#189 轮转数组](https://leetcode.cn/problems/rotate-array/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么几乎所有主流编程语言的数组下标都从 0 开始，不从 1 开始？**

数组下标在底层本质上代表「偏移量」，也就是距离第一个元素跨过了几格。从 0 开始时，CPU 寻址公式是 首地址 + i × 单个元素字节数；如果改成从 1 开始，每次访问都要多算一次减一操作 (i - 1)，在高频循环里会产生不必要的指令开销，同时也会让指针运算和切片区间计算变得更繁琐。

**Q: 静态数组和动态数组到底有什么区别，平时写项目该用哪一个？**

静态数组在创建时就固定了长度，装满不能扩容，优点是没有任何额外封装开销，适合长度完全确定的底层场景（如定长协议头、固定大小缓冲区）。动态数组（如 Java ArrayList、C++ std::vector、Go slice）底层同样是连续静态数组，但自带自动倍增扩容功能。日常业务开发九成以上场景直接使用动态数组即可，只要在已知大致数量时顺手预设初始容量，就能兼顾灵活和高性能。

**Q: 动态数组扩容为什么大多选择 1.5 倍或 2 倍，怎么不每次满了只多加 1 格或 10 格？**

如果每次满了只固定多加 1 格或 10 格，插入 n 个元素会触发 O(n) 次扩容搬家，总拷贝次数会飙升到 1 + 2 + ... + n，也就是 O(n²)，均摊每次追加直接退化成 O(n)。只有按固定倍数（如 1.5 倍或 2 倍）成比例扩容，扩容间隔才会越来越宽，总拷贝量被严格压在 O(n) 以内，均摊每次尾部追加才稳稳保持 O(1)。

**Q: 为什么遍历同一个大型二维数组时，按行遍历往往比按列遍历快好几倍？**

大多数编程语言（C、C++、Java、Go、Python 等）在物理内存里采用「行优先」顺序存放二维数组，同一行的元素紧挨在一起。按行遍历能顺着内存地址连续读取，CPU 缓存行一次预取就能命中后面好多格；而按列遍历每次都要跳过一整行的跨度去取数，频繁触发缓存未命中（Cache Miss），自然慢出一大截。

**Q: JavaScript 和 Python 里的数组什么类型都能混着塞，它们底层还是连续内存吗？**

是的，只不过里面连续存放的通常是「指向真实对象的指针（引用）」，并不会把不同大小的对象本体直接硬塞在一起。由于每个指针占用的字节数完全相同，所以依然满足 O(1) 按下标寻址。如果你在 JavaScript 里只存纯数字，V8 引擎还会进一步优化成紧密连续的数值数组；若需要极致内存压缩，还可以直接使用 Int32Array 等定型数组。

**Q: 零基础同学刷大厂算法面试题，关于数组应该优先练哪几个高频套路？**

建议按投入产出比从高到低依次吃透四个套路，分别是双指针（解决原地去重、移动零和三数之和）、滑动窗口（解决连续子数组和子串极值）、前缀和与差分（解决高频区间求和与批量修改），以及有序数组上的二分查找。把这四个套路搭配下方推荐的 Hot 100 真题练熟，面试里绝大多数数组题都能快速找到切入点。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
