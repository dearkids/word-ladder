/* Word Ladder word list.
   LADDERS: each word is the word before it plus ONE letter, anywhere (hat, heat, wheat).
   To add a ladder, type a new line. A ladder starts with 2 or 3 letters and can stop at 3, 4, 5 or 6.
   Do not use words with two sounds (read, tear, wind, live), or a step that sounds the same (be, bee). */
var LADDERS=`
an pan plan plant planet
an pan plan plane planet
an pan plan plain plains
an pan pain paint paints
an ran rain train trains
an ran rain brain brains
an ran rain grain grains
an ran rang range orange
an can clan clean cleans
an can cane crane cranes
an ban bean beans
an ban bank blank blanks
an tan tank thank thanks
an man mean means
an man main
an and sand stand stands
an and hand handy
an and land lands
an ant pant plant plants
an ant want wants
an any many
an fan fang
an van
am ram cram cream scream
am ram ramp cramp cramps
am ram tram trams
am arm warm swarm swarms
am arm farm farms
am ham harm charm charms
am dam damp
am jam jams
at hat heat wheat
at hat heat heart hearts
at hat that
at eat beat beast beasts
at eat east feast feasts
at eat east yeast
at eat seat seats
at eat meat
at oat coat coast coasts
at oat goat goats
at bat boat boats
at bat bath baths
at cat coat coats
at cat cart carts
at cat chat chats
at fat flat float floats
at ate late plate plates
at ate rate crate crates
at ate gate gates
at ate date dates
at art part party
at art tart start starts
at rat
at mat math
as ash lash slash splash
as ash lash flash
as ash rash crash
as ash mash smash
as ash cash
as ask mask masks
as was wash
as was wasp wasps
in win wing swing swings
in win twin twins
in win wink winks
in pin spin spine spines
in pin pint print prints
in pin ping
in tin thin think thinks
in tin thin thing things
in tin tiny
in ink rink drink drinks
in ink link blink blinks
in ink pink
in ink sink sinks
in fin fine
in fin find finds
in kin king kings
in bin bins
it pit spit split splits
it fit fist first
it kit kite kites
it bit bite bites
it sit suit suits
it lit list lists
it hit hint hints
is his this
is his hiss
hi hip ship ships
hi hip chip chips
hi hid hide hides
on son soon spoon spoons
on son song songs
on one bone bones
on one cone cones
on one tone stone stones
no now snow snowy
no not note notes
no nod
so son soon spoon spoons
so soy
go got goat goats
or for fort forty
or for fork forks
or for form forms
ox fox
ox box
do dog dogs
do dot dots
to toy toys
to top stop stops
to tow town towns
to ton
of off
he her here where
he her herd herds
he hen then
he hen when
he she shoe shoes
he she shed sheds
he the them theme themes
he the they
he hem them
we web webs
we wet west
we wet went
we wee weep sweep sweeps
we wee week weeks
be bed bead bread breads
be bed bead beard beards
be bet beat beast
be bet best
be bet belt belts
me men mean means
me men mend mends
me met meet meets
me met melt melts
us bus bush brush
us bus busy
up cup cups
up pup pups
my may
by bay baby
by boy boys
pa pal pale
pa pat path paths
pa pay play plays
pa pay pray spray sprays
pa pea pear pearl pearls
pa pea pear spear spears
pa pea peak speak speaks
pa par park spark sparks
ma map maps
ma mat meat
air hair chair chairs
air fair fairy
air pair pairs
ear hear heart hearts
ear earn learn learns
ear year years
ear near nears
ear bear bears
tea team steam stream
sea seal seals
sea seat seats
see seed seeds
see seep sleep sleeps
eel heel wheel wheels
eel feel feels
bee beep beeps
bee beef
too tool stool stools
too toot tooth
boo boot boots
boo book books
moo moon moons
zoo zoom zooms
oil boil boils
oil soil spoil spoils
oil coil coils
our sour
our your yours
ice rice price prices
ice mice
ice dice
all ball balls
all tall stall stalls
all mall small
all wall walls
ill hill chill chilly
ill pill spill spills
old cold scold scolds
old gold
owl howl howls
row crow crown crowns
row grow growl growls
low slow slows
low glow glows
rip trip strip stripe
sing sting string strings
hot shot short shorts
hot hoot shoot shoots
pot spot sport sports
pot spot spout sprout
car card cards
car scar scarf
car care scare scared
tar star start starts
fog frog frogs
lap clap claps
nap snap snaps
lip slip slips
cub cube cubes
hop shop shops
lock clock clocks
lack black
`;
/* words with two vowels together, for the Double Vowel game (beach, teach) */
var DOUBLE="bait,fail,hail,hair,jail,laid,maid,mail,main,nail,paid,pail,pain,pair,rail,rain,sail,tail,wait,"+
"bead,beak,beam,bean,beat,deal,heal,heap,hear,heat,leaf,leak,lean,leap,meal,mean,meat,near,neat,peak,seal,seat,team,year,"+
"beef,beep,deep,deer,feed,feel,feet,jeep,keep,need,peel,peep,seed,seek,seem,seen,weed,week,weep,"+
"boat,coal,coat,foam,goal,goat,load,loaf,loan,moan,road,roar,soak,soap,toad,"+
"book,boot,cook,cool,food,foot,good,hood,hoof,hook,hoop,hoot,look,loop,mood,moon,noon,pool,roof,room,root,soon,took,tool,wood,wool,zoom,"+
"boil,coil,coin,foil,join,soil,hour,loud,sour,"+
"brain,chain,chair,drain,faint,grain,paint,plain,snail,stain,trail,train,"+
"beach,beast,clean,clear,cream,dream,feast,least,peach,reach,speak,steam,teach,treat,wheat,"+
"cheek,cheer,creek,green,greet,queen,sheep,sheet,sleep,speed,steel,steep,sweep,sweet,teeth,tweet,wheel,"+
"board,coach,coast,float,roast,toast,"+
"bloom,broom,goose,groom,loose,moose,scoop,spoon,stool,tooth,shoot,"+
"joint,noise,point,spoil,voice,cloud,couch,count,found,hound,house,mouse,mouth,pouch,round,scout,shout,snout,sound,south,spout";
/* short words that a second vowel can jump into: bat, boat */
var SHORT="bat,cat,cot,got,hat,sat,set,net,met,bet,men,man,ran,pan,ban,bed,red,fed,rod,lad,mad,pad,had,hot,pal,son,wed,lop,hop,lot,pep,plan,clan,flat,stem,step,shot,cast,chin,fond,shut,led,ten,pot,mat,win,cop,cod,tan,pin,sun,lap,hen,her";
/* pictures */
var PICS="pan 🍳,plan 📝,plant 🪴,planet 🪐,plane ✈️,pain 🤕,paint 🎨,paints 🎨,ran 🏃,rain 🌧️,train 🚂,trains 🚂,brain 🧠,grain 🌾,orange 🍊,can 🥫,clean ✨,crane 🏗️,bean 🫘,beans 🫘,bank 🏦,thank 🙏,thanks 🙏,man 👨,stand 🧍,hand ✋,sand 🏖️,ant 🐜,ram 🐏,cream 🍦,scream 😱,tram 🚋,arm 💪,farm 🚜,warm 🧣,ham 🍖,jam 🍓,van 🚐,hat 👒,wheat 🌾,heart ❤️,hearts 💕,eat 🍽️,meat 🥩,seat 💺,feast 🍱,beast 👹,oat 🥣,coat 🧥,coats 🧥,coast 🏝️,goat 🐐,goats 🐐,bat 🦇,boat ⛵,boats ⛵,bath 🛁,cat 🐱,cart 🛒,chat 💬,float 🛟,plate 🍽️,crate 📦,date 📅,art 🖼️,party 🥳,tart 🥧,start 🏁,rat 🐀,math ➕,splash 💦,flash 📸,crash 💥,cash 💵,mask 😷,wash 🧼,wasp 🐝,win 🏆,wing 🪽,twins 👯,wink 😉,pin 📌,print 🖨️,tin 🥫,think 🤔,ink 🖋️,drink 🥤,link 🔗,king 🤴,find 🔍,bin 🗑️,pink 🌸,fist ✊,first 🥇,kite 🪁,kites 🪁,kit 🧰,sit 🪑,suit 🤵,bite 😬,list 📋,ship 🚢,ships 🚢,chips 🍟,hi 👋,spoon 🥄,spoons 🥄,song 🎵,songs 🎶,bone 🦴,bones 🦴,one 1️⃣,cone 🍦,stone 🪨,stones 🪨,phone 📱,snow ❄️,snowy 🌨️,note 📝,no 🚫,go 🟢,forty 4️⃣0️⃣,fork 🍴,forks 🍴,north 🧭,ox 🐂,fox 🦊,box 📦,dog 🐶,dogs 🐕,toy 🧸,toys 🧸,top 🔝,stop 🛑,town 🏘️,hen 🐔,shoe 👟,shoes 👟,web 🕸️,wet 💦,weep 😭,sweep 🧹,week 📅,bed 🛏️,bread 🍞,beard 🧔,bus 🚌,brush 🪥,busy 🐝,up ⬆️,cup ☕,cups ☕,pup 🐶,baby 👶,boy 👦,boys 👦,best 🥇,meet 🤝,melt 🫠,play 🛝,pea 🫛,pear 🍐,pearl 🦪,speak 🗣️,peak ⛰️,park 🏞️,spark ✨,pray 🙏,map 🗺️,maps 🗺️,hair 💇,chair 🪑,chairs 🪑,fair 🎡,fairy 🧚,ear 👂,hear 👂,learn 📚,bear 🐻,bears 🐻,tea 🍵,team 👥,steam ♨️,stream 🏞️,sea 🌊,seal 🦭,seals 🦭,seats 💺,see 👀,seed 🌱,seeds 🌱,sleep 😴,sleeps 😴,wheel 🛞,wheels 🛞,bee 🐝,beep 📟,beef 🥩,tool 🔨,tooth 🦷,boot 👢,boots 👢,book 📖,books 📚,moo 🐄,moon 🌙,zoo 🦁,zoom 🔎,oil 🛢️,boil 🍲,hour ⏳,sour 🍋,ice 🧊,rice 🍚,mice 🐁,dice 🎲,price 🏷️,ball ⚽,balls ⚽,tall 🦒,small 🐜,wall 🧱,ill 🤒,hill ⛰️,chilly 🥶,pill 💊,cold 🥶,gold 🥇,old 👴,owl 🦉,crow 🐦‍⬛,crown 👑,crowns 👑,slow 🐢,glow 🌟,trip 🧳,stripe 🦓,sing 🎤,shorts 🩳,hot 🔥,hoot 🦉,pot 🍲,sport 🏀,sports 🏀,sprout 🌱,car 🚗,card 🃏,cards 🃏,scarf 🧣,scared 😨,star ⭐,frog 🐸,frogs 🐸,clap 👏,claps 👏,nap 😴,lip 👄,cube 🧊,shop 🏪,shops 🏪,clock ⏰,clocks ⏰,black ⚫,men 👬,bay 🏝️,lock 🔒,low ⬇️,"+
"mail ✉️,nail 💅,pail 🪣,sail ⛵,tail 🐕,wait ✋,leaf 🍃,meal 🍽️,year 📆,deer 🦌,feet 👣,jeep 🚙,goal ⚽,loaf 🍞,road 🛣️,roar 🦁,soap 🧼,toad 🐸,cook 🧑‍🍳,cool 😎,food 🍱,foot 🦶,good 👍,hook 🪝,look 👀,loop ➰,noon 🕛,pool 🏊,wood 🪵,wool 🧶,coin 🪙,loud 📢,"+
"chain ⛓️,snail 🐌,beach 🏖️,dream 💭,peach 🍑,teach 👩‍🏫,treat 🍬,cheer 🥳,green 🟢,greet 👋,queen 👸,sheep 🐑,speed 🏎️,sweet 🍭,teeth 😁,tweet 🐦,roast 🍗,toast 🍞,bloom 🌼,broom 🧹,groom 🤵,goose 🪿,moose 🫎,scoop 🍨,point 👉,voice 🎤,cloud ☁️,couch 🛋️,count 🔢,hound 🐕,house 🏠,mouse 🐭,mouth 👄,pouch 👝,round ⭕,shout 📢,snout 🐽,south 🧭,"+
"red 🔴,sun ☀️,net 🥅,cob 🌽,ten 🔟,mad 😠";
/* words that sound the same are never offered against each other */
var SAME="meat meet,beat beet,pain pane,plain plane,pail pale,tail tale,heal heel,sea see,week weak,road rode,maid made,main mane,for four,to too two,by buy bye,not knot,no know,hear here,wear where,pear pair,bear bare,peak peek,one won,son sun,be bee,or ore our,sail sale,hour our,seam seem,been bean bin,steel steal,creak creek,moan mown,groan grown,wood would,tea tee,fair fare,hair hare,course coarse,board bored,rain rein,wait weight,lean lien";

