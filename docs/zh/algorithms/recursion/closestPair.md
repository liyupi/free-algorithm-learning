# 平面最近点对 (Closest Pair of Points)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

平面最近点对（Closest Pair of Points），按 X 轴分治并只检查中线带宽 d 内最多 7 个邻居，把 O(n²) 暴力几何距离降到 O(n log n)。它的典型时间复杂度为 O(n log n)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(n log n)` | `O(n)` | `O(n log n)` |

## 先从地图选址聊起

鱼皮想在城市地图上规划一批自习室网点，手里已经标出了几万个候选坐标。

为了避免两家店开得太近互相抢生意，他需要尽快找出直线距离最近的那一对点。

最直接的办法当然是两两配对计算距离，拿第 1 个点跟剩下所有点比较一遍，再拿第 2 个点跟后面比较一遍。

点只有几十个的时候，这种暴力做法眨眼就算完了。

可一旦坐标涨到 10 万个，两两组合就会飙升到 50 亿次，电脑根本扛不住，$O(n^2)$ 的瓶颈就卡在这里。

## 怎么少算那么多对

其实你盯着地图看一眼就能反应过来，东边角落的店和西边角落的店隔着十万八千里，压根儿没必要浪费力气去算它们之间的距离。

平面最近点对算法就是抓住了这个直觉，用分治思路把平面切开。

第一步先把所有点按照横坐标 `x` 从小到大排好队，然后从正中间画一条竖线，把整张地图劈成左半边和右半边。

接着分别用同样的办法算出左半边的最近距离 `dL`，以及右半边的最近距离 `dR`，取较小的那个记作 `d`。

这时候答案只剩下两种可能，要么就是刚才算出来的 `d`，要么是一左一右跨过中线的某两个点碰巧离得更近。

## 中线窄带只看 7 个点

听起来跨中线的点好像还是得两两计算，不过别慌，我们手里已经握着当前的最好成绩 `d` 了。

只要某个点到中线的水平距离就已经大于等于 `d`，它跟对面任何点的直线距离都不可能比 `d` 小，直接淘汰就行。

于是我们只把距离中线不到 `d` 的点挑出来放进一条「中线窄带」，再把窄带里的点按纵坐标 `y` 从小到大排好。

对于窄带里的每一个点，我们只需要往下检查纵坐标差值小于 `d` 的邻居。

更神奇的是，因为左半边任意两点距离都至少是 `d`，右半边也一样，在一个宽 $2d$、高 $d$ 的小矩形框里，数学上最多只能塞下 7 个其他点。

**也就是说，窄带里每个点最多只需比较 7 次，合并过程直接变成了线性扫描。**

加上每层对半拆分，总时间复杂度稳稳降到了 $O(n \log n)$，空间复杂度是 $O(n)$。

## 拿 6 个点手算一遍

假设地图上有 6 个已经按 `x` 排好序的点，分别是 `P1(0, 0)`、`P2(2, 4)`、`P3(3, 1)`、`P4(4, 2)`、`P5(7, 0)` 和 `P6(9, 5)`。

我们从正中间把它们拆成左边 3 个点和右边 3 个点，中线横坐标取 `3.5`。

左边 `(0, 0)`、`(2, 4)`、`(3, 1)` 两两计算后，最近的是 `(0, 0)` 和 `(3, 1)`（还有 `(2, 4)` 和 `(3, 1)`），距离都是 $\sqrt{10} \approx 3.16$，所以 `dL = 3.16`。

右边 `(4, 2)`、`(7, 0)`、`(9, 5)` 两两计算后，最近的是 `(4, 2)` 和 `(7, 0)`，距离是 $\sqrt{13} \approx 3.61$，所以 `dR = 3.61`。

合并之前，当前已知最小距离 `d = 3.16`。

现在挑出到中线 `x = 3.5` 水平距离小于 `3.16` 的点，结果 `(0, 0)`、`(7, 0)`、`(9, 5)` 全都被筛掉了，窄带里只剩下 3 个点。

把这 3 个点按 `y` 排序得到 `(3, 1)`、`(4, 2)`、`(2, 4)`。

先比较 `(3, 1)` 和 `(4, 2)`，纵坐标差 `1 < 3.16`，算出直线距离是 $\sqrt{1^2 + 1^2} = \sqrt{2} \approx 1.41$，比 `3.16` 小得多，立刻把 `d` 更新成 `1.41`。

再看 `(3, 1)` 和 `(2, 4)`，纵坐标差 `3` 已经大于 `1.41`，直接停止往下比较。

最后检查 `(4, 2)` 和 `(2, 4)`，纵坐标差 `2` 也大于 `1.41`，同样立刻停止。

整趟流程结束，最近点对就是 `(3, 1)` 和 `(4, 2)`，距离约 `1.41`。

## 实用场景和常见踩坑

在地理信息系统查找最近门店、游戏引擎碰撞预警、分子模拟计算近邻原子这些场景里，平面最近点对的分治思想非常实用。

写代码时有两个地方最容易翻车。

一个是每一层递归里都重新对窄带调用一次排序，这样会让总复杂度悄悄退化成 $O(n \log^2 n)$。想要真正跑出 $O(n \log n)$，需要提前按 `y` 排一份副本，或者在递归回溯时顺手做一次归并排序。

另一个是坐标数值比较大的时候，计算平方和容易超出 32 位整数范围，最好统一用 64 位整数或双精度浮点数保存中间平方值，等到最后返回结果时再开根号。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def closest_pair(points):
    """
    最近点对问题的分治算法
    
    Args:
        points (list): 平面上的点集，每个点为(x,y)坐标对
    
    Returns:
        tuple: (最近点对的距离, 点1, 点2)
    """
    # 按x坐标排序
    points_sorted_by_x = sorted(points, key=lambda p: p[0])
    
    def distance(p1, p2):
        """计算两点之间的欧几里得距离"""
        return ((p1[0] - p2[0]) ** 2 + (p1[1] - p2[1]) ** 2) ** 0.5
    
    def brute_force(points, start, end):
        """暴力法求解最近点对"""
        min_dist = float('inf')
        closest_pair = None
        
        for i in range(start, end):
            for j in range(i + 1, end):
                dist = distance(points[i], points[j])
                if dist < min_dist:
                    min_dist = dist
                    closest_pair = (points[i], points[j])
                    
        return min_dist, closest_pair[0], closest_pair[1]
    
    def find_closest_pair(points, start, end):
        """递归寻找最近点对"""
        # 基本情况：如果点数少于等于3，使用暴力法
        if end - start <= 3:
            return brute_force(points, start, end)
        
        # 分割点集
        mid = (start + end) // 2
        mid_x = points[mid][0]
        
        # 递归求解左右两部分
        left_dist, left_p1, left_p2 = find_closest_pair(points, start, mid)
        right_dist, right_p1, right_p2 = find_closest_pair(points, mid, end)
        
        # 取左右两部分的较小距离
        if left_dist <= right_dist:
            min_dist, p1, p2 = left_dist, left_p1, left_p2
        else:
            min_dist, p1, p2 = right_dist, right_p1, right_p2
        
        # 处理跨越中线的情况
        strip = []
        for i in range(start, end):
            if abs(points[i][0] - mid_x) < min_dist:
                strip.append(points[i])
        
        # 按y坐标排序
        strip.sort(key=lambda p: p[1])
        
        # 在strip中寻找更近的点对
        for i in range(len(strip)):
            for j in range(i + 1, len(strip)):
                # 只需检查y坐标相差小于min_dist的点
                if strip[j][1] - strip[i][1] >= min_dist:
                    break
                    
                dist = distance(strip[i], strip[j])
                if dist < min_dist:
                    min_dist = dist
                    p1, p2 = strip[i], strip[j]
        
        return min_dist, p1, p2
    
    return find_closest_pair(points_sorted_by_x, 0, len(points_sorted_by_x))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 最近点对问题的分治算法
 * @param {Array} points - 平面上的点集，每个点格式为{x, y}
 * @return {Object} - 包含最近点对及其距离的对象
 */
function closestPair(points) {
  // 按x坐标排序
  const sortedByX = [...points].sort((a, b) => a.x - b.x);
  
  // 递归函数
  function findClosestPair(points, start, end) {
    // 基本情况：如果点数少于等于3，使用暴力法
    if (end - start <= 3) {
      return bruteForce(points, start, end);
    }
    
    // 分割点集
    const mid = Math.floor((start + end) / 2);
    const midX = points[mid].x;
    
    // 递归求解左右两部分
    const leftPair = findClosestPair(points, start, mid);
    const rightPair = findClosestPair(points, mid, end);
    
    // 合并结果，取较小的距离
    let best;
    if (leftPair.distance <= rightPair.distance) {
      best = leftPair;
    } else {
      best = rightPair;
    }
    
    // 处理跨越中线的情况
    const strip = [];
    for (let i = start; i < end; i++) {
      if (Math.abs(points[i].x - midX) < best.distance) {
        strip.push(points[i]);
      }
    }
    
    // 按y坐标排序
    strip.sort((a, b) => a.y - b.y);
    
    // 在strip中寻找更近的点对
    for (let i = 0; i < strip.length; i++) {
      for (let j = i + 1; j < strip.length && strip[j].y - strip[i].y < best.distance; j++) {
        const distance = Math.sqrt(
          Math.pow(strip[i].x - strip[j].x, 2) + 
          Math.pow(strip[i].y - strip[j].y, 2)
        );
        if (distance < best.distance) {
          best = {
            point1: strip[i],
            point2: strip[j],
            distance: distance
          };
        }
      }
    }
    
    return best;
  }
  
  // 暴力求解
  function bruteForce(points, start, end) {
    let minDistance = Infinity;
    let point1, point2;
    
    for (let i = start; i < end; i++) {
      for (let j = i + 1; j < end; j++) {
        const distance = Math.sqrt(
          Math.pow(points[i].x - points[j].x, 2) + 
          Math.pow(points[i].y - points[j].y, 2)
        );
        if (distance < minDistance) {
          minDistance = distance;
          point1 = points[i];
          point2 = points[j];
        }
      }
    }
    
    return {
      point1: point1,
      point2: point2,
      distance: minDistance
    };
  }
  
  return findClosestPair(sortedByX, 0, sortedByX.length);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Closest Pair of Points
/**
 * 最近点对问题的分治算法
 * @param {Array} points - 平面上的点集，每个点格式为{x, y}
 * @return {Object} - 包含最近点对及其距离的对象
 */
function closestPair(points) {
  // 按x坐标排序
  const sortedByX = [...points].sort((a, b) => a.x - b.x);
  
  // 递归函数
  function findClosestPair(points, start, end) {
    // 基本情况：如果点数少于等于3，使用暴力法
    if (end - start <= 3) {
      return bruteForce(points, start, end);
    }
    
    // 分割点集
    const mid = Math.floor((start + end) / 2);
    const midX = points[mid].x;
    
    // 递归求解左右两部分
    const leftPair = findClosestPair(points, start, mid);
    const rightPair = findClosestPair(points, mid, end);
    
    // 合并结果，取较小的距离
    let best;
    if (leftPair.distance <= rightPair.distance) {
      best = leftPair;
    } else {
      best = rightPair;
    }
    
    // 处理跨越中线的情况
    const strip = [];
    for (let i = start; i < end; i++) {
      if (Math.abs(points[i].x - midX) < best.distance) {
        strip.push(points[i]);
      }
    }
    
    // 按y坐标排序
    strip.sort((a, b) => a.y - b.y);
    
    // 在strip中寻找更近的点对
    for (let i = 0; i < strip.length; i++) {
      for (let j = i + 1; j < strip.length && strip[j].y - strip[i].y < best.distance; j++) {
        const distance = Math.sqrt(
          Math.pow(strip[i].x - strip[j].x, 2) + 
          Math.pow(strip[i].y - strip[j].y, 2)
        );
        if (distance < best.distance) {
          best = {
            point1: strip[i],
            point2: strip[j],
            distance: distance
          };
        }
      }
    }
    
    return best;
  }
  
  // 暴力求解
  function bruteForce(points, start, end) {
    let minDistance = Infinity;
    let point1, point2;
    
    for (let i = start; i < end; i++) {
      for (let j = i + 1; j < end; j++) {
        const distance = Math.sqrt(
          Math.pow(points[i].x - points[j].x, 2) + 
          Math.pow(points[i].y - points[j].y, 2)
        );
        if (distance < minDistance) {
          minDistance = distance;
          point1 = points[i];
          point2 = points[j];
        }
      }
    }
    
    return {
      point1: point1,
      point2: point2,
      distance: minDistance
    };
  }
  
  return findClosestPair(sortedByX, 0, sortedByX.length);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
/**
 * 最近点对问题的分治算法
 */
import java.util.*;

class Point {
    double x, y;
    
    public Point(double x, double y) {
        this.x = x;
        this.y = y;
    }
    
    // 计算两点之间的距离
    public double distanceTo(Point other) {
        return Math.sqrt(Math.pow(this.x - other.x, 2) + Math.pow(this.y - other.y, 2));
    }
    
    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}

public class ClosestPair {
    // 按x坐标比较器
    private static Comparator<Point> compX = (p1, p2) -> Double.compare(p1.x, p2.x);
    
    // 按y坐标比较器
    private static Comparator<Point> compY = (p1, p2) -> Double.compare(p1.y, p2.y);
    
    /**
     * 寻找最近点对的主函数
     * @param points 平面上的点集
     * @return 包含最近点对和距离的结果对象
     */
    public static Result findClosestPair(Point[] points) {
        // 按x坐标排序
        Arrays.sort(points, compX);
        return closestPair(points, 0, points.length - 1);
    }
    
    /**
     * 递归求解最近点对
     * @param points 已按x排序的点集
     * @param low 子数组起始位置
     * @param high 子数组结束位置
     * @return 最近点对的结果
     */
    private static Result closestPair(Point[] points, int low, int high) {
        // 基本情况：如果点数少于等于3，使用暴力法
        if (high - low <= 2) {
            return bruteForce(points, low, high);
        }
        
        // 分割点集
        int mid = (low + high) / 2;
        double midX = points[mid].x;
        
        // 递归求解左右两部分
        Result leftResult = closestPair(points, low, mid);
        Result rightResult = closestPair(points, mid + 1, high);
        
        // 合并结果，取较小的距离
        Result result = leftResult.distance <= rightResult.distance ? leftResult : rightResult;
        
        // 处理跨越中线的情况
        List<Point> strip = new ArrayList<>();
        for (int i = low; i <= high; i++) {
            if (Math.abs(points[i].x - midX) < result.distance) {
                strip.add(points[i]);
            }
        }
        
        // 按y坐标排序
        strip.sort(compY);
        
        // 在strip中寻找更近的点对
        for (int i = 0; i < strip.size(); i++) {
            for (int j = i + 1; j < strip.size() && strip.get(j).y - strip.get(i).y < result.distance; j++) {
                double distance = strip.get(i).distanceTo(strip.get(j));
                if (distance < result.distance) {
                    result = new Result(strip.get(i), strip.get(j), distance);
                }
            }
        }
        
        return result;
    }
    
    /**
     * 暴力求解最近点对
     * @param points 点集
     * @param low 起始索引
     * @param high 结束索引
     * @return 最近点对的结果
     */
    private static Result bruteForce(Point[] points, int low, int high) {
        double minDist = Double.POSITIVE_INFINITY;
        Point p1 = null, p2 = null;
        
        for (int i = low; i <= high; i++) {
            for (int j = i + 1; j <= high; j++) {
                double dist = points[i].distanceTo(points[j]);
                if (dist < minDist) {
                    minDist = dist;
                    p1 = points[i];
                    p2 = points[j];
                }
            }
        }
        
        return new Result(p1, p2, minDist);
    }
    
    /**
     * 存储最近点对结果的类
     */
    static class Result {
        Point p1, p2;
        double distance;
        
        public Result(Point p1, Point p2, double distance) {
            this.p1 = p1;
            this.p2 = p2;
            this.distance = distance;
        }
        
        @Override
        public String toString() {
            return "最近点对: " + p1 + " 和 " + p2 + ", 距离: " + distance;
        }
    }
    
    public static void main(String[] args) {
        Point[] points = {
            new Point(2, 3),
            new Point(12, 30),
            new Point(40, 50),
            new Point(5, 1),
            new Point(12, 10),
            new Point(3, 4)
        };
        
        Result result = findClosestPair(points);
        System.out.println(result);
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
#include <cmath>
#include <limits>
using namespace std;

// 点类
struct Point {
    double x, y;
    
    Point() {}
    
    Point(double x, double y) : x(x), y(y) {}
    
    // 计算两点之间的距离
    double distanceTo(const Point& other) const {
        return sqrt(pow(x - other.x, 2) + pow(y - other.y, 2));
    }
};

// 比较两点的x坐标
bool compareX(const Point& a, const Point& b) {
    return a.x < b.x;
}

// 比较两点的y坐标
bool compareY(const Point& a, const Point& b) {
    return a.y < b.y;
}

// 存储最近点对结果的结构
struct Result {
    Point p1, p2;
    double distance;
    
    Result() : distance(numeric_limits<double>::max()) {}
    
    Result(const Point& p1, const Point& p2, double distance) 
        : p1(p1), p2(p2), distance(distance) {}
};

// 暴力求解最近点对
Result bruteForce(const vector<Point>& points, int low, int high) {
    Result result;
    result.distance = numeric_limits<double>::max();
    
    for (int i = low; i <= high; i++) {
        for (int j = i + 1; j <= high; j++) {
            double dist = points[i].distanceTo(points[j]);
            if (dist < result.distance) {
                result.p1 = points[i];
                result.p2 = points[j];
                result.distance = dist;
            }
        }
    }
    
    return result;
}

// 递归求解最近点对
Result closestPairRec(const vector<Point>& pointsByX, int low, int high) {
    // 基本情况：如果点数少于等于3，使用暴力法
    if (high - low <= 2) {
        return bruteForce(pointsByX, low, high);
    }
    
    // 分割点集
    int mid = (low + high) / 2;
    double midX = pointsByX[mid].x;
    
    // 递归求解左右两部分
    Result leftResult = closestPairRec(pointsByX, low, mid);
    Result rightResult = closestPairRec(pointsByX, mid + 1, high);
    
    // 合并结果，取较小的距离
    Result result = (leftResult.distance <= rightResult.distance) ? leftResult : rightResult;
    
    // 收集跨越中线的点
    vector<Point> strip;
    for (int i = low; i <= high; i++) {
        if (abs(pointsByX[i].x - midX) < result.distance) {
            strip.push_back(pointsByX[i]);
        }
    }
    
    // 按y坐标排序
    sort(strip.begin(), strip.end(), compareY);
    
    // 在strip中寻找更近的点对
    for (size_t i = 0; i < strip.size(); i++) {
        for (size_t j = i + 1; j < strip.size() && (strip[j].y - strip[i].y) < result.distance; j++) {
            double dist = strip[i].distanceTo(strip[j]);
            if (dist < result.distance) {
                result.p1 = strip[i];
                result.p2 = strip[j];
                result.distance = dist;
            }
        }
    }
    
    return result;
}

// 寻找最近点对的主函数
Result closestPair(vector<Point> points) {
    // 按x坐标排序
    sort(points.begin(), points.end(), compareX);
    return closestPairRec(points, 0, points.size() - 1);
}

int main() {
    vector<Point> points = {
        {2, 3}, {12, 30}, {40, 50}, {5, 1}, {12, 10}, {3, 4}
    };
    
    Result result = closestPair(points);
    
    cout << "最近点对: (" << result.p1.x << ", " << result.p1.y << ") 和 "
         << "(" << result.p2.x << ", " << result.p2.y << "), "
         << "距离: " << result.distance << endl;
    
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

// 点结构
type Point struct {
	X, Y float64
}

// 存储最近点对结果的结构
type Result struct {
	P1, P2   Point
	Distance float64
}

// 计算两点之间的距离
func distance(p1, p2 Point) float64 {
	return math.Sqrt(math.Pow(p1.X-p2.X, 2) + math.Pow(p1.Y-p2.Y, 2))
}

// 暴力求解最近点对
func bruteForce(points []Point, low, high int) Result {
	result := Result{Distance: math.Inf(1)}
	
	for i := low; i <= high; i++ {
		for j := i + 1; j <= high; j++ {
			dist := distance(points[i], points[j])
			if dist < result.Distance {
				result.P1 = points[i]
				result.P2 = points[j]
				result.Distance = dist
			}
		}
	}
	
	return result
}

// 递归求解最近点对
func closestPairRec(points []Point, low, high int) Result {
	// 基本情况：如果点数少于等于3，使用暴力法
	if high-low <= 2 {
		return bruteForce(points, low, high)
	}
	
	// 分割点集
	mid := (low + high) / 2
	midX := points[mid].X
	
	// 递归求解左右两部分
	leftResult := closestPairRec(points, low, mid)
	rightResult := closestPairRec(points, mid+1, high)
	
	// 合并结果，取较小的距离
	var result Result
	if leftResult.Distance <= rightResult.Distance {
		result = leftResult
	} else {
		result = rightResult
	}
	
	// 收集跨越中线的点
	var strip []Point
	for i := low; i <= high; i++ {
		if math.Abs(points[i].X-midX) < result.Distance {
			strip = append(strip, points[i])
		}
	}
	
	// 按y坐标排序
	sort.Slice(strip, func(i, j int) bool {
		return strip[i].Y < strip[j].Y
	})
	
	// 在strip中寻找更近的点对
	for i := 0; i < len(strip); i++ {
		for j := i + 1; j < len(strip) && strip[j].Y-strip[i].Y < result.Distance; j++ {
			dist := distance(strip[i], strip[j])
			if dist < result.Distance {
				result.P1 = strip[i]
				result.P2 = strip[j]
				result.Distance = dist
			}
		}
	}
	
	return result
}

// 寻找最近点对的主函数
func closestPair(points []Point) Result {
	// 按x坐标排序
	sort.Slice(points, func(i, j int) bool {
		return points[i].X < points[j].X
	})
	
	return closestPairRec(points, 0, len(points)-1)
}

func main() {
	points := []Point{
		{2, 3}, {12, 30}, {40, 50}, {5, 1}, {12, 10}, {3, 4},
	}
	
	result := closestPair(points)
	
	fmt.Printf("最近点对: (%.2f, %.2f) 和 (%.2f, %.2f), 距离: %.2f\n",
		result.P1.X, result.P1.Y, result.P2.X, result.P2.Y, result.Distance)
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <float.h>

// 点结构
typedef struct {
    double x, y;
} Point;

// 存储最近点对结果的结构
typedef struct {
    Point p1, p2;
    double distance;
} Result;

// 比较两点的x坐标
int compareX(const void* a, const void* b) {
    Point* p1 = (Point*)a;
    Point* p2 = (Point*)b;
    return (p1->x > p2->x) - (p1->x < p2->x);
}

// 比较两点的y坐标
int compareY(const void* a, const void* b) {
    Point* p1 = (Point*)a;
    Point* p2 = (Point*)b;
    return (p1->y > p2->y) - (p1->y < p2->y);
}

// 计算两点之间的距离
double distance(Point p1, Point p2) {
    return sqrt((p1.x - p2.x) * (p1.x - p2.x) + (p1.y - p2.y) * (p1.y - p2.y));
}

// 暴力求解最近点对
Result bruteForce(Point* points, int low, int high) {
    Result result;
    result.distance = DBL_MAX;
    
    for (int i = low; i <= high; i++) {
        for (int j = i + 1; j <= high; j++) {
            double dist = distance(points[i], points[j]);
            if (dist < result.distance) {
                result.p1 = points[i];
                result.p2 = points[j];
                result.distance = dist;
            }
        }
    }
    
    return result;
}

// 递归求解最近点对
Result closestPairRec(Point* points, int low, int high) {
    // 基本情况：如果点数少于等于3，使用暴力法
    if (high - low <= 2) {
        return bruteForce(points, low, high);
    }
    
    // 分割点集
    int mid = (low + high) / 2;
    double midX = points[mid].x;
    
    // 递归求解左右两部分
    Result leftResult = closestPairRec(points, low, mid);
    Result rightResult = closestPairRec(points, mid + 1, high);
    
    // 合并结果，取较小的距离
    Result result = (leftResult.distance <= rightResult.distance) ? leftResult : rightResult;
    
    // 收集跨越中线的点
    Point* strip = (Point*)malloc((high - low + 1) * sizeof(Point));
    int j = 0;
    for (int i = low; i <= high; i++) {
        if (fabs(points[i].x - midX) < result.distance) {
            strip[j++] = points[i];
        }
    }
    
    // 按y坐标排序
    qsort(strip, j, sizeof(Point), compareY);
    
    // 在strip中寻找更近的点对
    for (int i = 0; i < j; i++) {
        for (int k = i + 1; k < j && (strip[k].y - strip[i].y) < result.distance; k++) {
            double dist = distance(strip[i], strip[k]);
            if (dist < result.distance) {
                result.p1 = strip[i];
                result.p2 = strip[k];
                result.distance = dist;
            }
        }
    }
    
    free(strip);
    return result;
}

// 寻找最近点对的主函数
Result closestPair(Point* points, int n) {
    // 按x坐标排序
    qsort(points, n, sizeof(Point), compareX);
    return closestPairRec(points, 0, n - 1);
}

int main() {
    Point points[] = {
        {2, 3}, {12, 30}, {40, 50}, {5, 1}, {12, 10}, {3, 4}
    };
    int n = sizeof(points) / sizeof(points[0]);
    
    Result result = closestPair(points, n);
    
    printf("最近点对: (%.2f, %.2f) 和 (%.2f, %.2f), 距离: %.2f\n",
           result.p1.x, result.p1.y, result.p2.x, result.p2.y, result.distance);
    
    return 0;
}
```

</details>

## 常见问题 (FAQ)

**Q: 平面最近点对 的时间和空间复杂度分别是多少？**

平面最近点对 的核心时间复杂度为 O(n log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 平面最近点对？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 平面最近点对？**

按 X 轴分治并只检查中线带宽 d 内最多 7 个邻居，把 O(n²) 暴力几何距离降到 O(n log n)。在递归与分治相关的刷题或工程研发中，当你遇到与 平面最近点对、Closest Pair of Points、closestPair 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，平面最近点对 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 平面最近点对 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 平面最近点对 在真实后端或前端软件工程中有哪些应用？**

作为递归与分治中的基础构建模块，平面最近点对 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 平面最近点对 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「递归与分治」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
