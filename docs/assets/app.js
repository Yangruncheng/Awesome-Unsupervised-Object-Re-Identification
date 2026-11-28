/* Structured data & interactive logic for the Unsupervised Object Re-ID Project Page */

const HERO_INSIGHTS = [
  {
    tag: "Image Re-ID · UDA & USL",
    cls: "img",
    text: "Clustering-based self-training turns unlabeled target instances into pseudo-identities, but viewpoint and camera style shifts can trigger self-reinforcing confirmation bias.",
    meta: "Section 4.1 · Clustering, Contrast & Camera Proxies"
  },
  {
    tag: "Cross-Modal · USL-VI & T2I",
    cls: "xmod",
    text: "Cross-modal agreement does not guarantee identity agreement: modality gaps can exceed inter-class variance unless graph transport and semantic anchors regularize matching.",
    meta: "Section 4.3 · Optimal Transport & Synthetic Captions"
  },
  {
    tag: "Challenging Scenarios",
    cls: "scen",
    text: "When clothing changes or low resolution erase familiar color and texture cues, models trade external human-parsing/SR dependencies against parser-free part invariance.",
    meta: "Section 4.4 · Cloth-Changing, Cross-Res & Group Re-ID"
  },
  {
    tag: "Emerging Objects · Animal & Vessel",
    cls: "emg",
    text: "Transferring Re-ID to tigers, cattle, sharks, and vessels shifts identity evidence toward deformable pelage markings, short-term tracklets, and hull superstructure geometry.",
    meta: "Section 5 · 13 Specialized Benchmarks Audited"
  },
  {
    tag: "VLM Dual-Centroid Supervision",
    cls: "vlm",
    text: "Mapping visual [CLS] tokens through a 3-layer MLP into 'A photo of [CLS] person' builds complementary textual centroids, yielding +0.6 to +1.2 mAP gains across benchmarks.",
    meta: "Section 6.4 · Illustrative CLIP ViT-B/16 Experiment"
  }
];

const TAXONOMY_PANELS = {
  image: {
    pill: "Area 01 · Person & Vehicle",
    pillCls: "img",
    title: "Image-Based Unsupervised Re-ID",
    desc: "Divides into Unsupervised Domain Adaptation (UDA, transferring labeled source identities) and purely Unsupervised Learning (USL, learning directly from unlabeled target crops).",
    fig: "assets/figs/fig5_uda_paradigms.png",
    cap: "Figure 4 (Survey): Comparison of feature-level alignment, image-level GAN translation, and iterative clustering-based self-training.",
    routes: [
      { name: "Feature & Image Adaptation (UDA)", detail: "Attribute-aligned subspaces (TJ-AIDL, MMFA), dictionary bridges (F2TD-ReID), and identity-preserving style transfer (SPGAN, DREAMT)." },
      { name: "Pseudo-Label Refinement", detail: "Peer mutual mean-teaching (MMT), hybrid memory (SpCL), multi-generation consensus (RLCC), and global-part agreement (PPLR)." },
      { name: "Camera-Bias Mitigation", detail: "Camera-specific cluster proxies (CAP), online K-reciprocal mining (CCIO), and federated camera-aware learning (FedCAPR)." }
    ]
  },
  video: {
    pill: "Area 02 · Spatio-Temporal Tracklets",
    pillCls: "vid",
    title: "Video-Based Unsupervised Re-ID",
    desc: "Exploits multi-frame pedestrian sequences to counter motion blur, occlusion, and tracking fragmentation without cross-camera identity labels.",
    fig: "assets/figs/fig3b_uda_vs_usl.png",
    cap: "Supervision discovery across unlabeled target observations vs. source-assisted transfer.",
    routes: [
      { name: "Intra-Tracklet Frame Refinement", detail: "Noise/hard-frame re-weighting (NHAC, SRC), discrepant prototypes (DRMPCL), and sub-tracklet relation clustering (SSR-C)." },
      { name: "Auxiliary-Cue Association", detail: "Camera-network spatio-temporal topology (TASTC), wireless trajectory fusion (UMTF), and frozen VLM attribute prompts (VLUReID)." }
    ]
  },
  crossmodal: {
    pill: "Area 03 · Heterogeneous Modalities",
    pillCls: "xmod",
    title: "Cross-Modal Unsupervised Re-ID",
    desc: "Bridges severe representational asymmetry across natural-language descriptions (Text-to-Image) and thermal/near-infrared spectra (Visible-Infrared).",
    fig: "assets/figs/fig4_timeline_milestones.png",
    cap: "Figure 3 (Survey): Historical evolution from visual self-training to cross-modal graph matching and VLM-guided association (2020–2026).",
    routes: [
      { name: "Text-to-Image Retrieval", detail: "Weakly paired mutual clustering (CMMT), neighbor-based incomplete modality completion (CANC, ECCA, WIN), and LVLM caption synthesis (MUMA, GTR+)." },
      { name: "USL Visible-Infrared (Cluster & Graph)", detail: "Dual-contrastive memories (ADCA, PCLHD), progressive/bilateral graph matching & optimal transport (PGM, DOTLA, MBCCM, DLM)." },
      { name: "Semantic & Camera Priors", detail: "Learnable CLIP prompts (CCLNet, TGMRL), grayscale mutual transfer (CMAM), and camera-proxy recalibration (CEIL)." }
    ]
  },
  scenario: {
    pill: "Area 04 · Appearance & Layout Shifts",
    pillCls: "scen",
    title: "Scenario-Specific Unsupervised Re-ID",
    desc: "Targets real-world conditions where standard appearance clustering fails: long-term outfit changes, low-resolution surveillance, and dynamic multi-person groups.",
    fig: "assets/figs/fig6_challenging_scenarios.png",
    cap: "Figure 5 (Survey): Clothing changes, resolution degradation (128×64 vs. 32×16), and group membership/layout variations.",
    routes: [
      { name: "Cloth-Changing Re-ID", detail: "Curriculum clustering (CPC), human-parsing silhouettes & augmentation (SiCL, CICL), dual-CLIP disentanglement (ICSM), and parser-free part learning (JAPL)." },
      { name: "Cross-Resolution & Unified Scenarios", detail: "Dual-resolution SR fusion (DRFM), image-text semantic matching (ITSL), SR/VLM-free invariance (RLIM), and multi-scenario tokens (ITKM)." },
      { name: "Unsupervised Group Re-ID", detail: "Modified Hausdorff member matching (Yu et al.), quasi-distance adaptive clustering (Chen et al.), and aerial member harmonization." }
    ]
  },
  emerging: {
    pill: "Area 05 · Wildlife, Livestock & Maritime",
    pillCls: "emg",
    title: "Emerging Tasks: Vessel & Animal Re-ID",
    desc: "Extends label-free identity learning to maritime domain awareness and non-invasive ecological/livestock monitoring where manual cross-camera labeling is prohibitive.",
    fig: "assets/figs/fig7_animal_vessel_cues.png",
    cap: "Figure 6 (Survey): Subtle individual cues in Amur tigers (ATRW), giant pandas (iPanda-50), and multi-view vessels (CMShipReID).",
    routes: [
      { name: "Maritime & Satellite Vessel Re-ID", detail: "Multi-level & clustering-gap contrast (MCL, CCL), multi-frequency view-invariant phase modulation (VAMN), and optical satellite self-supervision." },
      { name: "Animal Appearance & Pelage Unwrapping", detail: "Noise contrast on red pandas, part-attention cattle face refinement, and 3D surface-normal pelage unwrapping on seals/leopards." },
      { name: "Spatio-Temporal Animal Tracklets", detail: "Rotation-normalized cattle tracklets (Cows2021), camera-trap temporal overlap mining, SAM-assisted dense herds, and pose-aware marine proxies." }
    ]
  },
  vlm: {
    pill: "Cross-Cutting · Foundation Priors",
    pillCls: "vlm",
    title: "VLM-Based Unsupervised Re-ID",
    desc: "Replaces closed-loop visual bootstrapping with joint visual-linguistic alignment, stabilizing pseudo-labels via generated text and structured prompts.",
    fig: "assets/figs/fig8_vlm_framework.png",
    cap: "Figure 7 (Survey): Evolution from purely visual self-training to VLM-guided multimodal clustering and supervision.",
    routes: [
      { name: "Text Augmentation & Completion", detail: "Multi-grained LVLM descriptions with uncertainty filtering (MUMA, LVLM-AAM, FIRM) and reciprocal-neighbor modality recovery." },
      { name: "Structured Prompt Learning", detail: "Viewpoint prompts for vehicles (ViewCoOp), day-night prototype prompts, partial-wise prompts, and visual-textual dual centroids." }
    ]
  }
};