function without(w,i){return w.slice(0,i)+w.slice(i+1)}
/* places in b where the new letter can be, when b is a plus one letter */
function added(a,b){var r=[];if(b.length===a.length+1)for(var i=0;i<b.length;i++)if(without(b,i)===a)r.push(i);return r}
/* the one place where two words of the same length are different, or -1 */
function swapped(a,b){if(a.length!==b.length)return-1;var d=-1;for(var i=0;i<a.length;i++)if(a[i]!==b[i]){if(d>=0)return-1;d=i}return d}
function pairAt(w){var m=/ai|ea|ee|oa|oo|oi|ou/.exec(w);return m?m.index:-1}
var LAD=LADDERS.trim().split("\n").map(function(l){return l.trim().split(" ")});
var DV=DOUBLE.split(","),BY={},WORDS=[];
LAD.forEach(function(l){l.forEach(add)});DV.forEach(add);
/* a short word is kept only when it grows into a double-vowel word */
SHORT=SHORT.split(",").filter(function(w,i,a){return a.indexOf(w)===i&&DV.some(function(d){return added(w,d).length})});
SHORT.forEach(add);
function add(w){if(!BY[w]){BY[w]={w:w,e:""};WORDS.push(w)}}
PICS.split(",").forEach(function(s){var i=s.indexOf(" "),w=s.slice(0,i);if(BY[w])BY[w].e=s.slice(i+1)});
var SAMEAS={};SAME.split(",").forEach(function(g){g.split(" ").forEach(function(w,_,a){SAMEAS[w]=(SAMEAS[w]||[]).concat(a)})});
function alike(a,b){return a===b||(SAMEAS[a]||[]).indexOf(b)>=0}
