// title: Pacific Atlantic Water Flow
// category: graph · dfs

fun pacificAtlantic(heights: Array<IntArray>): List<List<Int>> {
    val rows = heights.size
    val cols = heights[0].size
    val pacific = Array(rows) { BooleanArray(cols) }
    val atlantic = Array(rows) { BooleanArray(cols) }

    fun dfs(r: Int, c: Int, ocean: Array<BooleanArray>, prev: Int) {
        if (r < 0 || r >= rows || c < 0 || c >= cols) return
        if (ocean[r][c] || heights[r][c] < prev) return
        ocean[r][c] = true
        dfs(r + 1, c, ocean, heights[r][c])
        dfs(r - 1, c, ocean, heights[r][c])
        dfs(r, c + 1, ocean, heights[r][c])
        dfs(r, c - 1, ocean, heights[r][c])
    }

    for (c in 0 until cols) {
        dfs(0, c, pacific, heights[0][c])
        dfs(rows - 1, c, atlantic, heights[rows - 1][c])
    }
    for (r in 0 until rows) {
        dfs(r, 0, pacific, heights[r][0])
        dfs(r, cols - 1, atlantic, heights[r][cols - 1])
    }

    val result = ArrayList<List<Int>>()
    for (r in 0 until rows) {
        for (c in 0 until cols) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.add(listOf(r, c))
            }
        }
    }
    return result
}
