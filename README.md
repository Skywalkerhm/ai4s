# AIScience

[中文网站](https://skywalkerhm.github.io/ai4s/) · [English site](https://skywalkerhm.github.io/ai4s/en/)

我们为生命科学研发团队提供疾病相关靶点清单、蛋白结合位点报告、小分子与多肽候选，以及首轮实验建议。

[项目交付清单](https://skywalkerhm.github.io/ai4s/docs/capability-atlas.html) · [项目案例](https://skywalkerhm.github.io/ai4s/#cases) · [虚拟细胞研究](https://skywalkerhm.github.io/ai4s/virtual-cell.html) · [联系团队](https://skywalkerhm.github.io/ai4s/#contact)

虚拟细胞延伸能力：

- [沿扰动、时间和剂量生成单细胞响应](https://skywalkerhm.github.io/ai4s/virtual-cell-response-axes.html) —— 从目标扰动生成整数表达响应细胞群，三套数据、287 个留出任务共同改善平均响应与单基因分布；在 18 天轨迹与不等间隔稀疏网格中生成区间内的中间细胞状态；沿剂量梯度在 A549、K562、MCF7 三株细胞系、49 个任务和 5,000 个基因上同步改善四类响应误差。
- [真实计数剂量响应生成](https://skywalkerhm.github.io/ai4s/virtual-cell-raw-count-dose.html) —— 从相邻剂量的真实单细胞 UMI 计数生成目标剂量的非负整数响应群体；在 8 个未见 A549 营养与渗透目标剂量上，整体分布、单基因分布、零值比例和文库大小结构四项均优于最近剂量复制。
- [动态关联重联](https://skywalkerhm.github.io/ai4s/virtual-cell-dynamic-correlation.html) —— 从多个真实时间观测生成目标时间的非负整数 UMI 虚拟细胞群体，在保持单基因分布、零值集合与总 UMI 的同时改善基因关联；三套独立轨迹、18 个留出时间任务完成验证，新的 GSE347795 感染时间序列容量稳健评价全部冻结门槛通过。连续成对与连续三时间块同时留出也全部通过；连续四时间块保留相对静态基线的显著关联和 Energy 改善。锚点预算实验确认，保留目标左右最近观测并增加 1 个额外锚点即可完整通过全部门槛，也能用 3 个锚点完整生成三个连续未见目标时间。
- [保真虚拟细胞群体生成](https://skywalkerhm.github.io/ai4s/virtual-cell-population-fidelity.html) —— 让真实对照细胞沿预测方向温和移动，在 50 个验证与 100 个测试靶点上同时改善群体均值、单基因分布和局部联合结构，且唯一细胞比例保持 100%；另可将跨实验条件的真实响应均衡组合，在两套数据、243 个任务、729 个 task × seed 事件上生成低复用、非负整数的成对扰动响应群体。
- [跨细胞扰动响应生成](https://skywalkerhm.github.io/ai4s/virtual-cell-cross-cell.html) —— 从源细胞状态的扰动响应程序生成目标细胞状态的 7,092 维连续响应；2,216 个目标完成五折全部目标留出验证，84.4% 目标优于零响应，平均向量相关 0.537；高适配前 10% 的生成胜率为 99.1%，并支持独立 guide 输入、请求分诊、候选复核分层与离线重复回放。
- [RNA 到表面蛋白](https://skywalkerhm.github.io/ai4s/virtual-cell-rna-protein.html) —— 从一份 RNA 扰动程序预测 13 个表面蛋白的完整响应，返回覆盖整组蛋白的联合风险半径与稳定通路线索；覆盖 1,132 个靶点 × 条件任务，留出任务 RMSE 降低 11.4%，中位蛋白 Pearson 为 0.410。
- [表面蛋白虚拟细胞](https://skywalkerhm.github.io/ai4s/virtual-cell-protein-population.html) —— 生成一群各有差异的 20 维表面蛋白虚拟细胞，附带单蛋白分布、联合分布和蛋白关联三类可信半径，能力目录覆盖 230 个扰动靶点。
- [表面蛋白表型生成](https://skywalkerhm.github.io/ai4s/virtual-cell-protein.html) —— 从两条已知 guide 生成未见 guide 的 20 维表面蛋白表型，支持同条件补齐、跨条件预测与已知 guide 的新条件补全；覆盖 179 个靶点、3 种条件，完成 6,444 次留出验证，直接靶蛋白方向 26/30 一致，并为每次生成返回经验风险半径。
- [热力学一致的真实参照迁移](https://skywalkerhm.github.io/ai4s/virtual-cell-thermodynamic.html) —— 在真实 NTC 单细胞参照池上进行温和状态迁移；887 个 held-guide 任务中，均值 RMSE 与单细胞边际 W1 同时改善，中位有效样本量保持 97.6%，并满足可检查的涨落–耗散关系。
- [RNA 条件化的 61 维表面蛋白虚拟群体](https://skywalkerhm.github.io/ai4s/virtual-cell-rna-surface-population.html) —— 给定 RNA 扰动程序与真实配对 NTC 表面蛋白参照，生成同时包含均值、单细胞边际、联合投影和 61 维协方差的虚拟群体；四项误差分别降低 13.1%、7.2%、11.2% 与 23.6%，81.0% 的靶点四项同时改善，并提供约 90% 目标经验风险上界与 90.5% 四项联合经验覆盖。
- [同背景新靶点适配](https://skywalkerhm.github.io/ai4s/virtual-cell-context-adaptation.html) —— 项目已有同背景其他靶点的 RNA 与表面蛋白配对样本时，加入新靶点的 RNA 扰动程序，即可生成 CD69、CD279/PD1、CD25 的响应轮廓、靶点间差异与优先复核方向；28 个靶点 × 4 种 Treg/Teff 状态的 112 个完整留出任务中，MSE 相对零响应改善 18.12%，平均余弦 0.3774，中位余弦 0.7355，方向准确率 73.62%。

## English

We help life science teams prioritize disease targets, assess binding sites and select small molecules and peptides for testing.

[Deliverables](https://skywalkerhm.github.io/ai4s/en/capability-atlas.html) · [Projects](https://skywalkerhm.github.io/ai4s/en/#cases) · [Virtual cell research](https://skywalkerhm.github.io/ai4s/en/virtual-cell.html) · [Contact](https://skywalkerhm.github.io/ai4s/en/#contact)

Virtual-cell extensions:

- [Single-cell responses across perturbation, time and dose](https://skywalkerhm.github.io/ai4s/en/virtual-cell-response-axes.html) — generate integer-count responding populations across 287 held tasks in three datasets; intermediate cell states along an 18-day trajectory and irregular sparse grids; and continuous-dose distributions that improve all four errors across 49 tasks, three cell lines and 5,000 genes.
- [Integer-count dose-response generation](https://skywalkerhm.github.io/ai4s/en/virtual-cell-raw-count-dose.html) — generate a non-negative integer UMI population at a target dose from measured single-cell raw counts at adjacent doses; across eight unseen A549 nutrient and osmotic target doses, overall distribution, single-gene distribution, zero fraction and library-size structure all improve over copying the nearest dose.
- [Dynamic correlation remapping](https://skywalkerhm.github.io/ai4s/en/virtual-cell-dynamic-correlation.html) — generate a non-negative integer UMI population at a target time from several measured time points while preserving single-gene marginals, zero sets and total UMI; validated across 18 held time tasks in three independent trajectories, with all frozen gates passing in capacity-aware evaluation on the new GSE347795 infection time course. Adjacent pairs and three-time blocks also pass all gates; four-time blocks retain significant association and Energy gains over the static baseline. Anchor-budget tests confirm that two bracketing observations plus one additional anchor already pass every gate and that three anchors fully generate three consecutive unseen targets.
- [Faithful virtual-cell population generation](https://skywalkerhm.github.io/ai4s/en/virtual-cell-population-fidelity.html) — move measured control cells along a predicted response direction and improve the population mean, single-gene marginals and local joint structure on 50 validation and 100 test targets while retaining 100% unique cell states; also assemble measured responses across contexts into low-reuse non-negative integer-count paired-perturbation populations across 243 tasks and 729 task-by-seed events in two datasets.
- [Cross-cell perturbation response generation](https://skywalkerhm.github.io/ai4s/en/virtual-cell-cross-cell.html) — generate a continuous 7,092-gene response in a target-cell state from a source-state perturbation program; five-fold validation covers all 2,216 targets, 84.4% beat the zero response, mean vector correlation is 0.537, the top-decile suitability win rate is 99.1%, and the interface supports independent-guide inputs, request triage, candidate-review tiers and deterministic offline replay.
- [RNA-to-surface-protein response](https://skywalkerhm.github.io/ai4s/en/virtual-cell-rna-protein.html) — turn one RNA perturbation program into a 13-protein surface response, a joint risk radius and stable pathway signals; across 1,132 target-by-condition tasks, held-task RMSE improves by 11.4% and median protein Pearson is 0.410.
- [Surface-protein virtual cells](https://skywalkerhm.github.io/ai4s/en/virtual-cell-protein-population.html) — generate a population of cells across 20 surface proteins, with confidence radii for single-protein spread, joint shape and protein coupling, and a catalog of 230 perturbation targets.
- [Surface-protein phenotype generation](https://skywalkerhm.github.io/ai4s/en/virtual-cell-protein.html) — generate a 20-protein surface phenotype for an unseen guide from two observed guides, covering same-condition completion, cross-condition prediction and a new condition for a known guide; 179 targets, 3 conditions, 6,444 held-guide validations, 26/30 on-target direction agreement and an empirical risk radius for every generation.
- [Physically consistent reference transport](https://skywalkerhm.github.io/ai4s/en/virtual-cell-thermodynamic.html) — gently reweight real NTC single-cell references; across 887 held-guide tasks, mean RMSE and marginal W1 both improve, median effective sample size stays at 97.6%, and a checkable fluctuation–dissipation relation is satisfied.
- [RNA-conditioned 61-marker surface-protein virtual population](https://skywalkerhm.github.io/ai4s/en/virtual-cell-rna-surface-population.html) — generate a virtual population with mean, marginal spread, joint projections and 61D covariance from an RNA perturbation program and paired NTC surface-protein references; the four errors improve by 13.1%, 7.2%, 11.2% and 23.6%, with 81.0% of targets improving all four and empirical risk bounds at about 90% target coverage plus 90.5% simultaneous coverage.
- [Context-matched new-target adaptation](https://skywalkerhm.github.io/ai4s/en/virtual-cell-context-adaptation.html) — when a project already has paired RNA and surface-protein examples from other targets in the same context, add a new target's RNA perturbation program to generate CD69, CD279/PD1 and CD25 response profiles, target differences and review priorities; across 112 fully held-out tasks covering 28 targets and four Treg/Teff states, MSE improves by 18.12% over the zero response, mean cosine is 0.3774, median cosine 0.7355 and direction accuracy 73.62%.

Contact the team before commercial reuse of branding, case material or figures.
