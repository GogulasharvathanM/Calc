# Ex.06 Design of a Standard Calculator
## Date:06/12/2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
calc.html
```
<html>
<head>
    <title>Calc</title>
    
    <script src="calc.js"></script>
    <link href="calc.css" rel="stylesheet">
</head>
<body>
    <h1>Gogulasharvathan M(26017320)</h1> 
    <div class="calculator">
        <input type="text" id="gs" disabled>
        <br><br>
        <button onclick="AC()">AC</button>
        <button onclick="AppendNumber('1')">1</button>
        <button onclick="AppendNumber('2')">2</button>
        <button onclick="AppendOperator('-')">-</button>
        <br><br>
        <button onclick="AppendNumber('3')">3</button>
        <button onclick="AppendNumber('4')">4</button>
        <button onclick="AppendNumber('5')">5</button>
        <button onclick="AppendOperator('*')">X</button>
        <br><br>
        <button onclick="AppendNumber('6')">6</button>
        <button onclick="AppendNumber('7')">7</button>
        <button onclick="AppendNumber('8')">8</button>
        <button onclick="AppendOperator('/')">/</button>
        <br><br>
        <button onclick="AppendNumber('9')">9</button>
        <button onclick="AppendNumber('0')">0</button>
        <button onclick="AppendOperator('+')">+</button>
        <button onclick="result()">=</button>
    </div>
</body>
</html>
```
calc.css
```
body
{
    margin: 0;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: rgb(0, 255, 255);
}
.h1
{
    text-align: center;
}
.calculator
{
    border: solid rgb(34, 29, 198);
    border-width: 15px;
    border-radius: 20px;
    padding: 35px;
    width: 200px;
    text-align: center;
    background-color: rgb(14, 169, 212);
}
button
{
    width: 45px;
    height: 40px;
    border-radius: 10px;
    background-color: rgb(219, 205, 19);
    color: rgb(255, 255, 255);
    border: none;
    font-size: 16px;
    box-shadow: 5px 6px 7px;
}
input
{
    width: 180px;
    height: 40px;
    font-size: 22px;
    text-align: right;
    border-radius: 8px;
    border: none;
    background-color: white;
}
button:hover
{
    background-color: rgb(238, 15, 141) ;
}
```
calc.js
```
function AppendNumber(x)
{
    document.getElementById('gs').value+=x;
}
function AppendOperator(y)
{
    document.getElementById('gs').value+=y;
}
function AC()
{
    document.getElementById('gs').value="";
}
function result()
{
    var expr=document.getElementById('gs').value;
    document.getElementById('gs').value=eval(expr);
}
```
## OUTPUT:

![alt text](image-2.png)

![alt text](image-3.png)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
