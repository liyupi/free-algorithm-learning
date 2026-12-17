# Task Scheduler (任务调度器)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/greedy/taskScheduling?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/taskScheduling?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Task Scheduler — Schedule cooldown-constrained tasks by framing idle slots around the most frequent task in O(n). It runs in O(n) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(n)` | `O(1)` | `O(n)` |

## Start with a Single-Core CPU Queue

Imagine a single-core server running one background task per second on a batch like `["A", "A", "A", "B", "B", "B"]`. To protect downstream services, identical tasks must wait through a **cooldown of `n = 2` seconds** between runs. During those cooldown slots, the CPU can either run other distinct tasks or sit idle. What is the shortest total time to finish everything?

## Why Tick-by-Tick Simulation Is Unnecessary

You could build a max-heap plus a cooldown queue and simulate every single second. While that works, it takes extra code and slows down when `n` is large. A clean greedy framing finds the exact minimum time in one `O(n)` pass with arithmetic alone.

## Frame the Schedule Around the Most Frequent Task

The bottleneck is always the task appearing the most times; call its frequency `maxCount`, and let `maxKinds` be how many distinct tasks tie for `maxCount`.

Build a frame of `maxCount - 1` full rounds, each of width `n + 1` (one slot for the top task plus `n` cooldown slots). The final round needs no trailing cooldown: just place all `maxKinds` tied top tasks at the tail. That skeleton spans `(maxCount - 1) * (n + 1) + maxKinds` slots.

Now drop all less frequent tasks into the empty cooldown slots. What if there are so many other tasks that they overflow every idle slot? You simply stretch the rounds wider; since plenty of varied tasks exist, the CPU never idles for a single second, so total time simply equals `tasks.length`.

Combining both regimes gives the exact answer:
`Math.max(tasks.length, (maxCount - 1) * (n + 1) + maxKinds)`.

## Hand Trace on `["A", "A", "A", "B", "B", "B"]` with `n = 2`

Both `A` and `B` appear `3` times, so `maxCount = 3` and `maxKinds = 2`.

```text
Round 1:  A  B  idle
Round 2:  A  B  idle
Round 3:  A  B
```

Formula: `(3 - 1) * (2 + 1) + 2 = 8`. Comparing against `tasks.length = 6` gives `8` seconds. Adding two `C` tasks fills the two idle slots with zero extra time; adding five distinct tasks eliminates all idle time and bumps the answer to `tasks.length = 11`. Runtime is `O(n)` with `O(1)` space (26 letter buckets).

## When to Reach for It

This directly solves LeetCode 621 (Task Scheduler) and helps estimate lower-bound throughput for rate-limited workers and cooldown-aware job queues.

## Common Coding Pitfalls

Never hardcode the tail count to `1` when several tasks tie for `maxCount`, and never drop `Math.max(tasks.length, formula)` or `n = 0` cases will undercount. If you need the actual execution order too, use a max-heap paired with a cooldown queue.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Task Scheduler?**

Task Scheduler operates in O(n) time and O(1) space.

**Q: What is the fastest way for beginners to master Task Scheduler?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Task Scheduler over alternatives?**

Schedule cooldown-constrained tasks by framing idle slots around the most frequent task in O(n). Inside Greedy Algorithms workflows, reach for Task Scheduler whenever you see 任务调度器, Task Scheduler, taskScheduling requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Task Scheduler?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Task Scheduler actually used in real-world software engineering?**

As a core building block of Greedy Algorithms, Task Scheduler powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Task Scheduler?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Greedy Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
