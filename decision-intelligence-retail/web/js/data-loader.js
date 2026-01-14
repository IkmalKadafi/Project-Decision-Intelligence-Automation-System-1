// Data Loader Utility
// Handles CSV file loading and parsing

class DataLoader {
    constructor() {
        this.cache = {};
    }

    // Parse CSV text to array of objects
    parseCSV(text) {
        const lines = text.trim().split('\n');
        const headers = lines[0].split(',').map(h => h.trim());
        
        const data = [];
        for (let i = 1; i < lines.length; i++) {
            const values = this.parseCSVLine(lines[i]);
            if (values.length === headers.length) {
                const row = {};
                headers.forEach((header, index) => {
                    row[header] = values[index].trim();
                });
                data.push(row);
            }
        }
        
        return data;
    }

    // Parse a single CSV line (handles quoted values)
    parseCSVLine(line) {
        const values = [];
        let current = '';
        let inQuotes = false;
        
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                values.push(current);
                current = '';
            } else {
                current += char;
            }
        }
        
        values.push(current);
        return values;
    }

    // Load CSV file
    async loadCSV(filename) {
        // Check cache first
        if (this.cache[filename]) {
            return this.cache[filename];
        }

        try {
            const response = await fetch(`../data/${filename}`);
            if (!response.ok) {
                throw new Error(`Failed to load ${filename}`);
            }
            
            const text = await response.text();
            const data = this.parseCSV(text);
            
            // Cache the data
            this.cache[filename] = data;
            
            return data;
        } catch (error) {
            console.error(`Error loading ${filename}:`, error);
            return [];
        }
    }

    // Load decision output
    async loadDecisionOutput() {
        return await this.loadCSV('analytics/decision_output.csv');
    }

    // Load fact sales
    async loadFactSales() {
        return await this.loadCSV('processed/fact_sales.csv');
    }

    // Load products
    async loadProducts() {
        return await this.loadCSV('processed/dim_product.csv');
    }

    // Load customers
    async loadCustomers() {
        return await this.loadCSV('processed/dim_customer.csv');
    }

    // Load weekly revenue
    async loadWeeklyRevenue() {
        return await this.loadCSV('analytics/weekly_revenue.csv');
    }

    // Load product contribution
    async loadProductContribution() {
        return await this.loadCSV('analytics/product_contribution.csv');
    }
}

// Create global instance
window.dataLoader = new DataLoader();
