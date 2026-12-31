---
id: javascript-interview
name: JavaScript Interview
exam-questions: 11, 13, 10, 6
exam-minutes: 55
pass-percent: 70
---

# JavaScript Interview: Questions and Answers

83 multiple-choice coding questions. Pick your answer, then click **Show answer** to check it. The open questions from the same source are in [interview/javascript.md](interview/javascript.md).

## Contents

- [Domain 1: Types, Operators, and Coercion](#domain-1-types-operators-and-coercion) (22 questions)
- [Domain 2: Functions, Scope, and Hoisting](#domain-2-functions-scope-and-hoisting) (28 questions)
- [Domain 3: Objects, Classes, and Arrays](#domain-3-objects-classes-and-arrays) (20 questions)
- [Domain 4: Async and Generators](#domain-4-async-and-generators) (13 questions)

## About this file

- **Original source:** [javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) by Sudheer Jonna ([version used](https://github.com/sudheerj/javascript-interview-questions/tree/698de06ad5d9eb2eeb7dfff7f7c448d039a21998), 20 August 2026).
- **No licence:** the source does not state one, so the author keeps all rights. Collected for personal study. Get the author's permission before publishing or selling anything that contains these questions.
- The questions were sorted into four domains and renumbered, and their titles were tidied. The original number is under each answer.
- The code was run in Node.js 24 to check the answers. Two were wrong and are corrected here (original exercises 26 and 31), and notes were added where the original explanation is incomplete or the result depends on where the code runs.
- Unless a question says otherwise, assume a normal browser script, not a module and not strict mode.

## Domain 1: Types, Operators, and Coercion

### 1. What is the output of the equality check below?

```javascript
console.log(0.1 + 0.2 === 0.3);
```

- A. false
- B. true

<details><summary>Show answer</summary>

**Answer: A. false**

This is due to the float point math problem. Since the floating point numbers are encoded in binary format, the addition operations on them lead to rounding errors. Hence, the comparison of floating points doesn't give expected results.
You can find more details about the explanation here <https://0.30000000000000004.com/>

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 4_

</details>

### 2. What is the output of the code below?

```javascript
var y = 1;
if (function f() {}) {
  y += typeof f;
}
console.log(y);
```

- A. 1function
- B. 1object
- C. ReferenceError
- D. 1undefined

<details><summary>Show answer</summary>

**Answer: D. 1undefined**

The main points in the above code snippets are,

1. You can see function expression instead function declaration inside if statement. So it always returns true.
2. Since it is not declared(or assigned) anywhere, f is undefined and typeof f is undefined too.

In other words, it is same as

```javascript
var y = 1;
if ("foo") {
  y += typeof f;
}
console.log(y);
```

**Note:** It returns 1object for MS Edge browser

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 5_

</details>

### 3. What is the output of the code below?

```javascript
console.log(1 < 2 < 3);
console.log(3 > 2 > 1);
```

- A. true, true
- B. true, false
- C. SyntaxError, SyntaxError
- D. false, false

<details><summary>Show answer</summary>

**Answer: B. true, false**

The important point is that if the statement contains the same operators(e.g, < or >) then it can be evaluated from left to right.
The first statement follows the below order,

1. console.log(1 < 2 < 3);
2. console.log(true < 3);
3. console.log(1 < 3); // True converted as `1` during comparison
4. True

Whereas the second statement follows the below order,

1. console.log(3 > 2 > 1);
2. console.log(true > 1);
3. console.log(1 > 1); // False converted as `0` during comparison
4. False

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 10_

</details>

### 4. What is the output of the code below?

```javascript
console.log(String.prototype.trimLeft.name === "trimLeft");
console.log(String.prototype.trimLeft.name === "trimStart");
```

- A. True, False
- B. False, True

<details><summary>Show answer</summary>

**Answer: B. False, True**

In order to be consistent with functions like `String.prototype.padStart`, the standard method name for trimming the whitespaces is considered as `trimStart`. Due to web web compatibility reasons, the old method name 'trimLeft' still acts as an alias for 'trimStart'. Hence, the prototype for 'trimLeft' is always 'trimStart'

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 14_

</details>

### 5. What is the output of the code below?

```javascript
console.log(Math.max());
```

- A. undefined
- B. Infinity
- C. 0
- D. -Infinity

<details><summary>Show answer</summary>

**Answer: D. -Infinity**

-Infinity is the initial comparant because almost every other value is bigger. So when no arguments are provided, -Infinity is going to be returned.
**Note:** Zero number of arguments is a valid case.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 15_

</details>

### 6. What is the output of the code below?

```javascript
console.log(10 == [10]);
console.log(10 == [[[[[[[10]]]]]]]);
```

- A. True, True
- B. True, False
- C. False, False
- D. False, True

<details><summary>Show answer</summary>

**Answer: A. True, True**

As per the comparison algorithm in the ECMAScript specification(ECMA-262), the above expression converted into JS as below

```javascript
10 === Number([10].valueOf().toString()); // 10
```

So it doesn't matter about number brackets([]) around the number, it is always converted to a number in the expression.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 16_

</details>

### 7. What is the output of the code below?

```javascript
console.log(10 + "10");
console.log(10 - "10");
```

- A. 20, 0
- B. 1010, 0
- C. 1010, 10-10
- D. NaN, NaN

<details><summary>Show answer</summary>

**Answer: B. 1010, 0**

The concatenation operator(+) is applicable for both number and string types. So if any operand is string type then both operands concatenated as strings. Whereas subtract(-) operator tries to convert the operands as number type.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 17_

</details>

### 8. What is the output of the code below?

```javascript
console.log([0] == false);
if ([0]) {
  console.log("I'm True");
} else {
  console.log("I'm False");
}
```

- A. True, I'm True
- B. True, I'm False
- C. False, I'm True
- D. False, I'm False

<details><summary>Show answer</summary>

**Answer: A. True, I'm True**

In comparison operators, the expression `[0]` converted to Number([0].valueOf().toString()) which is resolved to false. Whereas `[0]` just becomes a truthy value without any conversion because there is no comparison operator.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 18_

</details>

### 9. What is the output of the code below?

```javascript
console.log([1, 2] + [3, 4]);
```

- A. `[1,2,3,4]`
- B. `[1,2][3,4]`
- C. SyntaxError
- D. 1,23,4

<details><summary>Show answer</summary>

**Answer: D. 1,23,4**

The + operator is not meant or defined for arrays. So it converts arrays into strings and concatenates them.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 19_

</details>

### 10. What is the output of the code below?

```javascript
console.log(NaN === NaN);
```

- A. True
- B. False

<details><summary>Show answer</summary>

**Answer: B. False**

JavaScript follows IEEE 754 spec standards. As per this spec, NaNs are never equal for floating-point numbers.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 21_

</details>

### 11. What is the output of the code below?

```javascript
let numbers = [1, 2, 3, 4, NaN];
console.log(numbers.indexOf(NaN));
```

- A. 4
- B. NaN
- C. SyntaxError
- D. -1

<details><summary>Show answer</summary>

**Answer: D. -1**

The `indexOf` uses strict equality operator(===) internally and `NaN === NaN` evaluates to false. Since indexOf won't be able to find NaN inside an array, it returns -1 always.
But you can use `Array.prototype.findIndex` method to find out the index of NaN in an array or You can use `Array.prototype.includes` to check if NaN is present in an array or not.

```javascript
let numbers = [1, 2, 3, 4, NaN];
console.log(numbers.findIndex(Number.isNaN)); // 4

console.log(numbers.includes(NaN)); // true
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 22_

</details>

### 12. What is the output of the code below?

```javascript
const sym1 = Symbol("one");
const sym2 = Symbol("one");

const sym3 = Symbol.for("two");
const sym4 = Symbol.for("two");

console.log(sym1 === sym2, sym3 === sym4);
```

- A. true, true
- B. true, false
- C. false, true
- D. false, false

<details><summary>Show answer</summary>

**Answer: C. false, true**

Symbol follows below conventions,

1. Every symbol value returned from Symbol() is unique irrespective of the optional string.
2. `Symbol.for()` function creates a symbol in a global symbol registry list. But it doesn't necessarily create a new symbol on every call, it checks first if a symbol with the given key is already present in the registry and returns the symbol if it is found. Otherwise a new symbol created in the registry.

**Note:** The symbol description is just useful for debugging purposes.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 30_

</details>

### 13. What is the output of the code below?

```javascript
const sym1 = new Symbol("one");
console.log(sym1);
```

- A. TypeError
- B. one
- C. `Symbol('one')`
- D. Symbol

<details><summary>Show answer</summary>

**Answer: A. TypeError**

> The original option A said `SyntaxError`. The code throws a `TypeError`, as the explanation says, so the option was corrected.

`Symbol` is a just a standard function and not an object constructor(unlike other primitives new Boolean, new String and new Number). So if you try to call it with the new operator will result in a TypeError

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 31_

</details>

### 14. What is the output of the code below?

```javascript
let myNumber = 100;
let myString = "100";

if (!typeof myNumber === "string") {
  console.log("It is not a string!");
} else {
  console.log("It is a string!");
}

if (!typeof myString === "number") {
  console.log("It is not a number!");
} else {
  console.log("It is a number!");
}
```

- A. SyntaxError
- B. It is not a string!, It is not a number!
- C. It is not a string!, It is a number!
- D. It is a string!, It is a number!

<details><summary>Show answer</summary>

**Answer: D. It is a string!, It is a number!**

The return value of `typeof myNumber` or `typeof myString` is always a truthy value (either "number" or "string"). The ! operator operates on either `typeof myNumber` or `typeof myString`, converting them to boolean values. Since the value of both `!typeof myNumber` and `!typeof myString` is false, the if condition fails, and control goes to else block.

To make the ! operator operate on the equality expression, one needs to add parentheses:

```
if (!(typeof myNumber === "string"))
```

Or simply use the inequality operator:

```
if (typeof myNumber !== "string")
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 32_

</details>

### 15. What is the output of the code below?

```javascript
console.log(
  JSON.stringify({ myArray: ["one", undefined, function () {}, Symbol("")] })
);
console.log(
  JSON.stringify({ [Symbol.for("one")]: "one" }, [Symbol.for("one")])
);
```

- A. `{"myArray":['one', undefined, {}, Symbol]}, {}`
- B. `{"myArray":['one', null,null,null]}, {}`
- C. `{"myArray":['one', null,null,null]}, "{ [Symbol.for('one')]: 'one' }, [Symbol.for('one')]"`
- D. `{"myArray":['one', undefined, function(){}, Symbol('')]}, {}`

<details><summary>Show answer</summary>

**Answer: B. `{"myArray":['one', null,null,null]}, {}`**

The symbols has below constraints,

1. The undefined, Functions, and Symbols are not valid JSON values. So those values are either omitted (in an object) or changed to null (in an array). Hence, it returns null values for the value array.
2. All Symbol-keyed properties will be completely ignored. Hence it returns an empty object({}).

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 33_

</details>

### 16. What is the output of the code below?

```javascript
const num = 0o38;
console.log(num);
```

- A. SyntaxError
- B. 38

<details><summary>Show answer</summary>

**Answer: A. SyntaxError**

> Older literals without the `o`, such as `038`, are the ones read as decimal numbers, and only outside strict mode.

If you use an invalid number(outside of 0-7 range) in the octal literal, JavaScript will throw a SyntaxError. In ES5, it treats the octal literal as a decimal number.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 48_

</details>

### 17. What is the output of the code below?

```javascript
console.log("🙂" === "🙂");
```

- A. false
- B. true

<details><summary>Show answer</summary>

**Answer: B. true**

Emojis are unicodes and the unicode for smile symbol is "U+1F642". The unicode comparison of same emojies is equivalent to string comparison. Hence, the output is always true.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 53_

</details>

### 18. What is the output of the code below?

```javascript
console.log(typeof typeof typeof true);
```

- A. string
- B. boolean
- C. NaN
- D. number

<details><summary>Show answer</summary>

**Answer: A. string**

The typeof operator on any primitive returns a string value. So even if you apply the chain of typeof operators on the return value, it is always string.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 54_

</details>

### 19. What is the output of the code below?

```javascript
let zero = new Number(0);

if (zero) {
  console.log("If");
} else {
  console.log("Else");
}
```

- A. If
- B. Else
- C. NaN
- D. SyntaxError

<details><summary>Show answer</summary>

**Answer: A. If**

1. The type of operator on new Number always returns object. i.e, typeof new Number(0) --> object.
2. Objects are always truthy in if block

Hence the above code block always goes to if section.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 55_

</details>

### 20. What is the output of the code below in non strict mode?

```javascript
let msg = "Good morning!!";

msg.name = "John";

console.log(msg.name);
```

- A. `""`
- B. Error
- C. John
- D. Undefined

<details><summary>Show answer</summary>

**Answer: D. Undefined**

It returns undefined for non-strict mode and returns Error for strict mode. In non-strict mode, the wrapper object is going to be created and get the mentioned property. But the object get disappeared after accessing the property in next line.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 55 (second)_

</details>

### 21. What is the output of the code below?

```javascript
let arr = [1, 2, 3];
let str = "1,2,3";

console.log(arr == str);
```

- A. false
- B. Error
- C. true

<details><summary>Show answer</summary>

**Answer: C. true**

Arrays have their own implementation of `toString` method that returns a comma-separated list of elements. So the above code snippet returns true. In order to avoid conversion of array type, we should use === for comparison.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 58_

</details>

### 22. What is the output of the code below?

```javascript
const a = new Number(10);
const b = 10;
console.log(a === b);
```

- A. False
- B. True

<details><summary>Show answer</summary>

**Answer: A. False**

Eventhough both variables `a` and `b` refer a number value, the first declaration is based on constructor function and the type of the variable is going to be `object` type. Whereas the second declaration is primitive assignment with a number and the type is `number` type. Hence, the equality operator `===` will output `false` value.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 75_

</details>

## Domain 2: Functions, Scope, and Hoisting

### 23. What is the output of the code below?

```javascript
var car = new Vehicle("Honda", "white", "2010", "UK");
console.log(car);

function Vehicle(model, color, year, country) {
  this.model = model;
  this.color = color;
  this.year = year;
  this.country = country;
}
```

- A. Undefined
- B. ReferenceError
- C. null
- D. `{model: "Honda", color: "white", year: "2010", country: "UK"}`

<details><summary>Show answer</summary>

**Answer: D. `{model: "Honda", color: "white", year: "2010", country: "UK"}`**

The function declarations are hoisted similar to any variables. So the placement for `Vehicle` function declaration doesn't make any difference.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 1_

</details>

### 24. What is the output of the code below?

```javascript
function foo() {
  let x = (y = 0);
  x++;
  y++;
  return x;
}

console.log(foo(), typeof x, typeof y);
```

- A. 1, undefined and undefined
- B. ReferenceError: X is not defined
- C. 1, undefined and number
- D. 1, number and number

<details><summary>Show answer</summary>

**Answer: C. 1, undefined and number**

Of course the return value of `foo()` is 1 due to the increment operator. But the statement `let x = y = 0` declares a local variable x. Whereas y declared as a global variable accidentally. This statement is equivalent to,

```javascript
let x;
window.y = 0;
x = window.y;
```

Since the block scoped variable x is undefined outside of the function, the type will be undefined too. Whereas the global variable `y` is available outside the function, the value is 0 and type is number.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 2_

</details>

### 25. What is the output of the code below?

```javascript
function foo() {
  return;
  {
    message: "Hello World";
  }
}
console.log(foo());
```

- A. Hello World
- B. `Object {message: "Hello World"}`
- C. Undefined
- D. SyntaxError

<details><summary>Show answer</summary>

**Answer: C. Undefined**

This is a semicolon issue. Normally semicolons are optional in JavaScript. So if there are any statements(in this case, return) missing semicolon, it is automatically inserted immediately. Hence, the function returned as undefined.

Whereas if the opening curly brace is along with the return keyword then the function is going to be returned as expected.

```javascript
function foo() {
  return {
    message: "Hello World",
  };
}
console.log(foo()); // {message: "Hello World"}
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 6_

</details>

### 26. What is the output of the code below in non-strict mode?

```javascript
function printNumbers(first, second, first) {
  console.log(first, second, first);
}
printNumbers(1, 2, 3);
```

- A. 1, 2, 3
- B. 3, 2, 3
- C. SyntaxError: Duplicate parameter name not allowed in this context
- D. 1, 2, 1

<details><summary>Show answer</summary>

**Answer: B. 3, 2, 3**

In non-strict mode, the regular JavaScript functions allow duplicate named parameters. The above code snippet has duplicate parameters on 1st and 3rd parameters.
The value of the first parameter is mapped to the third argument which is passed to the function. Hence, the 3rd argument overrides the first parameter.

**Note:** In strict mode, duplicate parameters will throw a Syntax Error.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 11_

</details>

### 27. What is the output of the code below?

```javascript
const printNumbersArrow = (first, second, first) => {
  console.log(first, second, first);
};
printNumbersArrow(1, 2, 3);
```

- A. 1, 2, 3
- B. 3, 2, 3
- C. SyntaxError: Duplicate parameter name not allowed in this context
- D. 1, 2, 1

<details><summary>Show answer</summary>

**Answer: C. SyntaxError: Duplicate parameter name not allowed in this context**

Unlike regular functions, the arrow functions doesn't not allow duplicate parameters in either strict or non-strict mode. So you can see `SyntaxError` in the console.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 12_

</details>

### 28. What is the output of the code below?

```javascript
const arrowFunc = () => arguments.length;
console.log(arrowFunc(1, 2, 3));
```

- A. ReferenceError: arguments is not defined
- B. 3
- C. undefined
- D. null

<details><summary>Show answer</summary>

**Answer: A. ReferenceError: arguments is not defined**

Arrow functions do not have an `arguments, super, this, or new.target` bindings. So any reference to `arguments` variable tries to resolve to a binding in a lexically enclosing environment. In this case, the arguments variable is not defined outside of the arrow function. Hence, you will receive a reference error.

Where as the normal function provides the number of arguments passed to the function

```javascript
const func = function () {
  return arguments.length;
};
console.log(func(1, 2, 3));
```

But If you still want to use an arrow function then rest operator on arguments provides the expected arguments

```javascript
const arrowFunc = (...args) => args.length;
console.log(arrowFunc(1, 2, 3));
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 13_

</details>

### 29. What is the output of the code below?

```javascript
function area({ length = 10, width = 20 }) {
  console.log(length * width);
}

area();
```

- A. 200
- B. Error
- C. undefined
- D. 0

<details><summary>Show answer</summary>

**Answer: B. Error**

If you leave out the right-hand side assignment for the destructuring object, the function will look for at least one argument to be supplied when invoked. Otherwise you will receive an error `Error: Cannot read property 'length' of undefined` as mentioned above.

You can avoid the error with either of the below changes,

1. **Pass at least an empty object:**

```javascript
function area({ length = 10, width = 20 }) {
  console.log(length * width);
}

area({});
```

2. **Assign default empty object:**

```javascript
function area({ length = 10, width = 20 } = {}) {
  console.log(length * width);
}

area();
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 37_

</details>

### 30. What is the output of the code below?

```javascript
function checkType(num = 1) {
  console.log(typeof num);
}

checkType();
checkType(undefined);
checkType("");
checkType(null);
```

- A. number, undefined, string, object
- B. undefined, undefined, string, object
- C. number, number, string, object
- D. number, number, number, number

<details><summary>Show answer</summary>

**Answer: C. number, number, string, object**

If the function argument is set implicitly(not passing argument) or explicitly to undefined, the value of the argument is the default parameter. Whereas for other falsy values('' or null), the value of the argument is passed as a parameter.

Hence, the result of function calls categorized as below,

1. The first two function calls logs number type since the type of default value is number
2. The type of '' and null values are string and object type respectively.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 39_

</details>

### 31. What is the output of the code below?

```javascript
function add(item, items = []) {
  items.push(item);
  return items;
}

console.log(add("Orange"));
console.log(add("Apple"));
```

- A. `['Orange'], ['Orange', 'Apple']`
- B. `['Orange'], ['Apple']`

<details><summary>Show answer</summary>

**Answer: B. `['Orange'], ['Apple']`**

Since the default argument is evaluated at call time, a new object is created each time the function is called. So in this case, the new array is created and an element pushed to the default empty array.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 40_

</details>

### 32. What is the output of the code below?

```javascript
function greet(greeting, name, message = greeting + " " + name) {
  console.log([greeting, name, message]);
}

greet("Hello", "John");
greet("Hello", "John", "Good morning!");
```

- A. SyntaxError
- B. `['Hello', 'John', 'Hello John'], ['Hello', 'John', 'Good morning!']`

<details><summary>Show answer</summary>

**Answer: B. `['Hello', 'John', 'Hello John'], ['Hello', 'John', 'Good morning!']`**

Since parameters defined earlier are available to later default parameters, this code snippet doesn't throw any error.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 41_

</details>

### 33. What is the output of the code below?

```javascript
function outer(f = inner()) {
  function inner() {
    return "Inner";
  }
}
outer();
```

- A. ReferenceError
- B. Inner

<details><summary>Show answer</summary>

**Answer: A. ReferenceError**

The functions and variables declared in the function body cannot be referred from default value parameter initializers. If you still try to access, it throws a run-time ReferenceError(i.e, `inner` is not defined).

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 42_

</details>

### 34. What is the output of the code below?

```javascript
function myFun(x, y, ...manyMoreArgs) {
  console.log(manyMoreArgs);
}

myFun(1, 2, 3, 4, 5);
myFun(1, 2);
```

- A. `[3, 4, 5], undefined`
- B. SyntaxError
- C. `[3, 4, 5], []`
- D. `[3, 4, 5], [undefined]`

<details><summary>Show answer</summary>

**Answer: C. `[3, 4, 5], []`**

The rest parameter is used to hold the remaining parameters of a function and it becomes an empty array if the argument is not provided.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 43_

</details>

### 35. What is the output of the code below?

```javascript
function Person() {}

Person.prototype.walk = function () {
  return this;
};

Person.run = function () {
  return this;
};

let user = new Person();
let walk = user.walk;
console.log(walk());

let run = Person.run;
console.log(run());
```

- A. undefined, undefined
- B. Person, Person
- C. SyntaxError
- D. Window, Window

<details><summary>Show answer</summary>

**Answer: D. Window, Window**

> This is the result in a normal browser script. In strict mode or in a module, `this` is `undefined`.

When a regular or prototype method is called without a value for **this**, the methods return an initial this value if the value is not undefined. Otherwise global window object will be returned. In our case, the initial `this` value is undefined so both methods return window objects.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 50_

</details>

### 36. What is the output of the code below?

```javascript
let count = 10;

(function innerFunc() {
  if (count === 10) {
    let count = 11;
    console.log(count);
  }
  console.log(count);
})();
```

- A. 11, 10
- B. 11, 11
- C. 10, 11
- D. 10, 10

<details><summary>Show answer</summary>

**Answer: A. 11, 10**

11 and 10 is logged to the console.

The innerFunc is a closure which captures the count variable from the outerscope. i.e, 10. But the conditional has another local variable `count` which overwrites the ourter `count` variable. So the first console.log displays value 11.
Whereas the second console.log logs 10 by capturing the count variable from outerscope.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 56_

</details>

### 37. What is the output of the code below?

```javascript
getMessage();

var getMessage = () => {
  console.log("Good morning");
};
```

- A. Good morning
- B. getMessage is not a function
- C. getMessage is not defined
- D. Undefined

<details><summary>Show answer</summary>

**Answer: B. getMessage is not a function**

Hoisting will move variables and functions to be the top of scope. Even though getMessage is an arrow function the above function will considered as a variable due to it's variable declaration or assignment. So the variables will have undefined value in memory phase and throws an error '`getMessage` is not a function' at the code execution phase.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 59_

</details>

### 38. What is the output of the code below?

```javascript
console
  .log("First line")
  [("a", "b", "c")].forEach((element) => console.log(element));
console.log("Third line");
```

- A. `First line`, then print `a, b, c` in a new line, and finally print `Third line` as next line
- B. `First line`, then print `a, b, c` in a first line, and print `Third line` as next line
- C. Missing semi-colon error
- D. Cannot read properties of undefined

<details><summary>Show answer</summary>

**Answer: D. Cannot read properties of undefined**

> `First line` is still logged before the error.

When JavaScript encounters a line break without a semicolon, the JavaScript parser will automatically add a semicolon based on a set of rules called `Automatic Semicolon Insertion` which determines whether line break as end of statement or not to insert semicolon. But it does not assume a semicolon before square brackets [...]. So the first two lines considered as a single statement as below.

```javascript
console
  .log("First line")
  [("a", "b", "c")].forEach((element) => console.log(element));
```

Hence, there will be **cannot read properties of undefined** error while applying the array square bracket on log function.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 61_

</details>

### 39. What is the output of the code below?

```javascript
var of = ["of"];
for (var of of of) {
  console.log(of);
}
```

- A. of
- B. SyntaxError: Unexpected token of
- C. SyntaxError: Identifier 'of' has already been declared
- D. ReferenceError: of is not defined

<details><summary>Show answer</summary>

**Answer: A. of**

In JavaScript, `of` is not considered as a reserved keyword. So the variable declaration with `of` is accepted and prints the array value `of` using for..of loop.

But if you use reserved keyword such as `in` then there will be a syntax error saying `SyntaxError: Unexpected token in`,

```javascript
var in = ['in'];
for(var in in in) {
  console.log(in[in]);
}
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 63_

</details>

### 40. What is the output of the code below?

```javascript
console.log(name);
console.log(message());
var name = "John";
(function message() {
  console.log("Hello John: Welcome");
});
```

- A. John, Hello John: Welcome
- B. undefined, Hello John, Welcome
- C. Reference error: name is not defined, Reference error: message is not defined
- D. undefined, Reference error: message is not defined

<details><summary>Show answer</summary>

**Answer: D. undefined, Reference error: message is not defined**

> In a browser, `name` already exists on `window`, so the first line may log an empty text instead of `undefined`.

IIFE(Immediately Invoked Function Expression) is just like any other function expression which won't be hoisted. Hence, there will be a reference error for message call.
The behavior would be the same with below function expression of message1,

```javascript
console.log(name);
console.log(message());
var name = 'John';
var message = function () {
   console.log('Hello John: Welcome');
});
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 66_

</details>

### 41. What is the output of the code below?

```javascript
message();

function message() {
  console.log("Hello");
}
function message() {
  console.log("Bye");
}
```

- A. Reference error: message is not defined
- B. Hello
- C. Bye
- D. Compile time error

<details><summary>Show answer</summary>

**Answer: C. Bye**

As part of hoisting, initially JavaScript Engine or compiler will store first function in heap memory but later rewrite or replaces with redefined function content.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 67_

</details>

### 42. What is the output of the code below?

```javascript
var currentCity = "NewYork";

var changeCurrentCity = function () {
  console.log("Current City:", currentCity);
  var currentCity = "Singapore";
  console.log("Current City:", currentCity);
};

changeCurrentCity();
```

- A. NewYork, Singapore
- B. NewYork, NewYork
- C. undefined, Singapore
- D. Singapore, Singapore

<details><summary>Show answer</summary>

**Answer: C. undefined, Singapore**

Due to hositing feature, the variables declared with `var` will have `undefined` value in the creation phase so the outer variable `currentCity` will get same `undefined` value. But after few lines of code JavaScript engine found a new function call(`changeCurrentCity()`) to update the current city with `var` re-declaration. Since each function call will create a new execution context, the same variable will have `undefined` value before the declaration and new value(`Singapore`) after the declaration. Hence, the value `undefined` print first followed by new value `Singapore` in the execution phase.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 68_

</details>

### 43. What is the output of the code below?

```javascript
function second() {
  var message;
  console.log(message);
}

function first() {
  var message = "first";
  second();
  console.log(message);
}

var message = "default";
first();
console.log(message);
```

- A. undefined, first, default
- B. default, default, default
- C. first, first, default
- D. undefined, undefined, undefined

<details><summary>Show answer</summary>

**Answer: A. undefined, first, default**

Each context(global or functional) has it's own variable environment and the callstack of variables in a LIFO order. So you can see the message variable value from second, first functions in an order followed by global context message variable value at the end.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 69_

</details>

### 44. What is the output of the code below?

```javascript
var expressionOne = function functionOne() {
  console.log("functionOne");
};
functionOne();
```

- A. functionOne is not defined
- B. functionOne
- C. `console.log("functionOne")`
- D. undefined

<details><summary>Show answer</summary>

**Answer: A. functionOne is not defined**

The function call `functionOne` is not going to be part of scope chain and it has it's own execution context with the enclosed variable environment. i.e, It won't be accessed from global context. Hence, there will be an error while invoking the function as `functionOne is not defined`.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 70_

</details>

### 45. What is the output of the code below?

```javascript
const user = {
  name: "John",
  eat() {
    console.log(this);
    var eatFruit = function () {
      console.log(this);
    };
    eatFruit();
  },
};
user.eat();
```

- A. `{name: "John", eat: f}, {name: "John", eat: f}`
- B. `Window {...}, Window {...}`
- C. `{name: "John", eat: f}, undefined`
- D. `{name: "John", eat: f}, Window {...}`

<details><summary>Show answer</summary>

**Answer: D. `{name: "John", eat: f}, Window {...}`**

> This is the result in a normal browser script. In strict mode or in a module, the second value is `undefined`.

`this` keyword is dynamic scoped but not lexically scoped . In other words, it doesn't matter where `this` has been written but how it has been invoked really matter. In the above code snippet, the `user` object invokes `eat` function so `this` keyword refers to `user` object but `eatFruit` has been invoked by `eat` function and `this` will have default `Window` object.

The above pit fall fixed by three ways,

1. In ES6, the arrow function will make `this` keyword as lexically scoped. Since the surrounding object of `this` object is `user` object, the `eatFruit` function will contain `user` object for `this` object.

```javascript
const user = {
  name: "John",
  eat() {
    console.log(this);
    var eatFruit = () => {
      console.log(this);
    };
    eatFruit();
  },
};
user.eat();
```

The next two solutions have been used before ES6 introduced.

2.  It is possible create a reference of `this` into a separate variable and use that new variable inplace of `this` keyword inside `eatFruit` function. This is a common practice in jQuery and AngularJS before ES6 introduced.

```javascript
const user = {
  name: "John",
  eat() {
    console.log(this);
    var self = this;
    var eatFruit = () => {
      console.log(self);
    };
    eatFruit();
  },
};
user.eat();
```

3. The `eatFruit` function can bind explicitly with `this` keyword where it refers `Window` object.

```javascript
const user = {
  name: "John",
  eat() {
    console.log(this);
    var eatFruit = function () {
      console.log(this);
    };
    return eatFruit.bind(this);
  },
};
user.eat()();
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 71_

</details>

### 46. What is the output of the code below?

```javascript
function greeting() {
  setTimeout(function () {
    console.log(message);
  }, 5000);
  const message = "Hello, Good morning";
}
greeting();
```

- A. Undefined
- B. Reference error:
- C. Hello, Good morning
- D. null

<details><summary>Show answer</summary>

**Answer: C. Hello, Good morning**

The variable `message` is still treated as closure(since it has been used in inner function) eventhough it has been declared after setTimeout function. The function with in setTimeout function will be sent to WebAPI and the variable declaration executed with in 5 seconds with the assigned value. Hence, the text declared for the variable will be displayed.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 74_

</details>

### 47. What is the type of the function below?

```javascript
function add(a, b) {
  console.log("The input arguments are: ", a, b);
  return a + b;
}
```

- A. Pure function
- B. Impure function

<details><summary>Show answer</summary>

**Answer: B. Impure function**

Eventhough the above function returns the same result for the same arguments(input) that are passed in the function, the `console.log()` statement causes a function to have side effects because it affects the state of an external code. i.e, the `console` object's state and depends on it to perform the job. Hence, the above function considered as impure function.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 76_

</details>

### 48. What is the output of the code below?

```javascript
let a = 10;
if (true) {
  let a = 20;
  console.log(a, "inside");
}
console.log(a, "outside");
```

- A. `20, "inside" and 20, "outside"`
- B. `20, "inside" and 10, "outside"`
- C. `10, "inside" and 10, "outside"`
- D. `10, "inside" and 20, "outside"`

<details><summary>Show answer</summary>

**Answer: B. `20, "inside" and 10, "outside"`**

The variable "a" declared inside "if" has block scope and does not affect the value of the outer "a" variable.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 79_

</details>

### 49. What is the output of the code below?

```javascript
printHello();

printMessage();

function printHello() {
  console.log("Hello");

  function printMessage() {
    console.log("Good day");
  }
}
```

- A. Hello, Good day
- B. Reference Error: printHello is not defined, Reference Error: printMessage is not defined
- C. Reference Error: printHello is not defined, Good day
- D. Hello, Reference Error: printMessage is not defined

<details><summary>Show answer</summary>

**Answer: D. Hello, Reference Error: printMessage is not defined**

The function `printHello` is hoisted to the top of the global scope and prints "Hello" to the console. Even `printMessage` function is hoisted, but it is lifted to the local scope(in "printHello") it was declared in. That is the reason you will endup with reference error for second function call.

But if the second function is invoked in the first function itself, there won't be any reference error.

```javascript
printHello();

function printHello() {
  printMessage();
  console.log("Hello");

  function printMessage() {
    console.log("Good day");
  }
}
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 82_

</details>

### 50. What is the output of the code below?

```javascript
function func(a, b = 2) {
  console.log(arguments.length);
}

func(undefined);
func();
```

- A. 1, 0
- B. 0, 0
- C. 0, 1
- D. 1, 1

<details><summary>Show answer</summary>

**Answer: A. 1, 0**

If a function is called with `undefined`, the `undefined` value is treated as a parameter. But if the function is not passed with any parameters, the `arguments` object doesn't include any argument eventhough the function has default function parameter. Hence, the function invocation with `undefined` has one argument and function call without any arguments has 0 arguments.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 85_

</details>

## Domain 3: Objects, Classes, and Arrays

### 51. What is the output of the code below?

```javascript
var myChars = ["a", "b", "c", "d"];
delete myChars[0];
console.log(myChars);
console.log(myChars[0]);
console.log(myChars.length);
```

- A. `[empty, 'b', 'c', 'd'], empty, 3`
- B. `[null, 'b', 'c', 'd'], empty, 3`
- C. `[empty, 'b', 'c', 'd'], undefined, 4`
- D. `[null, 'b', 'c', 'd'], undefined, 4`

<details><summary>Show answer</summary>

**Answer: C. `[empty, 'b', 'c', 'd'], undefined, 4`**

The `delete` operator will delete the object property but it will not reindex the array or change its length. So the number or elements or length of the array won't be changed.
If you try to print myChars then you can observe that it doesn't set an undefined value, rather the property is removed from the array. The newer versions of Chrome use `empty` instead of `undefined` to make the difference a bit clearer.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 7_

</details>

### 52. What is the output of the code below in the latest Chrome?

```javascript
var array1 = new Array(3);
console.log(array1);

var array2 = [];
array2[2] = 100;
console.log(array2);

var array3 = [, , ,];
console.log(array3);
```

- A. `[undefined × 3], [undefined × 2, 100], [undefined × 3]`
- B. `[empty × 3], [empty × 2, 100], [empty × 3]`
- C. `[null × 3], [null × 2, 100], [null × 3]`
- D. `[], [100], []`

<details><summary>Show answer</summary>

**Answer: B. `[empty × 3], [empty × 2, 100], [empty × 3]`**

The latest chrome versions display `sparse array`(they are filled with holes) using this empty x n notation. Whereas the older versions have undefined x n notation.
**Note:** The latest version of FF displays `n empty slots` notation.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 8_

</details>

### 53. What is the output of the code below?

```javascript
const obj = {
  prop1: function () {
    return 0;
  },
  prop2() {
    return 1;
  },
  ["prop" + 3]() {
    return 2;
  },
};

console.log(obj.prop1());
console.log(obj.prop2());
console.log(obj.prop3());
```

- A. 0, 1, 2
- B. `0, { return 1 }, 2`
- C. `0, { return 1 }, { return 2 }`
- D. 0, 1, undefined

<details><summary>Show answer</summary>

**Answer: A. 0, 1, 2**

ES6 provides method definitions and property shorthands for objects. So both prop2 and prop3 are treated as regular function values.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 9_

</details>

### 54. What is the output of the code below?

```javascript
const numbers = new Set([1, 1, 2, 3, 4]);
console.log(numbers);

const browser = new Set("Firefox");
console.log(browser);
```

- A. `{1, 2, 3, 4}, {"F", "i", "r", "e", "f", "o", "x"}`
- B. `{1, 2, 3, 4}, {"F", "i", "r", "e", "o", "x"}`
- C. `[1, 2, 3, 4], ["F", "i", "r", "e", "o", "x"]`
- D. `{1, 1, 2, 3, 4}, {"F", "i", "r", "e", "f", "o", "x"}`

<details><summary>Show answer</summary>

**Answer: A. `{1, 2, 3, 4}, {"F", "i", "r", "e", "f", "o", "x"}`**

Since `Set` object is a collection of unique values, it won't allow duplicate values in the collection. At the same time, it is case sensitive data structure.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 20_

</details>

### 55. What is the output of the code below?

```javascript
let [a, ...b, c] = [1, 2, 3, 4, 5];
console.log(a, b, c);
```

- A. `1, [2, 3, 4, 5]`
- B. `1, {2, 3, 4, 5}`
- C. SyntaxError
- D. `1, [2, 3, 4]`

<details><summary>Show answer</summary>

**Answer: C. SyntaxError**

When using rest parameters, trailing commas are not allowed and will throw a SyntaxError.
If you remove the trailing comma and last element then it displays 1st answer

```javascript
let [a, ...b] = [1, 2, 3, 4, 5];
console.log(a, b); // 1, [2, 3, 4, 5]
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 23_

</details>

### 56. What is the output of the code below?

```javascript
var set = new Set();
set.add("+0").add("-0").add(NaN).add(undefined).add(NaN);
console.log(set);
```

- A. `Set(4) {"+0", "-0", NaN, undefined}`
- B. `Set(3) {"+0", NaN, undefined}`
- C. `Set(5) {"+0", "-0", NaN, undefined, NaN}`
- D. `Set(4) {"+0", NaN, undefined, NaN}`

<details><summary>Show answer</summary>

**Answer: A. `Set(4) {"+0", "-0", NaN, undefined}`**

> `"+0"` and `"-0"` are strings here, which is why both are kept. For the numbers `+0` and `-0`, a `Set` treats them as the same value.

Set has few exceptions from equality check,

1. All NaN values are equal
2. Both +0 and -0 considered as different values

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 29_

</details>

### 57. What is the output of the code below?

```javascript
class A {
  constructor() {
    console.log(new.target.name);
  }
}

class B extends A {
  constructor() {
    super();
  }
}

new A();
new B();
```

- A. A, A
- B. A, B

<details><summary>Show answer</summary>

**Answer: B. A, B**

Using constructors, `new.target` refers to the constructor (points to the class definition of class which is initialized) that was directly invoked by new. This also applies to the case if the constructor is in a parent class and was delegated from a child constructor.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 34_

</details>

### 58. What is the output of the code below?

```javascript
const [x, ...y, z] = [1, 2, 3, 4];
console.log(x, y, z);
```

- A. `1, [2, 3], 4`
- B. `1, [2, 3, 4], undefined`
- C. `1, [2], 3`
- D. SyntaxError

<details><summary>Show answer</summary>

**Answer: D. SyntaxError**

It throws a syntax error because the rest element should not have a trailing comma. You should always consider using a rest operator as the last element.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 35_

</details>

### 59. What is the output of the code below?

```javascript
const { a: x = 10, b: y = 20 } = { a: 30 };

console.log(x);
console.log(y);
```

- A. 30, 20
- B. 10, 20
- C. 10, undefined
- D. 30, undefined

<details><summary>Show answer</summary>

**Answer: A. 30, 20**

The object property follows below rules,

1. The object properties can be retrieved and assigned to a variable with a different name
2. The property assigned a default value when the retrieved value is `undefined`

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 36_

</details>

### 60. What is the output of the code below?

```javascript
const props = [
  { id: 1, name: "John" },
  { id: 2, name: "Jack" },
  { id: 3, name: "Tom" },
];

const [, , { name }] = props;
console.log(name);
```

- A. Tom
- B. Error
- C. undefined
- D. John

<details><summary>Show answer</summary>

**Answer: A. Tom**

It is possible to combine Array and Object destructuring. In this case, the third element in the array props accessed first followed by name property in the object.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 38_

</details>

### 61. What is the output of the code below?

```javascript
const obj = { key: "value" };
const array = [...obj];
console.log(array);
```

- A. `['key', 'value']`
- B. TypeError
- C. `[]`
- D. `['key']`

<details><summary>Show answer</summary>

**Answer: B. TypeError**

> Plain objects are never iterable. `Object.entries(obj)` turns one into an array.

Spread syntax can be applied only to iterable objects. By default, Objects are not iterable, but they become iterable when used in an Array, or with iterating functions such as `map(), reduce(), and assign()`. If you still try to do it, it still throws `TypeError: obj is not iterable`.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 44_

</details>

### 62. What is the output of the code below?

```javascript
const squareObj = new Square(10);
console.log(squareObj.area);

class Square {
  constructor(length) {
    this.length = length;
  }

  get area() {
    return this.length * this.length;
  }

  set area(value) {
    this.area = value;
  }
}
```

- A. 100
- B. ReferenceError

<details><summary>Show answer</summary>

**Answer: B. ReferenceError**

Unlike function declarations, class declarations are not hoisted. i.e, First You need to declare your class and then access it, otherwise it will throw a ReferenceError "Uncaught ReferenceError: Square is not defined".

**Note:** Class expressions also applies to the same hoisting restrictions of class declarations.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 49_

</details>

### 63. What is the output of the code below?

```javascript
class Vehicle {
  constructor(name) {
    this.name = name;
  }

  start() {
    console.log(`${this.name} vehicle started`);
  }
}

class Car extends Vehicle {
  start() {
    console.log(`${this.name} car started`);
    super.start();
  }
}

const car = new Car("BMW");
console.log(car.start());
```

- A. SyntaxError
- B. BMW vehicle started, BMW car started
- C. BMW car started, BMW vehicle started
- D. BMW car started, BMW car started

<details><summary>Show answer</summary>

**Answer: C. BMW car started, BMW vehicle started**

> The code also logs `undefined` at the end, because `start()` returns nothing.

The super keyword is used to call methods of a superclass. Unlike other languages the super invocation doesn't need to be a first statement. i.e, The statements will be executed in the same order of code.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 51_

</details>

### 64. What is the output of the code below?

```javascript
const USER = { age: 30 };
USER.age = 25;
console.log(USER.age);
```

- A. 30
- B. 25
- C. Uncaught TypeError
- D. SyntaxError

<details><summary>Show answer</summary>

**Answer: B. 25**

Even though we used constant variables, the content of it is an object and the object's contents (e.g properties) can be altered. Hence, the change is going to be valid in this case.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 52_

</details>

### 65. What is the output of the code below?

```javascript
const numbers = [11, 25, 31, 23, 33, 18, 200];
numbers.sort();
console.log(numbers);
```

- A. `[11, 18, 23, 25, 31, 33, 200]`
- B. `[11, 18, 200, 23, 25, 31, 33]`
- C. `[11, 25, 31, 23, 33, 18, 200]`
- D. Cannot sort numbers

<details><summary>Show answer</summary>

**Answer: B. `[11, 18, 200, 23, 25, 31, 33]`**

By default, the sort method sorts elements alphabetically. This is because elemented converted to strings and strings compared in UTF-16 code units order. Hence, you will see the above numbers not sorted as expected. In order to sort numerically just supply a comparator function which handles numeric sorts.

```javascript
const numbers = [11, 25, 31, 23, 33, 18, 200];
numbers.sort((a, b) => a - b);
console.log(numbers);
```

**Note:** Sort() method changes the original array.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 64_

</details>

### 66. What is the output of the code below?

```javascript
let message = "Hello World!";
message[0] = "J";
console.log(message);

let name = "John";
name = name + " Smith";
console.log(name);
```

- A. Jello World!, John Smith
- B. Jello World!, John
- C. Hello World!, John Smith
- D. Hello World!, John

<details><summary>Show answer</summary>

**Answer: C. Hello World!, John Smith**

In JavaScript, primitives are immutable i.e. there is no way to change a primitive value once it gets created. So when you try to update the string's first character, there is no change in the string value and prints the same initial value `Hello World!`. Whereas in the later example, the concatenated value is re-assigned to the same variable which will result into creation of new memory block with the reference pointing to `John Smith` value and the old memory block value(`John`) will be garbage collected.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 72_

</details>

### 67. What is the output of the code below?

```javascript
let user1 = {
  name: "Jacob",
  age: 28,
};

let user2 = {
  name: "Jacob",
  age: 28,
};

console.log(user1 === user2);
```

- A. True
- B. False
- C. Compile time error

<details><summary>Show answer</summary>

**Answer: B. False**

In JavaScript, the variables such as objects, arrays and functions comes under pass by reference. When you try to compare two objects with same content, it is going to compare memory address or reference of those variables. These variables always create separate memory blocks hence the comparison is always going to return false value.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 73_

</details>

### 68. What is the output of the code below?

```javascript
let arr = [1, 2, 3, 4, 5, -6, 7];
arr.length = 0;
console.log(arr);
```

- A. 0
- B. Undefined
- C. null
- D. `[ ]`

<details><summary>Show answer</summary>

**Answer: D. `[ ]`**

The length of the array 'arr' has been set to 0, so the array becomes empty.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 80_

</details>

### 69. What is the output of the code below?

```javascript
let arr = ["wöchentlich", "Woche", "wäre", "Wann"];
console.log(arr.sort());
```

- A. `['wöchentlich','Woche', 'wäre', 'Wann']`
- B. `['Wann', 'wäre', 'Woche', 'wöchentlich']`
- C. `['Wann', 'Woche', 'wäre', 'wöchentlich']`
- D. `['wäre', 'Wann', 'wöchentlich','Woche']`

<details><summary>Show answer</summary>

**Answer: C. `['Wann', 'Woche', 'wäre', 'wöchentlich']`**

JavaScript has a native method sort that allows sorting an array of elements in-place. It will treat each element as a string and sort it alphabetically. But if you try to sort an array of strings which has non-ASCII characters, you will receive a strange result. This is because characters with an accent have higher character codes.

In this case, the sort order of an array is ['Wann', 'Woche', 'wäre', 'wöchentlich'].

If you want to sort an array of string values which has non-ASCII characters in an ascending order, there are two possible options like **localeCompare** and **Intl.Collator** provided by ECMAScript Internationalization API.

**localeCompare:**

```javascript
let arr = ["wöchentlich", "Woche", "wäre", "Wann"];
console.log(arr.sort((a, b) => a.localeCompare(b))); //['Wann', 'wäre', 'Woche', 'wöchentlich']
```

**Intl.Collator:**

```javascript
let arr = ["wöchentlich", "Woche", "wäre", "Wann"];
console.log(arr.sort(Intl.Collator().compare)); //['Wann', 'wäre', 'Woche', 'wöchentlich']
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 84_

</details>

### 70. What is the output of the code below?

```javascript
const numbers = [1, 2, 3];

// Count how many numbers are odd
let xorAccumulator = numbers.reduce((sum, value) => {
  return sum + (value % 2);
}, 0);

// IIFE applying XOR of each element shifted by its index
(function(arr) {
  for (let index = 0; index < arr.length; index++) {
    xorAccumulator ^= (arr[index] << index);
  }
})(numbers);

console.log(xorAccumulator);

```

- A. 5
- B. 7
- C. 11
- D. 1

<details><summary>Show answer</summary>

**Answer: C. 11**

This question is really showcasing how JavaScript mixes array reduction with low-level bitwise tricks. The code first uses .reduce() to turn the array into a single value by counting how many elements are odd, then an IIFE immediately kicks in and loops through the array again, shifting each number left by its index and XOR-ing it into the accumulator. The whole vibe is about understanding how reduction works for summarizing arrays and how bit shifting plus XOR can transform values in a way that feels mathematical rather than typical JS.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 86_

</details>

## Domain 4: Async and Generators

### 71. What is the output of the code below?

```javascript
function main() {
  console.log("A");
  setTimeout(function print() {
    console.log("B");
  }, 0);
  console.log("C");
}
main();
```

- A. A, B and C
- B. B, A and C
- C. A and C
- D. A, C and B

<details><summary>Show answer</summary>

**Answer: D. A, C and B**

The statements order is based on the event loop mechanism. The order of statements follows the below order,

1. At first, the main function is pushed to the stack.
2. Then the browser pushes the first statement of the main function( i.e, A's console.log) to the stack, executing and popping out immediately.
3. But `setTimeout` statement moved to Browser API to apply the delay for callback.
4. In the meantime, C's console.log added to stack, executed and popped out.
5. The callback of `setTimeout` moved from Browser API to message queue.
6. The `main` function popped out from stack because there are no statements to execute
7. The callback moved from message queue to the stack since the stack is empty.
8. The `console.log` for B is added to the stack and display on the console.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 3_

</details>

### 72. What is the output of the code below?

```javascript
async function func() {
  return 10;
}
console.log(func());
```

- A. `Promise {<fulfilled>: 10}`
- B. 10
- C. SyntaxError
- D. `Promise {<rejected>: 10}`

<details><summary>Show answer</summary>

**Answer: A. `Promise {<fulfilled>: 10}`**

Async functions always return a promise. But even if the return value of an async function is not explicitly a promise, it will be implicitly wrapped in a promise. The above async function is equivalent to below expression,

```javascript
function func() {
  return Promise.resolve(10);
}
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 25_

</details>

### 73. What is the output of the code below?

```javascript
async function func() {
  await 10;
}
console.log(func());
```

- A. `Promise {<fulfilled>: 10}`
- B. 10
- C. SyntaxError
- D. `Promise {<pending>}`

<details><summary>Show answer</summary>

**Answer: D. `Promise {<pending>}`**

> The original answer was a promise already resolved with `undefined`. At the moment it is logged, the promise is still pending; it is fulfilled with `undefined` just afterwards.

The await expression returns value 10 with promise resolution and the code after each await expression can be treated as existing in a `.then` callback. In this case, there is no return expression at the end of the function. Hence, the default return value of `undefined` is returned as the resolution of the promise. The above async function is equivalent to below expression,

```javascript
function func() {
  return Promise.resolve(10).then(() => undefined);
}
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 26_

</details>

### 74. What is the output of the code below?

```javascript
function delay() {
  return new Promise(resolve => setTimeout(resolve, 2000));
}

async function delayedLog(item) {
  await delay();
  console.log(item);
}

async function processArray(array) {
  array.forEach(item => {
    await delayedLog(item);
  })
}

processArray([1, 2, 3, 4]);
```

- A. SyntaxError
- B. 1, 2, 3, 4
- C. 4, 4, 4, 4
- D. 4, 3, 2, 1

<details><summary>Show answer</summary>

**Answer: A. SyntaxError**

Even though “processArray” is an async function, the anonymous function that we use for `forEach` is synchronous. If you use await inside a synchronous function then it throws a syntax error.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 27_

</details>

### 75. What is the output of the code below?

```javascript
function delay() {
  return new Promise((resolve) => setTimeout(resolve, 2000));
}

async function delayedLog(item) {
  await delay();
  console.log(item);
}

async function process(array) {
  array.forEach(async (item) => {
    await delayedLog(item);
  });
  console.log("Process completed!");
}
process([1, 2, 3, 5]);
```

- A. 1 2 3 5 and Process completed!
- B. 5 5 5 5 and Process completed!
- C. Process completed! and 5 5 5 5
- D. Process completed! and 1 2 3 5

<details><summary>Show answer</summary>

**Answer: D. Process completed! and 1 2 3 5**

The forEach method will not wait until all items are finished but it just runs the tasks and goes next. Hence, the last statement is displayed first followed by a sequence of promise resolutions.

But you control the array sequence using for..of loop,

```javascript
async function processArray(array) {
  for (const item of array) {
    await delayedLog(item);
  }
  console.log("Process completed!");
}
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 28_

</details>

### 76. What is the output of the code below?

```javascript
function* myGenFunc() {
  yield 1;
  yield 2;
  yield 3;
}
var myGenObj = new myGenFunc();
console.log(myGenObj.next().value);
```

- A. 1
- B. undefined
- C. SyntaxError
- D. TypeError

<details><summary>Show answer</summary>

**Answer: D. TypeError**

Generators are not constructible type. But if you still proceed to do, there will be an error saying "TypeError: myGenFunc is not a constructor"

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 45_

</details>

### 77. What is the output of the code below?

```javascript
function* yieldAndReturn() {
  yield 1;
  return 2;
  yield 3;
}

var myGenObj = yieldAndReturn();
console.log(myGenObj.next());
console.log(myGenObj.next());
console.log(myGenObj.next());
```

- A. `{ value: 1, done: false }, { value: 2, done: true }, { value: undefined, done: true }`
- B. `{ value: 1, done: false }, { value: 2, done: false }, { value: undefined, done: true }`
- C. `{ value: 1, done: false }, { value: 2, done: true }, { value: 3, done: true }`
- D. `{ value: 1, done: false }, { value: 2, done: false }, { value: 3, done: true }`

<details><summary>Show answer</summary>

**Answer: A. `{ value: 1, done: false }, { value: 2, done: true }, { value: undefined, done: true }`**

A return statement in a generator function will make the generator finish. If a value is returned, it will be set as the value property of the object and done property to true. When a generator is finished, subsequent next() calls return an object of this form: `{value: undefined, done: true}`.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 46_

</details>

### 78. What is the output of the code below?

```javascript
const myGenerator = (function* () {
  yield 1;
  yield 2;
  yield 3;
})();
for (const value of myGenerator) {
  console.log(value);
  break;
}

for (const value of myGenerator) {
  console.log(value);
}
```

- A. 1,2,3 and 1,2,3
- B. 1,2,3 and 4,5,6
- C. 1 and 1
- D. 1

<details><summary>Show answer</summary>

**Answer: D. 1**

The generator should not be re-used once the iterator is closed. i.e, Upon exiting a loop(on completion or using break & return), the generator is closed and trying to iterate over it again does not yield any more results. Hence, the second loop doesn't print any value.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 47_

</details>

### 79. What is the output of the code below?

```javascript
let quickPromise = Promise.resolve();

quickPromise.then(() => console.log("promise finished"));

console.log("program finished");
```

- A. program finished
- B. Cannot predict the order
- C. program finished, promise finished
- D. promise finished, program finished

<details><summary>Show answer</summary>

**Answer: C. program finished, promise finished**

Even though a promise is resolved immediately, it won't be executed immediately because its **.then/catch/finally** handlers or callbacks(aka task) are pushed into the queue. Whenever the JavaScript engine becomes free from the current program, it pulls a task from the queue and executes it. This is the reason why last statement is printed first before the log of promise handler.

**Note:** We call the above queue as "MicroTask Queue"

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 60_

</details>

### 80. What is the output order of the code below?

```javascript
setTimeout(() => {
  console.log("1");
}, 0);
Promise.resolve("hello").then(() => console.log("2"));
console.log("3");
```

- A. 1, 2, 3
- B. 1, 3, 2
- C. 3, 1, 2
- D. 3, 2, 1

<details><summary>Show answer</summary>

**Answer: D. 3, 2, 1**

When the JavaScript engine parses the above code, the first two statements are asynchronous which will be executed later and third statement is synchronous statement which will be moved to callstack, executed and prints the number 3 in the console. Next, Promise is native in ES6 and it will be moved to Job queue which has high priority than callback queue in the execution order. At last, since setTimeout is part of WebAPI the callback function moved to callback queue and executed. Hence, you will see number 2 printed first followed by 1.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 65_

</details>

### 81. What is the output of the code below?

```javascript
const promiseOne = new Promise((resolve, reject) => setTimeout(resolve, 4000));
const promiseTwo = new Promise((resolve, reject) => setTimeout(reject, 4000));

Promise.all([promiseOne, promiseTwo]).then((data) => console.log(data));
```

- A. `[{status: "fulfilled", value: undefined}, {status: "rejected", reason: undefined}]`
- B. `[{status: "fulfilled", value: undefined}, Uncaught(in promise)]`
- C. Uncaught (in promise)
- D. `[Uncaught(in promise), Uncaught(in promise)]`

<details><summary>Show answer</summary>

**Answer: C. Uncaught (in promise)**

The above promises settled at the same time but one of them resolved and other one rejected. When you use `.all` method on these promises, the result will be short circuted by throwing an error due to rejection in second promise. But If you use `.allSettled` method then result of both the promises will be returned irrespective of resolved or rejected promise status without throwing any error.

```javascript
Promise.allSettled([promiseOne, promiseTwo]).then((data) => console.log(data));
```

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 77_

</details>

### 82. What is the output of the code below?

```javascript
try {
  setTimeout(() => {
    console.log("try block");
    throw new Error(`An exception is thrown`);
  }, 1000);
} catch (err) {
  console.log("Error: ", err);
}
```

- A. try block, Error: An exception is thrown
- B. Error: An exception is thrown
- C. try block, Uncaught Error: Exception is thrown
- D. Uncaught Error: Exception is thrown

<details><summary>Show answer</summary>

**Answer: C. try block, Uncaught Error: Exception is thrown**

If you put `setTimeout` and `setInterval` methods inside the try clause and an exception is thrown, the catch clause will not catch any of them. This is because the try...catch statement works synchronously, and the function in the above code is executed asynchronously after a certain period of time. Hence, you will see runtime exception without catching the error. To resolve this issue, you have to put the try...catch block inside the function as below,

```javascript
setTimeout(() => {
  try {
    console.log("try block");
    throw new Error(`An exception is thrown`);
  } catch (err) {
    console.log("Error: ", err);
  }
}, 1000);
```

You can use `.catch()` function in promises to avoid these issues with asynchronous code.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 78_

</details>

### 83. What is the time taken to execute the timeout callback below?

```javascript
console.log("Start code");

setTimeout(function () {
  console.log("Callback code");
}, 5000);

console.log("After callback");

let startTime = new Date().getTime();
let endTime = startTime;

while (endTime <= startTime + 10000) {
  endTime = new Date().getTime();
}

console.log("End code");
```

- A. `> 10 sec`
- B. Immediately
- C. `< 10 sec`
- D. `<= 5sec`

<details><summary>Show answer</summary>

**Answer: A. `> 10 sec`**

Even though there is a timer of 5 seconds supplied to `setTimeout` callback, it won't get executed until the main thread is free and finished executing the remaining part of the code. In this example, the remaining code(while loop) takes 10seconds to finish it's execution. In the mean time, the callback will be stored in callback queue upon completion of its 5 seconds timer. After 10 seconds, the callback will be moved to callstack because the callstack is empty by poping out global execution context.

_Sources: Sudheer Jonna, javascript-interview-questions, coding exercise 83_

</details>
