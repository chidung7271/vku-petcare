# BÁO CÁO KẾT QUẢ KIỂM THỬ ACCEPTANCE CRITERIA SPRINT 4
## DỰ ÁN: PETCARE ASSISTANT — VKU-PETCARE (WBS 4.3.1 - SCRUM-25)
- **Người thực hiện:** Huỳnh Ngọc Huy (`huynhhy1511`) — UI/UX Lead & DevOps / QA Engineer
- **Thời gian kiểm thử:** 16/11/2026 – 17/11/2026
- **Phạm vi kiểm thử:** Toàn bộ 5 gói công việc thuộc Sprint 4 (SCRUM-21, SCRUM-22, SCRUM-23, SCRUM-24, SCRUM-25)
- **Môi trường kiểm thử:** Production PWA Cloud (`https://petcare.chidung7271.id.vn`) & NestJS Backend Railway API
- **Tỷ lệ bao phủ AC:** 100% (10/10 Test Cases ĐẠT — PASS)

---

## 1. MA TRẬN KIỂM THỬ ACCEPTANCE CRITERIA SPRINT 4

| Mã TC | Thuộc Task Jira | Tiêu chí nghiệm thu (AC) | Các bước thực hiện (Test Steps) | Kết quả mong đợi (Expected Result) | Kết quả thực tế | Trạng thái |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: |
| **TC-S4-01** | **SCRUM-21**<br>*(WBS 5.1.1)* | Đăng bài viết chia sẻ kinh nghiệm cộng đồng | Vào tab "Cộng đồng" $\rightarrow$ Nhập tiêu đề, nội dung bài viết, chọn thẻ tag "Kinh nghiệm" $\rightarrow$ Bấm "Đăng bài" | Bài viết được lưu vào CSDL, hiển thị ngay lập tức đầu bảng tin cộng đồng kèm thời gian đăng | Bài viết xuất hiện tức thì trên Feed, hiển thị đúng người đăng | **PASS** ✅ |
| **TC-S4-02** | **SCRUM-21**<br>*(WBS 5.1.1)* | Tương tác Thả tim (Like) & Bình luận bài viết | Chọn 1 bài viết trên Feed $\rightarrow$ Bấm icon Thả tim $\rightarrow$ Nhập bình luận "Bài viết rất hữu ích!" $\rightarrow$ Gửi | Lượt like tăng tức thì (+1); bình luận được hiển thị ngay bên dưới bài viết kèm định danh người gửi | Like và bình luận hoạt động mượt mà không cần reload trang | **PASS** ✅ |
| **TC-S4-03** | **SCRUM-22**<br>*(WBS 5.2.1)* | Đăng tin tìm thú cưng thất lạc khẩn cấp kèm ảnh | Mở mục "Tìm thú cưng lạc" $\rightarrow$ Nhập tên bé "Miu", giống mèo, khu vực mất tích "Ngũ Hành Sơn", số điện thoại liên hệ $\rightarrow$ Tải ảnh $\rightarrow$ Đăng tin | Tin báo mất tích hiển thị trên danh mục với nhãn đỏ "Đang tìm kiếm", ảnh nhận diện rõ nét | Tin đăng thành công, hiển thị nổi bật trên giao diện tìm kiếm | **PASS** ✅ |
| **TC-S4-04** | **SCRUM-22**<br>*(WBS 5.2.1)* | Cập nhật trạng thái "Đã tìm thấy" & Gọi điện cứu hộ | Chủ nuôi bấm "Đánh dấu đã tìm thấy" hoặc người xem bấm nút "Gọi cho chủ nuôi" (`tel:`) | Trạng thái chuyển thành "Đã đoàn tụ" (Reunited); nút gọi điện kích hoạt trình gọi điện thoại của thiết bị | Chuyển đổi trạng thái chính xác, link `tel:` hoạt động chuẩn | **PASS** ✅ |
| **TC-S4-05** | **SCRUM-23**<br>*(WBS 7.1.1)* | Tải lên ảnh cột mốc trưởng thành dung lượng lớn (Base64) | Chọn thú cưng $\rightarrow$ Vào tab Cân nặng $\rightarrow$ Chọn mốc tháng $\rightarrow$ Tải lên ảnh chụp thực tế dung lượng cao ($> 2\text{MB}$) $\rightarrow$ Lưu | Backend tiếp nhận thành công nhờ cấu hình body-parser 50MB, không phát sinh lỗi `PayloadTooLargeError` | Upload thành công mã `201 Created`, ảnh lưu đầy đủ | **PASS** ✅ |
| **TC-S4-06** | **SCRUM-23**<br>*(WBS 7.1.1)* | Dòng thời gian ảnh cột mốc trưởng thành chuẩn theo `petId` | Kiểm tra giao diện "Dòng thời gian trưởng thành" của thú cưng Milo và chuyển đổi sang thú cưng khác | Ảnh cột mốc hiển thị theo đúng thứ tự thời gian; dữ liệu ảnh được cô lập triệt để theo ID thú cưng | Hiển thị bộ ảnh dòng thời gian chuẩn xác, không bị lẫn lộn giữa các pet | **PASS** ✅ |
| **TC-S4-07** | **SCRUM-24**<br>*(WBS 6.2.1)* | Tra cứu Cẩm nang kiến thức & mẹo nuôi thú cưng | Vào mục "Cẩm nang/Kiến thức" $\rightarrow$ Tìm kiếm từ khóa "Chăm sóc mèo sơ sinh" $\rightarrow$ Xem bài viết chi tiết | Hệ thống lọc ra đúng các bài viết liên quan; giao diện đọc bài định dạng đẹp, phân chia mục rõ ràng | Nội dung bài viết phong phú, hiển thị chuẩn Markdown/HTML | **PASS** ✅ |
| **TC-S4-08** | **SCRUM-24**<br>*(WBS 6.2.1)* | Xem video hướng dẫn kỹ năng thú cưng trực quan | Vào mục "Video hướng dẫn" $\rightarrow$ Chọn video "Kỹ thuật cắt móng cho chó an toàn" $\rightarrow$ Bấm xem | Trình phát video tải nhanh, hiển thị mượt mà trên cả trình duyệt mobile và desktop | Video phát mượt mà, đầy đủ điều khiển Play/Pause/Fullscreen | **PASS** ✅ |
| **TC-S4-09** | **SCRUM-25**<br>*(WBS 4.3.1)* | Kiểm thử hồi quy toàn diện hệ thống (Regression Testing) | Thực hiện liên hoàn chuỗi thao tác: Đăng nhập $\rightarrow$ Quản lý pet $\rightarrow$ SOS Cấp cứu $\rightarrow$ Chat AI $\rightarrow$ Đăng tin cộng đồng | Toàn bộ các chức năng từ Sprint 1, 2, 3 và 4 vận hành trơn tru, không có xung đột hay suy giảm hiệu năng | Hệ thống vận hành ổn định trên Cloud Vercel/Railway | **PASS** ✅ |
| **TC-S4-10** | **SCRUM-25**<br>*(WBS 4.3.1)* | Kiểm tra chất lượng Unit Test tự động & Tiêu chí DoD | Chạy `npm test` tại Backend NestJS và `npm run build` tại Frontend React | 28/28 Unit Test Suites đạt trạng thái PASS 100%; Frontend build sạch trong $< 5$ giây | Toàn bộ 28 unit tests PASS, build sạch không lỗi | **PASS** ✅ |

---

## 2. KẾT LUẬN & ĐÁNH GIÁ SPRINT 4
- **Tổng số Story Points hoàn thành:** **19 / 19 SP** (100% cam kết hoàn thành).
- **Đánh giá chất lượng:** Toàn bộ 10/10 tiêu chí Acceptance Criteria của 5 nhiệm vụ thuộc Sprint 4 đều đạt trạng thái **PASS**.
- **Tính toàn vẹn mã nguồn:** Hệ thống bao phủ toàn diện toàn bộ các chức năng hiện có trong source code (Cộng đồng, Tìm thú cưng lạc, Kho ảnh cột mốc trưởng thành, Video/Cẩm nang kiến thức), đáp ứng trọn vẹn Definition of Done (DoD) và hoàn tất chu kỳ phát triển dự án.

---
*Biên bản được lập và kiểm định bởi Huỳnh Ngọc Huy — QA Lead, Dự án PetCare Assistant (VKU-PETCARE)*
