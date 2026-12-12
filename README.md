
# 🌐 Arena Saúde & Lazer

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

## 📖 About the Project

Arena Saúde & Lazer is an academic project originally developed for a Web Development course, designed to present a company offering integrated solutions in **education, health, leisure, and quality of life**.

Initially built as an institutional landing page, the project was later modernized to incorporate a more responsive and interactive interface, a custom backend API, automated email communication, and cloud deployment.

The project combines frontend and backend development with practical concepts of software architecture, security, version control, and cloud infrastructure.

## 🚀 Live Demo

Explore the website and its features directly in your browser.

**[Access Arena Saúde & Lazer](https://kamseara.github.io/arena-saude-lazer-landing-page/)**

![Website preview](./images/preview.png)

## ✨ Features

### User Interface

- Modern and responsive design
- Interactive mobile navigation
- Smooth scroll animations
- Interactive image carousels
- Keyboard navigation support
- Institutional content and service presentation
- Responsive contact form with submission feedback

### Contact System

- Custom REST API for contact submissions
- Automatic email notifications
- Personalized confirmation emails
- Five contact categories with dedicated responses
- Branded HTML email templates
- Institutional email signature
- Direct reply functionality

### Security and Reliability

- Client-side and server-side input validation
- Environment variables for sensitive credentials
- CORS origin restrictions
- HTTP security headers
- Request rate limiting
- Honeypot protection against basic automated submissions
- Error handling and application health monitoring

## 🛠️ Technologies

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Interactivity and API communication |
| ScrollReveal.js | Scroll animations |
| Swiper.js | Interactive carousels |
| Boxicons | Interface icons |
| Node.js | Backend runtime |
| Express.js | REST API development |
| Nodemailer | Email automation |
| Gmail SMTP | Email delivery |
| Helmet | HTTP security headers |
| CORS | Cross-origin request configuration |
| Express Rate Limit | Request limiting |
| dotenv | Environment configuration |
| Git & GitHub | Version control |
| GitHub Pages | Frontend hosting |
| Vercel | Backend cloud deployment |


## 🏗️ How It Works

The project follows a client-server architecture, with the frontend and backend deployed independently.

```text
          Website Visitor
                 │
                 ▼
      ┌─────────────────────┐
      │      Frontend       │
      │    GitHub Pages     │
      │   HTML, CSS & JS    │
      └──────────┬──────────┘
                 │
           HTTPS / JSON
                 │
                 ▼
      ┌─────────────────────┐
      │       Backend       │
      │       Vercel        │
      │  Node.js & Express  │
      └──────────┬──────────┘
                 │
                 ▼
      ┌─────────────────────┐
      │ Validation & Security│
      │ CORS, Helmet, Limits │
      └──────────┬──────────┘
                 │
                 ▼
      ┌─────────────────────┐
      │    Email Service    │
      │     Nodemailer      │
      │     Gmail SMTP      │
      └──────────┬──────────┘
                 │
         ┌───────┴────────┐
         ▼                ▼
    Administrator      Visitor
    Notification     Confirmation
```

When a visitor submits the contact form, the frontend communicates with the backend through an HTTPS request.
The API validates the submitted information, applies security controls, and processes the email communication.
The administrator receives a contact notification, while the visitor receives a personalized confirmation email.

## 📱 Responsive Design

The interface was designed to adapt to different screen sizes, providing a consistent experience across:

- Smartphones
- Tablets
- Laptops
- Desktop computers

Special attention was given to navigation, readability, accessibility, and usability on mobile devices.

## 📂 Project Structure

```text
arena-saude-lazer-landing-page/
├── api/
│   ├── assets/
│   │   └── logo.jpg
│   ├── services/
│   │   └── emailService.js
│   ├── templates/
│   │   ├── layout.js
│   │   ├── notification.js
│   │   ├── responses.js
│   │   └── signature.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── css/
│   └── style.css
├── images/
├── js/
│   ├── config.js
│   └── script.js
├── .gitignore
├── index.html
└── README.md
```

The backend follows a modular structure, separating server configuration, email services, and HTML templates to improve readability and maintainability.

## ⚙️ Running Locally

### Prerequisites

- Git
- Node.js 24
- npm
- VS Code with Live Server
- Gmail account with an application password

### 1. Clone the repository

```bash
git clone https://github.com/KamSeara/arena-saude-lazer-landing-page.git
cd arena-saude-lazer-landing-page
```

### 2. Install backend dependencies

```bash
cd api
npm ci
```

### 3. Configure environment variables

Create a local environment configuration file:

```bash
cp .env.example .env
```

Configure the required variables using your own credentials:

```dotenv
PORT=3000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_RECEIVER=recipient@gmail.com
```

Never expose or commit real credentials to the repository.

### 4. Start the backend

```bash
npm start
```

For development with automatic restart:

```bash
npm run dev
```

### 5. Start the frontend

Open `index.html` using VS Code Live Server on port `5500` or `5501`.

The application automatically selects the appropriate API address for local development or production.

## ☁️ Cloud Deployment

The application is deployed using independent hosting environments.

| Service | Responsibility |
| --- | --- |
| GitHub | Source code management |
| GitHub Pages | Frontend hosting |
| Vercel | Backend execution |
| Gmail SMTP | Email delivery |

The deployment workflow integrates GitHub with cloud hosting services, enabling automated updates through version-controlled changes.

Sensitive production credentials are managed through environment variables on the hosting platform.

## 🎯 Learning Outcomes

Throughout the development and modernization of this project, several technical concepts were explored:

- Responsive frontend development
- REST API implementation
- Client-server communication
- Modular software architecture
- Email automation
- Application security fundamentals
- Environment and credential management
- Git branching and pull requests
- Cloud infrastructure and deployment
- Production troubleshooting

## 📌 Project Status

**Completed and deployed.**

The website and contact system have been tested in local and production environments.

This project was developed for academic and portfolio purposes. Its security controls are intended for small-scale use. In-memory rate limits may reset or vary between serverless instances, and email delivery depends on the availability and quotas of the SMTP provider.

Future improvements may be introduced as part of continued learning and development.

## 🤝 Contributing

Suggestions, feedback, and contributions are welcome.

Feel free to open an issue or submit a pull request.

## 📸 Image Credits

Company branding, logos, photographs, and third-party visual assets remain the property of their respective owners.

## 📄 License

The source code is licensed under the MIT License. Third-party assets may be subject to separate rights.

## 👩‍💻 Developer

**Kamilly Seara**

Responsible for website creation, modernization, frontend improvements, backend development, email automation, and cloud deployment.

Original academic project contributors: Alessandra Brenda and Gabriel Silva.

[![GitHub](https://img.shields.io/badge/GitHub-KamSeara-181717?style=flat-square&logo=github)](https://github.com/KamSeara)

---

Academic project developed for a Web Development course.
