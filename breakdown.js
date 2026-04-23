/**
 * breakdown.js - Generates the amortization table for loan breakdown
 */

document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('breakdown-body');
    const summaryContainer = document.getElementById('breakdown-summary');
    
    // Retrieve data from localStorage
    const rawData = localStorage.getItem('lastLoanData');
    
    if (!rawData) {
        summaryContainer.innerHTML = `
            <div class="card animate-fade-in" style="text-align: center;">
                <h3>No loan data found</h3>
                <p>Please calculate your EMI first to see the breakdown.</p>
                <a href="calculator.html" class="btn btn-primary" style="margin-top: 1rem;">Go to Calculator</a>
            </div>
        `;
        return;
    }

    const data = JSON.parse(rawData);
    generateBreakdown(data);

    function generateBreakdown(loan) {
        const { amount, rate, tenure, emi } = loan;
        const r = (rate / 12) / 100;
        let balance = amount;
        let totalInterestPaid = 0;
        let totalPrincipalPaid = 0;

        tableBody.innerHTML = '';

        for (let i = 1; i <= tenure; i++) {
            const interest = balance * r;
            const principal = emi - interest;
            balance = balance - principal;

            if (balance < 0) balance = 0; // Floating point adjustment for last month

            totalInterestPaid += interest;
            totalPrincipalPaid += principal;

            const row = document.createElement('tr');
            if (i === tenure) row.classList.add('highlight');
            
            row.innerHTML = `
                <td>${i}</td>
                <td>₹${emi.toFixed(2)}</td>
                <td>₹${principal.toFixed(2)}</td>
                <td>₹${interest.toFixed(2)}</td>
                <td>₹${balance.toFixed(2)}</td>
            `;
            
            tableBody.appendChild(row);
        }

        // Add final summary info
        document.getElementById('summary-amount').innerText = '₹' + amount.toLocaleString();
        document.getElementById('summary-interest').innerText = '₹' + totalInterestPaid.toLocaleString(undefined, {maximumFractionDigits: 2});
        document.getElementById('summary-total').innerText = '₹' + (amount + totalInterestPaid).toLocaleString(undefined, {maximumFractionDigits: 2});
        document.getElementById('summary-tenure').innerText = tenure + ' Months';
    }
});
