window.AISCIENCE_DEMO_DATA = {
  "schemaVersion": "recorded-demo/v1",
  "mode": "recorded",
  "scope": "Recorded replays from four public PDB structures, covering structural review, rejection reasons, and experiment recommendations.",
  "updated": "2026-12-08",
  "disclaimer": "These are computational examples from public structures, not live inference, measured binding affinity, or wet-lab validation.",
  "cases": [
    {
      "id": "1ycr",
      "pdb": "1YCR",
      "label": "MXX2-pXX · 13 aa",
      "length": 13,
      "evidence": "L2 / L3",
      "code": "MP-1YCR-01",
      "sequence": "EVFSLAWNKRPEN",
      "status": "VALIDATED CANDIDATE",
      "title": "Cross-target structural review passed",
      "metrics": [
        {"label":"ipTM","value":"0.944"},
        {"label":"complex pLDDT","value":"0.898"},
        {"label":"hotspot retention","value":"1.000"},
        {"label":"contact count","value":"227"}
      ],
      "note": "The candidate passed the current computational review at a public MXX2-pXX interface. This supports structural compatibility only, not pathway activity, measured binding, or therapeutic effect.",
      "stages": [
        {"name":"Structure input","detail":"1YCR provides a public MXX2-pXX peptide complex","result":"PASS"},
        {"name":"Project type","detail":"13-residue interface-mimic peptide project","result":"PASS"},
        {"name":"Interface evidence","detail":"461 contact pairs, 10 hydrogen bonds, and 6 hotspot positions","result":"PASS"},
        {"name":"Candidate result","detail":"Example candidate: bb_0000_pocket_0011","result":"GENERATED"},
        {"name":"Quality checks","detail":"Chirality, collision, length, and developability prechecks passed","result":"PASS"},
        {"name":"Independent review","detail":"ipTM 0.944, pLDDT 0.898, hotspot retention 1.000","result":"PASS"},
        {"name":"Experiment advice","detail":"Confirm binding experimentally; downstream assays must determine functional effect","result":"TRACEABLE"}
      ]
    },
    {
      "id": "3lnz",
      "pdb": "3LNZ",
      "label": "MXX2-PXXI · 12 aa",
      "length": 12,
      "evidence": "L2 / L3",
      "code": "MP-3LNZ-01",
      "sequence": "RYFLAYWANESP",
      "status": "EXPERIMENT READY",
      "title": "Structural review passed after hotspot correction",
      "metrics": [
        {"label":"ipTM","value":"0.925"},
        {"label":"complex pLDDT","value":"0.928"},
        {"label":"hotspot retention","value":"1.000"},
        {"label":"contact count","value":"231"}
      ],
      "note": "The candidate passed the current computational review at a public MXX2-PXXI interface. Earlier structures with insufficient hotspot retention remain documented as negative evidence.",
      "stages": [
        {"name":"Structure input","detail":"3LNZ provides a public MXX2 and 12-residue PXXI peptide complex","result":"PASS"},
        {"name":"Project type","detail":"12-residue interface-mimic peptide project","result":"PASS"},
        {"name":"Interface evidence","detail":"415 reference contacts with explicit hotspot requirements","result":"PASS"},
        {"name":"Candidate result","detail":"Example candidate: bb_0000_hotspot_0005","result":"GENERATED"},
        {"name":"Quality checks","detail":"Chirality, collision, length, and pre-experiment risk checks passed","result":"PASS"},
        {"name":"Independent review","detail":"ipTM 0.925, pLDDT 0.928, hotspot retention 1.000","result":"PASS"},
        {"name":"Experiment advice","detail":"Run binding validation; no pathway activity is claimed","result":"TRACEABLE"}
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
      "title": "Rejected for insufficient structural confidence",
      "metrics": [
        {"label":"ipTM","value":"0.767"},
        {"label":"complex pLDDT","value":"0.460"},
        {"label":"contact count","value":"310"},
        {"label":"physics score","value":"0.509"}
      ],
      "note": "The interface score was not accompanied by sufficient complex confidence. hERG is also a high-risk cardiac safety target, so this candidate was not advanced to an experiment panel.",
      "stages": [
        {"name":"Structure input","detail":"8ZYP provides an apo hERG channel structure","result":"PASS"},
        {"name":"Project type","detail":"Receptor-pocket exploration without an assumed peptide binding mode","result":"LIMITED"},
        {"name":"Interface evidence","detail":"Pocket and contact hypotheses formed, but no known peptide reference interface","result":"LIMITED"},
        {"name":"Candidate result","detail":"Example candidate: bb_0000_seq_0025","result":"GENERATED"},
        {"name":"Quality checks","detail":"Chirality, length, collision, and pre-experiment checks passed","result":"PASS"},
        {"name":"Independent review","detail":"ipTM 0.767 passed, but complex pLDDT 0.460 failed","result":"REJECTED"},
        {"name":"Experiment advice","detail":"Do not advance until a better-defined pocket and stronger structural evidence are available","result":"TRACEABLE"}
      ]
    },
    {
      "id": "1ttv",
      "pdb": "1TTV",
      "label": "MXX2 pocket · 10 aa",
      "length": 10,
      "evidence": "L1 / LIMITED",
      "code": "MP-1TTV-01",
      "sequence": "RQTSGTGRTS",
      "status": "REJECTED",
      "title": "Rejected for an unreliable interface pose",
      "metrics": [
        {"label":"ipTM","value":"0.313"},
        {"label":"complex pLDDT","value":"0.805"},
        {"label":"contact count","value":"128"},
        {"label":"physics score","value":"0.463"}
      ],
      "note": "Local structural confidence was acceptable, but interface ipTM was only 0.313. The candidate was rejected and received no experiment recommendation.",
      "stages": [
        {"name":"Structure input","detail":"1TTV provides an MXX2 receptor structure with a small-molecule ligand","result":"PASS"},
        {"name":"Project type","detail":"Receptor-pocket exploration, not a known peptide complex","result":"LIMITED"},
        {"name":"Interface evidence","detail":"No MXX2-pXX peptide reference interface; pose evidence remained limited","result":"LIMITED"},
        {"name":"Candidate result","detail":"Example candidate: bb_0000_seq_0011","result":"GENERATED"},
        {"name":"Quality checks","detail":"Chirality, length, collision, and pre-experiment checks passed","result":"PASS"},
        {"name":"Independent review","detail":"Interface review failed: ipTM 0.313","result":"REJECTED"},
        {"name":"Experiment advice","detail":"Rebuild the request around a real MXX2-pXX interface before retrying","result":"TRACEABLE"}
      ]
    }
  ]
};
