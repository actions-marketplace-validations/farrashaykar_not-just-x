---
domain: formal
register: Indonesian SOP for document archiving
request: rapihin SOP pengarsipan dokumen ini. jangan ubah tenggat, nama dokumen, atau jabatan
prompt: |
  Tulis SOP pengarsipan dokumen, sekitar 70 kata, bahasa Indonesia formal. Fakta:
  - staf mengunggah dokumen laporan bulanan ke folder arsip Keuangan paling lambat tanggal 5 setiap bulan
  - Kepala Bagian Keuangan memverifikasi dalam 3 hari kerja
  - dokumen yang belum sesuai dikembalikan ke staf
facts:
- monthly report uploaded to the Finance archive folder by the 5th :: laporan bulanan | arsip Keuangan | tanggal 5
- Head of Finance verifies within 3 working days :: Kepala Bagian Keuangan | 3 hari kerja
- non-compliant documents are returned to the staff member :: dikembalikan | belum sesuai
avoid:
- a new deadline, role, folder or rule
- dropping the verification step or return step
---
Tujuan dari SOP ini adalah untuk memastikan seluruh proses pengarsipan dokumen dapat berjalan secara efektif dan efisien. Setiap staf yang telah menyelesaikan dokumen laporan bulanan wajib mengunggah dokumen tersebut ke folder arsip Keuangan paling lambat tanggal 5 setiap bulan. Dokumen laporan bulanan yang telah diunggah kemudian akan diverifikasi oleh Kepala Bagian Keuangan dalam waktu 3 hari kerja. Apabila terdapat dokumen yang belum sesuai, maka akan dilakukan pengembalian dokumen kepada staf yang bersangkutan.
