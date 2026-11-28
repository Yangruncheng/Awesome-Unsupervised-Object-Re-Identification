<a id="top"></a>

<div align="center">
  <img src="assets/header.svg" width="100%" alt="Unsupervised Object Re-Identification Survey Banner"/>

  <p>
    <a href="https://jackchen69.github.io/Awesome-Unsupervised-Object-Re-Identification/"><img src="https://img.shields.io/badge/Project_Page-GitHub.io-1F1A15?style=flat-square&logo=githubpages&logoColor=F6D77A" alt="Project Page"/></a>
    <a href="#citation"><img src="https://img.shields.io/badge/Manuscript-Survey_2026-8B2635?style=flat-square" alt="Paper"/></a>
    <a href="fig/demo.mp4"><img src="https://img.shields.io/badge/Overview_Video-55s_MP4-3B9883?style=flat-square" alt="Video"/></a>
    <a href="https://github.com/jackchen69/Awesome-Unsupervised-Object-Re-Identification/stargazers"><img src="https://img.shields.io/github/stars/jackchen69/Awesome-Unsupervised-Object-Re-Identification?style=flat-square&color=D98E2B" alt="GitHub Stars"/></a>
    <a href="https://github.com/jackchen69/Awesome-Unsupervised-Object-Re-Identification/network/members"><img src="https://img.shields.io/github/forks/jackchen69/Awesome-Unsupervised-Object-Re-Identification?style=flat-square&color=5A6577" alt="GitHub Forks"/></a>
    <a href="https://github.com/jackchen69/Awesome-Unsupervised-Object-Re-Identification/commits/main"><img src="https://img.shields.io/github/last-commit/jackchen69/Awesome-Unsupervised-Object-Re-Identification?style=flat-square&color=4B5563" alt="Last Commit"/></a>
  </p>

  <p>
    <a href="#overview">Overview</a> ·
    <a href="#survey-comparison">Survey Comparison</a> ·
    <a href="#taxonomy--milestones">Taxonomy</a> ·
    <a href="#curated-literature">Literature</a> ·
    <a href="#vlm-guided-unsupervised-re-id">VLM & Dual-Centroid</a> ·
    <a href="#benchmarks--datasets">Datasets (48)</a> ·
    <a href="#open-challenges">Open Problems</a> ·
    <a href="#citation">Citation</a>
  </p>
</div>

---

