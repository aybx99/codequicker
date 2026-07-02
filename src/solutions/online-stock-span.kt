// title: Online Stock Span
// category: monotonic stack

class StockSpanner() {
    private val stack = ArrayDeque<IntArray>()

    fun next(price: Int): Int {
        var span = 1
        while (stack.isNotEmpty() && stack.last()[0] <= price) {
            span += stack.removeLast()[1]
        }
        stack.addLast(intArrayOf(price, span))
        return span
    }
}
