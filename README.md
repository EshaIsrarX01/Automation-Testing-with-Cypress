
# 🧪 Saucedemo Cypress Test Suite

Welcome to the **Saucedemo Automation Test Suite**, a fully automated, robust, and scalable test suite developed using the modern and powerful [Cypress](https://www.cypress.io/) testing framework.

This suite is engineered with the **Page Object Model (POM)** design pattern to ensure maximum code maintainability, reusability, and readability. The suite covers all critical user flows of the [Saucedemo](https://www.saucedemo.com/) web application — from authentication to checkout.



## 🚀 Key Features

✅ Built with Cypress  
✅ Implements Page Object Model (POM)  
✅ Clean test architecture for scalability  
✅ Supports both **interactive** and **headless** test executions  
✅ Generates detailed **HTML reports** using Mochawesome  



## 📋 Test Coverage Summary

### 🔐 User Authentication

- ❌ **Invalid Login** – Displays correct error messages on failure  
- ✅ **Successful Login** – Navigates user to homepage after valid credentials  
- 🔓 **Logout Functionality** – Ensures user is redirected back to login screen  

### 🛍️ Homepage Functionality

- 📦 **Product Display** – Verifies that all 6 products are rendered  
- ➕ **Add to Cart** – Adds items and updates cart icon count  
- 🔗 **Product Navigation** – Navigates to individual product detail pages  

### 🛒 Shopping Cart Management

- 👀 **Item Visibility** – Ensures correct items appear in the cart  
- ❌ **Remove Product** – Removes specific product from the cart  
- 🗑️ **Empty Cart** – Clears all products and validates empty state  

### 💳 Checkout Process

- ✅ **Successful Checkout** – Full flow from cart to order confirmation  
- ⚠️ **Error Handling** – Catches missing personal information at checkout  


## 📂 Project Structure

```
Automation-Testing-with-Cypress/
├── cypress/
│   ├── e2e/
│   │   └── saucedemo_spec.cy.js     # Main test suite
│   ├── page-objects/                # All POM files (LoginPage, CartPage, etc.)
│   ├── support/
│   │   └── commands.js              # Custom Cypress commands
│   └── reports/
│       └── mochawesome.html         # HTML test report (auto-generated)
├── cypress.config.js                # Cypress config file
└── README.md                        # Project documentation
```


## 🛠️ Getting Started

### ✅ Prerequisites

- [Node.js](https://nodejs.org/) (v14+ recommended)  
- [Cypress](https://docs.cypress.io/guides/getting-started/installing-cypress)  
- Internet connection (for running tests against Saucedemo site)


### 📦 Installation

1. **Clone the Repository**

```bash
git clone https://github.com/EshaIsrarX01/Automation-Testing-with-Cypress.git
cd Automation-Testing-with-Cypress
```

2. **Install Dependencies**

```bash
npm install
```


### ▶️ How to Run the Tests

#### 🖥️ Interactive Mode (GUI)

```bash
npx cypress open
```

This opens the Cypress Test Runner, allowing visual execution and debugging of individual test cases.

#### 🧪 Headless Mode (CI/CD)

```bash
npx cypress run
```

Executes all tests in the command-line, perfect for integration with Jenkins, GitHub Actions, or any CI tool.


## 📊 Test Reports (Mochawesome)

A beautiful and detailed **HTML report** is auto-generated after each headless test run using [Mochawesome](https://www.npmjs.com/package/mochawesome).

📁 **Location**:  
```
cypress/reports/mochawesome.html
```

📌 The report includes:
- Total passed/failed/skipped tests
- Execution time per test
- Console logs and screenshots (if enabled)


## 🧱 Design Pattern: Page Object Model (POM)

This test suite follows the **Page Object Model** structure, separating UI interactions from test logic.  
All reusable page methods and selectors are located in:

```
cypress/page-objects/
├── LoginPage.js
├── HomePage.js
├── CartPage.js
├── CheckoutInfoPage.js
├── CheckoutOverviewPage.js
└── ProductDetailsPage.js
```

This structure allows for scalable and modular test automation as the application evolves.

## 🤝 Contributing

Contributions are welcome!  
If you'd like to improve test cases or add new scenarios, feel free to fork the repository and create a pull request.


## 📬 Contact

**Esha Israr**  
📧 Email@[EshaIsrar](mailto:eesha.israr08@gmail.com)  
🔗 GitHub: [@EshaIsrarX01](https://github.com/EshaIsrarX01)


## ⭐ Show Some Support

If this project helped you, please **star ⭐ the repository** to support the work!


