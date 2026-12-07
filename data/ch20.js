A2.chapters.push({
id:"ch20", book:20, title:"Electrochemistry", syl:"24.1–24.2", group:"Physical",
blurb:"Electrolysis, Faraday calculations, electrode potentials, the Nernst equation and ΔG = −nFE. A favourite source of reliable calculation marks on Paper 4.",
notes:[
{h:"Electrolysis: who goes where", body:`
<ul><li><b>Cathode</b> = negative electrode → <b>reduction</b> (cations gain electrons). <b>Anode</b> = positive electrode → <b>oxidation</b>.</li>
<li><b>Molten salt:</b> the metal forms at the cathode and the non-metal at the anode (molten PbBr₂ → Pb and Br₂).</li>
<li><b>Aqueous solution:</b> water competes. Use E<sup>⊖</sup> values and concentration.</li></ul>
<div class="tw"><table><tr><th>Electrode</th><th>Rule</th><th>Examples</th></tr>
<tr><td>Cathode</td><td>The species that is <b>more easily reduced</b> (more positive E) gains electrons. Ions of very reactive metals (Group 1, Group 2, Al) are never reduced from water: <b>H₂</b> forms instead. Ions of less reactive metals (Cu, Ag) are reduced to the metal.</td><td>Cu²⁺(aq) → Cu; Ag⁺ → Ag; Na⁺(aq), K⁺, Mg²⁺, Al³⁺ → H₂ instead: 2H₂O + 2e⁻ → H₂ + 2OH⁻ (or 2H⁺ + 2e⁻ → H₂ in acid)</td></tr>
<tr><td>Anode (inert)</td><td><b>O₂</b> from water unless a halide is <b>concentrated</b>. Concentration shifts E (Nernst), so concentrated Cl⁻ is oxidised to Cl₂. Br⁻ and I⁻ are oxidised readily.</td><td>Dilute NaCl, sulfate, nitrate → O₂: 2H₂O → O₂ + 4H⁺ + 4e⁻. Concentrated NaCl → Cl₂</td></tr>
<tr><td>Anode (copper)</td><td>The anode itself dissolves.</td><td>Cu → Cu²⁺ + 2e⁻ (copper purification)</td></tr></table></div>
<div class="call trap"><b class="t">Exam trap</b>Students reverse anode and cathode. In <b>every</b> cell, oxidation happens at the anode. In electrolysis the anode is positive; in a galvanic (battery) cell the anode is negative.</div>`},
{h:"Faraday calculations", body:`
<div class="eq">Q = I t &nbsp;&nbsp;(C = A × s) &nbsp;&nbsp;&nbsp; n(e⁻) = Q / F &nbsp;&nbsp;&nbsp; F = L e = 6.02×10²³ × 1.60×10⁻¹⁹ = 9.65×10⁴ C mol⁻¹</div>
<ol class="steps"><li>Convert time to seconds and find Q.</li><li>n(e⁻) = Q / 96 500.</li><li>Use the half-equation ratio: Cu²⁺ + 2e⁻ → Cu, so n(Cu) = n(e⁻)/2; for O₂, 4 e⁻ per O₂.</li><li>Convert to mass (× M) or volume (× 24.0 dm³ at r.t.p.).</li></ol>
<h3>Finding the Avogadro constant by electrolysis</h3>
<p>Electrolyse CuSO₄(aq) with copper electrodes at a constant measured current (ammeter, variable resistor) for a measured time. Weigh the cathode (or anode) before and after (wash with water, rinse with propanone, dry). Then:</p>
<div class="eq">n(Cu) = Δm / 63.5 → n(e⁻) = 2 n(Cu) &nbsp;&nbsp; number of electrons = Q / e &nbsp;&nbsp; L = (Q / e) / n(e⁻)</div>`},
{h:"Standard electrode potentials", body:`
<p><b>Standard electrode potential, E<sup>⊖</sup>:</b> the potential of a half-cell measured relative to a standard hydrogen electrode under standard conditions (298 K, 101 kPa, all ions 1.00 mol dm⁻³). <b>Standard cell potential, E<sup>⊖</sup><sub>cell</sub>:</b> the potential difference between two half-cells under standard conditions.</p>
<p><b>Standard hydrogen electrode (SHE):</b> H₂ gas at 101 kPa bubbled over a platinum electrode (coated with platinum black) dipping into 1.00 mol dm⁻³ H⁺(aq) at 298 K. E<sup>⊖</sup> = 0.00 V by definition.</p>
<div class="tw"><table><tr><th>Type of half-cell</th><th>Set-up</th></tr>
<tr><td>Metal / metal ion</td><td>Metal rod in 1.00 mol dm⁻³ solution of its ions (Cu in Cu²⁺)</td></tr>
<tr><td>Non-metal / ion</td><td>Gas at 101 kPa over Pt in 1.00 mol dm⁻³ ions (Cl₂ / Cl⁻)</td></tr>
<tr><td>Ions of one element in two oxidation states</td><td><b>Pt</b> electrode in a solution with both ions at 1.00 mol dm⁻³ (Fe³⁺ and Fe²⁺; MnO₄⁻, Mn²⁺ and H⁺ all 1.00)</td></tr></table></div>
<p>Connect to the SHE with a <b>salt bridge</b> (filter paper soaked in saturated KNO₃: lets ions move to complete the circuit without reacting) and a <b>high-resistance voltmeter</b> (so almost no current flows and concentrations do not change).</p>
<div class="call trap"><b class="t">Exam trap</b>Platinum is used because it is <b>inert</b> and conducts. Don’t use KCl in the salt bridge with Ag⁺ (AgCl precipitates). Concentrations must be <b>1.00 mol dm⁻³</b>, not “1 M”.</div>`},
{h:"Using E⊖ values", body:`
<div class="eq">E<sup>⊖</sup><sub>cell</sub> = E<sup>⊖</sup>(positive / reduction half-cell) − E<sup>⊖</sup>(negative / oxidation half-cell)</div>
<ul><li>The half-cell with the <b>more positive</b> E<sup>⊖</sup> is the positive pole; reduction happens there. Electrons flow through the wire <b>from the more negative to the more positive</b> electrode.</li>
<li>A reaction is <b>feasible</b> if E<sup>⊖</sup><sub>cell</sub> &gt; 0 for the reaction as written.</li>
<li>More positive E<sup>⊖</sup> → the left-hand (oxidised) species is a <b>stronger oxidising agent</b>. More negative E<sup>⊖</sup> → the right-hand (reduced) species is a <b>stronger reducing agent</b>.</li></ul>
<div class="call key"><b class="t">Must know: anticlockwise rule</b>List half-equations with the most negative at the top. A species on the left reacts with any species on the right that sits <b>above</b> it. E.g. Fe³⁺ (+0.77) oxidises I⁻ (I₂/I⁻ +0.54): E<sub>cell</sub> = 0.77 − 0.54 = +0.23 V.</div>
<p><b>Building a full redox equation:</b> reverse the oxidation half-equation (do not change the sign of E<sup>⊖</sup> when you subtract), multiply so electrons match, add, cancel H⁺ and H₂O.</p>
<p><b>Limits of predictions:</b> E<sup>⊖</sup> says nothing about <b>rate</b> (activation energy may be high), and real conditions are rarely standard.</p>
<div class="call trap"><b class="t">Exam trap</b>MnO₄⁻ (+1.52) can oxidise Cl⁻ (+1.36), so manganate(VII) titrations are acidified with dilute <b>sulfuric</b> acid, never hydrochloric.</div>`},
{h:"Changing concentration: the Nernst equation", body:`
<div class="eq">E = E<sup>⊖</sup> + (0.059 / z) log<sub>10</sub>( [oxidised form] / [reduced form] )</div>
<p>z = electrons in the half-equation. Solids (metals) are left out, so for M<sup>z+</sup>/M: E = E<sup>⊖</sup> + (0.059/z) log[M<sup>z+</sup>].</p>
<ul><li>Increase [oxidised form] → E more positive (equilibrium oxidised + e⁻ ⇌ reduced shifts right, the half-cell takes electrons more readily).</li><li>Tenfold change for a 2-electron couple shifts E by about 0.03 V.</li></ul>
<div class="call lens"><b class="t">Physics lens</b>The log term is an entropy-of-mixing effect (it comes from ΔG = ΔG<sup>⊖</sup> + RT ln Q). 0.059 V is 2.303RT/F at 298 K. A concentration cell (same metal, different concentrations) runs purely on that term.</div>
<h3>Linking to Gibbs energy</h3>
<div class="eq">ΔG<sup>⊖</sup> = −n E<sup>⊖</sup><sub>cell</sub> F &nbsp;&nbsp; (n = moles of electrons transferred in the equation as written; answer in J mol⁻¹, divide by 1000)</div>
<p>Positive E<sup>⊖</sup><sub>cell</sub> ↔ negative ΔG<sup>⊖</sup> ↔ feasible.</p>`},
{h:"The cell set-up, drawn", body:`
<figure><svg viewBox="0 0 400 250" style="color:var(--ink)" role="img" aria-label="Standard hydrogen electrode connected to a copper half-cell with salt bridge and voltmeter"><defs><marker id="m20" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1L10 5L0 9z" fill="var(--org)"/></marker></defs><path d="M40 110 V205 H150 V110" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="41" y="130" width="108" height="74" fill="var(--phys)" fill-opacity=".14"/><path d="M250 110 V205 H360 V110" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="251" y="130" width="108" height="74" fill="var(--phys)" fill-opacity=".14"/><rect x="88" y="120" width="12" height="62" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="94" y="196" font-size="9" text-anchor="middle" fill="var(--ink)">Pt</text><path d="M72 60 V170 H78" fill="none" stroke="var(--ink)" stroke-width="1.6"/><text x="72" y="52" font-size="10" text-anchor="middle" fill="var(--ink)">H₂(g)</text><text x="72" y="40" font-size="10" text-anchor="middle" fill="var(--ink)">101 kPa</text><circle cx="70" cy="176" r="2" fill="none" stroke="var(--ink)" stroke-width="1"/><circle cx="76" cy="180" r="2" fill="none" stroke="var(--ink)" stroke-width="1"/><circle cx="66" cy="182" r="2" fill="none" stroke="var(--ink)" stroke-width="1"/><text x="95" y="226" font-size="10" text-anchor="middle" fill="var(--ink)">H⁺(aq) 1.00 mol dm⁻³</text><text x="95" y="239" font-size="10" text-anchor="middle" fill="var(--muted)">298 K</text><rect x="298" y="95" width="12" height="90" fill="var(--inorg)" fill-opacity=".6" stroke="var(--ink)" stroke-width="1.6"/><text x="304" y="196" font-size="9" text-anchor="middle" fill="var(--ink)">Cu</text><text x="305" y="226" font-size="10" text-anchor="middle" fill="var(--ink)">Cu²⁺(aq) 1.00 mol dm⁻³</text><path d="M125 190 V104 H275 V190" fill="none" stroke="var(--prac)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><text x="200" y="98" font-size="10" text-anchor="middle" fill="var(--ink)">salt bridge (KNO₃)</text><circle cx="200" cy="48" r="19" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><text x="200" y="53" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)">V</text><text x="200" y="20" font-size="9.5" text-anchor="middle" fill="var(--muted)">high-resistance voltmeter</text><path d="M94 120 V48 H181" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M304 95 V48 H219" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M118 70 Q150 36 176 62" fill="none" stroke="var(--org)" stroke-width="1.8" marker-end="url(#m20)" transform="translate(0,-26) translate(0,26)" opacity="0"/><text x="94" y="86" font-size="10" fill="var(--trap)">−</text><text x="312" y="86" font-size="10" fill="var(--trap)">+</text><text x="140" y="70" font-size="9.5" fill="var(--org)">e⁻ →</text><text x="236" y="70" font-size="9.5" fill="var(--org)">e⁻ →</text></svg><figcaption>SHE (left) joined to the copper half-cell. Salt bridge completes the circuit without letting solutions mix; a high-resistance voltmeter draws almost no current so concentrations stay at 1.00 mol dm⁻³. Reading = +0.34 V, so Cu is the positive electrode and electrons flow through the wire from the SHE to the copper.</figcaption></figure>
<div class="tw"><table><tr><th>Label</th><th>Why it is there</th></tr>
<tr><td>Pt (platinum black)</td><td>inert; large surface adsorbs H₂ so the equilibrium forms quickly</td></tr>
<tr><td>H₂ at 101 kPa</td><td>standard pressure for the gas</td></tr>
<tr><td>1.00 mol dm⁻³ H⁺</td><td>standard concentration</td></tr>
<tr><td>298 K</td><td>standard temperature</td></tr></table></div>`},
{h:"Feasibility checklist (E⊖ questions)", body:`
<ol class="steps"><li>Write the two half-equations as reductions with their E<sup>⊖</sup>.</li>
<li>The <b>more positive</b> one is reduced (positive electrode). The other is reversed (oxidised).</li>
<li>E<sup>⊖</sup><sub>cell</sub> = E<sup>⊖</sup>(reduced) − E<sup>⊖</sup>(oxidised). Do <b>not</b> change a value when you multiply half-equations by a number.</li>
<li>Positive → feasible. Write “reaction is feasible but may be slow because of high activation energy”.</li>
<li>Combine: ΔG<sup>⊖</sup> = −nE<sup>⊖</sup>F, with n = electrons in the balanced equation.</li></ol>`},
{h:"Nernst: three worked examples", body:`
<div class="tw"><table><tr><th>Type</th><th>Half-equation and data</th><th>Working</th><th>E</th></tr>
<tr><td>Metal / ion</td><td>Cu²⁺ + 2e⁻ ⇌ Cu, E<sup>⊖</sup> +0.34 V, [Cu²⁺] = 0.010</td><td>0.34 + (0.059/2) log 0.010 = 0.34 − 0.059</td><td><b>+0.28 V</b></td></tr>
<tr><td>Ion / ion</td><td>Fe³⁺ + e⁻ ⇌ Fe²⁺, E<sup>⊖</sup> +0.77 V, [Fe³⁺] = 0.10, [Fe²⁺] = 0.010</td><td>0.77 + 0.059 log(0.10/0.010) = 0.77 + 0.059</td><td><b>+0.83 V</b></td></tr>
<tr><td>H⁺ in the equation</td><td>MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O, E<sup>⊖</sup> +1.52 V; [MnO₄⁻] = [Mn²⁺] = 1.0, [H⁺] = 0.010</td><td>1.52 + (0.059/5) log(0.010⁸) = 1.52 − 0.19</td><td><b>+1.33 V</b></td></tr></table></div>
<p><b>Cell with unequal concentrations:</b> Zn + Cu²⁺ → Zn²⁺ + Cu, [Zn²⁺] = 1.0, [Cu²⁺] = 0.010: E<sub>cell</sub> = 1.10 − (0.059/2) log([Zn²⁺]/[Cu²⁺]) = 1.10 − 0.059 = <b>1.04 V</b>.</p>
<div class="call key"><b class="t">Must know</b>Use Le Chatelier to check the direction: less Cu²⁺ makes reduction of Cu²⁺ <b>less</b> favourable, so E falls. Acidified MnO₄⁻ is a much weaker oxidant in dilute acid because [H⁺] appears to the power 8.</div>`},
{h:"Electrolysis products at a glance, and a Faraday example", body:`
<div class="tw"><table><tr><th>Electrolyte (inert electrodes)</th><th>Cathode</th><th>Anode</th></tr>
<tr><td>molten PbBr₂</td><td>Pb</td><td>Br₂</td></tr>
<tr><td>concentrated NaCl(aq)</td><td>H₂ (and OH⁻ left: NaOH)</td><td>Cl₂ (high [Cl⁻])</td></tr>
<tr><td>dilute NaCl(aq) or Na₂SO₄(aq)</td><td>H₂</td><td>O₂</td></tr>
<tr><td>dilute H₂SO₄</td><td>H₂</td><td>O₂ (volumes 2 : 1)</td></tr>
<tr><td>CuSO₄(aq), inert electrodes</td><td>Cu</td><td>O₂; solution turns acidic and colourless</td></tr>
<tr><td>CuSO₄(aq), copper electrodes</td><td>Cu deposits</td><td>Cu dissolves; [Cu²⁺] unchanged</td></tr>
<tr><td>AgNO₃(aq)</td><td>Ag</td><td>O₂</td></tr></table></div>
<p><b>Worked Faraday example.</b> 1.50 A for 30.0 min through dilute H₂SO₄. Q = 1.50 × 1800 = 2700 C; n(e⁻) = 2700/96 500 = 0.0280 mol. H₂ (2e⁻): n = 0.0140 mol → V = 0.336 dm³ at r.t.p. O₂ (4e⁻): n = 0.00700 mol → 0.168 dm³. Ratio 2 : 1 ✓.</p>`}
],
problems:[
{id:"20.1",skill:"recall",diff:1,marks:4,q:`<p>(a) Define <i>standard electrode potential</i>.</p><p>(b) Describe the standard hydrogen electrode. Your answer should include the conditions.</p>`,
hints:["Relative to what, and under which conditions?","Four labels: gas and its pressure, the electrode material, the solution and its concentration, the temperature."],
sol:`<p>(a) The potential of a half-cell compared with a standard hydrogen electrode, under standard conditions <span class="mk">[1]</span>.</p><p>(b) H₂(g) at 101 kPa <span class="mk">[1]</span>; bubbling over a platinum (platinum black) electrode <span class="mk">[1]</span>; in 1.00 mol dm⁻³ H⁺(aq) at 298 K <span class="mk">[1]</span>.</p>`},
{id:"20.2",skill:"plan",diff:2,marks:4,q:`<p>Describe how you would measure the standard electrode potential of the Fe³⁺/Fe²⁺ half-cell. A labelled description is enough.</p>`,
hints:["There is no iron metal in this half-cell. What is the electrode?","What connects the two solutions, and what kind of voltmeter is used?"],
sol:`<p>Platinum electrode in a solution containing Fe³⁺ and Fe²⁺, <b>both</b> at 1.00 mol dm⁻³ <span class="mk">[1]</span>. Connected to a standard hydrogen electrode <span class="mk">[1]</span> by a salt bridge of KNO₃(aq) <span class="mk">[1]</span> and a high-resistance voltmeter, at 298 K <span class="mk">[1]</span>.</p>`},
{id:"20.3",skill:"calc",diff:1,marks:4,q:`<p>A cell is made from Zn²⁺/Zn (E<sup>⊖</sup> = −0.76 V) and Ag⁺/Ag (E<sup>⊖</sup> = +0.80 V).</p><p>(a) Calculate E<sup>⊖</sup><sub>cell</sub>. (b) Which electrode is positive? (c) State the direction of electron flow in the external circuit. (d) Write the overall equation.</p>`,
hints:["Positive minus negative.","Electrons leave the electrode where oxidation happens."],
sol:`<p>(a) 0.80 − (−0.76) = <b>+1.56 V</b> <span class="mk">[1]</span> (b) Silver <span class="mk">[1]</span> (c) From zinc to silver through the wire <span class="mk">[1]</span> (d) Zn + 2Ag⁺ → Zn²⁺ + 2Ag <span class="mk">[1]</span></p>`},
{id:"20.4",skill:"apply",diff:2,marks:4,q:`<p>Use E<sup>⊖</sup> values to predict whether each reaction is feasible. Give E<sup>⊖</sup><sub>cell</sub> each time.</p><p>Data: MnO₄⁻/Mn²⁺ +1.52; Cl₂/Cl⁻ +1.36; Br₂/Br⁻ +1.07; Fe³⁺/Fe²⁺ +0.77; I₂/I⁻ +0.54 V.</p><ol type="a"><li>acidified MnO₄⁻ with Cl⁻</li><li>Fe³⁺ with Br⁻</li><li>Br₂ with Fe²⁺</li><li>I₂ with Fe²⁺</li></ol>`,
hints:["E<sub>cell</sub> = E(species being reduced) − E(species being oxidised).","In (b), Fe³⁺ is reduced and Br⁻ is oxidised."],
sol:`<p>(a) 1.52 − 1.36 = +0.16 V, feasible <span class="mk">[1]</span> (b) 0.77 − 1.07 = −0.30 V, not feasible <span class="mk">[1]</span> (c) 1.07 − 0.77 = +0.30 V, feasible <span class="mk">[1]</span> (d) 0.54 − 0.77 = −0.23 V, not feasible <span class="mk">[1]</span></p>`},
{id:"20.5",skill:"calc",diff:1,marks:3,q:`<p>A current of 0.500 A is passed through AgNO₃(aq) for 20.0 minutes using inert electrodes. Calculate the mass of silver deposited. (F = 9.65 × 10⁴ C mol⁻¹, A<sub>r</sub> Ag = 107.9)</p>`,
hints:["t = 1200 s.","Ag⁺ + e⁻ → Ag, so 1 mol e⁻ gives 1 mol Ag."],
sol:`<p>Q = 0.500 × 1200 = 600 C <span class="mk">[1]</span>; n(e⁻) = 600/96 500 = 6.22 × 10⁻³ mol = n(Ag) <span class="mk">[1]</span>; mass = 6.22 × 10⁻³ × 107.9 = <b>0.671 g</b> <span class="mk">[1]</span></p>`},
{id:"20.6",skill:"calc",diff:2,marks:4,q:`<p>In an experiment to find the Avogadro constant, a current of 0.200 A was passed through CuSO₄(aq) with copper electrodes for 40.0 minutes. The cathode gained 0.158 g.</p><p>Calculate a value for L. (e = 1.60 × 10⁻¹⁹ C, A<sub>r</sub> Cu = 63.5)</p>`,
hints:["Total charge Q, then the number of electrons = Q/e.","Moles of electrons = 2 × moles of Cu."],
sol:`<p>Q = 0.200 × 2400 = 480 C <span class="mk">[1]</span>; electrons = 480 / 1.60 × 10⁻¹⁹ = 3.00 × 10²¹ <span class="mk">[1]</span></p><p>n(Cu) = 0.158/63.5 = 2.49 × 10⁻³ mol; n(e⁻) = 4.98 × 10⁻³ mol <span class="mk">[1]</span></p><p>L = 3.00 × 10²¹ / 4.98 × 10⁻³ = <b>6.03 × 10²³ mol⁻¹</b> <span class="mk">[1]</span></p>`},
{id:"20.7",skill:"apply",diff:2,marks:5,q:`<p>Name the product at each electrode (inert electrodes unless stated).</p><ol type="a"><li>molten lead(II) bromide</li><li>concentrated NaCl(aq)</li><li>dilute H₂SO₄(aq)</li><li>CuSO₄(aq)</li><li>CuSO₄(aq) with copper electrodes</li></ol>`,
hints:["At the cathode: is the metal ion easier to reduce than water?","At the anode: is the halide concentrated? Is the anode itself oxidisable?"],
sol:`<p>(a) Pb at cathode, Br₂ at anode <span class="mk">[1]</span> (b) H₂ at cathode, Cl₂ at anode <span class="mk">[1]</span> (c) H₂, O₂ <span class="mk">[1]</span> (d) Cu, O₂ <span class="mk">[1]</span> (e) Cu deposited at cathode, anode dissolves to Cu²⁺ (no gas) <span class="mk">[1]</span></p>`},
{id:"20.8",skill:"calc",diff:2,marks:4,q:`<p>(a) Calculate E for Cu²⁺(aq)/Cu(s) when [Cu²⁺] = 1.0 × 10⁻³ mol dm⁻³. (E<sup>⊖</sup> = +0.34 V)</p><p>(b) Calculate E for Fe³⁺/Fe²⁺ when [Fe³⁺] = 0.10 and [Fe²⁺] = 0.010 mol dm⁻³. (E<sup>⊖</sup> = +0.77 V)</p>`,
hints:["E = E⊖ + (0.059/z) log([ox]/[red]); for a metal, [red] is left out.","log(10⁻³) = −3; log(10) = 1."],
sol:`<p>(a) E = 0.34 + (0.059/2) × log(1.0 × 10⁻³) <span class="mk">[1]</span> = 0.34 − 0.0885 = <b>+0.25 V</b> <span class="mk">[1]</span></p><p>(b) E = 0.77 + (0.059/1) × log(0.10/0.010) <span class="mk">[1]</span> = 0.77 + 0.059 = <b>+0.83 V</b> <span class="mk">[1]</span></p>`},
{id:"20.9",skill:"apply",diff:3,marks:3,q:`<p>A cell is made of two Cu²⁺/Cu half-cells. Half-cell A has [Cu²⁺] = 1.00 mol dm⁻³; half-cell B has [Cu²⁺] = 0.010 mol dm⁻³.</p><p>(a) Calculate the cell potential. (b) Which electrode is positive? (c) Suggest what happens to the cell potential as the cell runs.</p>`,
hints:["Find E for each half-cell with the Nernst equation.","As current flows, the concentrations move towards each other."],
sol:`<p>(a) E(A) = 0.34; E(B) = 0.34 + 0.0295 × (−2) = 0.281 V; E<sub>cell</sub> = <b>0.059 V</b> <span class="mk">[1]</span> (b) A, the more concentrated half-cell (Cu²⁺ reduced there) <span class="mk">[1]</span> (c) [Cu²⁺] in A falls and in B rises, so E<sub>cell</sub> falls towards zero <span class="mk">[1]</span>.</p>`},
{id:"20.10",skill:"calc",diff:2,marks:4,q:`<p>For 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂, E<sup>⊖</sup><sub>cell</sub> = +0.23 V.</p><p>(a) Calculate ΔG<sup>⊖</sup> in kJ mol⁻¹. (F = 96 500 C mol⁻¹)</p><p>(b) Give two reasons why a feasible reaction might not be observed when the solutions are mixed.</p>`,
hints:["How many electrons are transferred in the equation as written?","Think about rate and about the conditions."],
sol:`<p>(a) n = 2 <span class="mk">[1]</span>; ΔG = −2 × 0.23 × 96 500 = −44 390 J mol⁻¹ = <b>−44.4 kJ mol⁻¹</b> <span class="mk">[1]</span></p><p>(b) Activation energy may be high, so the rate is very slow <span class="mk">[1]</span>; concentrations or conditions are not standard, so E differs from E<sup>⊖</sup> <span class="mk">[1]</span>.</p>`},
{id:"20.11",skill:"explain",diff:2,marks:3,q:`<p>A cell is set up: Zn | Zn²⁺(aq) || Cu²⁺(aq) | Cu. Explain the effect on E<sub>cell</sub> of (a) diluting the Zn²⁺ solution, (b) adding concentrated aqueous ammonia to the copper half-cell, which removes Cu²⁺ as a complex ion.</p>`,
hints:["Lower [Zn²⁺]: does E(Zn²⁺/Zn) go up or down?","Lower [Cu²⁺]: does the positive electrode become more or less positive?"],
sol:`<p>(a) Lower [Zn²⁺] shifts Zn²⁺ + 2e⁻ ⇌ Zn left, so E(Zn) becomes more negative <span class="mk">[1]</span> and E<sub>cell</sub> increases <span class="mk">[1]</span>.</p><p>(b) [Cu²⁺] falls, so E(Cu) becomes less positive and E<sub>cell</sub> decreases <span class="mk">[1]</span>.</p>`},
{id:"20.12",skill:"apply",diff:3,marks:4,q:`<p>(a) Use the half-equations to write a balanced equation for the reaction of acidified manganate(VII) with hydrogen peroxide, and calculate E<sup>⊖</sup><sub>cell</sub>.</p><p>MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O &nbsp; +1.52 V<br>O₂ + 2H⁺ + 2e⁻ ⇌ H₂O₂ &nbsp; +0.68 V</p><p>(b) Cu⁺ + e⁻ ⇌ Cu (+0.52 V) and Cu²⁺ + e⁻ ⇌ Cu⁺ (+0.15 V). Show that Cu⁺(aq) disproportionates.</p>`,
hints:["Which half-equation runs backwards? Electrons: 5 and 2, so use LCM 10.","In disproportionation, Cu⁺ is both reduced (to Cu) and oxidised (to Cu²⁺)."],
sol:`<p>(a) 2MnO₄⁻ + 5H₂O₂ + 6H⁺ → 2Mn²⁺ + 5O₂ + 8H₂O <span class="mk">[2]</span>; E<sub>cell</sub> = 1.52 − 0.68 = +0.84 V <span class="mk">[1]</span></p><p>(b) 2Cu⁺ → Cu + Cu²⁺; E<sub>cell</sub> = 0.52 − 0.15 = +0.37 V &gt; 0, so feasible <span class="mk">[1]</span></p>`}
]
});
