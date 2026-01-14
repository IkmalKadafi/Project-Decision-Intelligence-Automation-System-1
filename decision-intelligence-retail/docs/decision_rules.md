# Spesifikasi Aturan Keputusan (Decision Rules)

## Pendahuluan

Dokumen ini menjelaskan spesifikasi teknis dari aturan-aturan keputusan (decision rules) yang diimplementasikan dalam sistem. Setiap aturan dirancang untuk mendeteksi kondisi bisnis tertentu dan menghasilkan rekomendasi yang actionable.

---

## Arsitektur Rule Engine

### Komponen Utama

```
KPI Computation → Rule Evaluation → Alert Classification → Recommendation Generation
```

### Prinsip Desain

1. **Threshold-Based**: Setiap rule memiliki threshold yang jelas dan terukur
2. **Context-Aware**: Rule mempertimbangkan konteks (margin, kontribusi, tren)
3. **Prioritized**: Rule diurutkan berdasarkan dampak bisnis
4. **Transparent**: Logika rule dapat dijelaskan ke stakeholder non-teknis

---

## Rule 1: Revenue Drop Alert (HIGH)

### Deskripsi

Mendeteksi penurunan revenue signifikan pada level perusahaan secara keseluruhan.

### Kondisi Trigger

```python
IF weekly_revenue_change_pct < -15% THEN
    alert_level = "HIGH"
    assigned_role = "Director"
```

### Threshold Rationale

- **-15%**: Penurunan di atas 15% dianggap signifikan dan memerlukan perhatian eksekutif
- Berdasarkan analisis historis, penurunan > 15% jarang terjadi secara natural
- Memerlukan investigasi mendalam dan kemungkinan tindakan strategis

### KPI yang Digunakan

| KPI | Sumber | Formula |
|-----|--------|---------|
| Weekly Revenue | fact_sales | SUM(TotalRevenue) GROUP BY Year, Week |
| Previous Week Revenue | weekly_revenue | LAG(WeeklyRevenue, 1) |
| WoW Change % | Calculated | ((Current - Previous) / Previous) × 100 |

### Rekomendasi yang Dihasilkan

**Template**:
```
"Urgent: Revenue dropped {abs(pct):.1f}% WoW. 
Investigate market conditions and competitor activity."
```

**Contoh**:
```
Urgent: Revenue dropped 18.5% WoW. 
Investigate market conditions and competitor activity.
```

### Tindakan yang Diharapkan

1. Review dashboard untuk breakdown per kategori/region
2. Analisis eksternal: kompetitor, seasonality, market events
3. Meeting eksekutif untuk strategi recovery
4. Alokasi budget emergency jika diperlukan

### Implementasi Teknis

```python
# Compute weekly revenue
weekly_revenue = daily_revenue.groupby(['Year', 'Week']).agg({
    'DailyRevenue': 'sum'
}).reset_index()

# Calculate WoW change
weekly_revenue['PrevWeekRevenue'] = weekly_revenue['WeeklyRevenue'].shift(1)
weekly_revenue['WoW_Change_Pct'] = (
    (weekly_revenue['WeeklyRevenue'] - weekly_revenue['PrevWeekRevenue']) / 
    weekly_revenue['PrevWeekRevenue'] * 100
)

# Apply rule
high_alerts = weekly_revenue[weekly_revenue['WoW_Change_Pct'] < -15]
```

---

## Rule 2: High-Margin Product Drop (MEDIUM)

### Deskripsi

Mendeteksi penurunan revenue pada produk dengan margin tinggi, yang memerlukan intervensi cepat untuk melindungi profitabilitas.

### Kondisi Trigger

```python
IF product_margin_class == "HIGH" AND 
   product_weekly_revenue_change_pct < -10% THEN
    alert_level = "MEDIUM"
    assigned_role = "Manager"
```

### Threshold Rationale

- **Margin Class = HIGH**: Produk dengan UnitPrice di atas percentile ke-67
- **-10%**: Threshold lebih rendah dari overall revenue karena fokus pada profitability protection
- Produk high-margin memiliki dampak besar terhadap bottom line meskipun volume kecil

### KPI yang Digunakan

| KPI | Sumber | Formula |
|-----|--------|---------|
| Product Weekly Revenue | fact_sales | SUM(TotalRevenue) GROUP BY Year, Week, StockCode |
| Margin Class | dim_product | Percentile-based classification |
| Product WoW Change % | Calculated | ((Current - Previous) / Previous) × 100 |

### Klasifikasi Margin

```python
price_33 = UnitPrice.quantile(0.33)  # Percentile ke-33
price_67 = UnitPrice.quantile(0.67)  # Percentile ke-67

IF UnitPrice >= price_67:
    margin_class = "HIGH"
ELIF UnitPrice >= price_33:
    margin_class = "MEDIUM"
ELSE:
    margin_class = "LOW"
```

