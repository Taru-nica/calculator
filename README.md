# Ex.No:06 JavaScript Calculator
## Date:03/12/2026
## Ref No:26017865

## AIM:

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM:

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM:
```
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Calculator</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <header class="student-info">
    <h1><p>Name: Tarunica M</p></h1>
    <h2><p>Register Number: 26017865</p></h2>
  </header>

  <main class="calculator">
    <input id="display" value="0" readonly>

    <div class="buttons">
      <button data-action="clear" class="clear">C</button>
      <button data-value="(">(</button>
      <button data-value=")">)</button>
      <button data-value="/" class="operator">÷</button>

      <button data-value="7">7</button>
      <button data-value="8">8</button>
      <button data-value="9">9</button>
      <button data-value="*" class="operator">×</button>

      <button data-value="4">4</button>
      <button data-value="5">5</button>
      <button data-value="6">6</button>
      <button data-value="-" class="operator">−</button>

      <button data-value="1">1</button>
      <button data-value="2">2</button>
      <button data-value="3">3</button>
      <button data-value="+" class="operator">+</button>

      <button data-value="0">0</button>
      <button data-value=".">.</button>
      <button data-action="delete">⌫</button>
      <button data-action="equals" class="equals">=</button>
    </div>
  </main>

  <script src="index.js"></script>
</body>
</html>

```
## OUTPUT:
![alt text](<Screenshot 2026-12-04 000122.png>)
![alt text](<Screenshot 2026-12-04 000138.png>)

## RESULT:

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.


