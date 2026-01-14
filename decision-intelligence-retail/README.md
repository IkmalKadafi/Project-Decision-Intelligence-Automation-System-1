# Decision Intelligence & Automation System

**Professional consulting portfolio project demonstrating end-to-end decision intelligence capabilities for retail analytics**

[![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)](https://www.python.org/)
[![Data](https://img.shields.io/badge/Data-UCI%20Online%20Retail-green.svg)](https://archive.ics.uci.edu/ml/datasets/online+retail)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 🎯 Project Overview

This project transforms raw retail transaction data into a **decision-oriented system** that automatically detects performance risks, generates alerts, and provides actionable business recommendations. Built as a professional consulting deliverable, it demonstrates the complete lifecycle of a decision intelligence solution.

### Business Value

- **Early Risk Detection**: Identify revenue drops within 1 day (vs 2-3 weeks manually)
- **Automated Prioritization**: Focus management attention on top 20% critical issues
- **Role-Based Intelligence**: Directors get strategic alerts, Managers get tactical recommendations
- **Action Tracking**: Full accountability from alert generation to resolution

---

## 🏗️ Architecture

```
UCI Online Retail Dataset (ID=352)
        ↓
Data Ingestion (ucimlrepo)
        ↓
Data Cleaning & Transformation
        ↓
Dimensional Model (Fact & Dimensions)
        ↓
KPI Computation Engine
        ↓
Decision Rules Engine
        ↓
Alert Generation & Routing
        ↓
Decision Output (CSV) → Dashboard
```

**Philosophy**: **Decision-First Analytics** — every analysis answers "What decision should be made?"

---

## 📁 Project Structure

```
decision-intelligence-retail/
├── README.md                          # This file
├── requirements.txt                   # Python dependencies
├── .gitignore                        # Git exclusions
│
├── data/
│   ├── processed/                    # Cleaned data & dimensional model
│   │   ├── raw_data.csv
│   │   ├── cleaned_data.csv
│   │   ├── fact_sales.csv
│   │   ├── dim_product.csv
│   │   ├── dim_customer.csv
│   │   └── dim_date.csv
│   │
│   └── analytics/                    # KPIs & decision outputs
│       ├── daily_revenue.csv
│       ├── weekly_revenue.csv
│       ├── product_contribution.csv
│       ├── weekly_product_performance.csv
│       └── decision_output.csv       # ⭐ Main output
│
├── scripts/
│   ├── 01_fetch_data.py              # Data ingestion from UCI
│   ├── 02_data_cleaning.py           # Data quality & transformation
│   ├── 03_data_modeling.py           # Dimensional model creation
│   ├── 04_decision_rules.py          # KPI computation & rules
│   └── 05_alert_generation.py        # Alert classification & routing
│
├── docs/
│   ├── case_story.md                 # Business context (Bahasa Indonesia)
│   ├── decision_mapping.md           # Role-based decision framework
│   ├── decision_rules.md             # Technical rule specifications
│   └── alert_workflow.md             # Alert routing & governance
│
└── dashboard/
    └── dashboard_layout.md           # Dashboard design specs
```

---

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- pip package manager

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd decision-intelligence-retail
   ```

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

### Execution

Run the complete pipeline in sequence:

```bash
# Step 1: Fetch data from UCI
python scripts/01_fetch_data.py

# Step 2: Clean and transform data
python scripts/02_data_cleaning.py

# Step 3: Create dimensional model
python scripts/03_data_modeling.py

# Step 4: Compute KPIs and apply decision rules
python scripts/04_decision_rules.py

# Step 5: Generate and route alerts
python scripts/05_alert_generation.py
```

**Expected Runtime**: ~2-3 minutes total (depending on system)

### Output

After execution, you'll have:
- **Dimensional model** in `data/processed/`
- **KPI metrics** in `data/analytics/`
- **Decision output** in `data/analytics/decision_output.csv` ⭐

---

## 📊 Key Features

### 1. Intelligent Alert System

**Three-tier classification**:
- 🔴 **HIGH**: Revenue drop > 15% WoW → Routed to **Director**
- 🟡 **MEDIUM**: High-margin product drop > 10% → Routed to **Manager**
- 🟢 **LOW**: Low-contribution products → Routed to **Manager**

### 2. Decision Rules Engine

**Rule 1: Revenue Drop Alert**
```python
IF weekly_revenue_change_pct < -15%:
    alert_level = "HIGH"
    recommendation = "Investigate market conditions and competitor activity"
```

**Rule 2: High-Margin Product Protection**
```python
IF margin_class == "HIGH" AND product_wow_change < -10%:
    alert_level = "MEDIUM"
    recommendation = "Consider targeted promotion or bundle offer"
```

**Rule 3: Portfolio Optimization**
```python
IF contribution_pct < 0.01% AND margin_class == "LOW":
    alert_level = "LOW"
    recommendation = "Review for discontinuation or clearance"
```

### 3. Action Tracking

Every alert includes:
- **Date**: When the issue occurred
- **Entity**: What is affected (overall revenue, specific product)
- **Alert Level**: Severity (HIGH/MEDIUM/LOW)
- **Recommendation**: Specific action to take
- **Assigned Role**: Who should handle it
- **Status**: OPEN → IN_PROGRESS → ACTIONED

### 4. Dimensional Model

**Fact Table**:
- `fact_sales`: Daily aggregated sales by product, customer, country

**Dimension Tables**:
- `dim_product`: Product details with margin classification (HIGH/MEDIUM/LOW)
- `dim_customer`: Customer segmentation (High-Value/Standard)
- `dim_date`: Date dimension with week/month attributes

---

## 📈 Sample Output

### decision_output.csv

| date | entity_type | entity_id | alert_level | recommendation | assigned_role | status |
|------|-------------|-----------|-------------|----------------|---------------|--------|
| 2011-W52 | OVERALL_REVENUE | COMPANY | HIGH | Urgent: Revenue dropped 18.5% WoW. Investigate market conditions... | Director | OPEN |
| 2011-W52 | PRODUCT | 22423 | MEDIUM | Consider promotion for 'Premium Tea Set'. High-margin product revenue dropped 12.3%. | Manager | OPEN |
| 2024-01-14 | PRODUCT | 71053 | LOW | Review 'Basic Notebook'. Low margin + minimal contribution (0.008%). Consider discontinuation. | Manager | OPEN |

---

## 📚 Documentation

### Business Documentation (Bahasa Indonesia)

- **[case_story.md](docs/case_story.md)**: Executive summary of business problem, solution approach, and expected outcomes
- **[decision_mapping.md](docs/decision_mapping.md)**: Role-based decision framework (Director vs Manager)
- **[decision_rules.md](docs/decision_rules.md)**: Technical specification of all decision rules with examples
- **[alert_workflow.md](docs/alert_workflow.md)**: Alert routing, governance, and escalation procedures

### Technical Documentation

- **[dashboard_layout.md](dashboard/dashboard_layout.md)**: Dashboard design specifications for Executive and Manager views

**Note**: All business documentation is written in **Bahasa Indonesia** for executive stakeholders, with informative narrative style.

---

## 🎨 Dashboard Design

Two role-specific dashboards designed for decision support:

### Executive Dashboard (Director)
- **Critical Alerts**: HIGH priority alerts requiring strategic decisions
- **Performance Overview**: 4-week trend with anomaly detection
- **Decision Outcomes**: Effectiveness tracking of past actions
- **Trend Analysis**: 12-week view for strategic planning

### Manager Dashboard
- **My Action Items**: Todo list with due dates
- **Active Alerts**: MEDIUM/LOW alerts with filtering
- **Action Tracker**: Progress monitoring for ongoing actions
- **Product Performance**: Top concerns requiring attention

**Recommended Tools**: Power BI, Metabase, or Looker Studio

---

## 🔧 Technical Details

### Data Source

- **Dataset**: UCI Online Retail (ID=352)
- **Records**: ~540K transactions
- **Period**: 2010-2011
- **Retrieval**: Programmatic via `ucimlrepo` package

### Data Quality Rules

1. Remove `Quantity <= 0` (returns/cancellations)
2. Remove `UnitPrice <= 0` (invalid prices)
3. Convert `InvoiceDate` to datetime
4. Fill missing `CustomerID` with "Unknown"
5. Create `Revenue = Quantity × UnitPrice`

### Margin Classification

Products classified into margin tiers based on price percentiles:
- **HIGH**: UnitPrice ≥ 67th percentile
- **MEDIUM**: 33rd ≤ UnitPrice < 67th percentile
- **LOW**: UnitPrice < 33rd percentile

---

## 🎯 Use Cases

### For Data & Analytics Consultants

- **Portfolio Project**: Demonstrate end-to-end decision intelligence capabilities
- **Client Presentations**: Show realistic business problem → solution approach
- **Methodology Template**: Reusable framework for retail clients

### For Business Stakeholders

- **Decision Support**: Understand how data translates to actionable recommendations
- **Governance Framework**: Learn alert routing and accountability structures
- **ROI Justification**: See quantified impact of data-driven decisions

### For Data Scientists

- **Rule-Based Systems**: Alternative to ML for transparent, explainable decisions
- **Dimensional Modeling**: Best practices for analytics-ready data structures
- **KPI Engineering**: Transform raw data into decision-relevant metrics

---

## 🔄 Future Enhancements

### Phase 2: Advanced Analytics

- [ ] Predictive models for revenue forecasting
- [ ] Customer churn prediction
- [ ] Product recommendation engine
- [ ] Anomaly detection using statistical methods

### Phase 3: Automation

- [ ] Automated email notifications
- [ ] Slack/Teams integration
- [ ] Scheduled pipeline execution (cron/Airflow)
- [ ] Real-time dashboard refresh

### Phase 4: Scalability

- [ ] Database backend (PostgreSQL/MySQL)
- [ ] API layer for dashboard integration
- [ ] Multi-tenant support
- [ ] Cloud deployment (AWS/GCP/Azure)

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Data & AI Consulting Agency**

Built as a professional portfolio project demonstrating decision intelligence capabilities.

---

## 🙏 Acknowledgments

- **UCI Machine Learning Repository** for the Online Retail dataset
- **Decision Intelligence** methodology inspired by industry best practices
- **Dimensional Modeling** concepts from Kimball methodology

---

## 📞 Contact

For questions, consulting inquiries, or collaboration opportunities, please contact:

**Email**: entropiata.agency@gmail.com

---

## ⭐ Key Takeaways

This project demonstrates:

1. **End-to-End Thinking**: From raw data to actionable decisions
2. **Business Alignment**: Every technical choice serves a business need
3. **Role-Based Design**: Different stakeholders need different information
4. **Transparency**: Rule-based approach is explainable and maintainable
5. **Professional Quality**: Production-ready code and documentation

**Not a tutorial. Not a dashboard. A complete decision intelligence system.**

---

*Last Updated: 2024-01-14*
