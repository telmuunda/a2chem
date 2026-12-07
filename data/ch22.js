A2.chapters.push({
id:"ch22", book:22, title:"Reaction kinetics", syl:"26.1–26.2", group:"Physical",
blurb:"Rate equations, orders from graphs and data, half-life, linking mechanisms to rate equations, and how catalysts work. This chapter rewards the graph-reading you already do in physics.",
notes:[
{h:"The vocabulary", body:`
<div class="tw"><table><tr><th>Term</th><th>Meaning</th></tr>
<tr><td>Rate equation</td><td>rate = k[A]<sup>m</sup>[B]<sup>n</sup>; found <b>only by experiment</b>, never from the balanced equation.</td></tr>
<tr><td>Order with respect to A</td><td>The power m of [A] in the rate equation (0, 1 or 2 in this syllabus).</td></tr>
<tr><td>Overall order</td><td>m + n.</td></tr>
<tr><td>Rate constant, k</td><td>The constant of proportionality in the rate equation. Fixed at a given temperature; increases with temperature.</td></tr>
<tr><td>Half-life, t<sub>½</sub></td><td>Time for the concentration of a reactant to fall to half its value.</td></tr>
<tr><td>Rate-determining step</td><td>The slowest step in a multi-step mechanism; it controls the overall rate.</td></tr>
<tr><td>Intermediate</td><td>A species formed in one step and used up in a later step (not in the overall equation).</td></tr></table></div>
<p><b>Units of k:</b> rearrange k = rate / ([A]<sup>m</sup>[B]<sup>n</sup>). First order overall: s⁻¹. Second: mol⁻¹ dm³ s⁻¹. Third: mol⁻² dm⁶ s⁻¹. Zero: mol dm⁻³ s⁻¹.</p>`},
{h:"Reading the graphs", body:`
<div class="tw"><table><tr><th>Order in A</th><th>Concentration–time</th><th>Rate–concentration</th><th>Doubling [A]</th></tr>
<tr><td>0</td><td>Straight line falling, constant gradient</td><td>Horizontal line</td><td>Rate unchanged</td></tr>
<tr><td>1</td><td>Curve with <b>constant half-life</b></td><td>Straight line through the origin</td><td>Rate × 2</td></tr>
<tr><td>2</td><td>Steeper curve; each half-life is double the last</td><td>Upward curve (rate vs [A]² is a straight line)</td><td>Rate × 4</td></tr></table></div>
<figure><svg viewBox="0 0 600 220" role="img" aria-label="Rate against concentration for zero, first and second order reactions" style="color:var(--ink)">
<g stroke="currentColor" stroke-width="1.2" fill="none"><path d="M40 20 V190 H560"/></g>
<g stroke-width="2.4" fill="none"><path d="M40 120 H540" stroke="var(--prac)"/><path d="M40 190 L540 40" stroke="var(--phys)"/><path d="M40 190 Q300 185 540 30" stroke="var(--org)"/></g>
<g font-size="12"><text x="300" y="212" text-anchor="middle">[A]</text><text x="14" y="105" transform="rotate(-90 14 105)" text-anchor="middle">rate</text><text x="545" y="124">0</text><text x="545" y="44">1st</text><text x="545" y="30">2nd</text></g></svg>
<figcaption>Rate against concentration. Zero order: flat. First order: straight through the origin. Second order: curve upwards.</figcaption></figure>
<ul><li><b>Initial rate</b> = gradient of the tangent to the concentration–time curve <b>at t = 0</b>.</li>
<li><b>Initial-rates method:</b> change one concentration at a time, keep the others constant, compare initial rates.</li>
<li><b>Half-life method:</b> read successive half-lives off a concentration–time curve. Constant → first order.</li>
<li>For first order: <b>k = 0.693 / t<sub>½</sub></b> (t<sub>½</sub> in seconds gives k in s⁻¹). The half-life does not depend on starting concentration.</li></ul>
<div class="call lens"><b class="t">Physics lens</b>First-order kinetics is radioactive decay: d[A]/dt = −k[A], [A] = [A]₀e<sup>−kt</sup>, t<sub>½</sub> = ln2/k. The 0.693 is ln 2.</div>
<div class="call trap"><b class="t">Exam trap</b>Tangents must be drawn at the time asked (usually t = 0), with a long ruler line; read two well-separated points to get the gradient. Examiners also see k missing from written rate equations.</div>`},
{h:"Mechanisms and the rate-determining step", body:`
<ul><li>Species that appear in the rate equation take part in (or before) the <b>rate-determining step</b>. Their orders tell you how many of each are involved up to that step.</li>
<li>A species with order 0 reacts <b>after</b> the slow step.</li>
<li>A species in the rate equation that is <b>not</b> in the overall equation (and is regenerated) is a <b>catalyst</b>, e.g. H⁺.</li></ul>
<h3>Worked pattern</h3>
<p>NO₂ + CO → NO + CO₂, rate = k[NO₂]². CO is zero order, so it is not in the slow step; two NO₂ are.</p>
<div class="eq">Step 1 (slow): 2NO₂ → NO₃ + NO &nbsp;&nbsp; Step 2 (fast): NO₃ + CO → NO₂ + CO₂</div>
<p>Check: the steps add to the overall equation, and NO₃ is an intermediate.</p>
<p><b>Propanone + iodine (acid-catalysed):</b> rate = k[CH₃COCH₃][H⁺]. Iodine is zero order, so the slow step involves propanone and H⁺ only; I₂ reacts in a later fast step. H⁺ is a catalyst.</p>
<p><b>Halogenoalkanes:</b> rate = k[RBr][OH⁻] → S<sub>N</sub>2 (one step, both species). rate = k[RBr] → S<sub>N</sub>1 (slow ionisation of RBr to a carbocation first).</p>`},
{h:"Temperature and the rate constant", body:`
<ul><li>Raising temperature <b>increases k</b>, so the rate increases even though concentrations are the same.</li>
<li>Reason: on the Boltzmann distribution, a much larger fraction of molecules has energy ≥ E<sub>a</sub>, so the frequency of effective collisions increases. (Collisions also become slightly more frequent, a smaller effect.)</li></ul>
<div class="call lens"><b class="t">Physics lens</b>The fraction with E ≥ E<sub>a</sub> goes roughly as e<sup>−E<sub>a</sub>/RT</sup> (the Arrhenius idea). You only need the qualitative version for 9701, but it explains why a 10 K rise can double a rate.</div>`},
{h:"Catalysis", body:`
<p>A catalyst provides an <b>alternative pathway with a lower activation energy</b> and is regenerated.</p>
<h3>Heterogeneous (different phase, usually solid + gases)</h3>
<ol class="steps"><li><b>Adsorption:</b> reactant molecules form weak bonds to the surface at active sites.</li><li>Bonds within the reactants are <b>weakened</b>; the molecules are held close together in a favourable orientation, so they react.</li><li><b>Desorption:</b> product molecules leave the surface, freeing the sites.</li></ol>
<p>Examples: <b>iron</b> in the Haber process (N₂ and H₂ adsorb, N≡N weakened); <b>Pt, Pd, Rh</b> in catalytic converters, e.g. 2CO + 2NO → 2CO₂ + N₂.</p>
<h3>Homogeneous (same phase): used in one step, regenerated in another</h3>
<p><b>Fe²⁺ (or Fe³⁺) in S₂O₈²⁻ + 2I⁻ → 2SO₄²⁻ + I₂.</b> Uncatalysed, two negative ions must collide, which they repel: high E<sub>a</sub>. With iron, each step involves oppositely charged ions:</p>
<div class="eq">S₂O₈²⁻ + 2Fe²⁺ → 2SO₄²⁻ + 2Fe³⁺ &nbsp;&nbsp;&nbsp; 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂</div>
<p>Both steps are feasible from E<sup>⊖</sup>: S₂O₈²⁻/SO₄²⁻ (+2.01) &gt; Fe³⁺/Fe²⁺ (+0.77) &gt; I₂/I⁻ (+0.54). Fe³⁺ works equally well because it simply starts the cycle at the second step.</p>
<p><b>Atmospheric NO₂ in acid rain:</b> SO₂ + NO₂ → SO₃ + NO; then NO + ½O₂ → NO₂. NO₂ is regenerated.</p>`},
{h:"Concentration–time graphs, side by side", body:`
<figure><svg viewBox="0 0 400 235" style="color:var(--ink)" role="img" aria-label="Concentration against time for zero, first and second order reactions">
<path d="M46 14 V190 H372" stroke="currentColor" stroke-width="1.4" fill="none"/>
<text x="8" y="14" font-size="11" fill="currentColor">[A]</text><text x="338" y="208" font-size="11" fill="currentColor">time</text>
<path d="M46.0,25.0 L51.2,27.8 L56.3,30.5 L61.5,33.2 L66.7,36.0 L71.8,38.8 L77.0,41.5 L82.2,44.2 L87.3,47.0 L92.5,49.8 L97.7,52.5 L102.8,55.2 L108.0,58.0 L113.2,60.8 L118.3,63.5 L123.5,66.2 L128.7,69.0 L133.8,71.8 L139.0,74.5 L144.2,77.2 L149.3,80.0 L154.5,82.8 L159.7,85.5 L164.8,88.2 L170.0,91.0 L175.2,93.8 L180.3,96.5 L185.5,99.2 L190.7,102.0 L195.8,104.8 L201.0,107.5 L206.2,110.3 L211.3,113.0 L216.5,115.8 L221.7,118.5 L226.8,121.2 L232.0,124.0 L237.2,126.8 L242.3,129.5 L247.5,132.2 L252.7,135.0 L257.8,137.8 L263.0,140.5 L268.2,143.3 L273.3,146.0 L278.5,148.8 L283.7,151.5 L288.8,154.2 L294.0,157.0 L299.2,159.8 L304.3,162.5 L309.5,165.2 L314.7,168.0 L319.8,170.8 L325.0,173.5 L330.2,176.2 L335.3,179.0 L340.5,181.8 L345.7,184.5 L350.8,187.2 L356.0,190.0" stroke="var(--prac)" stroke-width="2.4" fill="none"/>
<path d="M46.0,25.0 L51.2,30.4 L56.3,35.6 L61.5,40.7 L66.7,45.6 L71.8,50.3 L77.0,54.9 L82.2,59.3 L87.3,63.6 L92.5,67.8 L97.7,71.8 L102.8,75.6 L108.0,79.4 L113.2,83.0 L118.3,86.5 L123.5,89.9 L128.7,93.2 L133.8,96.4 L139.0,99.4 L144.2,102.4 L149.3,105.3 L154.5,108.1 L159.7,110.7 L164.8,113.3 L170.0,115.9 L175.2,118.3 L180.3,120.6 L185.5,122.9 L190.7,125.1 L195.8,127.2 L201.0,129.3 L206.2,131.3 L211.3,133.2 L216.5,135.1 L221.7,136.9 L226.8,138.6 L232.0,140.3 L237.2,141.9 L242.3,143.5 L247.5,145.0 L252.7,146.5 L257.8,147.9 L263.0,149.3 L268.2,150.6 L273.3,151.9 L278.5,153.2 L283.7,154.4 L288.8,155.6 L294.0,156.7 L299.2,157.8 L304.3,158.8 L309.5,159.9 L314.7,160.8 L319.8,161.8 L325.0,162.7 L330.2,163.6 L335.3,164.5 L340.5,165.3 L345.7,166.1 L350.8,166.9 L356.0,167.7" stroke="var(--phys)" stroke-width="2.4" fill="none"/>
<path d="M46.0,25.0 L51.2,32.6 L56.3,39.5 L61.5,45.8 L66.7,51.6 L71.8,57.0 L77.0,61.9 L82.2,66.6 L87.3,70.8 L92.5,74.8 L97.7,78.6 L102.8,82.1 L108.0,85.4 L113.2,88.5 L118.3,91.4 L123.5,94.1 L128.7,96.7 L133.8,99.2 L139.0,101.6 L144.2,103.8 L149.3,105.9 L154.5,107.9 L159.7,109.8 L164.8,111.6 L170.0,113.4 L175.2,115.1 L180.3,116.7 L185.5,118.2 L190.7,119.7 L195.8,121.1 L201.0,122.4 L206.2,123.8 L211.3,125.0 L216.5,126.2 L221.7,127.4 L226.8,128.5 L232.0,129.6 L237.2,130.6 L242.3,131.6 L247.5,132.6 L252.7,133.6 L257.8,134.5 L263.0,135.4 L268.2,136.2 L273.3,137.0 L278.5,137.8 L283.7,138.6 L288.8,139.4 L294.0,140.1 L299.2,140.8 L304.3,141.5 L309.5,142.2 L314.7,142.9 L319.8,143.5 L325.0,144.1 L330.2,144.7 L335.3,145.3 L340.5,145.9 L345.7,146.5 L350.8,147.0 L356.0,147.5" stroke="var(--org)" stroke-width="2.4" fill="none"/>
<g stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" fill="none">
<path d="M46 107.5 H153.4 V190"/><path d="M46 148.8 H260.9 V190"/></g>
<text x="100" y="205" font-size="10" text-anchor="middle" fill="var(--phys)">t½</text>
<text x="207" y="205" font-size="10" text-anchor="middle" fill="var(--phys)">t½</text>
<text x="30" y="110" font-size="9" fill="var(--muted)" text-anchor="end">½</text><text x="30" y="152" font-size="9" fill="var(--muted)" text-anchor="end">¼</text>
<g font-size="10.5"><line x1="190" y1="30" x2="214" y2="30" stroke="var(--prac)" stroke-width="2.4"/><text x="220" y="34" fill="currentColor">zero: straight line</text>
<line x1="190" y1="46" x2="214" y2="46" stroke="var(--phys)" stroke-width="2.4"/><text x="220" y="50" fill="currentColor">1st: constant half-life</text>
<line x1="190" y1="62" x2="214" y2="62" stroke="var(--org)" stroke-width="2.4"/><text x="220" y="66" fill="currentColor">2nd: half-life doubles</text></g>
</svg><figcaption>Same starting concentration. Zero order: constant gradient (rate independent of [A]). First order: successive half-lives equal. Second order: each half-life twice the one before.</figcaption></figure>
<div class="tw"><table><tr><th>You are given…</th><th>Do this</th><th>Conclusion</th></tr>
<tr><td>[A] against t curve</td><td>Mark [A]₀, ½[A]₀, ¼[A]₀; measure two successive half-lives</td><td>equal → first order; doubling → second</td></tr>
<tr><td>straight line [A] vs t</td><td>gradient = −rate = −k</td><td>zero order; k = −gradient</td></tr>
<tr><td>rate vs [A] graph</td><td>horizontal / straight through origin / curve</td><td>0 / 1 / 2 (check rate vs [A]² is straight for 2nd)</td></tr>
<tr><td>several rate measurements</td><td>Compare two runs where only one concentration changes</td><td>×2 gives ×1 → 0; ×2 → 1; ×4 → 2</td></tr></table></div>`},
{h:"Worked example: initial-rates data", body:`
<div class="tw"><table><tr><th>Exp</th><th>[A] / mol dm⁻³</th><th>[B] / mol dm⁻³</th><th>Initial rate / mol dm⁻³ s⁻¹</th></tr>
<tr><td>1</td><td>0.10</td><td>0.10</td><td>2.0 × 10⁻³</td></tr>
<tr><td>2</td><td>0.20</td><td>0.10</td><td>8.0 × 10⁻³</td></tr>
<tr><td>3</td><td>0.10</td><td>0.20</td><td>4.0 × 10⁻³</td></tr></table></div>
<ol class="steps"><li><b>Order in A</b>: 1 → 2 doubles [A] only, rate × 4, so second order in A.</li>
<li><b>Order in B</b>: 1 → 3 doubles [B] only, rate × 2, so first order in B.</li>
<li><b>Rate equation</b>: rate = k[A]²[B]. Overall order 3.</li>
<li><b>k</b> from Exp 1: k = 2.0 × 10⁻³ / (0.10² × 0.10) = <b>2.0 mol⁻² dm⁶ s⁻¹</b>. Units: (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)³.</li>
<li>Check with Exp 3: 2.0 × 0.10² × 0.20 = 4.0 × 10⁻³ ✓.</li></ol>
<div class="call trap"><b class="t">Exam trap</b>Change <b>one</b> concentration between the two experiments you compare. Write the ratio explicitly (“×4 rate when [A] × 2, so 2² and second order”). Give units of k every time.</div>`},
{h:"Following a reaction: methods", body:`
<div class="tw"><table><tr><th>Method</th><th>Measure</th><th>Works when…</th><th>Detail that scores</th></tr>
<tr><td>Colorimetry</td><td>absorbance vs time</td><td>a reactant or product is coloured (I₂, MnO₄⁻, complexes)</td><td>choose a filter of the <b>complementary colour</b>; calibrate with known concentrations</td></tr>
<tr><td>Gas collection</td><td>volume (gas syringe) vs time</td><td>a gas is evolved (H₂O₂ + MnO₂; Mg + acid)</td><td>no gas escapes before the bung is on; syringe size</td></tr>
<tr><td>Mass loss</td><td>mass vs time</td><td>a heavy gas escapes (CaCO₃ + HCl, CO₂)</td><td>loose cotton wool in the neck stops spray</td></tr>
<tr><td>Titration of samples</td><td>take aliquots at timed intervals, <b>quench</b>, titrate</td><td>no easy physical property (ester hydrolysis, I₂ + propanone)</td><td>quench by cooling, diluting, or adding NaHCO₃ to remove the acid catalyst</td></tr>
<tr><td>Conductivity / pH</td><td>probe reading vs time</td><td>ions or H⁺ change</td><td>constant temperature (water bath)</td></tr>
<tr><td>Clock reaction</td><td>time t for a fixed amount to react</td><td>a fixed visible change (iodine + starch gives blue)</td><td>rate ∝ 1/t gives initial rate; keep total volume constant</td></tr></table></div>`},
{h:"Mechanisms ↔ rate equations", body:`
<ol class="steps"><li>Species in the <b>rate-determining step</b> (and anything before it that makes them) appear in the rate equation, with powers equal to their coefficients in that step.</li>
<li>A species that appears in the rate equation but <b>not in the overall equation</b> may be a catalyst.</li>
<li>Steps must add up to the overall equation; <b>intermediates</b> cancel.</li>
<li>Zero order in a reactant: it enters only <b>after</b> the slow step.</li></ol>
<div class="tw"><table><tr><th>Reaction</th><th>Mechanism</th><th>Rate equation</th></tr>
<tr><td>NO₂ + CO → NO + CO₂</td><td>slow: 2NO₂ → NO₃ + NO<br>fast: NO₃ + CO → NO₂ + CO₂</td><td>rate = k[NO₂]² (zero order in CO)</td></tr>
<tr><td>CH₃COCH₃ + I₂ → CH₃COCH₂I + HI (H⁺ catalyst)</td><td>slow: H⁺-catalysed change of propanone into its enol; fast: enol + I₂ → product + H⁺</td><td>rate = k[CH₃COCH₃][H⁺] (zero order in I₂)</td></tr>
<tr><td>S<sub>N</sub>2: OH⁻ + RBr</td><td>one step</td><td>rate = k[RBr][OH⁻]</td></tr>
<tr><td>S<sub>N</sub>1: RBr (tertiary)</td><td>slow: RBr → R⁺ + Br⁻; fast: R⁺ + OH⁻ → ROH</td><td>rate = k[RBr]</td></tr></table></div>
<div class="call key"><b class="t">Must know</b>You can <b>disprove</b> a proposed mechanism with a rate equation but never prove it. If the rate-determining step in the mechanism does not match the experimental rate equation, the mechanism is wrong.</div>`},
{h:"Boltzmann distribution: temperature and catalysts", body:`
<figure><svg viewBox="0 0 400 245" style="color:var(--ink)" role="img" aria-label="Boltzmann distribution of molecular energies showing activation energy with and without a catalyst">
<path d="M46 14 V190 H380" stroke="currentColor" stroke-width="1.4" fill="none"/>
<text x="52" y="16" font-size="11" fill="currentColor">fraction of molecules</text>
<text x="300" y="208" font-size="11" fill="currentColor">energy →</text>
<polygon points="250.6,190 250.6,179.2 253.7,179.9 256.9,180.5 260.0,181.1 263.1,181.6 266.3,182.2 269.4,182.7 272.5,183.1 275.7,183.6 278.8,184.0 281.9,184.3 285.1,184.7 288.2,185.0 291.4,185.4 294.5,185.7 297.6,185.9 300.8,186.2 303.9,186.5 307.0,186.7 310.2,186.9 313.3,187.1 316.4,187.3 319.6,187.5 322.7,187.6 325.8,187.8 329.0,187.9 332.1,188.1 335.2,188.2 338.4,188.3 341.5,188.4 344.7,188.5 347.8,188.6 350.9,188.7 354.1,188.8 357.2,188.9 360.3,189.0 363.5,189.0 366.6,189.1 369.7,189.2 372.9,189.2 376.0,189.3 376.0,190" fill="var(--phys)" fill-opacity=".35"/>
<polygon points="171.4,190 171.4,141.0 176.5,145.2 181.6,149.1 186.7,152.7 191.9,156.0 197.0,159.1 202.1,161.9 207.2,164.5 212.3,166.9 217.4,169.1 222.5,171.1 227.7,172.9 232.8,174.5 237.9,176.0 243.0,177.4 248.1,178.6 253.2,179.8 258.4,180.8 263.5,181.7 268.6,182.5 273.7,183.3 278.8,184.0 283.9,184.6 289.0,185.1 294.2,185.6 299.3,186.1 304.4,186.5 309.5,186.9 314.6,187.2 319.7,187.5 324.8,187.7 330.0,188.0 335.1,188.2 340.2,188.4 345.3,188.6 350.4,188.7 355.5,188.8 360.7,189.0 365.8,189.1 370.9,189.2 376.0,189.3 376.0,190" fill="var(--org)" fill-opacity=".22"/>
<path d="M46.0,190.0 L50.1,155.6 L54.2,127.9 L58.4,106.1 L62.5,89.2 L66.6,76.5 L70.8,67.2 L74.9,60.9 L79.0,57.1 L83.1,55.3 L87.2,55.1 L91.4,56.3 L95.5,58.6 L99.6,61.7 L103.8,65.5 L107.9,69.8 L112.0,74.5 L116.1,79.4 L120.2,84.5 L124.4,89.6 L128.5,94.8 L132.6,99.9 L136.8,105.0 L140.9,109.9 L145.0,114.7 L149.1,119.3 L153.2,123.8 L157.4,128.0 L161.5,132.1 L165.6,135.9 L169.8,139.6 L173.9,143.1 L178.0,146.4 L182.1,149.5 L186.2,152.4 L190.4,155.1 L194.5,157.6 L198.6,160.0 L202.8,162.3 L206.9,164.3 L211.0,166.3 L215.1,168.1 L219.2,169.8 L223.4,171.4 L227.5,172.8 L231.6,174.2 L235.8,175.4 L239.9,176.6 L244.0,177.6 L248.1,178.6 L252.2,179.5 L256.4,180.4 L260.5,181.2 L264.6,181.9 L268.8,182.6 L272.9,183.2 L277.0,183.7 L281.1,184.3 L285.2,184.7 L289.4,185.2 L293.5,185.6 L297.6,185.9 L301.8,186.3 L305.9,186.6 L310.0,186.9 L314.1,187.2 L318.2,187.4 L322.4,187.6 L326.5,187.8 L330.6,188.0 L334.8,188.2 L338.9,188.3 L343.0,188.5 L347.1,188.6 L351.2,188.7 L355.4,188.8 L359.5,188.9 L363.6,189.0 L367.8,189.1 L371.9,189.2 L376.0,189.3" stroke="var(--phys)" stroke-width="2.4" fill="none"/>
<path d="M46.0,190.0 L50.1,174.2 L54.2,160.4 L58.4,148.6 L62.5,138.5 L66.6,130.0 L70.8,122.8 L74.9,116.9 L79.0,112.0 L83.1,108.2 L87.2,105.2 L91.4,102.9 L95.5,101.4 L99.6,100.5 L103.8,100.0 L107.9,100.1 L112.0,100.5 L116.1,101.3 L120.2,102.4 L124.4,103.7 L128.5,105.3 L132.6,107.0 L136.8,108.9 L140.9,110.9 L145.0,113.0 L149.1,115.2 L153.2,117.4 L157.4,119.7 L161.5,121.9 L165.6,124.2 L169.8,126.5 L173.9,128.8 L178.0,131.1 L182.1,133.3 L186.2,135.5 L190.4,137.7 L194.5,139.8 L198.6,141.9 L202.8,143.9 L206.9,145.8 L211.0,147.7 L215.1,149.6 L219.2,151.4 L223.4,153.1 L227.5,154.8 L231.6,156.4 L235.8,158.0 L239.9,159.5 L244.0,160.9 L248.1,162.3 L252.2,163.6 L256.4,164.9 L260.5,166.1 L264.6,167.3 L268.8,168.4 L272.9,169.5 L277.0,170.5 L281.1,171.5 L285.2,172.4 L289.4,173.3 L293.5,174.2 L297.6,175.0 L301.8,175.8 L305.9,176.5 L310.0,177.2 L314.1,177.9 L318.2,178.5 L322.4,179.1 L326.5,179.7 L330.6,180.3 L334.8,180.8 L338.9,181.3 L343.0,181.8 L347.1,182.2 L351.2,182.6 L355.4,183.0 L359.5,183.4 L363.6,183.8 L367.8,184.1 L371.9,184.4 L376.0,184.7" stroke="var(--trap)" stroke-width="2.2" fill="none" stroke-dasharray="6 3"/>
<line x1="250.6" y1="30" x2="250.6" y2="190" stroke="var(--phys)" stroke-width="1.5" stroke-dasharray="4 3"/>
<line x1="171.4" y1="30" x2="171.4" y2="190" stroke="var(--org)" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="254" y="44" font-size="10.5" fill="var(--phys)">E<tspan font-size="8" dy="2">a</tspan><tspan dy="-2"> no catalyst</tspan></text>
<text x="168" y="44" font-size="10.5" fill="var(--org)" text-anchor="end">E<tspan font-size="8" dy="2">a</tspan><tspan dy="-2"> catalyst</tspan></text>
<text x="52" y="228" font-size="10.5" fill="var(--phys)">solid: T</text><text x="130" y="228" font-size="10.5" fill="var(--trap)">dashed: higher T</text>
</svg><figcaption>Only molecules with energy ≥ E<sub>a</sub> (shaded) can react on collision. Higher temperature: curve flatter and peak moves right, so the shaded area (fraction with E ≥ E<sub>a</sub>) is much larger. A catalyst moves E<sub>a</sub> left, giving a much larger shaded area at the <b>same</b> T.</figcaption></figure>
<div class="tw"><table><tr><th>Change</th><th>Effect on k and rate</th><th>Mark-scheme reason</th></tr>
<tr><td>Raise T</td><td>k increases (exponentially); rate increases</td><td>more molecules with E ≥ E<sub>a</sub>; also more frequent collisions (smaller effect)</td></tr>
<tr><td>Add catalyst</td><td>k increases</td><td>alternative pathway with lower E<sub>a</sub>; more molecules with E ≥ E<sub>a</sub></td></tr>
<tr><td>Raise concentration</td><td>rate increases, k unchanged</td><td>more particles per unit volume, more frequent collisions</td></tr></table></div>
<div class="call trap"><b class="t">Exam trap</b>The curve must start at the origin, never touch the x-axis at high E, and the two temperature curves must have the same area. k changes with T and catalyst, never with concentration.</div>`}
],
problems:[
{id:"22.1",skill:"recall",diff:1,marks:4,q:`<p>Explain what is meant by: (a) order of reaction with respect to a reactant; (b) rate constant; (c) half-life; (d) rate-determining step.</p>`,
hints:["Each needs one precise sentence. Order is a power in an equation."],
sol:`<p>(a) The power to which the concentration of that reactant is raised in the experimentally determined rate equation <span class="mk">[1]</span>. (b) The proportionality constant in the rate equation (constant at a given temperature) <span class="mk">[1]</span>. (c) The time taken for the concentration of a reactant to fall to half its initial value <span class="mk">[1]</span>. (d) The slowest step in the mechanism <span class="mk">[1]</span>.</p>`},
{id:"22.2",skill:"calc",diff:2,marks:5,q:`<p>For the reaction 2A + B → C + D:</p><div class="tw"><table><tr><th>Expt</th><th>[A] / mol dm⁻³</th><th>[B] / mol dm⁻³</th><th>initial rate / mol dm⁻³ s⁻¹</th></tr><tr><td>1</td><td>0.010</td><td>0.020</td><td>3.0 × 10⁻⁵</td></tr><tr><td>2</td><td>0.030</td><td>0.020</td><td>9.0 × 10⁻⁵</td></tr><tr><td>3</td><td>0.030</td><td>0.040</td><td>3.6 × 10⁻⁴</td></tr></table></div><p>Deduce the order with respect to A and B, write the rate equation, and calculate k with units.</p>`,
hints:["Compare experiments 1 and 2 ([B] constant), then 2 and 3 ([A] constant).","k = rate / ([A][B]²)."],
sol:`<p>1→2: [A] × 3, rate × 3 → first order in A <span class="mk">[1]</span>. 2→3: [B] × 2, rate × 4 → second order in B <span class="mk">[1]</span>.</p><p>rate = k[A][B]² <span class="mk">[1]</span></p><p>k = 3.0 × 10⁻⁵ / (0.010 × 0.020²) = <b>7.5</b> <span class="mk">[1]</span> <b>mol⁻² dm⁶ s⁻¹</b> <span class="mk">[1]</span></p>`},
{id:"22.3",skill:"data",diff:2,marks:4,q:`<p>The decomposition of N₂O₅ was followed:</p><div class="tw"><table><tr><th>t / min</th><td>0</td><td>20</td><td>40</td><td>60</td></tr><tr><th>[N₂O₅] / mol dm⁻³</th><td>0.0800</td><td>0.0400</td><td>0.0200</td><td>0.0100</td></tr></table></div><p>(a) Deduce the order with respect to N₂O₅. (b) Calculate k in s⁻¹. (c) Calculate the rate when [N₂O₅] = 0.0500 mol dm⁻³.</p>`,
hints:["Look at successive half-lives.","t<sub>½</sub> must be in seconds."],
sol:`<p>(a) Constant half-life of 20 min, so first order <span class="mk">[1]</span>.</p><p>(b) k = 0.693 / 1200 = <b>5.78 × 10⁻⁴ s⁻¹</b> <span class="mk">[2]</span></p><p>(c) rate = 5.78 × 10⁻⁴ × 0.0500 = <b>2.89 × 10⁻⁵ mol dm⁻³ s⁻¹</b> <span class="mk">[1]</span></p>`},
{id:"22.4",skill:"data",diff:2,marks:3,q:`<p>Sketch and describe the shape of the graph you would expect for: (a) [X] against time when the reaction is zero order in X; (b) rate against [Y] when the reaction is first order in Y; (c) rate against [Z]² when the reaction is second order in Z.</p>`,
hints:["Zero order: the rate (gradient) does not change.","Two of these are straight lines through the origin."],
sol:`<p>(a) Straight line with constant negative gradient <span class="mk">[1]</span>. (b) Straight line through the origin <span class="mk">[1]</span>. (c) Straight line through the origin <span class="mk">[1]</span>.</p>`},
{id:"22.5",skill:"apply",diff:2,marks:4,q:`<p>CH₃COCH₃ + I₂ → CH₃COCH₂I + HI is catalysed by H⁺. The rate equation is rate = k[CH₃COCH₃][H⁺].</p><p>(a) Explain why I₂ does not appear in the rate equation. (b) Explain how you know H⁺ is a catalyst. (c) Suggest the species involved in the rate-determining step.</p>`,
hints:["Zero order means the species reacts after the slow step.","Is H⁺ in the overall equation as a reactant?"],
sol:`<p>(a) I₂ is not involved in the rate-determining step <span class="mk">[1]</span>; it reacts in a later, fast step <span class="mk">[1]</span>.</p><p>(b) H⁺ appears in the rate equation but not in the overall equation (it is regenerated) <span class="mk">[1]</span>.</p><p>(c) One molecule of propanone and one H⁺ <span class="mk">[1]</span>.</p>`},
{id:"22.6",skill:"apply",diff:2,marks:3,q:`<p>For NO₂(g) + CO(g) → NO(g) + CO₂(g), rate = k[NO₂]². Suggest a two-step mechanism consistent with this, and identify the intermediate.</p>`,
hints:["Two NO₂ must meet in the slow step; CO joins later.","The two steps must add up to the overall equation."],
sol:`<p>Step 1 (slow): 2NO₂ → NO₃ + NO <span class="mk">[1]</span>; Step 2 (fast): NO₃ + CO → NO₂ + CO₂ <span class="mk">[1]</span>. Intermediate: NO₃ <span class="mk">[1]</span>.</p>`},
{id:"22.7",skill:"mech",diff:3,marks:5,q:`<p>2-bromo-2-methylpropane is hydrolysed by OH⁻(aq). Rate = k[(CH₃)₃CBr].</p><p>(a) Name the mechanism and describe it, including the rate-determining step. (b) Explain why tertiary halogenoalkanes react this way. (c) Predict the rate equation for the hydrolysis of bromoethane.</p>`,
hints:["Only the halogenoalkane is in the slow step: the C–Br bond breaks on its own first.","Think about carbocation stability and crowding around the carbon."],
sol:`<p>(a) S<sub>N</sub>1 <span class="mk">[1]</span>. Slow step: C–Br breaks heterolytically giving (CH₃)₃C⁺ and Br⁻ <span class="mk">[1]</span>; fast step: OH⁻ attacks the carbocation giving (CH₃)₃COH <span class="mk">[1]</span>.</p><p>(b) Three electron-donating alkyl groups stabilise the carbocation (inductive effect); they also hinder backside attack <span class="mk">[1]</span>.</p><p>(c) rate = k[CH₃CH₂Br][OH⁻] (S<sub>N</sub>2) <span class="mk">[1]</span>.</p>`},
{id:"22.8",skill:"calc",diff:1,marks:2,q:`<p>For rate = k[P]²[Q], the rate is 4.8 × 10⁻³ mol dm⁻³ s⁻¹ when [P] = 0.20 and [Q] = 0.30 mol dm⁻³. Calculate k with units.</p>`,
hints:["k = rate / ([P]²[Q])."],
sol:`<p>k = 4.8 × 10⁻³ / (0.040 × 0.30) = <b>0.40</b> <span class="mk">[1]</span> <b>mol⁻² dm⁶ s⁻¹</b> <span class="mk">[1]</span></p>`},
{id:"22.9",skill:"explain",diff:2,marks:3,q:`<p>Describe the mode of action of iron as a heterogeneous catalyst in the Haber process.</p>`,
hints:["Three stages, each with one key word."],
sol:`<p>N₂ and H₂ are adsorbed onto the iron surface (active sites) <span class="mk">[1]</span>. Bonds in the reactants (N≡N, H–H) are weakened, and the molecules are held close together, so they react <span class="mk">[1]</span>. NH₃ desorbs from the surface <span class="mk">[1]</span>.</p>`},
{id:"22.10",skill:"apply",diff:3,marks:4,q:`<p>S₂O₈²⁻(aq) + 2I⁻(aq) → 2SO₄²⁻(aq) + I₂(aq) is slow but is catalysed by Fe²⁺(aq).</p><p>(a) Explain why the uncatalysed reaction is slow. (b) Write the two equations for the catalysed route. (c) Use E<sup>⊖</sup> values to show why both steps are feasible: S₂O₈²⁻/SO₄²⁻ +2.01 V; Fe³⁺/Fe²⁺ +0.77 V; I₂/I⁻ +0.54 V.</p>`,
hints:["What charge do both reactants carry?","Step 1 oxidises Fe²⁺; step 2 reduces Fe³⁺ back."],
sol:`<p>(a) Both ions are negative, so they repel; the activation energy is high <span class="mk">[1]</span>.</p><p>(b) S₂O₈²⁻ + 2Fe²⁺ → 2SO₄²⁻ + 2Fe³⁺ <span class="mk">[1]</span>; 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂ <span class="mk">[1]</span></p><p>(c) Step 1: 2.01 − 0.77 = +1.24 V; step 2: 0.77 − 0.54 = +0.23 V; both positive so both feasible <span class="mk">[1]</span>.</p>`},
{id:"22.11",skill:"explain",diff:2,marks:3,q:`<p>Explain, with reference to the Boltzmann distribution, why the rate constant of a reaction increases with temperature.</p>`,
hints:["What happens to the curve’s shape when T rises?","Focus on the area beyond E<sub>a</sub>."],
sol:`<p>At higher temperature the distribution shifts to higher energies (peak lower and to the right) <span class="mk">[1]</span>. A greater proportion of molecules have energy ≥ E<sub>a</sub> <span class="mk">[1]</span>, so the frequency of effective collisions increases, and k increases <span class="mk">[1]</span>.</p>`},
{id:"22.12",skill:"data",diff:3,marks:3,q:`<p>For a reaction of reactant R, successive half-lives read from a concentration–time graph were 15 s, 30 s and 60 s.</p><p>(a) Deduce the order with respect to R. (b) Describe a straight-line graph you could plot to confirm your answer. (c) Suggest one way to follow this reaction continuously if R is the only coloured species.</p>`,
hints:["For first order, half-lives are constant. What doubles each time?","Colour can be measured instrumentally."],
sol:`<p>(a) Each half-life doubles as concentration halves, so second order <span class="mk">[1]</span>. (b) Rate (from tangents) against [R]² is a straight line through the origin <span class="mk">[1]</span>. (c) Use a colorimeter to measure absorbance against time <span class="mk">[1]</span>.</p>`}
]
});
