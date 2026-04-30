"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { TestQuestion } from "@/components/test/test-question"
import { TestTimer } from "@/components/test/test-timer"
import { TestResults } from "@/components/test/test-results"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, BookOpen, AlertTriangle } from "lucide-react"

const mockTestData = {
  "1": {
    id: "1",
    title: "JavaScript Fundamentals",
    duration: 60,
    questions: [
      {
        question: "What is the correct way to declare a variable in JavaScript?",
        options: ["var myVar = 5;", "variable myVar = 5;", "v myVar = 5;", "declare myVar = 5;"],
        correctAnswer: "var myVar = 5;",
        explanation: "In JavaScript, variables can be declared using var, let, or const keywords.",
      },
      {
        question: "Which method is used to add an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correctAnswer: "push()",
        explanation: "The push() method adds one or more elements to the end of an array and returns the new length.",
      },
      {
        question: 'What does "===" operator do in JavaScript?',
        options: ["Assignment", "Equality without type checking", "Strict equality with type checking", "Not equal"],
        correctAnswer: "Strict equality with type checking",
        explanation: "The === operator checks for strict equality, meaning both value and type must be the same.",
      },
      {
        question: "What is the difference between null and undefined?",
        options: [
          "They are the same",
          "null is assigned, undefined is not initialized",
          "undefined is assigned, null is not initialized",
          "There is no difference",
        ],
        correctAnswer: "null is assigned, undefined is not initialized",
        explanation:
          "null is an assignment value that represents no value, while undefined means a variable has been declared but not assigned a value.",
      },
      {
        question: "Which of the following is NOT a JavaScript data type?",
        options: ["String", "Boolean", "Float", "Object"],
        correctAnswer: "Float",
        explanation: "JavaScript has Number type for all numeric values, not separate Integer and Float types.",
      },
      {
        question: "What does the 'this' keyword refer to in JavaScript?",
        options: ["The current function", "The global object", "The object that owns the method", "The parent object"],
        correctAnswer: "The object that owns the method",
        explanation: "The 'this' keyword refers to the object that is executing the current function.",
      },
      {
        question: "How do you create a function in JavaScript?",
        options: [
          "function = myFunction() {}",
          "function myFunction() {}",
          "create myFunction() {}",
          "def myFunction() {}",
        ],
        correctAnswer: "function myFunction() {}",
        explanation: "Functions in JavaScript are declared using the 'function' keyword followed by the function name.",
      },
      {
        question: "What is the correct way to write a JavaScript array?",
        options: [
          "var colors = 'red', 'green', 'blue'",
          "var colors = (1:'red', 2:'green', 3:'blue')",
          "var colors = ['red', 'green', 'blue']",
          "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')",
        ],
        correctAnswer: "var colors = ['red', 'green', 'blue']",
        explanation: "JavaScript arrays are written with square brackets and comma-separated values.",
      },
      {
        question: "Which event occurs when the user clicks on an HTML element?",
        options: ["onchange", "onclick", "onmouseclick", "onmouseover"],
        correctAnswer: "onclick",
        explanation: "The onclick event occurs when a user clicks on an element.",
      },
      {
        question: "How do you write 'Hello World' in an alert box?",
        options: ["alertBox('Hello World');", "msg('Hello World');", "alert('Hello World');", "msgBox('Hello World');"],
        correctAnswer: "alert('Hello World');",
        explanation: "The alert() method displays an alert box with a specified message and an OK button.",
      },
      {
        question: "How can you add a comment in JavaScript?",
        options: ["'This is a comment", "//This is a comment", "<!--This is a comment-->", "*This is a comment*"],
        correctAnswer: "//This is a comment",
        explanation: "Single-line comments in JavaScript start with //",
      },
      {
        question: "What will the following code return: Boolean(10 > 9)",
        options: ["true", "false", "NaN", "undefined"],
        correctAnswer: "true",
        explanation: "10 is greater than 9, so the expression evaluates to true.",
      },
      {
        question: "Which operator is used to assign a value to a variable?",
        options: ["*", "=", "-", "x"],
        correctAnswer: "=",
        explanation: "The = operator is used for assignment in JavaScript.",
      },
      {
        question:
          "What is the correct JavaScript syntax to change the content of the HTML element below? <p id='demo'>This is a demonstration.</p>",
        options: [
          "document.getElement('p').innerHTML = 'Hello World!';",
          "document.getElementById('demo').innerHTML = 'Hello World!';",
          "#demo.innerHTML = 'Hello World!';",
          "document.getElementByName('p').innerHTML = 'Hello World!';",
        ],
        correctAnswer: "document.getElementById('demo').innerHTML = 'Hello World!';",
        explanation: "getElementById() is used to select an element by its id attribute.",
      },
      {
        question: "Where is the correct place to insert a JavaScript?",
        options: [
          "The <head> section",
          "The <body> section",
          "Both the <head> section and the <body> section are correct",
          "The <footer> section",
        ],
        correctAnswer: "Both the <head> section and the <body> section are correct",
        explanation: "JavaScript can be placed in both the head and body sections of an HTML document.",
      },
      {
        question: "What is the correct syntax for referring to an external script called 'xxx.js'?",
        options: [
          "<script href='xxx.js'>",
          "<script name='xxx.js'>",
          "<script src='xxx.js'>",
          "<script file='xxx.js'>",
        ],
        correctAnswer: "<script src='xxx.js'>",
        explanation: "The src attribute is used to specify the path to an external script file.",
      },
      {
        question: "How do you create a function in JavaScript?",
        options: [
          "function:myFunction() {}",
          "function = myFunction() {}",
          "function myFunction() {}",
          "create myFunction() {}",
        ],
        correctAnswer: "function myFunction() {}",
        explanation: "Functions are declared using the function keyword followed by the function name.",
      },
      {
        question: "How do you call a function named 'myFunction'?",
        options: ["call function myFunction()", "call myFunction()", "myFunction()", "Call.myFunction()"],
        correctAnswer: "myFunction()",
        explanation: "Functions are called by writing the function name followed by parentheses.",
      },
      {
        question: "How to write an IF statement in JavaScript?",
        options: ["if i == 5 then", "if i = 5 then", "if (i == 5)", "if i = 5"],
        correctAnswer: "if (i == 5)",
        explanation: "IF statements in JavaScript use the syntax: if (condition)",
      },
      {
        question: "How to write an IF statement for executing some code if 'i' is NOT equal to 5?",
        options: ["if (i <> 5)", "if i =! 5 then", "if (i != 5)", "if i not = 5"],
        correctAnswer: "if (i != 5)",
        explanation: "The != operator is used to check if values are not equal.",
      },
      {
        question: "How does a WHILE loop start?",
        options: ["while i = 1 to 10", "while (i <= 10; i++)", "while (i <= 10)", "while i <= 10"],
        correctAnswer: "while (i <= 10)",
        explanation: "WHILE loops start with the while keyword followed by a condition in parentheses.",
      },
      {
        question: "How does a FOR loop start?",
        options: ["for (i = 0; i <= 5)", "for i = 1 to 5", "for (i <= 5; i++)", "for (i = 0; i <= 5; i++)"],
        correctAnswer: "for (i = 0; i <= 5; i++)",
        explanation: "FOR loops have three parts: initialization, condition, and increment/decrement.",
      },
      {
        question: "How can you add a comment in JavaScript?",
        options: ["'This is a comment", "//This is a comment", "<!--This is a comment-->", "*This is a comment*"],
        correctAnswer: "//This is a comment",
        explanation: "Single-line comments in JavaScript start with //",
      },
      {
        question: "JavaScript is the same as Java.",
        options: ["true", "false"],
        correctAnswer: "false",
        explanation: "JavaScript and Java are completely different programming languages.",
      },
      {
        question: "How do you round the number 7.25, to the nearest integer?",
        options: ["rnd(7.25)", "Math.round(7.25)", "Math.rnd(7.25)", "round(7.25)"],
        correctAnswer: "Math.round(7.25)",
        explanation: "Math.round() rounds a number to the nearest integer.",
      },
    ],
  },
  "2": {
    id: "2",
    title: "React Advanced Concepts",
    duration: 75,
    questions: [
      {
        question: "What is the purpose of useEffect hook in React?",
        options: ["State management", "Side effects and lifecycle", "Component rendering", "Event handling"],
        correctAnswer: "Side effects and lifecycle",
        explanation:
          "useEffect is used to perform side effects in functional components, similar to lifecycle methods in class components.",
      },
      {
        question: "Which hook is used for performance optimization in React?",
        options: ["useState", "useEffect", "useMemo", "useContext"],
        correctAnswer: "useMemo",
        explanation: "useMemo is used to memoize expensive calculations and prevent unnecessary re-computations.",
      },
      {
        question: "What is JSX?",
        options: ["A JavaScript library", "A syntax extension for JavaScript", "A CSS framework", "A database"],
        correctAnswer: "A syntax extension for JavaScript",
        explanation: "JSX is a syntax extension for JavaScript that allows you to write HTML-like code in JavaScript.",
      },
      {
        question: "What is the virtual DOM?",
        options: [
          "A copy of the real DOM kept in memory",
          "A new version of HTML",
          "A JavaScript framework",
          "A CSS technique",
        ],
        correctAnswer: "A copy of the real DOM kept in memory",
        explanation:
          "The virtual DOM is a JavaScript representation of the actual DOM kept in memory and synced with the real DOM.",
      },
      {
        question: "What is a React component?",
        options: ["A JavaScript function or class", "An HTML element", "A CSS rule", "A database table"],
        correctAnswer: "A JavaScript function or class",
        explanation:
          "React components are JavaScript functions or classes that return JSX to describe what should appear on the screen.",
      },
      {
        question: "What is the difference between state and props?",
        options: [
          "No difference",
          "State is mutable, props are immutable",
          "Props are mutable, state is immutable",
          "Both are mutable",
        ],
        correctAnswer: "State is mutable, props are immutable",
        explanation:
          "State is internal and controlled by the component itself, while props are external and controlled by whatever renders the component.",
      },
      {
        question: "What is the purpose of keys in React lists?",
        options: ["Styling", "Performance optimization", "Event handling", "State management"],
        correctAnswer: "Performance optimization",
        explanation:
          "Keys help React identify which items have changed, are added, or are removed, improving performance.",
      },
      {
        question: "What is React Router used for?",
        options: ["State management", "API calls", "Navigation between pages", "Styling components"],
        correctAnswer: "Navigation between pages",
        explanation: "React Router is a library for handling navigation and routing in React applications.",
      },
      {
        question: "What is the Context API used for?",
        options: [
          "Making API calls",
          "Sharing state across components",
          "Styling components",
          "Performance optimization",
        ],
        correctAnswer: "Sharing state across components",
        explanation:
          "Context API allows you to share state between components without passing props down manually at every level.",
      },
      {
        question: "What is a higher-order component (HOC)?",
        options: [
          "A component with more props",
          "A function that takes a component and returns a new component",
          "A component with more state",
          "A component with better performance",
        ],
        correctAnswer: "A function that takes a component and returns a new component",
        explanation:
          "HOCs are a pattern for reusing component logic by wrapping components with additional functionality.",
      },
      {
        question: "What is the purpose of useCallback hook?",
        options: ["State management", "Memoizing functions", "Side effects", "Context management"],
        correctAnswer: "Memoizing functions",
        explanation:
          "useCallback returns a memoized version of the callback that only changes if one of the dependencies has changed.",
      },
      {
        question: "What is the difference between useEffect and useLayoutEffect?",
        options: [
          "No difference",
          "useLayoutEffect runs synchronously after DOM mutations",
          "useEffect runs synchronously",
          "useLayoutEffect is deprecated",
        ],
        correctAnswer: "useLayoutEffect runs synchronously after DOM mutations",
        explanation: "useLayoutEffect runs synchronously after all DOM mutations but before the browser paints.",
      },
      {
        question: "What is React.memo used for?",
        options: ["State management", "Memoizing components", "API calls", "Event handling"],
        correctAnswer: "Memoizing components",
        explanation:
          "React.memo is a higher order component that memoizes the result and skips rendering if props haven't changed.",
      },
      {
        question: "What is the purpose of useReducer hook?",
        options: ["API calls", "Complex state management", "Performance optimization", "Event handling"],
        correctAnswer: "Complex state management",
        explanation: "useReducer is used for managing complex state logic in functional components, similar to Redux.",
      },
      {
        question: "What is prop drilling?",
        options: [
          "A performance optimization technique",
          "Passing props through multiple component levels",
          "A debugging method",
          "A testing strategy",
        ],
        correctAnswer: "Passing props through multiple component levels",
        explanation:
          "Prop drilling refers to the process of passing data from a parent component down to deeply nested child components.",
      },
      {
        question: "What is the purpose of React.Fragment?",
        options: [
          "State management",
          "Grouping elements without extra DOM nodes",
          "Performance optimization",
          "Event handling",
        ],
        correctAnswer: "Grouping elements without extra DOM nodes",
        explanation: "React.Fragment allows you to group multiple elements without adding extra nodes to the DOM.",
      },
      {
        question: "What is the difference between controlled and uncontrolled components?",
        options: [
          "No difference",
          "Controlled components have their state managed by React",
          "Uncontrolled components have their state managed by React",
          "Both are the same",
        ],
        correctAnswer: "Controlled components have their state managed by React",
        explanation:
          "Controlled components have their form data handled by React state, while uncontrolled components store their data in the DOM.",
      },
      {
        question: "What is the purpose of useRef hook?",
        options: [
          "State management",
          "Accessing DOM elements directly",
          "Performance optimization",
          "Context management",
        ],
        correctAnswer: "Accessing DOM elements directly",
        explanation:
          "useRef returns a mutable ref object that can be used to access DOM elements directly or store mutable values.",
      },
      {
        question: "What is the difference between class components and functional components?",
        options: [
          "No difference",
          "Class components use ES6 classes, functional components use functions",
          "Functional components use ES6 classes",
          "Class components are deprecated",
        ],
        correctAnswer: "Class components use ES6 classes, functional components use functions",
        explanation:
          "Class components are ES6 classes that extend React.Component, while functional components are JavaScript functions.",
      },
      {
        question: "What is the purpose of componentDidMount in class components?",
        options: [
          "Render the component",
          "Handle events",
          "Perform side effects after component mounts",
          "Update state",
        ],
        correctAnswer: "Perform side effects after component mounts",
        explanation:
          "componentDidMount is called after the component is mounted and is commonly used for API calls and subscriptions.",
      },
      {
        question: "What is the equivalent of componentDidMount in functional components?",
        options: ["useState", "useEffect with empty dependency array", "useCallback", "useMemo"],
        correctAnswer: "useEffect with empty dependency array",
        explanation:
          "useEffect with an empty dependency array runs once after the component mounts, similar to componentDidMount.",
      },
      {
        question: "What is the purpose of shouldComponentUpdate?",
        options: ["Update state", "Optimize rendering performance", "Handle events", "Make API calls"],
        correctAnswer: "Optimize rendering performance",
        explanation:
          "shouldComponentUpdate allows you to control whether a component should re-render based on props or state changes.",
      },
      {
        question: "What is the React Developer Tools?",
        options: ["A code editor", "A browser extension for debugging React", "A testing framework", "A build tool"],
        correctAnswer: "A browser extension for debugging React",
        explanation:
          "React Developer Tools is a browser extension that allows you to inspect React component hierarchies and state.",
      },
      {
        question: "What is the purpose of error boundaries in React?",
        options: [
          "Handle JavaScript errors in component tree",
          "Optimize performance",
          "Manage state",
          "Handle events",
        ],
        correctAnswer: "Handle JavaScript errors in component tree",
        explanation:
          "Error boundaries are React components that catch JavaScript errors anywhere in their child component tree.",
      },
      {
        question: "What is the difference between React and ReactDOM?",
        options: [
          "No difference",
          "React is the core library, ReactDOM handles DOM rendering",
          "ReactDOM is deprecated",
          "React handles DOM, ReactDOM handles components",
        ],
        correctAnswer: "React is the core library, ReactDOM handles DOM rendering",
        explanation:
          "React is the core library for building components, while ReactDOM provides DOM-specific methods for rendering React components.",
      },
    ],
  },
}

