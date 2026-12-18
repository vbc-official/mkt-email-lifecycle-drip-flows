#!/usr/bin/env python3
"""Python runner and input validator for mkt-email-lifecycle-drip-flows."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
