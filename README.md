## Next.js Authentication System

A robust, full-stack authentication boilerplate built with **Next.js (App Router)**, **TypeScript**, and **MongoDB**. This project implements secure user registration, login, email verification, and password reset flows using modern best practices.

## 🚀 Tech Stack

- **Framework:** [Next.js 14/15](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Database:** [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/)
- **Authentication:** [JSON Web Tokens (JWT)](https://jwt.io/) & [Bcryptjs](https://github.com/dcodeIO/bcrypt.js)
- **Emailing:** [Nodemailer](https://nodemailer.com/) (Mailtrap for dev)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)

---

## 🔑 Key Features

### 1. Secure Authentication Flow

- **Password Hashing:** Uses Bcrypt with a `pre-save` hook to automatically secure user passwords.
- **JWT Management:** Tokens are generated on the server and stored in HTTP-only cookies to prevent XSS attacks.

### 2. Transactional Emails

- **Email Verification:** Generates a 1-hour hashed token and sends a verification link to the user.
- **Password Reset:** Implements a "Forgot Password" flow with secure token expiry logic.

### 3. Route Protection (Middleware)

- **Gatekeeper Logic:** A centralized `middleware.ts` file manages access.
  - Logged-in users are redirected away from `/login` and `/signup`.
  - Unauthenticated users are redirected to `/login` when trying to access private routes like `/profile`.

### 4. Database Singleton Pattern

- Prevents `OverwriteModelError` in Next.js development by checking `mongoose.models.user` before compiling the schema.

---

## 🛤️ Routes & Endpoints

### Frontend (Browser Pages)

| Path             | Access  | Description                                |
| :--------------- | :------ | :----------------------------------------- |
| `/`              | Private | Home page/Dashboard.                       |
| `/login`         | Public  | User sign-in page.                         |
| `/signup`        | Public  | New user registration.                     |
| `/profile`       | Private | User profile details (Requires Auth).      |
| `/verifyemail`   | Public  | Landing page for email verification links. |
| `/resetpassword` | Public  | Landing page for password reset links.     |

### Backend (API Endpoints)

| Method   | Endpoint                    | Description                                      |
| :------- | :-------------------------- | :----------------------------------------------- |
| **POST** | `/api/users/signup`         | Creates a new user and sends verification email. |
| **POST** | `/api/users/login`          | Authenticates user and sets JWT cookie.          |
| **POST** | `/api/users/logout`         | Clears the JWT cookie.                           |
| **POST** | `/api/users/verifyemail`    | Validates token and updates `isVerified` status. |
| **POST** | `/api/users/forgotpassword` | Generates reset token and sends email.           |
| **POST** | `/api/users/resetpassword`  | Updates password using a valid reset token.      |

---

## 📁 Project Structure

```text
src/
├── app/
│   ├── api/
│   │   └── users/          # Auth API routes (signup, login, logout, etc.)
│   ├── login/              # Login Page
│   ├── signup/             # Signup Page
│   ├── profile/            # Profile Page (Private)
│   ├── verifyemail/        # Email Verification Page
│   └── resetpassword/      # Password Reset Page
├── helpers/
│   ├── mailer.ts           # Nodemailer configuration & logic
│   └── getDataFromToken.ts # JWT decoding & type assertion
├── middleware.ts           # Route protection & redirects
└── models/
    └── userModel.ts        # Mongoose Schema & Interfaces
```

## Setup and Environmental variables

1. Create a .env file in your root directory and populate it with the following:

```text
    # MongoDB Connection
    MONGODB_URL=your_mongodb_uri

    # JWT Configuration
    TOKEN_SECRET=your_long_random_secret_string

    # Nodemailer / Mailtrap Credentials
    EMAIL_USER=your_mailtrap_user
    EMAIL_PASSWORD=your_mailtrap_password

    # Domain
    DOMAIN=http://localhost:3000
```

2. clone repo

```bash
    git clone [https://github.com/Nuel-dev-oi/next-app.git](https://github.com/Nuel-dev-oi/next-app.git)
    cd next-app
```

3. Install dependencies and start development server

```bash
    npm install
    npm run dev
```
