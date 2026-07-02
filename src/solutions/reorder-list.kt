// title: Reorder List
// category: linked list

fun reorderList(head: ListNode?): Unit {
    if (head?.next == null) return
    var slow = head
    var fast = head
    while (fast?.next != null) {
        slow = slow?.next
        fast = fast.next?.next
    }
    var second = slow?.next
    slow?.next = null
    var prev: ListNode? = null
    while (second != null) {
        val next = second.next
        second.next = prev
        prev = second
        second = next
    }
    var first = head
    var back = prev
    while (back != null) {
        val f = first?.next
        val b = back.next
        first?.next = back
        back.next = f
        first = f
        back = b
    }
}
