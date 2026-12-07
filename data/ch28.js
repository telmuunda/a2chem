A2.chapters.push({
id:"ch28", book:28, title:"Polymerisation", syl:"20 · 35.1–35.3", group:"Organic",
blurb:"Addition versus condensation, polyesters and polyamides, drawing repeat units, working back to monomers, and why some polymers degrade.",
notes:[
{h:"Addition polymers (AS refresher)", body:`
<ul><li>Monomers contain C=C. The double bond opens and monomers join with <b>no loss</b> of atoms. The backbone is all carbon.</li>
<li>Repeat unit: draw the two C atoms of the C=C as a single bond, all substituents kept, with continuation bonds through square brackets.</li>
<li>Examples: ethene → poly(ethene) –[CH₂–CH₂]–; chloroethene → PVC –[CH₂–CHCl]–; propene → –[CH₂–CH(CH₃)]–; phenylethene → poly(phenylethene), –[CH₂–CH(C₆H₅)]–.</li>
<li>Finding the monomer: cut the backbone every two carbons and put the C=C back.</li></ul>`},
{h:"Condensation polymers", body:`
<p>Monomers each have <b>two</b> reactive groups. Every link formed releases a small molecule (H₂O, or HCl when a dioyl chloride is used).</p>
<div class="tw"><table><tr><th>Polymer</th><th>Link</th><th>Monomer combinations</th><th>Example</th></tr>
<tr><td>Polyester</td><td>–COO–</td><td>diol + dicarboxylic acid (or dioyl chloride); or one hydroxycarboxylic acid</td><td><b>Terylene (PET)</b>: benzene-1,4-dicarboxylic acid + ethane-1,2-diol. <b>Poly(lactic acid)</b>: from 2-hydroxypropanoic acid</td></tr>
<tr><td>Polyamide</td><td>–CONH–</td><td>diamine + dicarboxylic acid (or dioyl chloride); or an aminocarboxylic acid; or amino acids</td><td><b>Nylon-6,6</b>: 1,6-diaminohexane + hexanedioic acid. <b>Kevlar</b>: benzene-1,4-diamine + benzene-1,4-dicarboxylic acid. <b>Proteins</b>: 2-amino acids</td></tr></table></div>
<div class="eq">n HOOC(CH₂)₄COOH + n H₂N(CH₂)₆NH₂ → –[OC(CH₂)₄CONH(CH₂)₆NH]ₙ– + 2n H₂O</div>
<div class="eq">n HOOC–C₆H₄–COOH + n HOCH₂CH₂OH → –[OC–C₆H₄–COOCH₂CH₂O]ₙ– + 2n H₂O</div>
<h3>Drawing a repeat unit</h3>
<ol class="steps"><li>Draw each monomer with its reacting groups facing each other.</li><li>Remove OH from the acid group and H from the –OH or –NH₂ (or Cl if it is a dioyl chloride).</li><li>Join C=O to the O or N. The repeat unit contains one of each monomer residue (for A–A + B–B types) or one residue (for A–B types), with bonds going out at both ends.</li></ol>
<h3>Working back to monomers</h3>
<p>Find each ester or amide link. Break the C–O or C–N bond: add –OH to the carbonyl carbon (giving –COOH) and –H to the O or N (giving –OH or –NH₂).</p>
<div class="call trap"><b class="t">Exam trap</b>Check that the repeat unit really does repeat: the two ends must be able to join to each other. Don’t include the lost water in the repeat unit, and don’t leave an –OH or –H on the ends.</div>`},
{h:"Predicting the type", body:`
<div class="tw"><table><tr><th></th><th>Addition</th><th>Condensation</th></tr>
<tr><td>Monomer feature</td><td>C=C</td><td>two functional groups (–OH, –NH₂, –COOH, –COCl)</td></tr>
<tr><td>Other product</td><td>none</td><td>H₂O or HCl</td></tr>
<tr><td>Chain</td><td>C–C backbone only</td><td>ester or amide links in the backbone</td></tr></table></div>`},
{h:"Degradable polymers and disposal", body:`
<ul><li><b>Poly(alkenes)</b> are chemically inert: strong, non-polar C–C and C–H bonds give no site for attack by water, acids, bases or enzymes. They are not biodegradable and persist in landfill and oceans. Burning releases CO₂ and toxic products (CO; HCl from PVC).</li>
<li><b>Polyesters and polyamides</b> can be <b>hydrolysed</b> by acids or alkalis (and enzymes) at the polar ester or amide links, where the carbonyl carbon is δ+. So they are biodegradable. Alkaline hydrolysis of a polyester gives the carboxylate salt and the diol.</li>
<li><b>Photodegradable</b> polymers contain groups (often C=O) that absorb UV light; the energy breaks bonds in the chain, so the polymer breaks into smaller fragments in sunlight.</li></ul>`},
{h:"Repeat units at a glance (blocks)", body:`
<figure><svg viewBox="0 0 400 250" style="color:var(--ink)" role="img" aria-label="Block view of repeat units for addition polymer, polyamide and polyester">
<text x="6" y="16" font-size="12" font-weight="700" fill="currentColor">Addition (poly(chloroethene))</text>
<rect x="10" y="24" width="86" height="30" rx="5" fill="none" stroke="var(--phys)" stroke-width="2"/><text x="53" y="44" font-size="12" text-anchor="middle" fill="currentColor">CH₂–CHCl</text>
<rect x="100" y="24" width="86" height="30" rx="5" fill="none" stroke="var(--phys)" stroke-width="2"/><text x="143" y="44" font-size="12" text-anchor="middle" fill="currentColor">CH₂–CHCl</text>
<rect x="190" y="24" width="86" height="30" rx="5" fill="none" stroke="var(--phys)" stroke-width="2"/><text x="233" y="44" font-size="12" text-anchor="middle" fill="currentColor">CH₂–CHCl</text>
<text x="284" y="44" font-size="10" fill="var(--muted)">no link</text>
<text x="6" y="86" font-size="12" font-weight="700" fill="currentColor">Polyamide (nylon-6,6)</text>
<rect x="10" y="94" width="98" height="30" rx="5" fill="none" stroke="var(--org)" stroke-width="2"/><text x="59" y="114" font-size="11" text-anchor="middle" fill="currentColor">OC(CH₂)₄CO</text>
<rect x="108" y="94" width="30" height="30" fill="none" stroke="var(--trap)" stroke-width="2.4"/><text x="123" y="114" font-size="11" text-anchor="middle" fill="var(--trap)">NH</text>
<rect x="138" y="94" width="98" height="30" rx="5" fill="none" stroke="var(--org)" stroke-width="2"/><text x="187" y="114" font-size="11" text-anchor="middle" fill="currentColor">(CH₂)₆</text>
<rect x="236" y="94" width="30" height="30" fill="none" stroke="var(--trap)" stroke-width="2.4"/><text x="251" y="114" font-size="11" text-anchor="middle" fill="var(--trap)">NH</text>
<text x="272" y="114" font-size="11" fill="var(--muted)">→ next OC…</text>
<text x="10" y="142" font-size="11" fill="var(--muted)">amide link –CO–NH– (red)</text>
<text x="6" y="172" font-size="12" font-weight="700" fill="currentColor">Polyester (Terylene / PET)</text>
<rect x="10" y="180" width="112" height="30" rx="5" fill="none" stroke="var(--org)" stroke-width="2"/><text x="66" y="200" font-size="11" text-anchor="middle" fill="currentColor">OC–C₆H₄–CO</text>
<rect x="122" y="180" width="30" height="30" fill="none" stroke="var(--trap)" stroke-width="2.4"/><text x="137" y="200" font-size="11" text-anchor="middle" fill="var(--trap)">O</text>
<rect x="152" y="180" width="84" height="30" rx="5" fill="none" stroke="var(--org)" stroke-width="2"/><text x="194" y="200" font-size="11" text-anchor="middle" fill="currentColor">CH₂CH₂</text>
<rect x="236" y="180" width="30" height="30" fill="none" stroke="var(--trap)" stroke-width="2.4"/><text x="251" y="200" font-size="11" text-anchor="middle" fill="var(--trap)">O</text>
<text x="272" y="200" font-size="11" fill="var(--muted)">→ next OC…</text>
<text x="10" y="228" font-size="11" fill="var(--muted)">ester link –COO– (red)</text>
</svg><figcaption>One repeat unit = one diacid residue + one diol/diamine residue. The highlighted atoms are the new link. Bonds continue out of both ends of the unit.</figcaption></figure>`},
{h:"Worked examples: monomer ↔ polymer", body:`
<div class="tw"><table><tr><th>Given</th><th>Method</th><th>Answer</th></tr>
<tr><td><b>Addition.</b> Section of chain: –CH₂–CH(CN)–CH₂–CH(CN)–</td><td>Mark one repeat unit of two backbone C, restore C=C</td><td>CH₂=CH–CN, <b>propenenitrile</b>. Repeat unit –[CH₂–CH(CN)]–</td></tr>
<tr><td><b>Addition.</b> Monomer CH₂=C(CH₃)COOCH₃</td><td>Open C=C; keep both groups on the same carbon</td><td>–[CH₂–C(CH₃)(COOCH₃)]– (poly(methyl 2-methylpropenoate))</td></tr>
<tr><td><b>Polyamide A–B.</b> 6-aminohexanoic acid, H₂N(CH₂)₅COOH</td><td>–COOH loses OH, –NH₂ loses H; join C(=O)–N</td><td>–[NH(CH₂)₅CO]– (nylon-6); one H₂O lost per link</td></tr>
<tr><td><b>Polyester from chain.</b> –O–CH₂CH₂–O–CO–C₆H₄–CO–O–CH₂CH₂–O–CO–</td><td>Break every C–O of the ester; add OH to C=O, H to O</td><td>HOCH₂CH₂OH (ethane-1,2-diol) + HOOC–C₆H₄–COOH (benzene-1,4-dicarboxylic acid)</td></tr>
<tr><td><b>Polyamide from chain.</b> –NH(CH₂)₆NH–CO(CH₂)₈CO–</td><td>Break every C–N of the amide</td><td>H₂N(CH₂)₆NH₂ + HOOC(CH₂)₈COOH</td></tr>
<tr><td><b>Use a dioyl chloride.</b> ClOC(CH₂)₄COCl + H₂N(CH₂)₆NH₂</td><td>Same polymer as the acid route, but HCl is lost</td><td>nylon-6,6 + 2n HCl (faster, no heating, no equilibrium)</td></tr></table></div>
<div class="call key"><b class="t">Must know</b>Acid chloride route: HCl is eliminated, reaction is rapid at room temperature and goes to completion. Acid + diol/diamine route: H₂O is eliminated, needs heat and removal of water to drive the equilibrium. In a polymer made from <b>amino acids</b>, the link is called a <b>peptide bond</b>.</div>`},
{h:"Structure and properties: intermolecular forces", body:`
<div class="tw"><table><tr><th>Polymer</th><th>Forces between chains</th><th>Result</th></tr>
<tr><td>Poly(ethene), poly(propene)</td><td>instantaneous dipole–induced dipole only</td><td>soft, low melting; can be moulded, flexible</td></tr>
<tr><td>PVC</td><td>id–id plus permanent dipole–dipole (C–Cl)</td><td>stronger and more rigid; plasticiser makes it flexible</td></tr>
<tr><td>Polyesters (PET)</td><td>permanent dipole–dipole between –COO– links</td><td>strong fibres; chains in line</td></tr>
<tr><td>Nylon-6,6</td><td><b>hydrogen bonding</b> between N–H and C=O on neighbouring chains</td><td>strong, high-melting, tough fibres</td></tr>
<tr><td>Kevlar</td><td>hydrogen bonds <b>plus</b> rigid benzene rings with 1,4-linkage giving straight chains that pack in sheets</td><td>very high tensile strength; bullet-proof vests</td></tr></table></div>
<div class="call lens"><b class="t">Physics lens</b>Strength comes from how many force-carrying contacts sit along each chain and how well the chains line up. H-bonds are directional and strong, so aligned chains behave like many parallel springs.</div>`},
{h:"Hydrolysis of condensation polymers", body:`
<div class="tw"><table><tr><th>Polymer</th><th>Acid hydrolysis (e.g. dilute H₂SO₄, heat)</th><th>Alkaline hydrolysis (NaOH(aq), heat)</th></tr>
<tr><td>Polyester</td><td>diol + dicarboxylic acid</td><td>diol + dicarboxylate salt</td></tr>
<tr><td>Polyamide</td><td>dicarboxylic acid + <b>diammonium</b> salt (–NH₃⁺)</td><td>dicarboxylate salt + diamine</td></tr></table></div>
<p>Why addition polymers do not hydrolyse: no polar link, and C–C and C–H bonds are strong and non-polar, so no site for a nucleophile.</p>
<div class="tw"><table><tr><th>Type</th><th>Degradable?</th><th>Reason / comment</th></tr>
<tr><td>Poly(alkene)</td><td>No (non-biodegradable)</td><td>inert C–C; disposal: landfill, incineration (energy recovery; CO₂, HCl from PVC), recycling</td></tr>
<tr><td>Polyester, polyamide</td><td>Yes (hydrolysis, slow)</td><td>polar C=O carbon is δ+, attacked by water/nucleophile</td></tr>
<tr><td>Poly(lactic acid)</td><td>Yes, biodegradable</td><td>made from plants (renewable); hydrolysed to lactic acid</td></tr>
<tr><td>Photodegradable</td><td>Yes in sunlight</td><td>contains C=O groups that absorb UV and weaken the chain</td></tr></table></div>
<div class="call trap"><b class="t">Exam trap</b>“Biodegradable” means broken down by microorganisms; “degradable” covers any process. Say <b>why</b> (polar link, δ+ carbon, nucleophile) when asked, not just “because it is a polyester”.</div>`}
],
problems:[
{id:"28.1",skill:"apply",diff:1,marks:4,q:`<p>(a) Draw the repeat units of the addition polymers formed from propene and from phenylethene. (b) A section of polymer is –CH₂–CF₂–CH₂–CF₂–. Give the monomer. (c) What is the other product of addition polymerisation?</p>`,
hints:["Cut every two carbons."],
sol:`<p>(a) –[CH₂–CH(CH₃)]– <span class="mk">[1]</span>; –[CH₂–CH(C₆H₅)]– <span class="mk">[1]</span> (b) CH₂=CF₂ (1,1-difluoroethene) <span class="mk">[1]</span> (c) None: the polymer is the only product <span class="mk">[1]</span></p>`},
{id:"28.2",skill:"apply",diff:2,marks:4,q:`<p>Nylon-6,6 can be made from 1,6-diaminohexane and either hexanedioic acid or hexanedioyl dichloride.</p><p>(a) Draw the repeat unit. (b) Name the small molecule eliminated in each case. (c) Name the type of link.</p>`,
hints:["Join the C=O of the acid to the N of the amine."],
sol:`<p>(a) –[NH(CH₂)₆NHCO(CH₂)₄CO]– <span class="mk">[2]</span> (b) Water with the acid; hydrogen chloride with the dichloride <span class="mk">[1]</span> (c) Amide (peptide) link <span class="mk">[1]</span></p>`},
{id:"28.3",skill:"apply",diff:2,marks:3,q:`<p>Terylene is made from benzene-1,4-dicarboxylic acid and ethane-1,2-diol. Draw the repeat unit and write the equation for the polymerisation of n molecules of each.</p>`,
hints:["Two ester links per repeat unit. 2n water molecules."],
sol:`<p>–[OC–C₆H₄–COO–CH₂CH₂–O]– <span class="mk">[2]</span>; n HOOC–C₆H₄–COOH + n HOCH₂CH₂OH → –[OC–C₆H₄–COOCH₂CH₂O]ₙ– + 2n H₂O <span class="mk">[1]</span></p>`},
{id:"28.4",skill:"apply",diff:2,marks:2,q:`<p>Poly(lactic acid) is made from 2-hydroxypropanoic acid, CH₃CH(OH)COOH. Draw two repeat units and name the type of polymer.</p>`,
hints:["One monomer with both groups (A–B type)."],
sol:`<p>–O–CH(CH₃)–CO–O–CH(CH₃)–CO– <span class="mk">[1]</span>; polyester (condensation polymer) <span class="mk">[1]</span></p>`},
{id:"28.5",skill:"apply",diff:2,marks:3,q:`<p>A section of a polymer is: –NH–(CH₂)₄–NH–CO–(CH₂)₈–CO–NH–(CH₂)₄–NH–CO–(CH₂)₈–CO–</p><p>Give the structures of two monomers that could be used to make it, and state the type of polymerisation.</p>`,
hints:["Break each C–N bond; add OH to C=O and H to N."],
sol:`<p>H₂N(CH₂)₄NH₂ <span class="mk">[1]</span>; HOOC(CH₂)₈COOH (or ClOC(CH₂)₈COCl) <span class="mk">[1]</span>; condensation (polyamide) <span class="mk">[1]</span></p>`},
{id:"28.6",skill:"apply",diff:2,marks:4,q:`<p>State whether each monomer (or pair) forms an addition or a condensation polymer:</p><ol type="a"><li>CH₂=CHCN</li><li>H₂N(CH₂)₅COOH</li><li>HOCH₂CH₂OH + ClOC(CH₂)₄COCl</li><li>CH₂=CHCOOH</li></ol>`,
hints:["(d) has a C=O, but what makes a polymer here?"],
sol:`<p>(a) addition <span class="mk">[1]</span> (b) condensation (polyamide, A–B) <span class="mk">[1]</span> (c) condensation (polyester, HCl lost) <span class="mk">[1]</span> (d) addition: one –COOH is not enough for a condensation chain; the C=C polymerises <span class="mk">[1]</span></p>`},
{id:"28.7",skill:"apply",diff:3,marks:3,q:`<p>Kevlar is made from benzene-1,4-diamine and benzene-1,4-dioyl dichloride. Draw its repeat unit and suggest why Kevlar chains are strongly held together.</p>`,
hints:["Look for N–H and C=O groups between chains."],
sol:`<p>–[NH–C₆H₄–NH–CO–C₆H₄–CO]– <span class="mk">[2]</span>; hydrogen bonds between N–H of one chain and C=O of the next (flat rigid chains pack closely) <span class="mk">[1]</span>.</p>`},
{id:"28.8",skill:"explain",diff:2,marks:4,q:`<p>(a) Explain why poly(ethene) is not biodegradable but nylon slowly is. (b) Explain how a photodegradable polymer breaks down. (c) Give one problem with burning PVC.</p>`,
hints:["Polar links are a site for hydrolysis."],
sol:`<p>(a) Poly(ethene) has only strong non-polar C–C and C–H bonds, so it is chemically inert <span class="mk">[1]</span>; nylon’s amide links are polar and can be hydrolysed by acids, alkalis or enzymes <span class="mk">[1]</span>.</p><p>(b) Groups such as C=O absorb UV light, and the energy breaks bonds in the chain <span class="mk">[1]</span>.</p><p>(c) Produces toxic HCl (and CO) <span class="mk">[1]</span>.</p>`},
{id:"28.9",skill:"apply",diff:2,marks:3,q:`<p>Terylene is heated with aqueous NaOH. Give the structures of the products.</p>`,
hints:["Alkaline hydrolysis of an ester gives an alcohol and a carboxylate salt."],
sol:`<p>Ethane-1,2-diol, HOCH₂CH₂OH <span class="mk">[1]</span>; sodium benzene-1,4-dicarboxylate, NaOOC–C₆H₄–COONa <span class="mk">[2]</span></p>`},
{id:"28.10",skill:"apply",diff:3,marks:3,q:`<p>A section of a protein is –NH–CH(CH₃)–CO–NH–CH₂–CO–NH–CH(CH₂OH)–CO–. Give the structures of the amino acids released on complete hydrolysis, and the reagents and conditions used.</p>`,
hints:["Each –NH–CHR–CO– unit is one amino acid residue."],
sol:`<p>H₂NCH(CH₃)COOH (alanine), H₂NCH₂COOH (glycine), H₂NCH(CH₂OH)COOH (serine) <span class="mk">[2]</span>; 6 mol dm⁻³ HCl, heat under reflux <span class="mk">[1]</span></p>`}
]
});
