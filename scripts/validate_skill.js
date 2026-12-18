#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "162",
  "slug": "mkt-email-lifecycle-drip-flows",
  "title": "Thiết kế chuỗi Email Marketing tự động theo vòng đời khách hàng",
  "description": "Xây dựng kiến trúc và nội dung chi tiết cho các chuỗi Email tự động (Automation Flows) theo từng giai đoạn vòng đời khách hàng: Chào mừng (Welcome), Nuôi dưỡng (Nurture), Giỏ hàng bị bỏ quên (Abandoned Cart), Sau mua (Post-purchase) và Kích hoạt lại (Win-back).",
  "category": "SEO, Nội dung, Social & Thương hiệu",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Mô hình kinh doanh & Chu kỳ mua",
      "detail": "B2C TMĐT, B2B dịch vụ, hay SaaS; thời gian trung bình khách ra quyết định và tần suất mua lại."
    },
    {
      "field": "Công cụ Email đang dùng",
      "detail": "Klaviyo, Mailchimp, HubSpot, Brevo, ActiveCampaign hay hệ thống CRM nội bộ."
    },
    {
      "field": "Điểm thu thập Email (Triggers)",
      "detail": "Form nhận tài liệu, đăng ký tài khoản, bỏ giỏ hàng, hoàn tất đơn hàng hoặc 60 ngày không tương tác."
    },
    {
      "field": "Ưu đãi & Tài sản nội dung",
      "detail": "Mã giảm giá khách mới, hướng dẫn sử dụng, case study, tài liệu PDF."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Hoạch định Bản đồ các chuỗi Email tự động (Flow Architecture)",
      "actions": [
        "Thiết lập 4 chuỗi nền tảng: (1) Welcome Series (3-4 email), (2) Abandoned Cart / Browse (2-3 email), (3) Post-Purchase & Cross-sell (3 email), (4) Win-back (2-3 email).",
        "Xác định rõ điều kiện kích hoạt (Trigger) và điều kiện thoát chuỗi (Exit Condition - ví dụ: khách đã mua hàng thì lập tức dừng chuỗi nhắc giỏ hàng)."
      ]
    },
    {
      "stepTitle": "Thiết kế Nhịp gửi (Timing) và Phân nhánh điều kiện (Branching)",
      "actions": [
        "Đặt độ trễ (Time Delay) hợp lý: Welcome Email 1 gửi ngay lập tức (0 phút); Abandoned Cart Email 1 gửi sau 1-2 giờ; Win-back kích hoạt sau 60-90 ngày im lặng.",
        "Thiết lập nhánh rẽ theo hành vi: Nếu khách đã mở/nhấp link A thì gửi nhánh nội dung chuyên sâu; nếu chưa mở thì đổi tiêu đề gửi lại."
      ]
    },
    {
      "stepTitle": "Biên soạn Tiêu đề (Subject Line), Preheader và Nội dung Email",
      "actions": [
        "Viết tiêu đề ngắn (35-50 ký tự), cá nhân hóa tên hoặc sản phẩm, tránh từ khóa spam ('Miễn phí 100%!!!', 'Mua ngay kẻo lỡ').",
        "Viết nội dung theo cấu trúc 1 Email - 1 Mục tiêu - 1 CTA chính nổi bật; cân đối tỷ lệ chữ và hình ảnh để không rơi vào tab Quảng cáo/Spam."
      ]
    },
    {
      "stepTitle": "Kiểm tra Tuân thủ pháp lý và Hạ tầng gửi thư (Deliverability)",
      "actions": [
        "Kiểm tra cấu hình bản ghi DNS gồm SPF, DKIM và DMARC trên tên miền gửi thư; dùng tên miền phụ (subdomain) chuyên biệt nếu gửi sản lượng lớn.",
        "Đặt liên kết Hủy đăng ký (Unsubscribe) dễ thấy ở chân trang và thông tin đơn vị gửi rõ ràng theo NĐ 91/2020/NĐ-CP."
      ]
    },
    {
      "stepTitle": "Thiết lập A/B Testing và Theo dõi chỉ số vận hành",
      "actions": [
        "Chạy A/B test tiêu đề email và thời điểm gửi trên tối thiểu 20% tập người nhận trước khi chốt phương án thắng.",
        "Theo dõi hàng tháng các chỉ số: Open Rate, Click-Through Rate (CTR), Conversion Rate, Bounce Rate (< 2%) và Unsubscribe Rate (< 0.5%)."
      ]
    }
  ],
  "rules": [
    "Quy tắc Chống Spam NĐ 91/2020/NĐ-CP: Chỉ gửi email thương mại cho người đã Opt-in; mỗi email phải có cơ chế từ chối nhận thư hoạt động chỉ với 1-2 cú nhấp.",
    "Tỷ lệ Vàng Email HTML: Tối thiểu 60% văn bản thật và tối đa 40% hình ảnh để tránh bộ lọc spam và hiển thị tốt khi ảnh bị tắt.",
    "Quy tắc Thời gian Vàng Giỏ hàng bỏ quên: Nhắc lần 1 sau 1-2 giờ (nhắc nhẹ hỗ trợ), lần 2 sau 24 giờ (bằng chứng xã hội/review), lần 3 sau 48-72 giờ (ưu đãi giới hạn nếu cần)."
  ],
  "pitfalls": [
    "Mua danh sách email trôi nổi để gửi hàng loạt gây tỷ lệ trả về (Bounce) và báo cáo spam cao, làm hỏng uy tín tên miền (Domain Reputation).",
    "Gửi tiếp email nhắc bỏ giỏ hàng cho khách đã thanh toán xong vì thiếu điều kiện Exit Condition.",
    "Thiết kế toàn bộ email bằng 1 tấm ảnh lớn không có chữ thật, khiến Gmail chặn hiển thị hoặc đẩy vào thư mục rác."
  ],
  "checklist": [
    "Sơ đồ kiến trúc 4 chuỗi Email Automation (Trigger, Time Delay, Branching, Exit Condition).",
    "Nội dung chi tiết từng Email (Subject Line A/B, Preheader, Body Copy, CTA).",
    "Checklist tuân thủ pháp lý Việt Nam (NĐ 91/2020, Bảo vệ dữ liệu cá nhân) và kỹ thuật (SPF/DKIM/DMARC).",
    "Bảng ngưỡng chỉ số KPI theo dõi sức khỏe danh sách email."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
