<#
.SYNOPSIS
PowerShell runner for standalone skill repository xnk-incoterms-2020-cost-risk.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/xnk-incoterms-2020-cost-risk'
)

$ErrorActionPreference = 'Stop'
$SkillId = '252'
$SkillSlug = 'xnk-incoterms-2020-cost-risk'
$RepoUrl = 'https://github.com/vbc-official/xnk-incoterms-2020-cost-risk.git'

$RequiredInputs = @(
    @{ Field = 'Phương thức vận tải dự kiến'; Detail = 'Đường biển nguyên container (FCL), hàng lẻ (LCL), hàng rời, đường hàng không (Air) hay đa phương thức.' },
    @{ Field = 'Vai trò doanh nghiệp'; Detail = 'Là bên bán (Exporter) hay bên mua (Importer) và năng lực kiểm soát logistics tại nước đối tác.' },
    @{ Field = 'Địa điểm giao hàng cụ thể'; Detail = 'Tên cảng xếp, cảng dỡ, kho hàng hoặc sân bay chỉ định.' },
    @{ Field = 'Yêu cầu thanh toán (L/C hoặc T/T)'; Detail = 'Có cần vận đơn On-board B/L sớm để chiết khấu L/C hay không (ảnh hưởng lựa chọn FCA vs FOB).' }
)
$Checklist = @(
    'Ma trận phân chia chi phí và điểm chuyển giao rủi ro giữa Bên bán - Bên mua theo điều kiện đã chọn.',
    'Điều khoản Incoterms 2020 viết chuẩn xác để đưa vào Báo giá, Sales Contract và L/C.',
    'Khuyến nghị mức bảo hiểm và phương án kiểm soát Local Charges hai đầu.',
    'Cảnh báo rủi ro pháp lý liên quan đến thông quan nếu dùng EXW hoặc DDP.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Áp dụng Incoterms 2020 phân định chi phí, bảo hiểm và chuyển giao rủi ro'
            Category = 'Xuất Nhập Khẩu, Hải quan & Logistics'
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
