# 活动选择与区间调度 (Activity Selection)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

活动选择与区间调度（Activity Selection），按结束时间从小到大排序，优先选最早结束的活动给后面留出最多时间，贪心交换论证典范。它的典型时间复杂度为 O(n log n)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n log n)` | `O(1)` | `O(n log n)` |

## 鱼皮的周末听课难题

周末有一场技术大会，全场只有一间主报告厅。鱼皮拿到日程表一看，今天一共安排了 5 场干货分享，可惜好多场的时间互相撞车了。

因为鱼皮一个人没法分身同时听两场，他想在时间完全不冲突的前提下，尽量多听几场完整的分享。遇到一堆有开始时间、有结束时间的活动，怎么挑出数量最多的一组？这就是贪心算法里最经典的「活动选择」问题。

## 两个会翻车的直觉

零基础同学刚看到这个问题，脑子里通常会蹦出两个特别自然的想法，可它们全都会翻车。

第一种想法是「优先挑最早开始的」。听起来挺合理，万一最早开始的那场分享从早上 9 点一路讲到晚上 6 点呢？你一头扎进去，整整一天就只能听这一场，后面七八场短分享全错过了。

第二种想法是「优先挑时长最短的」。这回确实躲开了马拉松长讲座，可如果有一场 30 分钟的短分享，偏偏横跨在两场 1 小时分享的交界处，选了它反而把前后两场全卡死了，明明能听 2 场变成只听了 1 场。

## 选最早结束才最优

那到底该按什么标准挑呢？正确答案既干脆又漂亮，**把所有活动按「结束时间」从小到大排好序，然后从头往后遍历，只要当前活动的开始时间不早于上一场的结束时间，就立刻选上它**。

为什么这么选一定不会吃亏？道理其实特别好想通。

早早把当前这场听完，你就能把剩下最充裕的时间腾出来留给后面的活动。就算存在某个所谓「神仙最优方案」，它第一场挑了另一场结束得更晚的活动，我们也完全可以把它第一场偷偷替换成结束最早的这一场。替换之后，第一场结束得更早了，绝对不会跟后面的活动撞车，总场次一点都不会减少！

算法里把这种「替换之后绝不会变差」的证明思路，叫做「贪心交换论证」。

## 手算五场分享

假设 5 场分享的时间段分别是 `[1, 4]`、`[3, 5]`、`[0, 6]`、`[5, 7]`、`[8, 9]`。

先把它们按照右端点（结束时间）从小到大排序，巧了，这组数据正好已经按结束时间排好了，依次是 `4、5、6、7、9`。

1. 第 1 场 `[1, 4]` 结束最早，直接选中！记录当前已占用到的时间 `lastEnd = 4`，累计选中 `1` 场。
2. 看 `[3, 5]`，它的开始时间 `3 < 4`，跟上一场撞车，跳过。
3. 看 `[0, 6]`，开始时间 `0 < 4`，照样撞车，跳过。
4. 看 `[5, 7]`，开始时间 `5 >= 4`，时间完美接上！选中它，更新 `lastEnd = 7`，累计选中 `2` 场。
5. 看 `[8, 9]`，开始时间 `8 >= 7`，再次接上！选中它，更新 `lastEnd = 9`，累计选中 `3` 场。

整轮遍历只需要走一遍，主要耗时都在一开始的排序上，总时间复杂度是 `O(n log n)`，额外空间复杂度只需要 `O(1)`。

## 什么时候该用它

只要题目里给了一堆区间，问你「最多能安排多少个互不重叠的区间」，或者反过来问「最少需要删除多少个区间才能让剩下的互不重叠」（LC 435），又或者「用最少数量的箭引爆气球」（LC 452），骨子里全都是同一道活动选择问题。

在真实业务里，单间会议室预约排期、直播间排播表规划，用的也都是这个策略。

## 容易翻车的细节

头号错误是肌肉记忆按左端点（开始时间）排序，写完一跑测试就出错。切记「合并区间」按左端点排序，「挑最多不重叠活动」按右端点排序，千万别搞反。

第二个坑是端点正好贴在一起算不算冲突。比如一场 `[1, 4]`、下一场 `[4, 7]`，活动选择和 LC 435 里认为贴边不算重叠（判断 `start >= lastEnd`），而射气球 LC 452 里贴边算可以一箭双雕（算重叠）。动手前一定要把题意读清楚。

第三个坑是乱用贪心。如果每场分享还附带不同的「价值分数」，你想赚取总分最高、不管场次多少，那按结束时间贪心就彻底失效了，必须升级成「带权区间调度」，改用动态规划加二分查找来解。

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
