import { c, define } from "./helpers";

export default {
  id: "hashing",
  theme: "Hashing & Counting",
  blurb: "Trade a little memory for a lot of speed with maps, sets and counters.",
  problems: [
    define({
      id: "hsh-1",
      title: "First Unique Character",
      difficulty: "Easy",
      topics: ["Strings", "Counting"],
      description:
        "Given a string of lowercase letters, find the first character that appears exactly once and print its index. If every character repeats, print -1.",
      input: "One line containing the string.",
      output: "Print the 0-based index of the first non-repeating character, or -1.",
      constraints: ["1 ≤ length ≤ 100,000", "The string only contains lowercase letters a–z"],
      examples: [
        { input: "leetcode", output: "0", note: "'l' appears only once." },
        { input: "loveleetcode", output: "2", note: "'l' and 'o' repeat, so 'v' at index 2 is the first unique one." },
        { input: "aabb", output: "-1" },
      ],
      hints: [
        "Make one pass to count how many times each letter appears.",
        "Make a second pass from the left and stop at the first letter whose count is 1.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int solve(String s) {
`,
          stub: c`
        // TODO: count every letter first, then find the first one with a count of 1
        return -1;
`,
          body: c`
        int[] count = new int[26];
        for (char ch : s.toCharArray()) count[ch - 'a']++;
        for (int i = 0; i < s.length(); i++) {
            if (count[s.charAt(i) - 'a'] == 1) return i;
        }
        return -1;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine().trim() : "";
        System.out.println(solve(s));
    }
}
`,
        },
        python: {
          head: c`
def solve(s):
`,
          stub: c`
    # TODO: count every letter first, then find the first one with a count of 1
    return -1
`,
          body: c`
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
    for i, ch in enumerate(s):
        if count[ch] == 1:
            return i
    return -1
`,
          tail: c`


if __name__ == "__main__":
    s = input().strip()
    print(solve(s))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

int solve(const string& s) {
`,
          stub: c`
    // TODO: count every letter first, then find the first one with a count of 1
    return -1;
`,
          body: c`
    int count[26] = {0};
    for (char ch : s) count[ch - 'a']++;
    for (int i = 0; i < (int)s.size(); i++) {
        if (count[s[i] - 'a'] == 1) return i;
    }
    return -1;
`,
          tail: c`
}

int main() {
    string s;
    getline(cin, s);
    while (!s.empty() && isspace((unsigned char)s.back())) s.pop_back();
    cout << solve(s) << endl;
    return 0;
}
`,
        },
      },
    }),

    define({
      id: "hsh-2",
      title: "Most Frequent Element",
      difficulty: "Easy",
      topics: ["Arrays", "Hash Map"],
      description:
        "Find the value that appears the most times in a list of integers. If several values are tied for the highest count, print the smallest one.",
      input: "The first line has n. The second line has n space-separated integers.",
      output: "Print the most frequent value (the smallest one if there is a tie).",
      constraints: ["1 ≤ n ≤ 100,000", "-1,000,000,000 ≤ a[i] ≤ 1,000,000,000"],
      examples: [
        { input: "7\n1 3 2 3 2 1 3", output: "3", note: "3 appears three times." },
        { input: "6\n4 4 5 5 1 2", output: "4", note: "4 and 5 both appear twice, and 4 is smaller." },
      ],
      hints: [
        "Use a map from value → how many times you have seen it.",
        "When comparing, prefer a higher count, and on equal counts prefer the smaller value.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int solve(int[] a) {
`,
          stub: c`
        // TODO: count each value, then pick the highest count (smallest value on ties)
        return 0;
`,
          body: c`
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : a) freq.merge(x, 1, Integer::sum);

        int bestValue = 0, bestCount = 0;
        for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
            int value = e.getKey(), count = e.getValue();
            if (count > bestCount || (count == bestCount && value < bestValue)) {
                bestValue = value;
                bestCount = count;
            }
        }
        return bestValue;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(solve(a));
    }
}
`,
        },
        python: {
          head: c`
def solve(a):
`,
          stub: c`
    # TODO: count each value, then pick the highest count (smallest value on ties)
    return 0
`,
          body: c`
    freq = {}
    for x in a:
        freq[x] = freq.get(x, 0) + 1

    best_value, best_count = 0, 0
    for value, count in freq.items():
        if count > best_count or (count == best_count and value < best_value):
            best_value, best_count = value, count
    return best_value
`,
          tail: c`


if __name__ == "__main__":
    n = int(input())
    a = list(map(int, input().split()))
    print(solve(a))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

int solve(const vector<int>& a) {
`,
          stub: c`
    // TODO: count each value, then pick the highest count (smallest value on ties)
    return 0;
`,
          body: c`
    map<int, int> freq;  // a std::map keeps its keys sorted, smallest first
    for (int x : a) freq[x]++;

    int bestValue = 0, bestCount = 0;
    for (const auto& kv : freq) {
        int value = kv.first, count = kv.second;
        if (count > bestCount) {
            bestValue = value;
            bestCount = count;
        }
    }
    return bestValue;
`,
          tail: c`
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << solve(a) << endl;
    return 0;
}
`,
        },
      },
    }),

    define({
      id: "hsh-3",
      title: "Longest Consecutive Run",
      difficulty: "Medium",
      topics: ["Arrays", "Hash Set"],
      description:
        "Given an unsorted list of integers, find the length of the longest run of consecutive values (such as 1, 2, 3, 4). The numbers do not have to be next to each other in the list, and duplicates only count once. Sorting works in O(n log n), but try to do it in O(n).",
      input: "The first line has n. The second line has n space-separated integers.",
      output: "Print the length of the longest run of consecutive integers.",
      constraints: ["1 ≤ n ≤ 100,000", "-1,000,000,000 ≤ a[i] ≤ 1,000,000,000"],
      examples: [
        { input: "6\n100 4 200 1 3 2", output: "4", note: "The run is 1, 2, 3, 4." },
        { input: "10\n0 3 7 2 5 8 4 6 0 1", output: "9", note: "Every value from 0 to 8 is present." },
      ],
      hints: [
        "Put every number in a hash set so that lookups are O(1).",
        "Only start counting from a number x when x - 1 is not in the set. That makes x the beginning of a run.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int solve(int[] a) {
`,
          stub: c`
        // TODO: use a set and only start counting at the beginning of a run
        return 0;
`,
          body: c`
        Set<Integer> set = new HashSet<>();
        for (int x : a) set.add(x);

        int best = 0;
        for (int x : set) {
            if (set.contains(x - 1)) continue; // x is not the start of a run
            int length = 1;
            while (set.contains(x + length)) length++;
            best = Math.max(best, length);
        }
        return best;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(solve(a));
    }
}
`,
        },
        python: {
          head: c`
def solve(a):
`,
          stub: c`
    # TODO: use a set and only start counting at the beginning of a run
    return 0
`,
          body: c`
    values = set(a)
    best = 0
    for x in values:
        if x - 1 in values:
            continue  # x is not the start of a run
        length = 1
        while x + length in values:
            length += 1
        best = max(best, length)
    return best
`,
          tail: c`


if __name__ == "__main__":
    n = int(input())
    a = list(map(int, input().split()))
    print(solve(a))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

int solve(const vector<int>& a) {
`,
          stub: c`
    // TODO: use a set and only start counting at the beginning of a run
    return 0;
`,
          body: c`
    unordered_set<int> values(a.begin(), a.end());
    int best = 0;
    for (int x : values) {
        if (values.count(x - 1)) continue;  // x is not the start of a run
        int length = 1;
        while (values.count(x + length)) length++;
        best = max(best, length);
    }
    return best;
`,
          tail: c`
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << solve(a) << endl;
    return 0;
}
`,
        },
      },
    }),
  ],
};
