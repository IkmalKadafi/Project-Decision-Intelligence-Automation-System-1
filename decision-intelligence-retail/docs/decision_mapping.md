# Pemetaan Keputusan Berbasis Role

## Pendahuluan

Sistem intelijen keputusan yang efektif harus memahami bahwa setiap level organisasi memiliki jenis keputusan yang berbeda, dengan frekuensi dan dampak yang berbeda pula. Dokumen ini memetakan kerangka keputusan berdasarkan role, memastikan bahwa informasi yang tepat sampai ke orang yang tepat pada waktu yang tepat.

## Filosofi Desain

### Prinsip Utama

1. **Decision Hierarchy**: Keputusan strategis untuk eksekutif, taktis untuk manajer
2. **Information Relevance**: Setiap role hanya menerima informasi yang actionable
3. **Frequency Alignment**: Frekuensi alert sesuai dengan siklus keputusan
4. **Accountability**: Setiap keputusan memiliki owner yang jelas

---

## Role 1: Director / Eksekutif

### Profil Role

**Tanggung Jawab**: Keputusan strategis yang berdampak pada keseluruhan bisnis

**Horizon Waktu**: Mingguan hingga bulanan

**Fokus**: Tren makro, risiko signifikan, peluang strategis

### Jenis Keputusan

#### 1. Respons terhadap Penurunan Revenue Signifikan

**Frekuensi**: Mingguan (atau ad-hoc saat terjadi)

**Trigger**: Penurunan revenue > 15% Week-over-Week

**Keputusan yang Diambil**:
- Investigasi mendalam terhadap penyebab penurunan
- Evaluasi kondisi pasar dan aktivitas kompetitor
- Keputusan untuk kampanye promosi besar-besaran
- Alokasi budget emergency untuk recovery
- Eskalasi ke board jika diperlukan

**Informasi yang Dibutuhkan**:
- Magnitude penurunan (persentase dan nilai absolut)
- Tren historis untuk konteks
- Breakdown per kategori produk atau region
- Perbandingan dengan periode yang sama tahun lalu

**Contoh Alert**:
> **🔴 HIGH ALERT**  
> Revenue turun 18.5% WoW (dari $125,000 menjadi $102,000)  
> **Rekomendasi**: Investigasi segera kondisi pasar dan aktivitas kompetitor

---

#### 2. Evaluasi Strategi Produk

**Frekuensi**: Bulanan

**Trigger**: Pola penurunan konsisten pada kategori produk tertentu

**Keputusan yang Diambil**:
- Reposisi strategi produk
- Keputusan untuk discontinue kategori produk
- Investasi dalam kategori baru
- Partnership atau akuisisi strategis

**Informasi yang Dibutuhkan**:
- Tren revenue per kategori (3-6 bulan)
- Margin contribution per kategori
- Market share dan competitive landscape
- Customer feedback dan sentiment

---

#### 3. Alokasi Sumber Daya

**Frekuensi**: Bulanan / Quarterly

**Trigger**: Perubahan signifikan dalam product mix atau customer behavior

**Keputusan yang Diambil**:
- Realokasi budget marketing
- Penyesuaian inventory strategy
- Ekspansi atau kontraksi operasional
- Hiring atau restructuring tim

**Informasi yang Dibutuhkan**:
- ROI per channel dan kategori
- Forecast demand berdasarkan tren
- Resource utilization metrics
- Cost-benefit analysis

---

## Role 2: Manager / Manajer Operasional

### Profil Role

**Tanggung Jawab**: Keputusan taktis untuk optimasi operasional harian

**Horizon Waktu**: Harian hingga mingguan

**Fokus**: Kinerja produk individual, efektivitas promosi, inventory management

### Jenis Keputusan

#### 1. Intervensi Produk High-Margin

**Frekuensi**: Harian / Mingguan

**Trigger**: Penurunan revenue produk high-margin > 10% WoW

**Keputusan yang Diambil**:
- Aktivasi promosi targeted untuk produk tersebut
- Penyesuaian pricing atau bundling
- Peningkatan visibility (placement, marketing)
- Investigasi stock availability atau quality issues

**Informasi yang Dibutuhkan**:
- Detail produk (SKU, deskripsi, margin class)
- Tren revenue 4 minggu terakhir
- Inventory level saat ini
- Competitor pricing (jika tersedia)

**Contoh Alert**:
> **🟡 MEDIUM ALERT**  
> Produk "Premium Tea Set" (SKU: 22423) mengalami penurunan 12% WoW  
> Margin class: HIGH | Revenue: $3,200 → $2,816  
> **Rekomendasi**: Pertimbangkan promosi targeted atau bundle offer

---

#### 2. Optimasi Product Mix

**Frekuensi**: Mingguan

**Trigger**: Produk low-margin dengan kontribusi minimal

**Keputusan yang Diambil**:
- Review untuk discontinuation
- Clearance sale atau bundling dengan produk high-margin
- Penyesuaian inventory ordering
- Reposisi atau remarketing

**Informasi yang Dibutuhkan**:
- Contribution percentage
- Margin class
- Inventory turnover rate
- Storage cost implications

