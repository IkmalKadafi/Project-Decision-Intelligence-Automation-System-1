"""
Decision Rules Engine
Computes KPIs and implements business decision rules
"""

import pandas as pd
import numpy as np
import os

def compute_kpis_and_rules():
    """Compute KPIs and apply decision rules"""
    
    print("=" * 60)
    print("DECISION RULES ENGINE - KPI COMPUTATION")
    print("=" * 60)
    
    # Load data
    print("\n[1/6] Loading dimensional model...")
    fact_sales = pd.read_csv("data/processed/fact_sales.csv")
    dim_product = pd.read_csv("data/processed/dim_product.csv")
    fact_sales['Date'] = pd.to_datetime(fact_sales['Date'])
    
    print(f"✓ Loaded fact_sales: {len(fact_sales):,} records")
    print(f"✓ Loaded dim_product: {len(dim_product):,} products")
    
    # Compute daily revenue
    print("\n[2/6] Computing daily revenue metrics...")
    daily_revenue = fact_sales.groupby('Date').agg({
        'TotalRevenue': 'sum',
        'OrderCount': 'sum'
    }).reset_index()
    daily_revenue.columns = ['Date', 'DailyRevenue', 'DailyOrders']
    
    print(f"  ✓ Daily revenue computed for {len(daily_revenue):,} days")
    
    # Compute weekly revenue
    print("\n[3/6] Computing weekly revenue and WoW change...")
    daily_revenue['Year'] = daily_revenue['Date'].dt.year
    daily_revenue['Week'] = daily_revenue['Date'].dt.isocalendar().week
    
    weekly_revenue = daily_revenue.groupby(['Year', 'Week']).agg({
        'DailyRevenue': 'sum',
        'DailyOrders': 'sum'
    }).reset_index()
    weekly_revenue.columns = ['Year', 'Week', 'WeeklyRevenue', 'WeeklyOrders']
    
    # Calculate WoW change
    weekly_revenue['PrevWeekRevenue'] = weekly_revenue['WeeklyRevenue'].shift(1)
    weekly_revenue['WoW_Change_Pct'] = (
        (weekly_revenue['WeeklyRevenue'] - weekly_revenue['PrevWeekRevenue']) / 
        weekly_revenue['PrevWeekRevenue'] * 100
    )
    
    print(f"  ✓ Weekly revenue computed for {len(weekly_revenue):,} weeks")
    print(f"  ✓ Average WoW change: {weekly_revenue['WoW_Change_Pct'].mean():.2f}%")
    
    # Compute product contribution
    print("\n[4/6] Computing product contribution...")
    product_revenue = fact_sales.groupby('ProductID').agg({
        'TotalRevenue': 'sum',
        'TotalQuantity': 'sum'
    }).reset_index()
    
    total_revenue = product_revenue['TotalRevenue'].sum()
    product_revenue['Contribution_Pct'] = (
        product_revenue['TotalRevenue'] / total_revenue * 100
    )
    
    # Merge with margin class
    product_revenue = product_revenue.merge(
        dim_product[['ProductID', 'margin_class', 'Description']], 
        on='ProductID', 
        how='left'
    )
    
    print(f"  ✓ Product contribution computed for {len(product_revenue):,} products")
    
    # Compute trend direction
    print("\n[5/6] Computing trend direction flags...")
    weekly_revenue['TrendDirection'] = weekly_revenue['WoW_Change_Pct'].apply(
        lambda x: 'UP' if x > 5 else ('DOWN' if x < -5 else 'STABLE')
    )
    
    trend_counts = weekly_revenue['TrendDirection'].value_counts()
    print(f"  ✓ Trend flags computed:")
    for trend, count in trend_counts.items():
        print(f"    - {trend}: {count} weeks")
    
    # Apply decision rules
    print("\n[6/6] Applying decision rules...")
    
    # Rule 1: Revenue drop > 15% WoW
    high_alerts = weekly_revenue[weekly_revenue['WoW_Change_Pct'] < -15].copy()
    print(f"  ✓ HIGH alerts (revenue drop > 15%): {len(high_alerts)}")
    
    # Rule 2: High-margin product revenue drop
    # Get weekly product revenue
    fact_sales['Year'] = fact_sales['Date'].dt.year
    fact_sales['Week'] = fact_sales['Date'].dt.isocalendar().week
    
    weekly_product = fact_sales.groupby(['Year', 'Week', 'ProductID']).agg({
        'TotalRevenue': 'sum'
    }).reset_index()
    
    weekly_product = weekly_product.merge(
        dim_product[['ProductID', 'margin_class', 'Description']], 
        on='ProductID', 
        how='left'
    )
    
    # Calculate product WoW change
    weekly_product = weekly_product.sort_values(['ProductID', 'Year', 'Week'])
    weekly_product['PrevWeekRevenue'] = weekly_product.groupby('ProductID')['TotalRevenue'].shift(1)
    weekly_product['WoW_Change_Pct'] = (
        (weekly_product['TotalRevenue'] - weekly_product['PrevWeekRevenue']) / 
        weekly_product['PrevWeekRevenue'] * 100
    )
    
    high_margin_drops = weekly_product[
        (weekly_product['margin_class'] == 'HIGH') & 
        (weekly_product['WoW_Change_Pct'] < -10)
    ].copy()
    
    print(f"  ✓ High-margin product drops: {len(high_margin_drops)}")
    
    # Save KPI metrics
    print("\nSaving KPI metrics...")
    output_dir = "data/analytics"
    os.makedirs(output_dir, exist_ok=True)
    
    # Combine all KPIs
    kpi_metrics = {
        'daily_revenue': daily_revenue,
        'weekly_revenue': weekly_revenue,
        'product_contribution': product_revenue,
        'weekly_product_performance': weekly_product
    }
    
    # Save to CSV
    daily_revenue.to_csv(f"{output_dir}/daily_revenue.csv", index=False)
    weekly_revenue.to_csv(f"{output_dir}/weekly_revenue.csv", index=False)
    product_revenue.to_csv(f"{output_dir}/product_contribution.csv", index=False)
    weekly_product.to_csv(f"{output_dir}/weekly_product_performance.csv", index=False)
    
    print(f"  ✓ Saved daily_revenue.csv")
    print(f"  ✓ Saved weekly_revenue.csv")
    print(f"  ✓ Saved product_contribution.csv")
    print(f"  ✓ Saved weekly_product_performance.csv")
    
    print("\n" + "=" * 60)
    print("DECISION RULES ENGINE COMPLETE")
    print("=" * 60)
    
    return kpi_metrics

if __name__ == "__main__":
    compute_kpis_and_rules()
