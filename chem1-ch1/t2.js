/* Topics 4, 5, 6 */
{
const T=String.raw;
TOPICS.push({id:4,name:"Glass, washing and heating",sub:"Pyrex, chromic acid mixture, the Bunsen flame and drying",secs:[
{t:"Glass",b:[
{f:['pyrex'],mk:[0,1,2],h:"Pyrex glass",b:["Lab glass must not crack when it is heated.",T`Add **$\ce{B2O3}$** to the $\ce{SiO2}$ → borosilicate glass = **Pyrex**.`,"It hardly expands with heat → burettes, pipettes and beakers are made from it."]},
{h:"What eats glass",b:[{c:[["HF",[T`$\ce{SiO2 + 6HF -> H2SiF6 + 2H2O}$`,"Keep it in a plastic bottle"],'ic:corr'],["Conc. NaOH",[T`$\ce{SiO2 + 2NaOH -> Na2SiO3 + H2O}$`,"Keep it in a plastic bottle too"],'ic:corr']],cols:2},{s:T`Careful: aqua regia (3 conc. $\ce{HCl}$ : 1 conc. $\ce{HNO3}$) dissolves gold, but not glass.`},{a:"NaOH in glass asked in JB 2019"}]}]},
{t:"Washing",b:[
{f:['clean'],mk:[0,1,2],h:"Chromic acid mixture",b:[T`**Chromic acid mixture** = $\ce{K2Cr2O7}$ + conc. $\ce{H2SO4}$`,"A strong **oxidant** → gives [O].","Oil and grease get **oxidized** → they wash off with water."]},
{h:"Where the oxygen comes from",b:[{e:T`\ce{K2Cr2O7 + 4H2SO4 -> K2SO4 + Cr2(SO4)3 + 4H2O + 3[O]}`},"Grease + [O] → oxidation.",{s:"Memory hook: orange mixture turns green → it is used up."},{a:"Asked in RB 2016, CtgB 2016, JB 2017"}]},
{h:"Washing in order",b:[{flow:[["Tap water","Loose dirt goes"],["Chromic acid mixture","Grease goes. Wear gloves"],["Tap water","Mixture goes"],["Distilled water","Last wash, then dry"]]},{s:"Careful: the mixture is corrosive and chromium is poisonous. Pour it back in its bottle, not in the basin."}]}]},
{t:"Bunsen flame",b:[
{f:['air'],mk:[0,1],h:"The air hole decides the flame",b:["Hole **closed** → little air → yellow, sooty, **luminous**.","Hole **open** → plenty of air → blue, very hot, **non-luminous**."]},
{f:['flame'],mk:[0,1,2],h:"Zones of the blue flame",b:["**Inner zone** → unburnt gas. Coldest, about 300 °C.","**Reducing zone** → not enough $\\ce{O2}$, gas still burning.","**Oxidizing zone** → the top. Plenty of $\\ce{O2}$, hottest, up to about **1570 °C**."]}]},
{t:"Heating and drying",b:[
{f:['setups'],mk:[0,1,2,3],h:"How to heat what",b:["**Beaker, conical flask, round-bottom flask** → on **wire gauze**. It spreads the heat.","**Test tube** → straight in the flame, with a holder.","**Crucible** → on a clay triangle.","**Ether, alcohol** (catch fire easily) → on a **water bath**, no open flame."]},
{f:['desic'],mk:[0,1,2],h:"Drying crystals",b:["**Desiccator** → a glass jar with a tight lid.","Drying agent at the bottom → takes water out of the air inside.","Crystals above it slowly lose their moisture."]},
{h:"Drying agents",b:[{c:[["Used for drying",[T`$\ce{P2O5}$`,T`conc. $\ce{H2SO4}$`,T`anhydrous $\ce{CaCl2}$, silica gel`]],["Not used",[T`$\ce{N2O5}$, $\ce{Cl2O5}$, $\ce{V2O5}$`]]],cols:2},{s:T`Good to know: $\ce{P2O5}$ pulls in water so hard that it turns into $\ce{H3PO4}$.`}]}]}],
demo:{mcq:{q:"Which is the best washing mixture for glass apparatus in the laboratory?",o:["soap","detergent","chromic acid","soda"],a:2,how:"“Best”, “oily” or “grease” in the question → chromic acid mixture. // It oxidizes the grease away."}}});

TOPICS.push({id:5,name:"Hazard symbols and storage",sub:"What each picture means, what to keep apart, and harm to people and nature",secs:[
{t:"Hazard symbols",b:[
{f:['syms',{l:[['flame','Flammable'],['oxid','Oxidizing'],['expl','Explosive'],['skull','Toxic']]}],mk:[0,1,2,3],h:"Four symbols about fire and poison",b:["**Flame** → catches fire easily. // Ether, LPG, CNG, alcohol.",T`**Flame over a circle** → gives oxygen, helps others burn. // $\ce{KMnO4}$, $\ce{K2Cr2O7}$, $\ce{H2O2}$`,"**Bursting** → explodes with a knock, heat or friction.",T`**Skull** → a little can kill. // $\ce{As2O3}$, $\ce{KCN}$`]},
{f:['syms',{l:[['cross','Irritant (Xi)'],['corr','Corrosive'],['radio','Radioactive'],['env','Harms nature']]}],mk:[0,1,2,3],h:"Four more symbols",b:["**Cross, Xi** → irritates skin, eyes and lungs. // With **Xn** the same cross means harmful.",T`**Tubes dripping on a hand** → eats skin and metal. // Conc. $\ce{H2SO4}$, $\ce{NaOH}$, $\ce{KOH}$`,"**Three blades** → radiation. Thick lead box, far from people.","**Dead tree and fish** → poison for soil and water."]},
{f:['syms',{l:[['flame','Flammable'],['oxid','Oxidizing']]}],mk:[0,1,null],h:"The two that get mixed up",b:["Plain flame → **it** burns.","Flame on a **circle** → circle = **O** = oxidant. It makes **others** burn.",{s:"Memory hook: the O under the flame is the O in **O**xidant."}]},
{h:"Words on the bottle",b:[{c:[["Hazard symbol",["A picture on the label that shows the danger at a glance"]],["MSDS",["**M**aterial **S**afety **D**ata **S**heet","Dangers, storage, first aid and disposal"]],["Corrosive substance",["Destroys skin, cloth or metal on contact"]],["Conc. and dil.",["Concentrated and dilute, on reagent bottles"]]],cols:4},{s:"Good to know: new labels (GHS) put the same pictures in a red diamond."}]}]},
{t:"Storing chemicals",b:[
{f:['store'],mk:[0,1,2,3],h:"The right bottle",b:["**Sodium** → under **kerosene**. No air, no water.",T`**NaOH** → **plastic** bottle. It reacts with the $\ce{SiO2}$ of glass.`,T`**$\ce{KMnO4}$, $\ce{AgNO3}$** → **brown** bottle. Light breaks them down.`,T`**$\ce{LiAlH4}$, $\ce{NaH}$** → dry, airtight, away from water.`]},
{h:"Why never near water",b:[{e:T`\ce{2Na + 2H2O -> 2NaOH + H2}`},{e:T`\ce{NaH + H2O -> NaOH + H2}`},{e:T`\ce{LiAlH4 + 4H2O -> LiOH + Al(OH)3 + 4H2}`},T`All three → **$\ce{H2}$** + heat → fire. // So never throw them in the basin.`]},
{f:['apart'],mk:[0,1,2],h:"Keep these apart",b:["Strong **oxidant** …","… and strong **reductant** or fuel.","Together → violent reaction, even fire. // Different shelves."]},
{h:"Acids that trick you",b:[{c:[[T`Conc. $\ce{H2SO4}$`,["Corrosive, hygroscopic, an oxidant","**Not** volatile, **not** flammable"],'ic:corr'],[T`Conc. $\ce{HNO3}$, $\ce{HCl}$`,["Volatile → open them in a fume hood"],'ic:cloud']],cols:2},{s:T`Careful: "$\ce{H2SO4}$ is volatile" and "$\ce{H2SO4}$ is flammable" are both favourite wrong statements.`}]}]},
{t:"People and nature",b:[
{h:"What harms the body",b:[{t:[['Chemical','Harm'],[T`$\ce{SO2}$`,'Inflames the airways'],['HCHO (formalin)','Can cause cancer'],[T`Benzene, $\ce{C6H6}$`,'Can cause cancer. Use **toluene** instead'],['KOH, NaOH','Burn skin and eyes'],['CO','Stops blood carrying oxygen']]}]},
{f:['drain'],mk:[0,1,2],h:"Down the drain?",b:["Acids and alkalis in the drain → pH of soil and water changes → fish and soil microbes die.","So **neutralize** first, then pour with plenty of water.","Heavy metals, organic liquids → separate waste container."]},
{h:"What burns, what helps burning",b:[{c:[["Burns",[T`Butane, propane, $\ce{H2}$, $\ce{CH4}$`],'sy:flame'],["Helps burning",[T`$\ce{O2}$ itself does **not** burn`],'sy:oxid']],cols:2}]}]}],
demo:{mcq:{q:"@@flame@@ What type of chemical has this symbol?",o:["corrosive","flammable","oxidant","toxic"],a:1,how:"Look under the flame. // No circle → flammable. A circle → oxidant."}}});

TOPICS.push({id:6,name:"Micro and semi-micro analysis",sub:"How much sample, where the gas comes from, and the big instruments",secs:[
{t:"Three scales",b:[
{f:['scale'],mk:[null,0,1,2],h:"How much sample?",b:["**Chemical analysis** = finding what is in a sample, and how much.","**Macro** → about 0.5 to 2 g, normal test tubes.","**Semi-micro** → **0.05 to 0.2 g**, small tubes, solutions in drops.","**Micro** → only a few mg, mostly with instruments."]},
{h:"Which range do I trust?",b:[{t:[['Method','School textbook','Some board options'],['Macro','0.5 to 2 g','(1 – 2) g'],['Semi-micro','0.05 to 0.2 g = 50 to 200 mg','(10 – 100) mg'],['Micro','below 10 mg','5.0 mg']]},{s:"Careful: books differ on semi-micro. Pick the option that fits either range. 60 mg fits both."}]}]},
{t:"Semi-micro",b:[
{f:['cent'],mk:[0,1,2],h:"Centrifuge in place of filter paper",b:["Precipitate + solution go in a small tube with a **tapered** bottom.","Spin fast → the solid packs into the tip.","Take off the clear liquid with a dropper → separation in a minute or two."]},
{f:['taa'],mk:[0,1,2],h:T`$\ce{H2S}$ without the gas jar`,b:[T`$\ce{H2S}$ is poisonous, so nobody wants a bottle of it.`,T`**Thioacetamide**, $\ce{CH3CSNH2}$, + water, heat …`,T`… → just enough $\ce{H2S}$, right inside the tube.`]},
{h:"The equation",b:[{e:T`\boxed{\ce{CH3CSNH2 + H2O ->[\Delta] CH3CONH2 + H2S}}`},T`Old way, in macro analysis: $\ce{FeS + H2SO4 -> FeSO4 + H2S}$`,{s:T`Careful: thio**acetamide** has $\ce{CH3}$. $\ce{H2NCSNH2}$ is thio**urea**.`},{a:"Asked in SylB 2016, DjB 2017, BB 2019"}]},
{f:['tiles',{l:[['drop','Less chemical','less waste','#7C3AED'],['coin','Less money','small bottles','#5B3BB5'],['clock','Less time','quick to separate','#8B4DF5'],['leaf','Less pollution','safer for nature','#2F7F5A']]}],mk:[0,1,2,3],h:"Why semi-micro is better",b:["Small sample → less chemical used → less **waste**.","Less **money** spent.","Separation and washing are fast → less **time**.",T`Less poison in drains and air → **friendly to the environment**.`]}]},
{t:"Micro-analysis",b:[
{h:"Full names",b:[{t:[['Short','Full name'],['HPLC','High Performance Liquid Chromatography'],['GPLC','Gas Phase Liquid Chromatography'],['NMR','Nuclear Magnetic Resonance'],['AAS','Atomic Absorption Spectroscopy'],['DSC','Differential Scanning Calorimetry']]},{s:"Good to know: HPLC, AAS and NMR are all micro-analysis processes. That was a SylB 2019 question."}]}]}],
demo:{mcq:{q:"A student uses 100 mg of sample in a small test tube. Which method is it?",o:["macro analysis","semi-micro analysis","micro analysis","volumetric analysis"],a:1,how:"100 mg = 0.1 g → between 0.05 g and 0.2 g → semi-micro."}}});
}
