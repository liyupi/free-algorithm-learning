# Graham Scan 凸包算法 (Graham Scan Convex Hull)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Graham Scan 凸包算法（Graham Scan Convex Hull）是按极角排序后配合单调栈判断叉积左转/右转，像撑开橡皮筋一样包住平面所有点。时间复杂度为 O(n log n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 计算几何 | `O(n log n)` | `O(n)` | `O(n log n)` |

## 一句话建立直觉

**Graham Scan 凸包算法** 属于「计算几何」核心板块。用最通俗的大白话来理解，按极角排序后配合单调栈判断叉积左转/右转，像撑开橡皮筋一样包住平面所有点。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **Graham Scan 凸包算法**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「Graham Scan 凸包算法、Graham Scan Convex Hull、grahamScan、凸包」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **Graham Scan 凸包算法** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def graham_scan(points):
    """
    Graham Scan 凸包算法
    
    Args:
        points (list): 平面上的点集，每个点为(x,y)坐标对
    
    Returns:
        list: 构成凸包的点集，按逆时针顺序排列
    """
    # 如果点数小于3，无法形成凸包
    if len(points) < 3:
        return points.copy()
    
    # 找到Y坐标最小的点，如果有多个，则取X坐标最小的那个
    lowest_point = min(points, key=lambda p: (p[1], p[0]))
    
    # 按照相对于最低点的极角排序
    def polar_angle(p):
        # 使用叉积计算极角，避免使用atan2
        return cross_product(lowest_point, p, (lowest_point[0] + 1, lowest_point[1]))
    
    # 计算从p1到p2再到p3的叉积
    def cross_product(p1, p2, p3):
        return (p2[0] - p1[0]) * (p3[1] - p1[1]) - (p2[1] - p1[1]) * (p3[0] - p1[0])
    
    # 计算两点之间的欧氏距离
    def distance(p1, p2):
        return ((p2[0] - p1[0]) ** 2 + (p2[1] - p1[1]) ** 2) ** 0.5
    
    # 按照极角排序，相同极角按距离排序
    sorted_points = sorted(
        [p for p in points if p != lowest_point],
        key=lambda p: (-polar_angle(p), distance(lowest_point, p))
    )
    
    # 将最低点插入到排序后的数组头部
    sorted_points.insert(0, lowest_point)
    
    # 初始化凸包栈
    convex_hull = [sorted_points[0], sorted_points[1]]
    
    # Graham扫描主循环
    for i in range(2, len(sorted_points)):
        # 当凸包栈中至少有两个点，且栈顶的三个点（栈顶两点和当前点）不满足"左转"时，弹出栈顶点
        while (
            len(convex_hull) >= 2 and
            cross_product(
                convex_hull[-2],
                convex_hull[-1],
                sorted_points[i]
            ) <= 0
        ):
            convex_hull.pop()
        
        # 将当前点加入凸包栈
        convex_hull.append(sorted_points[i])
    
    return convex_hull
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * Graham Scan 凸包算法
 * @param {Array} points - 平面上的点集，每个点格式为{x, y}
 * @return {Array} - 构成凸包的点集，按逆时针顺序排列
 */
