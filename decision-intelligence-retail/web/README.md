# Decision Intelligence Dashboard - Web GUI

## Overview

Interactive web-based dashboard for visualizing and exploring the Decision Intelligence system data.

## Features

### 📈 Dashboard Page
- **Key Statistics Cards**: HIGH/MEDIUM/LOW alerts count, total products
- **Weekly Revenue Trend**: Line chart showing revenue over time
- **Alert Distribution**: Pie chart of alert severity levels
- **Top 10 Products**: Bar chart of highest revenue products
- **Customer Segmentation**: Donut chart of customer segments

### 📋 Data Explorer Page
- **Multiple Datasets**: Switch between Decision Output, Fact Sales, Products, and Customers
- **Search Functionality**: Real-time search across all columns
- **Pagination**: 50 rows per page for easy browsing
- **Formatted Display**: Currency formatting, colored alert levels

### 💡 Recommendations Page
- **Alert Cards**: Visual cards for each recommendation
- **Severity Indicators**: Color-coded by alert level (🔴 HIGH, 🟡 MEDIUM, 🟢 LOW)
- **Filtering**: Filter alerts by severity level
- **Detailed Information**: Date, entity, assigned role, and recommendation

## How to Run

### Method 1: Using Python Server (Recommended)

1. **Navigate to project directory**:
   ```bash
   cd "d:\Kadafi workspace\Entropiata Agency\Project-Decision-Intelligence-Automation-System-1\decision-intelligence-retail"
   ```

2. **Run the server script**:
   ```bash
   python run_dashboard.py
   ```

3. **Open your browser** and go to:
   ```
   http://localhost:8000/web/index.html
   ```

### Method 2: Using Python's Built-in Server

```bash
python -m http.server 8000
```

Then navigate to: `http://localhost:8000/web/index.html`

### Method 3: Using Node.js (if installed)

```bash
npx http-server -p 8000
```

Then navigate to: `http://localhost:8000/web/index.html`

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Charts**: Chart.js 4.4.0 (CDN)
- **Design**: Modern glassmorphism with gradients
- **Data Loading**: Fetch API for CSV files
- **No Build Required**: Pure static files

## File Structure

```
web/
├── index.html          # Main dashboard HTML
├── css/
│   └── styles.css      # Modern styling
└── js/
    ├── app.js          # Main application logic
    ├── data-loader.js  # CSV loading utilities
    └── charts.js       # Chart.js configurations
```

## Browser Compatibility

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ⚠️ Requires modern browser with ES6 support

## Notes

- **CORS Requirement**: Must be served via HTTP server (not file://)
- **Data Source**: Reads CSV files from `../data/` directory
- **Responsive**: Works on desktop, tablet, and mobile
- **No Backend**: Completely client-side application

## Troubleshooting

**Issue**: Charts not loading
- **Solution**: Ensure you're accessing via HTTP server, not file:// protocol

**Issue**: Data not showing
- **Solution**: Verify CSV files exist in `data/processed/` and `data/analytics/`

**Issue**: Port 8000 already in use
- **Solution**: Change PORT in `run_dashboard.py` or use different port

## Screenshots

The dashboard features:
- Dark theme with blue/orange accent colors
- Glassmorphism cards with backdrop blur
- Smooth animations and hover effects
- Professional data visualizations
- Mobile-responsive layout

---

**Created**: 2026-01-14  
**Version**: 1.0  
**Author**: Decision Intelligence System
