// GraphicsCamp CW52 (21-27 Dec 2026, Christmas week + New Year routines) SCHEDULER, 35 pins: posts each pin at its time while this tab is open. Run in the browser console on pinterest.com while in the BUSINESS account.
// F12 -> Console -> paste -> Enter. Uses Pinterest's own web endpoints with your login session (unofficial).
(async () => {
  const USER = "graphicscampshop";
  const PINS = [
 {
  "board": "Chore Chart for Kids",
  "title": "Room Reset System for Kids, Quick Room Cleaning Before Holiday Guests",
  "description": "Guests coming for the holidays? A room reset system kids can follow on their own: see it, sort it, reset it, with 5 clear steps, quick reset choices and reusable picture cards. Made for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin01",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_01_4546160710.png?v=1",
  "ts": 1797854400,
  "when": "2026-12-21T14:00:00",
  "alt": "Room Reset System for Kids, Quick Room Cleaning Before Holiday Guests. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Pink Christmas Decor",
  "title": "Last Minute Christmas Decor, Pink Nutcracker, Bow and Snowman Prints",
  "description": "Last minute Christmas decor you can print today: a pink nutcracker, a big pink bow and a snowman in a pink hat. Pick your favorites from 26 pink Christmas prints, frame them tonight, no shipping and no waiting. Printable poster PDFs in A2 + 2:3 ratio (16x24 in), instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4606588813?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin02",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_02_4606588813.png?v=1",
  "ts": 1797865200,
  "when": "2026-12-21T17:00:00",
  "alt": "Last Minute Christmas Decor, Pink Nutcracker, Bow and Snowman Prints. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Winter Break Schedule for Kids, Christmas Break Day Board to Print",
  "description": "Winter break starts today: kids pick picture cards like baking, crafts, a walk or a movie and build their own day on the Christmas break board. Calm, predictable days for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4614268621?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin03",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_03_4614268621.png?v=1",
  "ts": 1797876000,
  "when": "2026-12-21T20:00:00",
  "alt": "Winter Break Schedule for Kids, Christmas Break Day Board to Print. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Holiday Chore Chart for Kids, Christmas Break Helper Chart Printable",
  "description": "A holiday chore chart for little helpers: make the bed, get dressed, tidy my space and one holiday task each day, with a weekly goal and a reward box. Keeps kids busy and proud over the winter break. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616655476?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin04",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_04_4616655476.png?v=1",
  "ts": 1797885000,
  "when": "2026-12-21T22:30:00",
  "alt": "Holiday Chore Chart for Kids, Christmas Break Helper Chart Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Winter Break Printables for Kids, Calm Christmas Bundle for ADHD",
  "description": "Winter break printables in one calm bundle: a visiting family social story, gnome feelings cards, holiday chore cards, a sensory story and a First Then Next board. 8 printables for the long Christmas break, instant download. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4618485132?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin05",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_05_4618485132.png?v=1",
  "ts": 1797894000,
  "when": "2026-12-22T01:00:00",
  "alt": "Winter Break Printables for Kids, Calm Christmas Bundle for ADHD. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Executive Function Activities for Kids, Calm Winter Break Routine",
  "description": "Calm days all winter break: a focus sprint tracker, an assignment breakdown page, calm body posters and a picture morning routine. Executive function tools that help ADHD kids stay on track at home. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4511580807?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin06",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_06_4511580807.png?v=1",
  "ts": 1797940800,
  "when": "2026-12-22T14:00:00",
  "alt": "Executive Function Activities for Kids, Calm Winter Break Routine. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Pink Christmas Decor",
  "title": "Instant Download Christmas Wall Art, Pink Ornament and Polar Bear Prints",
  "description": "Instant download Christmas wall art in soft pink: ornaments with bows, a polar bear in a pink scarf, a rocking horse, Let It Snow and a pink cottage. Choose from 26 prints and decorate in time for Christmas. Printable poster PDFs in A2 + 2:3 ratio (16x24 in), instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4606588813?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin07",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_07_4606588813.png?v=1",
  "ts": 1797951600,
  "when": "2026-12-22T17:00:00",
  "alt": "Instant Download Christmas Wall Art, Pink Ornament and Polar Bear Prints. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Visiting Family for Christmas, Social Story for Autistic Kids",
  "description": "Visiting family this week? This social story starts with soon I will visit my family for Christmas and walks kids through travel, new people, noise and quiet breaks. With a caregiver guide for autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616030263?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin08",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_08_4616030263.png?v=1",
  "ts": 1797962400,
  "when": "2026-12-22T20:00:00",
  "alt": "Visiting Family for Christmas, Social Story for Autistic Kids. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "First Then Board for Christmas, Play Outside Then Hot Cocoa",
  "description": "A First Then Next board for Christmas days: first play outside, then hot chocolate, next a movie. Picture cards help ADHD and autistic kids move calmly from one holiday activity to the next. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616042792?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin09",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_09_4616042792.png?v=1",
  "ts": 1797971400,
  "when": "2026-12-22T22:30:00",
  "alt": "First Then Board for Christmas, Play Outside Then Hot Cocoa. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Calm Advent Ideas for Kids, Last Days Before Christmas Activities",
  "description": "Calm ideas for the last days before Christmas: a warm drink, a kind note, watching the snow and other gentle activities from a calm advent calendar that starts on any day. Less rush, more calm for kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4615998302?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin10",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_10_4615998302.png?v=1",
  "ts": 1797980400,
  "when": "2026-12-23T01:00:00",
  "alt": "Calm Advent Ideas for Kids, Last Days Before Christmas Activities. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Morning Routine Chart",
  "title": "Holiday Routine Chart for Kids, Morning and Bedtime Picture Posters",
  "description": "Holiday routines kids can follow: get dressed, close your eyes and count to 10, ready! Picture posters for mornings and bedtimes keep days calm when school is out. Made for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4473346501?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin11",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_11_4473346501.png?v=1",
  "ts": 1798027200,
  "when": "2026-12-23T14:00:00",
  "alt": "Holiday Routine Chart for Kids, Morning and Bedtime Picture Posters. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Opening Gifts Social Story, Christmas Presents Without Overwhelm",
  "description": "Opening gifts without overwhelm: a gentle social story about giving and receiving presents at Christmas, from waiting your turn to saying thank you. Read it before Christmas morning, with a caregiver guide. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4615998436?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin12",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_12_4615998436.png?v=1",
  "ts": 1798038000,
  "when": "2026-12-23T17:00:00",
  "alt": "Opening Gifts Social Story, Christmas Presents Without Overwhelm. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Christmas Sensory Social Story, When Christmas Feels Like a Lot",
  "description": "When Christmas feels like a lot: this sensory social story explains lights, sounds, smells and changes, and what kids can do when it is too much. Simple words for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616030123?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin13",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_13_4616030123.png?v=1",
  "ts": 1798048800,
  "when": "2026-12-23T20:00:00",
  "alt": "Christmas Sensory Social Story, When Christmas Feels Like a Lot. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Christmas Social Stories for Kids, Read Tonight, Ready Tomorrow",
  "description": "Read tonight, ready tomorrow: three Christmas social stories about family visits, presents and big sensory days. Gentle pictures and caregiver guides help autistic kids know what to expect. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4618478623?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin14",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_14_4618478623.png?v=1",
  "ts": 1798057800,
  "when": "2026-12-23T22:30:00",
  "alt": "Christmas Social Stories for Kids, Read Tonight, Ready Tomorrow. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Christmas Feelings Cards for Kids, Gnome Emotions for Big Days",
  "description": "Big feelings on Christmas Day are normal: gnome feelings cards like worried, disappointed, left out and overwhelmed help kids name what they feel. Then pick a calm idea together. Print and cut. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616042576?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin15",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_15_4616042576.png?v=1",
  "ts": 1798066800,
  "when": "2026-12-24T01:00:00",
  "alt": "Christmas Feelings Cards for Kids, Gnome Emotions for Big Days. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Room Reset for Boys, Dinosaur Reset Choice Board Printable",
  "description": "A tiny reset before Christmas: the dinosaur reset choice board lets boys pick how to tidy today, beat the timer, one song reset or five thing reset. A room reset system for ADHD and autistic boys. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4539272201?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin16",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_16_4539272201.png?v=1",
  "ts": 1798113600,
  "when": "2026-12-24T14:00:00",
  "alt": "Room Reset for Boys, Dinosaur Reset Choice Board Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Hugs Are Optional at Christmas, Visiting Family Social Story",
  "description": "Hugs are optional: this social story shows kids they can say hello with a wave, a high five or a fist bump, and take a quiet break when family visits get busy. With a caregiver guide. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616030263?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin17",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_17_4616030263.png?v=1",
  "ts": 1798124400,
  "when": "2026-12-24T17:00:00",
  "alt": "Hugs Are Optional at Christmas, Visiting Family Social Story. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Gift Disappointment Social Story, When a Present Is Not Expected",
  "description": "Not the gift they hoped for? This social story helps kids with surprise and disappointment: sometimes my present is something I did not expect, and it is okay to have different feelings. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4615998436?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin18",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_18_4615998436.png?v=1",
  "ts": 1798135200,
  "when": "2026-12-24T20:00:00",
  "alt": "Gift Disappointment Social Story, When a Present Is Not Expected. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "First Then Board for Christmas Eve, Wrap Presents, Write to Santa",
  "description": "A First Then board for Christmas Eve: first wrap presents, then write to Santa, next quiet time. Picture cards make the busiest evening of the year calmer for autistic and ADHD kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616042792?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin19",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_19_4616042792.png?v=1",
  "ts": 1798144200,
  "when": "2026-12-24T22:30:00",
  "alt": "First Then Board for Christmas Eve, Wrap Presents, Write to Santa. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "After Christmas Schedule for Kids, Winter Break Day Board Printable",
  "description": "Plan the days after Christmas: kids choose picture cards for each day of winter break and see the whole plan on their board. Calm, predictable days until school starts again. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4614268621?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin20",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_20_4614268621.png?v=1",
  "ts": 1798153200,
  "when": "2026-12-25T01:00:00",
  "alt": "After Christmas Schedule for Kids, Winter Break Day Board Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "New Toys Organization for Kids, Room Reset Sorting Page Printable",
  "description": "New toys after Christmas? The what do I do with this page helps kids decide: trash, dishes, clothes, things with a home and things that need one. Part of the room reset system for kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin21",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_21_4546160710.png?v=1",
  "ts": 1798200000,
  "when": "2026-12-25T14:00:00",
  "alt": "New Toys Organization for Kids, Room Reset Sorting Page Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Quiet Corner for Christmas Day, Sensory Social Story for Kids",
  "description": "A quiet corner on Christmas Day: my eyes notice lights and movement, I might feel overwhelmed, and I can take a break. A sensory social story that helps autistic kids enjoy the day. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616030123?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin22",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_22_4616030123.png?v=1",
  "ts": 1798210800,
  "when": "2026-12-25T17:00:00",
  "alt": "Quiet Corner for Christmas Day, Sensory Social Story for Kids. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Calming Ideas for Kids, Cocoa Breath and Snow Globe Pause Cards",
  "description": "Cocoa breath, snow globe pause, quiet corner and ask for help: gnome calm down cards for busy holiday days. Stick them on the fridge and let kids pick one when feelings get big. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616042576?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin23",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_23_4616042576.png?v=1",
  "ts": 1798221600,
  "when": "2026-12-25T20:00:00",
  "alt": "Calming Ideas for Kids, Cocoa Breath and Snow Globe Pause Cards. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "Christmas Day Social Stories, Taking Care of My Body and Giving Gifts",
  "description": "Christmas Day social stories: I can take care of my body, and giving a present can make someone feel happy. Part of a set of three holiday social stories with caregiver guides. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4618478623?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin24",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_24_4618478623.png?v=1",
  "ts": 1798230600,
  "when": "2026-12-25T22:30:00",
  "alt": "Christmas Day Social Stories, Taking Care of My Body and Giving Gifts. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Calm Christmas Printables for Kids, Winter Break Bundle for ADHD",
  "description": "A calm winter break starts here: gnome feelings cards, a day schedule board, a gift social story, holiday chores and a First Then Next board. 8 printables that make the holidays easier for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4618485132?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin25",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_25_4618485132.png?v=1",
  "ts": 1798239600,
  "when": "2026-12-26T01:00:00",
  "alt": "Calm Christmas Printables for Kids, Winter Break Bundle for ADHD. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Morning Routine Chart",
  "title": "Morning Routine Chart for Kids, New Year Visual Checklist",
  "description": "New year, smooth mornings: a simple picture morning routine chart with wake up, brush teeth, breakfast, get dressed and ready. Kids follow the steps on their own, a good start after winter break. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4464619767?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin26",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_26_4464619767.png?v=1",
  "ts": 1798286400,
  "when": "2026-12-26T14:00:00",
  "alt": "Morning Routine Chart for Kids, New Year Visual Checklist. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Reward Chart for Kids",
  "title": "Small Wins Chart for Kids, New Year Goals Reward Chart",
  "description": "New year goals for kids start with small wins: a chart to celebrate every small step, like trying a calm strategy or asking for help. Positive reinforcement for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4475470349?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin27",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_27_4475470349.png?v=1",
  "ts": 1798297200,
  "when": "2026-12-26T17:00:00",
  "alt": "Small Wins Chart for Kids, New Year Goals Reward Chart. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Picture Chore Chart for Kids, New Year Laundry Chores Kids Can Do",
  "description": "New year chores kids can really do: sort lights and darks, put clothes in the washer, move them to the dryer and match socks. Picture chore cards that teach real life skills step by step. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4532018526?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin28",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_28_4532018526.png?v=1",
  "ts": 1798308000,
  "when": "2026-12-26T20:00:00",
  "alt": "Picture Chore Chart for Kids, New Year Laundry Chores Kids Can Do. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Bedtime Routine for Kids",
  "title": "Bedtime Routine Chart for Kids, Back to Early Bedtimes After Break",
  "description": "Back to early bedtimes after the holidays: a visual evening routine chart with picture steps from bath to lights out. Calm nights before school starts again, made for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4467496255?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin29",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_29_4467496255.png?v=1",
  "ts": 1798317000,
  "when": "2026-12-26T22:30:00",
  "alt": "Bedtime Routine Chart for Kids, Back to Early Bedtimes After Break. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "ADHD Printables Bundle for Kids, New Year Routine Reset",
  "description": "A new year routine reset: calm down posters, a morning routine, a feelings level chart and a brushing teeth guide in one ADHD printables bundle. Routines, calm tools and reward charts for home. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4476337967?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin30",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_30_4476337967.png?v=1",
  "ts": 1798326000,
  "when": "2026-12-27T01:00:00",
  "alt": "ADHD Printables Bundle for Kids, New Year Routine Reset. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Toy Clutter After Christmas, Room Cleaning Checklist for Kids",
  "description": "Toy clutter after Christmas? The my room's homes page helps kids give every new toy, book and thing a home, so the room stays easier to reset. A room cleaning checklist made for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546171084?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin31",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_31_4546171084.png?v=1",
  "ts": 1798372800,
  "when": "2026-12-27T14:00:00",
  "alt": "Toy Clutter After Christmas, Room Cleaning Checklist for Kids. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Back to School After Winter Break, ADHD Homework Planner Printables",
  "description": "Back to school after winter break: a homework start checklist, a priority board and an assignment breakdown page help ADHD kids get back into homework without the stress. Homework Rescue Toolkit. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4599267551?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin32",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_32_4599267551.png?v=1",
  "ts": 1798383600,
  "when": "2026-12-27T17:00:00",
  "alt": "Back to School After Winter Break, ADHD Homework Planner Printables. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "First Then Board for Back to School, Visual Transition Board",
  "description": "A First Then board for back to school: first tidy up toys, then screen time. One clear picture board makes transitions easier for toddlers, preschoolers and autistic kids after the holidays. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4479220391?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin33",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_33_4479220391.png?v=1",
  "ts": 1798394400,
  "when": "2026-12-27T20:00:00",
  "alt": "First Then Board for Back to School, Visual Transition Board. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Feelings Chart for Kids, New Year Emotions Check In Poster",
  "description": "A new year feelings check in: all feelings are welcome on this emotions poster with happy, worried, sad, angry and more. Kids point to how they feel each morning, great for a calm corner. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4482329231?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin34",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_34_4482329231.png?v=1",
  "ts": 1798403400,
  "when": "2026-12-27T22:30:00",
  "alt": "Feelings Chart for Kids, New Year Emotions Check In Poster. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Printables for Kids",
  "title": "Calm Down Strategies for Kids, Fresh Start Habits for the New Year",
  "description": "A fresh start with calm habits: take 3 slow breaths and an all feelings are welcome chart for the calm corner. Executive Function Toolkit tools for ADHD kids in the new year. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4511580807?utm_source=pinterest&utm_medium=social&utm_campaign=cw52_pin35",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw52/cw52_35_4511580807.png?v=1",
  "ts": 1798412400,
  "when": "2026-12-28T01:00:00",
  "alt": "Calm Down Strategies for Kids, Fresh Start Habits for the New Year. Printable from GraphicsCamp on Etsy, instant download."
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
  const KEY = "gc_posted_cw52";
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
  console.log("All CW52 pins posted.");
})();
