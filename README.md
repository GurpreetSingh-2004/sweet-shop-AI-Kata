# 🧁 Sweet Shop Management System

**A Full-Stack, Test-Driven E-Commerce Solution**

## 📖 Overview

The **Sweet Shop Management System** is a robust, full-stack e-commerce application designed to manage product browsing, purchasing, and secure inventory control for a retail sweet shop.

This project was developed with a strong emphasis on **code quality**, **Test-Driven Development (TDD)**, and **Clean Architecture** principles. The backend enforces strict role-based access using **JWT authentication**, while the frontend provides a modern, responsive user experience.

---

## 🚀 Key Features

### 👤 User Capabilities (E-Commerce Layer)

- 🔐 **Secure Authentication**  
  User registration and login powered by **JWT (JSON Web Tokens)**.

- 🍬 **Product Discovery**  
  Browse a complete catalog of available sweets.

- 🔍 **Advanced Search & Filtering**  
  Search sweets by **name**, **category**, and **price range**.

- 🛒 **Real-Time Purchases**  
  Purchase sweets with immediate and atomic inventory updates.

---

### 🛠 Administrative Tools (Inventory & Access Control)

- 🧑‍💼 **Role-Based Access Control (RBAC)**  
  Only authenticated **Admin users** can access management features.

- ✏️ **CRUD Operations**  
  Admins can **Add**, **Update**, and **Delete** sweets.

- 📦 **Inventory Restocking**  
  Dedicated functionality to restock and manage inventory levels.

---

## 🧱 Project Architecture & Methodology

### Clean Architecture & Structure

The backend follows a **layered Clean Architecture**, ensuring clear separation of concerns:

- **Controllers** – Handle HTTP requests and validation  
- **Services** – Core business logic (TDD-focused)  
- **Repositories** – Database access layer (PostgreSQL)

This design makes the system **scalable**, **maintainable**, and **easy to test**.

```text
sweet-shop-management-system/
│
├── README.md               # Root documentation
├── screenshots/            # UI screenshots
│
├── sweet-shop-backend/     # Node.js + Express API
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   └── config/        
│   └── ...
│
└── sweet-shop-frontend/    # React + Vite frontend
    └── src/
```
---

## 🧪 Test-Driven Development (TDD) Approach

This project was built **TDD-first**, ensuring a reliable and maintainable codebase from the ground up.

- **Unit Tests**  
  Core services and business logic were developed by writing **failing tests first**, followed by minimal implementations to satisfy the test cases.

- **Integration Tests**  
  Critical API flows (authentication, purchase workflow, admin CRUD operations) are covered with integration tests to validate interactions across layers (database, authorization, services).

- **Test Coverage**  
  All critical business logic, security middleware, and data operations are covered with a comprehensive suite of unit and integration tests.

### 📄 Sample Test Report

```text
PASS  auth.test.ts
PASS  sweets.test.ts
PASS  inventory.test.ts
```
---

## ⚙️ Tech Stack

### Backend (API & Data)

| Area | Technology | Key Usage / Rationale |
|----|-----------|-----------------------|
| Runtime | Node.js (LTS), Express.js | High-performance, non-blocking API |
| Language | TypeScript | Strong typing for safer, cleaner code |
| Database | PostgreSQL | Reliable transactional data storage |
| Authentication | JWT | Stateless, secure token-based authentication |
| Testing | Jest | Comprehensive testing for TDD workflow |
| Security | bcrypt | Secure one-way password hashing |

---

### Frontend (UI/UX)

| Area | Technology | Key Usage / Rationale |
|----|-----------|-----------------------|
| Framework | React 18, Vite | Modern UI with fast build tooling |
| Language | TypeScript | Improved component reliability |
| Networking | Axios | API communication |
| Routing | React Router | Client-side navigation |

---

## 🔐 Security Highlights

Security was a **non-negotiable requirement** for this system:

- **Password Hashing**  
  All passwords are securely stored using the `bcrypt` hashing algorithm.

- **JWT Protection**  
  Sensitive endpoints are protected by JWT middleware that validates tokens on every request.

- **Role-Based Authorization**  
  Custom authorization middleware ensures only **Admin users** can access inventory management and protected routes.

---
## 📸 Screenshots

Screenshots showcasing the application's interface and responsiveness.

### 🔐 Login Page
![Login Page](screenshot/Login.png)

---

### 📊 Dashboard
![Dashboard](screenshot/Dashboard.png)

---
