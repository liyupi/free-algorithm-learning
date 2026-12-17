# 活动选择与区间调度 (Activity Selection)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

活动选择与区间调度（Activity Selection）是按结束时间从小到大排序，优先选最早结束的活动给后面留出最多时间，贪心交换论证典范。时间复杂度为 O(n log n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n log n)` | `O(1)` | `O(n log n)` |

## 一句话建立直觉

**活动选择与区间调度** 属于「贪心算法」核心板块。用最通俗的大白话来理解，按结束时间从小到大排序，优先选最早结束的活动给后面留出最多时间，贪心交换论证典范。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **活动选择与区间调度**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「活动选择与区间调度、Activity Selection、activitySelection、无重叠区间」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **活动选择与区间调度** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def activity_selection(activities):
    # 按照结束时间排序
    activities.sort(key=lambda x: x[1])
    
    # 选择活动列表
    selected = []
    
    # 选择第一个活动
    if activities:
        selected.append(activities[0])
    
    # 最后一个被选中的活动索引
    last_selected = 0
    
    # 贪心选择剩余活动
    for i in range(1, len(activities)):
        # 如果当前活动的开始时间大于等于上一个选择的活动的结束时间
        if activities[i][0] >= activities[last_selected][1]:
            selected.append(activities[i])
            last_selected = i
    
    return selected

# 示例使用
activities = [
    (1, 4), (3, 5), (0, 6), (5, 7), (3, 9),
    (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)
]

selected_activities = activity_selection(activities)
print("选择的活动数量:", len(selected_activities))
print("选择的活动:", selected_activities)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function activitySelection(activities) {
  // 按照结束时间排序
  activities.sort((a, b) => a.finish - b.finish);
  
  // 选择活动列表
  const selected = [];
  
  // 选择第一个活动
  if (activities.length > 0) {
    selected.push(activities[0]);
  }
  
  // 最后一个被选中的活动索引
  let lastSelected = 0;
  
  // 贪心选择剩余活动
  for (let i = 1; i < activities.length; i++) {
    // 如果当前活动的开始时间大于等于上一个选择的活动的结束时间
    if (activities[i].start >= activities[lastSelected].finish) {
      selected.push(activities[i]);
      lastSelected = i;
    }
  }
  
  return selected;
}

// 示例使用
const activities = [
  { start: 1, finish: 4 },
  { start: 3, finish: 5 },
  { start: 0, finish: 6 },
  { start: 5, finish: 7 },
  { start: 3, finish: 9 },
  { start: 5, finish: 9 },
  { start: 6, finish: 10 },
  { start: 8, finish: 11 },
  { start: 8, finish: 12 },
  { start: 2, finish: 14 },
  { start: 12, finish: 16 }
];

const selectedActivities = activitySelection(activities);
console.log("选择的活动数量:", selectedActivities.length);
console.log("选择的活动:", selectedActivities);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Activity Selection
function activitySelection(activities) {
  // 按照结束时间排序
  activities.sort((a, b) => a.finish - b.finish);
  
  // 选择活动列表
  const selected = [];
  
  // 选择第一个活动
  if (activities.length > 0) {
    selected.push(activities[0]);
  }
  
  // 最后一个被选中的活动索引
  let lastSelected = 0;
  
  // 贪心选择剩余活动
  for (let i = 1; i < activities.length; i++) {
    // 如果当前活动的开始时间大于等于上一个选择的活动的结束时间
    if (activities[i].start >= activities[lastSelected].finish) {
      selected.push(activities[i]);
      lastSelected = i;
    }
  }
  
  return selected;
}

// 示例使用
const activities = [
  { start: 1, finish: 4 },
  { start: 3, finish: 5 },
  { start: 0, finish: 6 },
  { start: 5, finish: 7 },
  { start: 3, finish: 9 },
  { start: 5, finish: 9 },
  { start: 6, finish: 10 },
  { start: 8, finish: 11 },
  { start: 8, finish: 12 },
  { start: 2, finish: 14 },
  { start: 12, finish: 16 }
];

const selectedActivities = activitySelection(activities);
console.log("选择的活动数量:", selectedActivities.length);
console.log("选择的活动:", selectedActivities);
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

class Activity {
    int start;
    int finish;
    
    public Activity(int start, int finish) {
        this.start = start;
        this.finish = finish;
    }
    
    @Override
    public String toString() {
        return "(" + start + ", " + finish + ")";
    }
}

public class ActivitySelection {
    public static List<Activity> selectActivities(Activity[] activities) {
        // 按照结束时间排序
        Arrays.sort(activities, Comparator.comparingInt(a -> a.finish));
        
        List<Activity> selected = new ArrayList<>();
        
        // 选择第一个活动
        if (activities.length > 0) {
            selected.add(activities[0]);
        }
        
        // 最后一个被选中的活动索引
        int lastSelected = 0;
        
        // 贪心选择剩余活动
        for (int i = 1; i < activities.length; i++) {
            // 如果当前活动的开始时间大于等于上一个选择的活动的结束时间
            if (activities[i].start >= activities[lastSelected].finish) {
                selected.add(activities[i]);
                lastSelected = i;
            }
        }
        
        return selected;
    }
    
    public static void main(String[] args) {
        Activity[] activities = {
            new Activity(1, 4), new Activity(3, 5), new Activity(0, 6),
            new Activity(5, 7), new Activity(3, 9), new Activity(5, 9),
            new Activity(6, 10), new Activity(8, 11), new Activity(8, 12),
            new Activity(2, 14), new Activity(12, 16)
        };
        
        List<Activity> selected = selectActivities(activities);
        
        System.out.println("选择的活动数量: " + selected.size());
        System.out.print("选择的活动: ");
        for (Activity act : selected) {
            System.out.print(act + " ");
        }
        System.out.println();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <algorithm>

struct Activity {
    int start;
    int finish;
    
    Activity(int s, int f) : start(s), finish(f) {}
    
    // 用于输出的运算符重载
    friend std::ostream& operator<<(std::ostream& os, const Activity& act) {
        os << "(" << act.start << ", " << act.finish << ")";
        return os;
    }
};

std::vector<Activity> selectActivities(std::vector<Activity> activities) {
    // 按照结束时间排序
    std::sort(activities.begin(), activities.end(), 
              [](const Activity& a, const Activity& b) {
                  return a.finish < b.finish;
              });
    
    std::vector<Activity> selected;
    
    // 选择第一个活动
    if (!activities.empty()) {
        selected.push_back(activities[0]);
    }
    
    // 最后一个被选中的活动索引
    int lastSelected = 0;
    
    // 贪心选择剩余活动
    for (int i = 1; i < activities.size(); i++) {
        // 如果当前活动的开始时间大于等于上一个选择的活动的结束时间
        if (activities[i].start >= activities[lastSelected].finish) {
            selected.push_back(activities[i]);
            lastSelected = i;
        }
    }
    
    return selected;
}

int main() {
    std::vector<Activity> activities = {
        {1, 4}, {3, 5}, {0, 6}, {5, 7}, {3, 9},
        {5, 9}, {6, 10}, {8, 11}, {8, 12}, {2, 14}, {12, 16}
    };
    
    std::vector<Activity> selected = selectActivities(activities);
    
    std::cout << "选择的活动数量: " << selected.size() << std::endl;
    std::cout << "选择的活动: ";
    for (const auto& act : selected) {
        std::cout << act << " ";
    }
    std::cout << std::endl;
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "fmt"
    "sort"
)

type Activity struct {
    Start  int
    Finish int
}

func selectActivities(activities []Activity) []Activity {
    // 按照结束时间排序
    sort.Slice(activities, func(i, j int) bool {
        return activities[i].Finish < activities[j].Finish
    })
    
    selected := []Activity{}
    
    // 选择第一个活动
    if len(activities) > 0 {
        selected = append(selected, activities[0])
    }
    
    // 最后一个被选中的活动索引
    lastSelected := 0
    
    // 贪心选择剩余活动
    for i := 1; i < len(activities); i++ {
        // 如果当前活动的开始时间大于等于上一个选择的活动的结束时间
        if activities[i].Start >= activities[lastSelected].Finish {
            selected = append(selected, activities[i])
            lastSelected = i
        }
    }
    
    return selected
}

func main() {
    activities := []Activity{
        {1, 4}, {3, 5}, {0, 6}, {5, 7}, {3, 9},
        {5, 9}, {6, 10}, {8, 11}, {8, 12}, {2, 14}, {12, 16},
    }
    
    selected := selectActivities(activities)
    
    fmt.Printf("选择的活动数量: %d\n", len(selected))
    fmt.Print("选择的活动: ")
    for _, act := range selected {
        fmt.Printf("(%d, %d) ", act.Start, act.Finish)
    }
    fmt.Println()
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>

// 活动结构体
typedef struct {
    int start;
    int finish;
} Activity;

// 用于排序的比较函数
int compare(const void* a, const void* b) {
    Activity* actA = (Activity*)a;
    Activity* actB = (Activity*)b;
    return actA->finish - actB->finish;
}

int selectActivities(Activity activities[], int n, Activity selected[]) {
    // 按照结束时间排序
    qsort(activities, n, sizeof(Activity), compare);
    
    // 选择第一个活动
    int count = 0;
    if (n > 0) {
        selected[count++] = activities[0];
    }
    
    // 最后一个被选中的活动索引
    int lastSelected = 0;
    
    // 贪心选择剩余活动
    for (int i = 1; i < n; i++) {
        // 如果当前活动的开始时间大于等于上一个选择的活动的结束时间
        if (activities[i].start >= activities[lastSelected].finish) {
            selected[count++] = activities[i];
            lastSelected = i;
        }
    }
    
    return count;
}

int main() {
    Activity activities[] = {
        {1, 4}, {3, 5}, {0, 6}, {5, 7}, {3, 9},
        {5, 9}, {6, 10}, {8, 11}, {8, 12}, {2, 14}, {12, 16}
    };
    int n = sizeof(activities) / sizeof(activities[0]);
    
    Activity selected[n]; // 最多选择n个活动
    int selectedCount = selectActivities(activities, n, selected);
    
    printf("选择的活动数量: %d\n", selectedCount);
    printf("选择的活动: ");
    for (int i = 0; i < selectedCount; i++) {
        printf("(%d, %d) ", selected[i].start, selected[i].finish);
    }
    printf("\n");
    
    return 0;
}
```

</details>

## 常见问题 (FAQ)

**Q: 活动选择与区间调度 的时间和空间复杂度分别是多少？**

活动选择与区间调度 的核心时间复杂度为 O(n log n)，空间复杂度为 O(1)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 活动选择与区间调度？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 活动选择与区间调度？**

按结束时间从小到大排序，优先选最早结束的活动给后面留出最多时间，贪心交换论证典范。在贪心算法相关的刷题或工程研发中，当你遇到与 活动选择与区间调度、Activity Selection、activitySelection 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，活动选择与区间调度 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 活动选择与区间调度 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 活动选择与区间调度 在真实后端或前端软件工程中有哪些应用？**

作为贪心算法中的基础构建模块，活动选择与区间调度 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 活动选择与区间调度 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「贪心算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