const PAPERS = [
  // Foundations
  { m: "PUL", area: "Image", reg: "USL", obj: "Person", y: 2018, v: "TOMM", t: "Unsupervised Person Re-identification: Clustering and Fine-tuning", code: "https://github.com/hehefan/Unsupervised-Person-Re-identification-Clustering-and-Fine-tuning" },
  { m: "BUC", area: "Image", reg: "USL", obj: "Person", y: 2019, v: "AAAI", t: "A Bottom-up Clustering Approach to Unsupervised Person Re-identification", code: "https://github.com/vana77/Bottom-up-Clustering-Person-Re-identification" },
  { m: "MMT", area: "Image", reg: "UDA", obj: "Person/Veh.", y: 2020, v: "ICLR", t: "Mutual Mean-Teaching: Pseudo Label Refinery for Unsupervised Domain Adaptation on Person Re-ID", code: "https://github.com/yxgeee/MMT" },
  { m: "SpCL", area: "Image", reg: "UDA/USL", obj: "Person/Veh.", y: 2020, v: "NeurIPS", t: "Self-paced Contrastive Learning with Hybrid Memory for Domain Adaptive Object Re-ID", code: "https://github.com/yxgeee/SpCL" },
  { m: "Cluster Contrast", area: "Image", reg: "USL", obj: "Person/Veh.", y: 2022, v: "ACCV", t: "Cluster Contrast for Unsupervised Person Re-Identification", code: "https://github.com/alibaba/cluster-contrast-reid" },
  { m: "HCL", area: "Image", reg: "USL", obj: "Person", y: 2023, v: "TMM", t: "Hybrid Contrastive Learning for Unsupervised Person Re-Identification" },

  // Image UDA
  { m: "TJ-AIDL", area: "Image", reg: "UDA", obj: "Person", y: 2018, v: "CVPR", t: "Transferable Joint Attribute-Identity Deep Learning for Unsupervised Person Re-Identification" },
  { m: "PTGAN", area: "Image", reg: "UDA", obj: "Person", y: 2018, v: "CVPR", t: "Person Transfer GAN to Bridge Domain Gap for Person Re-Identification" },
  { m: "SPGAN", area: "Image", reg: "UDA", obj: "Person", y: 2018, v: "CVPR", t: "Image-Image Domain Adaptation with Preserved Self-Similarity and Domain-Dissimilarity" },
  { m: "HHL", area: "Image", reg: "UDA", obj: "Person", y: 2018, v: "ECCV", t: "Generalizing a Person Retrieval Model Hetero- and Homogeneously" },
  { m: "TAL-MIRN", area: "Image", reg: "UDA", obj: "Person", y: 2022, v: "TCSVT", t: "Triple Adversarial Learning and Multi-View Imaginative Reasoning for Unsupervised Domain Adaptation" },
  { m: "DREAMT", area: "Image", reg: "UDA", obj: "Person", y: 2023, v: "TMM", t: "DREAMT: Diversity Enlarged Mutual Teaching for Unsupervised Domain Adaptive Person Re-ID" },
  { m: "UCF", area: "Image", reg: "UDA", obj: "Person/Veh.", y: 2023, v: "TMM", t: "Uncertainty-Aware Clustering for Unsupervised Domain Adaptive Object Re-Identification" },
  { m: "CaCL", area: "Image", reg: "UDA", obj: "Person", y: 2023, v: "ICCV", t: "Camera-Driven Representation Learning for Unsupervised Domain Adaptive Person Re-ID", code: "https://github.com/ggjy/CaCL" },
  { m: "TDSR", area: "Image", reg: "UDA", obj: "Vehicle", y: 2023, v: "TITS", t: "Transformer-Based Domain-Specific Representation for Unsupervised Domain Adaptive Vehicle Re-ID" },
  { m: "SAM-MAE", area: "Image", reg: "UDA/USL", obj: "Person", y: 2024, v: "CVM", t: "SAM-Driven MAE Pre-Training and Background-Aware Meta-Learning for Unsupervised Re-ID" },
  { m: "DAPRH", area: "Image", reg: "UDA", obj: "Person", y: 2024, v: "KBS", t: "GAN-Based Data Augmentation and Pseudo-Label Refinement with Holistic Features" },
  { m: "MATNet", area: "Image", reg: "UDA", obj: "Vehicle", y: 2024, v: "TITS", t: "Multimodality Adaptive Transformer and Mutual Learning for Unsupervised Domain Adaptive Vehicle Re-ID" },
  { m: "F2TD-ReID", area: "Image", reg: "UDA", obj: "Person", y: 2025, v: "TIFS", t: "Unsupervised Domain Adaptation Person Re-ID: Bridged by Feature-to-Target Dictionary" },
  { m: "DMD", area: "Image", reg: "UDA", obj: "Person", y: 2025, v: "TMM", t: "Deep Mutual Distillation for Unsupervised Domain Adaptation Person Re-Identification" },
  { m: "IDENet", area: "Image", reg: "UDA", obj: "Vehicle", y: 2025, v: "TIP", t: "IDENet: An Inter-Domain Equilibrium Network for Unsupervised Cross-Domain Vehicle Re-ID" },
  { m: "Fed-UDA", area: "Image", reg: "UDA", obj: "Vehicle", y: 2025, v: "TITS", t: "Unsupervised Domain Adaptive Vehicle Re-Identification: A Federated Learning Framework" },

  // Image USL
  { m: "HCT", area: "Image", reg: "USL", obj: "Person", y: 2020, v: "CVPR", t: "Hierarchical Clustering with Hard-batch Triplet Loss for Person Re-Identification" },
  { m: "SSL", area: "Image", reg: "USL", obj: "Person", y: 2020, v: "CVPR", t: "Unsupervised Person Re-identification via Softened Similarity Learning", code: "https://github.com/vana77/Softened-Similarity-Learning" },
  { m: "CAP", area: "Image", reg: "USL", obj: "Person/Veh.", y: 2021, v: "AAAI", t: "Camera-aware Proxies for Unsupervised Person Re-Identification", code: "https://github.com/Terminator8758/CAP-master" },
  { m: "ICE", area: "Image", reg: "USL", obj: "Person/Veh.", y: 2021, v: "ICCV", t: "ICE: Inter-instance Contrastive Encoding for Unsupervised Person Re-Identification", code: "https://github.com/chenhao2345/ICE" },
  { m: "RLCC", area: "Image", reg: "USL", obj: "Person/Veh.", y: 2021, v: "CVPR", t: "Refining Pseudo Labels with Clustering Consensus over Generations for Unsupervised Object Re-ID" },
  { m: "ISE", area: "Image", reg: "USL", obj: "Person", y: 2022, v: "CVPR", t: "Implicit Sample Extension for Unsupervised Person Re-Identification", code: "https://github.com/zhangxinyu-xyz/ISE-ReID" },
  { m: "PPLR", area: "Image", reg: "USL", obj: "Person/Veh.", y: 2022, v: "CVPR", t: "Part-based Pseudo Label Refinement for Unsupervised Person Re-Identification", code: "https://github.com/yoonkicho/PPLR" },
  { m: "TMGF", area: "Image", reg: "USL", obj: "Person", y: 2023, v: "WACV", t: "Transformer Based Multi-Grained Features for Unsupervised Person Re-Identification" },
  { m: "Real-Time Memory", area: "Image", reg: "USL", obj: "Person", y: 2023, v: "TIP", t: "A Real-Time Memory Updating Strategy for Unsupervised Person Re-Identification" },
  { m: "DSG", area: "Image", reg: "USL", obj: "Person", y: 2024, v: "TIP", t: "Disentangled Sample Guidance Learning for Unsupervised Person Re-Identification" },
  { m: "Confidence-Guided", area: "Image", reg: "USL", obj: "Person", y: 2024, v: "TIFS", t: "Confidence-Guided Centroids for Unsupervised Person Re-Identification" },
  { m: "CCIO", area: "Image", reg: "USL", obj: "Person", y: 2024, v: "PR", t: "Camera-Aware Cluster-Instance Joint Online Learning for Unsupervised Person Re-ID" },
  { m: "HCACE", area: "Image", reg: "USL", obj: "Person", y: 2024, v: "TMM", t: "Hierarchical Camera-Aware Contrast Extension for Unsupervised Person Re-Identification" },
  { m: "TCRL", area: "Image", reg: "USL", obj: "Vehicle", y: 2025, v: "TMM", t: "Triplet Contrastive Representation Learning for Unsupervised Vehicle Re-Identification" },
  { m: "CGMAL", area: "Image", reg: "USL", obj: "Person", y: 2025, v: "PR", t: "Camera-Aware Graph Multi-Domain Adaptive Learning for Unsupervised Person Re-ID" },
  { m: "FedCAPR", area: "Image", reg: "USL", obj: "Person", y: 2025, v: "CVPR", t: "FedCAPR: Federated Camera-Aware Unsupervised Person Re-Identification" },
  { m: "ViewCoOp", area: "VLM", reg: "USL", obj: "Vehicle", y: 2025, v: "AAAI", t: "CLIP-Driven View-Aware Prompt Learning for Unsupervised Vehicle Re-Identification" },
  { m: "ACSA", area: "Image", reg: "USL", obj: "Person", y: 2026, v: "TIP", t: "Mask-Guided Asymmetric Contrastive and Semantic Alignment for Unsupervised Re-ID" },
  { m: "AF2MA", area: "Image", reg: "USL", obj: "Person", y: 2026, v: "TIFS", t: "Beyond Global-Cluster Supervision: Adaptive Feature Fusion and Memory Augmentation" },
  { m: "Partial-wise Prompts", area: "VLM", reg: "USL", obj: "Person", y: 2026, v: "PR", t: "Partial-Wise Prompt Learning and Cross-Modal Centroid Refinement for Unsupervised Re-ID" },
  { m: "Day-Night Prompts", area: "VLM", reg: "UDA/USL", obj: "Vehicle", y: 2026, v: "TITS", t: "Instance-Conditioned Prompts and Prototype Matching for Day-Night Vehicle Re-ID" },

  // Video
  { m: "RACE", area: "Video", reg: "USL", obj: "Person", y: 2018, v: "ECCV", t: "Robust Anchor Embedding for Unsupervised Video Person Re-Identification in the Wild" },
  { m: "DBC", area: "Video", reg: "USL", obj: "Person", y: 2019, v: "BMVC", t: "Towards Better Validity: Dispersion Based Clustering for Unsupervised Person Re-ID" },
  { m: "NHAC", area: "Video", reg: "USL", obj: "Person", y: 2021, v: "ICME", t: "Unsupervised Video Person Re-Identification via Noise and Hard Frame Aware Clustering" },
  { m: "SRC", area: "Video", reg: "USL", obj: "Person", y: 2022, v: "TMM", t: "Sampling and Re-Weighting: Towards Diverse Frame Aware Unsupervised Video Person Re-ID" },
  { m: "SCC", area: "Video", reg: "USL", obj: "Person", y: 2022, v: "SPL", t: "Successive Consensus Clustering for Unsupervised Video-Based Person Re-Identification" },
  { m: "UMTF", area: "Video", reg: "Weak/Aux", obj: "Person", y: 2023, v: "TPAMI", t: "Unsupervised Person Re-Identification with Wireless Positioning under Weak Supervision" },
  { m: "TASTC", area: "Video", reg: "Aux", obj: "Person", y: 2023, v: "FGCS", t: "Progressive Unsupervised Video Person Re-ID with Accumulative Spatio-Temporal Cues" },
  { m: "VLUReID", area: "VLM", reg: "USL", obj: "Person", y: 2024, v: "ICME", t: "VLUReID: Exploiting Vision-Language Knowledge for Unsupervised Video Person Re-ID" },
  { m: "DRMPCL", area: "Video", reg: "USL", obj: "Person", y: 2025, v: "Neurocomp.", t: "Dual Representation Modeling and Progressive Contrastive Learning for Video Re-ID" },
  { m: "SSR-C", area: "Video", reg: "USL", obj: "Person", y: 2026, v: "TIFS", t: "Unleashing the Potential of Tracklets for Unsupervised Video Person Re-Identification" },

  // Cross-modal
  { m: "CMMT", area: "Cross-Modal", reg: "Paired", obj: "Person", y: 2021, v: "ICCV", t: "Weakly Supervised Text-based Person Re-Identification" },
  { m: "H2H", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2021, v: "TIP", t: "Homogeneous-to-Heterogeneous: Unsupervised Learning for RGB-Infrared Person Re-ID", code: "https://github.com/wenhangliang/H2H" },
  { m: "ADCA", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2022, v: "ACM MM", t: "Augmented Dual-Contrastive Aggregation Learning for Unsupervised Visible-Infrared Re-ID", code: "https://github.com/yangbincv/ADCA" },
  { m: "PGM", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2023, v: "CVPR", t: "Unsupervised Visible-Infrared Person Re-ID via Progressive Graph Matching", code: "https://github.com/zesenwu/PGM" },
  { m: "GUR", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2023, v: "ICCV", t: "Towards Grand Unified Representation Learning for Unsupervised Visible-Infrared Re-ID", code: "https://github.com/yangbincv/GUR" },
  { m: "CCLNet", area: "VLM", reg: "USL", obj: "Person", y: 2023, v: "ACM MM", t: "Unveiling the Power of CLIP in Unsupervised Visible-Infrared Person Re-Identification", code: "https://github.com/ZJC00/CCLNet" },
  { m: "DOTLA", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2023, v: "ACM MM", t: "Unsupervised Visible-Infrared Person Re-ID by Collaborative Learning with Optimal Transport" },
  { m: "MBCCM", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2023, v: "ACM MM", t: "Efficient Bilateral Cross-Modality Cluster Matching for Unsupervised VI-ReID" },
  { m: "SDCL", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2024, v: "CVPR", t: "Shallow-Deep Collaborative Learning for Unsupervised Visible-Infrared Person Re-ID" },
  { m: "PCLHD", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2024, v: "NeurIPS", t: "Learning Commonality, Divergence and Variety for Unsupervised Visible-Infrared Re-ID" },
  { m: "MMM", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2024, v: "ECCV", t: "Multi-Memory Matching for Unsupervised Visible-Infrared Person Re-Identification", code: "https://github.com/shijiangming1/MMM" },
  { m: "RPNR", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2024, v: "ACM MM", t: "Robust Pseudo-Label Learning with Neighbor Relation for Unsupervised VI-ReID" },
  { m: "CANC", area: "VLM", reg: "Incomplete", obj: "Person", y: 2024, v: "Inf. Fusion", t: "Cross-Modal Semantic Aligning and Neighbor-Aware Completing for Text-Image Re-ID" },
  { m: "ECCA", area: "VLM", reg: "Incomplete", obj: "Person", y: 2024, v: "IJCAI", t: "Enhancing Cross-Modal Completion and Alignment for Unsupervised Incomplete Text-Image Re-ID" },
  { m: "MUMA", area: "VLM", reg: "USL", obj: "Person", y: 2025, v: "AAAI", t: "Exploring the Potential of Large Vision-Language Models for Unsupervised Text-Based Re-ID" },
  { m: "LVLM-AAM", area: "VLM", reg: "USL", obj: "Person", y: 2025, v: "NeurIPS", t: "LVLM-Driven Attribute-Aware Modeling for Visible-Infrared Person Re-Identification" },
  { m: "DLM", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2025, v: "TPAMI", t: "Dual-Level Matching With Outlier Filtering for Unsupervised Visible-Infrared Re-ID" },
  { m: "RULN", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2025, v: "AAAI", t: "Relieving Universal Label Noise for Unsupervised Visible-Infrared Person Re-ID" },
  { m: "TokenMatcher", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2025, v: "AAAI", t: "TokenMatcher: Diverse Tokens Matching for Unsupervised Visible-Infrared Re-ID" },
  { m: "CEIL", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2025, v: "TCSVT", t: "Camera-Proxy Enhanced Identity-Recalibration Learning for Unsupervised VI-ReID" },
  { m: "TGMRL", area: "VLM", reg: "USL", obj: "Person", y: 2025, v: "IoTJ", t: "Text-Guided Multi-Round Learning for Unsupervised Visible-Infrared Person Re-ID" },
  { m: "GTR+", area: "VLM", reg: "USL", obj: "Person", y: 2026, v: "TPAMI", t: "Generative Retrieval for Unsupervised Text-Based Person Search" },
  { m: "ACH", area: "Cross-Modal", reg: "USL", obj: "Person", y: 2026, v: "IPM", t: "Adaptive Confidence-Driven Learning and Cross-Modal Hard Sample Mining for VI-ReID" },

  // Scenario-specific
  { m: "CPC", area: "Scenario", reg: "USL", obj: "Person", y: 2023, v: "ICCCS", t: "Unsupervised Long-Term Person Re-Identification with Clothes Change" },
  { m: "CICL", area: "Scenario", reg: "USL+Parse", obj: "Person", y: 2024, v: "Neural Netw.", t: "Clothing-Invariant Contrastive Learning for Unsupervised Person Re-Identification" },
  { m: "DRFM", area: "Scenario", reg: "USL+SR", obj: "Person", y: 2024, v: "ACM MM", t: "Dual-Resolution Fusion Modeling for Unsupervised Cross-Resolution Person Re-ID" },
  { m: "Chen et al. (Group)", area: "Scenario", reg: "USL", obj: "Group", y: 2024, v: "AAAI", t: "Unsupervised Group Re-Identification via Adaptive Clustering-Driven Progressive Learning" },
  { m: "ICSM", area: "VLM", reg: "USL+Parse", obj: "Person", y: 2025, v: "CVPR", t: "Identity-Clothing Similarity Modeling for Unsupervised Clothing Change Person Re-ID" },
  { m: "JAPL", area: "Scenario", reg: "USL", obj: "Person", y: 2025, v: "TIFS", t: "Joint Augmentation and Part Learning for Unsupervised Clothing Change Person Re-ID" },
  { m: "ITSL", area: "VLM", reg: "USL+SR", obj: "Person", y: 2025, v: "ESWA", t: "Image-Text Semantic Learning for Unsupervised Cross-Resolution Person Re-ID" },
  { m: "RLIM", area: "Scenario", reg: "USL", obj: "Person", y: 2025, v: "TIP", t: "Robust Labeling and Invariance Modeling for Unsupervised Cross-Resolution Re-ID" },
  { m: "Aerial Group", area: "Scenario", reg: "USL", obj: "Group", y: 2025, v: "PR", t: "Unsupervised Group Re-ID from Aerial Perspective via Strategic Member Harmonization" },
  { m: "ITKM", area: "VLM", reg: "Multi-Scen.", obj: "Person", y: 2026, v: "AAAI", t: "Image-Text Knowledge Modeling for Unsupervised Multi-Scenario Person Re-Identification" },

  // Emerging (Vessel & Animal)
  { m: "Cows2021 SSL", area: "Emerging", reg: "Tracklet", obj: "Animal", y: 2021, v: "arXiv", t: "Towards Self-Supervision for Video Identification of Individual Holstein-Friesian Cattle" },
  { m: "Honeybee Track", area: "Emerging", reg: "Tracklet", obj: "Animal", y: 2022, v: "VISIGRAPP", t: "Honeybee Re-Identification in Video: New Datasets and Impact of Self-Supervision" },
  { m: "MCL (Vessel)", area: "Emerging", reg: "USL", obj: "Vessel", y: 2023, v: "TITS", t: "Unsupervised Maritime Vessel Re-Identification with Multi-Level Contrastive Learning" },
  { m: "Cumulative UDA", area: "Emerging", reg: "UDA", obj: "Animal", y: 2023, v: "AIA", t: "Cumulative Unsupervised Multi-Domain Adaptation for Holstein Cattle Re-Identification" },
  { m: "IMCL", area: "Emerging", reg: "Cross-Dom.", obj: "Vessel", y: 2024, v: "ICIVC", t: "Unsupervised Military-Civilian Cross-Domain Vessel Re-ID using Momentum Contrast" },
  { m: "RedPanda NCL", area: "Emerging", reg: "USL", obj: "Animal", y: 2024, v: "IJCNN", t: "Feature-Aware Noise Contrastive Learning for Unsupervised Red Panda Re-Identification" },
  { m: "CCL (Vessel)", area: "Emerging", reg: "USL", obj: "Vessel", y: 2025, v: "IJCNN", t: "Bridging Clustering and Training Gap in Unsupervised Vessel Re-Identification" },
  { m: "Pelage Unwrap", area: "Emerging", reg: "Geom. Prior", obj: "Animal", y: 2025, v: "Preprint", t: "Unsupervised Pelage Pattern Unwrapping for Animal Re-Identification (Seals & Leopards)" },
  { m: "Camera-Trap SSL", area: "Emerging", reg: "Temporal", obj: "Animal", y: 2025, v: "Inf. Fusion", t: "Wildlife Target Re-Identification Using Self-Supervised Learning in Non-Urban Settings" },
  { m: "Multi-Cam Cattle", area: "Emerging", reg: "Tracklet", obj: "Animal", y: 2025, v: "COMPAG", t: "Holstein-Friesian Re-Identification Using Multiple Cameras and Self-Supervised Tracklets" },
  { m: "VAMN", area: "Emerging", reg: "USL", obj: "Vessel", y: 2026, v: "PRCV", t: "VAMN: View-Invariant Adaptive Multi-Granularity Network for Unsupervised Vessel Re-ID" },
  { m: "DGSC", area: "Emerging", reg: "UDA", obj: "Vessel", y: 2026, v: "SIVP", t: "Cross-Domain Vessel Re-ID via Density-Guided Sample Clustering and Progressive Training" },
  { m: "Satellite Ship SSL", area: "Emerging", reg: "Self-Sup.", obj: "Vessel", y: 2026, v: "JMSE", t: "Self-Supervised Ship Identification in Optical Satellite Imagery" },
  { m: "Pose-Aware Shark", area: "Emerging", reg: "Weak/Track", obj: "Animal", y: 2026, v: "Preprint", t: "Pose-Aware Proxies for Unsupervised Marine Wildlife Re-Identification" }
];