### Rekomendasi yang Dihasilkan

**Template**:
```
"Consider promotion for '{product_description}'. 
High-margin product revenue dropped {abs(pct):.1f}%."
```

**Contoh**:
```
Consider promotion for 'Premium Tea Set Collection'. 
High-margin product revenue dropped 12.3%.
```

### Tindakan yang Diharapkan

1. Review inventory availability
2. Analisis competitor pricing untuk produk serupa
3. Desain promosi targeted (discount, bundle, atau visibility boost)
4. Monitor hasil promosi selama 1-2 minggu

### Implementasi Teknis

```python
# Merge product revenue with margin class
weekly_product = weekly_product.merge(
    dim_product[['StockCode', 'margin_class', 'Description']], 
    on='StockCode'
)

# Calculate product WoW change
weekly_product['PrevWeekRevenue'] = weekly_product.groupby('StockCode')['TotalRevenue'].shift(1)
weekly_product['WoW_Change_Pct'] = (
    (weekly_product['TotalRevenue'] - weekly_product['PrevWeekRevenue']) / 
    weekly_product['PrevWeekRevenue'] * 100
)

# Apply rule
high_margin_drops = weekly_product[
    (weekly_product['margin_class'] == 'HIGH') & 
    (weekly_product['WoW_Change_Pct'] < -10)
]
```

### Prioritization Logic

Jika terlalu banyak produk yang trigger rule ini, prioritaskan berdasarkan:
1. **Revenue Impact**: Produk dengan PrevWeekRevenue tertinggi
2. **Magnitude of Drop**: Penurunan persentase terbesar
3. **Consistency**: Produk yang drop 2-3 minggu berturut-turut

```python
# Get top 20 by revenue impact
high_margin_drops = high_margin_drops.nlargest(20, 'PrevWeekRevenue')
```

---

## Rule 3: Low Contribution Product Review (LOW)

### Deskripsi

Mengidentifikasi produk dengan kontribusi minimal dan margin rendah yang menjadi kandidat untuk discontinuation atau clearance.

### Kondisi Trigger

```python
IF product_contribution_pct < 0.01% AND 
   product_margin_class == "LOW" THEN
    alert_level = "LOW"
    assigned_role = "Manager"
```

### Threshold Rationale

- **< 0.01%**: Kontribusi sangat minimal terhadap total revenue
- **Margin Class = LOW**: Tidak memberikan value signifikan dari sisi profitabilitas
- Produk ini menggunakan resources (inventory space, admin) tanpa return yang memadai

### KPI yang Digunakan

| KPI | Sumber | Formula |
|-----|--------|---------|
| Product Total Revenue | fact_sales | SUM(TotalRevenue) GROUP BY StockCode |
| Total Company Revenue | fact_sales | SUM(TotalRevenue) |
| Contribution % | Calculated | (Product Revenue / Total Revenue) × 100 |
| Margin Class | dim_product | Percentile-based classification |

### Rekomendasi yang Dihasilkan

**Template**:
```
"Review '{product_description}'. 
Low margin + minimal contribution ({contribution_pct:.3f}%). 
Consider discontinuation."
```

**Contoh**:
```
Review 'Basic Plastic Notebook'. 
Low margin + minimal contribution (0.008%). 
Consider discontinuation.
```

### Tindakan yang Diharapkan

1. Review inventory level dan carrying cost
2. Evaluasi apakah produk memiliki strategic value (loss leader, bundle component)
3. Keputusan:
   - **Discontinue**: Stop ordering, clearance sale untuk stock existing
   - **Keep**: Jika ada alasan strategis yang valid
   - **Bundle**: Combine dengan produk high-margin

### Implementasi Teknis

```python
# Calculate product contribution
product_revenue = fact_sales.groupby('StockCode').agg({
    'TotalRevenue': 'sum'
}).reset_index()

total_revenue = product_revenue['TotalRevenue'].sum()
product_revenue['Contribution_Pct'] = (
    product_revenue['TotalRevenue'] / total_revenue * 100
)

# Merge with margin class
product_revenue = product_revenue.merge(
    dim_product[['StockCode', 'margin_class', 'Description']], 
    on='StockCode'
)

# Apply rule
low_contrib = product_revenue[
    (product_revenue['Contribution_Pct'] < 0.01) & 
    (product_revenue['margin_class'] == 'LOW')
]
```

---

## Rule 4: Ineffective Promotion Detection (MEDIUM)

### Deskripsi

Mendeteksi promosi yang tidak menghasilkan lift yang diharapkan, sehingga dapat dihentikan untuk menghemat budget.

