/**
 * Mock LLM Service that returns realistic, formatted code, explanations,
 * optimizations, and debugging for a smooth user experience in sandbox mode.
 */

// Common code templates for generator
const templates = {
  prime: {
    python: `def is_prime(n):
    """
    Check if a number is prime.
    """
    if n <= 1:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

# Example Usage
print(is_prime(11))  # True
print(is_prime(4))   # False`,
    javascript: `function isPrime(n) {
    // Check if a number is prime.
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Example Usage
console.log(isPrime(11)); // true
console.log(isPrime(4));  // false`,
    java: `public class PrimeCheck {
    public static boolean isPrime(int n) {
        // Check if a number is prime.
        if (n <= 1) return false;
        for (int i = 2; i <= Math.sqrt(n); i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isPrime(11)); // true
        System.out.println(isPrime(4));  // false
    }
}`,
    cpp: `#include <iostream>
#include <cmath>

bool isPrime(int n) {
    // Check if a number is prime.
    if (n <= 1) return false;
    for (int i = 2; i <= std::sqrt(n); ++i) {
        if (n % i == 0) return false;
    }
    return true;
}

int main() {
    std::cout << std::boolalpha;
    std::cout << isPrime(11) << std::endl; // true
    std::cout << isPrime(4) << std::endl;  // false
    return 0;
}`,
    php: `<?php
function isPrime($n) {
    // Check if a number is prime.
    if ($n <= 1) return false;
    for ($i = 2; $i <= sqrt($n); $i++) {
        if ($n % $i == 0) return false;
    }
    return true;
}

// Example Usage
var_dump(isPrime(11)); // true
var_dump(isPrime(4));  // false
?>`
  },
  factorial: {
    python: `def factorial(n):
    # Calculate the factorial of a number using recursion
    if n == 0 or n == 1:
        return 1
    return n * factorial(n - 1)

# Example Usage
print(factorial(5))  # 120`,
    javascript: `function factorial(n) {
    // Calculate the factorial of a number using recursion
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

// Example Usage
console.log(factorial(5)); // 120`,
    java: `public class Factorial {
    public static int factorial(int n) {
        // Calculate the factorial of a number using recursion
        if (n == 0 || n == 1) return 1;
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(factorial(5)); // 120
    }
}`,
    cpp: `#include <iostream>

int factorial(int n) {
    // Calculate the factorial of a number using recursion
    if (n == 0 || n == 1) return 1;
    return n * factorial(n - 1);
}

int main() {
    std::cout << factorial(5) << std::endl; // 120
    return 0;
}`,
    php: `<?php
function factorial($n) {
    // Calculate the factorial of a number using recursion
    if ($n == 0 || $n == 1) return 1;
    return $n * factorial($n - 1);
}

// Example Usage
echo factorial(5); // 120
?>`
  },
  fibonacci: {
    python: `def fibonacci(n):
    # Generate the first n Fibonacci numbers
    sequence = [0, 1]
    while len(sequence) < n:
      sequence.append(sequence[-1] + sequence[-2])
    return sequence[:n]

# Example Usage
print(fibonacci(7))  # [0, 1, 1, 2, 3, 5, 8]`,
    javascript: `function fibonacci(n) {
    // Generate the first n Fibonacci numbers
    const sequence = [0, 1];
    while (sequence.length < n) {
        sequence.push(sequence[sequence.length - 1] + sequence[sequence.length - 2]);
    }
    return sequence.slice(0, n);
}

// Example Usage
console.log(fibonacci(7)); // [0, 1, 1, 2, 3, 5, 8]`,
    java: `import java.util.ArrayList;
import java.util.List;

public class Fibonacci {
    public static List<Integer> fibonacci(int n) {
        List<Integer> seq = new ArrayList<>();
        if (n <= 0) return seq;
        seq.add(0);
        if (n == 1) return seq;
        seq.add(1);
        
        while (seq.size() < n) {
            seq.add(seq.get(seq.size() - 1) + seq.get(seq.size() - 2));
        }
        return seq;
    }

    public static void main(String[] args) {
        System.out.println(fibonacci(7)); // [0, 1, 1, 2, 3, 5, 8]
    }
}`,
    cpp: `#include <iostream>
#include <vector>

std::vector<int> fibonacci(int n) {
    std::vector<int> seq = {0, 1};
    if (n <= 0) return {};
    if (n == 1) return {0};
    
    while (seq.size() < n) {
        seq.push_back(seq[seq.size() - 1] + seq[seq.size() - 2]);
    }
    return seq;
}

int main() {
    auto res = fibonacci(7);
    for (int num : res) {
        std::cout << num << " ";
    }
    std::cout << std::endl; // 0 1 1 2 3 5 8
    return 0;
}`,
    php: `<?php
function fibonacci($n) {
    // Generate the first n Fibonacci numbers
    $sequence = [0, 1];
    while (count($sequence) < $n) {
        $sequence[] = $sequence[count($sequence) - 1] + $sequence[count($sequence) - 2];
    }
    return array_slice($sequence, 0, $n);
}

// Example Usage
print_r(fibonacci(7)); // Array([0]=>0, [1]=>1, [2]=>1, [3]=>2, [4]=>3, [5]=>5, [6]=>8)
?>`
  }
};

