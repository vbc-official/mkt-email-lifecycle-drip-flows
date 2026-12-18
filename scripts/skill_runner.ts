import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
