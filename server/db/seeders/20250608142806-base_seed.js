'use strict';

const { Course, Lesson, Question, Answer, UserProgress, User } = require('../models');
const { hashSync } = require('bcrypt');
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await Course.bulkCreate([
      {
        title: 'Complete Web Development Bootcamp',
        description:
          'Learn HTML, CSS, JavaScript, and React from scratch. Build real-world projects and become a full-stack developer.',
        thumbnail: '🌐',
        duration: '40 hours',
        level: 'Beginner',
      },
      {
        title: 'React Development Mastery',
        description:
          'Master React.js with hooks, context, and modern patterns. Build dynamic user interfaces and single-page applications.',
        thumbnail: '⚛️',
        duration: '35 hours',
        level: 'Intermediate',
      },
      {
        title: 'Python Programming Fundamentals',
        description:
          'Learn Python from the ground up. Perfect for beginners who want to start their programming journey.',
        thumbnail: '🐍',
        duration: '30 hours',
        level: 'Beginner',
      },
    ]);

    await Lesson.bulkCreate([
      {
        courseId: 1,
        title: 'Introduction to HTML',
        orderIndex: 0,
        content: `# Introduction to HTML

HTML (HyperText Markup Language) is the foundation of web development. It provides the structure and content for web pages.

## What is HTML?

HTML is a markup language that uses tags to define elements on a web page. These tags tell the browser how to display content.

## Basic Structure

Every HTML document has a basic structure:

\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <title>Page Title</title>
</head>
<body>
    <h1>Hello World!</h1>
    <p>This is a paragraph.</p>
</body>
</html>
\`\`\`

## Common HTML Tags

- **Headings**: \`<h1>\` to \`<h6>\`
- **Paragraphs**: \`<p>\`
- **Links**: \`<a href="url">Link text</a>\`
- **Images**: \`<img src="image.jpg" alt="Description">\`
- **Lists**: \`<ul>\`, \`<ol>\`, \`<li>\`

Now let's test your knowledge with a quick quiz!`,
      },
      {
        courseId: 1,
        title: 'CSS Fundamentals',
        orderIndex: 1,
        content: `# CSS Fundamentals

CSS (Cascading Style Sheets) is used to style and layout web pages. It controls the visual presentation of HTML elements.

## What is CSS?

CSS allows you to separate content from presentation, making your websites more maintainable and flexible.

## CSS Syntax

CSS rules consist of selectors and declarations:

\`\`\`css
selector {
    property: value;
    property: value;
}
\`\`\`

## Common CSS Properties

- **Colors**: \`color\`, \`background-color\`
- **Typography**: \`font-family\`, \`font-size\`, \`font-weight\`
- **Layout**: \`margin\`, \`padding\`, \`width\`, \`height\`
- **Display**: \`display\`, \`position\`, \`float\`

## Selectors

- **Element**: \`h1 { color: blue; }\`
- **Class**: \`.my-class { color: red; }\`
- **ID**: \`#my-id { color: green; }\`

Let's see how much you've learned!`,
      },
      {
        courseId: 1,
        title: 'JavaScript Basics',
        orderIndex: 2,
        content: `# JavaScript Basics

JavaScript is a programming language that adds interactivity and dynamic behavior to web pages.

## What is JavaScript?

JavaScript is a versatile, interpreted programming language that runs in web browsers and many other environments.

## Variables and Data Types

\`\`\`javascript
// Variables
let message = "Hello, World!";
const pi = 3.14159;
var oldStyle = "avoid using var";

// Data Types
let number = 42;
let string = "Hello";
let boolean = true;
let array = [1, 2, 3];
let object = { name: "John", age: 30 };
\`\`\`

## Functions

\`\`\`javascript
// Function declaration
function greet(name) {
    return "Hello, " + name + "!";
}

// Arrow function
const add = (a, b) => a + b;
\`\`\`

## Control Flow

\`\`\`javascript
// If statement
if (condition) {
    // code block
} else {
    // alternative code block
}

// Loops
for (let i = 0; i < 10; i++) {
    console.log(i);
}
\`\`\`

Ready for the quiz?`,
      },
      {
        courseId: 2,
        title: 'React Components and JSX',
        orderIndex: 0,
        content: `# React Components and JSX

React is a powerful JavaScript library for building user interfaces, particularly single-page applications.

## What is React?

React allows you to build encapsulated components that manage their own state, then compose them to make complex UIs.

## JSX Syntax

JSX is a syntax extension for JavaScript that allows you to write HTML-like code:

\`\`\`jsx
function Welcome(props) {
    return <h1>Hello, {props.name}!</h1>;
}
\`\`\`

## Components

React components can be functions or classes:

\`\`\`jsx
// Functional Component
function MyComponent(props) {
    return <div>{props.children}</div>;
}

// Arrow Function Component
const MyComponent = (props) => {
    return <div>{props.children}</div>;
};
\`\`\`

## Props

Props are how you pass data to components:

\`\`\`jsx
function App() {
    return <Welcome name="Sara" />;
}
\`\`\`

Let's test your React knowledge!`,
      },
      {
        courseId: 2,
        title: 'State and Hooks',
        orderIndex: 1,
        content: `# State and Hooks

State allows React components to change their output over time in response to user actions, network responses, and anything else.

## useState Hook

The most common hook for managing component state:

\`\`\`jsx
import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <p>You clicked {count} times</p>
            <button onClick={() => setCount(count + 1)}>
                Click me
            </button>
        </div>
    );
}
\`\`\`

## useEffect Hook

For side effects like data fetching, subscriptions, or manually changing the DOM:

\`\`\`jsx
import { useState, useEffect } from 'react';

function Example() {
    const [data, setData] = useState(null);
    
    useEffect(() => {
        fetchData().then(setData);
    }, []); // Empty dependency array means run once
    
    return <div>{data ? data.message : 'Loading...'}</div>;
}
\`\`\`

## Rules of Hooks

1. Only call hooks at the top level
2. Only call hooks from React functions
3. Use the ESLint plugin for hooks

Time for the quiz!`,
      },
      {
        courseId: 2,
        title: 'React useEffect',
        orderIndex: 2,
        content: `# React useEffect
    
The \`useEffect\` hook allows you to perform side effects in functional components.

## useEffect Basics
\`\`\`jsx
import { useEffect } from 'react';

function Example() {
  useEffect(() => {
    // Effect code runs after every render
    console.log('Effect ran');
    
    return () => {
      // Cleanup function (optional)
      console.log('Cleanup');
    };
  });
}
\`\`\`

## Effect Dependencies
You can pass a dependency array as the second argument:
\`\`\`jsx
useEffect(() => {
  // Runs only when 'count' changes
  document.title = \`Count: \${count}\`;
}, [count]);
\`\`\`

## Common Use Cases
- Data fetching
- Subscriptions
- Manually changing the DOM
- Timers
    `,
      },
      {
        courseId: 2,
        title: 'React Context',
        orderIndex: 3,
        content: `# React Context
    
Context provides a way to share values between components without explicitly passing props.

## Creating Context
\`\`\`jsx
const MyContext = React.createContext(defaultValue);
\`\`\`

## Context Provider
\`\`\`jsx
<MyContext.Provider value={someValue}>
  <ChildComponent />
</MyContext.Provider>
\`\`\`

## Consuming Context
\`\`\`jsx
// Using useContext hook
const value = useContext(MyContext);

// Or with Context.Consumer
<MyContext.Consumer>
  {value => /* render something based on the context value */}
</MyContext.Consumer>
\`\`\`

## When to Use Context
- Theme preferences
- User authentication
- Language preferences
- Global application state
    `,
      },
      {
        courseId: 3,
        title: 'Python Syntax and Variables',
        orderIndex: 0,
        content: `# Python Syntax and Variables

Python is a high-level, interpreted programming language known for its simplicity and readability.

## Why Python?

- Easy to learn and read
- Versatile (web development, data science, AI, automation)
- Large community and extensive libraries
- Cross-platform compatibility

## Basic Syntax

Python uses indentation to define code blocks:

\`\`\`python
if True:
    print("This is indented")
    print("This too")
print("This is not indented")
\`\`\`

## Variables and Data Types

\`\`\`python
# Variables (no need to declare type)
name = "Alice"
age = 25
height = 5.6
is_student = True

# Lists
fruits = ["apple", "banana", "orange"]

# Dictionaries
person = {
    "name": "Bob",
    "age": 30,
    "city": "New York"
}
\`\`\`

## Input and Output

\`\`\`python
# Output
print("Hello, World!")

# Input
name = input("What's your name? ")
print(f"Hello, {name}!")
\`\`\`

Let's see what you've learned!`,
      },
      {
        courseId: 3,
        title: 'Python Functions',
        orderIndex: 1,
        content: `# Python Functions
    
Functions are reusable blocks of code that perform a specific task.

## Basic Function
\`\`\`python
def greet(name):
    return f"Hello, {name}!"

print(greet("Alice"))  # Output: Hello, Alice!
\`\`\`

## Parameters and Arguments
- Positional arguments
- Keyword arguments
- Default parameters
- Variable-length arguments (\*args and \*\*kwargs)

## Return Values
Functions can return multiple values as a tuple:
\`\`\`python
def calculate(a, b):
    return a+b, a*b

sum_result, product_result = calculate(3, 4)
\`\`\`

## Scope
- Local variables vs global variables
- The \`global\` keyword
    `,
      },
      {
        courseId: 3,
        title: 'Python Typing',
        orderIndex: 2,
        content: `# Python Typing
    
Python's typing module provides type hints to make code more maintainable.

## Basic Type Hints
\`\`\`python
def greeting(name: str) -> str:
    return f"Hello, {name}"
\`\`\`

## Common Type Annotations
- \`List[int]\` - list of integers
- \`Dict[str, int]\` - dictionary with string keys and integer values
- \`Optional[str]\` - may be None or str
- \`Union[int, float]\` - either int or float

## Type Aliases
\`\`\`python
from typing import List, Dict, Tuple

Vector = List[float]
Coordinates = Tuple[float, float]
\`\`\`

## Benefits of Typing
- Better IDE support
- Improved code documentation
- Catch potential bugs earlier
- Easier refactoring
    `,
      },
    ]);

    await Question.bulkCreate([
      {
        lessonId: 1,
        text: 'What does HTML stand for?',
      },
      {
        lessonId: 2,
        text: 'Which CSS property is used to change the text color?',
      },
      {
        lessonId: 3,
        text: 'Which keyword is used to declare a constant in JavaScript?',
      },
      {
        lessonId: 4,
        text: 'What does JSX stand for?',
      },
      {
        lessonId: 5,
        text: 'Which hook is used to manage state in functional components?',
      },
      {
        lessonId: 6,
        text: "What is the primary purpose of React's useEffect hook?",
      },
      {
        lessonId: 7,
        text: 'When would you typically use React Context?',
      },
      {
        lessonId: 8,
        text: 'What is used to define code blocks in Python?',
      },
      {
        lessonId: 9,
        text: 'What is the correct way to define a Python function with type hints that takes a string and returns an integer?',
      },
      {
        lessonId: 10,
        text: 'Which of these is NOT a benefit of using Python type hints?',
      },
    ]);

    await Answer.bulkCreate([
      { questionId: 1, text: 'Hyperlinks and Text Markup Language', isCorrect: false },
      { questionId: 1, text: 'HyperText Markup Language', isCorrect: true },
      { questionId: 1, text: 'Home Tool Markup Language', isCorrect: false },
      { questionId: 1, text: 'Hyperlink Text Management Language', isCorrect: false },
      { questionId: 2, text: 'text-color', isCorrect: false },
      { questionId: 2, text: 'font-color', isCorrect: false },
      { questionId: 2, text: 'color', isCorrect: true },
      { questionId: 2, text: 'text-style', isCorrect: false },
      { questionId: 3, text: 'var', isCorrect: false },
      { questionId: 3, text: 'let', isCorrect: false },
      { questionId: 3, text: 'const', isCorrect: true },
      { questionId: 3, text: 'constant', isCorrect: false },
      { questionId: 4, text: 'JavaScript XML', isCorrect: true },
      { questionId: 4, text: 'Java Syntax Extension', isCorrect: false },
      { questionId: 4, text: 'JavaScript Extension', isCorrect: false },
      { questionId: 4, text: 'JSON Syntax XML', isCorrect: false },
      { questionId: 5, text: 'useEffect', isCorrect: false },
      { questionId: 5, text: 'useState', isCorrect: true },
      { questionId: 5, text: 'useContext', isCorrect: false },
      { questionId: 5, text: 'useReducer', isCorrect: false },
      {
        questionId: 6,
        text: 'To manage component state',
        isCorrect: false,
      },
      {
        questionId: 6,
        text: 'To perform side effects in functional components',
        isCorrect: true,
      },
      {
        questionId: 6,
        text: 'To create new React components',
        isCorrect: false,
      },
      {
        questionId: 6,
        text: 'To optimize rendering performance',
        isCorrect: false,
      },
      {
        questionId: 7,
        text: 'When you need to share data between many components at different nesting levels',
        isCorrect: true,
      },
      {
        questionId: 7,
        text: 'When you want to replace Redux in all cases',
        isCorrect: false,
      },
      {
        questionId: 7,
        text: 'For all component communications',
        isCorrect: false,
      },
      {
        questionId: 7,
        text: 'Only for passing style properties',
        isCorrect: false,
      },
      { questionId: 8, text: 'Curly braces {}', isCorrect: false },
      { questionId: 8, text: 'Parentheses ()', isCorrect: false },
      { questionId: 8, text: 'Indentation', isCorrect: true },
      { questionId: 8, text: 'Square brackets []', isCorrect: false },
      {
        questionId: 9,
        text: 'def func(str) -> int:',
        isCorrect: false,
      },
      {
        questionId: 9,
        text: 'def func(name: str) -> int:',
        isCorrect: true,
      },
      {
        questionId: 9,
        text: 'function func(name: string): number',
        isCorrect: false,
      },
      {
        questionId: 9,
        text: 'def func(name: string) returns integer:',
        isCorrect: false,
      },
      {
        questionId: 10,
        text: 'Better IDE support and autocompletion',
        isCorrect: false,
      },
      {
        questionId: 10,
        text: 'Improved runtime performance',
        isCorrect: true,
      },
      {
        questionId: 10,
        text: 'Easier code maintenance and refactoring',
        isCorrect: false,
      },
      {
        questionId: 10,
        text: 'Clearer documentation of expected types',
        isCorrect: false,
      },
    ]);

    await User.bulkCreate([
      {
        name: 'Ivan',
        email: 'ivan@mail.com',
        hashedPassword: hashSync('12345', 10),
      },
      {
        name: 'Maria',
        email: 'masha@mail.com',
        hashedPassword: hashSync('12345', 10),
      },
    ]);

    await UserProgress.bulkCreate([
      {
        courseId: 1,
        currentLessonIndex: 2,
        userId: 1,
      },
      {
        courseId: 2,
        currentLessonIndex: 1,
        userId: 1,
      },
      {
        courseId: 1,
        currentLessonIndex: 1,
        userId: 2,
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  },
};
