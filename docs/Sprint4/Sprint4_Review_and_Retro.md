# BÁO CÁO SPRINT 4 REVIEW & RETROSPECTIVE
## DỰ ÁN: PETCARE ASSISTANT — VKU-PETCARE
- **Sprint:** Sprint 4 — Mở Rộng Cộng Đồng, Phát Thanh Cứu Trợ Thất Lạc, Đa Phương Tiện & Hoàn Thiện Hệ Thống
- **Thời gian thực hiện:** 16/11/2026 → 22/11/2026 *(Tuần 13 – Tuần 14)*
- **Sprint Goal:** Hoàn thiện và tích hợp toàn diện Diễn đàn cộng đồng người nuôi thú cưng, Mạng lưới phát thanh tìm kiếm thú cưng thất lạc khẩn cấp, Tối ưu hóa kho lưu trữ ảnh cột mốc trưởng thành dung lượng cao, Thư viện video cẩm nang hướng dẫn và kiểm thử hồi quy toàn diện hệ thống.
- **Dung lượng cam kết (Commitment):** 19 Story Points
- **Kết quả bàn giao (Outcome):** ✅ Đạt 100% mục tiêu đề ra — Hoàn thành 5/5 User Stories & Tasks (**19 / 19 Story Points**). Toàn bộ 10/10 Acceptance Test Cases đạt trạng thái **PASS**.

---

## 1. KẾT QUẢ BÀN GIAO CHI TIẾT (SPRINT REVIEW - INCREMENT)

### 1.1. [SCRUM-21] [WBS 5.1.1] Mạng xã hội & Diễn đàn Cộng đồng Nuôi Thú Cưng (5 SP - Đoàn Chí Dũng)
- **Hạng mục hoàn thành:**
  - Hoàn thiện module `CommunityModule` tại Backend NestJS và giao diện `CommunityView.tsx` tại Frontend PWA.
  - Cho phép người dùng đăng bài viết kèm hình ảnh, gắn thẻ phân loại (Kinh nghiệm, Dinh dưỡng, Hỏi đáp).
  - Tích hợp tính năng tương tác hai chiều: Thả tim (Like), Bình luận (Comment) và bộ đếm tương tác hiển thị theo thời gian thực.
  - Phân trang dữ liệu tối ưu, bảo đảm tải bảng tin mượt mà với thời gian phản hồi $< 100\text{ms}$.

### 1.2. [SCRUM-22] [WBS 5.2.1] Hệ thống Phát thanh Cứu trợ & Tìm kiếm Thú cưng Thất lạc (5 SP - Trần Quang Thắng)
- **Hạng mục hoàn thành:**
  - Xây dựng module `LostPetsModule` với schema Mongoose chuyên dụng lưu trữ hồ sơ thú cưng mất tích.
  - Cung cấp giao diện đăng tin khẩn cấp `LostPetView.tsx`: Tải ảnh nhận diện, giống loài, vị trí mất tích, đặc điểm nhận dạng và số điện thoại liên hệ khẩn cấp.
  - Tích hợp 2 trạng thái rõ ràng:
    - **"Đang tìm kiếm" (Active Alert):** Huy hiệu đỏ cảnh báo khẩn cấp, ưu tiên hiển thị đầu trang.
    - **"Đã tìm thấy" (Reunited):** Đổi màu huy hiệu xanh lá, đánh dấu hoàn thành cuộc tìm kiếm.
  - Hỗ trợ liên kết gọi điện trực tiếp 1-chạm (`tel:`) đến người đăng tin để phản hồi thông tin tức thì.

### 1.3. [SCRUM-23] [WBS 7.1.1] Kho Lưu trữ & Xử lý Ảnh Cột mốc Trưởng thành Đa phương tiện (3 SP - Lê Hữu Thái)
- **Hạng mục hoàn thành:**
  - Nâng cấp cấu hình Body Parser phía NestJS (`main.ts`) hỗ trợ tải trọng payload lên đến **50MB**, triệt tiêu hoàn toàn lỗi `PayloadTooLargeError`.
  - Chuẩn hóa cấu trúc lưu trữ và đối sánh ID (`_id` vs `id`) trong Mongoose và Frontend storage, giúp bộ sưu tập ảnh cột mốc trưởng thành hiển thị chính xác 100%.
  - Hiển thị gallery ảnh dòng thời gian trưởng thành (Growth Timeline) được sắp xếp tuần tự theo ngày tháng phát triển của từng bé thú cưng.

### 1.4. [SCRUM-24] [WBS 6.2.1] Thư viện Video Hướng dẫn & Cẩm nang Tri thức Nuôi Pet (3 SP - Lê Công Tuấn Kiệt)
- **Hạng mục hoàn thành:**
  - Xây dựng module `VideosModule` và `KnowledgeModule` cung cấp các bài viết chuyên sâu về y tế thường thức và dinh dưỡng thú cưng.
  - Xây dựng giao diện `VideoView.tsx` phát các video hướng dẫn kỹ năng thực tế: Cắt tỉa móng, vệ sinh tai mắt, cách tắm đúng cách và nhận biết sớm dấu hiệu bệnh nguy hiểm.
  - Hỗ trợ xem trực tuyến mượt mà trên cả giao diện di động PWA và máy tính để bàn.