const DATASETS = [
  // Person & Vehicle (35)
  { name: "CUHK03", y: 2014, obj: "Person", group: "Image", samples: "13,164", ids: "1,360", unit: "RGB images", note: "Original 6-camera release" },
  { name: "Market-1501", y: 2015, obj: "Person", group: "Image", samples: "32,668", ids: "1,501", unit: "RGB images", note: "6 cameras; DPM-detected boxes" },
  { name: "DukeMTMC-ReID†", y: 2017, obj: "Person", group: "Image", samples: "36,441", ids: "1,812", unit: "RGB images", note: "Historical; includes distractor IDs" },
  { name: "MSMT17", y: 2018, obj: "Person", group: "Image", samples: "126,441", ids: "4,101", unit: "RGB images", note: "15 indoor & outdoor cameras" },
  { name: "VehicleID", y: 2016, obj: "Vehicle", group: "Image", samples: "221,763", ids: "26,267", unit: "RGB images", note: "Fine-grained similar vehicle models" },
  { name: "VeRi-776", y: 2016, obj: "Vehicle", group: "Image", samples: "49,357", ids: "776", unit: "RGB images", note: "20-camera urban traffic" },
  { name: "VERI-Wild", y: 2019, obj: "Vehicle", group: "Image", samples: "416,314", ids: "40,671", unit: "RGB images", note: "Large-scale unconstrained wild" },
  { name: "Truck-ReID", y: 2023, obj: "Vehicle", group: "Image", samples: "32,353", ids: "13,137", unit: "RGB images", note: "Heavy-duty truck benchmark" },
  { name: "PRID2011", y: 2011, obj: "Person", group: "Video", samples: "400", ids: "200", unit: "RGB tracklets", note: "Shared-ID 2-camera subset" },
  { name: "iLIDS-VID", y: 2014, obj: "Person", group: "Video", samples: "600", ids: "300", unit: "RGB tracklets", note: "2 disjoint airport arrival views" },
  { name: "MARS", y: 2016, obj: "Person", group: "Video", samples: "20,715", ids: "1,261", unit: "RGB tracklets", note: "Includes distractor tracklets" },
  { name: "LPW", y: 2018, obj: "Person", group: "Video", samples: "7,694", ids: "2,731", unit: "RGB tracklets", note: "Multi-scene sequences" },
  { name: "DukeV†", y: 2018, obj: "Person", group: "Video", samples: "4,832", ids: "1,812", unit: "RGB tracklets", note: "Historical; includes 408 distractors" },
  { name: "CUHK-PEDES", y: 2017, obj: "Person", group: "Cross-Modal", samples: "40,206 / 80,412", ids: "13,003", unit: "Img. / captions", note: "2 natural-language sentences/img." },
  { name: "ICFG-PEDES", y: 2021, obj: "Person", group: "Cross-Modal", samples: "54,522 / 54,522", ids: "4,102", unit: "Img. / captions", note: "Fine-grained identity descriptions" },
  { name: "RSTPReid", y: 2021, obj: "Person", group: "Cross-Modal", samples: "20,505 / 41,010", ids: "4,101", unit: "Img. / captions", note: "2 captions/img.; multi-camera" },
  { name: "RegDB", y: 2017, obj: "Person", group: "Cross-Modal", samples: "4,120 / 4,120", ids: "412", unit: "RGB / thermal", note: "Aligned dual-sensor capture" },
  { name: "SYSU-MM01", y: 2017, obj: "Person", group: "Cross-Modal", samples: "30,071 / 15,792", ids: "491", unit: "RGB / infrared", note: "4 RGB & 2 IR cameras; full set" },
  { name: "LLCM", y: 2023, obj: "Person", group: "Cross-Modal", samples: "46,767", ids: "1,064", unit: "RGB + infrared", note: "Low-light; 9 RGB/IR cameras" },
  { name: "Partial-REID", y: 2015, obj: "Person", group: "Scenario", samples: "600", ids: "60", unit: "RGB images", note: "Partial-to-full matching" },
  { name: "Occluded-REID", y: 2018, obj: "Person", group: "Scenario", samples: "2,000", ids: "200", unit: "RGB images", note: "Occluded-to-full matching" },
  { name: "PRCC", y: 2019, obj: "Person", group: "Scenario", samples: "33,698", ids: "221", unit: "RGB images", note: "Moderate cloth-changing + sketch" },
  { name: "Celeb-reID", y: 2019, obj: "Person", group: "Scenario", samples: "34,186", ids: "1,052", unit: "RGB images", note: "Long-term cloth-changing" },
  { name: "Celeb-reID-light", y: 2019, obj: "Person", group: "Scenario", samples: "10,842", ids: "590", unit: "RGB images", note: "Compact cloth-changing subset" },
  { name: "VC-Clothes", y: 2020, obj: "Person", group: "Scenario", samples: "19,060", ids: "256", unit: "RGB images", note: "Synthetic cloth-changing benchmark" },
  { name: "LTCC", y: 2020, obj: "Person", group: "Scenario", samples: "17,119", ids: "152", unit: "RGB images", note: "Long-term cloth-changing" },
  { name: "CAVIAR", y: 2011, obj: "Person", group: "Scenario", samples: "1,220", ids: "72", unit: "RGB images", note: "Cross-resolution; 2 cameras" },
  { name: "MLR-CUHK03", y: "–", obj: "Person", group: "Scenario", samples: "Varies", ids: "–", unit: "RGB images", note: "CUHK03-derived; split-dependent" },
  { name: "D-Market-1501", y: 2024, obj: "Person", group: "Scenario", samples: "32,668", ids: "1,501", unit: "RGB images", note: "Market-derived cross-resolution" },
  { name: "RoadGroup", y: 2019, obj: "Person", group: "Scenario", samples: "324", ids: "162", unit: "RGB group imgs", note: "Group layout & member shifts" },
  { name: "SYSUGroup", y: 2020, obj: "Person", group: "Scenario", samples: "7,071", ids: "208", unit: "RGB group imgs", note: "Group-level identity matching" },
  { name: "LUPerson", y: 2021, obj: "Person", group: "Pretrain/Syn", samples: "~4,000,000", ids: "–", unit: "RGB images", note: "Unlabeled real pretraining corpus" },
  { name: "PersonX", y: 2019, obj: "Person", group: "Pretrain/Syn", samples: "273,456", ids: "1,266", unit: "Synthetic RGB", note: "6 backgrounds, 36 viewpoints" },
  { name: "VehicleX", y: 2020, obj: "Vehicle", group: "Pretrain/Syn", samples: "Variable", ids: "1,362", unit: "Synthetic RGB", note: "Controllable 3D rendering engine" },
  { name: "UnrealPerson", y: 2021, obj: "Person", group: "Pretrain/Syn", samples: "~1,200,000", ids: "4,800", unit: "Synthetic RGB", note: "4 virtual scenes; released corpus" },
  // Vessel & Animal (13)
  { name: "Boat Re-ID", y: 2019, obj: "Vessel", group: "Vessel", samples: "5,523", ids: "107", unit: "RGB", note: "Coastal surveillance camera" },
  { name: "VesselReID", y: 2023, obj: "Vessel", group: "Vessel", samples: "30,587", ids: "1,248", unit: "RGB", note: "Ship spotting website" },
  { name: "Warships-ReID", y: 2023, obj: "Vessel", group: "Vessel", samples: "4,780", ids: "163", unit: "RGB", note: "Naval imaging website" },
  { name: "CMShipReID", y: 2025, obj: "Vessel", group: "Vessel", samples: "8,337", ids: "138", unit: "VIS / NIR / TIR", note: "Tri-modal UAV capture" },
  { name: "HolsteinCattleRecog", y: 2018, obj: "Animal", group: "Animal", samples: "1,237", ids: "136", unit: "RGB + Thermal", note: "Holstein cattle; milking parlor" },
  { name: "ATRW", y: 2019, obj: "Animal", group: "Animal", samples: "3,649", ids: "92", unit: "RGB (video)", note: "Amur tiger; camera traps & zoos" },
  { name: "ELPephants", y: 2019, obj: "Animal", group: "Animal", samples: "2,078", ids: "276", unit: "RGB", note: "Wild elephants; sanctuaries" },
  { name: "YakReID-103", y: 2021, obj: "Animal", group: "Animal", samples: "2,247", ids: "103", unit: "RGB", note: "Yak; outdoor farm cameras" },
  { name: "Cows2021", y: 2021, obj: "Animal", group: "Animal", samples: "13,784", ids: "182", unit: "RGB (video)", note: "Cattle; overhead pinhole cameras" },
  { name: "RedPanda", y: 2025, obj: "Animal", group: "Animal", samples: "3,487", ids: "43", unit: "RGB", note: "Red panda; enclosure cameras" },
  { name: "CattleFace2025", y: 2025, obj: "Animal", group: "Animal", samples: "11,880", ids: "574", unit: "RGB", note: "Holstein & Simmental ranch faces" },
  { name: "ThresherShark", y: 2025, obj: "Animal", group: "Animal", samples: "–", ids: "–", unit: "RGB (video)", note: "Diver-held action cameras" },
  { name: "HolsteinFriesianCrowd", y: 2026, obj: "Animal", group: "Animal", samples: "524,469", ids: "–", unit: "RGB", note: "Dense herd CCTV at farm entrance" }
];

