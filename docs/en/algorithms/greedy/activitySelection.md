# Activity Selection (活动选择与区间调度)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Activity Selection — Sort intervals by end time and always pick the earliest finishing activity to maximize non-overlapping count. It runs in O(n log n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(n log n)` | `O(1)` | `O(n log n)` |

## Start with a Conference Schedule

Suppose a tech conference runs five talks in a single main hall, and several sessions overlap. You want to attend as many full talks as possible without being in two places at once. Picking the maximum number of non-overlapping intervals is the classic **Activity Selection** problem.

## Two Tempting Greedy Rules That Fail

Beginners usually guess two intuitive strategies, and both break easily.

Picking the **earliest start time** fails when an early talk stretches all day from 9 AM to 6 PM, wiping out five shorter talks. Picking the **shortest duration** fails when one tiny session sits right across the boundary between two medium talks, blocking both of them so you attend one talk instead of two.

## Why Earliest Finish Time Always Wins

The optimal greedy rule is wonderfully clean: **sort all activities by their end time ascending, then iterate once and pick every activity whose start time is at least the previous chosen end time**.

Why is this guaranteed to be optimal? Finishing as early as possible leaves the maximum remaining timeline for future talks. Suppose some optimal schedule picked a different first activity with a later finish time; swapping it for our earliest-finishing activity finishes no later, causes zero new conflicts, and keeps the total count identical. This proof technique is known as an **exchange argument**.

## Hand Trace on Five Talks

Take intervals `[1, 4]`, `[3, 5]`, `[0, 6]`, `[5, 7]`, and `[8, 9]` (already sorted by end times `4, 5, 6, 7, 9`).

1. Pick `[1, 4]`. Set `lastEnd = 4`, count = `1`.
2. Inspect `[3, 5]`: `3 < 4` overlaps, skip.
3. Inspect `[0, 6]`: `0 < 4` overlaps, skip.
4. Inspect `[5, 7]`: `5 >= 4` fits cleanly! Pick it, set `lastEnd = 7`, count = `2`.
5. Inspect `[8, 9]`: `8 >= 7` fits cleanly! Pick it, set `lastEnd = 9`, count = `3`.

Sorting dominates the cost at `O(n log n)` time with `O(1)` auxiliary space.

## When to Reach for It

This exact pattern solves LeetCode 435 (Non-overlapping Intervals, where removals equal total minus max kept) and LeetCode 452 (Minimum Arrows to Burst Balloons), as well as room booking and single-machine scheduling.

## Common Coding Pitfalls

Do not confuse sorting keys: **Merge Intervals** sorts by start time, while **Activity Selection** sorts by end time. Also check whether touching endpoints like `[1, 4]` and `[4, 7]` count as overlapping in your specific problem statement. Finally, if activities carry different profit weights and you want maximum total value, greedy fails and you must switch to dynamic programming.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Activity Selection?**

Activity Selection operates in O(n log n) time and O(1) space.

**Q: What is the fastest way for beginners to master Activity Selection?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Activity Selection over alternatives?**

Sort intervals by end time and always pick the earliest finishing activity to maximize non-overlapping count. Inside Greedy Algorithms workflows, reach for Activity Selection whenever you see 活动选择与区间调度, Activity Selection, activitySelection requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Activity Selection?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Activity Selection actually used in real-world software engineering?**

As a core building block of Greedy Algorithms, Activity Selection powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Activity Selection?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Greedy Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
