// title: Path With Minimum Effort
// category: graph · dijkstra

import java.util.PriorityQueue

fun minimumEffortPath(heights: Array<IntArray>): Int {
    val rows = heights.size
    val cols = heights[0].size
    val effort = Array(rows) { IntArray(cols) { Int.MAX_VALUE } }
    effort[0][0] = 0
    val heap = PriorityQueue<IntArray>(compareBy { it[0] })
    heap.offer(intArrayOf(0, 0, 0))
    val dirs = arrayOf(intArrayOf(1, 0), intArrayOf(-1, 0), intArrayOf(0, 1), intArrayOf(0, -1))
    while (heap.isNotEmpty()) {
        val (e, r, c) = heap.poll()
        if (r == rows - 1 && c == cols - 1) return e
        if (e > effort[r][c]) continue
        for ((dr, dc) in dirs) {
            val nr = r + dr
            val nc = c + dc
            if (nr in 0 until rows && nc in 0 until cols) {
                val ne = maxOf(e, Math.abs(heights[nr][nc] - heights[r][c]))
                if (ne < effort[nr][nc]) {
                    effort[nr][nc] = ne
                    heap.offer(intArrayOf(ne, nr, nc))
                }
            }
        }
    }
    return 0
}
