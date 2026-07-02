// title: Set Matrix Zeroes
// category: matrix

fun setZeroes(matrix: Array<IntArray>): Unit {
    val rows = matrix.size
    val cols = matrix[0].size
    var firstRowZero = false
    var firstColZero = false
    for (j in 0 until cols) {
        if (matrix[0][j] == 0) firstRowZero = true
    }
    for (i in 0 until rows) {
        if (matrix[i][0] == 0) firstColZero = true
    }
    for (i in 1 until rows) {
        for (j in 1 until cols) {
            if (matrix[i][j] == 0) {
                matrix[i][0] = 0
                matrix[0][j] = 0
            }
        }
    }
    for (i in 1 until rows) {
        for (j in 1 until cols) {
            if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                matrix[i][j] = 0
            }
        }
    }
    if (firstRowZero) {
        for (j in 0 until cols) matrix[0][j] = 0
    }
    if (firstColZero) {
        for (i in 0 until rows) matrix[i][0] = 0
    }
}
