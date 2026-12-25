// What each toy's pages say and how its pictures are framed. Shapes and motion come from models/.
// Step pictures: `on` parts are drawn pale, the parts being added are lifted off along `from` (the way they come in).
const X=[1,0,0],mX=[-1,0,0],Y=[0,-1,0],Z=[0,0,1];
const cams='The hollow side of each one faces out.';
const clean=['Trim off any strings, above all in the square holes and slots.','Twist the knob on the crank until it spins freely.'];
const capTest=['Let them cool, then twist the knob until it spins freely.','Click the end cap onto the bar. It should go on by hand and stay put.'];
const capture=['Push until the two small hooks on the bar spring open inside the hollow.','To crank with your left hand, swap the crank and the cap now.'];
const pinch='Match the flattened corner of the bar to the flattened corner in the hole. Pinch the split end of the bar shut as the cam goes over the hooks.';
const wax='If it feels stiff, rub candle wax on the rims of the cams and on their round ends.';
const snapShaft=['Face the open front of the box. The flat side of the grip is the back.','Line up the round ends of the cams with the openings in the two side walls.','Press evenly with both thumbs until both sides click in.'];
const crank=['crank','knob'];
export default {
jackalope:{
 name:'Kicking jackalope',model:'kicking',soft:['body.part','head.part','thigh.part','shin.part'],
 line:'Kicks one leg, then the other, and nods its head.',size:'About 26 cm tall',weight:215,
 view:[.62,-.75,.3],bg:'#f2b632',
 names:{stand:'Frame',bar:'Shaft bar','kick_cams[0]':'Kick cam','kick_cams[1]':'Kick cam',nod_cam:'Nod cam',crank:'Crank',cap:'End cap',body:'Body','legs[0].thigh':'Leg','legs[1].thigh':'Leg',rod:'Head rod',head:'Head',pin:'Neck pin'},
 join:[['legs[0].thigh','legs[0].shin'],['legs[1].thigh','legs[1].shin']],
 test:['Print <code>test-one-leg.3mf</code>. The knee prints already joined, so it’s the part most likely to need care.','Let it cool, then bend the shin back and forth until it swings freely.','If the knee stays stuck, your printer needs a wider gap there. See “Changing a part” below.'],
 files:[['jackalope-turquoise-frame.3mf','Frame'],['jackalope-sand-hare.3mf','Body, head, both legs and neck pin'],['jackalope-red-cams.3mf','Both kick cams and the nod cam. Any color works.'],['jackalope-yellow-crank.3mf','Crank with knob, and end cap'],['jackalope-cream-shaft-rod.3mf','Shaft bar and head rod. Any color works.']],
 steps:[
 {t:'Free the knees and the knob',p:['Trim off any strings or brim.','Bend each knee until the shin swings under its own weight.','Twist the knob until it spins.'],show:['legs[0].thigh','legs[0].shin'],view:[1,-.35,.15],label:{'legs[0].thigh':'Knee swings freely'},at:{'legs[0].thigh':'low'}},
 {t:'Slide the nod cam to the middle',p:['This is the wide oval cam.',pinch],moves:[[['nod_cam'],'bar',X]]},
 {t:'Add a kick cam on each side',p:['The round end of each cam faces out, away from the middle.','Match the flattened corner again. The two noses should then point opposite ways, so the legs kick in turn.'],moves:[[['kick_cams[0]'],'nod_cam',X],[['kick_cams[1]'],'nod_cam',mX]]},
 {t:'Click on the crank and end cap',p:[cams,...capture],moves:[[crank,'bar',X],[['cap'],'bar',mX]]},
 {t:'Snap the shaft into the frame',p:snapShaft,moves:[[['bar'],'stand',Y]],say:{bar:'Shaft'}},
 {t:'Test the crank',p:['Turn the crank. It should go round freely, with no rubbing.',wax,'Get this right now. The body is hard to take off again.'],show:'built',spin:1},
 {t:'Drop in the head rod',p:['Lower it through the slot in the top of the box until it rests on the nod cam.','Both ends are the same. It should slide up and down as you crank.'],moves:[[['rod'],'stand',Z]]},
 {t:'Snap the body onto the box',p:['The chest faces the same way as the open front, and the tail points back.','Thread the rod up through the body.','Press straight down until both hooks click.'],moves:[[['body'],'stand',Z]]},
 {t:'Click in the two legs',p:['The two legs are the same, so either fits either side.','Point the toes forward. Push the flat tongue into the slot in the front of the body until it clicks.','The bump behind each shin should rest on its cam.'],moves:[[['legs[0].thigh'],'body',Y],[['legs[1].thigh'],'body',Y]]},
 {t:'Set the head on the neck',p:['Lower the head over the neck until the holes in the cheeks and neck line up.','The tip of the rod should sit under the chin.'],moves:[[['head'],'body',Z]]},
 {t:'Push the neck pin through',p:['Start on the end-cap side, on your left. Pinch the split end shut so its hooks pass through the cheeks and the neck.','Push until its round head sits in the cheek and it clicks on the far side.','The head should rock freely and fall back by itself.'],moves:[[['pin'],'head',mX]],view:[-.7,-.65,.3]},
 {t:'Turn the crank and watch it kick',p:['Hold the grip in one hand and turn the crank with the other. Either direction works.','The legs should kick in turn while the head nods.'],show:'built',spin:1,color:1}],
 fixes:[['The crank is stiff.','Rub candle wax on the rims of the cams and on their round ends.'],['A leg hangs still.','Bend its knee until the shin swings under its own weight.'],['Both legs kick together.','One kick cam is on the wrong way round. Match its flattened corner to the bar.'],['The head doesn’t nod.','Check that the tip of the rod is under the chin, and that the rod slides freely.']],
 tip:'It can stand on a shelf by itself, but keep it back from the edge.'},

santa:{
 name:'Laughing Santa',model:'santa',soft:['body.part','head.part','beard.part','hat.part','brim.part','hem.part','pom.part','wave_arm.part','rub_arm.part','wave_hand.part','rub_hand.part','boots.part'],
 line:'Shakes with laughter three times, waves twice and rubs his belly once.',size:'About 31 cm tall',weight:321,
 view:[.5,-.85,.25],bg:'#a8d5e8',
 names:{stand:'Frame',bar:'Shaft bar',laugh_cam:'Laugh cam',wave_cam:'Wave cam',rub_cam:'Belly cam',crank:'Crank',cap:'End cap',head_rod:'Head rod','arm_rods[0]':'Arm rod','arm_rods[1]':'Arm rod',boots:'Boots',hem:'Fur hem',body:'Coat',belt:'Belt',buckle:'Buckle',wave_arm:'Waving arm',wave_hand:'Waving glove',rub_arm:'Belly arm',rub_hand:'Belly glove',head:'Head',pin:'Neck pin',beard:'Beard',mouth:'Mouth',brim:'Hat fur',hat:'Hat',pom:'Pom-pom'},
 test:['Print <code>fit-test-crank-and-knob.3mf</code> and <code>fit-test-arm-clip.3mf</code>.','Let them cool, then twist the knob until it spins freely.','Push the arm clip onto the short axle. It should click on by hand, swing freely and stay put.'],
 files:[['santa-green-frame.3mf','Frame'],['santa-green-belly-cam.3mf','Belly cam'],['santa-red.3mf','Coat, hat, both arms and the wave cam'],['santa-white.3mf','Beard, gloves, hat fur, pom-pom, fur hem and the laugh cam'],['santa-black.3mf','Boots and belt'],['santa-gold.3mf','Crank with knob, end cap and buckle'],['santa-skin.3mf','Head and neck pin'],['santa-cream.3mf','Shaft bar and the three rods. They hardly show, so any color works.'],['santa-dark-red.3mf','Mouth. The red of the coat works too.']],
 steps:[
 {t:'Clean up the prints',p:[...clean,'Slide each rod through its slot in the top of the green box. It should drop by its own weight.'],moves:[[['head_rod'],'stand',Z],[['arm_rods[0]'],'stand',Z],[['arm_rods[1]'],'stand',Z]],trial:1},
 {t:'Slide the white cam to the middle',p:['This is the laugh cam, with three bumps in a row.',pinch],moves:[[['laugh_cam'],'bar',X]]},
 {t:'Add a cam on each side',p:['The red cam with two bumps waves the arm. The green cam with one bump rubs the belly.','Put one on each end, with the round end facing out.','Match the flattened corner again.'],moves:[[['wave_cam'],'laugh_cam',X],[['rub_cam'],'laugh_cam',mX]]},
 {t:'Click on the crank and end cap',p:['The crank goes beside the red cam and the cap beside the green one.',cams,...capture],moves:[[crank,'bar',X],[['cap'],'bar',mX]]},
 {t:'Snap the shaft into the frame',p:[...snapShaft.slice(0,1),'The red cam should be on your right.',...snapShaft.slice(1)],moves:[[['bar'],'stand',Y]],say:{bar:'Shaft'}},
 {t:'Test the crank',p:['Turn the crank. It should go round freely, with no rubbing.',wax,'Get this right now. The coat is hard to take off again.'],show:'built',spin:1},
 {t:'Set the boots on the box',p:['Point the toes to the front.','Lower the plate over the two rails and the two hooks until it lies flat.','It stays loose until the coat goes on.'],moves:[[['boots'],'stand',Z]]},
 {t:'Lay the fur hem on the boots',p:['The wider opening faces up.','Center it on the round plate.'],moves:[[['hem'],'boots',Z]]},
 {t:'Put the belt and buckle on the coat',p:['Do this with the coat in your hand.','Open the belt a little, slide it round the waist from the front, and let it settle in the groove.','Line up its square hole with the hole in the coat, then press the peg of the buckle through both.'],moves:[[['belt'],'body',Y],[['buckle'],'belt',Y]]},
 {t:'Snap the coat onto the box',p:['The buckle faces the same way as the toes.','Keep the fur hem centered as the coat goes down into it.','Press straight down until both hooks click.'],moves:[[['body'],'stand',Z]]},
 {t:'Drop in the three rods',p:['The long rod goes in the middle slot. Either end can go down.','The two short ones go in the side slots, with the wide round foot down.','Turn the crank. All three should bob up and down, and fall by themselves.'],moves:[[['head_rod'],'stand',Z],[['arm_rods[0]'],'stand',Z],[['arm_rods[1]'],'stand',Z]]},
 {t:'Press the gloves onto the sleeves',p:['The glove with spread fingers goes on the arm that bends up. Point its thumb toward the head.','The curved glove goes on the arm that wraps round the belly. Curl its fingers in toward the belly, thumb up.','Push until the fur cuff meets the sleeve.'],moves:[[['wave_hand'],'wave_arm',Z],[['rub_hand'],'rub_arm',[1,-1,0]]]},
 {t:'Snap on the waving arm',pose:36,p:['It goes on the crank side. Turn the crank until the rod there is at its lowest.','Keep the lever of the arm above the rod. Push the jaws onto the round axle in the shoulder until they click.'],moves:[[['wave_arm'],'body',[.9986,0,.0533]]]},
 {t:'Snap on the belly arm',pose:36,p:['It goes on the end-cap side. Turn the crank until that rod is at its lowest, and keep the lever above it.','Push the jaws onto the axle until they click. The glove should rest just off the belly.'],moves:[[['rub_arm'],'body',[-.9782,0,.2078]]]},
 {t:'Click the beard onto the face',p:['Lay the flat back of the beard against the flat front of the head.','Push the two prongs of the mouth through the beard until they click. They hold it on.'],moves:[[['beard'],'head',[0,-.9917,.1288]],[['mouth'],'beard',[0,-.9917,.1288]]],view:[.8,-.6,.2]},
 {t:'Put on the hat',p:['Slide the fur ring over the top of the head, eyebrows to the front and curls to the back.','Press the hat down over the same peg until it meets the fur. The flat side of the peg faces the back.','Press the pom-pom onto the square peg on the hat.'],moves:[[['brim'],'head',[0,.1288,.9917]],[['hat'],'head',[0,.1288,.9917],'brim'],[['pom'],'hat',[0,.1288,.9917]]]},
 {t:'Set the head on the neck',p:['Lower the head over the neck until the holes in the cheeks and neck line up.','The tip of the long rod should sit under the chin.'],moves:[[['head'],'body',Z]]},
 {t:'Push the neck pin through',p:['Start on the end-cap side, on your left. Pinch the split end shut so its hooks pass through the cheeks and the neck.','Push until its round head sits down in the hole and it clicks on the far side.','The head should rock freely and fall back by itself.'],moves:[[['pin'],'head',mX]],view:[-.75,-.6,.25]},
 {t:'Turn the crank and let him laugh',p:['Hold the grip in one hand and keep Santa upright. Turn the crank with the other hand.','On every turn he should laugh three times and pause, wave twice and rub his belly once.'],show:'built',spin:1,color:1}],
 fixes:[['The crank is stiff.','Rub candle wax on the rims of the cams and on their round ends.'],['An arm or the head sticks.','Rub candle wax on its rod. The rod has to fall by its own weight.'],['An arm doesn’t move.','Check that its lever sits on top of the rod, not beside or below it.'],['He laughs and waves at odd moments.','A cam is on the wrong way round. Match its flattened corner to the bar.']],
 tip:'He can stand on a shelf, but he tips over if he’s leaned about 8 degrees.'},

hippogriff:{
 name:'Bowing hippogriff',model:'hippogriff',soft:['body.part','neck.part','mantle.part','wing.part','hill.part','pumpkin.part'],
 line:'Bows once and beats its wings three times.',size:'About 31 cm tall',weight:365,
 view:[.62,-.75,.32],bg:'#e98d5b',
 names:{stand:'Frame',bar:'Shaft bar',bow_cam:'Bow cam','flap_cams[0]':'Wing cam','flap_cams[1]':'Wing cam',crank:'Crank',cap:'End cap',bow_rod:'Neck rod','flap_rods[0]':'Wing rod','flap_rods[1]':'Wing rod',hill:'Hill','pumpkins[0]':'Pumpkin','pumpkins[1]':'Pumpkin','pumpkins[2]':'Pumpkin',body:'Body',neck_right:'Head half',neck_left:'Head half',beak:'Beak',eyes:'Eye rod',mantle:'Feathered back',wing_right:'Wing',wing_left:'Wing'},
 test:['Print <code>test-1-crank-and-knob.3mf</code>, <code>test-2-shaft.3mf</code> and <code>test-3-cap.3mf</code>.',...capTest],
 files:[['hippogriff-stone-frame.3mf','Frame'],['hippogriff-stone-shaft.3mf','Shaft bar'],['hippogriff-storm-gray.3mf','Body, both head halves and the three rods'],['hippogriff-slate-wings.3mf','Wings and feathered back'],['hippogriff-green.3mf','Hill'],['hippogriff-amber.3mf','Wing cams, crank with knob, end cap and eye rod'],['hippogriff-orange.3mf','Bow cam and pumpkins'],['hippogriff-dark-beak.3mf','Beak. Any dark scrap works.']],
 steps:[
 {t:'Clean up the prints',p:[...clean,'Slide each rod through its slot in the top of the box. It should drop by its own weight.'],moves:[[['bow_rod'],'stand',Z],[['flap_rods[0]'],'stand',Z],[['flap_rods[1]'],'stand',Z]],trial:1},
 {t:'Slide the orange cam to the middle',p:['This is the bow cam, with one long dip.',pinch],moves:[[['bow_cam'],'bar',X]]},
 {t:'Add a wing cam on each side',p:['The two amber cams are the same, with three bumps each.','Put one on each end, with the round end facing out.','Match the flattened corner again, so both wings beat together.'],moves:[[['flap_cams[0]'],'bow_cam',X],[['flap_cams[1]'],'bow_cam',mX]]},
 {t:'Click on the crank and end cap',p:[cams,...capture],moves:[[crank,'bar',X],[['cap'],'bar',mX]]},
 {t:'Snap the shaft into the box',p:snapShaft,moves:[[['bar'],'stand',Y]],say:{bar:'Shaft'}},
 {t:'Test the crank',p:['Turn the crank. It should go round freely, with no rubbing.',wax,'Get this right now. The hippogriff is hard to take off again.'],show:'built',spin:1},
 {t:'Set the hill on the box',p:['The small ledge with three pegs goes to the front.','Lower the hill over the two tall hooks and the two rails until it lies flat.','It stays loose until the feathered back clicks on.'],moves:[[['hill'],'stand',Z]]},
 {t:'Press on the three pumpkins',p:['Push each one down over a peg, flat side down.','The tip of the peg stays showing as the stem.'],moves:[[['pumpkins[0]'],'hill',Z],[['pumpkins[1]'],'hill',Z],[['pumpkins[2]'],'hill',Z]]},
 {t:'Stand the body on the hill',p:['The clawed feet go to the front and the hooves to the back.','Lower it over the hooks and the block on top of the hill until all four feet touch.','Hold it there for the next steps, since it’s still loose.'],moves:[[['body'],'hill',Z]]},
 {t:'Drop in the three rods',p:['The longest rod goes in the middle. Either end can go down.','The two shorter ones go in the side slots, with the wide round foot down and the small round button up.','Turn the crank. All three should bob up and down, and fall by themselves.'],moves:[[['bow_rod'],'stand',Z],[['flap_rods[0]'],'stand',Z],[['flap_rods[1]'],'stand',Z]]},
 {t:'Join the two halves of the head',p:['Hold the halves flat side to flat side.','Push the amber eye rod through both, until an eye shows on each side.','Push the beak onto the square peg, with the hook pointing down.'],moves:[[['neck_right'],'neck_left',X],[['eyes'],'neck_right',X],[['beak'],'neck_left',Y]]},
 {t:'Set the neck in its cradle',p:['Lower the crossbar of the neck into the round groove on top of the body, beak to the front.','The pad under the neck rests on the middle rod.'],moves:[[['neck_left'],'body',Z]],say:{neck_left:'Neck and head'}},
 {t:'Click the feathered back on',pose:36,p:['Turn the crank until the middle rod is at its lowest, and tip the head forward into a full bow.','Lower the feathered back over the crossbar and the two hooks.','Press straight down until both hooks click. That one click holds the hill, body and neck.'],moves:[[['mantle'],'body',Z]],view:[.75,-.4,.5]},
 {t:'Snap on the wings',pose:32,p:['Each wing sweeps up and back, with the long feathers at the tip.','Turn the crank until the side rods are at their lowest.','Come in from the side and a little above, so the lever of the wing stays on top of its rod.','Push the jaws onto the axle in the shoulder until they click.'],moves:[[['wing_right'],'body',[.7873,.4186,.4527]],[['wing_left'],'body',[-.7873,.4186,.4527]]],view:[.3,-.9,.4]},
 {t:'Turn the crank and take a bow',p:['Hold the grip in one hand and keep the hippogriff upright. Turn the crank with the other hand.','On every turn it should bow once and beat its wings three times.'],show:'built',spin:1,color:1}],
 fixes:[['The crank is stiff.','Rub candle wax on the rims of the cams and on their round ends.'],['The head or a wing sticks.','Rub candle wax on its rod. The rod has to fall by its own weight.'],['A wing doesn’t move.','Check that its lever sits on top of the rod, not beside or below it.'],['The wings don’t beat together.','One wing cam is on the wrong way round. Match its flattened corner to the bar.']],
 tip:'It can stand on a shelf, but it tips over if it’s leaned back about 11 degrees.'},

owl:{
 name:'Snowy owl',model:'owl',soft:['owl.part','wing.part','log.part'],
 line:'Beats its wings three times.',size:'About 29 cm tall with the wings up',weight:324,
 view:[.45,-.85,.25],bg:'#8fb7a0',
 names:{stand:'Frame',bar:'Shaft bar','flap_cams[0]':'Wing cam',crank:'Crank',cap:'End cap','flap_rods[0]':'Rod',perch:'Log',owl:'Owl',eyes:'Eyes','pupils[0]':'Pupil',beak:'Beak',wing_right:'Wing',tips_right:'Dark feathers'},
 test:['Print <code>test-1-crank-and-knob.3mf</code>, <code>test-2-shaft.3mf</code> and <code>test-3-cap.3mf</code>.',...capTest],
 files:[['owl-white-body-wings.3mf','Owl and wings'],['owl-slate-frame-shaft.3mf','Frame and shaft bar'],['owl-brown-log.3mf','Log'],['owl-golden-cams-crank.3mf','Wing cams, crank with knob and end cap'],['owl-yellow-eyes.3mf','Eyes'],['owl-gray-brown-feathers.3mf','Dark feathers'],['owl-light-gray-rods.3mf','The two rods. They hardly show, so any color works.'],['owl-dark-beak-pupils.3mf','Beak and pupils. Any dark scrap works.']],
 // These pictures are drawn one by one in figures-owl.mjs
 steps:[
['Clean up the prints',['s1','s1b'],['Trim off any strings, above all in the square holes and slots.','Twist the knob on the crank until it spins freely.','Slide each rod through its slot in the top of the box, then through the log. It should drop by its own weight.','Take the rods out again.']],
['Slide the two cams onto the bar',['s2','s2b'],['The two cams are the same. Put one on each end, with the round end facing out.','Match the flattened corner of the bar to the flattened corner in each hole. This makes both wings beat together.','Pinch the split end of the bar shut as each cam goes over the hooks.']],
['Click on the crank and end cap',['s3'],['Face the hollow side of each one out.','Push until the two small hooks on the bar spring open inside the hollow.','To crank with your left hand, swap the crank and the cap now.']],
['Snap the shaft into the box',['s4'],['Face the open front of the box. The flat side of the grip is the back.','Line up the round ends of the cams with the openings in the two side walls.','Press evenly with both thumbs until both sides click in.']],
['Test the crank',['s5'],['Turn the crank. It should go round freely, with no rubbing.','If it feels stiff, rub candle wax on the rims of the cams and on their round ends.','Get this right before you go on. The owl is hard to take off again.']],
['Set the log on the box',['s6'],['Turn the branch stub to the front.','Lower the log over the two tall hooks and the two rails until it lies flat.','It stays loose until the owl clicks on.']],
['Drop in the two rods',['s7'],['Put one rod in each slot, with the wide round foot down.','Turn the crank. Both rods should rise and fall together, and drop by themselves.']],
['Pin the eyes to the face',['s8'],['Lay the yellow eyes in the hollow in the face, with the rounded side out.','Pinch the split end of a pupil, and push it through one eye until its rim sits flat.','Do the same with the other pupil.']],
['Push in the beak',['s9'],['Point the hook down.','Push the forked end into the square hole between the eyes until it stops.']],
['Click the owl onto the log',['s10'],['Turn the face to the front. Keep the box upright so the rods stay in.','Lower the owl over the rods and the two hooks.','Press straight down on its back until both hooks click. This holds the log and the owl.']],
['Join the dark feathers to the wings',['s11'],['Match each white wing to the dark feathers with the same curve.','Push the two pegs into the two holes until both parts lie flat together.','The fit is loose, so hold each pair together until it’s on the owl.']],
['Snap on the wings',['s12','s12b'],['Turn the crank until both rods are at their lowest.','Hold a wing and its dark feathers together, with the white side to the front and the long feathers to the outside.','Slide the pair into the slot in the owl’s side. Keep the flat lever above the rod.','Push toward the middle until both sets of jaws click onto the axle inside.','Do the same on the other side.']],
['Turn the crank and watch it fly',['s13'],['Hold the grip in one hand and keep the owl upright. Turn the crank with the other hand.','Both wings should beat together, three times on every turn.']]].map(([t,figs,p])=>({t,figs,p})),
 fixes:[['The crank is stiff.','Rub candle wax on the rims of the cams and on their round ends.'],['A wing sticks.','Rub candle wax on its rod. The rod has to fall by its own weight.'],['A wing doesn’t move.','Check that its lever sits on top of the rod, not beside or below it.'],['The wings don’t beat together.','One cam is on the wrong way round. Match its flattened corner to the bar.'],['A wing comes off.','Push it toward the middle until both sets of jaws click, on the white wing and on the dark feathers.']],
 tip:'It can stand on a shelf, but it tips over if it’s leaned back about 12 degrees.'}
};
