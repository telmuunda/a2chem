A2.chapters.push({
id:"ch27", book:27, title:"Organic nitrogen compounds", syl:"34.1–34.4", group:"Organic",
blurb:"Amines and why their basicity differs, phenylamine and azo dyes, amides, amino acids, peptides and electrophoresis. Every basicity question is about one lone pair on nitrogen.",
notes:[
{h:"Amines: classes and how to make them", body:`
<p>Primary RNH₂, secondary R₂NH, tertiary R₃N: count the carbon groups on N. (Naming secondary and tertiary amines is not required.)</p>
<div class="tw"><table><tr><th>Route</th><th>Reagents and conditions</th><th>Notes</th></tr>
<tr><td>Halogenoalkane + NH₃</td><td>Excess NH₃ in ethanol, heated in a sealed tube (under pressure)</td><td>CH₃CH₂Br + 2NH₃ → CH₃CH₂NH₂ + NH₄Br. Excess NH₃ reduces further substitution</td></tr>
<tr><td>Halogenoalkane + primary amine</td><td>Ethanol, heated in a sealed tube</td><td>CH₃CH₂Br + CH₃CH₂NH₂ → (CH₃CH₂)₂NH + HBr (secondary amine)</td></tr>
<tr><td>Reduce a nitrile</td><td>LiAlH₄ in dry ether, or H₂ with Ni catalyst</td><td>CH₃CN + 4[H] → CH₃CH₂NH₂ (adds one C if the nitrile came from KCN)</td></tr>
<tr><td>Reduce an amide</td><td>LiAlH₄ in dry ether</td><td>CH₃CONH₂ + 4[H] → CH₃CH₂NH₂ + H₂O</td></tr></table></div>
<p>Amines are nucleophiles (lone pair on N): with acyl chlorides at room temperature they give amides.</p>`},
{h:"Basicity: ethylamine &gt; ammonia &gt; phenylamine &gt; amides", body:`
<p>A base accepts H⁺ using the lone pair on N: RNH₂ + H₂O ⇌ RNH₃⁺ + OH⁻. Anything that makes that lone pair more available makes a stronger base.</p>
<div class="tw"><table><tr><th>Compound</th><th>Effect on the N lone pair</th></tr>
<tr><td>Ethylamine (strongest)</td><td>Ethyl group is electron-donating (positive inductive effect): more electron density on N, lone pair more available</td></tr>
<tr><td>Ammonia</td><td>Reference: H atoms only</td></tr>
<tr><td>Phenylamine</td><td>Lone pair is <b>delocalised into the benzene ring</b>, so it is less available to accept H⁺</td></tr>
<tr><td>Amides (essentially neutral)</td><td>Lone pair on N is delocalised onto the C=O, whose electronegative O pulls it away</td></tr></table></div>
<p>Amines react with acids to form salts: CH₃CH₂NH₂ + HCl → CH₃CH₂NH₃⁺Cl⁻. Adding NaOH releases the free amine again.</p>`},
{h:"Phenylamine and azo dyes", body:`
<h3>Making phenylamine</h3>
<ol class="steps"><li>Nitrate benzene: conc. HNO₃ + conc. H₂SO₄, 25–60 °C → nitrobenzene.</li><li>Reduce: heat under reflux with <b>tin and concentrated HCl</b>. C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O (forms C₆H₅NH₃⁺ in the acid).</li><li>Add <b>NaOH(aq)</b> to liberate the free amine from its salt.</li></ol>
<h3>Reactions</h3>
<ul><li><b>Bromine water</b> at room temperature: immediate white precipitate of 2,4,6-tribromophenylamine (+ 3HBr). The –NH₂ lone pair activates the ring, just like –OH in phenol.</li>
<li><b>Diazotisation:</b> NaNO₂ + dilute HCl (making HNO₂) <b>below 10 °C</b>: C₆H₅NH₂ + HNO₂ + HCl → C₆H₅N₂⁺Cl⁻ + 2H₂O. Kept cold because the diazonium ion decomposes above 10 °C, giving N₂ and phenol.</li>
<li><b>Coupling:</b> benzenediazonium ion + phenol dissolved in <b>NaOH(aq)</b> (as phenoxide), cold → an azo compound, C₆H₅–N=N–C₆H₄–OH (yellow-orange precipitate). The diazonium ion is the electrophile; it substitutes at the 4-position of phenol.</li></ul>
<div class="call key"><b class="t">Azo compounds</b>Contain the azo group <b>–N=N–</b> linking two aromatic rings. The extended delocalised π system across both rings and the N=N absorbs visible light, so they are coloured and used as <b>dyes</b>. Change either partner (another phenol, naphthalen-2-ol, another aromatic amine) to make other dyes.</div>`},
{h:"Amides", body:`
<ul><li>Made from an acyl chloride with ammonia (primary amide) or with an amine (secondary amide) at room temperature.</li>
<li><b>Hydrolysis</b> (heat under reflux):
<div class="eq">acid: CH₃CONH₂ + H₂O + HCl → CH₃COOH + NH₄Cl &nbsp;&nbsp; alkali: CH₃CONH₂ + NaOH → CH₃COONa + NH₃</div>
For an N-substituted amide, acid gives the carboxylic acid + alkylammonium salt; alkali gives the carboxylate + amine.</li>
<li><b>Reduction</b> with LiAlH₄ converts C=O into CH₂, giving an amine.</li>
<li>Amides are much weaker bases than amines (see table above).</li></ul>`},
{h:"Amino acids, peptides and electrophoresis", body:`
<p>2-amino acids: RCH(NH₂)COOH. All except glycine (R = H) have a chiral carbon.</p>
<ul><li><b>Zwitterion:</b> in the solid and in neutral solution the –COOH donates H⁺ to the –NH₂: <b>⁺H₃N–CHR–COO⁻</b>. Ionic attractions between zwitterions explain high melting points and solubility in water.</li>
<li><b>Isoelectric point:</b> the pH at which the amino acid has no overall charge (exists as the zwitterion).</li>
<li>Below the isoelectric point (acid): ⁺H₃N–CHR–COOH, a cation. Above (alkali): H₂N–CHR–COO⁻, an anion.</li></ul>
<h3>Peptides</h3>
<p>Condensation between –COOH of one amino acid and –NH₂ of another forms an <b>amide (peptide) bond</b> –CONH– and releases H₂O. Two different amino acids can form two dipeptides (Gly-Ala and Ala-Gly). Three different amino acids give 6 tripeptides (3! orders). Hydrolysis with 6 mol dm⁻³ HCl under reflux reverses this.</p>
<h3>Electrophoresis</h3>
<p>A mixture is placed on a gel or paper soaked in a <b>buffer</b> of known pH, with a voltage across it.</p>
<ul><li>Species that are positive at that pH move to the <b>cathode (−)</b>; negative ones to the <b>anode (+)</b>; species at their isoelectric point do not move.</li>
<li>Higher charge and smaller size move faster.</li></ul>
<div class="call trap"><b class="t">Exam trap</b>Examiners report students drawing the un-ionised amino acid when the zwitterion was asked for, and dropping a carbon from the side chain. Write ⁺H₃N and COO⁻ explicitly.</div>`},
{h:"Diazotisation and azo coupling drawn out", body:`
<figure><svg viewBox="0 0 400 320" style="color:var(--ink)" role="img" aria-label="Diazotisation of phenylamine and azo coupling with phenol"><defs><marker id="mk_azo" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1L10 5L0 9z" fill="var(--org)"/></marker><marker id="ma_azo" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1L10 5L0 9z" fill="var(--ink)"/></marker></defs><text x="8" y="16" font-size="12" text-anchor="start" fill="var(--ink)" font-weight="700">Diazotisation, then coupling (keep below 10 °C)</text><polygon points="56.0,74.0 75.1,85.0 75.1,107.0 56.0,118.0 36.9,107.0 36.9,85.0" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="56" cy="96" r="12.8" fill="none" stroke="var(--ink)" stroke-width="1.5"/><line x1="56" y1="74" x2="56" y2="58" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="56" y="52" font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="600">NH₂</text><text x="56" y="140" font-size="9.6" text-anchor="middle" fill="var(--muted)">phenylamine</text><line x1="100" y1="96" x2="176" y2="96" stroke="var(--ink)" stroke-width="1.6" marker-end="url(#ma_azo)"/><text x="138" y="82" font-size="9.6" text-anchor="middle" fill="var(--ink)">NaNO₂ + HCl(aq)</text><text x="138" y="114" font-size="9.6" text-anchor="middle" fill="var(--muted)">below 10 °C</text><polygon points="250.0,74.0 269.1,85.0 269.1,107.0 250.0,118.0 230.9,107.0 230.9,85.0" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="250" cy="96" r="12.8" fill="none" stroke="var(--ink)" stroke-width="1.5"/><line x1="250" y1="74" x2="250" y2="58" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="250" y="52" font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="600">N⁺≡N  Cl⁻</text><text x="250" y="140" font-size="9.6" text-anchor="middle" fill="var(--muted)">benzenediazonium chloride</text><text x="8" y="176" font-size="10" text-anchor="start" fill="var(--muted)">Coupling: ring of phenoxide attacks terminal N</text><polygon points="56.0,214.0 75.1,225.0 75.1,247.0 56.0,258.0 36.9,247.0 36.9,225.0" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/><circle cx="56" cy="236" r="12.8" fill="none" stroke="var(--ink)" stroke-width="1.5"/><line x1="56" y1="214" x2="56" y2="200" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/><text x="56" y="196" font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="600">O⁻</text><text x="56" y="280" font-size="9.6" text-anchor="middle" fill="var(--muted)">phenol in NaOH(aq)</text><text x="205" y="246" font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">⁺N≡N–C₆H₅</text><path d="M78 230 Q130 196 158 233" fill="none" stroke="var(--org)" stroke-width="1.8" marker-end="url(#mk_azo)"/><line x1="262" y1="241" x2="288" y2="241" stroke="var(--ink)" stroke-width="1.6" marker-end="url(#ma_azo)"/><text x="342" y="228" font-size="11" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">HO–C₆H₄–</text><text x="342" y="244" font-size="11" text-anchor="middle" fill="var(--ink)" font-weight="600" font-family="var(--f-mono)">N=N–C₆H₅</text><text x="342" y="264" font-size="9.4" text-anchor="middle" fill="var(--muted)">azo dye (orange)</text></svg><figcaption>Diazonium ion above 10 °C decomposes to phenol and N₂. In coupling the diazonium ion is the electrophile, the phenoxide ring the nucleophile; substitution is at the position para to the O⁻ (the 4-position). The azo dye contains –N=N– linking two rings and is coloured by the extended delocalised system.</figcaption></figure>
<div class="tw"><table><tr><th>Step</th><th>Reagents and conditions</th><th>Product</th></tr>
<tr><td>1</td><td>conc. HNO₃ + conc. H₂SO₄, 55 °C</td><td>nitrobenzene</td></tr>
<tr><td>2</td><td>Sn + conc. HCl, reflux; then NaOH(aq)</td><td>phenylamine</td></tr>
<tr><td>3</td><td>NaNO₂ + HCl(aq), <b>below 10 °C</b></td><td>benzenediazonium chloride</td></tr>
<tr><td>4a</td><td>warm with H₂O</td><td>phenol + N₂</td></tr>
<tr><td>4b</td><td>phenol in NaOH(aq), below 10 °C</td><td>azo dye (orange)</td></tr></table></div>`},
{h:"Amino acid species, pH and electrophoresis", body:`
<div class="tw"><table><tr><th>Glycine at …</th><th>Species</th><th>Net charge</th><th>Moves to</th></tr>
<tr><td>low pH (≈ 1)</td><td>⁺H₃N–CH₂–COOH</td><td>+</td><td>cathode (−)</td></tr>
<tr><td>pH ≈ 6 (isoelectric)</td><td>⁺H₃N–CH₂–COO⁻ (zwitterion)</td><td>0</td><td>stays at the origin</td></tr>
<tr><td>high pH (≈ 11)</td><td>H₂N–CH₂–COO⁻</td><td>−</td><td>anode (+)</td></tr></table></div>
<div class="tw"><table><tr><th>At pH 6</th><th>Why</th><th>Direction</th></tr>
<tr><td>glycine</td><td>neutral zwitterion</td><td>no net movement</td></tr>
<tr><td>lysine (extra –NH₂)</td><td>extra –NH₃⁺ gives overall +</td><td>to cathode</td></tr>
<tr><td>aspartic acid (extra –COOH)</td><td>extra –COO⁻ gives overall −</td><td>to anode</td></tr></table></div>
<p>Different amino acids separate because charge-to-size differs at a given pH. Spots are made visible with ninhydrin.</p>
<h3>Peptides</h3>
<div class="eq">H₂NCH₂COOH + H₂NCH(CH₃)COOH → H₂NCH₂CO–NHCH(CH₃)COOH + H₂O</div>
<p>Condensation; the new –CONH– is the <b>peptide (amide) link</b>. Hydrolysis: heat under reflux with 6 mol dm⁻³ HCl for about 24 h gives the amino acids (as ammonium salts); alkaline hydrolysis gives carboxylate salts.</p>
<div class="call trap"><b class="t">Exam trap</b>Draw the zwitterion as ⁺H₃N–CHR–COO⁻ (not H₂N and COOH). Name the peptide link as –CO–NH– and show its C=O and N–H; the N–H is what hydrogen-bonds between chains. Hydrolysis in alkali gives the carboxylate salt, not the free acid.</div>`},
{h:"Amines: reactions at a glance", body:`
<div class="tw"><table><tr><th>Reagent</th><th>Ethylamine</th><th>Phenylamine</th></tr>
<tr><td>HCl(aq)</td><td>ethylammonium chloride, soluble salt</td><td>phenylammonium chloride</td></tr>
<tr><td>Br₂(aq)</td><td>no visible reaction</td><td>white precipitate of 2,4,6-tribromophenylamine</td></tr>
<tr><td>CH₃COCl</td><td>N-ethylethanamide</td><td>N-phenylethanamide</td></tr>
<tr><td>HNO₂ / HCl, &lt;10 °C</td><td>unstable, gives N₂</td><td>stable diazonium salt (aromatic only)</td></tr>
<tr><td>Cu²⁺(aq)</td><td>ligand exchange: deep blue complex</td><td>weak ligand</td></tr></table></div>
<div class="call key"><b class="t">Must know</b>Basicity order <b>ethylamine &gt; ammonia &gt; phenylamine &gt; amide</b>: alkyl groups donate electrons to N (more available lone pair); the phenyl ring and the C=O <b>delocalise</b> the N lone pair, making it less available. Amines react as bases <b>and</b> as nucleophiles; amides are neutral.</div>`}
],
problems:[
{id:"27.1",skill:"recall",diff:1,marks:4,q:`<p>(a) Classify as primary, secondary or tertiary: CH₃CH₂NH₂; (CH₃)₂NH; (CH₃)₃N. (b) Give the reagents and conditions to make ethylamine from bromoethane, and explain why the reagent is used in excess.</p>`,
hints:["Count C atoms bonded directly to N.","The product amine is itself a nucleophile."],
sol:`<p>(a) primary, secondary, tertiary <span class="mk">[1]</span></p><p>(b) Excess NH₃ in ethanol, heated in a sealed tube <span class="mk">[1]</span>. The ethylamine formed can react with more bromoethane to give secondary and tertiary amines <span class="mk">[1]</span>; excess NH₃ makes it more likely that bromoethane meets NH₃ <span class="mk">[1]</span>.</p>`},
{id:"27.2",skill:"recall",diff:2,marks:3,q:`<p>Give reagents and conditions for: (a) propanenitrile → propylamine; (b) propanamide → propylamine; (c) bromoethane + ethylamine → diethylamine (write the equation).</p>`,
hints:["Strong reducing agent; in what solvent?"],
sol:`<p>(a) LiAlH₄ in dry ether, or H₂ with Ni catalyst <span class="mk">[1]</span> (b) LiAlH₄ in dry ether <span class="mk">[1]</span> (c) Heat in ethanol in a sealed tube: CH₃CH₂Br + CH₃CH₂NH₂ → (CH₃CH₂)₂NH + HBr <span class="mk">[1]</span></p>`},
{id:"27.3",skill:"explain",diff:2,marks:4,q:`<p>Place ethylamine, ammonia and phenylamine in order of decreasing base strength and explain the order.</p>`,
hints:["Base strength depends on how available the N lone pair is.","One group pushes electrons on; the other pulls the lone pair into a π system."],
sol:`<p>ethylamine &gt; ammonia &gt; phenylamine <span class="mk">[1]</span>. Bases accept H⁺ with the N lone pair <span class="mk">[1]</span>. The ethyl group donates electron density, making the lone pair more available <span class="mk">[1]</span>. In phenylamine the lone pair is delocalised into the ring, so it is less available <span class="mk">[1]</span>.</p>`},
{id:"27.4",skill:"explain",diff:2,marks:2,q:`<p>Explain why ethanamide, CH₃CONH₂, is a much weaker base than ethylamine.</p>`,
hints:["What is next to the N in an amide?"],
sol:`<p>The N lone pair is delocalised over the adjacent C=O group <span class="mk">[1]</span> (pulled towards the electronegative O), so it is not available to accept a proton <span class="mk">[1]</span>.</p>`},
{id:"27.5",skill:"synth",diff:2,marks:4,q:`<p>Describe the two-stage preparation of phenylamine from benzene, giving reagents and conditions and an equation for the reduction.</p>`,
hints:["Nitrate, then reduce; one final step frees the amine."],
sol:`<p>Conc. HNO₃ + conc. H₂SO₄, 25–60 °C → nitrobenzene <span class="mk">[1]</span>. Heat under reflux with Sn and conc. HCl <span class="mk">[1]</span>, then add NaOH(aq) <span class="mk">[1]</span>. C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O <span class="mk">[1]</span></p>`},
{id:"27.6",skill:"apply",diff:2,marks:3,q:`<p>Phenylamine is shaken with bromine water. State what you see, write the equation, and explain why benzene does not react under the same conditions.</p>`,
hints:["Same idea as phenol."],
sol:`<p>Bromine decolourised, white precipitate <span class="mk">[1]</span>. C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂ + 3HBr <span class="mk">[1]</span>. The N lone pair is delocalised into the ring, increasing its electron density so it can polarise Br₂ <span class="mk">[1]</span>.</p>`},
{id:"27.7",skill:"synth",diff:3,marks:6,q:`<p>An azo dye is made from phenylamine and phenol.</p><p>(a) Give reagents and conditions for each of the two steps. (b) Explain why the first step is kept below 10 °C. (c) Draw the structure of the dye and identify the azo group. (d) Explain why the product is coloured.</p>`,
hints:["Step 1 makes the diazonium ion; step 2 is the coupling.","Phenol must be in alkaline solution."],
sol:`<p>(a) Step 1: NaNO₂ + dilute HCl, below 10 °C <span class="mk">[1]</span>. Step 2: add to phenol dissolved in NaOH(aq), kept cold <span class="mk">[1]</span>.</p><p>(b) The diazonium ion is unstable and decomposes above 10 °C to phenol and N₂ <span class="mk">[1]</span>.</p><p>(c) HO–C₆H₄–N=N–C₆H₅ (substitution at the 4-position of phenol) <span class="mk">[1]</span>; azo group –N=N– <span class="mk">[1]</span>.</p><p>(d) Extensive delocalised π system across both rings and the N=N absorbs visible light <span class="mk">[1]</span>.</p>`},
{id:"27.8",skill:"apply",diff:2,marks:4,q:`<p>N-methylpropanamide, CH₃CH₂CONHCH₃, is heated under reflux with (a) dilute HCl and (b) dilute NaOH. Give the organic products in each case.</p>`,
hints:["Break the C–N bond; add OH to the C=O side and H to the N side.","Then consider the pH: what form will an acid or amine take?"],
sol:`<p>(a) CH₃CH₂COOH <span class="mk">[1]</span> and CH₃NH₃⁺Cl⁻ (methylammonium chloride) <span class="mk">[1]</span></p><p>(b) CH₃CH₂COO⁻Na⁺ <span class="mk">[1]</span> and CH₃NH₂ <span class="mk">[1]</span></p>`},
{id:"27.9",skill:"apply",diff:2,marks:4,q:`<p>Alanine is 2-aminopropanoic acid, CH₃CH(NH₂)COOH, with isoelectric point 6.0.</p><p>(a) Draw the form present at pH 1, pH 6.0 and pH 13. (b) Explain why alanine has a high melting point (about 290 °C).</p>`,
hints:["Low pH: both groups protonated. High pH: both deprotonated."],
sol:`<p>(a) pH 1: CH₃CH(NH₃⁺)COOH <span class="mk">[1]</span>; pH 6.0: CH₃CH(NH₃⁺)COO⁻ zwitterion <span class="mk">[1]</span>; pH 13: CH₃CH(NH₂)COO⁻ <span class="mk">[1]</span></p><p>(b) It exists as zwitterions, held together by strong ionic attractions between the charged groups <span class="mk">[1]</span>.</p>`},
{id:"27.10",skill:"apply",diff:2,marks:3,q:`<p>(a) Draw the two dipeptides formed from glycine, H₂NCH₂COOH, and alanine, H₂NCH(CH₃)COOH, and circle the peptide bond. (b) How many tripeptides can be made using one each of glycine, alanine and serine?</p>`,
hints:["Which end reacts with which: –COOH of one with –NH₂ of the other."],
sol:`<p>(a) H₂NCH₂CONHCH(CH₃)COOH <span class="mk">[1]</span> and H₂NCH(CH₃)CONHCH₂COOH <span class="mk">[1]</span>; peptide bond –CONH–.</p><p>(b) 3! = <b>6</b> <span class="mk">[1]</span></p>`},
{id:"27.11",skill:"data",diff:3,marks:3,q:`<p>A mixture of lysine (isoelectric point 9.7), glycine (6.0) and glutamic acid (3.2) undergoes electrophoresis in a buffer at pH 6.0. Predict the movement of each.</p>`,
hints:["At a pH below its isoelectric point, an amino acid is protonated (positive)."],
sol:`<p>Lysine: positive at pH 6.0, moves towards the cathode (−) <span class="mk">[1]</span>. Glycine: at its isoelectric point, does not move <span class="mk">[1]</span>. Glutamic acid: negative, moves towards the anode (+) <span class="mk">[1]</span>.</p>`},
{id:"27.12",skill:"synth",diff:3,marks:4,q:`<p>Starting from bromoethane, show how you could make (a) ethylamine and (b) propylamine. Give reagents and conditions, and the intermediate in (b).</p>`,
hints:["(b) needs one more carbon: which reagent adds a carbon?"],
sol:`<p>(a) Excess NH₃ in ethanol, heated in a sealed tube <span class="mk">[1]</span>.</p><p>(b) KCN in ethanol, heat → propanenitrile, CH₃CH₂CN <span class="mk">[2]</span>; then LiAlH₄ in dry ether (or H₂/Ni) → CH₃CH₂CH₂NH₂ <span class="mk">[1]</span>.</p>`}
]
});
