// title: Odd Even Linked List
// category: linked list

fun oddEvenList(head: ListNode?): ListNode? {
    if (head?.next == null) return head
    var odd = head
    var even = head.next
    val evenHead = even
    while (even?.next != null) {
        odd?.next = even.next
        odd = odd?.next
        even.next = odd?.next
        even = even.next
    }
    odd?.next = evenHead
    return head
}
