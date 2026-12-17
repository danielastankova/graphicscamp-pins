// GraphicsCamp CW53 (28 Dec 2026 - 3 Jan 2027, New Year / back to routine) SCHEDULER, 35 pins: posts each pin at its time while this tab is open. Run in the browser console on pinterest.com while in the BUSINESS account.
// F12 -> Console -> paste -> Enter. Uses Pinterest's own web endpoints with your login session (unofficial).
(async () => {
  const USER = "graphicscampshop";
  const PINS = [
 {
  "board": "Chore Chart for Kids",
  "title": "Room Reset for Kids, Post Holiday Clean Up Checklist Printable",
  "description": "Toys, wrapping paper and new gifts everywhere? The before I begin page helps kids pick a tiny, quick or full reset and get ready step by step. A room reset system made for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin01",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_01_4546160710.png?v=1",
  "ts": 1798459200,
  "when": "2026-12-28T14:00:00",
  "alt": "Room Reset for Kids, Post Holiday Clean Up Checklist Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Screen Free Activities for Kids, Finger Gym Two Hand Drawing Worksheets",
  "description": "Screen free winter break fun: trace a butterfly with both hands at the same time. 101 finger gym pages with copy my hands, finger piano, two hand drawing, lazy 8 tracing and mazes for fine motor skills. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4634702939?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin02",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_02_4634702939.png?v=1",
  "ts": 1798470000,
  "when": "2026-12-28T17:00:00",
  "alt": "Screen Free Activities for Kids, Finger Gym Two Hand Drawing Worksheets. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Morning Routine Chart",
  "title": "Back to Routine After Winter Break, Morning and Bedtime Picture Posters",
  "description": "Back to routine soon? Good morning, brush teeth and ready picture posters show kids each step, so school mornings and bedtimes feel calm again after the holidays. Made for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4473346501?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin03",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_03_4473346501.png?v=1",
  "ts": 1798480800,
  "when": "2026-12-28T20:00:00",
  "alt": "Back to Routine After Winter Break, Morning and Bedtime Picture Posters. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "Busy Binder for Autism, Quiet Time Color and Shape Matching Activities",
  "description": "Quiet time made easy: color match and shape match pages from an autism busy binder. Kids cut the pieces, match them and work on their own. 56 pages for toddlers and preschoolers. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4639902527?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin04",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_04_4639902527.png?v=1",
  "ts": 1798489800,
  "when": "2026-12-28T22:30:00",
  "alt": "Busy Binder for Autism, Quiet Time Color and Shape Matching Activities. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Subitizing Cards for Kindergarten, Dot Pattern Math Games Printable",
  "description": "Quick look math games: kids see a dot pattern and say the number without counting. Subitizing cards and worksheets with dice patterns, ten frames, dominoes and tally marks for number sense. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4641549902?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin05",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_05_4641549902.png?v=1",
  "ts": 1798498800,
  "when": "2026-12-29T01:00:00",
  "alt": "Subitizing Cards for Kindergarten, Dot Pattern Math Games Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Executive Function Activities for Kids, New Year Routine Systems",
  "description": "New year, new systems: a focus sprint tracker, an assignment breakdown page, a getting dressed chart and calm body posters. Executive function tools that help ADHD kids plan, start and finish. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4511580807?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin06",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_06_4511580807.png?v=1",
  "ts": 1798545600,
  "when": "2026-12-29T14:00:00",
  "alt": "Executive Function Activities for Kids, New Year Routine Systems. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Indoor Movement Activities for Kids, Brain Breaks Posters Printable",
  "description": "Wiggly kids stuck inside? Jumping jacks, flamingo stand, bunny hops and 37 more brain breaks with picture steps. 40 movement posters, mini cards and smartboard slides for home and the classroom. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4640037879?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin07",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_07_4640037879.png?v=1",
  "ts": 1798556400,
  "when": "2026-12-29T17:00:00",
  "alt": "Indoor Movement Activities for Kids, Brain Breaks Posters Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Visual Perception Worksheets for Kids, Find the Same Matching Pages",
  "description": "Spot the twins and build focus: find the 2 same pictures in each grid. 64 visual perception worksheets with matching, odd one out, shadows, search and count and look and remember, in 3 levels. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4641544117?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin08",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_08_4641544117.png?v=1",
  "ts": 1798567200,
  "when": "2026-12-29T20:00:00",
  "alt": "Visual Perception Worksheets for Kids, Find the Same Matching Pages. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Pixel Art Worksheets for Kids, Copy the Picture Grid Activity",
  "description": "Copy the picture: kids read the colored squares and rebuild a pixel house in the big grid using letters and numbers. Part of 63 copy the color pattern pages for visual spatial skills. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4642399607?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin09",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_09_4642399607.png?v=1",
  "ts": 1798576200,
  "when": "2026-12-29T22:30:00",
  "alt": "Pixel Art Worksheets for Kids, Copy the Picture Grid Activity. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Reward Chart for Kids",
  "title": "Small Wins Chart for Kids, Celebrate Tiny Steps Reward Printable",
  "description": "Celebrate tiny steps: I tried a calm strategy, I asked for help, I used my body tools. A small wins chart that builds confidence with positive reinforcement for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4475470349?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin10",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_10_4475470349.png?v=1",
  "ts": 1798585200,
  "when": "2026-12-30T01:00:00",
  "alt": "Small Wins Chart for Kids, Celebrate Tiny Steps Reward Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Chore Chart and Room Reset Bundle, Helpful Kids All Year Long",
  "description": "Helpful kids all year long: picture chore cards, the 5 step room reset, a morning checklist and reusable reset cards in one bundle. Chores and clean rooms kids can manage on their own. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546844402?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin11",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_11_4546844402.png?v=1",
  "ts": 1798632000,
  "when": "2026-12-30T14:00:00",
  "alt": "Chore Chart and Room Reset Bundle, Helpful Kids All Year Long. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Morning Routine Chart",
  "title": "Morning Routine Chart for Kids, School Morning Visual Schedule",
  "description": "School mornings are coming: a picture morning routine so kids know every step without reminders. A calm start after winter break for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4464619767?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin12",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_12_4464619767.png?v=1",
  "ts": 1798642800,
  "when": "2026-12-30T17:00:00",
  "alt": "Morning Routine Chart for Kids, School Morning Visual Schedule. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "ADHD Homework Habits for the New Year, Homework Planner Printables",
  "description": "Homework habits for the new year: a parent guide with a homework start checklist and a prioritization board with do first, do next and do later. Homework Rescue Toolkit for ADHD kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4599267551?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin13",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_13_4599267551.png?v=1",
  "ts": 1798653600,
  "when": "2026-12-30T20:00:00",
  "alt": "ADHD Homework Habits for the New Year, Homework Planner Printables. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Feelings Check In for Kids, How Do I Feel Today Calm Corner Chart",
  "description": "How do you feel today? Five friendly feelings faces: kids point to one and name the feeling. A simple check in chart from the calm down corner kit for home and the classroom. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4512723673?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin14",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_14_4512723673.png?v=1",
  "ts": 1798662600,
  "when": "2026-12-30T22:30:00",
  "alt": "Feelings Check In for Kids, How Do I Feel Today Calm Corner Chart. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Calm Down Posters for Kids, 3 Calm Body Moves for Big Feelings",
  "description": "Three calm body moves to try: take 3 slow breaths, hug a pillow and close your eyes and count to 10. Calm down posters that give kids a clear next step when feelings get big. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4488926178?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin15",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_15_4488926178.png?v=1",
  "ts": 1798671600,
  "when": "2026-12-31T01:00:00",
  "alt": "Calm Down Posters for Kids, 3 Calm Body Moves for Big Feelings. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Messy Room Help for Kids, Room Reset Steps for a Fresh New Year",
  "description": "Fresh room for a fresh year: the when my room feels too messy page shows kids they can pick one place to begin and finish with a tiny reset. A room reset system for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin16",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_16_4546160710.png?v=1",
  "ts": 1798718400,
  "when": "2026-12-31T14:00:00",
  "alt": "Messy Room Help for Kids, Room Reset Steps for a Fresh New Year. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Fine Motor Activities for Kids, Finger Gym Meet Your Fingers Page",
  "description": "Meet your fingers: every finger gets a color and a number, then kids play finger piano, copy hand poses and switch hands. 101 finger gym worksheets for fine motor and bilateral coordination. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4634702939?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin17",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_17_4634702939.png?v=1",
  "ts": 1798729200,
  "when": "2026-12-31T17:00:00",
  "alt": "Fine Motor Activities for Kids, Finger Gym Meet Your Fingers Page. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "Pattern Activities for Toddlers, What Comes Next Busy Binder Page",
  "description": "What comes next? Kids look at the color and shape patterns and place the right piece. One of 56 autism busy binder pages with matching, counting, sorting and a first then board. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4639902527?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin18",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_18_4639902527.png?v=1",
  "ts": 1798740000,
  "when": "2026-12-31T20:00:00",
  "alt": "Pattern Activities for Toddlers, What Comes Next Busy Binder Page. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Bedtime Routine for Kids",
  "title": "Bedtime Routine Chart for Kids, Calm Nights in the New Year",
  "description": "Calm nights in the new year: a simple evening routine chart with picture steps for every part of the evening. Kids check off each step, made for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4467496255?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin19",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_19_4467496255.png?v=1",
  "ts": 1798749000,
  "when": "2026-12-31T22:30:00",
  "alt": "Bedtime Routine Chart for Kids, Calm Nights in the New Year. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "ADHD Printables Bundle for Kids, New Year Calmer Home Kit",
  "description": "A calmer home in the new year: calm down posters, morning routine pictures, a small wins chart and a feelings level chart in one ADHD printables bundle for routines, calm and rewards. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4476337967?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin20",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_20_4476337967.png?v=1",
  "ts": 1798758000,
  "when": "2027-01-01T01:00:00",
  "alt": "ADHD Printables Bundle for Kids, New Year Calmer Home Kit. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Counting Worksheets for Kindergarten, Count and Color Ten Frames",
  "description": "Count it at a glance: kids look at dice patterns and ten frames, then color the right number. Subitizing worksheets for kindergarten math centers and number recognition, with an answer key. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4641549902?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin21",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_21_4641549902.png?v=1",
  "ts": 1798804800,
  "when": "2027-01-01T14:00:00",
  "alt": "Counting Worksheets for Kindergarten, Count and Color Ten Frames. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Calm Breathing for Kids, Balloon Breath and Rainbow Breath Posters",
  "description": "Calm breathing brain breaks: balloon breath and rainbow breath show kids how to slow down with simple picture steps. From 40 brain breaks posters with mini cards and smartboard slides. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4640037879?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin22",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_22_4640037879.png?v=1",
  "ts": 1798815600,
  "when": "2027-01-01T17:00:00",
  "alt": "Calm Breathing for Kids, Balloon Breath and Rainbow Breath Posters. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Bedtime Routine for Kids",
  "title": "Bedtime Routine for Kids, Brush Teeth Visual Chart Printable",
  "description": "Brush, read, lights out: a brushing teeth chart with picture steps that kids follow on their own. Part of the morning and bedtime routine bundle for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4473346501?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin23",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_23_4473346501.png?v=1",
  "ts": 1798826400,
  "when": "2027-01-01T20:00:00",
  "alt": "Bedtime Routine for Kids, Brush Teeth Visual Chart Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "First Then Board for Kids, First Tidy Up Then Screen Time",
  "description": "First tidy up toys, then screen time: one clear picture board makes transitions easier for toddlers, preschoolers and autistic kids. Print it, add your own pictures and use it every day. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4479220391?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin24",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_24_4479220391.png?v=1",
  "ts": 1798835400,
  "when": "2027-01-01T22:30:00",
  "alt": "First Then Board for Kids, First Tidy Up Then Screen Time. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Kids Laundry Chores Chart, Picture Chore Cards for Little Helpers",
  "description": "Laundry day with little helpers: sort lights and darks, put clothes in the washer, move them to the dryer and match socks. Picture chore cards that teach real life skills step by step. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4532018526?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin25",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_25_4532018526.png?v=1",
  "ts": 1798844400,
  "when": "2027-01-02T01:00:00",
  "alt": "Kids Laundry Chores Chart, Picture Chore Cards for Little Helpers. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Focus Tools for ADHD Kids, Focus Sprint Tracker and Feelings Chart",
  "description": "Focus tools for busy brains: a focus sprint tracker with break times and an all feelings are welcome chart. Part of the Executive Function Toolkit with schedules and life skills for kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4511580807?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin26",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_26_4511580807.png?v=1",
  "ts": 1798891200,
  "when": "2027-01-02T14:00:00",
  "alt": "Focus Tools for ADHD Kids, Focus Sprint Tracker and Feelings Chart. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Odd One Out Worksheets for Kids, Visual Perception Brain Teasers",
  "description": "Odd one out brain teasers: in each row one picture is different, can your child spot it? Visual perception worksheets with 7 kinds of activities in 3 levels, a tracker and a certificate. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4641544117?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin27",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_27_4641544117.png?v=1",
  "ts": 1798902000,
  "when": "2027-01-02T17:00:00",
  "alt": "Odd One Out Worksheets for Kids, Visual Perception Brain Teasers. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Pattern Worksheets for Kindergarten, Copy the Color Grid Activity",
  "description": "Copy the color grid: kids look at the pattern and color the empty grid the same way, from 3x3 to 6x6. 63 pages for visual spatial skills with mirror it, spot the mistake and pattern cards. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4642399607?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin28",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_28_4642399607.png?v=1",
  "ts": 1798912800,
  "when": "2027-01-02T20:00:00",
  "alt": "Pattern Worksheets for Kindergarten, Copy the Color Grid Activity. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Room Cleaning Chart for Boys, Dinosaur Reset Choice Board",
  "description": "How do I want to reset today? Beat the timer, one song reset, color hunt or quiet reset: the dinosaur reset choice board lets boys pick. A room reset system for ADHD and autistic boys. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4539272201?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin29",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_29_4539272201.png?v=1",
  "ts": 1798921800,
  "when": "2027-01-02T22:30:00",
  "alt": "Room Cleaning Chart for Boys, Dinosaur Reset Choice Board. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Homework Start Checklist for Kids, Back to School Homework Routine",
  "description": "Homework starts here on Monday: get ready, calm my brain, know my mission, remove distractions, then start. A homework start checklist that helps ADHD kids begin without the fight. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4557396599?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin30",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_30_4557396599.png?v=1",
  "ts": 1798930800,
  "when": "2027-01-03T01:00:00",
  "alt": "Homework Start Checklist for Kids, Back to School Homework Routine. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Room Reset System for Kids, My Room Does Not Have to Be Perfect",
  "description": "My room does not have to be perfect: a gentle page that tells kids a reset means making the space a little better. Part of the room reset system for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin31",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_31_4546160710.png?v=1",
  "ts": 1798977600,
  "when": "2027-01-03T14:00:00",
  "alt": "Room Reset System for Kids, My Room Does Not Have to Be Perfect. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Room Organization for Kids, Every Toy Gets a Home Checklist",
  "description": "Every toy gets a home: the my room's homes page helps kids give clothes, books and new toys a place, so cleaning up gets easier. A room cleaning checklist for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546171084?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin32",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_32_4546171084.png?v=1",
  "ts": 1798988400,
  "when": "2027-01-03T17:00:00",
  "alt": "Room Organization for Kids, Every Toy Gets a Home Checklist. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "Classroom Calm Corner Printables, Visual Schedule After Winter Break",
  "description": "Classroom calm after the break: calm body posters, a getting ready visual and a what zone am I in chart. A visual schedule and calm corner bundle for teachers and special education. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4511576679?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin33",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_33_4511576679.png?v=1",
  "ts": 1798999200,
  "when": "2027-01-03T20:00:00",
  "alt": "Classroom Calm Corner Printables, Visual Schedule After Winter Break. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Focus Timer Worksheet for Kids, Short Sprints for Homework Focus",
  "description": "Short sprints, big focus: kids plan a short focus sprint, take a break and track their wins. A pomodoro style focus timer worksheet for homework and study time with ADHD kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4595190760?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin34",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_34_4595190760.png?v=1",
  "ts": 1799008200,
  "when": "2027-01-03T22:30:00",
  "alt": "Focus Timer Worksheet for Kids, Short Sprints for Homework Focus. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Feelings Chart for Kids, Sunday Night Emotions Check In",
  "description": "A Sunday night feelings check in before school starts again: all feelings are welcome on this emotions chart with happy, worried, sad, angry and more. Great for a calm corner. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4482329231?utm_source=pinterest&utm_medium=social&utm_campaign=cw53_pin35",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw53/cw53_35_4482329231.png?v=1",
  "ts": 1799017200,
  "when": "2027-01-04T01:00:00",
  "alt": "Feelings Chart for Kids, Sunday Night Emotions Check In. Printable from GraphicsCamp on Etsy, instant download."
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
  const KEY = "gc_posted_cw53";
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
  console.log("All CW53 pins posted.");
})();