// Generic templates for arbitrary prompt matching
function getGenericCode(prompt, lang) {
  const normalizedPrompt = prompt.replace(/"/g, "'").replace(/\n/g, ' ');
  let l = lang.toLowerCase();
  if (l === 'c++') l = 'cpp';
  switch (l) {
    case 'python':
      return `def solve_problem():
    # TODO: Implement - "${normalizedPrompt}"
    print("Executing custom logic for: ${normalizedPrompt}")
    
    # Placeholder implementation
    result = "Success!"
    return result

# Run
print(solve_problem())`;
    case 'javascript':
      return `function solveProblem() {
    // TODO: Implement - "${normalizedPrompt}"
    console.log("Executing custom logic for: ${normalizedPrompt}");
    
    // Placeholder implementation
    const result = "Success!";
    return result;
}

// Run
console.log(solveProblem());`;
    case 'java':
      return `public class CustomSolution {
    public static String solveProblem() {
        // TODO: Implement - "${normalizedPrompt}"
        System.out.println("Executing custom logic for: ${normalizedPrompt}");
        
        // Placeholder implementation
        String result = "Success!";
        return result;
    }

    public static void main(String[] args) {
        System.out.println(solveProblem());
    }
}`;
    case 'cpp':
      return `#include <iostream>
#include <string>

std::string solveProblem() {
    // TODO: Implement - "${normalizedPrompt}"
    std::cout << "Executing custom logic for: ${normalizedPrompt}" << std::endl;
    
    // Placeholder implementation
    std::string result = "Success!";
    return result;
}

int main() {
    std::cout << solveProblem() << std::endl;
    return 0;
}`;
    case 'php':
      return `<?php
function solveProblem() {
    // TODO: Implement - "${normalizedPrompt}"
    echo "Executing custom logic for: ${normalizedPrompt}\\n";
    
    // Placeholder implementation
    $result = "Success!";
    return $result;
}

// Run
echo solveProblem();
?>`;
    default:
      return `// Custom implementation for: ${normalizedPrompt}`;
  }
}

// Parse prompt for template matching
function findMatchingTemplate(prompt) {
  const p = prompt.toLowerCase();
  if (p.includes('prime')) return 'prime';
  if (p.includes('factorial')) return 'factorial';
  if (p.includes('fibonacci')) return 'fibonacci';
  return null;
}

const mockLLMService = {
  generateCode: async (prompt, language) => {
    const key = findMatchingTemplate(prompt);
    let langKey = language.toLowerCase();
    if (langKey === 'c++') langKey = 'cpp';
    
    let code = '';
    if (key && templates[key][langKey]) {
      code = templates[key][langKey];
    } else {
      code = getGenericCode(prompt, language);
    }
    
    return {
      code,
      message: `Generated successfully using Mock LLM template for language: ${language}.`
    };
  },

  convertCode: async (sourceCode, sourceLang, targetLang) => {
    // Basic translation simulation
    let converted = '';
    const key = findMatchingTemplate(sourceCode);
    let targetKey = targetLang.toLowerCase();
    if (targetKey === 'c++') targetKey = 'cpp';

    if (key && templates[key][targetKey]) {
      converted = templates[key][targetKey];
    } else {
      // Create a fallback conversion mock
      converted = `// Converted from ${sourceLang} to ${targetLang}\n\n`;
      
      if (targetKey === 'python') {
        // convert basic JS/Java things
        let lines = sourceCode.split('\n');
        lines.forEach(line => {
          let cleaned = line
            .replace(/function\s+(\w+)\s*\((.*)\)\s*\{/, 'def $1($2):')
            .replace(/console\.log\((.*)\);?/, 'print($1)')
            .replace(/const\s+/g, '')
            .replace(/let\s+/g, '')
            .replace(/var\s+/g, '')
            .replace(/;\s*$/, '')
            .replace(/true/g, 'True')
            .replace(/false/g, 'False')
            .replace(/null/g, 'None')
            .replace(/\{/, '')
            .replace(/\}/, '');
          converted += cleaned + '\n';
        });
      } else if (targetKey === 'javascript') {
        let lines = sourceCode.split('\n');
        lines.forEach(line => {
          let cleaned = line
            .replace(/def\s+(\w+)\s*\((.*)\):/, 'function $1($2) {')
            .replace(/print\((.*)\)/, 'console.log($1);')
            .replace(/True/g, 'true')
            .replace(/False/g, 'false')
            .replace(/None/g, 'null');
          
          if (cleaned.includes('function ')) {
             converted += cleaned + '\n';
          } else {
             converted += cleaned + '; // translated line\n';
          }
        });
        converted += '\n}';
      } else {
        converted += getGenericCode(`Convert this code snippet: ${sourceCode.substring(0, 40)}...`, targetLang);
      }
    }

    return {
      code: converted,
      message: `Converted successfully from ${sourceLang} to ${targetLang} in Mock LLM Mode.`
    };
  },

  explainCode: async (code) => {
    const lines = code.split('\n');
    let explanation = `### Code Explanation (Mock LLM)

Here is a breakdown of the submitted code:

`;

    lines.forEach((line, index) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      
      let detail = '';
      if (trimmed.startsWith('def ') || trimmed.startsWith('function ') || trimmed.includes('public static') || trimmed.includes('fn ')) {
        detail = 'Declares a function/method to encapsulate the primary logic.';
      } else if (trimmed.startsWith('if') || trimmed.includes('if (')) {
        detail = 'Performs a conditional check (flow control).';
      } else if (trimmed.startsWith('for') || trimmed.startsWith('while')) {
        detail = 'Begins a loop structure to repeat steps recursively or incrementally.';
      } else if (trimmed.startsWith('return ')) {
        detail = 'Exits the execution block and returns the evaluated result to the caller.';
      } else if (trimmed.startsWith('print(') || trimmed.includes('console.log') || trimmed.includes('System.out')) {
        detail = 'Outputs the values or verification examples directly to the console.';
      } else if (trimmed.startsWith('#') || trimmed.startsWith('//') || trimmed.startsWith('/*')) {
        detail = 'Developer comment explaining background logic or parameters.';
      } else {
        detail = 'Executes core arithmetic calculation, variable assignment, or expression evaluation.';
      }

      explanation += `* **Line ${index + 1}:** \`${trimmed.length > 50 ? trimmed.substring(0, 50) + '...' : trimmed}\`
  * *Explanation:* ${detail}\n`;
    });

    explanation += `\n**Key Algorithms used:** Direct procedural implementation, conditional recursion, and linear looping constraints.`;
    return explanation;
  },

  optimizeCode: async (code) => {
    let optimizedCode = code;
    let suggestions = `### Code Optimization Recommendations (Mock LLM)

1. **Space Complexity:** Optimize space allocation by avoiding heavy copy allocations. Where possible, modify variables in-place.
2. **Time Complexity:** Cache repetitive recursive nodes using memoization techniques (O(N) vs O(2^N)).
3. **Safety & Robustness:** Add sanitization checks at the start of functions to handle boundary conditions (e.g., negative values, null parameters, or division by zero).
4. **Style Standards:** Adhere to language-specific standard formatting rules (e.g., PEP-8 for Python, camelCase conventions for JavaScript).
`;

    // Simulate simple performance tweaks
    if (code.includes('factorial') || code.includes('fibonacci')) {
      suggestions += `\n*Note: This specific function is recursive. Adding a simple lookup table (memoization) will reduce the time complexity from exponential to linear.*`;
      
      if (code.includes('def factorial')) {
        optimizedCode = `def factorial(n, memo={}):
    # Optimized factorial with caching (Memoization)
    if n in memo:
        return memo[n]
    if n == 0 or n == 1:
        return 1
    memo[n] = n * factorial(n - 1, memo)
    return memo[n]

# Fast execution
print(factorial(5)) # 120`;
      }
    }

    return {
      suggestions,
      code: optimizedCode
    };
  },

  debugCode: async (code) => {
    let issueList = [];
    let correctedCode = code;

    // Search for common bugs in pasted text
    const lowerCode = code.toLowerCase();
    
    if (code.includes('print ') && !code.includes('print(')) {
      issueList.push({
        type: 'Syntax Error',
        line: 'Print statement',
        description: 'Missing parentheses in Python 3.x print statement.',
        fix: 'Wrap target strings or variables inside print(...).'
      });
      correctedCode = correctedCode.replace(/print\s+(.*)/g, 'print($1)');
    }
    
    if (code.includes('==') && (lowerCode.includes('null') || lowerCode.includes('undefined')) && code.includes('===')) {
      // no-op
    } else if (code.includes('==') && !code.includes('===') && (lowerCode.includes('javascript') || lowerCode.includes('js'))) {
      issueList.push({
        type: 'Best Practice',
        line: 'Comparison operator',
        description: 'Using loose equality "==" instead of strict equality "===".',
        fix: 'Change "==" to "===" to prevent implicit type coercions.'
      });
      correctedCode = correctedCode.replace(/==/g, '===');
    }

    if (code.includes('for i in') && !code.includes(':')) {
      issueList.push({
        type: 'Syntax Error',
        line: 'Loop block declaration',
        description: 'Missing colon ":" at the end of the Python loop statement.',
        fix: 'Append a colon at the end of the "for" statement line.'
      });
      correctedCode = correctedCode.replace(/for\s+(.*)\s+in\s+(.*)/g, 'for $1 in $2:');
    }

    // Default bug if none found
    if (issueList.length === 0) {
      issueList.push({
        type: 'Logical Warning',
        line: 'Function boundaries',
        description: 'Code contains no input bounds validation. May lead to stack overflow on negative values or empty inputs.',
        fix: 'Add a check: if input is invalid, throw an error or return an default value.'
      });
      
      // Inject standard guard clause
      if (code.includes('function ') && code.includes('(')) {
        correctedCode = code.replace(/\{/, '{\n    if (arguments[0] === undefined || arguments[0] === null) return;');
      } else if (code.includes('def ') && code.includes(':')) {
        correctedCode = code.replace(/:\n/, ':\n    if not arguments_placeholder: return None\n');
      }
    }

    return {
      issues: issueList,
      correctedCode
    };
  }
};

module.exports = mockLLMService;
