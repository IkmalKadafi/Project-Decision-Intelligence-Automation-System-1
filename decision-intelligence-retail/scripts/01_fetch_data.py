"""
Data Ingestion Script - UCI Online Retail Dataset
Fetches the Online Retail dataset from UCI ML Repository
"""

import os
from ucimlrepo import fetch_ucirepo
import pandas as pd

def fetch_data():
    """Fetch UCI Online Retail dataset and save to CSV"""
    
    print("=" * 60)
    print("FETCHING UCI ONLINE RETAIL DATASET")
    print("=" * 60)
    
    # Fetch dataset
    print("\n[1/3] Fetching dataset from UCI ML Repository (ID=352)...")
    online_retail = fetch_ucirepo(id=352)
    
    # Extract features and metadata
    X = online_retail.data.features
    metadata = online_retail.metadata
    
    print(f"✓ Dataset fetched successfully")
    print(f"  - Dataset: {metadata['name']}")
    print(f"  - Records: {len(X):,}")
    print(f"  - Columns: {len(X.columns)}")
    
    # Display basic info
    print("\n[2/3] Dataset Overview:")
    print(f"  Columns: {list(X.columns)}")
    print(f"\n  Sample Data:")
    print(X.head(3).to_string())
    
    # Save to CSV
    output_dir = "data/processed"
    os.makedirs(output_dir, exist_ok=True)
    output_path = os.path.join(output_dir, "raw_data.csv")
    
    print(f"\n[3/3] Saving raw data to {output_path}...")
    X.to_csv(output_path, index=False)
    print(f"✓ Data saved successfully ({os.path.getsize(output_path):,} bytes)")
    
    print("\n" + "=" * 60)
    print("DATA INGESTION COMPLETE")
    print("=" * 60)
    
    return X

if __name__ == "__main__":
    fetch_data()
