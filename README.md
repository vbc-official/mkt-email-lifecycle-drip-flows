# Thiết kế chuỗi Email Marketing tự động theo vòng đời khách hàng

> **Nhóm chuyên môn:** SEO, Nội dung, Social & Thương hiệu | **Kho độc lập:** `vbc-official/mkt-email-lifecycle-drip-flows` | **Giấy phép:** MIT

Xây dựng kiến trúc và nội dung chi tiết cho các chuỗi Email tự động (Automation Flows) theo từng giai đoạn vòng đời khách hàng: Chào mừng (Welcome), Nuôi dưỡng (Nurture), Giỏ hàng bị bỏ quên (Abandoned Cart), Sau mua (Post-purchase) và Kích hoạt lại (Win-back).

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Thiết kế chuỗi Email Marketing tự động theo vòng đời khách hàng** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp có danh sách email khách hàng từ website, lead magnet hoặc đơn hàng nhưng chỉ gửi tin khuyến mãi rời rạc.
- Tỷ lệ bỏ giỏ hàng trên website TMĐT cao hoặc khách hàng mua 1 lần rồi không quay lại.
- Cần hệ thống nuôi dưỡng khách hàng B2B/B2C tự động 24/7 giúp tăng giá trị vòng đời khách hàng (CLV).

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `mkt-email-lifecycle-drip-flows` để thực hiện: Thiết kế chuỗi Email Marketing tự động theo vòng đời khách hàng."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Thiết kế chuỗi Email Marketing tự động theo vòng đời khách hàng."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Thiết kế chuỗi Email Marketing tự động theo vòng đời khách hàng."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nghị định 91/2020/NĐ-CP về chống tin nhắn rác, thư điện tử rác, cuộc gọi rác (bắt buộc có sự đồng ý của người nhận và nút Hủy đăng ký - Unsubscribe rõ ràng).
- Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 & Nghị định 356/2025/NĐ-CP (hiệu lực từ 01/01/2026) về thu thập và sử dụng email đúng mục đích.
- Tiêu chuẩn kỹ thuật xác thực Email (SPF, DKIM, DMARC) của Google & Yahoo cho người gửi số lượng lớn.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Mô hình kinh doanh & Chu kỳ mua** | B2C TMĐT, B2B dịch vụ, hay SaaS; thời gian trung bình khách ra quyết định và tần suất mua lại. |
| **Công cụ Email đang dùng** | Klaviyo, Mailchimp, HubSpot, Brevo, ActiveCampaign hay hệ thống CRM nội bộ. |
| **Điểm thu thập Email (Triggers)** | Form nhận tài liệu, đăng ký tài khoản, bỏ giỏ hàng, hoàn tất đơn hàng hoặc 60 ngày không tương tác. |
| **Ưu đãi & Tài sản nội dung** | Mã giảm giá khách mới, hướng dẫn sử dụng, case study, tài liệu PDF. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Mô hình kinh doanh & Chu kỳ mua": "<B2C TMĐT, B2B dịch vụ, hay SaaS; thời gian trung>",
  "Công cụ Email đang dùng": "<Klaviyo, Mailchimp, HubSpot, Brevo, ActiveCampai>",
  "Điểm thu thập Email (Triggers)": "<Form nhận tài liệu, đăng ký tài khoản, bỏ giỏ hà>",
  "Ưu đãi & Tài sản nội dung": "<Mã giảm giá khách mới, hướng dẫn sử dụng, case s>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Hoạch định Bản đồ các chuỗi Email tự động (Flow Architecture)
  - Thiết lập 4 chuỗi nền tảng: (1) Welcome Series (3-4 email), (2) Abandoned Cart / Browse (2-3 email), (3) Post-Purchase & Cross-sell (3 email), (4) Win-back (2-3 email).
  - Xác định rõ điều kiện kích hoạt (Trigger) và điều kiện thoát chuỗi (Exit Condition - ví dụ: khách đã mua hàng thì lập tức dừng chuỗi nhắc giỏ hàng).

### Bước 2: Thiết kế Nhịp gửi (Timing) và Phân nhánh điều kiện (Branching)
  - Đặt độ trễ (Time Delay) hợp lý: Welcome Email 1 gửi ngay lập tức (0 phút); Abandoned Cart Email 1 gửi sau 1-2 giờ; Win-back kích hoạt sau 60-90 ngày im lặng.
  - Thiết lập nhánh rẽ theo hành vi: Nếu khách đã mở/nhấp link A thì gửi nhánh nội dung chuyên sâu; nếu chưa mở thì đổi tiêu đề gửi lại.

