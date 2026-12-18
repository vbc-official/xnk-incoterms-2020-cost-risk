#!/usr/bin/env python3
"""Python runner and input validator for xnk-incoterms-2020-cost-risk."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "252",
  "slug": "xnk-incoterms-2020-cost-risk",
  "title": "Áp dụng Incoterms 2020 phân định chi phí, bảo hiểm và chuyển giao rủi ro",
  "description": "Tư vấn lựa chọn điều kiện thương mại quốc tế Incoterms 2020 (EXW, FCA, FOB, CFR, CIF, CPT, CIP, DAP, DPU, DDP) phù hợp phương thức vận tải, phân định rõ điểm chuyển giao rủi ro và trách nhiệm chi phí.",
  "category": "Xuất Nhập Khẩu, Hải quan & Logistics",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Phương thức vận tải dự kiến",
      "detail": "Đường biển nguyên container (FCL), hàng lẻ (LCL), hàng rời, đường hàng không (Air) hay đa phương thức."
    },
    {
      "field": "Vai trò doanh nghiệp",
      "detail": "Là bên bán (Exporter) hay bên mua (Importer) và năng lực kiểm soát logistics tại nước đối tác."
    },
    {
      "field": "Địa điểm giao hàng cụ thể",
      "detail": "Tên cảng xếp, cảng dỡ, kho hàng hoặc sân bay chỉ định."
    },
    {
      "field": "Yêu cầu thanh toán (L/C hoặc T/T)",
      "detail": "Có cần vận đơn On-board B/L sớm để chiết khấu L/C hay không (ảnh hưởng lựa chọn FCA vs FOB)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định phương thức vận tải và loại hàng",
      "actions": [
        "Kiểm tra hàng đi container (FCL/LCL) hay hàng rời/tàu chuyến để loại trừ việc dùng sai FOB/CIF cho hàng container hoặc hàng Air.",
        "Đề xuất FCA/CPT/CIP thay thế FOB/CFR/CIF nếu hàng giao tại bãi CY hoặc kho CFS trước khi lên tàu."
      ]
    },
    {
      "stepTitle": "Phân định điểm chuyển giao rủi ro và điểm phân chia chi phí",
      "actions": [
        "Xác định chính xác tọa độ chuyển giao rủi ro (ví dụ: FOB/CFR/CIF đều chuyển rủi ro khi hàng đặt trên tàu tại cảng xếp, dù CFR/CIF người bán trả cước đến cảng dỡ).",
        "Lập bảng tách bạch chi phí nào thuộc bên bán, chi phí nào thuộc bên mua (Local Charges đầu xuất, cước chính, bảo hiểm, Local Charges đầu nhập, thuế NK)."
      ]
    },
    {
      "stepTitle": "Kiểm tra nghĩa vụ thông quan và bảo hiểm",
      "actions": [
        "Đánh giá rủi ro pháp lý nếu bên bán nhận DDP (phải làm thủ tục nhập khẩu và nộp VAT/thuế NK tại nước người mua) hoặc bên mua nhận EXW (phải làm thủ tục xuất khẩu tại nước người bán).",
        "Xác định mức bảo hiểm bắt buộc: CIF tối thiểu ICC (C), CIP tối thiểu ICC (A) theo Incoterms 2020."
      ]
    },
    {
      "stepTitle": "Chuẩn hóa cách ghi điều kiện Incoterms trên hợp đồng",
      "actions": [
        "Ghi đầy đủ cấu trúc: [Điều kiện] + [Địa điểm cụ thể] + Incoterms 2020 (ví dụ: CIF Cat Lai Port, Ho Chi Minh City, Vietnam - Incoterms 2020).",
        "Kiểm tra tính đồng bộ giữa điều kiện Incoterms với điều khoản thanh toán L/C và chứng từ vận tải."
      ]
    },
    {
      "stepTitle": "Tối ưu phương án lựa chọn cho doanh nghiệp",
      "actions": [
        "Khuyến nghị quyền thuê tàu (nhập khẩu ưu tiên FOB/FCA để chủ động hãng tàu và tránh bị ép phí Local Charges đầu nhập; xuất khẩu có thể chào CIF/CIP để gia tăng biên lợi nhuận cước nếu có giá tốt).",
        "Thiết lập bảng so sánh tổng chi phí hai đầu (Total Door-to-Door Cost) giữa các điều kiện Incoterms trước khi chốt giá với đối tác."
      ]
    }
  ],
  "rules": [
    "Trong nhóm C (CFR, CIF, CPT, CIP), điểm chuyển giao rủi ro (nơi đi) KHÁC điểm phân chia chi phí (nơi đến).",
    "Incoterms KHÔNG điều chỉnh việc chuyển giao quyền sở hữu hàng hóa hay xử lý vi phạm hợp đồng; các nội dung này phải quy định riêng trong Sales Contract.",
    "Giá CIF = Giá FOB + Cước biển quốc tế (Freight) + Phí bảo hiểm (Insurance)."
  ],
  "pitfalls": [
    "Dùng FOB hoặc CIF cho hàng vận chuyển bằng đường hàng không (Air) hoặc chuyển phát nhanh (Courier).",
    "Mua hàng theo điều kiện CIF nhưng quên hỏi phí D/O, CIC, THC đầu nhập (Local Charges), dẫn đến bị đại lý hãng tàu thu phí cực cao khi nhận hàng.",
    "Ghi thiếu tên cảng/địa điểm cụ thể hoặc thiếu phiên bản 'Incoterms 2020' dẫn đến tranh chấp về mức bảo hiểm CIP (ICC A vs ICC C)."
  ],
  "checklist": [
    "Ma trận phân chia chi phí và điểm chuyển giao rủi ro giữa Bên bán - Bên mua theo điều kiện đã chọn.",
    "Điều khoản Incoterms 2020 viết chuẩn xác để đưa vào Báo giá, Sales Contract và L/C.",
    "Khuyến nghị mức bảo hiểm và phương án kiểm soát Local Charges hai đầu.",
    "Cảnh báo rủi ro pháp lý liên quan đến thông quan nếu dùng EXW hoặc DDP."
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
