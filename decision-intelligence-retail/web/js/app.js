// Main Application Logic
// Handles page navigation, data table, and recommendations

class App {
    constructor() {
        this.currentPage = 'dashboard';
        this.currentTable = 'decision_output';
        this.currentFilter = 'all';
        this.currentPageNum = 1;
        this.rowsPerPage = 50;
        this.tableData = [];
        this.filteredData = [];
        this.searchTerm = '';
    }

    // Initialize the application
    async init() {
        this.showLoading();

        // Set up event listeners
        this.setupNavigation();
        this.setupDataExplorer();
        this.setupRecommendations();

        // Load initial data
        await this.loadDashboardStats();
        await window.chartManager.initializeAllCharts();
        await this.loadRecommendations();

        this.hideLoading();
    }

    // Show/hide loading overlay
    showLoading() {
        document.getElementById('loading-overlay').classList.remove('hidden');
    }

    hideLoading() {
        document.getElementById('loading-overlay').classList.add('hidden');
    }

    // Setup navigation
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const page = e.currentTarget.dataset.page;
                this.navigateTo(page);
            });
        });
    }

    // Navigate to a page
    navigateTo(page) {
        // Update nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === page) {
                link.classList.add('active');
            }
        });

        // Update pages
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });
        document.getElementById(`${page}-page`).classList.add('active');

        this.currentPage = page;

        // Load page-specific data
        if (page === 'data' && this.tableData.length === 0) {
            this.loadTableData(this.currentTable);
        }
    }

    // Load dashboard statistics
    async loadDashboardStats() {
        const alerts = await window.dataLoader.loadDecisionOutput();
        const products = await window.dataLoader.loadProducts();

        const alertCounts = {
            HIGH: 0,
            MEDIUM: 0,
            LOW: 0
        };

        alerts.forEach(row => {
            if (alertCounts.hasOwnProperty(row.alert_level)) {
                alertCounts[row.alert_level]++;
            }
        });

        document.getElementById('high-alerts-count').textContent = alertCounts.HIGH;
        document.getElementById('medium-alerts-count').textContent = alertCounts.MEDIUM;
        document.getElementById('low-alerts-count').textContent = alertCounts.LOW;
        document.getElementById('total-products').textContent = products.length.toLocaleString();

        // Generate insights
        await this.generateInsights();
    }

    // Generate key insights
    async generateInsights() {
        const weeklyRevenue = await window.dataLoader.loadWeeklyRevenue();
        const alerts = await window.dataLoader.loadDecisionOutput();
        const products = await window.dataLoader.loadProducts();

        const insights = [];

        // Insight 1: Revenue Trend
        const recentWeeks = weeklyRevenue.slice(-4);
        const avgWoW = recentWeeks.reduce((sum, w) => sum + (parseFloat(w.WoW_Change_Pct) || 0), 0) / recentWeeks.length;

        if (avgWoW < -5) {
            insights.push({
                type: 'warning',
                icon: '📉',
                title: 'Revenue Declining',
                value: `${avgWoW.toFixed(1)}%`,
                description: 'Average WoW change over last 4 weeks is negative. Immediate action required to reverse the trend.'
            });
        } else if (avgWoW > 5) {
            insights.push({
                type: 'success',
                icon: '📈',
                title: 'Revenue Growing',
                value: `+${avgWoW.toFixed(1)}%`,
                description: 'Strong positive momentum in revenue. Continue current strategies and monitor for sustainability.'
            });
        } else {
            insights.push({
                type: '',
                icon: '📊',
                title: 'Revenue Stable',
                value: `${avgWoW.toFixed(1)}%`,
                description: 'Revenue showing stable performance. Look for opportunities to accelerate growth.'
            });
        }

        // Insight 2: Critical Alerts
        const highAlerts = alerts.filter(a => a.alert_level === 'HIGH');
        if (highAlerts.length > 0) {
            insights.push({
                type: 'warning',
                icon: '🔴',
                title: 'Critical Alerts',
                value: highAlerts.length,
                description: `${highAlerts.length} HIGH priority alerts require immediate director attention. Average response time target: 24 hours.`
            });
        }

        // Insight 3: High-Margin Products
        const highMarginProducts = products.filter(p => p.margin_class === 'HIGH');
        const highMarginPct = (highMarginProducts.length / products.length * 100).toFixed(1);

        insights.push({
            type: 'success',
            icon: '💎',
            title: 'High-Margin Products',
            value: `${highMarginPct}%`,
            description: `${highMarginProducts.length} products classified as high-margin. Focus on protecting and promoting these items.`
        });

        // Insight 4: Action Required
        const openAlerts = alerts.filter(a => a.status === 'OPEN');
        if (openAlerts.length > 20) {
            insights.push({
                type: 'warning',
                icon: '⚠️',
                title: 'Pending Actions',
                value: openAlerts.length,
                description: 'High number of open alerts. Review and assign actions to prevent backlog accumulation.'
            });
        } else {
            insights.push({
                type: 'success',
                icon: '✅',
                title: 'Action Tracking',
                value: openAlerts.length,
                description: 'Manageable number of open alerts. Maintain current response rate and accountability.'
            });
        }

        // Render insights
        const container = document.getElementById('insights-container');
        const insightsHTML = insights.map(insight => `
            <div class="insight-card ${insight.type}">
                <div class="insight-icon">${insight.icon}</div>
                <div class="insight-title">${insight.title}</div>
                <div class="insight-value">${insight.value}</div>
                <div class="insight-description">${insight.description}</div>
            </div>
        `).join('');

        container.innerHTML = insightsHTML;
    }

    // Setup data explorer
    setupDataExplorer() {
        // Tab switching
        const tabs = document.querySelectorAll('.tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const table = e.currentTarget.dataset.table;

                // Update active tab
                tabs.forEach(t => t.classList.remove('active'));
                e.currentTarget.classList.add('active');

                // Load table data
                this.currentTable = table;
                this.currentPageNum = 1;
                this.loadTableData(table);
            });
        });

        // Search
        document.getElementById('search-input').addEventListener('input', (e) => {
            this.searchTerm = e.target.value.toLowerCase();
            this.filterTableData();
        });

        // Pagination
        document.getElementById('prev-page').addEventListener('click', () => {
            if (this.currentPageNum > 1) {
                this.currentPageNum--;
                this.renderTable();
            }
        });

        document.getElementById('next-page').addEventListener('click', () => {
            const totalPages = Math.ceil(this.filteredData.length / this.rowsPerPage);
            if (this.currentPageNum < totalPages) {
                this.currentPageNum++;
                this.renderTable();
            }
        });
    }

    // Load table data
    async loadTableData(tableName) {
        this.showLoading();

        let data = [];
        switch (tableName) {
            case 'decision_output':
                data = await window.dataLoader.loadDecisionOutput();
                break;
            case 'fact_sales':
                data = await window.dataLoader.loadFactSales();
                break;
            case 'dim_product':
                data = await window.dataLoader.loadProducts();
                break;
            case 'dim_customer':
                data = await window.dataLoader.loadCustomers();
                break;
        }

        this.tableData = data;
        this.filterTableData();

        this.hideLoading();
    }

    // Filter table data based on search
    filterTableData() {
        if (!this.searchTerm) {
            this.filteredData = this.tableData;
        } else {
            this.filteredData = this.tableData.filter(row => {
                return Object.values(row).some(value =>
                    String(value).toLowerCase().includes(this.searchTerm)
                );
            });
        }

        this.currentPageNum = 1;
        this.renderTable();
    }

    // Render table
    renderTable() {
        if (this.filteredData.length === 0) {
            document.getElementById('table-head').innerHTML = '';
            document.getElementById('table-body').innerHTML = '<tr><td colspan="100" style="text-align: center; padding: 2rem; color: var(--text-secondary);">No data available</td></tr>';
            document.getElementById('table-rows-info').textContent = '0 rows';
            return;
        }

        // Render headers
        const headers = Object.keys(this.filteredData[0]);
        const headerHTML = headers.map(h => `<th>${h}</th>`).join('');
        document.getElementById('table-head').innerHTML = `<tr>${headerHTML}</tr>`;

        // Pagination
        const start = (this.currentPageNum - 1) * this.rowsPerPage;
        const end = Math.min(start + this.rowsPerPage, this.filteredData.length);
        const pageData = this.filteredData.slice(start, end);

        // Render rows
        const rowsHTML = pageData.map(row => {
            const cells = headers.map(h => {
                let value = row[h];

                // Format specific columns
                if (h === 'alert_level') {
                    const level = value.toLowerCase();
                    value = `<span class="alert-level ${level}">${value}</span>`;
                } else if (h.includes('Revenue') || h.includes('Price')) {
                    const num = parseFloat(value);
                    if (!isNaN(num)) {
                        value = '$' + num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                    }
                }

                return `<td>${value}</td>`;
            }).join('');
            return `<tr>${cells}</tr>`;
        }).join('');

        document.getElementById('table-body').innerHTML = rowsHTML;

        // Update info
        document.getElementById('table-rows-info').textContent = `${this.filteredData.length.toLocaleString()} rows`;

        const totalPages = Math.ceil(this.filteredData.length / this.rowsPerPage);
        document.getElementById('page-info').textContent = `Page ${this.currentPageNum} of ${totalPages}`;

        // Update pagination buttons
        document.getElementById('prev-page').disabled = this.currentPageNum === 1;
        document.getElementById('next-page').disabled = this.currentPageNum === totalPages;
    }

    // Setup recommendations page
    setupRecommendations() {
        const filterBtns = document.querySelectorAll('.filter-btn');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.currentTarget.dataset.filter;

                // Update active filter
                filterBtns.forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');

                this.currentFilter = filter;
                this.renderRecommendations();
            });
        });
    }

    // Load recommendations
    async loadRecommendations() {
        const alerts = await window.dataLoader.loadDecisionOutput();
        this.recommendations = alerts;
        this.renderRecommendations();
    }

    // Render recommendations
    renderRecommendations() {
        let filtered = this.recommendations;

        if (this.currentFilter !== 'all') {
            filtered = this.recommendations.filter(r => r.alert_level === this.currentFilter);
        }

        const container = document.getElementById('alerts-container');

        if (filtered.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No alerts found</p>';
            return;
        }

        const cardsHTML = filtered.map(alert => {
            const level = alert.alert_level.toLowerCase();
            const icon = level === 'high' ? '🔴' : level === 'medium' ? '🟡' : '🟢';

            // Determine entity icon
            const entityIcon = alert.entity_type === 'OVERALL_REVENUE' ? '💰' :
                alert.entity_type === 'PRODUCT' ? '📦' : '📊';

            // Status badge styling
            const statusClass = alert.status === 'OPEN' ? 'status-open' :
                alert.status === 'IN_PROGRESS' ? 'status-progress' : 'status-actioned';
            const statusText = alert.status.replace('_', ' ');

            return `
                <div class="alert-card ${level}">
                    <div class="alert-header">
                        <div>
                            <span class="alert-level ${level}">${icon} ${alert.alert_level}</span>
                            <span class="alert-status ${statusClass}">${statusText}</span>
                        </div>
                        <div class="alert-meta">
                            <div>📅 ${alert.date}</div>
                            <div>👤 ${alert.assigned_role}</div>
                        </div>
                    </div>
                    <div class="alert-entity">
                        <span class="entity-icon">${entityIcon}</span>
                        <div>
                            <div class="entity-type">${alert.entity_type}</div>
                            ${alert.entity_id !== 'COMPANY' ? `<div class="entity-id">ID: ${alert.entity_id}</div>` : '<div class="entity-id">Company-wide Impact</div>'}
                        </div>
                    </div>
                    <div class="alert-recommendation">
                        <strong>💡 Recommendation:</strong><br>
                        ${alert.recommendation}
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = cardsHTML;
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
});
