// GraphicsCamp CW01 (4-10 Jan 2027, back to school / new year routines) SCHEDULER, 35 pins: posts each pin at its time while this tab is open. Run in the browser console on pinterest.com while in the BUSINESS account.
// F12 -> Console -> paste -> Enter. Uses Pinterest's own web endpoints with your login session (unofficial).
(async () => {
  const USER = "graphicscampshop";
  const PINS = [
 {
  "board": "Chore Chart for Kids",
  "title": "Room Reset for Kids, Back to School Room Reset Map Printable",
  "description": "Back to school, back to reset: the room reset map walks kids zone by zone, from the walking path to the bed, one surface and the floor, then a final check. A room reset system for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin01",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_01_4546160710.png?v=1",
  "ts": 1799064000,
  "when": "2027-01-04T14:00:00",
  "alt": "Room Reset for Kids, Back to School Room Reset Map Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Handwriting Practice Sheets for Kids, Trace the Letter A Worksheet",
  "description": "New year, neat letters: trace the big A with a finger, follow the numbered start dot and arrows, then write it on the lines. 81 handwriting practice pages with A to Z, a to z, numbers and warm ups. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4646178772?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin02",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_02_4646178772.png?v=1",
  "ts": 1799074800,
  "when": "2027-01-04T17:00:00",
  "alt": "Handwriting Practice Sheets for Kids, Trace the Letter A Worksheet. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Morning Routine Chart",
  "title": "Morning Routine Chart for Kids, Getting Dressed Visual Guide",
  "description": "First school Monday back? A getting dressed visual guide shows kids each step with pictures and check boxes, so mornings go smoother after the holidays. Made for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4464619767?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin03",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_03_4464619767.png?v=1",
  "ts": 1799085600,
  "when": "2027-01-04T20:00:00",
  "alt": "Morning Routine Chart for Kids, Getting Dressed Visual Guide. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Brain Break Cards for Kids, Movement Breaks Before Homework",
  "description": "Wiggly before homework? Check how your body feels, pick a brain break card, move for a minute, then sit back down ready to focus. ADHD brain break cards for home with a body check in page. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4643350066?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin04",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_04_4643350066.png?v=1",
  "ts": 1799094600,
  "when": "2027-01-04T22:30:00",
  "alt": "Brain Break Cards for Kids, Movement Breaks Before Homework. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "Social Stories for Kids, Washing My Hands Social Story Printable",
  "description": "A story about washing hands: a friendly bunny shows why and how we wash, step by step, in a small picture book kids can read again and again. Part of 8 everyday social stories for autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4645717576?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin05",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_05_4645717576.png?v=1",
  "ts": 1799103600,
  "when": "2027-01-05T01:00:00",
  "alt": "Social Stories for Kids, Washing My Hands Social Story Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Executive Function Activities for Kids, Plan Start and Finish Tools",
  "description": "Plan it, start it, finish it: a focus sprint tracker, an assignment breakdown page and a hug a pillow calm poster. Executive function tools that help ADHD kids get going on school work. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4511580807?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin06",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_06_4511580807.png?v=1",
  "ts": 1799150400,
  "when": "2027-01-05T14:00:00",
  "alt": "Executive Function Activities for Kids, Plan Start and Finish Tools. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Sensory Diet for Kids, How Does My Body Feel Chart",
  "description": "Slow and sleepy, just right or fast and wiggly? Kids point to how their body feels and pick a sensory activity that helps. A sensory diet cards and planner set for ADHD and sensory kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4642594497?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin07",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_07_4642594497.png?v=1",
  "ts": 1799161200,
  "when": "2027-01-05T17:00:00",
  "alt": "Sensory Diet for Kids, How Does My Body Feel Chart. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "IEP Binder for Parents, Fillable Special Education Binder",
  "description": "IEP meeting coming up? Keep evaluations, goals, meeting notes and school emails in one fillable IEP binder for parents, with 9 color tabs and 50 pages you can type into or print. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4646185191?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin08",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_08_4646185191.png?v=1",
  "ts": 1799172000,
  "when": "2027-01-05T20:00:00",
  "alt": "IEP Binder for Parents, Fillable Special Education Binder. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Reward Chart for Kids",
  "title": "Potty Training Chart, Visual Potty Steps for Toddlers",
  "description": "Potty steps, picture by picture: a friendly bunny shows I need to go, flush, wash hands and dry hands. A potty training visual schedule with step cards, reward charts and a certificate. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4644383970?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin09",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_09_4644383970.png?v=1",
  "ts": 1799181000,
  "when": "2027-01-05T22:30:00",
  "alt": "Potty Training Chart, Visual Potty Steps for Toddlers. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Room Cleaning Chart for Boys, My Personal Room Reset Page",
  "description": "Dino fans reset rooms too: the my personal room reset page lets boys write their own steps and check what is done. Part of the room reset system for ADHD and autistic boys. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4539272201?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin10",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_10_4539272201.png?v=1",
  "ts": 1799190000,
  "when": "2027-01-06T01:00:00",
  "alt": "Room Cleaning Chart for Boys, My Personal Room Reset Page. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Morning Routine Chart",
  "title": "Morning and Bedtime Routine Posters, School Week Picture Charts",
  "description": "School week routines, pictured: use the bathroom, good morning and put on shoes posters help kids follow each step on their own. Morning and bedtime routine bundle for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4473346501?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin11",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_11_4473346501.png?v=1",
  "ts": 1799236800,
  "when": "2027-01-06T14:00:00",
  "alt": "Morning and Bedtime Routine Posters, School Week Picture Charts. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Classroom Valentines Printable, Kawaii Kids Valentine Cards",
  "description": "Classroom valentines, done: 24 kawaii pun cards like you're my favorite silly goose, I like you matcha and I like you berry much, in color and coloring versions, plus treat tags and a class list. Non candy valentines for school. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4646200961?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin12",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_12_4646200961.png?v=1",
  "ts": 1799247600,
  "when": "2027-01-06T17:00:00",
  "alt": "Classroom Valentines Printable, Kawaii Kids Valentine Cards. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "Speech Therapy Cards for Kids, Articulation Picture Flash Cards",
  "description": "Speech practice at home: bright picture cards like cat, cow, key and kite for the K sound. 216 articulation cards for 12 speech sounds at the beginning, middle and end of words, with games and a tracker. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4644699903?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin13",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_13_4644699903.png?v=1",
  "ts": 1799258400,
  "when": "2027-01-06T20:00:00",
  "alt": "Speech Therapy Cards for Kids, Articulation Picture Flash Cards. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Preschool Worksheets Bundle, Fine Motor Activities at Home",
  "description": "Preschool at home, all in one: finger gym, scissor skills haircuts and dot pattern pages in one bundle with ABC scissor skills, find the same and copy the color pattern. 395 fine motor and visual skills pages. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4643279558?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin14",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_14_4643279558.png?v=1",
  "ts": 1799267400,
  "when": "2027-01-06T22:30:00",
  "alt": "Preschool Worksheets Bundle, Fine Motor Activities at Home. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Bedtime Routine for Kids",
  "title": "Bedtime Routine Chart for Kids, Evening Routine Visual Guide",
  "description": "Wind down step by step: clean up toys, bath, brush teeth, pajamas, bed time, story time and good night in one evening routine chart with pictures and check boxes for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4467496255?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin15",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_15_4467496255.png?v=1",
  "ts": 1799276400,
  "when": "2027-01-07T01:00:00",
  "alt": "Bedtime Routine Chart for Kids, Evening Routine Visual Guide. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Room Reset Choice Board for Kids, How Do I Want to Reset Today",
  "description": "Pick your reset today: beat the timer, one song reset, color hunt, team reset or quiet reset. A reset choice board that gives kids control over cleaning their room. For ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin16",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_16_4546160710.png?v=1",
  "ts": 1799323200,
  "when": "2027-01-07T14:00:00",
  "alt": "Room Reset Choice Board for Kids, How Do I Want to Reset Today. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "ABC Scissor Skills Worksheets, Cutting Practice for Preschool",
  "description": "A is for apple, snip snip: kids cut out the big A, the little a and an apple, then cut straight, zigzag and wavy paths. 59 ABC scissor skills pages with letter puzzles and match and paste. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4642454062?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin17",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_17_4642454062.png?v=1",
  "ts": 1799334000,
  "when": "2027-01-07T17:00:00",
  "alt": "ABC Scissor Skills Worksheets, Cutting Practice for Preschool. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "ADHD Homework Help, Homework Start Checklist Parent Guide",
  "description": "Homework fights after the break? A parent guide with a homework start checklist, how to use steps and helpful tips that make starting homework easier for ADHD kids. From the Homework Rescue Toolkit. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4599267551?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin18",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_18_4599267551.png?v=1",
  "ts": 1799344800,
  "when": "2027-01-07T20:00:00",
  "alt": "ADHD Homework Help, Homework Start Checklist Parent Guide. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Brain Break Spinner for Kids, ADHD Movement Break Game",
  "description": "Spin for a brain break: the spinner picks wiggle out, wake up, calm down, focus up or play together. Part of brain break cards for home with mini cards, jar labels and a family challenge. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4643350066?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin19",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_19_4643350066.png?v=1",
  "ts": 1799353800,
  "when": "2027-01-07T22:30:00",
  "alt": "Brain Break Spinner for Kids, ADHD Movement Break Game. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Brushing Teeth Social Story for Kids, Autism Hygiene Story",
  "description": "Brushing teeth without a fight: a little bear shows each step of brushing teeth in a calm picture story, next to a personal space story. 8 everyday social stories for autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4645717576?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin20",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_20_4645717576.png?v=1",
  "ts": 1799362800,
  "when": "2027-01-08T01:00:00",
  "alt": "Brushing Teeth Social Story for Kids, Autism Hygiene Story. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Executive Function Toolkit for Kids, Fewer Reminders at School",
  "description": "Fewer reminders this semester: feelings cards, an assignment breakdown, a focus sprint tracker and calm body posters help ADHD kids plan, focus and get ready on their own. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4511580807?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin21",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_21_4511580807.png?v=1",
  "ts": 1799409600,
  "when": "2027-01-08T14:00:00",
  "alt": "Executive Function Toolkit for Kids, Fewer Reminders at School. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Sensory Activities for Kids, Heavy Work and Movement Cards",
  "description": "Jump, push, then focus: jumping jacks, bunny hops, star jumps and march in place cards give kids the movement their body needs. Sensory diet cards with a planner, menu and school break plan. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4642594497?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin22",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_22_4642594497.png?v=1",
  "ts": 1799420400,
  "when": "2027-01-08T17:00:00",
  "alt": "Sensory Activities for Kids, Heavy Work and Movement Cards. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "IEP Goal Tracker for Parents, Fillable IEP Goals Pages",
  "description": "Track every IEP goal: write each goal, baseline and progress checks on fillable pages, then follow progress reports all year. Part of a 50 page IEP binder for parents of kids in special education. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4646185191?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin23",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_23_4646185191.png?v=1",
  "ts": 1799431200,
  "when": "2027-01-08T20:00:00",
  "alt": "IEP Goal Tracker for Parents, Fillable IEP Goals Pages. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Calm Down Corner for Kids, When I Feel Upset I Can Chart",
  "description": "Big feelings after school? The when I feel upset I can chart shows 5 calm choices: talk about it, get a hug, listen to music, have a rest or read a story. From the calm down corner kit. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4512723673?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin24",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_24_4512723673.png?v=1",
  "ts": 1799440200,
  "when": "2027-01-08T22:30:00",
  "alt": "Calm Down Corner for Kids, When I Feel Upset I Can Chart. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Number Tracing Worksheets for Kids, Trace the Number 2",
  "description": "Trace it, count it: kids trace the big 2, fill a ten frame, write the number and the word two. Number tracing pages 0 to 9 are part of 81 handwriting practice sheets for preschool and kindergarten. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4646178772?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin25",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_25_4646178772.png?v=1",
  "ts": 1799449200,
  "when": "2027-01-09T01:00:00",
  "alt": "Number Tracing Worksheets for Kids, Trace the Number 2. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Chore Chart for Kids, Weekend Chores and Room Reset Bundle",
  "description": "Weekend chores kids can own: picture chore cards, kitchen helper cards, a morning checklist and the room reset system in one bundle. Chores and clean rooms for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546844402?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin26",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_26_4546844402.png?v=1",
  "ts": 1799496000,
  "when": "2027-01-09T14:00:00",
  "alt": "Chore Chart for Kids, Weekend Chores and Room Reset Bundle. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Reward Chart for Kids",
  "title": "Potty Training Visual Schedule, Bunny and Bear Potty Steps",
  "description": "Little steps to potty success: a landscape poster with every potty step in pictures, from I need to go to wash and dry hands. Potty training visual kit with charts, potty bucks and on the go cards. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4644383970?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin27",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_27_4644383970.png?v=1",
  "ts": 1799506800,
  "when": "2027-01-09T17:00:00",
  "alt": "Potty Training Visual Schedule, Bunny and Bear Potty Steps. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Non Candy Valentines for Kids, Classroom Treat Tag Ideas",
  "description": "Non candy valentine ideas: pencils, crayons, bubbles, fidget poppers, glow sticks, stickers, modeling dough and bouncy balls, each with a matching tag. Part of the classroom valentines printable set. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4646200961?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin28",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_28_4646200961.png?v=1",
  "ts": 1799517600,
  "when": "2027-01-09T20:00:00",
  "alt": "Non Candy Valentines for Kids, Classroom Treat Tag Ideas. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Scissor Skills Haircut Activity, Cutting Practice for Preschool",
  "description": "Snip the hair, grow the skill: kids give Mia a haircut by cutting along the dotted lines from the edge of the page. 52 scissor skills haircut pages with straight, zigzag and wavy lines, beards and silly monsters. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4642471473?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin29",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_29_4642471473.png?v=1",
  "ts": 1799526600,
  "when": "2027-01-09T22:30:00",
  "alt": "Scissor Skills Haircut Activity, Cutting Practice for Preschool. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Reward Chart for Kids",
  "title": "Small Wins Reward Chart for Kids, Positive Behavior Chart",
  "description": "Small wins, big smiles: I tried a calm strategy, I asked for help, I used breathing, I used my body tools. A small wins reward chart that celebrates effort for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4475470349?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin30",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_30_4475470349.png?v=1",
  "ts": 1799535600,
  "when": "2027-01-10T01:00:00",
  "alt": "Small Wins Reward Chart for Kids, Positive Behavior Chart. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Room Reset Tracker for Kids, Weekly Clean Room Checklist",
  "description": "Sunday reset for the week: the room reset tracker lets kids mark a tiny, quick or full reset for every day of the week and see their progress. Part of the room reset system for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin31",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_31_4546160710.png?v=1",
  "ts": 1799582400,
  "when": "2027-01-10T14:00:00",
  "alt": "Room Reset Tracker for Kids, Weekly Clean Room Checklist. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Letter Puzzles for Preschool, Cut and Paste Alphabet Worksheets",
  "description": "Cut, build, learn letters: kids cut the puzzle pieces and glue C and D back together on the outline. Letter puzzles A to Z are part of 59 ABC scissor skills worksheets for preschool and kindergarten. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4642454062?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin32",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_32_4642454062.png?v=1",
  "ts": 1799593200,
  "when": "2027-01-10T17:00:00",
  "alt": "Letter Puzzles for Preschool, Cut and Paste Alphabet Worksheets. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "Articulation Cards for Speech Therapy, Say It Play It Games",
  "description": "Say it, play it: picture cards like sun, sock, soap, chair and cheese turn speech practice into a game. 216 articulation cards for 12 sounds with a sorting mat, say it 5 times mat and path game. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4644699903?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin33",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_33_4644699903.png?v=1",
  "ts": 1799604000,
  "when": "2027-01-10T20:00:00",
  "alt": "Articulation Cards for Speech Therapy, Say It Play It Games. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Sensory and Brain Breaks Bundle, Calm Down Corner Printables",
  "description": "Move, calm, then learn: brain breaks posters, brain break cards and sensory diet cards together with an autism busy binder. 4 products and 173 pages for calm down corners, home and therapy. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4643364014?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin34",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_34_4643364014.png?v=1",
  "ts": 1799613000,
  "when": "2027-01-10T22:30:00",
  "alt": "Sensory and Brain Breaks Bundle, Calm Down Corner Printables. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "First Then Board for Kids, First Tidy Toys Then Screen Time",
  "description": "Toys away, then screen time: a first then board with clear pictures makes transitions easier at the end of the day for toddlers, preschoolers and autistic kids. Add your own pictures too. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4479220391?utm_source=pinterest&utm_medium=social&utm_campaign=cw01_pin35",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw01/cw01_35_4479220391.png?v=1",
  "ts": 1799622000,
  "when": "2027-01-11T01:00:00",
  "alt": "First Then Board for Kids, First Tidy Toys Then Screen Time. Printable from GraphicsCamp on Etsy, instant download."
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
  const KEY = "gc_posted_cw01";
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
  console.log("All CW01 pins posted.");
})();
