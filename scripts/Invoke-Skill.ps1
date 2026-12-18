<#
.SYNOPSIS
PowerShell runner for standalone skill repository mkt-email-lifecycle-drip-flows.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mkt-email-lifecycle-drip-flows'
)

$ErrorActionPreference = 'Stop'
$SkillId = '162'
$SkillSlug = 'mkt-email-lifecycle-drip-flows'
$RepoUrl = 'https://github.com/vbc-official/mkt-email-lifecycle-drip-flows.git'

$RequiredInputs = @(
    @{ Field = 'Mô hình kinh doanh & Chu kỳ mua'; Detail = 'B2C TMĐT, B2B dịch vụ, hay SaaS; thời gian trung bình khách ra quyết định và tần suất mua lại.' },
    @{ Field = 'Công cụ Email đang dùng'; Detail = 'Klaviyo, Mailchimp, HubSpot, Brevo, ActiveCampaign hay hệ thống CRM nội bộ.' },
    @{ Field = 'Điểm thu thập Email (Triggers)'; Detail = 'Form nhận tài liệu, đăng ký tài khoản, bỏ giỏ hàng, hoàn tất đơn hàng hoặc 60 ngày không tương tác.' },
    @{ Field = 'Ưu đãi & Tài sản nội dung'; Detail = 'Mã giảm giá khách mới, hướng dẫn sử dụng, case study, tài liệu PDF.' }
)
$Checklist = @(
    'Sơ đồ kiến trúc 4 chuỗi Email Automation (Trigger, Time Delay, Branching, Exit Condition).',
    'Nội dung chi tiết từng Email (Subject Line A/B, Preheader, Body Copy, CTA).',
    'Checklist tuân thủ pháp lý Việt Nam (NĐ 91/2020, Bảo vệ dữ liệu cá nhân) và kỹ thuật (SPF/DKIM/DMARC).',
    'Bảng ngưỡng chỉ số KPI theo dõi sức khỏe danh sách email.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Thiết kế chuỗi Email Marketing tự động theo vòng đời khách hàng'
            Category = 'SEO, Nội dung, Social & Thương hiệu'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
