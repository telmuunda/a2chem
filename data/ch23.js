A2.chapters.push({
id:"ch23", book:23, title:"Entropy and Gibbs free energy", syl:"23.3–23.4", group:"Physical",
blurb:"Why reactions happen at all: entropy, ΔS calculations and ΔG = ΔH − TΔS. Short chapter, very reliable marks.",
notes:[
{h:"Entropy", body:`
<p><b>Entropy, S:</b> the number of possible arrangements of the particles and their energy in a system. More ways to arrange = higher entropy. Units: J K⁻¹ mol⁻¹ (note: <b>joules</b>, not kJ).</p>
<div class="tw"><table><tr><th>Change</th><th>ΔS</th><th>Reason</th></tr>
<tr><td>Melting, boiling, sublimation</td><td>+</td><td>Particles freer to move; many more arrangements (s → l small, l → g large)</td></tr>
<tr><td>Dissolving a solid</td><td>usually +</td><td>Ions/molecules spread through the solvent</td></tr>
<tr><td>Increasing temperature</td><td>+</td><td>More energy quanta to distribute, more ways to arrange them</td></tr>
<tr><td>Reaction producing more moles of gas</td><td>+</td><td>Gases have by far the highest entropy</td></tr>
<tr><td>Condensing, freezing, fewer gas moles</td><td>−</td><td>Fewer arrangements</td></tr></table></div>
<div class="eq">ΔS<sup>⊖</sup> = ΣS<sup>⊖</sup>(products) − ΣS<sup>⊖</sup>(reactants) &nbsp;&nbsp; (multiply each S<sup>⊖</sup> by its coefficient; elements do <b>not</b> have S<sup>⊖</sup> = 0)</div>
<div class="call trap"><b class="t">Exam trap</b>Unlike ΔH<sub>f</sub>, standard entropies of elements are not zero. And remember to count moles of <b>gas</b>, not total moles, when predicting the sign.</div>`},
{h:"Gibbs free energy", body:`
<div class="eq">ΔG<sup>⊖</sup> = ΔH<sup>⊖</sup> − TΔS<sup>⊖</sup> &nbsp;&nbsp;&nbsp; (convert ΔS to kJ K⁻¹ mol⁻¹ by dividing by 1000; T in K)</div>
<p>A reaction is <b>feasible</b> (can happen spontaneously) when <b>ΔG &lt; 0</b>.</p>
<div class="tw"><table><tr><th>ΔH</th><th>ΔS</th><th>Feasible when</th><th>Example</th></tr>
<tr><td>−</td><td>+</td><td>always</td><td>combustion of most fuels</td></tr>
<tr><td>+</td><td>−</td><td>never</td><td>graphite → diamond</td></tr>
<tr><td>−</td><td>−</td><td>low T (T &lt; ΔH/ΔS)</td><td>Haber process, freezing</td></tr>
<tr><td>+</td><td>+</td><td>high T (T &gt; ΔH/ΔS)</td><td>CaCO₃ decomposition, melting</td></tr></table></div>
<p><b>Temperature at which a reaction becomes feasible:</b> set ΔG = 0, so <b>T = ΔH / ΔS</b> (same energy units).</p>
<p>From formation data: ΔG<sup>⊖</sup><sub>r</sub> = ΣΔG<sup>⊖</sup><sub>f</sub>(products) − ΣΔG<sup>⊖</sup><sub>f</sub>(reactants). From cells: ΔG<sup>⊖</sup> = −nE<sup>⊖</sup><sub>cell</sub>F.</p>
<div class="call lens"><b class="t">Physics lens</b>ΔG plotted against T is a straight line: intercept ΔH, gradient −ΔS. Where it crosses zero is the threshold temperature. −TΔS is the entropy change of the surroundings bookkept in energy units.</div>
<div class="call key"><b class="t">Must know</b>Feasible does not mean fast. A reaction with ΔG &lt; 0 may still not be observed if the activation energy is high (diamond does not turn into graphite at room temperature). ΔH and ΔS also vary a little with temperature, so T = ΔH/ΔS is an estimate.</div>`},
{h:"Predicting the sign of ΔS: quick checks", body:`
<ol class="steps">
<li><b>Gas moles first.</b> Count mol of gas each side. More gas on the right: ΔS +. Fewer: ΔS −.</li>
<li><b>No change in gas moles?</b> Look at state changes (s → l → g is +), then at number of particles (one solid giving two ions is +).</li>
<li><b>Still unclear?</b> Smaller change in ΔS, so say "ΔS is small" and rely on ΔH.</li></ol>
<div class="tw"><table><tr><th>Process</th><th>Gas mol change</th><th>ΔS</th></tr>
<tr><td>2H₂(g) + O₂(g) → 2H₂O(l)</td><td>3 → 0</td><td>large −</td></tr>
<tr><td>C(s) + O₂(g) → CO₂(g)</td><td>1 → 1</td><td>≈ 0 (small)</td></tr>
<tr><td>2C(s) + O₂(g) → 2CO(g)</td><td>1 → 2</td><td>+</td></tr>
<tr><td>NH₄Cl(s) → NH₃(g) + HCl(g)</td><td>0 → 2</td><td>large +</td></tr>
<tr><td>Ag⁺(aq) + Cl⁻(aq) → AgCl(s)</td><td>none (aq → s)</td><td>− (ions fixed in a lattice)</td></tr></table></div>
<div class="call lens"><b class="t">Physics lens</b>Entropy counts microstates, S = k ln W. Gas particles have many more accessible translational energy levels than a solid, so W (and S) is far larger. The same idea gives <b>ΔS(surroundings) = −ΔH/T</b>: an exothermic reaction spreads energy into the surroundings and raises their entropy, more so at low T.</div>`},
{h:"Worked example: ΔS<sup>⊖</sup> layout (full marks)", body:`
<p>CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l). S<sup>⊖</sup> / J K⁻¹ mol⁻¹: CH₄ 186.3, O₂ 205.0, CO₂ 213.6, H₂O(l) 69.9.</p>
<ol class="steps">
<li>Write: ΔS<sup>⊖</sup> = ΣS<sup>⊖</sup>(products) − ΣS<sup>⊖</sup>(reactants) <span class="mk">[method]</span></li>
<li>Products: 213.6 + 2(69.9) = 353.4. Reactants: 186.3 + 2(205.0) = 596.3.</li>
<li>ΔS<sup>⊖</sup> = 353.4 − 596.3 = <b>−242.9 J K⁻¹ mol⁻¹</b>. Sign agrees with 3 mol gas → 1 mol gas.</li></ol>
<div class="call trap"><b class="t">Exam trap</b>Forgetting the coefficient 2 on O₂ and H₂O is the usual lost mark. Also keep J and kJ apart: ΔS in J K⁻¹ mol⁻¹, ΔH and ΔG in kJ mol⁻¹. Divide ΔS by 1000 <b>before</b> using it in ΔH − TΔS.</div>`},
{h:"ΔG against T: the four cases", body:`
<figure><svg viewBox="0 0 400 235" style="color:var(--ink)" role="img" aria-label="Graph of delta G against temperature for four sign combinations">
<line x1="46" y1="20" x2="46" y2="215" stroke="currentColor" stroke-width="1.5"/>
<line x1="46" y1="110" x2="300" y2="110" stroke="currentColor" stroke-width="1.5"/>
<text x="6" y="14" font-size="11" fill="currentColor">ΔG</text>
<text x="262" y="127" font-size="11" fill="currentColor">T / K</text>
<text x="8" y="106" font-size="10" fill="var(--muted)">0</text>
<line x1="46" y1="60" x2="300" y2="170" stroke="var(--phys)" stroke-width="2.4"/>
<line x1="46" y1="135" x2="300" y2="40" stroke="var(--org)" stroke-width="2.4"/>
<line x1="46" y1="130" x2="300" y2="200" stroke="var(--ink)" stroke-width="2.4"/>
<line x1="46" y1="90" x2="300" y2="22" stroke="var(--trap)" stroke-width="2.4"/>
<circle cx="113" cy="110" r="3.5" fill="var(--org)"/><circle cx="174" cy="110" r="3.5" fill="var(--phys)"/>
<text x="306" y="173" font-size="11" fill="var(--phys)">ΔH +, ΔS +</text>
<text x="306" y="43" font-size="11" fill="var(--org)">ΔH −, ΔS −</text>
<text x="306" y="203" font-size="11" fill="currentColor">ΔH −, ΔS +</text>
<text x="306" y="25" font-size="11" fill="var(--trap)">ΔH +, ΔS −</text>
<text x="46" y="231" font-size="10" fill="var(--muted)">intercept = ΔH, gradient = −ΔS; dots mark T = ΔH/ΔS</text>
</svg><figcaption>Straight lines ΔG = ΔH − TΔS. Where a line crosses ΔG = 0 the reaction switches between feasible and not feasible (T = ΔH/ΔS). The ΔH −, ΔS + line never crosses (always feasible); ΔH +, ΔS − never crosses either (never feasible).</figcaption></figure>
<div class="tw"><table><tr><th>Line</th><th>Feasible for</th><th>Wording</th></tr>
<tr><td>ΔH −, ΔS −</td><td>T &lt; ΔH/ΔS</td><td>“the −TΔS term becomes more positive as T rises, so ΔG becomes positive”</td></tr>
<tr><td>ΔH +, ΔS +</td><td>T &gt; ΔH/ΔS</td><td>“the −TΔS term becomes more negative as T rises, so ΔG becomes negative”</td></tr></table></div>`},
{h:"Worked examples: threshold T, and ΔG with K", body:`
<p><b>1. Boiling as a threshold.</b> H₂O(l) → H₂O(g): ΔH = +40.7 kJ mol⁻¹, ΔS = +109 J K⁻¹ mol⁻¹. ΔG = 0 at T = 40 700 / 109 = <b>373 K</b>. Above this ΔG &lt; 0 (steam is feasible). It is the boiling point because there the two phases are at equilibrium.</p>
<p><b>2. 2NO₂(g) ⇌ N₂O₄(g).</b> ΔH = −57.2 kJ mol⁻¹, ΔS = −176.0 J K⁻¹ mol⁻¹.</p>
<ol class="steps">
<li>ΔG<sup>⊖</sup>(298 K) = −57.2 − 298(−0.1760) = <b>−4.75 kJ mol⁻¹</b> (feasible).</li>
<li>Feasible only below T = 57.2 / 0.1760 = <b>325 K</b>: ΔH and ΔS are both negative, so heating favours NO₂ (brown).</li>
<li><b>Link to K:</b> ΔG<sup>⊖</sup> = −RT ln K, so ln K = 4750 / (8.31 × 298) = 1.918, <b>K ≈ 6.8</b> (units follow the K<sub>p</sub> expression).</li></ol>
<div class="tw"><table><tr><th>ΔG<sup>⊖</sup> (298 K)</th><th>K</th><th>Meaning</th></tr>
<tr><td>very negative (&lt; −30 kJ)</td><td>≫ 1</td><td>reaction goes essentially to completion</td></tr>
<tr><td>≈ 0</td><td>≈ 1</td><td>comparable amounts of reactants and products</td></tr>
<tr><td>very positive (&gt; +30 kJ)</td><td>≪ 1</td><td>hardly any products at equilibrium</td></tr></table></div>
<div class="call key"><b class="t">Must know</b>ΔG<sup>⊖</sup> = ΔH<sup>⊖</sup> − TΔS<sup>⊖</sup> = −nE<sup>⊖</sup>F = −RT ln K. Three routes to the same quantity. Convert units (kJ ↔ J) every time you move between them. R = 8.31 J K⁻¹ mol⁻¹, F = 96 500 C mol⁻¹.</div>`},
{h:"Answer frames for the usual 'explain' questions", body:`
<div class="tw"><table><tr><th>Question</th><th>Credited structure</th></tr>
<tr><td>Why is ΔS positive?</td><td>“gas is produced / more moles of gas; more ways of arranging the particles and their energy”</td></tr>
<tr><td>Why does an endothermic process occur?</td><td>“ΔS is positive and large; TΔS is greater than ΔH; so ΔG is negative”</td></tr>
<tr><td>Why is a feasible reaction not seen?</td><td>“activation energy is high, so the rate is very slow”</td></tr>
<tr><td>Effect of T on feasibility</td><td>Name the sign of ΔH and ΔS, then say how −TΔS changes with T</td></tr>
<tr><td>Why is S<sup>⊖</sup> of a gas larger than a solid?</td><td>“particles move freely, far more possible arrangements of particles and energy”</td></tr></table></div>`}
],
problems:[
{id:"23.1",skill:"apply",diff:1,marks:5,q:`<p>Predict the sign of ΔS for each change, with a reason.</p><ol type="a"><li>H₂O(l) → H₂O(g)</li><li>N₂(g) + 3H₂(g) → 2NH₃(g)</li><li>NaCl(s) → NaCl(aq)</li><li>2Mg(s) + O₂(g) → 2MgO(s)</li><li>CaCO₃(s) → CaO(s) + CO₂(g)</li></ol>`,
hints:["Count moles of gas on each side.","Changes of state towards gas increase entropy."],
sol:`<p>(a) + : liquid to gas, far more disorder <span class="mk">[1]</span> (b) − : 4 mol gas → 2 mol gas <span class="mk">[1]</span> (c) + : ions spread through the water <span class="mk">[1]</span> (d) − : gas consumed, only solid formed <span class="mk">[1]</span> (e) + : gas produced from a solid <span class="mk">[1]</span></p>`},
{id:"23.2",skill:"calc",diff:1,marks:2,q:`<p>Calculate ΔS<sup>⊖</sup> for N₂(g) + 3H₂(g) → 2NH₃(g). S<sup>⊖</sup> / J K⁻¹ mol⁻¹: N₂ 191.6; H₂ 130.6; NH₃ 192.3.</p>`,
hints:["Products minus reactants, with coefficients."],
sol:`<p>ΔS = 2(192.3) − [191.6 + 3(130.6)] <span class="mk">[1]</span> = <b>−198.8 J K⁻¹ mol⁻¹</b> <span class="mk">[1]</span></p>`},
{id:"23.3",skill:"calc",diff:2,marks:5,q:`<p>For the Haber process, ΔH<sup>⊖</sup> = −92.2 kJ mol⁻¹ and ΔS<sup>⊖</sup> = −198.8 J K⁻¹ mol⁻¹.</p><p>(a) Calculate ΔG<sup>⊖</sup> at 298 K and at 800 K. (b) Calculate the temperature above which the reaction is not feasible. (c) Suggest why industry operates at about 720 K anyway.</p>`,
hints:["Convert ΔS to −0.1988 kJ K⁻¹ mol⁻¹.","T = ΔH/ΔS."],
sol:`<p>(a) 298 K: ΔG = −92.2 − 298(−0.1988) = <b>−33.0 kJ mol⁻¹</b> <span class="mk">[1]</span>; 800 K: ΔG = −92.2 + 159.0 = <b>+66.8 kJ mol⁻¹</b> <span class="mk">[1]</span></p><p>(b) T = 92.2 / 0.1988 = <b>464 K</b> <span class="mk">[1]</span></p><p>(c) At lower temperature the rate is too slow <span class="mk">[1]</span>; a compromise is chosen, high pressure keeps the yield acceptable and unreacted gases are recycled (ΔG<sup>⊖</sup> refers to standard pressure) <span class="mk">[1]</span>.</p>`},
{id:"23.4",skill:"calc",diff:2,marks:4,q:`<p>CaCO₃(s) → CaO(s) + CO₂(g); ΔH<sup>⊖</sup> = +178 kJ mol⁻¹. S<sup>⊖</sup> / J K⁻¹ mol⁻¹: CaCO₃ 92.9; CaO 39.7; CO₂ 213.6.</p><p>(a) Calculate ΔS<sup>⊖</sup>. (b) Show that the reaction is not feasible at 298 K. (c) Calculate the minimum temperature for decomposition.</p>`,
hints:["ΔS should be positive (gas formed).","Minimum T where ΔG = 0."],
sol:`<p>(a) ΔS = 39.7 + 213.6 − 92.9 = <b>+160.4 J K⁻¹ mol⁻¹</b> <span class="mk">[1]</span></p><p>(b) ΔG = 178 − 298(0.1604) = +130 kJ mol⁻¹, positive so not feasible <span class="mk">[1]</span></p><p>(c) T = 178 / 0.1604 <span class="mk">[1]</span> = <b>1110 K</b> <span class="mk">[1]</span></p>`},
{id:"23.5",skill:"explain",diff:2,marks:4,q:`<p>Standard molar entropies: graphite 5.7, diamond 2.4 J K⁻¹ mol⁻¹. For C(graphite) → C(diamond), ΔH<sup>⊖</sup> = +1.9 kJ mol⁻¹.</p><p>(a) Suggest why graphite has the higher entropy. (b) Show that the conversion is not feasible at any temperature. (c) Diamond → graphite is feasible, yet diamonds last. Explain.</p>`,
hints:["Compare the two structures: layers that can slide versus a rigid 3D network.","Both ΔH and −TΔS are positive."],
sol:`<p>(a) Graphite’s layers are held by weak forces and the delocalised electrons can move, so more arrangements of particles and energy than in rigid diamond <span class="mk">[1]</span>.</p><p>(b) ΔS = −3.3 J K⁻¹ mol⁻¹, so −TΔS is positive; ΔH is positive; ΔG is positive at every T <span class="mk">[2]</span></p><p>(c) The activation energy is very high (many strong C–C bonds must break), so the rate is negligible <span class="mk">[1]</span>.</p>`},
{id:"23.6",skill:"calc",diff:2,marks:3,q:`<p>Ice melts at 273 K: H₂O(s) → H₂O(l), ΔH = +6.01 kJ mol⁻¹.</p><p>(a) Calculate ΔS for melting. (b) Explain, in terms of ΔG, why ice does not melt at 263 K.</p>`,
hints:["At the melting point the two phases are at equilibrium: ΔG = 0."],
sol:`<p>(a) ΔS = ΔH/T = 6010/273 = <b>+22.0 J K⁻¹ mol⁻¹</b> <span class="mk">[1]</span></p><p>(b) At 263 K, TΔS = 5.79 kJ mol⁻¹, which is less than ΔH <span class="mk">[1]</span>, so ΔG = +0.22 kJ mol⁻¹, positive: melting not feasible <span class="mk">[1]</span>.</p>`},
{id:"23.7",skill:"explain",diff:2,marks:3,q:`<p>Ammonium nitrate dissolves in water spontaneously although the solution gets colder. Explain this.</p>`,
hints:["Which sign is ΔH? Which sign is ΔS?","For ΔG to be negative, which term must win?"],
sol:`<p>Dissolving is endothermic, ΔH positive <span class="mk">[1]</span>. The solid lattice breaks into freely moving aqueous ions, so ΔS is large and positive <span class="mk">[1]</span>. TΔS is greater than ΔH, so ΔG is negative and dissolving is feasible <span class="mk">[1]</span>.</p>`},
{id:"23.8",skill:"calc",diff:1,marks:2,q:`<p>ΔG<sup>⊖</sup><sub>f</sub> / kJ mol⁻¹: NO₂(g) +51.3; N₂O₄(g) +97.8. Calculate ΔG<sup>⊖</sup> for 2NO₂(g) → N₂O₄(g) and state whether it is feasible at 298 K.</p>`,
hints:["Products minus reactants."],
sol:`<p>ΔG = 97.8 − 2(51.3) = <b>−4.8 kJ mol⁻¹</b> <span class="mk">[1]</span>; negative, so feasible <span class="mk">[1]</span></p>`},
{id:"23.9",skill:"calc",diff:2,marks:3,q:`<p>The Daniell cell has E<sup>⊖</sup><sub>cell</sub> = +1.10 V for Zn + Cu²⁺ → Zn²⁺ + Cu.</p><p>(a) Calculate ΔG<sup>⊖</sup> in kJ mol⁻¹. (b) ΔH<sup>⊖</sup> for the reaction is −218 kJ mol⁻¹. Calculate ΔS<sup>⊖</sup> at 298 K.</p>`,
hints:["ΔG = −nEF with n = 2.","Rearrange ΔG = ΔH − TΔS."],
sol:`<p>(a) ΔG = −2 × 1.10 × 96 500 = −212 300 J = <b>−212 kJ mol⁻¹</b> <span class="mk">[1]</span></p><p>(b) ΔS = (ΔH − ΔG)/T = (−218 + 212)/298 = −0.020 kJ K⁻¹ mol⁻¹ <span class="mk">[1]</span> = <b>−20 J K⁻¹ mol⁻¹</b> <span class="mk">[1]</span></p>`},
{id:"23.10",skill:"apply",diff:3,marks:4,q:`<p>A reaction has ΔH<sup>⊖</sup> = +50 kJ mol⁻¹ and ΔS<sup>⊖</sup> = +100 J K⁻¹ mol⁻¹.</p><p>(a) Sketch ΔG<sup>⊖</sup> against T from 0 to 1000 K, labelling the intercept, gradient and the temperature where ΔG = 0. (b) A second reaction has the same ΔH but ΔS = +200 J K⁻¹ mol⁻¹. How does its line differ, and what does that mean?</p>`,
hints:["ΔG = ΔH − TΔS is y = c + mx with c = ΔH and m = −ΔS.","Steeper negative gradient crosses zero sooner."],
sol:`<p>(a) Straight line, intercept +50 kJ mol⁻¹ at T = 0 <span class="mk">[1]</span>, gradient −0.100 kJ K⁻¹ mol⁻¹ <span class="mk">[1]</span>, crossing ΔG = 0 at 500 K <span class="mk">[1]</span>.</p><p>(b) Same intercept but twice as steep; crosses zero at 250 K, so it becomes feasible at a lower temperature <span class="mk">[1]</span>.</p>`}
]
});
