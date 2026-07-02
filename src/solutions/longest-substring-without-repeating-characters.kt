// title: Longest Substring Without Repeating Characters
// category: arrays · sliding window

fun lengthOfLongestSubstring(s: String): Int {
    val last = HashMap<Char, Int>()
    var start = 0
    var best = 0
    for ((i, c) in s.withIndex()) {
        last[c]?.let { if (it >= start) start = it + 1 }
        best = maxOf(best, i - start + 1)
        last[c] = i
    }
    return best
}