function grahamScan(points) {
  // 如果点数小于3，无法形成凸包
  if (points.length < 3) {
    return [...points];
  }

  // 找到Y坐标最小的点，如果有多个，则取X坐标最小的那个
  let lowestPoint = points[0];
  for (let i = 1; i < points.length; i++) {
    if (points[i].y < lowestPoint.y || (points[i].y === lowestPoint.y && points[i].x < lowestPoint.x)) {
      lowestPoint = points[i];
    }
  }

  // 按照相对于最低点的极角排序
  const sortedPoints = [...points];
  
  // 移除最低点，并在排序后重新插入
  const lowestIndex = sortedPoints.findIndex(p => p.x === lowestPoint.x && p.y === lowestPoint.y);
  sortedPoints.splice(lowestIndex, 1);
  
  // 按照极角排序
  sortedPoints.sort((a, b) => {
    const cross = crossProduct(lowestPoint, a, b);
    if (cross === 0) {
      // 如果三点共线，则按距离排序
      return distance(lowestPoint, a) - distance(lowestPoint, b);
    }
    return cross > 0 ? -1 : 1;
  });
  
  // 将最低点插入到排序后的数组头部
  sortedPoints.unshift(lowestPoint);
  
  // 初始化凸包栈
  const convexHull = [sortedPoints[0], sortedPoints[1]];
  
  // Graham扫描主循环
  for (let i = 2; i < sortedPoints.length; i++) {
    // 当凸包栈中至少有两个点
    // 且栈顶的三个点（栈顶两点和当前点）不满足"左转"时
    // 弹出栈顶点
    while (
      convexHull.length >= 2 &&
      crossProduct(
        convexHull[convexHull.length - 2],
        convexHull[convexHull.length - 1],
        sortedPoints[i]
      ) <= 0
    ) {
      convexHull.pop();
    }
    
    // 将当前点加入凸包栈
    convexHull.push(sortedPoints[i]);
  }
  
  return convexHull;
}

// 计算从p1到p2再到p3的叉积
// 返回值 > 0 表示p1-p2-p3是逆时针转向
// 返回值 < 0 表示p1-p2-p3是顺时针转向
// 返回值 = 0 表示p1-p2-p3在一条直线上
function crossProduct(p1, p2, p3) {
  return (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);
}

