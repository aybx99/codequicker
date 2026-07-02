var X=Object.defineProperty;var Y=(n,e,r)=>e in n?X(n,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):n[e]=r;var g=(n,e,r)=>Y(n,typeof e!="symbol"?e+"":e,r);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&t(l)}).observe(document,{childList:!0,subtree:!0});function r(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function t(i){if(i.ep)return;i.ep=!0;const s=r(i);fetch(i.href,s)}})();const J=5e3;class nn{constructor(e,r){g(this,"code");g(this,"states");g(this,"pos",0);g(this,"errorFlag",!1);g(this,"startTime",0);g(this,"endTime",0);g(this,"correctPresses",0);g(this,"errorPresses",0);g(this,"missed",new Map);g(this,"keyTime",new Map);g(this,"lastKeyAt",0);this.settings=r,this.code=e,this.states=new Array(e.length).fill("pending")}get started(){return this.startTime>0}get finished(){return this.endTime>0}elapsedMs(){return this.started?(this.finished?this.endTime:Date.now())-this.startTime:0}handleKey(e){if(this.finished)return null;if(e==="Backspace")return this.backspace();const r=e==="Enter"?`
`:e;if(r.length!==1)return null;this.started||(this.startTime=Date.now());const t=Date.now(),i=this.code[this.pos],s=[],l=r!==i;if(l){if(this.errorPresses++,this.missed.set(i,(this.missed.get(i)??0)+1),this.lastKeyAt=0,this.settings.strict)return this.errorFlag=!0,{changed:s,finished:!1,wrong:l};this.states[this.pos]="incorrect",s.push(this.pos),this.pos++,this.skipIndent(i,s)}else{if(this.correctPresses++,this.lastKeyAt>0){const o=t-this.lastKeyAt;if(o<J){const c=this.keyTime.get(i)??{total:0,n:0};c.total+=o,c.n++,this.keyTime.set(i,c)}}this.lastKeyAt=t,this.errorFlag=!1,this.states[this.pos]="correct",s.push(this.pos),this.pos++,this.skipIndent(i,s)}return this.pos>=this.code.length?(this.endTime=t,{changed:s,finished:!0,wrong:l}):{changed:s,finished:!1,wrong:l}}skipIndent(e,r){if(!(e!==`
`||!this.settings.autoIndent))for(;this.pos<this.code.length&&this.code[this.pos]===" ";)this.states[this.pos]="auto",r.push(this.pos),this.pos++}backspace(){if(this.errorFlag)return this.errorFlag=!1,{changed:[],finished:!1,wrong:!1};if(this.pos===0)return null;const e=[];for(this.pos--;this.pos>0&&this.states[this.pos]==="auto";)this.states[this.pos]="pending",e.push(this.pos),this.pos--;return this.states[this.pos]="pending",e.push(this.pos),{changed:e,finished:!1,wrong:!1}}wpm(){const e=this.elapsedMs()/6e4;return e>0?this.correctPresses/5/e:0}rawWpm(){const e=this.elapsedMs()/6e4;return e>0?(this.correctPresses+this.errorPresses)/5/e:0}accuracy(){const e=this.correctPresses+this.errorPresses;return e>0?this.correctPresses/e*100:100}slowestKeys(e=5){return[...this.keyTime.entries()].filter(([,r])=>r.n>=2).map(([r,t])=>({key:r,avgMs:t.total/t.n})).sort((r,t)=>t.avgMs-r.avgMs).slice(0,e)}missedKeys(e=5){return[...this.missed.entries()].map(([r,t])=>({key:r,count:t})).sort((r,t)=>t.count-r.count).slice(0,e)}}const tn=new Set(["as","break","class","continue","do","else","false","for","fun","if","in","interface","is","null","object","package","return","super","this","throw","true","try","typealias","val","var","when","while","by","catch","constructor","finally","get","import","init","set","where","abstract","annotation","companion","const","crossinline","data","enum","external","final","infix","inline","inner","internal","lateinit","noinline","open","operator","out","override","private","protected","public","reified","sealed","suspend","tailrec","vararg","it"]),en="+-*/%=<>!&|?:.^~\\",rn="(){}[],;",C=n=>/[A-Za-z_]/.test(n),j=n=>/[A-Za-z0-9_]/.test(n);function sn(n){const e=new Array(n.length).fill("ws"),r=(s,l,o)=>{for(let c=s;c<l;c++)e[c]=o};let t=0,i="";for(;t<n.length;){const s=n[t];if(s===" "||s===`
`||s==="	"||s==="\r"){t++;continue}if(s==="/"&&n[t+1]==="/"){const o=t;for(;t<n.length&&n[t]!==`
`;)t++;r(o,t,"comment"),i="";continue}if(s==="/"&&n[t+1]==="*"){const o=t;for(t+=2;t<n.length&&!(n[t]==="*"&&n[t+1]==="/");)t++;t=Math.min(n.length,t+2),r(o,t,"comment"),i="";continue}if(s==='"'){const o=t;if(n.startsWith('"""',t)){for(t+=3;t<n.length&&!n.startsWith('"""',t);)t++;t=Math.min(n.length,t+3)}else{for(t++;t<n.length&&n[t]!=='"'&&n[t]!==`
`;)n[t]==="\\"&&t++,t++;n[t]==='"'&&t++}r(o,t,"string");const c=n.slice(o,t),u=/\$\{[^}]*\}|\$[A-Za-z_][A-Za-z0-9_]*/g;let f;for(;f=u.exec(c);)r(o+f.index,o+f.index+f[0].length,"template");i="";continue}if(s==="'"){const o=t;t++,n[t]==="\\"&&t++,t++,n[t]==="'"&&t++,r(o,Math.min(t,n.length),"string"),i="";continue}if(/[0-9]/.test(s)){const o=t;if(s==="0"&&(n[t+1]==="x"||n[t+1]==="X"))for(t+=2;t<n.length&&/[0-9a-fA-F_]/.test(n[t]);)t++;else{for(;t<n.length&&/[0-9_]/.test(n[t]);)t++;if(n[t]==="."&&/[0-9]/.test(n[t+1]??""))for(t++;t<n.length&&/[0-9_]/.test(n[t]);)t++}/[LfF]/.test(n[t]??"")&&t++,r(o,t,"number"),i="";continue}if(s==="@"&&C(n[t+1]??"")){const o=t;for(t++;t<n.length&&j(n[t]);)t++;r(o,t,"annotation"),i="";continue}if(s==="`"){const o=t;for(t++;t<n.length&&n[t]!=="`";)t++;t=Math.min(n.length,t+1),r(o,t,"ident"),i="";continue}if(C(s)){const o=t;for(;t<n.length&&j(n[t]);)t++;const c=n.slice(o,t);let u;if(tn.has(c))u="keyword";else if(i==="fun")u="function";else if(i==="class"||i==="object"||i==="interface")u="type";else if(/[A-Z]/.test(c[0]))u="type";else{let f=t;for(;n[f]===" ";)f++;u=n[f]==="("||n[f]==="{"?"function":"ident"}r(o,t,u),i=c;continue}if(rn.includes(s)){e[t]="punct",t++,i="";continue}const l=t;for(;t<n.length&&en.includes(n[t]);)t++;t===l?(e[t]="ident",t++):r(l,t,"operator"),i=""}return e}function an(n,e){const r=sn(n);e.replaceChildren();const t=document.createElement("div");t.className="code";const i=document.createElement("div");i.className="caret",t.appendChild(i);const s=[];let l=E(t);for(let o=0;o<n.length;o++){const c=n[o],u=document.createElement("span");c===`
`?(u.className="char newline pending",l.appendChild(u),l=E(t)):(u.className=`char tok-${r[o]} pending`,u.textContent=c,l.appendChild(u)),s.push(u)}return e.appendChild(t),{codeEl:t,caretEl:i,chars:s}}function E(n){const e=document.createElement("div");return e.className="line",n.appendChild(e),e}function on(n,e,r){for(const t of r){const i=n.chars[t];i.classList.remove("pending","correct","incorrect","auto"),i.classList.add(e[t])}}function S(n,e,r){const t=n.chars.length-1,i=n.chars[Math.min(e,t)],s=i.offsetLeft+(e>t?i.offsetWidth:0),l=i.offsetTop;n.caretEl.style.transform=`translate(${s}px, ${l}px)`;const o=i.parentElement,c=Math.max(0,o.offsetTop+o.offsetHeight/2-r.clientHeight*.45),u=r.clientWidth,f=Math.max(0,s-u*.6);n.codeEl.style.transform=`translate(${-f}px, ${-c}px)`,r.classList.toggle("more-left",f>0),r.classList.toggle("more-right",o.scrollWidth-f>u+1)}const D="codequicker.settings.v1",N={autoIndent:!0,strict:!0};function ln(){try{return{...N,...JSON.parse(localStorage.getItem(D)??"{}")}}catch{return{...N}}}function M(n){localStorage.setItem(D,JSON.stringify(n))}const R="codequicker.scope.v1";function un(){return localStorage.getItem(R)||"all"}function cn(n){localStorage.setItem(R,n)}const mn=`// title: Add Two Numbers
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
`,dn=`// title: Binary Tree Level Order Traversal
// category: binary tree

fun levelOrder(root: TreeNode?): List<List<Int>> {
    val res = mutableListOf<List<Int>>()
    val queue = ArrayDeque<TreeNode>()
    root?.let { queue.add(it) }
    while (queue.isNotEmpty()) {
        val level = mutableListOf<Int>()
        repeat(queue.size) {
            val node = queue.removeFirst()
            level.add(node.value)
            node.left?.let { queue.add(it) }
            node.right?.let { queue.add(it) }
        }
        res.add(level)
    }
    return res
}
`,fn=`// title: Clone Graph
// category: graph · dfs

fun cloneGraph(node: Node?): Node? {
    val clones = HashMap<Node, Node>()

    fun dfs(current: Node): Node {
        clones[current]?.let { return it }
        val copy = Node(current.value)
        clones[current] = copy
        for (neighbor in current.neighbors) {
            copy.neighbors.add(neighbor?.let { dfs(it) })
        }
        return copy
    }

    return node?.let { dfs(it) }
}
`,pn=`// title: Coin Change
// category: dp · 1d

fun coinChange(coins: IntArray, amount: Int): Int {
    val dp = IntArray(amount + 1) { amount + 1 }
    dp[0] = 0
    for (a in 1..amount) {
        for (coin in coins) {
            if (coin <= a) dp[a] = minOf(dp[a], dp[a - coin] + 1)
        }
    }
    return if (dp[amount] > amount) -1 else dp[amount]
}
`,hn=`// title: Container With Most Water
// category: arrays · two pointers

fun maxArea(height: IntArray): Int {
    var left = 0
    var right = height.size - 1
    var max = 0
    while (left < right) {
        val area = minOf(height[left], height[right]) * (right - left)
        max = maxOf(max, area)
        if (height[left] < height[right]) {
            left++
        } else {
            right--
        }
    }
    return max
}
`,gn=`// title: Course Schedule
// category: graph · bfs

fun canFinish(numCourses: Int, prerequisites: Array<IntArray>): Boolean {
    val adj = Array(numCourses) { mutableListOf<Int>() }
    val indegree = IntArray(numCourses)
    for (p in prerequisites) {
        adj[p[1]].add(p[0])
        indegree[p[0]]++
    }
    val queue = ArrayDeque<Int>()
    for (i in 0 until numCourses) {
        if (indegree[i] == 0) queue.add(i)
    }
    var taken = 0
    while (queue.isNotEmpty()) {
        val course = queue.removeFirst()
        taken++
        for (next in adj[course]) {
            if (--indegree[next] == 0) queue.add(next)
        }
    }
    return taken == numCourses
}
`,vn=`// title: Daily Temperatures
// category: monotonic stack

fun dailyTemperatures(temperatures: IntArray): IntArray {
    val answer = IntArray(temperatures.size)
    val stack = ArrayDeque<Int>()
    for (i in temperatures.indices) {
        while (stack.isNotEmpty() && temperatures[i] > temperatures[stack.last()]) {
            val prev = stack.removeLast()
            answer[prev] = i - prev
        }
        stack.addLast(i)
    }
    return answer
}
`,yn=`// title: Delete Operation for Two Strings
// category: dp · edit distance

fun minDistance(word1: String, word2: String): Int {
    val m = word1.length
    val n = word2.length
    val dp = Array(m + 1) { IntArray(n + 1) }
    for (i in 1..m) {
        for (j in 1..n) {
            dp[i][j] = if (word1[i - 1] == word2[j - 1]) {
                dp[i - 1][j - 1] + 1
            } else {
                maxOf(dp[i - 1][j], dp[i][j - 1])
            }
        }
    }
    val lcs = dp[m][n]
    return m + n - 2 * lcs
}
`,_n=`// title: Edit Distance
// category: dp · edit distance

fun minDistance(word1: String, word2: String): Int {
    val m = word1.length
    val n = word2.length
    val dp = Array(m + 1) { IntArray(n + 1) }
    for (i in 0..m) dp[i][0] = i
    for (j in 0..n) dp[0][j] = j
    for (i in 1..m) {
        for (j in 1..n) {
            if (word1[i - 1] == word2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1]
            } else {
                dp[i][j] = 1 + minOf(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
            }
        }
    }
    return dp[m][n]
}
`,bn=`// title: Evaluate Reverse Polish Notation
// category: stack

fun evalRPN(tokens: Array<String>): Int {
    val stack = ArrayDeque<Int>()
    for (token in tokens) {
        when (token) {
            "+", "-", "*", "/" -> {
                val b = stack.removeLast()
                val a = stack.removeLast()
                stack.addLast(
                    when (token) {
                        "+" -> a + b
                        "-" -> a - b
                        "*" -> a * b
                        else -> a / b
                    }
                )
            }
            else -> stack.addLast(token.toInt())
        }
    }
    return stack.last()
}
`,wn=`// title: Find Minimum in Rotated Sorted Array
// category: binary search

fun findMin(nums: IntArray): Int {
    var left = 0
    var right = nums.size - 1
    while (left < right) {
        val mid = (left + right) / 2
        if (nums[mid] > nums[right]) left = mid + 1 else right = mid
    }
    return nums[left]
}
`,In=`// title: 4Sum II
// category: hash table

fun fourSumCount(nums1: IntArray, nums2: IntArray, nums3: IntArray, nums4: IntArray): Int {
    val sums = HashMap<Int, Int>()
    for (a in nums1) {
        for (b in nums2) {
            sums[a + b] = sums.getOrDefault(a + b, 0) + 1
        }
    }
    var count = 0
    for (c in nums3) {
        for (d in nums4) {
            count += sums.getOrDefault(-(c + d), 0)
        }
    }
    return count
}
`,xn=`// title: Group Anagrams
// category: hash table

fun groupAnagrams(strs: Array<String>): List<List<String>> {
    val groups = HashMap<String, MutableList<String>>()
    for (s in strs) {
        val key = String(s.toCharArray().apply { sort() })
        groups.getOrPut(key) { mutableListOf() }.add(s)
    }
    return groups.values.toList()
}
`,kn=`// title: House Robber
// category: dp · 1d

fun rob(nums: IntArray): Int {
    var prev = 0
    var curr = 0
    for (n in nums) {
        val next = maxOf(curr, prev + n)
        prev = curr
        curr = next
    }
    return curr
}
`,An=`// title: Insert Delete GetRandom O(1)
// category: hash table

class RandomizedSet() {
    private val indices = HashMap<Int, Int>()
    private val values = ArrayList<Int>()

    fun insert(value: Int): Boolean {
        if (value in indices) return false
        indices[value] = values.size
        values.add(value)
        return true
    }

    fun remove(value: Int): Boolean {
        val index = indices[value] ?: return false
        val last = values[values.size - 1]
        values[index] = last
        indices[last] = index
        values.removeAt(values.size - 1)
        indices.remove(value)
        return true
    }

    fun getRandom(): Int {
        return values.random()
    }
}
`,Sn=`// title: Insert Interval
// category: intervals

fun insert(intervals: Array<IntArray>, newInterval: IntArray): Array<IntArray> {
    val result = ArrayList<IntArray>()
    var i = 0
    val n = intervals.size
    while (i < n && intervals[i][1] < newInterval[0]) {
        result.add(intervals[i])
        i++
    }
    var start = newInterval[0]
    var end = newInterval[1]
    while (i < n && intervals[i][0] <= end) {
        start = minOf(start, intervals[i][0])
        end = maxOf(end, intervals[i][1])
        i++
    }
    result.add(intArrayOf(start, end))
    while (i < n) {
        result.add(intervals[i])
        i++
    }
    return result.toTypedArray()
}
`,Ln=`// title: K Closest Points to Origin
// category: priority queue

import java.util.PriorityQueue

fun kClosest(points: Array<IntArray>, k: Int): Array<IntArray> {
    val maxHeap = PriorityQueue<IntArray>(compareByDescending { it[0] * it[0] + it[1] * it[1] })
    for (point in points) {
        maxHeap.offer(point)
        if (maxHeap.size > k) {
            maxHeap.poll()
        }
    }
    return Array(k) { maxHeap.poll() }
}
`,On=`// title: Koko Eating Bananas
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
`,Cn=`// title: Kth Largest Element in an Array
// category: priority queue

import java.util.PriorityQueue

fun findKthLargest(nums: IntArray, k: Int): Int {
    val minHeap = PriorityQueue<Int>()
    for (num in nums) {
        minHeap.offer(num)
        if (minHeap.size > k) {
            minHeap.poll()
        }
    }
    return minHeap.peek()
}
`,jn=`// title: Longest Common Subsequence
// category: dp · lcs

fun longestCommonSubsequence(text1: String, text2: String): Int {
    val m = text1.length
    val n = text2.length
    val dp = Array(m + 1) { IntArray(n + 1) }
    for (i in 1..m) {
        for (j in 1..n) {
            dp[i][j] = if (text1[i - 1] == text2[j - 1]) {
                dp[i - 1][j - 1] + 1
            } else {
                maxOf(dp[i - 1][j], dp[i][j - 1])
            }
        }
    }
    return dp[m][n]
}
`,En=`// title: Longest Common Substring
// category: dp · lcs

fun longestCommonSubstring(a: String, b: String): Int {
    val m = a.length
    val n = b.length
    val dp = Array(m + 1) { IntArray(n + 1) }
    var best = 0
    for (i in 1..m) {
        for (j in 1..n) {
            if (a[i - 1] == b[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1
                best = maxOf(best, dp[i][j])
            }
        }
    }
    return best
}
`,Nn=`// title: Longest Consecutive Sequence
// category: hash table

fun longestConsecutive(nums: IntArray): Int {
    val set = nums.toHashSet()
    var longest = 0
    for (num in set) {
        if (num - 1 !in set) {
            var current = num
            var length = 1
            while (current + 1 in set) {
                current++
                length++
            }
            longest = maxOf(longest, length)
        }
    }
    return longest
}
`,Mn=`// title: Longest Increasing Subsequence (Binary Search)
// category: dp · lis

fun lengthOfLIS(nums: IntArray): Int {
    val tails = ArrayList<Int>()
    for (num in nums) {
        var lo = 0
        var hi = tails.size
        while (lo < hi) {
            val mid = (lo + hi) ushr 1
            if (tails[mid] < num) lo = mid + 1 else hi = mid
        }
        if (lo == tails.size) tails.add(num) else tails[lo] = num
    }
    return tails.size
}
`,qn=`// title: Longest Increasing Subsequence (DP)
// category: dp · lis

fun lengthOfLIS(nums: IntArray): Int {
    if (nums.isEmpty()) return 0
    val dp = IntArray(nums.size) { 1 }
    var best = 1
    for (i in nums.indices) {
        for (j in 0 until i) {
            if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
                dp[i] = dp[j] + 1
            }
        }
        best = maxOf(best, dp[i])
    }
    return best
}
`,Tn=`// title: Longest Palindromic Subsequence
// category: dp · lps

fun longestPalindromeSubseq(s: String): Int {
    val n = s.length
    val dp = Array(n) { IntArray(n) }
    for (i in n - 1 downTo 0) {
        dp[i][i] = 1
        for (j in i + 1 until n) {
            dp[i][j] = if (s[i] == s[j]) {
                dp[i + 1][j - 1] + 2
            } else {
                maxOf(dp[i + 1][j], dp[i][j - 1])
            }
        }
    }
    return dp[0][n - 1]
}
`,Pn=`// title: Longest Palindromic Substring
// category: dp · lps

fun longestPalindrome(s: String): String {
    if (s.isEmpty()) return ""
    var start = 0
    var end = 0
    for (i in s.indices) {
        val len = maxOf(expand(s, i, i), expand(s, i, i + 1))
        if (len > end - start + 1) {
            start = i - (len - 1) / 2
            end = i + len / 2
        }
    }
    return s.substring(start, end + 1)
}

private fun expand(s: String, left: Int, right: Int): Int {
    var l = left
    var r = right
    while (l >= 0 && r < s.length && s[l] == s[r]) {
        l--
        r++
    }
    return r - l - 1
}
`,zn=`// title: Longest Repeating Character Replacement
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
`,Dn=`// title: Longest Substring Without Repeating Characters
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
`,Rn=`// title: Lowest Common Ancestor of a Binary Tree
// category: binary tree

fun lowestCommonAncestor(root: TreeNode?, p: TreeNode?, q: TreeNode?): TreeNode? {
    if (root == null || root == p || root == q) return root
    val left = lowestCommonAncestor(root.left, p, q)
    val right = lowestCommonAncestor(root.right, p, q)
    return when {
        left != null && right != null -> root
        else -> left ?: right
    }
}
`,Fn=`// title: Maximal Square
// category: dp · 2d

fun maximalSquare(matrix: Array<CharArray>): Int {
    val m = matrix.size
    val n = matrix[0].size
    val dp = Array(m + 1) { IntArray(n + 1) }
    var maxSide = 0
    for (i in 1..m) {
        for (j in 1..n) {
            if (matrix[i - 1][j - 1] == '1') {
                dp[i][j] = minOf(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) + 1
                maxSide = maxOf(maxSide, dp[i][j])
            }
        }
    }
    return maxSide * maxSide
}
`,Hn=`// title: Maximum Subarray
// category: dp · 1d

fun maxSubArray(nums: IntArray): Int {
    var best = nums[0]
    var curr = nums[0]
    for (i in 1 until nums.size) {
        curr = maxOf(nums[i], curr + nums[i])
        best = maxOf(best, curr)
    }
    return best
}
`,$n=`// title: Merge Intervals
// category: intervals

fun merge(intervals: Array<IntArray>): Array<IntArray> {
    intervals.sortBy { it[0] }
    val res = mutableListOf<IntArray>()
    for (interval in intervals) {
        val last = res.lastOrNull()
        if (last != null && interval[0] <= last[1]) {
            last[1] = maxOf(last[1], interval[1])
        } else {
            res.add(interval)
        }
    }
    return res.toTypedArray()
}
`,Kn=`// title: Min Stack
// category: stack

class MinStack() {
    private val stack = ArrayDeque<Int>()
    private val minStack = ArrayDeque<Int>()

    fun push(value: Int) {
        stack.addLast(value)
        val min = if (minStack.isEmpty()) value else minOf(value, minStack.last())
        minStack.addLast(min)
    }

    fun pop() {
        stack.removeLast()
        minStack.removeLast()
    }

    fun top(): Int = stack.last()

    fun getMin(): Int = minStack.last()
}
`,Bn=`// title: Minimum Path Sum
// category: dp · 2d

fun minPathSum(grid: Array<IntArray>): Int {
    val m = grid.size
    val n = grid[0].size
    val dp = Array(m) { IntArray(n) }
    dp[0][0] = grid[0][0]
    for (j in 1 until n) dp[0][j] = dp[0][j - 1] + grid[0][j]
    for (i in 1 until m) dp[i][0] = dp[i - 1][0] + grid[i][0]
    for (i in 1 until m) {
        for (j in 1 until n) {
            dp[i][j] = minOf(dp[i - 1][j], dp[i][j - 1]) + grid[i][j]
        }
    }
    return dp[m - 1][n - 1]
}
`,Wn=`// title: Network Delay Time
// category: graph · dijkstra

import java.util.PriorityQueue

fun networkDelayTime(times: Array<IntArray>, n: Int, k: Int): Int {
    val graph = Array(n + 1) { mutableListOf<IntArray>() }
    for ((u, v, w) in times) {
        graph[u].add(intArrayOf(v, w))
    }
    val dist = IntArray(n + 1) { Int.MAX_VALUE }
    dist[k] = 0
    val heap = PriorityQueue<IntArray>(compareBy { it[1] })
    heap.offer(intArrayOf(k, 0))
    while (heap.isNotEmpty()) {
        val (node, d) = heap.poll()
        if (d > dist[node]) continue
        for ((next, w) in graph[node]) {
            val nd = d + w
            if (nd < dist[next]) {
                dist[next] = nd
                heap.offer(intArrayOf(next, nd))
            }
        }
    }
    val ans = (1..n).maxOf { dist[it] }
    return if (ans == Int.MAX_VALUE) -1 else ans
}
`,Un=`// title: Next Greater Element II
// category: monotonic stack

fun nextGreaterElements(nums: IntArray): IntArray {
    val n = nums.size
    val result = IntArray(n) { -1 }
    val stack = ArrayDeque<Int>()
    for (i in 0 until 2 * n) {
        val num = nums[i % n]
        while (stack.isNotEmpty() && nums[stack.last()] < num) {
            result[stack.removeLast()] = num
        }
        if (i < n) {
            stack.addLast(i)
        }
    }
    return result
}
`,Zn=`// title: Number of Islands
// category: graph · dfs

fun numIslands(grid: Array<CharArray>): Int {
    fun sink(r: Int, c: Int) {
        if (r !in grid.indices || c !in grid[0].indices) return
        if (grid[r][c] != '1') return
        grid[r][c] = '0'
        sink(r + 1, c)
        sink(r - 1, c)
        sink(r, c + 1)
        sink(r, c - 1)
    }
    var count = 0
    for (r in grid.indices) {
        for (c in grid[0].indices) {
            if (grid[r][c] == '1') {
                count++
                sink(r, c)
            }
        }
    }
    return count
}
`,Qn=`// title: Odd Even Linked List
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
`,Gn=`// title: Online Stock Span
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
`,Vn=`// title: Pacific Atlantic Water Flow
// category: graph · dfs

fun pacificAtlantic(heights: Array<IntArray>): List<List<Int>> {
    val rows = heights.size
    val cols = heights[0].size
    val pacific = Array(rows) { BooleanArray(cols) }
    val atlantic = Array(rows) { BooleanArray(cols) }

    fun dfs(r: Int, c: Int, ocean: Array<BooleanArray>, prev: Int) {
        if (r < 0 || r >= rows || c < 0 || c >= cols) return
        if (ocean[r][c] || heights[r][c] < prev) return
        ocean[r][c] = true
        dfs(r + 1, c, ocean, heights[r][c])
        dfs(r - 1, c, ocean, heights[r][c])
        dfs(r, c + 1, ocean, heights[r][c])
        dfs(r, c - 1, ocean, heights[r][c])
    }

    for (c in 0 until cols) {
        dfs(0, c, pacific, heights[0][c])
        dfs(rows - 1, c, atlantic, heights[rows - 1][c])
    }
    for (r in 0 until rows) {
        dfs(r, 0, pacific, heights[r][0])
        dfs(r, cols - 1, atlantic, heights[r][cols - 1])
    }

    val result = ArrayList<List<Int>>()
    for (r in 0 until rows) {
        for (c in 0 until cols) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.add(listOf(r, c))
            }
        }
    }
    return result
}
`,Xn=`// title: Palindromic Substrings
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
`,Yn=`// title: Path With Minimum Effort
// category: graph · dijkstra

import java.util.PriorityQueue

fun minimumEffortPath(heights: Array<IntArray>): Int {
    val rows = heights.size
    val cols = heights[0].size
    val effort = Array(rows) { IntArray(cols) { Int.MAX_VALUE } }
    effort[0][0] = 0
    val heap = PriorityQueue<IntArray>(compareBy { it[0] })
    heap.offer(intArrayOf(0, 0, 0))
    val dirs = arrayOf(intArrayOf(1, 0), intArrayOf(-1, 0), intArrayOf(0, 1), intArrayOf(0, -1))
    while (heap.isNotEmpty()) {
        val (e, r, c) = heap.poll()
        if (r == rows - 1 && c == cols - 1) return e
        if (e > effort[r][c]) continue
        for ((dr, dc) in dirs) {
            val nr = r + dr
            val nc = c + dc
            if (nr in 0 until rows && nc in 0 until cols) {
                val ne = maxOf(e, Math.abs(heights[nr][nc] - heights[r][c]))
                if (ne < effort[nr][nc]) {
                    effort[nr][nc] = ne
                    heap.offer(intArrayOf(ne, nr, nc))
                }
            }
        }
    }
    return 0
}
`,Jn=`// title: Product of Array Except Self
// category: arrays · prefix sum

fun productExceptSelf(nums: IntArray): IntArray {
    val res = IntArray(nums.size)
    var prefix = 1
    for (i in nums.indices) {
        res[i] = prefix
        prefix *= nums[i]
    }
    var suffix = 1
    for (i in nums.indices.reversed()) {
        res[i] *= suffix
        suffix *= nums[i]
    }
    return res
}
`,nt=`// title: Remove Nth Node From End of List
// category: linked list

fun removeNthFromEnd(head: ListNode?, n: Int): ListNode? {
    val dummy = ListNode(0)
    dummy.next = head
    var fast: ListNode? = dummy
    var slow: ListNode? = dummy
    repeat(n) { fast = fast?.next }
    while (fast?.next != null) {
        fast = fast?.next
        slow = slow?.next
    }
    slow?.next = slow?.next?.next
    return dummy.next
}
`,tt=`// title: Reorder List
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
`,et=`// title: Rotate Image
// category: matrix

fun rotate(matrix: Array<IntArray>): Unit {
    val n = matrix.size
    for (i in 0 until n) {
        for (j in i + 1 until n) {
            val temp = matrix[i][j]
            matrix[i][j] = matrix[j][i]
            matrix[j][i] = temp
        }
    }
    for (row in matrix) {
        row.reverse()
    }
}
`,rt=`// title: Rotting Oranges
// category: graph · bfs

fun orangesRotting(grid: Array<IntArray>): Int {
    val rows = grid.size
    val cols = grid[0].size
    val queue = ArrayDeque<Int>()
    var fresh = 0
    for (r in 0 until rows) {
        for (c in 0 until cols) {
            when (grid[r][c]) {
                2 -> queue.addLast(r * cols + c)
                1 -> fresh++
            }
        }
    }
    if (fresh == 0) return 0
    val directions = arrayOf(intArrayOf(1, 0), intArrayOf(-1, 0), intArrayOf(0, 1), intArrayOf(0, -1))
    var minutes = 0
    while (queue.isNotEmpty() && fresh > 0) {
        minutes++
        repeat(queue.size) {
            val cell = queue.removeFirst()
            val r = cell / cols
            val c = cell % cols
            for (d in directions) {
                val nr = r + d[0]
                val nc = c + d[1]
                if (nr in 0 until rows && nc in 0 until cols && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2
                    fresh--
                    queue.addLast(nr * cols + nc)
                }
            }
        }
    }
    return if (fresh == 0) minutes else -1
}
`,it=`// title: Search in Rotated Sorted Array
// category: binary search

fun search(nums: IntArray, target: Int): Int {
    var left = 0
    var right = nums.size - 1
    while (left <= right) {
        val mid = (left + right) / 2
        when {
            nums[mid] == target -> return mid
            nums[left] <= nums[mid] -> {
                if (target in nums[left]..nums[mid]) right = mid - 1 else left = mid + 1
            }
            else -> {
                if (target in nums[mid]..nums[right]) left = mid + 1 else right = mid - 1
            }
        }
    }
    return -1
}
`,st=`// title: Set Matrix Zeroes
// category: matrix

fun setZeroes(matrix: Array<IntArray>): Unit {
    val rows = matrix.size
    val cols = matrix[0].size
    var firstRowZero = false
    var firstColZero = false
    for (j in 0 until cols) {
        if (matrix[0][j] == 0) firstRowZero = true
    }
    for (i in 0 until rows) {
        if (matrix[i][0] == 0) firstColZero = true
    }
    for (i in 1 until rows) {
        for (j in 1 until cols) {
            if (matrix[i][j] == 0) {
                matrix[i][0] = 0
                matrix[0][j] = 0
            }
        }
    }
    for (i in 1 until rows) {
        for (j in 1 until cols) {
            if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                matrix[i][j] = 0
            }
        }
    }
    if (firstRowZero) {
        for (j in 0 until cols) matrix[0][j] = 0
    }
    if (firstColZero) {
        for (i in 0 until rows) matrix[i][0] = 0
    }
}
`,at=`// title: Spiral Matrix
// category: matrix

fun spiralOrder(matrix: Array<IntArray>): List<Int> {
    val result = mutableListOf<Int>()
    var top = 0
    var bottom = matrix.size - 1
    var left = 0
    var right = matrix[0].size - 1
    while (top <= bottom && left <= right) {
        for (col in left..right) {
            result.add(matrix[top][col])
        }
        top++
        for (row in top..bottom) {
            result.add(matrix[row][right])
        }
        right--
        if (top <= bottom) {
            for (col in right downTo left) {
                result.add(matrix[bottom][col])
            }
            bottom--
        }
        if (left <= right) {
            for (row in bottom downTo top) {
                result.add(matrix[row][left])
            }
            left++
        }
    }
    return result
}
`,ot=`// title: Subarray Sum Equals K
// category: arrays · prefix sum

fun subarraySum(nums: IntArray, k: Int): Int {
    val counts = HashMap<Int, Int>()
    counts[0] = 1
    var sum = 0
    var result = 0
    for (num in nums) {
        sum += num
        result += counts.getOrDefault(sum - k, 0)
        counts[sum] = counts.getOrDefault(sum, 0) + 1
    }
    return result
}
`,lt=`// title: 3Sum
// category: arrays · two pointers

fun threeSum(nums: IntArray): List<List<Int>> {
    nums.sort()
    val res = mutableListOf<List<Int>>()
    for (i in 0..nums.size - 3) {
        if (i > 0 && nums[i] == nums[i - 1]) continue
        var lo = i + 1
        var hi = nums.size - 1
        while (lo < hi) {
            val sum = nums[i] + nums[lo] + nums[hi]
            when {
                sum < 0 -> lo++
                sum > 0 -> hi--
                else -> {
                    res.add(listOf(nums[i], nums[lo], nums[hi]))
                    while (lo < hi && nums[lo] == nums[lo + 1]) lo++
                    while (lo < hi && nums[hi] == nums[hi - 1]) hi--
                    lo++
                    hi--
                }
            }
        }
    }
    return res
}
`,ut=`// title: Top K Frequent Elements
// category: priority queue

import java.util.PriorityQueue

fun topKFrequent(nums: IntArray, k: Int): IntArray {
    val counts = HashMap<Int, Int>()
    for (num in nums) {
        counts[num] = counts.getOrDefault(num, 0) + 1
    }
    val minHeap = PriorityQueue<Int>(compareBy { counts[it] })
    for (num in counts.keys) {
        minHeap.offer(num)
        if (minHeap.size > k) {
            minHeap.poll()
        }
    }
    return IntArray(k) { minHeap.poll() }
}
`,ct=`// title: Two Sum II - Input Array Is Sorted
// category: arrays · two pointers

fun twoSum(numbers: IntArray, target: Int): IntArray {
    var left = 0
    var right = numbers.size - 1
    while (left < right) {
        val sum = numbers[left] + numbers[right]
        when {
            sum == target -> return intArrayOf(left + 1, right + 1)
            sum < target -> left++
            else -> right--
        }
    }
    return intArrayOf(-1, -1)
}
`,mt=`// title: Unique Paths
// category: dp · 2d

fun uniquePaths(m: Int, n: Int): Int {
    val dp = IntArray(n) { 1 }
    for (i in 1 until m) {
        for (j in 1 until n) {
            dp[j] += dp[j - 1]
        }
    }
    return dp[n - 1]
}
`,dt=`// title: Validate Binary Search Tree
// category: binary tree

fun isValidBST(root: TreeNode?): Boolean {
    return validate(root, Long.MIN_VALUE, Long.MAX_VALUE)
}

private fun validate(node: TreeNode?, low: Long, high: Long): Boolean {
    if (node == null) return true
    if (node.value <= low || node.value >= high) return false
    return validate(node.left, low, node.value.toLong()) &&
        validate(node.right, node.value.toLong(), high)
}
`,ft=Object.assign({"./solutions/add-two-numbers.kt":mn,"./solutions/binary-tree-level-order-traversal.kt":dn,"./solutions/clone-graph.kt":fn,"./solutions/coin-change.kt":pn,"./solutions/container-with-most-water.kt":hn,"./solutions/course-schedule.kt":gn,"./solutions/daily-temperatures.kt":vn,"./solutions/delete-operation-for-two-strings.kt":yn,"./solutions/edit-distance.kt":_n,"./solutions/evaluate-reverse-polish-notation.kt":bn,"./solutions/find-minimum-in-rotated-sorted-array.kt":wn,"./solutions/four-sum-ii.kt":In,"./solutions/group-anagrams.kt":xn,"./solutions/house-robber.kt":kn,"./solutions/insert-delete-getrandom-o1.kt":An,"./solutions/insert-interval.kt":Sn,"./solutions/k-closest-points-to-origin.kt":Ln,"./solutions/koko-eating-bananas.kt":On,"./solutions/kth-largest-element-in-an-array.kt":Cn,"./solutions/longest-common-subsequence.kt":jn,"./solutions/longest-common-substring.kt":En,"./solutions/longest-consecutive-sequence.kt":Nn,"./solutions/longest-increasing-subsequence-binary-search.kt":Mn,"./solutions/longest-increasing-subsequence.kt":qn,"./solutions/longest-palindromic-subsequence.kt":Tn,"./solutions/longest-palindromic-substring.kt":Pn,"./solutions/longest-repeating-character-replacement.kt":zn,"./solutions/longest-substring-without-repeating-characters.kt":Dn,"./solutions/lowest-common-ancestor-of-a-binary-tree.kt":Rn,"./solutions/maximal-square.kt":Fn,"./solutions/maximum-subarray.kt":Hn,"./solutions/merge-intervals.kt":$n,"./solutions/min-stack.kt":Kn,"./solutions/minimum-path-sum.kt":Bn,"./solutions/network-delay-time.kt":Wn,"./solutions/next-greater-element-ii.kt":Un,"./solutions/number-of-islands.kt":Zn,"./solutions/odd-even-linked-list.kt":Qn,"./solutions/online-stock-span.kt":Gn,"./solutions/pacific-atlantic-water-flow.kt":Vn,"./solutions/palindromic-substrings.kt":Xn,"./solutions/path-with-minimum-effort.kt":Yn,"./solutions/product-of-array-except-self.kt":Jn,"./solutions/remove-nth-node-from-end-of-list.kt":nt,"./solutions/reorder-list.kt":tt,"./solutions/rotate-image.kt":et,"./solutions/rotting-oranges.kt":rt,"./solutions/search-in-rotated-sorted-array.kt":it,"./solutions/set-matrix-zeroes.kt":st,"./solutions/spiral-matrix.kt":at,"./solutions/subarray-sum-equals-k.kt":ot,"./solutions/three-sum.kt":lt,"./solutions/top-k-frequent-elements.kt":ut,"./solutions/two-sum-ii-sorted.kt":ct,"./solutions/unique-paths.kt":mt,"./solutions/validate-binary-search-tree.kt":dt});function pt(n,e){const r=n.split("/").pop().replace(/\.kt$/,"");let t=r.replace(/-/g," "),i="misc";const s=e.split(`
`);let l=0;for(const c of s){const u=c.match(/^\/\/\s*(title|category)\s*:\s*(.+)$/);if(!u)break;u[1]==="title"?t=u[2].trim():i=u[2].trim(),l++}for(;l<s.length&&s[l].trim()==="";)l++;const o=s.slice(l).map(c=>c.replace(/\t/g,"    ").replace(/\s+$/,"")).join(`
`).replace(/\n+$/,"");return{id:r,title:t,category:i,code:o}}const I=Object.entries(ft).map(([n,e])=>pt(n,e)).sort((n,e)=>n.category.localeCompare(e.category)||n.title.localeCompare(e.title)),F="codequicker.results.v1";function H(){try{return JSON.parse(localStorage.getItem(F)??"{}")}catch{return{}}}function $(n){return H()[n]??[]}function L(n){return $(n).reduce((e,r)=>Math.max(e,r.wpm),0)}function ht(n,e){const r=H(),t=r[n]??[];t.push(e),r[n]=t.slice(-50),localStorage.setItem(F,JSON.stringify(r))}const m=n=>document.getElementById(n),a={live:m("live"),liveWpm:m("live-wpm"),liveAcc:m("live-acc"),liveTime:m("live-time"),title:m("problem-title"),category:m("problem-category"),scopePill:m("scope-pill"),pb:m("problem-pb"),window:m("code-window"),results:m("results"),resTitle:m("res-title"),resBadge:m("res-pb-badge"),resWpm:m("res-wpm"),resDelta:m("res-delta"),resAcc:m("res-acc"),resTime:m("res-time"),resRaw:m("res-raw"),resHistory:m("res-history"),resSlow:m("res-slow"),resMissed:m("res-missed"),menu:m("menu"),menuList:m("menu-list"),menuSettings:m("menu-settings"),menuScope:m("menu-scope"),menuRandom:m("menu-random")};let y=ln(),w="typing",p,d,_,x=-1,q=0;function v(n){w=n,a.results.classList.toggle("hidden",n!=="results"),a.menu.classList.toggle("hidden",n!=="menu")}const gt=18,vt=13,yt=16;let k=0;function _t(){if(k)return k;const n=document.createElement("span");return n.style.cssText="position:absolute;visibility:hidden;white-space:pre;font-size:100px",n.style.fontFamily=getComputedStyle(a.window).fontFamily,n.textContent="0".repeat(80),document.body.appendChild(n),k=n.offsetWidth/80/100,n.remove(),k}function K(n){const e=Math.max(1,...n.split(`
`).map(s=>s.length)),t=(a.window.clientWidth-yt)/(e*_t()),i=Math.max(vt,Math.min(gt,t));a.window.style.fontSize=`${i}px`}function b(n){p=n,d=new nn(n.code,y),K(n.code),_=an(n.code,a.window),x=-1,a.title.textContent=n.title,a.category.textContent=n.category;const e=L(n.id);a.pb.textContent=e>0?`best ${Math.round(e)} wpm`:"",O(),S(_,0,a.window)}let h=un();function B(){return h==="all"?I:I.filter(n=>n.category===h)}function W(){const n=B();return n[Math.floor(Math.random()*n.length)]}function U(){b(W())}function Z(){const n=B();if(n.length<2){b(n[0]??p);return}let e=p;for(;e.id===p.id;)e=n[Math.floor(Math.random()*n.length)];b(e)}function Q(n){h=n,cn(n),G()}function G(){a.scopePill.textContent=h==="all"?"all topics":h,a.scopePill.classList.toggle("scoped",h!=="all")}function V(n){const e=Math.round(n/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function O(){a.live.classList.toggle("active",d.started&&!d.finished),a.liveWpm.textContent=String(Math.round(d.wpm())),a.liveAcc.textContent=String(Math.round(d.accuracy())),a.liveTime.textContent=V(d.elapsedMs())}setInterval(()=>{w==="typing"&&d.started&&!d.finished&&O()},250);const bt={" ":"space","\n":"enter"},T=n=>bt[n]??n;function wt(){const n=d.wpm(),e=L(p.id),r=$(p.id);if(ht(p.id,{t:Date.now(),wpm:n,raw:d.rawWpm(),acc:d.accuracy(),ms:d.elapsedMs(),errors:d.errorPresses}),a.resTitle.textContent=p.title,a.resBadge.classList.toggle("hidden",!(e>0&&n>e)),a.resWpm.textContent=String(Math.round(n)),a.resAcc.textContent=`${Math.round(d.accuracy())}%`,a.resTime.textContent=V(d.elapsedMs()),a.resRaw.textContent=String(Math.round(d.rawWpm())),e>0){const t=Math.round(n-e);a.resDelta.textContent=`${t>0?"+":""}${t} vs best`,a.resDelta.className="tile-delta "+(t>0?"up":t<0?"down":"")}else a.resDelta.textContent="first run",a.resDelta.className="tile-delta";It([...r.slice(-9).map(t=>t.wpm),n]),P(a.resSlow,d.slowestKeys().map(t=>[T(t.key),`${Math.round(t.avgMs)} ms`])),P(a.resMissed,d.missedKeys().map(t=>[T(t.key),`×${t.count}`])),v("results")}function It(n){a.resHistory.replaceChildren();const e=Math.max(...n,1);n.forEach((r,t)=>{const i=document.createElement("div");i.className="bar"+(t===n.length-1?" bar-current":""),i.style.height=`${Math.max(6,r/e*100)}%`,i.title=`${Math.round(r)} wpm`,a.resHistory.appendChild(i)})}function P(n,e){if(n.replaceChildren(),e.length===0){const r=document.createElement("span");r.className="key-none",r.textContent="none — clean run",n.appendChild(r);return}for(const[r,t]of e){const i=document.createElement("span");i.className="key-chip";const s=document.createElement("kbd");s.textContent=r;const l=document.createElement("span");l.textContent=t,i.append(s,l),n.appendChild(i)}}function A(){a.menuSettings.replaceChildren(z(`auto-indent: ${y.autoIndent?"on":"off"}`,()=>{y={...y,autoIndent:!y.autoIndent},M(y),b(p),A()}),z(`errors: ${y.strict?"strict":"relaxed"}`,()=>{y={...y,strict:!y.strict},M(y),b(p),A()})),xt(),a.menuRandom.textContent=h==="all"?"→ random problem":`→ random in ${h}`,a.menuList.replaceChildren();const n=[...new Set(I.map(e=>e.category))];for(const e of n){const r=I.filter(l=>l.category===e),t=document.createElement("button");t.className="menu-cat menu-cat-btn"+(h===e?" active":"");const i=document.createElement("span");i.textContent=e;const s=document.createElement("span");s.className="menu-cat-count",s.textContent=String(r.length),t.append(i,s),t.addEventListener("click",()=>{Q(e),U(),v("typing")}),a.menuList.appendChild(t);for(const l of r){const o=document.createElement("button");o.className="menu-item"+(l.id===p.id?" active":"");const c=document.createElement("span");c.textContent=l.title;const u=document.createElement("span");u.className="menu-best";const f=L(l.id);u.textContent=f>0?`${Math.round(f)} wpm`:"",o.append(c,u),o.addEventListener("click",()=>{b(l),v("typing")}),a.menuList.appendChild(o)}}}function z(n,e){const r=document.createElement("button");return r.className="chip chip-btn",r.textContent=n,r.addEventListener("click",e),r}function xt(){const n=document.createElement("div");n.className="section-label",n.textContent="practice scope";const e=document.createElement("button");e.className="chip chip-btn scope-opt"+(h==="all"?" active":""),e.textContent=`all topics · ${I.length}`,e.addEventListener("click",()=>{Q("all"),U(),v("typing")});const r=document.createElement("span");r.className="scope-hint",r.textContent="or pick a topic below to drill only that one";const t=document.createElement("div");t.className="scope-row",t.append(e,r),a.menuScope.replaceChildren(n,t)}a.menuRandom.addEventListener("click",()=>{Z(),v("typing")});a.scopePill.addEventListener("click",()=>{A(),v("menu")});a.menu.addEventListener("click",n=>{n.target===a.menu&&v("typing")});window.addEventListener("resize",()=>{p&&(K(p.code),S(_,d.pos,a.window))});document.addEventListener("keydown",n=>{var r,t;if(n.metaKey||n.ctrlKey||n.altKey||n.isComposing)return;if(n.key==="Tab"){if(n.preventDefault(),w==="menu")return;b(p),v("typing");return}if(n.key==="Escape"){n.preventDefault(),w==="menu"?v("typing"):(A(),v("menu"));return}if(w==="menu")return;if(w==="results"){n.key==="Enter"&&(n.preventDefault(),Z(),v("typing"));return}if(n.key!=="Backspace"&&n.key!=="Enter"&&n.key.length!==1)return;n.preventDefault();const e=d.handleKey(n.key);e&&(_.caretEl.classList.add("typing"),window.clearTimeout(q),q=window.setTimeout(()=>_.caretEl.classList.remove("typing"),600),on(_,d.states,e.changed),x>=0&&((r=_.chars[x])==null||r.classList.remove("flagged"),x=-1),d.errorFlag&&(x=d.pos,(t=_.chars[x])==null||t.classList.add("flagged")),S(_,d.pos,a.window),O(),e.finished&&wt())});I.length===0?document.body.innerHTML='<p style="padding:2rem;font-family:monospace">No solutions found — add .kt files to src/solutions/</p>':(h!=="all"&&!I.some(n=>n.category===h)&&(h="all"),G(),b(W()),v("typing"));window.__cq={get engine(){return d},get current(){return p},get screen(){return w},get scope(){return h}};
