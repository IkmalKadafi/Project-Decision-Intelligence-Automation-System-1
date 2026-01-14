"""
Data Modeling Script
Creates dimensional model for decision intelligence
"""

import pandas as pd
import numpy as np
import os

def create_dimensional_model():
    """Create fact and dimension tables"""
    
    print("=" * 60)
    print("DATA MODELING - DIMENSIONAL MODEL")
    print("=" * 60)
    
    # Load cleaned data
    print("\n[1/5] Loading cleaned data...")
    df = pd.read_csv("data/processed/cleaned_data.csv")
    df['InvoiceDate'] = pd.to_datetime(df['InvoiceDate'])
    print(f"✓ Loaded {len(df):,} records")
    
    # Create synthetic ProductID based on Description (since StockCode is missing)
    print("\n[2/5] Creating product identifiers...")
    df['ProductID'] = df.groupby('Description').ngroup() + 1
    print(f"✓ Created {df['ProductID'].nunique():,} unique product IDs")
    
    # Create dim_date
    print("\n[3/5] Creating dim_date...")
    df['Date'] = df['InvoiceDate'].dt.date
    df['Year'] = df['InvoiceDate'].dt.year
    df['Month'] = df['InvoiceDate'].dt.month
    df['Week'] = df['InvoiceDate'].dt.isocalendar().week
    df['DayOfWeek'] = df['InvoiceDate'].dt.dayofweek
    df['DayName'] = df['InvoiceDate'].dt.day_name()
    
    dim_date = df[['Date', 'Year', 'Month', 'Week', 'DayOfWeek', 'DayName']].drop_duplicates()
    dim_date = dim_date.sort_values('Date').reset_index(drop=True)
    dim_date['DateID'] = range(1, len(dim_date) + 1)
    
    print(f"  ✓ Created dim_date with {len(dim_date):,} unique dates")
    
    # Create dim_product with margin classification
    print("\n[4/5] Creating dim_product with margin classification...")
    dim_product = df.groupby(['ProductID', 'Description']).agg({
        'UnitPrice': 'mean'  # Average price for products
    }).reset_index()
    
    # Simulate margin_class based on price percentiles
    price_33 = dim_product['UnitPrice'].quantile(0.33)
    price_67 = dim_product['UnitPrice'].quantile(0.67)
    
    def classify_margin(price):
        if price >= price_67:
            return 'HIGH'
        elif price >= price_33:
            return 'MEDIUM'
        else:
            return 'LOW'
    
    dim_product['margin_class'] = dim_product['UnitPrice'].apply(classify_margin)
    dim_product = dim_product.sort_values('ProductID').reset_index(drop=True)
    
    print(f"  ✓ Created dim_product with {len(dim_product):,} products")
    print(f"    - HIGH margin: {(dim_product['margin_class'] == 'HIGH').sum():,}")
    print(f"    - MEDIUM margin: {(dim_product['margin_class'] == 'MEDIUM').sum():,}")
    print(f"    - LOW margin: {(dim_product['margin_class'] == 'LOW').sum():,}")
    
    # Create dim_customer
    print("\n[5/5] Creating dim_customer...")
    customer_agg = df.groupby('CustomerID').agg({
        'Revenue': 'sum',
        'InvoiceDate': 'count'  # Count transactions as proxy for orders
    }).reset_index()
    customer_agg.columns = ['CustomerID', 'TotalRevenue', 'TotalOrders']
    
    # Simple segmentation based on revenue
    revenue_median = customer_agg['TotalRevenue'].median()
    customer_agg['Segment'] = customer_agg['TotalRevenue'].apply(
        lambda x: 'High-Value' if x >= revenue_median else 'Standard'
    )
    
    dim_customer = customer_agg
    dim_customer['CustomerKey'] = range(1, len(dim_customer) + 1)
    
    print(f"  ✓ Created dim_customer with {len(dim_customer):,} customers")
    print(f"    - High-Value: {(dim_customer['Segment'] == 'High-Value').sum():,}")
    print(f"    - Standard: {(dim_customer['Segment'] == 'Standard').sum():,}")
    
    # Create fact_sales (daily aggregation)
    print("\n[6/6] Creating fact_sales (daily aggregation)...")
    fact_sales = df.groupby(['Date', 'ProductID', 'CustomerID', 'Country']).agg({
        'Quantity': 'sum',
        'Revenue': 'sum',
        'InvoiceDate': 'count'  # Count as order proxy
    }).reset_index()
    fact_sales.columns = ['Date', 'ProductID', 'CustomerID', 'Country', 
                          'TotalQuantity', 'TotalRevenue', 'OrderCount']
    
    print(f"  ✓ Created fact_sales with {len(fact_sales):,} records")
    
    # Save all tables
    print("\nSaving dimensional model tables...")
    output_dir = "data/processed"
    
    dim_date.to_csv(f"{output_dir}/dim_date.csv", index=False)
    print(f"  ✓ Saved dim_date.csv")
    
    dim_product.to_csv(f"{output_dir}/dim_product.csv", index=False)
    print(f"  ✓ Saved dim_product.csv")
    
    dim_customer.to_csv(f"{output_dir}/dim_customer.csv", index=False)
    print(f"  ✓ Saved dim_customer.csv")
    
    fact_sales.to_csv(f"{output_dir}/fact_sales.csv", index=False)
    print(f"  ✓ Saved fact_sales.csv")
    
    print("\n" + "=" * 60)
    print("DATA MODELING COMPLETE")
    print("=" * 60)
    
    return fact_sales, dim_product, dim_customer, dim_date

if __name__ == "__main__":
    create_dimensional_model()
