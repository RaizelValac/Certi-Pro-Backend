/**
 * QUESTIONS SEED DATA
 * 
 * Each skill has 20 questions
 * Questions are linked to skills by skill NAME (matched during seeding)
 */

const questionsBySkill = {
  
  // ==================== PYTHON PROGRAMMING (20 Questions) ====================
  'Python Programming': [
    {
      questionText: 'What is the output of print(2 ** 3)?',
      options: [
        { optionId:  'A', optionText:  '6' },
        { optionId: 'B', optionText: '8' },
        { optionId: 'C', optionText: '9' },
        { optionId: 'D', optionText: '5' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: '** is the exponentiation operator.  2 ** 3 = 8'
    },
    {
      questionText: 'Which keyword is used to define a function in Python?',
      options: [
        { optionId: 'A', optionText: 'function' },
        { optionId: 'B', optionText: 'def' },
        { optionId: 'C', optionText: 'fun' },
        { optionId: 'D', optionText: 'define' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'Functions are defined using the "def" keyword in Python.'
    },
    {
      questionText: 'What is the correct file extension for Python files?',
      options: [
        { optionId: 'A', optionText: '. python' },
        { optionId: 'B', optionText: '.pt' },
        { optionId: 'C', optionText: '.py' },
        { optionId: 'D', optionText: '.pyt' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: 'Python files use the .py extension.'
    },
    {
      questionText:  'How do you create a variable with the numeric value 5?',
      options: [
        { optionId: 'A', optionText: 'x = 5' },
        { optionId: 'B', optionText: 'int x = 5' },
        { optionId: 'C', optionText: 'x := 5' },
        { optionId: 'D', optionText: 'var x = 5' }
      ],
      correctAnswer: 'A',
      difficulty: 'easy',
      explanation: 'Python uses dynamic typing, so x = 5 is sufficient.'
    },
    {
      questionText: 'What is the output of print(type([]))?',
      options: [
        { optionId: 'A', optionText: '<class \'tuple\'>' },
        { optionId: 'B', optionText: '<class \'list\'>' },
        { optionId: 'C', optionText: '<class \'dict\'>' },
        { optionId: 'D', optionText: '<class \'set\'>' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: '[] creates an empty list in Python.'
    },
    {
      questionText: 'Which method adds an element at the end of a list?',
      options: [
        { optionId: 'A', optionText: 'add()' },
        { optionId: 'B', optionText: 'insert()' },
        { optionId: 'C', optionText: 'append()' },
        { optionId: 'D', optionText: 'push()' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: 'append() adds an element to the end of a list.'
    },
    {
      questionText: 'What is the output of print("Hello"[1])?',
      options: [
        { optionId: 'A', optionText: 'H' },
        { optionId: 'B', optionText: 'e' },
        { optionId: 'C', optionText: 'l' },
        { optionId: 'D', optionText: 'Error' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'String indexing starts at 0, so index 1 is "e".'
    },
    {
      questionText: 'Which keyword is used for loops in Python?',
      options:  [
        { optionId:  'A', optionText:  'for' },
        { optionId: 'B', optionText: 'loop' },
        { optionId: 'C', optionText: 'foreach' },
        { optionId: 'D', optionText: 'iterate' }
      ],
      correctAnswer: 'A',
      difficulty: 'easy',
      explanation: 'Python uses "for" and "while" for loops.'
    },
    {
      questionText: 'What does the len() function do? ',
      options: [
        { optionId: 'A', optionText: 'Returns the length of an object' },
        { optionId: 'B', optionText: 'Returns the type of an object' },
        { optionId: 'C', optionText: 'Converts to integer' },
        { optionId: 'D', optionText: 'Creates a new list' }
      ],
      correctAnswer: 'A',
      difficulty: 'easy',
      explanation: 'len() returns the number of items in an object.'
    },
    {
      questionText: 'How do you start a comment in Python?',
      options:  [
        { optionId:  'A', optionText:  '//' },
        { optionId: 'B', optionText: '/*' },
        { optionId: 'C', optionText: '#' },
        { optionId: 'D', optionText: '--' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: 'Comments in Python start with #.'
    },
    {
      questionText:  'What is the output of print(10 // 3)?',
      options: [
        { optionId: 'A', optionText: '3. 33' },
        { optionId: 'B', optionText: '3' },
        { optionId: 'C', optionText: '4' },
        { optionId: 'D', optionText: '1' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: '// is floor division, returning the integer part.'
    },
    {
      questionText: 'Which is NOT a valid Python data type?',
      options: [
        { optionId: 'A', optionText: 'list' },
        { optionId: 'B', optionText: 'dictionary' },
        { optionId: 'C', optionText: 'array' },
        { optionId: 'D', optionText: 'tuple' }
      ],
      correctAnswer: 'C',
      difficulty: 'medium',
      explanation: 'Array is not a built-in Python type.'
    },
    {
      questionText: 'What does the "pass" statement do? ',
      options: [
        { optionId: 'A', optionText: 'Exits the loop' },
        { optionId: 'B', optionText: 'Skips current iteration' },
        { optionId: 'C', optionText: 'Does nothing (placeholder)' },
        { optionId: 'D', optionText: 'Returns None' }
      ],
      correctAnswer: 'C',
      difficulty: 'medium',
      explanation: 'pass is a null operation used as a placeholder.'
    },
    {
      questionText: 'How do you create a dictionary in Python?',
      options:  [
        { optionId:  'A', optionText:  '[]' },
        { optionId: 'B', optionText: '()' },
        { optionId: 'C', optionText: '{}' },
        { optionId: 'D', optionText: '<>' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: 'Dictionaries use curly braces {} with key: value pairs.'
    },
    {
      questionText: 'What is the output of bool("")?',
      options: [
        { optionId: 'A', optionText: 'True' },
        { optionId: 'B', optionText: 'False' },
        { optionId: 'C', optionText: 'None' },
        { optionId: 'D', optionText: 'Error' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Empty strings are considered False in Python.'
    },
    {
      questionText: 'Which method removes the last element from a list? ',
      options: [
        { optionId: 'A', optionText: 'remove()' },
        { optionId: 'B', optionText: 'pop()' },
        { optionId: 'C', optionText: 'delete()' },
        { optionId: 'D', optionText: 'discard()' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'pop() removes and returns the last element.'
    },
    {
      questionText: 'What is a lambda function? ',
      options: [
        { optionId: 'A', optionText: 'A named function' },
        { optionId: 'B', optionText: 'An anonymous function' },
        { optionId: 'C', optionText: 'A recursive function' },
        { optionId: 'D', optionText: 'A built-in function' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Lambda functions are small anonymous functions.'
    },
    {
      questionText: 'What does "self" refer to in a class method?',
      options: [
        { optionId: 'A', optionText: 'The class itself' },
        { optionId: 'B', optionText: 'The current instance' },
        { optionId: 'C', optionText: 'The parent class' },
        { optionId: 'D', optionText: 'A global variable' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'self refers to the current instance of the class.'
    },
    {
      questionText: 'Which exception is raised when dividing by zero?',
      options: [
        { optionId: 'A', optionText: 'ValueError' },
        { optionId: 'B', optionText: 'TypeError' },
        { optionId: 'C', optionText: 'ZeroDivisionError' },
        { optionId: 'D', optionText: 'MathError' }
      ],
      correctAnswer: 'C',
      difficulty: 'medium',
      explanation: 'ZeroDivisionError is raised when dividing by zero.'
    },
    {
      questionText:  'What is list comprehension? ',
      options: [
        { optionId: 'A', optionText: 'A way to copy lists' },
        { optionId: 'B', optionText: 'A concise way to create lists' },
        { optionId: 'C', optionText: 'A method to sort lists' },
        { optionId: 'D', optionText: 'A way to merge lists' }
      ],
      correctAnswer: 'B',
      difficulty: 'hard',
      explanation: 'List comprehension provides a concise way to create lists.'
    }
  ],

  // ==================== JAVASCRIPT FUNDAMENTALS (20 Questions) ====================
  'JavaScript Fundamentals':  [
    {
      questionText: 'Which company developed JavaScript?',
      options:  [
        { optionId:  'A', optionText:  'Microsoft' },
        { optionId: 'B', optionText: 'Netscape' },
        { optionId: 'C', optionText: 'Google' },
        { optionId: 'D', optionText: 'Apple' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'JavaScript was developed by Brendan Eich at Netscape.'
    },
    {
      questionText: 'What is the correct syntax to print a message in the console?',
      options: [
        { optionId: 'A', optionText: 'console.print("Hello")' },
        { optionId: 'B', optionText: 'console.log("Hello")' },
        { optionId: 'C', optionText: 'print("Hello")' },
        { optionId: 'D', optionText: 'log. console("Hello")' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'console.log() is used to print messages to the console.'
    },
    {
      questionText: 'How do you declare a variable in JavaScript? ',
      options: [
        { optionId: 'A', optionText: 'var, let, const' },
        { optionId: 'B', optionText: 'variable, let, const' },
        { optionId: 'C', optionText: 'var, def, const' },
        { optionId: 'D', optionText: 'int, let, const' }
      ],
      correctAnswer: 'A',
      difficulty: 'easy',
      explanation: 'JavaScript uses var, let, and const to declare variables.'
    },
    {
      questionText: 'What does the === operator check?',
      options: [
        { optionId: 'A', optionText: 'Value only' },
        { optionId: 'B', optionText: 'Type only' },
        { optionId: 'C', optionText: 'Value and type' },
        { optionId: 'D', optionText: 'Reference' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: '=== checks both value and type (strict equality).'
    },
    {
      questionText: 'Which is NOT a JavaScript data type?',
      options: [
        { optionId: 'A', optionText: 'undefined' },
        { optionId: 'B', optionText: 'number' },
        { optionId: 'C', optionText: 'float' },
        { optionId: 'D', optionText: 'boolean' }
      ],
      correctAnswer: 'C',
      difficulty: 'medium',
      explanation: 'JavaScript has number type which covers both integers and floats.'
    },
    {
      questionText:  'What is the output of typeof null?',
      options: [
        { optionId: 'A', optionText: 'null' },
        { optionId: 'B', optionText: 'undefined' },
        { optionId: 'C', optionText: 'object' },
        { optionId: 'D', optionText: 'number' }
      ],
      correctAnswer: 'C',
      difficulty: 'medium',
      explanation: 'typeof null returns "object" - a known JavaScript quirk.'
    },
    {
      questionText: 'How do you create a function in JavaScript?',
      options:  [
        { optionId:  'A', optionText:  'function myFunction()' },
        { optionId: 'B', optionText: 'def myFunction()' },
        { optionId: 'C', optionText: 'create myFunction()' },
        { optionId: 'D', optionText: 'func myFunction()' }
      ],
      correctAnswer: 'A',
      difficulty: 'easy',
      explanation: 'Functions are declared using the function keyword.'
    },
    {
      questionText: 'Which method adds an element to the end of an array?',
      options: [
        { optionId: 'A', optionText: 'push()' },
        { optionId: 'B', optionText: 'pop()' },
        { optionId: 'C', optionText: 'shift()' },
        { optionId: 'D', optionText: 'unshift()' }
      ],
      correctAnswer: 'A',
      difficulty: 'easy',
      explanation: 'push() adds elements to the end of an array.'
    },
    {
      questionText: 'What does JSON stand for?',
      options:  [
        { optionId:  'A', optionText:  'JavaScript Object Notation' },
        { optionId: 'B', optionText: 'Java Standard Object Notation' },
        { optionId: 'C', optionText: 'JavaScript Online Notation' },
        { optionId: 'D', optionText: 'Java Source Object Network' }
      ],
      correctAnswer: 'A',
      difficulty: 'easy',
      explanation: 'JSON stands for JavaScript Object Notation.'
    },
    {
      questionText: 'Which event occurs when the user clicks on an HTML element?',
      options: [
        { optionId: 'A', optionText: 'onmouseover' },
        { optionId: 'B', optionText: 'onchange' },
        { optionId: 'C', optionText: 'onclick' },
        { optionId: 'D', optionText: 'onmouseclick' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: 'onclick event occurs when an element is clicked.'
    },
    {
      questionText: 'What is the output of "2" + 2?',
      options: [
        { optionId: 'A', optionText: '4' },
        { optionId: 'B', optionText: '22' },
        { optionId: 'C', optionText: 'NaN' },
        { optionId: 'D', optionText: 'Error' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'JavaScript concatenates string and number as strings.'
    },
    {
      questionText: 'How do you write an arrow function?',
      options: [
        { optionId: 'A', optionText: 'function => ()' },
        { optionId: 'B', optionText: '() => {}' },
        { optionId: 'C', optionText: '-> () {}' },
        { optionId: 'D', optionText: '() -> {}' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Arrow functions use the syntax () => {}'
    },
    {
      questionText: 'Which method parses a JSON string?',
      options: [
        { optionId: 'A', optionText: 'JSON.stringify()' },
        { optionId: 'B', optionText: 'JSON.parse()' },
        { optionId: 'C', optionText: 'JSON.convert()' },
        { optionId: 'D', optionText: 'JSON.toObject()' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'JSON.parse() converts a JSON string into an object.'
    },
    {
      questionText: 'What is the purpose of the "this" keyword?',
      options:  [
        { optionId:  'A', optionText:  'Refers to the global object' },
        { optionId: 'B', optionText: 'Refers to the current function' },
        { optionId: 'C', optionText: 'Refers to the object it belongs to' },
        { optionId: 'D', optionText: 'Creates a new variable' }
      ],
      correctAnswer: 'C',
      difficulty: 'medium',
      explanation: '"this" refers to the object the function belongs to.'
    },
    {
      questionText: 'What is a closure in JavaScript?',
      options: [
        { optionId: 'A', optionText: 'A way to close the browser' },
        { optionId: 'B', optionText: 'A function with access to parent scope' },
        { optionId: 'C', optionText: 'A method to end loops' },
        { optionId: 'D', optionText: 'A type of error' }
      ],
      correctAnswer: 'B',
      difficulty: 'hard',
      explanation: 'A closure is a function with access to its outer scope variables.'
    },
    {
      questionText: 'What is a Promise in JavaScript?',
      options:  [
        { optionId:  'A', optionText:  'A synchronous operation' },
        { optionId: 'B', optionText: 'Object representing eventual completion of async operation' },
        { optionId: 'C', optionText: 'A type of loop' },
        { optionId: 'D', optionText: 'A variable declaration' }
      ],
      correctAnswer: 'B',
      difficulty: 'hard',
      explanation: 'Promise represents eventual completion of an async operation.'
    },
    {
      questionText: 'What does the spread operator (...) do?',
      options: [
        { optionId: 'A', optionText: 'Compares two arrays' },
        { optionId: 'B', optionText: 'Expands an array into individual elements' },
        { optionId: 'C', optionText: 'Creates a new function' },
        { optionId: 'D', optionText: 'Declares multiple variables' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Spread operator expands an iterable into individual elements.'
    },
    {
      questionText:  'What is hoisting in JavaScript?',
      options: [
        { optionId: 'A', optionText: 'Moving code to another file' },
        { optionId: 'B', optionText: 'Moving declarations to the top of scope' },
        { optionId: 'C', optionText: 'Removing unused variables' },
        { optionId: 'D', optionText: 'Converting types automatically' }
      ],
      correctAnswer: 'B',
      difficulty: 'hard',
      explanation: 'Hoisting moves declarations to the top of their scope.'
    },
    {
      questionText: 'How to check if a variable is an array?',
      options: [
        { optionId: 'A', optionText: 'typeof arr === "array"' },
        { optionId: 'B', optionText: 'arr. isArray()' },
        { optionId: 'C', optionText: 'Array.isArray(arr)' },
        { optionId: 'D', optionText: 'arr instanceof list' }
      ],
      correctAnswer: 'C',
      difficulty: 'medium',
      explanation: 'Array.isArray() checks if a value is an array.'
    },
    {
      questionText: 'What does async/await do?',
      options: [
        { optionId: 'A', optionText: 'Creates synchronous code' },
        { optionId: 'B', optionText: 'Handles asynchronous operations more cleanly' },
        { optionId: 'C', optionText: 'Loops through arrays' },
        { optionId: 'D', optionText: 'Defines classes' }
      ],
      correctAnswer: 'B',
      difficulty: 'hard',
      explanation: 'async/await provides cleaner syntax for handling Promises.'
    }
  ],

  // ==================== HTML & CSS FUNDAMENTALS (20 Questions) ====================
  'HTML & CSS Fundamentals': [
    {
      questionText: 'What does HTML stand for?',
      options: [
        { optionId: 'A', optionText: 'Hyper Text Markup Language' },
        { optionId: 'B', optionText: 'High Text Machine Language' },
        { optionId: 'C', optionText: 'Hyperlinks Text Mark Language' },
        { optionId: 'D', optionText: 'Home Tool Markup Language' }
      ],
      correctAnswer: 'A',
      difficulty: 'easy',
      explanation: 'HTML stands for Hyper Text Markup Language.'
    },
    {
      questionText: 'What does CSS stand for?',
      options: [
        { optionId: 'A', optionText: 'Computer Style Sheets' },
        { optionId: 'B', optionText: 'Cascading Style Sheets' },
        { optionId: 'C', optionText: 'Creative Style System' },
        { optionId: 'D', optionText: 'Colorful Style Sheets' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'CSS stands for Cascading Style Sheets.'
    },
    {
      questionText: 'Which HTML tag is used for the largest heading?',
      options: [
        { optionId: 'A', optionText: '<h6>' },
        { optionId: 'B', optionText: '<heading>' },
        { optionId: 'C', optionText: '<h1>' },
        { optionId: 'D', optionText: '<head>' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: '<h1> is the largest heading, <h6> is the smallest.'
    },
    {
      questionText: 'Which property changes background color in CSS?',
      options: [
        { optionId: 'A', optionText: 'color' },
        { optionId: 'B', optionText: 'bgcolor' },
        { optionId: 'C', optionText: 'background-color' },
        { optionId: 'D', optionText: 'background' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: 'background-color sets the background color.'
    },
    {
      questionText: 'Which attribute specifies alternate text for an image?',
      options: [
        { optionId: 'A', optionText: 'title' },
        { optionId: 'B', optionText: 'alt' },
        { optionId: 'C', optionText: 'src' },
        { optionId: 'D', optionText: 'name' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'The alt attribute provides alternative text for images.'
    },
    {
      questionText:  'Which CSS property controls text size?',
      options: [
        { optionId: 'A', optionText: 'text-size' },
        { optionId: 'B', optionText: 'font-size' },
        { optionId: 'C', optionText: 'text-style' },
        { optionId: 'D', optionText: 'font-style' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'font-size controls the size of text.'
    },
    {
      questionText:  'What is the correct HTML element for a line break?',
      options: [
        { optionId: 'A', optionText: '<break>' },
        { optionId: 'B', optionText: '<lb>' },
        { optionId: 'C', optionText: '<br>' },
        { optionId: 'D', optionText: '<newline>' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: '<br> tag inserts a single line break.'
    },
    {
      questionText: 'How do you select an element with id "demo" in CSS?',
      options:  [
        { optionId:  'A', optionText:  '. demo' },
        { optionId: 'B', optionText: '#demo' },
        { optionId: 'C', optionText: 'demo' },
        { optionId: 'D', optionText: '*demo' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: '# is used to select elements by ID.'
    },
    {
      questionText: 'How do you select elements with class "intro"?',
      options: [
        { optionId: 'A', optionText: '#intro' },
        { optionId: 'B', optionText: '.intro' },
        { optionId: 'C', optionText: 'intro' },
        { optionId: 'D', optionText: '*intro' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: '. (dot) selects elements by class.'
    },
    {
      questionText: 'Which CSS property changes the font? ',
      options: [
        { optionId: 'A', optionText: 'font-weight' },
        { optionId: 'B', optionText: 'font-family' },
        { optionId: 'C', optionText: 'font-style' },
        { optionId: 'D', optionText: 'text-font' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'font-family specifies the font for an element.'
    },
    {
      questionText: 'What is the correct HTML for a hyperlink?',
      options: [
        { optionId: 'A', optionText: '<a href="url">link</a>' },
        { optionId: 'B', optionText: '<link src="url">link</link>' },
        { optionId: 'C', optionText: '<a>url</a>' },
        { optionId: 'D', optionText: '<hyperlink>url</hyperlink>' }
      ],
      correctAnswer:  'A',
      difficulty: 'easy',
      explanation: '<a href="url"> creates a hyperlink.'
    },
    {
      questionText: 'Which CSS property enables flexbox layout?',
      options: [
        { optionId: 'A', optionText: 'display:  block' },
        { optionId: 'B', optionText: 'display: flex' },
        { optionId: 'C', optionText: 'display: inline' },
        { optionId: 'D', optionText: 'display: grid' }
      ],
      correctAnswer:  'B',
      difficulty:  'medium',
      explanation: 'display: flex enables flexbox layout.'
    },
    {
      questionText: 'What is the purpose of the <div> tag?',
      options: [
        { optionId: 'A', optionText: 'To create a link' },
        { optionId: 'B', optionText: 'To define a division or section' },
        { optionId: 'C', optionText: 'To create a paragraph' },
        { optionId: 'D', optionText: 'To insert an image' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: '<div> defines a division or section.'
    },
    {
      questionText:  'Which CSS property adds space between border and content?',
      options: [
        { optionId: 'A', optionText: 'margin' },
        { optionId: 'B', optionText: 'padding' },
        { optionId: 'C', optionText: 'spacing' },
        { optionId: 'D', optionText: 'border-spacing' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Padding is space between content and border.'
    },
    {
      questionText: 'Which CSS property adds space outside the border?',
      options: [
        { optionId: 'A', optionText: 'margin' },
        { optionId: 'B', optionText: 'padding' },
        { optionId: 'C', optionText: 'spacing' },
        { optionId: 'D', optionText: 'outer-space' }
      ],
      correctAnswer: 'A',
      difficulty: 'medium',
      explanation: 'Margin is space outside the border.'
    },
    {
      questionText: 'What is the correct HTML for an unordered list?',
      options: [
        { optionId: 'A', optionText: '<ol>' },
        { optionId: 'B', optionText: '<ul>' },
        { optionId: 'C', optionText: '<list>' },
        { optionId: 'D', optionText: '<li>' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: '<ul> creates an unordered (bulleted) list.'
    },
    {
      questionText:  'Which property makes text bold in CSS?',
      options: [
        { optionId: 'A', optionText: 'font-style:  bold' },
        { optionId: 'B', optionText: 'font-weight:  bold' },
        { optionId: 'C', optionText: 'text-style: bold' },
        { optionId: 'D', optionText: 'text-weight: bold' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'font-weight: bold makes text bold.'
    },
    {
      questionText: 'What does position: relative do?',
      options: [
        { optionId: 'A', optionText: 'Removes element from flow' },
        { optionId: 'B', optionText: 'Positions relative to its normal position' },
        { optionId: 'C', optionText: 'Positions relative to viewport' },
        { optionId: 'D', optionText: 'Positions relative to parent' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'relative positions element relative to its normal position.'
    },
    {
      questionText: 'Which HTML element defines the title of a document?',
      options: [
        { optionId: 'A', optionText: '<meta>' },
        { optionId: 'B', optionText: '<head>' },
        { optionId: 'C', optionText: '<title>' },
        { optionId: 'D', optionText: '<header>' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: '<title> defines the document title shown in browser tab.'
    },
    {
      questionText: 'What is CSS Grid used for?',
      options: [
        { optionId: 'A', optionText: 'Creating animations' },
        { optionId: 'B', optionText: 'Two-dimensional layouts' },
        { optionId: 'C', optionText: 'Adding colors' },
        { optionId: 'D', optionText: 'Creating forms' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'CSS Grid is for creating two-dimensional layouts.'
    }
  ],

  // ==================== DATA STRUCTURES & ALGORITHMS (20 Questions) ====================
  'Data Structures & Algorithms': [
    {
      questionText: 'What is the time complexity of accessing an array element by index?',
      options: [
        { optionId: 'A', optionText: 'O(n)' },
        { optionId: 'B', optionText: 'O(1)' },
        { optionId: 'C', optionText: 'O(log n)' },
        { optionId: 'D', optionText: 'O(n²)' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'Array access by index is O(1) constant time.'
    },
    {
      questionText: 'Which data structure follows LIFO principle?',
      options: [
        { optionId: 'A', optionText: 'Queue' },
        { optionId: 'B', optionText: 'Stack' },
        { optionId: 'C', optionText: 'Array' },
        { optionId: 'D', optionText: 'Linked List' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'Stack follows Last In First Out (LIFO).'
    },
    {
      questionText: 'Which data structure follows FIFO principle? ',
      options: [
        { optionId: 'A', optionText: 'Stack' },
        { optionId: 'B', optionText: 'Queue' },
        { optionId: 'C', optionText: 'Tree' },
        { optionId: 'D', optionText: 'Graph' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'Queue follows First In First Out (FIFO).'
    },
    {
      questionText: 'What is the time complexity of binary search?',
      options: [
        { optionId: 'A', optionText: 'O(n)' },
        { optionId: 'B', optionText: 'O(1)' },
        { optionId: 'C', optionText: 'O(log n)' },
        { optionId: 'D', optionText: 'O(n²)' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: 'Binary search halves search space each step:  O(log n).'
    },
    {
      questionText: 'What is a linked list?',
      options: [
        { optionId: 'A', optionText: 'Elements in contiguous memory' },
        { optionId: 'B', optionText: 'Nodes where each points to the next' },
        { optionId: 'C', optionText: 'A hierarchical structure' },
        { optionId: 'D', optionText: 'A hash-based structure' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'Linked list has nodes pointing to the next node.'
    },
    {
      questionText: 'Which sorting algorithm has O(n log n) average complexity?',
      options: [
        { optionId: 'A', optionText: 'Bubble Sort' },
        { optionId: 'B', optionText: 'Quick Sort' },
        { optionId: 'C', optionText: 'Selection Sort' },
        { optionId: 'D', optionText: 'Insertion Sort' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Quick Sort has O(n log n) average time complexity.'
    },
    {
      questionText: 'What is a binary tree?',
      options: [
        { optionId: 'A', optionText: 'Each node has at most 2 children' },
        { optionId: 'B', optionText: 'A tree with exactly 2 nodes' },
        { optionId: 'C', optionText: 'A tree stored in binary format' },
        { optionId: 'D', optionText: 'A tree with only leaves' }
      ],
      correctAnswer: 'A',
      difficulty: 'easy',
      explanation: 'Binary tree nodes have at most two children.'
    },
    {
      questionText: 'What is the worst-case complexity of Quick Sort?',
      options: [
        { optionId: 'A', optionText: 'O(n log n)' },
        { optionId: 'B', optionText: 'O(n)' },
        { optionId: 'C', optionText: 'O(n²)' },
        { optionId: 'D', optionText: 'O(log n)' }
      ],
      correctAnswer: 'C',
      difficulty: 'medium',
      explanation: 'Quick Sort worst case is O(n²) with poor pivot selection.'
    },
    {
      questionText: 'What is a hash table?',
      options: [
        { optionId: 'A', optionText: 'A linear structure' },
        { optionId: 'B', optionText: 'Uses hash function for key-value mapping' },
        { optionId: 'C', optionText: 'A type of tree' },
        { optionId: 'D', optionText: 'A sorting algorithm' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Hash table uses hash function for fast key-value lookup.'
    },
    {
      questionText: 'What is complexity of inserting at beginning of linked list?',
      options: [
        { optionId: 'A', optionText: 'O(n)' },
        { optionId: 'B', optionText: 'O(1)' },
        { optionId: 'C', optionText: 'O(log n)' },
        { optionId: 'D', optionText: 'O(n²)' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Inserting at beginning of linked list is O(1).'
    },
    {
      questionText: 'What does BFS stand for?',
      options: [
        { optionId: 'A', optionText: 'Binary First Search' },
        { optionId: 'B', optionText: 'Breadth First Search' },
        { optionId: 'C', optionText: 'Best First Search' },
        { optionId: 'D', optionText: 'Balanced First Search' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'BFS = Breadth First Search, explores level by level.'
    },
    {
      questionText: 'What does DFS stand for?',
      options: [
        { optionId: 'A', optionText: 'Data First Search' },
        { optionId: 'B', optionText: 'Depth First Search' },
        { optionId: 'C', optionText: 'Direct First Search' },
        { optionId: 'D', optionText: 'Dynamic First Search' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'DFS = Depth First Search, explores as deep as possible.'
    },
    {
      questionText: 'Which data structure is used for BFS?',
      options: [
        { optionId: 'A', optionText: 'Stack' },
        { optionId: 'B', optionText: 'Queue' },
        { optionId: 'C', optionText: 'Array' },
        { optionId: 'D', optionText: 'Heap' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'BFS uses Queue to process nodes level by level.'
    },
    {
      questionText:  'Which data structure is used for DFS? ',
      options: [
        { optionId: 'A', optionText: 'Queue' },
        { optionId: 'B', optionText: 'Stack' },
        { optionId: 'C', optionText: 'Linked List' },
        { optionId: 'D', optionText: 'Hash Table' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'DFS uses Stack or recursion.'
    },
    {
      questionText: 'What is the space complexity of merge sort?',
      options: [
        { optionId: 'A', optionText: 'O(1)' },
        { optionId: 'B', optionText: 'O(log n)' },
        { optionId: 'C', optionText: 'O(n)' },
        { optionId: 'D', optionText: 'O(n²)' }
      ],
      correctAnswer: 'C',
      difficulty: 'hard',
      explanation: 'Merge sort requires O(n) additional space.'
    },
    {
      questionText: 'What is a heap data structure?',
      options: [
        { optionId: 'A', optionText: 'A linear list' },
        { optionId: 'B', optionText: 'Complete binary tree with heap property' },
        { optionId: 'C', optionText: 'A type of graph' },
        { optionId: 'D', optionText: 'A hash-based structure' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Heap is complete binary tree satisfying heap property.'
    },
    {
      questionText: 'What is dynamic programming?',
      options: [
        { optionId: 'A', optionText: 'Programming at runtime' },
        { optionId: 'B', optionText: 'Breaking problems into subproblems and storing results' },
        { optionId: 'C', optionText: 'A type of recursion' },
        { optionId: 'D', optionText: 'Object-oriented programming' }
      ],
      correctAnswer: 'B',
      difficulty: 'hard',
      explanation: 'DP solves problems by storing subproblem results.'
    },
    {
      questionText: 'What is average case complexity of hash table lookup?',
      options: [
        { optionId: 'A', optionText: 'O(n)' },
        { optionId: 'B', optionText: 'O(log n)' },
        { optionId: 'C', optionText: 'O(1)' },
        { optionId: 'D', optionText: 'O(n²)' }
      ],
      correctAnswer: 'C',
      difficulty: 'medium',
      explanation: 'Hash table lookup is O(1) on average.'
    },
    {
      questionText: 'What is a graph? ',
      options: [
        { optionId: 'A', optionText: 'A linear structure' },
        { optionId: 'B', optionText: 'Nodes connected by edges' },
        { optionId: 'C', optionText: 'A type of array' },
        { optionId: 'D', optionText: 'A visual chart' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'Graph has vertices (nodes) connected by edges.'
    },
    {
      questionText: 'What is Big O notation used for?',
      options: [
        { optionId: 'A', optionText: 'Measuring code length' },
        { optionId: 'B', optionText: 'Describing algorithm efficiency' },
        { optionId: 'C', optionText: 'Counting variables' },
        { optionId: 'D', optionText: 'Formatting output' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'Big O describes how algorithm performance scales.'
    }
  ],

  // ==================== OBJECT-ORIENTED PROGRAMMING (20 Questions) ====================
  'Object-Oriented Programming (OOP)': [
    {
      questionText: 'What are the four pillars of OOP?',
      options: [
        { optionId: 'A', optionText: 'Variables, Functions, Loops, Arrays' },
        { optionId: 'B', optionText: 'Encapsulation, Abstraction, Inheritance, Polymorphism' },
        { optionId: 'C', optionText: 'Classes, Objects, Methods, Properties' },
        { optionId: 'D', optionText: 'Public, Private, Protected, Static' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'Four pillars:  Encapsulation, Abstraction, Inheritance, Polymorphism.'
    },
    {
      questionText: 'What is encapsulation?',
      options:  [
        { optionId:  'A', optionText:  'Hiding details and showing functionality' },
        { optionId: 'B', optionText: 'Bundling data and methods together' },
        { optionId: 'C', optionText: 'Creating multiple forms of a method' },
        { optionId: 'D', optionText: 'Inheriting from a parent class' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'Encapsulation bundles data and methods in a class.'
    },
    {
      questionText: 'What is inheritance?',
      options: [
        { optionId: 'A', optionText: 'Class acquiring properties from another class' },
        { optionId: 'B', optionText: 'Hiding implementation details' },
        { optionId: 'C', optionText: 'Creating multiple objects' },
        { optionId:  'D', optionText:  'Overloading methods' }
      ],
      correctAnswer: 'A',
      difficulty: 'easy',
      explanation: 'Inheritance lets a class acquire parent class properties.'
    },
    {
      questionText: 'What is polymorphism?',
      options: [
        { optionId: 'A', optionText: 'Having multiple classes' },
        { optionId:  'B', optionText:  'Ability to take many forms' },
        { optionId: 'C', optionText: 'Creating private variables' },
        { optionId: 'D', optionText: 'Defining abstract classes' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'Polymorphism = "many forms" - same method behaving differently.'
    },
    {
      questionText: 'What is abstraction?',
      options: [
        { optionId: 'A', optionText: 'Making all methods public' },
        { optionId: 'B', optionText: 'Creating multiple constructors' },
        { optionId: 'C', optionText: 'Hiding complexity, showing essential features' },
        { optionId: 'D', optionText: 'Copying objects' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: 'Abstraction hides complexity, shows only essentials.'
    },
    {
      questionText: 'What is a class?',
      options: [
        { optionId: 'A', optionText: 'An instance of an object' },
        { optionId: 'B', optionText: 'A blueprint for creating objects' },
        { optionId: 'C', optionText: 'A type of variable' },
        { optionId: 'D', optionText: 'A function' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'A class is a blueprint for creating objects.'
    },
    {
      questionText:  'What is an object?',
      options: [
        { optionId: 'A', optionText: 'A blueprint for classes' },
        { optionId: 'B', optionText: 'An instance of a class' },
        { optionId: 'C', optionText: 'A type of method' },
        { optionId: 'D', optionText: 'A programming language' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'An object is an instance created from a class.'
    },
    {
      questionText: 'What is a constructor?',
      options: [
        { optionId: 'A', optionText: 'A method that destroys objects' },
        { optionId: 'B', optionText: 'Special method called when object is created' },
        { optionId: 'C', optionText: 'A method that returns values' },
        { optionId: 'D', optionText: 'A static method' }
      ],
      correctAnswer: 'B',
      difficulty: 'easy',
      explanation: 'Constructor initializes a new object.'
    },
    {
      questionText: 'What is method overloading?',
      options: [
        { optionId: 'A', optionText: 'Same name, different parameters' },
        { optionId: 'B', optionText: 'Redefining parent method in child' },
        { optionId:  'C', optionText:  'Making methods private' },
        { optionId: 'D', optionText: 'Calling multiple methods' }
      ],
      correctAnswer: 'A',
      difficulty: 'medium',
      explanation: 'Overloading:  same name, different parameters.'
    },
    {
      questionText: 'What is method overriding?',
      options: [
        { optionId: 'A', optionText: 'Same name, different parameters' },
        { optionId: 'B', optionText: 'Child class redefining parent method' },
        { optionId: 'C', optionText: 'Creating static methods' },
        { optionId: 'D', optionText: 'Making methods final' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Overriding: child provides own implementation of parent method.'
    },
    {
      questionText: 'What is an abstract class?',
      options: [
        { optionId: 'A', optionText: 'A class that can be instantiated' },
        { optionId: 'B', optionText: 'Cannot be instantiated, may have abstract methods' },
        { optionId: 'C', optionText: 'A final class' },
        { optionId: 'D', optionText: 'Only static methods' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Abstract class cannot be instantiated directly.'
    },
    {
      questionText: 'What is an interface?',
      options: [
        { optionId: 'A', optionText: 'Complete implementation' },
        { optionId:  'B', optionText:  'Contract defining required methods' },
        { optionId: 'C', optionText: 'A type of variable' },
        { optionId: 'D', optionText: 'A graphical interface' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Interface is a contract specifying required methods.'
    },
    {
      questionText: 'What is composition vs inheritance?',
      options: [
        { optionId: 'A', optionText: 'They are the same' },
        { optionId: 'B', optionText: 'Inheritance is "is-a", composition is "has-a"' },
        { optionId:  'C', optionText:  'Composition is faster' },
        { optionId: 'D', optionText: 'Inheritance uses interfaces' }
      ],
      correctAnswer: 'B',
      difficulty: 'hard',
      explanation: 'Inheritance = "is-a", Composition = "has-a" relationship.'
    },
    {
      questionText: 'What is a static method?',
      options: [
        { optionId: 'A', optionText: 'Cannot be changed' },
        { optionId: 'B', optionText: 'Belongs to class, not instances' },
        { optionId: 'C', optionText: 'Returns static values' },
        { optionId: 'D', optionText: 'Called only once' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Static methods belong to class, not instances.'
    },
    {
      questionText: 'What does S in SOLID stand for?',
      options: [
        { optionId: 'A', optionText: 'Static Responsibility' },
        { optionId:  'B', optionText:  'Single Responsibility' },
        { optionId: 'C', optionText: 'Simple Responsibility' },
        { optionId: 'D', optionText: 'Shared Responsibility' }
      ],
      correctAnswer: 'B',
      difficulty: 'hard',
      explanation: 'S = Single Responsibility Principle.'
    },
    {
      questionText: 'What is a destructor?',
      options: [
        { optionId: 'A', optionText: 'Creates objects' },
        { optionId: 'B', optionText: 'Called when object is destroyed' },
        { optionId: 'C', optionText: 'Throws errors' },
        { optionId: 'D', optionText: 'A type of constructor' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Destructor cleans up when object is destroyed.'
    },
    {
      questionText: 'What is multiple inheritance?',
      options: [
        { optionId: 'A', optionText: 'Class having multiple objects' },
        { optionId: 'B', optionText: 'Class inheriting from multiple parents' },
        { optionId: 'C', optionText: 'Creating multiple classes' },
        { optionId: 'D', optionText: 'Multiple constructors' }
      ],
      correctAnswer: 'B',
      difficulty: 'medium',
      explanation: 'Multiple inheritance:  class has multiple parent classes.'
    },
    {
      questionText: 'Which access modifier is only accessible within the class?',
      options: [
        { optionId: 'A', optionText: 'public' },
        { optionId: 'B', optionText: 'protected' },
        { optionId: 'C', optionText: 'private' },
        { optionId: 'D', optionText: 'internal' }
      ],
      correctAnswer: 'C',
      difficulty: 'easy',
      explanation: 'Private members only accessible within same class.'
    },
    {
      questionText: 'What is a virtual method?',
      options: [
        { optionId: 'A', optionText: 'Does not exist' },
        { optionId: 'B', optionText: 'Can be overridden in derived classes' },
        { optionId: 'C', optionText: 'A static method' },
        { optionId: 'D', optionText: 'A private method' }
      ],
      correctAnswer: 'B',
      difficulty: 'hard',
      explanation: 'Virtual method can be overridden in child classes.'
    },
    {
      questionText: 'What is tight coupling?',
      options: [
        { optionId: 'A', optionText: 'Independent classes' },
        { optionId: 'B', optionText: 'Classes highly dependent on each other' },
        { optionId: 'C', optionText: 'Classes with no methods' },
        { optionId: 'D', optionText: 'Only static methods' }
      ],
      correctAnswer: 'B',
      difficulty: 'hard',
      explanation: 'Tight coupling: high dependency between classes (avoid this).'
    }
  ]
};

module.exports = questionsBySkill;