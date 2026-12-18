---
name: xnk-incoterms-2020-cost-risk
description: >-
  Kích hoạt khi: Khi đàm phán báo giá xuất khẩu hoặc nhập khẩu với đối tác nước ngoài. Tư vấn lựa chọn điều kiện thương mại quốc tế Incoterms 2020 (EXW, FCA, FOB, CFR, CIF, CPT, CIP, DAP, DPU, DDP) phù hợp phương thức vận tải, phân định rõ điểm chuyển giao rủi ro và trách nhiệm chi phí. Đầu ra: Ma trận phân chia chi phí và điểm chuyển giao rủi ro giữa Bên bán - Bên mua theo điều kiện đã chọn.
---

# Áp dụng Incoterms 2020 phân định chi phí, bảo hiểm và chuyển giao rủi ro

> **Nhóm chuyên môn:** Xuất Nhập Khẩu, Hải quan & Logistics | **Repository:** `vbc-official/xnk-incoterms-2020-cost-risk`

## 1. Khi nào kích hoạt
- Khi đàm phán báo giá xuất khẩu hoặc nhập khẩu với đối tác nước ngoài.
- Khi cần so sánh tổng chi phí giữa các phương án mua FOB và mua CIF, hoặc bán EXW và bán DDP.
- Khi xảy ra mất mát, hư hỏng hàng hóa trên đường vận chuyển cần xác định bên nào chịu rủi ro.

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Quy tắc Incoterms 2020 của Phòng Thương mại Quốc tế (ICC Publication No. 723).
- Phân biệt 7 điều kiện dùng cho mọi phương thức vận tải (EXW, FCA, CPT, CIP, DAP, DPU, DDP) và 4 điều kiện chỉ dùng cho vận tải biển/thủy nội địa (FAS, FOB, CFR, CIF).
- Quy định về mức bảo hiểm tối thiểu mới trong Incoterms 2020: CIF giữ mức ICC (C), CIP nâng lên mức tối đa ICC (A).

## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Phương thức vận tải dự kiến** | Đường biển nguyên container (FCL), hàng lẻ (LCL), hàng rời, đường hàng không (Air) hay đa phương thức. |
| **Vai trò doanh nghiệp** | Là bên bán (Exporter) hay bên mua (Importer) và năng lực kiểm soát logistics tại nước đối tác. |
| **Địa điểm giao hàng cụ thể** | Tên cảng xếp, cảng dỡ, kho hàng hoặc sân bay chỉ định. |
| **Yêu cầu thanh toán (L/C hoặc T/T)** | Có cần vận đơn On-board B/L sớm để chiết khấu L/C hay không (ảnh hưởng lựa chọn FCA vs FOB). |

## 4. Quy trình thực hiện từng bước
### Bước 1: Xác định phương thức vận tải và loại hàng
  - Kiểm tra hàng đi container (FCL/LCL) hay hàng rời/tàu chuyến để loại trừ việc dùng sai FOB/CIF cho hàng container hoặc hàng Air.
  - Đề xuất FCA/CPT/CIP thay thế FOB/CFR/CIF nếu hàng giao tại bãi CY hoặc kho CFS trước khi lên tàu.

### Bước 2: Phân định điểm chuyển giao rủi ro và điểm phân chia chi phí
  - Xác định chính xác tọa độ chuyển giao rủi ro (ví dụ: FOB/CFR/CIF đều chuyển rủi ro khi hàng đặt trên tàu tại cảng xếp, dù CFR/CIF người bán trả cước đến cảng dỡ).
  - Lập bảng tách bạch chi phí nào thuộc bên bán, chi phí nào thuộc bên mua (Local Charges đầu xuất, cước chính, bảo hiểm, Local Charges đầu nhập, thuế NK).

### Bước 3: Kiểm tra nghĩa vụ thông quan và bảo hiểm
  - Đánh giá rủi ro pháp lý nếu bên bán nhận DDP (phải làm thủ tục nhập khẩu và nộp VAT/thuế NK tại nước người mua) hoặc bên mua nhận EXW (phải làm thủ tục xuất khẩu tại nước người bán).
  - Xác định mức bảo hiểm bắt buộc: CIF tối thiểu ICC (C), CIP tối thiểu ICC (A) theo Incoterms 2020.

### Bước 4: Chuẩn hóa cách ghi điều kiện Incoterms trên hợp đồng
  - Ghi đầy đủ cấu trúc: [Điều kiện] + [Địa điểm cụ thể] + Incoterms 2020 (ví dụ: CIF Cat Lai Port, Ho Chi Minh City, Vietnam - Incoterms 2020).
  - Kiểm tra tính đồng bộ giữa điều kiện Incoterms với điều khoản thanh toán L/C và chứng từ vận tải.

### Bước 5: Tối ưu phương án lựa chọn cho doanh nghiệp
  - Khuyến nghị quyền thuê tàu (nhập khẩu ưu tiên FOB/FCA để chủ động hãng tàu và tránh bị ép phí Local Charges đầu nhập; xuất khẩu có thể chào CIF/CIP để gia tăng biên lợi nhuận cước nếu có giá tốt).
  - Thiết lập bảng so sánh tổng chi phí hai đầu (Total Door-to-Door Cost) giữa các điều kiện Incoterms trước khi chốt giá với đối tác.

## 5. Công thức & Quy tắc kiểm soát
- Trong nhóm C (CFR, CIF, CPT, CIP), điểm chuyển giao rủi ro (nơi đi) KHÁC điểm phân chia chi phí (nơi đến).
- Incoterms KHÔNG điều chỉnh việc chuyển giao quyền sở hữu hàng hóa hay xử lý vi phạm hợp đồng; các nội dung này phải quy định riêng trong Sales Contract.
- Giá CIF = Giá FOB + Cước biển quốc tế (Freight) + Phí bảo hiểm (Insurance).

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Dùng FOB hoặc CIF cho hàng vận chuyển bằng đường hàng không (Air) hoặc chuyển phát nhanh (Courier).
- [!] Mua hàng theo điều kiện CIF nhưng quên hỏi phí D/O, CIC, THC đầu nhập (Local Charges), dẫn đến bị đại lý hãng tàu thu phí cực cao khi nhận hàng.
- [!] Ghi thiếu tên cảng/địa điểm cụ thể hoặc thiếu phiên bản 'Incoterms 2020' dẫn đến tranh chấp về mức bảo hiểm CIP (ICC A vs ICC C).

### Checklist đầu ra bắt buộc
- [ ] Ma trận phân chia chi phí và điểm chuyển giao rủi ro giữa Bên bán - Bên mua theo điều kiện đã chọn.
- [ ] Điều khoản Incoterms 2020 viết chuẩn xác để đưa vào Báo giá, Sales Contract và L/C.
- [ ] Khuyến nghị mức bảo hiểm và phương án kiểm soát Local Charges hai đầu.
- [ ] Cảnh báo rủi ro pháp lý liên quan đến thông quan nếu dùng EXW hoặc DDP.
