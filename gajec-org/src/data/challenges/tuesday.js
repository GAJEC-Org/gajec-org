import { c, define } from "./helpers";

export default {
  day: "Tuesday",
  theme: "Arrays",
  blurb: "Loops, indices and a little hashing: the bread and butter of arrays.",
  problems: [
    define({
      id: "tue-1",
      title: "Second Largest Number",
      difficulty: "Easy",
      topics: ["Arrays", "Loops"],
      description:
        "Given a list of integers, find the second largest distinct value. If every number is the same (so there is no second largest), print -1.",
      input: "The first line has n. The second line has n space-separated integers.",
      output: "Print the second largest distinct value, or -1 if it does not exist.",
      constraints: ["1 ≤ n ≤ 100,000", "0 ≤ a[i] ≤ 1,000,000,000", "Solve it in a single pass without sorting"],
      examples: [
        { input: "5\n3 1 4 4 2", output: "3", note: "The largest is 4, the second largest distinct value is 3." },
        { input: "3\n7 7 7", output: "-1" },
      ],
      hints: [
        "Track two variables: the largest value seen so far and the best value that is strictly smaller than it.",
        "When a new number beats the largest, the old largest becomes the second largest.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int solve(int[] a) {
`,
          stub: c`
        // TODO: keep track of the largest and second largest distinct values
        return -1;
`,
          body: c`
        int first = -1, second = -1;
        for (int x : a) {
            if (x > first) {
                second = first;
                first = x;
            } else if (x < first && x > second) {
                second = x;
            }
        }
        return second;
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
    # TODO: keep track of the largest and second largest distinct values
    return -1
`,
          body: c`
    first = second = -1
    for x in a:
        if x > first:
            second = first
            first = x
        elif first > x > second:
            second = x
    return second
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
    // TODO: keep track of the largest and second largest distinct values
    return -1;
`,
          body: c`
    int first = -1, second = -1;
    for (int x : a) {
        if (x > first) {
            second = first;
            first = x;
        } else if (x < first && x > second) {
            second = x;
        }
    }
    return second;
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
      id: "tue-2",
      title: "Two Sum",
      difficulty: "Medium",
      topics: ["Arrays", "Hash Map"],
      description:
        "Given a list of integers and a target value, find the two different positions whose numbers add up to the target. Exactly one such pair exists, and you may not use the same position twice.",
      input: "The first line has n. The second line has n space-separated integers. The third line has the target.",
      output: "Print the two 0-based indices i and j (with i < j) separated by a space.",
      constraints: ["2 ≤ n ≤ 100,000", "-1,000,000,000 ≤ a[i], target ≤ 1,000,000,000", "Aim for O(n) time"],
      examples: [
        { input: "4\n2 7 11 15\n9", output: "0 1", note: "2 + 7 = 9." },
        { input: "3\n3 2 4\n6", output: "1 2", note: "3 + 3 would reuse index 0, so the pair is 2 + 4." },
      ],
      hints: [
        "A double loop works but is O(n²). Can you remember the numbers you have already seen?",
        "For each number x, look up target - x in a hash map of value → index.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int[] solve(int[] a, int target) {
`,
          stub: c`
        // TODO: remember each value's index while scanning, and look up target - a[i]
        return new int[] {-1, -1};
`,
          body: c`
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < a.length; i++) {
            Integer j = seen.get(target - a[i]);
            if (j != null) return new int[] {j, i};
            seen.put(a[i], i);
        }
        return new int[] {-1, -1};
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int target = sc.nextInt();
        int[] r = solve(a, target);
        System.out.println(r[0] + " " + r[1]);
    }
}
`,
        },
        python: {
          head: c`
def solve(a, target):
`,
          stub: c`
    # TODO: remember each value's index while scanning, and look up target - a[i]
    return (-1, -1)
`,
          body: c`
    seen = {}
    for i, x in enumerate(a):
        if target - x in seen:
            return (seen[target - x], i)
        seen[x] = i
    return (-1, -1)
`,
          tail: c`


if __name__ == "__main__":
    n = int(input())
    a = list(map(int, input().split()))
    target = int(input())
    print(*solve(a, target))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

pair<int, int> solve(const vector<int>& a, int target) {
`,
          stub: c`
    // TODO: remember each value's index while scanning, and look up target - a[i]
    return {-1, -1};
`,
          body: c`
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)a.size(); i++) {
        auto it = seen.find(target - a[i]);
        if (it != seen.end()) return {it->second, i};
        seen[a[i]] = i;
    }
    return {-1, -1};
`,
          tail: c`
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    int target;
    cin >> target;
    auto r = solve(a, target);
    cout << r.first << " " << r.second << endl;
    return 0;
}
`,
        },
      },
    }),

    define({
      id: "tue-3",
      title: "Rotate the Array",
      difficulty: "Medium",
      topics: ["Arrays", "Modular Arithmetic"],
      description:
        "Rotate an array to the right by k steps. Each step moves every element one position to the right, and the last element wraps around to the front. k can be larger than the length of the array.",
      input: "The first line has n and k. The second line has n space-separated integers.",
      output: "Print the rotated array on one line, separated by spaces.",
      constraints: ["1 ≤ n ≤ 100,000", "0 ≤ k ≤ 1,000,000,000", "Do not simulate k single steps"],
      examples: [
        { input: "7 3\n1 2 3 4 5 6 7", output: "5 6 7 1 2 3 4" },
        { input: "3 5\n1 2 3", output: "2 3 1", note: "Rotating by 5 is the same as rotating by 5 % 3 = 2." },
      ],
      hints: [
        "Rotating by n steps brings you back to the start, so only k % n matters.",
        "The element at index i ends up at index (i + k) % n.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int[] solve(int[] a, int k) {
`,
          stub: c`
        // TODO: place each element at its new index, (i + k) % n
        return a;
`,
          body: c`
        int n = a.length;
        int[] result = new int[n];
        for (int i = 0; i < n; i++) {
            result[(i + k) % n] = a[i];
        }
        return result;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int[] r = solve(a, k);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < r.length; i++) {
            if (i > 0) sb.append(' ');
            sb.append(r[i]);
        }
        System.out.println(sb);
    }
}
`,
        },
        python: {
          head: c`
def solve(a, k):
`,
          stub: c`
    # TODO: place each element at its new index, (i + k) % n
    return a
`,
          body: c`
    n = len(a)
    result = [0] * n
    for i in range(n):
        result[(i + k) % n] = a[i]
    return result
`,
          tail: c`


if __name__ == "__main__":
    n, k = map(int, input().split())
    a = list(map(int, input().split()))
    print(*solve(a, k))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

vector<int> solve(const vector<int>& a, int k) {
`,
          stub: c`
    // TODO: place each element at its new index, (i + k) % n
    return a;
`,
          body: c`
    int n = a.size();
    vector<int> result(n);
    for (int i = 0; i < n; i++) {
        result[(i + k) % n] = a[i];
    }
    return result;
`,
          tail: c`
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<int> r = solve(a, k);
    for (int i = 0; i < (int)r.size(); i++) {
        if (i > 0) cout << ' ';
        cout << r[i];
    }
    cout << endl;
    return 0;
}
`,
        },
      },
    }),
  ],
};
