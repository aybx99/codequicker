// title: Valid Anagram
// category: arrays & hashing

fun isAnagram(s: String, t: String): Boolean {
    if (s.length != t.length) return false
    val counts = IntArray(26)
    for (c in s) counts[c - 'a']++
    for (c in t) if (--counts[c - 'a'] < 0) return false
    return true
}
