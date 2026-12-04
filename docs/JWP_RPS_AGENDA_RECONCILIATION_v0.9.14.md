# Java Web Programming — RPS Agenda Reconciliation v0.9.14

## Display rule

The project uses the user-approved planning rule of seven agenda slots per SKS:

- 3 SKS = 21 agenda slots.
- 2 SKS = 14 agenda slots.

The count is a planning-slot total. It must not be confused with the number of distinct topic rows successfully extracted from an RPS PDF.

## Java Web source recovery

The Java Web RPS PDF table uses merged cells in the `Minggu Ke` column. The previous extraction retained only 14 rows. Six source rows were restored by reading the corresponding PDF table rows and carrying forward the week value from the merged cell:

| Pertemuan RPS | Minggu (merged-cell interpretation) | Bahan kajian |
|---:|---:|---|
| 5 | 4 | Form dan HTTP Server |
| 9 | 6 | JavaScript dasar dan pembuatan/penyimpanan file JavaScript |
| 11 | 8 | JavaScript dengan Browser/Navigator dan file terpisah dari HTML |
| 15 | 11 | Objek JavaScript lanjutan: text, checkbox, dan data |
| 18 | 13 | Event on Submit, input, dan pengiriman data |
| 21 | 15 | CRUD (Create, Read, Update, Delete) pada pemrograman Java |

The merged-cell week values are a structural interpretation of the RPS table, not new topics.

## Source irregularities preserved

After restoration, the mapped table contains 20 source rows. The source numbering itself has irregularities:

- Meeting number 10 appears on two distinct rows (CSS and Responsive Design). Both rows are retained under the same meeting slot and flagged as a duplicate.
- Meeting numbers 7 and 14 have no separately verifiable topic rows in the supplied RPS table. Their agenda slots remain visible as `Belum terpetakan pada sumber RPS`.
- Meeting 21 CRUD is restored and displayed.

Therefore, the Java Web view shows 21 agenda slots, 19 distinct meeting numbers with source entries, two unassigned slots (7 and 14), and one duplicated number (10). The application does not invent topics to fill gaps or silently renumber the duplicate.

## User-facing behavior

- My Learning shows the SKS-derived agenda count (21 for JWP).
- Curriculum Mapping displays slots 1–21.
- Slots without source topics are visibly marked for confirmation.
- Duplicate meeting 10 shows both source topics and a warning.
- Learning-module count, lecturer-upload count, and RPS agenda count remain separate metrics.