**Contoh Alert**:
> **🟢 LOW ALERT**  
> Produk "Basic Notebook" (SKU: 71053) memiliki kontribusi 0.008%  
> Margin class: LOW | Total revenue: $450 (6 bulan)  
> **Rekomendasi**: Review untuk discontinuation atau clearance

---

#### 3. Monitoring Efektivitas Promosi

**Frekuensi**: Harian (selama periode promosi)

**Trigger**: Promosi aktif tidak menghasilkan lift yang diharapkan

**Keputusan yang Diambil**:
- Stop promosi yang tidak efektif
- Penyesuaian discount level atau mechanics
- Perubahan channel promosi
- Reallocation budget ke produk lain

**Informasi yang Dibutuhkan**:
- Baseline revenue sebelum promosi
- Revenue selama promosi
- Margin impact
- Customer acquisition vs existing customer split

---

#### 4. Inventory Management

**Frekuensi**: Harian

**Trigger**: Pola demand yang tidak biasa (spike atau drop)

**Keputusan yang Diambil**:
- Penyesuaian reorder point
- Emergency ordering atau hold
- Transfer stock antar lokasi
- Koordinasi dengan supplier

**Informasi yang Dibutuhkan**:
- Current stock level
- Demand forecast berdasarkan tren
- Lead time dari supplier
- Storage capacity

---

## Matriks Keputusan

| Role | Jenis Keputusan | Frekuensi | Alert Level | Horizon Waktu | Dampak |
|------|----------------|-----------|-------------|---------------|---------|
| **Director** | Strategi Revenue Recovery | Mingguan | HIGH | 1-3 bulan | Sangat Tinggi |
| Director | Evaluasi Strategi Produk | Bulanan | HIGH | 3-6 bulan | Sangat Tinggi |
| Director | Alokasi Sumber Daya | Quarterly | HIGH | 6-12 bulan | Sangat Tinggi |
| **Manager** | Intervensi Produk High-Margin | Harian/Mingguan | MEDIUM | 1-4 minggu | Tinggi |
| Manager | Optimasi Product Mix | Mingguan | LOW/MEDIUM | 2-8 minggu | Sedang |
| Manager | Monitoring Promosi | Harian | MEDIUM | 1-2 minggu | Sedang-Tinggi |
| Manager | Inventory Management | Harian | LOW/MEDIUM | 1-4 minggu | Sedang |

---

## Routing Logic

### Kriteria Routing

```
IF alert_level == "HIGH" THEN
    assigned_role = "Director"
    priority = "URGENT"
    response_time_expected = "24 hours"

ELSE IF alert_level == "MEDIUM" THEN
    assigned_role = "Manager"
    priority = "HIGH"
    response_time_expected = "48 hours"

ELSE IF alert_level == "LOW" THEN
    assigned_role = "Manager"
    priority = "NORMAL"
    response_time_expected = "1 week"
```

### Escalation Path

1. **Alert OPEN > 48 jam (MEDIUM/LOW)**: Reminder ke Manager
2. **Alert OPEN > 24 jam (HIGH)**: Escalation ke Director + CC Manager
3. **Alert IN_PROGRESS > 7 hari**: Review meeting untuk unblock

---

## Workflow Tindakan

### Director Workflow

```
1. Terima HIGH alert via dashboard/email
2. Review context dan historical trend
3. Keputusan:
   a. Assign ke Manager untuk investigasi detail
   b. Escalate ke board meeting
   c. Approve emergency budget
4. Update status → IN_PROGRESS
5. Monitor progress melalui Manager reports
6. Final review dan mark ACTIONED
```

### Manager Workflow

```
1. Terima MEDIUM/LOW alert via dashboard
2. Analisis detail (drill-down data)
3. Keputusan taktis:
   a. Aktivasi promosi
   b. Penyesuaian inventory
   c. Koordinasi dengan tim marketing/ops
4. Update status → IN_PROGRESS
5. Implementasi tindakan
6. Monitor hasil (1-2 minggu)
7. Evaluasi efektivitas
8. Mark ACTIONED dengan notes
```

---

## Metrics Keberhasilan

### Untuk Director

- **Response Time**: Waktu dari alert hingga keputusan strategis
- **Decision Quality**: Dampak keputusan terhadap recovery revenue
- **Forecast Accuracy**: Akurasi prediksi dampak keputusan

### Untuk Manager

- **Action Completion Rate**: % alert yang diselesaikan dalam SLA
- **Intervention Effectiveness**: Revenue lift dari tindakan yang diambil
- **Efficiency**: Waktu rata-rata dari alert hingga action

---

## Kesimpulan

Pemetaan keputusan berbasis role memastikan bahwa sistem intelijen keputusan tidak hanya menghasilkan alert, tetapi menghasilkan **actionable intelligence** yang tepat untuk setiap level organisasi.

Dengan kerangka ini:
- **Director** fokus pada keputusan strategis dengan dampak besar
- **Manager** fokus pada optimasi operasional harian
- **Tidak ada information overload** — setiap role hanya menerima yang relevan
- **Akuntabilitas jelas** — setiap keputusan memiliki owner dan timeline

Sistem ini dirancang untuk **scale** — ketika organisasi berkembang, role baru dapat ditambahkan dengan mudah mengikuti framework yang sama.
