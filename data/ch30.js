A2.chapters.push({
id:"ch30", book:30, title:"Analytical chemistry", syl:"37.1–37.4", group:"Analysis",
blurb:"Thin-layer and gas–liquid chromatography, then carbon-13 and proton NMR: count environments, read shifts, use peak areas and splitting to build the structure.",
notes:[
{h:"Chromatography: one principle", body:`
<p>A <b>mobile phase</b> carries the mixture over a <b>stationary phase</b>. Each component spends a different fraction of its time attached to the stationary phase (adsorbed or dissolved in it) versus moving in the mobile phase, so components travel at different speeds and separate.</p>
<div class="call lens"><b class="t">Physics lens</b>It is the partition coefficient from chapter 21 applied continuously: the larger a component’s “stationary / mobile” ratio, the slower it moves.</div>`},
{h:"Thin-layer chromatography (TLC)", body:`
<ul><li><b>Stationary phase:</b> a thin layer of solid such as aluminium oxide or silica on a glass, plastic or aluminium support. Both are <b>polar</b>.</li>
<li><b>Mobile phase:</b> a solvent (polar or non-polar) that rises up the plate by capillary action.</li>
<li><b>Baseline</b> drawn in <b>pencil</b> (ink would dissolve and run); spots placed on it; solvent level below the baseline (otherwise spots dissolve into the solvent); tank covered (saturates the air with vapour so solvent does not evaporate from the plate).</li>
<li>Remove when the solvent is near the top and mark the <b>solvent front</b> at once. Colourless spots: view under UV light or spray with a locating agent (ninhydrin for amino acids).</li></ul>
<div class="eq">R<sub>f</sub> = distance moved by spot / distance moved by solvent front &nbsp; (from the baseline; 0 to 1; no units)</div>
<ul><li>On a polar plate, <b>more polar</b> compounds adsorb more strongly and move less: <b>low R<sub>f</sub></b>. Compounds more soluble in the mobile phase move further: high R<sub>f</sub>.</li>
<li>Identify by comparing R<sub>f</sub> with known standards run on the same plate with the same solvent. Two compounds can share an R<sub>f</sub>, so confirm with a different solvent.</li></ul>`},
{h:"Gas–liquid chromatography (GLC)", body:`
<ul><li><b>Stationary phase:</b> a high boiling point, (usually) non-polar liquid coated on a solid support, inside a long coiled column in an oven.</li>
<li><b>Mobile phase:</b> an unreactive carrier gas (helium or nitrogen).</li>
<li><b>Retention time:</b> the time from injection to the component reaching the detector. Components that are more soluble in (interact more with) the stationary liquid, or are less volatile, have <b>longer</b> retention times.</li>
<li>Identify by comparing retention times with standards under identical conditions (same column, temperature, gas flow rate).</li>
<li><b>Percentage composition:</b> the area under each peak is proportional to the amount. % of A = area A / total area × 100 (narrow, sharp peaks can be compared by height).</li></ul>`},
{h:"NMR basics, TMS and solvents", body:`
<ul><li>Nuclei of ¹H and ¹³C behave like tiny magnets. In a strong magnetic field they absorb radio waves at a frequency that depends on their <b>chemical environment</b>. The <b>chemical shift δ</b> (ppm) is measured relative to a standard.</li>
<li><b>TMS, tetramethylsilane, Si(CH₃)₄</b>, is the standard, δ = 0. Reasons: it gives a single strong peak (12 equivalent H, 4 equivalent C); its peak is away from almost all organic peaks; it is inert, non-toxic and volatile (easily removed).</li>
<li>¹H NMR samples are dissolved in <b>deuterated solvents</b> such as CDCl₃ (no ¹H, so the solvent gives no peak in the spectrum).</li>
<li>Electronegative atoms nearby pull electron density away (deshield), moving the signal to <b>higher δ</b>.</li></ul>`},
{h:"Carbon-13 NMR", body:`
<p><b>Number of peaks = number of different carbon environments.</b> Look for symmetry: propanone has 2, propan-1-ol 3, propan-2-ol 2, methylbenzene 5, 1,4-dimethylbenzene 3.</p>
<div class="tw"><table><tr><th>Carbon environment</th><th>δ / ppm</th></tr>
<tr><td>alkyl C–C (CH₃, CH₂, CH)</td><td>0–50</td></tr>
<tr><td>C next to alkene/arene</td><td>25–50</td></tr>
<tr><td>C next to carbonyl/carboxyl</td><td>30–65</td></tr>
<tr><td>C–halogen</td><td>30–60</td></tr>
<tr><td>C–O (alcohols, ethers, esters)</td><td>50–70</td></tr>
<tr><td>alkene or arene C</td><td>110–160</td></tr>
<tr><td>nitrile C≡N</td><td>100–125</td></tr>
<tr><td>C=O in acids and esters</td><td>160–185</td></tr>
<tr><td>C=O in aldehydes and ketones</td><td>190–220</td></tr></table></div>
<p>Peaks are single lines (no splitting), and heights are not proportional to numbers of carbons.</p>`},
{h:"Proton (¹H) NMR: four pieces of information", body:`
<ol class="steps"><li><b>Number of peaks</b> = number of H environments.</li>
<li><b>Chemical shift</b> → type of environment (table below).</li>
<li><b>Relative peak area</b> (integration trace) → ratio of H atoms in each environment.</li>
<li><b>Splitting</b> (high resolution): a signal is split into <b>n + 1</b> peaks by n equivalent H on <b>adjacent</b> carbon atoms. Singlet (0 neighbours), doublet (1), triplet (2), quartet (3), multiplet (more).</li></ol>
<div class="tw"><table><tr><th>Proton environment</th><th>δ / ppm</th></tr>
<tr><td>alkyl –CH₃, –CH₂–, &gt;CH–</td><td>0.9–1.7</td></tr>
<tr><td>alkyl next to C=O (CH₃CO–)</td><td>2.2–3.0</td></tr>
<tr><td>alkyl next to aromatic ring</td><td>2.3–3.0</td></tr>
<tr><td>alkyl next to O or Cl (–CH₂O–, CH₃O–, –CH₂Cl)</td><td>3.2–4.0</td></tr>
<tr><td>alkene =CH–</td><td>4.5–6.0</td></tr>
<tr><td>aromatic H</td><td>6.0–9.0</td></tr>
<tr><td>aldehyde –CHO</td><td>9.3–10.5</td></tr>
<tr><td>alcohol R–OH</td><td>0.5–6.0</td></tr>
<tr><td>phenol Ar–OH</td><td>4.5–7.0</td></tr>
<tr><td>carboxylic acid –COOH</td><td>9.0–13.0</td></tr>
<tr><td>amine R–NH– / aryl amine Ar–NH₂ / amide –CONH–</td><td>1.0–5.0 / 3.0–6.0 / 5.0–12.0</td></tr></table></div>
<ul><li><b>O–H and N–H</b> protons usually appear as singlets (they exchange rapidly, so they neither split nor are split).</li>
<li><b>D₂O shake:</b> add D₂O; –OH and –NH protons exchange for D (–OH + D₂O ⇌ –OD + HOD), so their peak <b>disappears</b>. This identifies them.</li></ul>
<div class="call key"><b class="t">Classic patterns</b>Ethyl group CH₃CH₂–: triplet (3H) + quartet (2H). Isopropyl (CH₃)₂CH–: doublet (6H) + multiplet (1H). CH₃ next to C=O or O with no H neighbours: singlet (3H). Ethanol: triplet 3H ≈1.2, quartet 2H ≈3.7, singlet 1H (OH).</div>
<div class="call trap"><b class="t">Exam trap</b>Splitting tells you about the <b>neighbours</b>, not the group itself: a CH₃ next to a CH₂ is a triplet. Count only H on <b>adjacent carbons</b>, not on O or N.</div>
<h3>Solving an unknown</h3>
<ol><li>Molecular formula (from % composition and M<sub>r</sub> from mass spectrum).</li><li>IR: C=O (1670–1750), O–H (broad), N–H.</li><li>¹³C: count carbons environments; C=O type from shift.</li><li>¹H: environments, ratio, neighbours. Assemble fragments; check every atom is used.</li></ol>`},
{h:"TLC and GLC pictured", body:`
<figure><svg viewBox="0 0 400 225" style="color:var(--ink)" role="img" aria-label="TLC plate with Rf measurement"><rect x="20" y="16" width="130" height="176" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><line x1="20" y1="165" x2="150" y2="165" stroke="var(--ink)" stroke-width="1" stroke-dasharray="4 3"/><text x="156" y="168" font-size="9.5" text-anchor="start" fill="var(--muted)">baseline (pencil)</text><line x1="20" y1="45" x2="150" y2="45" stroke="var(--ink)" stroke-width="1" stroke-dasharray="4 3"/><text x="156" y="48" font-size="9.5" text-anchor="start" fill="var(--muted)">solvent front</text><ellipse cx="48" cy="130" rx="9" ry="6" fill="var(--phys)" fill-opacity=".75"/><ellipse cx="85" cy="83" rx="9" ry="6" fill="var(--org)" fill-opacity=".75"/><ellipse cx="85" cy="135" rx="9" ry="6" fill="var(--trap)" fill-opacity=".75"/><ellipse cx="122" cy="83" rx="9" ry="6" fill="var(--org)" fill-opacity=".75"/><text x="48" y="210" font-size="10.5" text-anchor="middle" fill="var(--ink)">A</text><text x="85" y="210" font-size="10.5" text-anchor="middle" fill="var(--ink)">mixture</text><text x="122" y="210" font-size="10.5" text-anchor="middle" fill="var(--ink)">B (std)</text><line x1="270" y1="165" x2="270" y2="83" stroke="var(--org)" stroke-width="2"/><text x="262" y="128" font-size="11" text-anchor="end" fill="var(--org)">b</text><line x1="300" y1="165" x2="300" y2="45" stroke="var(--ink)" stroke-width="2"/><text x="308" y="108" font-size="11" text-anchor="start" fill="var(--ink)">s</text><text x="250" y="24" font-size="11" text-anchor="start" fill="var(--ink)" font-weight="700">R</text><text x="260" y="28" font-size="8" text-anchor="start" fill="var(--ink)" font-weight="700">f</text><text x="272" y="24" font-size="11" text-anchor="start" fill="var(--ink)" font-weight="700">= b ÷ s</text><text x="250" y="190" font-size="10.5" text-anchor="start" fill="var(--ink)">= 82 ÷ 120 = 0.68</text><text x="250" y="204" font-size="9.5" text-anchor="start" fill="var(--muted)">(both from the baseline)</text></svg><figcaption>Measure both distances from the baseline to the <b>centre</b> of the spot and to the solvent front. R<sub>f</sub> has no units and is always below 1. The mixture contains B (same R<sub>f</sub> as the standard) and another compound with a lower R<sub>f</sub> (more polar on a polar plate, or less soluble in the solvent).</figcaption></figure>
<figure><svg viewBox="0 0 400 176" style="color:var(--ink)" role="img" aria-label="GLC trace with two peaks"><path d="M40 20 V150 H380" fill="none" stroke="var(--ink)" stroke-width="1.4"/><path d="M110.0,150.0 L112.0,150.0 L114.0,150.0 L116.0,150.0 L118.0,150.0 L120.0,150.0 L122.0,150.0 L124.0,150.0 L126.0,150.0 L128.0,149.9 L130.0,149.6 L132.0,149.1 L134.0,147.9 L136.0,145.6 L138.0,141.5 L140.0,135.5 L142.0,127.3 L144.0,117.9 L146.0,109.0 L148.0,102.4 L150.0,100.0 L152.0,102.4 L154.0,109.0 L156.0,117.9 L158.0,127.3 L160.0,135.5 L162.0,141.5 L164.0,145.6 L166.0,147.9 L168.0,149.1 L170.0,149.6 L172.0,149.9 L174.0,150.0 L176.0,150.0 L178.0,150.0 L180.0,150.0 L182.0,150.0 L184.0,150.0 L186.0,150.0 L188.0,150.0 L190.0,150.0" fill="var(--phys)" fill-opacity=".3" stroke="var(--phys)" stroke-width="2"/><path d="M210.0,150.0 L212.0,150.0 L214.0,150.0 L216.0,150.0 L218.0,149.9 L220.0,149.8 L222.0,149.6 L224.0,149.1 L226.0,148.2 L228.0,146.5 L230.0,143.8 L232.0,139.5 L234.0,133.1 L236.0,124.4 L238.0,113.2 L240.0,100.1 L242.0,85.9 L244.0,72.1 L246.0,60.5 L248.0,52.7 L250.0,50.0 L252.0,52.7 L254.0,60.5 L256.0,72.1 L258.0,85.9 L260.0,100.1 L262.0,113.2 L264.0,124.4 L266.0,133.1 L268.0,139.5 L270.0,143.8 L272.0,146.5 L274.0,148.2 L276.0,149.1 L278.0,149.6 L280.0,149.8 L282.0,149.9 L284.0,150.0 L286.0,150.0 L288.0,150.0 L290.0,150.0" fill="var(--trap)" fill-opacity=".3" stroke="var(--trap)" stroke-width="2"/><text x="150" y="166" font-size="10.5" text-anchor="middle" fill="var(--ink)">t₁</text><text x="250" y="166" font-size="10.5" text-anchor="middle" fill="var(--ink)">t₂</text><text x="340" y="166" font-size="10.5" text-anchor="middle" fill="var(--ink)">time →</text><text x="150" y="88" font-size="10" text-anchor="middle" fill="var(--phys)">smaller area</text><text x="250" y="38" font-size="10" text-anchor="middle" fill="var(--trap)">larger area</text><text x="46" y="16" font-size="10" text-anchor="start" fill="var(--muted)">detector signal</text></svg><figcaption>Each peak is one component. The retention time identifies it (compare with standards under identical conditions); the <b>area</b> gives its proportion. For GLC and HPLC, keep column, temperature and flow rate constant.</figcaption></figure>`},
{h:"Splitting: the n + 1 rule, drawn", body:`
<figure><svg viewBox="0 0 400 150" style="color:var(--ink)" role="img" aria-label="Splitting patterns singlet doublet triplet quartet with relative heights"><line x1="55.0" y1="95" x2="55.0" y2="75" stroke="var(--org)" stroke-width="3" stroke-linecap="round"/><line x1="21" y1="95" x2="89" y2="95" stroke="var(--ink)" stroke-width="1.4"/><text x="55" y="111" font-size="11.5" text-anchor="middle" fill="var(--ink)" font-weight="700">singlet</text><text x="55" y="125" font-size="10" text-anchor="middle" fill="var(--muted)">0 H on neighbour</text><text x="55" y="139" font-size="10" text-anchor="middle" fill="var(--muted)">ratio 1</text><line x1="144.5" y1="95" x2="144.5" y2="75" stroke="var(--org)" stroke-width="3" stroke-linecap="round"/><line x1="155.5" y1="95" x2="155.5" y2="75" stroke="var(--org)" stroke-width="3" stroke-linecap="round"/><line x1="116" y1="95" x2="184" y2="95" stroke="var(--ink)" stroke-width="1.4"/><text x="150" y="111" font-size="11.5" text-anchor="middle" fill="var(--ink)" font-weight="700">doublet</text><text x="150" y="125" font-size="10" text-anchor="middle" fill="var(--muted)">1 H</text><text x="150" y="139" font-size="10" text-anchor="middle" fill="var(--muted)">ratio 1:1</text><line x1="234.0" y1="95" x2="234.0" y2="75" stroke="var(--org)" stroke-width="3" stroke-linecap="round"/><line x1="245.0" y1="95" x2="245.0" y2="55" stroke="var(--org)" stroke-width="3" stroke-linecap="round"/><line x1="256.0" y1="95" x2="256.0" y2="75" stroke="var(--org)" stroke-width="3" stroke-linecap="round"/><line x1="211" y1="95" x2="279" y2="95" stroke="var(--ink)" stroke-width="1.4"/><text x="245" y="111" font-size="11.5" text-anchor="middle" fill="var(--ink)" font-weight="700">triplet</text><text x="245" y="125" font-size="10" text-anchor="middle" fill="var(--muted)">2 H</text><text x="245" y="139" font-size="10" text-anchor="middle" fill="var(--muted)">ratio 1:2:1</text><line x1="323.5" y1="95" x2="323.5" y2="75" stroke="var(--org)" stroke-width="3" stroke-linecap="round"/><line x1="334.5" y1="95" x2="334.5" y2="35" stroke="var(--org)" stroke-width="3" stroke-linecap="round"/><line x1="345.5" y1="95" x2="345.5" y2="35" stroke="var(--org)" stroke-width="3" stroke-linecap="round"/><line x1="356.5" y1="95" x2="356.5" y2="75" stroke="var(--org)" stroke-width="3" stroke-linecap="round"/><line x1="306" y1="95" x2="374" y2="95" stroke="var(--ink)" stroke-width="1.4"/><text x="340" y="111" font-size="11.5" text-anchor="middle" fill="var(--ink)" font-weight="700">quartet</text><text x="340" y="125" font-size="10" text-anchor="middle" fill="var(--muted)">3 H</text><text x="340" y="139" font-size="10" text-anchor="middle" fill="var(--muted)">ratio 1:3:3:1</text></svg><figcaption>A signal is split into (n + 1) lines by n equivalent H on the <b>adjacent</b> carbon. The line heights follow Pascal’s triangle.</figcaption></figure>
<ol class="steps"><li>Count the H on the carbon <b>next to</b> the one being looked at.</li><li>Skip O–H and N–H neighbours (no splitting).</li><li>Same-group H do not split each other (the three H of a CH₃ are equivalent).</li></ol>`},
{h:"Worked ¹H NMR interpretations", body:`
<div class="tw"><table><tr><th>Compound</th><th>δ / ppm</th><th>Area</th><th>Splitting</th><th>Assignment</th></tr>
<tr><td rowspan="3"><b>Ethyl ethanoate</b><br>CH₃COOCH₂CH₃</td><td>≈ 1.2</td><td>3</td><td>triplet</td><td>CH₃ next to CH₂ (2 H neighbours)</td></tr>
<tr><td>≈ 2.0</td><td>3</td><td>singlet</td><td>CH₃ next to C=O, no H neighbours</td></tr>
<tr><td>≈ 4.1</td><td>2</td><td>quartet</td><td>OCH₂ next to CH₃ (3 H neighbours); high δ because of O</td></tr>
<tr><td rowspan="3"><b>Propan-2-ol</b><br>(CH₃)₂CHOH</td><td>≈ 1.2</td><td>6</td><td>doublet</td><td>two equivalent CH₃, each next to 1 H</td></tr>
<tr><td>≈ 4.0</td><td>1</td><td>multiplet (septet)</td><td>CH next to 6 H and O</td></tr>
<tr><td>variable (0.5–6)</td><td>1</td><td>singlet</td><td>O–H; disappears on D₂O shake</td></tr>
<tr><td rowspan="2"><b>Methylbenzene</b></td><td>≈ 2.3</td><td>3</td><td>singlet</td><td>CH₃ on the ring (no H neighbours)</td></tr>
<tr><td>≈ 7.2</td><td>5</td><td>multiplet</td><td>aromatic H</td></tr>
<tr><td rowspan="3"><b>Propanal</b><br>CH₃CH₂CHO</td><td>≈ 1.1</td><td>3</td><td>triplet</td><td>CH₃ next to CH₂</td></tr>
<tr><td>≈ 2.4</td><td>2</td><td>multiplet</td><td>CH₂ next to C=O; split by CH₃ and CHO</td></tr>
<tr><td>≈ 9.8</td><td>1</td><td>triplet</td><td>aldehyde H next to CH₂</td></tr></table></div>
<ol class="steps"><li>Count peaks → number of H environments.</li><li>Divide areas to the simplest ratio → H in each environment.</li><li>Match δ to the Data Booklet.</li><li>Use the splitting to find neighbours; assemble the fragments.</li></ol>`},
{h:"¹³C: counting environments", body:`
<div class="tw"><table><tr><th>Molecule</th><th>Peaks</th><th>Reason</th></tr>
<tr><td>propane</td><td>2</td><td>two CH₃ equivalent, one CH₂</td></tr>
<tr><td>but-1-ene</td><td>4</td><td>no symmetry</td></tr>
<tr><td>propan-1-ol / propan-2-ol</td><td>3 / 2</td><td>propan-2-ol: the two CH₃ are equivalent</td></tr>
<tr><td>2-methylpropan-2-ol</td><td>2</td><td>three equivalent CH₃ and one C–OH</td></tr>
<tr><td>pentan-3-one</td><td>3</td><td>two CH₃ equivalent, two CH₂ equivalent, C=O</td></tr>
<tr><td>ethyl ethanoate</td><td>4</td><td>CH₃, C=O, OCH₂, CH₃ (all different)</td></tr>
<tr><td>benzene / methylbenzene</td><td>1 / 5</td><td>methylbenzene: CH₃, C1, two C2/C6, two C3/C5, C4 (3 ring peaks + C1 + CH₃ = 5)</td></tr>
<tr><td>1,4-dimethylbenzene / 1,2-dimethylbenzene</td><td>3 / 4</td><td>symmetry</td></tr></table></div>`},
{h:"Combined strategy for unknowns", body:`
<div class="tw"><table><tr><th>Step</th><th>Technique</th><th>What it gives</th></tr>
<tr><td>1</td><td>Mass spectrum</td><td>M<sub>r</sub> from M⁺; number of C ≈ (M+1 height ÷ M height) × 100 ÷ 1.1; M+2 in ratio 3 : 1 → Cl, 1 : 1 → Br; fragment losses (−15 CH₃, −29 C₂H₅/CHO, −45 COOH)</td></tr>
<tr><td>2</td><td>IR</td><td>C=O ≈ 1680–1750; O–H (alcohol) 3200–3600 broad; O–H (acid) 2500–3300 very broad; N–H 3300–3500; C≡N 2200–2280</td></tr>
<tr><td>3</td><td>¹³C NMR</td><td>number of carbon environments (symmetry); C=O (190–220 ketone/aldehyde, 160–185 acid/ester); arene C at 110–160</td></tr>
<tr><td>4</td><td>¹H NMR</td><td>H environments, ratio, neighbours (n + 1); D₂O removes O–H and N–H</td></tr>
<tr><td>5</td><td>Chemical tests</td><td>confirm groups (2,4-DNPH, Tollens’, Na₂CO₃…)</td></tr></table></div>
<div class="call trap"><b class="t">Exam trap</b>Say <b>which</b> proton gives each peak and <b>why</b> its shift and splitting fit (“CH₂ adjacent to CH₃ with three H gives a quartet at 4.1, deshielded by O”). The unit is ppm, the reference is TMS (δ = 0), and solvents are deuterated (CDCl₃) or the solvent peak would swamp the spectrum.</div>`}
],
problems:[
{id:"30.1",skill:"data",diff:1,marks:4,q:`<p>On a silica TLC plate the solvent front moved 8.0 cm. Spot A moved 2.0 cm and spot B 6.4 cm.</p><p>(a) Calculate R<sub>f</sub> for each. (b) Which compound is more polar? Explain in terms of the stationary and mobile phases.</p>`,
hints:["R<sub>f</sub> = spot distance / solvent distance.","Silica is polar."],
sol:`<p>(a) A 0.25, B 0.80 <span class="mk">[2]</span></p><p>(b) A <span class="mk">[1]</span>: it is adsorbed more strongly by the polar silica and is less soluble in the mobile phase, so it moves less <span class="mk">[1]</span>.</p>`},
{id:"30.2",skill:"plan",diff:1,marks:3,q:`<p>Explain why, in TLC: (a) the baseline is drawn in pencil; (b) the solvent level is below the baseline; (c) the tank has a lid.</p>`,
hints:["Each step protects the result from one specific error."],
sol:`<p>(a) Pencil (graphite) does not dissolve in the solvent and run <span class="mk">[1]</span> (b) Otherwise the spots dissolve into the solvent in the tank <span class="mk">[1]</span> (c) The atmosphere is saturated with solvent vapour, so solvent does not evaporate from the plate <span class="mk">[1]</span>.</p>`},
{id:"30.3",skill:"data",diff:2,marks:4,q:`<p>A GLC chromatogram of a fuel mixture has three peaks with areas 2.4 cm² (hexane), 4.8 cm² (heptane) and 0.8 cm² (octane). The stationary phase is a non-polar liquid.</p><p>(a) Calculate the percentage of each. (b) Put them in order of retention time and explain.</p>`,
hints:["Total area = 8.0 cm².","Larger molecules: stronger interactions with the non-polar stationary phase, and higher boiling points."],
sol:`<p>(a) hexane 30%, heptane 60%, octane 10% <span class="mk">[2]</span></p><p>(b) hexane &lt; heptane &lt; octane <span class="mk">[1]</span>: larger molecules have stronger id–id forces with the stationary phase and are less volatile, so they stay in the column longer <span class="mk">[1]</span>.</p>`},
{id:"30.4",skill:"data",diff:2,marks:3,q:`<p>How many peaks appear in the ¹³C NMR spectrum of: (a) propan-2-ol; (b) methylbenzene; (c) 1,4-dimethylbenzene; (d) ethyl ethanoate; (e) 2-methylpropan-2-ol; (f) butanone?</p>`,
hints:["Use symmetry. In methylbenzene, ring carbons 2 and 6 are equivalent, as are 3 and 5."],
sol:`<p>(a) 2 (b) 5 (c) 3 (d) 4 (e) 2 (f) 4 <span class="mk">[3]</span> (two correct per mark)</p>`},
{id:"30.5",skill:"data",diff:2,marks:3,q:`<p>Two isomers have formula C₃H₆O. Isomer X has ¹³C peaks at δ 30 and 207. Isomer Y has ¹³C peaks at δ 6, 37 and 203. Identify X and Y and explain.</p>`,
hints:["Peaks near 200 mean an aldehyde or ketone C=O. Count environments."],
sol:`<p>X: propanone, CH₃COCH₃: only two environments (two equivalent CH₃ at 30; C=O at 207) <span class="mk">[1]</span> <span class="mk">[1]</span>. Y: propanal, CH₃CH₂CHO: three environments <span class="mk">[1]</span>.</p>`},
{id:"30.6",skill:"data",diff:2,marks:5,q:`<p>Predict the high-resolution ¹H NMR spectrum (number of peaks, relative areas, splitting, approximate δ) of: (a) chloroethane; (b) propan-2-ol; (c) ethyl ethanoate.</p>`,
hints:["Count neighbours on adjacent carbons only.","The OH proton is a singlet."],
sol:`<p>(a) CH₃ triplet 3H, δ ≈1.5; CH₂Cl quartet 2H, δ ≈3.5 <span class="mk">[1]</span></p><p>(b) (CH₃)₂ doublet 6H, δ ≈1.2; CH multiplet (septet) 1H, δ ≈4.0; OH singlet 1H <span class="mk">[2]</span></p><p>(c) CH₃CO singlet 3H, δ ≈2.0; OCH₂ quartet 2H, δ ≈4.1; CH₃ triplet 3H, δ ≈1.2 <span class="mk">[2]</span></p>`},
{id:"30.7",skill:"recall",diff:1,marks:4,q:`<p>(a) Give three reasons why TMS is used as the reference in NMR. (b) Why is CDCl₃ used as the solvent for ¹H NMR, rather than CHCl₃?</p>`,
hints:["Think about its peak, its chemistry and removing it afterwards."],
sol:`<p>(a) Any three: single strong peak (12 equivalent H); peak at a position (δ 0) away from almost all others; inert; volatile/easily removed; non-toxic <span class="mk">[3]</span></p><p>(b) CDCl₃ has no ¹H, so the solvent gives no peak to obscure the sample’s peaks <span class="mk">[1]</span></p>`},
{id:"30.8",skill:"data",diff:2,marks:2,q:`<p>The ¹H NMR spectrum of an unknown has a singlet at δ 2.6. After shaking the sample with D₂O, this peak disappears. Explain what this shows.</p>`,
hints:["Which protons exchange with deuterium?"],
sol:`<p>The proton is on O or N (–OH or –NH) <span class="mk">[1]</span>; it exchanges with D from D₂O and D does not absorb in this region, so the peak disappears <span class="mk">[1]</span>.</p>`},
{id:"30.9",skill:"data",diff:3,marks:4,q:`<p>An ester has molecular formula C₃H₆O₂. Its ¹H NMR spectrum shows only two peaks, both singlets, at δ 2.0 (3H) and δ 3.7 (3H). Identify the ester, and explain each peak. Predict how the spectrum of its isomer ethyl methanoate would differ.</p>`,
hints:["Two CH₃ groups with no neighbours.","Ethyl methanoate has an H on the C=O carbon."],
sol:`<p>Methyl ethanoate, CH₃COOCH₃ <span class="mk">[1]</span>. δ 2.0: CH₃ next to C=O, no adjacent H → singlet; δ 3.7: CH₃ on O, no adjacent H → singlet <span class="mk">[1]</span>.</p><p>Ethyl methanoate HCOOCH₂CH₃: three peaks: singlet 1H δ ≈8 (HCOO), quartet 2H δ ≈4.2, triplet 3H δ ≈1.3 <span class="mk">[2]</span>.</p>`},
{id:"30.10",skill:"data",diff:3,marks:5,q:`<p>Compound K, C₄H₈O, has a strong IR absorption at 1715 cm⁻¹ and no broad band at 3200–3600 cm⁻¹. Its ¹H NMR spectrum: δ 1.0 (triplet, 3H); δ 2.1 (singlet, 3H); δ 2.4 (quartet, 2H). It gives no silver mirror with Tollens’ reagent.</p><p>Identify K, explaining how each piece of evidence is used, and predict the number of peaks in its ¹³C NMR spectrum.</p>`,
hints:["1715: C=O. No O–H. Tollens’ negative: not an aldehyde.","Triplet + quartet = ethyl; the CH₂ is next to C=O (δ 2.4)."],
sol:`<p>C=O present, no O–H; Tollens’ negative so a ketone <span class="mk">[1]</span>. Triplet 3H + quartet 2H: CH₃CH₂– group <span class="mk">[1]</span>; CH₂ at 2.4 is next to C=O <span class="mk">[1]</span>; singlet 3H at 2.1: CH₃ next to C=O with no neighbouring H <span class="mk">[1]</span>. K = butanone, CH₃COCH₂CH₃; four ¹³C peaks <span class="mk">[1]</span>.</p>`},
{id:"30.11",skill:"data",diff:3,marks:4,q:`<p>Two isomers, C₈H₁₀, both contain a benzene ring.</p><p>Isomer 1: δ 7.2 (5H, multiplet), 2.6 (2H, quartet), 1.2 (3H, triplet).<br>Isomer 2: δ 7.0 (4H, singlet), 2.3 (6H, singlet).</p><p>Identify both isomers.</p>`,
hints:["5 aromatic H means a monosubstituted ring.","4 equivalent aromatic H and 6 equivalent CH₃ H suggests high symmetry."],
sol:`<p>Isomer 1: ethylbenzene, C₆H₅CH₂CH₃ (5 ring H; CH₂ next to ring, quartet; CH₃ triplet) <span class="mk">[2]</span>. Isomer 2: 1,4-dimethylbenzene (four equivalent ring H; two equivalent CH₃ next to ring, no neighbours) <span class="mk">[2]</span>.</p>`},
{id:"30.12",skill:"data",diff:3,marks:6,q:`<p>Compound W contains C 54.5%, H 9.1%, O 36.4% by mass. Its mass spectrum has M⁺ at m/e 88. IR: strong peak at 1740 cm⁻¹, no broad O–H. ¹H NMR: δ 1.1 (triplet, 3H); 2.3 (quartet, 2H); 3.7 (singlet, 3H).</p><p>(a) Find the empirical and molecular formula. (b) Identify W, explaining the NMR evidence. (c) Name the products of its alkaline hydrolysis.</p>`,
hints:["Divide % by A<sub>r</sub>, then by the smallest.","An ester. Which side of the C=O is the ethyl group on? Look at the δ of the CH₂."],
sol:`<p>(a) C 4.54 : H 9.1 : O 2.28 → C₂H₄O <span class="mk">[1]</span>; M<sub>r</sub> 44 × 2 = 88 → C₄H₈O₂ <span class="mk">[1]</span></p><p>(b) 1740 with no O–H: ester <span class="mk">[1]</span>. Ethyl group (triplet + quartet); CH₂ at 2.3 is next to C=O, not O <span class="mk">[1]</span>; CH₃ singlet at 3.7 is on O <span class="mk">[1]</span>. W = methyl propanoate, CH₃CH₂COOCH₃.</p><p>(c) Sodium propanoate and methanol <span class="mk">[1]</span></p>`}
]
});
