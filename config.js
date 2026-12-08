// Settings for the talks chart. Edit and refresh the page.

const CONFIG = {

  // ---------- PAGE ----------
  title: "Sussex Neuroscience PhD Year 1: Attended Research Talks",
  rationaleLink: "https://github.com/cathycroome/talks",

  // ---------- THEMES ----------
  // Shown top to bottom in this order. Each tag in export.csv goes in one theme;
  // unlisted tags end up in "Other". Order of tags within a theme doesn't matter.
  themes: {

    "Mind, perception & sensation": [
      "Perception",
      "Vision",
      "Touch",
      "Olfaction",
      "Illusion",
      "Hallucinations",
      "Delusions",
      "Interoception",
      "Emotion",
      "Attention",
      "Memory",
      "Mental imagery",
      "Spatial cognition",
      "Consciousness",
      "Sense of self",
      "Reality",
      "Predictive processing",
    ],

    "Action & behaviour": [
      "Decision making",
      "Agency",
      "Active inference",
      "Social behaviour",
      "Spatial navigation",
    ],

    "Computation & modelling": [
      "AI -> cognition and neuro",
      "Cognition and neuro -> AI",
      "Deep learning",
      "LLMs",
      "Reinforcement learning",
      "Neuro-symbolic AI",
      "Explainable / interpretable AI",
      "Inductive biases",
      "Model efficiency",
      "Model selection",
      "Automated scientific discovery",
      "Predictive coding",
      "Evidence accumulation models",
      "Computational neurophenomenology",
      "Statistics",
      "3D geometry",
      "Digital twins",
    ],

    "Neural data & mechanisms": [
      "Neurophysiology",
      "Calcium imaging",
      "Whole-brain imaging",
      "Autonomous lifetime imaging",
      "fMRI",
      "EEG",
      "MEG",
      "BNIRS",
      "Structural MRI",
      "Diffusion MRI",
      "Functional connectivity",
      "Dynamic causal modelling",
      "Neural decoding",
      "Neurodevelopment",
      "Neuroplasticity",
    ],

    "Clinical & societal": [
      "Mental health",
      "Depression",
      "Dementia",
      "Psychosis",
      "Biomarker",
      "Computational psychiatry",
      "Dimensional approach",
      "Transdiagnostic",
      "Psychedelics",
      "Clinical trials",
      "Meditation",
      "Ethics",
      "Accessibility",
      "Culture",
    ],
  },

  // ---------- SUBFIELD -> FIELD ----------
  // Only needed when the subfield name doesn't contain its field
  // (e.g. "Cognitive Neuroscience" is placed under Neuroscience automatically).
  parents: {
    "Artificial Intelligence": "Computer Science",
    "Creative Computing":      "Computer Science",
  },

  // ---------- COLOURS ----------
  fieldColors: {
    "Neuroscience":      "#ee6a5e",
    "Cognitive Science": "#c4cf6a",
    "Philosophy":        "#b48ae0",
    "Psychology":        "#5fb58a",
    "Computer Science":  "#4fc1c9",
    "Art":               "#6aa7e8",
    "Unassigned":        "#9c9b95",
  },
  fieldPalette: ["#ee6a5e", "#e0884f", "#e9b95f", "#5fb58a", "#e07aa5", "#b48ae0", "#6aa7e8", "#4fc1c9", "#b98b6e", "#c4cf6a"], // for fields not listed above
  themePalette: ["#5aa9c9", "#c98cd8", "#8fc46a", "#f0a04b", "#e8667a", "#8a8fe0", "#d9c05a"], // in theme order

  // ---------- DATA & LAYOUT (rarely changed) ----------
  csv: "export.csv",
  columns: { title: "Talk", speaker: "Speaker", institution: "Associated Institution",
             fields: "Main Field", subs: "Subfield", topics: "Tags", link: "Talk link" },
  fallback: "Unassigned",
  honorifics: /^(Dr|Prof|Professor)\.?\s+/i,
  unit: 11, top: 50, nodeW: 14, flow: [230, 420],
};
