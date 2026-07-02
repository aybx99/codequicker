// title: Longest Repeating Character Replacement
// category: arrays · sliding window

fun characterReplacement(s: String, k: Int): Int {
    val count = IntArray(26)
    var left = 0
    var maxFreq = 0
    var best = 0

    for (right in s.indices) {
        count[s[right] - 'A']++
        maxFreq = maxOf(maxFreq, count[s[right] - 'A'])

        while (right - left + 1 - maxFreq > k) {
            count[s[left] - 'A']--
            left++
        }

        best = maxOf(best, right - left + 1)
    }

    return best
}
