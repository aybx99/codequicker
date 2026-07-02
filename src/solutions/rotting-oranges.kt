// title: Rotting Oranges
// category: graph · bfs

fun orangesRotting(grid: Array<IntArray>): Int {
    val rows = grid.size
    val cols = grid[0].size
    val queue = ArrayDeque<Int>()
    var fresh = 0
    for (r in 0 until rows) {
        for (c in 0 until cols) {
            when (grid[r][c]) {
                2 -> queue.addLast(r * cols + c)
                1 -> fresh++
            }
        }
    }
    if (fresh == 0) return 0
    val directions = arrayOf(intArrayOf(1, 0), intArrayOf(-1, 0), intArrayOf(0, 1), intArrayOf(0, -1))
    var minutes = 0
    while (queue.isNotEmpty() && fresh > 0) {
        minutes++
        repeat(queue.size) {
            val cell = queue.removeFirst()
            val r = cell / cols
            val c = cell % cols
            for (d in directions) {
                val nr = r + d[0]
                val nc = c + d[1]
                if (nr in 0 until rows && nc in 0 until cols && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2
                    fresh--
                    queue.addLast(nr * cols + nc)
                }
            }
        }
    }
    return if (fresh == 0) minutes else -1
}
