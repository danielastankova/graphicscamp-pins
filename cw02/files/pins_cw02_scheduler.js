// GraphicsCamp CW02 (11-17 Jan 2027, normal mix) SCHEDULER, 35 pins: posts each pin at its time while this tab is open. Run in the browser console on pinterest.com while in the BUSINESS account.
// F12 -> Console -> paste -> Enter. Uses Pinterest's own web endpoints with your login session (unofficial).
(async () => {
  const USER = "graphicscampshop";
  const PINS = [
 {
  "board": "Chore Chart for Kids",
  "title": "Room Reset for Kids, Trash or Keep Decision Chart Printable",
  "description": "Is it trash or does it stay? A simple decision chart walks kids through every item: trash, dishes, clothes, things with a home and things without one. Part of the room reset system for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin01",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_01_4546160710.png?v=1",
  "ts": 1799668800,
  "when": "2027-01-11T14:00:00",
  "alt": "Room Reset for Kids, Trash or Keep Decision Chart Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Finger Gym Worksheets, Copy My Hands Fine Motor Activity",
  "description": "Copy my hands, wiggle my fingers: kids look at each hand picture, copy it with both hands and count the fingers. Finger gym fine motor worksheets build hand strength and coordination before writing. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4634702939?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin02",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_02_4634702939.png?v=1",
  "ts": 1799679600,
  "when": "2027-01-11T17:00:00",
  "alt": "Finger Gym Worksheets, Copy My Hands Fine Motor Activity. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "IEP Meeting Checklist for Parents, Mid-Year IEP Prep Page",
  "description": "Mid-year IEP meeting coming up? A before the meeting checklist and a documents to bring list help you walk in prepared. Part of a fillable 50 page IEP binder for parents of kids in special education. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4646185191?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin03",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_03_4646185191.png?v=1",
  "ts": 1799690400,
  "when": "2027-01-11T20:00:00",
  "alt": "IEP Meeting Checklist for Parents, Mid-Year IEP Prep Page. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Sensory Activities for Kids, Sensory Menu and Touch Cards",
  "description": "Squeeze, squish, then settle: play dough squeeze, rice bin dig and finger painting cards plus a sensory menu kids choose from. Sensory diet cards and planner for ADHD and sensory seeking kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4642594497?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin04",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_04_4642594497.png?v=1",
  "ts": 1799699400,
  "when": "2027-01-11T22:30:00",
  "alt": "Sensory Activities for Kids, Sensory Menu and Touch Cards. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Bedtime Routine for Kids",
  "title": "Bedtime Routine for Kids, Brushing Teeth Picture Steps",
  "description": "Brush, rinse, sweet dreams: picture steps show kids how to brush teeth before bed, one small step at a time. A bedtime routine chart with visual guides for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4467496255?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin05",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_05_4467496255.png?v=1",
  "ts": 1799708400,
  "when": "2027-01-12T01:00:00",
  "alt": "Bedtime Routine for Kids, Brushing Teeth Picture Steps. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Executive Function Tools for Kids, Focus Tracker and Feelings Cards",
  "description": "Busy brains, clear plans: a focus sprint tracker, feelings cards and an assignment breakdown page help ADHD kids plan their work and name how they feel. From the executive function toolkit. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4511580807?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin06",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_06_4511580807.png?v=1",
  "ts": 1799755200,
  "when": "2027-01-12T14:00:00",
  "alt": "Executive Function Tools for Kids, Focus Tracker and Feelings Cards. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "Busy Binder Printable, To Do and All Done Work Board",
  "description": "To do, then all done: kids stick the activities for today on the left and move each one to all done when it is finished. A work board from the autism busy binder for quiet time and independent work. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4639902527?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin07",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_07_4639902527.png?v=1",
  "ts": 1799766000,
  "when": "2027-01-12T17:00:00",
  "alt": "Busy Binder Printable, To Do and All Done Work Board. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Lowercase Letter Tracing Worksheets, Trace the Letter a",
  "description": "Little letters, big progress: kids trace the lowercase a with a start dot and arrows, then write it on the lines and trace apple. 81 handwriting practice sheets with A to Z, a to z and numbers. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4646178772?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin08",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_08_4646178772.png?v=1",
  "ts": 1799776800,
  "when": "2027-01-12T20:00:00",
  "alt": "Lowercase Letter Tracing Worksheets, Trace the Letter a. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Reward Chart for Kids",
  "title": "Potty Training Certificate, Potty Superstar Award for Toddlers",
  "description": "Hello, potty superstar! A cute bunny certificate celebrates learning to use the potty like a big kid. Part of a potty training visual kit with step cards, sticker charts, potty bucks and on the go cards. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4644383970?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin09",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_09_4644383970.png?v=1",
  "ts": 1799785800,
  "when": "2027-01-12T22:30:00",
  "alt": "Potty Training Certificate, Potty Superstar Award for Toddlers. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "Haircut Social Story for Kids, Autism Getting a Haircut Book",
  "description": "Haircut day without tears: a bear cub shows what happens at the barber, step by step, so kids know what to expect. One of 8 everyday social stories for autistic kids with visual schedule strips. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4645717576?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin10",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_10_4645717576.png?v=1",
  "ts": 1799794800,
  "when": "2027-01-13T01:00:00",
  "alt": "Haircut Social Story for Kids, Autism Getting a Haircut Book. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Morning Routine Chart",
  "title": "Morning Routine Posters for Kids, Get Dressed and Breakfast Charts",
  "description": "Dressed, fed, ready for school: get dressed, eat breakfast and ready posters show kids each morning step in big friendly pictures. From the morning and bedtime routine bundle for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4473346501?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin11",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_11_4473346501.png?v=1",
  "ts": 1799841600,
  "when": "2027-01-13T14:00:00",
  "alt": "Morning Routine Posters for Kids, Get Dressed and Breakfast Charts. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Brain Breaks for Kids, Mirror Me and Roll and Move Posters",
  "description": "Mirror, roll and move: a mirror me partner game, a brain break menu and a roll and move dice chart get wiggly kids moving for one minute. Brain breaks posters for classroom and home. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4640037879?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin12",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_12_4640037879.png?v=1",
  "ts": 1799852400,
  "when": "2027-01-13T17:00:00",
  "alt": "Brain Breaks for Kids, Mirror Me and Roll and Move Posters. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "Speech Therapy Games for Kids, Articulation Sound Path Board Game",
  "description": "Roll the dice, say the word: kids move along the sound path game and say each picture card they land on. 216 articulation cards for 12 speech sounds with game boards, mats and a tracker. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4644699903?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin13",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_13_4644699903.png?v=1",
  "ts": 1799863200,
  "when": "2027-01-13T20:00:00",
  "alt": "Speech Therapy Games for Kids, Articulation Sound Path Board Game. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Classroom Valentines for Kids, Printable Kawaii Valentine Cards",
  "description": "Valentines for the whole class: 24 kawaii food pun cards like I like you matcha and you have a pizza my heart, plus non candy treat tags, a class list and a 10 day card plan. Easy class valentines exchange. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4646200961?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin14",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_14_4646200961.png?v=1",
  "ts": 1799872200,
  "when": "2027-01-13T22:30:00",
  "alt": "Classroom Valentines for Kids, Printable Kawaii Valentine Cards. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Calm Down Strategies for Kids, When I Feel Angry I Can Chart",
  "description": "Angry? Here is what I can do: take deep breaths, count to 10, tell how I feel, go for a walk or find a safe space. A calm down chart from the calm down corner kit for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4512723673?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin15",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_15_4512723673.png?v=1",
  "ts": 1799881200,
  "when": "2027-01-14T01:00:00",
  "alt": "Calm Down Strategies for Kids, When I Feel Angry I Can Chart. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Room Cleaning Chart Parent Guide, No More Clean Your Room",
  "description": "No more clean your room: the grown up guide shows what to say instead, with helpful ways to begin and tips for calm cleanups. Part of the room reset system for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin16",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_16_4546160710.png?v=1",
  "ts": 1799928000,
  "when": "2027-01-14T14:00:00",
  "alt": "Room Cleaning Chart Parent Guide, No More Clean Your Room. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Visual Perception Worksheets, Find the Matching Shadow",
  "description": "Find the matching shadow: kids look at each picture and circle its shadow, from a cat to a car. Find the same worksheets build visual perception, focus and attention for preschool and kindergarten. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4641544117?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin17",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_17_4641544117.png?v=1",
  "ts": 1799938800,
  "when": "2027-01-14T17:00:00",
  "alt": "Visual Perception Worksheets, Find the Matching Shadow. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Scissor Skills Haircut Activity, Give the Lion a Trim",
  "description": "Give the lion a trim: kids cut along the dotted lines of the lion mane, straight from the edge to the face. 52 scissor skills haircut pages with straight, zigzag and wavy lines for preschool cutting practice. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4642471473?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin18",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_18_4642471473.png?v=1",
  "ts": 1799949600,
  "when": "2027-01-14T20:00:00",
  "alt": "Scissor Skills Haircut Activity, Give the Lion a Trim. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Brain Break Cards for Home, Movement Cards for ADHD Kids",
  "description": "Pick a card, move your body: crab walk, reach for the sky, starfish stretch and wall push ups cards give kids a quick reset between tasks. ADHD brain break cards with a spinner and choice board. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4643350066?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin19",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_19_4643350066.png?v=1",
  "ts": 1799958600,
  "when": "2027-01-14T22:30:00",
  "alt": "Brain Break Cards for Home, Movement Cards for ADHD Kids. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Homework Help for ADHD Kids, Homework Prioritization Board",
  "description": "What do I do first? A homework prioritization board helps kids sort tasks into do first, do next and do later, then check them off. From the homework rescue toolkit for ADHD kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4599267551?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin20",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_20_4599267551.png?v=1",
  "ts": 1799967600,
  "when": "2027-01-15T01:00:00",
  "alt": "Homework Help for ADHD Kids, Homework Prioritization Board. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Executive Function Skills for Kids, Independence Printables",
  "description": "Skills for independent kids: a body signals chart, calm breathing poster, good morning card, feelings page and a simple morning routine help ADHD kids manage their day with fewer reminders. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4511580807?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin21",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_21_4511580807.png?v=1",
  "ts": 1800014400,
  "when": "2027-01-15T14:00:00",
  "alt": "Executive Function Skills for Kids, Independence Printables. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Copy the Pattern Worksheets, Color Grid Visual Spatial Activity",
  "description": "Copy the grid, train the brain: kids look at the colored pattern and copy it into the empty grid. Copy the color pattern worksheets build visual spatial skills and attention for kindergarten. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4642399607?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin22",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_22_4642399607.png?v=1",
  "ts": 1800025200,
  "when": "2027-01-15T17:00:00",
  "alt": "Copy the Pattern Worksheets, Color Grid Visual Spatial Activity. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Preschool Fine Motor Bundle, Finger Mazes and Cutting Practice",
  "description": "Mazes, snips and silly hair: a finger walk maze and a fuzz the silly monster haircut page from one bundle with finger gym, ABC scissor skills, find the same and copy the pattern. 395 preschool pages. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4643279558?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin23",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_23_4643279558.png?v=1",
  "ts": 1800036000,
  "when": "2027-01-15T20:00:00",
  "alt": "Preschool Fine Motor Bundle, Finger Mazes and Cutting Practice. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Ten Frame Worksheets, Make 10 Math Activity for Kindergarten",
  "description": "How many make ten? Kids count the dots in each ten frame, then fill in how many more make 10. Subitizing dot cards and worksheets for number sense in preschool and kindergarten math. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4641549902?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin24",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_24_4641549902.png?v=1",
  "ts": 1800045000,
  "when": "2027-01-15T22:30:00",
  "alt": "Ten Frame Worksheets, Make 10 Math Activity for Kindergarten. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Calm Down Poster for Kids, Close Your Eyes and Count to 10",
  "description": "Close your eyes, count to ten: a calm body poster shows kids one simple way to settle big feelings. Calm down posters for calm corners, bedrooms and classrooms for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4488926178?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin25",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_25_4488926178.png?v=1",
  "ts": 1800054000,
  "when": "2027-01-16T01:00:00",
  "alt": "Calm Down Poster for Kids, Close Your Eyes and Count to 10. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Chore Chart for Kids, Saturday Chores and Room Reset Printables",
  "description": "Saturday chores, made simple: personal responsibility chore cards, the 5 step room reset and the room reset map in one bundle. Chore charts and clean rooms for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546844402?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin26",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_26_4546844402.png?v=1",
  "ts": 1800100800,
  "when": "2027-01-16T14:00:00",
  "alt": "Chore Chart for Kids, Saturday Chores and Room Reset Printables. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "ABC Scissor Skills, M Is for Monster Cutting Worksheet",
  "description": "M is for monster: kids color the big M and little m, cut them out with the monster, then cut along three paths. 59 ABC scissor skills worksheets with letter puzzles and match and paste for preschool. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4642454062?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin27",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_27_4642454062.png?v=1",
  "ts": 1800111600,
  "when": "2027-01-16T17:00:00",
  "alt": "ABC Scissor Skills, M Is for Monster Cutting Worksheet. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Sensory and Brain Breaks Bundle, Sensory Schedule and Busy Binder",
  "description": "Sensory tools for every day: a sensory schedule, a shadow match page from the busy binder and bunny hops brain break poster. 4 products and 173 pages for calm corners, home and therapy. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4643364014?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin28",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_28_4643364014.png?v=1",
  "ts": 1800122400,
  "when": "2027-01-16T20:00:00",
  "alt": "Sensory and Brain Breaks Bundle, Sensory Schedule and Busy Binder. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Reward Chart for Kids",
  "title": "Small Wins Reward Chart for Kids, Effort Based Behavior Chart",
  "description": "Effort wins every time: I tried a calm strategy, I asked for help, I used breathing, I used my body tools. A small wins reward chart that celebrates effort for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4475470349?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin29",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_29_4475470349.png?v=1",
  "ts": 1800131400,
  "when": "2027-01-16T22:30:00",
  "alt": "Small Wins Reward Chart for Kids, Effort Based Behavior Chart. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Room Reset for Boys, Before I Begin Reset Starter Page",
  "description": "Before I begin, pick my reset: tiny, quick or full reset, get ready and choose a support. A dino reset starter page that helps boys start cleaning their room. For ADHD and autistic boys. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4539272201?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin30",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_30_4539272201.png?v=1",
  "ts": 1800140400,
  "when": "2027-01-17T01:00:00",
  "alt": "Room Reset for Boys, Before I Begin Reset Starter Page. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Room Reset Checklist for Kids, My Personal Room Reset Page",
  "description": "My room, my reset steps: kids write their own room reset steps and check what is done when they are finished. Part of the room reset system for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin31",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_31_4546160710.png?v=1",
  "ts": 1800187200,
  "when": "2027-01-17T14:00:00",
  "alt": "Room Reset Checklist for Kids, My Personal Room Reset Page. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "ADHD Printables Bundle for Kids, Routines Rewards and Calm Tools",
  "description": "Routines, rewards and calm tools: all feelings cards, brush teeth and put on shoes posters, a calm body poster and a how my body feels chart. The complete ADHD printables bundle for home. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4476337967?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin32",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_32_4476337967.png?v=1",
  "ts": 1800198000,
  "when": "2027-01-17T17:00:00",
  "alt": "ADHD Printables Bundle for Kids, Routines Rewards and Calm Tools. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Bedtime Routine for Kids",
  "title": "Bedtime Calm Down Routine, Calm Body Breathing Page for Kids",
  "description": "Slow breaths before bed: take 3 slow breaths, hug a pillow, close eyes and count to 10. A calm body page from the morning and bedtime routine bundle for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4473346501?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin33",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_33_4473346501.png?v=1",
  "ts": 1800208800,
  "when": "2027-01-17T20:00:00",
  "alt": "Bedtime Calm Down Routine, Calm Body Breathing Page for Kids. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Morning Routine Chart",
  "title": "Morning Routine Chart for Kids, Brushing Teeth Visual Guide",
  "description": "Brush teeth like a pro: a brushing teeth visual guide shows each step with pictures and check boxes, so kids can do it on their own. Morning routine chart for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4464619767?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin34",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_34_4464619767.png?v=1",
  "ts": 1800217800,
  "when": "2027-01-17T22:30:00",
  "alt": "Morning Routine Chart for Kids, Brushing Teeth Visual Guide. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Laundry Chore Chart for Kids, Picture Chore Cards Printable",
  "description": "Laundry helpers: sort lights and darks, put clothes in the washer, move them to the dryer and match socks. Picture chore cards that show kids how to help at home, for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4532018526?utm_source=pinterest&utm_medium=social&utm_campaign=cw02_pin35",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw02/cw02_35_4532018526.png?v=1",
  "ts": 1800226800,
  "when": "2027-01-18T01:00:00",
  "alt": "Laundry Chore Chart for Kids, Picture Chore Cards Printable. Printable from GraphicsCamp on Etsy, instant download."
 }
];
  const csrf = (document.cookie.match(/csrftoken=([^;]+)/) || [])[1];
  if (!csrf) { console.error("Not logged in?"); return; }
  const H = {"X-CSRFToken": csrf, "X-Requested-With": "XMLHttpRequest", "X-Pinterest-AppState": "active"};
  // 1) board name -> id (by slug; several methods). You may also fill BOARD_IDS by hand.
  const BOARD_IDS = {};
  const slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const boards = {};
  for (const name of [...new Set(PINS.map(p => p.board))]) {
    const s = slug(name), path = `/${USER}/${s}/`; let id = BOARD_IDS[name] || null;
    if (!id) try {
      const q = encodeURIComponent(JSON.stringify({options: {username: USER, slug: s, field_set_key: "detailed"}, context: {}}));
      const r = await fetch(`/resource/BoardResource/get/?source_url=${encodeURIComponent(path)}&data=${q}`, {credentials: "include",
        headers: {"X-Requested-With": "XMLHttpRequest", "X-Pinterest-AppState": "active", "X-Pinterest-Source-Url": path,
                  "X-Pinterest-PWS-Handler": "www/[username]/[slug].js", "Accept": "application/json, text/javascript, */*, q=0.01"}});
      const t = await r.text(); try { id = JSON.parse(t).resource_response.data.id; } catch (e) {}
    } catch (e) {}
    if (!id) try {
      const html = await fetch(path, {credentials: "include"}).then(r => r.text());
      let i = -1;
      while (!id && (i = html.indexOf(path, i + 1)) >= 0) {
        const w = html.slice(Math.max(0, i - 1500), i + 1500);
        if (w.includes('"type":"board"')) { const m = w.match(/"id":"(\d{12,22})"/); if (m) id = m[1]; }
      }
    } catch (e) {}
    boards[name] = id; console.log(id ? "BOARD" : "BOARD NOT FOUND", name, id || "");
    await new Promise(res => setTimeout(res, 800));
  }
  // 2) post each pin when its time comes. Keep this tab open; if the laptop was off, overdue pins go out
  //    (one every ~2 min) the next time you run the script. Already-posted pins are remembered in this browser.
  const KEY = "gc_posted_cw02";
  const done = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));
  // Safety 2: a pin more than 3 hours late is skipped, not posted (protects against reruns after a browser restart).
  const MAX_LATE = 3 * 3600 * 1000;
  PINS.forEach(p => { if (!done.has(p.title) && p.ts * 1000 < Date.now() - MAX_LATE) { done.add(p.title); console.log("SKIPPED (too late)", p.title); } });
  localStorage.setItem(KEY, JSON.stringify([...done]));
  const post = async p => {
    const bid = boards[p.board];
    if (!bid) { console.warn("NO BOARD", p.board, "-> skipped", p.title); return false; }
    const opts = {board_id: bid, title: p.title, description: p.description, link: p.link, image_url: p.image_url,
      alt_text: p.alt, method: "uploaded", field_set_key: "create_success", skip_pin_create_log: true};
    const body = new URLSearchParams({source_url: "/pin-builder/", data: JSON.stringify({options: opts, context: {}})});
    const r = await fetch("/resource/PinResource/create/", {method: "POST", credentials: "include",
      headers: {...H, "Content-Type": "application/x-www-form-urlencoded"}, body});
    const j = await r.json().catch(() => ({}));
    const d = j.resource_response && j.resource_response.data;
    if (r.ok && d) { console.log("POSTED", new Date().toLocaleString(), "|", p.title, "| id:", d.id); return true; }
    console.warn("FAIL", p.title, r.status, JSON.stringify(j.resource_response || j).slice(0, 300)); return false;
  };
  while (PINS.some(p => !done.has(p.title))) {
    const due = PINS.filter(p => !done.has(p.title) && p.ts * 1000 <= Date.now());
    if (due.length) {
      const p = due[0];
      if (await post(p)) { done.add(p.title); localStorage.setItem(KEY, JSON.stringify([...done])); }
      await new Promise(res => setTimeout(res, due.length > 1 ? 120000 : 5000));
    } else {
      const next = PINS.filter(p => !done.has(p.title)).sort((x, y) => x.ts - y.ts)[0];
      console.log("Waiting. Next:", new Date(next.ts * 1000).toLocaleString(), "|", next.title, `| ${done.size} posted`);
      await new Promise(res => setTimeout(res, Math.min(30 * 60000, Math.max(60000, next.ts * 1000 - Date.now()))));
    }
  }
  console.log("All CW02 pins posted.");
})();
