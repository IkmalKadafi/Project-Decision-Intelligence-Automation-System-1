"""
Data Cleaning Script
Applies data quality rules and transformations to raw retail data
"""

import pandas as pd
import os

def clean_data():
    """Clean and transform raw retail data"""
    
    print("=" * 60)
    print("DATA CLEANING & TRANSFORMATION")
    print("=" * 60)
    
    # Load raw data
    print("\n[1/6] Loading raw data...")
    raw_path = "data/processed/raw_data.csv"
    df = pd.read_csv(raw_path)
    print(f"✓ Loaded {len(df):,} records")
    
    # Initial data quality check
    print(f"\n[2/6] Initial Data Quality:")
    print(f"  - Total records: {len(df):,}")
    print(f"  - Missing CustomerID: {df['CustomerID'].isna().sum():,}")
    print(f"  - Negative/Zero Quantity: {(df['Quantity'] <= 0).sum():,}")
    print(f"  - Negative/Zero UnitPrice: {(df['UnitPrice'] <= 0).sum():,}")
    
    # Apply cleaning rules
    print(f"\n[3/6] Applying cleaning rules...")
    
    # Rule 1: Remove invalid quantities
    before = len(df)
    df = df[df['Quantity'] > 0]
    print(f"  ✓ Removed {before - len(df):,} records with Quantity <= 0")
    
    # Rule 2: Remove invalid prices
    before = len(df)
    df = df[df['UnitPrice'] > 0]
    print(f"  ✓ Removed {before - len(df):,} records with UnitPrice <= 0")
    
    # Rule 3: Convert InvoiceDate to datetime
    print(f"\n[4/6] Converting InvoiceDate to datetime...")
    df['InvoiceDate'] = pd.to_datetime(df['InvoiceDate'])
    print(f"  ✓ Date range: {df['InvoiceDate'].min()} to {df['InvoiceDate'].max()}")
    
    # Rule 4: Fill missing CustomerID
    print(f"\n[5/6] Handling missing CustomerID...")
    missing_before = df['CustomerID'].isna().sum()
    df['CustomerID'] = df['CustomerID'].fillna('Unknown')
    print(f"  ✓ Filled {missing_before:,} missing CustomerID with 'Unknown'")
    
    # Rule 5: Create Revenue column
    print(f"\n[6/6] Creating Revenue column...")
    df['Revenue'] = df['Quantity'] * df['UnitPrice']
    print(f"  ✓ Revenue column created")
    print(f"  ✓ Total Revenue: ${df['Revenue'].sum():,.2f}")
    
    # Save cleaned data
    output_path = "data/processed/cleaned_data.csv"
    df.to_csv(output_path, index=False)
    
    print(f"\n✓ Cleaned data saved to {output_path}")
    print(f"  - Final record count: {len(df):,}")
    print(f"  - Columns: {list(df.columns)}")
    
    print("\n" + "=" * 60)
    print("DATA CLEANING COMPLETE")
    print("=" * 60)
    
    return df

if __name__ == "__main__":
    clean_data()