/* ---------- Scroll Progress ---------- */
window.addEventListener("scroll", () => {
  const doc = document.documentElement;
  const pct = (doc.scrollTop / Math.max(1, doc.scrollHeight - doc.clientHeight)) * 100;
  const bar = document.getElementById("progress");
  if (bar) bar.style.width = pct.toFixed(1) + "%";
});

/* ---------- Typewriter Insight Card ---------- */
let heroIdx = 0;
let charIdx = 0;
let timerId = null;

function runHeroRotator() {
  const pill = document.getElementById("notePill");
  const txt = document.getElementById("noteText");
  const meta = document.getElementById("noteMeta");
  if (!pill || !txt || !meta) return;

  function showSlide(i) {
    clearTimeout(timerId);
    const item = HERO_INSIGHTS[i];
    pill.textContent = item.tag;
    pill.className = "pill " + item.cls;
    meta.textContent = item.meta;
    txt.textContent = "";
    charIdx = 0;

    function typeStep() {
      if (charIdx <= item.text.length) {
        txt.textContent = item.text.slice(0, charIdx);
        charIdx += 2;
        timerId = setTimeout(typeStep, 18);
      } else {
        timerId = setTimeout(() => {
          heroIdx = (heroIdx + 1) % HERO_INSIGHTS.length;
          showSlide(heroIdx);
        }, 4200);
      }
    }
    typeStep();
  }
  showSlide(0);
}

