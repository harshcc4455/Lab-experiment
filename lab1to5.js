# JavaScript Lab Experiments 1 to 5

## Experiment 1

### Aim

To write and execute basic JavaScript programs using variables, data types, operators, and control statements.

### Code

```html
<!DOCTYPE html>
<html>
<head>
    <title>Experiment 1</title>
</head>
<body>
    <h2>Basic JavaScript Program</h2>

    <script>
        // Variables and Data Types
        let name = "Harsh";
        let age = 20;
        let marks = 85.5;
        let passed = true;

        document.write("Name: " + name + "<br>");
        document.write("Age: " + age + "<br>");
        document.write("Marks: " + marks + "<br>");
        document.write("Passed: " + passed + "<br><br>");

        // Operators
        let a = 10;
        let b = 5;

        document.write("Addition: " + (a + b) + "<br>");
        document.write("Subtraction: " + (a - b) + "<br>");
        document.write("Multiplication: " + (a * b) + "<br>");
        document.write("Division: " + (a / b) + "<br><br>");

        // Control Statement
        if (marks >= 40) {
            document.write("Result: Pass");
        } else {
            document.write("Result: Fail");
        }
    </script>
</body>
</html>
```

### Output

* Displays variables, arithmetic operations, and pass/fail result.

---

# Experiment 2

### Aim

To embed and link JavaScript with HTML pages using internal and external scripts.

## Internal JavaScript

```html
<!DOCTYPE html>
<html>
<head>
    <title>Internal JavaScript</title>
</head>
<body>
    <h2>Internal JavaScript Example</h2>

    <button onclick="showMessage()">Click Me</button>

    <script>
        function showMessage() {
            alert("This is Internal JavaScript");
        }
    </script>
</body>
</html>
```

## External JavaScript

### HTML File

```html
<!DOCTYPE html>
<html>
<head>
    <title>External JavaScript</title>
    <script src="script.js"></script>
</head>
<body>
    <h2>External JavaScript Example</h2>

    <button onclick="greet()">Click Here</button>
</body>
</html>
```

### script.js File

```javascript
function greet() {
    alert("Welcome from External JavaScript File");
}
```

### Output

* Clicking the button displays alert messages.

---

# Experiment 3

### Aim

To demonstrate the use of BOM objects (Window, History, Navigator, Screen).

### Code

```html
<!DOCTYPE html>
<html>
<head>
    <title>BOM Objects</title>
</head>
<body>
    <h2>Browser Object Model Example</h2>

    <button onclick="showInfo()">Show Browser Info</button>

    <script>
        function showInfo() {
            document.write("Window Width: " + window.innerWidth + "<br>");
            document.write("Window Height: " + window.innerHeight + "<br><br>");

            document.write("Browser Name: " + navigator.appName + "<br>");
            document.write("Platform: " + navigator.platform + "<br><br>");

            document.write("Screen Width: " + screen.width + "<br>");
            document.write("Screen Height: " + screen.height + "<br><br>");

            document.write("History Length: " + history.length + "<br>");
        }
    </script>
</body>
</html>
```

### Output

* Displays browser window size, browser details, screen size, and history information.

---

# Experiment 4

### Aim

To implement DOM manipulation techniques using getElementById, getElementsByClassName, getElementsByName, and getElementsByTagName.

### Code

```html
<!DOCTYPE html>
<html>
<head>
    <title>DOM Manipulation</title>
</head>
<body>
    <h2 id="heading">DOM Manipulation Example</h2>

    <p class="demo">Paragraph 1</p>
    <p class="demo">Paragraph 2</p>

    <input type="text" name="username" value="Harsh">

    <button onclick="changeContent()">Change Content</button>

    <script>
        function changeContent() {
            // getElementById
            document.getElementById("heading").style.color = "blue";

            // getElementsByClassName
            let elements = document.getElementsByClassName("demo");
            elements[0].innerHTML = "Updated Paragraph 1";
            elements[1].innerHTML = "Updated Paragraph 2";

            // getElementsByName
            let user = document.getElementsByName("username");
            alert("Username: " + user[0].value);

            // getElementsByTagName
            let para = document.getElementsByTagName("p");
            para[0].style.fontWeight = "bold";
        }
    </script>
</body>
</html>
```

### Output

* Changes text, styles, and displays input values using DOM methods.

---

# Experiment 5

### Aim

To create dynamic web pages using JavaScript events, conditional logic, loops, and innerHTML.

### Code

```html
<!DOCTYPE html>
<html>
<head>
    <title>Dynamic Web Page</title>
</head>
<body>
    <h2>Dynamic Web Page Example</h2>

    <input type="number" id="num" placeholder="Enter a number">
    <button onclick="generateTable()">Generate Table</button>

    <div id="output"></div>

    <script>
        function generateTable() {
            let number = document.getElementById("num").value;
            let result = "";

            if (number == "") {
                result = "Please enter a number";
            } else {
                for (let i = 1; i <= 10; i++) {
                    result += number + " x " + i + " = " + (number * i) + "<br>";
                }
            }

            document.getElementById("output").innerHTML = result;
        }
    </script>
</body>
</html>
```

### Output

* Generates multiplication table dynamically using loops and innerHTML.

---

# Conclusion

The above experiments demonstrate the basics of JavaScript programming, embedding scripts, BOM and DOM manipulation, and creating dynamic web pages using events and control structures.
