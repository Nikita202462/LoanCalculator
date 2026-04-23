/**
 * calculator.js - Handles EMI calculations and data visualization
 */

document.addEventListener('DOMContentLoaded', () => {
    const loanForm = document.getElementById('loan-form');
    const calculateBtn = document.getElementById('calculate-btn');
    const resetBtn = document.getElementById('reset-btn');
    const viewBreakdownBtn = document.getElementById('view-breakdown-btn');
    
    let emiChart = null;

    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateEMI);
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            loanForm.reset();
            document.getElementById('results-section').style.display = 'none';
            if (emiChart) emiChart.destroy();
        });
    }

    if (viewBreakdownBtn) {
        viewBreakdownBtn.addEventListener('click', () => {
            window.location.href = 'breakdown.html';
        });
    }

    function calculateEMI() {
        const amount = parseFloat(document.getElementById('loan-amount').value);
        const rate = parseFloat(document.getElementById('interest-rate').value);
        const tenure = parseFloat(document.getElementById('loan-tenure').value);
        const tenureType = document.getElementById('tenure-type').value;

        // Validation
        if (!amount || amount <= 0 || !rate || rate <= 0 || !tenure || tenure <= 0) {
            alert('Please enter valid positive values for all fields.');
            return;
        }

        // Convert tenure to months
        const n = tenureType === 'years' ? tenure * 12 : tenure;
        
        // Monthly interest rate
        const r = (rate / 12) / 100;

        // EMI Formula: [P × R × (1+R)^N] / [(1+R)^N − 1]
        const emi = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        
        const totalPayment = emi * n;
        const totalInterest = totalPayment - amount;

        // Display results
        displayResults(emi, totalInterest, totalPayment);

        // Store data for breakdown
        const loanData = {
            amount,
            rate,
            tenure: n,
            emi,
            totalInterest,
            totalPayment
        };
        localStorage.setItem('lastLoanData', JSON.stringify(loanData));
        
        // Update Chart
        updateChart(amount, totalInterest);

        // Show results section and breakdown button
        document.getElementById('results-section').style.display = 'block';
        viewBreakdownBtn.style.display = 'inline-flex';
    }

    function displayResults(emi, totalInterest, totalPayment) {
        document.getElementById('monthly-emi').innerText = '₹' + emi.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
        document.getElementById('total-interest').innerText = '₹' + totalInterest.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
        document.getElementById('total-payment').innerText = '₹' + totalPayment.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
    }

    function updateChart(principal, interest) {
        const ctx = document.getElementById('emiChart').getContext('2d');
        
        if (emiChart) {
            emiChart.destroy();
        }

        emiChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Principal Amount', 'Total Interest'],
                datasets: [{
                    data: [principal, interest],
                    backgroundColor: ['#10b981', '#6366f1'],
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#94a3b8',
                            padding: 20,
                            font: {
                                family: 'Outfit',
                                size: 14
                            }
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }
});