/* ---------- Taxonomy Switcher ---------- */
function renderTaxonomy(key) {
  const data = TAXONOMY_PANELS[key];
  if (!data) return;
  document.querySelectorAll(".tax-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tax === key);
  });
  const container = document.getElementById("taxPanel");
  if (!container) return;
  container.innerHTML = `
    <div>
      <span class="pill ${data.pillCls}">${data.pill}</span>
      <h3>${data.title}</h3>
      <p style="margin:0;color:var(--ink-2);font-size:16.5px">${data.desc}</p>
      <div class="tax-routes">
        ${data.routes.map(r => `<div class="route-box"><b>${r.name}</b><span>${r.detail}</span></div>`).join("")}
      </div>
    </div>
    <div>
      <img src="${data.fig}" alt="${data.title}" style="border-radius:8px;border:1px solid var(--rule);cursor:zoom-in" onclick="openLightbox(this.src)"/>
      <div class="fig-cap" style="margin-top:10px">${data.cap}</div>
    </div>
  `;
}

/* ---------- Paper Explorer ---------- */
let activeArea = "All";
let paperQuery = "";

function renderPapers() {
  const grid = document.getElementById("paperGrid");
  const counter = document.getElementById("paperCount");
  if (!grid) return;

  const q = paperQuery.trim().toLowerCase();
  const filtered = PAPERS.filter(p => {
    const matchArea = activeArea === "All" || p.area === activeArea;
    const matchQ = !q ||
      p.m.toLowerCase().includes(q) ||
      p.t.toLowerCase().includes(q) ||
      p.v.toLowerCase().includes(q) ||
      p.obj.toLowerCase().includes(q) ||
      p.reg.toLowerCase().includes(q) ||
      String(p.y).includes(q);
    return matchArea && matchQ;
  });

  if (counter) counter.textContent = `${filtered.length} / ${PAPERS.length} representative works`;

  const areaCls = { "Image": "img", "Video": "vid", "Cross-Modal": "xmod", "Scenario": "scen", "Emerging": "emg", "VLM": "vlm" };
  grid.innerHTML = filtered.map(p => `
    <article class="paper-card">
      <div>
        <div class="pc-head">
          <span class="pc-method">${p.m}</span>
          <span class="pc-venue">${p.v} ${p.y}</span>
        </div>
        <p class="pc-title" style="margin-top:8px">${p.t}</p>
      </div>
      <div class="pc-foot">
        <span><span class="pill ${areaCls[p.area] || 'img'}">${p.area}</span> · ${p.obj} · <b>${p.reg}</b></span>
        ${p.code ? `<a class="pc-code" href="${p.code}" target="_blank" rel="noopener">Code ↗</a>` : `<span>—</span>`}
      </div>
    </article>
  `).join("");
}

