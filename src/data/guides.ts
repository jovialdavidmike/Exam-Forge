export interface GuideSection {
  heading: string;
  content: string[];
}

export interface Guide {
  subject: string;
  title: string;
  sections: GuideSection[];
}

export const guides: Guide[] = [
  {
    subject: "Chemistry",
    title: "Electrolysis – Detailed Study Notes",
    sections: [
      {
        heading: "1. Introduction",
        content: [
          "Electrolysis is the use of direct current (DC) to cause a non-spontaneous chemical reaction.",
          "It decomposes compounds in molten or aqueous form.",
          "WAEC Definition: Chemical decomposition of an electrolyte by passage of DC."
        ]
      },
      {
        heading: "2. Key Terms",
        content: [
          "Electrolyte: Conducts electricity when molten or dissolved (e.g., NaCl, H2SO4).",
          "Cathode (–): Reduction occurs.",
          "Anode (+): Oxidation occurs.",
          "Cations move to cathode.",
          "Anions move to anode.",
          "Mnemonic: OIL RIG (Oxidation Is Loss, Reduction Is Gain)."
        ]
      },
      {
        heading: "3. Example: Acidified Water",
        content: [
          "Cathode: 2H+ + 2e– → H2(g)",
          "Anode: 4OH– → O2(g) + 2H2O + 4e–",
          "Overall: 2H2O → 2H2 + O2",
          "Hydrogen volume is twice oxygen (2:1 ratio)."
        ]
      },
      {
        heading: "4. Example: Molten NaCl",
        content: [
          "Cathode: Na+ + e– → Na(s)",
          "Anode: 2Cl– → Cl2(g) + 2e–",
          "Products: Sodium metal and chlorine gas."
        ]
      },
      {
        heading: "5. Rules to Remember",
        content: [
          "Less reactive metals discharge in aqueous solution.",
          "Halide ions discharge easily at anode.",
          "Inert electrodes do not react.",
          "Active electrodes may participate."
        ]
      },
      {
        heading: "6. Uses",
        content: [
          "Extraction of metals (Al, Na).",
          "Electroplating.",
          "Metal purification.",
          "Production of Cl2, H2, NaOH."
        ]
      },
      {
        heading: "7. Common Mistakes",
        content: [
          "Electrons move in wire, not electrolyte.",
          "AC cannot be used — only DC.",
          "Forgetting oxidation/reduction locations.",
          "Ignoring molten vs aqueous condition."
        ]
      }
    ]
  },
  {
    subject: "Biology",
    title: "Cell Biology – Key Concepts",
    sections: [
      {
        heading: "1. The Cell Theory",
        content: [
          "All living organisms are composed of one or more cells.",
          "The cell is the basic unit of structure and organization in organisms.",
          "Cells arise from pre-existing cells."
        ]
      },
      {
        heading: "2. Prokaryotic vs Eukaryotic Cells",
        content: [
          "Prokaryotic: No nucleus, no membrane-bound organelles (e.g., Bacteria).",
          "Eukaryotic: Has nucleus, membrane-bound organelles (e.g., Plants, Animals, Fungi).",
          "Both have: Cell membrane, Cytoplasm, Ribosomes, DNA."
        ]
      },
      {
        heading: "3. Plant vs Animal Cells",
        content: [
          "Plant Cells: Cell wall, Chloroplasts, Large central vacuole.",
          "Animal Cells: Centrioles, Lysosomes, Small vacuoles (if any).",
          "Both have: Nucleus, Mitochondria, ER, Golgi apparatus."
        ]
      }
    ]
  },
  {
    subject: "Physics",
    title: "Motion – Equations & Concepts",
    sections: [
      {
        heading: "1. Equations of Motion",
        content: [
          "v = u + at",
          "s = ut + ½at²",
          "v² = u² + 2as",
          "s = ½(u + v)t",
          "Where: u = initial velocity, v = final velocity, a = acceleration, t = time, s = displacement."
        ]
      },
      {
        heading: "2. Newton's Laws",
        content: [
          "1st Law (Inertia): An object at rest stays at rest unless acted upon by a force.",
          "2nd Law (F = ma): Force equals mass times acceleration.",
          "3rd Law (Action-Reaction): For every action, there is an equal and opposite reaction."
        ]
      }
    ]
  },
  {
    subject: "English",
    title: "Grammar Rules – Concord",
    sections: [
      {
        heading: "1. Subject-Verb Agreement",
        content: [
          "Singular subjects take singular verbs (e.g., The boy runs).",
          "Plural subjects take plural verbs (e.g., The boys run).",
          "Collective nouns usually take singular verbs (e.g., The team is winning)."
        ]
      },
      {
        heading: "2. Indefinite Pronouns",
        content: [
          "Everyone, everybody, someone, somebody, anyone, anybody, no one, nobody take singular verbs.",
          "Example: Everyone is happy (NOT Everyone are happy)."
        ]
      }
    ]
  }
];