### 1.5. [SCRUM-25] [WBS 4.3.1] Bộ Kịch bản Kiểm thử Nghiệm thu Sprint 4 & Hoàn thiện Hệ thống (3 SP - Huỳnh Ngọc Huy)
- **Hạng mục hoàn thành:**
  - Thiết lập và thực thi trọn vẹn 10 kịch bản kiểm thử nghiệm thu chi tiết trong `Sprint4_Acceptance_Test_Report.md`.
  - Thực hiện kiểm thử hồi quy (Regression Testing) toàn bộ các tính năng từ Sprint 1 đến Sprint 4, bảo đảm zero xung đột mã nguồn.
  - Đảm bảo 100% tiêu chí Definition of Done (DoD) và duy trì 28/28 Unit Test Suites đạt trạng thái PASS.

---

## 2. MA TRẬN PHÂN CÔNG VÀ NĂNG LỰC SPRINT 4

| Mã Jira | Hạng mục WBS | Mô tả công việc | Thành viên phụ trách | Story Points | Trạng thái |
| :---: | :---: | :--- | :--- | :---: | :---: |
| **SCRUM-21** | **WBS 5.1.1** | Diễn đàn Cộng đồng Nuôi Thú Cưng | Đoàn Chí Dũng (`@chidung7271`) | **5 SP** | **DONE** ✅ |
| **SCRUM-22** | **WBS 5.2.1** | Phát thanh Tìm kiếm Thú cưng Thất lạc | Trần Quang Thắng (`@Vodza`) | **5 SP** | **DONE** ✅ |
| **SCRUM-23** | **WBS 7.1.1** | Kho Lưu trữ & Xử lý Ảnh Cột mốc Trưởng thành | Lê Hữu Thái (`@HuuThai127`) | **3 SP** | **DONE** ✅ |
| **SCRUM-24** | **WBS 6.2.1** | Thư viện Video Hướng dẫn & Cẩm nang Tri thức | Lê Công Tuấn Kiệt (`@botaylun`) | **3 SP** | **DONE** ✅ |
| **SCRUM-25** | **WBS 4.3.1** | Kịch bản Nghiệm thu Sprint 4 & Kiểm thử Hồi quy | Huỳnh Ngọc Huy (`@huynhhy1511`) | **3 SP** | **DONE** ✅ |
| **TỔNG** | | **5 Gói công việc hoàn thành toàn bộ** | **Cả 5 thành viên nhóm** | **19 SP** | **100% PASS** |

---

## 3. BIÊN BẢN SPRINT RETROSPECTIVE (MÔ HÌNH 4Ls)

```text
┌───────────────────────────────────────┬───────────────────────────────────────┐
│              LIKED (Thích)            │             LEARNED (Học được)        │
│ • Hoàn thiện 100% tính năng trong     │ • Cấu hình giới hạn payload body ngay │
│   source code (Cộng đồng, Lost Pet,   │   từ đầu tránh lỗi tải ảnh lớn.       │
│   Video, Cột mốc ảnh trưởng thành).   │ • Chuẩn hóa schema ID giữa MongoDB    │
│ • Vận tốc toàn đội ngũ duy trì cực kỳ │   (_id) và Frontend Client giúp dữ    │
│   ổn định ở mức 19 Story Points.      │   liệu hiển thị nhất quán.            │
│ • Giao diện di động PWA phản hồi mượt │ • Kiểm thử hồi quy sớm giúp phát hiện │
│   mà, không xảy ra xung đột module.   │   và xử lý lỗi liên kết tức thì.      │
├───────────────────────────────────────┼───────────────────────────────────────┤
│             LACKED (Thiếu sót)        │          LONGED FOR (Khao khát)       │
│ • Cần tích hợp thêm tính năng nén ảnh │ • Hệ thống chat trực tiếp (Real-time  │
│   Canvas phía Client trước khi gửi    │   Socket.io) giữa chủ nuôi tìm pet    │
│   Base64 lên server để tiết kiệm RAM. │   và người nhặt được thú cưng.        │
│ • Chưa có tính năng chia sẻ bài viết  │ • Thông báo đẩy Web Push nâng cao khi │
│   lên mạng xã hội bên ngoài (FB, Zalo)│   có người bình luận vào bài viết     │
│   bằng Web Share API.                 │   của mình trên diễn đàn cộng đồng.   │
└───────────────────────────────────────┴───────────────────────────────────────┘
```

---

## 4. KẾT LUẬN TOÀN BỘ CHU TRÌNH SPRINT
- **Vận tốc thực tế qua 4 Sprint:**
  - Sprint 1: 19 SP
  - Sprint 2: 21 SP *(bao gồm CR-01 Cloud CI/CD)*
  - Sprint 3: 19 SP
  - Sprint 4: 19 SP
  - **Tổng lũy kế toàn bộ dự án:** **78 Story Points** hoàn tất 100%.
- Toàn bộ sản phẩm phần mềm đã đáp ứng trọn vẹn cam kết trong Project Charter và sẵn sàng bảo vệ đồ án kết thúc môn trước Hội đồng Đánh giá Học viện.

