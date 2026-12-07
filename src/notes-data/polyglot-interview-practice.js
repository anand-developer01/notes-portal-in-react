export const polyglotInterviewPractice = [
  {
    name: "Normalize and check a palindrome",
    difficulty: "Easy",
    definition:
      "A palindrome reads the same forward and backward. This version ignores punctuation, spaces, and letter case.",
    scenario:
      "A search service wants to recognize palindrome phrases even when users include spaces or punctuation.",
    javascript: {
      approach:
        "Normalize the text, then compare characters from both ends using two pointers.",
      code: `function isPalindrome(value) {
  const text = value.toLowerCase().replace(/[^a-z0-9]/g, "");
  let left = 0;
  let right = text.length - 1;

  while (left < right) {
    if (text[left] !== text[right]) return false;
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome("A man, a plan, a canal: Panama")); // true`,
    },
    java: {
      approach:
        "Normalize with a character filter and lowercase conversion, then compare from both ends in O(n) time.",
      code: `static boolean isPalindrome(String value) {
    StringBuilder normalized = new StringBuilder();
    for (char character : value.toLowerCase(Locale.ROOT).toCharArray()) {
        if (Character.isLetterOrDigit(character)) {
            normalized.append(character);
        }
    }

    int left = 0;
    int right = normalized.length() - 1;
    while (left < right) {
        if (normalized.charAt(left++) != normalized.charAt(right--)) {
            return false;
        }
    }
    return true;
}

// isPalindrome("A man, a plan, a canal: Panama") -> true`,
    },
    python: {
      approach:
        "Keep only alphanumeric characters, normalize case, and compare symmetric positions.",
      code: `def is_palindrome(value):
    text = "".join(
        character.lower()
        for character in value
        if character.isalnum()
    )
    return text == text[::-1]

print(is_palindrome("A man, a plan, a canal: Panama"))  # True`,
    },
  },
  {
    name: "Count character frequencies",
    difficulty: "Easy",
    definition:
      "Frequency counting maps each distinct character to the number of times it appears.",
    scenario:
      "An inventory import checks SKU strings and reports which characters occur unusually often.",
    javascript: {
      approach:
        "Traverse once and increment a Map entry for each character. Time is O(n), with O(k) space for k distinct characters.",
      code: `function characterFrequencies(value) {
  const counts = new Map();
  for (const character of value) {
    counts.set(character, (counts.get(character) ?? 0) + 1);
  }
  return Object.fromEntries(counts);
}

console.log(characterFrequencies("banana")); // { b: 1, a: 3, n: 2 }`,
    },
    java: {
      approach:
        "Use a HashMap and merge each character with a count of one.",
      code: `static Map<Character, Integer> characterFrequencies(String value) {
    Map<Character, Integer> counts = new HashMap<>();
    for (char character : value.toCharArray()) {
        counts.merge(character, 1, Integer::sum);
    }
    return counts;
}

// characterFrequencies("banana") -> {b=1, a=3, n=2}`,
    },
    python: {
      approach:
        "Use a dictionary and increment the count as each character is visited.",
      code: `def character_frequencies(value):
    counts = {}
    for character in value:
        counts[character] = counts.get(character, 0) + 1
    return counts

print(character_frequencies("banana"))  # {'b': 1, 'a': 3, 'n': 2}`,
    },
  },
  {
    name: "Find the first non-repeating character",
    difficulty: "Easy",
    definition:
      "Return the earliest character whose frequency is exactly one, preserving the original input order.",
    scenario:
      "A log analyzer needs to find the first unique symbol in an event code.",
    javascript: {
      approach:
        "Count characters, then scan the original string again and return the first character with count one.",
      code: `function firstUniqueCharacter(value) {
  const counts = new Map();
  for (const character of value) {
    counts.set(character, (counts.get(character) ?? 0) + 1);
  }
  for (const character of value) {
    if (counts.get(character) === 1) return character;
  }
  return null;
}

console.log(firstUniqueCharacter("swiss")); // "w"`,
    },
    java: {
      approach:
        "Count in a LinkedHashMap to preserve encounter order, then find the first entry with frequency one.",
      code: `static Character firstUniqueCharacter(String value) {
    Map<Character, Integer> counts = new LinkedHashMap<>();
    for (char character : value.toCharArray()) {
        counts.merge(character, 1, Integer::sum);
    }
    for (Map.Entry<Character, Integer> entry : counts.entrySet()) {
        if (entry.getValue() == 1) return entry.getKey();
    }
    return null;
}

// firstUniqueCharacter("swiss") -> 'w'`,
    },
    python: {
      approach:
        "Count characters with Counter, then scan the input in order for the first count of one.",
      code: `from collections import Counter

def first_unique_character(value):
    counts = Counter(value)
    return next(
        (character for character in value if counts[character] == 1),
        None,
    )

print(first_unique_character("swiss"))  # w`,
    },
  },
  {
    name: "Two Sum",
    difficulty: "Easy",
    definition:
      "Find the indexes of two different values whose sum equals a target. Each input position may be used at most once.",
    scenario:
      "A checkout service checks whether two transaction entries match a requested combined amount.",
    javascript: {
      approach:
        "Store previously seen values and their indexes. For each value, look up its complement in expected O(1) time.",
      code: `function twoSum(values, target) {
  const indexByValue = new Map();
  for (let index = 0; index < values.length; index++) {
    const complement = target - values[index];
    if (indexByValue.has(complement)) {
      return [indexByValue.get(complement), index];
    }
    indexByValue.set(values[index], index);
  }
  return null;
}

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]`,
    },
    java: {
      approach:
        "Use a HashMap from number to earlier index so each array element is processed once.",
      code: `static int[] twoSum(int[] values, int target) {
    Map<Integer, Integer> indexByValue = new HashMap<>();
    for (int index = 0; index < values.length; index++) {
        int complement = target - values[index];
        if (indexByValue.containsKey(complement)) {
            return new int[]{indexByValue.get(complement), index};
        }
        indexByValue.put(values[index], index);
    }
    return new int[]{-1, -1};
}

// twoSum(new int[]{2, 7, 11, 15}, 9) -> [0, 1]`,
    },
    python: {
      approach:
        "Keep previously seen values and indexes in a dictionary and check for the complement on each pass.",
      code: `def two_sum(values, target):
    index_by_value = {}
    for index, value in enumerate(values):
        complement = target - value
        if complement in index_by_value:
            return [index_by_value[complement], index]
        index_by_value[value] = index
    return None

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]`,
    },
  },
  {
    name: "Maximum subarray sum",
    difficulty: "Medium",
    definition:
      "Find the largest sum among all non-empty contiguous subarrays. Negative values are allowed.",
    scenario:
      "A monitoring dashboard finds the strongest consecutive period of net-positive daily changes.",
    javascript: {
      approach:
        "Kadane's algorithm tracks the best sum ending at the current position and the best sum seen overall. Time O(n), space O(1).",
      code: `function maximumSubarraySum(values) {
  if (values.length === 0) throw new Error("values must not be empty");

  let current = values[0];
  let best = values[0];
  for (let index = 1; index < values.length; index++) {
    current = Math.max(values[index], current + values[index]);
    best = Math.max(best, current);
  }
  return best;
}

console.log(maximumSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6`,
    },
    java: {
      approach:
        "At each element, either extend the current subarray or start a new one; retain the largest sum. Time O(n), space O(1).",
      code: `static int maximumSubarraySum(int[] values) {
    if (values.length == 0) {
        throw new IllegalArgumentException("values must not be empty");
    }

    int current = values[0];
    int best = values[0];
    for (int index = 1; index < values.length; index++) {
        current = Math.max(values[index], current + values[index]);
        best = Math.max(best, current);
    }
    return best;
}

// maximumSubarraySum(new int[]{-2,1,-3,4,-1,2,1,-5,4}) -> 6`,
    },
    python: {
      approach:
        "Track the best subarray ending at the current item and the best result overall, handling all-negative inputs.",
      code: `def maximum_subarray_sum(values):
    if not values:
        raise ValueError("values must not be empty")

    current = best = values[0]
    for value in values[1:]:
        current = max(value, current + value)
        best = max(best, current)
    return best

print(maximum_subarray_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4]))  # 6`,
    },
  },
  {
    name: "Validate balanced brackets",
    difficulty: "Easy",
    definition:
      "A bracket sequence is balanced when every opening bracket is closed by the matching type in the correct nested order.",
    scenario:
      "A query editor checks user-authored expressions before submitting them to a parser.",
    javascript: {
      approach:
        "Push opening brackets onto a stack. For each closing bracket, require the matching opener at the top.",
      code: `function hasBalancedBrackets(value) {
  const matchingOpen = new Map([[")", "("], ["]", "["], ["}", "{"]]);
  const stack = [];

  for (const character of value) {
    if ("([{".includes(character)) {
      stack.push(character);
    } else if (matchingOpen.has(character)) {
      if (stack.pop() !== matchingOpen.get(character)) return false;
    }
  }
  return stack.length === 0;
}

console.log(hasBalancedBrackets("{[()]}")); // true`,
    },
    java: {
      approach:
        "Use an ArrayDeque as a stack and validate each closing bracket against the most recent opener.",
      code: `static boolean hasBalancedBrackets(String value) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char character : value.toCharArray()) {
        if (character == '(' || character == '[' || character == '{') {
            stack.push(character);
        } else if (character == ')' || character == ']' || character == '}') {
            if (stack.isEmpty()) return false;
            char open = stack.pop();
            if ((character == ')' && open != '(')
                    || (character == ']' && open != '[')
                    || (character == '}' && open != '{')) {
                return false;
            }
        }
    }
    return stack.isEmpty();
}

// hasBalancedBrackets("{[()]}") -> true`,
    },
    python: {
      approach:
        "Use a list as a stack and a mapping from each closing bracket to its expected opener.",
      code: `def has_balanced_brackets(value):
    matching_open = {")": "(", "]": "[", "}": "{"}
    stack = []

    for character in value:
        if character in "([{":
            stack.append(character)
        elif character in matching_open:
            if not stack or stack.pop() != matching_open[character]:
                return False
    return not stack

print(has_balanced_brackets("{[()]}"))  # True`,
    },
  },
  {
    name: "Binary search",
    difficulty: "Easy",
    definition:
      "Binary search finds a target in sorted data by repeatedly discarding the half that cannot contain the target.",
    scenario:
      "A catalog service locates an item ID in a sorted in-memory index.",
    javascript: {
      approach:
        "Maintain an inclusive search interval and calculate the midpoint without relying on a linear scan. Time O(log n).",
      code: `function binarySearch(values, target) {
  let left = 0;
  let right = values.length - 1;

  while (left <= right) {
    const middle = left + Math.floor((right - left) / 2);
    if (values[middle] === target) return middle;
    if (values[middle] < target) left = middle + 1;
    else right = middle - 1;
  }
  return -1;
}

console.log(binarySearch([2, 4, 7, 9, 12], 9)); // 3`,
    },
    java: {
      approach:
        "Use left and right bounds, compute a safe midpoint, and narrow the interval after each comparison.",
      code: `static int binarySearch(int[] values, int target) {
    int left = 0;
    int right = values.length - 1;

    while (left <= right) {
        int middle = left + (right - left) / 2;
        if (values[middle] == target) return middle;
        if (values[middle] < target) left = middle + 1;
        else right = middle - 1;
    }
    return -1;
}

// binarySearch(new int[]{2, 4, 7, 9, 12}, 9) -> 3`,
    },
    python: {
      approach:
        "Repeatedly compare the target with the middle element and keep only the possible half of the sorted list.",
      code: `def binary_search(values, target):
    left = 0
    right = len(values) - 1

    while left <= right:
        middle = left + (right - left) // 2
        if values[middle] == target:
            return middle
        if values[middle] < target:
            left = middle + 1
        else:
            right = middle - 1
    return -1

print(binary_search([2, 4, 7, 9, 12], 9))  # 3`,
    },
  },
  {
    name: "Merge overlapping intervals",
    difficulty: "Medium",
    definition:
      "Combine intervals that overlap, producing a sorted list of disjoint intervals.",
    scenario:
      "A booking system consolidates overlapping maintenance windows before displaying availability.",
    javascript: {
      approach:
        "Sort intervals by start time, then extend the last result when the next interval overlaps.",
      code: `function mergeIntervals(intervals) {
  const sorted = intervals
    .map(([start, end]) => [start, end])
    .sort((a, b) => a[0] - b[0]);
  const merged = [];

  for (const interval of sorted) {
    const last = merged[merged.length - 1];
    if (!last || interval[0] > last[1]) {
      merged.push(interval);
    } else {
      last[1] = Math.max(last[1], interval[1]);
    }
  }
  return merged;
}

console.log(mergeIntervals([[1, 3], [2, 6], [8, 10]])); // [[1, 6], [8, 10]]`,
    },
    java: {
      approach:
        "Sort a copy by interval start, then merge each interval into the last result when the ranges intersect.",
      code: `static int[][] mergeIntervals(int[][] intervals) {
    int[][] sorted = Arrays.stream(intervals)
            .map(int[]::clone)
            .sorted(Comparator.comparingInt(interval -> interval[0]))
            .toArray(int[][]::new);
    List<int[]> merged = new ArrayList<>();

    for (int[] interval : sorted) {
        if (merged.isEmpty()
                || interval[0] > merged.get(merged.size() - 1)[1]) {
            merged.add(interval);
        } else {
            int[] last = merged.get(merged.size() - 1);
            last[1] = Math.max(last[1], interval[1]);
        }
    }
    return merged.toArray(new int[0][]);
}

// mergeIntervals([[1,3], [2,6], [8,10]]) -> [[1,6], [8,10]]`,
    },
    python: {
      approach:
        "Sort by the start value and append a range only when it does not overlap the previous merged range.",
      code: `def merge_intervals(intervals):
    merged = []
    for start, end in sorted(intervals):
        if not merged or start > merged[-1][1]:
            merged.append([start, end])
        else:
            merged[-1][1] = max(merged[-1][1], end)
    return merged

print(merge_intervals([[1, 3], [2, 6], [8, 10]]))
# [[1, 6], [8, 10]]`,
    },
  },
  {
    name: "Group anagrams",
    difficulty: "Medium",
    definition:
      "Group words that contain the same characters with the same frequencies, regardless of character order.",
    scenario:
      "A word-game service groups submitted words into sets that can be formed from the same letter tiles.",
    javascript: {
      approach:
        "Use a canonical sorted-character key for each word and collect words that share a key.",
      code: `function groupAnagrams(words) {
  const groups = new Map();
  for (const word of words) {
    const key = [...word].sort().join("");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));`,
    },
    java: {
      approach:
        "Sort each word's characters to form a stable key, then append the original word to that key's group.",
      code: `static List<List<String>> groupAnagrams(String[] words) {
    Map<String, List<String>> groups = new LinkedHashMap<>();
    for (String word : words) {
        char[] characters = word.toCharArray();
        Arrays.sort(characters);
        String key = new String(characters);
        groups.computeIfAbsent(key, ignored -> new ArrayList<>())
                .add(word);
    }
    return new ArrayList<>(groups.values());
}

// groupAnagrams(new String[]{"eat", "tea", "tan", "ate"})`,
    },
    python: {
      approach:
        "Use the sorted letters as a tuple key in a dictionary, preserving each word in its matching group.",
      code: `from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for word in words:
        key = tuple(sorted(word))
        groups[key].append(word)
    return list(groups.values())

print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))`,
    },
  },
  {
    name: "Word frequency in text",
    difficulty: "Easy",
    definition:
      "Tokenize text and count how often each normalized word occurs.",
    scenario:
      "A support dashboard ranks common words in customer feedback after ignoring capitalization and punctuation.",
    javascript: {
      approach:
        "Normalize text, extract word tokens, and accumulate counts in a Map.",
      code: `function wordFrequencies(value) {
  const words = value.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  const counts = new Map();
  for (const word of words) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return Object.fromEntries(counts);
}

console.log(wordFrequencies("Java is great; Java is fast!"));`,
    },
    java: {
      approach:
        "Normalize case, extract alphanumeric tokens, and use a map to count each word.",
      code: `static Map<String, Integer> wordFrequencies(String value) {
    Map<String, Integer> counts = new LinkedHashMap<>();
    Matcher matcher = Pattern.compile("[\\\\p{L}\\\\p{N}]+")
            .matcher(value.toLowerCase(Locale.ROOT));
    while (matcher.find()) {
        counts.merge(matcher.group(), 1, Integer::sum);
    }
    return counts;
}

// wordFrequencies("Java is great; Java is fast!")`,
    },
    python: {
      approach:
        "Use a regular expression to extract normalized word tokens and Counter to aggregate their frequencies.",
      code: `import re
from collections import Counter

def word_frequencies(value):
    words = re.findall(r"[a-z0-9]+", value.lower())
    return dict(Counter(words))

print(word_frequencies("Java is great; Java is fast!"))`,
    },
  },
];

export default polyglotInterviewPractice;
