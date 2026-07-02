// title: Add Two Numbers
// category: linked list

fun addTwoNumbers(l1: ListNode?, l2: ListNode?): ListNode? {
    val dummy = ListNode(0)
    var tail = dummy
    var p = l1
    var q = l2
    var carry = 0
    while (p != null || q != null || carry != 0) {
        val sum = (p?.value ?: 0) + (q?.value ?: 0) + carry
        carry = sum / 10
        tail.next = ListNode(sum % 10)
        tail = tail.next!!
        p = p?.next
        q = q?.next
    }
    return dummy.next
}
