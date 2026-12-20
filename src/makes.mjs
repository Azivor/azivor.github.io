// Six requests and what came back. `request` is the exact message that was sent;
// the matching page in src/makes/ is the result, published unedited.
const phone=' Make it one web page that works on my phone.';
export const makes=[
 {slug:'game',name:'Airplane game',detail:'One button',gradient:'ribbon',portrait:true,request:'Make me a game where I land a paper airplane on a boat that keeps moving. One button to play, and it should get harder as I go.'+phone,
  change:['Make the boat a moving train.','Add a two-player mode where we take turns.','Use my dog’s name for the boat.'],check:'Play a few rounds. Is it too easy, or impossible? Say which, and ask for a change.'},
 {slug:'quiz',name:'Study quiz',detail:'Water cycle',gradient:'vortex',request:'I have a test on the water cycle tomorrow. Make me a quiz that explains what I got wrong and brings those questions back until I get them right.'+phone,
  change:['Use these notes instead, and only these notes.','Make the questions harder and take away the choices.','Ask me to explain each answer in my own words.'],check:'Compare the answers with your notes or textbook. AI can write a wrong answer that sounds right.'},
 {slug:'room',name:'Room planner',detail:'10 × 12 ft',gradient:'strata',request:'My bedroom is 10 by 12 feet. Make a page where I can drag a bed, a desk, a dresser and a bookshelf around the floor plan and see if they fit.'+phone,
  change:['My room is 11 by 9, and the door is on the short wall.','Add a closet I can’t block.','Show where the door swings and keep that space clear.'],check:'Measure your real furniture. It starts with typical sizes, and it doesn’t know about your door or windows.'},
 {slug:'trip',name:'Trip splitter',detail:'4 people',gradient:'mercury',request:'Four of us went on a trip and everyone paid for different things. Make a page where I type in who paid for what and it tells us who owes who, in as few payments as possible.'+phone,
  change:['There were six of us, and two left a day early.','Some of us paid in euros. Convert it.','Show how much the trip cost each of us per day.'],check:'Add up one person’s share by hand before anyone sends money.'},
 {slug:'beat',name:'Drum machine',detail:'Tap to play',gradient:'flute',request:'I want to make a beat but I don’t know music. Make a drum machine I can tap, with a few beats to start from.'+phone,
  change:['Add a bass line that follows the drums.','Make it sound like an old video game.','Put my own voice on one of the pads.'],check:'Turn your sound on and listen. AI can’t hear whether the beat is any good.'},
 {slug:'seasons',name:'Season globe',detail:'Drag the Earth',gradient:'aurora',request:'I still don’t get why we have seasons. Make something I can drag that shows me what the tilt of the Earth does to the sunlight where I live.'+phone,
  change:['Show my city and a city in Australia side by side.','Ask me to guess the season before you show it.','Explain it again like I’m ten.'],check:'Look up the day length for your town and see if the numbers agree.'}];