/* ---------- Dataset Atlas ---------- */
let activeObj = "All";
let dsQuery = "";

function renderDatasets() {
  const tbody = document.getElementById("datasetBody");
  const counter = document.getElementById("datasetCount");
  if (!tbody) return;

  const q = dsQuery.trim().toLowerCase();
  const filtered = DATASETS.filter(d => {
    const matchObj = activeObj === "All" || d.obj === activeObj || d.group === activeObj;
    const matchQ = !q ||
      d.name.toLowerCase().includes(q) ||
      d.note.toLowerCase().includes(q) ||
      d.unit.toLowerCase().includes(q) ||
      d.group.toLowerCase().includes(q);
    return matchObj && matchQ;
  });

  if (counter) counter.textContent = `${filtered.length} / ${DATASETS.length} benchmarks`;

  tbody.innerHTML = filtered.map(d => `
    <tr>
      <td><b>${d.name}</b></td>
      <td class="center">${d.y}</td>
      <td>${d.obj}</td>
      <td>${d.group}</td>
      <td class="num-col">${d.samples}</td>
      <td class="num-col">${d.ids}</td>
      <td>${d.unit}</td>
      <td>${d.note}</td>
    </tr>
  `).join("");
}

/* ---------- Lightbox & Copy BibTeX ---------- */
function openLightbox(src) {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  if (box && img) {
    img.src = src;
    box.classList.add("open");
  }
}

