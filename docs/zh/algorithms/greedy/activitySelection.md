# 活动选择与区间调度 (Activity Selection)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

活动选择与区间调度（Activity Selection）是按结束时间从小到大排序，优先选最早结束的活动给后面留出最多时间，贪心交换论证典范。时间复杂度为 O(n log n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n log n)` | `O(1)` | `O(n log n)` |

## 一句话建立直觉

**活动选择与区间调度**属于「贪心算法」核心板块。用最通俗的话来说：按结束时间从小到大排序，优先选最早结束的活动给后面留出最多时间，贪心交换论证典范。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **活动选择与区间调度** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「活动选择与区间调度、Activity Selection、activitySelection、无重叠区间」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **活动选择与区间调度** 能否把瓶颈降维打击。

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

活动选择与区间调度 的核心时间复杂度为 O(n log n)，空间复杂度为 O(1)。

**Q: 零基础怎么最快掌握 活动选择与区间调度？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 活动选择与区间调度？**

按结束时间从小到大排序，优先选最早结束的活动给后面留出最多时间，贪心交换论证典范。 遇到 活动选择与区间调度、Activity Selection、activitySelection 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 活动选择与区间调度 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
