// GraphicsCamp CW51 (14-20 Dec 2026, last-minute Christmas week) SCHEDULER, 35 pins: posts each pin at its time while this tab is open. Run in the browser console on pinterest.com while in the BUSINESS account.
// F12 -> Console -> paste -> Enter. Uses Pinterest's own web endpoints with your login session (unofficial).
(async () => {
  const USER = "graphicscampshop";
  const PINS = [
 {
  "board": "Chore Chart for Kids",
  "title": "Room Reset Checklist for Kids, Before I Begin Room Cleaning Printable",
  "description": "A room reset checklist kids can start on their own: pick a tiny, quick or full reset, grab a basket and some music, and choose one helper. A calm way to tidy before holiday guests arrive, made for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin01",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_01_4546160710.png?v=1",
  "ts": 1797249600,
  "when": "2026-12-14T14:00:00",
  "alt": "Room Reset Checklist for Kids, Before I Begin Room Cleaning Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Pink Christmas Decor",
  "title": "Printable Christmas Wall Art, Pink Gallery Wall with Bows and Gingham Trees",
  "description": "Printable Christmas wall art for a soft pink gallery wall: a pink heart on stripes, a bow wreath, a fox in a pink scarf, three gingham trees and Santa This Way. Pick your favorites from 26 prints and frame them at home. Printable poster PDFs in A2 + 2:3 ratio (16x24 in), instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4606588813?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin02",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_02_4606588813.png?v=1",
  "ts": 1797260400,
  "when": "2026-12-14T17:00:00",
  "alt": "Printable Christmas Wall Art, Pink Gallery Wall with Bows and Gingham Trees. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Christmas Break Printables for Kids, Calm Holiday Bundle for ADHD and Autism",
  "description": "Christmas break printables in one calm bundle: gnome feelings cards, a day schedule board, a gift social story, holiday chore cards and a First Then Next board. 8 printables that help ADHD and autistic kids through the long winter break. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4618485132?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin03",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_03_4618485132.png?v=1",
  "ts": 1797271200,
  "when": "2026-12-14T20:00:00",
  "alt": "Christmas Break Printables for Kids, Calm Holiday Bundle for ADHD and Autism. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Pink Christmas Decor",
  "title": "Pink Christmas Tree Prints, Gingham Tree and Pink Bow Wall Art",
  "description": "Pink Christmas tree prints for a cozy corner: a tree with pink bows, three gingham trees and presents tied with pink ribbon. Part of a set of 6 printable pink tree posters you print and frame at home. Printable poster PDFs in A2 + 2:3 ratio (16x24 in), instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4624273661?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin04",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_04_4624273661.png?v=1",
  "ts": 1797280200,
  "when": "2026-12-14T22:30:00",
  "alt": "Pink Christmas Tree Prints, Gingham Tree and Pink Bow Wall Art. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Holiday Travel with Kids, Social Story for Visiting Family at Christmas",
  "description": "Holiday travel with kids is easier when they know what to expect: this social story shows the trip by car, train or plane to family, plus quiet breaks and calming tools on arrival. With a caregiver guide for autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616030263?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin05",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_05_4616030263.png?v=1",
  "ts": 1797289200,
  "when": "2026-12-15T01:00:00",
  "alt": "Holiday Travel with Kids, Social Story for Visiting Family at Christmas. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Homework Help",
  "title": "Homework Help for ADHD Kids, Focus Tracker and Assignment Breakdown",
  "description": "Homework help for ADHD kids: a focus sprint tracker, a homework prioritization board and an assignment breakdown page turn big tasks into small steps. Part of the Executive Function Toolkit for kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4511580807?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin06",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_06_4511580807.png?v=1",
  "ts": 1797336000,
  "when": "2026-12-15T14:00:00",
  "alt": "Homework Help for ADHD Kids, Focus Tracker and Assignment Breakdown. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Pink Christmas Decor",
  "title": "Pink Bow Christmas Print, Coquette Bow on Stripes Wall Art",
  "description": "A pink bow Christmas print: one big coquette bow on soft pink stripes. Part of a set of 6 printable coquette bow posters for a girls room, nursery or a pretty holiday shelf. Printable poster PDFs in A2 + 2:3 ratio (16x24 in), instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4624273773?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin07",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_07_4624273773.png?v=1",
  "ts": 1797346800,
  "when": "2026-12-15T17:00:00",
  "alt": "Pink Bow Christmas Print, Coquette Bow on Stripes Wall Art. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Opening Presents Social Story, Christmas Gifts for Autistic Kids",
  "description": "An opening presents social story: I can open my present carefully, take off the ribbon and enjoy what's inside. Gentle pictures help kids feel ready for Christmas morning, with a caregiver guide. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4615998436?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin08",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_08_4615998436.png?v=1",
  "ts": 1797357600,
  "when": "2026-12-15T20:00:00",
  "alt": "Opening Presents Social Story, Christmas Gifts for Autistic Kids. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Pink Christmas Decor",
  "title": "Pink Christmas Bundle Printable, Wall Art, Gift Tags and Bingo Cards",
  "description": "A pink Christmas bundle printable: a bow wreath, a fox in a pink scarf and a heart on stripes for the wall, plus matching gift tags and picture bingo cards. 26 prints, 24 tags and 30 bingo cards in one download. Printable PDFs: posters in A2 + 2:3 ratio, gift tags and bingo in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4624273985?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin09",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_09_4624273985.png?v=1",
  "ts": 1797366600,
  "when": "2026-12-15T22:30:00",
  "alt": "Pink Christmas Bundle Printable, Wall Art, Gift Tags and Bingo Cards. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "First Then Visual Schedule for Christmas, Holiday First Then Next Board",
  "description": "A First Then visual schedule for Christmas: kids see first, then and next, with picture cards for holiday activities and quiet time. Picture cards make holiday transitions calmer for autistic and ADHD kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616042792?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin10",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_10_4616042792.png?v=1",
  "ts": 1797375600,
  "when": "2026-12-16T01:00:00",
  "alt": "First Then Visual Schedule for Christmas, Holiday First Then Next Board. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "ADHD Morning Routine Chart",
  "title": "Morning and Bedtime Routine Charts for Kids, Visual Routine Bundle",
  "description": "Morning and bedtime routine charts that keep kids on track during the holidays and after: picture steps for getting ready, winding down and going to sleep. Same steps every day, made for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4473346501?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin11",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_11_4473346501.png?v=1",
  "ts": 1797422400,
  "when": "2026-12-16T14:00:00",
  "alt": "Morning and Bedtime Routine Charts for Kids, Visual Routine Bundle. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Winter Break Schedule for Kids, Christmas Break Visual Day Board",
  "description": "A winter break schedule for kids: picture cards for baking, crafts, a walk, a movie and quiet time go onto a day board kids build themselves. Long break days feel calm and predictable. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4614268621?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin12",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_12_4614268621.png?v=1",
  "ts": 1797433200,
  "when": "2026-12-16T17:00:00",
  "alt": "Winter Break Schedule for Kids, Christmas Break Visual Day Board. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Pink Christmas Decor",
  "title": "Class Party Christmas Bingo, Pink Picture Bingo Cards to Print",
  "description": "Class party Christmas bingo in soft pink: 30 picture bingo cards with Santa, bows and Holly Jolly Season, plus calling cards. Print tonight and bring it to the school holiday party, instant download. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4624253374?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin13",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_13_4624253374.png?v=1",
  "ts": 1797444000,
  "when": "2026-12-16T20:00:00",
  "alt": "Class Party Christmas Bingo, Pink Picture Bingo Cards to Print. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "Holiday Social Stories for Kids, Family Visits, Gifts and Sensory",
  "description": "Holiday social stories for kids in one set: visiting family, giving and getting presents, and when Christmas feels like a lot. Three gentle picture stories with caregiver guides to read before the big days. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4618478623?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin14",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_14_4618478623.png?v=1",
  "ts": 1797453000,
  "when": "2026-12-16T22:30:00",
  "alt": "Holiday Social Stories for Kids, Family Visits, Gifts and Sensory. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Last Minute Elf Ideas, Printable Christmas Elf Idea Planner and Notes",
  "description": "Last minute elf ideas for the final week before Christmas: an idea planner with a supply list plus short daily elf notes. Print tonight, cut the notes and let your Christmas elf do the rest. Instant download. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4626997399?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin15",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_15_4626997399.png?v=1",
  "ts": 1797462000,
  "when": "2026-12-17T01:00:00",
  "alt": "Last Minute Elf Ideas, Printable Christmas Elf Idea Planner and Notes. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Boys Room Cleaning Map, Room Reset System for Boys Printable",
  "description": "A boys room cleaning map: zone by zone, from a walking path to the bed, the floor and one clear surface. A room reset system that helps ADHD and autistic boys tidy on their own. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4539272201?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin16",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_16_4539272201.png?v=1",
  "ts": 1797508800,
  "when": "2026-12-17T14:00:00",
  "alt": "Boys Room Cleaning Map, Room Reset System for Boys Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Advent Activities for Kids, Calm Advent Calendar to Start Any Day",
  "description": "Advent activities for kids that start any day in December: calming and kind ideas like a warm drink, a kind note or watching the snow. A gentle countdown for the last days before Christmas. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4615998302?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin17",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_17_4615998302.png?v=1",
  "ts": 1797519600,
  "when": "2026-12-17T17:00:00",
  "alt": "Advent Activities for Kids, Calm Advent Calendar to Start Any Day. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Holiday Overwhelm in Kids, Christmas Sensory Social Story",
  "description": "Holiday overwhelm in kids is common: this social story explains what to do when Christmas feels like too much, like finding a quiet space or holding something cozy. Simple words for ADHD and autistic kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616030123?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin18",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_18_4616030123.png?v=1",
  "ts": 1797530400,
  "when": "2026-12-17T20:00:00",
  "alt": "Holiday Overwhelm in Kids, Christmas Sensory Social Story. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Pink Christmas Decor",
  "title": "Pink Gift Tags to Print Tonight, Pink Christmas To From Tags",
  "description": "Pink gift tags you can print tonight: a pink rocking horse, a heart snowflake, a pink cottage, Ho Ho Ho and Let It Snow. 24 printable to/from tags for last minute wrapping, no shipping and no waiting. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4624253210?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin19",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_19_4624253210.png?v=1",
  "ts": 1797539400,
  "when": "2026-12-17T22:30:00",
  "alt": "Pink Gift Tags to Print Tonight, Pink Christmas To From Tags. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Christmas Break Chore Chart, Holiday Helper Chart for Kids",
  "description": "A Christmas break chore chart for kids: make the bed, get dressed, tidy my space and one holiday task each day, with a goal and a reward. Little helpers stay busy over the winter break. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616655476?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin20",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_20_4616655476.png?v=1",
  "ts": 1797548400,
  "when": "2026-12-18T01:00:00",
  "alt": "Christmas Break Chore Chart, Holiday Helper Chart for Kids. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Calm Down Strategies for Kids, Feelings Cards and Breathing Poster",
  "description": "Calm down strategies for kids: feelings cards to name the emotion and a take 3 slow breaths poster for the calm corner. Simple tools for big feelings during busy holiday days. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4511580807?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin21",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_21_4511580807.png?v=1",
  "ts": 1797595200,
  "when": "2026-12-18T14:00:00",
  "alt": "Calm Down Strategies for Kids, Feelings Cards and Breathing Poster. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "First Day of Winter Break, Christmas Break Day Schedule for Kids",
  "description": "The first day of winter break goes better with a plan: kids choose picture cards for the day and see the whole plan on their board. A calm start to the holidays. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4614268621?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin22",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_22_4614268621.png?v=1",
  "ts": 1797606000,
  "when": "2026-12-18T17:00:00",
  "alt": "First Day of Winter Break, Christmas Break Day Schedule for Kids. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Gift Exchange Tips for Kids, Social Story About Choosing Presents",
  "description": "Gift exchange tips for kids: how to get a present ready with care and what to say when a gift is a surprise. A gentle social story for class and family gift swaps, with a caregiver guide. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4615998436?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin23",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_23_4615998436.png?v=1",
  "ts": 1797616800,
  "when": "2026-12-18T20:00:00",
  "alt": "Gift Exchange Tips for Kids, Social Story About Choosing Presents. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Pink Christmas Decor",
  "title": "Pink Christmas Printables Instant Download, Pink Wall Art Bundle",
  "description": "Pink Christmas printables as an instant download: Santa with a present, a pink reindeer, a pink cottage and stockings, plus bingo cards and gift tags. Print tonight and decorate tomorrow. Printable PDFs: posters in A2 + 2:3 ratio, gift tags and bingo in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4624273985?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin24",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_24_4624273985.png?v=1",
  "ts": 1797625800,
  "when": "2026-12-18T22:30:00",
  "alt": "Pink Christmas Printables Instant Download, Pink Wall Art Bundle. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Christmas Wish List Printable, Kids Wish List to Print Tonight",
  "description": "A Christmas wish list printable for kids: a pink page with numbered lines for their wishes. Print it tonight and send it to Santa before Christmas Eve. Part of a wish list and Santa letter set. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4626960853?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin25",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_25_4626960853.png?v=1",
  "ts": 1797634800,
  "when": "2026-12-19T01:00:00",
  "alt": "Christmas Wish List Printable, Kids Wish List to Print Tonight. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "5 Step Room Reset for Kids, Room Cleaning Checklist Printable",
  "description": "A 5 step room reset: trash, dishes, clothes, things with homes and things without homes. Kids tick each step and see the room get done. Great before holiday guests, made for ADHD kids. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546160710?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin26",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_26_4546160710.png?v=1",
  "ts": 1797681600,
  "when": "2026-12-19T14:00:00",
  "alt": "5 Step Room Reset for Kids, Room Cleaning Checklist Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Autism Visual Schedule",
  "title": "First Then Board for Holiday Days, Christmas Visual Schedule",
  "description": "A First Then board for holiday days: first, then and next picture cards for each holiday moment. Picture cards help autistic and ADHD kids move from one holiday moment to the next. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616042792?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin27",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_27_4616042792.png?v=1",
  "ts": 1797692400,
  "when": "2026-12-19T17:00:00",
  "alt": "First Then Board for Holiday Days, Christmas Visual Schedule. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Pink Christmas Decor",
  "title": "Print Tonight Christmas Decor, Holly Jolly Pink Wall Art Prints",
  "description": "Christmas decor you can print tonight and frame tomorrow: Holly Jolly Season, a sage cottage, Let It Snow, a candy cane and Ho Ho Ho. Choose from 26 pink prints, instant download, no shipping. Printable poster PDFs in A2 + 2:3 ratio (16x24 in), instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4606588813?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin28",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_28_4606588813.png?v=1",
  "ts": 1797703200,
  "when": "2026-12-19T20:00:00",
  "alt": "Print Tonight Christmas Decor, Holly Jolly Pink Wall Art Prints. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Quiet Break at Grandma's, Visiting Family Social Story for Kids",
  "description": "A quiet break at grandma's is okay: this social story shows kids they can take a break and use an I Need A Break card during family visits. Gentle pictures and a caregiver guide. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616030263?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin29",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_29_4616030263.png?v=1",
  "ts": 1797712200,
  "when": "2026-12-19T22:30:00",
  "alt": "Quiet Break at Grandma's, Visiting Family Social Story for Kids. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Christmas Eve Elf Goodbye Letter, Printable Christmas Elf Kit",
  "description": "A Christmas Eve elf goodbye letter for the last night of elf fun, plus the arrival letter, daily notes and an idea planner in the same kit. Print at home, instant download. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4626997399?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin30",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_30_4626997399.png?v=1",
  "ts": 1797721200,
  "when": "2026-12-20T01:00:00",
  "alt": "Christmas Eve Elf Goodbye Letter, Printable Christmas Elf Kit. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Chore Chart for Kids",
  "title": "Chore Chart Ideas for Kids, Picture Chore Chart and Room Reset",
  "description": "Chore chart ideas for kids: picture laundry chore cards plus a grown-up guide to the room reset system in one bundle. Kids learn real chores step by step, a good habit for the winter break. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4546844402?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin31",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_31_4546844402.png?v=1",
  "ts": 1797768000,
  "when": "2026-12-20T14:00:00",
  "alt": "Chore Chart Ideas for Kids, Picture Chore Chart and Room Reset. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Christmas Activities at Home for Kids, Calm Christmas Printables",
  "description": "Christmas activities at home for kids on winter break: gnome feelings cards, holiday chores, a gift social story, a sensory story and a day schedule board. 8 calm printables in one bundle. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4618485132?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin32",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_32_4618485132.png?v=1",
  "ts": 1797778800,
  "when": "2026-12-20T17:00:00",
  "alt": "Christmas Activities at Home for Kids, Calm Christmas Printables. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Christmas Printables for Kids",
  "title": "Social Stories for Christmas Day, Family, Gifts and Sensory Set",
  "description": "Social stories for Christmas Day: I am ready for my family visit, choosing a present for someone and my body notices textures. Read the three stories together before the big day. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4618478623?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin33",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_33_4618478623.png?v=1",
  "ts": 1797789600,
  "when": "2026-12-20T20:00:00",
  "alt": "Social Stories for Christmas Day, Family, Gifts and Sensory Set. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Pink Christmas Decor",
  "title": "Christmas Bingo Family Game Night, Pink Bingo Cards Printable",
  "description": "Christmas bingo for family game night: 30 pink picture bingo cards with calling cards for the whole family. Print, cut and play tonight, instant download. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4624253374?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin34",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_34_4624253374.png?v=1",
  "ts": 1797798600,
  "when": "2026-12-20T22:30:00",
  "alt": "Christmas Bingo Family Game Night, Pink Bingo Cards Printable. Printable from GraphicsCamp on Etsy, instant download."
 },
 {
  "board": "Calm Down Corner Ideas",
  "title": "Christmas Feelings Check In, Gnome Feelings Cards for Kids",
  "description": "A Christmas feelings check in with gnome cards: impatient, tired, proud, too much noise and more. Kids point to how they feel, then pick a calm idea. Print and stick them on the fridge. Printable PDF in A4 + US Letter, instant download from GraphicsCamp on Etsy.",
  "link": "https://www.etsy.com/listing/4616042576?utm_source=pinterest&utm_medium=social&utm_campaign=cw51_pin35",
  "image_url": "https://raw.githubusercontent.com/danielastankova/graphicscamp-pins/main/cw51/cw51_35_4616042576.png?v=1",
  "ts": 1797807600,
  "when": "2026-12-21T01:00:00",
  "alt": "Christmas Feelings Check In, Gnome Feelings Cards for Kids. Printable from GraphicsCamp on Etsy, instant download."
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
  const KEY = "gc_posted_cw51";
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
  console.log("All CW51 pins posted.");
})();
