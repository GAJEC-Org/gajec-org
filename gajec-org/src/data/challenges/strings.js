import { c, define } from "./helpers";

export default {
  id: "strings",
  theme: "Strings",
  blurb: "Scan, slice and rebuild text: the everyday skills behind every parser.",
  problems: [
    define({
      id: "str-1",
      title: "Valid Palindrome",
      difficulty: "Easy",
      topics: ["Strings", "Two Pointers"],
      description:
        "A phrase is a palindrome if, after ignoring case and removing every character that is not a letter or a digit, it reads the same forwards and backwards. Decide whether the given phrase is a palindrome.",
      input: "One line containing the phrase (it may include spaces and punctuation).",
      output: "Print true if the phrase is a palindrome, otherwise print false.",
      constraints: ["0 ≤ length ≤ 200,000", "Aim for O(n) time and O(1) extra space"],
      examples: [
        { input: "A man, a plan, a canal: Panama", output: "true", note: "Cleaned up it becomes \"amanaplanacanalpanama\"." },
        { input: "race a car", output: "false" },
      ],
      hints: [
        "Put one pointer at the start and one at the end, and move them towards each other.",
        "Skip any character that is not a letter or digit before comparing, and compare in lower case.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static boolean solve(String s) {
`,
          stub: c`
        // TODO: walk two pointers inward, skipping non-alphanumeric characters
        return false;
`,
          body: c`
        int i = 0, j = s.length() - 1;
        while (i < j) {
            while (i < j && !Character.isLetterOrDigit(s.charAt(i))) i++;
            while (i < j && !Character.isLetterOrDigit(s.charAt(j))) j--;
            if (Character.toLowerCase(s.charAt(i)) != Character.toLowerCase(s.charAt(j))) return false;
            i++;
            j--;
        }
        return true;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(solve(s) ? "true" : "false");
    }
}
`,
        },
        python: {
          head: c`
def solve(s):
`,
          stub: c`
    # TODO: walk two pointers inward, skipping non-alphanumeric characters
    return False
`,
          body: c`
    i, j = 0, len(s) - 1
    while i < j:
        while i < j and not s[i].isalnum():
            i += 1
        while i < j and not s[j].isalnum():
            j -= 1
        if s[i].lower() != s[j].lower():
            return False
        i += 1
        j -= 1
    return True
`,
          tail: c`


if __name__ == "__main__":
    try:
        s = input()
    except EOFError:
        s = ""
    print("true" if solve(s) else "false")
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

bool solve(const string& s) {
`,
          stub: c`
    // TODO: walk two pointers inward, skipping non-alphanumeric characters
    return false;
`,
          body: c`
    int i = 0, j = (int)s.size() - 1;
    while (i < j) {
        while (i < j && !isalnum((unsigned char)s[i])) i++;
        while (i < j && !isalnum((unsigned char)s[j])) j--;
        if (tolower((unsigned char)s[i]) != tolower((unsigned char)s[j])) return false;
        i++;
        j--;
    }
    return true;
`,
          tail: c`
}

int main() {
    string s;
    getline(cin, s);
    cout << (solve(s) ? "true" : "false") << endl;
    return 0;
}
`,
        },
      },
    }),

    define({
      id: "str-2",
      title: "Reverse the Words",
      difficulty: "Easy",
      topics: ["Strings", "Parsing"],
      description:
        "Given a sentence, return its words in reverse order. Words are separated by one or more spaces, and the sentence may have extra spaces at the start or the end. The result must use exactly one space between words and no leading or trailing spaces.",
      input: "One line containing the sentence.",
      output: "Print the words in reverse order, separated by a single space.",
      constraints: ["0 ≤ length ≤ 10,000", "Words contain no spaces"],
      examples: [
        { input: "the sky is blue", output: "blue is sky the" },
        { input: "   hello    world  ", output: "world hello", note: "Extra spaces are dropped." },
      ],
      hints: [
        "Split the sentence on whitespace, ignoring empty pieces.",
        "Walk the list of words from the last one to the first and join them with a single space.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static String solve(String s) {
`,
          stub: c`
        // TODO: split into words, then rebuild the sentence from the last word to the first
        return s;
`,
          body: c`
        String[] words = s.trim().split("\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {
            if (words[i].isEmpty()) continue;
            if (sb.length() > 0) sb.append(' ');
            sb.append(words[i]);
        }
        return sb.toString();
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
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
    # TODO: split into words, then rebuild the sentence from the last word to the first
    return s
`,
          body: c`
    words = s.split()
    return " ".join(reversed(words))
`,
          tail: c`


if __name__ == "__main__":
    try:
        s = input()
    except EOFError:
        s = ""
    print(solve(s))
`,
        },
        cpp: {
          head: c`
#include <bits/stdc++.h>
using namespace std;

string solve(const string& s) {
`,
          stub: c`
    // TODO: split into words, then rebuild the sentence from the last word to the first
    return s;
`,
          body: c`
    istringstream in(s);
    vector<string> words;
    string w;
    while (in >> w) words.push_back(w);

    string out;
    for (int i = (int)words.size() - 1; i >= 0; i--) {
        if (!out.empty()) out += ' ';
        out += words[i];
    }
    return out;
`,
          tail: c`
}

int main() {
    string s;
    getline(cin, s);
    cout << solve(s) << endl;
    return 0;
}
`,
        },
      },
    }),

    define({
      id: "str-3",
      title: "Longest Substring Without Repeats",
      difficulty: "Medium",
      topics: ["Strings", "Sliding Window", "Hashing"],
      description:
        "Find the length of the longest substring (a contiguous part of the string) in which no character appears more than once.",
      input: "One line containing the string.",
      output: "Print a single integer: the length of the longest substring without repeating characters.",
      constraints: ["0 ≤ length ≤ 100,000", "Aim for O(n) time"],
      examples: [
        { input: "abcabcbb", output: "3", note: "The answer is \"abc\"." },
        { input: "bbbbb", output: "1" },
        { input: "pwwkew", output: "3", note: "The answer is \"wke\"." },
      ],
      hints: [
        "Keep a window [start, i] that never contains duplicates.",
        "Remember the last index where each character appeared. When you meet a character already inside the window, move start just past its previous position.",
      ],
      code: {
        java: {
          head: c`
import java.util.*;

public class Main {
    static int solve(String s) {
`,
          stub: c`
        // TODO: slide a window and remember where each character was last seen
        return 0;
`,
          body: c`
        Map<Character, Integer> last = new HashMap<>();
        int best = 0, start = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (last.containsKey(ch) && last.get(ch) >= start) {
                start = last.get(ch) + 1;
            }
            last.put(ch, i);
            best = Math.max(best, i - start + 1);
        }
        return best;
`,
          tail: c`
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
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
    # TODO: slide a window and remember where each character was last seen
    return 0
`,
          body: c`
    last = {}
    best = start = 0
    for i, ch in enumerate(s):
        if ch in last and last[ch] >= start:
            start = last[ch] + 1
        last[ch] = i
        best = max(best, i - start + 1)
    return best
`,
          tail: c`


if __name__ == "__main__":
    try:
        s = input()
    except EOFError:
        s = ""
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
    // TODO: slide a window and remember where each character was last seen
    return 0;
`,
          body: c`
    vector<int> last(256, -1);
    int best = 0, start = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        unsigned char ch = s[i];
        if (last[ch] >= start) start = last[ch] + 1;
        last[ch] = i;
        best = max(best, i - start + 1);
    }
    return best;
`,
          tail: c`
}

int main() {
    string s;
    getline(cin, s);
    cout << solve(s) << endl;
    return 0;
}
`,
        },
      },
    }),
  ],
};