### Bước 3: Biên soạn Tiêu đề (Subject Line), Preheader và Nội dung Email
  - Viết tiêu đề ngắn (35-50 ký tự), cá nhân hóa tên hoặc sản phẩm, tránh từ khóa spam ('Miễn phí 100%!!!', 'Mua ngay kẻo lỡ').
  - Viết nội dung theo cấu trúc 1 Email - 1 Mục tiêu - 1 CTA chính nổi bật; cân đối tỷ lệ chữ và hình ảnh để không rơi vào tab Quảng cáo/Spam.

### Bước 4: Kiểm tra Tuân thủ pháp lý và Hạ tầng gửi thư (Deliverability)
  - Kiểm tra cấu hình bản ghi DNS gồm SPF, DKIM và DMARC trên tên miền gửi thư; dùng tên miền phụ (subdomain) chuyên biệt nếu gửi sản lượng lớn.
  - Đặt liên kết Hủy đăng ký (Unsubscribe) dễ thấy ở chân trang và thông tin đơn vị gửi rõ ràng theo NĐ 91/2020/NĐ-CP.

### Bước 5: Thiết lập A/B Testing và Theo dõi chỉ số vận hành
  - Chạy A/B test tiêu đề email và thời điểm gửi trên tối thiểu 20% tập người nhận trước khi chốt phương án thắng.
  - Theo dõi hàng tháng các chỉ số: Open Rate, Click-Through Rate (CTR), Conversion Rate, Bounce Rate (< 2%) và Unsubscribe Rate (< 0.5%).

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Quy tắc Chống Spam NĐ 91/2020/NĐ-CP: Chỉ gửi email thương mại cho người đã Opt-in; mỗi email phải có cơ chế từ chối nhận thư hoạt động chỉ với 1-2 cú nhấp.
- Tỷ lệ Vàng Email HTML: Tối thiểu 60% văn bản thật và tối đa 40% hình ảnh để tránh bộ lọc spam và hiển thị tốt khi ảnh bị tắt.
- Quy tắc Thời gian Vàng Giỏ hàng bỏ quên: Nhắc lần 1 sau 1-2 giờ (nhắc nhẹ hỗ trợ), lần 2 sau 24 giờ (bằng chứng xã hội/review), lần 3 sau 48-72 giờ (ưu đãi giới hạn nếu cần).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Mua danh sách email trôi nổi để gửi hàng loạt gây tỷ lệ trả về (Bounce) và báo cáo spam cao, làm hỏng uy tín tên miền (Domain Reputation).
- [!] Gửi tiếp email nhắc bỏ giỏ hàng cho khách đã thanh toán xong vì thiếu điều kiện Exit Condition.
- [!] Thiết kế toàn bộ email bằng 1 tấm ảnh lớn không có chữ thật, khiến Gmail chặn hiển thị hoặc đẩy vào thư mục rác.

### Checklist đầu ra bắt buộc
- [ ] Sơ đồ kiến trúc 4 chuỗi Email Automation (Trigger, Time Delay, Branching, Exit Condition).
- [ ] Nội dung chi tiết từng Email (Subject Line A/B, Preheader, Body Copy, CTA).
- [ ] Checklist tuân thủ pháp lý Việt Nam (NĐ 91/2020, Bảo vệ dữ liệu cá nhân) và kỹ thuật (SPF/DKIM/DMARC).
- [ ] Bảng ngưỡng chỉ số KPI theo dõi sức khỏe danh sách email.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/mkt-email-lifecycle-drip-flows.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\mkt-email-lifecycle-drip-flows` (Windows) hoặc `~/.gemini/config/plugins/mkt-email-lifecycle-drip-flows` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/mkt-email-lifecycle-drip-flows/` vào `.agents/skills/mkt-email-lifecycle-drip-flows` hoặc `.claude/skills/mkt-email-lifecycle-drip-flows`.

### Cấu trúc tệp trong Repository
```text
mkt-email-lifecycle-drip-flows/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/mkt-email-lifecycle-drip-flows/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
