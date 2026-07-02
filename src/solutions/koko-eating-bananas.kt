// title: Koko Eating Bananas
// category: binary search

fun minEatingSpeed(piles: IntArray, h: Int): Int {
    var left = 1
    var right = piles.max()
    while (left < right) {
        val mid = (left + right) / 2
        val hours = piles.sumOf { (it + mid - 1) / mid }
        if (hours <= h) right = mid else left = mid + 1
    }
    return left
}
