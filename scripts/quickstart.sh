#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="162"
SKILL_SLUG="mkt-email-lifecycle-drip-flows"
REPO_URL="https://github.com/vbc-official/mkt-email-lifecycle-drip-flows.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Mô hình kinh doanh & Chu kỳ mua" "B2C TMĐT, B2B dịch vụ, hay SaaS; thời gian trung bình khách ra quyết định và tần suất mua lại."
  printf '  - %s: %s\n' "Công cụ Email đang dùng" "Klaviyo, Mailchimp, HubSpot, Brevo, ActiveCampaign hay hệ thống CRM nội bộ."
  printf '  - %s: %s\n' "Điểm thu thập Email (Triggers)" "Form nhận tài liệu, đăng ký tài khoản, bỏ giỏ hàng, hoàn tất đơn hàng hoặc 60 ngày không tương tác."
  printf '  - %s: %s\n' "Ưu đãi & Tài sản nội dung" "Mã giảm giá khách mới, hướng dẫn sử dụng, case study, tài liệu PDF."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Sơ đồ kiến trúc 4 chuỗi Email Automation (Trigger, Time Delay, Branching, Exit Condition)."
  printf '%s\n' "2. [ ] Nội dung chi tiết từng Email (Subject Line A/B, Preheader, Body Copy, CTA)."
  printf '%s\n' "3. [ ] Checklist tuân thủ pháp lý Việt Nam (NĐ 91/2020, Bảo vệ dữ liệu cá nhân) và kỹ thuật (SPF/DKIM/DMARC)."
  printf '%s\n' "4. [ ] Bảng ngưỡng chỉ số KPI theo dõi sức khỏe danh sách email."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
