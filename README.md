# 🛡️ Vendor Risk & GRC Compliance Assessment Portal

A full-stack Governance, Risk, and Compliance (GRC) web application built to automate third-party vendor security assessments mapped to **ISO 27001** and **NIST CSF** controls.

## 🚀 Key Features
* **Automated Risk Scoring:** Evaluates vendors across 5 core security controls (MFA, Encryption, SOC 2/ISO 27001, Incident Response, Penetration Testing) and classifies them into **Low, Medium, or High Risk** tiers.
* **Compliance Dashboard:** Real-time overview of assessed third-party SaaS vendors and compliance percentages.
* **Web Security Hardening:** Protected against common **OWASP Top 10** vulnerabilities using **Helmet.js** HTTP security headers and **Mongoose** schema validation.

## 🛠️ Tech Stack
* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose
* **Frontend:** EJS, HTML5, CSS3
* **Security & Compliance:** Helmet.js, ISO 27001, NIST CSF, OWASP Top 10

## 💻 How to Run Locally
1. Clone the repository: `git clone https://github.com`
2. Install dependencies: `npm install`
3. Start the server: `node server.js`
