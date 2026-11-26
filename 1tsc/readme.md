Typescript to JavaScript -> Compiler

TypeScript is JavaScript with an optional type system. You write code in .ts files, and a compiler checks the types and turns the result into ordinary JavaScript that browsers and Node.js can run.

The types help catch certain mistakes before the code runs. For example, in JavaScript:
function greet(name) {
  return "Hello, " + name.toUpperCase();
}

greet(42); // Fails at runtime: 42 has no toUpperCase method

TypeScript can flag that mistake while you’re writing the code:
function greet(name: string): string {
  return "Hello, " + name.toUpperCase();
}

greet(42); // Type error: a number was provided where a string is expected

So TypeScript was “required” only if the project’s tools or conventions required it—for example, if its framework setup, build process, or existing codebase expects TypeScript. JavaScript itself does not require TypeScript, and TypeScript ultimately runs as JavaScript.


//Commands
.run code - 
tsc one.ts
this command makes a javascript file one.js and compile the code to javascript(by default to older versions)

.to change the version- 
tsc one.ts --target es2016

.download config file which stores the different versions or configurations
tsc --init
{tsconfig.json}

.now-
tsc
compiles all the .ts files and forms or convert the code to the specified js module


typescript is superset of javascript
It gives error when the code is not valid in typescript but valid in javascript, but also runs that code and convert it to javascript on compilation. on command tsc, shows where the .ts code violates the rules. (mark 1)

 