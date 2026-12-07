A2.exams.ch22=[
{id:"22.E1",title:"Bromate(V) and bromide: orders from initial rates",diff:2,tags:["initial rates","units of k"],
stem:`<p>BrO₃⁻(aq) + 5Br⁻(aq) + 6H⁺(aq) → 3Br₂(aq) + 3H₂O(l)</p>
<div class="tw"><table><tr><th>expt</th><th>[BrO₃⁻] / mol dm⁻³</th><th>[Br⁻] / mol dm⁻³</th><th>[H⁺] / mol dm⁻³</th><th>initial rate / mol dm⁻³ s⁻¹</th></tr>
<tr><td>1</td><td>0.10</td><td>0.10</td><td>0.10</td><td>1.2 × 10⁻³</td></tr>
<tr><td>2</td><td>0.20</td><td>0.10</td><td>0.10</td><td>2.4 × 10⁻³</td></tr>
<tr><td>3</td><td>0.20</td><td>0.30</td><td>0.10</td><td>7.2 × 10⁻³</td></tr>
<tr><td>4</td><td>0.10</td><td>0.10</td><td>0.20</td><td>4.8 × 10⁻³</td></tr></table></div>`,
parts:[
{l:"(a)",m:1,q:`<p>Explain what is meant by the <i>order of reaction</i> with respect to a reactant.</p>`,a:`<p>the power to which the concentration of that reactant is raised in the rate equation <span class="mk">[1]</span></p>`},
{l:"(b)",m:3,q:`<p>Deduce the order with respect to each reactant. Explain your reasoning for Br⁻.</p>`,h:["Experiments 2 and 3 change only [Br⁻]."],a:`<p>BrO₃⁻: first order (expts 1 and 2: concentration ×2, rate ×2) <span class="mk">[1]</span></p><p>Br⁻: first order: expts 2 and 3, [Br⁻] ×3 and rate ×3 <span class="mk">[1]</span></p><p>H⁺: second order (expts 1 and 4: ×2 gives ×4) <span class="mk">[1]</span></p>`},
{l:"(c)",m:3,q:`<p>Write the rate equation and calculate the rate constant, with units.</p>`,a:`<p>rate = k[BrO₃⁻][Br⁻][H⁺]² <span class="mk">[1]</span></p><p>k = 1.2 × 10⁻³ / (0.10 × 0.10 × 0.10²) = <b>12</b> <span class="mk">[1]</span> <b>mol⁻³ dm⁹ s⁻¹</b> <span class="mk">[1]</span></p>`},
{l:"(d)",m:1,q:`<p>Calculate the initial rate if all three concentrations in experiment 1 were doubled.</p>`,a:`<p>rate × 2 × 2 × 4 = × 16 → <b>1.9 × 10⁻² mol dm⁻³ s⁻¹</b> <span class="mk">[1]</span></p>`},
{l:"(e)",m:2,q:`<p>Explain why this reaction must take place in several steps, and state which species take part in or before the rate-determining step.</p>`,h:["How likely is a collision of 12 particles at once?"],a:`<p>a single step would need 12 particles to collide at the same time, which is extremely unlikely <span class="mk">[1]</span></p><p>BrO₃⁻, Br⁻ and two H⁺ (one of each, plus 2H⁺) <span class="mk">[1]</span></p>`},
{l:"(f)",m:1,q:`<p>State the effect of increasing the temperature on the rate constant and on the rate.</p>`,a:`<p>both increase <span class="mk">[1]</span></p>`}
]},
{id:"22.E2",title:"Decomposition of benzenediazonium chloride: half-life and a pseudo-first-order reaction",diff:3,tags:["half-life","pseudo-order","organic link"],
stem:`<p>Above 10 °C, aqueous benzenediazonium chloride decomposes: C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂ + HCl. The reaction was followed at 40 °C in 100 cm³ of solution with water in large excess.</p>
<div class="tw"><table><tr><th>time / s</th><td>0</td><td>200</td><td>400</td><td>600</td><td>800</td><td>1200</td></tr><tr><th>[C₆H₅N₂⁺] / mol dm⁻³</th><td>0.0800</td><td>0.0566</td><td>0.0400</td><td>0.0283</td><td>0.0200</td><td>0.0100</td></tr></table></div>`,
parts:[
{l:"(a)",m:2,q:`<p>Use the data to show that the reaction is first order with respect to C₆H₅N₂⁺.</p>`,h:["Find two successive half-lives from the table."],a:`<p>0.0800 → 0.0400 takes 400 s; 0.0400 → 0.0200 takes 400 s <span class="mk">[1]</span></p><p>constant half-life, so first order <span class="mk">[1]</span></p>`},
{l:"(b)",m:2,q:`<p>Calculate k and the rate when [C₆H₅N₂⁺] = 0.0500 mol dm⁻³.</p>`,a:`<p>k = 0.693/400 = <b>1.73 × 10⁻³ s⁻¹</b> <span class="mk">[1]</span></p><p>rate = 1.73 × 10⁻³ × 0.0500 = <b>8.66 × 10⁻⁵ mol dm⁻³ s⁻¹</b> <span class="mk">[1]</span></p>`},
{l:"(c)",m:1,q:`<p>Water is a reactant but does not appear in the rate equation measured here. Explain why.</p>`,a:`<p>water is in large excess so its concentration is effectively constant (pseudo-first-order; it is included in k) <span class="mk">[1]</span></p>`},
{l:"(d)",m:2,q:`<p>Calculate the volume of N₂ (at room conditions, 24.0 dm³ mol⁻¹) released after 1200 s.</p>`,h:["Moles decomposed = change in concentration × 0.100 dm³."],a:`<p>moles decomposed = (0.0800 − 0.0100) × 0.100 = 7.00 × 10⁻³ <span class="mk">[1]</span></p><p>V = 7.00 × 10⁻³ × 24 000 = <b>168 cm³</b> <span class="mk">[1]</span></p>`},
{l:"(e)",m:1,q:`<p>Sketch the volume of N₂ against time from 0 to 2000 s and describe its shape.</p>`,a:`<p>curve from the origin, steepest at the start, gradient decreasing, levelling off at 192 cm³ <span class="mk">[1]</span></p>`},
{l:"(f)",m:2,q:`<p>Suggest why benzenediazonium chloride must be prepared below 10 °C, and name the product formed when it reacts with phenol in alkaline solution at 5 °C.</p>`,a:`<p>at higher temperatures it decomposes quickly (to phenol and N₂) <span class="mk">[1]</span></p><p>an azo compound / 4-hydroxyazobenzene (azo dye) <span class="mk">[1]</span></p>`}
]},
{id:"22.E3",title:"Catalysis: iodide, manganese(IV) oxide and choosing a homogeneous catalyst",diff:3,tags:["mechanism","catalysis","E⊖ data"],
stem:`<p>The decomposition 2H₂O₂(aq) → 2H₂O(l) + O₂(g) is catalysed by I⁻(aq). The rate equation is rate = k[H₂O₂][I⁻]. A proposed mechanism is:</p><p>step 1: H₂O₂ + I⁻ → IO⁻ + H₂O<br>step 2: H₂O₂ + IO⁻ → H₂O + O₂ + I⁻</p>`,
parts:[
{l:"(a)",m:2,q:`<p>Identify the catalyst and the intermediate, and state the type of catalysis.</p>`,a:`<p>catalyst I⁻; intermediate IO⁻ <span class="mk">[1]</span></p><p>homogeneous (same phase as the reactants) <span class="mk">[1]</span></p>`},
{l:"(b)",m:1,q:`<p>Suggest which step is rate-determining. Explain.</p>`,a:`<p>step 1, because H₂O₂ and I⁻ (one of each) appear in the rate equation <span class="mk">[1]</span></p>`},
{l:"(c)",m:3,q:`<p>Use a sketch of the Boltzmann distribution to explain how a catalyst increases the rate.</p>`,h:["Mark two E<sub>a</sub> values on the energy axis."],a:`<p>curve from the origin, never meeting the energy axis; E<sub>a</sub>(catalysed) marked to the left of E<sub>a</sub>(uncatalysed) <span class="mk">[1]</span></p><p>catalyst provides an alternative route with lower activation energy <span class="mk">[1]</span></p><p>a greater proportion of molecules have E ≥ E<sub>a</sub>, so more effective collisions per unit time <span class="mk">[1]</span></p>`},
{l:"(d)",m:3,q:`<p>Solid MnO₂ also catalyses this decomposition. Describe how a heterogeneous catalyst works.</p>`,a:`<p>reactants are adsorbed onto the surface (active sites) <span class="mk">[1]</span></p><p>bonds in the reactants are weakened / reactants held close together <span class="mk">[1]</span></p><p>products desorb from the surface <span class="mk">[1]</span></p>`},
{l:"(e)",m:2,q:`<p>The reaction S₂O₈²⁻ + 2I⁻ → 2SO₄²⁻ + I₂ is catalysed by some metal ions. E<sup>⊖</sup> / V: S₂O₈²⁻/SO₄²⁻ +2.01; Ce⁴⁺/Ce³⁺ +1.70; Fe³⁺/Fe²⁺ +0.77; I₂/I⁻ +0.54; Cu²⁺/Cu⁺ +0.15.</p><p>Deduce which of Ce³⁺, Fe²⁺ and Cu⁺ could act as a catalyst. Explain.</p>`,h:["The catalyst couple must be oxidised by S₂O₈²⁻ and then reduced back by I⁻."],a:`<p>Ce³⁺ and Fe²⁺ <span class="mk">[1]</span></p><p>their E<sup>⊖</sup> lies between +0.54 and +2.01 V, so both steps are feasible; Cu²⁺ (+0.15) cannot oxidise I⁻ <span class="mk">[1]</span></p>`},
{l:"(f)",m:2,q:`<p>Give two features of transition elements that make them effective catalysts.</p>`,a:`<p>variable oxidation states <span class="mk">[1]</span></p><p>vacant / empty d orbitals that can form dative bonds (accept electron pairs) <span class="mk">[1]</span></p>`}
]}
];
