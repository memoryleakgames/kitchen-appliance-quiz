/* Which Kitchen Appliance Are You? – content: results, questions and pixel sprites. */
(function () {
  "use strict";
  const Q = (window.Quiz = window.Quiz || {});

  // The 12 results. `id` is also the folder name of the result's own page (e.g. toaster/).
  // `friend` / `clash` are other ids. `face` picks the sprite's expression.
  Q.RESULTS = [
    { id: "air-fryer", name: "Air fryer", accent: "#FFC845",
      line: "Reliable, a little smug, invited to everything.",
      traits: ["Gets crispy under pressure", "Brings itself up in every conversation", "Took over the whole counter"],
      blurb: "You arrived late to the party and somehow ended up hosting it. You do in twelve minutes what others do in forty, and you'd like everyone to know. People recommend you to their parents. The group chat calls you \"the convenient one,\" and you've decided that's a compliment.",
      friend: "microwave", clash: "slow-cooker" },
    { id: "toaster", name: "Toaster", accent: "#FF6B57",
      line: "One job, does it brilliantly, occasionally on fire.",
      traits: ["Strong views on \"just one more minute\"", "Pops up when least expected", "Has never once been fully cleaned"],
      blurb: "You're simple in the best way. You know exactly what you're for and you don't pretend otherwise. You're up first and you remember everyone's order. Every few years you set off the smoke alarm, and honestly, everyone needed the excitement.",
      friend: "kettle", clash: "air-fryer" },
    { id: "slow-cooker", name: "Slow cooker", accent: "#80FF84",
      line: "Starts at 8 a.m., worth it by 6 p.m.",
      traits: ["Refuses to be rushed", "Makes the whole apartment smell like a hug", "Owns one recipe and it's perfect"],
      blurb: "You're playing the long game, and you're winning it. You put the work in early, then wait, calmly, while everyone else panics about dinner. You'd rather do one thing all day than ten things badly. When life falls apart, people call you, because you've already got soup on.",
      friend: "rice-cooker", clash: "microwave" },
    { id: "blender", name: "Blender", accent: "#7A5CFF",
      line: "Loud, chaotic, makes smoothies out of bad decisions.",
      traits: ["Goes from 0 to 100 instantly", "Wakes the whole building", "Can turn anything into a plan"],
      blurb: "You don't do anything halfway: you do it at full speed, with the lid slightly off. Your ideas come out in bursts and some of them are genuinely brilliant. You've started three side hustles this year. Things get messy around you, but never boring, and somebody always ends up with a smoothie.",
      friend: "espresso-machine", clash: "dishwasher" },
    { id: "microwave", name: "Microwave", accent: "#80FF84",
      line: "Fast, impatient, beeps until acknowledged.",
      traits: ["Reheats old drama in 90 seconds", "Says \"quick question\" and means it", "Will not stop beeping"],
      blurb: "You get things done and you want them done now. You've eaten dinner standing up more often than sitting down, and you're fine with that. You reply to messages in four seconds and worry when others take four hours. Under all the beeping, you're the most dependable thing in the kitchen.",
      friend: "air-fryer", clash: "slow-cooker" },
    { id: "stand-mixer", name: "Stand mixer", accent: "#3DA5F4",
      line: "Gorgeous, expensive, used twice a year.",
      traits: ["Came off a wedding registry", "Comes in a color called \"Pistachio\"", "Peak performance: once a year, at Christmas"],
      blurb: "You're a statement piece. People see you and assume you have your life together, and on a good day you do. You don't come out for every little thing, but when you do, there are three-tier cakes. You'd love to be used more. Mostly you sit there looking incredible, which is also a skill.",
      friend: "bread-maker", clash: "blender" },
    { id: "dishwasher", name: "Dishwasher", accent: "#3DA5F4",
      line: "Quietly does everyone's chores, then gets loaded wrong.",
      traits: ["Silently judging how you loaded that", "Unofficial admin of every group chat", "Does its best work overnight"],
      blurb: "You keep everything running, and almost nobody notices until you stop. You clean up after everyone without being asked and you have firm views on where the bowls go. You deserve a vacation, a thank-you card and a rinse aid refill. Please say no to something this week.",
      friend: "fridge", clash: "blender" },
    { id: "fridge", name: "Fridge", accent: "#80FF84",
      line: "Holds everything for everyone. Hums when lonely.",
      traits: ["Keeps everyone's leftovers, and secrets", "Covered in other people's photos", "Opens up at 2 a.m."],
      blurb: "You're the heart of the home. Everyone comes to you, usually hungry, often at night. You remember birthdays, keep a magnet from every trip, and still have a jar of something from 2019, just in case. You look cool, but everyone knows there's a light on inside.",
      friend: "dishwasher", clash: "microwave" },
    { id: "kettle", name: "Kettle", accent: "#FF6B57",
      line: "Always warm, first one up, fixes most things.",
      traits: ["Answer to every crisis: \"I'll put the kettle on\"", "Gets heated fast, cools down just as fast", "Makes a little noise when it's ready"],
      blurb: "You're comfort in appliance form. Bad day? You're there. Good news? You're there. You heat up quickly and say what you think, but you cool off just as quickly and nobody holds it against you. You make any visitor feel at home in about three minutes.",
      friend: "toaster", clash: "espresso-machine" },
    { id: "bread-maker", name: "Bread maker", accent: "#FFC845",
      line: "Peaked in 2003, lives in a cupboard, still has dreams.",
      traits: ["Was the main character, once", "Takes four hours to warm up to people", "One comeback away from greatness"],
      blurb: "Twenty years ago you were the hottest thing in the house, and you remember every second. These days you're mostly in the cupboard, behind the fondue set. But when someone gets you out, the whole place smells amazing and everyone asks why they ever stopped. Your comeback era starts now.",
      friend: "stand-mixer", clash: "air-fryer" },
    { id: "espresso-machine", name: "Espresso machine", accent: "#FFC845",
      line: "High maintenance, very precise, keeps everyone else running.",
      traits: ["Has opinions about beans", "Needs a moment, and a descale", "Makes everyone 40% more productive"],
      blurb: "You have standards and you're not sorry. You take a while to warm up, you need some upkeep, and you hiss when people do things wrong. But when you're dialed in, you're the reason anything gets done before noon. Everyone pretends they could live without you. Nobody can.",
      friend: "blender", clash: "kettle" },
    { id: "rice-cooker", name: "Rice cooker", accent: "#7A5CFF",
      line: "Never fails, never brags, plays a little song when done.",
      traits: ["Has never burned anything, ever", "Knows exactly how much water", "Celebrates small wins with a jingle"],
      blurb: "You're the quiet legend. You don't need praise, a big counter or a fancy color: you just get it right, every time, then play yourself a little tune. People who've known you for years still find new things you can do. You're the friend everyone secretly wishes they were.",
      friend: "slow-cooker", clash: "stand-mixer" }
  ];
  Q.byId = {};
  Q.RESULTS.forEach(function (r) { Q.byId[r.id] = r; });

  // 10 questions x 4 answers. `p` gives points: 2 to the main appliance, 1 to a runner-up.
  Q.QUESTIONS = [
    { q: "The group chat has gone quiet for six hours. You…", a: [
      { t: "Send a meme to test the waters.", p: { "blender": 2, "air-fryer": 1 } },
      { t: "Assume everyone's fine and make a cup of tea.", p: { "kettle": 2, "slow-cooker": 1 } },
      { t: "Scroll back to check it wasn't something you said.", p: { "dishwasher": 2, "fridge": 1 } },
      { t: "Enjoy it. Silence is a gift.", p: { "rice-cooker": 2, "bread-maker": 1 } } ] },
    { q: "Pick a Sunday.", a: [
      { t: "Something in the oven by nine, nowhere to be till Monday.", p: { "slow-cooker": 2, "bread-maker": 1 } },
      { t: "Brunch, a market, a gallery, then \"just one drink.\"", p: { "air-fryer": 2, "blender": 1 } },
      { t: "Batch cooking, laundry and a spreadsheet for the week.", p: { "dishwasher": 2, "espresso-machine": 1 } },
      { t: "Couch. Blanket. A whole season. No notes.", p: { "fridge": 2, "microwave": 1 } } ] },
    { q: "Your landlord texts \"quick question.\" Your first move?", a: [
      { t: "Reply right away. Get it over with.", p: { "toaster": 2, "microwave": 1 } },
      { t: "Draft four replies. Send none.", p: { "stand-mixer": 2, "espresso-machine": 1 } },
      { t: "Put the kettle on first. Then read it.", p: { "kettle": 2, "rice-cooker": 1 } },
      { t: "Screenshot it to the group chat immediately.", p: { "blender": 2, "fridge": 1 } } ] },
    { q: "Pick a font.", a: [
      { t: "A chunky serif that means business.", p: { "espresso-machine": 2, "toaster": 1 } },
      { t: "Comic Sans, and you'll fight anyone about it.", p: { "bread-maker": 2, "toaster": 1 } },
      { t: "Whatever the default is. It's fine.", p: { "rice-cooker": 2, "microwave": 1 } },
      { t: "Swirly handwriting, for every birthday card.", p: { "stand-mixer": 2, "kettle": 1 } } ] },
    { q: "Your dream job, honestly?", a: [
      { t: "Something with a clear start and a clear finish.", p: { "toaster": 2, "rice-cooker": 1 } },
      { t: "Quietly running the whole place from the back.", p: { "dishwasher": 2, "espresso-machine": 1 } },
      { t: "Something creative where nobody checks my timesheet.", p: { "blender": 2, "stand-mixer": 1 } },
      { t: "Anything, as long as I'm out by five.", p: { "microwave": 2, "air-fryer": 1 } } ] },
    { q: "Friends are coming over in an hour. You…", a: [
      { t: "Already have a stew on. You knew they'd come.", p: { "slow-cooker": 2, "bread-maker": 1 } },
      { t: "Dump the whole freezer into something and call it tapas.", p: { "air-fryer": 2, "microwave": 1 } },
      { t: "Stock up like it's a wedding.", p: { "fridge": 2, "dishwasher": 1 } },
      { t: "Bake something fancy and pretend it was easy.", p: { "stand-mixer": 2, "bread-maker": 1 } } ] },
    { q: "Pick a sound from growing up.", a: [
      { t: "The dial-up modem screeching.", p: { "bread-maker": 2, "slow-cooker": 1 } },
      { t: "A ringtone you typed in yourself, note by note.", p: { "rice-cooker": 2, "toaster": 1 } },
      { t: "The TV's high-pitched whine as it turned on.", p: { "microwave": 2, "fridge": 1 } },
      { t: "A kettle whistling before anyone else was up.", p: { "kettle": 2, "slow-cooker": 1 } } ] },
    { q: "How do you take your coffee?", a: [
      { t: "Flat white, oat, extra hot. I have notes.", p: { "espresso-machine": 2, "stand-mixer": 1 } },
      { t: "Instant. Forgotten. Reheated. Forgotten again.", p: { "microwave": 2, "toaster": 1 } },
      { t: "I'm a tea person, actually.", p: { "kettle": 2, "stand-mixer": 1 } },
      { t: "Blended with ice, protein and some kind of mushroom.", p: { "blender": 2, "air-fryer": 1 } } ] },
    { q: "A friend's going through a breakup. You…", a: [
      { t: "Show up with soup and stay till they fall asleep.", p: { "slow-cooker": 2, "fridge": 1 } },
      { t: "Make them a playlist and a five-step plan.", p: { "espresso-machine": 2, "dishwasher": 1 } },
      { t: "Take them out. Tonight. No arguments.", p: { "air-fryer": 2, "blender": 1 } },
      { t: "Sit with them. You don't need to say much.", p: { "rice-cooker": 2, "kettle": 1 } } ] },
    { q: "Last one. How do you want to be remembered?", a: [
      { t: "Reliable. Showed up every single time.", p: { "toaster": 2, "air-fryer": 1 } },
      { t: "Iconic. People still talk about me.", p: { "bread-maker": 2, "stand-mixer": 1 } },
      { t: "Warm. Everyone felt at home with me.", p: { "fridge": 2, "slow-cooker": 1 } },
      { t: "Efficient. Got it all done and went to bed early.", p: { "dishwasher": 2, "espresso-machine": 1 } } ] }
  ];

  // Related quizzes strip: fake 2011 quiz titles that are really our other games.
  Q.RELATED = [
    { t: "Which subscription is slowly eating you?", href: "https://memoryleakgames.com/subscription-snake/", c: "#80FF84" },
    { t: "Can you survive one 9-to-5 shift in 1998?", href: "https://memoryleakgames.com/click-o-mania-98/", c: "#3DA5F4" },
    { t: "Throw a disco ball at your best friend*", note: "*not technically a quiz", href: "https://memoryleakgames.com/block-lobbers/", c: "#FFC845" }
  ];

  /* ---------- Pixel sprites ----------
     Each sprite is drawn on a 32x32 grid from a few shapes, so it stays crisp and cheap to tweak:
       ["b", x, y, w, h, colour]   box with a 1-pixel black outline
       ["r", x, y, w, h, colour]   plain filled rectangle
       ["x", x, y, w, h]           clear (cut a hole)
       ["f", cx, y, kind]          face: eyes on row y around column cx, mouth below
     Colours are letters from PAL. Faces: happy, smug, sleepy, wild, calm, cool. */
  const PAL = Q.PAL = {
    K: "#000000", W: "#FFFFFF", P: "#FAF7F0", E: "#EFE7D3", G: "#C9CED4", S: "#A7B0BA", D: "#5C6670", A: "#2C343D",
    Y: "#FFC845", U: "#3DA5F4", C: "#FF6B57", V: "#7A5CFF", L: "#80FF84", M: "#22AA3A", N: "#C8873A", T: "#8B5A2B",
    B: "#D9CAA9", H: "#EFE3C2", Z: "#204436", F: "#17E821", I: "#BFE6FF", R: "#FF9EC4", O: "#FFE9A8", Q: "#B8E6A0", X: "#E3F5D8"
  };
  Q.SPRITES = {
    "toaster": [
      ["b", 8, 4, 7, 10, "N"], ["r", 9, 5, 5, 2, "T"], ["b", 17, 4, 7, 10, "N"], ["r", 18, 5, 5, 2, "T"],
      ["b", 3, 11, 26, 17, "S"], ["r", 4, 12, 24, 2, "G"], ["r", 4, 26, 24, 1, "D"],
      ["b", 28, 15, 3, 5, "K"], ["r", 5, 28, 3, 2, "K"], ["r", 24, 28, 3, 2, "K"], ["f", 16, 17, "happy"]
    ],
    "air-fryer": [
      ["b", 6, 3, 20, 26, "A"], ["b", 9, 5, 14, 6, "Z"], ["r", 10, 6, 2, 1, "F"], ["r", 13, 6, 2, 1, "F"],
      ["b", 8, 14, 16, 12, "D"], ["b", 12, 21, 8, 3, "K"], ["r", 8, 29, 3, 2, "K"], ["r", 21, 29, 3, 2, "K"],
      ["f", 16, 15, "smug", "W"]
    ],
    "slow-cooker": [
      ["r", 9, 1, 1, 2, "G"], ["r", 10, 3, 1, 2, "G"], ["r", 21, 1, 1, 2, "G"], ["r", 22, 3, 1, 2, "G"],
      ["b", 14, 5, 4, 3, "K"], ["b", 6, 7, 20, 5, "I"], ["r", 7, 8, 18, 1, "W"],
      ["b", 1, 15, 4, 3, "A"], ["b", 27, 15, 4, 3, "A"], ["b", 4, 11, 24, 16, "C"], ["r", 5, 12, 22, 1, "R"],
      ["b", 14, 23, 4, 3, "K"], ["r", 6, 27, 3, 2, "K"], ["r", 23, 27, 3, 2, "K"], ["f", 16, 16, "sleepy"]
    ],
    "blender": [
      ["b", 8, 1, 16, 3, "A"], ["b", 9, 3, 14, 15, "I"], ["r", 10, 9, 12, 8, "R"], ["r", 10, 4, 2, 12, "W"],
      ["r", 13, 7, 1, 1, "R"], ["r", 17, 5, 1, 1, "R"], ["r", 20, 6, 1, 1, "R"],
      ["b", 6, 17, 20, 12, "V"], ["r", 9, 25, 3, 2, "W"], ["r", 14, 25, 3, 2, "W"], ["r", 19, 25, 3, 2, "Y"],
      ["r", 7, 29, 3, 2, "K"], ["r", 22, 29, 3, 2, "K"], ["f", 16, 19, "wild", "K"]
    ],
    "microwave": [
      ["b", 1, 7, 30, 20, "E"], ["r", 2, 8, 28, 1, "W"], ["b", 3, 10, 19, 14, "Z"],
      ["r", 4, 11, 2, 1, "F"], ["b", 24, 10, 5, 3, "A"], ["r", 25, 11, 3, 1, "F"],
      ["r", 24, 15, 2, 1, "D"], ["r", 27, 15, 2, 1, "D"], ["r", 24, 17, 2, 1, "D"], ["r", 27, 17, 2, 1, "D"],
      ["b", 24, 20, 5, 3, "C"], ["r", 3, 27, 3, 2, "K"], ["r", 26, 27, 3, 2, "K"], ["f", 12, 14, "happy", "F"]
    ],
    "stand-mixer": [
      ["b", 5, 5, 22, 9, "Q"], ["r", 6, 6, 20, 1, "X"], ["b", 20, 13, 7, 15, "Q"], ["r", 2, 8, 4, 3, "A"],
      ["r", 13, 14, 2, 4, "D"], ["b", 7, 17, 14, 10, "G"], ["r", 8, 18, 12, 1, "W"],
      ["b", 4, 27, 25, 3, "Q"], ["f", 14, 7, "smug", "K"]
    ],
    "dishwasher": [
      ["r", 4, 1, 2, 2, "I"], ["r", 8, 0, 1, 1, "I"], ["r", 26, 2, 2, 2, "I"],
      ["b", 5, 3, 22, 26, "G"], ["r", 6, 4, 20, 5, "A"], ["r", 8, 6, 2, 1, "F"], ["r", 12, 6, 2, 1, "F"],
      ["r", 21, 6, 3, 1, "Y"], ["r", 6, 9, 20, 1, "K"], ["b", 9, 11, 14, 2, "S"], ["r", 6, 13, 20, 1, "W"],
      ["r", 6, 29, 3, 2, "K"], ["r", 23, 29, 3, 2, "K"], ["f", 16, 17, "calm"]
    ],
    "fridge": [
      ["b", 7, 1, 18, 29, "W"], ["r", 8, 2, 16, 1, "P"], ["r", 8, 10, 16, 1, "K"],
      ["r", 20, 4, 2, 4, "S"], ["r", 20, 12, 2, 6, "S"],
      ["b", 9, 3, 4, 3, "C"], ["b", 14, 5, 3, 3, "Y"], ["b", 10, 13, 3, 3, "L"], ["b", 15, 14, 3, 4, "U"],
      ["r", 8, 30, 3, 1, "K"], ["r", 21, 30, 3, 1, "K"], ["f", 16, 21, "happy"]
    ],
    "kettle": [
      ["r", 6, 0, 1, 2, "G"], ["r", 7, 2, 1, 2, "G"], ["r", 4, 3, 1, 2, "G"],
      ["b", 2, 12, 8, 4, "U"], ["r", 2, 12, 2, 2, "U"], ["b", 1, 9, 4, 4, "U"],
      ["b", 22, 10, 9, 15, "A"], ["b", 24, 12, 5, 11, "K"], ["x", 25, 13, 3, 9],
      ["b", 12, 4, 9, 4, "A"], ["b", 7, 7, 19, 20, "U"], ["r", 8, 8, 17, 1, "I"], ["r", 8, 9, 2, 14, "I"],
      ["b", 5, 26, 23, 4, "A"], ["r", 22, 27, 2, 1, "F"], ["f", 16, 14, "calm"]
    ],
    "bread-maker": [
      ["r", 0, 0, 7, 1, "G"], ["r", 0, 0, 1, 7, "G"], ["r", 1, 1, 1, 1, "G"], ["r", 2, 2, 1, 1, "G"], ["r", 3, 3, 1, 1, "G"],
      ["r", 4, 1, 1, 1, "G"], ["r", 1, 4, 1, 1, "G"], ["r", 5, 2, 1, 2, "G"], ["r", 2, 5, 2, 1, "G"],
      ["b", 4, 8, 24, 20, "B"], ["r", 5, 9, 22, 1, "H"], ["b", 8, 10, 16, 7, "Z"], ["r", 10, 13, 12, 4, "N"],
      ["r", 11, 12, 10, 1, "N"], ["r", 12, 13, 3, 1, "O"],
      ["b", 8, 23, 7, 3, "Z"], ["r", 9, 24, 2, 1, "F"], ["r", 12, 24, 2, 1, "F"],
      ["b", 18, 23, 3, 3, "C"], ["b", 22, 23, 3, 3, "D"], ["r", 6, 28, 3, 2, "K"], ["r", 23, 28, 3, 2, "K"],
      ["f", 16, 18, "sleepy"]
    ],
    "espresso-machine": [
      ["b", 3, 3, 26, 25, "S"], ["r", 4, 4, 24, 1, "G"], ["b", 5, 5, 6, 6, "W"], ["r", 7, 7, 2, 1, "C"], ["r", 8, 6, 1, 2, "K"],
      ["x", 7, 14, 18, 10], ["r", 6, 14, 1, 10, "K"], ["r", 25, 14, 1, 10, "K"],
      ["b", 11, 13, 10, 3, "A"], ["b", 20, 13, 9, 3, "K"], ["r", 15, 16, 1, 2, "T"],
      ["b", 12, 18, 7, 6, "W"], ["r", 19, 19, 2, 3, "K"], ["r", 13, 18, 5, 1, "T"],
      ["b", 6, 23, 20, 3, "A"], ["b", 1, 27, 30, 3, "A"], ["f", 19, 6, "cool"]
    ],
    "rice-cooker": [
      ["r", 25, 1, 1, 4, "K"], ["r", 26, 1, 2, 1, "K"], ["r", 23, 3, 3, 2, "K"],
      ["b", 11, 3, 10, 3, "A"], ["b", 4, 6, 24, 6, "W"], ["r", 5, 7, 22, 1, "P"], ["r", 15, 8, 2, 2, "D"],
      ["b", 5, 11, 22, 17, "W"], ["r", 6, 12, 20, 1, "P"], ["b", 10, 21, 12, 5, "V"], ["r", 12, 23, 3, 1, "L"],
      ["r", 17, 23, 3, 1, "W"], ["r", 6, 28, 3, 2, "K"], ["r", 23, 28, 3, 2, "K"], ["f", 16, 14, "calm"]
    ]
  };

  // Draw a face. Eyes sit on row y, 8 pixels apart around column cx.
  function face(px, cx, y, kind, col) {
    const k = col || "K";
    const L = cx - 5, R = cx + 3;
    if (kind === "happy") { px(L, y, 2, 2, k); px(R, y, 2, 2, k); smile(); }
    else if (kind === "smug") { px(L - 1, y + 1, 3, 1, k); px(R, y + 1, 3, 1, k); px(L - 1, y, 1, 1, k); px(R + 2, y, 1, 1, k);
      px(cx - 1, y + 4, 4, 1, k); px(cx + 3, y + 3, 1, 1, k); }
    else if (kind === "sleepy") { px(L - 1, y + 1, 3, 1, k); px(R, y + 1, 3, 1, k); px(cx - 1, y + 4, 2, 2, k); }
    else if (kind === "wild") { px(L - 1, y - 1, 3, 3, k); px(R, y, 2, 2, k); px(cx - 2, y + 4, 3, 2, k); }
    else if (kind === "calm") { px(L - 1, y + 1, 1, 1, k); px(L, y, 1, 1, k); px(L + 1, y + 1, 1, 1, k);
      px(R, y + 1, 1, 1, k); px(R + 1, y, 1, 1, k); px(R + 2, y + 1, 1, 1, k); smile(); }
    else if (kind === "cool") { px(L - 2, y, 12, 2, k); px(L - 1, y + 2, 4, 1, k); px(R, y + 2, 4, 1, k); smile(); }
    function smile() { px(cx - 2, y + 4, 4, 1, k); px(cx - 3, y + 3, 1, 1, k); px(cx + 2, y + 3, 1, 1, k); }
  }

  // A canvas holding one sprite, each sprite pixel `s` screen pixels big (whole numbers only).
  // Sprites are drawn on their own canvas because "x" cuts holes through to transparent.
  Q.spriteCanvas = function (id, s) {
    s = Math.max(1, Math.floor(s || 1));
    const c = document.createElement("canvas");
    c.width = c.height = 32 * s;
    const ctx = c.getContext("2d");
    const px = function (a, b, w, h, col) { ctx.fillStyle = PAL[col] || col; ctx.fillRect(a * s, b * s, w * s, h * s); };
    (Q.SPRITES[id] || []).forEach(function (op) {
      if (op[0] === "b") { px(op[1], op[2], op[3], op[4], "K"); px(op[1] + 1, op[2] + 1, op[3] - 2, op[4] - 2, op[5]); }
      else if (op[0] === "r") px(op[1], op[2], op[3], op[4], op[5]);
      else if (op[0] === "x") ctx.clearRect(op[1] * s, op[2] * s, op[3] * s, op[4] * s);
      else if (op[0] === "f") face(px, op[1], op[2], op[3], op[4]);
    });
    c.className = "sprite";
    c.setAttribute("role", "img");
    c.setAttribute("aria-label", (Q.byId[id] || {}).name || id);
    return c;
  };

  // Draw a result's sprite onto another canvas at (x, y), `s` screen pixels per sprite pixel.
  Q.drawSprite = function (ctx, id, x, y, s) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(Q.spriteCanvas(id, s), Math.round(x), Math.round(y));
  };
})();
