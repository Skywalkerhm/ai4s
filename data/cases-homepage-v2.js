window.AISCIENCE_DEMO_DATA = {
  "schemaVersion": "recorded-demo/v1",
  "mode": "recorded",
  "scope": "从四个公开 PDB 结构出发，回放多肽候选的结构复核、拒绝原因与实验建议。多组学靶点判断与 Centric Tree 不在本 Demo 中实时运行。",
  "updated": "2026-12-08",
  "disclaimer": "回放内容来自公开结构的计算案例，不是实时推理、真实结合亲和力结果或湿实验验证。",
  "cases": [
    {
      "id": "1ycr",
      "pdb": "1YCR",
      "label": "MDM2–p53 · 13 aa",
      "length": 13,
      "evidence": "L2 / L3",
      "code": "MP-1YCR-01",
      "sequence": "EVFSLAWNKRPEN",
      "status": "VALIDATED CANDIDATE",
      "title": "跨靶点复核通过，进入实验建议",
      "metrics": [
        {
          "label": "ipTM",
          "value": "0.944"
        },
        {
          "label": "complex pLDDT",
          "value": "0.898"
        },
        {
          "label": "hotspot retention",
          "value": "1.000"
        },
        {
          "label": "contact count",
          "value": "227"
        }
      ],
      "note": "候选在 MDM2–p53 公开复合物界面中通过当前计算复核。该案例只支持结构相容性，不代表 p53 通路活性、真实结合强度或治疗作用。",
      "stages": [
        {
          "name": "结构输入",
          "detail": "1YCR 提供 MDM2 与 p53 肽的公开复合物结构",
          "result": "PASS"
        },
        {
          "name": "项目类型",
          "detail": "按 13 残基界面模拟多肽项目处理",
          "result": "PASS"
        },
        {
          "name": "界面证据",
          "detail": "参考界面记录 461 个接触对、10 个氢键和 6 个热点位置",
          "result": "PASS"
        },
        {
          "name": "候选结果",
          "detail": "完成任务复核并保留示例候选 bb_0000_pocket_0011",
          "result": "GENERATED"
        },
        {
          "name": "质量检查",
          "detail": "手性、碰撞、长度与可开发性预检通过",
          "result": "PASS"
        },
        {
          "name": "独立复核",
          "detail": "结构复核通过：ipTM 0.944、pLDDT 0.898、热点保留 1.000",
          "result": "PASS"
        },
        {
          "name": "实验建议",
          "detail": "建议结合实验确认 MDM2 结合；功能通路由下游实验决定",
          "result": "TRACEABLE"
        }
      ]
    },
    {
      "id": "3lnz",
      "pdb": "3LNZ",
      "label": "MDM2–PMI · 12 aa",
      "length": 12,
      "evidence": "L2 / L3",
      "code": "MP-3LNZ-01",
      "sequence": "RYFLAYWANESP",
      "status": "EXPERIMENT READY",
      "title": "热点条件修正后通过结构复核",
      "metrics": [
        {
          "label": "ipTM",
          "value": "0.925"
        },
        {
          "label": "complex pLDDT",
          "value": "0.928"
        },
        {
          "label": "hotspot retention",
          "value": "1.000"
        },
        {
          "label": "contact count",
          "value": "231"
        }
      ],
      "note": "该候选在公开 MDM2–PMI 复合物界面中通过当前计算复核。早期热点保留不足的结构已不再用于放行，历史负结果仍保留为证据。",
      "stages": [
        {
          "name": "结构输入",
          "detail": "3LNZ 提供 MDM2 与 12 残基 PMI 肽的公开结构",
          "result": "PASS"
        },
        {
          "name": "项目类型",
          "detail": "按 12 残基界面模拟多肽项目处理",
          "result": "PASS"
        },
        {
          "name": "界面证据",
          "detail": "参考界面记录 415 个接触，并保留明确的 hotspot 要求",
          "result": "PASS"
        },
        {
          "name": "候选结果",
          "detail": "示例候选为 bb_0000_hotspot_0005",
          "result": "GENERATED"
        },
        {
          "name": "质量检查",
          "detail": "手性、碰撞、长度与预实验风险检查通过",
          "result": "PASS"
        },
        {
          "name": "独立复核",
          "detail": "结构复核通过：ipTM 0.925、pLDDT 0.928、热点保留 1.000",
          "result": "PASS"
        },
        {
          "name": "实验建议",
          "detail": "建议进入 MDM2 结合验证；不能据此宣称通路功能",
          "result": "TRACEABLE"
        }
      ]
    },
    {
      "id": "8zyp",
      "pdb": "8ZYP",
      "label": "hERG · 10 aa",
      "length": 10,
      "evidence": "L1 / LIMITED",
      "code": "MP-8ZYP-01",
      "sequence": "AWTSMTGSTS",
      "status": "REJECTED",
      "title": "局部结构置信度不足，拒绝放行",
      "metrics": [
        {
          "label": "ipTM",
          "value": "0.767"
        },
        {
          "label": "complex pLDDT",
          "value": "0.460"
        },
        {
          "label": "contact count",
          "value": "310"
        },
        {
          "label": "physics score",
          "value": "0.509"
        }
      ],
      "note": "候选虽有界面评分，但复合物 pLDDT 仅 0.460，结构置信度不足。hERG 又是心脏安全性高风险靶点，因此当前结果明确不进入实验面板。",
      "stages": [
        {
          "name": "结构输入",
          "detail": "8ZYP 提供 hERG 通道的公开 apo 结构",
          "result": "PASS"
        },
        {
          "name": "项目类型",
          "detail": "按受体口袋探索项目处理，不假设已知肽结合模式",
          "result": "LIMITED"
        },
        {
          "name": "界面证据",
          "detail": "形成候选口袋与接触假设，但缺少已知肽参考界面",
          "result": "LIMITED"
        },
        {
          "name": "候选结果",
          "detail": "示例候选为 bb_0000_seq_0025",
          "result": "GENERATED"
        },
        {
          "name": "质量检查",
          "detail": "手性、长度、碰撞与预实验风险检查通过",
          "result": "PASS"
        },
        {
          "name": "独立复核",
          "detail": "ipTM 0.767 达标，但 complex pLDDT 0.460 未达标",
          "result": "REJECTED"
        },
        {
          "name": "实验建议",
          "detail": "不进入实验面板；需要已知配体口袋与更可靠的结构证据",
          "result": "TRACEABLE"
        }
      ]
    },
    {
      "id": "1ttv",
      "pdb": "1TTV",
      "label": "MDM2 · 10 aa",
      "length": 10,
      "evidence": "L1 / LIMITED",
      "code": "MP-1TTV-01",
      "sequence": "RQTSGTGRTS",
      "status": "REJECTED",
      "title": "局部结构可信，但界面姿态未通过",
      "metrics": [
        {
          "label": "ipTM",
          "value": "0.313"
        },
        {
          "label": "complex pLDDT",
          "value": "0.805"
        },
        {
          "label": "contact count",
          "value": "128"
        },
        {
          "label": "physics score",
          "value": "0.463"
        }
      ],
      "note": "候选的局部结构置信度尚可，但界面 ipTM 仅 0.313，说明相对结合姿态不可信。该结果被明确拒绝，不进入后续实验建议。",
      "stages": [
        {
          "name": "结构输入",
          "detail": "1TTV 提供 MDM2 受体结构，但公开配体是小分子",
          "result": "PASS"
        },
        {
          "name": "项目类型",
          "detail": "按受体口袋探索项目处理，不作为已知肽复合物",
          "result": "LIMITED"
        },
        {
          "name": "界面证据",
          "detail": "缺少 MDM2–p53 肽参考界面，结合姿态只能形成有限证据",
          "result": "LIMITED"
        },
        {
          "name": "候选结果",
          "detail": "示例候选为 bb_0000_seq_0011",
          "result": "GENERATED"
        },
        {
          "name": "质量检查",
          "detail": "手性、长度、碰撞与预实验风险检查通过",
          "result": "PASS"
        },
        {
          "name": "独立复核",
          "detail": "界面复核失败：ipTM 0.313，低于当前验收条件",
          "result": "REJECTED"
        },
        {
          "name": "实验建议",
          "detail": "拒绝放行；应换用真实 MDM2–p53 界面重新形成候选",
          "result": "TRACEABLE"
        }
      ]
    }
  ]
};
