# 任务调度器 (Task Scheduler)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/greedy/taskScheduling?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/taskScheduling?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

任务调度器（Task Scheduler）是用最大频次任务的冷却槽位构造全局排程下界，O(n) 解决带冷却时间的 CPU 调度。时间复杂度为 O(n)，空间复杂度为 O(1)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n)` | `O(1)` | `O(n)` |

## 一句话建立直觉

**任务调度器**属于「贪心算法」核心板块。用最通俗的话来说：用最大频次任务的冷却槽位构造全局排程下界，O(n) 解决带冷却时间的 CPU 调度。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **任务调度器** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(1)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「任务调度器、Task Scheduler、taskScheduling、CPU冷却调度」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **任务调度器** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
# 任务调度问题 - 核心逻辑
def task_scheduler(tasks):
    """
    解决任务调度问题

    参数:
        tasks: 任务列表，每个任务是一个包含 'processingTime'、'deadline' 和 'priority' 键的字典。

    返回:
        包含调度结果和统计信息的字典
    """
    if not tasks:
        return {
            "scheduled_tasks": [],
            "total_delay": 0,
            "max_delay": 0,
            "average_delay": 0
        }

    # 1. 按截止时间、优先级、处理时间排序
    sorted_tasks = sorted(tasks, key=lambda t: (t['deadline'], -t['priority'], t['processingTime']))

    scheduled_tasks = []
    current_time = 0
    total_delay = 0
    max_delay = 0

    # 2. 遍历排序后的任务
    for task in sorted_tasks:
        scheduled_tasks.append(task)
        
        # 3. 计算完成时间和延迟
        completion_time = current_time + task['processingTime']
        delay = max(0, completion_time - task['deadline'])
        
        # 4. 更新统计信息
        total_delay += delay
        max_delay = max(max_delay, delay)
        current_time = completion_time

    # 5. 计算平均延迟
    average_delay = total_delay / len(scheduled_tasks) if scheduled_tasks else 0

    return {
        "scheduled_tasks": scheduled_tasks,
        "total_delay": total_delay,
        "max_delay": max_delay, 
        "average_delay": average_delay
    }
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 任务调度问题 - 核心逻辑 (无可视化步骤)
 * @param {Array<Object>} tasks - 任务列表 [{processingTime, deadline, priority}, ...]
 * @returns {Object} 调度结果、延迟信息等
 */
function taskScheduler(tasks) {
  if (!tasks || tasks.length === 0) {
    return { scheduledTasks: [], totalDelay: 0, maxDelay: 0, averageDelay: 0 };
  }

  // 1. 按截止时间、优先级、处理时间排序
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.deadline !== b.deadline) {
      return a.deadline - b.deadline; // EDD策略
    } else if (a.priority !== b.priority) {
      return b.priority - a.priority; // 高优先级优先
    } else {
      return a.processingTime - b.processingTime; // SPT策略
    }
  });

  // 2. 按排序结果执行任务
  const scheduledTasks = [];
  let currentTime = 0;
  let totalDelay = 0;
  let maxDelay = 0;

  // 3. 遍历排序后的任务
  for (let i = 0; i < sortedTasks.length; i++) {
    const task = sortedTasks[i];
    scheduledTasks.push(task);
    
    // 4. 计算完成时间和延迟
    const completionTime = currentTime + task.processingTime;
    const delay = Math.max(0, completionTime - task.deadline);
    
    // 5. 更新统计信息
    totalDelay += delay;
    maxDelay = Math.max(maxDelay, delay);
    currentTime = completionTime;
  }

  return {
    scheduledTasks,
    totalDelay,
    maxDelay,
    averageDelay: totalDelay / scheduledTasks.length
  };
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Task Scheduler
/**
 * 任务调度问题 - 核心逻辑 (无可视化步骤)
 * @param {Array<Object>} tasks - 任务列表 [{processingTime, deadline, priority}, ...]
 * @returns {Object} 调度结果、延迟信息等
 */
function taskScheduler(tasks) {
  if (!tasks || tasks.length === 0) {
    return { scheduledTasks: [], totalDelay: 0, maxDelay: 0, averageDelay: 0 };
  }

  // 1. 按截止时间、优先级、处理时间排序
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.deadline !== b.deadline) {
      return a.deadline - b.deadline; // EDD策略
    } else if (a.priority !== b.priority) {
      return b.priority - a.priority; // 高优先级优先
    } else {
      return a.processingTime - b.processingTime; // SPT策略
    }
  });

  // 2. 按排序结果执行任务
  const scheduledTasks = [];
  let currentTime = 0;
  let totalDelay = 0;
  let maxDelay = 0;

  // 3. 遍历排序后的任务
  for (let i = 0; i < sortedTasks.length; i++) {
    const task = sortedTasks[i];
    scheduledTasks.push(task);
    
    // 4. 计算完成时间和延迟
    const completionTime = currentTime + task.processingTime;
    const delay = Math.max(0, completionTime - task.deadline);
    
    // 5. 更新统计信息
    totalDelay += delay;
    maxDelay = Math.max(maxDelay, delay);
    currentTime = completionTime;
  }

  return {
    scheduledTasks,
    totalDelay,
    maxDelay,
    averageDelay: totalDelay / scheduledTasks.length
  };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Task {
    String name;
    int processingTime;
    int deadline;
    int priority;
    
    public Task(String name, int processingTime, int deadline, int priority) {
        this.name = name;
        this.processingTime = processingTime;
        this.deadline = deadline;
        this.priority = priority;
    }
    
    @Override
    public String toString() {
        return name + " (PT:" + processingTime + ", DL:" + deadline + ", P:" + priority + ")";
    }
}

class ScheduleResult {
    List<Task> scheduledTasks;
    int totalDelay;
    int maxDelay;
    double averageDelay;
    
    public ScheduleResult(List<Task> scheduledTasks, int totalDelay, int maxDelay, double averageDelay) {
        this.scheduledTasks = scheduledTasks;
        this.totalDelay = totalDelay;
        this.maxDelay = maxDelay;
        this.averageDelay = averageDelay;
    }
}

public class TaskScheduler {
    public static ScheduleResult scheduleTasks(List<Task> tasks) {
        if (tasks == null || tasks.isEmpty()) {
            return new ScheduleResult(new ArrayList<>(), 0, 0, 0.0);
        }
        
        // 1. 按截止时间、优先级、处理时间排序
        List<Task> sortedTasks = new ArrayList<>(tasks);
        Collections.sort(sortedTasks, (a, b) -> {
            if (a.deadline != b.deadline) {
                return a.deadline - b.deadline; // EDD策略
            } else if (a.priority != b.priority) {
                return b.priority - a.priority; // 高优先级优先
            } else {
                return a.processingTime - b.processingTime; // SPT策略
            }
        });
        
        // 2. 按排序结果执行任务
        List<Task> scheduledTasks = new ArrayList<>();
        int currentTime = 0;
        int totalDelay = 0;
        int maxDelay = 0;
        
        // 3. 遍历排序后的任务
        for (Task task : sortedTasks) {
            scheduledTasks.add(task);
            
            // 4. 计算完成时间和延迟
            int completionTime = currentTime + task.processingTime;
            int delay = Math.max(0, completionTime - task.deadline);
            
            // 5. 更新统计信息
            totalDelay += delay;
            maxDelay = Math.max(maxDelay, delay);
            currentTime = completionTime;
        }
        
        // 6. 计算平均延迟
        double averageDelay = scheduledTasks.isEmpty() ? 0 : (double) totalDelay / scheduledTasks.size();
        
        return new ScheduleResult(scheduledTasks, totalDelay, maxDelay, averageDelay);
    }
    
    public static void main(String[] args) {
        List<Task> tasks = Arrays.asList(
            new Task("任务A", 5, 15, 3),
            new Task("任务B", 7, 22, 2),
            new Task("任务C", 3, 18, 1),
            new Task("任务D", 8, 23, 4),
            new Task("任务E", 6, 15, 5)
        );
        
        ScheduleResult result = scheduleTasks(tasks);
        
        System.out.println("调度顺序:");
        for (Task task : result.scheduledTasks) {
            System.out.println(task);
        }
        
        System.out.println("\n总延迟: " + result.totalDelay);
        System.out.println("最大延迟: " + result.maxDelay);
        System.out.println("平均延迟: " + result.averageDelay);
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
#include <string>

// 任务结构体
struct Task {
    std::string name;
    int processingTime;
    int deadline;
    int priority;
    
    Task(std::string n, int pt, int dl, int p) : 
        name(n), processingTime(pt), deadline(dl), priority(p) {}
};

// 调度结果结构体
struct ScheduleResult {
    std::vector<Task> scheduledTasks;
    int totalDelay;
    int maxDelay;
    double averageDelay;
};

// 任务调度器
ScheduleResult scheduleTasks(const std::vector<Task>& tasks) {
    if (tasks.empty()) {
        return {std::vector<Task>(), 0, 0, 0.0};
    }
    
    // 1. 按截止时间、优先级、处理时间排序
    std::vector<Task> sortedTasks = tasks;
    std::sort(sortedTasks.begin(), sortedTasks.end(), [](const Task& a, const Task& b) {
        if (a.deadline != b.deadline) {
            return a.deadline < b.deadline; // EDD策略
        } else if (a.priority != b.priority) {
            return a.priority > b.priority; // 高优先级优先
        } else {
            return a.processingTime < b.processingTime; // SPT策略
        }
    });
    
    // 2. 按排序结果执行任务
    std::vector<Task> scheduledTasks;
    int currentTime = 0;
    int totalDelay = 0;
    int maxDelay = 0;
    
    // 3. 遍历排序后的任务
    for (const Task& task : sortedTasks) {
        scheduledTasks.push_back(task);
        
        // 4. 计算完成时间和延迟
        int completionTime = currentTime + task.processingTime;
        int delay = std::max(0, completionTime - task.deadline);
        
        // 5. 更新统计信息
        totalDelay += delay;
        maxDelay = std::max(maxDelay, delay);
        currentTime = completionTime;
    }
    
    // 6. 计算平均延迟
    double averageDelay = scheduledTasks.empty() ? 0.0 : static_cast<double>(totalDelay) / scheduledTasks.size();
    
    return {scheduledTasks, totalDelay, maxDelay, averageDelay};
}

int main() {
    std::vector<Task> tasks = {
        Task("任务A", 5, 15, 3),
        Task("任务B", 7, 22, 2),
        Task("任务C", 3, 18, 1),
        Task("任务D", 8, 23, 4),
        Task("任务E", 6, 15, 5)
    };
    
    ScheduleResult result = scheduleTasks(tasks);
    
    std::cout << "调度顺序:\n";
    for (const Task& task : result.scheduledTasks) {
        std::cout << task.name << " (PT:" << task.processingTime 
                  << ", DL:" << task.deadline 
                  << ", P:" << task.priority << ")\n";
    }
    
    std::cout << "\n总延迟: " << result.totalDelay << std::endl;
    std::cout << "最大延迟: " << result.maxDelay << std::endl;
    std::cout << "平均延迟: " << result.averageDelay << std::endl;
    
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
    "math"
    "sort"
)

// 任务结构
type Task struct {
    Name          string
    ProcessingTime int
    Deadline      int
    Priority      int
}

// 调度结果结构
type ScheduleResult struct {
    ScheduledTasks []Task
    TotalDelay     int
    MaxDelay       int
    AverageDelay   float64
}

// 任务调度函数
func scheduleTasks(tasks []Task) ScheduleResult {
    if len(tasks) == 0 {
        return ScheduleResult{
            ScheduledTasks: []Task{},
            TotalDelay:     0,
            MaxDelay:       0,
            AverageDelay:   0,
        }
    }
    
    // 1. 复制任务列表
    sortedTasks := make([]Task, len(tasks))
    copy(sortedTasks, tasks)
    
    // 2. 按截止时间、优先级、处理时间排序
    sort.Slice(sortedTasks, func(i, j int) bool {
        if sortedTasks[i].Deadline != sortedTasks[j].Deadline {
            return sortedTasks[i].Deadline < sortedTasks[j].Deadline // EDD策略
        } else if sortedTasks[i].Priority != sortedTasks[j].Priority {
            return sortedTasks[i].Priority > sortedTasks[j].Priority // 高优先级优先
        } 
        return sortedTasks[i].ProcessingTime < sortedTasks[j].ProcessingTime // SPT策略
    })
    
    // 3. 按排序结果执行任务
    scheduledTasks := []Task{}
    currentTime := 0
    totalDelay := 0
    maxDelay := 0
    
    // 4. 遍历排序后的任务
    for _, task := range sortedTasks {
        scheduledTasks = append(scheduledTasks, task)
        
        // 5. 计算完成时间和延迟
        completionTime := currentTime + task.ProcessingTime
        delay := int(math.Max(0, float64(completionTime - task.Deadline)))
        
        // 6. 更新统计信息
        totalDelay += delay
        maxDelay = int(math.Max(float64(maxDelay), float64(delay)))
        currentTime = completionTime
    }
    
    // 7. 计算平均延迟
    averageDelay := 0.0
    if len(scheduledTasks) > 0 {
        averageDelay = float64(totalDelay) / float64(len(scheduledTasks))
    }
    
    return ScheduleResult{
        ScheduledTasks: scheduledTasks,
        TotalDelay:     totalDelay,
        MaxDelay:       maxDelay,
        AverageDelay:   averageDelay,
    }
}

func main() {
    tasks := []Task{
        {"任务A", 5, 15, 3},
        {"任务B", 7, 22, 2},
        {"任务C", 3, 18, 1},
        {"任务D", 8, 23, 4},
        {"任务E", 6, 15, 5},
    }
    
    result := scheduleTasks(tasks)
    
    fmt.Println("调度顺序:")
    for _, task := range result.ScheduledTasks {
        fmt.Printf("%s (PT:%d, DL:%d, P:%d)\n", 
            task.Name, task.ProcessingTime, task.Deadline, task.Priority)
    }
    
    fmt.Printf("\n总延迟: %d\n", result.TotalDelay)
    fmt.Printf("最大延迟: %d\n", result.MaxDelay)
    fmt.Printf("平均延迟: %.2f\n", result.AverageDelay)
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_NAME_LENGTH 50

// 任务结构体
typedef struct {
    char name[MAX_NAME_LENGTH];
    int processingTime;
    int deadline;
    int priority;
} Task;

// 调度结果结构体
typedef struct {
    Task* scheduledTasks;
    int taskCount;
    int totalDelay;
    int maxDelay;
    float averageDelay;
} ScheduleResult;

// 比较函数，用于排序任务
int compareTasks(const void* a, const void* b) {
    Task* taskA = (Task*)a;
    Task* taskB = (Task*)b;
    
    // 首先按截止时间比较
    if (taskA->deadline != taskB->deadline) {
        return taskA->deadline - taskB->deadline; // EDD策略
    }
    // 截止时间相同，则按优先级比较（高优先级优先，所以是逆序）
    else if (taskA->priority != taskB->priority) {
        return taskB->priority - taskA->priority;
    }
    // 截止时间和优先级都相同，则按处理时间比较
    else {
        return taskA->processingTime - taskB->processingTime; // SPT策略
    }
}

// 任务调度函数
ScheduleResult scheduleTasks(Task* tasks, int taskCount) {
    ScheduleResult result;
    
    // 初始化结果
    result.taskCount = taskCount;
    result.totalDelay = 0;
    result.maxDelay = 0;
    result.averageDelay = 0.0f;
    
    // 如果没有任务，直接返回
    if (taskCount == 0) {
        result.scheduledTasks = NULL;
        return result;
    }
    
    // 分配内存来存储调度后的任务
    result.scheduledTasks = (Task*)malloc(taskCount * sizeof(Task));
    if (!result.scheduledTasks) {
        printf("内存分配失败\n");
        exit(1);
    }
    
    // 复制任务数组以进行排序
    memcpy(result.scheduledTasks, tasks, taskCount * sizeof(Task));
    
    // 1. 按截止时间、优先级和处理时间排序
    qsort(result.scheduledTasks, taskCount, sizeof(Task), compareTasks);
    
    // 2. 按排序结果执行任务
    int currentTime = 0;
    
    // 3. 遍历排序后的任务
    for (int i = 0; i < taskCount; i++) {
        // 4. 计算完成时间和延迟
        int completionTime = currentTime + result.scheduledTasks[i].processingTime;
        int delay = completionTime - result.scheduledTasks[i].deadline;
        if (delay < 0) delay = 0; // 如果完成时间早于截止时间，则延迟为0
        
        // 5. 更新统计信息
        result.totalDelay += delay;
        if (delay > result.maxDelay) {
            result.maxDelay = delay;
        }
        currentTime = completionTime;
    }
    
    // 6. 计算平均延迟
    result.averageDelay = (float)result.totalDelay / taskCount;
    
    return result;
}

// 释放调度结果中分配的内存
void freeScheduleResult(ScheduleResult* result) {
    if (result->scheduledTasks) {
        free(result->scheduledTasks);
        result->scheduledTasks = NULL;
    }
}

int main() {
    // 定义示例任务
    Task tasks[] = {
        {"任务A", 5, 15, 3},
        {"任务B", 7, 22, 2},
        {"任务C", 3, 18, 1},
        {"任务D", 8, 23, 4},
        {"任务E", 6, 15, 5}
    };
    int taskCount = sizeof(tasks) / sizeof(tasks[0]);
    
    // 调度任务
    ScheduleResult result = scheduleTasks(tasks, taskCount);
    
    // 输出调度结果
    printf("调度顺序:\n");
    for (int i = 0; i < result.taskCount; i++) {
        printf("%s (PT:%d, DL:%d, P:%d)\n", 
               result.scheduledTasks[i].name,
               result.scheduledTasks[i].processingTime,
               result.scheduledTasks[i].deadline,
               result.scheduledTasks[i].priority);
    }
    
    printf("\n总延迟: %d\n", result.totalDelay);
    printf("最大延迟: %d\n", result.maxDelay);
    printf("平均延迟: %.2f\n", result.averageDelay);
    
    // 释放内存
    freeScheduleResult(&result);
    
    return 0;
}
```

</details>

## 常见问题 (FAQ)

**Q: 任务调度器 的时间和空间复杂度分别是多少？**

任务调度器 的核心时间复杂度为 O(n)，空间复杂度为 O(1)。

**Q: 零基础怎么最快掌握 任务调度器？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 任务调度器？**

用最大频次任务的冷却槽位构造全局排程下界，O(n) 解决带冷却时间的 CPU 调度。 遇到 任务调度器、Task Scheduler、taskScheduling 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 任务调度器 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
