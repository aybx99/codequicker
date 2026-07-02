// title: Longest Common Substring
// category: dp · lcs

fun longestCommonSubstring(a: String, b: String): Int {
    val m = a.length
    val n = b.length
    val dp = Array(m + 1) { IntArray(n + 1) }
    var best = 0
    for (i in 1..m) {
        for (j in 1..n) {
            if (a[i - 1] == b[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1
                best = maxOf(best, dp[i][j])
            }
        }
    }
    return best
}