interface TestPageProps {
  params: {
    id: string
  }
}

export default function TestPage({ params }: TestPageProps) {
  const router = useRouter()
  const [testStarted, setTestStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [testCompleted, setTestCompleted] = useState(false)
  const [testResults, setTestResults] = useState<any>(null)
  const [startTime, setStartTime] = useState<Date | null>(null)

  const testData = mockTestData[params.id as keyof typeof mockTestData]

  useEffect(() => {
    if (!testData) {
      router.push("/dashboard/tests")
    }
  }, [testData, router])

  if (!testData) {
    return <div>Test not found</div>
  }

  const handleStartTest = () => {
    setTestStarted(true)
    setStartTime(new Date())
    setAnswers(new Array(testData.questions.length).fill(""))
  }

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = answer
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < testData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      handleSubmitTest()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleTimeUp = () => {
    handleSubmitTest()
  }

  const handleSubmitTest = () => {
    const endTime = new Date()
    const timeTaken = startTime ? Math.floor((endTime.getTime() - startTime.getTime()) / 1000) : 0

    const results = testData.questions.map((question, index) => ({
      question: question.question,
      userAnswer: answers[index] || "Not answered",
      correctAnswer: question.correctAnswer,
      isCorrect: answers[index] === question.correctAnswer,
      explanation: question.explanation,
    }))

    const correctAnswers = results.filter((r) => r.isCorrect).length
    const score = Math.round((correctAnswers / testData.questions.length) * 100)
    const passed = score >= 60

    const formatTime = (seconds: number) => {
      const mins = Math.floor(seconds / 60)
      const secs = seconds % 60
      return `${mins}m ${secs}s`
    }

    setTestResults({
      testId: params.id,
      testTitle: testData.title,
      score,
      totalQuestions: testData.questions.length,
      correctAnswers,
      timeSpent: timeTaken,
      timeTaken: formatTime(timeTaken),
      passed,
      questions: results,
    })

    setTestCompleted(true)
  }

  if (testCompleted && testResults) {
    return <TestResults {...testResults} />
  }

  if (!testStarted) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">{testData.title}</CardTitle>
            <div className="flex justify-center gap-4 mt-4">
              <Badge variant="outline" className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {testData.duration} minutes
              </Badge>
              <Badge variant="outline" className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                {testData.questions.length} questions
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-yellow-800 dark:text-yellow-300 mb-2">Test Instructions</h3>
                  <ul className="text-sm text-yellow-700 dark:text-yellow-400 space-y-1">
                    <li>• You have {testData.duration} minutes to complete this test</li>
                    <li>• Each question has only one correct answer</li>
                    <li>• You can navigate between questions using Previous/Next buttons</li>
                    <li>• The test will auto-submit when time runs out</li>
                    <li>• You need 60% or higher to pass</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button onClick={handleStartTest} size="lg" className="bg-primary hover:bg-primary/90 px-8">
                Start Test
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Test Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{testData.title}</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Question {currentQuestion + 1} of {testData.questions.length}
          </p>
        </div>
        <TestTimer duration={testData.duration} onTimeUp={handleTimeUp} isActive={testStarted && !testCompleted} />
      </div>

      {/* Test Question */}
      <TestQuestion
        questionNumber={currentQuestion + 1}
        totalQuestions={testData.questions.length}
        question={testData.questions[currentQuestion].question}
        options={testData.questions[currentQuestion].options}
        selectedAnswer={answers[currentQuestion]}
        onAnswerSelect={handleAnswerSelect}
        onNext={handleNext}
        onPrevious={handlePrevious}
        isFirst={currentQuestion === 0}
        isLast={currentQuestion === testData.questions.length - 1}
      />
    </div>
  )
}
