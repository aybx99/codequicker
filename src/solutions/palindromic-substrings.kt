// title: Palindromic Substrings
// category: dp · lps

fun countSubstrings(s: String): Int {
    var count = 0
    for (i in s.indices) {
        count += countFrom(s, i, i)
        count += countFrom(s, i, i + 1)
    }
    return count
}

private fun countFrom(s: String, left: Int, right: Int): Int {
    var l = left
    var r = right
    var count = 0
    while (l >= 0 && r < s.length && s[l] == s[r]) {
        count++
        l--
        r++
    }
    return count
}
