// title: Valid Parentheses
// category: stack

fun isValid(s: String): Boolean {
    val stack = ArrayDeque<Char>()
    val pairs = mapOf(')' to '(', ']' to '[', '}' to '{')
    for (c in s) {
        if (c in pairs.values) stack.addLast(c)
        else if (stack.removeLastOrNull() != pairs[c]) return false
    }
    return stack.isEmpty()
}
