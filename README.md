# 🏦 Loan Calculator System
A complete, responsive, and professional web-based tool for calculating Loan EMIs and exploring detailed repayment schedules. Built with a modern dark-themed aesthetic and interactive visualizations.
---
## ✨ Features
- **Dynamic EMI Calculation**: Instantly calculate Monthly Installments, Total Interest, and Total Payment.
- **Amortization Breakdown**: View a month-by-month table showing Principal, Interest, and Remaining Balance.
- **Data Visualization**: Interactive Doughnut chart (via Chart.js) to visualize the Principal vs. Interest ratio.
- **User Authentication**: Simulated login/logout system with session persistence using `localStorage`.
- **User Profile**: Personalized profile page showing user details and the last calculated EMI.
- **Fully Responsive**: Optimized for Mobile, Tablet, and Desktop screens.
- **Premium UI/UX**: Designed with a sleek emerald-dark theme, glassmorphism, and smooth animations.
---
## 🛠️ Technology Stack
- **HTML5**: Semantic structure for accessibility and SEO.
- **CSS3**: Custom styling with CSS Variables, Flexbox, and Grid (No Tailwind required).
- **JavaScript (ES6+)**: Core logic for calculations, storage, and DOM manipulation.
- **Chart.js**: For interactive data visualization.
- **FontAwesome**: For high-quality vector icons.
- **Google Fonts**: "Outfit" font for a modern typography feel.
---
## 📂 Project Structure
```text
/
├── index.html          # Home/Landing Page
├── calculator.html     # EMI Calculator Page
├── breakdown.html      # Amortization Table Page
├── login.html          # User Login Simulation
├── profile.html        # User Profile Dashboard
├── css/
│   └── style.css       # Main Design System & Responsive Styles
├── js/
│   ├── calculator.js   # EMI Logic & Charting
│   ├── breakdown.js    # Table Generation Logic
│   └── auth.js         # Session & Auth Logic
└── assets/             # Images and Static Assets
```
---
## 🚀 Getting Started
1. **Download/Clone** the repository to your local machine.
2. Ensure you have an active internet connection (to load Chart.js and FontAwesome CDNs).
3. Open `index.html` in any modern web browser (Chrome, Firefox, Edge, or Safari).
4. **No installation or local server required!**
---
## 📝 Calculation Logic
The system uses the standard bank formula for EMI calculation:
$$EMI = \frac{P \times R \times (1+R)^N}{(1+R)^N - 1}$$
Where:
- **P** = Loan Amount (Principal)
- **R** = Monthly Interest Rate (Annual Rate / 12 / 100)
- **N** = Number of Monthly Installments (Tenure)
---
## 👤 Author
**Nikita Yadav**  
*IP Project*
---
## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
