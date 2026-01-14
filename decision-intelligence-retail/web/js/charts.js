// Charts Configuration and Rendering
// Uses Chart.js for visualizations

// Disable datalabels plugin globally (enable only on specific charts)
Chart.defaults.set('plugins.datalabels', {
    display: false
});

class ChartManager {
    constructor() {
        this.charts = {};
    }

    // Destroy existing chart if it exists
    destroyChart(chartId) {
        if (this.charts[chartId]) {
            this.charts[chartId].destroy();
            delete this.charts[chartId];
        }
    }

    // Create Weekly Revenue Trend Chart
    async createRevenueChart() {
        this.destroyChart('revenueChart');

        const data = await window.dataLoader.loadWeeklyRevenue();

        // Sort by year and week
        const sortedData = data.sort((a, b) => {
            if (a.Year !== b.Year) return a.Year - b.Year;
            return a.Week - b.Week;
        });

        // Take last 12 weeks
        const recentData = sortedData.slice(-12);

        const labels = recentData.map(d => `W${d.Week}`);
        const revenues = recentData.map(d => parseFloat(d.WeeklyRevenue) || 0);

        const ctx = document.getElementById('revenueChart').getContext('2d');
        this.charts['revenueChart'] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Weekly Revenue',
                    data: revenues,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 41, 59, 0.9)',
                        titleColor: '#f1f5f9',
                        bodyColor: '#f1f5f9',
                        borderColor: '#3b82f6',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: false,
                        callbacks: {
                            label: (context) => `Revenue: $${context.parsed.y.toLocaleString()}`
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        },
                        ticks: {
                            color: '#94a3b8',
                            callback: (value) => '$' + (value / 1000).toFixed(0) + 'K'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    }
                }
            }
        });
    }

    // Create Alert Distribution Chart
    async createAlertChart() {
        this.destroyChart('alertChart');

        const data = await window.dataLoader.loadDecisionOutput();

        const alertCounts = {
            HIGH: 0,
            MEDIUM: 0,
            LOW: 0
        };

        data.forEach(row => {
            if (alertCounts.hasOwnProperty(row.alert_level)) {
                alertCounts[row.alert_level]++;
            }
        });

        const ctx = document.getElementById('alertChart').getContext('2d');
        this.charts['alertChart'] = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['HIGH', 'MEDIUM', 'LOW'],
                datasets: [{
                    data: [alertCounts.HIGH, alertCounts.MEDIUM, alertCounts.LOW],
                    backgroundColor: [
                        '#ef4444',
                        '#fbbf24',
                        '#10b981'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#94a3b8',
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 41, 59, 0.9)',
                        titleColor: '#f1f5f9',
                        bodyColor: '#f1f5f9',
                        borderColor: '#3b82f6',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: (context) => {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    },
                    datalabels: {
                        display: true,
                        color: '#fff',
                        font: {
                            weight: 'bold',
                            size: 14
                        },
                        formatter: (value, context) => {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${value}\n(${percentage}%)`;
                        }
                    }
                }
            }
        });
    }

    // Create Top Products Chart
    async createProductsChart() {
        this.destroyChart('productsChart');

        const data = await window.dataLoader.loadProductContribution();

        // Sort by revenue and take top 10
        const sortedData = data.sort((a, b) =>
            parseFloat(b.TotalRevenue) - parseFloat(a.TotalRevenue)
        ).slice(0, 10);

        const labels = sortedData.map(d => {
            const desc = d.Description || 'Unknown';
            return desc.length > 30 ? desc.substring(0, 30) + '...' : desc;
        });
        const revenues = sortedData.map(d => parseFloat(d.TotalRevenue) || 0);

        const ctx = document.getElementById('productsChart').getContext('2d');
        this.charts['productsChart'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Revenue',
                    data: revenues,
                    backgroundColor: 'rgba(249, 115, 22, 0.8)',
                    borderColor: '#f97316',
                    borderWidth: 2,
                    borderRadius: 6
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 41, 59, 0.9)',
                        titleColor: '#f1f5f9',
                        bodyColor: '#f1f5f9',
                        borderColor: '#f97316',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: false,
                        callbacks: {
                            label: (context) => `Revenue: $${context.parsed.x.toLocaleString()}`
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        },
                        ticks: {
                            color: '#94a3b8',
                            callback: (value) => '$' + (value / 1000).toFixed(0) + 'K'
                        }
                    },
                    y: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                size: 10
                            }
                        }
                    }
                }
            }
        });
    }

    // Create Customer Segmentation Chart
    async createCustomerChart() {
        this.destroyChart('customerChart');

        const data = await window.dataLoader.loadCustomers();

        const segmentCounts = {
            'High-Value': 0,
            'Standard': 0
        };

        data.forEach(row => {
            if (segmentCounts.hasOwnProperty(row.Segment)) {
                segmentCounts[row.Segment]++;
            }
        });

        const ctx = document.getElementById('customerChart').getContext('2d');
        this.charts['customerChart'] = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['High-Value', 'Standard'],
                datasets: [{
                    data: [segmentCounts['High-Value'], segmentCounts['Standard']],
                    backgroundColor: [
                        '#10b981',
                        '#3b82f6'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#94a3b8',
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 41, 59, 0.9)',
                        titleColor: '#f1f5f9',
                        bodyColor: '#f1f5f9',
                        borderColor: '#3b82f6',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: (context) => {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    },
                    datalabels: {
                        display: true,
                        color: '#fff',
                        font: {
                            weight: 'bold',
                            size: 14
                        },
                        formatter: (value, context) => {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${value}\n(${percentage}%)`;
                        }
                    }
                }
            }
        });
    }

    // Create Revenue by Country Chart
    async createCountryChart() {
        this.destroyChart('countryChart');

        const data = await window.dataLoader.loadFactSales();

        // Aggregate revenue by country
        const countryRevenue = {};
        data.forEach(row => {
            const country = row.Country || 'Unknown';
            const revenue = parseFloat(row.TotalRevenue) || 0;
            countryRevenue[country] = (countryRevenue[country] || 0) + revenue;
        });

        // Sort and get top 10
        const sorted = Object.entries(countryRevenue)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10);

        const labels = sorted.map(([country]) => country);
        const revenues = sorted.map(([, revenue]) => revenue);

        const ctx = document.getElementById('countryChart').getContext('2d');
        this.charts['countryChart'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Revenue',
                    data: revenues,
                    backgroundColor: 'rgba(16, 185, 129, 0.8)',
                    borderColor: '#10b981',
                    borderWidth: 2,
                    borderRadius: 6
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 41, 59, 0.9)',
                        titleColor: '#f1f5f9',
                        bodyColor: '#f1f5f9',
                        borderColor: '#10b981',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: false,
                        callbacks: {
                            label: (context) => `Revenue: $${context.parsed.x.toLocaleString()}`
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        },
                        ticks: {
                            color: '#94a3b8',
                            callback: (value) => '$' + (value / 1000).toFixed(0) + 'K'
                        }
                    },
                    y: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    }
                }
            }
        });
    }

    // Create Margin Distribution Chart
    async createMarginChart() {
        this.destroyChart('marginChart');

        const data = await window.dataLoader.loadProducts();

        const marginCounts = {
            HIGH: 0,
            MEDIUM: 0,
            LOW: 0
        };

        data.forEach(row => {
            if (marginCounts.hasOwnProperty(row.margin_class)) {
                marginCounts[row.margin_class]++;
            }
        });

        const ctx = document.getElementById('marginChart').getContext('2d');
        this.charts['marginChart'] = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['HIGH Margin', 'MEDIUM Margin', 'LOW Margin'],
                datasets: [{
                    data: [marginCounts.HIGH, marginCounts.MEDIUM, marginCounts.LOW],
                    backgroundColor: [
                        '#10b981',
                        '#3b82f6',
                        '#94a3b8'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#94a3b8',
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 41, 59, 0.9)',
                        titleColor: '#f1f5f9',
                        bodyColor: '#f1f5f9',
                        borderColor: '#3b82f6',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: (context) => {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.parsed / total) * 100).toFixed(1);
                                return `${context.label}: ${context.parsed} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }

    // Create Week-over-Week Change Trend Chart
    async createWoWChart() {
        this.destroyChart('wowChart');

        const data = await window.dataLoader.loadWeeklyRevenue();

        // Sort by year and week
        const sortedData = data.sort((a, b) => {
            if (a.Year !== b.Year) return a.Year - b.Year;
            return a.Week - b.Week;
        });

        // Take last 12 weeks
        const recentData = sortedData.slice(-12);

        const labels = recentData.map(d => `W${d.Week}`);
        const wowChanges = recentData.map(d => parseFloat(d.WoW_Change_Pct) || 0);

        const ctx = document.getElementById('wowChart').getContext('2d');
        this.charts['wowChart'] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'WoW Change %',
                    data: wowChanges,
                    backgroundColor: wowChanges.map(v => v >= 0 ? 'rgba(16, 185, 129, 0.8)' : 'rgba(239, 68, 68, 0.8)'),
                    borderColor: wowChanges.map(v => v >= 0 ? '#10b981' : '#ef4444'),
                    borderWidth: 2,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 41, 59, 0.9)',
                        titleColor: '#f1f5f9',
                        bodyColor: '#f1f5f9',
                        borderColor: '#3b82f6',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: false,
                        callbacks: {
                            label: (context) => {
                                const value = context.parsed.y;
                                return `Change: ${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        },
                        ticks: {
                            color: '#94a3b8',
                            callback: (value) => value + '%'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    }
                }
            }
        });
    }

    // Create Alert Timeline Chart
    async createAlertTimelineChart() {
        this.destroyChart('alertTimelineChart');

        const data = await window.dataLoader.loadDecisionOutput();

        // Group alerts by date and level
        const alertsByDate = {};
        data.forEach(row => {
            const date = row.date;
            if (!alertsByDate[date]) {
                alertsByDate[date] = { HIGH: 0, MEDIUM: 0, LOW: 0 };
            }
            if (alertsByDate[date].hasOwnProperty(row.alert_level)) {
                alertsByDate[date][row.alert_level]++;
            }
        });

        // Sort dates and take last 10
        const sortedDates = Object.keys(alertsByDate).sort().slice(-10);
        const highData = sortedDates.map(date => alertsByDate[date].HIGH);
        const mediumData = sortedDates.map(date => alertsByDate[date].MEDIUM);
        const lowData = sortedDates.map(date => alertsByDate[date].LOW);

        const ctx = document.getElementById('alertTimelineChart').getContext('2d');
        this.charts['alertTimelineChart'] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: sortedDates,
                datasets: [
                    {
                        label: 'HIGH',
                        data: highData,
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'MEDIUM',
                        data: mediumData,
                        borderColor: '#fbbf24',
                        backgroundColor: 'rgba(251, 191, 36, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'LOW',
                        data: lowData,
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#94a3b8',
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 41, 59, 0.9)',
                        titleColor: '#f1f5f9',
                        bodyColor: '#f1f5f9',
                        borderColor: '#3b82f6',
                        borderWidth: 1,
                        padding: 12
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        },
                        ticks: {
                            color: '#94a3b8',
                            stepSize: 1
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8',
                            maxRotation: 45,
                            minRotation: 45
                        }
                    }
                }
            }
        });
    }

    // Initialize all charts
    async initializeAllCharts() {
        await Promise.all([
            this.createRevenueChart(),
            this.createAlertChart(),
            this.createProductsChart(),
            this.createCustomerChart(),
            this.createCountryChart(),
            this.createWoWChart(),
            this.createAlertTimelineChart()
        ]);
    }
}

// Create global instance
window.chartManager = new ChartManager();
