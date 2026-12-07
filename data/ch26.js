A2.chapters.push({
id:"ch26", book:26, title:"Carboxylic acids and their derivatives", syl:"32.1 · 33.1–33.3", group:"Organic",
blurb:"Relative acidities, two oxidisable acids, and acyl chlorides: how to make them, what they react with, the addition–elimination mechanism, and why they hydrolyse so easily.",
notes:[
{h:"Acid strength: a story about where the negative charge goes", body:`
<div class="tw"><table><tr><th>Compound</th><th>pK<sub>a</sub></th><th>Conjugate base and its stability</th></tr>
<tr><td>Cl₃CCOOH</td><td>0.65</td><td>Three electron-withdrawing Cl spread the charge most</td></tr>
<tr><td>Cl₂CHCOOH</td><td>1.29</td><td></td></tr>
<tr><td>ClCH₂COOH</td><td>2.86</td><td></td></tr>
<tr><td>HCOOH</td><td>3.75</td><td>No electron-donating alkyl group</td></tr>
<tr><td>CH₃COOH</td><td>4.76</td><td>Charge delocalised over <b>two</b> O atoms (both C–O bonds equal)</td></tr>
<tr><td>C₆H₅OH</td><td>10.0</td><td>Charge partly delocalised into the ring</td></tr>
<tr><td>C₂H₅OH</td><td>≈16</td><td>Charge on one O, intensified by the ethyl group</td></tr></table></div>
<ul><li><b>Carboxylic acid &gt; phenol &gt; water &gt; alcohol.</b> The more the negative charge of the anion is spread out (delocalised or pulled away by electronegative atoms), the more the <b>anion is stabilised</b> and the <b>O–H bond weakened</b>, so <b>H⁺ is more easily lost</b>. (Mark schemes award a separate mark for linking anion stability to loss of H⁺.)</li>
<li><b>Chlorine substitution:</b> Cl is electronegative and withdraws electron density through the σ bonds (negative inductive effect). More Cl atoms, and Cl <b>closer</b> to –COOH, give a stronger acid: 2-chlorobutanoic (2.86) &gt; 3-chlorobutanoic (4.05) &gt; 4-chlorobutanoic (4.52).</li>
<li><b>Alkyl groups</b> donate electron density, so ethanoic acid is weaker than methanoic acid.</li></ul>
<div class="call lens"><b class="t">Physics lens</b>Spreading a fixed charge over a larger region lowers its self-energy (think of a charged conductor: energy ∝ Q²/C). A delocalised anion is a lower-energy anion.</div>
<div class="call key"><b class="t">Test to separate them</b>Carboxylic acids fizz with Na₂CO₃ or NaHCO₃ (CO₂). Phenols dissolve in NaOH but do <b>not</b> fizz with carbonate. Alcohols do neither (but all three fizz with Na metal).</div>`},
{h:"Two carboxylic acids that can be oxidised", body:`
<ul><li><b>Methanoic acid</b>, HCOOH, contains an H–C=O group (it is also an aldehyde). It is oxidised to CO₂ and H₂O by Tollens’ reagent (silver mirror), Fehling’s solution (red precipitate), acidified KMnO₄ (purple → colourless) or acidified K₂Cr₂O₇ (orange → green). HCOOH + [O] → CO₂ + H₂O.</li>
<li><b>Ethanedioic acid</b>, HOOC–COOH, is oxidised by <b>warm acidified KMnO₄</b> to CO₂: (COOH)₂ + [O] → 2CO₂ + H₂O. Ionic form: 2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O.</li>
<li>Other carboxylic acids (ethanoic acid etc.) are not oxidised further.</li></ul>
<p><b>Benzoic acid</b> is made by refluxing an alkylbenzene with hot alkaline KMnO₄, then adding dilute acid.</p>`},
{h:"Making acyl chlorides", body:`
<div class="eq">CH₃COOH + PCl₅ → CH₃COCl + POCl₃ + HCl &nbsp;&nbsp; (room temperature, steamy fumes)</div>
<div class="eq">3CH₃COOH + PCl₃ → 3CH₃COCl + H₃PO₃ &nbsp;&nbsp; (heat)</div>
<div class="eq">CH₃COOH + SOCl₂ → CH₃COCl + SO₂ + HCl &nbsp;&nbsp; (by-products are gases, so the acyl chloride is easy to purify)</div>
<p>The whole –OH is replaced by –Cl. Examiners note students forgetting that the OH group is lost.</p>`},
{h:"Reactions of acyl chlorides (all at room temperature)", body:`
<div class="tw"><table><tr><th>With</th><th>Product</th><th>Equation (ethanoyl chloride)</th></tr>
<tr><td>Water</td><td>Carboxylic acid + HCl (steamy fumes, vigorous)</td><td>CH₃COCl + H₂O → CH₃COOH + HCl</td></tr>
<tr><td>Alcohol</td><td>Ester + HCl</td><td>CH₃COCl + C₂H₅OH → CH₃COOC₂H₅ + HCl</td></tr>
<tr><td>Phenol</td><td>Phenyl ester + HCl</td><td>CH₃COCl + C₆H₅OH → CH₃COOC₆H₅ + HCl</td></tr>
<tr><td>Ammonia</td><td>Primary amide (+ NH₄Cl if NH₃ in excess)</td><td>CH₃COCl + 2NH₃ → CH₃CONH₂ + NH₄Cl</td></tr>
<tr><td>Primary amine</td><td>Secondary (N-substituted) amide</td><td>CH₃COCl + CH₃NH₂ → CH₃CONHCH₃ + HCl</td></tr>
<tr><td>Secondary amine</td><td>Tertiary amide</td><td>CH₃COCl + (CH₃)₂NH → CH₃CON(CH₃)₂ + HCl</td></tr></table></div>
<p>Phenyl benzoate: C₆H₅COCl + C₆H₅OH → C₆H₅COOC₆H₅ + HCl.</p>
<div class="call key"><b class="t">Why use an acyl chloride rather than the acid to make an ester?</b>The reaction is fast at room temperature, needs no catalyst, and is not reversible, so the yield is higher. Phenols only form esters this way.</div>`},
{h:"Mechanism: nucleophilic addition–elimination", body:`
<p>Example: CH₃COCl + CH₃OH. The same pattern works for H₂O, NH₃ and amines.</p>
<ol class="steps"><li>Show C<sup>δ+</sup>=O<sup>δ−</sup> and C<sup>δ+</sup>–Cl<sup>δ−</sup>. The carbonyl carbon is very δ+ because it is bonded to two electronegative atoms (O and Cl).</li>
<li><b>Addition:</b> a lone pair on the O of CH₃OH attacks the carbonyl C; at the same time the C=O π bond breaks, its electrons moving onto O. Tetrahedral intermediate: O⁻ on one side, ⁺O(H)CH₃ on the other.</li>
<li><b>Elimination:</b> the lone pair on O⁻ reforms C=O, and the C–Cl bond breaks, its electrons going to Cl (Cl⁻ leaves).</li>
<li>Cl⁻ (or another molecule) removes H⁺ from the positively charged O, giving the ester and HCl.</li></ol>
<div class="call trap"><b class="t">Exam trap</b>Mark the δ+ and δ− on C=O (examiner reports repeatedly note it missing). Arrows start from the lone pair (not from the atom symbol) and from the middle of the bond being broken.</div>`},
{h:"Ease of hydrolysis: acyl chloride &gt; alkyl chloride &gt; aryl chloride", body:`
<div class="tw"><table><tr><th>Compound</th><th>Conditions needed</th><th>Why</th></tr>
<tr><td>CH₃COCl</td><td>Cold water, instantly</td><td>Carbonyl C bonded to O and Cl: very large δ+; planar so easy to attack; the C=O allows addition first</td></tr>
<tr><td>CH₃CH₂Cl</td><td>Hot aqueous NaOH, slowly</td><td>Smaller δ+ (only Cl attached)</td></tr>
<tr><td>C₆H₅Cl</td><td>No reaction under normal conditions</td><td>C–Cl has partial double-bond character (Cl lone pair overlaps with the ring) so it is stronger; π cloud repels nucleophiles</td></tr></table></div>`},
{h:"Addition–elimination drawn out", body:`
<figure><svg viewBox="0 0 400 330" style="color:var(--ink)" role="img" aria-label="Nucleophilic addition-elimination of ethanoyl chloride with water"><defs><marker id="mk_ae" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1L10 5L0 9z" fill="var(--org)"/></marker><marker id="ma_ae" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1L10 5L0 9z" fill="var(--ink)"/></marker></defs><text x="8" y="16" font-size="12" text-anchor="start" fill="var(--ink)" font-weight="700">Addition–elimination: CH₃COCl + H₂O (any Nu–H)</text><text x="8" y="36" font-size="10" text-anchor="start" fill="var(--muted)">Step 1: addition</text><text x="110" y="105" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">C</text><line x1="100" y1="100" x2="80" y2="100" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="62" y="105" font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">CH₃</text><line x1="120" y1="100" x2="140" y2="100" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="156" y="105" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">Cl</text><line x1="107" y1="91" x2="107" y2="76" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><line x1="113" y1="91" x2="113" y2="76" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="110" y="70" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">O</text><text x="134" y="74" font-size="10" text-anchor="middle" fill="var(--phys)">δ−</text><text x="92" y="88" font-size="10" text-anchor="middle" fill="var(--phys)">δ+</text><circle cx="110" cy="155" r="1.7" fill="var(--ink)"/><circle cx="110" cy="161" r="1.7" fill="var(--ink)"/><text x="110" y="172" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">H₂O</text><path d="M110 150 Q80 132 100 114" fill="none" stroke="var(--org)" stroke-width="1.8" marker-end="url(#mk_ae)"/><path d="M110 82 Q138 66 128 80" fill="none" stroke="var(--org)" stroke-width="1.8" marker-end="url(#mk_ae)"/><line x1="188" y1="100" x2="230" y2="100" stroke="var(--ink)" stroke-width="1.6" marker-end="url(#ma_ae)"/><text x="310" y="105" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">C</text><line x1="300" y1="100" x2="280" y2="100" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="262" y="105" font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">CH₃</text><line x1="320" y1="100" x2="340" y2="100" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="356" y="105" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">Cl</text><line x1="310" y1="91" x2="310" y2="76" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="310" y="70" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">O⁻</text><line x1="310" y1="109" x2="310" y2="126" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="310" y="142" font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">⁺OH₂</text><text x="8" y="206" font-size="10" text-anchor="start" fill="var(--muted)">Step 2: elimination</text><text x="110" y="275" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">C</text><line x1="100" y1="270" x2="80" y2="270" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="62" y="275" font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">CH₃</text><line x1="120" y1="270" x2="140" y2="270" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="156" y="275" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">Cl</text><line x1="110" y1="261" x2="110" y2="246" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="110" y="240" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">O⁻</text><line x1="110" y1="279" x2="110" y2="296" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="110" y="312" font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">⁺OH₂</text><path d="M110 226 Q70 242 102 260" fill="none" stroke="var(--org)" stroke-width="1.8" marker-end="url(#mk_ae)"/><path d="M124 270 Q138 250 152 264" fill="none" stroke="var(--org)" stroke-width="1.8" marker-end="url(#mk_ae)"/><line x1="188" y1="270" x2="230" y2="270" stroke="var(--ink)" stroke-width="1.6" marker-end="url(#ma_ae)"/><text x="300" y="262" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">CH₃COOH + HCl</text><text x="300" y="282" font-size="9.6" text-anchor="middle" fill="var(--muted)">(proton lost from ⁺OH₂)</text></svg><figcaption>Step 1: lone pair on the nucleophile attacks the δ+ carbon while the C=O π pair moves onto O (tetrahedral intermediate). Step 2: the O⁻ lone pair re-forms C=O and the C–Cl pair leaves with Cl⁻. The same pattern works for ROH (ester), NH₃ (amide) and R′NH₂ (N-substituted amide).</figcaption></figure>
<div class="tw"><table><tr><th>Nucleophile</th><th>Product with CH₃COCl</th><th>Observation / notes</th></tr>
<tr><td>H₂O</td><td>CH₃COOH + HCl</td><td>vigorous at room temperature, steamy fumes of HCl</td></tr>
<tr><td>CH₃CH₂OH</td><td>CH₃COOCH₂CH₃ + HCl</td><td>vigorous; no catalyst, no heat</td></tr>
<tr><td>C₆H₅OH (as phenoxide, with NaOH)</td><td>CH₃COOC₆H₅</td><td>phenol is a weaker nucleophile; the phenoxide ion works</td></tr>
<tr><td>NH₃ (conc.)</td><td>CH₃CONH₂ + NH₄Cl</td><td>second NH₃ takes the HCl</td></tr>
<tr><td>CH₃NH₂</td><td>CH₃CONHCH₃ + CH₃NH₃⁺Cl⁻</td><td>N-methylethanamide</td></tr></table></div>
<div class="call key"><b class="t">Must know</b>Why the acyl carbon is so reactive: bonded to <b>two</b> electronegative atoms (O and Cl), so strongly δ+; Cl⁻ is a good leaving group; the carbonyl π bond gives the nucleophile an easy route in. Acyl chlorides are used to make esters and amides because the reaction is fast, complete and irreversible.</div>`},
{h:"Acid strength with pK<sub>a</sub> values", body:`
<div class="tw"><table><tr><th>Species</th><th>pK<sub>a</sub> (approx.)</th><th>Reason for position</th></tr>
<tr><td>CCl₃COOH</td><td>0.7</td><td>three Cl withdraw electrons: carboxylate charge spread out, strongly stabilised</td></tr>
<tr><td>CHCl₂COOH</td><td>1.3</td><td>two Cl</td></tr>
<tr><td>CH₂ClCOOH</td><td>2.9</td><td>one Cl; effect falls with distance (2-chlorobutanoic stronger than 3-chlorobutanoic)</td></tr>
<tr><td>HCOOH</td><td>3.8</td><td>H, no electron-donating group</td></tr>
<tr><td>C₆H₅COOH</td><td>4.2</td><td>ring delocalisation spreads some charge</td></tr>
<tr><td>CH₃COOH</td><td>4.8</td><td>CH₃ donates e⁻: charge on COO⁻ intensified, anion less stable</td></tr>
<tr><td>C₆H₅OH</td><td>10</td><td>charge delocalised into ring but sits mainly on O; no second O to share it</td></tr>
<tr><td>CH₃CH₂OH</td><td>≈ 16</td><td>alkyl group donates; O⁻ localised, not stabilised</td></tr></table></div>
<ol class="steps"><li>Write the conjugate base.</li><li>Decide whether the group <b>withdraws</b> or <b>donates</b> electrons.</li><li>Say: charge on the anion is <b>dispersed / delocalised</b> (more stable) or <b>intensified</b> (less stable).</li><li>More stable anion → equilibrium shifts right → stronger acid, larger K<sub>a</sub>, lower pK<sub>a</sub>.</li></ol>
<div class="call trap"><b class="t">Exam trap</b>Say “electron-withdrawing / donating <b>group</b>” and “<b>anion</b> stabilised”, not “the acid is more stable”. In carboxylate both C–O bonds are equal (delocalised over O–C–O), unlike alkoxide.</div>`},
{h:"Esters: making and breaking", body:`
<div class="tw"><table><tr><th></th><th>Esterification</th><th>Acid hydrolysis</th><th>Alkaline hydrolysis</th></tr>
<tr><td>Reagents</td><td>RCOOH + R′OH, conc. H₂SO₄ catalyst, heat</td><td>dilute H₂SO₄ (or HCl), reflux</td><td>NaOH(aq), reflux</td></tr>
<tr><td>Products</td><td>ester + H₂O</td><td>acid + alcohol</td><td>carboxylate salt + alcohol</td></tr>
<tr><td>Extent</td><td>reversible, equilibrium</td><td>reversible</td><td><b>irreversible</b>, goes to completion (carboxylate cannot be attacked by alcohol)</td></tr>
<tr><td>Drive it</td><td>excess alcohol or remove water</td><td>excess water</td><td>acidify to get the acid</td></tr></table></div>
<div class="tw"><table><tr><th>Distinguish</th><th>Test</th><th>Result</th></tr>
<tr><td>Carboxylic acid</td><td>Na₂CO₃(aq)</td><td>CO₂ fizzing (phenol and alcohol do not)</td></tr>
<tr><td>Phenol</td><td>Br₂(aq)</td><td>white precipitate, decolourised</td></tr>
<tr><td>Alcohol</td><td>Na(s)</td><td>H₂, with no CO₂ with Na₂CO₃</td></tr>
<tr><td>Acyl chloride</td><td>H₂O</td><td>steamy fumes of HCl at room temperature</td></tr></table></div>`}
],
problems:[
{id:"26.1",skill:"explain",diff:2,marks:4,q:`<p>Arrange in order of increasing acid strength and explain: ethanol, phenol, ethanoic acid, chloroethanoic acid.</p>`,
hints:["Ask how stable each anion is.","Two different effects make the acids strong: delocalisation and electron withdrawal."],
sol:`<p>ethanol &lt; phenol &lt; ethanoic acid &lt; chloroethanoic acid <span class="mk">[1]</span>.</p><p>Ethoxide: alkyl group donates electrons, charge concentrated on O, unstable <span class="mk">[1]</span>. Phenoxide: charge partly delocalised into the ring <span class="mk">[1]</span>. Ethanoate: charge delocalised over two O atoms; in chloroethanoate the electronegative Cl withdraws electron density, stabilising the anion further <span class="mk">[1]</span>.</p>`},
{id:"26.2",skill:"explain",diff:2,marks:3,q:`<p>pK<sub>a</sub> values: 2-chlorobutanoic acid 2.86; 3-chlorobutanoic acid 4.05; 4-chlorobutanoic acid 4.52; butanoic acid 4.82. Explain the trend.</p>`,
hints:["The inductive effect weakens with distance."],
sol:`<p>Cl is electron-withdrawing and stabilises the carboxylate ion by spreading its charge <span class="mk">[1]</span>. The effect acts through σ bonds and weakens with distance <span class="mk">[1]</span>, so the closer the Cl is to –COO⁻, the stronger the acid (lower pK<sub>a</sub>) <span class="mk">[1]</span>.</p>`},
{id:"26.3",skill:"apply",diff:2,marks:4,q:`<p>(a) Explain why methanoic acid gives a silver mirror with Tollens’ reagent but ethanoic acid does not. (b) Write an equation using [O]. (c) Describe a test that distinguishes ethanedioic acid from ethanoic acid.</p>`,
hints:["Draw HCOOH: what group is on the carbon?","Ethanedioic acid is oxidised to CO₂ by a familiar purple reagent when warm."],
sol:`<p>(a) Methanoic acid contains an H–C=O (aldehyde-like) group, so it is easily oxidised <span class="mk">[1]</span>. (b) HCOOH + [O] → CO₂ + H₂O <span class="mk">[1]</span></p><p>(c) Warm with acidified KMnO₄ <span class="mk">[1]</span>: ethanedioic acid decolourises it (and gives CO₂); ethanoic acid does not <span class="mk">[1]</span>.</p>`},
{id:"26.4",skill:"recall",diff:1,marks:4,q:`<p>Give three different reagents that convert propanoic acid into propanoyl chloride. Write a balanced equation for one of them and state which reagent makes purification easiest.</p>`,
hints:["Two phosphorus chlorides and one sulfur compound."],
sol:`<p>PCl₅; PCl₃ (with heat); SOCl₂ <span class="mk">[1]</span>. e.g. CH₃CH₂COOH + SOCl₂ → CH₃CH₂COCl + SO₂ + HCl <span class="mk">[2]</span>. SOCl₂: the other products are gases <span class="mk">[1]</span>.</p>`},
{id:"26.5",skill:"mech",diff:3,marks:5,q:`<p>Describe the mechanism of the reaction between ethanoyl chloride and ethanol. Name the mechanism and describe every curly arrow and the intermediate.</p>`,
hints:["Two stages are in the name.","The C=O breaks then reforms."],
sol:`<p>Nucleophilic addition–elimination <span class="mk">[1]</span>. δ+ on carbonyl C, δ− on O and Cl shown <span class="mk">[1]</span>. Lone pair on ethanol’s O attacks carbonyl C; C=O π electrons move to O <span class="mk">[1]</span>. Tetrahedral intermediate with O⁻ and ⁺O(H)C₂H₅ <span class="mk">[1]</span>. C=O reforms, Cl⁻ leaves, H⁺ lost giving CH₃COOC₂H₅ + HCl <span class="mk">[1]</span>.</p>`},
{id:"26.6",skill:"recall",diff:2,marks:5,q:`<p>Give the structural formula of the organic product when propanoyl chloride reacts with: (a) water; (b) methanol; (c) phenol; (d) ammonia; (e) ethylamine. State what you would see in (a).</p>`,
hints:["The acyl part CH₃CH₂CO– stays; the Cl is swapped for the nucleophile minus one H."],
sol:`<p>(a) CH₃CH₂COOH; steamy white fumes of HCl, vigorous reaction <span class="mk">[1]</span> (b) CH₃CH₂COOCH₃ <span class="mk">[1]</span> (c) CH₃CH₂COOC₆H₅ <span class="mk">[1]</span> (d) CH₃CH₂CONH₂ <span class="mk">[1]</span> (e) CH₃CH₂CONHCH₂CH₃ <span class="mk">[1]</span></p>`},
{id:"26.7",skill:"explain",diff:2,marks:4,q:`<p>Ethanoyl chloride, chloroethane and chlorobenzene are each added to water (with AgNO₃(aq) present to detect Cl⁻). Describe what you would see and explain the differences.</p>`,
hints:["Fastest, slow, none.","Size of δ+ on the carbon, and C–Cl bond strength."],
sol:`<p>Ethanoyl chloride: immediate white precipitate; chloroethane: precipitate slowly (on warming); chlorobenzene: no precipitate <span class="mk">[1]</span>.</p><p>In the acyl chloride the carbon is bonded to O and Cl, so it is strongly δ+ and readily attacked <span class="mk">[1]</span>; chloroethane’s carbon is less δ+ <span class="mk">[1]</span>; in chlorobenzene the C–Cl bond is strengthened by overlap of the Cl lone pair with the ring <span class="mk">[1]</span>.</p>`},
{id:"26.8",skill:"explain",diff:1,marks:2,q:`<p>Give two advantages of making ethyl ethanoate from ethanoyl chloride rather than from ethanoic acid.</p>`,
hints:["Rate and yield."],
sol:`<p>Faster reaction at room temperature with no catalyst needed <span class="mk">[1]</span>; not reversible, so higher yield <span class="mk">[1]</span>.</p>`},
{id:"26.9",skill:"synth",diff:3,marks:4,q:`<p>Devise a three-step synthesis of phenyl benzoate, C₆H₅COOC₆H₅, from methylbenzene and phenol. Give reagents and conditions.</p>`,
hints:["Methylbenzene → benzoic acid → ? → ester."],
sol:`<p>Step 1: hot alkaline KMnO₄, reflux, then dilute acid → benzoic acid <span class="mk">[1]</span>. Step 2: SOCl₂ (or PCl₅) → benzoyl chloride <span class="mk">[1]</span>. Step 3: add phenol at room temperature <span class="mk">[1]</span> → phenyl benzoate + HCl <span class="mk">[1]</span>.</p>`},
{id:"26.10",skill:"apply",diff:3,marks:5,q:`<p>Compound P, C₄H₇ClO, fumes in moist air. With ethanol it gives a fruity liquid Q, C₆H₁₂O₂. With water it gives R, which fizzes with Na₂CO₃. P has an unbranched chain.</p><p>Identify P, Q and R, and give equations for the two reactions.</p>`,
hints:["Fuming in moist air: HCl from an acyl chloride.","Four carbons, unbranched."],
sol:`<p>P: butanoyl chloride, CH₃CH₂CH₂COCl <span class="mk">[1]</span>. Q: ethyl butanoate, CH₃CH₂CH₂COOC₂H₅ <span class="mk">[1]</span>. R: butanoic acid <span class="mk">[1]</span>.</p><p>CH₃CH₂CH₂COCl + C₂H₅OH → CH₃CH₂CH₂COOC₂H₅ + HCl <span class="mk">[1]</span>; CH₃CH₂CH₂COCl + H₂O → CH₃CH₂CH₂COOH + HCl <span class="mk">[1]</span></p>`},
{id:"26.11",skill:"apply",diff:2,marks:3,q:`<p>Describe simple tests to distinguish between separate samples of ethanoic acid, phenol and ethanol.</p>`,
hints:["One reagent fizzes only with the acid; another gives a colour only with phenol."],
sol:`<p>Na₂CO₃(aq): only ethanoic acid gives effervescence (CO₂) <span class="mk">[1]</span>. Neutral FeCl₃(aq) or bromine water: only phenol gives violet colour / white precipitate <span class="mk">[1]</span>. Ethanol: no change with either, but turns acidified K₂Cr₂O₇ from orange to green on warming <span class="mk">[1]</span>.</p>`}
]
});
