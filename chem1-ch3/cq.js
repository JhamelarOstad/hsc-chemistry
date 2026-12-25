/* Board (a), (b), (c), (d) by topic, as plain text. Format:
   =topic   a tag | question | answer   b tag | question | point | point
   #part refs   then lines: f figure (JS)   s stem   q question   + right option   - wrong option   * solution point   e conclusion   t note */
const SRC=String.raw`
=1
a SylB 2023 | What are p-block elements? | Elements whose last electron enters a p orbital are called p-block elements. They are in groups 13 to 18, except He.
a BB 2019 | What are alkali metals? | The group 1 metals Li, Na, K, Rb, Cs and Fr, with the valence shell «ns1», are called alkali metals. Their hydroxides are strong, water-soluble alkalis.
a MadB 2018 | What are alkaline earth metals? | The group 2 metals, with the valence shell «ns2», are called alkaline earth metals. The oxides of Ca, Sr and Ba occur in earth and give alkaline solutions.
a MB 2023 | What is a rare earth element? | The lanthanides, together with Sc and Y, are called rare earth elements.
a CtgB 2017 | What are lanthanides? | The 14 elements after lanthanum, Ce (58) to Lu (71), in which the 4f subshell is being filled, are called lanthanides.
a DjB 2025 | What are sub-metals (metalloids)? | Elements with properties between those of metals and non-metals are called metalloids, e.g. B, Si, Ge, As, Sb.
a DB 2017 | What are periodic properties? | Properties of elements that change regularly with atomic number and repeat after definite intervals are called periodic properties, e.g. atomic size, ionization energy.
a SylB 2025 | What is van der Waals radius? | Half the distance between the nuclei of two identical non-bonded atoms at their closest approach is called the van der Waals radius.
b SylB 2021 | Which is larger, Na or {{Na+}}? Explain. | Na has 3 shells (2, 8, 1) while {{Na+}} has only 2 (2, 8). | {{Na+}} has 11 protons for 10 electrons, so its cloud is pulled in more strongly. | So Na (0.186 nm) is larger than {{Na+}} (0.095 nm).
#c BB'17
f tab [['Atomic number','3','4','5','6','7','8','9'],['Element','Li','Be','B','C','N','O','F'],['IE (kJ/mol)','520','899','801','1080','1402','1314','1680']]
q Explain the mode of change in atomic size of the elements of stem.
+ Decreases steadily from Li to F
- Increases steadily from Li to F
- Dips at B and O, like the IE
- Stays almost the same
* All seven are in period 2. Their outer electrons enter the same 2nd shell.
* From Li to F the nuclear charge rises from +3 to +9, but no new shell is added.
* Electrons of the same shell shield each other weakly, so the effective nuclear charge rises and pulls the shell inward.
* The general rise of ionization energy in the table agrees with this: a smaller atom holds its electron more tightly.
e Atomic size decreases steadily: Li > Be > B > C > N > O > F
=2
a MB 2021, CB 2016 | What is ionization potential? | The energy needed to remove one mole of electrons from one mole of gaseous atoms in the ground state, to form one mole of gaseous unipositive ions, is called ionization potential.
a JB 2023 | Define electron affinity. | The energy change when one mole of gaseous atoms in the ground state gains one mole of electrons, to form one mole of gaseous uninegative ions, is called electron affinity.
a CB 2025, DB 2023, BB 2023 | What is electronegativity? | The power of an atom in a covalent molecule to attract the shared electron pair towards itself is called electronegativity.
b DB 2023, RB 2019, CtgB 2015 | Na forms {{Na+}} but not {{Na^2+}}. Explain. | Na is «1s2 2s2 2p6 3s1». Losing the 3s electron needs only 496 kJ/mol and gives the stable neon structure. | The second electron would come from the full inner 2nd shell, which needs 4562 kJ/mol. | Chemical reactions cannot supply this, so {{Na^2+}} does not form.
b MadB 2018 | The 1st ionisation energy of B is less than that of Be. Why? | Be is «1s2 2s2». It loses an electron from a full, stable 2s subshell. | B is «1s2 2s2 2p1». Its 2p electron is higher in energy and shielded by «2s2». | So it leaves more easily: Be 899, B 801 kJ/mol.
b BB 2025 | The 2nd ionization potential of oxygen is greater than that of fluorine. Why? | {{O+}} is «2s2 2p3» and {{F+}} is «2s2 2p4». | The second electron of O leaves a stable half-filled 2p subshell. {{F+}} has a paired electron that is repelled and leaves more easily. | So O (3388) is slightly above F (3374 kJ/mol).
b SylB 2025, DB 2023 | The 1st electron affinity of oxygen is negative but the 2nd is positive. Why? | {{O(g) + e- -> O-(g)}}, ΔH = −141 kJ/mol. The nucleus attracts the electron and energy is released. | {{O-(g) + e- -> O^2-(g)}}, ΔH is positive. The electron has to be pushed into a negative ion. | Energy is absorbed to overcome this repulsion.
#d RB'16,DjB'23,BB'17
f plot {k:'iec'}
q Explain the exceptions in gradational change in ionisation energies of the elements from C to J in stem.
+ Dips at E and H: D is full 2s², G is half-filled 2p³
- Dips at E and H: both have more shells
- Dips at D and G: both are half-filled
- No exception. It rises steadily.
* C to J are Li (3) to Ne (10), the 2nd period. Nuclear charge rises and size falls, so IE should rise steadily.
* **Be (D) > B (E):** Be loses an electron from a full, stable «2s2». B loses a single 2p electron, higher in energy and shielded by «2s2».
* **N (G) > O (H):** N has a half-filled, extra stable «2p3». O is «2p4»: the pair repels, and losing one electron gives stable «2p3».
* Elsewhere IE rises as expected. Ne is highest because of its full octet.
e Actual order: Li < B < Be < C < O < N < F < Ne
#c CtgB'23,MB'25,CB'25,DB'23
s {{P+}}, {{Q^2+}} and {{R^3+}} each cation contains 10 electrons. [P, Q and R are not conventional symbols.]
q Explain the changes in ionization energies of the elements in the stem.
+ Q > R > P
- R > Q > P
- P > Q > R
- Q > P > R
* Protons = 10 + charge, so P, Q, R are Na (11), Mg (12) and Al (13).
* Na «[Ne] 3s1» → Mg «[Ne] 3s2»: charge rises, size falls and the 3s subshell is full, so IE rises (496 → 738).
* Mg → Al «[Ne] 3s2 3p1»: the single 3p electron is higher in energy and shielded by «3s2», so IE falls (738 → 578 kJ/mol).
e Order: Mg > Al > Na, that is **Q > R > P**
#d DB'21
f tab [['Element','Valence electrons','1st IE (kJ/mol)','2nd IE (kJ/mol)'],['Q','«ns1», n = 3','496','4562'],['R','«ns2»','738','1450']]
q Explain the causes of very differences in 2nd ionisation energies of Q and R of stem in comparison to 1st ionisation energy values.
+ Q⁺ breaks a noble-gas core, R⁺ does not
- R⁺ breaks a noble-gas core, Q⁺ does not
- Q has more shells than R
- R⁺ is half-filled
* Q = Na «[Ne] 3s1» and R = Mg «[Ne] 3s2».
* **1st:** both lose a 3s electron. Mg is smaller with a full 3s, so it needs a little more (738 against 496).
* **2nd, Na:** {{Na+}} is «2s2 2p6». The electron must come from the inner, complete octet, so the value jumps about nine times.
* **2nd, Mg:** {{Mg+}} is «[Ne] 3s1». The electron is still in the outer shell and its loss gives the neon structure, so the value only about doubles.
e {{Na+}} breaks a noble-gas core while {{Mg+}} does not. So the 1st values differ little but the 2nd differ hugely.
#d RB'17
f tab [['Period','Group 15','Group 16'],['2nd','A','B'],['3rd','C','D']]
q Explain the changes in ionisation energies of the elements in period and group base both.
+ A > B > C > D
- B > A > D > C
- C > D > A > B
- A > C > B > D
* A = N (1402), B = O (1314), C = P (1012), D = S (1000 kJ/mol).
* **Down a group:** one more shell is added, the outer electron is farther and better shielded, so IE falls: N > P and O > S.
* **Along the period:** IE should rise, but here it falls slightly. N «2p3» and P «3p3» are half-filled and stable.
* O «2p4» and S «3p4» have one paired p orbital whose electrons repel, so one leaves easily.
e Overall: N > O > P > S, that is **A > B > C > D**
#d JB'19,SylB'21,DB'17,DB'16
f plot {k:'eaq'}
q Explain with arguments, the order of changing of electron affinity in the stem.
+ 17 > 9 > 35 > 53
- 9 > 17 > 35 > 53
- 53 > 35 > 17 > 9
- 17 > 35 > 9 > 53
* The elements are F, Cl, Br and I, all «ns2 np5». Each gains one electron to complete its octet.
* Down the group a shell is added each time. Size and shielding grow, so attraction for the electron falls: Cl > Br > I.
* **Exception, F < Cl:** F is very small and its 2nd shell is crowded. The incoming electron is strongly repelled, so less energy is released (328).
* In Cl the 3rd shell is larger and repulsion is small, so more is released (349 kJ/mol).
e Order: Cl > F > Br > I
#d MB'25
f tab [['Period','13','15','16','17'],['2','','Q','R',''],['3','P','','','Z']]
q Although the electron affinity of the element R is negative in the stem, is it similar regarding the element of Q? Analyze.
+ No. For Q it is slightly positive, near zero
- Yes. Both are negative
- No. For Q it is more negative
- Yes. Both are positive
* Q = N «2s2 2p3», R = O «2s2 2p4».
* **O:** it needs two electrons for an octet and has a high effective nuclear charge. Attraction is greater than repulsion, so energy is released (−141 kJ/mol).
* **N:** its 2p subshell is half-filled and extra stable. A new electron must pair up in a very small atom, which causes strong repulsion.
* So energy is not released. A little must be supplied.
e It is not similar: EA of O is negative but that of N is slightly **positive**, close to zero.
#d JB'25
f tab [['Period','13','15','16'],['2','Q','R','M']]
q The order of ionization energy and the order of electron affinity of the stem mentioned elements will be the same or not? Give reasons.
+ Not the same. IE: R > M > Q, EA: M > Q > R
- The same. Both are M > R > Q
- Not the same. IE: M > R > Q, EA: R > M > Q
- The same. Both are R > M > Q
* Q = B «2s2 2p1», R = N «2s2 2p3», M = O «2s2 2p4».
* **IE:** N is half-filled, so removing an electron is hardest. In O the paired electrons repel. B has one shielded 2p electron. B (801) < O (1314) < N (1402).
* **EA:** O is two short of an octet and releases most (141). B releases a little (27). In N the electron must pair in a stable subshell, so about zero.
* The same half-filled stability of N makes its IE highest and its EA lowest.
e Not the same: IE is **N > O > B**, EA is **O > B > N**.
=3
b JB 2023 | Why is the physical state of iodine solid? | {{I2}} is a large molecule with 106 electrons, so its electron cloud is easily polarized. | The van der Waals (dispersion) forces between the molecules are therefore strong. | They hold the molecules in a solid at room temperature.
#d JB'23,BB'25
f plot {k:'p3q'}
s For the 3rd period of the periodic table:
q Analyze the change of melting point of C, D, E, F and G point mentioned of the stimulant.
+ D > C > F > E > G
- C > D > E > F > G
- D > C > E > F > G
- G > F > E > D > C
* C = Al, D = Si, E = P, F = S, G = Cl.
* **Al (660 °C):** metallic bond with 3 free electrons per atom. **Si (1414 °C):** giant covalent network, so many strong bonds must break.
* **P (44 °C):** separate {{P4}} molecules with weak van der Waals forces, so a sharp fall.
* **S (115 °C):** {{S8}} is larger than {{P4}}, so its forces are stronger. **Cl (−101 °C):** {{Cl2}} is small, with the weakest force.
e Order: Si > Al > S > P > Cl
#d CB'25
f plot {k:'d3'}
s X, B and C are at atomic numbers 28, 29 and 30.
q What are the reasons of such a change in the melting point of X, B and C elements of the stem? Analyze.
+ Fewer electrons join the metallic bond: X > B > C
- Atomic mass rises: X < B < C
- C has the most unpaired electrons
- X is a giant covalent solid
* X = Ni «3d8 4s2», B = Cu «3d10 4s1», C = Zn «3d10 4s2».
* Melting point depends on metallic bond strength: how many 4s and unpaired 3d electrons are delocalized.
* **Ni:** 2 unpaired 3d electrons join the 4s electrons, so the bond is strong (1455 °C).
* **Cu:** 3d is full and stable, so mainly the 4s electron takes part (1085 °C).
* **Zn:** both 3d and 4s are full and held tightly, so the bond is weakest (420 °C).
e As 3d and 4s fill up, delocalization falls: Ni > Cu > Zn
#d SylB'25
f plot {k:'halq'}
q Analyze the causes of increasing boiling point of the elements in the stem.
+ Bigger molecules → stronger van der Waals forces
- The X–X bond gets stronger
- Hydrogen bonds get stronger
- Electronegativity increases
* The elements are {{F2}}, {{Cl2}}, {{Br2}} and {{I2}}: non-polar molecules, so only London dispersion forces act.
* Electrons per molecule rise (18, 34, 70, 106) and the molecule gets larger.
* The outer cloud is farther from the nucleus and easily distorted, so instantaneous dipoles are stronger. The contact area is also larger.
* Boiling points: −188, −34, 59, 184 °C. No X–X covalent bond breaks on boiling.
e Van der Waals forces grow, so {{F2 < Cl2 < Br2 < I2}}.
#d BB'19
f plot {k:'twoq'}
q Explain the causes of difference in nature of two graphs of the given stem.
+ Fig-1: structure changes. Fig-2: only size changes
- Fig-1: only size changes. Fig-2: structure changes
- Both: only the nuclear charge matters
- Both: van der Waals forces fall steadily
* Fig-1 is period 3 (Na to Cl). Fig-2 is group 1 (Li to Rb).
* **Fig-1:** Na → Al is metallic with free electrons rising 1 to 3. Si is a giant covalent network, the peak. {{P4}}, {{S8}} and {{Cl2}} are small molecules held by van der Waals forces.
* **Fig-2:** all are metals with one valence electron. Going down, the ion gets larger and holds the free electron less strongly, so the metallic bond weakens evenly.
* Li 181, Na 98, K 63, Rb 39 °C.
e Fig-1 zig-zags because the **structure** changes. Fig-2 falls evenly because only the **size** changes.
=4
a JB 2023 | What is a transition element? | A d-block element that forms at least one stable ion with a partly filled d subshell («d1» to «d9») is called a transition element, e.g. Fe, Cu.
b CB 2025, JB 2023 | Why is the electron configuration of Cr exceptional? | Expected: «[Ar] 3d4 4s2». Actual: «[Ar] 3d5 4s1». | The 3d and 4s levels are close in energy, and a half-filled «3d5» subshell is extra stable. | So one 4s electron moves to 3d.
b CtgB 2025 | Why does Zn not form coloured compounds? | {{Zn^2+}} is «[Ar] 3d10», so all its d orbitals are full. | No d–d transition is possible, and no visible light is absorbed. | So its compounds are white or colourless.
b BB 2019 | Cr is a transition element. Explain. | Cr is «[Ar] 3d5 4s1» and its stable ion {{Cr^3+}} is «[Ar] 3d3». | The d subshell of the ion is partly filled, so Cr is a transition element. | It shows variable oxidation numbers (+2, +3, +6) and forms coloured compounds.
#d MadB'18,DB'23,CtgB'23
s ‘A’ = «[Ar] 3d1 4s2» // ‘B’ = «[Ar] 3d10 4s1»
q Give analysis which of the two elements ‘A’ and ‘B’ will be the transition element that can show properties like (i) variable oxidation number and (ii) complex compound formation.
+ B, because B²⁺ is 3d⁹
- A, because A is 3d¹
- Both A and B
- Neither A nor B
* A = Sc, B = Cu. A transition element needs a stable ion with a partly filled d subshell.
* {{Sc^3+}} is «3d0», empty, so Sc is not one. {{Cu^2+}} is «3d9», so Cu is one.
* **(i)** 3d and 4s of Cu are close in energy, so it can lose one or two electrons: {{Cu2O}}, {{CuSO4}}. Sc shows only +3.
* **(ii)** {{Cu^2+}} is small with high charge density and has vacant orbitals for lone pairs: {{Cu^2+ + 4NH3 -> [Cu(NH3)4]^2+}}
e **B (Cu)** is the transition element that shows both properties.
#c DB'19
f tab [['Element','Valence electrons (n = 4)'],['P','«(n-1)d6 ns2»'],['Q','«(n-1)d10 ns1»'],['R','«(n-1)d10 ns2»']]
q Different oxidation numbers are shown by stem element ‘P’. Explain.
+ 3d and 4s are close in energy, so +2 and +3
- 3d is full, so only +2
- It can only lose 3d electrons
- It gains electrons in some compounds
* P is «3d6 4s2» = Fe (26). Its 3d and 4s energies are very close.
* **+2:** it loses two 4s electrons. {{Fe^2+}} = «3d6», e.g. {{FeO}}, {{FeSO4}}.
* **+3:** it loses one 3d electron more and gets half-filled, stable «3d5», e.g. {{Fe2O3}}, {{FeCl3}}.
e Fe shows +2 and +3 because its 3d and 4s electrons, close in energy, can be lost in steps.
#c CB'25
f plot {k:'d3'}
q The element X (atomic number 28) acts as a catalyst. Explain.
+ Its incomplete 3d orbitals hold the gases on its surface
- It dissolves in the gases
- It is used up in the reaction
- Its full 3d orbitals repel the gases
* X = Ni «[Ar] 3d8 4s2», with an incomplete 3d subshell. {{CH2=CH2 + H2 ->[Ni][180-200 °C] CH3-CH3}}
* **Adsorption:** partly filled 3d orbitals form weak bonds with {{H2}} and {{C2H4}} on the surface.
* **Activation:** the H–H and π bonds weaken, so the activation energy falls.
* **Desorption:** ethane leaves and the surface is free again.
e Ni gives a lower-energy path through its incomplete d orbitals and is not used up.
#c RB'23
s A = …… «(n-1)dx ns1»; here, x ≠ 0.
q Mention the possible values of x of the stem with logic.
+ 5 or 10
- 1 to 10
- 4 or 9
- 5 only
* ns fills before (n−1)d, so a d-block atom normally has «ns2».
* It has «ns1» only when one ns electron moves to make (n−1)d exactly half-filled or completely filled, which are extra stable.
* Cr: «3d4 4s2» → «3d5 4s1». Cu: «3d9 4s2» → «3d10 4s1».
* For x = 1, 2, 3, 6, 7, 8 a shift gives no such stability.
e So **x = 5 or 10**. For n = 4, A is Cr or Cu.
#d RB'23
s A = …… «(n-1)dx ns1»; here, x ≠ 0.
q Is the compound ACl colored if {{A+}} ion is diamagnetic? Analyze.
+ No, it is CuCl with 3d¹⁰
- Yes, it is CuCl with 3d⁹
- Yes, it is CrCl with 3d⁵
- No, it is CrCl with 3d⁵
* x is 5 or 10. {{A+}} forms by losing the ns electron.
* x = 5 → @@11111 → 5 unpaired → paramagnetic. x = 10 → @@22222 → all paired → diamagnetic.
* So x = 10. For n = 4, A is Cu and ACl is {{CuCl}}.
* Colour needs an electron to jump to a vacancy in the upper d level. In «3d10» there is no vacancy, so no d–d transition.
e ACl ({{CuCl}}) is **not coloured**. It is white.
=5
a DB 2016 | What is a ligand? | An ion or molecule that donates a lone pair of electrons to a central metal atom or ion to form a coordinate bond is called a ligand, e.g. {{NH3}}, {{CN-}}.
a RB 2025 | What is a chelating agent? | A ligand with two or more donor atoms that binds one metal ion at several points and forms a ring is called a chelating agent, e.g. EDTA.
a MadB 2018 | Write the formula of tetraamminecopper(II) sulphate. | {{[Cu(NH3)4]SO4}}
b MB 2023 | {{NH3}} is a ligand. Explain. | N in {{NH3}} has a lone pair of electrons. | It donates this pair to a vacant orbital of a metal ion and forms a coordinate bond: {{Cu^2+ + 4NH3 -> [Cu(NH3)4]^2+}} | So it is a neutral, monodentate ligand.
#d RB'25,BB'25,DjB'25,CtgB'25,SylB'23,MB'23
f tab [['Period','8','11','17'],['3','','','Y'],['4','L','M','']]
q Between {{[M(NH3)2]Y}} and {{[M(NH3)4]Y2}} which one will be coloured? Analyze.
+ [M(NH₃)₄]Y₂, because M²⁺ is 3d⁹
- [M(NH₃)₂]Y, because M⁺ is 3d¹⁰
- Both are coloured
- Neither is coloured
* M = Cu, Y = Cl. Cu is +1 in {{[Cu(NH3)2]Cl}} and +2 in {{[Cu(NH3)4]Cl2}}.
* {{Cu+}} is «3d10» @@22222 and {{Cu^2+}} is «3d9» @@22221
* Ligands split the 3d orbitals into two levels with a small gap ΔE = hν in the visible region.
* «3d9» has a vacancy above, so an electron absorbs visible light and jumps (d–d transition). The rest is seen as deep blue.
* «3d10» has no vacancy, so no transition is possible and it is colourless.
e **{{[Cu(NH3)4]Cl2}}** is coloured. {{[Cu(NH3)2]Cl}} is not.
#d DB'23,CtgB'23
f tab [['Element','Valence shell (minimum n)'],['Q','«(n-1)d6 ns2»'],['L','«(n-1)d10 ns2»']]
q Analyze, which one is paramagnetic between {{[Q(CN)6]^3-}} and {{[Q(CN)6]^4-}} ions.
+ [Q(CN)₆]³⁻, with 1 unpaired electron
- [Q(CN)₆]⁴⁻, with 4 unpaired electrons
- Both are paramagnetic
- Both are diamagnetic
* Lowest n is 4, so Q is «3d6 4s2» = Fe. {{CN-}} is a strong-field ligand and pairs up 3d electrons.
* **{{[Fe(CN)6]^3-}}:** {{Fe^3+}}, «3d5». @@11111 → @@22100
* **{{[Fe(CN)6]^4-}}:** {{Fe^2+}}, «3d6». @@21111 → @@22200
* In both, two 3d, one 4s and three 4p orbitals take six {{CN-}} lone pairs: d²sp³, octahedral.
e {{[Fe(CN)6]^3-}} has one unpaired electron, so it is **paramagnetic**. {{[Fe(CN)6]^4-}} is diamagnetic.
#c JB'23,DB'25,RB'25
f tab [['Symbol','Electron config.','n'],['A','«(n-1)d6 ns2»','4'],['B','«(n-1)d10 ns2»','4'],['C⁻','«ns2 np6»','3']]
q Halide of A is paramagnetic but halide of B does not show this property. Explain.
+ A²⁺ has 4 unpaired electrons, B²⁺ has none
- B²⁺ has 4 unpaired electrons, A²⁺ has none
- C⁻ has an unpaired electron
- A²⁺ has 10 d electrons
* A = Fe, B = Zn and {{C-}} = {{Cl-}}, so the halides are {{FeCl2}} and {{ZnCl2}}.
* {{Fe^2+}} «3d6» @@21111 has 4 unpaired electrons. {{Zn^2+}} «3d10» @@22222 has none.
* An unpaired electron spins and acts as a tiny magnet, so it is attracted by a magnetic field. In pairs the effects cancel.
e {{FeCl2}} is **paramagnetic**. {{ZnCl2}} is **diamagnetic**.
#c SylB'23
s Two elements of the 4th period: // A = «(n-1)d10 ns1» // B = «(n-1)d1 ns2»
q Explain the formation of a complex compound by ‘A’ element of the stem.
+ A²⁺ takes 4 lone pairs from NH₃: dsp², square planar
- A²⁺ gives 4 lone pairs to NH₃: sp³
- A²⁺ shares electrons with NH₃: covalent bonds
- A²⁺ takes 6 lone pairs: sp³d²
* A = Cu «3d10 4s1». {{CuSO4 + 4NH3 -> [Cu(NH3)4]SO4}}
* {{Cu^2+}} is «3d9» with vacant 4s and 4p orbitals.
* Each {{NH3}}, the ligand, donates its lone pair and forms a coordinate bond. The coordination number is 4.
* One 3d, one 4s and two 4p orbitals mix: dsp², square planar, 90°.
e {{[Cu(NH3)4]^2+}} joins {{SO4^2-}} by an ionic bond, giving deep-blue **{{[Cu(NH3)4]SO4}}**.
#d DjB'25
f tab [['Element','Valence shell (n = 4)'],['P','«(n-1)d1 ns2»'],['Q','«(n-1)d6 ns2»'],['R','«(n-1)d10 ns2»']]
q {{[Q(CN)6]^3-}} is paramagnetic but {{[Q(H2O)6]^2+}} is diamagnetic. Explain.
+ The statement is half right: both are paramagnetic
- The statement is fully right
- Both are diamagnetic
- Only the second one is paramagnetic
* Q = Fe.
* **{{[Fe(CN)6]^3-}}:** «3d5», strong ligand. @@11111 → @@22100, d²sp³. One unpaired electron, so paramagnetic.
* **{{[Fe(H2O)6]^2+}}:** «3d6», weak ligand. The splitting is less than the pairing energy, so it stays @@21111, sp³d².
* Four unpaired electrons remain, so it is strongly paramagnetic, not diamagnetic.
e Both ions are paramagnetic. The second is even stronger (4 unpaired against 1).
t Careful: the question itself is misprinted. Say so, then show the boxes.
#c BB'25
s {{A^2+}} = «[Ar] (n-1)d6 ns0» // {{B^2+}} = «[Ar] (n-1)d10 ns0»
q {{[A(NH3)6]^2+}} ion does not show magnetic properties. Explain.
+ NH₃ pairs up the 3d⁶ electrons, d²sp³
- A²⁺ has no d electrons
- NH₃ leaves four electrons unpaired
- A²⁺ is 3d¹⁰
* With the Ar core n = 4, so {{A^2+}} is «3d6» = {{Fe^2+}}.
* Taking {{NH3}} as a strong ligand, it pairs the electrons: @@21111 → @@22200
* Two 3d, one 4s and three 4p orbitals form six d²sp³ orbitals and accept six lone pairs (octahedral).
e No electron is left unpaired, so the ion is **diamagnetic**.
t Good to know: the real {{[Fe(NH3)6]^2+}} ion is paramagnetic, because {{NH3}} is only a medium ligand. The board states the result, so write this answer in the exam.
=6
a Class notes | What is an amphoteric oxide? | An oxide that reacts with both acids and bases to form salt and water is called an amphoteric oxide, e.g. {{Al2O3}}, {{ZnO}}.
a Class notes | What is hydrolysis? | The reaction in which a compound is broken down by water is called hydrolysis.
b DB 2025 | {{HNO3}} is more acidic than {{H3PO4}}. Explain. | N and P are both in the +5 state, but N is smaller and more electronegative, so it draws electrons from the O–H bond more strongly. | {{HNO3}} has two =O atoms against one in {{H3PO4}}, so {{NO3-}} is more stable. | {{HNO3}} ionizes completely, while {{H3PO4}} ionizes only partly.
b SylB 2023 | SnO is an amphoteric oxide. Explain. | It reacts with acid: {{SnO + 2HCl -> SnCl2 + H2O}} | It also reacts with alkali: {{SnO + 2NaOH -> Na2SnO2 + H2O}} | Both reactions give salt and water, so SnO is amphoteric.
b MB 2023 | HBr is a stronger acid than HCl. Explain. | Br is larger than Cl, so the H–Br bond is longer and weaker (about 370 against 430 kJ/mol). | HBr therefore releases {{H+}} more easily. | The larger {{Br-}} also spreads its charge better.
b DB 2021 | HF is a weak acid. Explain. | F is very small, so the H–F bond is short and very strong (about 560 kJ/mol). | HF molecules are also held by hydrogen bonds. | So HF ionizes only slightly in water.
b DjB 2019 | Which is the stronger acid, {{H3PO4}} or {{H3AsO4}}? Explain. | P and As are both +5, but P is smaller and has a higher charge density. | It draws electrons from the O–H bond more, so {{H+}} leaves more easily. | So {{H3PO4}} is the stronger acid.
b JB 2025, DB 2021 | Which is the stronger acid, nitrous acid or phosphorous acid? Explain. | N in {{HNO2}} and P in {{H3PO3}} are both +3. | N is smaller, so its charge density is higher and it pulls electrons from the O–H bond more. | So by this rule {{HNO2}} is the stronger acid. (This is the board answer. Measured values say {{H3PO3}} is slightly stronger.)
#d JB'23,MB'25,CB'25,CtgB'25,DjB'21
f tab [['Symbol','Electron config.','n'],['A','«(n-1)d6 ns2»','4'],['B','«(n-1)d10 ns2»','4'],['C⁻','«ns2 np6»','3']]
q Analyze the basic and acidic properties of oxides of A, B and C.
+ A basic, B amphoteric, C acidic
- A amphoteric, B basic, C acidic
- A acidic, B amphoteric, C basic
- All three are amphoteric
* A = Fe, B = Zn, C = Cl. Oxides: {{FeO}}, {{ZnO}}, {{Cl2O7}}.
* **{{FeO}}, basic:** {{FeO + 2HCl -> FeCl2 + H2O}}
* **{{ZnO}}, amphoteric:** {{ZnO + 2HCl -> ZnCl2 + H2O}} and {{ZnO + 2NaOH -> Na2ZnO2 + H2O}}
* **{{Cl2O7}}, strongly acidic:** {{Cl2O7 + H2O -> 2HClO4}}
* The more electronegative the element and the higher its oxidation number, the more covalent and acidic its oxide.
e Acidity: {{FeO}} < {{ZnO}} < {{Cl2O7}}
#c DjB'23,CtgB'17
f tab [['Element','Valence shell (n = 2)'],['Q','«ns2 np3»'],['X','«(n+1)s2 (n+1)p3»'],['A','«(n+1)s2 (n+1)p5»']]
q The oxide element A will be more acidic than the oxide of element X of the stem. Explain.
+ A is +7, smaller and more electronegative
- A is +5 and larger
- X is +7 and more electronegative
- A forms an ionic oxide
* X = P and A = Cl. Highest oxides: {{P2O5}} and {{Cl2O7}}.
* {{P2O5 + 3H2O -> 2H3PO4}} and {{Cl2O7 + H2O -> 2HClO4}}
* P is +5, Cl is +7. Cl is also smaller and more electronegative, so it pulls electrons from the O–H bond more and releases {{H+}} more easily.
* {{H3PO4}} is a weak acid, {{HClO4}} is one of the strongest.
e So {{Cl2O7}} is more acidic than {{P2O5}}.
#d RB'25
s (i) {{FeS2 ->[\Delta] A(s) + B}} (non-metal element) // (ii) {{B(s) + O2(g) ->[\Delta] BO2(g)}} // (iii) {{BO2(g) + O2(g) ->[\Delta] BO3(g)}}
q Which aqueous solution of {{BO2}} and {{BO3}} is more acidic? Analyze with reaction.
+ BO₃, because it gives H₂SO₄
- BO₂, because it gives H₂SO₃
- Both are equally acidic
- Neither reacts with water
* {{FeS2 ->[\Delta] FeS + S}}, so B = S. The oxides are {{SO2}} and {{SO3}}.
* {{SO2 + H2O <=> H2SO3}}, weak and only partly formed. {{SO3 + H2O -> H2SO4}}, strong and complete.
* S is +4 in {{H2SO3}} and +6 in {{H2SO4}}. The higher state pulls electrons from O–H more strongly.
* {{H2SO4}} has two =O atoms, {{H2SO3}} has one. The charge of {{HSO4-}} is spread over three O atoms, so it is more stable.
e The solution of **{{BO3}} ({{SO3}})** is more acidic.
#c CB'23,SylB'25
f plot {k:'hxq'}
s Melting points of the hydrides of halogens (HX) against period:
q Explain the tendency of production of proton in aqueous solution of hydrides of the stem.
+ HI > HBr > HCl > HF
- HF > HCl > HBr > HI
- HCl > HF > HBr > HI
- All are equal
* {{HX + H2O <=> H3O+ + X-}}. How easily {{H+}} is given depends mainly on H–X bond strength.
* Bond energy: HF 560, HCl 430, HBr 370, HI 300 kJ/mol.
* From F to I the atom gets larger, so the H–X bond gets longer, weaker and breaks more easily.
* The larger {{X-}} ion spreads its charge better. HF also has H-bonds and ionizes only slightly.
e Tendency to give a proton: **HI > HBr > HCl > HF**
#c JB'23
f tab [['Period','1','15','17'],['1','X','',''],['2','','Y','K'],['3','','Z','L']]
q Explain why {{ZX3}} compound is more basic than {{YX3}}.
+ Printed the wrong way: NH₃ is the stronger base
- Right: PH₃ is the stronger base
- Both are equally basic
- Neither has a lone pair
* X = H, Y = N, Z = P, so {{YX3}} = {{NH3}} and {{ZX3}} = {{PH3}}. Both have one lone pair and can accept {{H+}}.
* N is small, so its lone pair is packed densely and is given easily to {{H+}}.
* P is larger. Its lone pair is spread over a larger orbital, so it attracts {{H+}} poorly.
* The N–H bond formed is stronger, and {{NH4+}} is stabilized in water by H-bonds.
e The question is printed in reverse. **{{NH3}}** is a much stronger base than {{PH3}}.
#d CtgB'17
s X and Y are members of the 2nd period. Their valence electrons are «ns2 np2» and «ns2 np4».
q {{YH2}} is more strong-acid than {{XH3}}. Explain.
+ O is more electronegative, and OH⁻ is more stable
- N is more electronegative than O
- NH₃ has more H atoms
- H₂O has fewer lone pairs
* {{YH2}} is {{H2O}}. {{XH3}} in period 2 is {{NH3}} (N is «2s2 2p3», so «np2» is a misprint).
* O (3.5) is more electronegative than N (3.0), so O–H is more polar and H leaves more easily as {{H+}}.
* O holds the negative charge in {{OH-}} better than N does in {{NH2-}}, so {{OH-}} is more stable.
* Evidence: {{NH3 + H2O <=> NH4+ + OH-}}. Here water is the acid.
e So {{H2O}} is a stronger acid than {{NH3}}.
#d RB'23,DjB'25,SylB'25,MB'23,BB'23,CB'19
f tab [['Element','Valence shell (n = 2)'],['X','«ns2 np2»'],['Y','«ns2 np4»'],['Z','«(n+1)s2 (n+1)p2»']]
q Analyze that {{ZCl4}} is hydrolyzed but {{XCl4}} is not.
+ Z has vacant 3d orbitals, X has no d orbital
- X has vacant 2d orbitals, Z has none
- Z has a lone pair in ZCl₄
- XCl₄ is ionic
* X = C and Z = Si. In hydrolysis O of {{H2O}} first donates a lone pair, so the central atom needs a vacant orbital.
* **{{SiCl4}}:** Si has empty 3d orbitals. It accepts the pair, goes to five bonds for a moment and loses HCl. This repeats four times.
* {{SiCl4 + 4H2O -> Si(OH)4 + 4HCl}}
* **{{CCl4}}:** the 2nd shell of C has no d orbital and its octet is complete. The small C is also covered by four large Cl atoms. No reaction.
e {{SiCl4}} is hydrolyzed because Si has vacant **3d orbitals**. {{CCl4}} is not.
#c RB'25
f tab [['Species','Outer configuration','n'],['A⁺','«(n-1)s0»','2'],['B','«ns2 np2»','2'],['C','«ns2 np3»','2'],['D⁻','«ns2 np6»','3']]
q {{CD3}} is hydrolyzed but {{BD4}} is not. Explain.
+ N has a lone pair in NCl₃, C has none in CCl₄
- N has vacant 2d orbitals
- C has a lone pair in CCl₄
- NCl₃ is ionic
* B = C, C = N, D = Cl. So {{CD3}} = {{NCl3}} and {{BD4}} = {{CCl4}}. Neither N nor C has d orbitals in shell 2.
* **{{NCl3}}:** the lone pair on N attracts H of water and forms N–H bonds, while OH goes to Cl, which has vacant 3d orbitals.
* {{NCl3 + 3H2O -> NH3 + 3HOCl}}
* **{{CCl4}}:** C has no lone pair to give and no vacant orbital. Water has no point of attack.
e {{NCl3}} is hydrolyzed through the **lone pair on N**. {{CCl4}} is not.
=7
a BB 2023 | What is a pi bond? | The covalent bond formed by the sideways overlap of two parallel p orbitals is called a pi bond.
a Class notes | What is a coordinate covalent bond? | A covalent bond in which both shared electrons come from only one of the two atoms is called a coordinate covalent bond.
a Class notes | What is lone pair electron? | An electron pair in the last energy level that takes no part in ordinary bonding, but can form a coordinate bond, is called a lone pair.
b CtgB 2019 | What types of bonds are present in {{NH4+}} ion? Explain. | N shares three unpaired electrons with three H atoms: three covalent bonds. | Its lone pair goes to the empty 1s orbital of {{H+}}: one coordinate bond. | After formation all four N–H bonds are identical.
b MadB 2018 | {{O2}} molecule contains a pi bond. Explain. | O is «2s2 2px2 2py1 2pz1», with two unpaired electrons. | The 2p orbitals along the axis overlap head-on and form a σ bond. | The other two are parallel and overlap sideways to form a π bond. So O=O has one σ and one π bond.
b CtgB 2019 | s-orbital does not form a pi bond. Why? | A π bond needs sideways overlap of two parallel lobes. | An s orbital is spherical and has no direction. | It overlaps only along the axis, so it forms only σ bonds.
b CtgB 2017 | A coordinate bond is a sigma bond. Explain. | The filled orbital of the donor and the empty orbital of the acceptor overlap head-on along the axis, as in {{NH3 + H+ -> NH4+}}. | Head-on overlap gives a σ bond. | Only the source of the electron pair is different.
b CB 2016 | Explain why {{N2}} gas is used as inert medium. | N≡N has a triple bond of very high bond energy (about 945 kJ/mol) and is non-polar. | So {{N2}} hardly reacts at ordinary temperature. | It keeps oxygen out of food packets, bulbs and reactions.
b Class notes | {{H3O+}} forms but {{H4O^2+}} cannot be formed. Why? | O in {{H2O}} donates one lone pair to {{H+}} and forms {{H3O+}}. | {{H3O+}} is positively charged, so it repels another {{H+}}. | Its remaining lone pair is held tightly, so a second coordinate bond does not form.
#c CB'17
f tab [['Period','1','15','17'],['1st','X','',''],['2nd','','Y',''],['3rd','','','Z']]
q As per stem, explain the bonds present in compound {{YX4Z}}.
+ Covalent, coordinate and ionic
- Covalent and ionic only
- Ionic only
- Coordinate and hydrogen only
* X = H, Y = N, Z = Cl, so {{YX4Z}} is {{NH4Cl}}.
* **Covalent:** N shares its three unpaired electrons with three H atoms.
* **Coordinate:** N gives its lone pair to the empty 1s orbital of {{H+}}: {{NH3 + H+ -> NH4+}}
* **Ionic:** {{NH4+}} and {{Cl-}} are held by electrostatic attraction.
e {{NH4Cl}} contains covalent, coordinate and ionic bonds.
#c CB'25,CtgB'15
f tab [['Period','13','17'],['2','X','Y']]
s Reaction: {{XY3 + Y- -> XY4-}}
q What are the bonds present in {{XY4-}} compound? Explain.
+ 3 covalent + 1 coordinate
- 4 ionic
- 2 covalent + 2 coordinate
- 1 covalent + 3 coordinate
* X = B, Y = F, so {{XY4-}} is {{BF4-}}: {{BF3 + F- -> BF4-}}
* Excited B is «2s1 2p2». It shares three electrons with three F atoms: 3 covalent bonds.
* B now has only six electrons and an empty 2p orbital. {{F-}} donates a lone pair into it: 1 coordinate bond.
* After formation all four B–F bonds are equal.
e {{BF4-}} has **three covalent bonds and one coordinate bond**.
#d CtgB'25,DjB'25,MB'25,DjB'23
f tab [['Element','Valence','n'],['P','«ns2 np1»','3'],['X','«(n+1)s2 (n+1)p3»','2'],['Y','«ns2 np3»','2'],['Z','«(n+1)s2 (n+1)p5»','2']]
q Analyze with reasons whether formation of {{XZ5}} and {{YZ5}} is possible or not as per stem.
+ XZ₅ forms, YZ₅ does not
- YZ₅ forms, XZ₅ does not
- Both form
- Neither forms
* X = P, Y = N, Z = Cl: {{PCl5}} and {{NCl5}}. Five covalent bonds need five unpaired electrons.
* **P:** «3s2 3p3» → «3s1 3p3 3d1». Empty 3d is close in energy, so 5 unpaired electrons form. sp³d, trigonal bipyramidal, 10 electrons round P.
* **N:** shell 2 has only 2s and 2p. There is no 2d orbital and 3d is far too high, so the 2s pair cannot be unpaired.
* N has at most three unpaired electrons ({{NCl3}}) and cannot hold more than 8.
e {{PCl5}} can form but {{NCl5}} cannot.
#c CB'23
f tab [['Period','1','15','16'],['1st','Q','',''],['2nd','','P',''],['3rd','','','R']]
q Element R of the stem can form six bonds. Explain.
+ 3d lets it have 6 unpaired electrons, sp³d²
- It has six unpaired electrons in the ground state
- It loses six electrons to form S⁶⁺
- It uses 2d orbitals
* R = S. Ground state: «3s2 3p4», 2 unpaired electrons.
* One 3p and one 3s electron are promoted to empty 3d orbitals: «3s1 3p3 3d2», six unpaired electrons.
* One 3s, three 3p and two 3d orbitals mix to give six sp³d² orbitals directed to the corners of an octahedron.
* They overlap with six F atoms to form {{SF6}} (90°), with 12 electrons round S.
e S can form six bonds because it can expand its octet using 3d orbitals.
#c DjB'21,MB'25,SylB'16
s A = «[Ne] 3s2 3p1» // D = «[Ne] 3s2 3p5»
q At low temperature, atomic weight of {{AD3}} becomes double. Explain.
+ Two AlCl₃ join by coordinate bonds: Al₂Cl₆
- AlCl₃ takes up water
- Two AlCl₃ join by hydrogen bonds
- Al gains three more Cl⁻ ions
* A = Al, D = Cl, so {{AD3}} is {{AlCl3}}. Its bonds are largely covalent and Al has only six valence electrons.
* At low temperature a Cl atom of each molecule gives a lone pair to the Al atom of the other: coordinate bonds.
* Both Al atoms get an octet: {{2AlCl3 <=> Al2Cl6}}
* Molecular mass: 133.5 → 2 × 133.5 = 267.
e {{AlCl3}} exists as the dimer **{{Al2Cl6}}**, so the molecular mass doubles.
#c DB'25
s X = … «(n-2)s2 (n-2)p6» // Y = … «ns2 np6» // {{Z-}} = … «(n-3)s2 (n-3)p6» // [n = 5]
q Explain why ‘X’ forms clathrate compounds?
+ It is trapped in cages of the host, no chemical bond
- It shares electrons with water
- It forms ionic bonds with quinol
- It forms hydrogen bonds with ice
* n = 5, so X is «3s2 3p6» = argon. With a full octet and very high IE it forms no ordinary bond.
* When water or quinol crystallizes under high pressure of Ar, its H-bonded molecules build a cage-like lattice.
* Ar atoms are the right size to be trapped in the holes: {{Ar.6H2O}}
* Only weak van der Waals forces hold them. He and Ne are too small and slip out.
e Ar forms clathrates by being physically trapped, not by chemical bonding.
#d DB'25
s X = … «(n-2)s2 (n-2)p6» // Y = … «ns2 np6» // {{Z-}} = … «(n-3)s2 (n-3)p6» // [n = 5]
q Will the formation of all {{YZ2}}, {{YZ4}}, {{YZ6}} and {{YZ8}} compounds be possible? Analyze.
+ All except YZ₈
- All four are possible
- Only YZ₂ is possible
- None. Y is a noble gas
* Y = Xe, Z = F. Xe is large, its IE is close to that of {{O2}}, and it has empty 5d orbitals.
* Each 5p pair broken gives two unpaired electrons, that is, two bonds.
* 1 pair: {{XeF2}}, sp³d, linear. 2 pairs: {{XeF4}}, sp³d², square planar. 3 pairs: {{XeF6}}, sp³d³, distorted octahedral.
* {{XeF8}} would need the 5s pair broken too, which costs far too much energy. Eight F atoms would also be too crowded.
e {{XeF2}}, {{XeF4}} and {{XeF6}} can form, but **{{XeF8}} cannot**.
=8
a SylB 2023 | What is called hybridization of orbitals? | The mixing of orbitals of nearly equal energy of the same atom, to form the same number of new orbitals of equal energy and shape, is called hybridization of orbitals.
b CB 2025 | {{CH4}} is a non-polar molecule. Explain. | The C–H bonds are only slightly polar (2.5 and 2.1). | {{CH4}} is a regular tetrahedron, so its four equal bond dipoles cancel. | The net dipole moment is zero, so it is non-polar.
#c JB'25,DB'23,CtgB'23
f tab [['Element','Valence shell (n = 2)'],['X','«ns2 np1»'],['Y','«(n+1)s2 (n+1)p1»'],['Z','«ns2 np5»'],['Q','«(n+1)s2»']]
q Explain the shape of {{XZ4-}} by orbital hybridization.
+ sp³, regular tetrahedron, 109.5°
- sp², trigonal planar, 120°
- dsp², square planar, 90°
- sp³, pyramidal, 107°
* X = B, Z = F, so the ion is {{BF4-}}. B* is «2s1 2px1 2py1 2pz0».
* One 2s and three 2p orbitals (one empty) mix to form four sp³ orbitals.
* Three overlap with 2p of three F atoms: σ bonds. The empty one accepts a lone pair of {{F-}}: coordinate σ bond.
* Four bond pairs and no lone pair repel equally.
e {{BF4-}} is **sp³**, a regular tetrahedron with 109.5°.
#c CtgB'25,MB'21,CtgB'19
f tab [['Period','1','16','17'],['1','X','',''],['2','','Y','Z']]
q Explain the shape of {{X3Y+}} with the help of hybridization.
+ sp³, trigonal pyramid, about 107°
- sp², trigonal planar, 120°
- sp³, V-shaped, 104.5°
- sp³, tetrahedral, 109.5°
* X = H, Y = O, so {{X3Y+}} is {{H3O+}}. O is «2s2 2px2 2py1 2pz1».
* One 2s and three 2p mix to give four sp³ orbitals: two with lone pairs, two with single electrons.
* Two O–H σ bonds form. One lone pair is donated to {{H+}}: a coordinate bond.
* Now there are 3 bond pairs and 1 lone pair. The lone pair pushes the bonds from 109.5° to about 107°.
e {{H3O+}} is **trigonal pyramidal**, like {{NH3}}.
#c MB'23,JB'25
f tab [['Period','6','12','16'],['3','','','B'],['4','C','E','']]
q Explain structure of {{H2B}} with the help of hybridization.
+ sp³, V-shaped, about 92°
- sp, linear, 180°
- sp², V-shaped, 120°
- sp³, V-shaped, 104.5°
* B = S, so {{H2B}} is {{H2S}}. S is «3s2 3px2 3py1 3pz1».
* One 3s and three 3p orbitals mix to form four sp³ orbitals. Two hold lone pairs, two overlap with 1s of H.
* Two lone pairs squeeze the bonds strongly.
* S is large and only weakly electronegative, so the bond pairs are far apart and resist little.
e {{H2S}} is angular (V-shaped) with an angle of about **92.1°**.
#c SylB'25,RB'23
s X → HF // Y → {{H2S}} // Z → {{CO2}}
q Explain the hybridization of the two elements of compound Z.
+ C is sp, O is sp²
- C is sp², O is sp
- Both are sp
- C is sp³, O is sp²
* **C:** «2s1 2px1 2py1 2pz1». 2s and one 2p mix to give two sp orbitals at 180°. Two 2p orbitals stay unhybridized.
* **O:** «2s2 2p4». 2s and two 2p give three sp² orbitals: two hold lone pairs, one has a single electron. One 2p stays unhybridized.
* sp of C overlaps head-on with sp² of each O: two σ bonds.
* The unhybridized 2p orbitals overlap sideways: two π bonds.
e In {{CO2}}, C is **sp** and each O is **sp²**. The molecule is linear, 180°.
#c CB'16
f tab [['Period','2','14'],['2nd','A','B'],['3rd','D','E']]
q Explain the molecular structure of halide of ‘A’ in given stem.
+ sp, linear, 180°
- sp², V-shaped, 120°
- sp³, tetrahedral, 109.5°
- Ionic, no fixed shape
* A = Be. Take its halide {{BeCl2}}.
* Be: «1s2 2s2» → Be*: «1s2 2s1 2px1»
* 2s and one 2p orbital mix to form two sp orbitals at 180°. Each overlaps with 3p of a Cl atom: two σ bonds.
* Two bond pairs and no lone pair stay as far apart as possible. The two dipoles cancel, so it is non-polar.
e {{BeCl2}} is **linear**, Cl–Be–Cl = 180°.
#c DB'25
f tab [['Period','14','15','16'],['2nd','A','B','M'],['3rd','C','D','N']]
q Explain the molecular formation of unsaturated compound {{A2H4}}.
+ sp² carbons: 5σ + 1π, planar
- sp³ carbons: 7σ, tetrahedral
- sp carbons: 3σ + 2π, linear
- sp² carbons: 4σ + 2π, planar
* A = C, so {{A2H4}} is ethene, {{CH2=CH2}}. C* is «2s1 2px1 2py1 2pz1».
* On each C, 2s and two 2p mix to form three sp² orbitals at 120°. One 2p stays unhybridized.
* **σ (5):** one C–C (sp²–sp²) and four C–H (sp²–s).
* **π (1):** the two parallel 2p orbitals overlap sideways, above and below the plane.
e Ethene is planar, about 120°. It is unsaturated because its weak π bond opens easily.
#d BB'23
f tab [['Period','1','14'],['1','A',''],['2','','E'],['3','','D']]
q Analyze the reason of difference of the bond angles in the two compounds {{E2A2}} and {{E2A4}} by the hybridization of central atom.
+ E₂A₂ sp, 180°. E₂A₄ sp², 120°
- E₂A₂ sp², 120°. E₂A₄ sp, 180°
- E₂A₂ sp, 180°. E₂A₄ sp³, 109.5°
- Both sp², 120°
* E = C, A = H: ethyne {{C2H2}} and ethene {{C2H4}}. Excited C is «2s1 2p3» in both.
* **Ethene:** s + two p → three sp². One 2p is left for one π bond. Three groups spread out in a plane.
* **Ethyne:** s + one p → two sp. Two 2p are left for two π bonds. Two groups lie opposite each other.
* Hybrid orbitals stay as far apart as possible: three at 120°, two at 180°. π bonds do not fix the angle.
e The difference comes from **sp² (120°) against sp (180°)**.
#d RB'23
f mols {m:[{c:'Y',a:[[215,'A'],[270,'A'],[-35,'A']],n:'YA₃'},{c:'X',a:[[90,'B'],[210,'B'],[-30,'B']],n:'XB₃'}]}
s A: period 1, group 1. In period 2: X group 13, Y group 15, D group 16, B group 17.
q Analyze that, in hybridization of X and Y of the stem there are difference.
+ X is sp², Y is sp³
- X is sp³, Y is sp²
- Both are sp²
- Both are sp³
* The structures are {{NH3}} (Y = N) and {{BF3}} (X = B).
* **B:** «2s1 2px1 2py1». One 2s and two 2p give three sp² orbitals. 3 bond pairs, no lone pair: planar, 120°.
* **N:** «2s2 2px1 2py1 2pz1». One 2s and three 2p give four sp³ orbitals. 3 bond pairs and 1 lone pair: pyramid, 107°.
e X (B) is **sp²** and Y (N) is **sp³**, because N has one more electron group, its lone pair.
#d CB'25,CtgB'15
f tab [['Period','13','17'],['2','X','Y']]
s Reaction: {{XY3 + Y- -> XY4-}}
q Whether the hybridization of X will change or not in the reaction of the stem? Analyze.
+ It changes from sp² to sp³
- It changes from sp³ to sp²
- It stays sp²
- It stays sp³
* The reaction is {{BF3 + F- -> BF4-}}
* **Before:** B* is «2s1 2px1 2py1 2pz0». Three sp² orbitals, planar, 120°. The empty 2p makes B a Lewis acid.
* **During:** {{F-}} donates a lone pair. To form a fourth σ bond the empty 2p must also join the mixing.
* **After:** four sp³ orbitals, 3 covalent + 1 coordinate bond, tetrahedral, 109.5°.
e The hybridization of X changes from **sp² to sp³**.
#d BB'19
f tab [['Period','2','14','16','17'],['2','','P','Q','X'],['3','','','','Y'],['4','A','','','Z']]
q Element ‘P’ can form different hydrides with different hybridizations, but element ‘Q’ can form hydride with only one type of hybridization. Explain why.
+ C can form C–C multiple bonds, O only σ bonds with H
- O can form multiple bonds with H
- C has two lone pairs, O has none
- O has empty d orbitals
* P = C, Q = O. Excited C has four unpaired electrons and no lone pair, and C atoms join by single, double or triple bonds.
* {{CH4}}: sp³, 109.5°. {{C2H4}}: sp², 120°. {{C2H2}}: sp, 180°. The unmixed 2p orbitals form π bonds.
* O has two unpaired electrons, and both go into σ bonds with H. H has only 1s and cannot form a π bond.
* So O always has 2 bond pairs + 2 lone pairs = 4 orbitals: sp³ in {{H2O}}.
e C shows sp³, sp² and sp because it can form **multiple bonds**. O in its hydride is only sp³.
=9
b Class notes | Why is the bond angle of {{NF3}} smaller than that of {{NH3}}? | Both have three bond pairs and one lone pair on N. | F is more electronegative than N, so the bond pairs in {{NF3}} are pulled away from N. In {{NH3}} they lie close to N. | So bp–bp repulsion is weaker in {{NF3}} and the lone pair squeezes its bonds more (102.5° against 107°).
#d DjB'16,RB'25,DjB'25,DjB'23,SylB'23,CtgB'23,DB'21
f mols {m:[{c:'A',a:[[90,'H'],[200,'H','h'],[255,'H','w'],[-20,'H']],n:'109.5°'},{c:'B',a:[[215,'H'],[270,'H'],[-35,'H']],lp:[90],n:'107°'},{c:'D',a:[[230,'H'],[-50,'H']],lp:[50,130],n:'104.5°'}]}
s [Atomic numbers of A, B, D are 6, 7, 8.]
q Explain the influence of lone-pair electrons on the molecular shapes of three types molecules of the stem.
+ More lone pairs → smaller angle
- More lone pairs → larger angle
- Lone pairs change the hybridization
- Lone pairs have no effect
* The molecules are {{CH4}}, {{NH3}} and {{H2O}}. All are sp³ with four electron pairs, so each would be 109.5°.
* Repulsion: lp–lp > lp–bp > bp–bp. A lone pair is held by one nucleus and lies closer to the centre.
* **{{CH4}}:** 4 bp, 0 lp → regular tetrahedron, 109.5°
* **{{NH3}}:** 3 bp, 1 lp → pyramid, 107°
* **{{H2O}}:** 2 bp, 2 lp → V-shape, 104.5°
e With the same hybridization, more lone pairs mean a smaller angle: {{CH4}} > {{NH3}} > {{H2O}}
#c JB'25,DB'23
f plot {k:'h15'}
q In the stem, why bond angle of {{YH3}} is smaller than that of {{XH3}}? Explain.
+ P is larger and less electronegative than N
- P has two lone pairs
- P is sp² hybridized
- P is more electronegative than N
* {{XH3}} = {{NH3}} (107°) and {{YH3}} = {{PH3}} (93.5°). Both have 3 bond pairs and 1 lone pair.
* **N** is small and electronegative (3.0). The bond pairs are close to N and to each other, so bp–bp repulsion is strong and resists the lone pair.
* **P** is larger and its EN (2.1) equals that of H. The bond pairs lie far apart, so bp–bp repulsion is weak.
* So the lone pair presses the P–H bonds together much more.
e The angle in {{PH3}} is smaller because P is larger and less electronegative.
#d JB'17
f tab [['Period','1','16','17'],['1st','A','',''],['2nd','','D','E'],['3rd','','M','']]
q Explain the difference in bond-angles of {{A2D}} and {{A2M}}.
+ A₂D 104.5° > A₂M 92.1°
- A₂D 92.1° < A₂M 104.5°
- Both are 104.5°
- Both are 109.5°
* {{A2D}} = {{H2O}} and {{A2M}} = {{H2S}}. Both have 2 bond pairs and 2 lone pairs, so both are V-shaped.
* **{{H2O}}:** O is small and highly electronegative (3.5). The bond pairs are near O and each other, so their repulsion partly balances the lone pairs.
* **{{H2S}}:** S is larger and less electronegative (2.5). The bond pairs are far apart and repel weakly, so the lone pairs squeeze them more.
e {{H2O}} (104.5°) > {{H2S}} (92.1°), because O is smaller and more electronegative.
#d MB'25,BB'25,CB'17
f tab [['Element','Period','Configuration'],['W','1','«ns1»'],['Y','2','«ns2 np4»'],['Z','3','«ns2 np3»']]
q Analyze whether the addition of {{H+}} to the compound {{W2Y}} will change the bond angle or not.
+ Yes, it opens from 104.5° to about 107°
- Yes, it closes from 107° to 104.5°
- No, it stays 104.5°
- Yes, it opens to 120°
* {{W2Y}} is {{H2O}}: {{H2O + H+ -> H3O+}}
* **{{H2O}}:** sp³, 2 bond pairs + 2 lone pairs. Strong lp–lp repulsion, 104.5°, V-shape.
* O gives one lone pair to the empty 1s orbital of {{H+}}: a coordinate bond.
* **{{H3O+}}:** still sp³, 3 bond pairs + 1 lone pair. The lp–lp repulsion is gone, so the angle opens.
e The angle increases from 104.5° to about **107°**, and the shape changes from V to pyramidal.
#d JB'23
f tab [['Period','1','15','17'],['1','X','',''],['2','','Y','K'],['3','','Z','L']]
q Do you think {{YK3}} and {{YL3}} compounds contain same hybridization and bond angles? Analyze with logic.
+ Same hybridization, but YL₃ > YK₃ in angle
- Same hybridization, but YK₃ > YL₃ in angle
- Both hybridization and angle are the same
- Hybridization differs, angle is the same
* {{YK3}} = {{NF3}} and {{YL3}} = {{NCl3}}. In both, N is **sp³**: 3 σ bonds + 1 lone pair, pyramidal.
* **{{NF3}}:** F (4.0) is more electronegative than N (3.0). The bond pairs move away from N, so bp–bp repulsion is weak. Angle ≈ 102.5°.
* **{{NCl3}}:** EN of Cl and N are nearly equal. The bond pairs stay closer to N and repel more. Large Cl atoms also crowd each other. Angle ≈ 107°.
e Hybridization is the same (sp³), but the angles differ: **{{NCl3}} > {{NF3}}**
#d CB'23
f tab [['Period','1','15','16'],['1st','Q','',''],['2nd','','P',''],['3rd','','','R']]
q Whether the bond angle of {{PQ4+}} and {{Q2R}} is identical or not? Analyze.
+ Not identical: 109.5° and 92.1°
- Identical: both 109.5°
- Not identical: 107° and 104.5°
- Identical: both 92.1°
* {{PQ4+}} = {{NH4+}} and {{Q2R}} = {{H2S}}. The centre is taken as sp³ in both.
* **{{NH4+}}:** the lone pair of N is given to {{H+}}. 4 bond pairs, no lone pair: regular tetrahedron, 109.5°.
* **{{H2S}}:** 2 bond pairs + 2 lone pairs. The lone pairs push the S–H bonds together.
* S is also large and hardly more electronegative than H, so the bond pairs resist weakly: 92.1°.
e Not identical: **{{NH4+}} (109.5°) > {{H2S}} (92.1°)**
#d DB'25
s (i) {{FeS2 ->[\Delta] A(s) + B}} (non-metal element) // (ii) {{B(s) + O2 -> BO2(g)}} // (iii) {{BO2 + O2 -> BO3(g)}}
q Explain whether the bond angle of {{BO2}} and {{BO3}} be same or not. Analyze with hybridization.
+ Not the same: BO₂ 119.5°, BO₃ 120°
- The same: both exactly 120°
- Not the same: BO₂ 180°, BO₃ 120°
- Not the same: BO₂ 104.5°, BO₃ 109.5°
* B = S, so the oxides are {{SO2}} and {{SO3}}.
* **{{SO2}}:** S* is «3s2 3p3 3d1». 3s and two 3p form three sp² orbitals: two σ bonds and one lone pair. The rest form two π bonds.
* The lone pair pushes the bonds: 119.5°, V-shaped.
* **{{SO3}}:** S* is «3s1 3p3 3d2». Again three sp² orbitals, but all three form σ bonds. No lone pair: flat triangle, exactly 120°.
e Not the same, though S is sp² in both. The **lone pair** in {{SO2}} makes the difference.
#d RB'17
s Valence electrons: // A → «ns2 np4», (n = 2) // B → «ns2 np3», (n = 3)
q Explain the influence of lone-pair electrons on the molecular shapes of hydrides of elements ‘A’ and ‘B’.
+ H₂O: V, 104.5°. PH₃: pyramid, 93.5°
- H₂O: V, 93.5°. PH₃: pyramid, 104.5°
- H₂O: linear, 180°. PH₃: planar, 120°
- Both are pyramids, 107°
* A = O, B = P. Four electron pairs would give 109.5°, but lone pairs repel more than bond pairs.
* **{{H2O}}:** 2 lone pairs → V-shape. O is small and electronegative, so the bond pairs are close and resist: 104.5°.
* **{{PH3}}:** 1 lone pair → pyramid. P is large with EN equal to H, so the bond pairs are far apart and resist weakly: 93.5°.
* So {{PH3}} has fewer lone pairs but a smaller angle.
e Lone pairs decide the **shape**. Size and EN of the central atom decide **how far** the angle falls.
=10
a RB 2023 | What is polarization? | The distortion of the electron cloud of an anion by the attraction of a nearby cation is called polarization.
b MB 2025 | Why is the melting point of {{FeCl3}} lower than that of {{FeCl2}}? | {{Fe^3+}} has a higher charge and smaller size than {{Fe^2+}}. | By Fajans' rule it polarizes {{Cl-}} more, so {{FeCl3}} is more covalent. | It melts at about 306 °C, while the more ionic {{FeCl2}} melts at about 677 °C.
b RB 2023 | The melting point of {{MgCl2}} is lower than that of NaCl. Why? | {{Mg^2+}} is smaller and more highly charged than {{Na+}}. | By Fajans' rule it polarizes {{Cl-}} more, so {{MgCl2}} has more covalent character. | Melting points: NaCl 801 °C, {{MgCl2}} 714 °C.
#d MB'23,BB'25,CtgB'23,DB'21,DB'19
s A → «1s2 2s2 2p6 3s1» // B → «1s2 2s2 2p6 3s2» // C → «1s2 2s2 2p6 3s2 3p1»
q Analyze the cause of arranging the chloride compounds of elements mentioned in the stem in order of melting points.
+ ACl > BCl₂ > CCl₃
- CCl₃ > BCl₂ > ACl
- BCl₂ > ACl > CCl₃
- ACl > CCl₃ > BCl₂
* The chlorides are {{NaCl}}, {{MgCl2}} and {{AlCl3}}. The anion is the same, so the cation decides.
* Fajans' rule: higher charge and smaller size of the cation → more polarization → more covalent.
* Charge +1, +2, +3 and radius 0.095, 0.065, 0.050 nm. So covalent character: {{AlCl3}} > {{MgCl2}} > {{NaCl}}
* {{NaCl}} has a strong ionic lattice (801 °C). {{MgCl2}} is partly covalent (714 °C). {{AlCl3}} leaves as {{Al2Cl6}} molecules near 180 °C.
e Melting point: **{{NaCl}} > {{MgCl2}} > {{AlCl3}}**
#c RB'25
f tab [['Period','8','11','17'],['3','','','Y'],['4','L','M','']]
q {{LY3}} is more covalent in nature than {{LY2}}. Explain.
+ L³⁺ has more charge and is smaller, so it polarizes more
- L³⁺ is larger than L²⁺
- Y⁻ is larger in LY₃
- L²⁺ has more charge density
* L = Fe, Y = Cl: {{FeCl3}} and {{FeCl2}}. The anion is the same.
* {{Fe^3+}} has a higher charge and smaller radius (0.064 against 0.076 nm), so its charge density is much higher.
* By Fajans' rule it distorts the cloud of {{Cl-}} more, and electron density is shared.
* Evidence: {{FeCl3}} melts at about 306 °C and dissolves in organic solvents. {{FeCl2}} melts at about 677 °C.
e So {{FeCl3}} is more covalent than {{FeCl2}}.
#d All'18
f tab [['Elements','X','Y','Z'],['Atomic number','13','20','30']]
q Evaluate the causes of differences in ionic character of the chloride compounds of ‘Y’ and ‘Z’ of stem.
+ YCl₂ is more ionic, because Z²⁺ has an 18-electron shell
- ZCl₂ is more ionic, because Z²⁺ is larger
- Both are equally ionic, both are +2
- YCl₂ is more covalent, because Y²⁺ is smaller
* Y = Ca, Z = Zn: {{CaCl2}} and {{ZnCl2}}. Both cations are +2 and the anion is the same.
* {{Ca^2+}} is «3s2 3p6» (8 outer electrons). {{Zn^2+}} is «3s2 3p6 3d10» (18 outer electrons).
* 3d electrons shield poorly, so {{Zn^2+}} has a larger effective nuclear charge. It is also smaller (0.074 against 0.099 nm).
* So it polarizes {{Cl-}} more. Evidence: {{CaCl2}} melts at 772 °C, {{ZnCl2}} at about 290 °C.
e **{{CaCl2}} is more ionic**. {{ZnCl2}} is more covalent.
#c BB'19,JB'19
f tab [['Period','2','14','16','17'],['2','','P','Q','X'],['3','','','','Y'],['4','A','','','Z']]
q Explain the actual gradation of melting points of the compounds formed with ‘A’ element and X, Y, Z separately.
+ AX₂ > AY₂ > AZ₂
- AZ₂ > AY₂ > AX₂
- AY₂ > AX₂ > AZ₂
- All are equal
* A = Ca, X = F, Y = Cl, Z = Br: {{CaF2}}, {{CaCl2}}, {{CaBr2}}. The cation is the same.
* Anion size: {{F-}} < {{Cl-}} < {{Br-}}. By Fajans' rule a larger anion is polarized more easily, so the compound is more covalent.
* Small {{F-}} also comes closest to {{Ca^2+}}, so {{CaF2}} has the largest lattice energy.
* Melting points are about 1418, 772 and 740 °C.
e Order: **{{CaF2}} > {{CaCl2}} > {{CaBr2}}**
#d BB'23
f tab [['Element','Configuration'],['D','«1s1»'],['X','«[He] 2s2 2p4»'],['G','«[He] 2s2 2p5»'],['E','«[Ne] 3s1»']]
q Which one between the compound {{E2X}} and EG is more covalent in nature? Analyze.
+ E₂X, because X²⁻ has more charge and is larger
- EG, because G is more electronegative
- EG, because G⁻ is larger
- Both are equal, the cation is the same
* E = Na, X = O, G = F: {{Na2O}} and {{NaF}}. The cation is the same, so the anion decides.
* {{O^2-}} and {{F-}} both have 10 electrons. {{O^2-}} has 8 protons and {{F-}} has 9, so {{O^2-}} is larger and its cloud is looser.
* {{O^2-}} also has the higher charge. By Fajans' rule it is polarized more easily.
* EN difference agrees: Na–O 2.6, Na–F 3.1.
e **{{Na2O}}** is more covalent than {{NaF}}, though both are mainly ionic.
#d DB'17
f tab [['Period','1','2','14','17'],['2nd','','','','X'],['3rd','P','Q','R','Y']]
q Describe nature of compounds of ‘Y’ with P, Q, R.
+ PY ionic, QY₂ partly covalent, RY₄ covalent
- All three are ionic
- PY covalent, QY₂ ionic, RY₄ ionic
- All three are covalent
* The compounds are {{NaCl}}, {{MgCl2}} and {{SiCl4}}.
* **{{NaCl}}, ionic:** EN difference 2.1. Crystalline, 801 °C, conducts when molten.
* **{{MgCl2}}, ionic with some covalent character:** {{Mg^2+}} is smaller with a higher charge, so it polarizes {{Cl-}} a little (714 °C).
* **{{SiCl4}}, covalent:** Si shares four pairs. Tetrahedral, volatile liquid (58 °C), does not conduct, hydrolysed by water.
e Ionic character: **{{NaCl}} > {{MgCl2}} > {{SiCl4}}**
#d SylB'21
f tab [['Period','1','2','13','17'],['2','','','','P'],['3','X','Y','Z','Q'],['4','','','','R']]
q Evaluate the rank of solubility of the compounds formed by X and Q, Y and Q, Z and Q in water of stem.
+ XQ > YQ₂ > ZQ₃
- ZQ₃ > YQ₂ > XQ
- YQ₂ > XQ > ZQ₃
- All are insoluble
* The compounds are {{NaCl}}, {{MgCl2}} and {{AlCl3}}. Water is polar, so more ionic compounds are expected to dissolve better.
* Charge rises and size falls from {{Na+}} to {{Al^3+}}, so polarizing power rises.
* Covalent character: {{AlCl3}} > {{MgCl2}} > {{NaCl}}
e Expected solubility: **{{NaCl}} > {{MgCl2}} > {{AlCl3}}**
t Good to know: this is the answer expected from Fajans' rule. In reality all three are very soluble, and {{AlCl3}} reacts with water.
#d DB'23,SylB'16
f tab [['Element','Outermost shell (n = 3)'],['D','«ns2»'],['E','«ns2 np1»'],['F','«(n+1)s2»']]
q Which of {{DCO3}} and {{FCO3}} decomposes at higher heat? Analyze with logic.
+ FCO₃, because F²⁺ is larger and polarizes less
- DCO₃, because D²⁺ is smaller
- FCO₃, because F²⁺ has more charge
- Both at the same temperature
* D = Mg, F = Ca. {{MgCO3 ->[\Delta] MgO + CO2}} and {{CaCO3 ->[\Delta] CaO + CO2}}
* Both cations are +2, but {{Mg^2+}} (0.065 nm) is smaller than {{Ca^2+}} (0.099 nm), so it polarizes {{CO3^2-}} more.
* It pulls the cloud of one O atom, the C–O bond weakens and {{CO2}} leaves easily (about 350 °C).
* {{Ca^2+}} polarizes less, so {{CaCO3}} is more stable (about 900 °C).
e **{{CaCO3}} ({{FCO3}})** decomposes at the higher temperature.
#c JB'23
s A and B are nitrate salts of the alkali metals of the 3rd and 4th period.
q Why the melting point of compound ‘B’ is higher than ‘A’ compound? Explain.
+ K⁺ is larger, polarizes less, so B is more ionic
- K⁺ is smaller and polarizes more
- B has more covalent character
- Na⁺ has a lower charge
* A = {{NaNO3}} and B = {{KNO3}}. The anion is the same and both cations are +1, so size decides.
* {{Na+}} (0.095 nm) is smaller than {{K+}} (0.133 nm), so it polarizes {{NO3-}} more and {{NaNO3}} is more covalent.
* {{KNO3}} is more ionic, so it melts higher: about 334 °C against 308 °C.
e B ({{KNO3}}) melts at a higher temperature because it is more ionic.
#d JB'25
f tab [['Element','Valence shell (n = 2)'],['X','«ns2 np1»'],['Y','«(n+1)s2 (n+1)p1»'],['Z','«ns2 np5»'],['Q','«(n+1)s2»']]
q Which of the compound {{QZ2}}, {{XZ3}} and {{YZ3}} will have higher melting point? Analyze with reasons.
+ QZ₂ > YZ₃ > XZ₃
- XZ₃ > YZ₃ > QZ₂
- YZ₃ > XZ₃ > QZ₂
- XZ₃ > QZ₂ > YZ₃
* The compounds are {{MgF2}}, {{BF3}} and {{AlF3}}. The anion is the same.
* **Al against B:** same charge, but B³⁺ would be extremely small. It shares electrons, so {{BF3}} is a covalent molecule and a gas (−127 °C).
* **Mg against Al:** {{Mg^2+}} has lower charge and larger size, so it polarizes least and {{MgF2}} is the most ionic.
* Covalent character: {{BF3}} > {{AlF3}} > {{MgF2}}
e By Fajans' rule: **{{MgF2}} > {{AlF3}} > {{BF3}}**, so {{QZ2}} melts highest.
t Good to know: in practice {{AlF3}} sublimes near 1290 °C, so it is very close to {{MgF2}} (about 1263 °C).
=11
a CtgB 2019 | What is a hydrogen bond? | The weak electrostatic attraction between a partly positive H atom, bonded to a small and highly electronegative atom (F, O, N), and a lone pair of another such atom is called a hydrogen bond.
a CB 2025, DB 2023, SylB 2023 | What is van der Waals force? | The weak attraction between neutral atoms or molecules caused by permanent, induced or instantaneous dipoles is called van der Waals force.
a SylB 2021 | What is polarity? | The separation of partial charges in a covalent bond or molecule, because the bonded atoms differ in electronegativity, is called polarity.
b CtgB 2025 | HCl does not form hydrogen bonds. Why? | An H-bond needs H joined to a small, highly electronegative atom. | Cl has electronegativity 3.0, but it is large, so its charge density is low. | Its attraction for H of another HCl is too weak. Only dipole–dipole and dispersion forces act.
b CtgB 2023 | {{H2O}} is a liquid but {{H2S}} is a gas. Explain. | O is small and highly electronegative, so {{H2O}} molecules are linked by hydrogen bonds. | S is larger and less electronegative, so {{H2S}} has only weak van der Waals forces. | Water boils at 100 °C, {{H2S}} at −60 °C.
b JB 2023 | The boiling point of methanol is higher than that of methane. Why? | {{CH3OH}} has a polar O–H group, and its molecules form hydrogen bonds. | {{CH4}} is non-polar and has only weak dispersion forces. | Methanol boils at 65 °C, methane at −162 °C.
b CB 2017, MadB 2017 | HCl (or HF) is a polar compound. Explain. | Cl (3.0) and F (4.0) are more electronegative than H (2.1). | The shared pair is pulled away from H, so H is partly positive and the halogen partly negative. | With only one bond the dipole cannot cancel, so the molecule is polar.
#d CtgB'25,DB'25,RB'23,BB'23,JB'17
f tab [['Period','1','16','17'],['1','X','',''],['2','','Y','Z']]
q Analyze the reasons for the difference in boiling point of compounds {{X2Y}} and XZ.
+ X₂Y is higher: more H-bonds per molecule
- XZ is higher: its H-bond is stronger
- X₂Y is higher: each H-bond is stronger
- Both are equal
* {{X2Y}} = {{H2O}} (100 °C) and XZ = HF (19.5 °C). Both have hydrogen bonds.
* **Strength:** F is more electronegative, so one F–H⋯F bond is stronger than O–H⋯O.
* **Number:** {{H2O}} has 2 H and 2 lone pairs, up to 4 H-bonds in a 3-D network. HF has one H, about 2 per molecule in zig-zag chains.
* More bonds must be broken to free a water molecule. HF even leaves partly as {{(HF)_n}}.
e {{H2O}} boils much higher because it forms **more hydrogen bonds per molecule**.
#c RB'19,MB'21,RB'17,DjB'16,SylB'15
f tab [['Period','IA','IVA','VA','VIA'],['1st','X','','',''],['2nd','','Y','Z','R'],['3rd','','','','M']]
q Explain the causes of the difference of physical state of {{X2M}} and {{X2R}}.
+ X₂R has H-bonds, X₂M only van der Waals forces
- X₂M has H-bonds, X₂R does not
- X₂M is lighter
- X₂R is ionic
* {{X2R}} = {{H2O}}, a liquid. {{X2M}} = {{H2S}}, a gas.
* **{{H2O}}:** O is small and highly electronegative (3.5), so O–H is strongly polar. H-bonds link the molecules into {{(H2O)_n}}. Much energy is needed to separate them.
* **{{H2S}}:** S is larger and less electronegative (2.5). S–H is weakly polar, so H-bonds do not form and only van der Waals forces act.
e Hydrogen bonding makes {{H2O}} a liquid, while {{H2S}}, though heavier, is a gas.
#d CB'23,JB'25,DjB'19
f plot {k:'hxq'}
s Melting points of the hydrides of halogens (HX) against period:
q Analyze the nature of the graph of the stem.
+ HF is high by H-bonds, then van der Waals forces grow
- HF is high because it is heaviest
- HCl is low because it is lightest
- HI is high because of H-bonds
* The hydrides are HF, HCl, HBr, HI. With mass alone, HF should be lowest.
* **HF, unusually high:** F is very small and most electronegative, so strong H-bonds link the molecules into chains.
* **HCl, lowest:** Cl is large, so its charge density is too low for H-bonds. Only weak forces act.
* **HBr, HI, rising:** electrons increase (18, 36, 54), so dispersion forces grow stronger.
* Melting points: −84, −114, −87, −51 °C.
e The V-shape shows **H-bonding in HF** and growing van der Waals forces from HCl to HI.
#c DjB'19
f tab [['Element','Valence electrons'],['Q','«2s2 2p3»'],['W','«2s2 2p5»'],['X','«3s2 3p5»'],['Y','«4s2 4p5»']]
q {{QH3}} molecule forms H-bond, but HX molecule does not. Explain why.
+ N is much smaller than Cl
- N is much more electronegative than Cl
- Cl has no lone pair
- HCl is non-polar
* {{QH3}} = {{NH3}} and HX = HCl. An H-bond needs an atom that is both highly electronegative and very small.
* N and Cl have almost the same electronegativity (3.0), so size makes the difference.
* N is a 2nd-period atom. Its lone pair and negative charge are concentrated and attract H of a neighbour strongly.
* Cl is a 3rd-period atom. Its charge is spread over a larger volume, so the attraction is too weak.
e {{NH3}} forms H-bonds and HCl does not (−33 °C against −85 °C).
#d SylB'25,BB'25,CtgB'19
s X → HF // Y → {{H2S}} // Z → {{CO2}}
q Analyze the reason for different solubility of X and Y in water.
+ X forms H-bonds with water, Y does not
- Y forms H-bonds with water, X does not
- Both ionize completely
- Y is more polar than X
* A covalent gas dissolves well in water if it can form H-bonds with water or ionize in it.
* **HF:** F has the highest electronegativity (4.0), so the bond is strongly polar. It forms strong H-bonds with water: F–H⋯O and O–H⋯F. It also ionizes partly.
* **{{H2S}}:** S (2.5) is large and close to H (2.1) in EN. The bond is weakly polar, so it cannot join the H-bond network of water.
e HF is far more soluble because it forms **H-bonds with water**.
#c SylB'23
f water {}
q Explain how dot (.....) signed bond of the stem influences the solubility of compound.
+ Compounds that can H-bond with water dissolve well
- Compounds that can H-bond with water do not dissolve
- H-bonds have no effect on solubility
- Only ionic compounds dissolve
* The dotted bond is a hydrogen bond. A covalent compound dissolves well only if it can join this network.
* **Soluble:** {{NH3}}, alcohols, carboxylic acids, glucose and sugar have –OH or –NH groups and form H-bonds with water.
* **Insoluble:** {{CH4}}, {{CCl4}} and {{C6H6}} cannot form H-bonds.
* Solubility falls as the hydrocarbon part grows.
e H-bonding with water **increases** the solubility of a covalent compound.
#d SylB'23,MadB'17
f water {}
q Analyze that dot (.......) sign bond of the stem is a force of inter molecular attraction.
+ It joins separate molecules: weak, long, no sharing
- It is a covalent bond inside one molecule
- It is an ionic bond
- It is as strong as the O–H bond
* O (3.5) is more electronegative than H (2.1), so O is partly negative and H partly positive. H of one molecule is attracted to a lone pair on O of another.
* No electrons are shared or transferred. It is electrostatic.
* It is weak: about 20 kJ/mol against 463 for O–H. It is long: 0.18 nm against 0.096 nm.
* When water boils only the dotted bonds break. The {{H2O}} molecules stay whole.
e So the dotted (hydrogen) bond is an **intermolecular** force of attraction.
#c MadB'17
f ice {}
q The compound related to given stem floats in water. Explain why.
+ Open hexagonal cage → less dense than water
- Ice has stronger covalent bonds
- Ice molecules are lighter
- Ice has no hydrogen bonds
* The compound is ice. Each molecule is joined by four H-bonds to four others.
* H-bonds are directional and longer (1.80 Å) than O–H bonds (0.96 Å), so the molecules form an open, hexagonal cage with empty spaces.
* On melting, some H-bonds break, the cage collapses and molecules fill the spaces.
* So the same mass takes more volume as ice: 0.917 g/cm³ against 1.00 g/cm³ for water.
e Being **less dense**, ice floats on water.
#d DjB'25,CB'16
f tab [['Period','14','15','16','17'],['2','A','B','C',''],['3','X','Y','','Z']]
q Explain the reason of different physical states of {{AC2}} and {{XC2}} compound.
+ AC₂: small molecules. XC₂: giant covalent network
- AC₂: giant network. XC₂: small molecules
- Both are giant networks
- AC₂ is ionic, XC₂ is covalent
* {{AC2}} = {{CO2}} and {{XC2}} = {{SiO2}}.
* **{{CO2}}:** small C forms good π bonds with O, so each O=C=O molecule is complete, linear and non-polar. Only weak van der Waals forces act: gas.
* **{{SiO2}}:** Si is larger and its 3p orbitals overlap poorly with 2p of O. So each Si forms four single bonds, and each O joins two Si atoms.
* Melting this 3-D network means breaking strong Si–O bonds (about 1700 °C): solid.
e {{CO2}} is simple molecular, {{SiO2}} is **giant covalent**.
`;
const AQ={},BQ={},CQ={};
{let t,c;const ref=s=>s.replace(/All'18/,'All boards 2018').replace(/'(\d\d)/g,' 20$1').split(',').join(', ');
for(const l of SRC.split('\n')){if(!l)continue;const k=l[0],v=l.slice(k==='='||k==='#'?1:2);
 if(k==='='){t=+v;AQ[t]=[];BQ[t]=[];CQ[t]=[]}
 else if(k==='a'||k==='b'){const [g,q,...r]=v.split(' | ');(k==='a'?AQ:BQ)[t].push([q,g,k==='a'?r[0]:r])}
 else if(k==='#'){c={p:v[0],b:ref(v.slice(2)),o:[],a:0,sol:{pts:[]}};CQ[t].push(c)}
 else if(k==='f'){const i=v.indexOf(' ');c.f=[v.slice(0,i),new Function('return '+v.slice(i+1))()]}
 else if(k==='s')c.s=v;else if(k==='q')c.q=v;else if(k==='+'||k==='-')c.o.push(v);else if(k==='*')c.sol.pts.push(v);else if(k==='e')c.sol.end=v;else if(k==='t')c.sol.tip=v}}
// Spread the right answers over A to D
for(const t in CQ)CQ[t].forEach((q,i)=>{const n=q.o.length,k=(i*3+ +t)%n,[x]=q.o.splice(q.a,1);q.o.splice(k,0,x);q.a=k});