### Kondisi Trigger (Future Enhancement)

```python
IF promotion_active == TRUE AND 
   revenue_lift_pct < expected_lift_threshold AND
   days_since_promo_start > 3 THEN
    alert_level = "MEDIUM"
    recommendation = "Stop ineffective promotion"
```

### Threshold Rationale

- **Expected Lift**: Minimum 20% lift dari baseline
- **3 days**: Cukup waktu untuk melihat initial response
- Mencegah waste budget pada promosi yang tidak efektif

### Status Implementasi

⚠️ **Rule ini belum diimplementasikan dalam versi saat ini** karena memerlukan:
1. Tracking promosi aktif (promo_id, start_date, end_date)
2. Baseline revenue sebelum promosi
3. Expected lift target per jenis promosi

### Implementasi Future

```python
# Pseudocode for future implementation
active_promos = get_active_promotions()

for promo in active_promos:
    baseline = get_baseline_revenue(promo.product_id, promo.start_date)
    current = get_current_revenue(promo.product_id)
    
    lift_pct = ((current - baseline) / baseline) * 100
    days_active = (today - promo.start_date).days
    
    if lift_pct < 20 and days_active > 3:
        generate_alert(
            level="MEDIUM",
            recommendation=f"Stop promotion for {promo.product_name}. Only {lift_pct:.1f}% lift."
        )
```

---

## Prioritas Eksekusi Rule

Rules dieksekusi dalam urutan prioritas berikut:

1. **Rule 1** (Revenue Drop): Dampak paling besar, perlu respons tercepat
2. **Rule 2** (High-Margin Drop): Proteksi profitabilitas
3. **Rule 4** (Ineffective Promo): Efisiensi budget
4. **Rule 3** (Low Contribution): Optimasi jangka panjang

---

## Konfigurasi Threshold

Semua threshold dapat dikonfigurasi berdasarkan karakteristik bisnis:

```python
# config.py (example)
THRESHOLDS = {
    'revenue_drop_high': -15,      # %
    'revenue_drop_medium': -10,    # %
    'margin_high_percentile': 67,  # percentile
    'margin_low_percentile': 33,   # percentile
    'contribution_low': 0.01,      # %
    'promo_lift_expected': 20,     # %
    'promo_evaluation_days': 3     # days
}
```

### Tuning Recommendations

- **Bisnis dengan volatilitas tinggi**: Naikkan threshold revenue drop ke -20%
- **Bisnis dengan margin tipis**: Turunkan threshold high-margin drop ke -5%
- **Catalog besar (>10K SKU)**: Turunkan threshold low contribution ke 0.005%

---

## Monitoring Rule Performance

Setiap rule harus dimonitor untuk memastikan efektivitas:

### Metrics

1. **Alert Volume**: Berapa banyak alert yang dihasilkan per minggu
2. **False Positive Rate**: Alert yang tidak actionable
3. **Action Rate**: % alert yang menghasilkan tindakan
4. **Impact**: Revenue recovery atau cost saving dari tindakan

### Review Cycle

- **Weekly**: Review alert volume dan action rate
- **Monthly**: Analisis false positive dan tuning threshold
- **Quarterly**: Evaluasi dampak bisnis keseluruhan

---

## Contoh Skenario End-to-End

### Skenario: Penurunan Revenue Produk High-Margin

**Week 1**:
- Produk "Premium Gift Set" (SKU: 22423) revenue turun 12% WoW
- **Rule 2** triggered → MEDIUM alert ke Manager
- Rekomendasi: "Consider promotion for Premium Gift Set"

**Week 2**:
- Manager aktivasi promosi 15% discount
- Status alert: OPEN → IN_PROGRESS
- Monitor daily revenue

**Week 3**:
- Revenue naik 25% dari baseline (sebelum drop)
- Promosi efektif, margin masih acceptable
- Status: IN_PROGRESS → ACTIONED
- Notes: "15% discount promo successful, +25% lift"

**Week 4**:
- Revenue stabil di level baru
- Learning: Produk ini price-sensitive, pertimbangkan permanent price adjustment

---

## Kesimpulan

Rule engine dirancang dengan prinsip:
- **Simplicity**: Rule yang mudah dipahami dan dijelaskan
- **Actionability**: Setiap alert memiliki rekomendasi yang jelas
- **Flexibility**: Threshold dapat disesuaikan dengan konteks bisnis
- **Measurability**: Efektivitas rule dapat diukur dan ditingkatkan

Dengan spesifikasi yang jelas ini, sistem dapat:
1. Diimplementasikan secara konsisten
2. Di-maintain oleh tim teknis
3. Dijelaskan ke stakeholder bisnis
4. Ditingkatkan berdasarkan feedback dan hasil
