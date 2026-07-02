// title: Course Schedule
// category: graph · bfs

fun canFinish(numCourses: Int, prerequisites: Array<IntArray>): Boolean {
    val adj = Array(numCourses) { mutableListOf<Int>() }
    val indegree = IntArray(numCourses)
    for (p in prerequisites) {
        adj[p[1]].add(p[0])
        indegree[p[0]]++
    }
    val queue = ArrayDeque<Int>()
    for (i in 0 until numCourses) {
        if (indegree[i] == 0) queue.add(i)
    }
    var taken = 0
    while (queue.isNotEmpty()) {
        val course = queue.removeFirst()
        taken++
        for (next in adj[course]) {
            if (--indegree[next] == 0) queue.add(next)
        }
    }
    return taken == numCourses
}
