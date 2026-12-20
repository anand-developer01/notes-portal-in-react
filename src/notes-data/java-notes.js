const isHighlighted = 'java-notes'
const Links1 = 'java-notes'
const Links2 = 'spring-boot-notes'
const Links3 = 'java-practice'
const Links4 = 'vue3-projects'

const javaCodingInterviewQuestions = [
    ["Q01. Reverse a string", "A payment system needs to reverse a reference string. How would you do it without manually swapping characters?", "Return the input characters in reverse order.", "StringBuilder provides a clear O(n) solution; it creates a reversed copy.", `static String reverseText(String value) {
    return new StringBuilder(value).reverse().toString();
}`, [`reverseText("Java") -> "avaJ"`, `reverseText("") -> ""`]],
    ["Q02. Check for a palindrome", "A search feature should treat punctuation and letter case as irrelevant. Determine whether the cleaned text reads the same forward and backward.", "Ignore non-alphanumeric characters and case, then return whether the text is a palindrome.", "Use two pointers on a normalized string. Time O(n), extra space O(n) for normalization.", `static boolean isPalindrome(String value) {
    String text = value.replaceAll("[^A-Za-z0-9]", "").toLowerCase();
    int left = 0, right = text.length() - 1;
    while (left < right) {
        if (text.charAt(left++) != text.charAt(right--)) return false;
    }
    return true;
}`, [`isPalindrome("A man, a plan, a canal: Panama") -> true`, `isPalindrome("Java") -> false`]],
    ["Q03. Check whether two strings are anagrams", "A user registration flow needs to identify whether two words contain the same letters, ignoring case.", "Return true when both strings contain the same characters with the same frequencies.", "Normalize case, sort both character arrays, and compare them. Time O(n log n).", `static boolean areAnagrams(String first, String second) {
    char[] a = first.toLowerCase().toCharArray();
    char[] b = second.toLowerCase().toCharArray();
    if (a.length != b.length) return false;
    Arrays.sort(a);
    Arrays.sort(b);
    return Arrays.equals(a, b);
}`, [`areAnagrams("Listen", "Silent") -> true`, `areAnagrams("Java", "Javascript") -> false`]],
    ["Q04. Find the first non-repeating character", "A log analyzer needs the first character that appears exactly once, while preserving the original order.", "Return the first character with frequency one, or null when none exists.", "Count characters in a LinkedHashMap so insertion order is retained. Time O(n), space O(k).", `static Character firstUniqueChar(String value) {
    Map<Character, Integer> counts = new LinkedHashMap<>();
    for (char ch : value.toCharArray()) counts.put(ch, counts.getOrDefault(ch, 0) + 1);
    for (Map.Entry<Character, Integer> entry : counts.entrySet())
        if (entry.getValue() == 1) return entry.getKey();
    return null;
}`, [`firstUniqueChar("swiss") -> 'w'`, `firstUniqueChar("aabb") -> null`]],
    ["Q05. Count character frequencies", "A support tool summarizes which characters occur in a submitted reference code.", "Return a map containing each character and its occurrence count.", "Scan once and increment a HashMap entry. Time O(n), space O(k).", `static Map<Character, Integer> charCounts(String value) {
    Map<Character, Integer> counts = new HashMap<>();
    for (char ch : value.toCharArray()) counts.put(ch, counts.getOrDefault(ch, 0) + 1);
    return counts;
}`, [`charCounts("aba") -> {a=2, b=1}`, `charCounts("") -> {}`]],
    ["Q06. Find duplicate characters", "A data-quality check should report repeated characters in a customer code only once each.", "Return the distinct characters that occur more than once.", "Track seen and duplicate characters with sets. Time O(n), space O(k).", `static Set<Character> duplicateChars(String value) {
    Set<Character> seen = new HashSet<>();
    Set<Character> duplicates = new LinkedHashSet<>();
    for (char ch : value.toCharArray())
        if (!seen.add(ch)) duplicates.add(ch);
    return duplicates;
}`, [`duplicateChars("programming") -> [r, g, m]`, `duplicateChars("abc") -> []`]],
    ["Q07. Remove duplicate characters", "A catalog import should keep the first occurrence of each character in a product code.", "Return a string with duplicate characters removed, preserving first-seen order.", "Append a character only when a HashSet has not seen it. Time O(n), space O(k).", `static String uniqueCharacters(String value) {
    Set<Character> seen = new HashSet<>();
    StringBuilder result = new StringBuilder();
    for (char ch : value.toCharArray())
        if (seen.add(ch)) result.append(ch);
    return result.toString();
}`, [`uniqueCharacters("banana") -> "ban"`, `uniqueCharacters("abcd") -> "abcd"`]],
    ["Q08. Longest substring without repeated characters", "An analytics service measures the longest segment of a user token that contains no repeated character.", "Return the maximum length of a substring with all distinct characters.", "Use a sliding window and remember each character's latest index. Time O(n), space O(k).", `static int longestUniqueSubstring(String value) {
    Map<Character, Integer> lastSeen = new HashMap<>();
    int start = 0, best = 0;
    for (int i = 0; i < value.length(); i++) {
        char ch = value.charAt(i);
        if (lastSeen.containsKey(ch)) start = Math.max(start, lastSeen.get(ch) + 1);
        lastSeen.put(ch, i);
        best = Math.max(best, i - start + 1);
    }
    return best;
}`, [`longestUniqueSubstring("abcabcbb") -> 3`, `longestUniqueSubstring("bbbbb") -> 1`]],
    ["Q09. Find the longest common prefix", "A product search groups names by their shared starting text. Find the longest common prefix in the names.", "Return the longest prefix shared by every string, or an empty string.", "Use the first string as a candidate and shorten it until every string starts with it. Time O(total characters).", `static String commonPrefix(String[] values) {
    if (values.length == 0) return "";
    String prefix = values[0];
    for (int i = 1; i < values.length; i++) {
        while (!values[i].startsWith(prefix)) {
            prefix = prefix.substring(0, prefix.length() - 1);
            if (prefix.isEmpty()) return "";
        }
    }
    return prefix;
}`, [`commonPrefix(new String[]{"interview", "internet", "internal"}) -> "inte"`, `commonPrefix(new String[]{"cat", "dog"}) -> ""`]],
    ["Q10. Reverse the order of words", "A messaging feature needs to reverse a sentence's word order while normalizing extra spaces.", "Return words in reverse order separated by one space.", "Trim, split on whitespace, reverse the word list, and join. Time O(n).", `static String reverseWords(String value) {
    if (value.trim().isEmpty()) return "";
    String[] words = value.trim().split("\\\\s+");
    Collections.reverse(Arrays.asList(words));
    return String.join(" ", words);
}`, [`reverseWords("Java is useful") -> "useful is Java"`, `reverseWords("  one   two ") -> "two one"`]],
    ["Q11. Validate balanced brackets", "An API editor must reject request expressions with mismatched or incorrectly nested brackets.", "Return true if every opening bracket is closed in the correct order.", "Push opening brackets and match each closing bracket with the stack top. Time O(n), space O(n).", `static boolean hasBalancedBrackets(String value) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char ch : value.toCharArray()) {
        if (ch == '(' || ch == '[' || ch == '{') stack.push(ch);
        else if (ch == ')' || ch == ']' || ch == '}') {
            if (stack.isEmpty()) return false;
            char open = stack.pop();
            if ((ch == ')' && open != '(') || (ch == ']' && open != '[') ||
                    (ch == '}' && open != '{')) return false;
        }
    }
    return stack.isEmpty();
}`, [`hasBalancedBrackets("{[()]}") -> true`, `hasBalancedBrackets("{[(])}") -> false`]],
    ["Q12. Count vowels", "A text-processing service needs to count vowels in a user-provided message without case sensitivity.", "Return the number of English vowels in the string.", "Normalize each character to lowercase and test membership in the vowel set. Time O(n), space O(1).", `static int countVowels(String value) {
    int count = 0;
    for (char ch : value.toLowerCase().toCharArray())
        if ("aeiou".indexOf(ch) >= 0) count++;
    return count;
}`, [`countVowels("Application") -> 5`, `countVowels("rhythm") -> 0`]],
    ["Q13. Check whether one string is a rotation of another", "A cache key may arrive in a rotated form. Check if one string can be obtained by rotating the other.", "Return true when the strings have equal length and the second occurs in the first string doubled.", "Concatenate the first string with itself and search for the second. Time O(n) average for the search.", `static boolean isRotation(String first, String second) {
    return first.length() == second.length() && (first + first).contains(second);
}`, [`isRotation("waterbottle", "erbottlewat") -> true`, `isRotation("java", "javascript") -> false`]],
    ["Q14. Run-length encode a string", "A telemetry pipeline wants a compact representation of consecutive repeated characters.", "Encode each run as its character followed by the run length.", "Scan contiguous runs and append each character and count. Time O(n).", `static String runLengthEncode(String value) {
    StringBuilder result = new StringBuilder();
    for (int i = 0; i < value.length();) {
        int end = i + 1;
        while (end < value.length() && value.charAt(end) == value.charAt(i)) end++;
        result.append(value.charAt(i)).append(end - i);
        i = end;
    }
    return result.toString();
}`, [`runLengthEncode("aaabbc") -> "a3b2c1"`, `runLengthEncode("abcd") -> "a1b1c1d1"`]],
    ["Q15. Count words in a message", "A reporting service needs a case-insensitive count of each word in a comment.", "Return a map from normalized word to occurrence count.", "Normalize to lowercase, split on whitespace, and accumulate counts. Time O(n).", `static Map<String, Integer> wordCounts(String value) {
    Map<String, Integer> counts = new HashMap<>();
    if (value.trim().isEmpty()) return counts;
    for (String word : value.toLowerCase().trim().split("\\\\s+"))
        counts.put(word, counts.getOrDefault(word, 0) + 1);
    return counts;
}`, [`wordCounts("Java is Java") -> {java=2, is=1}`, `wordCounts("") -> {}`]],
    ["Q16. Two sum", "A checkout service needs the indexes of two transaction amounts that add up to a target.", "Return the two indexes, or {-1, -1} if no pair exists.", "Store previously seen values and look up the complement in one pass. Time O(n), space O(n).", `static int[] twoSum(int[] values, int target) {
    Map<Integer, Integer> indexByValue = new HashMap<>();
    for (int i = 0; i < values.length; i++) {
        int complement = target - values[i];
        if (indexByValue.containsKey(complement))
            return new int[]{indexByValue.get(complement), i};
        indexByValue.put(values[i], i);
    }
    return new int[]{-1, -1};
}`, [`twoSum(new int[]{2, 7, 11}, 9) -> [0, 1]`, `twoSum(new int[]{1, 2}, 8) -> [-1, -1]`]],
    ["Q17. Find minimum and maximum in one pass", "A monitoring dashboard needs the smallest and largest response times from a non-empty array.", "Return an array containing minimum first and maximum second.", "Update both values during one traversal. Time O(n), space O(1).", `static int[] minAndMax(int[] values) {
    int min = values[0], max = values[0];
    for (int value : values) {
        min = Math.min(min, value);
        max = Math.max(max, value);
    }
    return new int[]{min, max};
}`, [`minAndMax(new int[]{8, 2, 9, 4}) -> [2, 9]`, `minAndMax(new int[]{-3}) -> [-3, -3]`]],
    ["Q18. Find the second-largest distinct number", "An employee leaderboard needs the second-highest distinct score, not the second item after sorting.", "Return the second-largest distinct integer, or null if fewer than two distinct values exist.", "Track the largest and second-largest values in one pass. Time O(n), space O(1).", `static Integer secondLargest(int[] values) {
    Integer first = null, second = null;
    for (int value : values) {
        if (first != null && value == first) continue;
        if (first == null || value > first) {
            second = first;
            first = value;
        } else if (second == null || value > second) second = value;
    }
    return second;
}`, [`secondLargest(new int[]{5, 1, 5, 3}) -> 3`, `secondLargest(new int[]{7, 7}) -> null`]],
    ["Q19. Find duplicate array values", "A batch validator should report each repeated numeric ID once, in the order duplicates are encountered.", "Return distinct values that appear more than once.", "Use a seen set and a linked set for duplicate results. Time O(n), space O(n).", `static Set<Integer> duplicateValues(int[] values) {
    Set<Integer> seen = new HashSet<>();
    Set<Integer> duplicates = new LinkedHashSet<>();
    for (int value : values)
        if (!seen.add(value)) duplicates.add(value);
    return duplicates;
}`, [`duplicateValues(new int[]{1, 2, 1, 3, 2}) -> [1, 2]`, `duplicateValues(new int[]{4, 5}) -> []`]],
    ["Q20. Find the missing number from 1 through n", "A sequential import contains values from 1 to n with exactly one missing value.", "Given n-1 distinct values, return the missing number in 1..n.", "Subtract the observed sum from the expected arithmetic-series sum using long to avoid overflow. Time O(n).", `static int missingNumber(int[] values) {
    long n = values.length + 1L;
    long expected = n * (n + 1) / 2;
    for (int value : values) expected -= value;
    return (int) expected;
}`, [`missingNumber(new int[]{1, 2, 4, 5}) -> 3`, `missingNumber(new int[]{2}) -> 1`]],
    ["Q21. Move zeroes to the end", "A sensor batch should keep valid readings at the front and preserve their order while moving zeroes to the end.", "Modify the array in place and preserve the relative order of non-zero values.", "Compact non-zero values with a write pointer, then fill the remaining slots with zero. Time O(n), space O(1).", `static void moveZeroes(int[] values) {
    int write = 0;
    for (int value : values) if (value != 0) values[write++] = value;
    while (write < values.length) values[write++] = 0;
}`, [`moveZeroes([0, 1, 0, 3]) -> [1, 3, 0, 0]`, `moveZeroes([1, 2]) -> [1, 2]`]],
    ["Q22. Rotate an array right by k", "A scheduling service rotates a circular list of shifts by k positions.", "Rotate the array in place to the right, treating k larger than the array length correctly.", "Reverse the full array, then the first k values and the remainder. Time O(n), space O(1).", `static void rotateRight(int[] values, int k) {
    if (values.length == 0) return;
    k %= values.length;
    reverseRange(values, 0, values.length - 1);
    reverseRange(values, 0, k - 1);
    reverseRange(values, k, values.length - 1);
}
static void reverseRange(int[] values, int left, int right) {
    while (left < right) {
        int temp = values[left]; values[left++] = values[right]; values[right--] = temp;
    }
}`, [`rotateRight([1, 2, 3, 4, 5], 2) -> [4, 5, 1, 2, 3]`, `rotateRight([1, 2], 0) -> [1, 2]`]],
    ["Q23. Merge two sorted arrays", "A reporting job combines two time-ordered lists of event IDs into a single sorted list.", "Return a sorted array containing every value from both sorted inputs.", "Use two pointers to select the smaller next value. Time O(m+n), space O(m+n).", `static int[] mergeSorted(int[] first, int[] second) {
    int[] result = new int[first.length + second.length];
    int i = 0, j = 0, k = 0;
    while (i < first.length && j < second.length)
        result[k++] = first[i] <= second[j] ? first[i++] : second[j++];
    while (i < first.length) result[k++] = first[i++];
    while (j < second.length) result[k++] = second[j++];
    return result;
}`, [`mergeSorted([1, 4], [2, 3]) -> [1, 2, 3, 4]`, `mergeSorted([], [5]) -> [5]`]],
    ["Q24. Binary search", "A sorted product index needs an efficient lookup for a requested product ID.", "Return the index of the target in a sorted array, or -1 if absent.", "Repeatedly discard half the search range. Time O(log n), space O(1).", `static int binarySearch(int[] values, int target) {
    int left = 0, right = values.length - 1;
    while (left <= right) {
        int middle = left + (right - left) / 2;
        if (values[middle] == target) return middle;
        if (values[middle] < target) left = middle + 1;
        else right = middle - 1;
    }
    return -1;
}`, [`binarySearch([1, 3, 5, 7], 5) -> 2`, `binarySearch([1, 3, 5], 4) -> -1`]],
    ["Q25. Find the first and last position of a value", "A sorted event log contains repeated status codes. Find the inclusive range of a requested code.", "Return {firstIndex, lastIndex}, or {-1, -1} when the target is absent.", "Run lower-bound and upper-bound binary searches. Time O(log n), space O(1).", `static int[] searchRange(int[] values, int target) {
    int first = bound(values, target, false);
    if (first == values.length || values[first] != target) return new int[]{-1, -1};
    return new int[]{first, bound(values, target, true) - 1};
}
static int bound(int[] values, int target, boolean after) {
    int left = 0, right = values.length;
    while (left < right) {
        int middle = left + (right - left) / 2;
        if (values[middle] < target || (after && values[middle] == target)) left = middle + 1;
        else right = middle;
    }
    return left;
}`, [`searchRange([1, 2, 2, 2, 4], 2) -> [1, 3]`, `searchRange([1, 3], 2) -> [-1, -1]`]],
    ["Q26. Maximum subarray sum", "A trading report needs the contiguous period with the greatest net change.", "Return the largest sum among all non-empty contiguous subarrays.", "Kadane's algorithm tracks the best sum ending at each index. Time O(n), space O(1).", `static int maxSubarraySum(int[] values) {
    int current = values[0], best = values[0];
    for (int i = 1; i < values.length; i++) {
        current = Math.max(values[i], current + values[i]);
        best = Math.max(best, current);
    }
    return best;
}`, [`maxSubarraySum([-2, 1, -3, 4, -1, 2]) -> 5`, `maxSubarraySum([-5, -2]) -> -2`]],
    ["Q27. Best time to buy and sell once", "A finance dashboard analyzes daily prices and allows one buy followed by one sell.", "Return the maximum non-negative profit from one buy/sell pair.", "Track the lowest earlier price and the best profit so far. Time O(n), space O(1).", `static int maxProfit(int[] prices) {
    int lowest = Integer.MAX_VALUE, best = 0;
    for (int price : prices) {
        lowest = Math.min(lowest, price);
        best = Math.max(best, price - lowest);
    }
    return best;
}`, [`maxProfit([7, 1, 5, 3, 6, 4]) -> 5`, `maxProfit([7, 6, 4]) -> 0`]],
    ["Q28. Product of array except self", "A pricing service needs each item's product of all other values without using division.", "Return an array where each position is the product of every input except that position.", "Multiply prefix products in a forward pass and suffix products in a backward pass. Time O(n), output space O(n).", `static int[] productExceptSelf(int[] values) {
    int[] result = new int[values.length];
    int prefix = 1;
    for (int i = 0; i < values.length; i++) { result[i] = prefix; prefix *= values[i]; }
    int suffix = 1;
    for (int i = values.length - 1; i >= 0; i--) { result[i] *= suffix; suffix *= values[i]; }
    return result;
}`, [`productExceptSelf([1, 2, 3, 4]) -> [24, 12, 8, 6]`, `productExceptSelf([2, 0, 3]) -> [0, 6, 0]`]],
    ["Q29. Find the majority element", "A telemetry report needs the value that occurs more than half the time, if one is guaranteed to exist.", "Return the element that appears more than n/2 times.", "Boyer-Moore voting finds a candidate in O(n) time and O(1) space; verify it if existence is not guaranteed.", `static int majorityElement(int[] values) {
    int candidate = 0, votes = 0;
    for (int value : values) {
        if (votes == 0) candidate = value;
        votes += value == candidate ? 1 : -1;
    }
    return candidate;
}`, [`majorityElement([2, 2, 1, 2]) -> 2`, `majorityElement([7]) -> 7`]],
    ["Q30. Find the k most frequent values", "A monitoring dashboard needs the most common error codes in a batch.", "Return up to k values ordered by descending frequency.", "Count with a map and sort entries by count. Time O(n + u log u), where u is unique values.", `static List<Integer> topKFrequent(int[] values, int k) {
    Map<Integer, Integer> counts = new HashMap<>();
    for (int value : values) counts.put(value, counts.getOrDefault(value, 0) + 1);
    return counts.entrySet().stream()
            .sorted((a, b) -> Integer.compare(b.getValue(), a.getValue()))
            .limit(k).map(Map.Entry::getKey).collect(Collectors.toList());
}`, [`topKFrequent([1, 1, 1, 2, 2, 3], 2) -> [1, 2]`, `topKFrequent([4, 4, 5], 1) -> [4]`]],
    ["Q31. Find the unique intersection of two arrays", "A reconciliation process needs the distinct IDs present in both input batches.", "Return common values without duplicates.", "Put one side in a set and add matches to a linked set. Average time O(n+m).", `static Set<Integer> intersection(int[] first, int[] second) {
    Set<Integer> available = new HashSet<>();
    for (int value : first) available.add(value);
    Set<Integer> result = new LinkedHashSet<>();
    for (int value : second) if (available.contains(value)) result.add(value);
    return result;
}`, [`intersection([1, 2, 2, 3], [2, 2, 4]) -> [2]`, `intersection([1], [5]) -> []`]],
    ["Q32. Count subarrays whose sum equals k", "A transaction monitor needs the number of contiguous ranges whose total amount equals a target.", "Return the number of contiguous subarrays with sum k.", "Use prefix sums and count how often each prior prefix occurred. Time O(n), space O(n).", `static int countSubarraysWithSum(int[] values, int target) {
    Map<Integer, Integer> prefixCounts = new HashMap<>();
    prefixCounts.put(0, 1);
    int prefix = 0, total = 0;
    for (int value : values) {
        prefix += value;
        total += prefixCounts.getOrDefault(prefix - target, 0);
        prefixCounts.put(prefix, prefixCounts.getOrDefault(prefix, 0) + 1);
    }
    return total;
}`, [`countSubarraysWithSum([1, 1, 1], 2) -> 2`, `countSubarraysWithSum([1, -1, 1], 1) -> 3`]],
    ["Q33. Longest consecutive sequence", "A batch processor needs the longest run of consecutive integer IDs, regardless of input order.", "Return the length of the longest consecutive-value sequence.", "Start counting only at values with no predecessor. Average time O(n), space O(n).", `static int longestConsecutive(int[] values) {
    Set<Integer> numbers = new HashSet<>();
    for (int value : values) numbers.add(value);
    int best = 0;
    for (int value : numbers) {
        if (!numbers.contains(value - 1)) {
            int current = value;
            while (numbers.contains(current)) current++;
            best = Math.max(best, current - value);
        }
    }
    return best;
}`, [`longestConsecutive([100, 4, 200, 1, 3, 2]) -> 4`, `longestConsecutive([]) -> 0`]],
    ["Q34. Sort an array containing only 0, 1, and 2", "A device sends three status levels in arbitrary order; sort them in place without a library sort.", "Reorder the values in ascending order in one pass.", "Use the Dutch national flag low, middle, and high pointers. Time O(n), space O(1).", `static void sortColors(int[] values) {
    int low = 0, middle = 0, high = values.length - 1;
    while (middle <= high) {
        if (values[middle] == 0) swap(values, low++, middle++);
        else if (values[middle] == 1) middle++;
        else swap(values, middle, high--);
    }
}
static void swap(int[] values, int a, int b) {
    int temp = values[a]; values[a] = values[b]; values[b] = temp;
}`, [`sortColors([2, 0, 2, 1, 1, 0]) -> [0, 0, 1, 1, 2, 2]`, `sortColors([1, 0]) -> [0, 1]`]],
    ["Q35. Trapping rain water", "A capacity calculator is given bar heights and needs to estimate the water retained between them.", "Return the total trapped units of water between the bars.", "Use left and right pointers and track the maximum height from each side. Time O(n), space O(1).", `static int trappedWater(int[] heights) {
    int left = 0, right = heights.length - 1, leftMax = 0, rightMax = 0, water = 0;
    while (left < right) {
        if (heights[left] < heights[right]) {
            leftMax = Math.max(leftMax, heights[left]);
            water += leftMax - heights[left++];
        } else {
            rightMax = Math.max(rightMax, heights[right]);
            water += rightMax - heights[right--];
        }
    }
    return water;
}`, [`trappedWater([0, 1, 0, 2, 1, 0, 1, 3]) -> 5`, `trappedWater([2, 0, 2]) -> 2`]],
    ["Q36. Merge overlapping intervals", "A booking service receives time ranges and must combine ranges that overlap.", "Return non-overlapping intervals covering the same time ranges.", "Sort by start time and merge into the last output interval. Time O(n log n).", `static int[][] mergeIntervals(int[][] intervals) {
    if (intervals.length == 0) return new int[0][];
    Arrays.sort(intervals, Comparator.comparingInt(interval -> interval[0]));
    List<int[]> merged = new ArrayList<>();
    for (int[] interval : intervals) {
        if (merged.isEmpty() || merged.get(merged.size() - 1)[1] < interval[0])
            merged.add(interval.clone());
        else merged.get(merged.size() - 1)[1] =
                Math.max(merged.get(merged.size() - 1)[1], interval[1]);
    }
    return merged.toArray(new int[merged.size()][]);
}`, [`mergeIntervals([[1, 3], [2, 6], [8, 10]]) -> [[1, 6], [8, 10]]`, `mergeIntervals([[1, 2], [3, 4]]) -> [[1, 2], [3, 4]]`]],
    ["Q37. Find the kth-largest value", "A ranking service needs the kth-largest score without sorting the entire collection.", "Return the kth-largest value, counting duplicates as separate positions.", "Maintain a min-heap of at most k values. Time O(n log k), space O(k).", `static int kthLargest(int[] values, int k) {
    PriorityQueue<Integer> smallestFirst = new PriorityQueue<>();
    for (int value : values) {
        smallestFirst.offer(value);
        if (smallestFirst.size() > k) smallestFirst.poll();
    }
    return smallestFirst.peek();
}`, [`kthLargest([3, 2, 1, 5, 6, 4], 2) -> 5`, `kthLargest([7, 7, 8], 2) -> 7`]],
    ["Q38. Rotate a square matrix 90 degrees clockwise", "An image-processing service needs to rotate an n-by-n pixel matrix in place.", "Modify the square matrix to represent a clockwise 90-degree rotation.", "Transpose the matrix, then reverse each row. Time O(n^2), extra space O(1).", `static void rotateMatrix(int[][] matrix) {
    int n = matrix.length;
    for (int row = 0; row < n; row++)
        for (int col = row + 1; col < n; col++) {
            int temp = matrix[row][col]; matrix[row][col] = matrix[col][row];
            matrix[col][row] = temp;
        }
    for (int[] row : matrix)
        for (int left = 0, right = n - 1; left < right; left++, right--) {
            int temp = row[left]; row[left] = row[right]; row[right] = temp;
        }
}`, [`rotateMatrix([[1, 2], [3, 4]]) -> [[3, 1], [4, 2]]`, `rotateMatrix([[1]]) -> [[1]]`]],
    ["Q39. Traverse a matrix in spiral order", "A report exporter should read a grid from the outside inward in clockwise spiral order.", "Return all matrix elements in spiral order.", "Maintain top, bottom, left, and right boundaries and shrink them after each pass. Time O(rows*cols).", `static List<Integer> spiralOrder(int[][] matrix) {
    List<Integer> result = new ArrayList<>();
    int top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
    while (top <= bottom && left <= right) {
        for (int col = left; col <= right; col++) result.add(matrix[top][col]);
        top++;
        for (int row = top; row <= bottom; row++) result.add(matrix[row][right]);
        right--;
        if (top <= bottom) for (int col = right; col >= left; col--) result.add(matrix[bottom][col]);
        bottom--;
        if (left <= right) for (int row = bottom; row >= top; row--) result.add(matrix[row][left]);
        left++;
    }
    return result;
}`, [`spiralOrder([[1, 2], [3, 4]]) -> [1, 2, 4, 3]`, `spiralOrder([[1, 2, 3]]) -> [1, 2, 3]`]],
    ["Q40. Search a row-major sorted matrix", "A product catalog stores IDs in a matrix where each row continues the previous row's sorted order.", "Return true if the target occurs in the matrix.", "Treat the matrix as a flattened sorted array and binary-search it. Time O(log(rows*cols)).", `static boolean searchMatrix(int[][] matrix, int target) {
    if (matrix.length == 0 || matrix[0].length == 0) return false;
    int cols = matrix[0].length, left = 0, right = matrix.length * cols - 1;
    while (left <= right) {
        int middle = left + (right - left) / 2;
        int value = matrix[middle / cols][middle % cols];
        if (value == target) return true;
        if (value < target) left = middle + 1; else right = middle - 1;
    }
    return false;
}`, [`searchMatrix([[1, 3], [5, 7]], 5) -> true`, `searchMatrix([[1, 3], [5, 7]], 4) -> false`]],
    ["Q41. Remove duplicates from a sorted array", "A sorted customer-ID array should be compacted in place so every ID occurs once.", "Return the new logical length after moving unique values to the beginning.", "Use a write pointer to keep each value that differs from its predecessor. Time O(n), space O(1).", `static int removeSortedDuplicates(int[] values) {
    if (values.length == 0) return 0;
    int write = 1;
    for (int read = 1; read < values.length; read++)
        if (values[read] != values[read - 1]) values[write++] = values[read];
    return write;
}`, [`removeSortedDuplicates([1, 1, 2, 3, 3]) -> length 3, prefix [1, 2, 3]`, `removeSortedDuplicates([]) -> length 0`]],
    ["Q42. Check for a pair with a given difference", "A fraud rule checks whether two recorded amounts differ by a specified non-negative amount.", "Return true if any pair has absolute difference k.", "Store prior values in a set and test both value-k and value+k using long arithmetic. Average time O(n).", `static boolean hasPairDifference(int[] values, int k) {
    Set<Long> seen = new HashSet<>();
    for (int value : values) {
        long current = value;
        if (seen.contains(current - k) || seen.contains(current + k)) return true;
        seen.add(current);
    }
    return false;
}`, [`hasPairDifference([1, 5, 3], 2) -> true`, `hasPairDifference([1, 2, 4], 5) -> false`]],
    ["Q43. Longest common subsequence length", "A document comparison tool needs the length of the longest sequence shared by two strings without requiring adjacent characters.", "Return the length of their longest common subsequence.", "Use dynamic programming over prefixes. Time O(m*n), space O(m*n).", `static int lcsLength(String first, String second) {
    int[][] dp = new int[first.length() + 1][second.length() + 1];
    for (int i = 1; i <= first.length(); i++)
        for (int j = 1; j <= second.length(); j++)
            dp[i][j] = first.charAt(i - 1) == second.charAt(j - 1)
                    ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    return dp[first.length()][second.length()];
}`, [`lcsLength("abcde", "ace") -> 3`, `lcsLength("abc", "def") -> 0`]],
    ["Q44. Minimum coins for an amount", "A billing service must return the fewest coins needed to make an amount, or report that it is impossible.", "Given coin denominations and an amount, return the minimum number of coins or -1.", "Dynamic programming computes each amount from smaller amounts. Time O(amount*coinTypes), space O(amount).", `static int minCoins(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);
    dp[0] = 0;
    for (int value = 1; value <= amount; value++)
        for (int coin : coins)
            if (coin <= value) dp[value] = Math.min(dp[value], dp[value - coin] + 1);
    return dp[amount] > amount ? -1 : dp[amount];
}`, [`minCoins([1, 2, 5], 11) -> 3`, `minCoins([2], 3) -> -1`]],
    ["Q45. Count ways to climb stairs", "A user can climb one or two steps at a time. Calculate the number of distinct ways to reach step n.", "Return the number of ordered step sequences for n steps.", "The recurrence is Fibonacci: ways(n)=ways(n-1)+ways(n-2). Time O(n), space O(1).", `static long climbWays(int n) {
    if (n <= 2) return n;
    long previous = 1, current = 2;
    for (int step = 3; step <= n; step++) {
        long next = previous + current;
        previous = current; current = next;
    }
    return current;
}`, [`climbWays(4) -> 5`, `climbWays(1) -> 1`]],
    ["Q46. Calculate factorial safely", "A billing rule needs the factorial of a small non-negative integer without overflowing a 32-bit value.", "Return n! using an arbitrary-precision integer.", "Multiply BigInteger values iteratively. Time O(n) multiplications.", `static BigInteger factorial(int n) {
    BigInteger result = BigInteger.ONE;
    for (int value = 2; value <= n; value++)
        result = result.multiply(BigInteger.valueOf(value));
    return result;
}`, [`factorial(5) -> 120`, `factorial(0) -> 1`]],
    ["Q47. Generate the nth Fibonacci number", "A service needs the nth Fibonacci value while keeping memory usage constant.", "Return F(n), where F(0)=0 and F(1)=1; assume n is at most 92.", "Iteratively retain only the previous two values. Time O(n), space O(1).", `static long fibonacci(int n) {
    if (n < 2) return n;
    long previous = 0, current = 1;
    for (int i = 2; i <= n; i++) {
        long next = previous + current;
        previous = current; current = next;
    }
    return current;
}`, [`fibonacci(10) -> 55`, `fibonacci(0) -> 0`]],
    ["Q48. Generate all primes up to n", "A scheduling utility needs every prime number up to a configured upper bound.", "Return primes less than or equal to n.", "Use the Sieve of Eratosthenes and mark multiples from p*p. Time O(n log log n), space O(n).", `static List<Integer> primesUpTo(int n) {
    boolean[] composite = new boolean[n + 1];
    for (int p = 2; p * p <= n; p++)
        if (!composite[p]) for (int multiple = p * p; multiple <= n; multiple += p)
            composite[multiple] = true;
    List<Integer> primes = new ArrayList<>();
    for (int value = 2; value <= n; value++) if (!composite[value]) primes.add(value);
    return primes;
}`, [`primesUpTo(10) -> [2, 3, 5, 7]`, `primesUpTo(1) -> []`]],
    ["Q49. Find the greatest common divisor", "A payment service needs to reduce a numerator and denominator by their greatest common divisor.", "Return the non-negative GCD of two integers.", "Apply Euclid's remainder algorithm. Time O(log(min(a,b))).", `static long gcd(long first, long second) {
    first = Math.abs(first); second = Math.abs(second);
    while (second != 0) {
        long remainder = first % second;
        first = second; second = remainder;
    }
    return first;
}`, [`gcd(54, 24) -> 6`, `gcd(17, 5) -> 1`]],
    ["Q50. Merge two count maps", "Two independent services return item counts. Combine them by adding counts for matching keys.", "Return a new map containing the sum for each key from both inputs.", "Copy the first map and use Map.merge for each entry of the second. Time O(n+m).", `static Map<String, Integer> mergeCounts(Map<String, Integer> first,
                                           Map<String, Integer> second) {
    Map<String, Integer> result = new HashMap<>(first);
    second.forEach((key, value) -> result.merge(key, value, Integer::sum));
    return result;
}`, [`mergeCounts({a=2}, {a=3,b=1}) -> {a=5,b=1}`, `mergeCounts({}, {x=4}) -> {x=4}`]],
    ["Q51. Count values in a list using streams", "A reporting API should produce a map of product code to number of occurrences.", "Return a frequency map for all list values.", "Use groupingBy with counting, then convert Long counts to Integer if needed. Time O(n).", `static Map<String, Long> listFrequencies(List<String> values) {
    return values.stream().collect(Collectors.groupingBy(
            Function.identity(), Collectors.counting()));
}`, [`listFrequencies(["A", "B", "A"]) -> {A=2, B=1}`, `listFrequencies([]) -> {}`]],
    ["Q52. Group words by length", "A search index groups terms by their character count for faster lookup.", "Return a map from word length to words of that length.", "Use groupingBy with String::length. Time O(total characters).", `static Map<Integer, List<String>> groupByLength(List<String> words) {
    return words.stream().collect(Collectors.groupingBy(String::length));
}`, [`groupByLength(["pen", "book"]) -> {3=[pen], 4=[book]}`, `groupByLength(["a", "to"]) -> {1=[a], 2=[to]}`]],
    ["Q53. Partition numbers into even and odd", "A batch job separates transaction sequence numbers into even and odd groups.", "Return both groups keyed by true for even and false for odd.", "Use Collectors.partitioningBy; it always produces the two Boolean groups. Time O(n).", `static Map<Boolean, List<Integer>> partitionEvenOdd(List<Integer> values) {
    return values.stream().collect(Collectors.partitioningBy(value -> value % 2 == 0));
}`, [`partitionEvenOdd([1, 2, 4]) -> {false=[1], true=[2, 4]}`, `partitionEvenOdd([]) -> {false=[], true=[]}`]],
    ["Q54. Flatten nested lists", "An API response contains a list of lists of identifiers. Return one flat list in encounter order.", "Combine all child lists into one list.", "Use flatMap to convert each child list to a stream, then collect. Time O(total elements).", `static List<String> flatten(List<List<String>> nested) {
    return nested.stream().flatMap(List::stream).collect(Collectors.toList());
}`, [`flatten([["A", "B"], ["C"]]) -> [A, B, C]`, `flatten([[], ["X"]]) -> [X]`]],
    ["Q55. Convert a list to a map with duplicate-key handling", "An import may contain repeated SKU values. Build a map that counts how often each SKU occurs.", "Return SKU-to-count mappings and handle duplicate keys without throwing.", "Use toMap with a merge function that sums repeated values. Time O(n).", `static Map<String, Integer> skuCounts(List<String> skus) {
    return skus.stream().collect(Collectors.toMap(
            Function.identity(), sku -> 1, Integer::sum));
}`, [`skuCounts(["A", "B", "A"]) -> {A=2, B=1}`, `skuCounts(["X"]) -> {X=1}`]],
    ["Q56. Join names for a display string", "A receipt should display product names separated by commas with a prefix and suffix.", "Join the strings as one formatted display value.", "Use Collectors.joining with delimiter, prefix, and suffix. Time O(total characters).", `static String joinNames(List<String> names) {
    return names.stream().collect(Collectors.joining(", ", "Items: ", "."));
}`, [`joinNames(["Pen", "Book"]) -> "Items: Pen, Book."`, `joinNames([]) -> "Items: ."`]],
    ["Q57. Sort a map by its values", "A dashboard needs categories ordered by descending count, with key order as a deterministic tie-breaker.", "Return a LinkedHashMap ordered by value descending then key ascending.", "Stream the entries, sort with a comparator, and collect into LinkedHashMap. Time O(n log n).", `static Map<String, Integer> sortByCount(Map<String, Integer> counts) {
    return counts.entrySet().stream()
            .sorted(Map.Entry.<String, Integer>comparingByValue().reversed()
                    .thenComparing(Map.Entry.comparingByKey()))
            .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue,
                    (a, b) -> a, LinkedHashMap::new));
}`, [`sortByCount({b=2,a=2,c=5}) -> {c=5,a=2,b=2}`, `sortByCount({x=1}) -> {x=1}`]],
    ["Q58. Find the second-highest distinct salary", "An HR report needs the second-highest distinct salary from a list of employee salaries.", "Return an Optional containing the second-highest distinct value.", "Remove duplicates, sort descending, skip the highest, and return the next value. Time O(n log n).", `static Optional<Integer> secondHighestSalary(List<Integer> salaries) {
    return salaries.stream().distinct().sorted(Comparator.reverseOrder())
            .skip(1).findFirst();
}`, [`secondHighestSalary([80000, 90000, 90000]) -> Optional[80000]`, `secondHighestSalary([50000]) -> Optional.empty`]],
    ["Q59. Implement an LRU cache", "An application needs a fixed-capacity cache that evicts the least recently used entry.", "Support get and put with O(1) average operations and a configurable capacity.", "Extend access-ordered LinkedHashMap and remove the eldest entry when over capacity.", `static class LruCache<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;
    LruCache(int capacity) {
        super(capacity, 0.75f, true);
        this.capacity = capacity;
    }
    protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
        return size() > capacity;
    }
}`, [`capacity=2; put(A,1), put(B,2), get(A), put(C,3) -> B is evicted`, `capacity=1; put(X,7), get(X) -> 7`]],
    ["Q60. Count parallel events safely", "Multiple worker tasks increment a shared request counter. Avoid lost updates under concurrency.", "Return the total number of increments after parallel work completes.", "LongAdder is designed for high-contention counters. Parallel range processing is O(n).", `static long countParallelEvents(int total) {
    LongAdder counter = new LongAdder();
    IntStream.range(0, total).parallel().forEach(i -> counter.increment());
    return counter.sum();
}`, [`countParallelEvents(1000) -> 1000`, `countParallelEvents(0) -> 0`]],
    ["Q61. Combine asynchronous service results", "A pricing endpoint fetches two independent integer values asynchronously and needs their sum.", "Return a CompletableFuture that completes with the sum of both results.", "Run independent suppliers asynchronously and combine their futures without blocking the caller.", `static CompletableFuture<Integer> sumAsync(
        Supplier<Integer> first, Supplier<Integer> second) {
    CompletableFuture<Integer> a = CompletableFuture.supplyAsync(first);
    CompletableFuture<Integer> b = CompletableFuture.supplyAsync(second);
    return a.thenCombine(b, Integer::sum);
}`, [`sumAsync(() -> 10, () -> 20).join() -> 30`, `sumAsync(() -> 0, () -> 5).join() -> 5`]],
    ["Q62. Use a bounded producer-consumer queue", "A producer and consumer exchange work items while the queue limits memory usage.", "Use a thread-safe bounded queue so producers block when it is full and consumers wait when it is empty.", "ArrayBlockingQueue provides bounded capacity and safe blocking put/take operations.", `static int transferOneItem() throws InterruptedException {
    BlockingQueue<Integer> queue = new ArrayBlockingQueue<>(2);
    Thread producer = new Thread(() -> {
        try { queue.put(42); }
        catch (InterruptedException ex) { Thread.currentThread().interrupt(); }
    });
    producer.start();
    int item = queue.take();
    producer.join();
    return item;
}`, [`transferOneItem() -> 42`, `new ArrayBlockingQueue<>(2) -> capacity is limited to 2`]],
    ["Q63. Reverse a singly linked list", "A service maintains a singly linked chain of jobs and needs to reverse the links in place.", "Return the new head of the reversed list.", "Iteratively redirect each next pointer while retaining the next node. Time O(n), space O(1).", `static class ListNode {
    int value; ListNode next;
    ListNode(int value) { this.value = value; }
}
static ListNode reverseList(ListNode head) {
    ListNode previous = null, current = head;
    while (current != null) {
        ListNode next = current.next;
        current.next = previous;
        previous = current;
        current = next;
    }
    return previous;
}`, [`1 -> 2 -> 3 becomes 3 -> 2 -> 1`, `null becomes null`]],
    ["Q64. Detect a cycle in a linked list", "A workflow inspector should detect whether a corrupted linked list loops back to an earlier node.", "Return true when the list contains a cycle.", "Use Floyd's slow and fast pointers. Time O(n), space O(1).", `static class ListNode {
    int value; ListNode next;
    ListNode(int value) { this.value = value; }
}
static boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`, [`1 -> 2 -> 3 -> 2 -> ... returns true`, `1 -> 2 -> null returns false`]],
    ["Q65. Find the maximum depth of a binary tree", "A category service needs the maximum number of nodes from the root to any leaf.", "Return the number of nodes on the longest root-to-leaf path; an empty tree has depth zero.", "Recursively take one plus the greater depth of the left and right subtrees. Time O(n).", `static class TreeNode {
    int value; TreeNode left, right;
    TreeNode(int value) { this.value = value; }
}
static int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`, [`maxDepth(root of 1 -> children 2,3) -> 2`, `maxDepth(null) -> 0`]
    ]].map(([title, prompt, task, approach, solution, examples]) => ({
        interview: `<b>${title}</b>${prompt}`,
        definition: `<b>Task:</b> ${task}`,
        text1: `<b>${title}</b><b>Approach:</b> ${approach}`,
        code1: `${solution}

// --------------- Ex1 : ---------------
// ${examples[0]}

// --------------- Ex2 : ---------------
// ${examples[1]}`
    }));

export const javaData = {
    javaNote: [
        {
            id: 1,
            title: "class",
            note: [
                {
                    text1: `
          <b> class rule </b>
          This error is a classic Java "Rule of Law": In a single <b>.java</b> file, you can only have ONE <b>public</b> class, and its name must match the filename exactly.
          
         -> cannot have two <b>public</b> classes in the same Java file.`,
                    code1: ``
                }
            ]
        },

        {
            id: 1,
            title: "JDK, JRE, JVM",
            note: [
                {
                    definition: `<b>Interview definition:</b> The <b>JDK</b> is the software development kit used to compile, package, and diagnose Java applications; it provides development tools and a Java runtime. The <b>JRE</b> is the runtime environment—conceptually, the <b>JVM</b> plus the standard libraries and supporting files required to run an application. The <b>JVM</b> loads, verifies, and executes Java bytecode, managing runtime services such as memory and garbage collection. In short: <b>the JDK develops, the JRE provides the runtime, and the JVM executes bytecode</b>.`,
                    text1: `<b>JVM (Java Virtual Machine)</b>
The JVM is the program that runs Java <b>bytecode</b> (compiled .class files). It loads classes, verifies bytecode, manages memory and garbage collection, and executes the instructions. It may interpret bytecode and use a <b>JIT compiler</b> to compile frequently used code into native machine code at runtime.

The JVM is platform-specific: Windows, Linux, and macOS need compatible JVM implementations. Java source is compiled to bytecode, which allows the same compiled program to run on different platforms when a compatible runtime is available.

<b>JRE (Java Runtime Environment)</b>
The JRE is the runtime environment needed to run Java applications. Conceptually, it contains a <b>JVM plus the Java class libraries and supporting runtime files</b>. It provides what an application needs to execute, but traditionally does not include development tools such as the Java compiler.

<b>JDK (Java Development Kit)</b>
The JDK is the development kit used to build Java applications. It includes a <b>Java compiler (javac), the runtime needed to run Java programs, and developer tools</b> such as jar, javadoc, and jshell. In the traditional model, the JDK contains the JRE, and the JRE contains the JVM.

<b>Easy way to remember</b>
JVM = runs bytecode
JRE = JVM + libraries and files needed to run applications
JDK = runtime + tools needed to develop Java applications

<b>How they work together</b>
1. A developer writes source code in a .java file.
2. The JDK compiler, javac, compiles it into bytecode in a .class file.
3. The Java runtime starts a JVM, which loads and executes that bytecode.

<b>Real-world example</b>
During development, a developer installs a JDK to compile and test an application. In a deployment environment, the application needs a compatible Java runtime to run. A build server or CI pipeline needs a JDK if it compiles the source code there.

<b>Important modern-Java note</b>
JRE is still a useful concept for explaining runtime components, but many current JDK distributions are installed as a single JDK and do not provide a separate JRE download. A custom runtime image can also be created for an application with tools such as jlink.

<b>Interview summary</b>
The <b>JDK develops</b>, the <b>runtime environment runs</b>, and the <b>JVM executes bytecode</b>. Java's portability comes from compiling source into platform-independent bytecode; each operating system still needs a compatible JVM implementation.`,
                    code1: `// Compile Hello.java with the JDK compiler:
javac Hello.java

// This creates Hello.class containing Java bytecode.

// Run the compiled class with the Java runtime:
java Hello

// The java launcher starts a JVM, which loads and executes Hello.class.`
                },
                {
                    definition: `<b>JDK (Java Development Kit)</b> is a software development kit that provides all the tools required to <b>develop, compile, debug, and run Java applications.</b> It includes the JRE (or runtime components in modern JDK distributions), development tools such as the Java compiler (javac), debugger (jdb), and the Java runtime environment.
                    or 
                    JDK is a software development kit that provides all the tools required to develop, compile, debug, and run Java applications.

Think of JDK as a complete toolbox for Java developers.`,
                    text1: `<b>JDK (Java Development Kit)</b> <b>In simple terms:</b> JDK is required when you want to develop Java applications. It provides the compiler to convert Java source code (.java) into bytecode (.class), along with tools required for development and execution.

<b>Important JDK tools:</b>
1. <b>javac:</b> Compiles Java source code (.java) into bytecode (.class).
2. <b>java:</b> Launches the Java application using the JVM.
3. <b>jdb:</b> Used to debug Java applications.
4. <b>jar:</b> Used to create and manage JAR files.
5. <b>javadoc:</b> Generates documentation from Java source code.
6. <b>jshell:</b> Provides an interactive environment to execute Java code.
<b>Real-time example:</b>
When a developer creates a Spring Boot application, they write Java code, compile it, debug it, and run it. The JDK provides the tools needed for these development activities.
<b>Interview point:</b> Without a JDK, you cannot use the standard Java development compiler (javac) to compile Java source code.
`,
                    code1: `// --------------- Ex1 : JDK ---------------

// HelloWorld.java

public class HelloWorld {
public static void main(String[] args) {
System.out.println("Hello Java");
}
}

// Step 1: Compile Java source code using JDK compiler.

// Command:
javac HelloWorld.java

// Output:
// HelloWorld.class

// Step 2: Execute the compiled class.

// Command:
java HelloWorld

// Output:
// Hello Java

// Explanation:
// javac is the Java compiler provided by the JDK.
// It converts .java source code into .class bytecode.
// The java launcher starts the application using the JVM.`
                },
                {
                    definition: `<b>JRE (Java Runtime Environment)</b> is the runtime environment required to execute Java applications. It provides the JVM and the supporting class libraries and runtime components required by Java applications.
                    or
                    JRE provides the environment required to run Java applications.

Think of JRE as a complete environment containing the JVM and supporting libraries required to run Java applications.
                    `,
                    text1: `<b>JRE (Java Runtime Environment)</b> <b>In simple terms:</b> JRE provides the environment required to run Java applications. It contains the JVM, Java class libraries, and other supporting runtime components.

<b>Major components of JRE:</b>
1. <b>JVM:</b> Executes Java bytecode.
2. <b>Java Class Libraries:</b> Provide predefined classes and APIs such as String, ArrayList, HashMap, and File.
3. <b>Supporting Runtime Components:</b> Provide the functionality required for application execution.
<b>Real-time example:</b>
Suppose a developer has developed a banking application and compiled it into bytecode.
Another employee wants to execute that application on their machine. They need a compatible Java runtime environment to execute it.
Traditionally, installing a JRE was sufficient to run Java applications without installing the complete development kit.

<b>Important interview point:</b>
JRE is primarily responsible for running Java applications, whereas JDK provides the tools required to develop Java applications.

<b>Version clarification:</b> Starting with Java 9, Oracle stopped distributing a separate traditional JRE as part of its standard JDK distribution. Modern Java installations commonly use a JDK or a custom runtime image created using jlink. Therefore, the traditional JDK → JRE → JVM relationship is a conceptual explanation rather than a strict description of every modern Java installation.

// ----------------------    -----------------
<b>What does JRE contain?</b>
1. JVM
2. Java class libraries
3. Supporting runtime files

<b>Example</b>:
Suppose you download a Java application from the internet.
You don't need to develop or compile that application.
You just need an environment to run it.
That's where JRE comes into the picture.

Important interview points:
- JRE provides the runtime environment.
- JRE contains JVM.
- JRE contains Java libraries required for execution.
- Traditionally, JRE was distributed separately from JDK.
- Modern Java distributions generally provide runtime images through JDK tools rather than a separate standard JRE download. 
`,
                    code1: `// --------------- Ex2 : JRE ---------------

// Consider a banking application.

// BankApplication.java

public class BankApplication {

public static void main(String[] args) {

    String customerName = "Anand";
    double balance = 50000;

    System.out.println("Customer: " + customerName);
    System.out.println("Balance: " + balance);
}

}

// After compilation:

// BankApplication.class

// This .class file contains Java bytecode.

// When we execute:

java BankApplication

// The Java runtime environment provides:
// 1. JVM to execute bytecode.
// 2. Java class libraries.
// 3. Supporting runtime components.

// Output:
// Customer: Anand
// Balance: 50000`
                },





                {
                    definition: `<b>JVM (Java Virtual Machine):</b> JVM is a virtual machine that executes Java bytecode (.class files) and converts it into machine-understandable instructions. It acts as an execution engine for Java applications.`,
                    text1: `Think of JVM as an engine that runs your Java program.

<b>How does JVM work?</b>
Suppose you write the following Java program:
<b>Step 1: Write Java source code (.java file)</b>
You write a Java program using a text editor or IDE.
<b>Step 2: Compile the Java file</b>
The Java compiler (javac), which is part of JDK, converts Java source code into bytecode.
<b>Step 3: Generate bytecode (.class file)</b>
The compiler generates a .class file containing platform-independent bytecode.
<b>Step 4: Execute bytecode using JVM</b>
JVM loads, verifies, and executes the bytecode. It uses an interpreter and JIT compiler to execute instructions efficiently.
<b>Step 5: Display the output</b>
The Java program executes and displays the expected output.

// ----------------- Important Interview Points -----------------
1. JVM executes Java bytecode (.class files).
2. JVM provides platform independence for Java bytecode.
3. JVM manages memory during program execution.
4. JVM performs Garbage Collection to remove unreachable objects.
5. JVM provides runtime security through bytecode verification and other mechanisms.
6. JVM uses an interpreter and JIT (Just-In-Time) compiler to execute bytecode efficiently.
7. JVM is platform-dependent. Different operating systems have their own JVM implementations.
8. JVM is responsible for loading, verifying, and executing Java bytecode.

// ----------------- Remember -----------------
JVM = Java Virtual Machine
JVM is the execution engine that runs Java bytecode.
Java bytecode is platform-independent, but JVM implementations are platform-dependent.`,
                    code1: `// ----------------- Example: JVM Execution -----------------

// Hello.java

public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello Java");
    }
}

// ----------------- Step 1: Compile Java File -----------------

javac Hello.java

// javac is the Java compiler.
// It converts Hello.java into Hello.class.

// ----------------- Step 2: Generated Bytecode File -----------------

Hello.class

// Hello.class contains Java bytecode.

// ----------------- Step 3: Execute Java Program -----------------

java Hello

// The JVM loads and executes the bytecode.

// Output:
// Hello Java

// ----------------- Execution Flow -----------------

Hello.java
    |
    | javac (Java Compiler)
    |
    v
Hello.class (Bytecode)
    |
    | JVM
    |
    v
Machine Instructions
    |
    v
Output: Hello Java
`
                },


                {
                    definition: `<b>JVM (Java Virtual Machine)</b> is an abstract virtual machine that provides the runtime environment to execute Java bytecode. It loads, verifies, and executes bytecode by interpreting instructions and using Just-In-Time (JIT) compilation to optimize frequently executed code into native machine code.`,
                    text1: `<b>JVM (Java Virtual Machine)</b>  <b>In simple terms:</b> JVM is responsible for executing Java bytecode. It acts as an intermediary between Java bytecode and the underlying operating system and hardware.

<b>Major responsibilities of JVM:</b>
1. <b>Class Loading:</b> Loads the required .class files into memory.
2. <b>Bytecode Verification:</b> Verifies bytecode to ensure it follows JVM rules and is structurally valid.
3. <b>Execution:</b> Executes bytecode using the interpreter and JIT compiler.
4. <b>Memory Management:</b> Allocates and manages memory for Java applications.
5. <b>Garbage Collection:</b> Automatically identifies and reclaims memory occupied by objects that are no longer reachable.
6. <b>Exception Handling:</b> Manages exceptions during program execution.
<b>Important JVM memory areas:</b>
1. <b>Heap:</b> Stores objects and arrays. It is shared among threads.
2. <b>Java Stack:</b> Stores method frames, local variables, and intermediate calculations. Each thread has its own stack.
3. <b>Method Area:</b> Stores class-level structures such as runtime constant pools and method information. Its implementation in HotSpot JVM includes Metaspace.
4. <b>PC Register:</b> Stores the current JVM instruction position for each thread.
5. <b>Native Method Stack:</b> Supports execution of native methods.
<b>How JVM executes Java code:</b>
1. The Class Loader loads the required class files.
2. The Bytecode Verifier verifies the bytecode.
3. The JVM Runtime Data Areas provide memory for execution.
4. The Execution Engine executes bytecode.
5. The Interpreter executes bytecode instructions.
6. The JIT Compiler optimizes frequently executed code by compiling it into native machine code.
7. The Garbage Collector manages unused objects in memory.
<b>Real-time example:</b>

Consider a banking application running on Windows, Linux, and macOS.

The same Java bytecode can run on these operating systems, provided a compatible JVM is available for each platform.

The JVM implementation translates or executes the bytecode according to the underlying platform.

<b>Interview point:</b> JVM is platform-dependent because JVM implementations are specific to operating systems and hardware architectures. Java bytecode is platform-independent, provided a compatible JVM is available.`,
                    code1: `// --------------- Ex3 : JVM ---------------

// HelloWorld.java

public class HelloWorld {
public static void main(String[] args) {

    int amount = 1000;
    int tax = 100;

    int total = amount + tax;

    System.out.println("Total Amount: " + total);
}
}

// Step 1: Compile source code.

// Command:
javac HelloWorld.java

// Generated file:
// HelloWorld.class

// Step 2: Execute the application.

// Command:
java HelloWorld

// JVM execution process:

// 1. Class Loader
//    Loads HelloWorld.class.

// 2. Bytecode Verifier
//    Verifies the bytecode.

// 3. Runtime Data Areas
//    Allocates memory for execution.

// 4. Execution Engine
//    Executes bytecode.

// 5. Interpreter
//    Executes bytecode instructions.

// 6. JIT Compiler
//    Optimizes frequently executed code.

// 7. Garbage Collector
//    Reclaims memory occupied by unreachable objects.

// Output:
// Total Amount: 1100
// `
                },

            ]
        },

        {
            id: 1,
            title: "compile time and run time",
            note: [
                {
                    text1: `<b>compile time</b> and <b>run time</b> are two different phases of program execution.
          compile time and run time refer to the two distinct phases a program goes through to go from the code you write to a fully functioning application.

          <b> ** Compile Time (Before program runs) </b>
         This is the phase where your <b>Java code is checked and converted into bytecode.</b>

        <b> What happens here</b>:
        -> Code is written in .java file
        -> Java compiler (javac) checks syntax
        -> Checks for errors like:
        &nbsp; &nbsp; => Missing semicolons
        &nbsp; &nbsp; => Wrong method calls
        &nbsp; &nbsp; => Type mismatch
        -> Converts code into bytecode (.class file)

        <b>Example compile-time error</b>:
int x = "hello"; // ❌ Type mismatch error
👉 Error is shown before running the program


This is the phase where you use the <b>javac</b> command. The Java compiler reads your human-readable source code (<b>.java</b> file) and translates it into machine-readable bytecode (<b>.class</b> file).

During this phase, the compiler acts as a strict grammar checker. It doesn't run your program; it just makes sure the code follows all the rules of the Java language.

<b>What happens here</b>:
    -> Syntax checking (looking for missing semicolons, unclosed brackets).
    -> Type checking (ensuring you aren't trying to store the word "Hello" in an <b>int</b> variable).
    -> Verifying that classes and methods you reference actually exist.

<b>Compile-Time Errors</b>:
If the compiler finds a mistake, it halts and refuses to create the <b>.class</b> file. You saw this firsthand earlier with the <b>public class ConfigManager</b> error!

    -> Example: Forgetting a semicolon: <b>int x = 5</b>
    -> Example: Incompatible types: <b>String name = 100</b>;

<b>** 🔵 Run Time (When program is executing)</b>
This is the phase when the program is actually executed by JVM (Java Virtual Machine).
<b>What happens here:</b>
-> Bytecode is executed by JVM
-> Memory is allocated
-> Objects are created
-> Methods are called

<b>Example run-time error:</b>
int[] arr = new int[3];
System.out.println(arr[5]); // ❌ Runtime error (ArrayIndexOutOfBounds)
👉 Code compiles fine, but crashes while running

This is the phase where you use the <b>java</b> command. The Java Virtual Machine (JVM) takes the compiled bytecode (<b>.class</b> file) and actually executes the instructions step-by-step.
During this phase, the program interacts with the computer's memory, the user, the network, and the file system.

What happens here:
    -> Memory is allocated for objects (like when you use the <b>new</b> keyword).
    -> Constructors are executed.
    -> User input is gathered.
    -> Logic and math operations are actually calculated.

<b>Run-Time Errors (Exceptions)</b>:
Because the compiler cannot predict the future or know what data a user will type, some errors only reveal themselves while the program is running. The code was perfectly legal Java, but the action was impossible.
    -> Example: Trying to divide by zero: <b>int result = 10 / 0;</b> (ArithmeticException)
    -> Example: Trying to use an object that hasn't been initialized: <b>String name = null; System.out.println(name.length());</b> (NullPointerException)
    -> Example: Trying to grab the 10th item from a list that only has 3 items. (ArrayIndexOutOfBoundsException)

<b>🧠 Simple way to remember</b>:
Compile time = checking stage
Run time = execution stage


         `,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Pass by Value and Pass by Reference",
            note: [
                {
                    interview: `<b>Does Java support pass by reference?</b>
No. Java always passes arguments by value. For a primitive, the value is copied. For an object, the value copied is the reference to that object. The method can use that copied reference to modify the same object, but assigning a different object to the method parameter does not change the caller's variable.`,
                    definition: `<b>Pass by value</b> means a method receives a copy of the argument's value. Changes to a copied primitive do not change the caller's variable. When the argument is an object, Java copies the reference value, so both the caller's variable and the parameter can point to the same heap object. This can make object-field changes visible to the caller, but it is still pass by value—not true pass by reference.`,
                    text1: `<b>1. Primitive argument: copied value</b>
If a checkout method receives an <code>int</code> discount, it gets its own copy. Updating that parameter does not update the caller's variable.

<b>Real-time example:</b> A shopping cart calculates a temporary discount while the original discount setting remains unchanged.

<b>2. Object argument: copied reference</b>
The parameter receives a copy of the reference. Both references initially point to the same object, so changing one of that object's fields can be observed by the caller.

<b>Real-time example:</b> An order service changes the status of an existing order from <code>CREATED</code> to <code>PAID</code>.

<b>3. Reassigning an object parameter</b>
If the method assigns a new object to its parameter, only the local copy of the reference changes. The caller still points to the original object.

<b>Real-time example:</b> Assigning a newly created cart to a method parameter does not replace the customer's cart in the caller.

<b>Remember:</b> Java has no true pass-by-reference for method arguments. You cannot make a method replace the caller's local variable by assigning to its parameter.`,
                    code1: `// --------------- Ex1: primitive value is copied -----------------
public class PassByValueExample {
    static void applyTemporaryDiscount(int discountPercent) {
        discountPercent = 20; // Changes only the method's local copy.
    }

    static class Order {
        String status;

        Order(String status) {
            this.status = status;
        }
    }

    static class Cart {
        String owner;

        Cart(String owner) {
            this.owner = owner;
        }
    }

    // --------------- Ex2: copied reference points to the same object -----------------
    static void markOrderPaid(Order order) {
        order.status = "PAID"; // Mutates the shared Order object.
    }

    // --------------- Ex3: reassigning the copied reference -----------------
    static void replaceCart(Cart cart) {
        cart = new Cart("Guest"); // Only this local parameter points to the new Cart.
    }

    public static void main(String[] args) {
        int discount = 10;
        applyTemporaryDiscount(discount);
        System.out.println(discount); // 10: caller's primitive is unchanged.

        Order order = new Order("CREATED");
        markOrderPaid(order);
        System.out.println(order.status); // PAID: the shared object was modified.

        Cart customerCart = new Cart("Asha");
        replaceCart(customerCart);
        System.out.println(customerCart.owner); // Asha: caller still has the original Cart.
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Difference between \"\" and '' in Java",
            note: [
                {
                    text1: `"" → String
String name = "Anand";

Key Points
Represents a String (sequence of characters)
Type: String
Can store multiple characters
Used with methods like:
length()
substring()
startsWith()


'' → char
char ch = 'A';
✅ Key Points
Represents a single character
Type: char
Can store only one character
Cannot store multiple characters ❌


Common Mistakes
❌ Wrong
char ch = 'AB';   // ❌ ERROR (more than one character)
❌ Wrong
String s = 'A';   // ❌ ERROR (char used instead of String)`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "length, length() and size()",
            note: [
                {
                    definition: `In Java, length, length() and size() are used to find the number of elements or characters. However, they are used with different data types.`,

                    text1: `1. length:
Used with arrays to get the total number of elements. It is a property, not a method.

2. length():
Used with String to get the total number of characters. It is a method.

3. size():
Used with Collections such as ArrayList, HashSet and HashMap to get the total number of elements. It is a method.`,

                    code1: `// ---------------- Ex : 1 (Array - length) -------------

int[] numbers = {10, 20, 30, 40, 50};

System.out.println(numbers.length);

// Output: 5

// Array can store primitive and non-primitive elements.

String[] names = {"Anand", "Rahul", "John"};

System.out.println(names.length);

// Output: 3`,

                },
                {
                    definition: `1. Arrays use length`,
                    text1: `Use <b>array.length</b> to get the number of elements the array can hold. length is a field, not a method, so do not write parentheses.

An array's length is fixed when it is created. You can change the value in a slot, but you cannot grow or shrink that array. Arrays can hold primitive values, such as int, or references to objects, such as String.`,
                    code1: `// ---------------- Ex : 1 (Primitive Array) -------------

int[] numbers = {10, 20, 30, 40, 50};

System.out.println(numbers.length);

// Output: 5


// ---------------- Ex : 2 (Non-Primitive Array) -------------

String[] names = {"Anand", "Rahul", "John"};

System.out.println(names.length);

// Output: 3

// The length is the number of slots, even when the array is empty.
int[] empty = new int[0];
System.out.println(empty.length);
// Output: 0`
                },
                {
                    definition: `2. Strings use length()`,
                    text1: `Use string.length() to get the length of a String. Because length() is a method, the parentheses are required.

For ordinary text, the result is usually the number of characters you expect. Technically, Java counts UTF-16 code units, so some Unicode characters (including many emoji) count as 2. For most beginner examples, length() is the method to remember.`,
                    code1: `// ---------------- Ex : 3 (String) -------------

String name = "Anand";

System.out.println(name.length());

// Output: 5


String message = "Hello Java";

System.out.println(message.length());

// Output: 10

String emoji = "😊";
System.out.println(emoji.length());
// Output: 2 (UTF-16 code units)
System.out.println(emoji.codePointCount(0, emoji.length()));
// Output: 1 Unicode code point`
                },
                {
                    definition: `3. Collections and Maps use size()`,
                    text1: `Use collection.size() or map.size() to find how many items are currently stored. size() is a method, so include parentheses.

- A List counts every element, including duplicates.
- A Set counts distinct elements; adding the same value again does not increase its size.
- A Map counts key-value pairs. Adding a value for a key that already exists replaces that key's value, so the number of pairs stays the same.

Unlike arrays, collections and maps can grow or shrink. They store objects, so use wrapper types such as Integer instead of primitive int. A Map has a size() method, but it is not a Collection.`,
                    code1: `// ---------------- Ex : 4 (ArrayList) -------------

import java.util.ArrayList;

ArrayList<String> employees = new ArrayList<>();

employees.add("Anand");
employees.add("Rahul");
employees.add("John");

System.out.println(employees.size());

// Output: 3


// ---------------- Ex : 5 (HashSet) -------------

import java.util.HashSet;

HashSet<Integer> numbers = new HashSet<>();

numbers.add(10);
numbers.add(20);
numbers.add(30);
numbers.add(30); // Duplicate: the set remains unchanged.

System.out.println(numbers.size());

// Output: 3


// ---------------- Ex : 6 (HashMap) -------------

import java.util.HashMap;

HashMap<Integer, String> employees = new HashMap<>();

employees.put(101, "Anand");
employees.put(102, "Rahul");
employees.put(103, "John");

System.out.println(employees.size());

// Output: 3`
                },
                {
                    definition: `Remember`,
                    text1: `Array      -> array.length
String     -> string.length()
Collection -> collection.size()
Map        -> map.size()

Quick check:
- numbers.length   // Correct for an array
- name.length()    // Correct for a String
- list.size()      // Correct for a collection

Common mistakes are adding parentheses to an array's length (numbers.length()) or leaving them off a method (name.length). Pick the form that matches the variable's type.`
                }
            ]
        },
        {
            id: 1,
            title: "String Constant Pool",
            note: [
                {
                    definition: `
                <b>What is String Constant Pool (SCP)?</b>

                <b>Definition:</b>

                String Constant Pool (SCP) is a special memory area within the Java Heap where JVM maintains and reuses String objects having the same content to optimize memory usage.

                Whenever we create a String using a String literal, JVM checks whether an equivalent String already exists in the String Constant Pool.

                - If the String already exists, JVM returns the reference to the existing pooled String.
                - If the String does not exist, JVM adds a String to the pool and returns its reference.

                <b>Why is String Constant Pool required?</b>

                Consider an application where thousands of employees belong to the same department, such as "IT".

                Creating separate String objects for every occurrence of "IT" may consume unnecessary memory.

                String Constant Pool helps reuse the same String object instead of creating duplicate pooled objects.

                <b>Key Benefits:</b>

                1. <b>Memory Optimization:</b> Reduces duplicate String objects.
                2. <b>Object Reusability:</b> Multiple references can point to the same pooled String.
                3. <b>Performance:</b> Avoids unnecessary object creation for repeated literals.
                4. <b>Thread Safety:</b> Multiple threads can safely share String objects because Strings are immutable.
            `,
                    text1: `
                <b>Important Points:</b>

                1. String Constant Pool is maintained by JVM.
                2. It is part of Java Heap memory.
                3. String literals are automatically pooled.
                4. Equivalent pooled Strings share a canonical reference.
                5. String objects are immutable.
                6. Not every String object is automatically pooled.
                7. We can use the intern() method to obtain the pooled reference of a String.

                <b>Interview Point:</b>

                String Constant Pool is not a separate memory area outside Heap. It is maintained within Java Heap memory.
            `,
                    code1: `// --------------- Ex1 : String Literal ---------------

String s1 = "Java";
String s2 = "Java";
String s3 = "Java";

System.out.println(s1 == s2); // true
System.out.println(s2 == s3); // true
System.out.println(s1 == s3); // true

/*
Explanation:

1. JVM checks whether "Java" exists in SCP.
2. Since it does not exist, JVM creates it in SCP.
3. s1 refers to the pooled String.

4. When s2 = "Java" executes, JVM finds the existing String.
5. s2 refers to the same object.

6. Similarly, s3 also refers to the same object.

Memory Representation:

String Constant Pool
--------------------
       "Java"
         ↑
    ┌────┼────┐
    s1   s2   s3

Output:
true
true
true

== compares object references.
*/`
                },
                {
                    definition: `
                <b>String Constant Pool vs Heap Memory</b>

                Both String Constant Pool and normal object storage are part of Java Heap memory.

                <b>String Constant Pool:</b>

                - Maintains pooled String objects.
                - Reuses equivalent String objects.
                - String literals are automatically pooled.
                - Provides memory optimization.

                <b>Normal Heap Memory:</b>

                - Stores objects created using the new keyword.
                - Stores String objects that are not pooled.
                - Stores other Java objects.

                <b>Important Interview Point:</b>

                When we create a String using the new keyword, JVM creates a separate String object in the Heap, even if the same String value already exists in SCP.

                However, the String literal used as an argument to the constructor can refer to an existing pooled String.
            `,
                    text1: `
                <b>How does JVM handle String creation?</b>

                <b>Using String Literal:</b>

                JVM checks the String Constant Pool and reuses an equivalent pooled String if available.

                <b>Using new Keyword:</b>

                JVM creates a separate String object in Heap.

                <b>Important Difference:</b>

                String literal creation focuses on reusing pooled Strings, whereas new String() explicitly creates a separate String object.
            `,
                    code1: `// --------------- Ex2 : String Literal vs new Keyword ---------------

String s1 = "Java";

String s2 = new String("Java");

System.out.println(s1 == s2);      // false
System.out.println(s1.equals(s2)); // true

/*
Explanation:

1. "Java" is available in SCP.
2. s1 refers to the pooled String.
3. new String("Java") creates a separate String object in Heap.
4. s2 refers to the newly created Heap object.

Memory Representation:

String Constant Pool
--------------------
       "Java"
         ↑
         s1

Heap Memory
-----------
       "Java"
         ↑
         s2

Output:
false
true

==       : Compares references.
equals() : Compares String content.
*/`
                },
                {
                    definition: `
                <b>How many String objects are created using new String()?</b>

                <b>Definition:</b>

                When we create a String using new String("Java"), JVM creates a separate String object in Heap.

                If the literal "Java" does not already exist in SCP, the literal also needs to be pooled.

                Therefore, two String objects are created in total:

                1. One pooled String object for the literal "Java".
                2. One separate String object created using new String().

                If "Java" already exists in SCP, only one new String object is created by this statement.

                <b>Important Interview Point:</b>

                Do not blindly answer that new String("Java") always creates two new objects. The count depends on whether the literal already exists in SCP.
            `,
                    text1: `
                <b>Remember:</b>

                The constructor argument "Java" is a String literal.

                Therefore, JVM checks the String Constant Pool for that literal independently of creating the new String object.
            `,
                    code1: `// --------------- Ex3 : String Object Creation ---------------

String s1 = new String("Java");

/*
Case 1: "Java" does not exist in SCP.

String Constant Pool
--------------------
       "Java"

Heap Memory
-----------
       "Java"
         ↑
         s1

Total newly created String objects: 2


Case 2: "Java" already exists in SCP.

String Constant Pool
--------------------
       "Java"

Heap Memory
-----------
       "Java"
         ↑
         s1

Total newly created String objects: 1
*/`
                },
                {
                    definition: `
                <b>What is intern() Method in Java?</b>

                <b>Definition:</b>

                The intern() method returns the canonical (pooled) representation of a String.

                If an equivalent String already exists in the String Constant Pool, intern() returns its reference.

                Otherwise, the String is added to the pool and its pooled reference is returned.

                <b>Why do we use intern()?</b>

                In real-time applications, duplicate String values may come from:

                - Database records.
                - REST API responses.
                - User input.
                - Configuration files.

                If there is a good reason to canonicalize frequently repeated Strings, intern() can help reuse references.
            `,
                    text1: `
                <b>Important Points:</b>

                1. intern() does not modify the original String.
                2. It returns a String reference.
                3. If the pooled String already exists, it returns the existing reference.
                4. Otherwise, it adds the String to the pool.
                5. The original String object continues to exist if it is still reachable.
                6. Excessive interning can introduce memory and performance overhead.

                <b>Interview Point:</b>

                intern() does not mean that the original String object is moved into the pool. It returns the canonical pooled reference.
            `,
                    code1: `// --------------- Ex4 : intern() Method ---------------

String s1 = "Java";

String s2 = new String("Java");

String s3 = s2.intern();

System.out.println(s1 == s2); // false
System.out.println(s1 == s3); // true
System.out.println(s2 == s3); // false

/*
Explanation:

1. s1 refers to the pooled "Java".
2. s2 refers to a separate Heap object.
3. s2.intern() returns the pooled reference.
4. s3 refers to the same object as s1.

Memory Representation:

String Constant Pool
--------------------
       "Java"
        ↑  ↑
        s1 s3

Heap Memory
-----------
       "Java"
         ↑
         s2

Output:
false
true
false
*/`
                },
                {
                    definition: `
                <b>What is String Immutability?</b>

                <b>Definition:</b>

                String is immutable in Java. It means once a String object is created, its content cannot be changed.

                Whenever we perform operations such as concatenation, replacement, or converting to uppercase, Java returns a new String if the resulting content is different.

                <b>Why is String Immutable?</b>

                1. <b>String Pooling:</b> Multiple references can safely share the same String object.
                2. <b>Security:</b> Strings are commonly used for file paths, usernames, URLs, and configuration values.
                3. <b>Thread Safety:</b> Immutable objects can be shared between multiple threads without synchronization for their contents.
                4. <b>HashCode Caching:</b> String hash codes can be cached because the content does not change.

                <b>Important Interview Point:</b>

                If Strings were mutable, modifying a shared pooled String through one reference could affect every other reference pointing to that object.
            `,
                    text1: `
                <b>What happens when we modify a String?</b>

                String methods such as concat(), replace(), and toUpperCase() do not modify the original String object.

                If the resulting content is different, they return a new String.

                Assigning that result back to the same variable changes the variable's reference, not the original object's content.
            `,
                    code1: `// --------------- Ex5 : String Immutability ---------------

String s1 = "Java";
String s2 = "Java";

s1 = s1.concat(" Programming");

System.out.println(s1); // Java Programming
System.out.println(s2); // Java

/*
Initially:

String Constant Pool
--------------------
       "Java"
        ↑  ↑
        s1 s2


After concat():

String Constant Pool
--------------------
       "Java"
         ↑
         s2

New String Object
-----------------
       "Java Programming"
                ↑
                s1

Explanation:

1. Initially, s1 and s2 refer to the same pooled String.
2. concat() creates a new String with the resulting content.
3. s1 now refers to the new String.
4. s2 still refers to the original String.

Important:
The original String object is not modified.
*/`
                },
                {
                    definition: `
                <b>Compile-Time vs Runtime String Concatenation</b>

                Java handles String concatenation differently depending on whether the expression is a compile-time constant expression or a runtime expression.

                <b>Compile-Time Concatenation:</b>

                When String concatenation contains only compile-time constant values, the Java compiler evaluates the expression at compile time.

                The resulting String behaves like a String literal and is pooled.

                <b>Runtime Concatenation:</b>

                When concatenation involves variables whose values are determined at runtime, the resulting String is generally created as a separate String object.

                <b>Important Interview Points:</b>

                - String literals are pooled.
                - Compile-time constant expressions are evaluated at compile time.
                - Runtime concatenation does not automatically guarantee a pooled reference.
                - Use intern() when you explicitly need the canonical pooled reference.
            `,
                    text1: `
                <b>What is a Compile-Time Constant Variable?</b>

                A variable declared using final and initialized with a compile-time constant expression can be treated as a constant variable.

                For example:

                final String s1 = "Java";

                final String s2 = "Script";

                Since both are compile-time constants, s1 + s2 is evaluated at compile time.

                <b>Important:</b>

                A final variable is not automatically a compile-time constant. Its initializer must also be a constant expression.
            `,
                    code1: `// --------------- Ex6 : Compile-Time Concatenation ---------------

String s1 = "Java";
String s2 = "Script";

String s3 = "Java" + "Script";

String s4 = s1 + s2;

System.out.println(s3 == "JavaScript"); // true
System.out.println(s4 == "JavaScript"); // false

/*
Explanation:

1. "Java" + "Script" contains only String literals.
2. Compiler evaluates the expression at compile time.
3. s3 refers to the pooled "JavaScript".

4. s1 + s2 involves variables.
5. Concatenation happens at runtime.
6. s4 refers to a separate String object.

Output:
true
false
*/


// --------------- Ex7 : Compile-Time Constant Variables ---------------

final String s5 = "Java";
final String s6 = "Script";

String s7 = s5 + s6;

System.out.println(s7 == "JavaScript"); // true

/*
Explanation:

1. s5 and s6 are final variables.
2. Both are initialized using constant expressions.
3. Therefore, they are compile-time constants.
4. The compiler evaluates s5 + s6.
5. The result is pooled.

Output:
true
*/`
                },
                {
                    definition: `
                <b>String Concatenation Using + Operator</b>

                The + operator is used to concatenate two or more Strings.

                When concatenation happens at runtime, Java creates a resulting String object.

                Modern Java compilers may use invokedynamic-based String concatenation internally.

                <b>Important:</b>

                Do not assume that every + operation creates a separate object in every situation. Compile-time constant expressions can be evaluated and pooled.
            `,
                    text1: `
                <b>Real-Time Understanding:</b>

                Consider an application that dynamically creates a welcome message using a user's name.

                Since the username is determined at runtime, the resulting String is created at runtime.

                The resulting String is not automatically guaranteed to be pooled.
            `,
                    code1: `// --------------- Ex8 : Runtime Concatenation ---------------

String name = "Anand";

String result = "Welcome " + name;

System.out.println(result);

// Welcome Anand

System.out.println(result == "Welcome Anand");

// false

/*
Explanation:

1. name is a variable.
2. The concatenation is evaluated at runtime.
3. The resulting String is generally a separate object.
4. "Welcome Anand" in the comparison is a String literal.

Therefore, == returns false.
*/`
                },
                {
                    definition: `
                <b>Real-Time Applications of String Constant Pool</b>

                String Constant Pool can be useful in applications where the same String literals are repeatedly used.

                <b>Example 1: Employee Management System</b>

                Department names such as IT, HR, Finance, and Operations can repeat across employee records.

                <b>Example 2: Banking Application</b>

                Transaction statuses such as SUCCESS, FAILED, PENDING, and CANCELLED are commonly used.

                <b>Example 3: E-commerce Application</b>

                Product categories such as Electronics, Clothing, Furniture, and Books may appear repeatedly.

                <b>Real-Time Benefits:</b>

                - Reduces duplicate String instances.
                - Helps optimize memory consumption.
                - Allows repeated literal values to share references.

                <b>Important:</b>

                Database values and API response values are not automatically guaranteed to be pooled. String literals are automatically pooled, whereas dynamically created Strings require intern() if explicit pooling is desired.
            `,
                    text1: `
                <b>Practical Interview Scenario:</b>

                Imagine an Employee Management System with 10,000 employees.

                Several employees belong to the IT department.

                When the department value is represented by the same String literal, JVM can reuse the pooled String object.

                This demonstrates how String Constant Pool helps avoid duplicate literal objects.

                <b>Note:</b>

                In real-world applications, do not assume that all repeated database values automatically share references. They may be separate String objects depending on how they are created.
            `,
                    code1: `// --------------- Ex9 : Employee Management System ---------------

class Employee {

    String name;
    String department;

    Employee(String name, String department) {
        this.name = name;
        this.department = department;
    }
}

public class Main {

    public static void main(String[] args) {

        Employee e1 = new Employee("Anand", "IT");
        Employee e2 = new Employee("Rahul", "HR");
        Employee e3 = new Employee("Kiran", "IT");

        System.out.println(e1.department == e3.department);
        // true

        System.out.println(e1.department == e2.department);
        // false

        System.out.println(e1.department.equals(e3.department));
        // true
    }
}

/*
Explanation:

e1.department = "IT"
e2.department = "HR"
e3.department = "IT"

"IT" is a String literal.

Both e1.department and e3.department
refer to the same pooled String.

Therefore:
e1.department == e3.department returns true.

Real-time application:
Employee management system.
*/`
                },
                {
                    definition: `
                <b>String Constant Pool: Java 6 vs Java 7 and Above</b>

                The location of the String Constant Pool changed in Java 7.

                <b>Before Java 7:</b>

                - String Constant Pool was maintained in the Permanent Generation (PermGen).
                - PermGen was a separate memory area from the normal Java Heap.

                <b>Java 7 and Above:</b>

                - String Constant Pool was moved to Java Heap memory.
                - Pooled Strings can be garbage collected when they are no longer reachable.

                <b>Why was it moved?</b>

                Moving the String Pool to Heap memory allowed String objects to benefit from normal Heap memory management and garbage collection.

                <b>Interview Point:</b>

                From Java 7 onwards, String Constant Pool is part of Java Heap memory, not PermGen.
            `,
                    text1: `
                <b>JVM Memory Understanding:</b>

                Before Java 7:

                String Constant Pool was associated with PermGen.

                Java 7 and above:

                String Constant Pool is maintained in Java Heap.

                <b>Important Clarification:</b>

                The Runtime Constant Pool and String Constant Pool are related concepts, but they are not the same thing.

                The Runtime Constant Pool is associated with class and interface runtime information. The String Constant Pool maintains canonical String references.
            `,
                    code1: `// --------------- Ex10 : String Pool Memory Location ---------------

/*
Before Java 7:

JVM Memory
|
|-- Heap Memory
|     |-- Objects
|
|-- PermGen
      |-- String Constant Pool


Java 7 and Above:

JVM Memory
|
|-- Heap Memory
|     |-- String Constant Pool
|     |-- Normal Objects
|
|-- Metaspace (Java 8 onwards)
      |-- Class Metadata

Important:

1. String Constant Pool moved to Heap in Java 7.
2. PermGen was removed in Java 8.
3. Metaspace replaced PermGen for class metadata.

*/`
                },
                {
                    definition: `
                <b>Difference Between String, StringBuilder and StringBuffer</b>

                <b>String:</b>

                - Immutable.
                - String modifications create new String results.
                - Suitable when String content does not change frequently.

                <b>StringBuilder:</b>

                - Mutable.
                - Modifies its internal character sequence.
                - Not thread-safe.
                - Suitable for frequent String modifications in single-threaded operations.

                <b>StringBuffer:</b>

                - Mutable.
                - Thread-safe because its methods are synchronized.
                - Suitable when synchronized mutable String operations are required.

                <b>Interview Point:</b>

                StringBuilder and StringBuffer are not automatically stored in the String Constant Pool. They are separate mutable objects.
            `,
                    text1: `
                <b>When should we use each one?</b>

                <b>String:</b>

                When the content does not change frequently.

                <b>StringBuilder:</b>

                When frequent String modifications are required and thread safety is not needed.

                <b>StringBuffer:</b>

                When synchronized mutable String operations are required.

                <b>Important:</b>

                StringBuilder and StringBuffer do not provide String pooling in the same way as String literals.
            `,
                    code1: `// --------------- Ex11 : String vs StringBuilder vs StringBuffer ---------------

// String - Immutable

String s1 = "Java";

s1.concat(" Programming");

System.out.println(s1); // Java


// StringBuilder - Mutable

StringBuilder sb = new StringBuilder("Java");

sb.append(" Programming");

System.out.println(sb); // Java Programming


// StringBuffer - Mutable and Thread-Safe

StringBuffer sf = new StringBuffer("Java");

sf.append(" Programming");

System.out.println(sf); // Java Programming

/*
String:
Original object is not modified.

StringBuilder:
Original object is modified.

StringBuffer:
Original object is modified using synchronized methods.
*/`
                },
                {
                    definition: `
                <b>Frequently Asked String Constant Pool Interview Questions</b>

                <b>Q1. What is String Constant Pool?</b>

                It is a special memory area within Java Heap where JVM maintains and reuses pooled String objects.

                <b>Q2. Where is String Constant Pool located?</b>

                It is located in Java Heap memory from Java 7 onwards.

                <b>Q3. Why is String Constant Pool used?</b>

                To reduce duplicate String objects and optimize memory usage.

                <b>Q4. Are all String objects stored in SCP?</b>

                No. String literals are pooled automatically. Objects created using new are initially separate Heap objects.

                <b>Q5. What happens when we create a String using new?</b>

                JVM creates a separate String object in Heap, even if an equivalent pooled String already exists.

                <b>Q6. What is the purpose of intern()?</b>

                It returns the canonical pooled reference of a String.

                <b>Q7. Can we modify a String stored in SCP?</b>

                No. String is immutable.

                <b>Q8. Why is String immutable in Java?</b>

                Immutability supports safe sharing, String pooling, security, and thread safety.

                <b>Q9. What is the difference between == and equals()?</b>

                == compares references, whereas equals() compares String content.

                <b>Q10. Is String Constant Pool part of Stack or Heap?</b>

                It is part of Heap memory, not Stack memory.

                <b>Q11. Does intern() always create a new object?</b>

                No. It returns the existing pooled reference if an equivalent String already exists. Otherwise, it adds the String to the pool and returns its reference.

                <b>Q12. Can two different String variables refer to the same object?</b>

                Yes. When both variables refer to the same pooled String literal, they share the same object.

                <b>Q13. What happens to the original object after calling intern()?</b>

                The original String object is not modified or automatically replaced. It can be garbage collected when it becomes unreachable.

                <b>Q14. Is String Constant Pool thread-safe?</b>

                JVM manages the String pool internally. Sharing pooled Strings between threads is safe because String objects are immutable.

                <b>Q15. Can StringBuilder or StringBuffer use String Constant Pool?</b>

                They are mutable objects and are not automatically pooled like String literals.
            `,
                    text1: `
                <b>Additional Interview Questions:</b>

                <b>Q16. What happens if two Strings have the same content but are different objects?</b>

                equals() returns true, but == returns false.

                <b>Q17. Can we explicitly add a String to the String Constant Pool?</b>

                Yes. We can use intern() to obtain its canonical pooled representation.

                <b>Q18. Can pooled Strings be garbage collected?</b>

                Yes. Pooled Strings can be garbage collected when they are no longer reachable, subject to JVM garbage collection.

                <b>Q19. Is String Constant Pool the same as Runtime Constant Pool?</b>

                No. They are related but different concepts.

                <b>Q20. Does final make every String variable a compile-time constant?</b>

                No. It must be initialized with a compile-time constant expression.
            `,
                    code1: `// --------------- Ex12 : Interview Output-Based Questions ---------------

String s1 = "Java";

String s2 = "Java";

String s3 = new String("Java");

String s4 = new String("Java").intern();

String s5 = "Ja" + "va";

String s6 = s1 + s2;

System.out.println(s1 == s2); // true

System.out.println(s1 == s3); // false

System.out.println(s1 == s4); // true

System.out.println(s3 == s4); // false

System.out.println(s1 == s5); // true

System.out.println(s1 == s6); // false

/*
Explanation:

s1 and s2:
Both refer to the same pooled String.

s3:
Refers to a separate Heap object.

s4:
intern() returns the pooled reference.

s5:
"Ja" + "va" is a compile-time constant expression.
It is evaluated and pooled.

s6:
s1 + s2 involves variables.
It is evaluated at runtime and creates a separate String result.

Output:

true
false
true
false
true
false
*/`
                },
                {
                    definition: `
                <b>String Constant Pool - Final Interview Summary</b>

                <b>Most Important Concepts:</b>

                1. <b>SCP:</b> Special area within Java Heap memory.
                2. <b>String Literal:</b> Automatically pooled.
                3. <b>new String():</b> Creates a separate String object.
                4. <b>intern():</b> Returns the canonical pooled reference.
                5. <b>String Immutability:</b> String content cannot be modified after creation.
                6. <b>==:</b> Compares object references.
                7. <b>equals():</b> Compares String content.
                8. <b>Compile-Time Concatenation:</b> Constant expressions are evaluated and pooled.
                9. <b>Runtime Concatenation:</b> Generally creates a separate String result.
                10. <b>Java 7:</b> String Constant Pool moved from PermGen to Heap.

                <b>Most Important Interview Question:</b>

                Why did Java introduce String Constant Pool?

                <b>Answer:</b>

                Java introduced String Constant Pool to optimize memory consumption by reusing String objects that contain the same value. Whenever we create a String using a literal, JVM checks the pool. If an equivalent String already exists, JVM reuses its reference; otherwise, it adds a new String to the pool. This reduces unnecessary duplicate object creation and improves memory utilization.
            `,
                    text1: `
                <b>Interview Preparation Priority:</b>

                <b>High Priority:</b>

                1. String Literal vs new String().
                2. String Constant Pool vs Heap.
                3. intern() method.
                4. String Immutability.
                5. Compile-Time vs Runtime Concatenation.
                6. == vs equals().

                <b>Medium Priority:</b>

                1. Java 6 vs Java 7 memory changes.
                2. String vs StringBuilder vs StringBuffer.
                3. Real-time applications of String Pool.

                <b>Interview Tip:</b>

                Always explain the memory references step by step when answering String Constant Pool output-based questions.
            `,
                    code1: `// --------------- Ex13 : Final Revision ---------------

String a = "Java";
String b = "Java";
String c = new String("Java");
String d = c.intern();

System.out.println(a == b);      // true
System.out.println(a == c);      // false
System.out.println(a == d);      // true

System.out.println(a.equals(c)); // true
System.out.println(a.equals(d)); // true

/*
Final Memory Representation:

String Constant Pool
--------------------
       "Java"
        ↑  ↑  ↑
        a  b  d

Heap Memory
-----------
       "Java"
         ↑
         c

Remember:

==       -> Reference comparison
equals() -> Content comparison
intern() -> Pooled reference
String   -> Immutable
SCP      -> Java Heap
*/`
                }
            ]
        },
        {
            id: 1,
            title: "Does concat() method change the string in java(mutrable)",
            note: [
                {
                    definition: `<b>No. concat() never changes the original String.</b> In Java, <b>String is immutable</b>, so once a String object is created its content cannot be modified. <b>concat(String str)</b> creates and returns a <b>new String object</b> (original + str) and leaves the original object untouched. If you do not store the returned value, the result is lost.`,
                    text1: `<b>Interview Definition :</b>
<b>public String concat(String str)</b> appends the specified string to the end of the current string and <b>returns a new String</b>. The current object (this) is never modified.

<b>Why is String immutable? (Most asked follow-up)</b>
1. <b>String Pool (security + memory) :</b> many references can share one pooled literal safely. If it was mutable, changing it through one reference would affect all the others.
2. <b>Security :</b> Strings are used for DB URLs, usernames, passwords and file paths, and they must not change after validation.
3. <b>Thread safety :</b> immutable objects are automatically thread-safe.
4. <b>hashCode caching :</b> the hash is calculated once and cached, so String is a very fast HashMap key.
5. <b>Class loading :</b> class names are passed as Strings, and they must be safe from modification.

<b>Key Points of concat() :</b>
1. <b>Return type is String</b>, so you must assign the result: <b>s = s.concat("x");</b>
2. <b>Original object stays same</b>, and the new object is created in the <b>heap</b> (not in the String Pool).
3. <b>Special case :</b> if the argument is an <b>empty string ""</b>, concat() returns the <b>same object (this)</b> and no new object is created.
4. <b>concat(null)</b> throws <b>NullPointerException</b>.
5. <b>concat() accepts only String</b> (not int, char or Object), whereas <b>+</b> accepts anything.

<b>concat() vs + operator vs StringBuilder.append() :</b>
<b>concat()</b> : accepts only String, throws NPE for null, returns a new object, slightly faster for a single join of two strings.
<b>+ operator</b> : accepts any type, treats null as the text "null", the compiler converts it internally to StringBuilder, and compile-time constants are joined at compile time and stored in the pool.
<b>StringBuilder / StringBuffer append()</b> : <b>MUTABLE</b>, changes the same object, and is best inside loops. <b>StringBuffer</b> is thread-safe, <b>StringBuilder</b> is faster but not thread-safe.

<b>Real-time examples :</b>
1. <b>Email generation :</b> username.concat("@gmail.com") gives a new string, and username remains the same.
2. <b>Greeting message :</b> "Hello ".concat(name) builds a message without touching the stored name.
3. <b>Building file path / URL :</b> baseUrl.concat("/api/users") returns a new URL, and baseUrl can be reused for other endpoints.
4. <b>Loop performance :</b> concat() or + inside a loop of 100000 iterations creates 100000 objects (slow, heavy GC). Use <b>StringBuilder</b> instead.

<b>Common Interview Questions :</b>
Q1. Does concat() modify the original string? <b>No, it returns a new String.</b>
Q2. Why does s.concat("x"); alone print the old value? <b>The returned object is not assigned to any variable.</b>
Q3. How many objects are created in String s = "Java".concat("World");? <b>3 objects in total</b>: "Java" (pool), "World" (pool) and the result "JavaWorld" (heap). Only the result is created by concat().
Q4. Is s1.concat("") == s1? <b>true</b>, because the same object is returned.
Q5. concat() vs +? <b>concat() works only with String and throws NPE on null, while + works with any type.</b>
Q6. Which one for loops? <b>StringBuilder</b>.
Q7. Is StringBuilder.append() mutating? <b>Yes, it changes the same object.</b>`,
                    code1: `// --------------- Ex1 : concat() does NOT change original string ---------------
String s1 = "Java";
s1.concat(" Programming");          // result is ignored (lost)
System.out.println(s1);             // Java   (original unchanged)

// --------------- Ex2 : Store the returned value ---------------
String s2 = "Java";
String s3 = s2.concat(" Programming");
System.out.println(s2);             // Java
System.out.println(s3);             // Java Programming
System.out.println(s2 == s3);       // false (different objects)

// --------------- Ex3 : Reassigning the same reference ---------------
String s4 = "Hello";
s4 = s4.concat(" World");           // s4 now points to the NEW object
System.out.println(s4);             // Hello World
// The old object "Hello" is NOT modified, it just has no reference from s4 now.

// --------------- Ex4 : concat with empty string returns SAME object ---------------
String s5 = "Java";
String s6 = s5.concat("");
System.out.println(s5 == s6);       // true  (same object, no new object)

String s7 = s5.concat("A");
System.out.println(s5 == s7);       // false (new object)

// --------------- Ex5 : Heap object vs String Pool ---------------
String a = "Java";
String b = a.concat("Script");      // new object in heap
String c = "JavaScript";            // pool literal
System.out.println(b == c);         // false (heap vs pool)
System.out.println(b.equals(c));    // true  (content same)
System.out.println(b.intern() == c);// true  (intern gives pool reference)

// --------------- Ex6 : concat(null) vs + null ---------------
String name = null;
String r1 = "Hi ".concat(name);     // NullPointerException
String r2 = "Hi " + name;           // Hi null  (no exception)

// --------------- Ex7 : concat accepts only String ---------------
String id = "ID-";
// id.concat(101);                  // Compile error (int not allowed)
String id1 = id.concat(String.valueOf(101));   // ID-101
String id2 = id + 101;                         // ID-101

// --------------- Ex8 : Real time example (email + URL) ---------------
String username = "anand";
String email = username.concat("@gmail.com");
System.out.println(username);       // anand (unchanged, reusable)
System.out.println(email);          // anand@gmail.com

String baseUrl = "https://myapp.com";
String usersApi = baseUrl.concat("/api/users");
String ordersApi = baseUrl.concat("/api/orders");
System.out.println(baseUrl);        // https://myapp.com (still safe to reuse)

// --------------- Ex9 : Mutable alternative (StringBuilder) ---------------
StringBuilder sb = new StringBuilder("Java");
sb.append(" Programming");          // SAME object is modified
System.out.println(sb);             // Java Programming

StringBuilder sb2 = sb;
sb2.append("!");
System.out.println(sb);             // Java Programming!  (sb also changed, same object)

// --------------- Ex10 : Loop performance (interview point) ---------------
// BAD : creates a new String object in every iteration
String bad = "";
for (int i = 0; i < 5; i++) {
    bad = bad.concat(String.valueOf(i));
}

// GOOD : only one mutable object
StringBuilder good = new StringBuilder();
for (int i = 0; i < 5; i++) {
    good.append(i);
}
System.out.println(bad);            // 01234
System.out.println(good);           // 01234`
                }
            ]
        },
        {
            id: 1,
            section: 'Java Collections Framework',
            title: "Java Collections Framework",
            note: [
                {
                    text1: `The <b>Java Collections Framework (JCF)</b> is a <b>set of interfaces, classes, and algorithms</b> used to <b>store, manipulate, and process groups of objects</b> efficiently.
          
          Java Collection Framework (JCF) is a set of classes and interfaces that provide ready-made data structures to store and manipulate groups of objects efficiently.

Java provides collection interfaces like List, Set, Map, and Queue, with ready-made classes such as ArrayList, HashSet, HashMap, and PriorityQueue, so you don’t have to write data-handling code from scratch.
The Collection Framework improves productivity by making code more reusable, maintainable and faster to develop.

          It provides ready-made data structures like List, Set, Queue, and Map.
          
        <b>Features of Java Collection Framework</b>
Provides ready-to-use data structures (e.g., ArrayList, HashSet, HashMap).9
Offers interfaces (Collection, List, Set, Map, Queue) to define standard behaviors.
Supports dynamic resizing, unlike arrays with a fixed size.
Includes algorithms (sorting, searching, iteration) via the Collections utility class.
Improves code reusability and performance by reducing boilerplate code.

<b>Collection Interface in Java</b>
The Collection interface is the root of the Java Collections Framework, defined in the java.util package. It represents a group of individual objects as a single unit and provides basic operations for working with them.

<b>Dynamic in Nature</b>: Collections can automatically grow or shrink in size, unlike arrays that have a fixed length.
<b>Stores Homogeneous and Heterogeneous Objects</b>: Can hold same-type or different-type elements based on implementation.
<b>Easy to Use</b>: Provides convenient methods such as add(), remove(), and clear() to manage elements effortlessly.
<b>Efficient Traversal</b>: Allows easy access and processing of elements using loops or iterators.

<b>Collection Interface Declaration</b>
<b>public interface Collection&lt;E&gt; extends Iterable&lt;E&gt;</b>
Here, E represents the type of elements stored in the collection.

Object Creation of Collection Interface
Collection &lt; String&gt; fruits = new ArrayList&lt;&gt;();

In Java, we cannot create an object of an interface directly. Instead, we create an object of the ArrayList class that implements the interface and assign it to the interface reference.`,
                    code1: `// ----------- Ex : 1 ---------
          // We cannot instantiate interfaces directly in Java.
// We create an object of a class that implements the interface and assign it to the interface reference.


import java.util.ArrayList;
import java.util.Collection;
import java.util.Iterator;


public class Demo {
    public static void main(String[] args) {

        Collection&lt; String&gt; fruits = new ArrayList&lt;&gt;();
        fruits.add("Apple");
        fruits.add("Banana");
        fruits.add("Mango");

        // Iterating using for-each
        for (String fruit : fruits) {
            System.out.println(fruit);
        }

        // Iterating using Iterator
        Iterator<String> it = fruits.iterator();
        while (it.hasNext()) {
            System.out.println(it.next());
        }

    }
}

//Output:
Apple
Banana
Mango
Apple
Banana
Mango

`
                }
            ]
        },
        {
            id: 1,
            title: "Sub-Interfaces of Collection Interface",
            note: [
                {
                    text1: `The Collection interface is the root of most Java collections. Its main sub-interfaces are: 
          
          <b>1. List</b>
List represents an ordered collection that allows duplicates.
Elements can be accessed by index.
<b>Implementing Classes</b>: ArrayList, LinkedList, Vector, Stack.
<b>Declaration</b>:
public interface List<E> extends Collection<E>

<b>2. Set</b>
Set represents an unordered collection with no duplicate elements.
<b>Implementing Classes</b>: HashSet, TreeSet, LinkedHashSet, EnumSet, CopyOnWriteArraySet.
<b>Declaration</b>:
public interface Set<E> extends Collection<E>

<b>3. SortedSet</b>
SortedSet extends Set and maintains elements in a sorted order.
Provides methods to handle range-based operations.
<b>Implementing Class</b>: TreeSet.
<b>Declaration</b>:
public interface SortedSet<E> extends Set<E>

<b>4. NavigableSet</b>
NavigableSet extends SortedSet and provides navigation methods like lower(), floor(), ceiling(), and higher().
<b>Implementing Class</b>: TreeSet.
<b>Declaration</b>:
public interface NavigableSet<E> extends SortedSet<E>

<b>5. Queue</b>
Queue represents a collection following FIFO (First-In-First-Out) order.
<b>Implementing Classes</b>: PriorityQueue, Deque, ArrayDeque, LinkedList
<b>Declaration</b>:
public interface Queue<E> extends Collection<E>

5. Deque
Deque extends Queue and allows elements to be added/removed from both ends.
<b>Implementing Classes</b>: ArrayDeque, LinkedList.
<b>Declaration</b>:
public interface Deque<E> extends Queue<E>

Collection
 ├── List
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;├── ArrayList
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;├── LinkedList
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;├── Vector
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;└── Stack
 ├── Set
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;├── HashSet
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;├── LinkedHashSet
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;├── TreeSet
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;├── EnumSet
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;└── CopyOnWriteArraySet
 │
 ├── SortedSet
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;└── TreeSet
 │
 ├── NavigableSet
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;└── TreeSet
 │
 ├── Queue
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;├── PriorityQueue
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;├── ArrayDeque
 │     &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;└── LinkedList
 │
 └── Deque
       &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;├── ArrayDeque
       &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;└── LinkedList


       <table border="1" cellpadding="8" cellspacing="0">
  <tr>
    <th>Sub-Interface</th>
    <th>Description</th>
    <th>Implementing Classes</th>
    <th>Declaration</th>
  </tr>
  
  <tr>
    <td>List</td>
    <td>Ordered collection, allows duplicates, access by index</td>
    <td>ArrayList, LinkedList, Vector, Stack</td>
    <td>public interface List&lt;E&gt; extends Collection&lt;E&gt;</td>
  </tr>
  
  <tr>
    <td>Set</td>
    <td>Unordered collection, no duplicates</td>
    <td>HashSet, TreeSet, LinkedHashSet, EnumSet, CopyOnWriteArraySet</td>
    <td>public interface Set&lt;E&gt; extends Collection&lt;E&gt;</td>
  </tr>
  
  <tr>
    <td>SortedSet</td>
    <td>Extends Set, maintains elements in sorted order, supports range operations</td>
    <td>TreeSet</td>
    <td>public interface SortedSet&lt;E&gt; extends Set&lt;E&gt;</td>
  </tr>
  
  <tr>
    <td>NavigableSet</td>
    <td>Extends SortedSet, provides navigation methods: lower(), floor(), ceiling(), higher()</td>
    <td>TreeSet</td>
    <td>public interface NavigableSet&lt;E&gt; extends SortedSet&lt;E&gt;</td>
  </tr>
  
  <tr>
    <td>Queue</td>
    <td>Collection following FIFO (First-In-First-Out)</td>
    <td>PriorityQueue, Deque, ArrayDeque, LinkedList</td>
    <td>public interface Queue&lt;E&gt; extends Collection&lt;E&gt;</td>
  </tr>
  
  <tr>
    <td>Deque</td>
    <td>Extends Queue, allows insertion/removal from both ends</td>
    <td>ArrayDeque, LinkedList</td>
    <td>public interface Deque&lt;E&gt; extends Queue&lt;E&gt;</td>
  </tr>
</table>

`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "List",
            note: [
                {
                    text1: `In Java, a List is a fundamental interface in the <b>java.util</b> package that represents an <b>ordered collection</b> of elements. Unlike a Set, a List allows <b>duplicate elements</b> and provides precise control over where each element is inserted. You can access elements by their integer index (position).

          <b>Core Characteristics</b>
    <b>Ordered</b>: Elements maintain the insertion order.
    <b>Index-based</b>: You can access, insert, or remove elements at a specific index.
    <b>Duplicates Allowed</b>: You can store the same object multiple times.
    <b>Dynamic Size</b>: Lists automatically resize themselves as you add or remove elements.
          
    <b>Common Implementations</b>
The most frequently used implementations of the <b>List</b> interface are <b>ArrayList</b> and <b>LinkedList</b>.

<b>List is an Interface</b>
<b>List</b> is not a class.
<b>public interface List&lt;E&gt; extends Collection&lt;E&gt; </b>
Since it's an interface, we cannot create an object directly.

❌ Invalid
List&lt;String&gt; list = new List&lt;&gt;();
✅ Valid
List&lt;String&gt; list = new ArrayList&lt;&gt;();


<b>Why Use List Instead of Array?</b>
<b>Array</b>
String[] names = new String[3];
<b>Problems</b>:
-> Fixed size
-> Cannot grow dynamically

<b>List</b>
List&lt;String&gt; names = new ArrayList&lt;&gt;();
<b>Advantages</b>:
-> Dynamic size
-> Many built-in methods
-> Easy insertion and deletion0

<b>Common Implementations of List</b>
ArrayList
LinkedList
Vector
Stack

<b>ArrayList</b>
List&lt;String&gt; list = new ArrayList&lt;&gt;();
Uses dynamic array internally
Fast retrieval
Slow insertion/deletion in the middle

<b>LinkedList</b>
List&lt;String&gt; list = new LinkedList&lt;&gt;();
Uses doubly linked list
Fast insertion/deletion
Slow random access

<b>Key Methods to Know</b>
    <b>add(E e)</b>: Appends an element to the end.
    <b>get(int index)</b>: Returns the element at the specified position.
    <b>remove(int index) / remove(Object o)</b>: Removes the element.
    <b>size()</b>: Returns the number of elements.
    <b>contains(Object o)</b>: Returns true if the list contains the element.
    <b>clear()</b>: Removes all elements from the list.

    <b>Important Considerations</b>
    <b>Generics</b>: Always use Generics (e.g., <b>List&lt;String&gt;</b>) to ensure type safety and avoid <b>ClassCastException</b> at runtime.

    <b>Thread Safety</b>: The standard implementations (<b>ArrayList, LinkedList</b>) are not thread-safe. If you need a list for concurrent environments, use <b>CopyOnWriteArrayList</b> or wrap your list using <b>Collections.synchronizedList()</b>.

<b>ArrayList is NOT Thread-Safe</b>

If multiple threads modify an <b>ArrayList</b> simultaneously, you may get:
-> Data inconsistency
-> Race conditions
-> ConcurrentModificationException

Example:
List&lt;String&gt; list = new ArrayList&lt;&gt;();

Thread t1 = new Thread(() -> list.add("A"));
Thread t2 = new Thread(() -> list.add("B"));

t1.start();
t2.start();
The result is unpredictable because <b>ArrayList</b> does not synchronize access.

<b>Option 1: Collections.synchronizedList()</b>
List&lt;String&gt; list =
        Collections.synchronizedList(new ArrayList<>());

Every operation is synchronized internally.

Example:
list.add("Java");
list.add("React");

Safe for multiple threads.

<b>Option 2: CopyOnWriteArrayList</b>
List&lt;String&gt; list = new CopyOnWriteArrayList&lt;&gt;();

Best when:
Reads are very frequent
Writes are rare

Example:
List&lt;String&gt; list = new CopyOnWriteArrayList&lt;&gt;();
list.add("Java");
for(String item : list) {
    System.out.println(item);
}
Internally, every write creates a new copy of the array.

<b>Advantages</b>
Thread-safe
No ConcurrentModificationException
Excellent for read-heavy applications

<b>Disadvantages</b>
Expensive writes
More memory usage

    <b>Performance</b>: Always choose the implementation based on your specific access pattern—if you are mostly reading, choose <b>ArrayList</b>; if you are constantly modifying the middle of the list, consider <b>LinkedList</b> or other specialized structures.
`,
                    code1: `// ---------- Ex : 1 ---------
           List&lt;String&gt; list = new ArrayList&lt;&gt;();
        list.add("Java");
        list.add("Spring");
        list.add("Java"); // duplicates allowed
        System.out.println(list);
        
        
        // ----------------- Ex : 2 ---------------
        class Employee {
    int id;
    String name;
    String position;

    Employee(int id, String name, String position){
        this.id = id;
        this.name = name;
        this.position = position;
    }
}


// Demo.java
        import java.util.ArrayList;
import java.util.List;

public class Demo {
    public static void main(String[] args) {

        List<Employee> emp = new ArrayList<>();
        emp.add(new Employee(1, "ram", "admin"));
        emp.add(new Employee(2, "vamshi", "suman"));
        System.out.println(emp);


        List<String> names = emp.stream()
                .map(e -> e.id +" - "+  e.name +" - " + e.position)
                .toList(); 

        System.out.println(names);
    }
}

//  Output:
 [Employee@6b95977, Employee@7e9e5f8a]
[1 - ram - admin, 2 - vamshi - suman]
        `
                }
            ]
        },
        {
            id: 1,
            title: "ArrayList",
            note: [
                {
                    text1: `In Java, <b>ArrayList</b> is a resizable-array implementation of the <b>List</b> interface. It's part of the <b>java.util</b> package. Unlike arrays, <b>ArrayList</b> can dynamically grow and shrink in size as elements are added or removed.
          
          <b>Dynamic Sizing</b>: <b>ArrayList</b> can dynamically increase or decrease its size as elements are added or removed. You don't need to specify the size of the <b>ArrayList</b> initially.
<b>Indexed Access</b>: Elements in an <b>ArrayList</b> can be accessed using an index, similar to arrays. The index starts from 0 for the first element and goes up to size-1 for the last element.
<b>Ordered Collection</b>: <b>ArrayList</b> maintains the order of elements in which they are inserted.
<b>Allows Duplicates</b>: <b>ArrayList</b> can contain duplicate elements.
<b>Not Synchronized</b>: Unlike <b>Vector, ArrayList</b> is not synchronized. If multiple threads access an <b>ArrayList</b> concurrently and at least one of the threads modifies the list structurally, it must be synchronized externally.
<b>Null Elements</b>: <b>ArrayList</b> allows storing <b>null</b> elements.

<a href="https://medium.com/@Bharat2044/what-is-arraylist-in-java-and-how-to-create-and-all-predefined-methods-and-different-ways-to-print-fa3cc9f86f8b" target="_blank">ArrayList</a>`,
                    code1: `//-------------- Ex : 1 ------------
          import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {

        ArrayList<String> list = new ArrayList<>();

        list.add("Apple");
        list.add("Banana");
        list.add("Mango");

        System.out.println(list);        // [Apple, Banana, Mango]

        System.out.println(list.get(1));  // Banana

        list.remove("Banana");

        System.out.println(list);        // [Apple, Mango]
    }
}
    
// Output:
// [Apple, Banana, Mango]
// Banana
// [Apple, Mango]
`
                }
            ]
        },
        {
            id: 1,
            title: "LinkedList",
            note: [
                {
                    text1: `<b>LinkedList</b> is a class in the Java Collections Framework that implements both the <b>List</b> and <b>Deque</b> interfaces.
          
          Instead of storing elements in a continuous memory block like <b>ArrayList</b>, it stores elements as <b>nodes</b>, where each node contains:
-> Data
-> Reference to the next node
-> Reference to the previous node (Doubly Linked List)

A Linked List is a linear data structure where elements (called nodes) are connected using references (links). Unlike arrays, nodes are not stored in contiguous memory locations.


<b>1. What Exactly Is a Linked List in Java?</b>
A Linked List is a dynamic, node-based data structure where elements (called nodes) are linked using pointers (references). Unlike arrays, which occupy a single continuous block of memory, a Linked List's nodes can be scattered anywhere in memory but are connected through references.

A Linked List node typically contains:
-> The data it stores
-> A reference (pointer/link) to the next node
-> (For doubly linked lists) A reference to the previous node

Think of Linked Lists as:
"Chains of connected compartments spread across a warehouse."
-> Each compartment knows where the next one is.
-> You can easily insert or remove any compartment without disturbing the entire chain.
-> But you can't jump directly to a compartment you must walk through the chain.

This simple analogy explains both the power and the limitations of Linked Lists.

<b>2. Internal Working of Linked Lists in Java</b>
Java's LinkedList class is built on a Doubly Linked List implementation. Internally, it maintains:
-> A head (first node)
-> A tail (last node)
-> Nodes connected through previous and next references
-> A size counter

Let's understand the major components of the internal architecture.

<b>2.1 Nodes Are Objects on the Heap</b>
Each node in a Linked List is a separate object with:
-> A value
-> A reference to the next node
-> A reference to the previous node

This creates flexibility, but it also means:
-> More memory per element
-> More allocation operations
-> More fragmentation compared to arrays

<b>2.2 No Contiguous Memory Requirement</b>
Unlike arrays:
-> Nodes can live anywhere in heap memory
-> They are connected through references
-> You don't need to predefine size

This allows effortless resizing but results in slower traversal because pointers break CPU caching patterns.

<b>2.3 Traversal Requires Reference Chaining</b>
To reach the i-th element:
-> Java must start from the head
-> Follow the next references
-> Continue until it reaches that node

This means that indexing is O(n), unlike arrays which are O(1).
However, inserting or removing a node once you have a reference is extremely efficient.

<b>How the ArrayList works</b>
The ArrayList class has a regular array inside it. When an element is added, it is placed into the array. If the array is not big enough, a new, larger array is created to replace the old one and the old one is removed.

<b>How the LinkedList works</b>
The LinkedList stores its elements in "containers." The list has a link to the first container and each container has a link to the next container in the list. To add an element to the list, the element is placed into a new container and that container is linked to one of the other containers in the list.


<b>3. Types of Linked Lists Used in Java</b>
Let's explore the most commonly used Linked List variants.

<b>3.1 Singly Linked List</b>
Each node has:
-> Data
-> Reference to next node

Best for:
-> Forward traversal
-> Stack-like operations
-> Basic dynamic collections

<b>3.2 Doubly Linked List (used internally in Java's LinkedList)</b>
Each node has:
-> Data
-> Reference to next node
-> Reference to previous node

Better for:
-> Frequent insertions
-> Bidirectional navigation
-> Deque and queue-like structures

<b>3.3 Circular Linked List</b>
Last node's reference points to the first node.
Used in:
-> Round-robin scheduling
-> Repeated cyclic processes (OS kernels, task switching)




<b> Advantages of Linked Lists in Java </b>
Linked Lists are not always the fastest, but they offer unique strengths you cannot ignore.

4.1 Dynamic Sizing
Unlike arrays:
-> No need to define a fixed size
-> Memory allocated only when needed
-> Ideal when data continuously changes

This prevents memory wastage and avoids resizing costs.

<b>4.2 Fast Insertions and Deletions</b>
Linked Lists excel in structural modifications:
-> Insert anywhere without shifting
-> Delete in O(1) once the node is found
-> Perfect for systems with continuous updates

Examples:
-> Task queues
-> Realtime update buffers
-> Implementing Undo/Redo operations



<b>LinkedList Methods :</b>
<b>addFirst()</b>	Adds an element to the beginning of the list	
<b>addLast()</b>	Add an element to the end of the list	
<b>removeFirst()</b>	Remove an element from the beginning of the list	
<b>removeLast()</b>	Remove an element from the end of the list	
<b>getFirst()</b>	Get the element at the beginning of the list	
<b>getLast()</b>	Get the element at the end of the list
`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "What is Queue?",
            note: [
                {
                    interview: `In an interview, explain Queue as a <b>Collection interface</b> that represents waiting-line-style data and usually follows <b>FIFO - First In, First Out</b>. The first element inserted is normally the first element removed. Real-time examples include support tickets, printer jobs, customer service lines, and breadth-first search. Use <code>offer()</code> to insert, <code>peek()</code> to inspect the head without removing it, and <code>poll()</code> to remove the head. Important: <code>PriorityQueue</code> is also a Queue implementation, but it orders elements by priority instead of strict FIFO insertion order.`,
                    definition: `<b>Queue</b> is a Java <b>Collection interface</b> that stores elements before processing them. A normal FIFO Queue inserts elements at the <b>tail</b> and removes them from the <b>head</b>. Queue does not guarantee a fixed implementation: <code>LinkedList</code> and <code>ArrayDeque</code> are common FIFO-style implementations, while <code>PriorityQueue</code> processes elements according to natural or custom priority.`,
                    text1: `<b>What is Queue?</b>
A <b>Queue</b> is used when elements must wait for processing in a particular order. In a normal FIFO Queue:

<b>1.</b> <b>enqueue</b> means adding an element to the end of the queue.
<b>2.</b> <b>dequeue</b> means removing an element from the beginning of the queue.
<b>3.</b> The first element added is generally the first element processed.

<b>Real-time examples:</b>
<b>1.</b> Customers waiting at a bank counter.
<b>2.</b> Support requests waiting for an agent.
<b>3.</b> Print jobs sent to a printer.
<b>4.</b> Tasks or messages waiting for execution.
<b>5.</b> Breadth-First Search visiting nodes level by level.

<b>Common Queue Methods</b>
<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr><th>Method</th><th>Purpose</th><th>Behavior on Failure</th></tr>
  </thead>
  <tbody>
    <tr><td><code>add(element)</code></td><td>Add an element to the tail</td><td>Throws an exception if insertion is rejected</td></tr>
    <tr><td><code>offer(element)</code></td><td>Add an element to the tail</td><td>Returns false instead of throwing for capacity-restricted queues</td></tr>
    <tr><td><code>remove()</code></td><td>Remove and return the head</td><td>Throws NoSuchElementException when empty</td></tr>
    <tr><td><code>poll()</code></td><td>Remove and return the head</td><td>Returns null when empty</td></tr>
    <tr><td><code>element()</code></td><td>Read the head</td><td>Throws NoSuchElementException when empty</td></tr>
    <tr><td><code>peek()</code></td><td>Read the head without removing it</td><td>Returns null when empty</td></tr>
  </tbody>
</table>

<p><b>Best practice:</b> For bounded or concurrent queues, prefer <code>offer()</code>, <code>poll()</code>, and <code>peek()</code> because they provide safe failure behavior. <code>add()</code>, <code>remove()</code>, and <code>element()</code> throw exceptions in failure situations.</p>

<b>FIFO Queue Example</b>
<pre><code>Queue&lt;String&gt; supportRequests = new LinkedList&lt;&gt;();
supportRequests.offer("Ticket-101");
supportRequests.offer("Ticket-102");
supportRequests.offer("Ticket-103");

System.out.println(supportRequests.peek()); // Ticket-101
System.out.println(supportRequests.poll()); // Ticket-101
System.out.println(supportRequests);        // [Ticket-102, Ticket-103]</code></pre>

<p><b>Interview distinction:</b> A Queue stores a collection of waiting elements, but a <code>PriorityQueue</code> does not strictly follow FIFO. It removes the element with the highest or lowest priority according to natural or custom ordering.</p>`,
                    code1: `// -------------------- Real-Time Example: Printer Jobs --------------------
import java.util.LinkedList;
import java.util.Queue;

class PrinterJob {
    private final int jobId;
    private final String documentName;

    PrinterJob(int jobId, String documentName) {
        this.jobId = jobId;
        this.documentName = documentName;
    }

    @Override
    public String toString() {
        return "Job-" + jobId + ": " + documentName;
    }
}

public class QueueExample {
    public static void main(String[] args) {
        Queue<PrinterJob> printerQueue = new LinkedList<>();

        // add() and offer() both insert at the end (tail).
        printerQueue.offer(new PrinterJob(101, "Salary-Report.pdf"));
        printerQueue.offer(new PrinterJob(102, "Invoice.pdf"));
        printerQueue.offer(new PrinterJob(103, "Project-Plan.pdf"));

        // peek() inspects the next job without removing it.
        System.out.println("Next job: " + printerQueue.peek());

        // poll() removes and returns the first job.
        while (!printerQueue.isEmpty()) {
            PrinterJob processedJob = printerQueue.poll();
            System.out.println("Printing " + processedJob);
        }

        // poll() safely returns null when the queue becomes empty.
        System.out.println("Next job after completion: " + printerQueue.peek());

        // -------------------- add(), remove(), and element() --------------------
        Queue<String> tickets = new LinkedList<>();
        tickets.add("Ticket-101");
        tickets.add("Ticket-102");

        System.out.println("Head: " + tickets.element()); // Ticket-101
        System.out.println("Removed: " + tickets.remove()); // Ticket-101
        System.out.println("Remaining: " + tickets); // [Ticket-102]

        // Example of PriorityQueue: priority, not strict FIFO
        Queue<Integer> priorityQueue =
                new java.util.PriorityQueue<>();
        priorityQueue.offer(30);
        priorityQueue.offer(10);
        priorityQueue.offer(20);

        System.out.println("Highest priority smallest first:");
        while (!priorityQueue.isEmpty()) {
            System.out.println(priorityQueue.poll());
        }
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "var",
            note: [
                {
                    text1: `var is a feature introduced in Java 10 that allows the compiler to automatically infer the type of a local variable from its initializer. It reduces code verbosity while maintaining strong type checking at compile time.
          
          var name = "Anand";      // String
var age = 30;            // int
var salary = 50000.50;   // double

Rules of var
✅ Valid
var num = 10;
var name = "Java";
var list = new LinkedList<String>();

❌ Invalid
var x;          // Error: no initial value

❌ Invalid
var a = null;   // Error: type cannot be inferred
`,
                    code1: `// --------------- Ex : 1 ---------------
          
          import java.util.LinkedList;

public class LinkedListExample {
    public static void main(String[] args) {

        LinkedList<String> fruits = new LinkedList<>();

        // Add elements
        fruits.add("Apple");
        fruits.add("Banana");
        fruits.add("Mango");

        System.out.println("Original List: " + fruits);

        // Add element at beginning
        fruits.addFirst("Orange");

        // Add element at end
        fruits.addLast("Grapes");

        System.out.println("After Adding: " + fruits);

        // Remove first element
        fruits.removeFirst();

        System.out.println("After Removing First: " + fruits);

        // Access element
        System.out.println("Second Element: " + fruits.get(1));
    }
}
    
// Output : 
// Original List: [Apple, Banana, Mango]
// After Adding: [Orange, Apple, Banana, Mango, Grapes]
// After Removing First: [Apple, Banana, Mango, Grapes]
// Second Element: Banana
`
                }
            ]
        },
        {
            id: 1,
            title: "What is Set?",
            note: [
                {
                    text1: `A <b>Set</b> is a collection that <b>does not allow duplicate elements.</b>
          Declaration
public interface Set&lt;E&gt; extends Collection&lt;E&gt;

In Java, a Set is a collection that cannot contain duplicate elements. It models the mathematical set abstraction and is defined by the <b>java.util.Set</b> interface.

Unlike a <b>List</b>, which is ordered and allows duplicates, a <b>Set</b> focuses on uniqueness and usually does not guarantee the order of its elements (unless specific implementations are used).

<b>Core Characteristics</b>
    <b>Uniqueness</b>: It ensures that no two elements are equal (based on <b>.equals()</b> and <b>.hashCode())</b>.
    <b>No Indexing</b>: Because most sets are unordered, you cannot access elements by an integer index (there is no get(int index) method).
    <b>Efficiency</b>: Set implementations are highly optimized for testing whether an item is already contained within the collection.

    Here are the common <b>Set</b> implementations in Java, broken down by their primary characteristics and use cases:

    <b>HashSet</b>
        <b>Ordering</b>: Unordered; it does not guarantee any specific sequence for elements.
        <b>Performance</b>: Offers constant-time O(1) performance for basic operations (add, remove, contains).
        <b>Best For</b>: General-purpose collections where you need fast lookups and don't care about the order of elements.

    <b>LinkedHashSet</b>
        <b>Ordering</b>: Maintains the insertion order of elements.
        <b>Performance</b>: Maintains O(1) performance, similar to <b>HashSet</b>.
        <b>Best For</b>: Scenarios where you need to ensure element uniqueness but also need to remember the order in which items were added.

    <b>TreeSet</b>
        <b>Ordering</b>: Keeps elements in their natural sorted order (or via a custom <b>Comparator</b>).
        <b>Performance</b>: Operates in logarithmic <b>O(log n)</b> time.
        <b>Best For</b>: Situations where you need the data to be kept in a specific sorted sequence, though it is slightly slower than the other two implementations.

        <b>Important Set Methods</b>
        <b>add(E e)</b>
        -> Adds an element to the Set.
        -> Returns <b>true</b> if the element was added successfully.
        -> Duplicate elements are ignored.
        
        <b>remove(Object o)</b>
        Removes the specified element from the Set.
        Returns <b>true</b> if the element existed and was removed.
        
        <b>contains(Object o)</b>
        Checks whether the specified element exists in the Set.
        Returns <b>true</b> if found; otherwise <b>false</b>.
        
        <b>size()</b>
        Returns the total number of elements present in the Set.
        
        <b>isEmpty()</b>
        Checks whether the Set contains any elements.
        Returns <b>true</b> if the Set is empty; otherwise <b>false</b>.
        
        <b>clear()</b>
        Removes all elements from the Set.
        The Set becomes empty after execution.
`,
                    code1: `// ---------------   HashSet ----------
          import java.util.*;

public class SetExample {
    public static void main(String[] args) {

        Set<String> set = new HashSet<>();

        set.add("Java");
        set.add("React");
        set.add("Java");

        System.out.println(set);
    }
}
    `
                }
            ]
        },
        {
            id: 1,
            title: "What is Map (Interface)",
            note: [
                {
                    text1: `In Java, a Map is a collection that stores data in key-value pairs. Unlike <b>List</b> or <b>Set</b>, which store individual elements, a <b>Map</b> is designed to map a unique key to a specific value.

It is defined by the <b>java.util.Map</b> interface. Think of it like a real-world dictionary: the word is the key, and the definition is the value.

public interface Map<K, V>
K → Key type
V → Value type

<b>Core Characteristics</b>
    <b>Key-Value Pairs</b>: Every entry consists of a key and its associated value.
    <b>Unique Keys</b>: Each key must be unique; a Map cannot contain duplicate keys. However, values can be duplicated.
    <b>Efficient Lookup</b>: Maps are designed for high-performance retrieval of values based on their keys.
    <b>HashMap</b> and <b>LinkedHashMap</b> allow one null key, and <b>TreeMap</b> does NOT allow null keys (if natural ordering is used).

    Not a Collection: While it is part of the "Collections Framework," a Map does not technically implement the Collection interface because it handles pairs rather than individual elements.

    <b>HashMap</b>
    A HashMap stores data in <b>key-value pairs</b> and provides <b>fast access (O(1) average time)</b>.
    <b>Ordering</b>: Unordered; it does not guarantee any specific sequence for its entries. Does not maintain any order (no insertion or sorting order)
    <b>Performance</b>: Offers constant-time O(1) performance for basic operations like <b>put</b> and <b>get</b>.
    <b>Best For</b>: General-purpose data storage where speed is the priority and the order of elements does not matter.

    Map&lt;Integer, String&gt; map = new HashMap&lt;&gt;();

    <b>LinkedHashMap</b>
    <b>Ordering</b>: Maintains the insertion order of keys. This means that when you iterate over the map, the keys will be returned in the same order they were added.
    <b>Performance</b>: Maintains O(1) performance, similar to <b>HashMap</b>.
    <b>Best For</b>: Scenarios where you need to preserve the order in which entries were added, such as implementing an LRU (Least Recently Used) cache or maintaining a logical sequence of items.

    When using LinkedHashMap in a multi-threaded environment where multiple threads can access and modify the map at the same time, it’s important to synchronize access to it. This can be done by either using external synchronization or by using the synchronizedMap method provided by the Collections class.

    Map&lt;Integer, String&gt; map = new LinkedHashMap&lt;&gt;();


    <b>TreeMap</b>
    <b>Ordering</b>: Keeps entries in their natural sorted order (by key) or via a custom <b>Comparator</b> provided at creation.
    <b>Performance</b>: Operates in logarithmic O(log n) time.
    <b>Best For</b>: Situations where you need to perform range queries or retrieve keys in a specific sorted sequence (e.g., sorting keys alphabetically or numerically).

    Map&lt;Integer, String&gt; map = new TreeMap&lt;&gt;();


    <b>Can Map contain duplicate keys?</b>
❌ No
If you insert same key again:
map.put(1, "Java");
map.put(1, "Spring");

Final value:
<b>{ 1=Spring }</b>
Old value is replaced.

--------------------------------
<b>Common Interview Questions</b>
What is hashing?
What is hashCode()?
What is a bucket?
What is collision?
How does HashMap handle collisions?
Why is HashMap not thread-safe?
Difference between HashMap and Hashtable?
Difference between HashMap and ConcurrentHashMap?
`,
                    code1: `//  --------------- Ex : 1 --------------
          import java.util.*;

          public class MapExample {
              public static void main(String[] args) {

                  Map<Integer, String> map = new HashMap<>();

                  map.put(1, "Java");
                  map.put(2, "React");
                  map.put(3, "Spring");

                  System.out.println(map);
              }
          }


          // ------------------ Employee ----------------
          class Employee {
              int id;
              String name;
              String position;

              Employee(int id, String name, String position){
                  this.id = id;
                  this.name = name;
                  this.position = position;
              }

              @Override
              public String toString() {
                  return id + " " + name + " " + position;
              }
          }


          // ------ EmployeeMapDemo -------
import java.util.*;

public class EmployeeMapDemo {
    public static void main(String[] args) {

        Map<Integer, Employee> empMap = new HashMap<>();

        empMap.put(101, new Employee(101, "Anand", "Developer"));
        empMap.put(102, new Employee(102, "John", "Tester"));
        empMap.put(103, new Employee(103, "Priya", "Manager"));

        // Fetch single employee
        System.out.println(empMap.get(101));

        // Iterate all employees
        for (Map.Entry<Integer, Employee> entry : empMap.entrySet()) {
            System.out.println(entry.getKey() + " -> " + entry.getValue());
        }
    }
}
    `
                }
            ]
        },
        {
            id: 1,
            title: "Set to Map Conversion",
            note: [
                {
                    text1: ``,
                    code1: `// --------------- Ex : 1 List&lt;Employee&gt; → Map&lt;Integer, String&gt; --------------
          
          import java.util.*;
import java.util.stream.Collectors;

class Employee {
    int id;
    String name;

    Employee(int id, String name) {
        this.id = id;
        this.name = name;
    }

    public Integer getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    @Override
    public String toString() {
        return id + " " + name;
    }
}


    class Main {
        public static void main(String[] args) {
            List<Employee> emp = new ArrayList<>();
            
            emp.add(new Employee(1,"ram"));
            emp.add(new Employee(2,"Suman"));
            
            System.out.println("Set" + emp);
            
            Map<Integer, String> empMap = emp.stream()
                .collect(Collectors.toMap(
                        Employee::getId,
                        Employee::getName
                    ));
                    
            System.out.println("Map" +empMap);
        }
    }
        
    Output:
Set[1 ram, 2 Suman]
Map{1=ram, 2=Suman}


// --------------- Ex : 2 List&lt;Employee&gt; → Map&lt;Integer, Employee&gt; --------------
class Employee {
    int id;
    String name;
    String position;

    Employee(int id, String name, String position){
        this.id = id;
        this.name = name;
        this.position = position;
    }

    public String getName() {
        return name;
    }

    public Integer getId() {
        return id;
    }

    @Override
    public String toString() {
        return id + " " + name + " " + position;
    }
}
    
public class EmployeeMapDemo {
    public static void main(String[] args) {

        List<Employee> empList = new ArrayList<>();

        empList.add(new Employee(101, "Anand", "Developer"));
        empList.add(new Employee(102, "John", "Tester"));
        empList.add(new Employee(103, "Priya", "Manager"));

        Map<Integer, Employee> empMap =  empList.stream()
                .collect(Collectors.toMap(Employee::getId, emp -> emp));
              // Since emp -> emp simply returns the same object,
        System.out.println(empMap);

    }
}
    Output:
{101=101 Anand Developer, 102=102 John Tester, 103=103 Priya Manager}
`
                }
            ]
        },
        {
            id: 1,
            title: "List vs Set vs Map",
            note: [
                {
                    interview: `
<b>Q1: What is the main difference between List, Set, and Map?</b>
<br/>• List stores an ordered sequence of elements.
<br/>• Set stores unique elements.
<br/>• Map stores unique keys and their associated values.

<br/><b>Q2: Does Set maintain insertion order?</b>
<br/>No, it depends on the implementation. HashSet does not guarantee order, LinkedHashSet maintains insertion order, and TreeSet maintains sorted order.

<br/><b>Q3: Can a Map contain duplicate keys or values?</b>
<br/>No duplicate keys are allowed, but duplicate values are allowed. Inserting the same key replaces its existing value.

<br/><b>Q4: Why is ArrayList faster for get() than LinkedList?</b>
<br/>ArrayList provides index-based random access in O(1). LinkedList must traverse nodes and is usually O(n) for get(index).

<br/><b>Q5: When should I use ArrayList, HashSet, or HashMap?</b>
<br/>• ArrayList: Ordered records and frequent index access.
<br/>• HashSet: Unique values and membership checks.
<br/>• HashMap: Fast lookup by a unique key.

<br/><b>Q6: What is the difference between fail-fast and fail-safe iterators?</b>
<br/>Fail-fast iterators throw ConcurrentModificationException when the collection is modified directly during iteration. Concurrent collections provide fail-safe behavior and weakly consistent iteration.`,
                    definition: `
<b>Collection Framework Overview</b>
<br/>Java Collection interfaces group objects for storage, iteration, searching, sorting, and processing.

<br/><b>List:</b> An ordered Collection that allows duplicate elements and positional access.
<br/><b>Set:</b> A Collection that does not allow duplicate elements; uniqueness depends on equals() and hashCode().
<br/><b>Map:</b> An independent key-value structure. It is not a Collection subtype, even though it is part of the Java Collections Framework.

<br/><b>Common rules:</b>
<br/>1. List and Set are child interfaces of Collection.
<br/>2. Map is a separate interface.
<br/>3. Hash-based implementations use hashing for fast lookup.
<br/>4. Sorted implementations use Comparable or Comparator.`,
                    text1: `
<b>Java Collections: List vs Set vs Map</b>

<b>1. List</b>
• Maintains insertion order in ArrayList and LinkedList.
• Allows duplicate elements.
• Supports positional access using get(index) and set(index, value).
• Common implementations: ArrayList, LinkedList, Vector.
• ArrayList: backed by a dynamic array; fast random access and iteration.
• LinkedList: doubly linked nodes; fast insertion/removal near the head or tail.
• Time complexity: add/get(O(1) for ArrayList), add(index)/remove(index)(O(n)).

<b>Real-time example:</b> Store the order history of an e-commerce customer. The same product may appear more than once and the order of items is important.

<b>2. Set</b>
• Stores unique elements.
• A duplicate is not added again.
• HashSet: no insertion-order guarantee, average O(1) operations.
• LinkedHashSet: maintains insertion order, slightly more memory.
• TreeSet: sorted order, O(log n) operations, does not allow null.
• Custom objects require correct equals() and hashCode() implementations for HashSet.

<b>Real-time example:</b> Store unique logged-in user IDs or unique product categories.

<b>3. Map</b>
• Stores key-value pairs.
• Keys must be unique; values may be duplicate.
• Adding an existing key replaces or merges its value depending on the put method used.
• HashMap: no key-order guarantee, average O(1) operations.
• LinkedHashMap: maintains key insertion/access order.
• Hashtable: legacy, synchronized, does not allow null keys or values.
• TreeMap: sorted by natural key order or Comparator, O(log n) operations.

<b>Real-time example:</b> Map employee ID to Employee details, product SKU to price, or HTTP status code to a message.`,
                    code1: `// --------------- Complete List, Set and Map example ---------------
import java.util.*;

class CollectionsDemo {
    public static void main(String[] args) {

        // List: duplicates allowed and index access is available
        List&lt;String&gt; orderItems = new ArrayList&lt;&gt;();
        orderItems.add("Laptop");
        orderItems.add("Mouse");
        orderItems.add("Laptop"); // duplicate allowed

        System.out.println("List: " + orderItems);
        System.out.println("Second item: " + orderItems.get(1));

        // Set: duplicates are removed
        Set&lt;String&gt; categories = new HashSet&lt;&gt;();
        categories.add("Electronics");
        categories.add("Accessories");
        categories.add("Electronics"); // duplicate ignored

        System.out.println("Set: " + categories);

        // Map: unique keys with associated values
        Map&lt;Integer, String&gt; employeeById = new HashMap&lt;&gt;();
        employeeById.put(101, "Anand");
        employeeById.put(102, "John");
        employeeById.put(101, "Priya"); // replaces Anand

        System.out.println("Map: " + employeeById);
        System.out.println("Employee 102: " + employeeById.get(102));

        // Iterate over a Map
        for (Map.Entry&lt;Integer, String&gt; entry : employeeById.entrySet()) {
            System.out.println(entry.getKey() + " = " + entry.getValue());
        }
    }
}

// Output (HashSet order is not guaranteed):
// List: [Laptop, Mouse, Laptop]
// Second item: Mouse
// Set: [Accessories, Electronics]
// Map: {101=Priya, 102=John}
// Employee 102: John`
                },
                {
                    text1: `
<b>Quick Comparison</b>

<table style="width:100%; border-collapse:collapse;">
<tr>
<th style="border:1px solid #cbd5e1; padding:8px;">Feature</th>
<th style="border:1px solid #cbd5e1; padding:8px;">List</th>
<th style="border:1px solid #cbd5e1; padding:8px;">Set</th>
<th style="border:1px solid #cbd5e1; padding:8px;">Map</th>
</tr>
<tr>
<td style="border:1px solid #cbd5e1; padding:8px;">Stores</td>
<td style="border:1px solid #cbd5e1; padding:8px;">Elements</td>
<td style="border:1px solid #cbd5e1; padding:8px;">Unique elements</td>
<td style="border:1px solid #cbd5e1; padding:8px;">Key-value pairs</td>
</tr>
<tr>
<td style="border:1px solid #cbd5e1; padding:8px;">Duplicates</td>
<td style="border:1px solid #cbd5e1; padding:8px;">Allowed</td>
<td style="border:1px solid #cbd5e1; padding:8px;">Not allowed</td>
<td style="border:1px solid #cbd5e1; padding:8px;">Keys not allowed; values allowed</td>
</tr>
<tr>
<td style="border:1px solid #cbd5e1; padding:8px;">Access</td>
<td style="border:1px solid #cbd5e1; padding:8px;">By index</td>
<td style="border:1px solid #cbd5e1; padding:8px;">By element/iterator</td>
<td style="border:1px solid #cbd5e1; padding:8px;">By key</td>
</tr>
<tr>
<td style="border:1px solid #cbd5e1; padding:8px;">Order</td>
<td style="border:1px solid #cbd5e1; padding:8px;">Insertion/index order</td>
<td style="border:1px solid #cbd5e1; padding:8px;">Implementation dependent</td>
<td style="border:1px solid #cbd5e1; padding:8px;">Implementation dependent</td>
</tr>
<tr>
<td style="border:1px solid #cbd5e1; padding:8px;">Examples</td>
<td style="border:1px solid #cbd5e1; padding:8px;">ArrayList, LinkedList</td>
<td style="border:1px solid #cbd5e1; padding:8px;">HashSet, LinkedHashSet, TreeSet</td>
<td style="border:1px solid #cbd5e1; padding:8px;">HashMap, LinkedHashMap, TreeMap</td>
</tr>
</table>`
                },
                {
                    text1: `
<b>Implementation Selection Guide</b>

<b>Choose ArrayList when:</b>
• You need fast random access.
• Items are mainly read or appended.
• Index position is required.

<b>Choose LinkedList when:</b>
• Insertions/removals happen frequently at both ends.
• Iteration and sequential access are more important than random access.
• You need Queue or Deque operations.

<b>Choose HashSet when:</b>
• Duplicates must be eliminated.
• Fast contains/add/remove operations are required.
• No order is needed.

<b>Choose LinkedHashSet when:</b>
• Uniqueness and insertion order are both required.

<b>Choose TreeSet when:</b>
• Elements must remain sorted.

<b>Choose HashMap when:</b>
• Fast key-based lookup is required.
• Key order is not required.

<b>Choose LinkedHashMap when:</b>
• Key insertion order or access order is required.

<b>Choose TreeMap when:</b>
• Keys must remain sorted.

<b>Interview Tip:</b> Always explain the trade-off. For example, "I use ArrayList because it gives O(1) indexed access and my application mainly searches and appends records."`
                }
            ]
        },
        {
            id: 1,
            title: "Comparable and Comparator",
            note: [
                {
                    interview: `<b>Interview answer:</b> <code>Comparable</code> and <code>Comparator</code> are Java interfaces used to define object ordering; they are not separate Stream API operations. <code>Comparable</code> provides an object's natural/default ordering through <code>compareTo()</code>, while <code>Comparator</code> provides external or alternative ordering through <code>compare()</code>. A Stream's <code>sorted()</code> method uses either natural ordering from Comparable or a Comparator supplied as an argument.`,
                    definition: `<b>Comparable</b> defines the <b>natural ordering</b> of objects in the class that implements it. <b>Comparator</b> defines <b>custom or alternative ordering</b> separately from the data class. Both return a negative value when the first object precedes the second, zero when both have equal ordering, and a positive value when the first object follows the second.`,
                    text1: `<b>Important Category</b>
<code>Comparable</code> and <code>Comparator</code> are <b>not part of the Java Stream API</b>. They are Java sorting interfaces used by collection sorting methods and stream sorting.

<b>Concept and package relationship:</b>
<b>1.</b> <code>Comparable</code> belongs to <code>java.lang</code>.
<b>2.</b> <code>Comparator</code> belongs to <code>java.util</code>.
<b>3.</b> <code>Collections.sort()</code> belongs to the Java Collections Framework.
<b>4.</b> <code>List.sort()</code> belongs to the Java Collections List API.
<b>5.</b> <code>Stream.sorted()</code> belongs to the Java Stream API.
<b>6.</b> Lambda expressions and method references make Comparator definitions readable.

<b>1. Comparable - Natural Sorting</b>
<code>Comparable&lt;T&gt;</code> defines an object's natural/default sorting order.

<b>Key characteristics:</b>
<b>1.</b> Comparable uses <code>compareTo()</code>.
<b>2.</b> The class itself implements Comparable.
<b>3.</b> Sorting logic is part of the model class.
<b>4.</b> It is suitable when the class has one obvious natural order.
<b>5.</b> Strings, numbers, Dates, and many JDK classes implement Comparable.

<pre><code>class Employee implements Comparable&lt;Employee&gt; {
    int age;

    Employee(int age) {
        this.age = age;
    }

    @Override
    public int compareTo(Employee other) {
        return Integer.compare(this.age, other.age);
    }
}</code></pre>

Use natural sorting:
<pre><code>List&lt;Employee&gt; employees = new ArrayList&lt;&gt;();
employees.add(new Employee(35));
employees.add(new Employee(22));

Collections.sort(employees); // Uses compareTo()</code></pre>

The result is sorted by employee age because age is the natural ordering defined inside Employee.

<b>2. Comparator - Custom Sorting</b>
<code>Comparator&lt;T&gt;</code> defines external or alternative sorting rules.

<b>Key characteristics:</b>
<b>1.</b> Comparator uses <code>compare()</code>.
<b>2.</b> Sorting logic is outside the class.
<b>3.</b> It supports many sorting options for the same class.
<b>4.</b> It supports lambdas and method references.
<b>5.</b> It can sort by one field or compose multiple fields.

<pre><code>Comparator&lt;Employee&gt; byAge =
        (first, second) -> Integer.compare(first.age, second.age);</code></pre>

Use custom sorting:
<pre><code>List&lt;Employee&gt; employees = new ArrayList&lt;&gt;();
employees.sort(byAge);</code></pre>

Modern readable Comparator usage:
<pre><code>Comparator&lt;Employee&gt; byNameThenAge =
        Comparator.comparing(Employee::getName)
                  .thenComparingInt(Employee::getAge);</code></pre>

<b>3. Comparable and Comparator with Stream API</b>
The Stream API does not decide natural or custom ordering. The <code>sorted()</code> operation asks Comparable or Comparator for the ordering rule.

<b>Using Comparable natural sorting:</b>
<pre><code>employees.stream()
         .sorted()
         .forEach(System.out::println);</code></pre>

This works only when Employee implements <code>Comparable&lt;Employee&gt;</code>.

<b>Using Comparator custom sorting:</b>
<pre><code>employees.stream()
         .sorted(Comparator.comparing(Employee::getAge))
         .forEach(System.out::println);</code></pre>

<b>Descending custom sorting:</b>
<pre><code>employees.stream()
         .sorted(Comparator.comparingInt(Employee::getAge).reversed())
         .forEach(System.out::println);</code></pre>

<b>4. Difference Between Comparable and Comparator</b>
<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr><th>Feature</th><th>Comparable</th><th>Comparator</th></tr>
  </thead>
  <tbody>
    <tr><td>Package</td><td><code>java.lang</code></td><td><code>java.util</code></td></tr>
    <tr><td>Method</td><td><code>compareTo()</code></td><td><code>compare()</code></td></tr>
    <tr><td>Sorting type</td><td>Natural/default sorting</td><td>Custom or alternative sorting</td></tr>
    <tr><td>Implementation location</td><td>Inside the class</td><td>Outside or in a separate sorting class</td></tr>
    <tr><td>Class method changed</td><td>Yes, class implements interface</td><td>No change is required in the model class</td></tr>
    <tr><td>Multiple sorting options</td><td>Only one natural implementation</td><td>Many comparator instances</td></tr>
    <tr><td>Lambda support</td><td>No direct lambda syntax</td><td>Comparator is a functional interface</td></tr>
    <tr><td>Stream usage</td><td><code>sorted()</code> without an argument</td><td><code>sorted(comparator)</code></td></tr>
  </tbody>
</table>

<b>5. compareTo() and compare() Rules</b>
<b>Return negative:</b> the first object should come before the second.
<b>Return zero:</b> both objects have the same ordering position.
<b>Return positive:</b> the first object should come after the second.

Do not subtract integer or decimal values inside a custom compare implementation.

<pre><code>// Avoid overflow:
return first.getAge() - second.getAge();

// Preferred:
return Integer.compare(first.getAge(), second.getAge());
return Double.compare(first.getSalary(), second.getSalary());</code></pre>

<b>Why Integer.compare() is safer</b>
Subtraction can overflow for very large values. <code>Integer.compare()</code> and <code>Double.compare()</code> express the ordering directly and avoid this overflow issue.

<b>6. Common Interview Questions</b>
<b>Question:</b> Can an Employee class use both Comparable and Comparator?

<b>Answer:</b> Yes. Comparable can define the natural order, such as employee ID. Comparators can define custom orders, such as salary, name, or department.

<b>Question:</b> Where does Comparable belong?

<b>Answer:</b> Comparable is a core Java interface from <code>java.lang</code>. Comparator is a Java Collections Framework interface from <code>java.util</code>. Stream API operations such as <code>sorted()</code> consume their ordering rules.

<b>Question:</b> Does sorted() perform sorting itself?

<b>Answer:</b> <code>sorted()</code> is a Stream intermediate operation that creates a sorted stream. Comparable or Comparator supplies the ordering logic.

<b>Remember:</b>
<b>1.</b> <b>Comparable</b> means "how one object compares itself with another."
<b>2.</b> <b>Comparator</b> means "how an external rule compares two objects."
<b>3.</b> <b>Stream.sorted()</b> means "sort stream elements using natural or custom ordering."`,
                    code1: `import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

// -------------------- Comparable: Natural Ordering --------------------
class Employee implements Comparable<Employee> {
    private final int id;
    private final String name;
    private final int age;
    private final double salary;

    Employee(int id, String name, int age, double salary) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.salary = salary;
    }

    int getId() {
        return id;
    }

    String getName() {
        return name;
    }

    int getAge() {
        return age;
    }

    double getSalary() {
        return salary;
    }

    @Override
    public int compareTo(Employee other) {
        // Natural ordering: employee ID.
        return Integer.compare(this.id, other.id);
    }

    @Override
    public String toString() {
        return id + " " + name + " age=" + age
                + " salary=" + salary;
    }
}

public class ComparableComparatorExample {
    public static void main(String[] args) {
        List<Employee> employees = new ArrayList<>();
        employees.add(new Employee(103, "Hari", 28, 75000));
        employees.add(new Employee(101, "Ram", 32, 45000));
        employees.add(new Employee(102, "Shyam", 26, 60000));

        // -------------------- Collections Natural Sorting --------------------
        Collections.sort(employees);
        System.out.println("Natural ID order:");
        employees.forEach(System.out::println);

        // -------------------- Comparator: Custom Name Sorting --------------------
        Comparator<Employee> byName =
                Comparator.comparing(Employee::getName);
        employees.sort(byName);
        System.out.println("Name order:");
        employees.forEach(System.out::println);

        // -------------------- Comparator: Salary Descending --------------------
        Comparator<Employee> bySalaryDescending =
                Comparator.comparingDouble(Employee::getSalary)
                          .reversed();
        employees.sort(bySalaryDescending);
        System.out.println("Salary descending:");
        employees.forEach(System.out::println);

        // -------------------- Comparator: Age then Name --------------------
        Comparator<Employee> byAgeThenName =
                Comparator.comparingInt(Employee::getAge)
                          .thenComparing(Employee::getName);
        employees.sort(byAgeThenName);
        System.out.println("Age then name:");
        employees.forEach(System.out::println);

        // -------------------- Stream: Comparable Natural Sorting --------------------
        System.out.println("Stream natural order:");
        employees.stream()
                 .sorted()
                 .forEach(System.out::println);

        // -------------------- Stream: Comparator Custom Sorting --------------------
        System.out.println("Stream age ascending:");
        employees.stream()
                 .sorted(Comparator.comparingInt(Employee::getAge))
                 .forEach(System.out::println);

        System.out.println("Stream salary descending:");
        employees.stream()
                 .sorted(Comparator.comparingDouble(Employee::getSalary)
                                   .reversed())
                 .forEach(System.out::println);
    }
}`
                }
            ]
        },
        {
            id: 1,
            section: "Data Structures and Algorithms",
            title: "Pagination",
            note: [
                {
                    text1: ``,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "What are the differences between List and Set?",
            note: [
                {
                    text1: `List and Set both are interfaces. They both extends Collection interface. 
 
1) List is an ordered collection it maintains the insertion order, which means upon displaying the list content it will 
display the elements in the same order in which they got inserted into the list. 
Set is an unordered collection, it doesn’t maintain any order. There are few implementations of Set which 
maintains the order such as LinkedHashSet (It maintains the elements in insertion order). 
2) List allows duplicates while Set doesn’t allow duplicate elements. All the elements of a Set should be unique if 
you try to insert the duplicate element in Set it would replace the existing value. 
 
3) List implementations: ArrayList, LinkedList etc. 
Set implementations: HashSet, LinkedHashSet, TreeSet etc. 
 
4) List allows any number of null values. Set can have only a single null value at most. 
 
5) ListIterator can be used to traverse a List in both the directions (forward and backward) However it cannot be 
used to traverse a Set. We can use Iterator (It works with List too) to traverse a Set. 
 
6) List interface has one legacy class called Vector whereas Set interface does not have any legacy class.`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: "Stream API",
            title: "Stream API",
            note: [
                {
                    text1: `It allows you to filter, transform, and process data easily using pipelines.

In simple words:
Stream API is used to process collections (List, Set, etc.) using functional programming concepts.

1️⃣ Key Features of Stream API
Processes collections of objects
Supports functional programming
Uses lambda expressions
Enables parallel processing
Improves readability and performance

2️⃣ Stream API Flow
Collection → Stream → Intermediate Operations → Terminal Operation → Result
Example flow:
List → stream() → filter() → map() → collect()

3️⃣ Types of Operations
<b>1. Intermediate Operations</b>
Return a Stream
Used for data transformation
Lazy execution (runs only when terminal operation is called)

Examples:
filter()
map()
sorted()
distinct()
limit()

<b>2. Terminal Operations</b>
Produce final result
Close the stream

Examples:
collect()
forEach()
count()
reduce()
findFirst()


<b>Interview Definition</b>
Stream API is a feature introduced in Java 8 that allows processing collections of objects using functional-style operations like filter, map, and reduce to perform data transformations and aggregations efficiently.


<h3>Stream vs Collection</h3>
<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr>
      <th>Feature</th>
      <th>Collection</th>
      <th>Stream</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Storage</td>
      <td>Stores data</td>
      <td>Does not store data</td>
    </tr>
    <tr>
      <td>Processing</td>
      <td>Direct</td>
      <td>Pipeline operations</td>
    </tr>
    <tr>
      <td>Iteration</td>
      <td>External</td>
      <td>Internal</td>
    </tr>
    <tr>
      <td>Reusability</td>
      <td>Yes</td>
      <td>No (once used)</td>
    </tr>
  </tbody>
</table>


<h3>Common Stream Methods</h3>
<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr>
      <th>Method</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>filter()</td>
      <td>Filters elements</td>
    </tr>
    <tr>
      <td>map()</td>
      <td>Transforms elements</td>
    </tr>
    <tr>
      <td>sorted()</td>
      <td>Sorts elements</td>
    </tr>
    <tr>
      <td>distinct()</td>
      <td>Removes duplicates</td>
    </tr>
    <tr>
      <td>limit()</td>
      <td>Limits number of elements</td>
    </tr>
    <tr>
      <td>collect()</td>
      <td>Converts stream to collection</td>
    </tr>
    <tr>
      <td>count()</td>
      <td>Counts elements</td>
    </tr>
  </tbody>
</table>`,
                    code1: `//--------- 1: Filter Even Numbers -----------
          import java.util.*;
import java.util.stream.*;

public class Example {
    public static void main(String[] args) {

        List<Integer> numbers = Arrays.asList(1,2,3,4,5,6);

        numbers.stream()
               .filter(n -> n % 2 == 0)
               .forEach(System.out::println);
    }
}
    
// Output
2
4
6


//-------------- 2: Map Operation (Transform Data) ------------
import java.util.*;

public class Example {
    public static void main(String[] args) {

        List<String> names = Arrays.asList("ram","shyam","hari");

        names.stream()
             .map(name -> name.toUpperCase())
             .forEach(System.out::println);
    }
}
// Output:
RAM
SHYAM
HARI



// ------------ 3: Collect Result ------------
import java.util.*;
import java.util.stream.Collectors;

public class Example {
    public static void main(String[] args) {

        List<Integer> numbers = Arrays.asList(1,2,3,4,5);

        List<Integer> result = numbers.stream()
                                      .filter(n -> n > 2)
                                      .collect(Collectors.toList());

        System.out.println(result);
    }
}
// Output:
[3, 4, 5]

// --------- ✅ Real-time Example (Employee Filtering) ---------

import java.util.*;
import java.util.stream.*;

class Employee {
    private int id;
    private String name;
    private double salary;

    // Constructor
    public Employee(int id, String name, double salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    // Getter methods
    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public double getSalary() {
        return salary;
    }
}

public class StreamExample {

    public static void main(String[] args) {

        List<Employee> employees = Arrays.asList(
            new Employee(1, "Ram", 45000),
            new Employee(2, "Shyam", 60000),
            new Employee(3, "Hari", 75000),
            new Employee(4, "Krishna", 30000)
        );

        employees.stream()
                 .filter(emp -> emp.getSalary() > 50000)
                 .map(emp -> emp.getName())
                 .forEach(System.out::println);
    }
}
    // Output
Shyam
Hari

//          This will:
// Filter employees with salary > 50000
// Get their names
// Print them


`
                }
            ]
        },
        {
            id: 1,
            title: "Stream Methods and Their Return Types",
            note: [
                {
                    interview: `A Stream pipeline has intermediate operations, which return another Stream, and a terminal operation, which produces a result or performs an action. For example, an order report can filter paid orders, sort them, and print each one with forEach(). Operations such as max(), min(), findFirst(), and findAny() return Optional because a stream might contain no matching element.`,
                    definition: `<b>Stream return types determine what can be done next:</b> operations returning <code>Stream&lt;T&gt;</code> can be chained with more stream operations; terminal operations return a final value, an <code>Optional&lt;T&gt;</code>, a count, or no value (<code>void</code>). <code>ifPresent()</code> is an Optional method, not a Stream method.`,
                    text1: `<h3>Stream Methods and Their Return Types</h3>
The return type tells you whether a method keeps the pipeline going or finishes it.

<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr>
      <th>Method</th>
      <th>Return Type</th>
      <th>Operation Type</th>
      <th>What to Use Next</th>
      <th>Typical Use</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><code>sorted()</code></td><td><code>Stream&lt;T&gt;</code></td><td>Intermediate</td><td>Another stream operation, such as <code>forEach()</code></td><td>Order results by natural order or a Comparator</td></tr>
    <tr><td><code>filter(predicate)</code></td><td><code>Stream&lt;T&gt;</code></td><td>Intermediate</td><td>Another stream operation, such as <code>map()</code></td><td>Keep only elements that match a condition</td></tr>
    <tr><td><code>map(function)</code></td><td><code>Stream&lt;R&gt;</code></td><td>Intermediate</td><td>Another stream operation or a terminal operation</td><td>Transform each element into another value or type</td></tr>
    <tr><td><code>max(comparator)</code></td><td><code>Optional&lt;T&gt;</code></td><td>Terminal</td><td><code>ifPresent()</code>, <code>orElse()</code>, or another Optional method</td><td>Find the greatest element according to a Comparator</td></tr>
    <tr><td><code>min(comparator)</code></td><td><code>Optional&lt;T&gt;</code></td><td>Terminal</td><td><code>ifPresent()</code>, <code>orElse()</code>, or another Optional method</td><td>Find the least element according to a Comparator</td></tr>
    <tr><td><code>findFirst()</code></td><td><code>Optional&lt;T&gt;</code></td><td>Terminal</td><td><code>ifPresent()</code>, <code>orElse()</code>, or another Optional method</td><td>Get the first matching element in encounter order</td></tr>
    <tr><td><code>findAny()</code></td><td><code>Optional&lt;T&gt;</code></td><td>Terminal</td><td><code>ifPresent()</code>, <code>orElse()</code>, or another Optional method</td><td>Get any matching element; useful when order does not matter</td></tr>
    <tr><td><code>count()</code></td><td><code>long</code></td><td>Terminal</td><td>Store, compare, or print the count</td><td>Count the elements remaining in the pipeline</td></tr>
    <tr><td><code>forEach(action)</code></td><td><code>void</code></td><td>Terminal</td><td>No further chaining</td><td>Perform an action for each element</td></tr>
  </tbody>
</table>

<h3>Intermediate vs. terminal operations</h3>
<ul>
  <li><b>Intermediate operations</b> such as <code>filter()</code>, <code>map()</code>, and <code>sorted()</code> return a Stream. They are lazy: they do not process elements until a terminal operation runs.</li>
  <li><b>Terminal operations</b> such as <code>max()</code>, <code>min()</code>, <code>findFirst()</code>, <code>findAny()</code>, <code>count()</code>, and <code>forEach()</code> finish the pipeline. A Stream cannot be reused after a terminal operation.</li>
  <li><code>max()</code>, <code>min()</code>, <code>findFirst()</code>, and <code>findAny()</code> can have no result, so they return an <code>Optional&lt;T&gt;</code>. Use <code>ifPresent()</code> to act only when a value exists, or <code>orElse()</code> to provide a fallback.</li>
  <li><code>ifPresent()</code> belongs to <code>Optional</code>, not <code>Stream</code>. It accepts one value when present; <code>forEach()</code> is a Stream terminal operation that acts on every element.</li>
  <li>Use <code>sorted()</code> when you need an ordered stream of all results. Use <code>max()</code> or <code>min()</code> when you only need one extreme value.</li>
</ul>

<h3>Real-time example: order processing</h3>
For a sales report, filter orders over a minimum amount, sort them for display, map orders to their IDs, count qualifying orders, and find the highest or lowest order. Use a Comparator for the business rule (order amount), and handle Optional results because the order list may be empty.`,
                    code1: `import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.Comparator;
import java.util.stream.Collectors;

class Order {
    private final String id;
    private final int amount;

    Order(String id, int amount) {
        this.id = id;
        this.amount = amount;
    }

    String getId() {
        return id;
    }

    int getAmount() {
        return amount;
    }

    @Override
    public String toString() {
        return id + " ($" + amount + ")";
    }
}

public class OrderStreamExample {
    public static void main(String[] args) {
        List<Order> orders = Arrays.asList(
                new Order("ORD-101", 120),
                new Order("ORD-102", 650),
                new Order("ORD-103", 300),
                new Order("ORD-104", 900));

        // filter() keeps qualifying orders; sorted() orders them by amount.
        // Both return Stream<Order>, so they can be chained.
        orders.stream()
                .filter(order -> order.getAmount() >= 300)
                .sorted(Comparator.comparingInt(Order::getAmount))
                .forEach(System.out::println);
        // ORD-103 ($300)
        // ORD-102 ($650)
        // ORD-104 ($900)

        // map() changes each Order into its ID: Stream<Order> -> Stream<String>.
        List<String> highValueOrderIds = orders.stream()
                .filter(order -> order.getAmount() >= 500)
                .map(Order::getId)
                .collect(Collectors.toList());
        System.out.println(highValueOrderIds); // [ORD-102, ORD-104]

        // max() and min() return Optional<Order>, not Order.
        Optional<Order> largestOrder = orders.stream()
                .max(Comparator.comparingInt(Order::getAmount));
        largestOrder.ifPresent(order ->
                System.out.println("Largest: " + order)); // Largest: ORD-104 ($900)

        Optional<Order> smallestOrder = orders.stream()
                .min(Comparator.comparingInt(Order::getAmount));
        System.out.println("Smallest: " +
                smallestOrder.map(Order::getId).orElse("No orders")); // ORD-101

        // findFirst() returns the first matching order in list encounter order.
        Optional<Order> firstLargeOrder = orders.stream()
                .filter(order -> order.getAmount() >= 500)
                .findFirst();
        System.out.println(firstLargeOrder.map(Order::getId).orElse("No match")); // ORD-102

        // findAny() is appropriate when any match is acceptable.
        // Do not assume which matching element it returns for a parallel stream.
        Optional<Order> anyLargeOrder = orders.parallelStream()
                .filter(order -> order.getAmount() >= 500)
                .findAny();
        System.out.println(anyLargeOrder.map(Order::getId).orElse("No match"));
        // ORD-102 or ORD-104

        // count() returns a long value.
        long largeOrderCount = orders.stream()
                .filter(order -> order.getAmount() >= 500)
                .count();
        System.out.println("High-value order count: " + largeOrderCount); // 2

        // An empty stream has no maximum: Optional.empty().
        Optional<Order> noOrder = orders.stream()
                .filter(order -> order.getAmount() > 1000)
                .max(Comparator.comparingInt(Order::getAmount));
        System.out.println(noOrder.map(Order::getId).orElse("No matching order"));
        // No matching order
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "All Stream Methods",
            note: [
                {
                    interview: `IntStream is a specialized stream for primitive int values. Its creation, intermediate, and terminal methods avoid boxing, while conversion methods can produce a Stream&lt;Integer&gt;, LongStream, or DoubleStream.`,
                    definition: `<b>IntStream method reference:</b> creation methods return <code>IntStream</code>, intermediate operations usually return <code>IntStream</code>, and terminal operations return values such as <code>int</code>, <code>long</code>, <code>OptionalInt</code>, or <code>boolean</code>. Use <code>boxed()</code> or <code>mapToObj()</code> to convert primitive results into object streams.`,
                    text1: `<h3>1. Types of Streams in Java</h3>
<table border="1" cellpadding="8" cellspacing="0">
  <thead><tr><th>Stream Type</th><th>Used For</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td><code>Stream&lt;T&gt;</code></td><td>Objects</td><td><code>Stream&lt;String&gt;</code></td></tr>
    <tr><td><code>IntStream</code></td><td>Primitive int</td><td><code>int[]</code></td></tr>
    <tr><td><code>LongStream</code></td><td>Primitive long</td><td><code>long[]</code></td></tr>
    <tr><td><code>DoubleStream</code></td><td>Primitive double</td><td><code>double[]</code></td></tr>
  </tbody>
</table>
<p><code>IntStream</code> is preferred for primitive integer data because it avoids the boxing cost of <code>Stream&lt;Integer&gt;</code>.</p>

<h3>2. IntStream Methods - Complete Reference</h3>
<h4>A. Stream Creation Methods</h4>
<table border="1" cellpadding="8" cellspacing="0">
  <thead><tr><th>Method</th><th>Return Type</th><th>Purpose</th></tr></thead>
  <tbody>
    <tr><td><code>of()</code></td><td><code>IntStream</code></td><td>Create a stream from supplied values</td></tr>
    <tr><td><code>range()</code></td><td><code>IntStream</code></td><td>Generate a range with an exclusive end</td></tr>
    <tr><td><code>rangeClosed()</code></td><td><code>IntStream</code></td><td>Generate a range with an inclusive end</td></tr>
    <tr><td><code>concat()</code></td><td><code>IntStream</code></td><td>Combine two IntStreams in encounter order</td></tr>
    <tr><td><code>empty()</code></td><td><code>IntStream</code></td><td>Create a stream containing no elements</td></tr>
    <tr><td><code>generate()</code></td><td><code>IntStream</code></td><td>Create an infinite stream from a supplier</td></tr>
    <tr><td><code>iterate()</code></td><td><code>IntStream</code></td><td>Create a sequence using a seed and unary operator</td></tr>
    <tr><td><code>builder()</code></td><td><code>Builder</code></td><td>Build an IntStream by adding values manually</td></tr>
  </tbody>
</table>

<h4>B. Intermediate Operations</h4>
<table border="1" cellpadding="8" cellspacing="0">
  <thead><tr><th>Method</th><th>Return Type</th><th>Purpose</th></tr></thead>
  <tbody>
    <tr><td><code>filter()</code></td><td><code>IntStream</code></td><td>Keep elements that satisfy a predicate</td></tr>
    <tr><td><code>map()</code></td><td><code>IntStream</code></td><td>Transform every int into another int</td></tr>
    <tr><td><code>flatMap()</code></td><td><code>IntStream</code></td><td>Replace every int with an IntStream and flatten the results</td></tr>
    <tr><td><code>sorted()</code></td><td><code>IntStream</code></td><td>Sort elements in natural ascending order</td></tr>
    <tr><td><code>distinct()</code></td><td><code>IntStream</code></td><td>Remove duplicate values</td></tr>
    <tr><td><code>limit()</code></td><td><code>IntStream</code></td><td>Keep at most the specified number of elements</td></tr>
    <tr><td><code>skip()</code></td><td><code>IntStream</code></td><td>Discard the specified number of initial elements</td></tr>
    <tr><td><code>peek()</code></td><td><code>IntStream</code></td><td>Observe elements without changing them</td></tr>
    <tr><td><code>takeWhile()</code></td><td><code>IntStream</code></td><td>Take the ordered prefix that matches</td></tr>
    <tr><td><code>dropWhile()</code></td><td><code>IntStream</code></td><td>Drop the ordered prefix that matches</td></tr>
    <tr><td><code>boxed()</code></td><td><code>Stream&lt;Integer&gt;</code></td><td>Box each primitive int into Integer</td></tr>
    <tr><td><code>mapToObj()</code></td><td><code>Stream&lt;U&gt;</code></td><td>Convert each int into an object</td></tr>
    <tr><td><code>mapToLong()</code></td><td><code>LongStream</code></td><td>Convert each int into a primitive long</td></tr>
    <tr><td><code>mapToDouble()</code></td><td><code>DoubleStream</code></td><td>Convert each int into a primitive double</td></tr>
    <tr><td><code>asLongStream()</code></td><td><code>LongStream</code></td><td>Widen int values to long values</td></tr>
    <tr><td><code>asDoubleStream()</code></td><td><code>DoubleStream</code></td><td>Widen int values to double values</td></tr>
  </tbody>
</table>

<h4>C. Terminal Operations</h4>
<table border="1" cellpadding="8" cellspacing="0">
  <thead><tr><th>Method</th><th>Return Type</th><th>Purpose</th></tr></thead>
  <tbody>
    <tr><td><code>sum()</code></td><td><code>int</code></td><td>Add all elements</td></tr>
    <tr><td><code>count()</code></td><td><code>long</code></td><td>Count remaining elements</td></tr>
    <tr><td><code>average()</code></td><td><code>OptionalDouble</code></td><td>Calculate average, or empty when no elements exist</td></tr>
    <tr><td><code>max()</code></td><td><code>OptionalInt</code></td><td>Find the largest value</td></tr>
    <tr><td><code>min()</code></td><td><code>OptionalInt</code></td><td>Find the smallest value</td></tr>
    <tr><td><code>findFirst()</code></td><td><code>OptionalInt</code></td><td>Find the first element in encounter order</td></tr>
    <tr><td><code>findAny()</code></td><td><code>OptionalInt</code></td><td>Find any element, especially useful in parallel streams</td></tr>
    <tr><td><code>anyMatch()</code></td><td><code>boolean</code></td><td>Check whether at least one element matches</td></tr>
    <tr><td><code>allMatch()</code></td><td><code>boolean</code></td><td>Check whether every element matches</td></tr>
    <tr><td><code>noneMatch()</code></td><td><code>boolean</code></td><td>Check whether no element matches</td></tr>
    <tr><td><code>reduce(identity, op)</code></td><td><code>int</code></td><td>Combine elements starting with an identity value</td></tr>
    <tr><td><code>reduce(op)</code></td><td><code>OptionalInt</code></td><td>Combine elements without an identity value</td></tr>
    <tr><td><code>toArray()</code></td><td><code>int[]</code></td><td>Collect primitive elements into an array</td></tr>
    <tr><td><code>forEach()</code></td><td><code>void</code></td><td>Perform an action for every element</td></tr>
    <tr><td><code>forEachOrdered()</code></td><td><code>void</code></td><td>Perform an action while preserving encounter order</td></tr>
    <tr><td><code>collect()</code></td><td><code>R</code></td><td>Collect stream values into a mutable result</td></tr>
    <tr><td><code>summaryStatistics()</code></td><td><code>IntSummaryStatistics</code></td><td>Get count, sum, average, minimum, and maximum</td></tr>
    <tr><td><code>iterator()</code></td><td><code>PrimitiveIterator.OfInt</code></td><td>Return a primitive iterator for manual iteration</td></tr>
    <tr><td><code>spliterator()</code></td><td><code>Spliterator.OfInt</code></td><td>Return a primitive spliterator for traversal or splitting</td></tr>
  </tbody>
</table>

<h3>3. Stream Type Conversion</h3>
<table border="1" cellpadding="8" cellspacing="0">
  <thead><tr><th>Source Type</th><th>Method</th><th>Destination Type</th></tr></thead>
  <tbody>
    <tr><td><code>int[]</code></td><td><code>Arrays.stream()</code></td><td><code>IntStream</code></td></tr>
    <tr><td><code>IntStream</code></td><td><code>toArray()</code></td><td><code>int[]</code></td></tr>
    <tr><td><code>IntStream</code></td><td><code>boxed()</code></td><td><code>Stream&lt;Integer&gt;</code></td></tr>
    <tr><td><code>Stream&lt;Integer&gt;</code></td><td><code>mapToInt()</code></td><td><code>IntStream</code></td></tr>
    <tr><td><code>List&lt;Integer&gt;</code></td><td><code>stream()</code></td><td><code>Stream&lt;Integer&gt;</code></td></tr>
    <tr><td><code>Stream&lt;Integer&gt;</code></td><td><code>collect(toList())</code></td><td><code>List&lt;Integer&gt;</code></td></tr>
    <tr><td><code>IntStream</code></td><td><code>mapToLong()</code></td><td><code>LongStream</code></td></tr>
    <tr><td><code>IntStream</code></td><td><code>mapToDouble()</code></td><td><code>DoubleStream</code></td></tr>
    <tr><td><code>IntStream</code></td><td><code>mapToObj()</code></td><td><code>Stream&lt;U&gt;</code></td></tr>
  </tbody>
</table>

<h3>4. Stream vs. IntStream</h3>
<table border="1" cellpadding="8" cellspacing="0">
  <thead><tr><th>Feature</th><th>Stream&lt;T&gt;</th><th>IntStream</th></tr></thead>
  <tbody>
    <tr><td>Data type</td><td>Objects</td><td>Primitive int</td></tr>
    <tr><td>max()</td><td><code>Optional&lt;T&gt;</code></td><td><code>OptionalInt</code></td></tr>
    <tr><td>min()</td><td><code>Optional&lt;T&gt;</code></td><td><code>OptionalInt</code></td></tr>
    <tr><td>sum()</td><td>Not available</td><td><code>int</code></td></tr>
    <tr><td>average()</td><td>Not available</td><td><code>OptionalDouble</code></td></tr>
    <tr><td>count()</td><td><code>long</code></td><td><code>long</code></td></tr>
    <tr><td>sorted()</td><td>Supports Comparator</td><td>Natural order only</td></tr>
    <tr><td>toArray()</td><td><code>Object[]</code></td><td><code>int[]</code></td></tr>
    <tr><td>toList()</td><td>Available in Java 16+</td><td>Not available directly</td></tr>
    <tr><td>concat()</td><td><code>Stream.concat()</code></td><td><code>IntStream.concat()</code></td></tr>
    <tr><td>Boxing</td><td>Required for primitives</td><td>Not required</td></tr>
  </tbody>
</table>

<h3>5. Method-by-Method Explanation</h3>

<h4>A. Types and Stream Creation</h4>
<p><b>1. <code>Stream&lt;T&gt;</code></b> stores object values such as <code>String</code>, <code>Integer</code>, or custom objects. It uses generics and can box primitive values when primitive data is used.</p>
<p><b>2. <code>IntStream</code></b> is a specialized stream for <b>primitive int values</b>. It provides integer-specific operations such as <code>sum()</code>, <code>average()</code>, and <code>summaryStatistics()</code> without unnecessary boxing.</p>
<p><b>3. <code>LongStream</code></b> is a specialized stream for primitive <code>long</code> values, mainly used when integer values may exceed the int range.</p>
<p><b>4. <code>DoubleStream</code></b> is a specialized stream for primitive <code>double</code> values, mainly used for decimal calculations.</p>
<p><b>5. <code>IntStream.of()</code></b> creates an IntStream containing the <b>explicit values</b> supplied as arguments. It is useful for fixed test data, employee IDs, salaries, or marks.</p>
<p><b>6. <code>IntStream.range()</code></b> creates consecutive integers from a starting value up to, but <b>not including</b>, the ending value. For example, <code>range(1, 5)</code> produces 1, 2, 3, and 4.</p>
<p><b>7. <code>IntStream.rangeClosed()</code></b> creates consecutive integers where the <b>ending value is included</b>. For example, <code>rangeClosed(1, 5)</code> produces 1, 2, 3, 4, and 5.</p>
<p><b>8. <code>IntStream.concat()</code></b> joins two IntStreams into one IntStream. Elements from the <b>first stream appear first</b>, followed by elements from the second stream.</p>
<p><b>9. <code>IntStream.empty()</code></b> creates an IntStream with <b>no elements</b>. It is useful when a real-time method has no matching records or when an empty stream is required as a result.</p>
<p><b>10. <code>IntStream.generate()</code></b> creates an <b>infinite stream</b> by repeatedly invoking a supplier function. It must normally be combined with <code>limit()</code> to prevent producing unlimited values.</p>
<p><b>11. <code>IntStream.iterate()</code></b> creates a sequence from a <b>seed value</b> and a unary operator that calculates each next value. It is useful for ordered sequences such as 2, 4, 6, 8 and is also usually limited.</p>
<p><b>12. <code>IntStream.builder()</code></b> returns an IntStream builder whose <code>add()</code> method adds values manually and whose <code>build()</code> method creates the final stream. It is useful when values become available one at a time.</p>

<h4>B. Intermediate Operations</h4>
<p><b>13. <code>filter()</code></b> keeps only elements that satisfy a <b>predicate</b>, a function returning <code>true</code> or <code>false</code>. For example, it can retain salaries greater than 50,000 or marks greater than or equal to 40.</p>
<p><b>14. <code>map()</code></b> transforms each int into <b>another int</b>. The original element is replaced by the result returned by the mapping function, such as applying a bonus or adding tax.</p>
<p><b>15. <code>flatMap()</code></b> transforms each int into another IntStream and then <b>flattens all generated streams</b> into one IntStream. It is useful when every input may produce several outputs.</p>
<p><b>16. <code>sorted()</code></b> arranges IntStream elements in <b>natural ascending order</b>. It produces an intermediate IntStream and does not change the original array or collection.</p>
<p><b>17. <code>distinct()</code></b> removes <b>duplicate int values</b> and keeps distinct elements according to encounter order. It is useful for unique IDs, room numbers, or categories represented as integers.</p>
<p><b>18. <code>limit()</code></b> keeps only the <b>first specified number</b> of elements. It is commonly used to limit large or infinite streams to a safe result size.</p>
<p><b>19. <code>skip()</code></b> discards the <b>first specified number</b> of elements and passes the remaining elements downstream. It is useful for skipping headers or initial page values.</p>
<p><b>20. <code>peek()</code></b> allows code to <b>inspect or log each element</b> without changing the element. It is mainly used for debugging and should not replace a terminal operation for performing final business actions.</p>
<p><b>21. <code>takeWhile()</code></b> takes elements from the start of an ordered stream while the predicate remains <b>true</b>, then stops at the first element that fails. Later elements are not processed even if they would match.</p>
<p><b>22. <code>dropWhile()</code></b> drops elements from the start of an ordered stream while the predicate remains <b>true</b>. Processing of the stream resumes at the first non-matching element, and later elements are retained even if they match the predicate.</p>
<p><b>23. <code>boxed()</code></b> converts primitive <code>int</code> values into <b><code>Integer</code> objects</b> and returns a <code>Stream&lt;Integer&gt;</code>. It is required when integer values must be used with object-based collectors or APIs.</p>
<p><b>24. <code>mapToObj()</code></b> converts each primitive int into a <b>custom object or text value</b> and returns a <code>Stream&lt;U&gt;</code>. It is useful for creating IDs, labels, objects, or report lines.</p>
<p><b>25. <code>mapToLong()</code></b> converts each int into a primitive <b>long</b> and returns a <code>LongStream</code>. It is useful when values need to move outside the int range or match a long-based API.</p>
<p><b>26. <code>mapToDouble()</code></b> converts each int into a primitive <b>double</b> and returns a <code>DoubleStream</code>. It is useful for decimal calculations such as taxes, percentages, or averages.</p>
<p><b>27. <code>asLongStream()</code></b> widens every int value to a <b>long value</b>. It is a simple primitive conversion when no custom mapping logic is required.</p>
<p><b>28. <code>asDoubleStream()</code></b> widens every int value to a <b>double value</b>. It is useful when primitive integer data must participate in decimal calculations.</p>

<h4>C. Terminal Operations</h4>
<p><b>29. <code>sum()</code></b> adds all remaining int values and returns an <b><code>int</code></b>. For example, a stream of order amounts can calculate the total invoice value.</p>
<p><b>30. <code>count()</code></b> counts all remaining elements and returns a <b><code>long</code></b>. It is useful after filtering records that match a business rule.</p>
<p><b>31. <code>average()</code></b> calculates the arithmetic average and returns an <b><code>OptionalDouble</code></b>. The result is empty when the stream contains no elements, so the application should use <code>isPresent()</code>, <code>orElse()</code>, or <code>orElseThrow()</code>.</p>
<p><b>32. <code>max()</code></b> returns the <b>largest int</b> as an <code>OptionalInt</code>. It is used for maximum salary, highest score, or greatest order amount.</p>
<p><b>33. <code>min()</code></b> returns the <b>smallest int</b> as an <code>OptionalInt</code>. It is useful for the lowest salary, minimum stock, or smallest order amount.</p>
<p><b>34. <code>findFirst()</code></b> returns the <b>first element in encounter order</b> as an <code>OptionalInt</code>. It is deterministic for ordered streams and may return an empty Optional when no element remains.</p>
<p><b>35. <code>findAny()</code></b> returns <b>any matching element</b> as an <code>OptionalInt</code>. In a parallel stream, the result is allowed to vary because there is no need to preserve first-element semantics.</p>
<p><b>36. <code>anyMatch()</code></b> returns <b><code>true</code> if at least one element</b> satisfies the predicate. It may stop early when a matching element is found.</p>
<p><b>37. <code>allMatch()</code></b> returns <b><code>true</code> only if every element</b> satisfies the predicate. An empty stream is considered to satisfy allMatch(), while it stops early on the first failure.</p>
<p><b>38. <code>noneMatch()</code></b> returns <b><code>true</code> if no element</b> satisfies the predicate. It is useful for checking that no record is blocked, negative, or out of stock.</p>
<p><b>39. <code>reduce(identity, op)</code></b> combines values starting from an <b>identity value</b> and returns an <code>int</code>. The identity must not change the result, such as 0 for addition or 1 for multiplication.</p>
<p><b>40. <code>reduce(op)</code></b> combines elements without an identity and returns an <b><code>OptionalInt</code></b>. It is suitable when combining values has no meaningful identity or the stream might be empty.</p>
<p><b>41. <code>toArray()</code></b> finishes the pipeline and collects the remaining primitive values into a new <b><code>int[]</code></b>. It is useful when downstream code requires an ordinary primitive array.</p>
<p><b>42. <code>forEach()</code></b> performs an action for <b>every remaining element</b> and returns <code>void</code>. With a parallel stream, execution order is not guaranteed.</p>
<p><b>43. <code>forEachOrdered()</code></b> performs an action for every element while <b>preserving encounter order</b>. It is useful for parallel streams whose output must appear in the original sequence.</p>
<p><b>44. <code>collect()</code></b> collects stream values into a <b>mutable or custom result</b>. IntStream is normally boxed or combined with an IntStream-supported collector form because primitive-specific collection is performed by collectors such as <code>toList()</code> after <code>boxed()</code>.</p>
<p><b>45. <code>summaryStatistics()</code></b> performs one pass and returns an <b><code>IntSummaryStatistics</code></b> containing count, sum, average, minimum, and maximum values.</p>
<p><b>46. <code>iterator()</code></b> returns a <b><code>PrimitiveIterator.OfInt</code></b> for manual iteration with <code>hasNext()</code> and <code>nextInt()</code>. It is useful when a traditional loop API is required.</p>
<p><b>47. <code>spliterator()</code></b> returns a <b><code>Spliterator.OfInt</code></b> for primitive traversal and splitting. It supports internal processing and parallel stream partitioning.</p>

<h4>D. Stream Conversion Methods</h4>
<p><b>48. <code>Arrays.stream(int[])</code></b> converts an existing primitive int array into an <b><code>IntStream</code></b>. It avoids first converting every int element into an object.</p>
<p><b>49. <code>IntStream.toArray()</code></b> is the reverse conversion: it converts an IntStream into a <b>primitive <code>int[]</code></b>.</p>
<p><b>50. <code>IntStream.boxed()</code></b> converts primitive ints into <b>boxed Integer objects</b> and allows collection with object collectors or use in APIs requiring <code>Stream&lt;Integer&gt;</code>.</p>
<p><b>51. <code>Stream.mapToInt()</code></b> converts object values such as <code>Integer</code>, <code>String</code>, or custom objects into a primitive <b><code>IntStream</code></b> through an <code>IntUnaryOperator</code> or method reference.</p>
<p><b>52. <code>List.stream()</code></b> starts with a List and creates a <b><code>Stream&lt;Integer&gt;</code></b>, from which <code>mapToInt()</code> can create an IntStream.</p>
<p><b>53. <code>Stream.collect(toList())</code></b> converts object stream values into a <b><code>List&lt;Integer&gt;</code></b> or <code>List&lt;T&gt;</code>. It is commonly used after <code>boxed()</code> or object mapping.</p>
<p><b>54. <code>IntStream.mapToObj()</code></b> converts primitive ints into <b>objects</b>, producing a <code>Stream&lt;U&gt;</code> that can create strings, DTOs, or custom domain objects.</p>

<h4>E. Stream Execution and Lifecycle</h4>
<p><b>55. <code>parallel()</code></b> enables parallel execution. Independent operations may run on multiple threads, so it should be used only when splitting, computation, and shared-state handling are safe.</p>
<p><b>56. <code>sequential()</code></b> switches stream processing back to <b>single-threaded sequential execution</b>.</p>
<p><b>57. <code>isParallel()</code></b> checks whether the stream is currently configured for <b>parallel execution</b> and returns a boolean.</p>
<p><b>58. <code>unordered()</code></b> removes an ordering constraint from the stream. This can improve performance for operations that do not require encounter order, but it must not be used when the result depends on order.</p>
<p><b>59. <code>onClose()</code></b> registers a close handler that runs when <code>close()</code> is called or a closed stream pipeline is released.</p>
<p><b>60. <code>close()</code></b> closes the stream and executes registered close handlers. It is mainly relevant to streams backed by resources or custom close-aware sources.</p>`,
                    code1: `import java.util.Arrays;
import java.util.IntSummaryStatistics;
import java.util.OptionalDouble;
import java.util.OptionalInt;
import java.util.PrimitiveIterator;
import java.util.Spliterator;
import java.util.stream.DoubleStream;
import java.util.stream.IntStream;
import java.util.stream.LongStream;
import java.util.stream.Stream;

public class IntStreamMethodsExample {
    public static void main(String[] args) {

        // -------------------- IntStream.of() --------------------
        // Create an IntStream from salary values.
        int salaryTotal = IntStream.of(45000, 60000, 75000).sum();

        // -------------------- IntStream.range() --------------------
        // Print 1 to 4 because range() excludes the end value.
        IntStream.range(1, 5).forEach(System.out::println);

        // -------------------- IntStream.rangeClosed() --------------------
        // Print seat numbers 1 to 5 including both ends.
        IntStream.rangeClosed(1, 5).forEach(System.out::println);

        // -------------------- IntStream.concat() --------------------
        // Combine morning and evening shifts in order.
        IntStream.concat(IntStream.of(1, 2), IntStream.of(3, 4))
                .forEach(System.out::println);

        // -------------------- IntStream.empty() --------------------
        // An empty attendance stream has zero elements.
        long emptyCount = IntStream.empty().count();

        // -------------------- IntStream.generate() --------------------
        // Generate the first five table values as 100 repeatedly.
        // limit() is needed because generate() is infinite.
        IntStream.generate(() -> 100).limit(5).forEach(System.out::println);

        // -------------------- IntStream.iterate() --------------------
        // Generate 2, 4, 6, 8, 10 using a seed and update function.
        IntStream.iterate(2, number -> number + 2)
                .limit(5)
                .forEach(System.out::println);

        // -------------------- IntStream.builder() --------------------
        // Build inventory quantities one value at a time.
        IntStream inventory = IntStream.builder()
                .add(12)
                .add(18)
                .add(25)
                .build();
        inventory.forEach(System.out::println);

        // -------------------- filter() --------------------
        // Keep salaries greater than 50000.
        IntStream.of(45000, 60000, 75000)
                .filter(salary -> salary > 50000)
                .forEach(System.out::println);

        // -------------------- map() --------------------
        // Add a 10 percent bonus to each salary.
        IntStream.of(45000, 60000, 75000)
                .map(salary -> salary + salary / 10)
                .forEach(System.out::println);

        // -------------------- flatMap() --------------------
        // Expand each quantity into unit numbers, such as 1..quantity.
        IntStream.of(2, 3)
                .flatMap(quantity -> IntStream.rangeClosed(1, quantity))
                .forEach(System.out::println);

        // -------------------- sorted() --------------------
        // Sort product quantities in natural ascending order.
        IntStream.of(30, 10, 20).sorted().forEach(System.out::println);

        // -------------------- distinct() --------------------
        // Remove repeated room numbers.
        IntStream.of(101, 102, 101, 103).distinct()
                .forEach(System.out::println);

        // -------------------- limit() --------------------
        // Process only the first three online orders.
        IntStream.rangeClosed(1, 100).limit(3).forEach(System.out::println);

        // -------------------- skip() --------------------
        // Skip the first two header-like values.
        IntStream.of(100, 200, 300, 400).skip(2)
                .forEach(System.out::println);

        // -------------------- peek() --------------------
        // Inspect each salary while the pipeline continues.
        IntStream.of(45000, 60000)
                .peek(salary -> System.out.println("Processing " + salary))
                .map(salary -> salary / 1000)
                .forEach(thousands -> System.out.println(thousands + "k"));

        // -------------------- takeWhile() --------------------
        // Take scores while they are at least 60.
        // Stops as soon as the first 50 is encountered.
        IntStream.of(80, 70, 60, 50, 90).takeWhile(score -> score >= 60)
                .forEach(System.out::println);

        // -------------------- dropWhile() --------------------
        // Skip scores while they are below 60.
        // Elements after the first 60 are retained even if low later.
        IntStream.of(40, 50, 60, 55, 70).dropWhile(score -> score < 60)
                .forEach(System.out::println);

        // -------------------- boxed() --------------------
        // Box primitive ints so they can be collected into a List<Integer>.
        Stream<Integer> integerStream =
                IntStream.of(10, 20, 30).boxed();
        java.util.List<Integer> numbers = integerStream
                .collect(java.util.stream.Collectors.toList());

        // -------------------- mapToObj() --------------------
        // Convert primitive marks into strings for a result label.
        Stream<String> marks = IntStream.of(75, 82)
                .mapToObj(mark -> "Mark: " + mark);

        // -------------------- mapToLong() --------------------
        // Convert employee IDs to LongStream for long-range IDs.
        LongStream employeeIds = IntStream.of(101, 102).mapToLong(id -> id);

        // -------------------- mapToDouble() --------------------
        // Convert rupee values to DoubleStream for tax calculation.
        DoubleStream rupees = IntStream.of(100, 200)
                .mapToDouble(value -> value * 1.18);

        // -------------------- asLongStream() --------------------
        // Widen int counters to longs for an API count type.
        LongStream counters = IntStream.of(10, 20).asLongStream();

        // -------------------- asDoubleStream() --------------------
        // Widen int prices to doubles for decimal operations.
        DoubleStream prices = IntStream.of(250, 500).asDoubleStream();

        // -------------------- sum() --------------------
        // Add all order amounts.
        int orderTotal = IntStream.of(120, 650, 300).sum();

        // -------------------- count() --------------------
        // Count high-value order amounts.
        long highValueCount = IntStream.of(120, 650, 300)
                .filter(amount -> amount >= 300)
                .count();

        // -------------------- average() --------------------
        // Find the average salary; empty streams return no average.
        OptionalDouble salaryAverage =
                IntStream.of(45000, 60000, 75000).average();
        System.out.println(salaryAverage.orElse(0));

        // -------------------- max() --------------------
        // Find the highest order amount.
        OptionalInt maxOrder = IntStream.of(120, 650, 300).max();
        System.out.println(maxOrder.orElse(0));

        // -------------------- min() --------------------
        // Find the lowest order amount.
        OptionalInt minOrder = IntStream.of(120, 650, 300).min();
        System.out.println(minOrder.orElse(0));

        // -------------------- findFirst() --------------------
        // Get the first even employee ID.
        OptionalInt firstEven = IntStream.rangeClosed(1, 10)
                .filter(id -> id % 2 == 0)
                .findFirst();

        // -------------------- findAny() --------------------
        // Get any high-score mark. The result is not guaranteed
        // when the stream is parallel.
        OptionalInt anyHighMark = IntStream.of(55, 78, 92)
                .filter(mark -> mark >= 75)
                .findAny();

        // -------------------- anyMatch() --------------------
        // Check whether any salary exceeds 70000.
        boolean hasExecutiveSalary =
                IntStream.of(45000, 60000, 75000)
                        .anyMatch(salary -> salary > 70000);

        // -------------------- allMatch() --------------------
        // Check whether every account balance is positive.
        boolean allPositive =
                IntStream.of(100, 250, 500).allMatch(balance -> balance > 0);

        // -------------------- noneMatch() --------------------
        // Check whether no item is out of stock.
        boolean noneOutOfStock =
                IntStream.of(12, 8, 25).noneMatch(stock -> stock == 0);

        // -------------------- reduce(identity, op) --------------------
        // Multiply quantities starting from identity 1.
        int quantityProduct = IntStream.of(2, 3, 4)
                .reduce(1, (left, right) -> left * right);

        // -------------------- reduce(op) --------------------
        // Add without an identity. Empty streams return OptionalInt.empty().
        OptionalInt reduceSum = IntStream.of(100, 200, 300)
                .reduce((left, right) -> left + right);

        // -------------------- toArray() --------------------
        // Convert remaining values into an int[].
        int[] passMarks = IntStream.of(35, 55, 72)
                .filter(mark -> mark >= 40)
                .toArray();

        // -------------------- forEach() --------------------
        // Print every invoice ID.
        IntStream.of(101, 102, 103).forEach(System.out::println);

        // -------------------- forEachOrdered() --------------------
        // Print invoice IDs in encounter order on a parallel stream.
        IntStream.of(101, 102, 103).parallel()
                .forEachOrdered(System.out::println);

        // -------------------- collect() --------------------
        // IntStream does not add primitive-specific collectors.
        // Box it, then collect distinct quantities into a set.
        java.util.Set<Integer> quantities = IntStream.of(2, 2, 5)
                .boxed()
                .collect(java.util.stream.Collectors.toSet());

        // -------------------- summaryStatistics() --------------------
        // Get count, sum, average, minimum, and maximum together.
        IntSummaryStatistics scoreStats =
                IntStream.of(55, 70, 85).summaryStatistics();
        System.out.println(scoreStats);

        // -------------------- iterator() --------------------
        // Iterate manually over student roll numbers.
        PrimitiveIterator.OfInt iterator =
                IntStream.of(1, 2, 3).iterator();
        while (iterator.hasNext()) {
            System.out.println(iterator.nextInt());
        }

        // -------------------- spliterator() --------------------
        // Create a primitive spliterator for split traversal.
        Spliterator.OfInt spliterator =
                IntStream.of(10, 20, 30).spliterator();
        spliterator.forEachRemaining(System.out::println);

        // -------------------- Arrays.stream() --------------------
        // Convert an int[] to IntStream.
        int[] array = {10, 20, 30};
        IntStream fromArray = Arrays.stream(array);

        // -------------------- Stream.mapToInt() --------------------
        // Convert a Stream<Integer> to IntStream.
        IntStream fromObjects = Stream.of(10, 20, 30)
                .mapToInt(Integer::intValue);

        // -------------------- List.stream() --------------------
        // Convert a List<Integer> to Stream<Integer>, then to IntStream.
        java.util.List<Integer> list = Arrays.asList(10, 20, 30);
        IntStream fromList = list.stream().mapToInt(Integer::intValue);

        // -------------------- Stream.collect(toList()) --------------------
        // Collect boxed stream values into a List<Integer>.
        java.util.List<Integer> collected = IntStream.of(10, 20)
                .boxed()
                .collect(java.util.stream.Collectors.toList());

        // -------------------- parallel() --------------------
        // Enable parallel execution for independent operations.
        int parallelSum = IntStream.rangeClosed(1, 100)
                .parallel()
                .sum();

        // -------------------- sequential() --------------------
        // Switch back to sequential execution.
        IntStream.of(1, 2, 3).parallel().sequential()
                .forEach(System.out::println);

        // -------------------- isParallel() --------------------
        // Check which execution mode is currently configured.
        boolean isParallel = IntStream.of(1, 2, 3).parallel().isParallel();

        // -------------------- unordered() --------------------
        // Remove ordering constraints to allow more flexible processing.
        int[] unorderedValues = IntStream.of(3, 1, 2)
                .unordered()
                .distinct()
                .toArray();

        // -------------------- onClose() --------------------
        // Register code that runs when close() is called.
        IntStream closeableStream = IntStream.of(1, 2, 3)
                .onClose(() -> System.out.println("Stream closed"));

        // -------------------- close() --------------------
        // Run registered close handlers.
        closeableStream.close();
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "collect(Collectors.toMap())",
            note: [
                {
                    text1: `collect(Collectors.toMap()) is used to convert a collection (List/Set) into a Map.

          <b>keyMapper</b>	Function to generate the Map key
          <b>valueMapper</b>	Function to generate the Map value


          groupingBy() (very important)
          partitioningBy()
          mapping()
          joining()
          summarizingInt()
          `,
                    code1: `// ------------- Ex -----------
          Map<Key, Value> map = list.stream()
                          .collect(Collectors.toMap(
                              keyMapper,
                              valueMapper
                          ));

                // ------------ Ex : 1 ----------
                import java.util.*;
                import java.util.stream.Collectors;

                public class Example {

                    public static void main(String[] args) {

                        List<String> names = Arrays.asList("Ram", "Shyam", "Hari");

                        Map<String, Integer> map = names.stream()
                                .collect(Collectors.toMap(
                                        name -> name,
                                        name -> name.length()
                                ));

                        System.out.println(map);
                    }
                }
                    // Output:
                    {Ram=3, Shyam=5, Hari=4}


            // ---------- Real-Time Example (Employee Map) -------
// EmployeeId → EmployeeName

class Employee {

    private int id;
    private String name;
    private double salary;

    public Employee(int id, String name, double salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public double getSalary() {
        return salary;
    }
}


// Convert List → Map
import java.util.*;
import java.util.stream.Collectors;

public class StreamExample {

    public static void main(String[] args) {

        List<Employee> employees = Arrays.asList(
                new Employee(1, "Ram", 45000),
                new Employee(2, "Shyam", 60000),
                new Employee(3, "Hari", 75000)
        );

        Map<Integer, String> employeeMap =
                employees.stream()
                        .collect(Collectors.toMap(
                                emp -> emp.getId(),
                                emp -> emp.getName()
                        ));

        System.out.println(employeeMap);
    }
}
    // Output:
    {1=Ram, 2=Shyam, 3=Hari}

                `
                }
            ]
        },
        {
            id: 1,
            title: "real-time examples",
            note: [
                {
                    text1: ``,
                    code1: `//------------- Ex : 1 -----------
import java.util.*;

class User {
    private int id;
    private String name;
    private boolean active;

    // Constructor
    public User(int id, String name, boolean active) {
        this.id = id;
        this.name = name;
        this.active = active;
    }

    // Getter methods
    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public boolean isActive() {
        return active;
    }

    // Optional: toString() for better printing
    @Override
    public String toString() {
        return id + " - " + name + " - " + active;
    }
}

public class StreamUser {

    public static void main(String[] args) {

        List<User> users = Arrays.asList(
                new User(1, "Anand", true),
                new User(2, "Ram", false),
                new User(3, "Shyam", true),
                new User(4, "Hari", false)
        );

        // Stream API usage
        List<User> activeUsers = users.stream()
                .filter(user -> user.isActive())
                // .filter(UserEx2::isActive) // Method Reference
                .toList();

        // Print result
        activeUsers.forEach(System.out::println); // Method Reference
        // activeUsers.forEach(u -> System.out.println(u.toString())); 
    }
}
    

//------------- lognest string -----------
       List<String> words = List.of("ram","elephant", "microservices", "Docker", "spring");

        String longest = words.stream()
                .max(Comparator.comparingInt(String::length))
                .orElse("");

        System.out.println(longest);
        
        //Output: microservices 
        
        //         🧠 Step-by-Step Explanation
        //         1️⃣ words.stream()
        // Convert List → Stream
        // 2️⃣ Comparator.comparingInt(String::length)
        // Compares strings based on length
        // Equivalent to:
        // (s1, s2) -> Integer.compare(s1.length(), s2.length())
        // 3️⃣ .max(...)
        // Finds the maximum element
        // Here: string with maximum length
        // 4️⃣ .orElse("")
        // If list is empty → return "" (default value)
        // Prevents NullPointerException


// ----------- 🔥 1️⃣ Longest Username ------------
String longestName = users.stream()
        .map(User::getName)
        .max(Comparator.comparingInt(String::length))
        .orElse("");

// ----------- 🔥 1️⃣ Longest Username real time ------------
import java.util.*;

class User {
    private int id;
    private String name;

    // Constructor
    public User(int id, String name) {
        this.id = id;
        this.name = name;
    }

    // Getter methods
    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }
}

public class LongestUser {
    public static void main(String[] args) {

        List<User> users = Arrays.asList(
                new User(1, "Ram"),
                new User(2, "Anand"),
                new User(3, "Christopher"),
                new User(4, "Hari")
        );

        // Find longest username
        String longestName = users.stream()
                .map(User::getName)
                .max(Comparator.comparingInt(String::length))
                .orElse("");

        System.out.println("Longest Username: " + longestName);
    }
}
    // ✅ Output
Longest Username: Christopher

// 🧠 Step-by-Step Flow
// 1️⃣ users.stream()
// Convert list → stream

// 2️⃣ map(User::getName)
// Convert:
// User → String (name)

// Intermediate data:
// ["Ram", "Anand", "Christopher", "Hari"]
// 3️⃣ max(Comparator.comparingInt(String::length))
// Compare strings by length
// Return the longest string
// 4️⃣ orElse("")
// If list is empty → return empty string
`
                }
            ]
        },
        {
            id: 1,
            title: "Method Reference :: ",
            note: [
                {
                    interview: `In an interview, explain Method Reference as a Java 8 shorthand for a lambda expression that directly calls an existing method. Use <code>Class::method</code> for static methods, <code>object::method</code> for instance methods, and <code>Class::instanceMethod</code> for methods invoked on each stream element. It improves readability only when the lambda simply calls an existing method.`,
                    definition: `<b>Method Reference</b> uses the <code>::</code> operator to refer to an existing method or constructor without invoking it immediately. It is a <b>compact replacement for a lambda expression</b> when the lambda only passes arguments to an existing method. The referenced method must match the <b>functional interface</b> parameter and return-type requirements.`,
                    text1: `n Java, the double colon :: is known as the Method Reference operator. Introduced in Java 8, it’s a shorthand syntax used to refer to a method without actually invoking it.
          
          Think of it as a cleaner, more readable way to write a Lambda Expression. Instead of describing how to do something, you’re just pointing to an existing method that already does it.
          
          ✅ Simple Definition
Method reference (::) is a shorthand way to call a method using lambda expressions.

          <b>1. How it works</b>
If a lambda expression simply calls an existing method, you can replace the lambda with a method reference.
    Lambda Style: s -> System.out.println(s)
    Method Reference Style: System.out::println
//-----------
    Instead of writing:
name -> name.length()
You can write:
String::length
    
<b>Interview Answer (Perfect)</b>
:: is called method reference in Java. It is used to refer to a method without executing it and is a shorthand for lambda expressions, improving readability and reducing boilerplate code.

<h3>Common Types of Method References</h3>
<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr>
      <th>Type</th>
      <th>Syntax</th>
      <th>Example</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Static Method</td>
      <td>Class::staticMethod</td>
      <td>Math::max</td>
    </tr>
    <tr>
      <td>Instance Method (Specific Object)</td>
      <td>instance::method</td>
      <td>myString::toLowerCase</td>
    </tr>
    <tr>
      <td>Instance Method (Arbitrary Object)</td>
      <td>Class::method</td>
      <td>String::toUpperCase</td>
    </tr>
    <tr>
      <td>Constructor</td>
      <td>Class::new</td>
      <td>ArrayList::new</td>
    </tr>
  </tbody>
</table>

<h3>Lambda vs Method Reference</h3>
<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr>
      <th>Lambda</th>
      <th>Method Reference</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>x -&gt; x.toUpperCase()</td>
      <td>String::toUpperCase</td>
    </tr>
    <tr>
      <td>x -&gt; x.length()</td>
      <td>String::length</td>
    </tr>
    <tr>
      <td>user -&gt; user.getName()</td>
      <td>User::getName</td>
    </tr>
  </tbody>
</table>
    `,
                    code1: `// ----------- Ex : 1 -----------
          import java.util.*;
          public class MethodRef {
              public static void main(String[] args) {
                  List<Integer> nums = Arrays.asList(1, 2, 3);
                  nums.forEach(System.out::println);
              }
          }
          // System.out::println = (x) -> System.out.println(x)

          // 2️⃣ Instance Method of Object
object::method
// Example
String str = "hello";
Runnable r = str::toUpperCase;

// 3️⃣ Instance Method of Class (Most Used)
ClassName::method

// Example
List<String> names = List.of("ram", "shyam");
names.stream()
     .map(String::toUpperCase)
     .forEach(System.out::println);
👉 String::toUpperCase = name -> name.toUpperCase()

// 4️⃣ Constructor Reference
ClassName::new
// ---------- User::new --------
import java.util.*;

class User {
    private String name;

    // Constructor that accepts name
    public User(String name) {
        this.name = name;
    }

    // Getter
    public String getName() {
        return name;
    }

    // toString() for printing
    @Override
    public String toString() {
        return "User{name='" + name + "'}";
    }
}

public class UserDoubleCollonMain {
    public static void main(String[] args) {

        // List of names
        List<String> names = List.of("Ram", "Shyam");

        // Convert names → User objects using constructor reference
        List<User> users = names.stream()
                .map(User::new)
            //  .map(user -> new UserEx1(user)) // generally we will use
                .toList();

        // Print users
        users.forEach(System.out::println);
    }
}


// 👉 Calls constructor new User(name)
// 🔥 Your Example Explained
.map(User::getName)
// 👉 Same as:
.map(user -> user.getName())

Comparator.comparingInt(String::length)
// 👉 Same as:
Comparator.comparingInt(s -> s.length())


//-------------

// 🔥 1️⃣ Simple String Uppercase
// ✅ Lambda
names.stream()
     .map(name -> name.toUpperCase())
     .forEach(System.out::println);

// ✅ Method Reference
names.stream()
     .map(String::toUpperCase)
     .forEach(System.out::println);
// 👉 Same meaning, cleaner with ::


// 🔥 2️⃣ Get Length of Strings
// Lambda
names.stream()
     .map(name -> name.length())
     .forEach(System.out::println);
// Method Reference
names.stream()
     .map(String::length)
     .forEach(System.out::println);

// 🔥 3️⃣ Print Values
// Lambda
names.forEach(name -> System.out.println(name));
// Method Reference
names.forEach(System.out::println);

🔥 4️⃣ Convert String → User Object (Constructor)
// Lambda
.map(name -> new User(name))
// Method Reference
.map(User::new)

🔥 5️⃣ Get Object Property
// Lambda
.map(user -> user.getName())
// Method Reference
.map(User::getName)

🔥 6️⃣ Sorting
// Lambda
users.stream()
     .sorted((u1, u2) -> u1.getName().compareTo(u2.getName()))
     .toList();
// Method Reference
users.stream()
     .sorted(Comparator.comparing(User::getName))
     .toList();

🔥 7️⃣ Filter Example (⚠️ Important)
// Lambda
users.stream()
     .filter(user -> user.isActive())
     .toList();
// Method Reference
users.stream()
     .filter(User::isActive)
     .toList();
          `
                }
            ]
        },
        {
            id: 1,
            title: "Optional",
            note: [
                {
                    interview: `<b>Interview explanation:</b> <b>Optional</b> is a class in the <b>java.util</b> package, introduced in <b>Java 8</b>. It represents a value that may be present or absent, commonly when a lookup has no result. Instead of returning null, a method can return Optional and make callers handle the missing-value case with operations such as map(), orElse(), orElseGet(), orElseThrow(), and ifPresent(). This helps reduce the risk of NullPointerException and avoids repetitive manual null checks. Optional does not eliminate every possible NullPointerException: the Optional reference itself could still be null, and calling get() on an empty Optional throws an exception. It is mainly intended for return values, not fields or parameters.`,
                    definition: `<b>Optional&lt;T&gt;</b> was introduced in <b>Java 8</b> as a container that holds either one non-null value or no value. It makes an absent result explicit, most commonly as a method return type. It does not replace null checks everywhere and is generally not intended for fields or method parameters.`,
                    text1: `<b>Why Optional?</b>
Before Optional, a method often returned <b>null</b> to mean “no result,” leaving callers to remember null checks. Optional makes that possibility visible in the return type. Create a present value with <b>Optional.of(value)</b>, an empty value with <b>Optional.empty()</b>, or safely wrap a possibly-null value with <b>Optional.ofNullable(value)</b>. <b>Optional.of(null)</b> throws NullPointerException.

The Optional class and the methods marked <b>Java 8</b> below arrived in Java 8. Later additions are marked by their Java version. For the examples, assume <code>Optional&lt;String&gt; value = Optional.of("Java")</code> and <code>Optional&lt;String&gt; missing = Optional.empty()</code>.

<div class='table-res' style='display:block;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;'>
<table border="1" cellpadding="8" cellspacing="0" style='width:100%;min-width:1000px;table-layout:auto;'>
  <thead>
    <tr>
      <th>Method</th>
      <th>Definition</th>
      <th>Description</th>
      <th>Syntax</th>
      <th>Example</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><code>empty()</code> (Java 8)</td><td>Creates an empty Optional.</td><td>Use when there is no value to return.</td><td><code>Optional.empty()</code></td><td><code>Optional&lt;String&gt; result = Optional.empty();</code></td></tr>
    <tr><td><code>of(value)</code> (Java 8)</td><td>Creates an Optional containing a non-null value.</td><td>Throws NullPointerException if the argument is null.</td><td><code>Optional.of(value)</code></td><td><code>Optional.of("Java")</code></td></tr>
    <tr><td><code>ofNullable(value)</code> (Java 8)</td><td>Creates an Optional from a possibly-null value.</td><td>Returns empty when the argument is null.</td><td><code>Optional.ofNullable(value)</code></td><td><code>Optional.ofNullable(nullableName)</code></td></tr>
    <tr><td><code>get()</code> (Java 8)</td><td>Returns the contained value.</td><td>Throws NoSuchElementException when empty. Usually prefer a safe alternative such as orElse or orElseThrow.</td><td><code>optional.get()</code></td><td><code>value.get()</code> returns <code>"Java"</code></td></tr>
    <tr><td><code>isPresent()</code> (Java 8)</td><td>Tests whether a value is present.</td><td>Returns true if present, otherwise false. Prefer direct operations such as map, ifPresent, or orElse when possible.</td><td><code>optional.isPresent()</code></td><td><code>missing.isPresent()</code> returns <code>false</code></td></tr>
    <tr><td><code>isEmpty()</code> (Java 11)</td><td>Tests whether no value is present.</td><td>The inverse of isPresent().</td><td><code>optional.isEmpty()</code></td><td><code>missing.isEmpty()</code> returns <code>true</code></td></tr>
    <tr><td><code>ifPresent(action)</code> (Java 8)</td><td>Runs an action when a value is present.</td><td>Does nothing when empty.</td><td><code>optional.ifPresent(Consumer&lt;? super T&gt; action)</code></td><td><code>value.ifPresent(System.out::println)</code></td></tr>
    <tr><td><code>ifPresentOrElse(action, emptyAction)</code> (Java 9)</td><td>Runs one of two actions based on presence.</td><td>Runs the first action with the value, or the second action if empty.</td><td><code>optional.ifPresentOrElse(action, emptyAction)</code></td><td><code>missing.ifPresentOrElse(System.out::println, () -&gt; System.out.println("No value"))</code></td></tr>
    <tr><td><code>filter(predicate)</code> (Java 8)</td><td>Keeps the value only if it matches a test.</td><td>Returns empty if there is no value or the predicate is false.</td><td><code>optional.filter(Predicate&lt;? super T&gt; predicate)</code></td><td><code>value.filter(s -&gt; s.length() &gt; 3)</code></td></tr>
    <tr><td><code>map(mapper)</code> (Java 8)</td><td>Transforms a present value into another value.</td><td>Returns empty when the original is empty or the mapper returns null.</td><td><code>optional.map(Function&lt;? super T, ? extends U&gt; mapper)</code></td><td><code>value.map(String::length)</code></td></tr>
    <tr><td><code>flatMap(mapper)</code> (Java 8)</td><td>Transforms a present value into another Optional.</td><td>Use when the mapping function already returns Optional; avoids nested Optional values.</td><td><code>optional.flatMap(Function&lt;? super T, Optional&lt;U&gt;&gt; mapper)</code></td><td><code>value.flatMap(this::findNickname)</code></td></tr>
    <tr><td><code>or(supplier)</code> (Java 9)</td><td>Supplies an alternative Optional when empty.</td><td>Returns this Optional when present; otherwise invokes the supplier.</td><td><code>optional.or(Supplier&lt;? extends Optional&lt;? extends T&gt;&gt; supplier)</code></td><td><code>missing.or(() -&gt; Optional.of("Fallback"))</code></td></tr>
    <tr><td><code>orElse(other)</code> (Java 8)</td><td>Returns the value or a default value.</td><td>The default expression is evaluated eagerly, even when a value is present.</td><td><code>optional.orElse(other)</code></td><td><code>missing.orElse("Unknown")</code></td></tr>
    <tr><td><code>orElseGet(supplier)</code> (Java 8)</td><td>Returns the value or gets a default from a supplier.</td><td>Evaluates the supplier only when empty; useful for lazy or costly defaults.</td><td><code>optional.orElseGet(Supplier&lt;? extends T&gt; supplier)</code></td><td><code>missing.orElseGet(() -&gt; loadDefaultName())</code></td></tr>
    <tr><td><code>orElseThrow(supplier)</code> (Java 8)</td><td>Returns the value or throws an exception created by a supplier.</td><td>Use to report a missing value with a suitable exception.</td><td><code>optional.orElseThrow(Supplier&lt;? extends X&gt; exceptionSupplier)</code></td><td><code>missing.orElseThrow(() -&gt; new NoSuchElementException("Name not found"))</code></td></tr>
    <tr><td><code>orElseThrow()</code> (Java 10)</td><td>Returns the value or throws NoSuchElementException.</td><td>Convenient no-argument form of orElseThrow.</td><td><code>optional.orElseThrow()</code></td><td><code>value.orElseThrow()</code></td></tr>
    <tr><td><code>stream()</code> (Java 9)</td><td>Converts the Optional to a sequential Stream.</td><td>Produces a one-element stream when present or an empty stream otherwise; useful in stream pipelines.</td><td><code>optional.stream()</code></td><td><code>listOfOptionals.stream().flatMap(Optional::stream)</code></td></tr>
    <tr><td><code>equals(other)</code> (Java 8)</td><td>Checks Optional equality.</td><td>Two Optionals are equal when both are empty or their contained values are equal.</td><td><code>optional.equals(other)</code></td><td><code>value.equals(Optional.of("Java"))</code></td></tr>
    <tr><td><code>hashCode()</code> (Java 8)</td><td>Returns the hash code.</td><td>Uses the contained value's hash code, or zero when empty.</td><td><code>optional.hashCode()</code></td><td><code>value.hashCode()</code></td></tr>
    <tr><td><code>toString()</code> (Java 8)</td><td>Returns a string representation.</td><td>Useful for diagnostics; the exact format is not a stable data format.</td><td><code>optional.toString()</code></td><td><code>missing.toString()</code> returns <code>"Optional.empty"</code></td></tr>
  </tbody>
</table></div>

<h3>Stream methods that return Optional</h3>
These methods belong to <b>Stream</b>, not to <b>Optional</b>. They return an Optional because the stream might be empty.
<div class='table-res' style='display:block;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;'>
<table border="1" cellpadding="8" cellspacing="0" style='width:100%;min-width:900px;table-layout:auto;'>
  <thead>
    <tr>
      <th>Method</th>
      <th>Definition</th>
      <th>Description</th>
      <th>Syntax</th>
      <th>Example</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><code>findFirst()</code></td><td>Returns the first stream element as an Optional.</td><td>Returns empty for an empty stream; respects encounter order.</td><td><code>stream.findFirst()</code></td><td><code>orders.stream().filter(Order::isPending).findFirst()</code></td></tr>
    <tr><td><code>findAny()</code></td><td>Returns any stream element as an Optional.</td><td>Returns empty for an empty stream. In parallel streams, the selected matching element is not guaranteed to be the same each time.</td><td><code>stream.findAny()</code></td><td><code>warehouses.parallelStream().filter(w -&gt; w.availableUnits() &gt; 0).findAny()</code></td></tr>
    <tr><td><code>min(comparator)</code></td><td>Returns the least element according to a Comparator.</td><td>Returns empty when the stream has no elements.</td><td><code>stream.min(comparator)</code></td><td><code>orders.stream().min(Comparator.comparingDouble(Order::total))</code></td></tr>
    <tr><td><code>max(comparator)</code></td><td>Returns the greatest element according to a Comparator.</td><td>Returns empty when the stream has no elements.</td><td><code>stream.max(comparator)</code></td><td><code>orders.stream().max(Comparator.comparingDouble(Order::total))</code></td></tr>
    <tr><td><code>reduce(accumulator)</code></td><td>Combines stream elements into one Optional result.</td><td>Without an identity value, returns empty for an empty stream.</td><td><code>stream.reduce(BinaryOperator&lt;T&gt; accumulator)</code></td><td><code>orders.stream().map(Order::total).reduce(Double::sum)</code></td></tr>
  </tbody>
</table></div>

Prefer <b>orElseGet()</b> when creating the default is expensive or has side effects. Use <b>orElseThrow()</b> when absence is an error. Avoid the <b>isPresent() + get()</b> pattern when a direct Optional operation expresses the same logic. For primitive results, use <b>OptionalInt</b>, <b>OptionalLong</b>, or <b>OptionalDouble</b> to avoid boxing.`,
                    code1: `// Java 17+ complete example. Save as OptionalRealtimeExamples.java
import java.util.Comparator;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.OptionalDouble;
import java.util.stream.Stream;

public class OptionalRealtimeExamples {
    record Address(String city) {}

    record Customer(String id, String email, String name,
                    Optional<Address> primaryAddress) {}

    record Order(String id, String customerEmail, String status, double total) {}

    record Warehouse(String id, int availableUnits) {}

    private static Optional<Customer> findCustomerByEmail(
            List<Customer> customers, String email) {
        return customers.stream()
                .filter(customer -> customer.email().equalsIgnoreCase(email))
                .findFirst();
    }

    private static String loadDefaultDisplayName() {
        return "Guest";
    }

    public static void main(String[] args) {
        List<Customer> customers = List.of(
                new Customer("C-101", "maya@example.com", "Maya",
                        Optional.of(new Address("Pune"))),
                new Customer("C-102", "liam@example.com", "Liam",
                        Optional.empty()));
        List<Order> orders = List.of(
                new Order("O-501", "maya@example.com", "PENDING", 125.0),
                new Order("O-502", "liam@example.com", "PAID", 80.0));
        List<Warehouse> warehouses = List.of(
                new Warehouse("W-01", 0),
                new Warehouse("W-02", 12));

        Optional<Customer> foundCustomer =
                findCustomerByEmail(customers, "maya@example.com");
        Optional<Customer> missingCustomer =
                findCustomerByEmail(customers, "unknown@example.com");

        // --------------- empty() -----------------
        Optional<String> noCoupon = Optional.empty();

        // --------------- of(value) -----------------
        Optional<String> fixedCoupon = Optional.of("SPRING10");

        // --------------- ofNullable(value) -----------------
        String legacyCoupon = null;
        Optional<String> couponFromLegacyCode = Optional.ofNullable(legacyCoupon);

        // --------------- get() -----------------
        String coupon = fixedCoupon.get();

        // --------------- isPresent() -----------------
        boolean hasCustomer = foundCustomer.isPresent();

        // --------------- isEmpty() (Java 11+) -----------------
        boolean customerWasNotFound = missingCustomer.isEmpty();

        // --------------- ifPresent(action) -----------------
        foundCustomer.ifPresent(customer ->
                System.out.println("Found customer: " + customer.name()));

        // --------------- ifPresentOrElse(action, emptyAction) (Java 9+) -----------------
        missingCustomer.ifPresentOrElse(
                customer -> System.out.println(customer.name()),
                () -> System.out.println("Customer was not found"));

        // --------------- filter(predicate) -----------------
        Optional<String> eligibleCoupon =
                Optional.of("SPRING10").filter(code -> code.length() >= 6);

        // --------------- map(mapper) -----------------
        Optional<String> customerName =
                foundCustomer.map(Customer::name);

        // --------------- flatMap(mapper) -----------------
        Optional<String> customerCity = foundCustomer
                .flatMap(Customer::primaryAddress)
                .map(Address::city);

        // --------------- or(supplier) (Java 9+) -----------------
        Optional<Customer> customerOrGuest = missingCustomer.or(() ->
                Optional.of(new Customer("GUEST", "guest@example.com", "Guest",
                        Optional.empty())));

        // --------------- orElse(other) -----------------
        String displayName = customerName.orElse("Guest");

        // --------------- orElseGet(supplier) -----------------
        String lazyDisplayName =
                missingCustomer.map(Customer::name).orElseGet(
                        OptionalRealtimeExamples::loadDefaultDisplayName);

        // --------------- orElseThrow(exceptionSupplier) -----------------
        Customer requiredCustomer = foundCustomer.orElseThrow(
                () -> new NoSuchElementException("Required customer was not found"));

        // --------------- orElseThrow() (Java 10+) -----------------
        Customer customerWithoutCustomException = foundCustomer.orElseThrow();

        // --------------- stream() (Java 9+) -----------------
        List<Customer> customersFromOptionals =
                Stream.of(foundCustomer, missingCustomer)
                        .flatMap(Optional::stream)
                        .toList();

        // --------------- equals(other) -----------------
        boolean sameCustomer = foundCustomer.equals(
                Optional.of(customers.get(0)));

        // --------------- hashCode() -----------------
        int customerHash = foundCustomer.hashCode();

        // --------------- toString() -----------------
        String customerSummary = foundCustomer.toString();

        // --------------- Stream: find a matching customer (filter, findFirst) ---------------
        Optional<Customer> firstMaya = customers.stream()
                .filter(customer -> customer.email().endsWith("@example.com"))
                .filter(customer -> customer.name().startsWith("M"))
                .findFirst();

        // --------------- Stream: flatten customer lookups (Optional.stream, Java 9+) ---------------
        List<String> matchedCustomerNames = List.of(
                        "maya@example.com", "unknown@example.com", "liam@example.com")
                .stream()
                .map(email -> findCustomerByEmail(customers, email))
                .flatMap(Optional::stream)
                .map(Customer::name)
                .toList();

        // --------------- findFirst() — first pending order by encounter order ---------------
        Optional<Order> firstPendingOrder = orders.stream()
                .filter(order -> order.status().equals("PENDING"))
                .findFirst();

        // --------------- findAny() — any warehouse that can fulfill stock (parallel-safe) ---------------
        Optional<Warehouse> anyAvailableWarehouse = warehouses.parallelStream()
                .filter(warehouse -> warehouse.availableUnits() > 0)
                .findAny();

        // --------------- min() — lowest-priced order ---------------
        Optional<Order> cheapestOrder = orders.stream()
                .min(Comparator.comparingDouble(Order::total));

        // --------------- max() — highest-priced order ---------------
        Optional<Order> mostExpensiveOrder = orders.stream()
                .max(Comparator.comparingDouble(Order::total));

        // --------------- reduce() — total revenue; empty if there are no orders ---------------
        Optional<Double> totalRevenue = orders.stream()
                .map(Order::total)
                .reduce(Double::sum);

        // --------------- Stream: calculate the average order total (OptionalDouble) ---------------
        OptionalDouble averageOrderTotal = orders.stream()
                .mapToDouble(Order::total)
                .average();

        // --------------- Stream: find the highest order total (OptionalDouble) ---------------
        OptionalDouble highestOrderTotal = orders.stream()
                .mapToDouble(Order::total)
                .max();

        // Use the example values so this complete main method compiles without unused results.
        System.out.println(noCoupon);
        System.out.println(coupon + ", " + couponFromLegacyCode + ", " + customerWasNotFound);
        System.out.println(eligibleCoupon + ", " + customerCity + ", " + customerOrGuest);
        System.out.println(displayName + ", " + lazyDisplayName + ", " + requiredCustomer);
        System.out.println(customerWithoutCustomException + ", " + customersFromOptionals);
        System.out.println(sameCustomer + ", " + customerHash);
        System.out.println(customerSummary + ", " + firstMaya + ", " + matchedCustomerNames);
        System.out.println(firstPendingOrder + ", " + anyAvailableWarehouse);
        System.out.println(cheapestOrder + ", " + mostExpensiveOrder + ", " + totalRevenue);
        System.out.println(averageOrderTotal + ", " + highestOrderTotal);
    }
}`
                }
            ]
        },
        {
            id: 1,
            section: "Generics",
            title: "Generics",
            note: [
                {
                    interview: `In an interview, explain Generics as a Java feature that allows classes, interfaces, and methods to work with type parameters while providing compile-time type safety. Give a real-time example such as <code>List&lt;String&gt; names</code>, which prevents adding non-String values and removes the need for casting. Also mention that generic type information is erased at runtime by type erasure.`,
                    definition: `<b>Generics</b> allow a class, interface, or method to operate on different data types using a <b>type parameter</b>, such as <code>&lt;T&gt;</code>. They provide <b>compile-time type safety</b>, reduce explicit casting, and improve code reusability. For example, <code>List&lt;String&gt;</code> represents a list that is intended to contain only String objects.`,
                    text1: `<b>Definition of Generics in Java</b>
<b>Generics in Java</b> is a feature that allows you to write <b>classes, interfaces, and methods with a placeholder for types</b>, so that you can use the same code with different data types <b>in a type-safe way</b>.
          <b>Why Use Generics?</b>
    <b>Type Safety</b>: The compiler checks that you’re only adding the correct type of data.
    <b>Elimination of Casts</b>: You don't have to manually convert types (e.g., (String) myValue).
    <b>Code Reusability</b>: You can write a single class or method that works with different types of data while maintaining safety.
    
    Generics = Write code once, use it with any data type (without losing type safety).
    
    Before generics (Java 1.4 and earlier), we used Object type:
List list = new ArrayList();
list.add("Anand");
list.add(10);  // allowed

❌ Problems:
No type safety
Need manual casting
Runtime errors

✅ With Generics (Java 1.5+)
List<String> list = new ArrayList<>();
list.add("Anand");
// list.add(10); ❌ Compile-time error
✔ Type-safe
✔ No casting required
✔ Errors caught at compile time

<b>Basic Syntax</b>
ClassName&lt;T&gt; 
T = Type parameter (can be anything like E, K, V)`,
                    code1: `//------ Example 1: Generic Class ---------
class Box&lt;T&gt; {
    private T value;

    public void setValue(T value) {
        this.value = value;
    }

    public T getValue() {
        return value;
    }
}

//Usage:
Box&lt;String&gt; stringBox = new Box&lt;&gt;();
stringBox.setValue("Hello");

Box&lt;Integer&gt; intBox = new Box&lt;&gt;();
intBox.setValue(100);`
                }
            ]
        },
        {
            id: 1,
            section: "Lambda functions",
            title: "Lambda functions",
            note: [
                {
                    interview: `In an interview, explain a lambda function as a <b>short implementation of a functional interface</b>. It provides the implementation for the interface's single abstract method using syntax such as <code>(parameters) -> expression</code>. A lambda has no separate name and is not a method stored independently; it is treated as an object of the functional interface target type. Real-time examples include filtering employees with <code>employee -&gt; employee.getSalary() &gt; 50000</code> or running a task with <code>() -&gt; sendEmail()</code>.`,
                    definition: `<b>Lambda expression:</b> A lambda is a <b>concise way to implement a functional interface</b>. It describes the parameters, optional body, and behavior without writing a complete anonymous class or named method. The syntax is <code>(parameters) -> expression-or-block</code>, and the target functional interface determines the parameter types and return type. For example, <code>Predicate&lt;Integer&gt; isEven = number -&gt; number % 2 == 0;</code>.`,
                    text1: `Lambda functions in Java are a <b>short way to write anonymous functions (functions without a name).</b> They are mainly used with <b>functional interfaces</b> and introduced in Java 8 to support functional programming.
          
          ✅ Simple Definition
A lambda expression is a concise way to represent a method with <b>no name, no modifier, and no return type declaration.</b>

<b>Why break is Forbidden in Lambdas</b>
Even though <b>list.forEach()</b> feels like a loop, at the language level, it is not.
    Lambdas are just methods: A lambda expression in Java is essentially a compact way of writing an anonymous method (in this case, the <b>accept</b> method of the <b>Consumer</b> interface).

    <b>break</b> requires a native loop: The <b>break</b> (and <b>continue</b>) keywords are strictly designed to control the flow of native language structures like <b>for, while, do-while</b>, and <b>switch</b> blocks.

    No enclosing loop: Because the lambda is just a standalone method body being passed into <b>forEach</b>, there is no actual <b>for</b> or <b>while</b> loop surrounding the <b>break</b> statement for it to exit out of.
    
    <a href="https://github.com/anand-developer01/java-programs/blob/main/BreakInsideLambda.java" target="_blank">cannot use a statement inside a lambda expression.</a>

    (<b>Note</b>: If you use <b>return;</b> inside this lambda, it will compile, but it acts like a <b>continue</b> statement, not a <b>break</b>. It simply exits the current method call for that specific element and moves on to the next one.)
    
    `,
                    code1: `// 🔹------  Basic Syntax -------
(parameters) -> expression
// or
(parameters) -> {
    // multiple statements
}
    
// ---------  Example 1: Without Lambda (Old Way)
Runnable r = new Runnable() {
    @Override
    public void run() {
        System.out.println("Hello");
    }
};
// ----------  Example 2: With Lambda (New Way)
Runnable r = () -> System.out.println("Hello");
`
                }
            ]
        },
        {
            id: 1,
            title: "Functional Interface in Java",
            note: [
                {
                    definition: `<b>Functional interface:</b> An interface with exactly one abstract method (SAM: Single Abstract Method). It can also contain any number of default, static, or private methods. The <code>@FunctionalInterface</code> annotation is optional, but asks the compiler to verify this rule. Functional interfaces are the target types for lambda expressions and method references.`,
                    interview: `<b>Interview question:</b> What is a functional interface in Java, and how is it related to lambda expressions?

<b>Answer:</b> A functional interface has exactly one abstract method, so a lambda expression can provide that method's implementation. It may also declare default, static, or private methods, since those do not add another abstract method. The <code>@FunctionalInterface</code> annotation is optional but makes the compiler report an error if the interface no longer meets the functional-interface rules.

<b>Example:</b>
<pre><code>@FunctionalInterface
interface Calculator {
    int calculate(int first, int second);
}

Calculator add = (first, second) -> first + second;
int result = add.calculate(3, 4); // 7</code></pre>

Java's built-in functional interfaces include <code>Predicate&lt;T&gt;</code>, <code>Function&lt;T, R&gt;</code>, <code>Consumer&lt;T&gt;</code>, and <code>Supplier&lt;T&gt;</code>.`,
                    text1: `A <b>Functional Interface</b> is an interface that contains <b>exactly one abstract method.</b>
        A functional interface can have:
-> Only <b>one abstract method</b>
-> Any number of <b>default</b> or <b>static</b> methods

A Functional Interface in Java is an interface that contains exactly one abstract method.

They are the foundation of functional programming in Java, enabling the use of <b>Lambda expressions</b> and <b>Method references</b>. Because they only have one method, the compiler can easily map a lambda expression directly to that method.

<b>Key Characteristics</b>
    -> <b>Single Abstract Method (SAM)</b>: While they can have any number of <b>default</b> or <b>static</b> methods, they must have exactly one abstract method.

    -> <b>@FunctionalInterface Annotation</b>: This is an optional but highly recommended annotation. It instructs the compiler to verify that the interface has exactly one abstract method, providing a compile-time error if you accidentally add a second one.

    <b>🧠 Why Functional Interfaces?</b>
They are used for:
Lambda expressions
Stream API
Functional programming style in Java

<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr>
      <th>Interface</th>
      <th>Method</th>
      <th>Purpose</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Predicate&lt;T&gt;</code></td>
      <td><code>test(T t)</code></td>
      <td>Returns true/false</td>
    </tr>
    <tr>
      <td><code>Function&lt;T,R&gt;</code></td>
      <td><code>apply(T t)</code></td>
      <td>Converts input to output</td>
    </tr>
    <tr>
      <td><code>Consumer&lt;T&gt;</code></td>
      <td><code>accept(T t)</code></td>
      <td>Takes input, returns nothing</td>
    </tr>
    <tr>
      <td><code>Supplier&lt;T&gt;</code></td>
      <td><code>get()</code></td>
      <td>Returns a value</td>
    </tr>
  </tbody>
</table>

          `,
                    code1: `// --------- Example 1: Functional Interface ---------
          @FunctionalInterface
          interface Greeting {
              void sayHello(String name); // The one abstract method
          }

          public class Main {
              public static void main(String[] args) {
                  // Implementation using a Lambda Expression
                  Greeting g = (name) -> System.out.println("Hello, " + name);
                  
                  g.sayHello("Java Developer");
              }
          }

          // Output:
Hello, Java Developer 

// --------------------- Ex : 2 ---------------------
@FunctionalInterface
interface Calculator {
    int calculate(int a, int b); // single abstract method
}

public class Main {
    public static void main(String[] args) {

        Calculator add = (a, b) -> a + b;
        Calculator multiply = (a, b) -> a * b;

        System.out.println("Addition: " + add.calculate(10, 5));
        System.out.println("Multiplication: " + multiply.calculate(10, 5));
    }
}
    // Output:
Addition: 15
Multiplication: 50
}     `
                }
            ]
        },
        {
            id: 1,
            title: "What is the usage to Consumer interface?",
            note: [
                {
                    text1: `Use Java's Consumer interface to store a lambda expression in a variable: 
          
          <b>Consumer<T></b> is a built-in Functional Interface located in the java.util.function package.
Here is the technical breakdown of what that means in practice:
<b>1. Why is it called a "Functional Interface"?</b>
A functional interface is an interface that has exactly one abstract method. This allows it to be used as the "target type" for <b>Lambda Expressions or Method References</b>.
In the case of Consumer, that single method is:
void accept(T t);

<b>The Internal Code (Simplified) - (Ex : 2)</b>
`,
                    code1: `import java.util.ArrayList; // For ArrayList
import java.util.function.Consumer; // For the Consumer interface

public class Main {
    public static void main(String[] args){
        
        ArrayList<Integer> numbers = new ArrayList<Integer>(); 
        numbers.add(5); 
        numbers.add(9); 
        numbers.add(8); 
        numbers.add(1); 
        
        // This is a Lambda expression being assigned to a Consumer
        Consumer<Integer> method = (n) -> { System.out.println(n); }; 
        numbers.forEach( method ); 
    }
}
// ----------------  The Internal Code (Simplified) Ex : 2  ----------------
// If you were to look at the Java source code, it looks roughly like this:

Java
@FunctionalInterface
public interface Consumer<T> {
    
    // The main method you must implement (usually via Lambda)
    void accept(T t);

    // A default method to chain consumers together
    default Consumer<T> andThen(Consumer<? super T> after) {
        // ... implementation ...
    }
}

// -------------  Functional Interface  --------------
interface FuncInterface 
{ 
    // An abstract function 
    void abstractFun(int x); 
   
    // A non-abstract (or default) function 
    default void normalFun() 
    { 
       System.out.println("Hello"); 
    } 
} 
   
class Test 
{ 
    public static void main(String args[]) 
    { 
        // lambda expression to implement above 
        // functional interface. This interface 
        // by default implements abstractFun() 
        FuncInterface fobj = (int x)->System.out.println(2*x); 
   
        // This calls above lambda expression and prints 10. 
        fobj.abstractFun(5); 
    } 
} 
`
                }
            ]
        },
        {
            id: 1,
            section: "Oops",
            title: "Constructor",
            note: [
                {
                    text1: `A constructor is a special block of code used to <b>initialize objects.</b> It has the same name as the class and does not have a return type, not even void. When you create an object of a class, the constructor is called automatically to set up the initial state of the object.

In Java, a constructor is a block of codes similar to the method. It is called
when an instance of the class is created. At the time of calling constructor,
memory for the object is allocated in the memory.

A constructor in Java is a special member that is called when an object is created. It initializes the new object’s state

A constructor is a specialized block of code designed specifically to <b>initialize a newly created object.</b> It shares the same name as the class and does not have a return type, not even void. When you create an object of a class, the constructor is invoked automatically to set up the initial state of that object.

Whenever you use the new keyword to create an object, at least one constructor is called. It sets up the initial state of the object by assigning values to its instance variables.

<b>Rules of Constructors</b>
To write a constructor in Java, you must follow three strict rules:
  -> The name must match the class name exactly. If your class is <b>Student</b>, your constructor must be <b>Student()</b>.
  -> It cannot have an explicit return type. Unlike methods, constructors do not return values, not even <b>void</b>.
  -> It cannot be abstract, static, final, or synchronized. Constructors are tied directly to object instantiation, so these modifiers do not apply. (They can, however, be <b>public, private, protected</b>, or package-private).
  -> It can accept parameters to initialize object properties.


  <b> Types of Constructors </b>
  -> <b>Default Constructor</b>: A constructor with no parameters. If you don’t define any constructor, Java provides a default one automatically.
  If you do not write any constructor in your class, the Java compiler automatically inserts a hidden, no-argument constructor for you. It initializes all uninitialized instance variables to their default values (<b>0</b> for integers, <b>null</b> for objects, <b>false</b> for booleans).
   <b>Note</b>: It is not necessary to write a constructor for a class because the Java compiler automatically creates a default constructor (a constructor with no arguments) if your class doesn’t have any. 

   Because the default constructor is automatically injected by the Java compiler, it is completely invisible in your <b>.java</b> source code. You will never see it just by reading your code.

However, you can prove it exists and identify it using three different methods, ranging from basic behavior to inspecting the actual compiled machinery.
If you write any constructor, the default constructor disappears

If a class does not contain any constructor and we can still create an object using <b>new ClassName()</b>, then the Java compiler has automatically provided a default constructor.


//---------------- Ex ; 1 ---------------

class Car {
    String model;
}

public class Main {
    public static void main(String[] args) {
        // We never wrote Car(), but this compiles perfectly.
        // This is proof the default constructor is there.
        Car myCar = new Car(); 
    }
}


// -------------- Ex : 2 --------------
class Car {
    String model;
    
    Car(String model) {
        this.model = model;
    }
}

public class Main {
    public static void main(String[] args) {
        Car myCar = new Car(); 
    }
}
 //because Java no longer generates the default constructor.
ERROR! 
Main.java:15: error: constructor Car in class Car cannot be applied to given types;
        Car myCar = new Car(); 
                    ^
  required: String
  found:    no arguments
  reason: actual and formal argument lists differ in length
1 error

ar myCar = new Car("BMW");   // ✅ Correct

  -> <b>Parameterized Constructor</b>: A constructor that takes arguments to initialize an object with specific values.
It accepts arguments so you can dynamically assign different values to different objects the moment they are created.

  -> <b>Copy Constructor</b>: A constructor that creates a new object as a copy of an existing object (not built-in in Java, but can be implemented manually). 

  -> <b> No-Argument Constructor </b>: A constructor that takes no parameters, often used to create objects with default values.
  This is a constructor you write yourself that takes no parameters. It is useful when you want to set specific default values for all objects of that class upon creation.

  -> <b>Constructor Overloading</b>: Having multiple constructors in the same class with different parameter lists (number or type of parameters).
  Just like methods, constructors can be overloaded. This means you can have <b>multiple constructors in the same class</b>, as long as their parameter lists (the number, type, or order of parameters) are different. This gives users of your class flexibility in how they create objects.

  -> <b>Chained Constructor (The this() method) - Constructor Chaining</b>: A constructor that calls another constructor in the same class using <b>this()</b> or in the parent class using <b>super()</b>.
  When you have overloaded constructors, they often share similar initialization logic. To avoid repeating code, one constructor can call another constructor within the same class using <b>this()</b>.
  <b>this()</b> → call another constructor in the same class
  <b>super()</b> → call a constructor in the parent class

  -> <b>The Private Constructor (The Pattern Enforcer)</b>
While constructors are usually <b>public</b>, marking a constructor <b>private</b> strictly forbids other classes from using the <b>new</b> keyword to create an object of this class.
A <b>private constructor</b> is a constructor that cannot be accessed outside its own class.
A private constructor is a constructor restricted by the private access modifier. This means it can only be called from within the same class where it is defined.

    <b>Purpose</b>: Used primarily to control how and when objects are created. It is the backbone of two common scenarios:
        -> Utility Classes: Classes that only contain <b>static</b> helper methods (<b>like java.lang.Math</b>). You don't want anyone instantiating a "Math" object, so you make the constructor private.
        -> The Singleton Pattern: When you need to guarantee that only one single instance of a class can ever exist in your entire application (like a central configuration manager).


    <b>Why Do We Use Private Constructors?</b>
    Private constructors are commonly used in:
    <b> -> Singleton Pattern</b>: To ensure that only one instance of a class is created and provide a global point of access to it.
    The most frequent use of a private constructor is to ensure that only one instance of a class exists throughout the application. By making the constructor private, you prevent other classes from using the new keyword to create instances.
    <b> -> Utility Classes </b>: To prevent instantiation of classes that only contain static methods and fields (like java.lang.Math).
    If a class contains only static methods or static constants (often called a "Utility" or "Helper" class), you don't want anyone to create an instance of it. Adding a private constructor ensures the class cannot be instantiated accidentally.
    <b> -> Factory Method Pattern</b>: To delegate the instantiation logic to a separate method.
    When you want to control the object creation process, you can make the constructor private and provide a public static method (a factory method) that returns an instance of the class. This allows you to perform validation, return cached instances, or return subclasses without changing the client code.
    <b> -> Preventing Object Creation</b>: To prevent the creation of objects of a class that is not meant to be instantiated.

    <b>Real-Time Java Examples</b>
Java uses private constructors in many classes:
-> java.lang.Math — prevents creating Math objects.
-> java.util.Collections — contains only static utility methods.
-> java.util.Arrays — helper methods for arrays.

    A private constructor in Java restricts object creation from outside the class. It is mainly used to implement the Singleton pattern, create utility classes with only static methods, control object creation through factory methods, and prevent instantiation of a class. The constructor can still be accessed from within the same class, allowing the class to manage how and when its objects are created.

<a href="https://github.com/anand-developer01/java-programs/blob/main/PrivateConstructor.java" target="_blank">Private Constructor</a>
`,
                    code1: `// ----------------- Ex : 1 ----------------
          class Student {
    String name;

    // Constructor
    Student(String name) {
        this.name = name;
    }

    void display() {
        System.out.println("Name: " + name);
    }

    public static void main(String[] args) {
        Student s1 = new Student("Vishnu");
        s1.display();
    }
}

// Output:
// Name: Vishnu  


// ------------------The Default Constructor ----------------
public class Car {
    String brand;
    int year;

    public static void main(String[] args) {
        // We didn't write a constructor, but we can still create the object
        Car myCar = new Car(); 
        System.out.println(myCar.brand); // Output: null
    }
}
    // Output:
// null


//---------------- default constructor No manual ---------------

class Car {
String model;
}

public class Main {
public static void main(String[] args) {
// We never wrote Car(), but this compiles perfectly.
// This is proof the default constructor is there.
Car myCar = new Car();
}
}


// --------------default constructor Manual defined --------------
class Car {
String model;

Car(String model) {
this.model = model;
}
}

public class Main {
public static void main(String[] args) {
Car myCar = new Car();
}
}
//because Java no longer generates the default constructor.
ERROR!
Main.java:15: error: constructor Car in class Car cannot be applied to given types;
Car myCar = new Car();
^
required: String
found: no arguments
reason: actual and formal argument lists differ in length
1 error

ar myCar = new Car("BMW"); // ✅ Correct


// ------------------ Parameterized Constructor ----------------
public class Car {
    String brand;
    int year;

    // Parameterized constructor
    public Car(String b, int y) {
        brand = b;
        year = y;
    }

    public static void main(String[] args) {
        Car honda = new Car("Honda", 2018);
        Car toyota = new Car("Toyota", 2022);
    }
}
    // Output:
// No output, but two Car objects are created with specified brand and year
          
// ------------------ No-Argument Constructor ----------------
public class Car {
    String brand;
    int year;

    // User-defined no-argument constructor
    public Car() {
        brand = "Unknown Brand";
        year = 2023;
        System.out.println("Car object created!");
    }
}
    // Output:
// Car object created!
          

// ------------------ Constructor Overloading ----------------
public class User {
    String username;
    String email;
    int age;

    // Constructor 1: Only username provided
    public User(String username) {
        this.username = username;
        this.email = "Not provided";
    }

    // Constructor 2: Username and email provided
    public User(String username, String email) {
        this.username = username;
        this.email = email;
    }

    // Constructor 3: All details provided
    public User(String username, String email, int age) {
        this.username = username;
        this.email = email;
        this.age = age;
    }
}
    // Output:  


// ------------------ Copy Constructor (this()) ----------------    
// Copy constructor is not built-in in Java, but you can implement it manually. It creates a new object as a copy of an existing object.
// 
import java.io.*;

class Geeks{
    
    // data members of the class
    String name;
    int id;

    // Parameterized Constructor
    Geeks(String name, int id)
    {
        this.name = name;
        this.id = id;
    }

    // Copy Constructor
    Geeks(Geeks obj2)
    {
        this.name = obj2.name;
        this.id = obj2.id;
    }
}

class GFG {
    public static void main(String[] args)
    {
        // This would invoke the parameterized constructor
        System.out.println("First Object");
        Geeks geek1 = new Geeks("Sweta", 68);
        System.out.println("GeekName: " + geek1.name
                           + " and GeekId: " + geek1.id);

        System.out.println();

        // This would invoke the copy constructor
        Geeks geek2 = new Geeks(geek1);
        System.out.println(
            "Copy Constructor used Second Object");
        System.out.println("GeekName: " + geek2.name
                           + " and GeekId: " + geek2.id);
    }
}
    // Output:
First Object
GeekName: Sweta and GeekId: 68

Copy Constructor used Second Object
GeekName: Sweta and GeekId: 68

// ------------------Copy Constructor (2) ----------------

class Employee {
    int id;
    String name;

    Employee(int id, String name) {
        this.id = id;
        this.name = name;
    }

    // Copy Constructor
    Employee(Employee e) {
        this.id = e.id;
        this.name = e.name;
    }

    void display() {
        System.out.println(id + " " + name);
    }
}

public class Main {
    public static void main(String[] args) {

        Employee e1 = new Employee(101, "Anand");

        // Copying e1 into e2
        Employee e2 = new Employee(e1);

        e2.display();
    }
}
    // Output:
101 Anand


// ------------------Copy Constructor (super()) ----------------
// 




// ------------------ Chained Constructor Using this() ----------------

class Employee {

    Employee() {
        this(101);
        System.out.println("Default Constructor");
    }

    Employee(int id) {
        this(id, "Anand");
        System.out.println("One Parameter Constructor");
    }

    Employee(int id, String name) {
        System.out.println(id + " " + name);
    }
}

public class Main {
    public static void main(String[] args) {
        new Employee();
    }
}
// Output
// 101 Anand
// One Parameter Constructor
// Default Constructor

// Execution flow:
// Employee()
//     ↓
// Employee(int)
//     ↓
// Employee(int, String)


// ----------------- Chained Constructor Using super() ------------------
class Person {

    Person() {
        System.out.println("Person Constructor");
    }
}

class Employee extends Person {

    Employee() {
        super();
        System.out.println("Employee Constructor");
    }
}

public class Main {
    public static void main(String[] args) {
        new Employee();
    }
}
// Output
// Person Constructor
// Employee Constructor

// ----------------- The Private Constructor (The Pattern Enforcer) ------------------

// Removed 'public' here so it can live happily inside Main.java
class ConfigManager {

    private static ConfigManager singleInstance = new ConfigManager();

    private String databaseUrl;
    private int maxConnections;

    private ConfigManager() {
        this.databaseUrl = "jdbc:mysql://localhost:3306/mydb";
        this.maxConnections = 10;
        System.out.println("--- ConfigManager Initialized! ---");
    }

    public static ConfigManager getInstance() {
        return singleInstance;
    }

    public String getDatabaseUrl() {
        return databaseUrl;
    }

    public void setDatabaseUrl(String databaseUrl) {
        this.databaseUrl = databaseUrl;
    }

    public int getMaxConnections() {
        return maxConnections;
    }

    public void setMaxConnections(int maxConnections) {
        this.maxConnections = maxConnections;
    }
}

// The main class that runs the program
public class Main {
    public static void main(String[] args) {
        
        ConfigManager config1 = ConfigManager.getInstance();
        ConfigManager config2 = ConfigManager.getInstance();

        System.out.println("Are config1 and config2 the same object? " + (config1 == config2));
        System.out.println("Default DB URL: " + config1.getDatabaseUrl());

        config1.setDatabaseUrl("jdbc:postgresql://live-server:5432/production_db");
        System.out.println("Updated DB URL (read from config2): " + config2.getDatabaseUrl());
    }
}

//output:
// --- ConfigManager Initialized! ---
// Are config1 and config2 the same object? true
// Default DB URL: jdbc:mysql://localhost:3306/mydb
// Updated DB URL (read from config2): jdbc:postgresql://live-server:5432/production_db
  

// ------------------- Ex Practical Example ----------------

class Emp {
    String id;
    String name;
    Emp(){
        System.out.println("Constructor");
    }
    
    Emp(String id, String name){
        this.id = id;
        this.name = name;
        System.out.println("Param Constructor");
    }
    
    public String getEmp(){
        return "Ram";
    }
    
    public String getFullEmp(){
        return this.id + this.name;
    }
}

public class Main {
    public static void main(String[] args){
        Emp ob1 = new Emp("9", "Vamshi");
        System.out.println(ob1.getEmp());
        System.out.println(ob1.getFullEmp());
    }
}

// Output:
// Param Constructor
// Ram
// 9Vamshi

//It didn't print "Constructor" because of how you created your object in the // \`main// \` method:
// \`Emp ob1 = new Emp("9", "Vamshi");// \`

// When you use the new keyword and pass arguments inside the parentheses \`("9", "Vamshi")\`, Java looks at those arguments and finds the exact constructor that matches them. Because you passed two Strings, Java executed the Parameterized Constructor and completely ignored the No-Argument Constructor.
// A constructor only runs if you specifically call it.
// How to make it print

// If you want to see "Constructor" print to the console, you have two options:
// This calls the No-Argument Constructor
    Emp ob2 = new Emp();

`
                }
            ]
        },

        {
            id: 1,
            title: "Java static Keyword - Complete Tutorial",
            note: [
                {
                    interview: `<b>Interview answer:</b> The <code>static</code> keyword creates <b>class-level members</b>. Static variables, methods, blocks, and nested classes belong to the class definition rather than to a particular object. Static variables have one shared copy; static methods are called through the class name and cannot directly access instance members or use <code>this</code> or <code>super</code>. For example, <code>Car.count</code> tracks the total number of Car objects. Instance methods can access both static and instance members, while static methods can directly access only static members.`,
                    definition: `<b>static</b> is a Java keyword used to create <b>class-level variables, methods, blocks, imports, and nested classes</b>. A static member belongs to the class and is shared by all objects of that class. Static members are loaded through the class rather than through an object and are accessed using the <code>ClassName.memberName</code> syntax where possible.`,
                    text1: `<b>1. What is static in Java?</b>
The <code>static</code> keyword creates class-level variables, methods, blocks, and nested classes.

A <b>static member belongs to the class rather than to an individual object</b>.

<b>Important points</b>
<b>1.</b> Static members are shared among all objects.
<b>2.</b> Static members can be used without creating an object.
<b>3.</b> Static members are normally accessed through the class name.
<b>4.</b> Static members are initialized when the class is initialized.

<b>2. Static Variable vs Instance Variable</b>
An <b>instance variable</b> creates a separate copy for every object.

<pre><code>class Car {
    String color;
    int count = 0;

    Car(String color) {
        this.color = color;
        count++;
    }
}</code></pre>

Creating three Car objects gives three separate <code>count</code> copies. If each constructor increments its own copy, every object's <code>count</code> is 1.

A <b>static variable</b> creates only one copy shared by every object.

<pre><code>class Car {
    String color;
    static int count = 0;

    Car(String color) {
        this.color = color;
        count++;
    }
}</code></pre>

Creating three Car objects increments the same <code>count</code> from 0 to 3. The preferred access form is <code>Car.count</code>.

<b>3. Static Method</b>
A static method belongs to the class and can be called without creating an object.

<pre><code>class Car {
    static int count = 0;

    static void showCount() {
        System.out.println("Total Cars: " + count);
    }
}

Car.showCount();</code></pre>

<b>Static method rules</b>
<b>1.</b> It can directly access static variables.
<b>2.</b> It can directly call other static methods.
<b>3.</b> It cannot directly access instance variables.
<b>4.</b> It cannot directly call instance methods.
<b>5.</b> It cannot use <code>this</code> or <code>super</code>.

<b>4. Why can't a static method access instance variables directly?</b>
An instance variable belongs to a particular object, while a static method belongs to the class. Java does not know which object's instance variable should be accessed.

<pre><code>class Car {
    String color = "Red";

    static void showColor() {
        // System.out.println(color); // Compilation error
    }
}</code></pre>

The instance variable can be accessed by passing an object reference:

<pre><code>static void showColor(Car car) {
    System.out.println(car.color);
}

Car.showColor(new Car());</code></pre>

<b>5. Why can't <i>this</i> or <i>super</i> be used inside a static method?</b>
<code>this</code> refers to the current object, and a static method does not run for a particular object. <code>super</code> also depends on an instance hierarchy and cannot be used from static context. Therefore, neither keyword is allowed in a static method or static block.

<b>6. Static vs Instance Members</b>
<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr><th>Feature</th><th>Static Member</th><th>Instance Member</th></tr>
  </thead>
  <tbody>
    <tr><td>Belongs to</td><td>Class</td><td>Object</td></tr>
    <tr><td>Memory copy</td><td>One shared copy</td><td>Separate copy for every object</td></tr>
    <tr><td>Object required</td><td>No</td><td>Yes</td></tr>
    <tr><td>Preferred access</td><td><code>ClassName.member</code></td><td><code>objectReference.member</code></td></tr>
    <tr><td><code>this</code> keyword</td><td>Not allowed</td><td>Allowed</td></tr>
    <tr><td>Access instance variables</td><td>No direct access</td><td>Yes</td></tr>
    <tr><td>Access static variables</td><td>Yes</td><td>Yes</td></tr>
  </tbody>
</table>

<b>7. Types of Static Members</b>
<b>1.</b> Static variables
<b>2.</b> Static methods
<b>3.</b> Static blocks
<b>4.</b> Static nested classes

<b>Static variable</b>
A static variable has one shared value for every instance of the class.

<pre><code>class Employee {
    static String companyName = "ABC Technologies";
    String employeeName;
}</code></pre>

<b>Static method</b>
A static method belongs to the class and is not an instance operation.

<pre><code>static int calculateTax(int salary) {
    return salary * 10 / 100;
}</code></pre>

<b>Static block</b>
A static block executes once when the class is initialized. It is commonly used to initialize static configuration or static resources.

<pre><code>class DatabaseConfig {
    static String url;

    static {
        url = "jdbc:mysql://localhost:3306/app";
        System.out.println("Static block executed");
    }
}</code></pre>

Static blocks execute before <code>main()</code>, before static variable values are used, and before objects are created. Multiple static blocks execute in their written order.

<b>Static nested class</b>
A static nested class is associated with the outer class rather than an outer object. It can access only static members of the outer class directly.

<pre><code>class Outer {
    static class Result {
        int value;
    }
}

Outer.Result result = new Outer.Result();</code></pre>

<b>8. Static Import</b>
A static import allows static fields or methods to be used without repeatedly writing the class name.

<pre><code>import static java.lang.Math.sqrt;
import static java.lang.Integer.MAX_VALUE;

double result = sqrt(16); // 4.0
int maximum = MAX_VALUE;</code></pre>

Static import should be used carefully because excessive static imports can make it unclear which class owns a method or field.

<b>9. Common Interview Questions</b>
<b>Question:</b> What is the output?

<pre><code>class Car {
    static int count = 0;

    Car() {
        count++;
    }
}

public class Main {
    public static void main(String[] args) {
        Car a = new Car();
        Car b = new Car();
        Car c = new Car();

        System.out.println(a.count);
        System.out.println(Car.count);
    }
}</code></pre>

<b>Output:</b>
<pre><code>3
3</code></pre>

Accessing <code>count</code> through <code>a</code> works, but Java style recommends <code>Car.count</code> because count is static.

<b>Question:</b> Can a static method access instance members through an object?

<b>Answer:</b> Yes, but only when it receives or creates an object reference. It cannot access an instance member directly from the static context.

<pre><code>static void showColor(Car car) {
    System.out.println(car.color);
}</code></pre>

<b>10. Interview Memory Rule</b>
<b>Instance variable:</b> one copy per object.
<b>Static variable:</b> one shared copy for the class.
<b>Instance method:</b> can directly access static and instance members.
<b>Static method:</b> can directly access static members only.
<b>Static block:</b> executes once when the class is initialized.
<b>Static nested class:</b> does not require an instance of the outer class.`,
                    code1: `// -------------------- 1. Instance Variable --------------------
class InstanceCounter {
    int count = 0;

    InstanceCounter() {
        count++;
    }
}

InstanceCounter first = new InstanceCounter();
InstanceCounter second = new InstanceCounter();
InstanceCounter third = new InstanceCounter();

System.out.println(first.count);  // 1
System.out.println(second.count); // 1
System.out.println(third.count);  // 1

// -------------------- 2. Static Variable --------------------
class StaticCounter {
    static int count = 0;

    StaticCounter() {
        count++;
    }
}

StaticCounter one = new StaticCounter();
StaticCounter two = new StaticCounter();
StaticCounter three = new StaticCounter();

System.out.println(StaticCounter.count); // 3

// -------------------- 3. Static Method --------------------
class Car {
    static int count = 0;

    String color;

    Car(String color) {
        this.color = color;
        count++;
    }

    static void showCount() {
        System.out.println("Total cars: " + count);
    }

    static void showColor(Car car) {
        System.out.println("Color: " + car.color);
    }
}

Car redCar = new Car("Red");
Car blueCar = new Car("Blue");

Car.showCount();          // Total cars: 2
Car.showColor(redCar);    // Color: Red

// -------------------- Static Method Error --------------------
class InvalidStaticExample {
    String color = "Red";

    // The following code would fail to compile:
    // static void showColor() {
    //     System.out.println(color); // No object context
    // }

    // Correct static method
    static void showColor(InvalidStaticExample car) {
        System.out.println(car.color);
    }
}

// -------------------- 4. Static Block --------------------
class DatabaseConfig {
    static String url;
    static int retryCount;

    static {
        url = "jdbc:mysql://localhost:3306/app";
        retryCount = 3;
        System.out.println("Static block executed");
    }

    static void printConfig() {
        System.out.println(url);
        System.out.println("Retries: " + retryCount);
    }
}

DatabaseConfig.printConfig();

// Output:
// Static block executed
// jdbc:mysql://localhost:3306/app
// Retries: 3

// -------------------- 5. Static Nested Class --------------------
class Outer {
    static int departmentId = 10;

    static class EmployeeResult {
        static String status = "ACTIVE";

        void printDepartment() {
            System.out.println("Department: " + departmentId);
        }
    }
}

Outer.EmployeeResult result = new Outer.EmployeeResult();
result.printDepartment(); // Department: 10
System.out.println(Outer.EmployeeResult.status); // ACTIVE

// -------------------- 6. Static Import --------------------
import static java.lang.Math.sqrt;
import static java.lang.Math.pow;

System.out.println(sqrt(25));       // 5.0
System.out.println(pow(2, 3));      // 8.0

// -------------------- 7. Interview Output Question --------------------
class Test {
    static int x = 10;

    Test() {
        x += 5;
    }
}

Test test1 = new Test();
Test test2 = new Test();

System.out.println(test1.x); // 20

// -------------------- 8. Main Method --------------------
// public static void main(String[] args)
//
// public: JVM can access the method
// static: JVM can call it without creating an object
// void: main performs work and does not return a value
// String[] args: receives command-line arguments
//
// Therefore, the JVM can start an application from the class directly.
`
                }
            ]
        },
        {
            id: 1,
            title: "Why is the main method static?",
            note: [
                {
                    text1: `Because the object is not required to call the static method.  
If we make the main method non-static, JVM will have to create its object first and then call main() method which 
will lead to the extra memory allocation. 
You can write the main method in your program without the static modifier, the program gets compiled without 
compilation errors.  
But, at the time of execution JVM does not consider this new method (without static) as the entry point of the 
program.  It searches for the main method which is public, static, with return type void, and a String array as an 
argument. 
If such a method is not found, a run time error is generated. 

<span style="color:red">Error: Main method is not static in class Sample, please define the main method as − public static void main(String[] 
args) </span>`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Can we declare the main () method as final in Java?",
            note: [
                {
                    text1: `Yes, we can declare the main () method as final in Java. The compiler does not throw any error. 
• If we declare any method as final by placing the final keyword then that method becomes the final method. 
• The main use of the final method in Java is they are not overridden. 
• We cannot override final methods in subclasses. 
• If we are using inheritance and we need some methods not to overridden in subclasses then we need to 
make it final so that those methods can't be overridden by subclasses. 
• We can access final methods in the subclass but we cannot override final methods.`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Inheritance",
            note: [
                {
                    text1: `Inheritance is an Object-Oriented Programming (OOP) concept in Java where one class acquires the properties (variables) and behaviors (methods) of another class using the extends keyword.
          Inheritance means one class can extend to another class. So that the codes can be reused from one class to another 
class. The existing class is known as the Super class whereas the derived class is known as a sub class.
          It allows:
        -> Code reusability
        -> Method overriding
        -> Establishing an "is-a" relationship between classes

        🔹 Simple Definition (Interview Ready)
        Inheritance is the mechanism by which one class (child class) can inherit the properties and methods of another class (parent class) in Java.

        Types of Inheritance in Java:
        1️⃣ Single Inheritance:

        2️⃣ Multilevel Inheritance:

        3️⃣ Hierarchical Inheritance:

        4️⃣ Multiple Inheritance ❌ (Not supported with classes)
          Java does NOT support multiple inheritance with classes to avoid the Diamond Problem (ambiguity)
        
        
        
        In Java, every class <b>implicitly extends</b> the <b>java.lang.Object</b> class if it does not explicitly extend another class. This means that even if you don’t write  <b>extends Object </b>, your class automatically inherits all the methods of  <b>Object</b>, such as:<b> Ex: 5</b>

toString()
equals(Object obj)
hashCode()
getClass()
clone()
finalize()  `,
                    code1: `
          1️⃣ Single Inheritance:
class Vehicle {
    void start() {
        System.out.println("Vehicle starts");
    }
}

class Car extends Vehicle {
    void drive() {
        System.out.println("Car drives");
    }
}

public class Main {
    public static void main(String[] args) {
        Car c = new Car();
        c.start();   // inherited method
        c.drive();   // own method
    }
}
// ---Output:-- 
// Vehicle starts
// Car drives


          2️⃣ Multilevel Inheritance:
class Animal {
    void eat() {
        System.out.println("Animal eats");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Dog barks");
    }
}

class Puppy extends Dog {
    void weep() {
        System.out.println("Puppy weeps");
    }
}

public class Main {
    public static void main(String[] args) {
        Puppy p = new Puppy();
        p.eat();
        p.bark();
        p.weep();
    }
}
// --- Output ----
// Animal eats
// Dog barks
// Puppy weeps



          3️⃣ Hierarchical Inheritance:
// Parent class
class Animal {
    void eat() {
        System.out.println("Animal eats food");
    }
}

// Child class 1
class Dog extends Animal {
    void bark() {
        System.out.println("Dog barks");
    }
}

// Child class 2
class Cat extends Animal {
    void meow() {
        System.out.println("Cat meows");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();
        d.bark();

        Cat c = new Cat();
        c.eat();
        c.meow();
    }
}
// ---- Output ---:
// Animal eats food
// Dog barks
// Animal eats food
// Cat meows

//--------------- Ex : 5 ---------------
class MyClass {
    // No explicit extends
}

public class Main {
    public static void main(String[] args) {
        MyClass obj = new MyClass();
        System.out.println(obj.toString());  // Inherited from Object
    }
}

`
                }
            ]
        },
        {
            id: 1,
            title: "Can you use this() and super() both in a constructor?",
            note: [
                {
                    text1: `No, because this() and super() must be the first statement in the class constructor. 
• this() is used to call default/parameterized constructor of same class. it should be first statement inside 
constructor. 
• super() is used to call default/parameterized constructor of base class. it should be first statement inside 
constructor. 
so this() and super() both are used for constructor call but both want to execute at first. That’s why it'll show 
compiler error like: 
error: call to this must be first statement in constructor this(); or 
error: call to this must be first statement in constructor super(); `,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "super Keyword",
            note: [
                {
                    interview: `<b>Interview answer:</b> The <code>super</code> keyword refers to the immediate parent (superclass) of a subclass. It has three main uses: <code>super()</code> calls a parent constructor, <code>super.member</code> accesses a hidden parent field, and <code>super.method()</code> calls a parent method even when it is overridden.
<br/><br/><b>Important points:</b>
<br/>• Java automatically inserts <code>super()</code> as the first statement of a constructor if it is not written.
<br/>• <code>super()</code> must be the first statement and cannot be combined in the same constructor with <code>this()</code>.
<br/>• <code>super</code> refers only to the immediate parent, not a grandparent shortcut.
<br/>• <code>super</code> cannot be used in static context.
<br/>• Private parent members cannot be accessed with <code>super</code> because they are not inherited.
<br/>• <code>super</code> is mainly used for constructor reuse and adding child behavior while still calling parent behavior.`,
                    definition: `<b>super Keyword</b>
<br/>In Java, <code>super</code> is a reference keyword that refers to the immediate parent class object.
<br/><br/>It is used to:
<br/>1. Call a parent constructor using <code>super(...)</code>.
<br/>2. Access a parent variable using <code>super.variableName</code>.
<br/>3. Call a parent method using <code>super.methodName(...)</code>.`,
                    text1: `<b>1. Why do we use super?</b>
A child class inherits functionality from a parent class. Sometimes the child also needs to:
<br/>• initialize parent fields;
<br/>• access a parent field hidden by a child field;
<br/>• call a parent method before or after adding child behavior.

<b>2. super() - Call Parent Constructor</b>
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
class Employee {
    Employee(String name) {
        System.out.println("Employee constructor: " + name);
    }
}

class Manager extends Employee {
    Manager(String name) {
        super(name); // calls Employee(String name)
    }
}
</pre>

When <code>Manager</code> is created, Java must also construct the parent <code>Employee</code> first. A parent constructor call is placed at the beginning of the child constructor.

<b>Rules for super():</b>
<br/>• It must be the first executable statement in the constructor.
<br/>• It can call only the immediate parent constructor.
<br/>• A constructor cannot use both <code>super()</code> and <code>this()</code>.
<br/>• If no <code>super(...)</code> is written, Java automatically calls <code>super()</code>, the parent no-argument constructor.

<b>Example of automatic super():</b>
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
class Parent {
    Parent() {
        System.out.println("Parent constructor");
    }
}

class Child extends Parent {
    Child() {
        // Java inserts super(); as the first statement
        System.out.println("Child constructor");
    }
}
</pre>

<b>3. super.variable - Access Hidden Parent Field</b>
A child field can have the same name as a parent field. <code>super</code> explicitly accesses the parent field.

<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
class Person {
    String name = "Parent Name";
}

class Employee extends Person {
    String name = "Employee Name";

    void printNames() {
        System.out.println(name);       // Employee field
        System.out.println(super.name); // Person field
    }
}
</pre>

<b>Interview caution:</b> Field hiding is allowed, but it can make code confusing. Many designs prefer private fields and getter methods rather than using two variables with the same name.

<b>4. super.method() - Call Overridden Parent Method</b>
When a child overrides a parent method, <code>super.method()</code> calls the parent implementation.

<b>Real-time example:</b> Every payment type must perform validation, but each payment type also adds its own processing.

<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
class Payment {
    void validate() {
        System.out.println("Validating payment details");
    }
}

class UpiPayment extends Payment {
    @Override
    void validate() {
        super.validate(); // reuse parent validation
        System.out.println("Validating UPI PIN");
    }
}
</pre>

<b>5. super Is Not for Static Context</b>
<code>super</code> refers to an instance of the parent class. Therefore, it cannot be used in static methods or static blocks.

<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
class Parent {
    void display() {
        System.out.println("Parent");
    }
}

class Child extends Parent {
    static void invalidExample() {
        // super.display(); // Compile error: cannot use super in static context
    }
}
</pre>

<b>6. super vs this</b>
<div class='table-res' style='display:block;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;'>
<table border='1' cellpadding='8' cellspacing='0' style='width:100%;min-width:520px;table-layout:auto;'>
<thead><tr><th>Keyword</th><th>Refers to</th><th>Main Uses</th></tr></thead>
<tbody>
<tr><td><code>this</code></td><td>Current class object</td><td>Access current fields/methods or call another constructor</td></tr>
<tr><td><code>super</code></td><td>Immediate parent class object</td><td>Call parent constructor, access hidden field, or call overridden method</td></tr>
</tbody>
</table></div>

<b>Rules:</b>
<br/>• <code>this()</code> calls a constructor of the current class.
<br/>• <code>super()</code> calls a constructor of the parent class.
<br/>• Both constructors calls must be the first statement.
<br/>• <code>this()</code> and <code>super()</code> cannot appear together in the same constructor.

<b>7. Real-Time Example: Employee and Manager</b>
The parent employee sets a common employee ID and salary. The manager extends it and adds department information while reusing employee data.`,
                    code1: `// --------------- Complete super keyword example ---------------
class Employee {
    String name;
    double salary;

    Employee(String name, double salary) {
        this.name = name;
        this.salary = salary;
        System.out.println("Employee created");
    }

    void showDetails() {
        System.out.println("Employee: " + name);
        System.out.println("Salary: " + salary);
    }
}

class Manager extends Employee {
    String department;

    Manager(String name, double salary, String department) {
        super(name, salary); // 1. Call parent constructor
        this.department = department;
    }

    @Override
    void showDetails() {
        super.showDetails(); // 2. Call parent method
        System.out.println("Department: " + department);
    }

    void printParentName(String name) {
        super.name = name; // 3. Access parent field
        System.out.println("Manager name updated: " + super.name);
    }
}

public class SuperKeywordExample {
    public static void main(String[] args) {
        Manager manager =
                new Manager("Anand", 75000, "Engineering");

        manager.showDetails();
        manager.printParentName("Anand Kumar");
    }
}

// Output:
// Employee created
// Employee: Anand
// Salary: 75000.0
// Department: Engineering
// Manager name updated: Anand Kumar`
                }
            ]
        },
        {
            id: 1,
            title: "final keyword",
            note: [
                {
                    interview: `<b>Interview answer:</b> In Java, <code>final</code> prevents reassignment or extension, depending on where it is used. A final variable can be assigned only once, a final method cannot be overridden, and a final class cannot be extended. A final instance field must be initialized during declaration or in every constructor. A final object reference is reassigned only once, but it does not make the object's internal data immutable. For example, <code>final List&lt;String&gt; names = new ArrayList&lt;&gt;()</code> prevents changing the reference, but the list contents can still be modified.`,
                    definition: `<b>final</b> is a Java keyword that restricts reassignment or inheritance. It can be applied to variables, methods, classes, parameters, local variables, and effectively-final variables used by lambdas and inner classes. Final means different things for each target: a final variable cannot be reassigned, a final method cannot be overridden, and a final class cannot be subclassed.`,
                    text1: `<b>Final Keyword in Java</b>
The <code>final</code> keyword is used to define values or behaviors that <b>must not change or be overridden</b>.

<b>1. final Variable</b>
A final variable can be assigned <b>only once</b>.

<pre><code>final double TAX_RATE = 0.18;

// TAX_RATE = 0.20; // Compilation error</code></pre>

Java naming conventions recommend <b>UPPER_CASE</b> names for final static constants.

<b>Final local variable example:</b>
<pre><code>void calculate() {
    final int quantity = 10;
    // quantity = 20; // Not allowed
}</code></pre>

<b>2. final Instance Variable</b>
A final instance variable must receive a value during declaration or in every constructor of the class.

<pre><code>class Employee {
    final int employeeId;
    String name;

    Employee(int employeeId, String name) {
        this.employeeId = employeeId;
        this.name = name;
    }
}</code></pre>

The employee ID cannot be reassigned after the object is constructed, but fields that are not final can still change.

<b>3. final Static Variable</b>
A final static variable is a class constant.

<pre><code>class AppConfig {
    public static final double TAX_RATE = 0.18;
    public static final String APP_NAME = "Notes Portal";
}</code></pre>

Access it as:
<pre><code>double tax = AppConfig.TAX_RATE;</code></pre>

Static constants should normally be <code>public static final</code> when they are shared across packages.

<b>4. final Reference Variable</b>
final does not make a referenced object immutable.

<pre><code>final List&lt;String&gt; names = new ArrayList&lt;&gt;();
names.add("Ram");
names.add("Shyam");

// names = new ArrayList&lt;&gt;(); // Not allowed
</code></pre>

Here, the <code>names</code> reference cannot be reassigned, but the ArrayList contents can change. To make a collection truly immutable, use unmodifiable wrappers or immutable collection APIs.

<pre><code>List&lt;String&gt; immutableNames =
        List.of("Ram", "Shyam");</code></pre>

<b>5. final Method</b>
A final method cannot be overridden by a subclass.

<pre><code>class Payment {
    final void validate() {
        System.out.println("Validating payment");
    }
}

class CreditCardPayment extends Payment {
    // void validate() { } // Compilation error
}</code></pre>

Use final methods when an inherited method represents a required, security-sensitive, or business-critical operation that subclasses must not change.

<b>6. final Class</b>
A final class cannot be extended.

<pre><code>final class SecurityUtils {
    static String encrypt(String value) {
        return "encrypted-" + value;
    }
}

// class CustomSecurityUtils extends SecurityUtils { } // Not allowed
</code></pre>

Important JDK final classes include <code>String</code>, <code>Integer</code>, and many immutable utility types.

<b>7. final Parameter</b>
A final parameter cannot be reassigned inside the method.

<pre><code>void printName(final String name) {
    // name = "Other"; // Not allowed
    System.out.println(name);
}</code></pre>

<b>8. final Constructor</b>
Constructors cannot be declared final. Constructors are not inherited or overridden, so the <code>final</code> modifier is unnecessary.

<b>9. final Interface or Abstract Method</b>
An interface itself is a contract and cannot be declared final because it may be implemented. An abstract method cannot be final because a final method cannot be overridden and an abstract method requires implementation in a subclass.

<b>10. Effectively Final</b>
A local variable is <b>effectively final</b> if it is never reassigned after initialization, even if it is not explicitly declared with final.

<pre><code>int tax = 18;

Runnable task = () -&gt; {
    System.out.println(tax);
};

// tax = 20; // This would remove effective-final status</code></pre>

Lambda expressions and anonymous inner classes can capture local variables only when they are final or effectively final.

<b>Types of final usage</b>
<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr><th>Target</th><th>Meaning</th><th>Example</th></tr>
  </thead>
  <tbody>
    <tr><td>Variable</td><td>Cannot be reassigned</td><td><code>final int age = 25;</code></td></tr>
    <tr><td>Method parameter</td><td>Cannot be reassigned inside the method</td><td><code>void print(final String name)</code></td></tr>
    <tr><td>Instance field</td><td>Must be initialized per object</td><td><code>final int id;</code></td></tr>
    <tr><td>Static field</td><td>Shared class constant</td><td><code>static final double TAX = 0.18;</code></td></tr>
    <tr><td>Method</td><td>Cannot be overridden</td><td><code>final void validate()</code></td></tr>
    <tr><td>Class</td><td>Cannot be extended</td><td><code>final class SecurityUtils</code></td></tr>
  </tbody>
</table>

<b>Final vs static final</b>
<b>final:</b> prevents reassignment or extension.
<b>static final:</b> creates one shared class-level constant.

<b>Important interview points</b>
<b>1.</b> <code>final</code> variable references can be reassigned in a loop? No, final variables cannot be reassigned.
<b>2.</b> <code>final</code> object means immutable? No, final only fixes the reference.
<b>3.</b> <code>final</code> method can be overloaded? Yes, overloaded methods can be final if they match the final-method rules.
<b>4.</b> <code>final</code> class can be instantiated? Yes, final classes can be instantiated but cannot be extended.
<b>5.</b> <code>final</code> method can be static? Yes, static and final are independent modifiers.
<b>6.</b> Can an abstract class have final methods? Yes, an abstract class can define concrete final methods.

<b>Real-time use cases</b>
<b>1.</b> Employee ID and transaction ID fields.
<b>2.</b> Tax, currency, API version, and configuration constants.
<b>3.</b> Fixed payment validation behavior.
<b>4.</b> Utility classes that must not be subclassed.
<b>5.</b> Capturing configuration values in lambdas and streams.`,
                    code1: `// -------------------- Real-Time Example 1: Final Constant --------------------
class AppConfig {
    public static final String APP_NAME = "Notes Portal";
    public static final double TAX_RATE = 0.18;
}

double tax = 1000 * AppConfig.TAX_RATE;
System.out.println(AppConfig.APP_NAME);
System.out.println("Tax: " + tax);

// -------------------- Real-Time Example 2: Final Instance Variable --------------------
class Employee {
    private final int employeeId;
    private String name;

    Employee(int employeeId, String name) {
        this.employeeId = employeeId;
        this.name = name;
    }

    int getEmployeeId() {
        return employeeId;
    }

    void updateName(String name) {
        this.name = name;
    }

    void printEmployee() {
        System.out.println(employeeId + " " + name);
    }
}

Employee employee = new Employee(101, "Anand");
employee.updateName("Anand Kumar");
employee.printEmployee();

// The employee ID remains 101.
// employee.employeeId = 200; // Compilation error

// -------------------- Real-Time Example 3: Final Reference --------------------
import java.util.ArrayList;
import java.util.List;

final List<String> employeeNames = new ArrayList<>();
employeeNames.add("Ram");
employeeNames.add("Shyam");

// employeeNames = new ArrayList<>(); // Not allowed

System.out.println(employeeNames);

// -------------------- Real-Time Example 4: Immutable Collection --------------------
List<String> fixedRoles = List.of("Admin", "Manager", "Employee");
// fixedRoles.add("Guest"); // UnsupportedOperationException

// -------------------- Real-Time Example 5: Final Method --------------------
class Payment {
    final void validatePayment() {
        System.out.println("Payment validation completed");
    }

    void processPayment() {
        System.out.println("Processing payment");
    }
}

class CreditCardPayment extends Payment {
    @Override
    void processPayment() {
        System.out.println("Processing credit card payment");
    }

    // void validatePayment() { } // Compilation error
}

Payment payment = new CreditCardPayment();
payment.validatePayment();
payment.processPayment();

// -------------------- Real-Time Example 6: Final Class --------------------
final class SecurityUtils {
    private SecurityUtils() {
    }

    static String maskCard(String cardNumber) {
        if (cardNumber == null || cardNumber.length() < 4) {
            return "****";
        }
        return "**** **** **** "
                + cardNumber.substring(cardNumber.length() - 4);
    }
}

System.out.println(SecurityUtils.maskCard("1234567812345678"));
// **** **** **** 5678

// class CustomSecurityUtils extends SecurityUtils { }
// Not allowed because SecurityUtils is final.

// -------------------- Real-Time Example 7: Final Parameter --------------------
class ReceiptService {
    static void printReceipt(final double amount) {
        // amount = 500; // Compilation error
        System.out.println("Receipt amount: " + amount);
    }
}

ReceiptService.printReceipt(450.50);

// -------------------- Real-Time Example 8: Effectively Final Lambda --------------------
import java.util.List;

int minimumSalary = 50000;

List<Integer> salaries = List.of(45000, 60000, 75000);

salaries.stream()
        .filter(salary -> salary >= minimumSalary)
        .forEach(System.out::println);

// minimumSalary is effectively final.
// minimumSalary = 60000; // Then the lambda would not compile.

// -------------------- Real-Time Interview Question --------------------
class FinalReferenceExample {
    final int[] marks = {45, 55, 70};

    void updateMarks() {
        marks[0] = 80; // Allowed: array contents change
        // marks = new int[] {100}; // Not allowed: reference cannot change
    }
}

FinalReferenceExample result = new FinalReferenceExample();
result.updateMarks();
System.out.println(result.marks[0]); // 80
`
                }
            ]
        },
        {
            id: 1,
            title: "Polymorphism",
            note: [
                {
                    interview: `<b>Interview answer:</b> Polymorphism means many forms. In Java, the same method call or variable reference can behave differently based on the actual object or based on the available method signature.
<br/><br/><b>Compile-time polymorphism</b> is method overloading: the compiler selects a method based on method name, parameter types, count, and order.
<br/><br/><b>Runtime polymorphism</b> is method overriding: the JVM selects the child implementation based on the actual object type, even if the reference variable is of parent type.
<br/><br/><b>Example:</b>
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
Payment payment = new CreditCardPayment();
payment.process(); // executes CreditCardPayment.process()
</pre>
<br/>The reference type is <code>Payment</code>, but the actual runtime object is <code>CreditCardPayment</code>. This is called dynamic method dispatch.`,
                    definition: `<b>Polymorphism</b>
<br/>Polymorphism means "many forms". It allows one interface or parent reference to represent behavior from different child classes.
<br/><br/><b>Java polymorphism is mainly classified as:</b>
<br/>• Compile-time polymorphism: Method overloading
<br/>• Runtime polymorphism: Method overriding
<br/><br/>The reference type decides what can be checked and accessed at compile time. The actual object type decides which overridden method is executed at runtime.`,
                    text1: `<b>1. What is Polymorphism?</b>
Polymorphism means that one method call or variable can take multiple forms depending on the method signature or the actual object.

<b>Real-time example:</b> An online payment system has a common <code>Payment</code> interface. The application can process a credit card, UPI payment, or cash-on-delivery payment through the same <code>process()</code> method. The specific payment implementation executes based on the selected object.

<b>2. Types of Polymorphism in Java</b>
<div class='table-res' style='display:block;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;'>
<table border='1' cellpadding='8' cellspacing='0' style='width:100%;min-width:620px;table-layout:auto;'>
<thead><tr><th>Type</th><th>Achieved by</th><th>Decision made by</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Compile-time / Static</td><td>Method overloading</td><td>Compiler</td><td><code>print(int)</code>, <code>print(String)</code></td></tr>
<tr><td>Runtime / Dynamic</td><td>Method overriding</td><td>JVM at runtime</td><td>Parent reference, child method implementation</td></tr>
</tbody>
</table></div>

<b>3. Compile-Time Polymorphism: Method Overloading</b>
Overloading occurs when multiple methods have the same name but different parameter lists in the same class or inherited context.

<b>Parameter difference can be:</b>
<br/>• Number of parameters
<br/>• Type of parameters
<br/>• Order of parameter types

<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
class Calculator {
    int add(int a, int b) {
        return a + b;
    }

    double add(double a, double b) {
        return a + b;
    }

    int add(int a, int b, int c) {
        return a + b + c;
    }
}
</pre>

The compiler chooses <code>add</code> based on the arguments. Overloading is not based on return type alone.

<b>4. Runtime Polymorphism: Method Overriding</b>
Overriding occurs when a child class provides a new implementation for an inherited method.

<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
class Payment {
    void process() {
        System.out.println("Processing general payment");
    }
}

class UpiPayment extends Payment {
    @Override
    void process() {
        System.out.println("Processing UPI payment");
    }
}
</pre>

<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
Payment payment = new UpiPayment();
payment.process(); // Calls UpiPayment.process()
</pre>

Although the variable has type <code>Payment</code>, the object is a <code>UpiPayment</code>. The JVM executes the child implementation. This is <b>dynamic method dispatch</b>.

<b>5. Upcasting and Downcasting</b>
<br/><b>Upcasting:</b> Assigning a child object to a parent reference. It is implicit and supports polymorphism.
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
Payment payment = new CreditCardPayment(); // upcasting
</pre>

<b>Downcasting:</b> Casting a parent reference back to a child type. It requires an explicit cast and should be guarded using <code>instanceof</code>.
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
if (payment instanceof CreditCardPayment cardPayment) {
    cardPayment.getCardNumber();
}
</pre>

<b>Reference type vs Object type</b>
<br/>• Reference type controls which methods and fields are available at compile time.
<br/>• Object type determines which overridden method implementation is selected at runtime.

<b>Example:</b>
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
Payment payment = new UpiPayment();
payment.process(); // available because Payment has process()
                   // executed from UpiPayment

// payment.verifyUpiPin(); // compile error if UpiPayment-only
</pre>

<b>6. Real-Time Example: Notification System</b>
A notification service can send a message as email, SMS, or push notification. The caller uses one <code>send()</code> method, while each child implementation performs a different action.

<b>7. Benefits of Polymorphism</b>
<br/>• Reduces conditional logic.
<br/>• Makes code extensible.
<br/>• Allows child-specific behavior behind a common interface.
<br/>• Supports loose coupling and easier testing.

<b>8. Method Overloading vs Overriding</b>
<div class='table-res' style='display:block;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;'>
<table border='1' cellpadding='8' cellspacing='0' style='width:100%;min-width:620px;table-layout:auto;'>
<thead><tr><th>Feature</th><th>Overloading</th><th>Overriding</th></tr></thead>
<tbody>
<tr><td>Where</td><td>Same class or inherited context</td><td>Parent/child classes</td></tr>
<tr><td>Parameters</td><td>Must differ</td><td>Must be the same</td></tr>
<tr><td>Return type</td><td>May differ, but cannot be the only difference</td><td>Covariant return may be used</td></tr>
<tr><td>Binding</td><td>Compile time</td><td>Runtime</td></tr>
<tr><td>Inheritance required</td><td>No</td><td>Yes</td></tr>
</tbody>
</table></div>

<b>9. Important Interview Points</b>
<br/>• Static and private methods cannot be overridden.
<br/>• Final methods cannot be overridden.
<br/>• Constructors are not polymorphic.
<br/>• Fields are not dynamically dispatched; they follow reference-type access rules.
<br/>• Use <code>@Override</code> to let the compiler verify a correct override.
<br/>• Polymorphism does not mean every object is converted or cloned; it means behavior is selected through an interface or parent reference.`,
                    code1: `// --------------- Complete Polymorphism Example ---------------
class Payment {
    void process() {
        System.out.println("Processing general payment");
    }
}

class UpiPayment extends Payment {
    @Override
    void process() {
        System.out.println("Processing UPI payment");
    }
}

class CreditCardPayment extends Payment {
    @Override
    void process() {
        System.out.println("Processing credit card payment");
    }
}

class PaymentService {

    // Compile-time polymorphism: method overloading
    void validate(int otp) {
        System.out.println("Validating numeric OTP: " + otp);
    }

    void validate(String upiPin) {
        System.out.println("Validating UPI PIN");
    }
}

public class PolymorphismExample {
    public static void main(String[] args) {

        // Runtime polymorphism
        Payment payment;

        payment = new UpiPayment();
        payment.process(); // UPI implementation

        payment = new CreditCardPayment();
        payment.process(); // Credit card implementation

        // Compile-time polymorphism
        PaymentService service = new PaymentService();
        service.validate(123456);
        service.validate("1234");
    }
}

// Output:
// Processing UPI payment
// Processing credit card payment
// Validating numeric OTP: 123456
// Validating UPI PIN`
                }
            ]
        },
        {
            id: 1,
            title: "Method Overriding",
            note: [
                {
                    text1: `<b>Method Overriding</b> occurs when a <b>subclass (child class)</b> provides a <b>specific implementation</b> of a method that is already defined in its <b>superclass (parent class)</b>.  
It allows a <b>child class</b> to <b>change or extend</b> the behavior of the <b>parent class method</b>.


<b>Rules for Method Overriding</b>
-> <b>Same Method Signature</b> – The method in the <b>child class</b> must have the <b>same name, return type, and parameters</b> as in the <b>parent class</b>.
-> <b>Inheritance Required</b> – <b>Method overriding</b> happens only in <b>inheritance (child extends parent)</b>.
-> <b>Access Modifier</b> – The <b>access modifier</b> cannot be more restrictive than the <b>parent’s method</b>
-> Example: If <b>parent method</b> is <b>public</b>, <b>child</b> cannot make it <b>private</b> or <b>protected</b>.
-> <b>Return Type</b> – Must be the <b>same</b> or <b>covariant</b> (for objects, <b>child type</b> can override <b>parent type</b>).
-> <b>Cannot Override</b> <b>final</b>, <b>static</b>, or <b>private methods</b>.
-> <b>Annotation @Override</b> – Recommended to use to let the compiler check correctness.

<b>What @Override does</b>
The <b>@Override</b> annotation does <b>not actually make a method overridden</b>.  
The <b>overriding happens</b> simply because the <b>child class method</b> has the <b>same signature</b> as the <b>parent class method</b>.

The @Override annotation is optional, but it helps the compiler check that you are actually overriding a method.
`,
                    code1: `// ---------------- Ex ---------------
          // Parent class
class Calc {
    int add(int a, int b) {
        System.out.println("Calc add method");
        return a + b;
    }
}

// Child class
class AdvCalc extends Calc {
    // Overriding add method (no @Override annotation used)
    int add(int a, int b) {
        System.out.println("AdvCalc add method");
        return a + b + 10; // just an example of different behavior
    }
}

// Main class to test
public class DemoCalc {
    public static void main(String[] args) {
        Calc c = new Calc();
        System.out.println("Result from Calc: " + c.add(5, 10));  
        // Output: Calc add method
        // Result from Calc: 15

        AdvCalc ac = new AdvCalc();
        System.out.println("Result from AdvCalc: " + ac.add(5, 10));  
        // Output: AdvCalc add method
        // Result from AdvCalc: 25

        // Runtime polymorphism
        Calc c2 = new AdvCalc();
        System.out.println("Result from Calc reference pointing to AdvCalc: " + c2.add(5, 10));
        // Output: AdvCalc add method
        // Result: 25
    }
}



// ----------- Ex : 2 -----------
// Compile-time check – If you mistakenly change the method signature in the child class, the compiler will give an error.

class Parent {
    void show() {
        System.out.println("Parent show");
    }
}

class Child extends Parent {
    @Override
    void show(int x) { // ❌ Compiler error: method does not override
        System.out.println("Child show");
    }
}

`
                }
            ]
        },
        {
            id: 1,
            title: "Method overloading",
            note: [
                {
                    text1: `Method overloading is when a class has multiple methods with the same name but different parameters (different number, type, or order of arguments).
          
          The compiler decides which version to call based on the arguments you pass — this is resolved at <b>compile time</b> (static polymorphism).
          
        <b>Key rules</b>:
-> Parameters must differ (type, count, or order)
-> Return type alone is <b>not enough</b> to overload — it won't compile
-> Access modifiers can vary, but don't affect overloading
`,
                    code1: `// -------------- Ex : 1 -------------
          class Calculator {
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
    int add(int a, int b, int c) { return a + b + c; }

    //Calling add(1, 2) → uses the first. add(1.5, 2.5) → uses the second. add(1, 2, 3) → uses the third.

    // ------------ Here are some real-world examples of method overloading: ------------
    // ------------ 1. Print/Log System (like System.out.println in Java) ----------
    class Logger {
    void log(String message) { 
        System.out.println("LOG: " + message); 
    }
    void log(String message, int errorCode) { 
        System.out.println("LOG [" + errorCode + "]: " + message); 
    }
    void log(Exception e) { 
        System.out.println("ERROR: " + e.getMessage()); 
    }
}

// Usage
logger.log("Server started");           // simple message
logger.log("Not found", 404);           // with error code
logger.log(new NullPointerException()); // with exception

// ------------- 2. Payment System ---------------
class PaymentService {
    void processPayment(double amount) { 
        // pay in default currency (USD)
    }
    void processPayment(double amount, String currency) { 
        // pay in specific currency
    }
    void processPayment(double amount, String currency, String couponCode) { 
        // pay with discount coupon
    }
}

// Usage
payment.processPayment(100.0);                   // simple payment
payment.processPayment(100.0, "EUR");            // in Euros
payment.processPayment(100.0, "USD", "SAVE20"); // with coupon


// -------------- 3. Search Feature (like Google/e-commerce search) -----------------
class SearchService {
    List<Product> search(String keyword) { 
        // search by name
    }
    List<Product> search(String keyword, String category) { 
        // search within a category
    }
    List<Product> search(String keyword, double minPrice, double maxPrice) { 
        // search with price range
    }
}

// Usage
search.search("shoes");                    // basic search
search.search("shoes", "Sports");          // in sports category
search.search("shoes", 500.0, 2000.0);    // within price range
}`
                }
            ]
        },
        {
            id: 1,
            title: "Packages",
            note: [
                {
                    text1: ``,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Abstract",
            note: [
                {
                    text1: `<b>Abstraction</b> is the process of <b>hiding implementation details</b> and <b>showing only essential functionality</b> to the user.
          
          "Abstraction is the process of hiding implementation details and exposing only essential functionality. In Java, it is achieved using abstract classes and interfaces."
          <b>Abstraction</b> is an OOP principle that hides implementation details and shows only essential features to the user. Java achieves abstraction through abstract classes and interfaces.
          Abstraction reduces complexity, improves maintainability, and enforces design contracts
          
          <b> abstract class </b>
          An abstract class is a class that is declared using the <b>abstract</b> keyword and <b>cannot be instantiated (you cannot create objects of it).</b>
          
          
          <b>Simple Definition (Best for Interview)</b>
An abstract class in Java is a class that cannot be instantiated and is used to achieve abstraction. It can have both abstract methods and non-abstract methods.

It can contain:
-> <b>Abstract methods</b> (methods without body)
-> <b>Concrete methods</b> (methods with implementation)
`,
                    code1: ` // -----------------  Ex : 1 -----------
          abstract class Shape {
    String color;

    Shape(String color) {
        this.color = color;
    }

    abstract double area();

    void display() {
        System.out.println("Color: " + color + ", Area: " + area());
    }
}

class Circle extends Shape {
    double radius;

    Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }

    @Override
    double area() {
        return Math.PI * radius * radius;
    }
}

class Rectangle extends Shape {
    double width, height;

    Rectangle(String color, double width, double height) {
        super(color);
        this.width = width;
        this.height = height;
    }

    @Override
    double area() {
        return width * height;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape c = new Circle("Red", 5);
        Shape r = new Rectangle("Blue", 4, 6);
        c.display();  // Color: Red, Area: 78.53
        r.display();  // Color: Blue, Area: 24.0
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Encapsulation",
            note: [
                {
                    text1: `Encapsulation is one of the four core principles of Object-Oriented Programming (OOP). It refers to <b>bundling data (fields) and the methods that operate on that data into a single unit (a class), while restricting direct access to some of the object's components.</b>
          
          Encapsulation in java is a mechanism of wrapping the data(variables) and code acting on the data(members) together as single unit
          Encapsulation is the process of <b>binding data (variables) and methods (functions) together into a single unit (class)</b> and <b>restricting direct access to the data.</b>
          
          <b>🔷 Key Idea</b>
Instead of accessing variables directly, we control access using:
-> private variables
-> public getter and setter methods
👉 This is also called <b>data hiding</b>

🔷 Real-Time Example
Think of a <b>bank account</b>:
You <b>cannot directly access</b> balance
You use methods like:
-> deposit()
-> withdraw()
-> getBalance()
👉 This is encapsulation

<b>🔷 Why Encapsulation is Important</b>
✅ Protects data from unauthorized access
✅ Improves security
✅ Provides control over data (validation)
✅ Makes code maintainable
✅ Supports abstraction

<b>🔷 Interview-Ready Answer</b>
Encapsulation in Java is the process of wrapping data and methods into a single unit, i.e., a class, and restricting direct access to the data using access modifiers. It is achieved using private variables and public getter and setter methods, which helps in data hiding and improves security and maintainability.`,
                    code1: `public class BankAccount {
    private double balance;
    private String owner;
    private int transactionCount;

    // Constructor
    public BankAccount(String owner, double initialBalance) {
        this.owner = owner;
        this.balance = initialBalance;
        this.transactionCount = 0;
    }

    // Getters
    public double getBalance()       { return balance; }
    public String getOwner()         { return owner; }
    public int getTransactionCount() { return transactionCount; }

    // Deposit with validation
    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            transactionCount++;
            System.out.println("  Deposited: $" + amount);
        } else {
            System.out.println("  Deposit failed: Amount must be positive.");
        }
    }

    // Withdraw with validation
    public void withdraw(double amount) {
        if (amount <= 0) {
            System.out.println("  Withdrawal failed: Amount must be positive.");
        } else if (amount > balance) {
            System.out.println("  Withdrawal failed: Insufficient funds. Balance is $" + balance);
        } else {
            balance -= amount;
            transactionCount++;
            System.out.println("  Withdrawn: $" + amount);
        }
    }

    // Account summary
    public void printSummary() {
        System.out.println("  Owner        : " + owner);
        System.out.println("  Balance      : $" + balance);
        System.out.println("  Transactions : " + transactionCount);
    }

    public static void main(String[] args) {
        System.out.println("========================================");
        System.out.println("       BANK ACCOUNT SIMULATION          ");
        System.out.println("========================================");

        BankAccount account = new BankAccount("Alice", 1000.0);

        System.out.println("\n--- Initial Account Summary ---");
        account.printSummary();

        System.out.println("\n--- Depositing $500 ---");
        account.deposit(500.0);
        System.out.println("  Balance after deposit: $" + account.getBalance());

        System.out.println("\n--- Withdrawing $200 ---");
        account.withdraw(200.0);
        System.out.println("  Balance after withdrawal: $" + account.getBalance());

        System.out.println("\n--- Withdrawing $2000 (more than balance) ---");
        account.withdraw(2000.0);

        System.out.println("\n--- Depositing negative amount ---");
        account.deposit(-100.0);

        System.out.println("\n--- Withdrawing negative amount ---");
        account.withdraw(-50.0);

        System.out.println("\n--- Final Account Summary ---");
        account.printSummary();

        System.out.println("\n--- Encapsulation Demo ---");
        System.out.println("  account.balance       --> ERROR: balance has private access");
        System.out.println("  account.getBalance()  --> $" + account.getBalance());

        System.out.println("========================================");
    }
}
    

//////////////////////////// OUTPUT /////////////////////////////
// ========================================
//        BANK ACCOUNT SIMULATION          
// ========================================

// --- Initial Account Summary ---
//   Owner        : Alice
//   Balance      : $1000.0
//   Transactions : 0

// --- Depositing $500 ---
//   Deposited: $500.0
//   Balance after deposit: $1500.0

// --- Withdrawing $200 ---
//   Withdrawn: $200.0
//   Balance after withdrawal: $1300.0

// --- Withdrawing $2000 (more than balance) ---
//   Withdrawal failed: Insufficient funds. Balance is $1300.0

// --- Depositing negative amount ---
//   Deposit failed: Amount must be positive.

// --- Withdrawing negative amount ---
//   Withdrawal failed: Amount must be positive.

// --- Final Account Summary ---
//   Owner        : Alice
//   Balance      : $1300.0
//   Transactions : 2

// --- Encapsulation Demo ---
//   account.balance       --> ERROR: balance has private access
//   account.getBalance()  --> $1300.0
// ========================================

// === Code Execution Successful ===
`
                }
            ]
        },
        {
            id: 1,
            title: "(Access specifiers) - Access Modifiers",
            note: [
                {
                    text1: `Access Modifiers in Java define who <b>can access a class, method, variable, or constructor</b>. They are used for <b>encapsulation (data hiding)</b> and controlling visibility.
          
          Access specifiers (also called access modifiers) control the visibility and accessibility of class members (variables, methods, constructors) in object-oriented programming.
          
        <b>The Three Main Access Specifiers</b>
<b>1. Public</b>
Accessible from anywhere — same class, same package, subclasses, other packages
No restrictions
public int age;
public void display() { }

<b>2. Private</b>
Accessible only within the same class
Not visible to subclasses or other classes
private int salary;
private void calculate() { }

<b>3. Protected</b>
Accessible within the same class, same package, and subclasses (even in other packages)
Protected members are available outside the class.

<b>4. Default (no keyword — package-private)</b>
Accessible only within the same package
Used when no specifier is written
`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Difference between String, String Builder, and String Buffer.",
            note: [
                {
                    interview: `<b>Interview answer:</b> <code>String</code>, <code>StringBuilder</code>, and <code>StringBuffer</code> are all Java classes used to represent text. <code>String</code> is <b>immutable</b>, so every modification creates a new String object. <code>StringBuilder</code> is <b>mutable and not synchronized</b>, making it the preferred choice for single-threaded string construction. <code>StringBuffer</code> is <b>mutable and synchronized</b>, making it thread-safe but usually slower. In an application that builds an HTML report in one thread, I would use <code>StringBuilder</code>; in a shared multithreaded text buffer, I would consider <code>StringBuffer</code>.`,
                    definition: `<b>String</b> represents immutable character text. <b>StringBuilder</b> represents mutable, unsynchronized text and is optimized for single-threaded modifications. <b>StringBuffer</b> represents mutable, synchronized text and provides thread-safe operations for concurrent environments. Immutable means the original object cannot change after creation; mutable means methods can modify the existing object.`,
                    text1: `<b>String, StringBuilder, and StringBuffer</b>
All three classes store text, but they differ in <b>immutability, thread safety, performance, and intended usage</b>.

<b>1. String</b>
<code>String</code> is immutable. Once a String object is created, its value cannot be changed.

Example:
<pre><code>String name = "Ram";
name = name.concat(" Kumar");</code></pre>

The first object remains unchanged, and <code>name</code> points to a newly created String object containing <code>"Ram Kumar"</code>.

Use String when:
<b>1.</b> The text will not change frequently.
<b>2.</b> The value is used as a configuration, name, URL, key, or constant.
<b>3.</b> String pooling or security should be considered.

Do not use String for repeated concatenation inside a large loop because each modification can create an intermediate object. The compiler may optimize simple cases, but StringBuilder is clearer for repeated modifications.

<b>2. StringBuilder</b>
<code>StringBuilder</code> is mutable and <b>not synchronized</b>.

Example:
<pre><code>StringBuilder message = new StringBuilder("Hello");
message.append(" ");
message.append("Anand");</code></pre>

The same object is modified and becomes <code>"Hello Anand"</code>. StringBuilder is faster for string construction in a <b>single-threaded</b> environment because it does not perform synchronization.

Use StringBuilder for:
<b>1.</b> Building JSON, HTML, SQL, logs, or reports.
<b>2.</b> Repeated append, insert, delete, or reverse operations.
<b>3.</b> Normal application code where only one thread modifies the object.

<b>3. StringBuffer</b>
<code>StringBuffer</code> is mutable and <b>synchronized</b>.

Example:
<pre><code>StringBuffer log = new StringBuffer();
log.append("Request started");
log.append(" and completed");</code></pre>

Each synchronized operation is safe for use across multiple threads. It is slower than StringBuilder because each operation may acquire synchronization locks.

Use StringBuffer when the same mutable text object is accessed or modified by <b>multiple threads</b>. Modern concurrent programs often use StringBuilder in a thread-confined area and a thread-safe collection or concurrent structure for shared state; StringBuffer is still available when synchronized mutable text is specifically required.

<b>Clear Difference Table</b>
<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr><th>Feature</th><th>String</th><th>StringBuilder</th><th>StringBuffer</th></tr>
  </thead>
  <tbody>
    <tr><td>Mutability</td><td>Immutable</td><td>Mutable</td><td>Mutable</td></tr>
    <tr><td>Thread-safe</td><td>Yes, by immutability</td><td>No</td><td>Yes, synchronized</td></tr>
    <tr><td>Performance</td><td>Slow for repeated modification</td><td>Fast</td><td>Slower than StringBuilder</td></tr>
    <tr><td>Modification</td><td>Creates a new object</td><td>Changes the existing object</td><td>Changes the existing object</td></tr>
    <tr><td>Methods</td><td>concat(), replace(), substring(), toUpperCase()</td><td>append(), insert(), delete(), reverse()</td><td>Same mutable operations as StringBuilder</td></tr>
    <tr><td>Since</td><td>Java 1.0</td><td>Java 1.5</td><td>Java 1.0</td></tr>
    <tr><td>Preferred for</td><td>Fixed text and constants</td><td>Single-threaded text building</td><td>Legacy or explicitly synchronized text building</td></tr>
  </tbody>
</table>

<b>Why String is Immutable?</b>
String immutability provides:
<b>1.</b> Safe reuse through the String pool.
<b>2.</b> Predictable hash values for HashMap and HashSet keys.
<b>3.</b> Safe use without defensive copies in many APIs.
<b>4.</b> Security advantages for passwords, URLs, file names, and database values.

<b>Memory behavior</b>
<pre><code>String text = "Java";
text = text + " 8";
text = text + " 17";
text = text + " 21";</code></pre>

This may create intermediate String objects, although the JVM and compiler can optimize some cases. For repeated construction, StringBuilder is clearer and more efficient.

<pre><code>StringBuilder text = new StringBuilder("Java");
text.append(" 8").append(" 17").append(" 21");</code></pre>

<b>Concise Interview Rule</b>
<b>String:</b> Immutable text.
<b>StringBuilder:</b> Mutable text for one thread.
<b>StringBuffer:</b> Mutable text with synchronization for thread safety.

<b>Short selection guide</b>
<b>1.</b> Use <code>String</code> for fixed values.
<b>2.</b> Use <code>StringBuilder</code> for normal loop or report construction.
<b>3.</b> Use <code>StringBuffer</code> only when explicitly synchronized mutable text is required.`,
                    code1: `// -------------------- Real-Time Example 1: String --------------------
String employeeName = "Anand";
String updatedName = employeeName.concat(" Kumar");

System.out.println(employeeName);   // Anand
System.out.println(updatedName);    // Anand Kumar

// concat() does not change the original String.

// -------------------- Real-Time Example 2: StringBuilder --------------------
class InvoiceReport {
    static String createInvoice(int invoiceId, String customer,
                                double amount) {
        StringBuilder report = new StringBuilder();

        report.append("Invoice ID: ")
              .append(invoiceId)
              .append("\\nCustomer: ")
              .append(customer)
              .append("\\nAmount: ")
              .append(amount);

        return report.toString();
    }
}

String invoice = InvoiceReport.createInvoice(
        101, "Anand", 2450.75
);
System.out.println(invoice);

// Output:
// Invoice ID: 101
// Customer: Anand
// Amount: 2450.75

// -------------------- Real-Time Example 3: Loop Performance --------------------
String repeatedConcatenation = "";
for (int index = 1; index <= 5; index++) {
    repeatedConcatenation += "Item-" + index + ", ";
}

StringBuilder efficientBuilder = new StringBuilder();
for (int index = 1; index <= 5; index++) {
    efficientBuilder.append("Item-")
                    .append(index)
                    .append(", ");
}

System.out.println(repeatedConcatenation);
System.out.println(efficientBuilder);

// -------------------- Real-Time Example 4: StringBuffer --------------------
class SharedLog {
    private final StringBuffer buffer = new StringBuffer();

    synchronized void appendLog(String message) {
        buffer.append(Thread.currentThread().getName())
              .append(": ")
              .append(message)
              .append("\\n");
    }

    String readLog() {
        return buffer.toString();
    }
}

SharedLog log = new SharedLog();
Thread orderThread = new Thread(
        () -> log.appendLog("Order processed"),
        "Order-Worker"
);
Thread paymentThread = new Thread(
        () -> log.appendLog("Payment completed"),
        "Payment-Worker"
);

orderThread.start();
paymentThread.start();

try {
    orderThread.join();
    paymentThread.join();
} catch (InterruptedException exception) {
    Thread.currentThread().interrupt();
}

System.out.println(log.readLog());

// -------------------- Common StringBuilder Operations --------------------
StringBuilder editor = new StringBuilder("Java 17");

editor.append(" LTS");       // Java 17 LTS
editor.insert(5, "SE ");     // Java SE 17 LTS
editor.replace(0, 4, "JDK"); // JDK SE 17 LTS
editor.delete(4, 7);         // JDK 17 LTS
editor.reverse();            // STL 71 DKJ
editor.reverse();            // JDK 17 LTS

System.out.println(editor);

// -------------------- Interview Problem --------------------
String first = new String("Java");
String second = new String("Java");

StringBuilder builderOne = new StringBuilder("Java");
StringBuilder builderTwo = new StringBuilder("Java");

System.out.println(first == second);          // false
System.out.println(first.equals(second));     // true
System.out.println(builderOne == builderTwo); // false
System.out.println(builderOne.equals(builderTwo)); // false

// StringBuilder does not override equals() for text comparison.
// Use builderOne.toString().equals(builderTwo.toString()) for text comparison.
`
                }
            ]
        },
        {
            id: 1,
            title: "Difference between Abstract class and Interface.",
            note: [
                {
                    definition: `An <b>abstract class</b> is a class declared with the abstract keyword that <b>cannot be instantiated and can hold both implemented methods and abstract (unimplemented) methods, plus state (fields) and constructors</b>. An <b>interface</b> is a <b>contract that declares what a class can do, without saying how</b>, and a class can implement many interfaces. Use an abstract class for an <b>"is-a" relationship with shared code and state</b>, and an interface for a <b>"can-do" capability</b>.`,

                    text1: `<b>Quick comparison</b>
1. <b>Keyword</b>: abstract class is extended (extends). Interface is implemented (implements).
2. <b>Multiple inheritance</b>: a class can extend <b>only one</b> abstract class, but can implement <b>many</b> interfaces. An interface can also extend multiple interfaces.
3. <b>Methods</b>: abstract class can have abstract and normal (concrete) methods. Interface methods are abstract by default, and since <b>Java 8</b> can also have <b>default</b> and <b>static</b> methods, and since <b>Java 9</b> <b>private</b> methods.
4. <b>Variables</b>: abstract class can have normal instance fields (any type, mutable). Interface variables are always <b>public static final</b> (constants).
5. <b>Constructor</b>: abstract class <b>can have constructors</b> (called via super). Interface <b>cannot have constructors</b>.
6. <b>Access modifiers</b>: abstract class members can be private, protected, public or default. Interface methods are <b>public</b> by default.
7. <b>State</b>: abstract class can hold <b>object state</b>. Interface cannot hold instance state.
8. <b>Relationship</b>: abstract class means <b>"is-a"</b> (Car is a Vehicle). Interface means <b>"can-do"</b> (Car can be Insurable).
9. <b>Instantiation</b>: neither can be instantiated directly with new. You create an object of a concrete subclass or implementing class (or an anonymous class / lambda for functional interfaces).

<b>When to use abstract class</b>
Use it when related classes share <b>common code, common fields, or need a constructor</b>. Example: PaymentMethod holds the common amount, a common validate() method, and forces each child (UPI, Card) to implement its own pay().

<b>When to use interface</b>
Use it when <b>unrelated classes</b> must follow the same contract, or you need <b>multiple inheritance of type</b>. Example: Refundable and Notifiable can be implemented by UPI, Card, and even a Wallet class that has no common parent.

<b>Key terms</b>
<b>Abstract method</b>: a method with no body, declared with the abstract keyword. The child class <b>must</b> override it (unless the child is also abstract).
<b>Default method</b>: an interface method with a body, added in Java 8 so interfaces can evolve <b>without breaking existing implementing classes</b>.
<b>Functional interface</b>: an interface with <b>exactly one abstract method</b>, usable with lambdas (Runnable, Comparator).
<b>Diamond problem</b>: ambiguity when two parents provide the same method. Java avoids it for classes (single inheritance). For interfaces with the same default method, the implementing class <b>must override</b> and can pick one using InterfaceName.super.method().

<b>Important points to remember</b>
<b>An abstract class does not need to have any abstract method</b>. It can be abstract just to stop instantiation.
<b>A class that has even one abstract method must be declared abstract.</b>
<b>Abstract methods cannot be private, final, or static</b>, because the child has to override them.
A class can <b>extend one class and implement many interfaces</b> together: class UPI extends PaymentMethod implements Refundable, Notifiable.
<b>Since Java 8 the gap has narrowed</b>, but interfaces still <b>cannot have instance fields or constructors</b>, so abstract class is still needed when you need state.
<b>Rule of thumb</b>: start with an interface for flexibility. Move to (or add) an abstract class only when you need shared state or shared code.`,

                    code1: `// --------------- Ex1 : Abstract class + Interface working together ---------------
// Zomato style payment methods

// INTERFACE: capability (can-do)
interface Refundable {
    int MAX_REFUND_DAYS = 7;            // public static final automatically

    void refund(double amount);         // public abstract automatically

    default void printRefundPolicy() {  // default method (Java 8+)
        System.out.println("Refund allowed within " + MAX_REFUND_DAYS + " days");
    }

    static boolean isValidAmount(double amount) {   // static method (Java 8+)
        return amount > 0;
    }
}

// INTERFACE: another capability
interface Notifiable {
    void sendNotification(String message);
}

// ABSTRACT CLASS: common state + common code + forced contract (is-a)
abstract class PaymentMethod {
    protected String orderId;           // instance field (state)
    protected double amount;

    PaymentMethod(String orderId, double amount) {   // constructor
        this.orderId = orderId;
        this.amount = amount;
    }

    // concrete method: shared by all children
    void validate() {
        if (amount <= 0) {
            throw new IllegalArgumentException("Invalid amount");
        }
        System.out.println("Order " + orderId + " validated for Rs." + amount);
    }

    // abstract method: every child MUST implement it
    abstract void pay();
}

// CHILD: extends ONE abstract class, implements MANY interfaces
class UpiPayment extends PaymentMethod implements Refundable, Notifiable {
    private String upiId;

    UpiPayment(String orderId, double amount, String upiId) {
        super(orderId, amount);          // abstract class constructor
        this.upiId = upiId;
    }

    @Override
    void pay() {
        validate();                      // inherited concrete method
        System.out.println("Paid Rs." + amount + " using UPI id " + upiId);
        sendNotification("Payment successful for " + orderId);
    }

    @Override
    public void refund(double refundAmount) {
        if (Refundable.isValidAmount(refundAmount)) {
            System.out.println("Refunded Rs." + refundAmount + " to " + upiId);
        }
    }

    @Override
    public void sendNotification(String message) {
        System.out.println("Notification: " + message);
    }
}

class CashOnDelivery extends PaymentMethod {   // not Refundable, only the abstract class
    CashOnDelivery(String orderId, double amount) {
        super(orderId, amount);
    }

    @Override
    void pay() {
        validate();
        System.out.println("Collect Rs." + amount + " in cash at the door");
    }
}

public class AbstractVsInterfaceDemo {
    public static void main(String[] args) {
        // PaymentMethod p = new PaymentMethod("ZOM1", 100);   // ERROR: abstract, cannot instantiate
        // Refundable r = new Refundable();                    // ERROR: interface, cannot instantiate

        UpiPayment upi = new UpiPayment("ZOM123", 450, "anand@upi");
        upi.pay();
        upi.refund(450);
        upi.printRefundPolicy();         // default method from the interface

        PaymentMethod cod = new CashOnDelivery("ZOM124", 300);   // parent reference
        cod.pay();                       // polymorphism

        Refundable refundable = upi;     // interface reference
        refundable.refund(100);
    }
}


// --------------- Ex2 : Abstract class with NO abstract method + default method conflict ---------------
// abstract class Utility {                  // abstract just to block new Utility()
//     static int add(int a, int b) { return a + b; }
// }
//
// interface A { default void show() { System.out.println("A"); } }
// interface B { default void show() { System.out.println("B"); } }
//
// class C implements A, B {
//     @Override
//     public void show() {                  // MUST override to resolve the conflict
//         A.super.show();                   // choose A's version (or B.super.show())
//     }
// }


// --------------- Ex3 : Functional interface with lambda ---------------
// @FunctionalInterface
// interface Discount {
//     double apply(double price);           // exactly one abstract method
// }
//
// public class LambdaDemo {
//     public static void main(String[] args) {
//         Discount tenPercent = price -> price * 0.90;
//         System.out.println(tenPercent.apply(450));   // 405.0
//     }
// }
//
// Expected output of Ex1:
// Order ZOM123 validated for Rs.450.0
// Paid Rs.450.0 using UPI id anand@upi
// Notification: Payment successful for ZOM123
// Refunded Rs.450.0 to anand@upi
// Refund allowed within 7 days
// Order ZOM124 validated for Rs.300.0
// Collect Rs.300.0 in cash at the door
// Refunded Rs.100.0 to anand@upi`
                },
                {
                    text1: `The differences between Abstract Class and Interface are as follows: 
<b>Abstract Class</b>: 
• Abstract classes have a default constructor and it is called whenever the concrete subclass is instantiated. 
• It contains Abstract methods as well as Non-Abstract methods. 
• The class which extends the Abstract class shouldn’t require the implementation of all the methods, only 
Abstract methods need to be implemented in the concrete sub-class. 
• Abstract class contains instance variables. 
<b>Interface</b>: 
• It doesn’t have any constructor and couldn’t be instantiated. 
• The abstract method alone should be declared. 
• Classes that implement the interface should provide the implementation for all the methods. 
• The interface contains only constants.`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Exceptions",
            note: [
                {
                    text1: `An exception is an event that disrupts the normal flow of a program during execution. Java has a robust exception-handling mechanism built into the language.

Throwable
├── Error              (JVM errors — don't catch these)
│   &nbsp; &nbsp; &nbsp; ├── OutOfMemoryError
│   &nbsp; &nbsp; &nbsp; └── StackOverflowError
└── Exception
    &nbsp; &nbsp; &nbsp; ├── IOException         (Checked)
    &nbsp; &nbsp; &nbsp; ├── SQLException        (Checked)
    &nbsp; &nbsp; &nbsp; ├── FileNotFoundException (Checked)
    &nbsp; &nbsp; &nbsp; └── RuntimeException    (Unchecked)
        &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; ├── NullPointerException
        &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; ├── ArithmeticException
        &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; ├── ArrayIndexOutOfBoundsException
        &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; └── IllegalArgumentException


        <b>Checked vs Unchecked Exceptions</b>
<b>Checked Exceptions (Exception) </b>
These are exceptions that the <b>compiler forces you to handle</b>. If you call a method that can throw a checked exception and you don't handle it, your code won't even compile.
Think of it as: The compiler is saying "Hey, something could go wrong here — deal with it!"
----------
// This will NOT compile if you don't handle IOException
public void readFile() {
    FileReader fr = new FileReader("file.txt"); // ❌ Compile error!
}

// You MUST do one of these two things:

// Option 1 — Handle it with try-catch
public void readFile() {
    try {
        FileReader fr = new FileReader("file.txt"); // ✅
    } catch (IOException e) {
        System.out.println("File not found!");
    }
}

// Option 2 — Declare it with throws
public void readFile() throws IOException {
    FileReader fr = new FileReader("file.txt"); // ✅
}
-------------
Common examples: <b> IOException, SQLException, FileNotFoundException </b>


<b>Unchecked Exceptions (RuntimeException)</b>
These are exceptions the <b>compiler does NOT force you to handle</b>. They happen at runtime, usually due to bugs in your logic.
Think of it as: The compiler trusts you — but if your logic is wrong, the program crashes at runtime.
-------------
// This compiles fine ✅ — but CRASHES at runtime ❌
public void example() {
    String name = null;
    System.out.println(name.length()); // NullPointerException at runtime!
}

// Another example
int[] arr = new int[3];
arr[10] = 5; // ArrayIndexOutOfBoundsException — no compile error, crashes at runtime
-------------
Common examples: <b>NullPointerException, ArithmeticException, ArrayIndexOutOfBoundsException, IllegalArgumentException</b>

**** Side-by-side Comparison  *****
// ---- CHECKED ----
public void saveToDatabase(String data) throws SQLException {
    // compiler FORCES you to acknowledge this can fail
    connection.execute(data);
}

// ---- UNCHECKED ----
public void printLength(String s) {
    // compiler says nothing — but crashes if s is null
    System.out.println(s.length());
}

<b>Simple Rule to Remember</b>
<b>Checked</b> = Problems <b>outside your control</b> (file missing, network down, DB unavailable) → compiler forces you to prepare for them.

<b>Unchecked</b> = Problems <b>inside your code</b> (null values, bad index, wrong logic) → your responsibility to write correct code.
                  `,
                    code1: `// Basic Syntax
// try-catch-finally
try {
    int result = 10 / 0; // throws ArithmeticException
} catch (ArithmeticException e) {
    System.out.println("Error: " + e.getMessage());
} finally {
    System.out.println("Always runs — good for cleanup");
}

// -----------------  Multi-catch  ----------------
try {
    // risky code
} catch (IOException | SQLException e) {
    System.out.println("Caught: " + e.getMessage());
}

// ----------   try-with-resources (auto-closes resources)  ------------
try (FileReader fr = new FileReader("file.txt")) {
    // use fr — it closes automatically
} catch (IOException e) {
    e.printStackTrace();
}

// ------------- Throwing Exceptions ----------------
public void setAge(int age) {
    if (age < 0) {
        throw new IllegalArgumentException("Age cannot be negative: " + age);
    }
    this.age = age;
}

// ------------- Declaring with \`throws\` --------------
public void readFile(String path) throws IOException {
    FileReader fr = new FileReader(path); // checked exception
}



// ---------------       Custom Exceptions      --------------
// Checked custom exception
public class InsufficientFundsException extends Exception {
    private double amount;

    public InsufficientFundsException(double amount) {
        super("Insufficient funds. Short by: " + amount);
        this.amount = amount;
    }

    public double getAmount() { return amount; }
}

// Usage
public void withdraw(double amount) throws InsufficientFundsException {
    if (amount > balance) {
        throw new InsufficientFundsException(amount - balance);
    }
    balance -= amount;
}
`
                }
            ]
        },
        {
            id: 1,
            title: "Wrapper classes",
            note: [
                {
                    text1: `In Java, Wrapper classes are a set of classes that allow you to treat primitive data types (<b>like int, char, boolean</b>) as objects.

Since Java is an object-oriented language, many features (such as Collections like <b>ArrayList, HashMap, or Generics</b>) only work with objects. Wrapper classes bridge the gap between the primitive world and the object world.

Primitive types are <b>not objects</b>, but many Java APIs work only with objects.

For example, Collections Framework (<b>ArrayList, HashMap</b>, etc.) stores objects, not primitives. If you want to store an int in an ArrayList, you need to wrap it in an Integer object.

❌ Invalid:
ArrayList&lt;int&gt; numbers = new ArrayList&lt;&gt;();

✅ Valid:
ArrayList&lt;Integer&gt; numbers = new ArrayList&lt;&gt;();
numbers.add(10);
numbers.add(20);

<b>Key Concepts: Autoboxing and Unboxing</b>
To make working with these classes convenient, Java provides two automatic mechanisms:
    <b>Autoboxing</b>: The automatic conversion of a primitive type into its corresponding wrapper class object.
        &nbsp; &nbsp; => Example: <b>Integer myInt = 10;</b> (The compiler converts 10 to <b>Integer.valueOf(10)</b>).

    <b>Unboxing</b>: The automatic conversion of a wrapper class object back into its corresponding primitive type.
        &nbsp; &nbsp; => Example: <b>int val = myInt;</b> (The compiler converts <b>myInt</b> to <b>myInt.intValue()</b>).

<b>Why Use Wrapper Classes?</b>
    -> <b>Collections Framework</b>: You cannot store primitive types in a List or Set.
       &nbsp; &nbsp; => Example: List&lt;int&gt; list = new ArrayList&lt;&gt;(); will cause a compile-time error. You must use List&lt;Integer&gt; list = new ArrayList&lt;&gt;();.
    -> <b>Utility Methods</b>: Wrapper classes provide helpful static methods to manipulate data.
       &nbsp; &nbsp; => Example: Converting a string to an integer: int num = Integer.parseInt("123");.
    -> <b>Nullability</b>: A primitive type (like int) must have a value (defaults to 0). A wrapper object (like Integer) can be null, which is useful when representing the absence of a value (e.g., in database results).
    -> <b>Synchronization</b>: In multithreading, you can only synchronize on objects, not primitives.



        boolean[] arr1 = new boolean[3];
        Boolean[] arr2 = new Boolean[3];
        System.out.println(arr1[0]);
        System.out.println(arr2[0]);

        <b>The Result</b>
    arr1[0] outputs: false
    arr2[0] outputs: null

<b>Why this happens</b>
<b>1. Primitive Arrays (boolean[])</b>
When you initialize an array of primitive types, Java automatically populates the array with the default value for that type.
    -> For <b>boolean</b>, the default is <b>false</b>.
    -> For numeric types (<b>int, double</b>, etc.), the default is <b>0</b> or <b>0.0</b>.
    -> For <b>char</b>, the default is the null character <b>'\u0000'</b>.
Because <b>arr1</b> holds actual primitive values, it is fully populated with <b>false</b> the moment it is created.

<b>2. Wrapper Class Arrays (Boolean[])</b>
When you initialize an array of objects (which is what a wrapper class array is), Java populates the array with the default reference value, which is null.
    -> The array arr2 does not contain Boolean objects yet; it is simply an array of three empty sots (references) waiting to hold Boolean objects.
    -> Since nothing has been assigned to index 0, it remains null.

Important Caution: The <b>NullPointerException</b>
Because <b>Boolean[]</b> (the wrapper array) defaults to <b>null</b>, you must be careful when unboxing. If you try to perform an operation that triggers unboxing on a null element, your code will crash:


❌ Error:
Boolean[] arr2 = new Boolean[3];
boolean b = arr2[0]; // This will throw a NullPointerException!

✅ Valid:
if (arr2[0] != null && arr2[0]) {
    // Safely perform logic
}

<table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr>
      <th>Primitive Type</th>
      <th>Wrapper Class</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>byte</code></td>
      <td><code>Byte</code></td>
    </tr>
    <tr>
      <td><code>short</code></td>
      <td><code>Short</code></td>
    </tr>
    <tr>
      <td><code>int</code></td>
      <td><code>Integer</code></td>
    </tr>
    <tr>
      <td><code>long</code></td>
      <td><code>Long</code></td>
    </tr>
    <tr>
      <td><code>float</code></td>
      <td><code>Float</code></td>
    </tr>
    <tr>
      <td><code>double</code></td>
      <td><code>Double</code></td>
    </tr>
    <tr>
      <td><code>char</code></td>
      <td><code>Character</code></td>
    </tr>
    <tr>
      <td><code>boolean</code></td>
      <td><code>Boolean</code></td>
    </tr>
  </tbody>
</table>`,
                    code1: `// -------------- Ex : 1 -------------
class Main {
    public static void main(String[] args) {
        boolean[] arr1 = new boolean[3];
        Boolean[] arr2 = new Boolean[3];
        System.out.println(arr1[0]);
        System.out.println(arr2[0]);
    }
}`
                }
            ]
        },
        {
            id: 1,
            section: `Multithreading`,
            title: "Multithreading in Java",
            note: [
                {
                    interview: `<b>Interview answer:</b> Multithreading allows a Java process to make progress on multiple tasks using separate threads. A <b>Thread</b> represents the execution mechanism, while a <b>Runnable</b> represents the task to execute. I usually implement Runnable and pass it to a Thread because it separates task logic from thread management and lets my class extend another class. I call start(), not run(), to start a new thread. Threads share process memory, so shared mutable data must be made thread-safe. Multithreading can improve responsiveness and overlap waiting, but it does not automatically make every program faster.`,
                    text1: `<b>The Core Idea</b>
Java runs your program in a <b>process</b>. Inside that process, multiple <b>threads</b> can execute independent paths of work. Each thread has its own call stack, while threads share the process heap and resources. Shared mutable objects must be accessed safely.

<b>Concurrency</b> means tasks make progress over overlapping time (the CPU may switch between them). <b>Parallelism</b> means tasks actually run at the same time on different CPU cores. Multithreading can improve responsiveness and overlap I/O waits, but scheduling and coordination have costs, so it does not guarantee faster execution.
<b>🔹 What is a Thread?</b>
A thread is an execution path within a process. It is often called a lightweight unit of execution; it is not itself a separate process.
Process (Your Java App)
&nbsp; &nbsp; &nbsp; ├── Thread 1 → handles UI
&nbsp; &nbsp; &nbsp; ├── Thread 2 → downloads file
&nbsp; &nbsp; &nbsp; └── Thread 3 → writes to DB

<b>🔹 Thread class vs Runnable interface</b>
<div class='table-res' style='display:block;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;'>
<table border='1' cellpadding='8' cellspacing='0' style='width:100%;min-width:760px;table-layout:auto;'>
  <thead><tr><th>Aspect</th><th>Extending Thread</th><th>Implementing Runnable</th></tr></thead>
  <tbody>
    <tr><td>Methods available</td><td>A subclass inherits Thread methods such as start() and run(). Thread.sleep() is static and pauses the currently executing thread.</td><td>Runnable defines run() only. It has no start() or sleep() method.</td></tr>
    <tr><td>Start it</td><td>Create the subclass object and call it directly: <code>myThread.start()</code>.</td><td>Wrap the Runnable in a Thread and start that Thread: <code>new Thread(myRunnable).start()</code>.</td></tr>
    <tr><td>Inheritance</td><td>Your class extends Thread, so it cannot extend another class.</td><td>Your class can extend another class and implement Runnable.</td></tr>
    <tr><td>Design</td><td>Combines task logic with thread control.</td><td>Separates task logic from the thread that runs it; usually preferred.</td></tr>
    <tr><td>Reuse</td><td>A Thread instance can only be started once.</td><td>A task can be passed to different Thread instances or an ExecutorService.</td></tr>
  </tbody>
</table></div>

In short: <b>Thread subclass = object has start() and run()</b>; 
<b>Runnable object = task has run() only</b>. Call <b>start()</b> on a Thread, never on a Runnable. Use <b>Thread.sleep(...)</b> to pause the currently executing thread; sleep is not a Runnable method.

<b>🔹 How a Runnable gets executed</b>
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
Runnable myRunnable = new MyTask() (has run(), but no start())
        |
        v
Thread worker = new Thread(myRunnable)
        |
        v
new Thread(myRunnable).start() (start() belongs to Thread)
        |
        v
JVM schedules worker and invokes task.run() on that worker


code:
Runnable task = new MyTask();
Thread worker = new Thread(task);
worker.start();
</pre>
<b>What does "Thread" mean in this example?</b>
<b>Thread</b> is the class <code>java.lang.Thread</code>. It represents the actual thread of execution. Java automatically makes <code>java.lang</code> classes available, so no import is needed.

<code>myRunnable</code> is only the task (the work to do); it is not a thread and has no <code>start()</code> method. <code>new Thread(myRunnable)</code> creates a Thread object and associates that task with it. In <code>Thread worker</code>, <code>worker</code> is simply the variable name referring to that Thread object; calling it a <b>worker thread</b> describes its role.

When <code>worker.start()</code> is called, the JVM starts a separate thread and runs the task's <code>run()</code> method on it. Do not call <code>myRunnable.start()</code> (it does not exist), and do not call <code>myRunnable.run()</code> when you intend to start another thread—a direct <code>run()</code> call executes on the current thread.

<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
Runnable task = new MyTask();        // describes the work; does not start a thread
Thread worker = new Thread(task);    // creates the Thread that will run the task
worker.start();                      // starts that thread; it then invokes task.run()
</pre>

<b>🔹 Why we use Multithreading?</b>
Keep a user interface or request handler responsive while slower I/O work runs.
Overlap independent tasks that spend time waiting for files, databases, or networks.
Use multiple CPU cores for suitable CPU-bound work.
It does not guarantee faster execution; creating and coordinating threads also has a cost.

<b>🔹 Ways to create a Thread in Java </b>
<b>1. By extending Thread class </b>
class MyThread extends Thread {
    public void run() {
        System.out.println("Thread is running...");
    }

    public static void main(String[] args) {
        MyThread t1 = new MyThread();
        t1.start(); // starts new thread
    }
}

<b>2. By implementing Runnable interface (preferred)</b>
Why prefer <b>Runnable</b>? Because Java doesn't allow multiple inheritance. If you <b>extend Thread</b>, you can't extend anything else. <b>Runnable</b> keeps your options open.

class MyTask implements Runnable {
    public void run() {
        System.out.println("Runnable thread running...");
    }

    public static void main(String[] args) {
        Thread t1 = new Thread(new MyTask());
        t1.start();
    }
}

<b> What are the states in the lifecycle of a Thread? </b>
A thread can have one of the following states during its lifetime: 
<b>New</b>:  
In this state, a Thread class object is created using a new operator, but the thread is not alive. Thread doesn't start 
until we call the start () method. 
<b>Runnable</b>:  
In this state, the thread is ready to run after calling the start () method. However, the thread is not yet selected by 
the thread scheduler. 
<b>Running</b>:  
In this state, the thread scheduler picks the thread from the ready state, and the thread is running. 
<b>Waiting/Blocked</b>:  
In this state, a thread is not running but still alive, or it is waiting for the other thread to finish. 
<b>Dead/Terminated</b>:  
A thread is in terminated or dead state when the run () method exits. 
    <b>
    NEW → RUNNABLE → RUNNING → (BLOCKED/WAITING) → TERMINATED
       &nbsp; &nbsp; &nbsp;&nbsp; &nbsp; &nbsp;&nbsp; &nbsp; &nbsp; start()              &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;sleep/wait/join
      </b>

<b>🔹 Thread Lifecycle</b>
<b>New</b> → Thread created
<b>Runnable</b> → Ready to run or currently running; Java does not expose a separate RUNNING state
<b>Blocked</b> → Waiting to enter a synchronized block
<b>Waiting</b> → Waiting without a timeout, for example join()
<b>Timed waiting</b> → Waiting with a timeout, for example sleep()
<b>Terminated</b> → Execution finished

<b>start()</b>	Starts a new thread
<b>run()</b>	Contains task logic
<b>sleep()</b>	Pauses the current thread for a time; it does not release held monitors
<b>join()</b>	Makes the calling thread wait for the target thread to finish
<b>yield()</b>	Hints that the scheduler may run another thread; there is no guarantee


The <b>run()</b> method is a core method in both the <b>Runnable</b> interface and the <b>Thread</b> class in Java. It defines the task or logic that should be executed by a thread.

When a thread is started using the <b>start()</b> method, the JVM creates a new thread of execution and internally invokes the <b>run()</b> method to execute the task defined inside it.

<b>Key Clarification (Important Interview Point)</b>
-> You should not call <b>run()</b> directly if you want multithreading.
-> You must call <b>start()</b> to execute <b>run()</b> in a new thread.

Thread t = new Thread(() -> {
    System.out.println("Running in thread: " + Thread.currentThread().getName());
});

t.start(); // New thread created



`,
                    code1: `// Save as MultithreadingExample.java and run with Java 8+
public class MultithreadingExample {
    // --------------- Runnable: define work separately from thread control -----------------
    static class OrderTask implements Runnable {
        private final String orderId;

        OrderTask(String orderId) {
            this.orderId = orderId;
        }

        @Override
        public void run() {
            System.out.println("Processing " + orderId + " on "
                    + Thread.currentThread().getName());
            try {
                Thread.sleep(200);
            } catch (InterruptedException exception) {
                Thread.currentThread().interrupt();
                System.out.println("Processing interrupted for " + orderId);
                return;
            }
            System.out.println("Completed " + orderId);
        }
    }

    // --------------- Thread subclass: specialize a Thread -----------------
    static class AuditThread extends Thread {
        AuditThread() {
            super("audit-worker");
        }

        @Override
        public void run() {
            System.out.println("Writing audit record on "
                    + Thread.currentThread().getName());
        }
    }

    public static void main(String[] args) throws InterruptedException {
        // --------------- Implement Runnable, then pass the task to a Thread -----------------
        Runnable orderTask = new OrderTask("ORD-1042");
        Thread orderWorker = new Thread(orderTask, "order-worker");

        // --------------- Extend Thread for a specialized worker -----------------
        Thread auditWorker = new AuditThread();

        orderWorker.start();
        auditWorker.start();

        // join() makes main wait until both worker threads finish.
        orderWorker.join();
        auditWorker.join();

        System.out.println("All work finished on "
                + Thread.currentThread().getName());
    }
}

// Output order can vary because the worker threads are scheduled independently:
// Processing ORD-1042 on order-worker
// Writing audit record on audit-worker
// Completed ORD-1042
// All work finished on main`
                },
                {
                    interview: `<b>Interview answer:</b> A lambda expression is not a new way of creating a Thread object. It is a shorter implementation of a functional interface such as <b>Runnable</b>. Example: <code>new Thread(() -&gt; processOrder()).start()</code> creates a Thread and passes a Runnable task to it. For production applications, I normally use <b>ExecutorService</b> instead of creating every Thread manually because a thread pool reuses threads and controls resource usage. <b>Virtual threads</b>, available from Java 21, are lightweight threads for tasks that spend much of their time waiting for I/O. They improve the scalability of blocking applications, but they do not make CPU-heavy code faster by themselves.`,
                    definition: `<b>Additional ways to run a task in Java</b>
<br/><b>3. Lambda with Runnable:</b> Use lambda syntax for a short task because <code>Runnable</code> is a functional interface with one abstract method: <code>void run()</code>.
<br/><b>4. ExecutorService:</b> Submit tasks to a managed thread pool. The executor creates and reuses worker threads and separates task submission from thread management.
<br/><b>5. Virtual threads:</b> Lightweight threads introduced as a stable feature in Java 21. They are useful for high-concurrency, I/O-heavy workloads and are usually created through <code>Executors.newVirtualThreadPerTaskExecutor()</code> or <code>Thread.ofVirtual().start(...)</code>.`,
                    text1: `<b>3. Lambda expression with Runnable</b>
<code>Runnable</code> is a functional interface because it declares only one abstract method:
<br/><code>void run()</code>

A lambda supplies the implementation of <code>run()</code>. It does not replace <code>Thread</code>; it is passed to a <code>Thread</code> constructor or an executor.

<br/><b>Real-time example:</b> Send a payment-confirmation email after an order is placed.
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
Runnable confirmationTask = () -> {
    System.out.println("Sending email...");
};

Thread emailThread = new Thread(confirmationTask, "email-worker");
emailThread.start();

// Short form
new Thread(() -> System.out.println("Email sent"), "email-worker").start();
</pre>

<b>When to use:</b> A small, one-time task where creating a named Runnable class would add unnecessary code.
<b>When not to use:</b> Do not create unbounded platform threads manually for hundreds of short tasks. Use a thread pool instead.

<br/><b>4. ExecutorService (thread pool)</b>
An <code>ExecutorService</code> manages worker threads for you. Submit <code>Runnable</code> work with <code>execute()</code> or <code>submit()</code>. Use <code>shutdown()</code> and <code>awaitTermination()</code> during application shutdown.

<br/><b>Real-time example:</b> Process 1,000 order records using at most four worker threads.

<br/><b>Important methods:</b>
• <code>execute(Runnable)</code>: submits work; it does not return a result.
• <code>submit(Runnable)</code>: returns a <code>Future&lt;?&gt;</code>.
• <code>submit(Callable&lt;T&gt;)</code>: executes work that returns a value and may throw a checked exception.
• <code>shutdown()</code>: stops accepting new tasks and finishes submitted tasks.
• <code>shutdownNow()</code>: attempts to stop active tasks and returns queued tasks.

<b>Common pool choices:</b>
• <code>Executors.newFixedThreadPool(n)</code>: fixed number of reusable platform threads.
• <code>Executors.newCachedThreadPool()</code>: creates threads as needed and reuses idle threads.
• <code>Executors.newVirtualThreadPerTaskExecutor()</code>: creates a virtual thread for each submitted task (Java 21+).
• <code>Executors.newScheduledThreadPool(n)</code>: schedules delayed or periodic tasks.

For production systems, prefer <code>ThreadPoolExecutor</code> or a framework-managed executor when custom queue size and rejection policy are important.

<br/><b>5. Virtual threads (Java 21)</b>
Virtual threads are lightweight threads managed by the JDK rather than by the operating system. They are designed for applications with many concurrent blocking operations, such as database calls, REST calls, file operations, and message broker requests.

<br/><b>They are not: </b>
• a replacement for every platform thread;
• automatically faster for CPU-heavy calculations;
• a reason to remove synchronization or ignore thread safety.

<b>Real-time example:</b> A payment service receives 10,000 concurrent requests. It can create many virtual threads, and each request can wait for an external API without permanently holding a large platform-thread pool.

<br/><b>Creating virtual threads:</b>
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
// Java 21+
Thread virtual = Thread.ofVirtual()
        .name("payment-request")
        .start(() -> callPaymentGateway());

virtual.join();
</pre>

<b>Platform Thread vs Virtual Thread</b>
<br/>• Platform threads are common OS threads and are more expensive to create.
<br/>• Virtual threads are cheaper and are designed for very high concurrency.
<br/>• Platform threads are generally better represented as a bounded pool.
<br/>• Virtual threads work well for blocking I/O when a task waits often.
<br/>• Use profiling and load testing before selecting a model.`,
                    code1: `// Requires Java 21 or later for virtual-thread APIs
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.Callable;

public class ThreadCreationMethods {
    public static void main(String[] args) throws Exception {

        // --------------- 3: Lambda expression implements Runnable ---------------
        Thread lambdaWorker = new Thread(() -> {
            System.out.println("Lambda task on "
                    + Thread.currentThread());
        }, "lambda-worker");
        lambdaWorker.start();
        lambdaWorker.join();

        // --------------- 4: ExecutorService thread pool ---------------
        ExecutorService platformPool =
                Executors.newFixedThreadPool(2);

        for (int order = 1; order &lt;= 5; order++) {
            final int orderNumber = order;

            platformPool.submit(() -> {
                System.out.println("Processing order " + orderNumber
                        + " on " + Thread.currentThread().getName());
                try {
                    Thread.sleep(200);
                } catch (InterruptedException exception) {
                    Thread.currentThread().interrupt();
                }
            });
        }

        platformPool.shutdown();
        while (!platformPool.isTerminated()) {
            platformPool.awaitTermination(1, java.util.concurrent.TimeUnit.SECONDS);
        }

        // Callable returns a value, unlike Runnable
        ExecutorService resultPool =
                Executors.newSingleThreadExecutor();

        Callable&lt;Integer&gt; calculateTax = () -> 2500 * 18 / 100;
        Future&lt;Integer&gt; taxFuture = resultPool.submit(calculateTax);

        System.out.println("Calculated tax: " + taxFuture.get());
        resultPool.shutdown();

        // --------------- 5: Virtual threads in Java 21+ ---------------
        try (ExecutorService virtualPool =
                     Executors.newVirtualThreadPerTaskExecutor()) {

            for (int request = 1; request &lt;= 10000; request++) {
                final int requestNumber = request;

                virtualPool.submit(() -> {
                    // In a real app: call a database or REST API here.
                    // Virtual threads give this blocking call better scalability.
                    System.out.println("Request " + requestNumber
                            + " on " + Thread.currentThread());
                });
            }
        } // shutdown and wait for submitted virtual tasks

        // Direct virtual-thread creation
        Thread paymentThread = Thread.ofVirtual()
                .name("payment-worker")
                .start(() -> System.out.println(
                        "Calling payment gateway on "
                                + Thread.currentThread()));

        paymentThread.join();
    }
}`
                },
                {
                    interview: `<b>Interview answer:</b> A worker thread is a thread that executes submitted background or application work instead of running the main entry-point method. In a manually created thread, the worker receives a <code>Runnable</code> task and runs it through <code>start()</code>. In an application server or thread pool, a pool of worker threads repeatedly takes tasks from a queue, executes them, and becomes available for the next task.
<br/><br/>A worker thread is not a special Java class. It is a <code>Thread</code> or virtual thread used for a work role. <code>Thread.currentThread().getName()</code> identifies the worker currently executing a task.
<br/><br/>The main thread does not automatically wait for a worker thread unless <code>join()</code>, <code>Future.get()</code>, or another synchronization mechanism is used.`,
                    definition: `<b>What is a Worker Thread?</b>
<br/>A worker thread is a background execution thread that performs a specific task while the main thread or other application threads continue doing their work.
<br/><br/>The term "worker" describes the thread's role, not a separate Java API. A normal Java thread becomes a worker thread when it is assigned work such as payment processing, email sending, inventory update, file processing, or database access.`,
                    text1: `<b>1. Worker Thread in Simple Words</b>
The main thread starts the application and begins <code>main()</code>. A worker thread handles background or parallel work, such as:
<br/>• Processing an order
<br/>• Sending an email
<br/>• Uploading a file
<br/>• Calling a database or external API
<br/>• Performing a CPU-heavy calculation

<b>Real-world example: Online Shopping Application</b>
<div class='table-res' style='display:block;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;'>
<table border='1' cellpadding='8' cellspacing='0' style='width:100%;min-width:520px;table-layout:auto;'>
<thead><tr><th>Thread</th><th>Responsibility</th></tr></thead>
<tbody>
<tr><td>Main thread</td><td>Starts the application and handles <code>main()</code> or the initial request</td></tr>
<tr><td>Worker thread 1</td><td>Processes payment</td></tr>
<tr><td>Worker thread 2</td><td>Sends order confirmation email</td></tr>
<tr><td>Worker thread 3</td><td>Updates inventory</td></tr>
</tbody>
</table></div>

<b>2. Main Thread vs Worker Thread</b>
<div class='table-res' style='display:block;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;'>
<table border='1' cellpadding='8' cellspacing='0' style='width:100%;min-width:520px;table-layout:auto;'>
<thead><tr><th>Feature</th><th>Main Thread</th><th>Worker Thread</th></tr></thead>
<tbody>
<tr><td>Creation</td><td>Created automatically by the JVM for the application entry point</td><td>Created manually or by an executor/thread pool</td></tr>
<tr><td>Starting code</td><td>Executes <code>main()</code> or the framework entry code</td><td>Executes a <code>Runnable</code>, <code>Callable</code>, or task callback</td></tr>
<tr><td>Purpose</td><td>Starts and controls application flow</td><td>Performs background or parallel work</td></tr>
<tr><td>Waiting</td><td>Main may finish before an unnamed worker finishes</td><td>A worker may be joined or its <code>Future</code> may be queried</td></tr>
</tbody>
</table></div>

<b>Important:</b> The main thread may start workers and finish first. Worker output and main output are not guaranteed to appear in the exact order you expect because thread scheduling is dynamic.

<b>3. Manually Created Worker Thread</b>
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
Thread worker = new Thread(() -> {
    System.out.println("Worker started: "
            + Thread.currentThread().getName());
}, "payment-worker");

worker.start(); // starts the worker thread

// Optional: make the calling thread wait for this worker
worker.join();
</pre>

<b>In this example:</b>
<br/>• <code>payment-worker</code> is the name of the worker thread.
<br/>• The lambda is the task implemented by <code>Runnable.run()</code>.
<br/>• <code>start()</code> schedules the worker.
<br/>• <code>join()</code> makes the caller wait for worker completion.

<b>4. Worker Threads Using ExecutorService</b>
In real applications, creating a new thread for every task can consume too many resources. An <code>ExecutorService</code> maintains a pool of reusable worker threads.

<br/><b>Example:</b>
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
ExecutorService executor =
        Executors.newFixedThreadPool(3);

executor.submit(() -> processPayment());
executor.submit(() -> sendEmail());
executor.submit(() -> updateInventory());

executor.shutdown();
</pre>

<b>How a fixed thread pool works:</b>
<br/>• Three worker threads are created.
<br/>• Tasks are placed in an internal queue.
<br/>• Idle workers take queued tasks.
<br/>• Workers are reused instead of recreated for every task.
<br/>• <code>shutdown()</code> stops accepting new tasks and allows submitted tasks to finish.

<b>5. Worker Thread vs Thread Pool</b>
<br/>• A worker thread is one execution thread.
<br/>• A thread pool is a collection that manages multiple reusable worker threads.
<br/>• The pool owns and reuses workers.
<br/>• You submit work to the pool rather than creating a thread for every task.

<b>6. Thread-Safety Reminder</b>
Worker threads share the application's memory. If they update the same mutable variable, use synchronization, an atomic class, immutable data, or a concurrent collection. Otherwise, a race condition or lost update can occur.`,
                    code1: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class WorkerThreadExample {

    public static void main(String[] args) throws InterruptedException {
        System.out.println("Main thread started: "
                + Thread.currentThread().getName());

        // ---------- Manual worker thread ----------
        Thread paymentWorker = new Thread(() -> {
            System.out.println("Processing payment on "
                    + Thread.currentThread().getName());

            try {
                Thread.sleep(200);
            } catch (InterruptedException exception) {
                Thread.currentThread().interrupt();
            }

            System.out.println("Payment completed");
        }, "payment-worker");

        paymentWorker.start();

        // ---------- Worker thread pool ----------
        ExecutorService executor =
                Executors.newFixedThreadPool(3);

        for (int taskId = 1; taskId &lt;= 5; taskId++) {
            int id = taskId;

            executor.submit(() -> {
                System.out.println(
                        "Task " + id + " running on "
                                + Thread.currentThread().getName()
                );
            });
        }

        executor.shutdown();

        // Wait for the pool's submitted tasks to finish.
        while (!executor.isTerminated()) {
            executor.awaitTermination(
                    1, java.util.concurrent.TimeUnit.SECONDS);
        }

        // Optional: wait for the separately started payment worker.
        paymentWorker.join();

        System.out.println("Main thread completed");
    }
}

// Output order may vary because threads run concurrently.
// Main thread started: main
// Processing payment on payment-worker
// Task 1 running on pool-1-thread-1
// Task 2 running on pool-1-thread-2
// Task 3 running on pool-1-thread-3
// Task 4 running on pool-1-thread-1
// Task 5 running on pool-1-thread-2
// Payment completed
// Main thread completed`
                }
            ]
        },
        {
            id: 1,
            title: "Thread importand interview quesiotns",
            note: [
                {
                    interview: `<b>Quick Interview Answers</b>
<br/><br/><b>Q1. What is a worker thread?</b>
<br/>A worker thread is a thread that executes submitted application or background work.
<br/><br/><b>Q2. Can multiple worker threads execute simultaneously?</b>
<br/>Yes, if the JVM schedules them on available CPU cores. Concurrency is always possible; true parallelism depends on available cores and the workload.
<br/><br/><b>Q3. What is a thread pool?</b>
<br/>A thread pool is a managed collection of reusable worker threads that execute submitted tasks.
<br/><br/><b>Q4. Worker thread vs thread pool?</b>
<br/>A worker thread executes work. A thread pool creates, manages, reuses, and limits worker threads.
<br/><br/><b>Q5. Is a worker thread always a daemon thread?</b>
<br/>No. Worker threads can be daemon or non-daemon threads. By default, threads created by most executor configurations are non-daemon. The thread class/creation API determines daemon status.
<br/><br/><b>Q6. Difference between start() and run()?</b>
<br/><code>start()</code> asks the JVM to start a new thread and then invokes <code>run()</code>. Calling <code>run()</code> directly executes it on the current thread and does not create a new thread.`,
                    definition: `<b>Important Java Thread Interview Questions</b>
<br/>These questions cover thread creation, lifecycle, synchronization, thread pools, executors, and virtual threads. Explain the concept, give a short real-time example, and mention when to use each approach.`,
                    text1: `<b>Q1. What is a worker thread?</b>
A worker thread performs assigned tasks, normally outside the main entry-point thread. For example, a background worker can process a payment or send an email.

<b>Q2. Can multiple worker threads execute simultaneously?</b>
Yes. Multiple worker threads can make progress concurrently. If the machine has multiple CPU cores, separate tasks can execute in parallel.

<b>Q3. What is a thread pool?</b>
A thread pool is a collection of reusable worker threads. Tasks are submitted to the pool and executed by available workers. It avoids creating a new platform thread for every task.

<b>Q4. What is the difference between a worker thread and a thread pool?</b>
• Worker thread: executes a task.
• Thread pool: manages and reuses a set of worker threads.

<b>Q5. Are worker threads always background/daemon threads?</b>
No. "Worker" describes the assigned role, while "daemon" describes JVM shutdown behavior. Worker threads can be daemon or non-daemon.

<b>Q6. Difference between start() and run()?</b>
• <code>start()</code> starts a new thread and internally invokes <code>run()</code>.
• Calling <code>run()</code> directly executes the method on the calling thread.

<b>Q7. Why is implementing Runnable preferred over extending Thread?</b>
Because Java supports only single inheritance and <code>Runnable</code> separates task logic from thread control. It also works with <code>ExecutorService</code>, which is difficult to use cleanly with a Thread subclass.

<b>Q8. What is the difference between Runnable and Callable?</b>
• <code>Runnable.run()</code> returns no result and cannot throw a checked exception.
• <code>Callable.call()</code> returns a value and may throw a checked exception.
• <code>ExecutorService.submit()</code> returns a <code>Future</code> for a <code>Callable</code>.

<b>Q9. What is a Future?</b>
A <code>Future</code> represents the result of an asynchronous task. It can report whether the task is completed and retrieve the result using <code>get()</code>. <code>get()</code> blocks until the result is available.

<b>Q10. What is the difference between synchronized and volatile?</b>
• <code>volatile</code> ensures visibility of a variable but does not provide compound-operation atomicity.
• <code>synchronized</code> provides mutual exclusion and visibility for a critical section.
• For <code>count++</code>, use <code>synchronized</code>, <code>AtomicInteger</code>, or a lock; <code>volatile</code> alone is not sufficient.

<b>Q11. What is a race condition?</b>
A race condition occurs when multiple threads access shared mutable data and the result depends on the timing of operations. Protect shared state with synchronization or atomic/thread-safe abstractions.

<b>Q12. What is the difference between wait(), sleep(), and join()?</b>
• <code>sleep()</code>: pauses the current thread for a specified time and does not release monitors.
• <code>wait()</code>: an Object method used in synchronization to release the monitor and wait for notification.
• <code>join()</code>: makes the calling thread wait until another thread terminates or the timeout expires.

<b>Q13. What happens if you call start() twice on the same Thread?</b>
It throws <code>IllegalThreadStateException</code>. A Thread object can be started only once.

<b>Q14. What is a deadlock?</b>
A deadlock occurs when two or more threads wait forever because each thread holds a resource another thread needs. Example: Thread A holds lock 1 and waits for lock 2; Thread B holds lock 2 and waits for lock 1.

<b>Q15. What is the benefit of ExecutorService over manually created threads?</b>
It reuses worker threads, limits resource usage, queues work, supports cancellation and returned results, and provides controlled shutdown.

<b>Q16. What is the difference between shutdown() and shutdownNow()?</b>
• <code>shutdown()</code> stops accepting new tasks while existing and queued tasks continue.
• <code>shutdownNow()</code> attempts to interrupt running tasks and returns queued tasks.

<b>Q17. What are virtual threads?</b>
Virtual threads are lightweight JDK-managed threads introduced as a stable Java 21 feature. They are useful for high-concurrency, blocking I/O applications, not for every CPU-heavy task.

<b>Q18. Why are virtual threads not a replacement for every thread pool?</b>
They scale blocking I/O well, but CPU-bound work still depends on available CPU cores. Bounded thread pools, virtual threads, and platform thread models should be selected based on workload and measured load-test results.`,
                    code1: `// --------------- Interview answers with runnable code ---------------
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class ThreadInterviewDemo {
    public static void main(String[] args) throws Exception {

        // Worker thread and start() vs run()
        Thread worker = new Thread(() -> {
            System.out.println("Worker: "
                    + Thread.currentThread().getName());
        }, "payment-worker");

        worker.start(); // Creates and starts a worker thread
        worker.join();  // Caller waits for the worker

        // Runnable has no return value
        ExecutorService pool =
                Executors.newFixedThreadPool(2);

        pool.execute(() ->
                System.out.println("Runnable task executed"));

        // Callable returns a value
        Callable&lt;Integer&gt; calculateTax = () -> 2500 * 18 / 100;
        Future&lt;Integer&gt; taxFuture =
                pool.submit(calculateTax);

        System.out.println("Tax: " + taxFuture.get());

        pool.shutdown();
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "race condition",
            note: [
                {

                    definition: `A <b>race condition</b> happens when <b>two or more threads access shared mutable data at the same time, and the final result depends on the unpredictable order (timing) in which the threads run</b>. At least one thread modifies the data, and nothing makes the access safe, so the outcome can be wrong, different on every run, and very hard to reproduce.`,

                    text1: `A <b>race condition</b> occurs when multiple threads access and modify the same shared resource simultaneously, and the final result depends on the order in which the threads execute.

  <b>Why it happens</b>
An operation like count++ looks like one step, but it is really <b>three steps: read, add 1, write back</b>. This is not <b>atomic</b>. If two threads interleave between these steps, one update overwrites the other and is <b>lost</b>.

<b>Example of lost update (count = 5)</b>
1. Thread A reads 5.
2. Thread B reads 5 (before A has written).
3. Thread A writes 6.
4. Thread B writes 6.
Expected 7, got 6. One increment vanished.

<b>Two common types of race condition</b>
1. <b>Read-modify-write</b>: count++, balance = balance + amount. Threads overwrite each other's result.
2. <b>Check-then-act</b>: if (stock > 0) { stock--; }. Another thread can change the value between the check and the act. Zomato example: only <b>1 biryani left</b>, two users click Order at the same moment, both see stock = 1, both pass the check, and stock becomes -1 (oversold).

<b>Key terms</b>
<b>Shared mutable state</b>: data that more than one thread can read and change. It is the root cause. If data is immutable or not shared, there is no race.
<b>Critical section</b>: the block of code that touches shared data and must run by only one thread at a time.
<b>Atomic operation</b>: an operation that completes fully or not at all, with no other thread seeing a half-done state.
<b>Visibility</b>: without proper synchronization, one thread may not even see the latest value written by another thread.

<b>How to fix it in Java</b>
1. <b>synchronized</b> (method or block): only one thread can enter the critical section at a time, and it also guarantees visibility.
2. <b>AtomicInteger / AtomicLong</b>: lock-free atomic operations like incrementAndGet(), good for simple counters.
3. <b>ReentrantLock</b> (java.util.concurrent.locks): explicit lock and unlock, with more control (tryLock, timeouts). Always unlock in a finally block.
4. <b>volatile</b>: gives visibility only. It does <b>NOT</b> make count++ atomic, so it does not fix read-modify-write races.
5. <b>Thread-safe collections</b> such as ConcurrentHashMap instead of HashMap.
6. <b>Avoid sharing</b>: use immutable objects, local variables, or ThreadLocal.

<b>Important points to remember</b>
<b>Race conditions do not throw exceptions.</b> The program runs and silently gives wrong results.
<b>Bugs are intermittent.</b> It may work 100 times and fail on the 101st, so tests can pass while production fails.
Keep the <b>synchronized block as small as possible</b>, since big locks reduce performance.
Do the <b>check and the act inside the same lock</b>, otherwise the check-then-act race remains.
Race condition is different from <b>deadlock</b> (threads waiting on each other forever) and from <b>data race</b> (unsynchronized access to the same variable, which is one specific cause of race conditions).`,

                    code1: `// ----- Imagine a bank account has ₹1,000. Two threads try to withdraw ₹700 simultaneously. ----
  class BankAccount {

    int balance = 1000;

    public void withdraw(int amount) {

        if (balance >= amount) {

            System.out.println(Thread.currentThread().getName()
                    + " is processing withdrawal");

            balance = balance - amount;

            System.out.println(Thread.currentThread().getName()
                    + " remaining balance: " + balance);
        }
    }
}

public class RaceConditionExample {

    public static void main(String[] args) {

        BankAccount account = new BankAccount();

        Thread t1 = new Thread(() -> account.withdraw(700), "Thread-1");

        Thread t2 = new Thread(() -> account.withdraw(700), "Thread-2");

        t1.start();
        t2.start();
    }
}

// Expected Behaviour
// - Initial balance = ₹1,000.
// - Thread-1 withdraws ₹700.
// - Remaining balance = ₹300.
// - Thread-2 should not be allowed to withdraw ₹700 because only ₹300 is available.
//----------------------
// Step 1: Thread-1 checks the balance
// - Thread-1 reads the current balance (₹1,000).
// - It checks whether 1000 >= 700.
// - Condition is true, so it proceeds with the withdrawal.
// Step 2: Thread-2 checks the balance
// - Before Thread-1 updates the balance, Thread-2 reads the balance (₹1,000).
// - It checks whether 1000 >= 700.
// - Condition is true, so it also proceeds with the withdrawal.
// Step 3: Thread-1 calculates the remaining balance
// - Thread-1 calculates 1000 - 700.
// - Result = ₹300.
// - The calculated result is ready to be assigned to balance.
// Step 4: Thread-2 calculates the remaining balance
// - Thread-2 also calculates 1000 - 700.
// - Result = ₹300.
// - It also prepares to update the balance.
// Step 5: Thread-1 updates the balance
// - Thread-1 assigns ₹300 to the shared balance variable.
// - Current balance = ₹300.
// Step 6: Thread-2 updates the balance
// - Thread-2 also assigns ₹300 to the shared balance variable.
// - Current balance = ₹300.

// ----- What went wrong? ----
// - Both threads read the same initial balance (₹1,000).
// - Both threads independently checked the withdrawal condition.
// - Both threads calculated the remaining balance using the same old value.
// - Both threads updated the same shared variable.
// - As a result, the balance is ₹300 instead of the expected -₹400 if both withdrawals were allowed.



  // --------------- Ex1 : Lost update (read-modify-write race) ---------------
import java.util.concurrent.atomic.AtomicInteger;

public class RaceConditionDemo {

    static int unsafeCount = 0;                         // shared, NOT protected
    static int syncCount = 0;                           // protected by synchronized
    static AtomicInteger atomicCount = new AtomicInteger(0); // protected by atomics

    static void unsafeIncrement() {
        unsafeCount++;           // read -> add -> write (3 steps, not atomic)
    }

    static synchronized void syncIncrement() {
        syncCount++;             // only one thread at a time
    }

    // Runs the task 100000 times in each of 2 threads and waits for both
    static void runTwoThreads(Runnable task) throws InterruptedException {
        Runnable loop = () -> {
            for (int i = 0; i < 100000; i++) {
                task.run();
            }
        };
        Thread t1 = new Thread(loop, "Thread-A");
        Thread t2 = new Thread(loop, "Thread-B");
        t1.start();
        t2.start();
        t1.join();
        t2.join();
    }

    public static void main(String[] args) throws Exception {
        runTwoThreads(RaceConditionDemo::unsafeIncrement);
        runTwoThreads(RaceConditionDemo::syncIncrement);
        runTwoThreads(() -> atomicCount.incrementAndGet());

        System.out.println("Expected          : 200000");
        System.out.println("Unsafe (race)     : " + unsafeCount);   // usually LESS than 200000, changes every run
        System.out.println("synchronized      : " + syncCount);     // always 200000
        System.out.println("AtomicInteger     : " + atomicCount.get()); // always 200000
    }
}


// --------------- Ex2 : Check-then-act race (Zomato last biryani) ---------------
// class BiryaniStock {
//     private int stock = 1;
//
//     // UNSAFE: two threads can both pass the check before either decrements
//     public boolean orderUnsafe(String user) throws InterruptedException {
//         if (stock > 0) {                  // CHECK
//             Thread.sleep(10);             // simulates delay, makes the race easy to see
//             stock--;                      // ACT
//             System.out.println(user + " got the biryani, stock = " + stock);
//             return true;
//         }
//         return false;
//     }
//
//     // SAFE: check and act happen together inside one lock
//     public synchronized boolean orderSafe(String user) throws InterruptedException {
//         if (stock > 0) {
//             Thread.sleep(10);
//             stock--;
//             System.out.println(user + " got the biryani, stock = " + stock);
//             return true;
//         }
//         System.out.println(user + " : sold out");
//         return false;
//     }
//
//     public static void main(String[] args) throws Exception {
//         BiryaniStock shop = new BiryaniStock();
//         Thread u1 = new Thread(() -> { try { shop.orderUnsafe("User1"); } catch (Exception e) {} });
//         Thread u2 = new Thread(() -> { try { shop.orderUnsafe("User2"); } catch (Exception e) {} });
//         u1.start(); u2.start();
//         u1.join(); u2.join();
//         // Unsafe output: both users get it and stock becomes -1 (oversold)
//         // Replace orderUnsafe with orderSafe: one user gets it, the other sees "sold out"
//     }
// }


// --------------- Ex3 : ReentrantLock version of the fix ---------------
// import java.util.concurrent.locks.ReentrantLock;
//
// class SafeCounter {
//     private int count = 0;
//     private final ReentrantLock lock = new ReentrantLock();
//
//     public void increment() {
//         lock.lock();
//         try {
//             count++;
//         } finally {
//             lock.unlock();   // ALWAYS unlock in finally
//         }
//     }
//
//     public int get() {
//         lock.lock();
//         try {
//             return count;
//         } finally {
//             lock.unlock();
//         }
//     }
// }


// --------------- Ex : 4 -------------------
// What is a race condition?
// A race condition occurs when multiple threads access and modify shared data concurrently, and the correctness of the result depends on their execution timing.

class TicketBooking {

    private int availableTickets = 5;

    public synchronized void bookTicket(String user, int tickets) {

        System.out.println(user + " trying to book " + tickets + " ticket(s)");

        if (availableTickets >= tickets) {
            System.out.println("Booking in progress for " + user);

            try {
                Thread.sleep(1000); // Simulate DB operation
            } catch (InterruptedException e) {
                e.printStackTrace();
            }

            availableTickets -= tickets;

            System.out.println(user + " booked " + tickets +
                    " ticket(s). Remaining: " + availableTickets);
        } else {
            System.out.println("Sorry " + user +
                    ", only " + availableTickets + " ticket(s) left.");
        }
    }
}

class User extends Thread {

    private TicketBooking booking;
    private String userName;
    private int tickets;

    public User(TicketBooking booking, String userName, int tickets) {
        this.booking = booking;
        this.userName = userName;
        this.tickets = tickets;
    }

    @Override
    public void run() {
        booking.bookTicket(userName, tickets);
    }
}

public class Main {

    public static void main(String[] args) {

        TicketBooking booking = new TicketBooking();

        User u1 = new User(booking, "Anand", 2);
        User u2 = new User(booking, "Vamshi", 3);
        User u3 = new User(booking, "Ramesh", 2);

        u1.start();
        u2.start();
        u3.start();
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "synchronized",
            note: [
                {
                    interview: `<b>Interview answer:</b> The <code>synchronized</code> keyword in Java controls access to a critical section using an object's intrinsic monitor (lock). Before entering a synchronized method or block, a thread must acquire that monitor; other threads using the same monitor wait until it is released. Synchronization provides mutual exclusion and visibility of changes made before the lock was released. An instance synchronized method locks <code>this</code>, a synchronized block locks the object named in its expression, and a static synchronized method locks the class's <code>Class</code> object. The lock is reentrant. Synchronization does not automatically protect code that uses a different lock, guarantee thread ordering, or prevent deadlocks.`,
                    definition: `<b>Definition:</b> <code>synchronized</code> is a Java keyword that acquires an object's intrinsic monitor for a method or a block. Only one thread at a time can hold a given monitor. A thread releases the monitor when it exits the synchronized method or block, including when it exits by throwing an exception.`,
                    text1: `<b>Why use synchronized?</b>
Compound operations such as “check stock, then subtract quantity” involve multiple steps. If two threads perform those steps together on shared state, they can both see the same old value and produce an incorrect result. Synchronize the whole critical section on a shared lock so the check and update happen atomically with respect to other threads using that same lock.

<b>Monitor-lock diagram</b>
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
Thread A -- acquire inventory monitor --> enter critical section
Thread B -- tries same monitor ---------> waits
Thread A -- exits synchronized section -> releases monitor
Thread B -- acquires monitor ----------> enters critical section
</pre>

<b>Forms of synchronized</b>
<div class='table-res' style='display:block;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;'>
<table border='1' cellpadding='8' cellspacing='0' style='width:100%;min-width:720px;table-layout:auto;'>
  <thead><tr><th>Form</th><th>Lock used</th><th>Typical use</th></tr></thead>
  <tbody>
    <tr><td>Instance synchronized method: <code>synchronized void update()</code></td><td>The current object, <code>this</code>.</td><td>Protects instance state when all participating threads synchronize on the same object.</td></tr>
    <tr><td>Synchronized block: <code>synchronized (lock) { ... }</code></td><td>The object reference in the parentheses.</td><td>Protects only a critical section; use the same shared lock everywhere that accesses the protected state.</td></tr>
    <tr><td>Static synchronized method: <code>static synchronized void update()</code></td><td>The class monitor, for example <code>Inventory.class</code>.</td><td>Protects static state shared by all instances of that class.</td></tr>
  </tbody>
</table></div>

<b>Important details</b>
<ul>
  <li>An instance synchronized method and a block using <code>synchronized (this)</code> lock the same object's monitor.</li>
  <li>A static synchronized method locks the class object, not any particular instance. An instance lock and a class lock are different locks.</li>
  <li>Locks are reentrant: a thread that already owns a monitor can enter another synchronized section guarded by that same monitor.</li>
  <li>Synchronization only coordinates threads that use the same monitor. Synchronizing on a new object each time does not protect shared state from other callers.</li>
  <li>Keep critical sections small. Avoid locking publicly accessible objects, strings, or objects whose identity might be shared unexpectedly.</li>
  <li>Use a consistent lock-acquisition order to reduce deadlock risk. Synchronization does not guarantee fairness or which waiting thread runs next.</li>
  <li><code>volatile</code> is not a replacement for synchronization when an operation has multiple steps, such as incrementing a counter.</li>
</ul>`,
                    code1: `// Save as SynchronizedExample.java and run with Java 8+
public class SynchronizedExample {
    static class Inventory {
        private int stock = 10;

        // --------------- Ex1: synchronized instance method -----------------
        // Locks this Inventory object's monitor for the whole method.
        public synchronized boolean reserve(String orderId, int quantity) {
            if (quantity <= 0) {
                throw new IllegalArgumentException("Quantity must be positive");
            }
            if (stock < quantity) {
                System.out.println(orderId + " rejected; stock=" + stock);
                return false;
            }

            stock -= quantity;
            System.out.println(orderId + " reserved " + quantity
                    + "; remaining stock=" + stock);
            return true;
        }

        // --------------- Ex2: synchronized block -----------------
        // This block uses the same monitor as the synchronized method above.
        public boolean reserveWithBlock(String orderId, int quantity) {
            synchronized (this) {
                if (quantity <= 0) {
                    throw new IllegalArgumentException("Quantity must be positive");
                }
                if (stock < quantity) {
                    System.out.println(orderId + " rejected; stock=" + stock);
                    return false;
                }

                stock -= quantity;
                System.out.println(orderId + " reserved " + quantity
                        + "; remaining stock=" + stock);
                return true;
            }
        }

        public synchronized int getStock() {
            return stock;
        }
    }

    static class OrderTask implements Runnable {
        private final Inventory inventory;
        private final String orderId;
        private final int quantity;

        OrderTask(Inventory inventory, String orderId, int quantity) {
            this.inventory = inventory;
            this.orderId = orderId;
            this.quantity = quantity;
        }

        @Override
        public void run() {
            inventory.reserve(orderId, quantity);
        }
    }

    // Shared static state is protected by SynchronizedExample.class.
    private static int completedOrders;

    // --------------- Ex3: static synchronized method -----------------
    private static synchronized void recordCompletedOrder() {
        completedOrders++;
    }

    public static void main(String[] args) throws InterruptedException {
        Inventory inventory = new Inventory();

        // --------------- Ex4: concurrent real-world inventory requests -----------------
        Thread orderA = new Thread(
                new OrderTask(inventory, "ORDER-A", 7), "order-worker-A");
        Thread orderB = new Thread(
                () -> inventory.reserveWithBlock("ORDER-B", 5), "order-worker-B");

        orderA.start();
        orderB.start();
        orderA.join();
        orderB.join();

        // Since total requested stock (12) exceeds available stock (10),
        // at most one order can reserve successfully.
        System.out.println("Final stock: " + inventory.getStock());

        // Demonstrate a static synchronized method protecting class-level state.
        Thread recorderA = new Thread(SynchronizedExample::recordCompletedOrder);
        Thread recorderB = new Thread(SynchronizedExample::recordCompletedOrder);
        recorderA.start();
        recorderB.start();
        recorderA.join();
        recorderB.join();
        System.out.println("Recorded orders: " + completedOrders);
    }
}

// The order in which ORDER-A and ORDER-B acquire the lock can vary.
// Exactly one reservation succeeds; final stock is either 3 or 5.
// Recorded orders: 2`
                }
            ]
        },
        {
            id: 1,
            title: "ExecutorService",
            note: [
                {
                    interview: `<b>Interview answer:</b> <code>ExecutorService</code> is an interface in <code>java.util.concurrent</code> that accepts tasks and manages their execution using worker threads. Instead of creating a new Thread for every task, I submit a Runnable or Callable to an executor, often backed by a thread pool. <code>execute()</code> runs a Runnable without returning a result; <code>submit()</code> returns a Future so I can wait for a result or detect failure. I shut down executors I own and handle task exceptions and interruption.`,
                    definition: `<b>Definition:</b> <code>ExecutorService</code> extends <code>Executor</code> with methods for submitting tasks, retrieving results through <code>Future</code>, running groups of tasks, and shutting down the service. It separates the task from the threads that execute it.`,
                    text1: `<b>Why use ExecutorService?</b>
Creating a Thread for every task makes it hard to control the number of threads, reuse workers, collect results, handle failures, and clean up. An ExecutorService manages workers and accepts tasks for execution.

<b>How it works</b>
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
Runnable / Callable task
        |
        v
executor.submit(task)
        |
        v
ExecutorService schedules it on a worker thread
        |
        +--> Runnable: work without a returned result
        |
        +--> Callable&lt;T&gt;: returns T or throws an exception
                   |
                   v
                Future&lt;T&gt;: represents the result when ready
</pre>

<b>Important methods</b>
<div class='table-res' style='display:block;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;'>
<table border='1' cellpadding='8' cellspacing='0' style='width:100%;min-width:650px;table-layout:auto;'>
  <thead><tr><th>Method</th><th>What it does</th><th>Note</th></tr></thead>
  <tbody>
    <tr><td><code>execute(Runnable)</code></td><td>Submits work with no result.</td><td>Does not return a Future.</td></tr>
    <tr><td><code>submit(Runnable / Callable)</code></td><td>Submits work and returns a Future.</td><td>Callable can return a value; failures are reported by Future.get() as ExecutionException.</td></tr>
    <tr><td><code>invokeAll(tasks)</code></td><td>Runs a group of tasks and returns their Futures.</td><td>Waits for all tasks to complete.</td></tr>
    <tr><td><code>shutdown()</code></td><td>Stops accepting new work.</td><td>Previously submitted tasks can finish; this call does not wait.</td></tr>
    <tr><td><code>shutdownNow()</code></td><td>Attempts to interrupt active work and returns tasks not yet started.</td><td>Tasks must cooperate with interruption to stop promptly.</td></tr>
    <tr><td><code>awaitTermination(timeout, unit)</code></td><td>Waits for shutdown to finish.</td><td>Returns false if the timeout expires first.</td></tr>
  </tbody>
</table></div>

<b>Thread-pool choices</b>
<code>newFixedThreadPool(n)</code> reuses up to n workers; <code>newSingleThreadExecutor()</code> runs tasks one at a time; <code>newScheduledThreadPool(n)</code> supports delayed and periodic tasks. A cached pool can grow as needed and should be chosen carefully. Choose pool size and queue capacity based on the workload; an unbounded queue can grow without limit.

<b>Cleanup and errors</b>
Call <code>shutdown()</code> when finished accepting tasks. Use <code>awaitTermination()</code> to wait for completion and <code>shutdownNow()</code> if a bounded wait expires. If interrupted, restore the interrupt flag with <code>Thread.currentThread().interrupt()</code>. A timed <code>Future.get()</code> limits how long the caller waits; it does not guarantee that the underlying task stops.`,
                    code1: `// Save as ExecutorServiceExample.java and run with Java 8+
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;

public class ExecutorServiceExample {
    // --------------- Ex1: Callable task that returns a value -----------------
    private static Callable<Integer> calculateTotalWithTax(
            String item, int priceInCents) {
        return () -> {
            System.out.println("Calculating " + item + " on "
                   + Thread.currentThread().getName());
            return priceInCents + priceInCents / 10;
        };
    }

    public static void main(String[] args) {
        ExecutorService executor = Executors.newFixedThreadPool(2);
        try {
            // --------------- Ex2: submit Callable and read its Future -----------------
            Future<Integer> bookPrice =
                   executor.submit(calculateTotalWithTax("Book", 2000));
            Future<Integer> bagPrice =
                   executor.submit(calculateTotalWithTax("Bag", 5000));

            int total = bookPrice.get(2, TimeUnit.SECONDS)
                   + bagPrice.get(2, TimeUnit.SECONDS);
            System.out.println("Total with tax: " + total + " cents");

            // --------------- Ex3: submit Runnable for work without a result -----------------
            Future<?> audit = executor.submit(() ->
                   System.out.println("Audit recorded on "
                           + Thread.currentThread().getName()));
            audit.get(2, TimeUnit.SECONDS);

            // --------------- Ex4: invokeAll for a group of tasks -----------------
            List<Callable<String>> checks = Arrays.asList(
                   () -> "Inventory check complete",
                   () -> "Payment check complete");
            List<Future<String>> results = executor.invokeAll(checks);
            for (Future<String> result : results) {
               System.out.println(result.get());
            }
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            System.err.println("Main thread was interrupted");
        } catch (ExecutionException exception) {
            System.err.println("A task failed: " + exception.getCause());
        } catch (TimeoutException exception) {
            System.err.println("A task did not finish before the timeout");
        } finally {
            // --------------- Ex5: shut down and wait for worker cleanup -----------------
            executor.shutdown();
            try {
               if (!executor.awaitTermination(3, TimeUnit.SECONDS)) {
                   executor.shutdownNow();
               }
            } catch (InterruptedException exception) {
               executor.shutdownNow();
               Thread.currentThread().interrupt();
            }
        }
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "CompletableFuture",
            note: [
                {
                    interview: `<b>Interview answer:</b> <code>CompletableFuture&lt;T&gt;</code> represents a result that may be produced asynchronously and lets me compose dependent work without blocking between each step. I use <code>supplyAsync()</code> for a value-producing task, <code>thenApply()</code> to transform a result, <code>thenCompose()</code> to chain another asynchronous operation, and <code>thenCombine()</code> to combine independent results. I handle failures in the pipeline and wait with <code>join()</code> or <code>get()</code> only when the caller actually needs the result.`,
                    definition: `<b>Definition:</b> <code>CompletableFuture&lt;T&gt;</code>, introduced in Java 8, implements <code>Future&lt;T&gt;</code> and <code>CompletionStage&lt;T&gt;</code>. It represents an eventual result and allows asynchronous tasks and their follow-up stages to be composed, combined, or handled when they fail.`,
                    text1: `<b>Asynchronous pipeline</b>
<pre style='white-space:pre;overflow-x:auto;max-width:100%;padding:12px;background:#f1f5f9;border-radius:8px;'>
start task -> CompletableFuture&lt;T&gt;
                    |
                    +--> thenApply: transform a value
                    +--> thenCompose: chain another async task
                    +--> thenCombine: combine independent results
                    +--> exceptionally / handle: deal with failure
                    |
                    v
             join() or get() when result is needed
</pre>

<b>Common methods</b>
<div class='table-res' style='display:block;width:100%;max-width:100%;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;'>
<table border='1' cellpadding='8' cellspacing='0' style='width:100%;min-width:700px;table-layout:auto;'>
  <thead><tr><th>Method</th><th>Purpose</th><th>Key point</th></tr></thead>
  <tbody>
    <tr><td><code>supplyAsync(Supplier)</code></td><td>Run work that produces a value.</td><td>Returns CompletableFuture&lt;T&gt;.</td></tr>
    <tr><td><code>runAsync(Runnable)</code></td><td>Run work with no result.</td><td>Returns CompletableFuture&lt;Void&gt;.</td></tr>
    <tr><td><code>thenApply(Function)</code></td><td>Transform the previous result.</td><td>Use when the next operation returns a regular value.</td></tr>
    <tr><td><code>thenCompose(Function)</code></td><td>Chain another future-producing operation.</td><td>Flattens nested futures, similar to flatMap.</td></tr>
    <tr><td><code>thenCombine(other, BiFunction)</code></td><td>Combine two independent results.</td><td>Runs when both stages complete normally.</td></tr>
    <tr><td><code>allOf(futures...)</code></td><td>Wait for several futures.</td><td>Returns CompletableFuture&lt;Void&gt;; read each result from its own future.</td></tr>
    <tr><td><code>exceptionally(Function)</code></td><td>Recover from failure with a fallback.</td><td>Receives the failure and returns a fallback result.</td></tr>
    <tr><td><code>handle(BiFunction)</code></td><td>Transform success or failure.</td><td>Receives the result and exception; one can be null.</td></tr>
    <tr><td><code>whenComplete(BiConsumer)</code></td><td>Observe completion, often for logging.</td><td>Does not normally turn a failed stage into success.</td></tr>
    <tr><td><code>join() / get()</code></td><td>Wait for completion and retrieve the result.</td><td>join() throws unchecked CompletionException; get() has checked exceptions and timed overloads.</td></tr>
  </tbody>
</table></div>

<b>thenApply vs thenCompose</b>
Use <code>thenApply()</code> when your function returns a normal value. Use <code>thenCompose()</code> when it returns another CompletableFuture; this avoids a nested <code>CompletableFuture&lt;CompletableFuture&lt;T&gt;&gt;</code>.

<b>Threading and failures</b>
Async methods without an explicit Executor commonly use the shared <code>ForkJoinPool.commonPool()</code>. Supply an Executor when work needs a dedicated, managed pool, especially for blocking I/O. Non-async continuations can execute on the thread that completes the previous stage. Exceptions propagate down the pipeline until handled; <code>join()</code> wraps failures in CompletionException. Shut down only executors your code owns.`,
                    code1: `// Save as CompletableFutureExample.java and run with Java 8+
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CompletionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public class CompletableFutureExample {
    private static String loadCustomerId() {
        return "C-1042";
    }

    private static CompletableFuture<String> loadOrderSummary(
            String customerId, ExecutorService executor) {
        return CompletableFuture.supplyAsync(
               () -> customerId + " has 3 recent orders", executor);
    }

    public static void main(String[] args) {
        ExecutorService executor = Executors.newFixedThreadPool(3);
        try {
            // --------------- Ex1: supplyAsync + thenApply -----------------
            CompletableFuture<String> customerName =
                   CompletableFuture.supplyAsync(() -> "Maya", executor)
                           .thenApply(String::toUpperCase);

            // --------------- Ex2: thenCompose chains dependent async work -----------------
            CompletableFuture<String> orderSummary =
                   CompletableFuture.supplyAsync(
                                   CompletableFutureExample::loadCustomerId, executor)
                           .thenCompose(id -> loadOrderSummary(id, executor));

            // --------------- Ex3: thenCombine combines independent work -----------------
            CompletableFuture<Integer> orderCount =
                   CompletableFuture.supplyAsync(() -> 3, executor);
            CompletableFuture<Double> rewardPoints =
                   CompletableFuture.supplyAsync(() -> 125.5, executor);
            CompletableFuture<String> accountSummary =
                   orderCount.thenCombine(rewardPoints,
                           (count, points) -> count + " orders; "
                                   + points + " reward points");

            // --------------- Ex4: runAsync performs work without a result -----------------
            CompletableFuture<Void> audit = CompletableFuture.runAsync(
                   () -> System.out.println("Audit saved"), executor);

            // --------------- Ex5: exceptionally recovers from a failure -----------------
            CompletableFuture<String> profile =
                   CompletableFuture.<String>supplyAsync(() -> {
                       throw new IllegalStateException("Profile service unavailable");
                   }, executor).exceptionally(exception -> "Guest profile");

            // --------------- Ex6: handle examines success or failure -----------------
            CompletableFuture<String> safeName = customerName.handle(
                   (name, exception) ->
                           exception == null ? name : "Unknown customer");

            // --------------- Ex7: whenComplete observes a result -----------------
            CompletableFuture<String> observedName = safeName.whenComplete(
                   (name, exception) -> {
                       if (exception == null) {
                           System.out.println("Loaded customer: " + name);
                       } else {
                           System.err.println("Customer lookup failed: " + exception);
                       }
                   });

            // --------------- Ex8: allOf waits for all stages -----------------
            CompletableFuture<Void> allDone = CompletableFuture.allOf(
                   observedName, orderSummary, accountSummary, audit, profile);
            allDone.join();

            System.out.println("Name: " + observedName.join());
            System.out.println("Orders: " + orderSummary.join());
            System.out.println("Account: " + accountSummary.join());
            System.out.println("Profile: " + profile.join());

            // --------------- Ex9: completedFuture starts with an existing value -----------------
            CompletableFuture<Integer> parsedId =
                   CompletableFuture.completedFuture("1042")
                           .thenApply(Integer::parseInt);
            System.out.println("Parsed ID: " + parsedId.join());

            // --------------- Ex10: join reports an unhandled failure -----------------
            CompletableFuture<String> failedTask =
                   CompletableFuture.supplyAsync(() -> {
                       throw new IllegalArgumentException("Invalid order");
                   }, executor);
            try {
               failedTask.join();
            } catch (CompletionException exception) {
               System.out.println("Task failed: "
                       + exception.getCause().getMessage());
            }
        } finally {
            // Shut down only the executor created by this example.
            executor.shutdown();
            try {
               if (!executor.awaitTermination(3, TimeUnit.SECONDS)) {
                   executor.shutdownNow();
               }
            } catch (InterruptedException exception) {
               executor.shutdownNow();
               Thread.currentThread().interrupt();
            }
        }
    }
}`
                }
            ]
        },
        {
            id: 1,
            section: "Java Memory",
            title: "Heap vs Stack",
            note: [
                {
                    interview: `Java memory is mainly divided into <b>stack</b> and <b>heap</b>. The stack stores method frames, local variables, and primitive values. The heap stores objects and instance data and is shared by all threads. Each thread has its own stack, but the heap is managed by the JVM and garbage collector. References may be stored on the stack (or in heap objects), while the referenced object is allocated in the heap.`,
                    definition: `<b>Stack</b> is thread-specific, fast, and used for method calls and local variables. Its data is removed automatically when a method returns. <b>Heap</b> is shared JVM memory used for objects created with <code>new</code>. Heap objects remain until the garbage collector determines that they are unreachable. Java passes method arguments by value: primitive values are copied, and object references are copied rather than the objects themselves.`,
                    text1: `<b>Heap vs Stack</b>

<b>Stack memory:</b>
• Stores method frames, primitive variables, references, and return addresses.
• Allocation and removal are automatic as methods are called and return.
• Has a limited, thread-specific size and may throw <code>StackOverflowError</code> for infinite or excessive recursion.

<b>Heap memory:</b>
• Stores objects, arrays, strings, and instance fields.
• Shared across threads.
• Managed by garbage collection.
• Insufficient heap space can throw <code>OutOfMemoryError</code>.

<b>Real-time example:</b> In an e-commerce order method, <code>orderId</code> is a primitive stored on the stack. An <code>Order</code> object is stored in the heap, while the local variable <code>order</code> on the stack holds a reference to that heap object.

<b>Important points:</b>
• <code>String</code>, <code>List</code>, and arrays are objects even if a variable name looks small.
• Two variables can refer to the same heap object.
• Reassigning an object reference does not immediately destroy the old object.
• Passing an object reference does not pass an object copy.
• <code>System.gc()</code> is only a suggestion; it does not guarantee immediate collection.`,
                    code1: `// --------------- Ex1: primitive and object memory -----------------
class Order {
    private final int orderId;
    private final String status;

    Order(int orderId, String status) {
        this.orderId = orderId;
        this.status = status;
    }

    int getOrderId() {
        return orderId;
    }
}

public class HeapVsStackExample {
    public static void processOrder(int orderId) {
        // orderId is a primitive local variable on the stack.
        Order order = new Order(orderId, "PLACED");
        // order is a reference on the stack; the Order object is in the heap.
        System.out.println("Order " + order.getOrderId() + " placed");
    }

    public static void main(String[] args) {
        processOrder(1001); // processOrder frame is removed after return.
    }
}

// --------------- Ex2: passing object references by value -----------------
import java.util.ArrayList;
import java.util.List;

class CartService {
    static void addItem(List<String> cart, String item) {
        cart.add(item); // Same heap List instance is modified.
    }

    static void replaceCart(List<String> cart) {
        cart = new ArrayList<>(); // Reassignment changes only this local reference.
        cart.add("Temporary item");
    }
}

public class ReferenceExample {
    public static void main(String[] args) {
        List<String> cart = new ArrayList<>();
        CartService.addItem(cart, "Laptop");
        System.out.println(cart); // [Laptop]

        CartService.replaceCart(cart);
        System.out.println(cart); // [Laptop]
    }
}

// --------------- Ex3: shared object reference -----------------
class Customer {
    private String name;

    Customer(String name) {
        this.name = name;
    }

    void setName(String name) {
        this.name = name;
    }
}

public class SharedReferenceExample {
    public static void main(String[] args) {
        Customer original = new Customer("Asha");
        Customer alias = original; // Both references point to the same heap object.

        alias.setName("Anand");
        System.out.println(original.name); // Anand
    }
}

// --------------- Ex4: escape from a method -----------------
class Account {
    private final String accountNumber;

    Account(String accountNumber) {
        this.accountNumber = accountNumber;
    }

    String getAccountNumber() {
        return accountNumber;
    }
}

public class HeapEscapeExample {
    public static Account createAccount() {
        Account account = new Account("AC-5001");
        return account; // Object survives method return because a reference is returned.
    }

    public static void main(String[] args) {
        Account account = createAccount();
        System.out.println(account.getAccountNumber());
    }
}`
                }
            ]
        },
                {
            id: 1,
            title: "Java Caching",
            note: [
                {
                    interview: `<b>Interview: How does application caching reduce database calls, and how do you keep cached data correct?</b>
An application cache stores the result of an expensive read under a key so equivalent requests can reuse it. In the common cache-aside pattern, the service checks the cache first. A hit returns the cached value; a miss queries the database, stores the result with a bounded lifetime, and returns it. This reduces repeated SQL reads for data that is read often and changes less frequently, but it does not eliminate database access or replace the database as the source of truth.

The difficult part is cache correctness, not the lookup. Keys must include every input that changes the result, including tenant or authorization scope where relevant. On writes, update or invalidate affected entries only after the database operation succeeds; coordinate invalidation with transaction commit when stale reads are unacceptable. TTL is a backstop, not a complete invalidation strategy. Multi-instance applications need a shared cache or an explicit invalidation mechanism because each process-local cache can otherwise hold a different value.

I choose a bounded local cache such as Caffeine for very fast, per-process reuse, or a distributed cache such as Redis when instances need shared entries. I set capacity and expiration based on data behavior, prevent cache stampedes for expensive hot keys, and monitor hit rate, misses, evictions, latency, and memory. I also test both hit and miss paths, write invalidation, failures, and tenant isolation. Caching is appropriate only when its consistency and operational costs are lower than repeatedly computing or fetching the value.`,
                    definition: `<b>Application caching</b> temporarily stores frequently reused data under a key so an application can serve repeat reads without querying the database every time. The database remains the source of truth; expiration, eviction, and write-time invalidation are required to bound memory and control stale data.`,
                    text1: `<b>1. What an application cache does</b>
A cache is a fast storage layer between application code and a slower source such as a relational database. It stores a value together with a key that identifies the request or result. For example, a product lookup may use <code>product:42</code> as its key. If the same lookup occurs again while the entry is valid, the service can return the cached product instead of issuing the same SQL query.

Caching is most useful for repeated reads where the result is reasonably stable and the cost of a database round trip or computation is meaningful. It is not automatically beneficial for highly volatile, one-off, very large, or security-sensitive data.

<b>2. Cache-aside (lazy loading)</b>
This is the common application-level pattern:
1. Build a deterministic key from the data identity and all result-affecting inputs.
2. Read the cache. If an entry exists, return it (cache hit).
3. If it is absent (cache miss), query the database.
4. Store the result with an appropriate expiration and capacity policy.
5. Return the result to the caller.

For writes, persist the change to the database first, then update or evict the affected cache entry after the database operation succeeds. If several cache keys represent the same data (for example a product-by-ID and a product-search result), all affected entries or query regions must be invalidated. When strict read-after-write behavior matters, coordinate cache actions with transaction commit rather than evicting before a transaction may roll back.

<b>3. Cache strategies</b>
<b>Cache-aside:</b> the application explicitly reads the cache, loads on a miss, and performs invalidation. It is simple and common, but every code path must follow the same rules.
<b>Read-through:</b> the cache abstraction loads data on a miss through a configured loader.
<b>Write-through:</b> writes update the cache and backing store synchronously through the cache layer; ordering and failure behavior must be defined.
<b>Write-behind:</b> cache writes are propagated to the database asynchronously. This can improve write latency, but adds durability, replay, and data-loss risks; use only with an explicit reliability design.

<b>4. Java caching layers</b>
<b>JPA persistence context / Hibernate first-level cache:</b> scoped to an EntityManager or Hibernate Session. It maintains one managed instance per entity identity within that context and can avoid duplicate entity loads there. It is not a general application cache shared across requests.
<b>Hibernate second-level cache:</b> optional entity/collection data shared across persistence contexts when configured with a provider and suitable concurrency strategy. Query caching is separate and also needs careful invalidation.
<b>Application cache:</b> explicitly caches service results or domain data. Spring's cache abstraction provides <code>@Cacheable</code>, <code>@CachePut</code>, and <code>@CacheEvict</code> while a provider supplies storage and policy.

<b>Local vs distributed provider</b>
<b>Local in-process:</b> Caffeine is fast and avoids a network hop, but each application instance has independent entries; restarts clear them and instances can disagree until expiration or invalidation.
<b>Distributed:</b> Redis or another shared service allows multiple instances to use common entries, but adds network latency, serialization, availability, capacity, and operational concerns. A distributed cache is not automatically consistent with the database.

<b>5. Keys, expiration, and eviction</b>
Keys should be stable, collision-safe, namespaced, and include every parameter that changes the result (for example tenant, locale, filters, and page). Never let one user's or tenant's data be returned for another. Do not put credentials or sensitive personal data in keys.

Set a maximum size or weight so unique keys cannot grow memory without bound. Choose expiration deliberately: expire-after-write bounds age; expire-after-access keeps frequently read entries alive but can retain stale data indefinitely without a size limit. Eviction policies such as LRU or frequency-aware policies decide what leaves when capacity is reached; expiration and eviction solve different problems.

<b>6. Correctness and production risks</b>
<b>Stale data / invalidation:</b> define which writes invalidate which keys and how writes from other services or database jobs propagate invalidation. TTL only limits, rather than eliminates, stale windows.
<b>Cache stampede:</b> many requests can miss the same expired hot key and all query the database. Use request coalescing, per-key coordination, jittered expiration, or stale-while-revalidate where appropriate.
<b>Negative caching:</b> caching “not found” can protect the database from repeated misses, but use a short lifetime and invalidate it when the record is created.
<b>Failure behavior:</b> decide whether a cache outage should fall back to the database, fail the request, or use a bounded fallback. Protect the database with timeouts, concurrency limits, and load shedding if the cache fails.
<b>Observability:</b> track hits, misses, evictions, load latency, error rate, entry count, and memory. A high hit rate alone does not prove correctness or improved end-to-end latency.
<b>Security:</b> authorize each request independently. Cache keys and cache contents must respect tenant/user boundaries; the cache must not become an authorization decision.

<b>When not to cache</b>
Avoid caching when reads are rarely repeated, results change constantly, the cache key cannot represent all relevant inputs, or stale data would be unsafe. Measure database and end-to-end latency before and after; caching adds complexity and should address a demonstrated bottleneck.`,
                    code1: `// Spring Boot example. Imports and domain types are omitted.
// Add Spring's cache starter and Caffeine as the cache provider.
@Configuration
@EnableCaching
class CacheConfiguration {
    @Bean
    CacheManager cacheManager() {
        CaffeineCacheManager manager =
                new CaffeineCacheManager("products");
        manager.setCaffeine(Caffeine.newBuilder()
                .maximumSize(10_000)
                .expireAfterWrite(Duration.ofMinutes(5)));
        return manager;
    }
}

@Service
class ProductService {
    private final ProductRepository repository;

    ProductService(ProductRepository repository) {
        this.repository = repository;
    }

    // First call loads from the database and caches the result.
    // Later calls for the same key can return from the cache.
    @Cacheable(cacheNames = "products", key = "#p0")
    public Product findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new NoSuchElementException("Product not found: " + id));
    }

    // Always execute the update, then replace the cached value on success.
    @CachePut(cacheNames = "products", key = "#p0")
    public Product update(Long id, UpdateProduct request) {
        Product product = repository.findById(id)
                .orElseThrow(() ->
                        new NoSuchElementException("Product not found: " + id));
        product.update(request);
        return repository.save(product);
    }

    // Evict the entry after a successful delete operation.
    @CacheEvict(cacheNames = "products", key = "#p0")
    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}

// Operational notes:
// - Ensure all data writers update or invalidate this cache.
// - Coordinate invalidation with transaction commit when required.
// - Spring cache annotations work through a proxy; self-invocation
//   within the same bean may bypass the cache advice.
// - For multiple application instances, use shared storage or
//   a reliable cross-instance invalidation strategy.`
                }
            ]
        },
        {
            id: 1,
            title: "Garbage Collection",
            note: [
                {
                    interview: `<b>Garbage Collection (GC)</b> is automatic heap memory management performed by the JVM. It identifies objects that are no longer reachable from GC roots and reclaims their memory. GC roots include active stack references, static fields, and certain JVM/internal references. A reference becoming <code>null</code> or going out of scope makes its object eligible for collection only when no other references remain. Developers control object reachability, while the JVM controls when collection executes.`,
                    definition: `Garbage collection removes unreachable heap objects so memory can be reused. The JVM uses algorithms and generations such as young and old generations, depending on the garbage collector. Calling <code>System.gc()</code> only requests collection and is not guaranteed to trigger it immediately. GC is not suitable for immediately releasing external resources such as database connections or file handles; use try-with-resources or <code>close()</code> methods.`,
                    text1: `<b>Garbage Collection lifecycle</b>

1. The JVM creates objects in heap memory.
2. GC identifies live objects by tracing references from GC roots.
3. Unreachable objects become eligible for garbage collection.
4. GC reclaims heap space and may compact/relocate objects.

<b>Real-time example:</b> A report service creates a temporary <code>Report</code> object for a request. After the response is sent and no request/session variable refers to it, the JVM can reclaim it.

<b>GC roots can include:</b>
• Active local variables and stack references.
• Static fields that refer to objects.
• JNI references.
• Active threads.

<b>Good practices:</b>
• Avoid keeping unnecessary static collections.
• Remove objects from caches or caches should use bounded/weak references.
• Close streams, sockets, and database resources explicitly.
• Prefer try-with-resources.
• Avoid <code>System.gc()</code> in normal application code.
• Tune based on evidence from heap dumps and GC logs, not guesswork.

<b>Memory leak in Java:</b> A leak usually means unreachable objects remain reachable because of bugs, such as adding listeners or cache entries and never removing them.`,
                    code1: `// --------------- Ex1: object becomes unreachable -----------------
class Report {
    private final String reportName;

    Report(String reportName) {
        this.reportName = reportName;
    }

    public void print() {
        System.out.println("Generating " + reportName);
    }
}

public class GarbageCollectionExample {
    public static void generateReport() {
        Report report = new Report("Monthly Sales");
        report.print();
        // After generateReport() returns, report is unreachable
        // unless another reference to it exists outside this method.
    }

    public static void main(String[] args) {
        generateReport();
        System.gc(); // Request only; JVM decides whether and when to run GC.
    }
}

// --------------- Ex2: same object has two references -----------------
class Session {
    private final String userName;

    Session(String userName) {
        this.userName = userName;
    }
}

public class ReachabilityExample {
    public static void main(String[] args) {
        Session first = new Session("Asha");
        Session second = first;

        first = null;
        // The Session object is still reachable through "second",
        // so it is not eligible for garbage collection.

        second = null;
        // Now no reference remains, so the object is eligible.
    }
}

// --------------- Ex3: avoid GC for external resource management -----------------
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class TryWithResourcesExample {
    public static void printFirstLine(String filePath) throws IOException {
        try (BufferedReader reader =
                     new BufferedReader(new FileReader(filePath))) {
            System.out.println(reader.readLine());
        } // reader.close() is called automatically.
    }

    public static void main(String[] args) {
        try {
            printFirstLine("orders.txt");
        } catch (IOException exception) {
            System.out.println("Could not read file: " + exception.getMessage());
        }
    }
}

// --------------- Ex4: cache leak caused by never removing entries -----------------
import java.util.ArrayList;
import java.util.List;

public class CacheLeakExample {
    // This static collection keeps every object reachable.
    private static final List<byte[]> BROKEN_CACHE = new ArrayList<>();

    public static void addSessionData(String sessionId) {
        BROKEN_CACHE.add(new byte[1024 * 1024]); // Missing eviction policy!
    }

    public static void main(String[] args) {
        for (int i = 0; i < 100; i++) {
            addSessionData("SESSION-" + i);
        }
        // Objects remain reachable through BROKEN_CACHE and may cause memory growth.
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Checked vs Unchecked",
            note: [
                {
                    interview: `A <b>checked exception</b> extends <code>Exception</code> (but not <code>RuntimeException</code>). The compiler requires the caller to catch it or declare it with <code>throws</code>. It represents a recoverable condition that external resources or the application can reasonably handle, such as a missing file or database failure. An <b>unchecked exception</b> extends <code>RuntimeException</code>. The compiler does not force handling because it usually represents a programming mistake or invalid state, such as <code>NullPointerException</code>, <code>IllegalArgumentException</code>, or <code>ArrayIndexOutOfBoundsException</code>.`,
                    definition: `Use checked exceptions when the caller has a meaningful way to recover. Use unchecked exceptions for invalid arguments or invalid program state. Both are subclasses of <code>Throwable</code>, and both can be caught and handled. <code>Error</code> subclasses are not normally application exceptions and should generally not be caught.`,
                    text1: `<b>Checked exception</b>
• Must be handled or declared.
• Usually represents an external, recoverable failure.
• Common examples: <code>IOException</code>, <code>SQLException</code>, <code>FileNotFoundException</code>.

<b>Unchecked exception</b>
• No compile-time handling requirement.
• Usually represents a bug or invalid input/state.
• Common examples: <code>NullPointerException</code>, <code>IllegalArgumentException</code>, <code>NumberFormatException</code>.

<b>Real-time example:</b> A payment API can catch <code>IOException</code> and retry or show a service-unavailable response. It can throw <code>IllegalArgumentException</code> if an order ID is empty because the client supplied invalid input.

<b>Handling guidelines:</b>
• Catch exceptions only where they can be handled or converted meaningfully.
• Do not catch <code>Exception</code> when a specific exception is possible.
• Do not use exceptions for normal control flow.
• Do not use <code>e.printStackTrace()</code> in production; log context with a logger.
• Preserve the original exception as a cause when wrapping it.
• Avoid broad catches that hide configuration and programming bugs.`,
                    code1: `// --------------- Ex1: checked exception handled by the caller -----------------
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class CheckedExceptionExample {
    public static String readConfig(String filePath) throws IOException {
        try (BufferedReader reader =
                     new BufferedReader(new FileReader(filePath))) {
            return reader.readLine();
        }
    }

    public static void main(String[] args) {
        try {
            String mode = readConfig("application.properties");
            System.out.println("Mode: " + mode);
        } catch (IOException exception) {
            System.out.println("Configuration is unavailable: "
                    + exception.getMessage());
        }
    }
}

// --------------- Ex2: unchecked exception for invalid user input -----------------
public class UncheckedExceptionExample {
    public static void validateAge(int age) {
        if (age < 18) {
            throw new IllegalArgumentException(
                    "Age must be 18 or above");
        }
        System.out.println("Age accepted");
    }

    public static void main(String[] args) {
        try {
            validateAge(15);
        } catch (IllegalArgumentException exception) {
            System.out.println("Invalid input: " + exception.getMessage());
        }
    }
}

// --------------- Ex3: custom checked exception -----------------
class PaymentGatewayException extends Exception {
    PaymentGatewayException(String message) {
        super(message);
    }
}

class PaymentService {
    public String pay(double amount) throws PaymentGatewayException {
        if (amount <= 0) {
            throw new PaymentGatewayException(
                    "Payment amount must be greater than zero");
        }

        return "PAYMENT-SUCCESS";
    }
}

public class CustomCheckedExceptionExample {
    public static void main(String[] args) {
        PaymentService service = new PaymentService();

        try {
            System.out.println(service.pay(2500));
        } catch (PaymentGatewayException exception) {
            System.out.println("Please retry payment: " + exception.getMessage());
        }
    }
}

// --------------- Ex4: custom unchecked exception -----------------
class EmptyOrderException extends RuntimeException {
    EmptyOrderException(String message) {
        super(message);
    }
}

class OrderService {
    public void placeOrder(String orderId) {
        if (orderId == null || orderId.trim().isEmpty()) {
            throw new EmptyOrderException(
                    "Order ID cannot be empty");
        }
        System.out.println("Order placed: " + orderId);
    }
}

public class CustomUncheckedExceptionExample {
    public static void main(String[] args) {
        new OrderService().placeOrder("");
    }
}

// --------------- Ex5: wrapping a checked exception in an unchecked exception -----------------
import java.io.IOException;

class InvoiceService {
    public void generateInvoice() {
        try {
            throw new IOException("Remote invoice service unavailable");
        } catch (IOException exception) {
            throw new RuntimeException(
                    "Could not generate invoice",
                    exception); // Original exception is preserved as the cause.
        }
    }
}

public class ExceptionWrappingExample {
    public static void main(String[] args) {
        try {
            new InvoiceService().generateInvoice();
        } catch (RuntimeException exception) {
            System.out.println(exception.getMessage());
            System.out.println("Cause: "
                    + exception.getCause().getMessage());
        }
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "shallow copy and deep copy",
            note: [
                {
                    text1: `A <b>shallow copy</b> creates a new object but copies only the references of nested objects, so both the original and copied objects share the same referenced data. In contrast, a <b>deep copy</b> creates completely independent copies of all nested objects, ensuring that changes made to the copied object do not affect the original. Shallow copies are faster and use less memory, while deep copies provide better isolation at the cost of additional memory and processing time.
                    
                    <b>1. Shallow Copy</b>
A shallow copy creates a new object and copies the primitive values of the original object to it. However, for fields that are references (objects), it only copies the memory addresses (references), not the actual objects they point to.
    <b>Result</b>: Both the original and the copied object share the same internal objects.
    <b>Implication</b>: If you modify an internal object (e.g., changing a value inside a List held by the object), that change will be reflected in both the original and the copy.

<b>2. Deep Copy</b>
A deep copy creates a new object and recursively copies all objects found in the fields. It creates entirely new instances of all reference-type objects.
    <b>Result</b>: The original and the copied object are completely independent.
    <b>Implication</b>: Modifying the internal state of the copied object will have no effect on the original object.

    <b>Implementing Shallow Copy</b>
The standard way to perform a shallow copy is by implementing the <b>Cloneable</b> interface and overriding the <b>clone()</b> method. By default, <b>super.clone()</b> performs a shallow copy.

<a href="https://github.com/anand-developer01/java-programs/blob/main/ShallowCopyVsDeepCopy.java" target="_blank">Shallow Copy Vs Deep Copy</a>
    `,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "What is Webhook in Java, how does it work (Interview Level)",
            note: [
                {
                    definition: `<b>A Webhook is an HTTP callback.</b> It is a mechanism where <b>one system (provider) automatically sends an HTTP POST request to a URL of another system (consumer)</b> the moment an <b>event</b> happens, so the consumer does not need to keep asking "is there any update?". It is also called <b>"Reverse API"</b> or <b>"Push-based API"</b> : instead of you calling the API, the API calls you. In Java, the consumer side is usually a <b>REST endpoint (Spring Boot @RestController)</b>, and the sender side uses <b>HttpClient / RestTemplate / WebClient</b>.`,
                    text1: `<b>Interview Definition :</b>
<b>Webhook = Event + HTTP POST + Callback URL.</b> You register a <b>public callback URL</b> with the provider (Razorpay, Stripe, GitHub, PayPal, Twilio, Slack). When an event occurs (payment success, code pushed, SMS delivered), the provider sends a <b>JSON payload</b> to your URL. Your Java application receives it, <b>verifies it</b>, <b>processes it</b> and replies with <b>HTTP 2xx</b> quickly.

<b>Polling vs Webhook (Most asked) :</b>
<b>Polling (Pull) :</b> client calls the server every few seconds asking for status. Wastes requests and has delay.
<b>Webhook (Push) :</b> server calls the client only when something happens. <b>Real time, fewer calls, less load.</b>
<b>Webhook vs API :</b> in a normal API <b>you are the client</b>, in a webhook <b>you are the server</b> and the provider is the client.
<b>Webhook vs WebSocket :</b> webhook is a <b>one time HTTP request per event</b> (server to server, no open connection). WebSocket is a <b>persistent two way connection</b> (usually browser to server).

<b>How does it work? (Step by step flow)</b>
1. <b>Register :</b> you give your callback URL (for example https://myapp.com/webhooks/payment) and a <b>secret key</b> to the provider dashboard.
2. <b>Event happens :</b> customer completes the payment on the provider side.
3. <b>Provider sends HTTP POST :</b> JSON body + headers (event id, <b>signature</b>) to your URL.
4. <b>Your endpoint receives :</b> reads the <b>raw body</b> and the signature header.
5. <b>Verify signature :</b> calculate <b>HMAC-SHA256</b> of the raw body using the shared secret and compare it with the header. Reject with <b>401</b> if it does not match.
6. <b>Check idempotency :</b> if this <b>event id</b> was already processed, ignore it (providers can send the same event more than once).
7. <b>Respond fast with 200 OK</b> and process the heavy work <b>asynchronously</b> (update order, send email, generate invoice).
8. <b>Retry :</b> if you return non-2xx or time out, the provider <b>retries</b> with exponential backoff (for example after 1 min, 5 min, 30 min ...), so your logic must be safe for duplicates.

<b>Webhook Receiver in Java (Spring Boot) - Key Points :</b>
1. Create a <b>@PostMapping</b> endpoint that is <b>publicly reachable</b> (use <b>ngrok</b> for local testing).
2. Read the body as <b>raw String (@RequestBody String)</b> for signature verification. If you let Spring convert it to an object first, the raw bytes change and the signature will not match.
3. <b>Always verify the signature</b> (HMAC), otherwise anybody can call your URL and fake a "payment success".
4. Use <b>MessageDigest.isEqual()</b> for comparison (constant time) to avoid timing attacks.
5. Make the handler <b>idempotent</b> (store processed event ids in DB with a unique constraint).
6. <b>Return 200 quickly</b> (within a few seconds) and push the heavy work to <b>@Async / queue (Kafka, RabbitMQ)</b>.
7. <b>Use HTTPS</b> only, and keep the secret in <b>environment variables / vault</b>, never in code.
8. <b>Log the event id and payload</b> for debugging and replay.

<b>Webhook Sender in Java - Key Points (when your system is the provider) :</b>
1. Store subscriber URLs + secret in DB.
2. When the event happens, build JSON, <b>sign it</b> (HMAC) and send POST with <b>java.net.http.HttpClient</b> (Java 11+) or <b>WebClient</b>.
3. Set <b>connect and read timeouts</b>, and <b>retry with backoff</b> on failure.
4. After max retries move the event to a <b>dead letter / failed table</b> for manual replay.

<b>Real-time examples :</b>
1. <b>Payment gateway (Razorpay / Stripe / PayPal) :</b> user pays, the browser may close before returning to your site, but the gateway still sends <b>payment.success</b> webhook, so your order is marked PAID reliably.
2. <b>GitHub :</b> on every push, GitHub calls your Jenkins / CI server URL, which starts the build automatically (CI/CD trigger).
3. <b>Twilio / SMS :</b> delivery status (delivered / failed) is posted to your URL.
4. <b>Slack / Teams alerts :</b> your Java app posts a JSON message to an incoming webhook URL to send alerts to a channel (here you are the sender).
5. <b>E-commerce shipping :</b> courier service sends "out for delivery" and "delivered" events to update the order status page.

<b>Common Problems and Solutions :</b>
<b>Duplicate events</b> : use event id + unique DB constraint (idempotency).
<b>Out of order events</b> : check the event timestamp / status before updating.
<b>Slow endpoint causing retries</b> : respond 200 first, process async.
<b>Fake calls</b> : verify HMAC signature (and optionally allow only provider IPs).
<b>Lost events when your server is down</b> : provider retries, and you can also use the provider's "resend event" option or a reconciliation job.

<b>Common Interview Questions :</b>
Q1. What is a webhook? <b>An HTTP callback where the provider POSTs event data to your URL when something happens.</b>
Q2. Webhook vs polling? <b>Webhook is push based and real time, polling is pull based and wasteful.</b>
Q3. How do you secure a webhook? <b>HTTPS + HMAC signature verification + secret in vault + optional IP allow list + replay protection with timestamp.</b>
Q4. How do you handle duplicate webhook calls? <b>Idempotency using the unique event id.</b>
Q5. What status code should you return? <b>200 / 2xx on success. Non-2xx or timeout triggers a retry.</b>
Q6. Why return 200 quickly and process later? <b>To avoid provider timeouts and retries, so use @Async or a message queue.</b>
Q7. How to test locally? <b>ngrok / localtunnel to expose localhost, or Postman / curl to send a sample payload.</b>
Q8. Webhook vs WebSocket? <b>Webhook is a one time server to server HTTP call, WebSocket is a persistent two way connection.</b>
Q9. Why read the raw body? <b>The signature is calculated on the exact raw bytes, any re-serialization changes it.</b>
Q10. Which Java classes are used? <b>Spring: @RestController, @PostMapping, @RequestHeader, @Async. Sender: HttpClient, WebClient, RestTemplate. Security: Mac (HmacSHA256), MessageDigest.isEqual.</b>`,
                    code1: `// --------------- Ex1 : Polling vs Webhook (concept) ---------------
// POLLING (bad) : client keeps asking
// while (true) {
//     status = callApi("/payments/1001/status");   // every 5 seconds
//     if (status.equals("PAID")) break;
//     Thread.sleep(5000);
// }
//
// WEBHOOK (good) : provider calls us once when payment is done
// POST https://myapp.com/webhooks/payment
// Header : X-Signature: 9f2c...
// Body   : {"eventId":"evt_101","type":"payment.success","orderId":"ORD-1001","amount":499}


// --------------- Ex2 : Webhook receiver (Spring Boot controller) ---------------
@RestController
@RequestMapping("/webhooks")
public class PaymentWebhookController {

    private final WebhookService webhookService;

    public PaymentWebhookController(WebhookService webhookService) {
        this.webhookService = webhookService;
    }

    @PostMapping("/payment")
    @ResponseStatus(HttpStatus.OK)
    public void receive(@RequestBody String rawPayload,
                        @RequestHeader("X-Signature") String signature) throws Exception {

        // 1. verify signature using RAW body
        if (!SignatureUtil.isValid(rawPayload, signature, System.getenv("WEBHOOK_SECRET"))) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid signature");
        }

        // 2. hand over to async processing and return 200 immediately
        webhookService.process(rawPayload);
    }
}


// --------------- Ex3 : HMAC SHA256 signature verification ---------------
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.HexFormat;

public class SignatureUtil {

    public static boolean isValid(String payload, String receivedSignature, String secret) throws Exception {
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));

        byte[] hash = mac.doFinal(payload.getBytes(StandardCharsets.UTF_8));
        String expected = HexFormat.of().formatHex(hash);          // Java 17+

        // constant time comparison (prevents timing attack)
        return MessageDigest.isEqual(
                expected.getBytes(StandardCharsets.UTF_8),
                receivedSignature.getBytes(StandardCharsets.UTF_8));
    }
}


// --------------- Ex4 : Idempotent + asynchronous processing ---------------
@Service
public class WebhookService {

    private final ProcessedEventRepository eventRepo;
    private final OrderService orderService;

    public WebhookService(ProcessedEventRepository eventRepo, OrderService orderService) {
        this.eventRepo = eventRepo;
        this.orderService = orderService;
    }

    @Async                                  // needs @EnableAsync on the main class
    public void process(String rawPayload) {
        // parse JSON (Jackson ObjectMapper) -> eventId, type, orderId
        String eventId = "evt_101";
        String type = "payment.success";
        String orderId = "ORD-1001";

        // idempotency : provider may send the same event again (retry)
        if (eventRepo.existsById(eventId)) {
            return;                         // already processed, ignore
        }

        if (type.equals("payment.success")) {
            orderService.markAsPaid(orderId);       // update DB
            // send email, generate invoice, reduce stock ...
        }

        eventRepo.save(new ProcessedEvent(eventId));   // unique key on eventId
    }
}


// --------------- Ex5 : Webhook sender using java.net.http.HttpClient (Java 11+) ---------------
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

public class WebhookSender {

    private static final HttpClient client = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(5))
            .build();

    public static int send(String url, String json, String secret) throws Exception {
        String signature = SignatureUtil.sign(json, secret);   // same HMAC logic, returns hex

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .timeout(Duration.ofSeconds(10))
                .header("Content-Type", "application/json")
                .header("X-Signature", signature)
                .POST(HttpRequest.BodyPublishers.ofString(json))
                .build();

        var response = client.send(request, HttpResponse.BodyHandlers.ofString());
        return response.statusCode();             // 2xx = delivered
    }

    public static void main(String[] args) throws Exception {
        String json = """
                {"eventId":"evt_101","type":"payment.success","orderId":"ORD-1001","amount":499}
                """;
        int status = send("https://myapp.com/webhooks/payment", json, "my_secret");
        System.out.println("Delivery status : " + status);
    }
}


// --------------- Ex6 : Retry with exponential backoff (sender side) ---------------
public static boolean sendWithRetry(String url, String json, String secret) throws Exception {
    int maxAttempts = 5;
    long delayMs = 1000;                          // 1 sec

    for (int attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            int status = WebhookSender.send(url, json, secret);
            if (status >= 200 && status < 300) {
                return true;                      // delivered
            }
        } catch (Exception e) {
            System.out.println("Attempt " + attempt + " failed : " + e.getMessage());
        }
        Thread.sleep(delayMs);
        delayMs = delayMs * 2;                    // 1s, 2s, 4s, 8s, 16s
    }
    return false;                                 // save to failed table / dead letter for manual replay
}


// --------------- Ex7 : Sending alert to Slack incoming webhook (real time) ---------------
String slackUrl = System.getenv("SLACK_WEBHOOK_URL");
String message = """
        {"text":"Order ORD-1001 payment failed. Please check."}
        """;

HttpRequest slackRequest = HttpRequest.newBuilder()
        .uri(URI.create(slackUrl))
        .header("Content-Type", "application/json")
        .POST(HttpRequest.BodyPublishers.ofString(message))
        .build();

HttpClient.newHttpClient().send(slackRequest, HttpResponse.BodyHandlers.ofString());
// Slack posts the message into the channel. Here OUR app is the webhook sender.


// --------------- Ex8 : Local testing with curl (ngrok exposes localhost) ---------------
// ngrok http 8080   -> gives https://abc123.ngrok.io (use this as callback URL in provider dashboard)
//
// curl -X POST http://localhost:8080/webhooks/payment
//      -H "Content-Type: application/json"
//      -H "X-Signature: <calculated-hmac>"
//      -d '{"eventId":"evt_101","type":"payment.success","orderId":"ORD-1001","amount":499}'
//
// Expected : 200 OK for valid signature, 401 for wrong signature`
                },
                {
                    definition: `A webhook is an HTTP callback: instead of your server repeatedly asking a service "has it happened yet?" (polling), the service calls a URL on your server the moment the event happens. In a Zomato UPI payment, the payment gateway (Razorpay, PayU, etc.) is the sender and Zomato's backend is the receiver.`,

                    text1: `Scenario: you order biryani for Rs.450 on Zomato and pay with UPI.
1. Zomato creates an order (ZOM123) with status PAYMENT_PENDING and asks the gateway to start a Rs.450 payment.
2. The gateway sends a UPI request to your app (GPay/PhonePe) and you approve it with your UPI PIN.
3. Your bank debits the money and NPCI tells the gateway. This can take a few seconds, or longer if the bank is slow. Meanwhile, Zomato's server doesn't know if you paid, failed, or closed the app.
4. The gateway sends an HTTP POST (the webhook) to Zomato's registered URL, e.g. /webhooks/payment, with event "payment.captured".
5. Zomato verifies the signature, marks the order PAID, notifies the restaurant, assigns a rider and pushes "Order confirmed!" to your app.
Why webhook over polling: no wasted requests, near real-time, and it works even if you closed the app after paying.

Rules for a real implementation: 
(a) verify the HMAC signature so fake "success" calls are rejected, 
(b) be idempotent because gateways retry and the same event can arrive 2-3 times, 
(c) return 200 quickly and do heavy work on a background thread pool or queue, 
(d) don't trust event order, so check the current order state before changing it, 
(e) run a reconciliation job for orders stuck in PAYMENT_PENDING because webhooks can be lost. The webhook is the source of truth for money, the app redirect is only for UX.
Java notes: ConcurrentHashMap.newKeySet() gives a thread-safe set for idempotency (add() returns false for duplicates), ExecutorService runs the heavy jobs off the request thread, and MessageDigest.isEqual compares signatures in constant time.`,

                    code1: `// --------------- Ex1 : ---------------
// Zomato backend receiving a UPI payment webhook (Java 17+, no external libraries)

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.HexFormat;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class ZomatoWebhookServer {

    private static final String WEBHOOK_SECRET = "shared_secret_from_gateway";
    private static final char QUOTE = '"';

    static class Order {
        String status;
        long amount; // in paise
        Order(String status, long amount) {
            this.status = status;
            this.amount = amount;
        }
    }

    // In-memory stores (use a DB / Redis in real life)
    private static final Map<String, Order> orders = new ConcurrentHashMap<>();
    private static final Set<String> processedEvents = ConcurrentHashMap.newKeySet();

    // Background workers: heavy work happens here, not in the request thread
    private static final ExecutorService jobPool = Executors.newFixedThreadPool(3);

    public static void main(String[] args) throws Exception {
        orders.put("ZOM123", new Order("PAYMENT_PENDING", 45000));

        HttpServer server = HttpServer.create(new InetSocketAddress(3000), 0);
        server.createContext("/webhooks/payment", ZomatoWebhookServer::handleWebhook);
        server.start();
        System.out.println("Zomato server on 3000");
    }

    private static void handleWebhook(HttpExchange exchange) {
        try {
            if (!"POST".equals(exchange.getRequestMethod())) {
                reply(exchange, 405);
                return;
            }

            String rawBody = new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
            String signature = exchange.getRequestHeaders().getFirst("x-signature");

            // 1. Verify signature (reject fake calls)
            String expected = hmacSha256Hex(rawBody, WEBHOOK_SECRET);
            boolean valid = signature != null && MessageDigest.isEqual(
                    expected.getBytes(StandardCharsets.UTF_8),
                    signature.getBytes(StandardCharsets.UTF_8));
            if (!valid) {
                reply(exchange, 400);
                return;
            }

            String eventId = field(rawBody, "event_id");
            String eventType = field(rawBody, "event");
            String orderId = field(rawBody, "order_id");
            long amount = Long.parseLong(field(rawBody, "amount"));

            // 2. Idempotency: add() returns false if we already saw this event
            if (!processedEvents.add(eventId)) {
                reply(exchange, 200);
                return;
            }

            // 3. Respond fast, do the rest after
            reply(exchange, 200);

            // 4. Check current state before applying the change
            Order order = orders.get(orderId);
            if (order == null) return;

            synchronized (order) {
                if (!"PAYMENT_PENDING".equals(order.status)) return;

                if ("payment.captured".equals(eventType) && amount == order.amount) {
                    order.status = "PAID";
                    queueJob("notify-restaurant", orderId);
                    queueJob("assign-rider", orderId);
                    queueJob("push-notification", orderId);
                    System.out.println("Order " + orderId + " marked PAID");
                } else if ("payment.failed".equals(eventType)) {
                    order.status = "PAYMENT_FAILED";
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
            reply(exchange, 500);
        }
    }

    private static void queueJob(String name, String orderId) {
        // Replace with a real queue (Kafka, SQS, RabbitMQ, etc.)
        jobPool.submit(() ->
            System.out.println("Job " + name + " done for " + orderId
                    + " on " + Thread.currentThread().getName()));
    }

    private static String hmacSha256Hex(String data, String secret) throws Exception {
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
        return HexFormat.of().formatHex(mac.doFinal(data.getBytes(StandardCharsets.UTF_8)));
    }

    private static void reply(HttpExchange exchange, int code) {
        try {
            exchange.sendResponseHeaders(code, -1);
        } catch (Exception ignored) {
        } finally {
            exchange.close();
        }
    }

    // Tiny JSON field reader for this demo (use Jackson/Gson in real projects)
    private static String field(String json, String key) {
        String marker = QUOTE + key + QUOTE;
        int k = json.indexOf(marker);
        if (k < 0) return null;
        int start = json.indexOf(':', k + marker.length()) + 1;
        while (json.charAt(start) == ' ') start++;
        int end;
        if (json.charAt(start) == QUOTE) {
            start++;
            end = json.indexOf(QUOTE, start);
        } else {
            end = start;
            while (end < json.length() && ",} ".indexOf(json.charAt(end)) < 0) end++;
        }
        return json.substring(start, end);
    }
}


// ---- Fake gateway (separate file: FakeGateway.java) to simulate the webhook ----
// import javax.crypto.Mac;
// import javax.crypto.spec.SecretKeySpec;
// import java.net.URI;
// import java.net.http.HttpClient;
// import java.net.http.HttpRequest;
// import java.net.http.HttpResponse;
// import java.nio.charset.StandardCharsets;
// import java.util.HexFormat;
//
// public class FakeGateway {
//     public static void main(String[] args) throws Exception {
//         String q = String.valueOf('"');
//         String payload = "{" + q + "event_id" + q + ":" + q + "evt_001" + q + ","
//                 + q + "event" + q + ":" + q + "payment.captured" + q + ","
//                 + q + "payment_id" + q + ":" + q + "pay_9xK2" + q + ","
//                 + q + "order_id" + q + ":" + q + "ZOM123" + q + ","
//                 + q + "amount" + q + ":45000}";
//
//         Mac mac = Mac.getInstance("HmacSHA256");
//         mac.init(new SecretKeySpec("shared_secret_from_gateway".getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
//         String signature = HexFormat.of().formatHex(mac.doFinal(payload.getBytes(StandardCharsets.UTF_8)));
//
//         HttpRequest request = HttpRequest.newBuilder()
//                 .uri(URI.create("http://localhost:3000/webhooks/payment"))
//                 .header("Content-Type", "application/json")
//                 .header("x-signature", signature)
//                 .POST(HttpRequest.BodyPublishers.ofString(payload))
//                 .build();
//
//         HttpClient client = HttpClient.newHttpClient();
//         for (int i = 1; i <= 2; i++) { // send twice to see idempotency
//             HttpResponse<String> res = client.send(request, HttpResponse.BodyHandlers.ofString());
//             System.out.println("Attempt " + i + " -> HTTP " + res.statusCode());
//         }
//     }
// }
// Expected server output: "Order ZOM123 marked PAID" once, then 3 job lines. The second send is ignored.`
                }
            ]
        },
        {
            id: 1,
            title: "Java Streams",
            note: [
                {
                    interview: `In an order-processing system, I use <b>filter()</b> to keep only orders that match a condition, such as paid orders. It is an intermediate operation, so it returns another stream and is usually followed by a terminal operation.`,
                    definition: `<b>filter(Predicate)</b> keeps the stream elements for which the supplied condition returns true.`,
                    text1: `<b>filter() - Keep matching elements</b>
Use <b>filter</b> when a collection needs to be narrowed down without changing the matching elements. It is <b>lazy</b> and <b>does not modify the original collection</b>.`,
                    code1: `// --------------- Ex1 : ---------------
List<Integer> paidOrderAmounts = Arrays.asList(1200, 0, 850, 0);

List<Integer> paidOrders = paidOrderAmounts.stream()
        .filter(amount -> amount > 0)
        .collect(Collectors.toList());

System.out.println(paidOrders); // [1200, 850]

// --------------- Ex2 : ---------------
List<Integer> orderAmounts = Arrays.asList(1200, 2500, 800);
List<Integer> largeOrders = orderAmounts.stream()
        .filter(amount -> amount >= 1000)
        .collect(Collectors.toList());
System.out.println(largeOrders); // [1200, 2500]`
                },
                {
                    interview: `I use <b>map()</b> when I need to transform each item, for example converting customer names to uppercase or extracting an order ID. It produces one output value for each input value.`,
                    definition: `<b>map(Function)</b> applies a one-to-one transformation to every stream element.`,
                    text1: `<b>map() - Transform each element</b>
map is an <b>intermediate operation</b>. The function <b>changes the shape or value</b> of each element, while the <b>number of elements stays the same</b> unless a later operation filters them.`,
                    code1: `// --------------- Ex1 : ---------------
List<String> customerNames = Arrays.asList("Asha", "Ravi");

List<String> displayNames = customerNames.stream()
        .map(name -> name.toUpperCase())
        .collect(Collectors.toList());

System.out.println(displayNames); // [ASHA, RAVI]

// --------------- Ex2 : ---------------
List<Integer> productPrices = Arrays.asList(25, 80);
List<String> priceLabels = productPrices.stream()
        .map(price -> "$" + price)
        .collect(Collectors.toList());
System.out.println(priceLabels); // [$25, $80]`
                },
                {
                    interview: `I use <b>flatMap()</b> when each item can contain multiple values, such as a customer with a list of order IDs. It maps each item to a stream and flattens those streams into one stream.`,
                    definition: `<b>flatMap(Function)</b> transforms each element into a stream and combines the resulting streams into one flat stream.`,
                    text1: `<b>flatMap() - Flatten nested streams</b>
Unlike <b>map</b>, which would produce a nested structure such as a list of lists, <b>flatMap</b> is useful for processing all child elements as <b>one sequence</b>.`,
                    code1: `// --------------- Ex1 : ---------------
List<List<String>> orderIdsByCustomer = Arrays.asList(
        Arrays.asList("O-101", "O-102"),
        Arrays.asList("O-201"));

List<String> allOrderIds = orderIdsByCustomer.stream()
        .flatMap(customerOrders -> customerOrders.stream())
        .collect(Collectors.toList());

System.out.println(allOrderIds); // [O-101, O-102, O-201]

// --------------- Ex2 : ---------------
List<List<String>> tagsByProduct = Arrays.asList(
        Arrays.asList("new", "sale"), Arrays.asList("popular"));
List<String> allTags = tagsByProduct.stream()
        .flatMap(tags -> tags.stream())
        .collect(Collectors.toList());
System.out.println(allTags); // [new, sale, popular]`
                },
                {
                    interview: `I use <b>sorted()</b> to present results in a predictable order, such as showing product prices from lowest to highest. For custom ordering, I provide a Comparator.`,
                    definition: `<b>sorted()</b> returns a stream ordered by natural order, or by a supplied <b>Comparator</b>.`,
                    text1: `<b>sorted() - Order the results</b>
<b>sorted is an intermediate operation</b>. Natural ordering requires elements to be comparable; a <b>Comparator</b> lets the application define a <b>business-specific order</b>.`,
                    code1: `// --------------- Ex1 : ---------------
List<Integer> prices = Arrays.asList(900, 250, 600);

List<Integer> sortedPrices = prices.stream()
        .sorted()
        .collect(Collectors.toList());

System.out.println(sortedPrices); // [250, 600, 900]

// --------------- Ex2 : ---------------
List<Integer> productIds = Arrays.asList(12, 45, 28);
List<Integer> descendingIds = productIds.stream()
        .sorted(Comparator.reverseOrder())
        .collect(Collectors.toList());
System.out.println(descendingIds); // [45, 28, 12]`
                },
                {
                    interview: `I use <b>distinct()</b> to remove duplicate values, for example showing each product category only once. It determines duplicates using equals() and hashCode().`,
                    definition: `<b>distinct()</b> returns a stream containing only distinct elements.`,
                    text1: `<b>distinct() - Remove duplicates</b>
<b>distinct is an intermediate operation</b>. For ordered streams it <b>preserves the first occurrence order</b>. For custom objects, implement <b>equals() and hashCode()</b> consistently for the desired notion of equality.`,
                    code1: `// --------------- Ex1 : ---------------
List<String> categories = Arrays.asList(
        "Books", "Games", "Books", "Music");

List<String> uniqueCategories = categories.stream()
        .distinct()
        .collect(Collectors.toList());

System.out.println(uniqueCategories); // [Books, Games, Music]

// --------------- Ex2 : ---------------
List<Integer> scannedIds = Arrays.asList(101, 102, 101, 103);
List<Integer> uniqueIds = scannedIds.stream()
        .distinct()
        .collect(Collectors.toList());
System.out.println(uniqueIds); // [101, 102, 103]`
                },
                {
                    interview: `I use <b>reduce()</b> when I need to combine stream values into one result, such as calculating a total. I provide an identity value and an associative combining operation.`,
                    definition: `<b>reduce(identity, accumulator)</b> repeatedly combines elements and returns one result.`,
                    text1: `<b>reduce() - Combine values into one result</b>
<b>reduce is a terminal operation</b>. The <b>identity</b> is the starting value and should be a valid neutral value for the operation (for example, 0 for addition). For ordinary numeric totals, <b>mapToInt().sum()</b> can also be clearer.`,
                    code1: `// --------------- Ex1 : ---------------
List<Integer> orderAmounts = Arrays.asList(120, 80, 200);

int total = orderAmounts.stream()
        .reduce(0, (subtotal, amount) -> subtotal + amount);

System.out.println(total); // 400

// --------------- Ex2 : ---------------
List<Integer> quantities = Arrays.asList(2, 3, 4);
int combinations = quantities.stream()
        .reduce(1, (product, quantity) -> product * quantity);
System.out.println(combinations); // 24`
                },
                {
                    interview: `I use <b>groupingBy()</b> to organize records by a key, such as grouping orders by status or employees by department. The result is a Map whose values are collections by default.`,
                    definition: `<b>Collectors.groupingBy(classifier)</b> groups stream elements by the key returned from the classifier function.`,
                    text1: `<b>Collectors.groupingBy() - Group by a key</b>
<b>groupingBy</b> is a downstream collector used with <b>collect()</b>. It can be combined with collectors such as <b>counting(), mapping(), or summingInt()</b> to aggregate each group.`,
                    code1: `// --------------- Ex1 : ---------------
List<String> orderStatuses = Arrays.asList(
        "PAID", "PENDING", "PAID", "CANCELLED");

Map<String, List<String>> ordersByStatus = orderStatuses.stream()
        .collect(Collectors.groupingBy(status -> status));

System.out.println(ordersByStatus.get("PAID")); // [PAID, PAID]

// --------------- Ex2 : ---------------
List<String> statuses = Arrays.asList("PAID", "PENDING", "PAID");
Map<String, Long> statusCounts = statuses.stream()
        .collect(Collectors.groupingBy(status -> status, Collectors.counting()));
System.out.println(statusCounts); // {PAID=2, PENDING=1}`
                },
                {
                    interview: `I use <b>partitioningBy()</b> when I need exactly two groups based on a yes-or-no condition, for example separating orders above a minimum value from the rest.`,
                    definition: `<b>Collectors.partitioningBy(predicate)</b> partitions elements into a Map with Boolean keys: true and false.`,
                    text1: `<b>Collectors.partitioningBy() - Split into two groups</b>
Unlike groupingBy, which can create many groups, <b>partitioningBy</b> <b>always represents both predicate outcomes</b>. Each value is a list by default, or can be produced with a <b>downstream collector</b>.`,
                    code1: `// --------------- Ex1 : ---------------
List<Integer> orderAmounts = Arrays.asList(120, 650, 300, 900);

Map<Boolean, List<Integer>> orderGroups = orderAmounts.stream()
        .collect(Collectors.partitioningBy(amount -> amount >= 500));

System.out.println(orderGroups.get(true));  // [650, 900]
System.out.println(orderGroups.get(false)); // [120, 300]

// --------------- Ex2 : ---------------
List<Integer> amounts = Arrays.asList(200, 700, 900);
Map<Boolean, Long> amountCounts = amounts.stream()
        .collect(Collectors.partitioningBy(amount -> amount >= 500,
                Collectors.counting()));
System.out.println(amountCounts); // {false=1, true=2}`
                },
                {
                    interview: `I use <b>anyMatch()</b> to check whether at least one item meets a condition, such as whether any order needs urgent processing. It can stop as soon as it finds a match.`,
                    definition: `<b>anyMatch(Predicate)</b> is a short-circuiting terminal operation that returns true if any element matches the predicate.`,
                    text1: `<b>anyMatch() - Check whether any element matches</b>
<b>anyMatch returns false for an empty stream</b>. Because it <b>short-circuits</b>, it does not necessarily evaluate the predicate for every element.`,
                    code1: `// --------------- Ex1 : ---------------
List<String> orderStatuses = Arrays.asList("PAID", "PENDING");

boolean hasPendingOrder = orderStatuses.stream()
        .anyMatch(status -> status.equals("PENDING"));

System.out.println(hasPendingOrder); // true

// --------------- Ex2 : ---------------
List<Integer> balances = Arrays.asList(120, 450, 900);
boolean hasLargeBalance = balances.stream()
        .anyMatch(balance -> balance > 800);
System.out.println(hasLargeBalance); // true`
                },
                {
                    interview: `I use <b>allMatch()</b> to validate that every item satisfies a rule, such as confirming every cart item has a positive quantity. It stops early when an item fails.`,
                    definition: `<b>allMatch(Predicate)</b> is a short-circuiting terminal operation that returns true when all elements match the predicate.`,
                    text1: `<b>allMatch() - Check whether every element matches</b>
<b>allMatch returns true for an empty stream</b> (vacuous truth). For non-empty streams it <b>returns false as soon as the predicate fails</b> for an element.`,
                    code1: `// --------------- Ex1 : ---------------
List<Integer> quantities = Arrays.asList(1, 3, 2);

boolean allQuantitiesValid = quantities.stream()
        .allMatch(quantity -> quantity > 0);

System.out.println(allQuantitiesValid); // true

// --------------- Ex2 : ---------------
List<Integer> ratings = Arrays.asList(4, 5, 3);
boolean allRatingsValid = ratings.stream()
        .allMatch(rating -> rating >= 3);
System.out.println(allRatingsValid); // true`
                },
                {
                    interview: `I use <b>noneMatch()</b> to confirm that no item violates a rule, such as checking that a batch contains no cancelled orders. It short-circuits when a match is found.`,
                    definition: `<b>noneMatch(Predicate)</b> is a short-circuiting terminal operation that returns true if no elements match the predicate.`,
                    text1: `<b>noneMatch() - Check whether no element matches</b>
<b>noneMatch returns true for an empty stream</b>. It is useful for <b>negative checks</b> and is equivalent to asking whether the predicate matches zero elements.`,
                    code1: `// --------------- Ex1 : ---------------
List<String> orderStatuses = Arrays.asList("PAID", "SHIPPED");

boolean hasNoCancelledOrders = orderStatuses.stream()
        .noneMatch(status -> status.equals("CANCELLED"));

System.out.println(hasNoCancelledOrders); // true

// --------------- Ex2 : ---------------
List<String> paymentStatuses = Arrays.asList("PAID", "PENDING");
boolean noFailures = paymentStatuses.stream()
        .noneMatch(status -> status.equals("FAILED"));
System.out.println(noFailures); // true`
                },
                {
                    interview: `I use <b>findFirst()</b> when the first matching item in encounter order matters, such as selecting the first available delivery slot. It returns an Optional because there may be no match.`,
                    definition: `<b>findFirst()</b> is a short-circuiting terminal operation that returns an Optional containing the first element, or an empty Optional.`,
                    text1: `<b>findFirst() - Get the first matching element</b>
On an ordered stream, <b>findFirst respects encounter order</b>, including for parallel streams. It is useful with filter() when selecting the first item that meets a condition.`,
                    code1: `// --------------- Ex1 : ---------------
List<String> deliverySlots = Arrays.asList(
        "FULL", "09:00", "11:00");

Optional<String> firstAvailableSlot = deliverySlots.stream()
        .filter(slot -> !slot.equals("FULL"))
        .findFirst();

System.out.println(firstAvailableSlot.orElse("No slot")); // 09:00

// --------------- Ex2 : ---------------
List<Integer> deliveryMinutes = Arrays.asList(0, 35, 50);
Optional<Integer> firstAvailable = deliveryMinutes.stream()
        .filter(minutes -> minutes > 0)
        .findFirst();
System.out.println(firstAvailable.orElse(-1)); // 35`
                },
                {
                    interview: `I use <b>findAny()</b> when any matching result is acceptable, for example retrieving one eligible record from a parallel search. It returns an Optional and may be more flexible than findFirst().`,
                    definition: `<b>findAny()</b> is a short-circuiting terminal operation that returns an Optional containing some element, or an empty Optional.`,
                    text1: `<b>findAny() - Get any matching element</b>
For sequential streams <b>findAny</b> often returns the first encountered match, but that is <b>not guaranteed</b>. In parallel processing, the selected matching element <b>may vary between runs</b>.`,
                    code1: `// --------------- Ex1 : ---------------
List<String> availableSlots = Arrays.asList("09:00", "11:00", "14:00");

Optional<String> oneAvailableSlot = availableSlots.stream()
        .filter(slot -> !slot.isEmpty())
        .findAny();

System.out.println(oneAvailableSlot.orElse("No slot")); // one available slot

// --------------- Ex2 : ---------------
List<String> eligibleIds = Arrays.asList("C-10", "C-20", "X-30");
Optional<String> oneEligibleId = eligibleIds.parallelStream()
        .filter(id -> id.startsWith("C-"))
        .findAny();
System.out.println(oneEligibleId.orElse("None")); // C-10 or C-20`
                },
                {
                    interview: `I use <b>max()</b> to select the greatest value according to natural order or a Comparator, such as finding the highest order amount. It returns an Optional because the stream could be empty.`,
                    definition: `<b>max(Comparator)</b> is a terminal operation that returns the maximum stream element according to the supplied Comparator.`,
                    text1: `<b>max() - Find the greatest element</b>
Provide a <b>Comparator</b> when the natural ordering does not match the business rule. Handle the <b>Optional</b> result so an empty input is represented safely.`,
                    code1: `// --------------- Ex1 : ---------------
List<Integer> orderAmounts = Arrays.asList(120, 650, 300);

Optional<Integer> largestOrder = orderAmounts.stream()
        .max(Comparator.naturalOrder());

System.out.println(largestOrder.orElse(0)); // 650

// --------------- Ex2 : ---------------
List<String> namesForMax = Arrays.asList("Pen", "Notebook", "Bag");
Optional<String> longestName = namesForMax.stream()
        .max(Comparator.comparingInt(name -> name.length()));
System.out.println(longestName.orElse("None")); // Notebook`
                },
                {
                    interview: `I use <b>min()</b> to find the smallest value according to natural order or a Comparator, such as choosing the lowest-priced eligible product. It returns an Optional for the empty-stream case.`,
                    definition: `<b>min(Comparator)</b> is a terminal operation that returns the minimum stream element according to the supplied Comparator.`,
                    text1: `<b>min() - Find the smallest element</b>
min uses the same <b>Comparator</b> ordering as sorted(). It <b>does not sort the whole stream</b>; it returns only the <b>smallest element</b> found.`,
                    code1: `// --------------- Ex1 : ---------------
List<Integer> deliveryFees = Arrays.asList(75, 25, 50);

Optional<Integer> lowestFee = deliveryFees.stream()
        .min(Comparator.naturalOrder());

System.out.println(lowestFee.orElse(0)); // 25

// --------------- Ex2 : ---------------
List<String> productNames = Arrays.asList("Pen", "Notebook", "Bag");
Optional<String> shortestName = productNames.stream()
        .min(Comparator.comparingInt(name -> name.length()));
System.out.println(shortestName.orElse("None")); // Pen`
                },
                {
                    interview: `I use <b>Collectors.toMap()</b> to build a lookup map, such as mapping each product ID to its name. If keys can repeat, I provide a merge function to define how duplicate-key values are combined.`,
                    definition: `<b>Collectors.toMap(keyMapper, valueMapper)</b> collects stream elements into a Map using functions to create each key and value.`,
                    text1: `<b>Collectors.toMap() - Create a lookup map</b>
The two-argument overload <b>throws IllegalStateException</b> if duplicate keys occur. Use the overload with a <b>merge function</b> when duplicates are valid, and optionally provide a <b>map supplier</b> when a specific map type is needed.`,
                    code1: `// --------------- Ex1 : ---------------
List<String> productIds = Arrays.asList("P-10", "P-20", "P-10");

Map<String, Integer> occurrences = productIds.stream()
        .collect(Collectors.toMap(
                id -> id,
                id -> 1,
                (existingCount, newCount) -> existingCount + newCount));

System.out.println(occurrences); // {P-10=2, P-20=1}

// --------------- Ex2 : ---------------
List<String> uniqueProductIds = Arrays.asList("P-10", "P-20");
Map<String, Integer> idLengths = uniqueProductIds.stream()
        .collect(Collectors.toMap(id -> id, id -> id.length()));
System.out.println(idLengths); // {P-10=4, P-20=4}`
                },
                {
                    interview: `I use <b>Collectors.joining()</b> to combine strings into a single display value, such as formatting product names for a receipt. It can add a delimiter, prefix, and suffix.`,
                    definition: `<b>Collectors.joining()</b> collects CharSequence elements into one String, optionally using a delimiter, prefix, and suffix.`,
                    text1: `<b>Collectors.joining() - Join strings</b>
joining is a <b>downstream collector</b> used with collect(). It is convenient for <b>display formatting</b>; for structured data such as JSON, use a <b>proper serializer</b> instead of manually joining values.`,
                    code1: `// --------------- Ex1 : ---------------
List<String> productNames = Arrays.asList("Notebook", "Pen", "Bag");

String receiptItems = productNames.stream()
        .collect(Collectors.joining(", ", "Items: ", "."));

System.out.println(receiptItems); // Items: Notebook, Pen, Bag.

// --------------- Ex2 : ---------------
List<String> namesForJoining = Arrays.asList("Notebook", "Pen", "Bag");
String searchText = namesForJoining.stream()
        .collect(Collectors.joining(" | "));
System.out.println(searchText); // Notebook | Pen | Bag`
                }
            ]
        },
        {
            id: 1,
            title: "Java Coding Interview Questions - 4 Years Experience",
            note: javaCodingInterviewQuestions
        },
        {
            id: 1,
            title: "Senior Java Stream Coding Questions - 4 Years Experience",
            note: [
                {
                    interview: `<b>Q01. Find the missing numbers in a range</b>Given an integer array, find every number between 0 and 6 that is not present in the array. Duplicate values should be ignored.`,
                    definition: `<b>Task:</b> From the array <code>{2, 3, 3, 4, 4, 5, 4, 7, 8, 9, 1}</code>, return all missing integers in the range <code>0</code> to <code>6</code> inclusive of <code>0</code> and exclusive of <code>7</code>. The array is not guaranteed to contain unique values.`,
                    text1: `<b>Output:</b> <code>[0, 6]</code><b>Approach:</b> Convert the array into a <code>Set</code> so duplicate values are removed and membership checks become faster. Then generate the required range with <code>IntStream.range()</code> and keep only values that are absent from the set. <code>boxed()</code> converts primitive stream values into <code>Integer</code> objects.<b>Interview follow-up:</b> This can also be solved with a boolean array, sorting, or XOR. If the range is <code>0..n</code>, a boolean array or set-based solution is simple and easy to explain.`,
                    code1: `// --------------- Ex1 : ---------------
        class Main {
            public static void main(String[] args) {
                int [] array = {2,3,3,4,4,5,4,7,8,9,1};
                Set<Integer> collect = Arrays.stream(array)
                    .boxed()
                    .collect(Collectors.toSet());

                List<Integer> list = IntStream.range(0,7)
                    .boxed()
                    .filter(i -> !collect.contains(i))
                    .toList();

                System.out.println(list);
            }
        }

// --------------- Ex2 : Boolean array / HashSet loop ---------------
        class MissingNumbers {
            public static List<Integer> findMissing(int[] array, int start, int end) {
                boolean[] present = new boolean[end - start + 1];

                for (int value : array) {
                    if (value >= start && value <= end) {
                        present[value - start] = true;
                    }
                }

                List<Integer> missing = new ArrayList<>();
                for (int i = start; i <= end; i++) {
                    if (!present[i - start]) {
                        missing.add(i);
                    }
                }
                return missing;
            }

            public static void main(String[] args) {
                int[] array = {2, 3, 3, 4, 4, 5, 4, 7, 8, 9, 1};
                System.out.println(findMissing(array, 0, 6)); // [0, 6]
            }
        }

// --------------- Ex3 : Sorting approach ---------------
        class MissingNumbersSorting {
            public static List<Integer> findMissing(int[] array, int start, int end) {
                int[] sorted = Arrays.copyOf(array, array.length);
                Arrays.sort(sorted);

                List<Integer> missing = new ArrayList<>();
                int index = 0;

                for (int value = start; value <= end; value++) {
                    while (index < sorted.length && sorted[index] < value) {
                        index++;
                    }

                    if (index >= sorted.length || sorted[index] != value) {
                        missing.add(value);
                    }
                }
                return missing;
            }

            public static void main(String[] args) {
                int[] array = {2, 3, 3, 4, 4, 5, 4, 7, 8, 9, 1};
                System.out.println(findMissing(array, 0, 6)); // [0, 6]
            }
        }

// --------------- Ex4 : HashSet loop ---------------
        class MissingNumbersHashSet {
            public static List<Integer> findMissing(int[] array, int start, int end) {
                Set<Integer> present = new HashSet<>();
                for (int value : array) {
                    present.add(value);
                }

                List<Integer> missing = new ArrayList<>();
                for (int value = start; value <= end; value++) {
                    if (!present.contains(value)) {
                        missing.add(value);
                    }
                }
                return missing;
            }

            public static void main(String[] args) {
                int[] array = {2, 3, 3, 4, 4, 5, 4, 7, 8, 9, 1};
                System.out.println(findMissing(array, 0, 6)); // [0, 6]
            }
        }
    `
                },
                {
                    interview: `<b>Q01. Filter paid orders</b>An order service stores paid, pending, and cancelled orders. Return only orders that can be sent to fulfillment.`,
                    definition: `<b>Task:</b> Given Order objects with a status, return a list containing only orders whose status is PAID.`,
                    text1: `<b>Approach:</b> Use filter with a predicate and collect the matching values. Streams do not mutate the source list; this pipeline is lazy until collection.`,
                    code1: `// Assume Order has getStatus().
List<Order> paid = orders.stream()
        .filter(order -> order.getStatus() == Status.PAID)
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// [PAID, PENDING, PAID] -> [PAID, PAID]

// --------------- Ex2 : ---------------
// [] -> []`
                },
                {
                    interview: `<b>Q02. Map order entities to response DTOs</b>An API should expose only order ID and amount instead of returning persistence entities.`,
                    definition: `<b>Task:</b> Transform each Order into an OrderSummary while preserving encounter order.`,
                    text1: `<b>Approach:</b> Use map for the one-to-one transformation. Keep mapping logic side-effect-free so it remains safe in a parallel pipeline.`,
                    code1: `List<OrderSummary> summaries = orders.stream()
        .map(order -> new OrderSummary(order.getId(), order.getAmount()))
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// [(id=10, amount=25), (id=11, amount=40)] -> [(10,25), (11,40)]

// --------------- Ex2 : ---------------
// [] -> []`
                },
                {
                    interview: `<b>Q03. Flatten order line items</b>A report needs one stream of every item across all customer orders.`,
                    definition: `<b>Task:</b> Convert List&lt;Order&gt; where each order has a list of items into one List&lt;OrderItem&gt;.`,
                    text1: `<b>Approach:</b> Use flatMap to map each order to its item stream and flatten the nested streams. The result contains all items in encounter order.`,
                    code1: `List<OrderItem> items = orders.stream()
        .flatMap(order -> order.getItems().stream())
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// [[A, B], [C]] -> [A, B, C]

// --------------- Ex2 : ---------------
// [[], [X]] -> [X]`
                },
                {
                    interview: `<b>Q04. Find distinct product categories</b>A product page should show each category once, preserving the first-seen order.`,
                    definition: `<b>Task:</b> Return unique category names from a list of products.`,
                    text1: `<b>Approach:</b> Map to the category and use distinct. For custom objects, distinct relies on equals() and hashCode(); mapping to a key is often clearer.`,
                    code1: `List<String> categories = products.stream()
        .map(Product::getCategory)
        .distinct()
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// [Books, Games, Books] -> [Books, Games]

// --------------- Ex2 : ---------------
// [Music, Music] -> [Music]`
                },
                {
                    interview: `<b>Q05. Sort products by price then name</b>A catalog must sort products from cheapest to most expensive and use the name as a tie-breaker.`,
                    definition: `<b>Task:</b> Return products ordered by ascending price, then ascending product name.`,
                    text1: `<b>Approach:</b> Compose comparators with thenComparing. Use comparingDouble for a numeric price and avoid subtraction-based comparators because subtraction can overflow.`,
                    code1: `List<Product> sorted = products.stream()
        .sorted(Comparator.comparingDouble(Product::getPrice)
                .thenComparing(Product::getName))
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// [(Pen,2), (Bag,2), (Book,5)] -> [(Bag,2), (Pen,2), (Book,5)]

// --------------- Ex2 : ---------------
// [] -> []`
                },
                {
                    interview: `<b>Q06. Group employees by department</b>An HR report needs each department mapped to its employees.`,
                    definition: `<b>Task:</b> Return Map&lt;String, List&lt;Employee&gt;&gt; grouped by department name.`,
                    text1: `<b>Approach:</b> Use groupingBy with the department classifier. The default downstream collector stores each group as a List.`,
                    code1: `Map<String, List<Employee>> byDepartment = employees.stream()
        .collect(Collectors.groupingBy(Employee::getDepartment));

// --------------- Ex1 : ---------------
// [Ada/Engineering, Lin/Support] -> {Engineering=[Ada], Support=[Lin]}

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q07. Count orders by status</b>A dashboard needs the number of orders in each processing state.`,
                    definition: `<b>Task:</b> Return a status-to-count map without first building lists for each status.`,
                    text1: `<b>Approach:</b> Use groupingBy with counting as the downstream collector. This directly aggregates each group to a Long count.`,
                    code1: `Map<Status, Long> counts = orders.stream()
        .collect(Collectors.groupingBy(Order::getStatus, Collectors.counting()));

// --------------- Ex1 : ---------------
// [PAID, PAID, NEW] -> {PAID=2, NEW=1}

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q08. Calculate average salary by department</b>A compensation report needs each department's mean salary.`,
                    definition: `<b>Task:</b> Return Map&lt;String, Double&gt; containing each department's average salary.`,
                    text1: `<b>Approach:</b> Group by department and use averagingDouble downstream. If no employees exist, the result is an empty map rather than a fabricated average.`,
                    code1: `Map<String, Double> averageSalary = employees.stream()
        .collect(Collectors.groupingBy(Employee::getDepartment,
                Collectors.averagingDouble(Employee::getSalary)));

// --------------- Ex1 : ---------------
// Engineering salaries [80, 100] -> Engineering=90.0

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q09. Sum revenue by product category</b>A finance service needs total sales amount for each category.`,
                    definition: `<b>Task:</b> Group order lines by category and sum their line totals.`,
                    text1: `<b>Approach:</b> Use groupingBy with summingDouble. Keep currency in integer minor units in production to avoid floating-point rounding.`,
                    code1: `Map<String, Double> revenueByCategory = orderItems.stream()
        .collect(Collectors.groupingBy(OrderItem::getCategory,
                Collectors.summingDouble(OrderItem::getLineTotal)));

// --------------- Ex1 : ---------------
// Books [10, 15], Games [8] -> {Books=25.0, Games=8.0}

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q10. Find the highest-paid employee per department</b>An HR endpoint needs one highest-paid employee for every department.`,
                    definition: `<b>Task:</b> Return a map from department to its employee with the maximum salary.`,
                    text1: `<b>Approach:</b> Combine groupingBy with maxBy and a salary comparator. The value is Optional because a maximum may be absent for an empty group.`,
                    code1: `Map<String, Optional<Employee>> highestByDepartment = employees.stream()
        .collect(Collectors.groupingBy(Employee::getDepartment,
                Collectors.maxBy(Comparator.comparingDouble(Employee::getSalary))));

// --------------- Ex1 : ---------------
// Engineering [80, 100] -> Engineering=employee earning 100

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q11. Find the second-highest distinct salary</b>A payroll report should return the second salary level, not the second employee after sorting.`,
                    definition: `<b>Task:</b> Return the second-highest distinct salary as an OptionalDouble.`,
                    text1: `<b>Approach:</b> Map to primitive doubles, remove duplicate salary values, sort descending, skip the highest, and select the next. Sorting costs O(n log n).`,
                    code1: `OptionalDouble secondSalary = employees.stream()
        .mapToDouble(Employee::getSalary)
        .distinct()
        .boxed()
        .sorted(Comparator.reverseOrder())
        .skip(1)
        .mapToDouble(Double::doubleValue)
        .findFirst();

// --------------- Ex1 : ---------------
// [90000, 90000, 80000] -> OptionalDouble[80000]

// --------------- Ex2 : ---------------
// [50000] -> OptionalDouble.empty`
                },
                {
                    interview: `<b>Q12. Get the top three employees by salary</b>A management dashboard needs the three highest-paid employees, with deterministic tie ordering by employee ID.`,
                    definition: `<b>Task:</b> Return at most three employees ordered by descending salary and ascending ID.`,
                    text1: `<b>Approach:</b> Compose a reversed salary comparator with an ID tie-breaker, then use limit. For very large streams, a bounded priority queue can reduce sorting work.`,
                    code1: `List<Employee> topThree = employees.stream()
        .sorted(Comparator.comparingDouble(Employee::getSalary).reversed()
                .thenComparing(Employee::getId))
        .limit(3)
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// salaries [70, 90, 80, 60] -> [90, 80, 70]

// --------------- Ex2 : ---------------
// [] -> []`
                },
                {
                    interview: `<b>Q13. Partition orders by a value threshold</b>A review queue separates large-value orders from regular orders.`,
                    definition: `<b>Task:</b> Return a Boolean-keyed map where true contains orders at or above the threshold.`,
                    text1: `<b>Approach:</b> Use partitioningBy for exactly two groups. Unlike groupingBy, the result always has true and false keys.`,
                    code1: `Map<Boolean, List<Order>> partitions = orders.stream()
        .collect(Collectors.partitioningBy(order -> order.getAmount() >= 1000));

// --------------- Ex1 : ---------------
// amounts [500, 1200] -> true=[1200], false=[500]

// --------------- Ex2 : ---------------
// [] -> {false=[], true=[]}`
                },
                {
                    interview: `<b>Q14. Count valid and invalid records</b>A batch processor needs counts for records on both sides of a validation predicate.`,
                    definition: `<b>Task:</b> Return Boolean-to-count results using a downstream collector.`,
                    text1: `<b>Approach:</b> Combine partitioningBy with counting to avoid materializing both record lists when only counts are required.`,
                    code1: `Map<Boolean, Long> validCounts = records.stream()
        .collect(Collectors.partitioningBy(Record::isValid, Collectors.counting()));

// --------------- Ex1 : ---------------
// [valid, invalid, valid] -> {false=1, true=2}

// --------------- Ex2 : ---------------
// [] -> {false=0, true=0}`
                },
                {
                    interview: `<b>Q15. Calculate an order total with reduce</b>A receipt calculation combines line totals into one amount.`,
                    definition: `<b>Task:</b> Reduce a list of decimal line amounts to a total with a correct identity value.`,
                    text1: `<b>Approach:</b> Use reduce with zero as the additive identity. For primitive numeric values, mapToDouble().sum() is often simpler and avoids custom accumulation.`,
                    code1: `double total = lineTotals.stream()
        .reduce(0.0, Double::sum);

// --------------- Ex1 : ---------------
// [12.5, 7.5] -> 20.0

// --------------- Ex2 : ---------------
// [] -> 0.0`
                },
                {
                    interview: `<b>Q16. Produce numeric summary statistics</b>A monitoring report needs count, sum, minimum, maximum, and average from response times.`,
                    definition: `<b>Task:</b> Compute all common integer summary statistics in one traversal.`,
                    text1: `<b>Approach:</b> Convert to IntStream and use summaryStatistics. The returned statistics object handles the empty-stream case explicitly.`,
                    code1: `IntSummaryStatistics stats = responseTimes.stream()
        .mapToInt(Integer::intValue)
        .summaryStatistics();

// --------------- Ex1 : ---------------
// [20, 40, 60] -> count=3, sum=120, min=20, max=60, average=40.0

// --------------- Ex2 : ---------------
// [] -> count=0; average is 0.0`
                },
                {
                    interview: `<b>Q17. Average transaction amount with primitive streams</b>A payment service reports average transaction amount without boxing each numeric value.`,
                    definition: `<b>Task:</b> Return OptionalDouble average for the input amounts.`,
                    text1: `<b>Approach:</b> Use mapToDouble to avoid boxed numeric intermediates, then average. OptionalDouble represents empty input safely.`,
                    code1: `OptionalDouble average = amounts.stream()
        .mapToDouble(Transaction::getAmount)
        .average();

// --------------- Ex1 : ---------------
// amounts [10, 20] -> OptionalDouble[15.0]

// --------------- Ex2 : ---------------
// no transactions -> OptionalDouble.empty`
                },
                {
                    interview: `<b>Q18. Create an SKU frequency map</b>An inventory import can contain repeated SKUs, and the result should count every occurrence.`,
                    definition: `<b>Task:</b> Convert a list of SKU strings into a map of SKU to count.`,
                    text1: `<b>Approach:</b> Use toMap with a value mapper that returns one and a merge function that sums duplicates. The two-argument overload would throw for duplicate keys.`,
                    code1: `Map<String, Integer> skuCounts = skus.stream()
        .collect(Collectors.toMap(Function.identity(), sku -> 1, Integer::sum));

// --------------- Ex1 : ---------------
// [A, B, A] -> {A=2, B=1}

// --------------- Ex2 : ---------------
// [X] -> {X=1}`
                },
                {
                    interview: `<b>Q19. Keep the latest value for duplicate keys</b>A customer event feed may contain multiple updates per customer. Build a map containing the latest event.`,
                    definition: `<b>Task:</b> Map customer ID to event, choosing the event with the later timestamp on collision.`,
                    text1: `<b>Approach:</b> Use toMap with a merge function that compares timestamps. Ensure timestamps use a comparable, consistent time representation.`,
                    code1: `Map<String, Event> latestByCustomer = events.stream()
        .collect(Collectors.toMap(Event::getCustomerId, Function.identity(),
                (left, right) -> left.getTime().isAfter(right.getTime()) ? left : right));

// --------------- Ex1 : ---------------
// customer C has 09:00 and 10:00 events -> keep 10:00

// --------------- Ex2 : ---------------
// unique customer IDs -> each event is retained`
                },
                {
                    interview: `<b>Q20. Build a sorted map from a stream</b>A report requires order IDs in natural key order after the collection is complete.`,
                    definition: `<b>Task:</b> Collect ID/value pairs into a TreeMap.`,
                    text1: `<b>Approach:</b> Use the four-argument toMap overload with TreeMap::new as the map supplier. Include a merge function if duplicate IDs are possible.`,
                    code1: `Map<String, Order> ordersById = orders.stream()
        .collect(Collectors.toMap(Order::getId, Function.identity(),
                (first, duplicate) -> first, TreeMap::new));

// --------------- Ex1 : ---------------
// IDs [B-2, A-1] -> keys [A-1, B-2]

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q21. Count words in support tickets</b>A text analytics job needs case-insensitive word frequencies from ticket comments.`,
                    definition: `<b>Task:</b> Normalize whitespace and case, then return each word's count.`,
                    text1: `<b>Approach:</b> Split normalized text into words and collect with groupingBy and counting. Guard blank input before splitting.`,
                    code1: `Map<String, Long> wordCounts = comments.stream()
        .flatMap(text -> Arrays.stream(text.toLowerCase().trim().split("\\\\s+")))
        .filter(word -> !word.isEmpty())
        .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()));

// --------------- Ex1 : ---------------
// ["Java streams", "Java"] -> {java=2, streams=1}

// --------------- Ex2 : ---------------
// [""] -> {}`
                },
                {
                    interview: `<b>Q22. Find repeated words with streams</b>A moderation report should list words appearing more than once, ordered by frequency.`,
                    definition: `<b>Task:</b> Return words with counts greater than one, sorted by descending count.`,
                    text1: `<b>Approach:</b> First group and count; then stream the map entries, filter duplicates, sort, and collect. This uses an intermediate frequency map.`,
                    code1: `List<Map.Entry<String, Long>> repeated = words.stream()
        .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()))
        .entrySet().stream()
        .filter(entry -> entry.getValue() > 1)
        .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// [api, cache, api] -> [api=2]

// --------------- Ex2 : ---------------
// [one, two] -> []`
                },
                {
                    interview: `<b>Q23. Find the first non-repeating character</b>A parser needs the earliest character that appears once, preserving encounter order.`,
                    definition: `<b>Task:</b> Return an Optional character that is unique and appears first in the string.`,
                    text1: `<b>Approach:</b> Use a LinkedHashMap collector to preserve first-seen order, count each character, and select the first count of one.`,
                    code1: `Optional<Character> firstUnique = input.chars().mapToObj(ch -> (char) ch)
        .collect(Collectors.groupingBy(Function.identity(), LinkedHashMap::new, Collectors.counting()))
        .entrySet().stream()
        .filter(entry -> entry.getValue() == 1)
        .map(Map.Entry::getKey).findFirst();

// --------------- Ex1 : ---------------
// "swiss" -> Optional[w]

// --------------- Ex2 : ---------------
// "aabb" -> Optional.empty`
                },
                {
                    interview: `<b>Q24. Group product names by starting letter</b>A directory groups product names alphabetically for navigation.`,
                    definition: `<b>Task:</b> Group each non-empty name under its first uppercase character.`,
                    text1: `<b>Approach:</b> Use groupingBy with a classifier derived from the first character. Validate or filter empty names before calling charAt(0).`,
                    code1: `Map<Character, List<String>> byInitial = names.stream()
        .filter(name -> !name.isEmpty())
        .collect(Collectors.groupingBy(name -> Character.toUpperCase(name.charAt(0))));

// --------------- Ex1 : ---------------
// [pen, pencil, book] -> {P=[pen, pencil], B=[book]}

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q25. Join product names for a receipt</b>A receipt should display names with a delimiter, prefix, and suffix.`,
                    definition: `<b>Task:</b> Join product names as one formatted string.`,
                    text1: `<b>Approach:</b> Use Collectors.joining with delimiter, prefix, and suffix. Use a proper serializer instead of joining when producing structured JSON.`,
                    code1: `String receipt = products.stream().map(Product::getName)
        .collect(Collectors.joining(", ", "Items: ", "."));

// --------------- Ex1 : ---------------
// [Pen, Book] -> "Items: Pen, Book."

// --------------- Ex2 : ---------------
// [] -> "Items: ."`
                },
                {
                    interview: `<b>Q26. Check whether any order is overdue</b>A dispatch service should quickly determine whether at least one order missed its due date.`,
                    definition: `<b>Task:</b> Return true when any order has a due date before the current time.`,
                    text1: `<b>Approach:</b> Use anyMatch, a short-circuiting terminal operation. It may stop after the first overdue order.`,
                    code1: `boolean hasOverdue = orders.stream()
        .anyMatch(order -> order.getDueAt().isBefore(now));

// --------------- Ex1 : ---------------
// one due date before now -> true

// --------------- Ex2 : ---------------
// no orders -> false`
                },
                {
                    interview: `<b>Q27. Validate every payment record</b>A payment batch can be posted only if every record has a positive amount and an account ID.`,
                    definition: `<b>Task:</b> Return true only if all payment records satisfy both validations.`,
                    text1: `<b>Approach:</b> Combine the checks in allMatch. Remember allMatch returns true for an empty stream, so enforce non-empty input separately if required.`,
                    code1: `boolean allValid = payments.stream()
        .allMatch(p -> p.getAmount() > 0 && p.getAccountId() != null);

// --------------- Ex1 : ---------------
// [valid, valid] -> true

// --------------- Ex2 : ---------------
// [] -> true (empty-stream semantics)`
                },
                {
                    interview: `<b>Q28. Confirm that no transaction is rejected</b>A reconciliation job should pass only when it finds no rejected transaction.`,
                    definition: `<b>Task:</b> Return true when none of the records has REJECTED status.`,
                    text1: `<b>Approach:</b> Use noneMatch for a negative predicate. It short-circuits as soon as a rejected record is found.`,
                    code1: `boolean noRejected = transactions.stream()
        .noneMatch(tx -> tx.getStatus() == Status.REJECTED);

// --------------- Ex1 : ---------------
// [PAID, PENDING] -> true

// --------------- Ex2 : ---------------
// [PAID, REJECTED] -> false`
                },
                {
                    interview: `<b>Q29. Find the first eligible delivery slot</b>A booking page must select the earliest available slot in the provided encounter order.`,
                    definition: `<b>Task:</b> Return the first slot whose available capacity is greater than zero.`,
                    text1: `<b>Approach:</b> Filter and call findFirst. The result is Optional because there may be no eligible slot.`,
                    code1: `Optional<Slot> firstAvailable = slots.stream()
        .filter(slot -> slot.getCapacity() > 0)
        .findFirst();

// --------------- Ex1 : ---------------
// [full, available-9am, available-11am] -> available-9am

// --------------- Ex2 : ---------------
// [full] -> Optional.empty`
                },
                {
                    interview: `<b>Q30. Find any eligible record in parallel</b>A large unordered dataset is searched in parallel and any eligible record is acceptable.`,
                    definition: `<b>Task:</b> Return an Optional containing any record matching a predicate.`,
                    text1: `<b>Approach:</b> Use findAny on a parallel stream only when encounter order is irrelevant. The chosen value can vary between runs.`,
                    code1: `Optional<Record> match = records.parallelStream()
        .filter(Record::isEligible)
        .findAny();

// --------------- Ex1 : ---------------
// several eligible records -> any one may be returned

// --------------- Ex2 : ---------------
// no eligible records -> Optional.empty`
                },
                {
                    interview: `<b>Q31. Provide a fallback for an optional result</b>A profile lookup may not find a nickname, so the UI needs a default label.`,
                    definition: `<b>Task:</b> Map an optional nickname to uppercase and return "GUEST" when absent.`,
                    text1: `<b>Approach:</b> Transform the Optional with map and use orElse for the fallback. Prefer orElseGet when fallback creation is expensive.`,
                    code1: `String label = nickname
        .map(String::toUpperCase)
        .orElse("GUEST");

// --------------- Ex1 : ---------------
// Optional["sam"] -> "SAM"

// --------------- Ex2 : ---------------
// Optional.empty -> "GUEST"`
                },
                {
                    interview: `<b>Q32. Flatten optional lookup results</b>A collection of IDs is resolved to optional customers. Remove missing customers and return the found values.`,
                    definition: `<b>Task:</b> Flatten Stream&lt;Optional&lt;Customer&gt;&gt; into a stream of present Customer values.`,
                    text1: `<b>Approach:</b> With Java 8, use flatMap and Optional.map(Stream::of).orElseGet(Stream::empty). Optional.stream() is available from Java 9.`,
                    code1: `List<Customer> found = ids.stream()
        .map(this::findCustomer)
        .flatMap(optional -> optional.map(Stream::of).orElseGet(Stream::empty))
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// [found-A, missing, found-B] -> [A, B]

// --------------- Ex2 : ---------------
// [] -> []`
                },
                {
                    interview: `<b>Q33. Flatten nested tags and remove blanks</b>Each product has a list of tags. Create one normalized list of non-blank tags.`,
                    definition: `<b>Task:</b> Flatten all tag lists, trim values, discard blanks, and return the remaining tags.`,
                    text1: `<b>Approach:</b> Use flatMap to flatten, map to normalize, and filter to remove empty values. Keep each transformation free of side effects.`,
                    code1: `List<String> tags = products.stream()
        .flatMap(product -> product.getTags().stream())
        .map(String::trim)
        .filter(tag -> !tag.isEmpty())
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// [["new", " sale "], [""]] -> [new, sale]

// --------------- Ex2 : ---------------
// [[], ["popular"]] -> [popular]`
                },
                {
                    interview: `<b>Q34. Handle nullable nested lists safely</b>Legacy API data may contain null lists of tags. Collect all available tags without a NullPointerException.`,
                    definition: `<b>Task:</b> Flatten tag lists while treating a null list as empty.`,
                    text1: `<b>Approach:</b> Convert each nullable list to Optional, then stream its contents or an empty stream. Define how null elements inside the list should be handled separately.`,
                    code1: `List<String> tags = products.stream()
        .flatMap(product -> Optional.ofNullable(product.getTags())
                .map(List::stream).orElseGet(Stream::empty))
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// [tags=[a,b], tags=null] -> [a, b]

// --------------- Ex2 : ---------------
// [] -> []`
                },
                {
                    interview: `<b>Q35. Keep one product per product ID</b>A feed contains duplicate product snapshots. Keep the first snapshot for each ID.`,
                    definition: `<b>Task:</b> Return a list containing one product per ID, preserving first occurrence order.`,
                    text1: `<b>Approach:</b> Use a LinkedHashMap keyed by ID and a merge function that keeps the existing value. This makes the deduplication rule explicit.`,
                    code1: `List<Product> uniqueProducts = new ArrayList<>(
        products.stream().collect(Collectors.toMap(Product::getId, Function.identity(),
                (first, duplicate) -> first, LinkedHashMap::new)).values());

// --------------- Ex1 : ---------------
// [P1-old, P1-new, P2] -> [P1-old, P2]

// --------------- Ex2 : ---------------
// [] -> []`
                },
                {
                    interview: `<b>Q36. Sort orders by date and amount</b>An operations page sorts orders by creation time, then by amount for equal timestamps.`,
                    definition: `<b>Task:</b> Return orders in ascending creation time and descending amount within the same time.`,
                    text1: `<b>Approach:</b> Chain comparators with thenComparing and reverse only the secondary comparator. Be explicit about null timestamps if they are allowed.`,
                    code1: `List<Order> sorted = orders.stream()
        .sorted(Comparator.comparing(Order::getCreatedAt)
                .thenComparing(Comparator.comparingDouble(Order::getAmount).reversed()))
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// same time, amounts [10, 30] -> [30, 10]

// --------------- Ex2 : ---------------
// earlier timestamp always comes first`
                },
                {
                    interview: `<b>Q37. Implement pagination with a stream</b>A repository has already loaded a bounded list and needs to return one page of records.`,
                    definition: `<b>Task:</b> Given zero-based page and positive page size, return only that page.`,
                    text1: `<b>Approach:</b> Use skip(page * size) and limit(size). Validate page and size and beware integer overflow in the offset calculation.`,
                    code1: `List<Order> page = orders.stream()
        .skip((long) pageNumber * pageSize)
        .limit(pageSize)
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// [A, B, C, D], page=1, size=2 -> [C, D]

// --------------- Ex2 : ---------------
// page beyond end -> []`
                },
                {
                    interview: `<b>Q38. Find the three most expensive products</b>A catalog endpoint needs the top three products by price and name as a stable tie-breaker.`,
                    definition: `<b>Task:</b> Return at most three products ordered by descending price, then ascending name.`,
                    text1: `<b>Approach:</b> Sort with a composed comparator and limit to three. For large inputs, compare a bounded heap to full sorting.`,
                    code1: `List<Product> topProducts = products.stream()
        .sorted(Comparator.comparingDouble(Product::getPrice).reversed()
                .thenComparing(Product::getName))
        .limit(3)
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// prices [5, 20, 10, 15] -> [20, 15, 10]

// --------------- Ex2 : ---------------
// [] -> []`
                },
                {
                    interview: `<b>Q39. Get min, max, and average price</b>A product analytics response needs minimum, maximum, average, and count without traversing the source repeatedly.`,
                    definition: `<b>Task:</b> Compute summary statistics for product prices in one pass.`,
                    text1: `<b>Approach:</b> Use mapToDouble and summaryStatistics. The statistics object reports count zero when the input is empty.`,
                    code1: `DoubleSummaryStatistics stats = products.stream()
        .mapToDouble(Product::getPrice)
        .summaryStatistics();

// --------------- Ex1 : ---------------
// prices [10, 20, 30] -> min=10, max=30, average=20

// --------------- Ex2 : ---------------
// [] -> count=0`
                },
                {
                    interview: `<b>Q40. Sort a map of status counts</b>A report displays statuses by descending count and status name alphabetically for ties.`,
                    definition: `<b>Task:</b> Return a LinkedHashMap ordered by count descending and key ascending.`,
                    text1: `<b>Approach:</b> Stream entrySet, apply a deterministic comparator, then collect with a LinkedHashMap supplier to retain the sorted order.`,
                    code1: `Map<String, Long> sorted = counts.entrySet().stream()
        .sorted(Map.Entry.<String, Long>comparingByValue().reversed()
                .thenComparing(Map.Entry.comparingByKey()))
        .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue,
                (a, b) -> a, LinkedHashMap::new));

// --------------- Ex1 : ---------------
// {B=2, A=2, C=5} -> {C=5, A=2, B=2}

// --------------- Ex2 : ---------------
// one entry -> same entry`
                },
                {
                    interview: `<b>Q41. Group employees by department and active status</b>HR needs a nested summary for active and inactive employees within each department.`,
                    definition: `<b>Task:</b> Create Map&lt;Department, Map&lt;Boolean, List&lt;Employee&gt;&gt;&gt;.`,
                    text1: `<b>Approach:</b> Use nested groupingBy collectors: the outer classifier selects department and the downstream grouping selects active status.`,
                    code1: `Map<String, Map<Boolean, List<Employee>>> grouped = employees.stream()
        .collect(Collectors.groupingBy(Employee::getDepartment,
                Collectors.groupingBy(Employee::isActive)));

// --------------- Ex1 : ---------------
// Eng: [active Ada, inactive Ben] -> Eng={true=[Ada], false=[Ben]}

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q42. Group transactions by month</b>A finance report needs monthly transaction totals based on each transaction's date.`,
                    definition: `<b>Task:</b> Return YearMonth-to-total mappings.`,
                    text1: `<b>Approach:</b> Derive YearMonth from LocalDate and use groupingBy with summingLong. Use the business time zone when converting timestamps to dates.`,
                    code1: `Map<YearMonth, Long> monthlyTotals = transactions.stream()
        .collect(Collectors.groupingBy(
                tx -> YearMonth.from(tx.getDate()),
                Collectors.summingLong(Transaction::getAmountInCents)));

// --------------- Ex1 : ---------------
// Jan amounts [100, 200], Feb [50] -> Jan=300, Feb=50

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q43. Sum revenue by category with a downstream mapping</b>Each product has a category and a list of sales. Return total revenue by category.`,
                    definition: `<b>Task:</b> Group products by category and sum each product's revenue.`,
                    text1: `<b>Approach:</b> Use groupingBy with summingLong or summingDouble downstream. Choose integer minor units for monetary values when possible.`,
                    code1: `Map<String, Long> totals = products.stream()
        .collect(Collectors.groupingBy(Product::getCategory,
                Collectors.summingLong(Product::getRevenueInCents)));

// --------------- Ex1 : ---------------
// Books [120, 80], Games [300] -> {Books=200, Games=300}

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q44. Group search terms by length</b>A search service groups normalized terms by their character count.`,
                    definition: `<b>Task:</b> Return a map from term length to terms, preserving encounter order within each group.`,
                    text1: `<b>Approach:</b> Use groupingBy with String::length. If key iteration order matters, supply LinkedHashMap::new.`,
                    code1: `Map<Integer, List<String>> byLength = terms.stream()
        .collect(Collectors.groupingBy(String::length, LinkedHashMap::new,
                Collectors.toList()));

// --------------- Ex1 : ---------------
// [pen, book, bag] -> 3=[pen, bag], 4=[book]

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q45. Preserve group encounter order</b>A report should list status groups in the order each status first appears in the source.`,
                    definition: `<b>Task:</b> Group the records by status using insertion order for map keys.`,
                    text1: `<b>Approach:</b> Use the groupingBy overload that accepts a map supplier and provide LinkedHashMap::new. Do not assume HashMap iteration order.`,
                    code1: `Map<Status, List<Order>> byStatus = orders.stream()
        .collect(Collectors.groupingBy(Order::getStatus, LinkedHashMap::new,
                Collectors.toList()));

// --------------- Ex1 : ---------------
// [PAID, NEW, PAID] -> key order [PAID, NEW]

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q46. Count orders in both partition groups</b>A fraud report needs the number of flagged and unflagged orders but not the order objects.`,
                    definition: `<b>Task:</b> Partition by the flag and collect counts for both outcomes.`,
                    text1: `<b>Approach:</b> Use partitioningBy with counting. This avoids collecting each partition into a list and always yields both Boolean keys.`,
                    code1: `Map<Boolean, Long> counts = orders.stream()
        .collect(Collectors.partitioningBy(Order::isFlagged, Collectors.counting()));

// --------------- Ex1 : ---------------
// [flagged, clear, flagged] -> {false=1, true=2}

// --------------- Ex2 : ---------------
// [] -> {false=0, true=0}`
                },
                {
                    interview: `<b>Q47. Combine two event feeds and sort</b>Two services return event lists that must be combined and ordered by timestamp.`,
                    definition: `<b>Task:</b> Produce one list of events sorted by ascending timestamp.`,
                    text1: `<b>Approach:</b> Use Stream.concat and sort once. If both input streams are already sorted and very large, a two-way merge may be more efficient.`,
                    code1: `List<Event> merged = Stream.concat(feedA.stream(), feedB.stream())
        .sorted(Comparator.comparing(Event::getTimestamp))
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// times A=[1,4], B=[2,3] -> [1,2,3,4]

// --------------- Ex2 : ---------------
// one empty feed -> sorted contents of the other`
                },
                {
                    interview: `<b>Q48. Parse valid CSV-like rows with a stream</b>A batch contains rows with an ID and amount. Ignore blank or malformed rows and convert valid rows.`,
                    definition: `<b>Task:</b> Return parsed records from rows with exactly two comma-separated fields and a numeric amount.`,
                    text1: `<b>Approach:</b> Filter structural errors before parsing. In production, capture parse failures as validation results rather than silently discarding them.`,
                    code1: `List<Payment> parsed = rows.stream()
        .filter(row -> row != null && row.split(",", -1).length == 2)
        .map(row -> row.split(",", -1))
        .filter(parts -> !parts[0].trim().isEmpty() && parts[1].matches("\\\\d+"))
        .map(parts -> new Payment(parts[0].trim(), Long.parseLong(parts[1])))
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// ["P1,250", "P2,nope"] -> [Payment(P1,250)]

// --------------- Ex2 : ---------------
// [] -> []`
                },
                {
                    interview: `<b>Q49. Parse numeric strings safely</b>A configuration import contains valid and invalid integer strings. Keep valid values and calculate their sum.`,
                    definition: `<b>Task:</b> Convert valid integer strings to an IntStream and sum them without throwing on malformed input.`,
                    text1: `<b>Approach:</b> Use a parsing helper that returns OptionalInt, then flatMapToInt. Avoid broad exception catches; catch only NumberFormatException at the parsing boundary.`,
                    code1: `static OptionalInt parseInteger(String value) {
    try { return OptionalInt.of(Integer.parseInt(value)); }
    catch (NumberFormatException ex) { return OptionalInt.empty(); }
}
int total = values.stream().map(MyClass::parseInteger)
        .flatMapToInt(optional -> optional.isPresent()
                ? IntStream.of(optional.getAsInt()) : IntStream.empty())
        .sum();

// --------------- Ex1 : ---------------
// ["10", "bad", "5"] -> 15

// --------------- Ex2 : ---------------
// ["x"] -> 0`
                },
                {
                    interview: `<b>Q50. Flatten and count product tags</b>A merchandising report needs a frequency map for tags across all products.`,
                    definition: `<b>Task:</b> Flatten product tag lists and count each normalized tag.`,
                    text1: `<b>Approach:</b> Use flatMap, normalize consistently, then group by identity and count. Decide whether matching is case-sensitive.`,
                    code1: `Map<String, Long> tagCounts = products.stream()
        .flatMap(product -> product.getTags().stream())
        .map(String::toLowerCase)
        .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()));

// --------------- Ex1 : ---------------
// [["sale", "new"], ["sale"]] -> {sale=2, new=1}

// --------------- Ex2 : ---------------
// no tags -> {}`
                },
                {
                    interview: `<b>Q51. Find the most frequent product ID</b>An analytics endpoint needs the most frequently ordered product ID and should define a deterministic tie-breaker.`,
                    definition: `<b>Task:</b> Return the most frequent ID; for equal counts choose the lexicographically smallest ID.`,
                    text1: `<b>Approach:</b> Count with groupingBy and counting, then select the maximum with a comparator that reverses the key tie-breaker appropriately.`,
                    code1: `Optional<String> mostFrequent = ids.stream()
        .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()))
        .entrySet().stream()
        .sorted(Map.Entry.<String, Long>comparingByValue().reversed()
                .thenComparing(Map.Entry.comparingByKey()))
        .map(Map.Entry::getKey).findFirst();

// --------------- Ex1 : ---------------
// [B, A, B, A] -> Optional[A]

// --------------- Ex2 : ---------------
// [] -> Optional.empty`
                },
                {
                    interview: `<b>Q52. Count distinct customers per department</b>A staffing dashboard needs the number of distinct customers handled by each department.`,
                    definition: `<b>Task:</b> Return a department-to-distinct-customer-count map.`,
                    text1: `<b>Approach:</b> Group by department and collect customer IDs into a Set, then map each set to its size. This makes the distinct rule explicit.`,
                    code1: `Map<String, Long> customerCounts = tickets.stream()
        .collect(Collectors.groupingBy(Ticket::getDepartment,
                Collectors.mapping(Ticket::getCustomerId, Collectors.toSet())))
        .entrySet().stream()
        .collect(Collectors.toMap(Map.Entry::getKey, e -> (long) e.getValue().size()));

// --------------- Ex1 : ---------------
// Eng customer IDs [C1, C1, C2] -> Eng=2

// --------------- Ex2 : ---------------
// no tickets -> {}`
                },
                {
                    interview: `<b>Q53. Keep the latest event per customer</b>A customer event stream may contain retries and old updates. Retain the newest event for each customer.`,
                    definition: `<b>Task:</b> Return a map of customer ID to event with the latest timestamp.`,
                    text1: `<b>Approach:</b> Use toMap with a merge function that selects the event with the greater timestamp. The merge rule makes duplicate-key behavior explicit.`,
                    code1: `Map<String, Event> latest = events.stream()
        .collect(Collectors.toMap(Event::getCustomerId, Function.identity(),
                BinaryOperator.maxBy(Comparator.comparing(Event::getTimestamp))));

// --------------- Ex1 : ---------------
// C1 at 09:00 and 11:00 -> keep 11:00

// --------------- Ex2 : ---------------
// one event per customer -> retain all events`
                },
                {
                    interview: `<b>Q54. Calculate earliest and latest order dates by customer</b>A customer history summary needs the time range of orders for every customer.`,
                    definition: `<b>Task:</b> Return each customer mapped to its earliest and latest order date.`,
                    text1: `<b>Approach:</b> Group orders by customer, then compute minimum and maximum dates. A dedicated range type makes the result clearer than an unlabelled pair.`,
                    code1: `Map<String, List<Order>> grouped = orders.stream()
        .collect(Collectors.groupingBy(Order::getCustomerId));
Map<String, DateRange> ranges = grouped.entrySet().stream()
        .collect(Collectors.toMap(Map.Entry::getKey, e -> new DateRange(
                e.getValue().stream().map(Order::getCreatedAt).min(Comparator.naturalOrder()).get(),
                e.getValue().stream().map(Order::getCreatedAt).max(Comparator.naturalOrder()).get())));

// --------------- Ex1 : ---------------
// C1 dates [3, 1, 5] -> range [1, 5]

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q55. Build a set of sorted unique IDs</b>A synchronization job needs sorted, unique IDs from multiple source lists.`,
                    definition: `<b>Task:</b> Combine IDs, remove duplicates, and return them in natural order.`,
                    text1: `<b>Approach:</b> Stream.concat combines both sources and TreeSet collection provides uniqueness and sorted order.`,
                    code1: `Set<String> ids = Stream.concat(primaryIds.stream(), backupIds.stream())
        .collect(Collectors.toCollection(TreeSet::new));

// --------------- Ex1 : ---------------
// [B, A] + [A, C] -> [A, B, C]

// --------------- Ex2 : ---------------
// [] + [] -> []`
                },
                {
                    interview: `<b>Q56. Sum values with a parallel stream safely</b>A CPU-bound calculation processes many independent numeric records. Show a safe parallel reduction.`,
                    definition: `<b>Task:</b> Calculate the total from an immutable list without shared mutable accumulator state.`,
                    text1: `<b>Approach:</b> Use a primitive stream sum or reduction. Do not update an external ArrayList or counter from parallel forEach; first verify parallelism helps this workload.`,
                    code1: `long total = amounts.parallelStream()
        .mapToLong(Long::longValue)
        .sum();

// --------------- Ex1 : ---------------
// [10, 20, 30] -> 60

// --------------- Ex2 : ---------------
// [] -> 0`
                },
                {
                    interview: `<b>Q57. Collect sorted unique values</b>A report needs unique case-insensitive identifiers in alphabetical order.`,
                    definition: `<b>Task:</b> Normalize identifiers, remove duplicates, and return them sorted.`,
                    text1: `<b>Approach:</b> Normalize before collecting into a TreeSet. Use a case-insensitive comparator if case-insensitive ordering and equality are both required.`,
                    code1: `Set<String> uniqueSorted = ids.stream()
        .map(String::toLowerCase)
        .collect(Collectors.toCollection(TreeSet::new));

// --------------- Ex1 : ---------------
// [A, b, a] -> [a, b]

// --------------- Ex2 : ---------------
// [] -> []`
                },
                {
                    interview: `<b>Q58. Return an immutable result list</b>A service must expose a filtered result without allowing callers to modify the collected list.`,
                    definition: `<b>Task:</b> Filter and map records, then return an unmodifiable list.`,
                    text1: `<b>Approach:</b> Collect to a list and wrap it with collectingAndThen. This is an unmodifiable view of the newly collected list, not a deep immutable copy of its elements.`,
                    code1: `List<String> names = users.stream()
        .filter(User::isActive)
        .map(User::getName)
        .collect(Collectors.collectingAndThen(Collectors.toList(),
                Collections::unmodifiableList));

// --------------- Ex1 : ---------------
// active [Ada, Lin] -> [Ada, Lin], mutation throws UnsupportedOperationException

// --------------- Ex2 : ---------------
// [] -> immutable empty list`
                },
                {
                    interview: `<b>Q59. Group employees and collect only their names</b>A directory response needs department keys and employee-name lists, not full employee objects.`,
                    definition: `<b>Task:</b> Return Map&lt;String, List&lt;String&gt;&gt; grouped by department.`,
                    text1: `<b>Approach:</b> Use groupingBy with mapping as a downstream collector to avoid creating intermediate employee lists.`,
                    code1: `Map<String, List<String>> namesByDepartment = employees.stream()
        .collect(Collectors.groupingBy(Employee::getDepartment,
                Collectors.mapping(Employee::getName, Collectors.toList())));

// --------------- Ex1 : ---------------
// Eng [Ada, Lin] -> Eng=[Ada, Lin]

// --------------- Ex2 : ---------------
// [] -> {}`
                },
                {
                    interview: `<b>Q60. Create an immutable map of employee IDs to names</b>A configuration response should contain a read-only ID-to-name lookup.`,
                    definition: `<b>Task:</b> Collect employee IDs and names to a map and prevent callers from modifying it.`,
                    text1: `<b>Approach:</b> Collect toMap, define duplicate-key behavior, then wrap the result as unmodifiable. Validate uniqueness if duplicates indicate bad source data.`,
                    code1: `Map<Long, String> names = employees.stream()
        .collect(Collectors.collectingAndThen(
                Collectors.toMap(Employee::getId, Employee::getName, (a, b) -> a),
                Collections::unmodifiableMap));

// --------------- Ex1 : ---------------
// [(1,Ada), (2,Lin)] -> {1=Ada, 2=Lin}

// --------------- Ex2 : ---------------
// [] -> immutable empty map`
                },
                {
                    interview: `<b>Q61. Generate filtered sequence values with IntStream</b>A scheduler needs all multiples of three in a bounded integer range.`,
                    definition: `<b>Task:</b> Return multiples of three between start and end, inclusive.`,
                    text1: `<b>Approach:</b> Use IntStream.rangeClosed, filter, and box only when a List&lt;Integer&gt; is required.`,
                    code1: `List<Integer> multiples = IntStream.rangeClosed(start, end)
        .filter(value -> value % 3 == 0)
        .boxed()
        .collect(Collectors.toList());

// --------------- Ex1 : ---------------
// start=1, end=10 -> [3, 6, 9]

// --------------- Ex2 : ---------------
// start=4, end=5 -> []`
                },
                {
                    interview: `<b>Q62. Sum squared line-item quantities</b>A capacity estimate uses the sum of squared quantities and must avoid boxed intermediate results.`,
                    definition: `<b>Task:</b> Return the sum of squares as a long.`,
                    text1: `<b>Approach:</b> Convert to LongStream and use map followed by sum. Promote before multiplication to avoid int overflow.`,
                    code1: `long sumSquares = quantities.stream()
        .mapToLong(Integer::longValue)
        .map(value -> value * value)
        .sum();

// --------------- Ex1 : ---------------
// [2, 3] -> 13

// --------------- Ex2 : ---------------
// [] -> 0`
                },
                {
                    interview: `<b>Q63. Choose joining instead of reduce for strings</b>A team review asks you to combine many labels with a delimiter efficiently and explain the collector choice.`,
                    definition: `<b>Task:</b> Join labels using a comma and space without repeated immutable string concatenation.`,
                    text1: `<b>Approach:</b> Use Collectors.joining, which is designed for CharSequence aggregation. Avoid reduce with string concatenation because it may repeatedly allocate intermediate strings.`,
                    code1: `String labels = values.stream()
        .collect(Collectors.joining(", "));

// --------------- Ex1 : ---------------
// [red, green, blue] -> "red, green, blue"

// --------------- Ex2 : ---------------
// [] -> ""`
                },
                {
                    interview: `<b>Q64. Split a list into fixed-size batches</b>A downstream API accepts at most batchSize records per request. Create ordered chunks from an in-memory list.`,
                    definition: `<b>Task:</b> Return consecutive sublists of size batchSize, with a possibly smaller final batch.`,
                    text1: `<b>Approach:</b> Streams have no built-in chunking collector in Java 8. Use IntStream indexes and a TreeMap grouping, or a clear loop; validate batchSize is positive.`,
                    code1: `static <T> List<List<T>> chunks(List<T> values, int batchSize) {
    if (batchSize <= 0) throw new IllegalArgumentException("batchSize must be positive");
    return IntStream.range(0, values.size()).boxed()
            .collect(Collectors.groupingBy(index -> index / batchSize, TreeMap::new,
                    Collectors.mapping(values::get, Collectors.toList())))
            .values().stream().collect(Collectors.toList());
}

// --------------- Ex1 : ---------------
// [A, B, C], size=2 -> [[A, B], [C]]

// --------------- Ex2 : ---------------
// [], size=2 -> []`
                },
                {
                    interview: `<b>Q65. Calculate the median with a stream and discuss trade-offs</b>A report needs the median response time. Explain why this requires more work than a simple average.`,
                    definition: `<b>Task:</b> Return the median of a non-empty list of integer values as a double.`,
                    text1: `<b>Approach:</b> Sort the primitive values and select the middle value(s). This costs O(n log n); for large datasets, use a selection algorithm or an external statistics system.`,
                    code1: `static double median(List<Integer> values) {
    int[] sorted = values.stream().mapToInt(Integer::intValue).sorted().toArray();
    int middle = sorted.length / 2;
    return sorted.length % 2 == 1 ? sorted[middle]
            : ((long) sorted[middle - 1] + sorted[middle]) / 2.0;
}

// --------------- Ex1 : ---------------
// [1, 9, 3] -> 3.0

// --------------- Ex2 : ---------------
// [1, 3, 8, 10] -> 5.5`
                }
            ]
        },
        {
            id: 1,
            section: `all topics`,
            title: "Java Syntax, Operators and Control Flow",
            note: [
                {
                    definition: `<b>Java fundamentals</b> describe how Java declares variables, evaluates expressions, controls execution, and repeats operations. Correct use of primitives, operators, branches, and loops is the foundation for every other Java topic.`,
                    text1: `<b>Primitive data types</b>
byte, short, int, and long are integer types with 8, 16, 32, and 64 bits respectively. float and double are floating-point types, char stores one UTF-16 code unit, and boolean stores true or false. Use int for normal integer values, long for large identifiers or totals, char for characters, and double only for measured floating-point values.

<b>Operators</b>
Arithmetic: +, -, *, /, %. Relational: ==, !=, <, <=, >, >=. Logical: &&, ||, !. Assignment: =, +=, -=, *=, /=, %=. Bitwise: &, |, ^, ~, <<, >>, >>>. Increment and decrement: ++ and --.

<b>Control flow</b>
Use if/else for conditions, switch for selecting a case, for when the iteration count is known, while for a condition-driven loop, and do-while when the body must execute once. Use break to exit a loop or switch and continue to skip the remaining current iteration.

<b>Modern switch</b>
Switch expressions can return values directly and use arrow labels. Include a default case unless a sealed enum or type hierarchy makes all cases exhaustive.

<b>Best practices</b>
Use braces consistently, avoid deeply nested conditions, extract meaningful boolean methods, and prefer enum constants over arbitrary integers or strings.`,
                    code1: `int count = 0;

if (count < 0) {
    count = 0;
} else if (count == 0) {
    count++;
} else {
    count += 2;
}

String result = switch (count) {
    case 0 -> "empty";
    case 1 -> "single";
    default -> "multiple";
};

for (int i = 0; i < 5; i++) {
    if (i == 2) continue;
    if (i == 4) break;
    System.out.println(i);
}

int[] values = {10, 20, 30};
for (int value : values) {
    System.out.println(value);
}`
                }
            ]
        },
        {
            id: 1,
            title: "Arrays and Multidimensional Arrays",
            note: [
                {
                    definition: `An <b>array</b> is a fixed-size, indexed collection of elements of one type. Arrays are objects and support fast indexed access, but their size cannot change after creation.`,
                    text1: `<b>Important behavior</b>
Array indexes start at zero. The last valid index is length - 1. Reading an invalid index throws ArrayIndexOutOfBoundsException. An array of objects contains references and is initialized with null entries; primitive arrays are initialized with 0, false, or 0.0 depending on type.

<b>Common operations</b>
Use java.util.Arrays for sorting, searching, copying, filling, comparing, converting, and creating streams. For a dynamically sized collection, prefer ArrayList.`,
                    code1: `int[] numbers = {5, 1, 4, 2};
Arrays.sort(numbers);

int index = Arrays.binarySearch(numbers, 4);
int[] copy = Arrays.copyOf(numbers, numbers.length);

int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6}
};

for (int row = 0; row < matrix.length; row++) {
    for (int column = 0; column < matrix[row].length; column++) {
        System.out.print(matrix[row][column] + " ");
    }
    System.out.println();
}`
                }
            ]
        },
        {
            id: 1,
            title: "Enums and EnumSet",
            note: [
                {
                    definition: `<b>enum</b> represents a fixed set of named constants. It can contain fields, constructors, and methods, making invalid states difficult to represent.`,
                    text1: `Use enums instead of integer or string constants when a value belongs to a closed set. Enums are type-safe and can have behavior. EnumSet provides compact and efficient storage for enum combinations. EnumMap provides a fast map whose keys are enum constants.`,
                    code1: `enum OrderStatus {
    NEW("New"),
    PAID("Paid"),
    SHIPPED("Shipped"),
    CANCELLED("Cancelled");

    private final String label;

    OrderStatus(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}

EnumSet<OrderStatus> actionable =
        EnumSet.of(OrderStatus.NEW, OrderStatus.PAID);

Map<OrderStatus, Integer> counts = new EnumMap<>(OrderStatus.class);
counts.merge(OrderStatus.PAID, 1, Integer::sum);`
                }
            ]
        },
        {
            id: 1,
            title: "Records, Sealed Classes and Pattern Matching",
            note: [
                {
                    definition: `<b>Records</b> are transparent data carriers that provide a canonical constructor, accessors, equals(), hashCode(), and toString(). <b>Sealed classes</b> restrict inheritance. <b>Pattern matching</b> simplifies type checks and value extraction.`,
                    text1: `Use records for immutable DTO-like data. They can declare static fields and methods, validate constructor arguments, and implement interfaces, but they cannot extend a class. Use sealed hierarchies for a known set of implementations. Pattern matching for instanceof removes explicit casting, and switch pattern matching can safely dispatch based on type or shape.`,
                    code1: `public record Customer(String id, String name) {
    public Customer {
        Objects.requireNonNull(id);
        Objects.requireNonNull(name);
    }
}

sealed interface Payment permits CardPayment, UpiPayment {}
record CardPayment(String token, double amount) implements Payment {}
record UpiPayment(String vpa, double amount) implements Payment {}

static double amount(Payment payment) {
    return switch (payment) {
        case CardPayment card -> card.amount();
        case UpiPayment upi -> upi.amount();
    };
}

static String describe(Object value) {
    if (value instanceof String text && !text.isBlank()) {
        return text.toUpperCase();
    }
    return "UNKNOWN";
}`
                }
            ]
        },
        {
            id: 1,
            title: "Object Class, equals and hashCode",
            note: [
                {
                    definition: `Every Java class inherits from <b>Object</b>. Its equals(), hashCode(), toString(), and other methods define object identity and collection behavior.`,
                    text1: `<b>equals() contract</b>
An equals implementation must be reflexive, symmetric, transitive, consistent, and return false for null. Most domain objects compare relevant immutable fields rather than object references.

<b>equals() and hashCode()</b>
Equal objects must have equal hash codes. If the hash codes differ, HashSet and HashMap can treat equal objects as different. When overriding one method, always override the other.

<b>toString()</b>
Use for diagnostics and logs, not for parsing or business decisions.`
                    ,
                    code1: `class Product {
    private final String id;
    private final String name;

    Product(String id, String name) {
        this.id = id;
        this.name = name;
    }

    @Override
    public boolean equals(Object other) {
        if (this == other) return true;
        if (!(other instanceof Product product)) return false;
        return id.equals(product.id);
    }

    @Override
    public int hashCode() {
        return id.hashCode();
    }

    @Override
    public String toString() {
        return "Product{id='" + id + "', name='" + name + "'}";
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Java Time API",
            note: [
                {
                    definition: `The <b>java.time</b> API provides immutable and thread-safe date, time, timezone, instant, duration, and period types. It replaces much of the old Date and Calendar API.`,
                    text1: `Use LocalDate for a date without time or zone, LocalTime for time only, LocalDateTime for date and time without zone, ZonedDateTime for a zone-aware date and time, and Instant for an absolute timeline moment. Use Duration for machine-oriented elapsed time and Period for calendar-based date differences.

Store timestamps as UTC Instant or ZonedDateTime when zone information is important. Format dates using DateTimeFormatter instead of manual string conversion.`,
                    code1: `LocalDate today = LocalDate.now();
LocalDate deliveryDate = today.plusDays(3);

LocalDateTime local = LocalDateTime.now();
ZonedDateTime zoned = local.atZone(ZoneId.of("Asia/Kolkata"));
Instant instant = zoned.toInstant();

Duration elapsed = Duration.between(Instant.now().minusSeconds(10),
                                   Instant.now());

DateTimeFormatter formatter =
        DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm");
String formatted = LocalDateTime.now().format(formatter);`
                }
            ]
        },
        {
            id: 1,
            title: "Regular Expressions and Text Processing",
            note: [
                {
                    definition: `<b>Regular expressions</b> describe textual patterns. Java provides Pattern for compiled expressions and Matcher for applying an expression to text.`,
                    text1: `Compile frequently used patterns once rather than creating them repeatedly. Use matches() for complete text matching and find() for searching within text. Matcher.group() retrieves matched or captured text, while replaceAll() performs substitutions.

Prefer named validation methods for readability. Escape untrusted input with Pattern.quote() when it should be treated literally.`,
                    code1: `Pattern email = Pattern.compile(
        "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$");
boolean valid = email.matcher("user@example.com").matches();

Pattern digits = Pattern.compile("(\\\\d+)-(\\\\d+)");
Matcher matcher = digits.matcher("A10-25B");
if (matcher.find()) {
    String full = matcher.group();
    String left = matcher.group(1);
    String right = matcher.group(2);
}

String cleaned = "Java, Java!!"
        .replaceAll("[^A-Za-z0-9 ]", "")
        .replaceAll("\\s+", " ")
        .trim();`
                }
            ]
        },
        {
            id: 1,
            title: "Advanced Generics and Wildcards",
            note: [
                {
                    definition: `<b>Generics</b> provide compile-time type safety for classes and methods. <b>Wildcard types</b> express flexible relationships between parameterized types.`,
                    text1: `<b>PECS rule</b>
Producer extends, consumer super.

Use ? extends T when reading values produced by a collection. Use ? super T when inserting values consumed by a collection. Generic types are invariant: List<String> is not a subtype of List<Object>.

<b>Type erasure</b>
Java generics are mostly enforced at compile time and erased to bytecode types. You cannot overload methods solely by generic parameter types or create generic arrays easily.

<b>Bounded types</b>
Use <T extends Number> for upper bounds and <T super X> as a wildcard consumer bound.`,
                    code1: `static <T extends Number> double sum(List<? extends T> values) {
    double total = 0;
    for (T value : values) total += value.doubleValue();
    return total;
}

static void addIntegers(List<? super Integer> values) {
    values.add(10);
    values.add(20);
}

List<Integer> integers = new ArrayList<>();
addIntegers(integers);
double result = sum(integers);

class Box<T> {
    private T value;

    void set(T value) { this.value = value; }
    T get() { return value; }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Collection Internals and Performance",
            note: [
                {
                    definition: `Collection implementations differ in storage, ordering, lookup cost, mutation cost, thread safety, and memory usage. The correct implementation should follow the application's access pattern.`,
                    text1: `ArrayList uses an array and has fast indexed access, but inserting or removing near the start shifts elements. LinkedList is not necessarily faster for iteration or random access and has higher object overhead.

HashMap averages O(1) for get and put, with a worst-case O(n) in older collisions or poor hash implementations. Modern implementations use trees for highly collided hash buckets. HashMap does not preserve insertion order. LinkedHashMap preserves insertion or access order. TreeMap keeps keys sorted in O(log n) operations.

HashSet uses a HashMap internally. Choose LinkedHashSet when unique elements must preserve encounter order and TreeSet when elements must remain sorted.`,
                    code1: `List<String> ordered = new ArrayList<>();
Set<String> unique = new LinkedHashSet<>();
Map<String, Integer> lookup = new HashMap<>();
Map<String, Integer> sortedLookup = new TreeMap<>();

lookup.put("Java", 21);
lookup.put("Python", 3);

// O(1) average lookup
Integer version = lookup.get("Java");

List<String> snapshot = List.copyOf(ordered);`
                }
            ]
        },
        {
            id: 1,
            title: "Iterator, Deque and PriorityQueue",
            note: [
                {
                    definition: `An <b>Iterator</b> traverses a collection and supports safe removal. <b>Deque</b> supports operations at both ends. <b>PriorityQueue</b> retrieves elements according to priority instead of insertion order.`,
                    text1: `Use Iterator.remove() when modifying a collection during iteration. Modifying a collection directly while using its iterator can throw ConcurrentModificationException.

ArrayDeque is a common stack and double-ended queue implementation. PriorityQueue stores the smallest element at the head by natural order. Supply a Comparator for custom priorities.`,
                    code1: `List<String> names = new ArrayList<>(List.of("Ana", "Bob", "Amy"));
Iterator<String> iterator = names.iterator();
while (iterator.hasNext()) {
    if (iterator.next().startsWith("A")) {
        iterator.remove();
    }
}

Deque<String> stack = new ArrayDeque<>();
stack.push("first");
stack.push("second");
System.out.println(stack.pop()); // second

PriorityQueue<Integer> urgent = new PriorityQueue<>();
urgent.offer(30);
urgent.offer(10);
urgent.offer(20);
System.out.println(urgent.poll()); // 10`
                }
            ]
        },
        {
            id: 1,
            title: "Java I/O and File Handling",
            note: [
                {
                    definition: `<b>Java I/O</b> reads and writes bytes, characters, and file-system data. Java NIO provides modern Path, Files, channels, and buffer APIs.`,
                    text1: `Use Path and Files for most file operations. Use try-with-resources to close streams and readers automatically. Use readers and writers for text and streams for binary data. Choose BufferedReader or BufferedWriter for efficient sequential text processing.

Do not construct paths by concatenating strings. Use Path.resolve() and validate external paths before reading or writing to avoid path traversal vulnerabilities.`,
                    code1: `Path source = Path.of("input.txt");
Path target = Path.of("output.txt");

try (BufferedReader reader = Files.newBufferedReader(source);
     BufferedWriter writer = Files.newBufferedWriter(target)) {
    String line;
    while ((line = reader.readLine()) != null) {
        writer.write(line.toUpperCase());
        writer.newLine();
    }
}

List<String> lines = Files.readAllLines(source);
Files.copy(source, target, StandardCopyOption.REPLACE_EXISTING);

try (Stream<Path> paths = Files.walk(Path.of("."))) {
    paths.filter(Files::isRegularFile)
         .filter(path -> path.toString().endsWith(".java"))
         .forEach(System.out::println);
}`
                }
            ]
        },
        {
            id: 1,
            title: "Serialization and Deserialization",
            note: [
                {
                    definition: `<b>Serialization</b> converts an object graph into a byte or text representation. <b>Deserialization</b> reconstructs it. Java object serialization and formats such as JSON have different compatibility and security considerations.`,
                    text1: `Implement Serializable only when Java object serialization is explicitly required. Add serialVersionUID for compatibility. Mark transient fields that must not be stored. Keep serialized formats minimal and validate all deserialized data.

Do not deserialize untrusted Java object streams. Java deserialization gadgets can execute code. Prefer structured formats such as JSON and define explicit DTO schemas.`,
                    code1: `class UserSnapshot implements Serializable {
    private static final long serialVersionUID = 1L;

    private final String id;
    private final String name;
    private transient String passwordToken;

    UserSnapshot(String id, String name) {
        this.id = id;
        this.name = name;
    }
}

try (ObjectOutputStream output =
             new ObjectOutputStream(Files.newOutputStream(
                     Path.of("user.ser")));
     ObjectInputStream input =
             new ObjectInputStream(Files.newInputStream(
                     Path.of("user.ser")))) {
    output.writeObject(new UserSnapshot("U1", "Asha"));
    UserSnapshot snapshot = (UserSnapshot) input.readObject();
}`
                }
            ]
        },
        {
            id: 1,
            title: "Advanced Exceptions and Error Handling",
            note: [
                {
                    definition: `Exceptions represent recoverable failures, while Errors indicate serious JVM or resource failures that applications normally should not catch or recover from.`,
                    text1: `Prefer specific catch clauses over broad Exception catches. Catch exceptions when the current method can recover or add useful context. Use throws when the caller is better positioned to decide. Suppressed exceptions preserve failures from resource closing.

Do not log and rethrow the same exception repeatedly. Do not catch Throwable. Do not use exceptions for normal control flow. Translate low-level exceptions into domain exceptions at API boundaries and preserve the cause.`,
                    code1: `class InsufficientFundsException extends Exception {
    private final long missingAmount;

    InsufficientFundsException(long missingAmount) {
        super("Insufficient funds. Missing: " + missingAmount);
        this.missingAmount = missingAmount;
    }

    long getMissingAmount() {
        return missingAmount;
    }
}

void withdraw(long amount) throws InsufficientFundsException {
    if (amount > balance) {
        throw new InsufficientFundsException(amount - balance);
    }
    balance -= amount;
}

try {
    withdraw(500);
} catch (InsufficientFundsException exception) {
    throw new IllegalStateException("Withdrawal rejected",
                                    exception);
}`
                }
            ]
        },
        {
            id: 1,
            title: "Executor Framework and Thread Pools",
            note: [
                {
                    definition: `The <b>Executor framework</b> separates task submission from thread creation and execution. Thread pools reuse worker threads and control concurrency.`,
                    text1: `Use ExecutorService instead of creating a Thread for every task. A fixed pool limits parallelism, a cached pool creates threads on demand, and scheduled executors run delayed or recurring tasks. Sized thread pools require understanding CPU-bound versus I/O-bound work.

Always shut down executor services. Future exposes asynchronous results and exceptions. Callable can return a value and throw checked exceptions, while Runnable cannot.`,
                    code1: `ExecutorService pool =
        Executors.newFixedThreadPool(4);

try {
    Callable<Integer> task = () -> 21 * 2;
    Future<Integer> result = pool.submit(task);
    System.out.println(result.get(2, TimeUnit.SECONDS));

    pool.submit(() ->
            System.out.println("Async work"));
} catch (ExecutionException |
         TimeoutException |
         InterruptedException exception) {
    Thread.currentThread().interrupt();
} finally {
    pool.shutdown();
}`
                }
            ]
        },
        {
            id: 1,
            title: "CompletableFuture",
            note: [
                {
                    definition: `<b>CompletableFuture</b> represents an asynchronous result and supports composition of dependent asynchronous stages.`,
                    text1: `Use supplyAsync() to calculate a value asynchronously and runAsync() for side-effect-only work. thenApply() transforms a result, thenCompose() flattens nested futures, thenCombine() combines independent futures, and exceptionally()/handle() recover or inspect failures.

Remember that common-pool work and application-thread work are different. For bounded I/O work, provide a dedicated executor and avoid blocking an entire common pool.`,
                    code1: `CompletableFuture<String> customer =
        CompletableFuture.supplyAsync(
                () -> "customer-101");

CompletableFuture<Integer> orders =
        CompletableFuture.supplyAsync(
                () -> 12);

CompletableFuture<String> summary =
        customer.thenCombine(orders,
                (id, count) -> id + ":" + count);

String value = summary
        .exceptionally(exception -> "fallback")
        .join();

CompletableFuture<Integer> parsed =
        CompletableFuture.completedFuture("42")
                .thenApply(Integer::parseInt);`
                }
            ]
        },
        {
            id: 1,
            title: "Locks, Atomics and Concurrent Collections",
            note: [
                {
                    definition: `Advanced concurrency utilities support atomic updates, explicit locking, thread-safe collections, and coordination between threads.`,
                    text1: `Use AtomicInteger or AtomicReference for independent lock-free updates. Use ReentrantLock when explicit tryLock(), timed locking, fairness, or interruptible acquisition is required. Always release a lock in finally.

ConcurrentHashMap supports concurrent reads and writes, but compound operations such as check-then-put need atomic methods such as putIfAbsent(), compute(), merge(), or computeIfAbsent(). CopyOnWriteArrayList is suitable for read-heavy lists with rare modifications.`,
                    code1: `AtomicInteger counter = new AtomicInteger();
int value = counter.incrementAndGet();

Lock lock = new ReentrantLock();
try {
    if (lock.tryLock(100, TimeUnit.MILLISECONDS)) {
        try {
            // guarded work
        } finally {
            lock.unlock();
        }
    }
} catch (InterruptedException exception) {
    Thread.currentThread().interrupt();
}

ConcurrentMap<String, Integer> counts =
        new ConcurrentHashMap<>();
counts.merge("Java", 1, Integer::sum);

BlockingQueue<String> queue =
        new LinkedBlockingQueue<>(100);
queue.put("job");
String job = queue.take();`
                }
            ]
        },
        {
            id: 1,
            title: "Java Memory Model and Synchronization",
            note: [
                {
                    definition: `The <b>Java Memory Model</b> defines how threads interact with memory and guarantees visibility and ordering when synchronization primitives are used.`,
                    text1: `A volatile variable guarantees visibility and ordering for reads and writes, but it does not make compound operations atomic. Synchronization on a shared monitor provides mutual exclusion and establishes happens-before relationships.

Shared mutable state should be immutable or guarded. Use final fields for safe publication. Avoid locking on public or interned objects because unrelated code can use the same monitor.`,
                    code1: `class SafeState {
    private volatile boolean running = true;

    void stop() {
        running = false;
    }

    boolean isRunning() {
        return running;
    }
}

class Counter {
    private int value;

    synchronized void increment() {
        value++;
    }

    synchronized int getValue() {
        return value;
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Deadlock, Starvation and Livelock",
            note: [
                {
                    definition: `Deadlock, starvation, and livelock are concurrency failures that prevent work from completing in a useful or timely way.`,
                    text1: `<b>Deadlock</b>
Threads wait on locks held by each other. Prevent it by using a consistent lock order, timed or tryLock acquisition, and keeping critical sections small.

<b>Starvation</b>
A thread repeatedly cannot obtain a required resource. Use fair queues or separate pools and avoid monopolizing shared locks.

<b>Livelock</b>
Threads remain active but repeatedly respond to each other without making progress. Add backoff and randomization or a state-changing termination rule.`,
                    code1: `// Acquire locks in a consistent order.
synchronized (lockA) {
    synchronized (lockB) {
        // work
    }
}

// Better for tryLock:
ReentrantLock first = new ReentrantLock(true);
ReentrantLock second = new ReentrantLock(true);

if (first.tryLock()) {
    try {
        if (second.tryLock()) {
            try {
                // work
            } finally {
                second.unlock();
            }
        }
    } finally {
        first.unlock();
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Virtual Threads",
            note: [
                {
                    definition: `<b>Virtual threads</b> are lightweight JVM-managed threads designed for applications with many concurrent tasks that spend much of their time waiting.`,
                    text1: `Virtual threads allow a simple thread-per-task structure without the high cost of platform threads. They are suitable for blocking I/O workloads. They do not make CPU-bound algorithms faster, and applications should avoid pooling virtual threads.

Use virtual thread executors when the JDK version and runtime support them. Keep platform threads for workloads that require precise OS-thread identity or native constraints.`,
                    code1: `try (ExecutorService executor =
             Executors.newVirtualThreadPerTaskExecutor()) {

    for (int i = 0; i < 10_000; i++) {
        int taskId = i;
        executor.submit(() -> {
            // blocking I/O work
            System.out.println(taskId);
        });
    }
}

Thread virtual = Thread.ofVirtual()
        .name("worker")
        .start(() -> System.out.println("Virtual thread"));`
                }
            ]
        },
        {
            id: 1,
            title: "Reflection and Annotations",
            note: [
                {
                    definition: `<b>Reflection</b> inspects and interacts with classes at runtime. <b>Annotations</b> attach metadata to Java declarations and may affect compilation or runtime behavior.`,
                    text1: `Reflection can access classes, constructors, fields, and methods that may not be known at compile time. It is slower and bypasses some compile-time type checking, so it should be avoided in normal application logic.

Use annotations for framework metadata, validation, configuration, code generation, and documentation. An annotation's retention determines whether it exists in source, class files, or at runtime. Reflection frameworks and modules may require additional access configuration.`,
                    code1: `@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.FIELD)
@interface Column {
    String name();
}

class EmployeeRow {
    @Column(name = "employee_id")
    private String id;
}

Field field = EmployeeRow.class
        .getDeclaredField("id");
Column column = field.getAnnotation(Column.class);

if (column != null) {
    System.out.println(column.name());
}`
                }
            ]
        },
        {
            id: 1,
            title: "Java Modules (JPMS)",
            note: [
                {
                    definition: `The <b>Java Platform Module System</b> organizes code and dependencies into named modules with explicit exports and service relationships.`,
                    text1: `A module descriptor is module-info.java. requires declares dependencies, exports exposes packages to all modules, exports ... to exposes packages only to named modules, opens allows reflective access, and uses/provides configure services.

Unnamed modules remain for classpath applications, but modular applications gain stronger encapsulation and more predictable dependencies. Migration typically starts with a stable module-info and automatic module names for third-party jars.`,
                    code1: `module com.example.orders {
    requires java.sql;
    requires com.example.catalog;

    exports com.example.orders.api;

    provides com.example.orders.spi.OrderProcessor
            with com.example.orders.internal.StandardProcessor;
}`
                }
            ]
        },
        {
            id: 1,
            title: "JVM, Class Loading and Garbage Collection",
            note: [
                {
                    definition: `The <b>JVM</b> loads classes, verifies and executes bytecode, manages memory, compiles hot code, and coordinates garbage collection.`,
                    text1: `The heap stores objects, the stack stores frames and primitive method-local values, and metaspace stores class metadata. Garbage collection identifies unreachable objects and reclaims heap memory.

Common collectors include G1, ZGC, Shenandoah, and generational throughput collectors; available collectors depend on the JDK. JIT compilation converts frequently executed bytecode into native code.

Class loading commonly involves bootstrap, platform, and application class loaders. A memory leak is often live-but-unneeded object retention, not simply allocation. Use heap dumps and flight recordings for investigation.

Key JVM areas:
- heap and garbage collection
- stack and native frames
- metaspace
- JIT and tiered compilation
- class loading
- bytecode verification
- thread and OS resource limits`,
                    code1: `// Launch examples (adjust values for the application):
// java -Xms512m -Xmx2g -Xlog:gc*:file=gc.log MyApplication

// Add class dependencies and inspect runtime details:
// java -XshowSettings:vm -verbose:class MyApplication

Runtime runtime = Runtime.getRuntime();
long heapMax = runtime.maxMemory();
long heapUsed =
        runtime.totalMemory() - runtime.freeMemory();

System.out.println("Max heap: " + heapMax);
System.out.println("Used heap: " + heapUsed);`
                }
            ]
        },
        {
            id: 1,
            title: "JDBC and Database Programming",
            note: [
                {
                    definition: `<b>JDBC</b> is Java's standard API for connecting to relational databases. It manages drivers, connections, statements, transactions, and result sets.`,
                    text1: `Always use PreparedStatement for parameterized SQL to prevent SQL injection and enable parameter and statement reuse. Use try-with-resources for connections, statements, and result sets.

Use connection pools in server applications. Manage transaction boundaries explicitly and keep them short. Use batch operations for bulk writes and select only required columns.

Never catch a transaction exception after partially committing work. Roll back using a transaction-management framework or an explicit rollback in the catch/finally block.`,
                    code1: `try (Connection connection =
             DriverManager.getConnection(url, username, password);
     PreparedStatement statement = connection.prepareStatement(
             "SELECT id, name FROM employees WHERE department_id = ?")) {

    connection.setAutoCommit(false);
    statement.setInt(1, 10);

    try (ResultSet result = statement.executeQuery()) {
        while (result.next()) {
            System.out.println(
                    result.getLong("id") + " " +
                    result.getString("name"));
        }
    }

    connection.commit();
} catch (SQLException exception) {
    exception.printStackTrace();
}`
                }
            ]
        },
        {
            id: 1,
            title: "JUnit and Mockito Testing",
            note: [
                {
                    definition: `<b>JUnit</b> defines test lifecycle and assertions. <b>Mockito</b> creates test doubles for collaborators such as repositories or external services.`,
                    text1: `Test behavior rather than implementation details. Keep tests independent, deterministic, and fast. Use Arrange-Act-Assert or Given-When-Then. Cover happy paths, boundary conditions, invalid input, and failure propagation.

JUnit 5 provides @Test, lifecycle callbacks, parameterized tests, nested tests, and assertions. Mockito is useful when isolation requires stubbing or verification, but avoid testing implementation with excessive mocks.`,
                    code1: `class DiscountServiceTest {

    @Test
    void appliesPercentageDiscount() {
        DiscountService service = new DiscountService();
        double result = service.discount(1000, 10);
        assertEquals(900.0, result);
    }

    @ParameterizedTest
    @CsvSource({"0, 1000", "-1, 1000"})
    void rejectsInvalidPercentage(double percent, double amount) {
        DiscountService service = new DiscountService();
        assertThrows(IllegalArgumentException.class,
                () -> service.discount(amount, percent));
    }
}

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {
    @Mock
    OrderRepository repository;

    @InjectMocks
    OrderService service;

    @Test
    void findsOrder() {
        when(repository.findById("O1"))
                .thenReturn(Optional.of(new Order("O1")));

        assertTrue(service.findById("O1").isPresent());
        verify(repository).findById("O1");
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Maven and Gradle Build Systems",
            note: [
                {
                    definition: `<b>Maven</b> and <b>Gradle</b> build Java projects, resolve dependencies, run tests, package applications, and execute plugin or task workflows.`,
                    text1: `<b>Maven</b>
Uses pom.xml and a lifecycle: validate, compile, test, package, verify, install, and deploy. Plugins define behavior such as compiling, testing, and packaging.

<b>Gradle</b>
Uses Groovy or Kotlin build scripts and tasks. It supports incremental builds and flexible multi-project structures.

Both tools should pin dependency versions, avoid snapshot dependencies in production builds, scan dependencies for vulnerabilities, and use wrapper scripts for reproducible builds.`,
                    code1: `// Maven
// mvn clean test
// mvn clean package

// Gradle
// ./gradlew test
// ./gradlew clean build

// Maven dependency example
// <dependency>
//   <groupId>org.junit.jupiter</groupId>
//   <artifactId>junit-jupiter</artifactId>
//   <version>5.11.0</version>
//   <scope>test</scope>
// </dependency>

// Gradle dependency example
// testImplementation "org.junit.jupiter:junit-jupiter:5.11.0"`
                }
            ]
        },
        {
            id: 1,
            title: "SOLID and Clean Code Principles",
            note: [
                {
                    definition: `<b>SOLID</b> is a set of object-oriented design principles that help systems remain understandable, extensible, and testable.`,
                    text1: `Single Responsibility: one reason to change.
Open/Closed: extend behavior without modifying stable code.
Liskov Substitution: subtypes must honor their base contracts.
Interface Segregation: avoid forcing implementations to depend on unnecessary methods.
Dependency Inversion: depend on abstractions rather than concrete infrastructure.

Keep classes and methods small, use names that describe intent, avoid boolean parameter ambiguity, remove dead code, and make invalid states difficult to construct.`,
                    code1: `interface TaxCalculator {
    double calculate(double amount);
}

class GstCalculator implements TaxCalculator {
    public double calculate(double amount) {
        return amount * 0.18;
    }
}

class InvoiceService {
    private final TaxCalculator taxCalculator;

    InvoiceService(TaxCalculator taxCalculator) {
        this.taxCalculator = taxCalculator;
    }

    double total(double amount) {
        return amount + taxCalculator.calculate(amount);
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Creational, Structural and Behavioral Design Patterns",
            note: [
                {
                    definition: `<b>Design patterns</b> are reusable solutions for recurring software design problems. Patterns are not mandatory templates and should be used only when the problem warrants them.`,
                    text1: `Creational patterns create objects: Singleton, Factory Method, Abstract Factory, Builder, and Prototype.
Structural patterns compose objects: Adapter, Facade, Decorator, Composite, Proxy, and Bridge.
Behavioral patterns coordinate behavior: Strategy, Observer, Template Method, Command, Chain of Responsibility, State, and Iterator.

Prefer composition and dependency injection over Singleton and inheritance-heavy designs. A pattern that reduces no complexity or coupling is unnecessary.`,
                    code1: `interface PaymentStrategy {
    void pay(long amount);
}

class CardPayment implements PaymentStrategy {
    public void pay(long amount) {
        System.out.println("Paid " + amount + " by card");
    }
}

class UpiPayment implements PaymentStrategy {
    public void pay(long amount) {
        System.out.println("Paid " + amount + " by UPI");
    }
}

class Checkout {
    private final PaymentStrategy strategy;

    Checkout(PaymentStrategy strategy) {
        this.strategy = strategy;
    }

    void complete(long amount) {
        strategy.pay(amount);
    }
}

new Checkout(new UpiPayment()).complete(500);`
                }
            ]
        },
        {
            id: 1,
            title: "Data Structures for Java Interviews",
            note: [
                {
                    definition: `Java interview data structures include arrays, linked structures, stacks, queues, maps, sets, heaps, trees, graphs, and tries.`,
                    text1: `Choose based on required operations:
- ArrayList: index access and iteration
- LinkedList or ArrayDeque: queue and stack operations
- HashMap: average O(1) key lookup
- TreeMap: sorted keys
- PriorityQueue: minimum or maximum priority
- HashSet: membership with unique values
- Array/Matrix: contiguous indexed data
- Graph: relationships or reachable nodes
- Trie: prefix operations
- Heap: top-k and scheduling

For each problem, identify the data structure, operation complexity, mutation behavior, edge cases, and memory requirement.`,
                    code1: `// Top K largest values
PriorityQueue<Integer> smallestFirst = new PriorityQueue<>();

for (int value : new int[]{8, 2, 10, 5, 9}) {
    smallestFirst.offer(value);
    if (smallestFirst.size() > 3) {
        smallestFirst.poll();
    }
}

// Top 3: 8, 9, 10
List<Integer> topThree =
        new ArrayList<>(smallestFirst);

Deque<Integer> stack = new ArrayDeque<>();
stack.push(10);
stack.push(20);
int popped = stack.pop();`
                }
            ]
        },
        {
            id: 1,
            title: "Recursion and Dynamic Programming",
            note: [
                {
                    definition: `<b>Recursion</b> solves a problem through a function call on a smaller subproblem. <b>Dynamic programming</b> avoids repeated subproblem computation using memoization or tabulation.`,
                    text1: `Every recursive method needs a base case and a progress rule. Deep recursion can overflow the call stack. Memoization caches recursive results and preserves the recursive structure. Tabulation fills iterative state arrays or tables.

For dynamic programming, identify the state, transitions, initial values, answer location, and whether the solution can reduce memory complexity.`,
                    code1: `// Fibonacci with memoization
class Fibonacci {
    private final Map<Integer, Long> memo =
            new HashMap<>();

    long calculate(int n) {
        if (n <= 1) return n;
        if (memo.containsKey(n)) return memo.get(n);

        long value = calculate(n - 1) + calculate(n - 2);
        memo.put(n, value);
        return value;
    }
}

// Fibonacci with tabulation
long fib(int n) {
    if (n <= 1) return n;
    long previousTwo = 0;
    long previousOne = 1;
    for (int i = 2; i <= n; i++) {
        long current = previousTwo + previousOne;
        previousTwo = previousOne;
        previousOne = current;
    }
    return previousOne;
}`
                }
            ]
        },
        {
            id: 1,
            title: "Graph Algorithms",
            note: [
                {
                    definition: `Graph algorithms process nodes and edges for reachability, shortest paths, dependencies, cycles, and connected components.`,
                    text1: `Represent graphs with adjacency lists for sparse graphs or matrices for dense, small graphs. BFS explores in layers and is useful for shortest paths in unweighted graphs. DFS explores deep paths and is useful for cycle detection and path exploration.

Use Dijkstra for non-negative weighted graphs, Bellman-Ford when negative edges exist, and topological sort for directed acyclic dependencies.`,
                    code1: `Map<Integer, List<Integer>> graph =
        new HashMap<>();
graph.put(0, List.of(1, 2));
graph.put(1, List.of(3));
graph.put(2, List.of(3));
graph.put(3, List.of());

void breadthFirstSearch(int start) {
    Queue<Integer> queue = new ArrayDeque<>();
    Set<Integer> visited = new HashSet<>();
    queue.offer(start);
    visited.add(start);

    while (!queue.isEmpty()) {
        int node = queue.poll();
        System.out.println(node);
        for (int neighbor : graph.getOrDefault(node, List.of())) {
            if (visited.add(neighbor)) {
                queue.offer(neighbor);
            }
        }
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Java Networking and HTTP",
            note: [
                {
                    definition: `Java networking APIs communicate over sockets and HTTP. The modern <b>java.net.http.HttpClient</b> provides synchronous and asynchronous HTTP operations.`,
                    text1: `Use HttpClient for outbound HTTP requests. Configure connection timeouts, request timeouts, redirect behavior, and HTTP/2 support. Handle InterruptedException by restoring the thread interrupt status.

For services, validate and sanitize input, limit request sizes, protect against SSRF and header injection, use TLS, and never place secrets in URLs or logs. Use Sockets only for low-level protocols.`,
                    code1: `HttpClient client = HttpClient.newBuilder()
        .connectTimeout(Duration.ofSeconds(5))
        .build();

HttpRequest request = HttpRequest.newBuilder()
        .uri(URI.create("https://api.example.com/orders/1"))
        .timeout(Duration.ofSeconds(10))
        .header("Accept", "application/json")
        .GET()
        .build();

try {
    HttpResponse<String> response =
            client.send(request,
                        HttpResponse.BodyHandlers.ofString());
    int status = response.statusCode();
    String body = response.body();
} catch (InterruptedException exception) {
    Thread.currentThread().interrupt();
} catch (IOException exception) {
    throw new IllegalStateException(
            "HTTP request failed", exception);
}`
                }
            ]
        },
        {
            id: 1,
            title: "Security Basics for Java Applications",
            note: [
                {
                    definition: `Java application security protects data, identities, infrastructure boundaries, and code execution from accidental misuse or hostile input.`,
                    text1: `Validate input at system boundaries and encode output for its destination. Use prepared SQL statements. Avoid Java object deserialization of untrusted data. Externalize secrets from source code and logs.

Use secure random values, approved cryptographic algorithms, least-privilege database accounts, TLS, and secure cookie or session settings. Prevent path traversal, SSRF, command injection, XML entity attacks, and unsafe reflection.

Keep dependencies updated and run dependency, static, and container vulnerability scans.`,
                    code1: `SecureRandom random = new SecureRandom();
byte[] bytes = new byte[32];
random.nextBytes(bytes);
String secret = Base64.getUrlEncoder()
        .withoutPadding()
        .encodeToString(bytes);

// Use Path containment for uploaded files:
Path base = Path.of("/var/app/uploads").toAbsolutePath();
Path destination = base.resolve(fileName).normalize();
if (!destination.startsWith(base)) {
    throw new IllegalArgumentException(
            "Invalid file path");
}`
                }
            ]
        },
        {
            id: 1,
            title: "Logging and Observability",
            note: [
                {
                    definition: `<b>Observability</b> combines logs, metrics, and distributed traces so production behavior can be diagnosed.`,
                    text1: `Use structured or framework-defined logging. Log useful events and state transitions, but never passwords, access tokens, card numbers, or personal secrets. Avoid logging exception details repeatedly.

Use request and correlation IDs to trace operations. Export metrics for latency, throughput, errors, queue depth, and resource use. Use distributed tracing for cross-service dependencies.

Choose log levels consistently: ERROR for failure, WARN for recoverable or unexpected conditions, INFO for important application events, DEBUG for diagnostics, and TRACE for highly detailed data.`,
                    code1: `private static final Logger LOGGER =
        LoggerFactory.getLogger(OrderService.class);

void processOrder(String orderId) {
    try {
        LOGGER.info("Processing order {}", orderId);
        // processing logic
        LOGGER.info("Order {} processed", orderId);
    } catch (Exception exception) {
        LOGGER.error("Failed to process order {}", orderId,
                     exception);
        throw new IllegalStateException(
                "Order processing failed", exception);
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Build, Package and Runtime Deployment",
            note: [
                {
                    definition: `A Java application must be compiled, packaged, configured, deployed, monitored, and upgraded safely.`,
                    text1: `Package applications as executable JARs, layered container images, native executables, or modular runtime images as appropriate. Externalize configuration using environment variables or a configuration provider.

Use immutable container images, health and readiness endpoints, graceful shutdown, and startup probes. Configure memory based on container limits rather than relying on host totals. Use rolling or blue-green deployments for availability.

Validate startup, database connectivity, external dependencies, metrics, logs, and shutdown behavior.`,
                    code1: `// Build an executable Spring Boot JAR:
// mvn clean package
// java -jar target/application.jar

// Container startup:
// java -XX:MaxRAMPercentage=75.0 -jar application.jar

Runtime runtime = Runtime.getRuntime();
System.out.println(
        "Available processors: " +
        runtime.availableProcessors());
System.out.println(
        "Max memory: " +
        runtime.maxMemory());`
                }
            ]
        },
        {
            id: 1,
            title: "Java Coding Interview Patterns",
            note: [
                {
                    definition: `Interview patterns describe reusable approaches for solving algorithm problems efficiently and explaining trade-offs clearly.`,
                    text1: `Main patterns:
- Two pointers
- Sliding window
- Fast and slow pointers
- Prefix sums
- Binary search
- Backtracking
- Divide and conquer
- Greedy
- Dynamic programming
- Hashing
- Stack and monotonic stack
- Queue and BFS
- DFS
- Heaps
- Union-find
- Trie
- Topological sort
- Interval merging

Before coding, state assumptions, edge cases, expected complexity, and whether the input may contain duplicates or be empty.`,
                    code1: `// Sliding-window maximum sum
static int maxWindowSum(int[] values, int size) {
    if (values.length == 0 || size <= 0 ||
            size > values.length) {
        throw new IllegalArgumentException();
    }

    int window = 0;
    for (int i = 0; i < size; i++) {
        window += values[i];
    }

    int maximum = window;
    for (int i = size; i < values.length; i++) {
        window += values[i] - values[i - size];
        maximum = Math.max(maximum, window);
    }
    return maximum;
}`
                }
            ]
        },
        {
            id: 1,
            title: "Binary Search and Binary Search Trees",
            note: [
                {
                    definition: `<b>Binary search</b> finds values in sorted search spaces. A <b>binary search tree</b> organizes comparable keys for ordered lookup and traversal.`,
                    text1: `Binary search requires a monotonic predicate or sorted data. Use left <= right or left < right consistently to prevent missed values and infinite loops. Binary search takes O(log n) time.

A BST has a left key smaller than the node and a right key larger. Standard BST operations can degrade to O(n) if the tree becomes skewed. Balanced trees such as red-black or AVL trees maintain O(log n) operations.

Common BST traversals are inorder for sorted keys, preorder for structural serialization, and postorder for child-first processing.`,
                    code1: `static int lowerBound(int[] values, int target) {
    int left = 0;
    int right = values.length;

    while (left < right) {
        int middle = left + (right - left) / 2;
        if (values[middle] < target) {
            left = middle + 1;
        } else {
            right = middle;
        }
    }
    return left;
}`
                }
            ]
        },
        {
            id: 1,
            title: "Backtracking and Combinatorial Problems",
            note: [
                {
                    definition: `<b>Backtracking</b> explores possible choices recursively and reverses choices when a branch cannot lead to a valid solution.`,
                    text1: `Use a choice, constraint, goal, and undo model. Prune invalid branches early. Track used indexes or values when duplicates or visited states exist.

Common problems include permutations, combinations, subsets, N-Queens, sudoku, and word search.`,
                    code1: `static void combinations(
            int[] values, int start, int size,
            Deque<Integer> chosen, List<List<Integer>> result) {
    if (chosen.size() == size) {
        result.add(new ArrayList<>(chosen));
        return;
    }

    for (int i = start; i < values.length; i++) {
        chosen.addLast(values[i]);
        combinations(values, i + 1, size, chosen, result);
        chosen.removeLast();
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Time and Space Complexity",
            note: [
                {
                    definition: `Complexity analysis estimates how resource use grows as input size grows. Big-O notation describes an upper-growth trend, while Ω and Θ provide lower and tight bounds.`,
                    text1: `Common complexities:
- O(1): constant
- O(log n): logarithmic
- O(n): linear
- O(n log n): sorting and efficient divide-and-conquer
- O(n^2): nested scans
- O(2^n): subset or exhaustive recursive choices
- O(n!): permutations

State whether the complexity is average or worst case. Count extra storage separately from input storage. Stream laziness, boxing, sorting, copying, recursive call stacks, and hash collision costs can affect practical performance.`,
                    code1: `// O(n) time, O(1) extra space
static int largest(int[] values) {
    if (values.length == 0) {
        throw new IllegalArgumentException("empty");
    }

    int largest = values[0];
    for (int value : values) {
        largest = Math.max(largest, value);
    }
    return largest;
}

// O(n) time, O(n) extra space
static Set<Integer> distinct(int[] values) {
    Set<Integer> result = new HashSet<>();
    for (int value : values) result.add(value);
    return result;
}`
                }
            ]
        },
        {
            id: 1,
            title: "Java 17, 21 and 25 Feature Overview",
            note: [
                {
                    definition: `Modern Java releases add language, library, runtime, concurrency, and performance features while retaining application compatibility.`,
                    text1: `<b>Java 17</b>
Sealed classes, pattern matching for instanceof, strong encapsulation, text blocks, records, and modern garbage collectors.

<b>Java 21</b>
Virtual threads, sequenced collections, string templates remained in preview and later changed across releases, pattern matching enhancements, record patterns, and structured concurrency concepts in preview/incubator at release.

<b>Java 25 direction</b>
Project Amber, Loom, Panama, Valhalla, and JDK runtime improvements continue to mature. Developers should verify preview and final status against the exact JDK vendor and release notes instead of assuming feature availability.

Avoid using preview APIs in stable production code unless the feature status and upgrade risk are explicitly accepted.`,
                    code1: `record Point(int x, int y) {}

sealed interface Shape permits Circle, Rectangle {}
record Circle(double radius) implements Shape {}
record Rectangle(double width, double height) implements Shape {}

static double area(Shape shape) {
    return switch (shape) {
        case Circle circle -> Math.PI *
                              circle.radius() *
                              circle.radius();
        case Rectangle rectangle ->
                rectangle.width() * rectangle.height();
    };
}

try (var executor =
             Executors.newVirtualThreadPerTaskExecutor()) {
    executor.submit(() -> System.out.println("Modern Java"));
}`
                }
            ]
        },
        {
            id: 1,
            title: "BigDecimal and BigInteger",
            note: [
                {
                    definition: `<b>BigDecimal</b> represents arbitrary-precision decimal values and is useful when decimal rounding must be controlled, such as currency calculations. <b>BigInteger</b> represents integers larger than the range of long.`,
                    interview: `<b>Interview question:</b> Why should financial calculations use BigDecimal instead of double?

<b>Answer:</b> Binary floating-point types such as double cannot represent many decimal fractions exactly. BigDecimal stores decimal values with explicit precision and scale, allowing predictable rounding. Construct it from a decimal string or use BigDecimal.valueOf(double), rather than new BigDecimal(double), which captures the double's binary approximation.

<b>Important detail:</b> compareTo() compares numeric value while equals() also considers scale, so 2.0 and 2.00 compare as numerically equal but are not equal according to equals().`,
                    text1: `BigDecimal stores a decimal value with a scale and arbitrary precision; BigInteger stores integers without a fixed primitive-width limit. Arithmetic operations return new immutable values. Choose an explicit rounding mode when dividing or setting a scale, and use compareTo() when numeric equality should ignore scale.`,
                    code1: `BigDecimal price = new BigDecimal("19.99");
BigDecimal quantity = BigDecimal.valueOf(3);
BigDecimal total = price.multiply(quantity);
BigDecimal rounded = total.setScale(2, RoundingMode.HALF_UP);

BigInteger large = new BigInteger("123456789012345678901234567890");`
                }
            ]
        },
        {
            id: 1,
            title: "Locale and Internationalization",
            note: [
                {
                    definition: `<b>Internationalization (i18n)</b> prepares software to support different languages and regions. <b>Localization (l10n)</b> supplies the language-specific text, number formats, dates, and other regional conventions for a selected locale.`,
                    interview: `<b>Interview question:</b> How should a Java application format dates and numbers for users in different regions?

<b>Answer:</b> Keep values in locale-neutral types internally, then format them for the user's Locale at the presentation boundary. Use NumberFormat, DateTimeFormatter, and ResourceBundle rather than hard-coded separators or translated strings. Locale does not identify a time zone; use ZoneId separately when interpreting or displaying local times.

Do not use the machine's default locale for protocol values or persisted data, because it can vary between environments.`,
                    text1: `Use locale-sensitive formatting only at input and presentation boundaries. ResourceBundle can select translated messages by locale. Locale and time zone are separate concepts: locale controls language and regional conventions, while ZoneId identifies rules for civil time in a geographic region.`,
                    code1: `Locale userLocale = Locale.forLanguageTag("fr-FR");
NumberFormat formatter =
        NumberFormat.getCurrencyInstance(userLocale);

String amount = formatter.format(1234.50);
System.out.println(amount);`
                }
            ]
        },
        {
            id: 1,
            title: "Properties and Externalized Configuration",
            note: [
                {
                    definition: `<b>Properties</b> is a Java utility for reading and writing string-based key-value configuration. Externalized configuration keeps environment-specific settings separate from application code.`,
                    interview: `<b>Interview question:</b> How should a Java application manage environment-specific configuration and secrets?

<b>Answer:</b> Load non-secret settings from an external configuration source such as environment variables, a mounted configuration file, or a configuration service. Use a secret manager for passwords, tokens, and keys. Do not commit secrets to source control or print them in logs. Validate required configuration during application startup and fail clearly when it is invalid.

Properties files are suitable for simple key-value settings, but they do not by themselves provide secret storage, type-safe validation, or environment precedence rules.`,
                    text1: `Configuration should be loaded once, validated, and represented with clear types before the application starts serving requests. Define precedence between defaults, files, environment variables, and command-line settings. Keep secrets in a secret manager rather than ordinary properties files.`,
                    code1: `Properties properties = new Properties();
try (Reader reader = Files.newBufferedReader(
        Path.of("application.properties"))) {
    properties.load(reader);
}

String endpoint = properties.getProperty("service.url");
if (endpoint == null || endpoint.isBlank()) {
    throw new IllegalStateException(
            "Required service.url is missing");
}`
                }
            ]
        },
        {
            id: 1,
            title: "UUID and Unique Identifiers",
            note: [
                {
                    definition: `<b>UUID</b> is a 128-bit identifier with standardized textual representation. Java's UUID API can generate random identifiers and parse or compare UUID values.`,
                    interview: `<b>Interview question:</b> Is a UUID guaranteed to be unique, and when would you use one?

<b>Answer:</b> UUIDs make collisions extremely unlikely, but they are not mathematically guaranteed to be unique. Random UUIDs are useful when independent systems need to create identifiers without coordinating through a central sequence. They are larger than numeric IDs and may have different database index characteristics.

Use UUID.randomUUID() for a random UUID. Do not use a UUID as an authentication secret without considering the required security properties and entropy.`,
                    text1: `UUIDs are useful when identifiers must be generated independently across systems. Their textual form is convenient but larger than a numeric key. For database keys, consider index size, ordering, and the database's native UUID support as well as collision probability.`,
                    code1: `UUID id = UUID.randomUUID();
String text = id.toString();
UUID parsed = UUID.fromString(text);

System.out.println(id.equals(parsed));`
                }
            ]
        },
        {
            id: 1,
            title: "XML and JSON Processing",
            note: [
                {
                    definition: `<b>XML</b> and <b>JSON</b> are structured data formats used for configuration and communication. Java includes XML APIs; JSON processing is commonly provided by libraries such as Jackson or JSON-B.`,
                    interview: `<b>Interview question:</b> What security concern should be considered when parsing XML from an untrusted source?

<b>Answer:</b> XML parsers may resolve external entities or external document types, creating XXE risks such as file disclosure or server-side requests. Disable external entity and DTD processing using the parser's secure configuration, and apply input size and resource limits.

For JSON, map input into validated DTOs, limit payload sizes and nesting, and avoid treating deserialized input as trusted domain state. Choose a maintained library and configure polymorphic type handling carefully.`,
                    text1: `XML and JSON are interchange formats, not Java object models. Parse them with maintained libraries, validate the resulting data, and define a stable schema or DTO boundary. Secure parser settings and payload limits are essential when input can come from outside the application.`,
                    code1: `// JSON example using a configured ObjectMapper:
// ObjectMapper mapper = new ObjectMapper();
// OrderRequest request =
//         mapper.readValue(json, OrderRequest.class);
//
// Validate the DTO before using it:
// if (request.quantity() <= 0) {
//     throw new IllegalArgumentException("Invalid quantity");
// }
//
// For XML, configure the chosen parser to disallow
// external DTDs and external entity resolution.`
                }
            ]
        },
        {
            id: 1,
            title: "Advanced Java NIO: Channels and Buffers",
            note: [
                {
                    definition: `<b>Java NIO</b> provides buffers, channels, selectors, and file-system APIs for efficient I/O. A channel transfers data to or from a buffer; selectors can multiplex readiness events from selectable channels.`,
                    interview: `<b>Interview question:</b> What is the difference between a stream and a channel in Java NIO?

<b>Answer:</b> Traditional streams generally move data in one direction, while channels can support reading, writing, or both depending on the channel. Channels operate on buffers, whose position and limit track the data being read or written. Selectors allow one thread to monitor multiple non-blocking channels.

NIO is not automatically faster for every workload. Choose blocking, non-blocking, or asynchronous I/O based on the workload and measured behavior.`,
                    text1: `A ByteBuffer has position, limit, and capacity. flip() switches from writing data into the buffer to reading it; clear() prepares it for another write. Selectors can multiplex non-blocking socket channels, but their lifecycle and back-pressure handling require careful design.`,
                    code1: `try (FileChannel channel =
             FileChannel.open(Path.of("input.bin"),
                     StandardOpenOption.READ)) {
    ByteBuffer buffer = ByteBuffer.allocate(1024);
    int bytesRead = channel.read(buffer);

    if (bytesRead > 0) {
        buffer.flip();
        while (buffer.hasRemaining()) {
            byte value = buffer.get();
            // Process one byte.
        }
        buffer.clear();
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Jakarta Servlets and Web Application Lifecycle",
            note: [
                {
                    definition: `<b>Jakarta Servlet</b> is a server-side API for handling HTTP requests and responses. A servlet container manages servlet instances, request dispatch, lifecycle callbacks, filters, and deployment.`,
                    interview: `<b>Interview question:</b> Describe a servlet's lifecycle and explain why servlet fields need care.

<b>Answer:</b> The container loads and instantiates a servlet, calls init() once, invokes service() for requests (which dispatches to methods such as doGet() or doPost()), and calls destroy() before removing it. Containers commonly process concurrent requests using the same servlet instance. Mutable request-specific data should therefore be local to the request or otherwise safely coordinated, not stored in ordinary shared instance fields.

Filters can apply cross-cutting request behavior such as authentication, logging, and input handling.`,
                    text1: `Servlet containers manage request dispatch and servlet lifecycle. Filters and listeners handle cross-cutting request or application events. Since one servlet instance may serve concurrent requests, keep per-request values in local variables or request-scoped objects rather than unsynchronized instance state.`,
                    code1: `@WebServlet("/health")
public class HealthServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest request,
                         HttpServletResponse response)
            throws IOException {
        response.setContentType("text/plain");
        response.setStatus(HttpServletResponse.SC_OK);
        response.getWriter().write("OK");
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "JPA and Hibernate ORM",
            note: [
                {
                    definition: `<b>Jakarta Persistence (JPA)</b> is a standard API for mapping Java objects to relational data. <b>Hibernate ORM</b> is a widely used implementation that provides persistence, query, and caching features.`,
                    interview: `<b>Interview question:</b> What is the persistence context, and what is the N+1 query problem?

<b>Answer:</b> A persistence context tracks managed entity instances and synchronizes their changes with the database, typically within a transaction. The N+1 problem occurs when one query loads a collection of parent entities and an additional query is issued for each parent's related data. It can be addressed with suitable fetch plans, joins, entity graphs, or batch fetching, while avoiding unbounded eager loading.

Understand entity lifecycle states, owning sides of relationships, cascade behavior, lazy loading, optimistic locking, and transaction boundaries.`,
                    text1: `An ORM maps entity state to relational rows, but it does not remove the need to understand SQL, indexes, transactions, and query plans. Keep entity relationships and cascade rules intentional. Avoid relying on lazy-loaded data outside an active persistence context, and measure queries to detect N+1 behavior.`,
                    code1: `@Entity
class OrderEntity {
    @Id
    @GeneratedValue
    private Long id;

    @Version
    private long version;

    protected OrderEntity() {}

    public Long getId() {
        return id;
    }
}

// In application code, perform entity changes
// within a clearly defined transaction boundary.`
                }
            ]
        },
        {
            id: 1,
            title: "Dependency Injection and Inversion of Control",
            note: [
                {
                    definition: `<b>Inversion of Control (IoC)</b> means a framework or container manages object creation and lifecycle. <b>Dependency Injection (DI)</b> is a technique where an object receives the collaborators it needs instead of constructing them internally.`,
                    interview: `<b>Interview question:</b> Why is constructor injection commonly preferred?

<b>Answer:</b> Constructor injection makes required dependencies explicit, supports immutable fields, and allows an object to be created only when its required collaborators are available. It also makes unit testing straightforward because tests can supply real or fake implementations directly.

DI does not require a framework. A small application can wire objects manually; frameworks become useful when lifecycle, configuration, and object graphs grow.`,
                    text1: `Constructor injection makes required dependencies explicit and helps keep classes focused. Depend on narrow interfaces where substitution is useful, but avoid creating abstractions without a real boundary or testing need. A framework container can wire the object graph; it should not hide unclear ownership or lifecycle.`,
                    code1: `interface PaymentGateway {
    void charge(long amount);
}

class CheckoutService {
    private final PaymentGateway gateway;

    CheckoutService(PaymentGateway gateway) {
        this.gateway = Objects.requireNonNull(gateway);
    }

    void checkout(long amount) {
        gateway.charge(amount);
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "REST API Design and HTTP Semantics",
            note: [
                {
                    definition: `<b>REST</b> is an architectural style for networked applications centered on resources and a uniform interface. HTTP methods, status codes, headers, and representations define the behavior of a RESTful API.`,
                    interview: `<b>Interview question:</b> What does idempotency mean for an HTTP operation?

<b>Answer:</b> An operation is idempotent when repeating the same request has the same intended effect as performing it once. GET, PUT, and DELETE are defined as idempotent in HTTP semantics, although repeated responses may differ. POST is not generally idempotent, but an API can support safe retries using an idempotency key and server-side request tracking.

Use appropriate status codes, validate request data, define pagination and error formats, and avoid exposing persistence entities directly as API contracts.`,
                    text1: `Design resources around stable identifiers and use HTTP methods and status codes consistently. Define validation errors, pagination, authentication, and compatibility expectations in the API contract. Keep transport DTOs separate from persistence entities and make retries safe where clients may repeat requests.`,
                    code1: `// Example resource design:
// GET    /orders/42
// POST   /orders
// PUT    /orders/42
// DELETE /orders/42
//
// A successful resource creation commonly returns
// 201 Created and a Location header.`
                }
            ]
        },
        {
            id: 1,
            title: "JMS and Message-Driven Applications",
            note: [
                {
                    definition: `<b>Jakarta Messaging (JMS)</b> is an API for sending and receiving messages through a messaging provider. Messaging supports asynchronous communication between producers and consumers.`,
                    interview: `<b>Interview question:</b> What is the difference between a queue and a topic?

<b>Answer:</b> A queue commonly implements point-to-point delivery where a message is processed by one competing consumer. A topic commonly implements publish-subscribe delivery where multiple subscriptions can receive a published message. Exact delivery, ordering, persistence, and retry behavior depend on provider configuration and message acknowledgement.

Consumers should be idempotent because retries or redelivery can cause the same logical message to be processed more than once. Define dead-letter handling, retry limits, and message schemas.`,
                    text1: `Messaging decouples producers from consumers in time and deployment, but introduces delivery semantics, retries, ordering, and eventual consistency. Consumers should be idempotent and failures should have explicit retry and dead-letter policies. Do not assume delivery is exactly once without verifying provider guarantees.`,
                    code1: `// Conceptual producer flow:
// Destination destination = session.createQueue("orders");
// MessageProducer producer = session.createProducer(destination);
// TextMessage message = session.createTextMessage(payload);
// producer.send(message);
//
// Prefer managed, framework-provided resources
// in application servers rather than creating
// a new connection for every message.`
                }
            ]
        },
        {
            id: 1,
            title: "Database Transactions and Isolation Levels",
            note: [
                {
                    definition: `A <b>database transaction</b> groups operations into a unit with atomicity, consistency, isolation, and durability (ACID) properties. The isolation level controls how concurrent transactions can observe each other's work.`,
                    interview: `<b>Interview question:</b> Name common transaction isolation levels and the anomalies they address.

<b>Answer:</b> READ UNCOMMITTED may allow dirty reads. READ COMMITTED prevents dirty reads but can allow non-repeatable reads and phantoms. REPEATABLE READ prevents dirty and non-repeatable reads, while phantom behavior depends on the database implementation. SERIALIZABLE provides the strongest isolation by making concurrent outcomes equivalent to a serial order, often with increased contention.

Use short transactions, define rollback behavior, and understand database-specific semantics. Optimistic locking detects conflicting updates; pessimistic locking holds database locks while work proceeds.`,
                    text1: `Transactions should be short and have clear commit and rollback behavior. Isolation-level names describe anomaly guarantees, but exact behavior can vary by database engine and locking strategy. Handle rollback failures without losing the original exception, and use optimistic or pessimistic locking according to contention and correctness needs.`,
                    code1: `connection.setAutoCommit(false);
try {
    debitAccount(connection, sourceId, amount);
    creditAccount(connection, destinationId, amount);
    connection.commit();
} catch (SQLException exception) {
    try {
        connection.rollback();
    } catch (SQLException rollbackFailure) {
        exception.addSuppressed(rollbackFailure);
    }
    throw exception;
}`
                }
            ]
        },
        {
            id: 1,
            title: "JVM Diagnostics and Profiling Tools",
            note: [
                {
                    definition: `<b>JVM diagnostics</b> use runtime metrics, thread dumps, heap dumps, recordings, and profilers to investigate performance and reliability problems in a running Java application.`,
                    interview: `<b>Interview question:</b> How would you investigate high CPU usage versus an out-of-memory failure?

<b>Answer:</b> For high CPU, identify hot threads from process metrics and thread dumps, then use Java Flight Recorder or a profiler to find frequently executing code. For memory pressure, inspect GC logs and heap usage; capture and analyze a heap dump to identify retained objects and their reference paths. Check container limits and JVM flags as well as application allocation behavior.

Common JDK tools include jcmd, jstack, jmap, jstat, Java Flight Recorder (JFR), and Java Mission Control. Capture diagnostics securely because dumps can contain sensitive application data.`,
                    text1: `Start with symptoms and measurements rather than collecting every diagnostic artifact. Thread dumps help identify blocked or busy threads; heap dumps help explain retained memory; JFR provides time-correlated runtime events. Treat dumps and recordings as sensitive files and store them with restricted access.`,
                    code1: `// Examples:
// jcmd <pid> Thread.print
// jcmd <pid> GC.heap_info
// jcmd <pid> JFR.start duration=60s filename=app.jfr
// jcmd <pid> GC.heap_dump /secure/path/heap.hprof
//
// Review the JDK tool documentation for
// supported commands and production impact.`
                }
            ]
        },
        {
            id: 1,
            title: "Garbage Collection Tuning and Memory Analysis",
            note: [
                {
                    definition: `<b>Garbage collection (GC)</b> reclaims memory occupied by objects that are no longer reachable. GC tuning balances throughput, latency, memory footprint, and operational constraints.`,
                    interview: `<b>Interview question:</b> What should be checked before changing garbage-collector flags?

<b>Answer:</b> First measure the problem and establish targets for pause time, throughput, and memory use. Inspect GC logs, allocation rate, live-set size, heap sizing, container limits, and the application's latency profile. Tune one setting at a time and compare representative workloads.

A memory leak in Java often means objects remain reachable through an unintended reference, not that garbage collection failed. Increasing heap size may delay symptoms but does not remove the retention cause.`,
                    text1: `Choose a collector and heap configuration based on measured latency, throughput, and memory goals. GC logs reveal pause behavior and allocation pressure. A rising live set may indicate workload growth or unintended object retention; changing collector flags alone will not fix a leak.`,
                    code1: `// Enable unified GC logging (JDK 9+):
// java -Xlog:gc*,safepoint:file=gc.log:time,uptime,level,tags \\
//      -Xms512m -Xmx2g -jar application.jar
//
// Use a representative workload and compare
// pause time, throughput, and allocation metrics
// before and after a tuning change.`
                }
            ]
        },
        {
            id: 1,
            title: "Integration, Contract and Property-Based Testing",
            note: [
                {
                    definition: `<b>Integration tests</b> verify that application components work together. <b>Contract tests</b> verify agreed behavior across service boundaries. <b>Property-based tests</b> generate many inputs to check general invariants.`,
                    interview: `<b>Interview question:</b> How do integration tests differ from unit tests, and when are contract tests useful?

<b>Answer:</b> Unit tests isolate a small unit and usually replace collaborators. Integration tests exercise multiple real components, such as an application with a database. Contract tests check that a provider and consumer agree on request, response, and error behavior without requiring every test to launch the full distributed system.

Keep integration tests deterministic, isolate test data, and avoid depending on shared mutable environments. Property-based tests are especially useful for parsers, algorithms, and domain rules with many input combinations.`,
                    text1: `Use a test pyramid: many focused unit tests, fewer integration tests, and a small set of end-to-end checks. Contract tests catch service-interface drift, while property-based tests explore broad input spaces and shrink failures. Make test fixtures isolated and deterministic so failures are reproducible.`,
                    code1: `// A property-style invariant:
// For every valid positive amount, converting
// to cents and back should preserve two-decimal
// monetary values.
//
// Use a property-testing library to generate
// amounts and shrink a failing case to a
// minimal reproducible input.`
                }
            ]
        },
        {
            id: 1,
            title: "Testcontainers and Performance Testing",
            note: [
                {
                    definition: `<b>Testcontainers</b> provides disposable containerized dependencies for automated tests. <b>Performance testing</b> measures throughput, latency, resource use, and behavior under representative load.`,
                    interview: `<b>Interview question:</b> Why use a real database container in an integration test instead of an in-memory substitute?

<b>Answer:</b> A container can run the same database engine and version used in production, exposing SQL, transaction, collation, and driver differences that an in-memory substitute may hide. Containers improve fidelity but add startup time and require a container runtime in the test environment.

For performance results, define workload and success criteria, warm up the JVM where appropriate, use realistic data, and report percentiles such as p95 and p99 rather than only averages. JMH is designed for microbenchmarks; load-testing tools evaluate whole services.`,
                    text1: `Testcontainers can run disposable dependencies such as databases or brokers using realistic versions and configuration. It improves integration-test fidelity but needs a container runtime and adds execution time. Microbenchmarks need warm-up and isolation; use JMH rather than ad hoc timing loops for JVM code.`,
                    code1: `// Example JUnit 5/Testcontainers setup:
// @Container
// static PostgreSQLContainer<?> database =
//         new PostgreSQLContainer<>("postgres:16");
//
// Configure the application test datasource
// from database.getJdbcUrl(), username, and password.
//
// Use a pinned image version and close containers
// as part of the test lifecycle.`
                }
            ]
        },
        {
            id: 1,
            title: "Multi-Module Builds and Dependency Management",
            note: [
                {
                    definition: `<b>Multi-module builds</b> organize related Java components into independently testable and reusable modules that share a coordinated build. Dependency management defines and resolves the libraries and versions used by those modules.`,
                    interview: `<b>Interview question:</b> How do multi-module builds help, and how should dependency versions be controlled?

<b>Answer:</b> Modules can express architectural boundaries, reuse common libraries, and build or test components together. Maven commonly uses a parent POM and dependencyManagement; Gradle commonly uses a root build with subprojects and version catalogs. Keep dependency versions centralized, avoid unnecessary module cycles, and distinguish dependency declarations from plugin configuration.

Use Maven or Gradle wrapper scripts, reproducible versions, dependency locking where appropriate, and automated vulnerability checks.`,
                    text1: `A module boundary should represent a cohesive responsibility and expose a small API. Centralize dependency versions and plugin configuration, keep dependency direction deliberate, and avoid splitting a project into many tiny modules without a maintenance or build benefit.`,
                    code1: `// Typical module layout:
// application/
//   settings.gradle
//   build.gradle
//   domain/
//   persistence/
//   service/
//   web/
//
// Keep dependencies flowing toward stable
// abstractions and avoid circular module references.`
                }
            ]
        },
        {
            id: 1,
            title: "CI/CD for Java Applications",
            note: [
                {
                    definition: `<b>Continuous Integration (CI)</b> builds and validates changes frequently. <b>Continuous Delivery/Deployment (CD)</b> automates preparation or release of validated application artifacts.`,
                    interview: `<b>Interview question:</b> What checks belong in a Java CI pipeline?

<b>Answer:</b> A typical pipeline checks out source, selects a pinned JDK, compiles, runs unit and integration tests, performs formatting or static analysis, scans dependencies, packages an immutable artifact, and publishes test and build evidence. Deployment stages should use environment-specific configuration, health checks, and a rollback strategy.

Do not store credentials in repository files or build logs. Use the CI provider's secret store and least-privilege identities. Build once and promote the same artifact through environments.`,
                    text1: `A reliable pipeline provides repeatable builds, fast feedback, security checks, and traceable artifacts. Pin toolchains and dependencies, publish test results, and promote the same immutable artifact between environments. Deployment automation should include health validation and a rollback path.`,
                    code1: `// Representative pipeline stages:
// 1. ./mvnw -B clean verify
// 2. Dependency and static-analysis checks
// 3. Build and scan the container image
// 4. Publish versioned artifact
// 5. Deploy to test environment
// 6. Run smoke checks
// 7. Promote after approval and health checks`
                }
            ]
        },
        {
            id: 1,
            title: "Advanced Concurrency Coordination Utilities",
            note: [
                {
                    definition: `<b>Concurrency coordination utilities</b> synchronize task progress and resource access. Java provides CountDownLatch, CyclicBarrier, Semaphore, Phaser, and Exchanger for different coordination patterns.`,
                    interview: `<b>Interview question:</b> When would you use a CountDownLatch versus a CyclicBarrier?

<b>Answer:</b> A CountDownLatch allows one or more threads to wait until a fixed number of events have completed; it cannot be reset. A CyclicBarrier lets a fixed group of threads wait for one another at a reusable phase boundary. A Semaphore limits concurrent access to a number of permits. A Phaser supports flexible, multi-phase coordination with a changing number of parties.

Choose the simplest primitive that matches the lifecycle, and always consider timeouts, interruption, cancellation, and cleanup.`,
                    text1: `Choose coordination primitives by their lifecycle: a latch is one-shot, a barrier is reusable for a fixed group, a semaphore limits permits, and a phaser supports changing parties across phases. Prefer timed waits where indefinite blocking would hang the application, and always handle interruption and cancellation.`,
                    code1: `CountDownLatch ready = new CountDownLatch(3);
ExecutorService executor = Executors.newFixedThreadPool(3);

for (int i = 0; i < 3; i++) {
    executor.submit(() -> {
        initializeWorker();
        ready.countDown();
    });
}

try {
    if (!ready.await(5, TimeUnit.SECONDS)) {
        throw new IllegalStateException(
                "Workers did not become ready");
    }
} catch (InterruptedException exception) {
    Thread.currentThread().interrupt();
}`
                }
            ]
        },
        {
            id: 1,
            title: "Advanced Graph Algorithms and Disjoint Sets",
            note: [
                {
                    definition: `<b>Advanced graph algorithms</b> solve connectivity, ordering, and shortest-path problems. A <b>disjoint-set union (DSU)</b>, also called union-find, tracks connected components using union and find operations.`,
                    interview: `<b>Interview question:</b> Which graph algorithm should be used for shortest paths or dependency ordering?

<b>Answer:</b> BFS finds shortest paths in an unweighted graph. Dijkstra's algorithm handles non-negative weighted edges. Bellman-Ford supports negative edge weights and can detect reachable negative cycles. Topological sorting orders vertices in a directed acyclic graph and can detect a cycle when not all vertices are emitted.

Union-find with path compression and union by rank/size supports nearly constant amortized connectivity operations and is useful for Kruskal's minimum spanning tree algorithm.`,
                    text1: `Select graph algorithms from the graph's properties: weighted or unweighted, directed or undirected, and whether edge weights can be negative. Track visited state to avoid repeated traversal. Union-find is especially effective for incremental connectivity and minimum spanning tree construction.`,
                    code1: `class DisjointSet {
    private final int[] parent;
    private final int[] size;

    DisjointSet(int count) {
        parent = new int[count];
        size = new int[count];
        for (int i = 0; i < count; i++) {
            parent[i] = i;
            size[i] = 1;
        }
    }

    int find(int value) {
        if (parent[value] != value) {
            parent[value] = find(parent[value]);
        }
        return parent[value];
    }

    boolean union(int first, int second) {
        int rootFirst = find(first);
        int rootSecond = find(second);
        if (rootFirst == rootSecond) return false;
        if (size[rootFirst] < size[rootSecond]) {
            int swap = rootFirst;
            rootFirst = rootSecond;
            rootSecond = swap;
        }
        parent[rootSecond] = rootFirst;
        size[rootFirst] += size[rootSecond];
        return true;
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Trie and Prefix Search",
            note: [
                {
                    definition: `A <b>trie</b> is a tree-like data structure that stores keys by shared prefixes. It is useful for autocomplete, prefix search, and dictionary lookups.`,
                    interview: `<b>Interview question:</b> How does trie lookup compare with searching a list of words?

<b>Answer:</b> Trie lookup takes O(L) time for a key of length L, independent of the number of stored words under the usual model. A list scan takes time proportional to the number of words times comparison cost. Tries can consume more memory because nodes store child links, and their implementation must define character set, case normalization, and terminal-word representation.`,
                    text1: `A trie shares common prefixes across stored keys, making prefix queries efficient. Its memory use depends on the branching factor and representation. Normalize case and Unicode consistently before insertion and lookup, and distinguish a node that ends a word from one that only forms a prefix.`,
                    code1: `class TrieNode {
    Map<Character, TrieNode> children = new HashMap<>();
    boolean isWord;
}

class Trie {
    private final TrieNode root = new TrieNode();

    void insert(String word) {
        TrieNode node = root;
        for (char character : word.toCharArray()) {
            node = node.children.computeIfAbsent(
                    character, ignored -> new TrieNode());
        }
        node.isWord = true;
    }

    boolean startsWith(String prefix) {
        TrieNode node = root;
        for (char character : prefix.toCharArray()) {
            node = node.children.get(character);
            if (node == null) return false;
        }
        return true;
    }
}`
                }
            ]
        },
        {
            id: 1,
            title: "Cryptography and Key Management",
            note: [
                {
                    definition: `<b>Cryptography</b> uses algorithms and keys to provide confidentiality, integrity, authentication, and signatures. <b>Key management</b> covers secure key generation, storage, rotation, access, and retirement.`,
                    interview: `<b>Interview question:</b> What is the difference between hashing, encryption, and digital signatures?

<b>Answer:</b> Hashing maps input to a fixed-size digest and is designed to be one-way; use a password-hashing algorithm such as Argon2id, scrypt, or bcrypt for passwords, not a fast general-purpose hash. Encryption is reversible with the appropriate key and provides confidentiality. A digital signature uses a private key to sign data and a public key to verify authenticity and integrity.

Use maintained Java cryptography APIs and approved algorithms. Do not invent cryptography, hard-code keys, reuse nonces incorrectly, or log secret key material. Store and rotate keys using a secure key-management service.`,
                    text1: `Use cryptographic primitives through standard Java APIs and established libraries, with algorithms and parameters approved for the application's threat model. Key lifecycle is as important as algorithm choice: generate, store, access, rotate, back up, and retire keys securely. Never use a general-purpose hash as password storage.`,
                    code1: `// General digest example:
MessageDigest digest =
        MessageDigest.getInstance("SHA-256");
byte[] hash = digest.digest(
        "message".getBytes(StandardCharsets.UTF_8));

// A digest is not a password-hashing substitute.
// Passwords need a dedicated, salted, deliberately
// slow password-hashing algorithm from a trusted library.`
                }
            ]
        },
        {
            id: 1,
            title: "Java Containers and Runtime Operations",
            note: [
                {
                    definition: `<b>Containerizing a Java application</b> packages the application and its runtime environment into an image. Runtime operations include configuration, resource limits, health checks, graceful shutdown, and deployment monitoring.`,
                    interview: `<b>Interview question:</b> What should be considered when running a Java service in a container?

<b>Answer:</b> Use a maintained minimal base image, pin the JDK/runtime and image versions, run as a non-root user, and keep secrets outside the image. Configure heap and processor use with awareness of container limits. Expose appropriate health and readiness checks, handle termination signals for graceful shutdown, and scan images for vulnerabilities.

A successful container build does not prove the service is production-ready; validate startup, resource behavior, logs, metrics, and dependency connectivity in the target environment.`,
                    text1: `A container image should contain only the application and required runtime, not credentials or build-time secrets. Run with least privilege, define resource limits, and ensure the application handles termination gracefully. Monitor health, logs, and metrics after deployment; image scanning is part of, not a replacement for, dependency and application security checks.`,
                    code1: `// Example container command:
// docker run --rm \\
//   --memory=1g \\
//   --read-only \\
//   --user=10001 \\
//   --env-file=/secure/app.env \\
//   my-java-service:1.0.0
//
// Keep credentials out of the image and its layers.`
                }
            ]
        },
    ]
}

export default javaData;