// 计算两点之间的欧氏距离
function distance(p1, p2) {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Graham Scan Convex Hull
/**
 * Graham Scan 凸包算法
 * @param {Array} points - 平面上的点集，每个点格式为{x, y}
 * @return {Array} - 构成凸包的点集，按逆时针顺序排列
 */
function grahamScan(points) {
  // 如果点数小于3，无法形成凸包
  if (points.length < 3) {
    return [...points];
  }

  // 找到Y坐标最小的点，如果有多个，则取X坐标最小的那个
  let lowestPoint = points[0];
  for (let i = 1; i < points.length; i++) {
    if (points[i].y < lowestPoint.y || (points[i].y === lowestPoint.y && points[i].x < lowestPoint.x)) {
      lowestPoint = points[i];
    }
  }

  // 按照相对于最低点的极角排序
  const sortedPoints = [...points];
  
  // 移除最低点，并在排序后重新插入
  const lowestIndex = sortedPoints.findIndex(p => p.x === lowestPoint.x && p.y === lowestPoint.y);
  sortedPoints.splice(lowestIndex, 1);
  
  // 按照极角排序
  sortedPoints.sort((a, b) => {
    const cross = crossProduct(lowestPoint, a, b);
    if (cross === 0) {
      // 如果三点共线，则按距离排序
      return distance(lowestPoint, a) - distance(lowestPoint, b);
    }
    return cross > 0 ? -1 : 1;
  });
  
  // 将最低点插入到排序后的数组头部
  sortedPoints.unshift(lowestPoint);
  
  // 初始化凸包栈
  const convexHull = [sortedPoints[0], sortedPoints[1]];
  
  // Graham扫描主循环
  for (let i = 2; i < sortedPoints.length; i++) {
    // 当凸包栈中至少有两个点
    // 且栈顶的三个点（栈顶两点和当前点）不满足"左转"时
    // 弹出栈顶点
    while (
      convexHull.length >= 2 &&
      crossProduct(
        convexHull[convexHull.length - 2],
        convexHull[convexHull.length - 1],
        sortedPoints[i]
      ) <= 0
    ) {
      convexHull.pop();
    }
    
    // 将当前点加入凸包栈
    convexHull.push(sortedPoints[i]);
  }
  
  return convexHull;
}

// 计算从p1到p2再到p3的叉积
// 返回值 > 0 表示p1-p2-p3是逆时针转向
// 返回值 < 0 表示p1-p2-p3是顺时针转向
// 返回值 = 0 表示p1-p2-p3在一条直线上
function crossProduct(p1, p2, p3) {
  return (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);
}

// 计算两点之间的欧氏距离
function distance(p1, p2) {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

/**
 * Graham Scan 凸包算法
 */
public class GrahamScan {
    
    /**
     * 表示二维平面上的点
     */
    static class Point {
        double x, y;
        
        public Point(double x, double y) {
            this.x = x;
            this.y = y;
        }
    }
    
    /**
     * 计算凸包
     * 
     * @param points 平面上的点集
     * @return 构成凸包的点集，按逆时针顺序排列
     */
    public static List<Point> computeConvexHull(List<Point> points) {
        if (points.size() < 3) {
            return new ArrayList<>(points);
        }
        
        // 找到Y坐标最小的点，如果有多个，则取X坐标最小的那个
        Point lowestPoint = Collections.min(points, Comparator
                .comparing((Point p) -> p.y)
                .thenComparing(p -> p.x));
        
        // 按照相对于最低点的极角排序
        List<Point> sortedPoints = new ArrayList<>(points);
        final Point basePoint = lowestPoint;
        
        // 从列表中移除最低点
        sortedPoints.remove(lowestPoint);
        
        // 按照极角排序
        Collections.sort(sortedPoints, (a, b) -> {
            double cross = crossProduct(basePoint, a, b);
            if (cross == 0) {
                // 如果三点共线，则按距离排序
                return Double.compare(distance(basePoint, a), distance(basePoint, b));
            }
            return cross > 0 ? -1 : 1;
        });
        
        // 将最低点插入到排序后的数组头部
        sortedPoints.add(0, lowestPoint);
        
        // 初始化凸包栈
        List<Point> convexHull = new ArrayList<>();
        convexHull.add(sortedPoints.get(0));
        convexHull.add(sortedPoints.get(1));
        
        // Graham扫描主循环
        for (int i = 2; i < sortedPoints.size(); i++) {
            // 当凸包栈中至少有两个点，且栈顶的三个点（栈顶两点和当前点）不满足"左转"时，弹出栈顶点
            while (
                convexHull.size() >= 2 &&
                crossProduct(
                    convexHull.get(convexHull.size() - 2),
                    convexHull.get(convexHull.size() - 1),
                    sortedPoints.get(i)
                ) <= 0
            ) {
                convexHull.remove(convexHull.size() - 1);
            }
            
            // 将当前点加入凸包栈
            convexHull.add(sortedPoints.get(i));
        }
        
        return convexHull;
    }
    
    /**
     * 计算从p1到p2再到p3的叉积
     * 返回值 > 0 表示p1-p2-p3是逆时针转向
     * 返回值 < 0 表示p1-p2-p3是顺时针转向
     * 返回值 = 0 表示p1-p2-p3在一条直线上
     */
    private static double crossProduct(Point p1, Point p2, Point p3) {
        return (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);
    }
    
    /**
     * 计算两点之间的欧氏距离
     */
    private static double distance(Point p1, Point p2) {
        return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
    }
}
```

</details>

## 常见问题 (FAQ)

**Q: Graham Scan 凸包算法 的时间和空间复杂度分别是多少？**

Graham Scan 凸包算法 的核心时间复杂度为 O(n log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Graham Scan 凸包算法？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Graham Scan 凸包算法？**

按极角排序后配合单调栈判断叉积左转/右转，像撑开橡皮筋一样包住平面所有点。在计算几何相关的刷题或工程研发中，当你遇到与 Graham Scan 凸包算法、Graham Scan Convex Hull、grahamScan 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Graham Scan 凸包算法 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Graham Scan 凸包算法 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Graham Scan 凸包算法 在真实后端或前端软件工程中有哪些应用？**

作为计算几何中的基础构建模块，Graham Scan 凸包算法 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Graham Scan 凸包算法 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「计算几何」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
