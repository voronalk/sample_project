export interface User {
  id: number;
  email: string;
  username: string;
}

export interface Lesson {
  id: number;
  courseId: number;
  title: string;
  content: string;
  orderIndex: number;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  lessons: Lesson[];
  thumbnail: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}

export interface Question {
  id: number;
  lessonId: number;
  text: string;
  options: Array<{
    id: number;
    text: string;
    isCorrect: boolean;
  }>;
}

export interface UserProgress {
  userId: number;
  courseId: number;
  currentLessonId: number;
  completedLessons: number[];
}

export const mockUser = {
  id: 1,
  email: "student@example.com",
  username: "student",
};

export const mockCourses: Course[] = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp",
    description:
      "Learn HTML, CSS, JavaScript, and React from scratch. Build real-world projects and become a full-stack developer.",
    thumbnail: "🌐",
    duration: "40 hours",
    level: "Beginner",
    lessons: [
      {
        id: 101,
        courseId: 1,
        title: "Introduction to HTML",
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
        id: 102,
        courseId: 1,
        title: "CSS Fundamentals",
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
        id: 103,
        courseId: 1,
        title: "JavaScript Basics",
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
    ],
  },
  {
    id: 2,
    title: "React Development Mastery",
    description:
      "Master React.js with hooks, context, and modern patterns. Build dynamic user interfaces and single-page applications.",
    thumbnail: "⚛️",
    duration: "35 hours",
    level: "Intermediate",
    lessons: [
      {
        id: 201,
        courseId: 2,
        title: "React Components and JSX",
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
        id: 202,
        courseId: 2,
        title: "State and Hooks",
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
    ],
  },
  {
    id: 3,
    title: "Python Programming Fundamentals",
    description:
      "Learn Python from the ground up. Perfect for beginners who want to start their programming journey.",
    thumbnail: "🐍",
    duration: "30 hours",
    level: "Beginner",
    lessons: [
      {
        id: 301,
        courseId: 3,
        title: "Python Syntax and Variables",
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
    ],
  },
];

export const mockQuestions: Question[] = [
  {
    id: 1,
    lessonId: 101,
    text: "What does HTML stand for?",
    options: [
      { id: 1, text: "Hyperlinks and Text Markup Language", isCorrect: false },
      { id: 2, text: "HyperText Markup Language", isCorrect: true },
      { id: 3, text: "Home Tool Markup Language", isCorrect: false },
      { id: 4, text: "Hyperlink Text Management Language", isCorrect: false },
    ],
  },
  {
    id: 2,
    lessonId: 102,
    text: "Which CSS property is used to change the text color?",
    options: [
      { id: 1, text: "text-color", isCorrect: false },
      { id: 2, text: "font-color", isCorrect: false },
      { id: 3, text: "color", isCorrect: true },
      { id: 4, text: "text-style", isCorrect: false },
    ],
  },
  {
    id: 3,
    lessonId: 103,
    text: "Which keyword is used to declare a constant in JavaScript?",
    options: [
      { id: 1, text: "var", isCorrect: false },
      { id: 2, text: "let", isCorrect: false },
      { id: 3, text: "const", isCorrect: true },
      { id: 4, text: "constant", isCorrect: false },
    ],
  },
  {
    id: 4,
    lessonId: 201,
    text: "What does JSX stand for?",
    options: [
      { id: 1, text: "JavaScript XML", isCorrect: true },
      { id: 2, text: "Java Syntax Extension", isCorrect: false },
      { id: 3, text: "JavaScript Extension", isCorrect: false },
      { id: 4, text: "JSON Syntax XML", isCorrect: false },
    ],
  },
  {
    id: 5,
    lessonId: 202,
    text: "Which hook is used to manage state in functional components?",
    options: [
      { id: 1, text: "useEffect", isCorrect: false },
      { id: 2, text: "useState", isCorrect: true },
      { id: 3, text: "useContext", isCorrect: false },
      { id: 4, text: "useReducer", isCorrect: false },
    ],
  },
  {
    id: 6,
    lessonId: 301,
    text: "What is used to define code blocks in Python?",
    options: [
      { id: 1, text: "Curly braces {}", isCorrect: false },
      { id: 2, text: "Parentheses ()", isCorrect: false },
      { id: 3, text: "Indentation", isCorrect: true },
      { id: 4, text: "Square brackets []", isCorrect: false },
    ],
  },
];

export const mockUserProgress: UserProgress[] = [
  {
    userId: 1,
    courseId: 1,
    currentLessonId: 102,
    completedLessons: [101],
  },
  {
    userId: 1,
    courseId: 2,
    currentLessonId: 201,
    completedLessons: [],
  },
];
