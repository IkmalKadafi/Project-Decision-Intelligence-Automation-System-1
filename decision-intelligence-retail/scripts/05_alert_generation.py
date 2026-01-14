"""
Alert Generation & Routing
Generates alerts, classifies severity, and routes to appropriate roles
"""

import pandas as pd
import numpy as np
from datetime import datetime
import os

def generate_alerts():
    """Generate and route alerts based on decision rules"""
    
    print("=" * 60)
    print("ALERT GENERATION & ROUTING")
    print("=" * 60)
    
    # Load KPI data
    print("\n[1/5] Loading KPI metrics...")
    weekly_revenue = pd.read_csv("data/analytics/weekly_revenue.csv")
    weekly_product = pd.read_csv("data/analytics/weekly_product_performance.csv")
    product_contrib = pd.read_csv("data/analytics/product_contribution.csv")
    
    print(f"✓ Loaded weekly revenue data")
    print(f"✓ Loaded product performance data")
    
    # Initialize decision output
    decision_output = []
    
    # Alert Type 1: Overall Revenue Drop > 15% WoW
    print("\n[2/5] Generating HIGH alerts (revenue drop > 15%)...")
    high_revenue_alerts = weekly_revenue[weekly_revenue['WoW_Change_Pct'] < -15].copy()
    
    for _, row in high_revenue_alerts.iterrows():
        decision_output.append({
            'date': f"{int(row['Year'])}-W{int(row['Week'])}",
            'entity_type': 'OVERALL_REVENUE',
            'entity_id': 'COMPANY',
            'alert_level': 'HIGH',
            'recommendation': f"Urgent: Revenue dropped {abs(row['WoW_Change_Pct']):.1f}% WoW. Investigate market conditions and competitor activity.",
            'assigned_role': 'Director',
            'status': 'OPEN'
        })
    
    print(f"  ✓ Generated {len(high_revenue_alerts)} HIGH alerts for Directors")
    
    # Alert Type 2: High-Margin Product Revenue Drop > 10%
    print("\n[3/5] Generating MEDIUM alerts (high-margin product drops)...")
    high_margin_drops = weekly_product[
        (weekly_product['margin_class'] == 'HIGH') & 
        (weekly_product['WoW_Change_Pct'] < -10) &
        (weekly_product['WoW_Change_Pct'].notna())
    ].copy()
    
    # Get top 20 by revenue impact
    high_margin_drops = high_margin_drops.nlargest(20, 'PrevWeekRevenue')
    
    for _, row in high_margin_drops.iterrows():
        decision_output.append({
            'date': f"{int(row['Year'])}-W{int(row['Week'])}",
            'entity_type': 'PRODUCT',
            'entity_id': str(row['ProductID']),
            'alert_level': 'MEDIUM',
            'recommendation': f"Consider promotion for '{row['Description'][:50]}'. High-margin product revenue dropped {abs(row['WoW_Change_Pct']):.1f}%.",
            'assigned_role': 'Manager',
            'status': 'OPEN'
        })
    
    print(f"  ✓ Generated {len(high_margin_drops)} MEDIUM alerts for Managers")
    
    # Alert Type 3: Low contribution products (potential discontinuation)
    print("\n[4/5] Generating LOW alerts (low contribution products)...")
    low_contrib = product_contrib[
        (product_contrib['Contribution_Pct'] < 0.01) & 
        (product_contrib['margin_class'] == 'LOW')
    ].copy()
    
    # Sample top 15
    low_contrib_sample = low_contrib.nsmallest(15, 'Contribution_Pct')
    
    for _, row in low_contrib_sample.iterrows():
        decision_output.append({
            'date': datetime.now().strftime('%Y-%m-%d'),
            'entity_type': 'PRODUCT',
            'entity_id': str(row['ProductID']),
            'alert_level': 'LOW',
            'recommendation': f"Review '{row['Description'][:50]}'. Low margin + minimal contribution ({row['Contribution_Pct']:.3f}%). Consider discontinuation.",
            'assigned_role': 'Manager',
            'status': 'OPEN'
        })
    
    print(f"  ✓ Generated {len(low_contrib_sample)} LOW alerts for Managers")
    
    # Create decision output dataframe
    print("\n[5/5] Compiling decision output...")
    decision_df = pd.DataFrame(decision_output)
    
    # Summary statistics
    print(f"\n  Alert Summary:")
    print(f"  ✓ Total alerts: {len(decision_df)}")
    print(f"\n  By Level:")
    for level in ['HIGH', 'MEDIUM', 'LOW']:
        count = (decision_df['alert_level'] == level).sum()
        print(f"    - {level}: {count}")
    
    print(f"\n  By Role:")
    for role in decision_df['assigned_role'].unique():
        count = (decision_df['assigned_role'] == role).sum()
        print(f"    - {role}: {count}")
    
    # Save decision output
    output_path = "data/analytics/decision_output.csv"
    decision_df.to_csv(output_path, index=False)
    
    print(f"\n✓ Decision output saved to {output_path}")
    print(f"\n  Columns: {list(decision_df.columns)}")
    
    print("\n" + "=" * 60)
    print("ALERT GENERATION COMPLETE")
    print("=" * 60)
    
    return decision_df

if __name__ == "__main__":
    generate_alerts()
