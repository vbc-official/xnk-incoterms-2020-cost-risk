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