> **Abstract.** Unsupervised object re-identification (Re-ID) reduces annotation costs across camera networks but relies on uncertain identity associations that self-training can inadvertently reinforce. Understanding how learning algorithms construct, verify, and stabilize surrogate supervision requires comparing mechanisms across tasks and object categories. This repository accompanies our survey **"Unsupervised Object Re-Identification: Recent Advances, Challenges, and Future Directions"**, providing a mechanism-oriented synthesis across **persons, vehicles, animals, and vessels**, alongside a dedicated analysis of **vision-language model (VLM)** paradigms, **48 public benchmarks**, and an **[interactive project page](https://jackchen69.github.io/Awesome-Unsupervised-Object-Re-Identification/)**.

## Updates

- **[2026-11]** Launched the [interactive project website](https://jackchen69.github.io/Awesome-Unsupervised-Object-Re-Identification/) featuring searchable paper explorer, benchmark atlas, and visual-textual dual-centroid analysis.
- **[2026-11]** Updated survey comparisons (12 representative Re-ID reviews) and expanded benchmark tables to **48 datasets** across person, vehicle, animal, and vessel domains.
- **[2026-11]** Released the curated paper index and 55-second overview animation ([`fig/demo.mp4`](fig/demo.mp4)).

---

## Overview

**Object Re-Identification (Re-ID)** associates instances of the same underlying identity across non-overlapping camera views. While supervised Re-ID requires costly cross-camera manual labeling, **unsupervised Re-ID** learns discriminative representations directly from unlabeled target observations—either via **Unsupervised Domain Adaptation (UDA)** with an auxiliary labeled source dataset, or **purely Unsupervised Learning (USL)** without any source Re-ID labels.

<p align="center">
  <img src="assets/paper_figs/fig1_reid_process.png" width="92%" alt="Figure 1: Generic object Re-ID process from our survey"/>
  <br/>
  <sub><b>Figure 1 (from the survey).</b> The generic object Re-ID pipeline across persons, vehicles, animals, and vessels: heterogeneous visual or textual queries are encoded to retrieve matching identities from a cross-camera gallery.</sub>
</p>

<table>
  <tr>
    <td width="50%" align="center" valign="bottom">
      <img src="assets/paper_figs/fig3a_sup_vs_unsup.png" width="96%" alt="Supervised vs Unsupervised Re-ID"/>
      <br/><sub><b>(a) Supervised vs. Unsupervised Learning.</b> Iterative clustering, pseudo-labeling, and representation optimization replace manual identity labels.</sub>
    </td>
    <td width="50%" align="center" valign="bottom">
      <img src="assets/paper_figs/fig3b_uda_vs_usl.png" width="96%" alt="UDA vs USL settings"/>
      <br/><sub><b>(b) UDA vs. USL Assumptions.</b> UDA transfers knowledge from labeled source identities, whereas USL discovers identity structure solely from unlabeled target data.</sub>
    </td>
  </tr>
</table>

<details>
<summary><b>Watch 55-second animated overview</b> (click to expand)</summary>
<br/>
<div align="center">
  <a href="fig/demo.mp4"><img src="fig/demo.gif" width="84%" alt="Animated overview of unsupervised object Re-ID"/></a>
  <br/>
  <sub>Click the preview above to open the full 1080p MP4 video (<a href="fig/demo.mp4"><code>fig/demo.mp4</code></a>).</sub>
</div>
</details>

---

## Survey Comparison

Existing Re-ID surveys primarily organize the literature around general person Re-ID, specific modalities (visible-infrared or text-based retrieval), backbone architectures, or single-category reviews. Dedicated unsupervised person Re-ID reviews also exist (Dai & Luo, 2021; Jahan et al., 2024). Complementing these works, our survey provides a **cross-object, mechanism-centric synthesis** spanning persons, vehicles, animals, and vessels.

| Survey | Venue | Person | Vehicle | Animal | Vessel | Unsup. Only | Primary Organizing Focus |
|:--|:--|:--:|:--:|:--:|:--:|:--:|:--|
| Khan & Ullah | CVIU 2019 | – | Yes | – | – | – | Vision-based vehicle matching methods, benchmarks, and visual challenges |
| Dai & Luo | JNM 2021 | Yes | – | – | – | Yes | Early unsupervised person Re-ID via clustering, GANs, co-training, and UDA |
| Ye et al. | TPAMI 2022 | Yes | – | – | – | – | Closed- and open-world person Re-ID: feature/metric learning, ranking, evaluation |
| Huang et al. | Inf. Fusion 2023 | Yes | – | – | – | – | Visible-infrared person matching: modality-gap challenges and alignment designs |
| Zahra et al. | PR 2023 | Yes | – | – | – | – | Application challenges in person Re-ID: occlusion, pose/view variation, domain shift |
| Jahan et al. | Neurocomputing 2024 | Yes | – | – | – | Yes | Unsupervised person Re-ID methods and challenges without identity labels |
| Wang et al. | IET CV 2024 | Yes | Yes | – | – | – | Joint person/vehicle taxonomy across multi-task, generalization, and cross-modality |
| Yi et al. | Neurocomputing 2025 | – | Yes | – | – | – | Technical advances in vehicle Re-ID for intelligent transportation systems |
| Ye et al. | IJCV 2025 | Yes | Yes | Yes | – | – | Transformer architectures and modeling paradigms across Re-ID tasks and settings |
| Jiang et al. | Inf. Fusion 2025 | Yes | – | – | – | – | Text-based person retrieval from attribute descriptions to natural language queries |
| Lin et al. | Inf. Fusion 2026 | Yes | – | – | – | – | Vision-language frameworks and adaptation strategies across person Re-ID tasks |
| Beyan et al. | Inf. Fusion 2026 | – | – | Yes | – | – | Animal Re-ID taxonomy, datasets, protocols, and progress toward universal models |
| **Ours** | **Survey 2026** | **Yes** | **Yes** | **Yes** | **Yes** | **Yes** | **Cross-object unsupervised synthesis: supervision construction, learning mechanisms, and VLM guidance** |

---

## Taxonomy & Milestones

We structure unsupervised object Re-ID into **five major research areas**—image-based, video-based, cross-modal, scenario-specific, and emerging animal/vessel tasks—followed by a cross-cutting analysis of **VLM-guided frameworks**.

<p align="center">
  <img src="assets/paper_figs/fig2_taxonomy_organization.png" width="96%" alt="Overall organization of the survey"/>
  <br/>
  <sub><b>Figure 2 (from the survey).</b> Overall organization of the survey from problem formulation and technical foundations to task-specific mechanisms, emerging domains, and VLM-based frameworks.</sub>
</p>

<p align="center">
  <img src="assets/paper_figs/fig4_timeline_milestones.png" width="96%" alt="Historical timeline of unsupervised object Re-ID"/>
  <br/>
  <sub><b>Figure 3 (from the survey).</b> Representative milestones in unsupervised object Re-ID (2020–2026) across visual self-training, cross-modal/language guidance, and diverse scenarios and object categories.</sub>
</p>

---

## Curated Literature

> **Tip:** Visit our **[Interactive Literature Explorer](https://jackchen69.github.io/Awesome-Unsupervised-Object-Re-Identification/#explorer)** on GitHub Pages to filter all papers instantaneously by task, supervision assumption (`UDA` / `USL`), object category, venue, or keyword.

### 1. Technical Foundations

Clustering-based pseudo-label learning and instance/cluster-level contrastive learning form the two foundational pillars recurring throughout modern unsupervised Re-ID. In particular, **Cluster Contrast** contrasts normalized sample embeddings $\mathbf{f}_i$ against momentum-updated cluster prototypes $\mathbf{w}_j$:

$$
\mathcal{L}_{\mathrm{ClusterNCE}} = -\frac{1}{B}\sum_{i=1}^{B}\log\frac{\exp(\mathbf{f}_i\cdot\mathbf{w}_{y_i}/\tau)}{\sum_{j=1}^{C}\exp(\mathbf{f}_i\cdot\mathbf{w}_j/\tau)}
$$

| Method | Title | Venue | Code |
|:--|:--|:--:|:--:|
| **PUL** | Unsupervised Person Re-identification: Clustering and Fine-tuning | TOMM 2018 | [Code](https://github.com/hehefan/Unsupervised-Person-Re-identification-Clustering-and-Fine-tuning) |
| **BUC** | A Bottom-up Clustering Approach to Unsupervised Person Re-identification | AAAI 2019 | [Code](https://github.com/vana77/Bottom-up-Clustering-Person-Re-identification) |
| **MoCo** | Momentum Contrast for Unsupervised Visual Representation Learning | CVPR 2020 | [Code](https://github.com/facebookresearch/moco) |
| **SimCLR** | A Simple Framework for Contrastive Learning of Visual Representations | ICML 2020 | [Code](https://github.com/google-research/simclr) |
| **MMT** | Mutual Mean-Teaching: Pseudo Label Refinery for Unsupervised Domain Adaptation on Person Re-ID | ICLR 2020 | [Code](https://github.com/yxgeee/MMT) |
| **SpCL** | Self-paced Contrastive Learning with Hybrid Memory for Domain Adaptive Object Re-ID | NeurIPS 2020 | [Code](https://github.com/yxgeee/SpCL) |
| **Cluster Contrast** | Cluster Contrast for Unsupervised Person Re-Identification | ACCV 2022 | [Code](https://github.com/alibaba/cluster-contrast-reid) |
| **HCL** | Hybrid Contrastive Learning for Unsupervised Person Re-Identification | TMM 2023 | – |

---

### 2. Image-Based Unsupervised Re-ID (Person & Vehicle)

<p align="center">
  <img src="assets/paper_figs/fig5_uda_paradigms.png" width="90%" alt="Schematic comparison of three UDA paradigms"/>
  <br/>
  <sub><b>Figure 4 (from the survey).</b> Schematic comparison of three mainstream unsupervised domain adaptation (UDA) paradigms: feature-level alignment, image-level style translation, and clustering-based self-training.</sub>
</p>

#### 2.1 Unsupervised Domain Adaptation (UDA)

<details open>
<summary><b>Feature-Level & Image-Level Adaptation (12 papers)</b></summary>
<br/>

| Method | Paradigm | Title | Venue |
|:--|:--:|:--|:--:|
| **MMFA** | Feature | Multi-task Mid-level Feature Alignment Network for Unsupervised Cross-Dataset Person Re-ID | BMVC 2018 |
| **TJ-AIDL** | Feature | Transferable Joint Attribute-Identity Deep Learning for Unsupervised Person Re-ID | CVPR 2018 |
| **TFusion** | Feature | Unsupervised Cross-dataset Person Re-ID by Transfer Learning of Spatial-Temporal Patterns | CVPR 2018 |
| **SAM-MAE** | Feature | SAM-Driven MAE Pre-Training and Background-Aware Meta-Learning for Unsupervised Re-ID | CVM 2024 |
| **F2TD-ReID** | Feature | Unsupervised Domain Adaptation Person Re-ID: Bridged by Feature-to-Target Dictionary | TIFS 2025 |
| **PTGAN** | Image | Person Transfer GAN to Bridge Domain Gap for Person Re-Identification | CVPR 2018 |
| **SPGAN** | Image | Image-Image Domain Adaptation with Preserved Self-Similarity and Domain-Dissimilarity | CVPR 2018 |
| **HHL** | Image | Generalizing a Person Retrieval Model Hetero- and Homogeneously | ECCV 2018 |
| **TAL-MIRN** | Image | Triple Adversarial Learning and Multi-View Imaginative Reasoning for Unsupervised Domain Adaptation | TCSVT 2022 |
| **IPES-GAN** | Image | Unsupervised Domain Adaptation for Person Re-ID via Individual-Preserving and Environmental-Switching | TMM 2023 |
| **DREAMT** | Image | DREAMT: Diversity Enlarged Mutual Teaching for Unsupervised Domain Adaptive Person Re-ID | TMM 2023 |
| **DAPRH** | Image | GAN-Based Data Augmentation and Pseudo-Label Refinement with Holistic Features | KBS 2024 |

</details>

<details open>
<summary><b>Clustering-Based Self-Training in UDA (11 papers)</b></summary>
<br/>

| Method | Title | Venue | Code |
|:--|:--|:--:|:--:|
| **MMT** | Mutual Mean-Teaching: Pseudo Label Refinery for Unsupervised Domain Adaptation on Person Re-ID | ICLR 2020 | [Code](https://github.com/yxgeee/MMT) |
| **SpCL** | Self-paced Contrastive Learning with Hybrid Memory for Domain Adaptive Object Re-ID | NeurIPS 2020 | [Code](https://github.com/yxgeee/SpCL) |
| **UCF** | Uncertainty-Aware Clustering for Unsupervised Domain Adaptive Object Re-Identification | TMM 2023 | – |
| **CaCL** | Camera-Driven Representation Learning for Unsupervised Domain Adaptive Person Re-ID | ICCV 2023 | [Code](https://github.com/ggjy/CaCL) |
| **TDSR** | Transformer-Based Domain-Specific Representation for Unsupervised Domain Adaptive Vehicle Re-ID | TITS 2023 | – |
| **TRSL** | The Triple Refinement of Self-Paced Learning Style for Unsupervised Cross-Domain Person Re-ID | IVC 2024 | – |
| **MATNet** | Multimodality Adaptive Transformer and Mutual Learning for Unsupervised Domain Adaptive Vehicle Re-ID | TITS 2024 | – |
| **DMD** | Deep Mutual Distillation for Unsupervised Domain Adaptation Person Re-Identification | TMM 2025 | – |
| **PDBN** | Parallel Dual-Branch Network with Multi-Scale Features for Unsupervised Domain Adaptive Re-ID | Neurocomputing 2025 | – |
| **IDENet** | IDENet: An Inter-Domain Equilibrium Network for Unsupervised Cross-Domain Vehicle Re-ID | TIP 2025 | – |
| **Fed-UDA** | Unsupervised Domain Adaptive Vehicle Re-Identification: A Federated Learning Framework | TITS 2025 | – |

</details>

#### 2.2 Purely Unsupervised Learning (USL)

<details open>
<summary><b>Pseudo-Label Generation & Refinement (8 papers)</b></summary>
<br/>

| Method | Title | Venue | Code |
|:--|:--|:--:|:--:|
| **BUC** | A Bottom-up Clustering Approach to Unsupervised Person Re-identification | AAAI 2019 | [Code](https://github.com/vana77/Bottom-up-Clustering-Person-Re-identification) |
| **HCT** | Hierarchical Clustering with Hard-batch Triplet Loss for Person Re-identification | CVPR 2020 | – |
| **ICE** | ICE: Inter-instance Contrastive Encoding for Unsupervised Person Re-Identification | ICCV 2021 | [Code](https://github.com/chenhao2345/ICE) |
| **RLCC** | Refining Pseudo Labels with Clustering Consensus over Generations for Unsupervised Object Re-ID | CVPR 2021 | – |
| **ISE** | Implicit Sample Extension for Unsupervised Person Re-Identification | CVPR 2022 | [Code](https://github.com/zhangxinyu-xyz/ISE-ReID) |
| **PPLR** | Part-based Pseudo Label Refinement for Unsupervised Person Re-Identification | CVPR 2022 | [Code](https://github.com/yoonkicho/PPLR) |
| **Plug-in Graph** | Plug-and-Play Pseudo Label Correction Network for Unsupervised Person Re-Identification | arXiv 2022 | – |
| **Real-time Memory** | A Real-Time Memory Updating Strategy for Unsupervised Person Re-Identification | TIP 2023 | – |
| **Confidence-Guided** | Confidence-Guided Centroids for Unsupervised Person Re-Identification | TIFS 2024 | – |

</details>

<details>
<summary><b>Feature Representation Enhancement & Camera-Bias Mitigation (19 papers)</b></summary>
<br/>

| Method | Focus | Title | Venue | Code |
|:--|:--:|:--|:--:|:--:|
| **SSL** | Camera/Sim. | Unsupervised Person Re-identification via Softened Similarity Learning | CVPR 2020 | [Code](https://github.com/vana77/Softened-Similarity-Learning) |
| **CAP** | Camera-aware | Camera-aware Proxies for Unsupervised Person Re-Identification | AAAI 2021 | [Code](https://github.com/Terminator8758/CAP-master) |
| **TMGF** | Multi-grained | Transformer Based Multi-Grained Features for Unsupervised Person Re-ID | WACV 2023 | – |
| **MGPC** | Multi-grained | Multi-Granularity Pseudo-Label Collaboration for Unsupervised Person Re-ID | CVIU 2023 | – |
| **DIE-DAL** | Disentangle | Discriminative Identity-Feature Exploring and Differential Aware Learning | TMM 2024 | – |
| **Joint Local Attn.** | Attention | Joint Training with Local Soft Attention and Dual Cross-Neighbor Label Smoothing | CVM 2024 | – |
| **Attn-Driven** | Attention | A Novel Attention-Driven Framework for Unsupervised Pedestrian Re-Identification | PR 2024 | – |
| **DSG** | Disentangle | Disentangled Sample Guidance Learning for Unsupervised Person Re-Identification | TIP 2024 | – |
| **Gen-Aug** | Augmentation | Generative Extension Positive Pairs and Improving Sample Selection | ICASSP 2024 | – |
| **VL-Graph** | Relational | Vision-Language Constraint Graph Representation Learning for Unsupervised Re-ID | ESWA 2024 | – |
| **Large-Scale USL** | Sampling | Large-Scale Fully-Unsupervised Re-Identification | TBIOM 2024 | – |
| **Dual Distill** | Distillation | Dual Knowledge Distillation on Multiview Pseudo Labels for Unsupervised Re-ID | TMM 2024 | – |
| **CCIO** | Camera-aware | Camera-Aware Cluster-Instance Joint Online Learning for Unsupervised Person Re-ID | PR 2024 | – |
| **HCACE** | Camera-aware | Hierarchical Camera-Aware Contrast Extension for Unsupervised Person Re-ID | TMM 2024 | – |
| **TCRL** | Vehicle USL | Triplet Contrastive Representation Learning for Unsupervised Vehicle Re-ID | TMM 2025 | – |
| **CGMAL** | Camera-aware | Camera-Aware Graph Multi-Domain Adaptive Learning for Unsupervised Person Re-ID | PR 2025 | – |
| **FedCAPR** | Federated | FedCAPR: Federated Camera-Aware Unsupervised Person Re-Identification | CVPR 2025 | – |
| **ACSA** | Alignment | Mask-Guided Asymmetric Contrastive and Semantic Alignment for Unsupervised Re-ID | TIP 2026 | – |
| **AF2MA** | Memory | Beyond Global-Cluster Supervision: Adaptive Feature Fusion and Memory Augmentation | TIFS 2026 | – |

</details>

---

### 3. Video-Based Unsupervised Re-ID

| Method | Mechanism | Title | Venue |
|:--|:--:|:--|:--:|
| **RACE** | Intra-tracklet | Robust Anchor Embedding for Unsupervised Video Person Re-Identification in the Wild | ECCV 2018 |
| **DBC** | Intra-tracklet | Towards Better Validity: Dispersion Based Clustering for Unsupervised Person Re-ID | BMVC 2019 |
| **Wang et al.** | Camera topology | Exploiting Global Camera Network Constraints for Unsupervised Video Person Re-ID | TCSVT 2020 |
| **NHAC** | Frame filtering | Unsupervised Video Person Re-Identification via Noise and Hard Frame Aware Clustering | ICME 2021 |
| **SRC** | Frame re-weight | Sampling and Re-Weighting: Towards Diverse Frame Aware Unsupervised Video Person Re-ID | TMM 2022 |
| **SCC** | Consensus | Successive Consensus Clustering for Unsupervised Video-Based Person Re-ID | SPL 2022 |
| **TASTC** | Spatio-temporal | Progressive Unsupervised Video Person Re-ID with Accumulative Spatio-Temporal Cues | FGCS 2023 |
| **MCGA** | Context attn. | Multi-Context Grouped Attention for Unsupervised Person Re-Identification | TBIOM 2023 |
| **UMTF** | Wireless traj. | Unsupervised Person Re-Identification with Wireless Positioning under Weak Supervision | TPAMI 2023 |
| **VLUReID** | VLM prompts | VLUReID: Exploiting Vision-Language Knowledge for Unsupervised Video Person Re-ID | ICME 2024 |
| **DRMPCL** | Prototypes | Dual Representation Modeling and Progressive Contrastive Learning for Video Re-ID | Neurocomputing 2025 |
| **SSR-C** | Sub-tracklet | Unleashing the Potential of Tracklets for Unsupervised Video Person Re-Identification | TIFS 2026 |

---

### 4. Cross-Modal Unsupervised Re-ID

#### 4.1 Text-to-Image Re-ID

| Method | Supervision Regime | Title | Venue |
|:--|:--:|:--|:--:|
| **CMMT** | Weakly paired | Weakly Supervised Text-based Person Re-Identification | ICCV 2021 |
| **CANC** | Incomplete pairs | Cross-Modal Semantic Aligning and Neighbor-Aware Completing for Text-Image Re-ID | Inf. Fusion 2024 |
| **ECCA** | Incomplete pairs | Enhancing Cross-Modal Completion and Alignment for Unsupervised Incomplete Text-Image Re-ID | IJCAI 2024 |
| **CCL** | Incomplete pairs | Contrastive Completing Learning for Practical Text-Image Person Re-ID | ESWA 2024 |
| **WIN** | Incomplete pairs | Multi-Granularity Confidence Learning for Unsupervised Text-to-Image Person Re-ID | KBS 2025 |
| **MUMA** | Synthetic captions | Exploring the Potential of Large Vision-Language Models for Unsupervised Text-Based Re-ID | AAAI 2025 |
| **GTR+** | Synthetic captions | Generative Retrieval for Unsupervised Text-Based Person Search | TPAMI 2026 |

#### 4.2 Unsupervised Visible-Infrared Re-ID (USL-VI-ReID)

<details open>
<summary><b>Clustering, Contrastive, Graph & Semantic-Guided USL-VI-ReID (32 papers)</b></summary>
<br/>

| Method | Route | Title | Venue | Code |
|:--|:--:|:--|:--:|:--:|
| **H2H** | Structure/Graph | Homogeneous-to-Heterogeneous: Unsupervised Learning for RGB-Infrared Person Re-ID | TIP 2021 | [Code](https://github.com/wenhangliang/H2H) |
| **ADCA** | Cluster & Contrast | Augmented Dual-Contrastive Aggregation Learning for Unsupervised VI-ReID | ACM MM 2022 | [Code](https://github.com/yangbincv/ADCA) |
| **PGM** | Structure/Graph | Unsupervised Visible-Infrared Person Re-ID via Progressive Graph Matching | CVPR 2023 | [Code](https://github.com/zesenwu/PGM) |
| **GUR** | Structure/Graph | Towards Grand Unified Representation Learning for Unsupervised VI-ReID | ICCV 2023 | [Code](https://github.com/yangbincv/GUR) |
| **MBCCM** | Structure/Graph | Efficient Bilateral Cross-Modality Cluster Matching for Unsupervised VI-ReID | ACM MM 2023 | – |
| **DOTLA** | Optimal Transport | Unsupervised VI-ReID by Collaborative Learning with Optimal Transport | ACM MM 2023 | – |
| **CCLNet** | VLM / Prompts | Unveiling the Power of CLIP in Unsupervised Visible-Infrared Person Re-ID | ACM MM 2023 | [Code](https://github.com/ZJC00/CCLNet) |
| **CHCR** | Structure/Graph | Cross-Modality Hierarchical Clustering and Refinement for Unsupervised VI-ReID | TCSVT 2023 | – |
| **DCCL** | Cluster & Contrast | Dual Consistency-Constrained Learning for Unsupervised Visible-Infrared Re-ID | TIFS 2023 | – |
| **SDCL** | Cluster & Contrast | Shallow-Deep Collaborative Learning for Unsupervised Visible-Infrared Person Re-ID | CVPR 2024 | – |
| **MMM** | Structure/Graph | Multi-Memory Matching for Unsupervised Visible-Infrared Person Re-Identification | ECCV 2024 | [Code](https://github.com/shijiangming1/MMM) |
| **PCLHD** | Cluster & Contrast | Learning Commonality, Divergence and Variety for Unsupervised VI-ReID | NeurIPS 2024 | – |
| **RPNR** | Cluster & Contrast | Robust Pseudo-Label Learning with Neighbor Relation for Unsupervised VI-ReID | ACM MM 2024 | – |
| **BCGM** | Structure/Graph | Enhancing Unsupervised VI-ReID with Bidirectional Consistency Graph Matching | ACM MM 2024 | – |
| **PCM** | Part-based | Exploring Part Features for Unsupervised Visible-Infrared Person Re-Identification | ICMR 2024 | – |
| **SCA-RCP** | Camera-aware | Inter-Intra Modality Knowledge Learning and Clustering Noise Alleviation | TKDE 2024 | – |
| **CMAM** | Mutual transfer | Asymmetric Mutual Learning for Unsupervised Transferable Visible-Infrared Re-ID | TCSVT 2024 | – |
| **DLM** | Structure/Graph | Dual-Level Matching With Outlier Filtering for Unsupervised Visible-Infrared Re-ID | TPAMI 2025 | – |
| **RULN** | Structure/Graph | Relieving Universal Label Noise for Unsupervised Visible-Infrared Person Re-ID | AAAI 2025 | – |
| **TokenMatcher** | Auxiliary/Token | TokenMatcher: Diverse Tokens Matching for Unsupervised Visible-Infrared Re-ID | AAAI 2025 | – |
| **LVLM-AAM** | LVLM Attributes | LVLM-Driven Attribute-Aware Modeling for Visible-Infrared Person Re-Identification | NeurIPS 2025 | – |
| **FIRM** | VLM Memory | FIRM: Fusion-Injected Residual Memory Brings Token-Level Alignment to USL-VI-ReID | ACML 2025 | – |
| **APPD** | Cluster & Contrast | Adaptive Pseudo-Label Purification and Debiasing for Unsupervised VI-ReID | TCSVT 2025 | – |
| **CEIL** | Camera-aware | Camera-Proxy Enhanced Identity-Recalibration Learning for Unsupervised VI-ReID | TCSVT 2025 | – |
| **HCCL** | Centrality prior | Learning From Yourself to Others for Unsupervised Visible-Infrared Re-ID | TCSVT 2025 | – |
| **TGMRL** | VLM Semantic | Text-Guided Multi-Round Learning for Unsupervised Visible-Infrared Person Re-ID | IoTJ 2025 | – |
| **PBE** | Part-based | Part-Based Bi-Directional Enhancement Learning for Unsupervised VI-ReID | TIFS 2025 | – |
| **RoDE** | Cluster & Contrast | Robust Duality Learning for Unsupervised Visible-Infrared Person Re-Identification | TIFS 2025 | – |
| **ADAL** | Adversarial | Find Hidden Modality Divergence: Adversarial Aware Learning for Unsupervised VI-ReID | TNNLS 2025 | – |
| **DCM** | Dual-stream | Unsupervised Infrared-Visible Person Re-ID by Multi-Level Dual-Stream Learning | Neurocomputing 2025 | – |
| **ECUL** | Structure/Graph | Extended Cross-Modality United Learning for Unsupervised Visible-Infrared Re-ID | SPL 2025 | – |
| **ACH** | Hard mining | Adaptive Confidence-Driven Learning and Cross-Modal Hard Sample Mining | IPM 2026 | – |
| **SSRL** | Shared prototypes | Structural-Semantic Reciprocal Learning for Unsupervised Visible-Infrared Re-ID | Preprint 2026 | – |
| **HiTPro** | Video VI-ReID | Temporal Prototyping and Hierarchical Alignment for Unsupervised Video VI-ReID | Preprint 2026 | – |

</details>

---

### 5. Scenario-Specific Unsupervised Re-ID

<p align="center">
  <img src="assets/paper_figs/fig6_challenging_scenarios.png" width="88%" alt="Scenario-specific Re-ID challenges"/>
  <br/>
  <sub><b>Figure 5 (from the survey).</b> Challenging scenarios in unsupervised Re-ID—clothing changes, severe cross-resolution degradation, and dynamic group membership/layout shifts—where standard visual clustering becomes brittle.</sub>
</p>

| Scenario | Method | Title | Venue | Auxiliary Dependency |
|:--|:--:|:--|:--:|:--|
| **Cloth-Changing** | **CPC** | Unsupervised Long-Term Person Re-Identification with Clothes Change | ICCCS 2023 | None (curriculum clustering) |
| **Cloth-Changing** | **SiCL** | SiCL: Silhouette-Driven Contrastive Learning for Unsupervised Cloth-Changing Re-ID | arXiv 2023 | Human parsing mask |
| **Cloth-Changing** | **CICL** | Clothing-Invariant Contrastive Learning for Unsupervised Person Re-Identification | Neural Netw. 2024 | Human parsing augmentation |
| **Cloth-Changing** | **ICSM** | Identity-Clothing Similarity Modeling for Unsupervised Clothing Change Person Re-ID | CVPR 2025 | Human parsing + dual CLIP |
| **Cloth-Changing** | **JAPL** | Joint Augmentation and Part Learning for Unsupervised Clothing Change Person Re-ID | TIFS 2025 | Parser-free augmentation |
| **Cross-Resolution** | **DRFM** | Dual-Resolution Fusion Modeling for Unsupervised Cross-Resolution Person Re-ID | ACM MM 2024 | Super-resolution module |
| **Cross-Resolution** | **ITSL** | Image-Text Semantic Learning for Unsupervised Cross-Resolution Person Re-ID | ESWA 2025 | SR preprocessing + CLIP |
| **Cross-Resolution** | **RLIM** | Robust Labeling and Invariance Modeling for Unsupervised Cross-Resolution Re-ID | TIP 2025 | None (SR- & VLM-free) |
| **Multi-Scenario** | **ITKM** | Image-Text Knowledge Modeling for Unsupervised Multi-Scenario Person Re-ID | AAAI 2026 | Scenario token + CLIP |
| **Group Re-ID** | **Yu et al.** | Patch-Based Camera-Aware Person-to-Group Learning and Modified Hausdorff Distance | Neurocomputing 2023 | Member bounding boxes |
| **Group Re-ID** | **Chen et al.** | Unsupervised Group Re-ID via Adaptive Clustering-Driven Progressive Learning | AAAI 2024 | Quasi-distance vectors |
| **Group Re-ID** | **Chen et al.** | Unsupervised Group Re-ID from Aerial Perspective via Strategic Member Harmonization | PR 2025 | Aerial group detections |

---

### 6. Emerging Domains: Vessel & Animal Re-ID

<p align="center">
  <img src="assets/paper_figs/fig7_animal_vessel_cues.png" width="84%" alt="Subtle identity cues in animal and vessel Re-ID"/>
  <br/>
  <sub><b>Figure 6 (from the survey).</b> Subtle identity cues in emerging Re-ID domains—deformable tiger stripes (ATRW), giant panda facial markings (iPanda-50), and vessel hull/superstructure geometry (CMShipReID)—under large viewpoint and posture variations.</sub>
</p>

| Domain | Method | Target / Species | Title | Venue | Supervision Setting |
|:--|:--:|:--:|:--|:--:|:--|
| **Vessel** | **MCL** | Maritime vessels | Unsupervised Maritime Vessel Re-ID with Multi-Level Contrastive Learning | TITS 2023 | USL |
| **Vessel** | **IMCL** | Military-civilian | Unsupervised Military-Civilian Cross-Domain Vessel Re-ID via Momentum Contrast | ICIVC 2024 | Cross-domain |
| **Vessel** | **CCL** | Maritime vessels | Bridging Clustering and Training Gap in Unsupervised Vessel Re-Identification | IJCNN 2025 | USL |
| **Vessel** | **VAMN** | Maritime vessels | VAMN: View-Invariant Adaptive Multi-Granularity Network for Unsupervised Vessel Re-ID | PRCV 2026 | USL |
| **Vessel** | **DGSC** | Maritime vessels | Cross-Domain Vessel Re-ID via Density-Guided Sample Clustering and Progressive Training | SIVP 2026 | UDA (source-labeled) |
| **Vessel** | **Nezhad et al.** | Satellite ships | Self-Supervised Ship Identification in Optical Satellite Imagery | JMSE 2026 | Self-supervised + boxes |
| **Animal** | **Gao et al.** | Cattle | Towards Self-Supervision for Video Identification of Individual Cattle (Cows2021) | arXiv 2021 | Tracklet self-supervision |
| **Animal** | **Chan et al.** | Honeybee | Honeybee Re-Identification in Video: New Datasets and Impact of Self-Supervision | VISIGRAPP 2022 | Short-term tracklets |
| **Animal** | **Dubourvieux et al.** | Holstein cattle | Cumulative Unsupervised Multi-Domain Adaptation for Holstein Cattle Re-ID | AIA 2023 | Source-farm UDA |
| **Animal** | **Zhang et al.** | Red panda | Feature-Aware Noise Contrastive Learning for Unsupervised Red Panda Re-ID | IJCNN 2024 | USL (static appearance) |
| **Animal** | **Liu & Zhao** | Cattle face | Part-Attention-Based Pseudo-Label Refinement Reciprocal Compact Loss | Electronics 2025 | USL (static appearance) |
| **Animal** | **Algasov et al.** | Seal / Leopard | Unsupervised Pelage Pattern Unwrapping for Animal Re-Identification | Preprint 2025 | Geometric normal prior |
| **Animal** | **Williams et al.** | Multi-species | Animal Re-Identification in Video Through Track Clustering | PAA 2025 | Tracklet + GT boxes |
| **Animal** | **Mask-TAUDL** | Livestock/Wild | Unsupervised Re-Identification Architecture Based on Segmented Tracklets | HAIT 2025 | Segmented tracklets |
| **Animal** | **Yu et al.** | Holstein cattle | Holstein-Friesian Re-Identification Using Multiple Cameras and Self-Supervised Tracklets | COMPAG 2025 | Tracklet + species det. |
| **Animal** | **Muthivhi & van Zyl** | Camera-trap wild | Wildlife Target Re-Identification Using Self-Supervised Learning in Non-Urban Settings | Inf. Fusion 2025 | Temporal overlap pairs |
| **Animal** | **Yu et al.** | Dense cattle | Automated Re-Identification of Holstein-Friesian Cattle in Dense Crowds | arXiv 2026 | Open-vocab det. + SAM |
| **Animal** | **Pose-Aware Proxy** | Thresher shark | Pose-Aware Proxies for Unsupervised Marine Wildlife Re-Identification | Preprint 2026 | Track IDs + orientation |

---

## VLM-Guided Unsupervised Re-ID

Purely visual unsupervised Re-ID operates in a closed loop where early camera style shifts, occlusions, or clothing changes corrupt cluster assignments and reinforce errors. Vision-Language Models (VLMs) such as CLIP introduce a shared visual-linguistic reference space via **text augmentation** (synthetic descriptions, incomplete-modality completion) and **prompt learning** (attribute, view-aware, or instance-conditioned prompts).

<table>
  <tr>
    <td width="46%" align="center" valign="middle">
      <img src="assets/paper_figs/fig8_vlm_framework.png" width="98%" alt="Evolution from visual to VLM-based unsupervised Re-ID"/>
      <br/><sub><b>Figure 7 (from the survey).</b> Transition from a closed-loop visual self-training pipeline to a VLM-guided multimodal clustering and optimization framework.</sub>
    </td>
    <td width="54%" align="center" valign="middle">
      <img src="assets/paper_figs/fig9_dual_centroid.png" width="98%" alt="Visual-textual dual-centroid framework"/>
      <br/><sub><b>Figure 8 (Section 6.4 of the survey).</b> Our illustrative <b>Visual-Textual Dual-Centroid</b> pipeline: visual <code>[CLS]</code> tokens pass through a 3-layer MLP into <code>"A photo of [CLS] person"</code> to build textual centroids alongside visual centroids under ClusterNCE.</sub>
    </td>
  </tr>
</table>

### Illustrative Experiment: Single Visual Centroid vs. Visual-Textual Dual Centroids

Evaluated under standard USL person Re-ID with a **CLIP ViT-B/16** backbone and **ClusterNCE** supervision on both centroid sets (Section 6.4, Table 4 of the survey):

| Dataset | Supervision Centroids | mAP (%) | Rank-1 (%) | Rank-10 (%) |
|:--|:--|--:|--:|--:|
| **MSMT17** | Pure-visual centroid | 60.6 | 81.1 | 90.5 |
| **MSMT17** | **Visual + Textual dual centroids** | **61.8** (+1.2) | **81.4** (+0.3) | **90.5** (+0.0) |
| **Market-1501** | Pure-visual centroid | 85.2 | 93.2 | 98.2 |
| **Market-1501** | **Visual + Textual dual centroids** | **85.8** (+0.6) | **93.6** (+0.4) | **98.5** (+0.3) |
| **DukeMTMC-reID**$^{\dagger}$ | Pure-visual centroid | 67.9 | 80.8 | 90.4 |
| **DukeMTMC-reID**$^{\dagger}$ | **Visual + Textual dual centroids** | **69.1** (+1.2) | **81.1** (+0.3) | **91.1** (+0.7) |

---

## Benchmarks & Datasets

We audit and harmonize **48 representative benchmarks and training corpora** across Table 2 (35 person & vehicle resources) and Table 3 (13 vessel & animal datasets) of the survey, explicitly distinguishing image counts, tracklet counts, and paired captions.

<details open>
<summary><b>Table A · Person & Vehicle Benchmarks and Training Corpora (35 resources)</b></summary>
<br/>

| Category | Dataset | Year | Object | Samples | IDs | Modality / Unit | Key Characteristics |
|:--|:--|:--:|:--:|--:|--:|:--|:--|
| **Image** | CUHK03 | 2014 | Person | 13,164 | 1,360 | RGB images | Original 6-camera release |
| **Image** | Market-1501 | 2015 | Person | 32,668 | 1,501 | RGB images | 6 cameras; DPM-detected boxes |
| **Image** | DukeMTMC-ReID$^{\dagger}$ | 2017 | Person | 36,441 | 1,812 | RGB images | Includes distractor identities |
| **Image** | MSMT17 | 2018 | Person | 126,441 | 4,101 | RGB images | Indoor & outdoor scenes |
| **Image** | VehicleID | 2016 | Vehicle | 221,763 | 26,267 | RGB images | Fine-grained vehicle models |
| **Image** | VeRi-776 | 2016 | Vehicle | 49,357 | 776 | RGB images | Multi-camera urban traffic |
| **Image** | VERI-Wild | 2019 | Vehicle | 416,314 | 40,671 | RGB images | Large-scale unconstrained wild |
| **Image** | Truck-ReID | 2023 | Vehicle | 32,353 | 13,137 | RGB images | Heavy-duty truck benchmark |
| **Video** | PRID2011 | 2011 | Person | 400 | 200 | RGB tracklets | Shared-ID 2-camera subset |
| **Video** | iLIDS-VID | 2014 | Person | 600 | 300 | RGB tracklets | 2 disjoint airport views |
| **Video** | MARS | 2016 | Person | 20,715 | 1,261 | RGB tracklets | Includes distractor tracklets |
| **Video** | LPW | 2018 | Person | 7,694 | 2,731 | RGB tracklets | Multi-scene sequences |
| **Video** | DukeV$^{\dagger}$ | 2018 | Person | 4,832 | 1,812 | RGB tracklets | Includes 408 distractor IDs |
| **Cross-Modal** | CUHK-PEDES | 2017 | Person | 40,206 / 80,412 | 13,003 | Img. / captions | 2 natural-language captions/img. |
| **Cross-Modal** | ICFG-PEDES | 2021 | Person | 54,522 / 54,522 | 4,102 | Img. / captions | Fine-grained descriptions |
| **Cross-Modal** | RSTPReid | 2021 | Person | 20,505 / 41,010 | 4,101 | Img. / captions | 2 captions/img.; multi-camera |
| **Cross-Modal** | RegDB | 2017 | Person | 4,120 / 4,120 | 412 | RGB / thermal | Aligned dual-sensor capture |
| **Cross-Modal** | SYSU-MM01 | 2017 | Person | 30,071 / 15,792 | 491 | RGB / infrared | 4 RGB & 2 IR cameras; full set |
| **Cross-Modal** | LLCM | 2023 | Person | 46,767 | 1,064 | RGB + infrared | Low-light; 9 RGB/IR cameras |
| **Scenario** | Partial-REID | 2015 | Person | 600 | 60 | RGB images | Partial-to-full matching |
| **Scenario** | Occluded-REID | 2018 | Person | 2,000 | 200 | RGB images | Occluded-to-full matching |
| **Scenario** | PRCC | 2019 | Person | 33,698 | 221 | RGB images | Moderate cloth-changing; sketch |
| **Scenario** | Celeb-reID | 2019 | Person | 34,186 | 1,052 | RGB images | Long-term cloth-changing |
| **Scenario** | Celeb-reID-light | 2019 | Person | 10,842 | 590 | RGB images | Compact cloth-changing subset |
| **Scenario** | VC-Clothes | 2020 | Person | 19,060 | 256 | RGB images | Cloth-changing evaluation |
| **Scenario** | LTCC | 2020 | Person | 17,119 | 152 | RGB images | Long-term cloth-changing |
| **Scenario** | CAVIAR | 2011 | Person | 1,220 | 72 | RGB images | Cross-resolution; 2 cameras |
| **Scenario** | MLR-CUHK03 | – | Person | Varies | – | RGB images | CUHK03-derived; split-dependent |
| **Scenario** | D-Market-1501 | 2024 | Person | 32,668 | 1,501 | RGB images | Market-derived cross-resolution |
| **Scenario** | RoadGroup | 2019 | Person | 324 | 162 | RGB group imgs | Group layout/member shifts |
| **Scenario** | SYSUGroup | 2020 | Person | 7,071 | 208 | RGB group imgs | Group-level ID matching |
| **Pretrain/Syn.** | LUPerson | 2021 | Person | ~4,000,000 | – | RGB images | Unlabeled pretraining corpus |
| **Pretrain/Syn.** | PersonX | 2019 | Person | 273,456 | 1,266 | Synthetic RGB | 6 backgrounds, 36 viewpoints |
| **Pretrain/Syn.** | VehicleX | 2020 | Vehicle | Variable | 1,362 | Synthetic RGB | Controllable 3D rendering |
| **Pretrain/Syn.** | UnrealPerson | 2021 | Person | ~1,200,000 | 4,800 | Synthetic RGB | 4 virtual scenes; released set |

<sub>$^{\dagger}$Withdrawn DukeMTMC-derived benchmarks, documented solely to contextualize historical literature rather than for new experiments.</sub>

</details>

<details>
<summary><b>Table B · Vessel & Animal Re-ID Benchmarks (13 datasets)</b></summary>
<br/>

| Domain | Dataset | Year | Species / Target | Images | IDs | Modality | Acquisition Source |
|:--:|:--|:--:|:--|--:|--:|:--|:--|
| **Vessel** | Boat Re-ID | 2019 | Maritime vessel | 5,523 | 107 | RGB | Coastal surveillance camera |
| **Vessel** | VesselReID | 2023 | Maritime vessel | 30,587 | 1,248 | RGB | Ship spotting website |
| **Vessel** | Warships-ReID | 2023 | Naval vessel | 4,780 | 163 | RGB | Ship imaging website |
| **Vessel** | CMShipReID | 2025 | Maritime vessel | 8,337 | 138 | Visible / NIR / TIR | Tri-modal UAV capture |
| **Animal** | HolsteinCattleRecog | 2018 | Holstein cattle | 1,237 | 136 | RGB + Thermal | Milking parlor cameras |
| **Animal** | ATRW | 2019 | Amur tiger | 3,649 | 92 | RGB (video) | Wild camera traps & zoos |
| **Animal** | ELPephants | 2019 | Elephant | 2,078 | 276 | RGB | Wildlife sanctuaries |
| **Animal** | YakReID-103 | 2021 | Yak | 2,247 | 103 | RGB | Outdoor farm cameras |
| **Animal** | Cows2021 | 2021 | Cattle | 13,784 | 182 | RGB (video) | Overhead pinhole cameras |
| **Animal** | RedPanda | 2025 | Red panda | 3,487 | 43 | RGB | Enclosure cameras |
| **Animal** | CattleFace2025 | 2025 | Holstein & Simmental | 11,880 | 574 | RGB | Ranch cameras |
| **Animal** | ThresherShark | 2025 | Thresher shark | – | – | RGB (video) | Diver-held action cameras |
| **Animal** | HolsteinFriesianCrowd | 2026 | Holstein cattle | 524,469 | – | RGB | Farm entrance CCTV |

</details>

---

## Open Challenges

1. **VLMs as Dynamic Semantic Verifiers.** Moving beyond frozen backbones or static captioning so language priors actively audit, disambiguate, and correct noisy visual cluster merges under severe clothing or illumination shifts.
2. **Synergistic & Incomplete Multi-Modal Re-ID.** Preventing unsupervised clustering from grouping samples by sensor spectrum (RGB, NIR, TIR, sketch) rather than underlying identity when modalities are arbitrarily missing.
3. **Fair & Privacy-Aware Federated Unsupervised Re-ID.** Aligning inconsistent client-side pseudo-labels and mitigating large-client dominance without centralizing raw surveillance or wildlife imagery.
4. **Lifelong Unsupervised Adaptation.** Balancing catastrophic forgetting against cumulative pseudo-label drift across non-stationary camera streams.
5. **Lightweight Edge Deployment.** Compressing dual-stream VLM and transformer architectures via distillation, token pruning, and quantization for resource-constrained cameras and UAVs.

---

## Citation

If this survey, benchmark audit, or curated repository supports your research, please consider starring the repository and citing our work:

```bibtex
@article{luo2026unsupervised_reid_survey,
  title   = {Unsupervised Object Re-Identification: Recent Advances, Challenges, and Future Directions},
  author  = {Luo, Jiachen and Collaborators},
  journal = {Manuscript submitted to ACM Computing Surveys},
  year    = {2026},
  url     = {https://github.com/jackchen69/Awesome-Unsupervised-Object-Re-Identification}
}
```

---

## Contributing

Contributions are welcome. To add a newly published unsupervised Re-ID paper, update a venue, or link an open-source implementation, please open an [Issue](https://github.com/jackchen69/Awesome-Unsupervised-Object-Re-Identification/issues) or submit a [Pull Request](https://github.com/jackchen69/Awesome-Unsupervised-Object-Re-Identification/pulls) with the paper title, venue, supervision assumptions (`UDA` / `USL` / auxiliary priors), and code URL.

<div align="center">
  <br/>
  <a href="https://star-history.com/#jackchen69/Awesome-Unsupervised-Object-Re-Identification&Date">
    <img src="https://api.star-history.com/svg?repos=jackchen69/Awesome-Unsupervised-Object-Re-Identification&type=Date" width="66%" alt="Star History Chart"/>
  </a>
  <br/><br/>
  <sub><a href="#top">Back to top ↑</a></sub>
</div>