function copyBibtex() {
  const pre = document.getElementById("bibCode");
  const btn = document.getElementById("copyBibBtn");
  if (!pre || !btn) return;
  navigator.clipboard.writeText(pre.innerText.trim()).then(() => {
    const orig = btn.textContent;
    btn.textContent = "Copied ✓";
    setTimeout(() => { btn.textContent = orig; }, 1800);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  runHeroRotator();
  renderTaxonomy("image");
  renderPapers();
  renderDatasets();

  document.querySelectorAll(".tax-tab").forEach(btn => {
    btn.addEventListener("click", () => renderTaxonomy(btn.dataset.tax));
  });

  document.querySelectorAll("[data-area]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeArea = btn.dataset.area;
      document.querySelectorAll("[data-area]").forEach(b => b.classList.toggle("active", b === btn));
      renderPapers();
    });
  });

  const pInput = document.getElementById("paperSearch");
  if (pInput) pInput.addEventListener("input", e => { paperQuery = e.target.value; renderPapers(); });

  document.querySelectorAll("[data-dsobj]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeObj = btn.dataset.dsobj;
      document.querySelectorAll("[data-dsobj]").forEach(b => b.classList.toggle("active", b === btn));
      renderDatasets();
    });
  });

  const dInput = document.getElementById("datasetSearch");
  if (dInput) dInput.addEventListener("input", e => { dsQuery = e.target.value; renderDatasets(); });

  document.querySelectorAll(".fig-frame img").forEach(img => {
    img.addEventListener("click", () => openLightbox(img.src));
  });
});
