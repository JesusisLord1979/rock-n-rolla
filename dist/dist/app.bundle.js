"use strict";
(() => {
  // src/project/titles.js
  var words = (s) => s.split("|");
  var scene = (families2, motifs, places) => ({ families: families2.split(" "), motifs: words(motifs), places: words(places) });
  var scenes = [
    scene(
      "surf",
      "Riptide|Jetty|Backwash|Breaker|Sandbar|Whitewater|Undertow|Sea Mist|Shoreline|Swell|Rip Current|Foam Trail",
      "Salt Point|Pelican Cove|Needle Rock|Mermaid Pier|Moonstone Beach|Shark Alley|Beacon Bay|Seal Harbor|Coral Pass|Twin Fins"
    ),
    scene(
      "piano_rag jazz_combo jazz_modal jump_blues",
      "Hat Check|Side Street|Silhouette|Night Train|Brass Button|Raincoat|Blue Note|Taxi Fare|Half Step|Parasol",
      "West Forty-Third|Maple Square|Lantern Hall|Belleview|Canal Street|The Savoy Room|Chestnut Hill|Ashland Avenue"
    ),
    scene(
      "blues_acoustic blues_electric",
      "Freight Train|Dust Bowl|Payday|Coal Smoke|Levee|Loose Change|Lonesome Whistle|Tin Cup|Back Door|Empty Pocket",
      "Hollow Bend|Beale Street|East Memphis|River Road|Clarksdale|Union Depot|Blackwater|Lowell County"
    ),
    scene(
      "bluegrass folk country twang",
      "Wagon Wheel|Fence Post|Honeysuckle|Tin Roof|Pine Needle|Blackbird|County Line|Haywire|Horseshoe|Wedding Ring",
      "Laurel Fork|Copper Ridge|Stone Creek|Dry Gulch|Mercer County|Sweetwater|Possum Run|Cottonwood|Cedar Hollow|Denton"
    ),
    scene(
      "gospel gospel_modern",
      "Morning Star|Mercy|Promise|Benediction|Glory|Pilgrim|Dawn Chorus|River Crossing",
      "Jordan|Zion Hill|Providence|The Chapel Door|Shiloh|Canaan|The River Gate|Mercy Street"
    ),
    scene(
      "garage rockabilly rock punk",
      "Tailpipe|Loose Screw|Doorbell|Dead End|Firecracker|Chrome Wheel|Double Dare|Bad Habit|Kick Drum|Knockout",
      "Switchblade Alley|Union Street|The Doghouse|Red Rock|Ramble Hill|The South End|Motor City|Exit Nine|Lucky Lane"
    ),
    scene(
      "psych post_punk indie",
      "Glass House|Mirror Maze|Paper Crown|Dandelion|Hollow Tree|Porcelain Bird|Quiet Parade|Daydream|Wallpaper|Fire Escape",
      "Cinder Park|Willow Court|Juniper Hill|The Glass Arcade|Rosewater|Mercury Square|Orchard Lane|Room Seven"
    ),
    scene(
      "metal",
      "Iron Crown|Ash Cloud|Wraith|War Drum|Serpent|Thunderhead|Pyre|Stone Giant|Blood Moon|Broken Oath|Furnace|Obsidian Gate",
      "The Iron Keep|Wolf Mountain|The Black Quarry|Raven Hill|The Seventh Gate|Ghost Valley|The Furnace Door|Titan Ridge"
    ),
    scene(
      "soul rnb early_rnb_club paleo_doowop",
      "Second Chance|Slow Dance|Sweet Talk|First Kiss|Love Letter|Heartache|Velvet Glove|Tender Touch|Lover\u2019s Knot|Teardrop",
      "Clover Street|The Blue Room|Magnolia Place|The Terrace|Starlight Square|The Corner Booth|Honey Hill|My Front Door"
    ),
    scene(
      "funk disco",
      "Hip Pocket|Heel Tap|Strut|Night Shift|Gold Chain|Floor Show|Fancy Footwork|Hot Step|Backbeat|Two-Step",
      "The Peacock Room|The Uptown Club|Brass Alley|The Gold Coast|Sixth Street|Club Delia|The Floor|Market Square"
    ),
    scene(
      "boom_bap g_funk trap drill",
      "Night Shift|Corner Store|Loose Change|Front Step|Day Rate|Paper Trail|Pressure|Rain Check|Double Shift|Side Door",
      "The East Side|The Heights|Fifth and Pine|The West End|South Park|Station Road|The Yard|The Crossroads|The Last Stop"
    ),
    scene(
      "electro breaks house techno",
      "Phase Shift|Motion|Undercurrent|Signal|Afterimage|Gravity|Frequency|Circuit|Refraction|Daybreak|Orbit|Cascade",
      "The Outer Ring|Sector Nine|North Pier|The Exchange|The Loop|The Warehouse|The Meridian|The Lower Deck"
    ),
    scene(
      "world",
      "Courtyard|Garden Dance|Sunflower|Riverboat|Accordion|Sunrise|Sea Breeze|Carnival|Moonflower|Rhythm",
      "The Plaza|The Old Mill|The Port|The Islands|The Market|The Back Steps|The Courtyard|The Garden Gate"
    ),
    scene(
      "synth_pop pop",
      "Photograph|Lullaby|First Love|Lucky Penny|Paper Heart|Firefly|Window Seat|Summer Rain|Secret|Goodbye",
      "The Balcony|Marble Arch|The Seaside|The Old Bridge|Primrose Hill|The Fairground|The Fountain|Sunset Park"
    )
  ];
  var early = scene(
    "early",
    "Wedding Bell|Garden Gate|Songbird|Railway|Butterfly|Ribbon|Parasol|Carriage|Sparrow|Sweetheart",
    "Lantern Hill|Clover Creek|Maple Square|Belmont|Cedar Hollow|Rosewood|Briar Lane|Old Elm Park"
  );
  var era = (start, colors2, artifacts, patterns2) => ({ start, colors: words(colors2), artifacts: words(artifacts), patterns: words(patterns2) });
  var eras = [
    era(
      1877,
      "Golden|Merry|Dear Old|Little|Jolly|Silver|Sweet|Rosy|Bonny",
      "Parlor Waltz|Carriage Ride|Promenade|Garden Polka|Lantern Song|Sunday Stroll|Bandstand March|Penny Post",
      "The {a} {m}|{o} for Nell|The {p} Waltz|The {p} Two-Step|A Letter from {p}|The {a} {o}|A Stroll Through {p}|A Sunday at {p}|The {m} Polka|The {a} {m} March"
    ),
    era(
      1910,
      "Merry|Blue|Wayward|Dapper|Lucky|Crooked|Silver|Dandy|Jolly|Little",
      "Hatpin|Trolley Bell|Dance Card|Ragtime Doll|Tin Parade|Pocket Watch|Straw Hat|Steam Whistle|Piano Roll|Newsboy",
      "{p} Rag|The {m} Stomp|The {a} {o}|{a} {m} Blues|The {p} Strut|Down by {p}|{a} {m} Rag|Whistle Me Back to {p}|The {m} Two-Step|{a} {o} Shuffle"
    ),
    era(
      1930,
      "Blue|Silken|Sleepy|Midnight|Rambling|Wistful|Lonesome|Sweet|Saturday|Swinging",
      "Radio Hour|Telegram|Postcard|Dance Band|Victory Garden|Penny Arcade|Streetcar|Satin Slipper|Little Ballroom|Night Express",
      "Moonlight over {p}|{m} for Two|{a} {m}|{p} Serenade|The {o} Swing|Save Me a Dance at {p}|{m} in the Rain|{o} for Two|{a} {o}|When We Met at {p}"
    ),
    era(
      1950,
      "Cherry Red|Double|Wild|Little|Blue|Golden|Rocking|Lonesome|Lucky|Crazy",
      "Drive-In|Soda Fountain|Jukebox|Diner|Pay Phone|Hot Rod|Record Hop|Bowling Alley|Rocket Ship|Motor Lodge",
      "{m} Hop|Meet Me at the {o}|{a} {m}|{p} Shuffle|One Dime for the {o}|{a} {o}|{m} Boogie|Saturday at {p}|{a} {m} Blues|Last Bus to {p}"
    ),
    era(
      1960,
      "Wild|Blue|Twilight|Cherry|Midnight|Golden|Flying|Secret|Lucky|Savage|Tangerine|Royal",
      "Transistor|Go-Go Boots|Moonshot|Drive-In|Motor Scooter|Station Wagon|Beach Buggy|Picture Sleeve|Discoth\xE8que|Rocket Ride",
      "{m} a Go-Go|{p} Stomp|{a} {m}|The {m}|{p} Twist|Out past {p}|{a} {o}|{m} Shake|{p} after Dark|{a} {m} Ride|Runaway {m}|{p} Special"
    ),
    era(
      1970,
      "Slow|Super|Electric|Free|Stone Cold|Sunday|Big|Heavy|Dusty|Velvet|Golden|Silver",
      "Eight-Track|Mirror Ball|High-Rise|Van|Turntable|Roller Rink|Midnight Special|Platform Shoes|Pinball|City Bus",
      "{a} {m}|{m} (Take Me Home)|On the Way to {p}|{a} {o}|Do the {m}|{p} Jam|{a} {m} Revue|{p} on My Mind|The {m} Part II|The Long Way from {p}"
    ),
    era(
      1980,
      "Electric|Midnight|Chrome|Automatic|Diamond|Hot|Crystal|Wild|Double|Laser|Silver|After-Hours",
      "Video Club|Arcade|Cassette|Answering Machine|Pager|Satellite|Synthesizer|Night Flight|Taxi Radio|Videotape",
      "{a} {m}|{m} Tonight|{p} Express|The Last {o}|{p} at Midnight|{a} {o}|{m} on the Line|Escape from {p}|{m} (After Hours)|One Night in {p}"
    ),
    era(
      1990,
      "Broken|Plastic|Cheap|Faded|Liquid|Sunday|Blind|Secondhand|Concrete|Static|Crushed|Velvet",
      "Mixtape|Video Store|Dial Tone|Payphone|Camcorder|Photocopy|Basement Show|Cable Box|Record Shop|Lost Tape",
      "{a} {m}|{o} Blues|{m} Again|Somewhere Near {p}|{m} (Side B)|{a} {o}|Back to {p}|No Sleep in {p}|{m} Weather|{p}, 3 AM"
    ),
    era(
      2e3,
      "Slow Motion|Last|Cheap|Satellite|Faded|Digital|Summer|Paper|Broken|Lucky|Restless|Distant",
      "Flip Phone|Burned CD|Screen Name|Missed Call|Disposable Camera|Chat Room|Photo Booth|Voicemail|Demo Disc|Ringtone",
      "{a} {m}|{m} Season|Postcards from {p}|Your {o}|I Left My {m} in {p}|{a} {o}|Lost Outside {p}|{m} on Repeat|All the Way to {p}|{m} and Other Stories"
    ),
    era(
      2010,
      "Soft|Faded|Late|Low|Glass|Hollow|Afterglow|Midnight|Daylight|Quiet|Slow|Distant",
      "Voice Note|Read Receipt|Last Text|Night Mode|Missed Call|Screenshot|Airplane Mode|Playlist|Group Chat|Lost Signal",
      "{m} Theory|{a} {m}|{p} at 2 AM|Your {o}|Stuck in {p}|{a} {o}|{m} in Reverse|Meet Me Outside {p}|{p} Interlude|{m} on Mute"
    ),
    era(
      2020,
      "Quiet|Soft|Distant|Blurry|Offline|Half-Speed|Frosted|Late|Slow|Silver|Small|Low",
      "Voice Memo|Night Mode|Screen Time|Draft Folder|Muted Chat|Deleted Text|Video Call|Camera Roll|Shared Location|Private Story",
      "{m} Energy|{a} {m}|{p} at 4 AM|Your {o}|Still in {p}|{a} {o}|{m} in Slow Motion|{p} Looks Different|{m} on Read|{m} (Reprise)"
    )
  ];
  var special = [
    ["piano_rag", 1896, 1935, "{p} Rag|{a} {m} Rag|The {m} Cakewalk|{a} {m} Two-Step|{p} Ragtime|{p} Frolic|The {o} Rag"],
    ["jazz_combo jazz_modal", 1930, 1975, "{m} for Two|{p} Nocturne|{m} in Blue|{a} {m}|{p} Sessions|{m} by Moonlight|{p} at Four"],
    ["rockabilly", 1950, 1969, "{p} Bop|{m} Boogie|{a} {m} Baby|Hey, {p}|{a} {m} Rock|The {m} Hop"],
    ["funk disco", 1965, 1987, "{p} Hustle|Get the {m}|{a} {m} Strut|{m} Fever|{m} All Night|Do the {m}|Down at {p}"],
    ["boom_bap g_funk trap drill", 1980, 2035, "{p} Freestyle|From {p} with Love|{m} Business|{m} Money|{p} Tapes|{m} Talk|Straight out of {p}|{m} (No Hook)"],
    ["psych", 1964, 1975, "The {a} {m}|{m} in Bloom|Dreams of {p}|{m} Kaleidoscope|Floating over {p}|{a} {m} Garden"],
    ["surf", 1958, 1970, "The {a} {m}|{p} Run|Shoot the Curl at {p}|{p} Rumble|The {m} Patrol|{a} {m} Stomp|Last Wave at {p}|{p} Break|{m} Express|{a} {m}"],
    ["metal", 1968, 2035, "Beneath {p}|{m} of the Fallen|The Siege of {p}|Forged in {p}|{m} Unbound|Ashes of {p}|{m} Ascending|{m} of the Void|Beyond {p}|{m} Eternal"],
    ["folk bluegrass country twang blues_acoustic blues_electric", 1920, 2035, "A Mile from {p}|My {a} {m}|Long Road to {p}|Six Miles from {p}|When I Left {p}|One More Train to {p}|{m} Blues|If I Get Back to {p}|Two Days in {p}|{a} {m} Waltz"],
    ["gospel gospel_modern", 1880, 2035, "Lead Me to {p}|{m} on Sunday|The Road to {p}|{m} of Grace|I Heard the Bells at {p}|Gather at {p}|{m} at Dawn"],
    ["house techno electro breaks", 1980, 2035, "{m} Sequence|{p} Dub|{a} {m}|{p} Transmission|{m} in Motion|{m} Shift|{p} Afterhours|{m} / {o}"],
    ["soul rnb", 1950, 2035, "Let Me Keep Your {m}|{m} for Sale|{p} on a Sunday|Just One {m}|I Waited at {p}|{m} in the Morning|That {a} {m}"],
    ["garage punk", 1960, 2035, "Get Out of {p}|No More {m}|{m} Riot|{a} {m}|No Rules at {p}|{p} Rejects|{m} for Breakfast"]
  ];
  function titlePeriod(year) {
    return eras.findLast((e) => Number(year) >= e.start) ?? eras[0];
  }
  var byFamily = new Map(scenes.flatMap((row) => row.families.map((f) => [f, row])));
  function createTitlePicker(random = Math.random) {
    const recent = [];
    let lastPattern = "";
    const pick = (items) => items[Math.floor(random() * items.length)];
    return (family, year, current = "") => {
      const period = titlePeriod(year);
      const validBefore1950 = ["gospel", "gospel_modern", "piano_rag", "jazz_combo", "jazz_modal", "country", "folk", "bluegrass", "twang", "world"];
      const vintage = year < 1950 && !validBefore1950.includes(family);
      const theme = vintage ? family?.startsWith("blues") ? "blues_acoustic" : "jazz_combo" : family;
      const palette = year < 1910 ? early : byFamily.get(theme) ?? byFamily.get("pop");
      const forms4 = special.find(([names3, start, end]) => year >= start && year <= end && names3.split(" ").includes(family));
      const variants = forms4 && words(forms4[3]);
      for (let attempt = 0; attempt < 128; attempt++) {
        const custom = forms4 && random() < (family === "metal" ? 0.92 : 0.55);
        const pattern = pick(custom ? variants : period.patterns);
        const parts = { a: pick(period.colors), o: pick(period.artifacts), m: pick(palette.motifs), p: pick(palette.places) };
        const title = pattern.replace(/\{(.)\}/g, (_, k) => parts[k]).replace(/ The /g, " the ");
        if (title === current || recent.includes(title) || pattern === lastPattern || /\b(\w+)\s+\1\b/i.test(title) || title.length > 37) continue;
        recent.push(title);
        if (recent.length > 48) recent.shift();
        lastPattern = pattern;
        return title;
      }
      for (const adj of period.colors) for (const noun of palette.motifs) {
        const title = adj + " " + noun;
        if (title !== current && !recent.includes(title)) {
          recent.push(title);
          if (recent.length > 48) recent.shift();
          return title;
        }
      }
    };
  }

  // package.json
  var package_default = {
    name: "rock-n-rolla-song-workshop",
    version: "0.26.0-rc.2",
    description: "Rock N Rolla Song Workshop \u2014 Cluster 1A",
    main: "dist/rnr_engine.esm.js",
    directories: {
      test: "tests"
    },
    scripts: {
      "build:css": "tailwindcss -i src/styles.css -o dist/styles.css --minify",
      "build:worker": "esbuild src/spessa_worker.js --bundle --format=iife --outfile=dist/spessa_worker.bundle.js",
      "build:app": "esbuild src/app.js --bundle --format=iife --outfile=dist/app.bundle.js",
      "build:engine": "esbuild src/engine.js --bundle --format=esm --outfile=dist/rnr_engine.esm.js",
      prebuild: "tsc --noEmit && node scripts/audit_banks.mjs",
      build: "npm run build:css && npm run build:worker && npm run build:app && npm run build:engine && node scripts/build_offline.mjs",
      "build:pages": "npm run build && node scripts/build_pages.mjs",
      "test:catalog": "node --test tests/unit/*.test.js tests/unit/*.test.mjs tests/acoustics/features.test.mjs",
      "test:26": "node tests/cluster1a_browser.mjs ../docs && node tests/guitar26_browser.mjs ../docs && node tests/panel26_browser.mjs ../docs",
      "test:pages": "node tests/workshop20_browser.mjs ../docs && node tests/offline_install.mjs ../docs",
      "test:studio": "node tests/editor21_browser.mjs ../docs && node tests/specialists_browser.mjs ../docs && node tests/amp_browser.mjs ../docs",
      "test:worker": "node tests/worker_cancel.mjs",
      "audit:genres": "node scripts/audit_genres.mjs",
      "test:23": "node --test tests/unit/pulse23.test.js && node tests/ui_shell22.mjs ../docs && CHECK_RANK=1 node tests/pulse23_browser.mjs ../docs",
      "test:22": "node --test tests/unit/routing22.test.js tests/unit/recorded_banks.test.js tests/unit/specialists.test.js tests/unit/*lstm* && node tests/ui_shell22.mjs ../docs && node tests/routing22_browser.mjs ../docs",
      "test:unit": "node tests/run_acceptance_node.mjs",
      "test:browser": "node tests/run_acceptance_browser.mjs",
      "test:25": "node tests/unit/coast.test.js && node tests/coast_browser.mjs ../docs",
      "audit:audio": "node tests/run_distinctiveness_matrix.mjs --bars 100 --expect src/genres/canonical.json"
    },
    keywords: [],
    author: "",
    license: "ISC",
    dependencies: {
      spessasynth_core: "4.4.16"
    },
    devDependencies: {
      esbuild: "0.28.2",
      "playwright-core": "1.48.2",
      tailwindcss: "3.4.17",
      typescript: "5.9.3"
    },
    type: "module"
  };

  // src/constants.js
  var APP_VERSION = package_default.version;
  var RENDERER_VERSION = APP_VERSION + "-spessasynth-core";
  var performanceLevel = Object.freeze({ raw: 42, working: 78, tight: 96 });
  var pitchFlexible = (program) => program === 22 || program >= 24 && program <= 44 || program >= 56 && program <= 87;
  var DEFAULT_SAMPLE_RATE = 48e3;
  var DEFAULT_RELEASE_SEC = 3.2;

  // src/eras.js
  var rootsRooms = {
    chess_mono_54: "Chess \xB7 warm mono, chest resonance and tape grit.",
    jump_club_52: "Jump club \xB7 bright piano and sax presence, short live room.",
    atlantic_king_52: "Atlantic / King \xB7 tight bass, forward guitar and mono punch.",
    doowop_hall_53: "Church hall \xB7 long, warm reflections and gentle dynamics."
  };
  var models = {
    chess_mono_54: [55, 9600, 0.74, 3650, 0.21, 84e-5, 92e-5, [[180, 2.8, 0.96], [1170, 1.8, 1], [3900, -1, 0.8]]],
    jump_club_52: [60, 11600, 0.91, 5300, 0.24, 61e-5, 7e-4, [[245, -1, 0.8], [2500, 2, 0.9], [4330, 1.5, 1.3]]],
    atlantic_king_52: [85, 11900, 0.61, 4700, 0.19, 53e-5, 6e-4, [[120, 3, 0.8], [520, -1, 0.9], [1970, 1.9, 1]]],
    doowop_hall_53: [55, 12900, 2.28, 4100, 0.29, 36e-5, 36e-5, [[270, 1.4, 0.75], [4300, -1, 0.6]]],
    basement: [62, 9200, 0.39, 3700, 0.205, 85e-5, 3e-4, [[290, -2, 1], [1550, 2.5, 1.15], [3200, 1, 0.9]]],
    horn: [200, 2750, 0.23, 2400, 0.35, 0.01, 0.052, [[1180, 5.4, 2.8]]],
    disc: [90, 5500, 0.78, 3500, 0.32, 3e-3, 0.015, [[215, 4, 0.78], [3600, -3, 0.7, "shelf"]]],
    mono: [40, 13e3, 1.95, 4500, 0.31, 8e-4, 15e-4, [[105, 2.8, 0.74], [300, 2.6, 0.87], [11e3, -3, 0.7, "shelf"]]],
    early: [40, 16e3, 1.55, 5900, 0.34, 6e-4, 9e-4, [[300, -1.5, 0.8], [3900, 2.4, 1]]],
    tape: [35, 17e3, 1.65, 4800, 0.23, 4e-4, 55e-5, [[90, 3, 0.85], [580, 1.9, 1], [14300, -3, 0.7, "shelf"]]],
    glass: [38, 2e4, 2.85, 9800, 0.36, 0, 8e-5, [[245, -2.3, 0.8], [8600, 3.6, 0.7, "shelf"]]],
    war: [25, 2e4, 0.76, 4900, 0.14, 0, 0, [[70, 4, 0.9], [320, -3, 0.78], [3550, 3, 1], [10500, 2, 0.7, "shelf"]]],
    modern: [20, 21e3, 1.5, 10500, 0.32, 0, 0, [[48, 6, 0.95], [345, -3, 4], [2850, -2, 3.5], [10800, 3.5, 0.7, "shelf"]]]
  };
  function eraTarget(id) {
    return id === "modern" ? -6.55 : id === "war" ? -8.2 : -14;
  }
  var limit = (x, a, b) => x < a ? a : x > b ? b : x;
  var pole = (sr, hz) => 1 - Math.exp(-2 * Math.PI * hz / sr);
  var decay = (sr, seconds) => Math.exp(-1 / (sr * seconds));
  var clip = (x) => limit(x, -1, 1);
  var saturate = (x) => x / Math.sqrt(1 + x * x);
  function filter(x, sr, hz, db = 0, q = 0.707, kind = "bell") {
    if (hz >= 0.49 * sr && kind === "lp") return;
    const w = 2 * Math.PI * Math.min(hz / sr, 0.43), c = Math.cos(w), a = Math.sin(w) / (2 * q), A = 10 ** (db / 40);
    let b0, b1, b2, a0, a1, a2;
    if (kind === "hp" || kind === "lp") {
      const s = kind === "hp" ? 1 : -1;
      b0 = b2 = (1 + s * c) / 2;
      b1 = -2 * s * b0;
      a0 = 1 + a;
      a1 = -2 * c;
      a2 = 1 - a;
    } else if (kind === "shelf") {
      const p = A + 1, m = A - 1, t = 2 * Math.sqrt(A) * a;
      b0 = A * (p + m * c + t);
      b1 = -2 * A * (m + p * c);
      b2 = A * (p + m * c - t);
      a0 = p - m * c + t;
      a1 = 2 * (m - p * c);
      a2 = p - m * c - t;
    } else {
      b0 = 1 + a * A;
      b1 = a1 = -2 * c;
      b2 = 1 - a * A;
      a0 = 1 + a / A;
      a2 = 1 - a / A;
    }
    b0 /= a0;
    b1 /= a0;
    b2 /= a0;
    a1 /= a0;
    a2 /= a0;
    let z = 0, v = 0;
    for (let i = 0; i < x.length; i++) {
      const y = x[i] * b0 + z;
      z = x[i] * b1 - a1 * y + v;
      v = x[i] * b2 - a2 * y;
      x[i] = y;
    }
  }
  function room(sr, seconds, low, high, size = 1) {
    const line = (ms) => new Float32Array(Math.round(sr * size * ms * 1e-3));
    const a = line(31.7), b = line(37.3), c = line(41.1), d = line(47.9);
    const g = (x) => Math.pow(1e-3, x.length / (sr * seconds));
    const ga = g(a), gb = g(b), gc = g(c), gd = g(d), hp = pole(sr, low), lp = pole(sr, high);
    let j = 0, k = 0, m = 0, n = 0, base = 0, top = 0;
    return function tick(x) {
      base += hp * (x - base);
      top += lp * (x - base - top);
      const u = a[j], v = b[k], w = c[m], z = d[n];
      a[j] = top + (u + v + w + z) * 0.5 * ga;
      b[k] = top + (u - v + w - z) * 0.5 * gb;
      c[m] = top + (u + v - w - z) * 0.5 * gc;
      d[n] = -top + (u - v - w + z) * 0.5 * gd;
      if (++j === a.length) j = 0;
      if (++k === b.length) k = 0;
      if (++m === c.length) m = 0;
      if (++n === d.length) n = 0;
      return (u + v - w + z) * 0.37;
    };
  }
  function compressor(sr, threshold, ratio, attack, release, up = 0) {
    const att = 1 - decay(sr, attack), rel = 1 - decay(sr, release), slope = 1 - 1 / ratio;
    let gain = 1, desired = 1, i = 0, peak = 0;
    return function follow(x) {
      if (x > peak) peak = x;
      if ((++i & 15) === 0) {
        const d = 20 * Math.log10(peak / threshold + 1e-9);
        const reduction = slope * (d <= -4 ? 0 : d >= 4 ? d : (d + 4) * (d + 4) / 16);
        const boost = up ? limit((-d - 4) * 0.62, 0, up) * limit((d + 60) / 20, 0, 1) : 0;
        desired = 10 ** ((boost - reduction) / 20);
        peak = 0;
      }
      gain += (desired - gain) * (desired < gain ? att : rel);
      return gain;
    };
  }
  function echo(sr) {
    const data = new Float32Array(Math.ceil(0.035 * sr));
    let head = 0;
    return function read(x, ms) {
      data[head] = x;
      const f = head + data.length - ms * 1e-3 * sr, j = Math.floor(f);
      const a = data[j % data.length], b = data[(j + 1) % data.length];
      if (++head === data.length) head = 0;
      return a + (b - a) * (f - j);
    };
  }
  function color(x, sr, id, p, level2, surface, seed) {
    const [hp, lp, , , , wow, noise, bells] = p;
    filter(x, sr, hp, 0, id === "horn" ? 0.541 : 0.707, "hp");
    if (id === "horn") filter(x, sr, hp, 0, 1.306, "hp");
    for (const b of bells) filter(x, sr, ...b);
    const drive = { chess_mono_54: 1.29, jump_club_52: 0.91, atlantic_king_52: 0.83, doowop_hall_53: 0.22, basement: 1.68, horn: 1.75, disc: 1.05, mono: 0.85, early: 0.57, tape: 0.97 }[id];
    const asym = { chess_mono_54: 0.36, jump_club_52: 0.24, atlantic_king_52: 0.3, doowop_hall_53: 0.07, basement: 0.27, disc: 0.44, mono: 0.35, early: 0.19, tape: 0.11 }[id] || 0;
    if (drive) {
      const gain = drive / level2;
      for (let i = 0; i < x.length; i++) {
        const y = x[i] * gain;
        x[i] = (id === "horn" ? clip(y) : saturate(y + asym * y * y / (1 + 0.45 * y * y))) / gain;
      }
      filter(x, sr, hp * 0.67, 0, 0.707, "hp");
    }
    filter(x, sr, lp, 0, id === "horn" ? 0.541 : 0.707, "lp");
    if (id === "horn") filter(x, sr, lp, 0, 1.306, "lp");
    if (wow || surface && noise) {
      const read = echo(sr), alpha = pole(sr, Math.min(lp, 4200)), rum = pole(sr, 55);
      let hiss = 0, click = 0, bottom = 0;
      for (let i = 0; i < x.length; i++) {
        const t = i / sr;
        if (wow) x[i] = read(x[i], 1e3 * wow * (0.12 + 0.093 * Math.sin(8.1 * t) + 6e-3 * Math.sin(39.3 * t)));
        if (surface && noise) {
          seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
          const a = seed / 2147483648 - 1;
          hiss += alpha * (a - hiss);
          bottom += rum * (a - bottom);
          if (id === "horn" || id === "disc") click = Math.abs(a) > (id === "horn" ? 0.9995 : 0.99994) ? a * 5 : click * 0.66;
          x[i] += level2 * noise * (hiss + click + (id === "horn" ? bottom * 3 : 0)) * Math.min(1, t * 25, (x.length - i) * 10 / sr);
        }
      }
    }
  }
  function multiband(L, R, sr, level2) {
    const a = pole(sr, 108), b = pole(sr, 2850);
    const low = compressor(sr, level2 * 0.24, 6, 4e-3, 0.078, 10);
    const mid = compressor(sr, level2 * 0.24, 8, 15e-4, 0.045, 13);
    const high = compressor(sr, level2 * 0.095, 5, 6e-4, 0.035, 11);
    let ll = 0, lr = 0, ml = 0, mr = 0;
    const boost = (x) => x + 0.28 * saturate(x * 3);
    const peak = (a2, b2) => Math.max(Math.abs(a2), Math.abs(b2));
    for (let i = 0; i < L.length; i++) {
      const l = L[i] / level2, r = R[i] / level2;
      ll += a * (l - ll);
      lr += a * (r - lr);
      ml += b * (l - ml);
      mr += b * (r - mr);
      const u = low(level2 * peak(ll, lr)), v = mid(level2 * peak(ml - ll, mr - lr)), w = high(level2 * peak(l - ml, r - mr));
      const bass2 = (ll + lr) * 0.5 * u;
      L[i] = level2 * clip(1.98 * (boost(bass2) + boost(v * (ml - ll)) + boost(w * (l - ml))));
      R[i] = level2 * clip(1.98 * (boost(bass2) + boost(v * (mr - lr)) + boost(w * (r - mr))));
    }
  }
  function eraMix(bundle, L, R, gains, width, id, surface) {
    const p = models[id];
    if (!p) return null;
    const sr = bundle.sampleRate, { lead: a, chords: b, bass: c, drums: d } = bundle.stems;
    const [ga, gb, gc, gd] = gains;
    const mono = Object.hasOwn(rootsRooms, id) || id === "basement" || id === "horn" || id === "disc" || id === "mono";
    const early3 = id === "early", tape = id === "tape", glass = id === "glass", war = id === "war", modern = id === "modern";
    let energy2 = 0;
    for (let i = 0; i < L.length; i += 16) {
      const v = a.left[i] ** 2 + b.left[i] ** 2 + c.left[i] ** 2 + d.left[i] ** 2;
      if (Number.isFinite(v)) energy2 += v;
    }
    const level2 = limit(Math.sqrt(16 * energy2 / Math.max(1, L.length)) * 2, 8e-3, 0.75);
    const sendL = room(sr, p[2], id === "mono" ? 250 : 150, p[3], id === "doowop_hall_53" ? 1.52 : id === "horn" ? 0.3 : mono ? 0.76 : 1);
    const sendR = room(sr, p[2], 170, p[3], 1.12);
    const drumRoom = room(sr, glass ? 2.5 : 0.31, 180, glass ? 8500 : 4100, glass ? 0.93 : 0.43);
    const chorusL = echo(sr), chorusR = echo(sr);
    const channel = compressor(sr, level2 * 0.51, 3.8, 3e-3, 0.072);
    const rhythm = compressor(sr, level2 * 0.39, 4, 4e-3, 0.064);
    const [threshold, ratio, atk, rel] = {
      chess_mono_54: [0.47, 2.4, 0.013, 0.13],
      jump_club_52: [0.39, 4, 5e-3, 0.086],
      atlantic_king_52: [0.44, 3.1, 0.01, 0.105],
      doowop_hall_53: [0.95, 1.38, 0.034, 0.22],
      basement: [0.62, 2.3, 0.012, 0.095],
      horn: [0.21, 6, 3e-3, 0.11],
      disc: [0.42, 2.6, 0.03, 0.15],
      mono: [0.37, 3, 0.021, 0.18],
      early: [0.8, 1.7, 0.012, 0.12],
      tape: [0.56, 2.5, 9e-3, 0.116],
      glass: [1, 1.25, 0.018, 0.11],
      war: [0.34, 5, 2e-3, 0.1],
      modern: [0.5, 4, 2e-3, 0.056]
    }[id];
    const bus = compressor(sr, level2 * threshold, ratio, atk, rel);
    const kickHz = pole(sr, 115), release = decay(sr, 0.095), duckRelease = decay(sr, 0.045);
    const cellar2 = id === "basement", thud = pole(sr, 590);
    let dull = 0, wall = 0;
    const bleed = new Float32Array(Math.round(0.0123 * sr));
    let kick = 0, pulse = 0, gate = 0, duck = 0, nanCount = 0, peak = 0;
    for (let i = 0; i < L.length; i++) {
      let lead = (a.left[i] + a.right[i]) * 0.5 * ga, chord2 = (b.left[i] + b.right[i]) * 0.5 * gb;
      let bass2 = (c.left[i] + c.right[i]) * 0.5 * gc, drum = (d.left[i] + d.right[i]) * 0.5 * gd;
      if (!Number.isFinite(lead + chord2 + bass2 + drum)) {
        nanCount++;
        L[i] = R[i] = 0;
        continue;
      }
      kick += kickHz * (drum - kick);
      const attack = Math.abs(drum - kick);
      if (early3 || glass) {
        drum *= rhythm(Math.abs(drum));
        if (early3) lead *= channel(Math.abs(lead));
        else bass2 *= channel(Math.abs(bass2));
      }
      if (modern || war) {
        pulse = Math.max(pulse * release, Math.abs(kick) / level2);
        duck = Math.max(duck * duckRelease, (Math.abs(lead) + attack) / level2);
        const pump = 1 / (1 + pulse * (modern ? 1.25 : 0.54));
        lead *= pump;
        chord2 *= pump;
        bass2 *= pump;
        if (modern) drum = level2 * clip(drum * 1.55 / level2);
      }
      let l, r;
      if (cellar2) {
        dull += thud * (bass2 - dull);
        const mix = lead + chord2 + (0.88 * dull + 0.12 * bass2) * 1.18 + drum;
        const j = i % bleed.length;
        wall += 0.4 * (bleed[j] - wall);
        bleed[j] = mix;
        l = r = mix + 0.135 * wall + p[4] * sendL(mix) + 0.18 * drumRoom(drum - kick);
      } else if (mono) {
        const mix = lead + chord2 + bass2 + drum;
        l = r = mix + p[4] * sendL(mix);
      } else if (early3) {
        l = 1.41 * chord2 + bass2 + drum + p[4] * sendL(lead);
        r = 1.41 * lead + bass2 + drum + p[4] * sendR(chord2);
      } else {
        const pan = tape ? 0.39 : glass ? 0.57 : modern ? 0.77 : 0.67;
        let side = pan * chord2 + (a.left[i] - a.right[i]) * 0.5 * ga + (b.left[i] - b.right[i]) * 0.5 * gb;
        if (tape) side -= lead * 0.26;
        if (glass || modern) side *= 1.2;
        const direct = lead + chord2 + bass2 + drum, fx = lead + 0.66 * chord2;
        const wet = p[4] / (1 + (modern ? duck * 11 : 0));
        l = direct + side + wet * sendL(fx);
        r = direct - side + wet * sendR(fx);
        if (tape || glass) {
          const roomHit = drumRoom(drum - kick);
          if (glass) {
            if (attack > level2 * 0.51) gate = Math.floor(sr * 0.216);
            const tail = gate > 0 ? 0.56 * roomHit : 0;
            if (gate > 0) gate--;
            l += tail + 0.38 * chorusL(fx, 15 + 2.4 * Math.sin(2.13 * i / sr));
            r += tail + 0.38 * chorusR(fx, 23 + 2.8 * Math.sin(2.71 * i / sr));
          } else {
            l += roomHit * 0.24;
            r += roomHit * 0.24;
          }
        }
      }
      const gain = bus(Math.max(Math.abs(l), Math.abs(r)));
      L[i] = l * gain;
      R[i] = r * gain;
      peak = Math.max(peak, Math.abs(l), Math.abs(r));
    }
    if (!peak) return nanCount;
    color(L, sr, id, p, level2, surface, 677);
    if (mono) R.set(L);
    else {
      color(R, sr, id, p, level2, surface, 778);
      if (modern) multiband(L, R, sr, level2);
      if (war) {
        for (let i = 0; i < L.length; i++) {
          L[i] = level2 * clip(L[i] * 2.34 / level2);
          R[i] = level2 * clip(R[i] * 2.34 / level2);
        }
      }
      if (width !== 1) for (let i = 0; i < L.length; i++) {
        const mid = (L[i] + R[i]) * 0.5, side = (L[i] - R[i]) * 0.5 * width;
        L[i] = mid + side;
        R[i] = mid - side;
      }
    }
    return nanCount;
  }

  // src/amp18.js
  function driveCab(data, sr, model, gain, hp, cut, body, depth, bite, garage, externalCab = false) {
    const pole2 = (f) => 1 - Math.exp(-Math.PI * f / sr);
    const a = pole2(garage ? 78 : hp), b = pole2(cut), c = pole2(body), d = pole2(1550);
    let bass2 = 0, box = 0, mid = 0, y = 0, z = 0, prev = 0, sag = 0, peak = 0;
    const harp = model === "harp_tweed";
    let dc = 0;
    const delay = new Float64Array(16);
    let head = 0;
    function sample(x) {
      bass2 += a * (x - bass2);
      mid += d * (x - mid);
      const u = (x - bass2 + bite * (x - mid)) * gain;
      sag += 62e-5 * (Math.abs(u) - sag);
      const q = u / (1 + 0.17 * sag);
      let v = q / Math.sqrt(1 + q * q);
      if (harp) {
        const biased = q + 0.23 * q * q / (1 + 0.5 * q * q);
        v = biased / Math.sqrt(1 + biased * biased);
        dc += a * 0.54 * (v - dc);
        v -= dc;
      }
      if (garage) {
        const skew = v * (1 + 0.21 * v) + 0.04 * q;
        v = 2.9 * skew / Math.sqrt(1 + 8.41 * skew * skew);
      }
      y += b * (v - y);
      z += b * (y - z);
      box += c * (z - box);
      delay[head] = (externalCab ? v : z + depth * box) * (1 / gain + 0.045);
      head = head + 1 & 15;
    }
    for (let i = 0; i < data.length; i++) {
      const x = data[i];
      sample((x + prev) * 0.5);
      sample(x);
      prev = x;
      const v = 0.5 * delay[head - 5 & 15] + 0.295 * (delay[head - 4 & 15] + delay[head - 6 & 15]) - 0.045 * (delay[head - 2 & 15] + delay[head - 8 & 15]);
      data[i] = v;
      peak = Math.max(peak, Math.abs(v));
    }
    return peak;
  }
  function room18(bundle, perf) {
    const { style, session18: kind } = perf.studio;
    const sr = bundle.sampleRate;
    const rock = style === "rockabilly", country = style === "bakersfield_country", steel = style === "honky_tonk";
    const garage = ["harp", "sax", "fuzz", "organ"].includes(kind);
    for (const role of ["lead", "chords"]) {
      const stem = bundle.stems[role];
      if (!stem?.peak) continue;
      const p = perf.resolvedPrograms[role]?.program;
      const guitar2 = p >= 24 && p <= 31, slap = (rock || country || steel) && role === "lead" && guitar2;
      if (!garage && !slap) continue;
      const harp = p === 22, sax = p >= 64 && p <= 67, organ = p === 18;
      const echoes = harp || sax || organ || garage && guitar2;
      if (!slap && !echoes) continue;
      const ms = slap ? rock ? 112 : country ? 87 : 99 : harp ? 45e3 / perf.tempo : organ ? 130 : 103;
      const length = Math.round(ms * sr * 1e-3), memory = new Float32Array(length);
      const feedback = slap ? 0 : harp ? 0.49 : organ ? 0.21 : 0.13;
      const wet = slap ? rock ? 0.32 : 0.2 : harp ? 0.47 : organ ? 0.16 : 0.125;
      const cut = 1 - Math.exp(-6.283 * 3300 / sr), low = 1 - Math.exp(-6.283 * 230 / sr);
      const breakPoint = perf.sectionTimeline.find((s) => s.key === "bridge");
      let peak = 0;
      for (const data of [stem.left, stem.right]) {
        memory.fill(0);
        const ring = new Float32Array(Math.round(sr * 0.033));
        let hi = 0, lo = 0, last = 0, box = 0, air = 0;
        for (let i = 0; i < data.length; i++) {
          let x = data[i];
          if (slap) {
            air += cut * (x - air);
            x += 0.31 * (x - air);
          }
          if (harp || sax) {
            const q = x * (sax ? 9 : 6);
            x = 0.54 * x + 0.086 * (q + 0.16 * q * q) / Math.sqrt(1 + q * q);
          }
          const old = memory[i % length];
          hi += cut * (old - hi);
          lo += low * (hi - lo);
          memory[i % length] = x + feedback * (hi - lo);
          let v = x + wet * (hi - lo);
          if (garage && guitar2 && breakPoint) {
            const t = i / sr, env = Math.max(0, Math.min(1, (t - breakPoint.startSec) * 3, (breakPoint.endSec + 0.5 - t) * 2));
            const j = i % ring.length;
            last += cut * (ring[j] - last);
            box += low * (last - box);
            ring[j] = 0.13 * Math.tanh(7.2 * (x + (0.39 + 0.77 * env) * (last - box)));
            v += env * 0.53 * (last - box);
          }
          data[i] = v;
          peak = Math.max(peak, Math.abs(v));
        }
      }
      stem.peak = peak;
    }
  }
  function seatPlayers(bundle, perf) {
    const { style, session18: kind } = perf.studio;
    const settings = {
      brisk: [1.26, 0.91, 1, 1],
      concert: [1.22, 0.92, 1, 1],
      wistful: [1.23, 0.89, 1, 1],
      harp: [1.78, 0.83, 1, 0.76],
      sax: [1.47, 0.87, 1, 0.75],
      organ: [1.88, 0.84, 1, 0.76],
      fuzz: [1.29, 1.85, 1, 0.77],
      rockabilly: [0.91, 2.04, 0.98, 0.87],
      bakersfield_country: [0.94, 1.26, 1, 0.86],
      honky_tonk: [1.31, 1.66, 0.96, 0.92],
      chicago_blues: [1.71, 1.06, 0.81, 0.9],
      zydeco: [3.47, 2.14, 0.89, 0.74]
    };
    const trim = { cuts0: [1.36, 1.1, 1, 0.83], cuts1: [1.65, 1.45, 1, 0.78], cuts2: [1.58, 1.74, 1.29, 0.64], cuts3: [1.9, 1.35, 1, 0.79], cuts4: [1.69, 1.46, 1, 0.8], cuts5: [1.3, 1.68, 1, 0.78], cuts6: [1.62, 1.4, 1, 0.77], cuts7: [1.91, 1.55, 1, 0.79], cuts8: [1.34, 1.08, 1, 0.78], cuts9: [1.79, 1.05, 1.11, 0.68], trash: [1.42, 1.5, 1, 0.84], bounce: [1.4, 1.34, 1, 0.83], minorDrop: [1.39, 1.36, 1, 0.84], twoChord: [1.45, 1.45, 1, 0.8], stomp: [1.58, 1.48, 1, 0.76], sneer: [1.47, 1.4, 1, 0.78], haze: [1.51, 1.43, 1, 0.75], keysFirst: [1.45, 1.34, 1, 0.77], trade: [1.51, 1.29, 1, 0.77], axeFirst: [1.67, 1.08, 1, 0.77] }[perf.studio.duo] || settings[kind || style];
    if (!trim) return;
    for (const [i, role] of ["lead", "chords", "bass", "drums"].entries()) {
      const s = bundle.stems[role];
      if (!s?.peak || trim[i] === 1) continue;
      const gain = Math.min(trim[i], 0.92 / s.peak);
      for (const data of [s.left, s.right]) for (let j = 0; j < data.length; j++) data[j] *= gain;
      s.peak *= gain;
    }
  }

  // src/project/lane_dsp.js
  function biquad(rate, kind, hz, q = Math.SQRT1_2, db = 0) {
    const w = 2 * Math.PI * hz / rate, c = Math.cos(w), s = Math.sin(w), a = s / (2 * q);
    const g = 10 ** (db / 40);
    let a0 = 1 + a, a1 = -2 * c, a2 = 1 - a, b0, b1, b2;
    if (kind === "bell") {
      b0 = 1 + a * g;
      b1 = -2 * c;
      b2 = 1 - a * g;
      a0 = 1 + a / g;
      a2 = 1 - a / g;
    } else if (kind === "shelf") {
      const k = 2 * Math.sqrt(g) * a;
      b0 = g * (g + 1 + (g - 1) * c + k);
      b1 = -2 * g * (g - 1 + (g + 1) * c);
      b2 = g * (g + 1 + (g - 1) * c - k);
      a0 = g + 1 - (g - 1) * c + k;
      a1 = 2 * (g - 1 - (g + 1) * c);
      a2 = g + 1 - (g - 1) * c - k;
    } else {
      const hp = kind === "hp";
      b0 = b2 = (hp ? 1 + c : 1 - c) * 0.5;
      b1 = hp ? -2 * b0 : 2 * b0;
    }
    b0 /= a0;
    b1 /= a0;
    b2 /= a0;
    a1 /= a0;
    a2 /= a0;
    let z1 = 0, z2 = 0;
    return (x) => {
      const y = x * b0 + z1;
      z1 = x * b1 - y * a1 + z2;
      z2 = x * b2 - y * a2;
      return y;
    };
  }
  function guitarEQ(stem, rate, kind) {
    let peak = 0;
    for (const samples of /* @__PURE__ */ new Set([stem.left, stem.right])) {
      const filter2 = kind === "presence" ? biquad(rate, "shelf", 2450, Math.SQRT1_2, 2.7) : biquad(rate, "lp", 5e3);
      for (let i = 0; i < samples.length; i++) {
        const y = filter2(samples[i]);
        samples[i] = y;
        peak = Math.max(peak, Math.abs(y));
      }
    }
    stem.peak = peak;
  }
  function bulletDrive(stem, rate, externalCab) {
    const mono = stem.left, other = stem.right;
    const cut = biquad(rate, "hp", 195), cup = biquad(rate, "bell", 1350, 1.13, 5);
    for (let i = 0; i < mono.length; i++) mono[i] = cup(cut((mono[i] + other[i]) * 0.5));
    driveCab(mono, rate, "harp_tweed", 13, 80, 4850, 125, 0.2, 0.09, false, externalCab);
    const roll = biquad(rate, "lp", 4e3);
    let peak = 0;
    for (let i = 0; i < mono.length; i++) {
      const v = roll(mono[i]);
      mono[i] = other[i] = v;
      peak = Math.max(peak, Math.abs(v));
    }
    stem.peak = peak;
  }
  function harpSlapback(stem, rate) {
    const echo2 = new Float32Array(Math.round(rate * 0.079)), lp = biquad(rate, "lp", 2500);
    let peak = 0;
    for (let j = 0, i = 0; i < stem.left.length; i++) {
      const center = (stem.left[i] + stem.right[i]) * 0.5;
      const sample = center + 0.15 * echo2[j];
      echo2[j] = lp(center);
      if (++j === echo2.length) j = 0;
      stem.left[i] = stem.right[i] = sample;
      peak = Math.max(peak, Math.abs(sample));
    }
    stem.peak = peak;
  }

  // src/garage.js
  function splitFuzz(stem, sr, depth = 0.84, cab = "auto", circuit2 = "reverse") {
    const { left: L, right: R } = stem;
    const mix = Number.isFinite(depth) ? Math.max(0, Math.min(1, depth)) : 0.84;
    const pole2 = (f) => 1 - Math.exp(-2 * Math.PI * f / (4 * sr));
    const high = pole2(246), dc = pole2(56), sag = pole2(5), release = pole2(23);
    const cutoff = { small: 4070, open: 4200, closed: 3520 }[cab] || 3800;
    function lowpass(q) {
      const k = Math.tan(Math.PI * cutoff / (sr * 4)), a2 = 1 / (1 + k / q + k * k);
      const b2 = k * k * a2, c2 = 2 * (k * k - 1) * a2, d = (1 - k / q + k * k) * a2;
      let z = 0, w2 = 0;
      return (x) => {
        const y2 = x * b2 + z;
        z = 2 * x * b2 - c2 * y2 + w2;
        w2 = x * b2 - d * y2;
        return y2;
      };
    }
    const lp1 = lowpass(0.541196), lp2 = lowpass(1.306563);
    const w = 2 * Math.PI * 1370 / (sr * 4), alpha = Math.sin(w) / 1.9;
    const a = 1 / (1 + alpha), b = 2 * Math.cos(w) * a, c = (1 - alpha) * a;
    const vintage = circuit2 !== "original", starved = circuit2 === "starve";
    const coupling = pole2(115), bright = pole2(starved ? 1120 : 780), inputLP = pole2(2900);
    let dc1 = 0, dc2 = 0, pick = 0, gateEnv = 0;
    const attack = pole2(430), fall = pole2(starved ? 95 : 36);
    let last = 0, lo = 0, env = 0, load = 0, offset = 0, y = 0, x1 = 0, x2 = 0, r1 = 0, r2 = 0, peak = 0;
    for (let i = 0; i < L.length; i++) {
      const input = (L[i] + R[i]) * 0.5;
      for (let j = 1; j <= 4; j++) {
        const x = last + (input - last) * (0.25 * j);
        lo += high * (x - lo);
        const v = x - lo, abs = Math.abs(v);
        env = Math.max(abs, env * (1 - release));
        load += sag * (env - load);
        let fuzz;
        if (vintage) {
          pick += inputLP * (v - pick);
          const threshold = starved ? 9e-3 : 17e-4;
          const open = Math.min(1, Math.max(0, (env - threshold) / (starved ? 4e-3 : 3e-3)));
          gateEnv += (open - gateEnv) * (open > gateEnv ? attack : fall);
          const first = Math.max(-0.81, Math.min(1.05, -pick * 132 / (1 + 3 * load)));
          dc1 += coupling * (first - dc1);
          const ac = first - dc1;
          const bias = (starved ? 0.38 : 0.14) + Math.min(0.16, load * 1.6);
          const second = Math.max(-0.93, Math.min(0.72, -12 * (ac - bias)));
          dc2 += bright * (second - dc2);
          const output = (1 - mix) * first + mix * (second - dc2) * 1.17;
          fuzz = output * gateEnv * (0.88 + 0.32 * mix * (1 - mix));
        } else {
          const gate = Math.max(0, Math.min(1, (env - 75e-5) / 34e-4));
          const first = Math.max(-0.84, Math.min(1.04, 85 * v / (1 + 6 * load)));
          const bias = 0.11 * (1 - gate);
          const second = Math.max(-0.54, Math.min(0.94, 3.75 * (first + 0.48 * Math.abs(first)) - bias));
          fuzz = (first + mix * (second - first)) * gate * gate * (3 - 2 * gate);
        }
        offset += dc * (fuzz - offset);
        const u = fuzz - offset;
        const r = alpha * a * (u - x2) + b * r1 - c * r2;
        x2 = x1;
        x1 = u;
        r2 = r1;
        r1 = r;
        y = lp2(lp1(u + (vintage ? 0.32 : 0.67) * r));
      }
      last = input;
      L[i] = R[i] = y * (vintage ? 0.064 : 0.045);
      peak = Math.max(peak, Math.abs(L[i]));
    }
    stem.peak = peak;
  }
  function garageTank(stem, sr, sendLevel = 0.34) {
    if (!stem?.peak) return;
    const { left: L, right: R } = stem;
    const delay = (ms) => new Float32Array(Math.round(sr * ms / 1e3));
    const d = delay(32.3), e = delay(47.7), a = delay(2.7), b = delay(5.1);
    const lp = 1 - Math.exp(-2 * Math.PI * 3200 / sr), hp = 1 - Math.exp(-2 * Math.PI * 210 / sr);
    let hi = 0, lo = 0, peak = 0;
    for (let i = 0; i < L.length; i++) {
      const x = 0.5 * (L[i] + R[i]), j = i % d.length, k = i % e.length;
      const ret = 0.59 * d[j] + 0.41 * e[k];
      hi += lp * (ret - hi);
      lo += hp * (hi - lo);
      const wet = hi - lo, send = x + 0.6 * wet;
      const u = a[i % a.length] - 0.63 * send;
      a[i % a.length] = send + 0.63 * u;
      const v = b[i % b.length] - 0.52 * u;
      b[i % b.length] = u + 0.52 * v;
      d[j] = v;
      e[k] = 0.73 * u + 0.27 * v;
      const out = x + sendLevel * wet / (1 + 2 * Math.abs(wet));
      L[i] = R[i] = out;
      peak = Math.max(peak, Math.abs(out));
    }
    stem.peak = peak;
  }

  // src/tone19.js
  function treat19(stem, process) {
    if (!stem?.peak) return;
    const { left: L, right: R } = stem;
    let before = 0, after = 0, peak = 0;
    for (let i = 0; i < L.length; i++) before += L[i] * L[i] + R[i] * R[i];
    process(stem);
    for (let i = 0; i < L.length; i++) {
      after += L[i] * L[i] + R[i] * R[i];
      peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
    }
    const k = peak > 0 ? Math.min(2.5, 0.89 / peak, Math.sqrt(before / after)) : 1;
    for (let i = 0; i < L.length; i++) {
      L[i] *= k;
      R[i] *= k;
    }
    stem.peak = peak * k;
  }
  function sagPitch19(x, sr) {
    const n = Math.round(sr * 0.42), span = n * 52e-4;
    const ring = new Float32Array(Math.ceil(span) + 5);
    function read(i, phase) {
      const pos = i + ring.length - 1 - span * phase;
      const j = Math.floor(pos), frac = pos - j;
      return ring[j % ring.length] * (1 - frac) + ring[(j + 1) % ring.length] * frac;
    }
    for (let i = 0; i < x.length; i++) {
      ring[i % ring.length] = x[i];
      const phase = i % n / n, w = 1 - Math.abs(phase * 2 - 1);
      x[i] = w * read(i, phase) + (1 - w) * read(i, (phase + 0.5) % 1);
    }
  }
  function tone19(bundle, perf, id) {
    if (!Number.isInteger(id) || id < 0 || id > 9 || perf.studio?.style !== "garage_punk_60s") return bundle;
    const sr = bundle.sampleRate, stems = bundle.stems, patch2 = perf.resolvedPrograms;
    const p = patch2.chords?.program, lead = patch2.lead?.program;
    const combo = [0, 2, 8].includes(id) && p >= 26 && p <= 29 && perf.studio.splitFuzz;
    const organ = [1, 3, 7].includes(id) && p === 18;
    const reed2 = id === 4 && p >= 64 && p <= 67 || id === 5 && p === 22;
    const banjo = id === 9 && p === 105;
    if (combo || organ || reed2 || banjo) treat19(stems.chords, (s) => {
      const settings = organ ? [12, 94, 6400, 290, 0.09, 0.18] : reed2 ? [id === 5 ? 24 : 17, 153, 4900, 650, 0.13, 0.24] : banjo ? [28, 190, 5400, 500, 0.06, 0.33] : [id === 0 ? 42 : 22, 164, 4750, 380, 0.1, 0.32];
      for (const x of [s.left, s.right]) {
        if (id === 8) sagPitch19(x, sr);
        driveCab(x, sr, "combo", ...settings, id === 0);
      }
    });
    if ([2, 8].includes(id) && [33, 34].includes(patch2.bass?.program)) treat19(stems.bass, (s) => {
      for (const x of [s.left, s.right]) {
        const wet = x.slice();
        driveCab(wet, sr, "fuzz", 39, 75, 2400, 170, 0.16, 0.25, true);
        for (let i = 0; i < x.length; i++) x[i] = 0.63 * x[i] + 0.6 * (wet[i + 2] || 0);
      }
    });
    if (id === 3 && lead >= 24 && lead <= 31) treat19(stems.lead, (s) => {
      const intro = perf.sectionTimeline?.find((t) => t.key === "intro");
      if (intro) {
        const end = Math.min(s.left.length, Math.round(intro.endSec * sr));
        const rate = (perf.tempo || 135) * 2 / 60;
        const smooth = 1 - Math.exp(-1 / (2e-3 * sr));
        let gain = 1;
        for (let i = Math.round(intro.startSec * sr); i < end; i++) {
          const target = i * rate / sr % 1 < 0.54 || end - i < sr * 0.012 ? 1 : 0.088;
          gain += smooth * (target - gain);
          s.left[i] *= gain;
          s.right[i] *= gain;
        }
      }
      garageTank(s, sr, 0.99);
    });
    return bundle;
  }

  // src/guitar.js
  var styles = {
    surf_rock: "surf",
    garage_punk_60s: "garage",
    classic_arena_rock: "arena",
    rockabilly: "twang",
    bakersfield_country: "twang",
    appalachian_folk: "travis",
    bluegrass: "travis",
    chicago_blues: "blues",
    delta_blues: "blues",
    thrash_metal: "metal",
    punk_77: "punk",
    p_funk: "staccato",
    motown_sound: "staccato"
  };
  var limit2 = (x, a, b) => Math.min(b, Math.max(a, x));
  var tuning = [40, 45, 50, 55, 59, 64];
  function position(note2, prev, home, connected) {
    let best;
    for (let j = 0; j < 6; j++) {
      const fret = note2 - tuning[j], string2 = 6 - j;
      if (fret < 0 || fret > 24) continue;
      const distance = Math.abs(fret - (prev?.fret ?? home));
      const jump2 = Math.abs(string2 - (prev?.string ?? 2));
      const cost = distance + 0.35 * Math.abs(fret - home) + 1.7 * jump2 + (fret > 15 ? 1 : 0) - (connected && jump2 === 0 && distance <= 2 ? 3.5 : 0);
      if (!best || best.cost > cost) best = { cost, fret, string: string2 };
    }
    return best;
  }
  function guitarPlan(song, resolved, rows, notes, controls2, tps) {
    const spec = song.spec, style = spec.primaryStyleId;
    const player2 = song.players?.lead || {}, signature = player2.signature ?? 0.5;
    const auto = spec.technique === "auto";
    const surfVoice = spec.soundMode === "auto" && (spec.genreId || style) === "surf_rock";
    const technique = surfVoice && (auto || !spec.technique) ? spec.surfVoice === "acoustic" ? "travis" : "surf" : auto ? styles[style] || "normal" : spec.technique;
    const slide = auto && /steel_crying|biscuit_slide/.test(resolved.lead.instrumentId);
    const finger = technique === "travis", surf = technique === "surf", metal = technique === "metal";
    const spring = !surfVoice && (surf || style === "surf_rock");
    const lead = resolved.lead.program, driven = lead >= 26 && (lead >= 29 || ["stack", "combo", "fuzz"].includes(spec.amp));
    const electric = lead >= 26, hard = ["garage", "punk", "metal", "staccato"].includes(technique);
    const home = Math.round(3 + signature * 6), vibrato = 4.35 + signature * 1.8;
    const actions = [], partners = [];
    const club = !!song.sections[0]?.tempo19;
    const twang = technique === "twang" || style === "honky_tonk" && auto;
    const roots3 = twang || style === "garage_punk_60s" || style === "chicago_blues" || technique === "blues" || technique === "arena";
    const companion = spec.session18 !== "classic" && roots3;
    let seed = (song.seed ^ Math.floor(signature * 1e8)) >>> 0;
    const roll = () => (seed = 1664525 * seed + 1013904223 >>> 0) / 4294967296;
    const bend = (tick, amount, order = 25) => controls2.push({
      tick: Math.round(tick),
      order,
      type: "pitchBend",
      channel: 0,
      value: limit2(Math.round(8192 + amount * 4095.5), 0, 16383)
    });
    let prev = null, stroke = 0;
    rows.sort((a, b) => a.start - b.start);
    for (let i = 0; i < rows.length; i++) {
      const { start, duration, ev, velocity, section, end, chord: chord2 } = rows[i], pitch = ev.midi;
      const room2 = Math.min(end, rows[i + 1]?.start ?? end) - start;
      if (room2 < 3) continue;
      const span = Math.min(room2, duration);
      const connected = prev && prev.stop >= start - 0.085 * tps;
      const pos = position(pitch, connected ? prev : null, home, connected);
      if (!pos) {
        notes.push({ pitch, startTick: start, endTick: start + span - 1, velocity });
        prev = null;
        continue;
      }
      const { string: string2, fret } = pos;
      const h = roll(), long = span > tps * 0.28;
      const forceLast = ev.sustained && i === rows.length - 1;
      const lyrical = surfVoice && spec.blueprintVersion >= 24 && spec.tempoBand === "slow";
      const burst = technique === "tremolo" || metal && section === "solo" || surf && !lyrical && ev.pick !== false && !forceLast && (surfVoice || !ev.sustained || section === "solo" || h < 0.33);
      const count = burst ? limit2(Math.round(span / 240), 1, metal ? 10 : surf ? surfVoice ? 32 : 6 : 12) : 1;
      const ring = auto && song.study === "fuzz" && spec.garagePart !== "original";
      const short = !forceLast && !ring && (technique === "staccato" || surf && !lyrical && !ev.sustained && count === 1 || hard && section !== "solo" && !ev.sustained);
      const amount = twang ? long ? 0.965 : h < 0.3 ? 0.81 : 0.915 : short ? 0.46 : count > 1 ? surf ? 0.72 : 0.85 : technique === "legato" ? 0.995 : limit2(0.95 * (ev.gateFactor ?? 1), 0.6, 0.98);
      const delta = pitch - (prev?.pitch ?? pitch);
      const linked = !ev.bend19 && !twang && connected && !prev.multi && !prev.bent && prev.string === string2 && Math.abs(delta) <= 2 && delta !== 0 && !burst && !short && !slide && (technique === "legato" || !surf && h < (ev.legato ? 0.63 : 0.23));
      const shift = prev && start - prev.stop < tps * 0.24 ? Math.abs(prev.fret - fret) : 0;
      let stop, bent = false;
      for (let k = 0; k < count; k++) {
        const t = start + Math.round(span * k / count);
        stop = Math.min(start + room2 - 1, t + Math.max(1, Math.floor(span / count * amount)));
        const durationSec = (stop - t) / tps;
        const up = technique !== "punk" && (stroke++ & 1) === 1;
        const vel = limit2(Math.round(velocity * (up ? 0.92 : 1.05) * (k ? 0.91 : 1) * (finger ? 0.91 : 1)), 1, 127);
        let action = finger ? "finger" : count > 1 ? "tremolo" : short ? "staccato" : "pick";
        let rise = 0;
        if (linked) {
          notes.at(-1).endTick = t;
          notes.push({ pitch, startTick: t, endTick: stop, velocity: Math.max(1, Math.round(vel * 0.69)) });
          action = delta > 0 ? "hammer" : "pull";
          bend(t, 0);
        } else {
          notes.push({ pitch, startTick: t, endTick: stop, velocity: vel });
          const chance = twang ? 0.11 : technique === "blues" ? 0.33 : technique === "arena" ? 0.24 : technique === "legato" ? 0.08 : section === "solo" ? 0.19 : 0.055;
          if ((!connected || durationSec > 0.44) && count === 1 && durationSec > 0.16 && !short && !finger && !surf) {
            if (slide && ev.slide !== false && roll() < (twang ? 0.27 : 0.52)) {
              rise = Math.min(fret, twang ? 1 : 2);
              action = "slide";
            } else if (fret > 1 && string2 <= 4 && roll() < chance) {
              rise = twang ? 0.4 : string2 <= 2 && electric && fret > 2 && roll() < 0.38 ? 2 : string2 >= 4 ? 0.35 : !electric ? 0.6 : 1;
              action = "bend";
            }
          }
          if (auto && club) {
            rise = ev.bend19 || 0;
            action = rise ? "bend" : "pick";
          }
          bend(t, -rise);
          if (rise) {
            const len = Math.min((stop - t) * 0.42, tps * (slide ? 0.097 : 0.145));
            for (let r = 1; r <= 10; r++) bend(t + len * r / 10, -rise * (1 - r / 10) ** 2, 26);
          }
          bent = !!rise;
        }
        if (durationSec > (twang ? 0.78 : 0.47) && !linked && !finger && !short) {
          for (let dt = twang ? 0.45 : 0.245; dt < durationSec - 0.01; dt += 0.012) {
            const depth = (twang ? 0.028 : surf ? 0.047 : technique === "blues" ? 0.24 : 0.13) * Math.min(1, (dt - 0.175) * 8);
            bend(t + dt * tps, depth * Math.sin(6.283 * (club ? 7.4 : vibrato) * (dt - 0.175)), 26);
          }
        }
        bend(stop, 0, 21);
        if (auto && ev.drone19 && stop > t + 24) {
          const n = [40, 45, 50].filter((x) => x < pitch && x % 12 === song.tonic).at(-1);
          if (n) partners.push({ pitch: n, startTick: t + 12, endTick: stop, velocity: Math.round(vel * 0.68), kind: "open" });
        } else if (auto && ev.fifth && pitch <= 76 && stop > t + 16) {
          partners.push({ pitch: pitch + 7, startTick: t + Math.round(tps * 7e-3), endTick: stop, velocity: Math.round(vel * 0.87), kind: "power" });
        } else if (companion && !song.sections[0]?.calls && chord2 && count === 1 && durationSec > 0.11 && !linked) {
          const unison = rise >= 1 && !twang && string2 > 1 && fret >= 4;
          const open = tuning.filter((x, j) => 6 - j !== string2 && x < pitch - 3 && x >= pitch - 16 && chord2.includes(x % 12));
          const choice = (i + song.seed) % 7;
          const pedal = choice === 0 && open.length && twang;
          const candidates = [-3, -4, -5, -8, -9, 3, 4].map((n) => pitch + n).filter((n) => chord2.includes(n % 12) && tuning.some((x, j) => Math.abs(6 - j - string2) === 1 && n >= x && Math.abs(n - x - fret) <= 4));
          if (unison || pedal || candidates.length && choice < (twang ? 3 : 2)) {
            const n = unison ? pitch : pedal ? open.at(-1) : candidates[0];
            const when = t + Math.round(tps * (twang ? 9e-3 : 0.014));
            if (when + 12 < stop) partners.push({ pitch: n, startTick: when, endTick: stop, velocity: Math.round(vel * (pedal ? 0.59 : 0.76)), kind: unison ? "unison" : pedal ? "open" : "double" });
          }
        }
        const feedback = club ? !!ev.ring19 : driven && durationSec > 0.45 && (section === "solo" || forceLast || roll() < 0.24);
        actions.push({ tick: t, stop, pitch, string: string2, fret, action, velocity: vel, up, shift: k ? 0 : shift, feedback, rise });
      }
      prev = { pitch, string: string2, fret, stop, bent, multi: count > 1 };
    }
    return { technique, actions, partners, spring, tps, seed };
  }
  function tank(data, sr, offset, wet) {
    const arr = (seconds) => new Float32Array(Math.max(1, Math.round(seconds * sr)));
    const a = arr(171e-5 + offset), b = arr(387e-5 - offset), c = arr(0.0337 + offset), d = arr(0.0493 - offset), e = arr(0.0681 + offset);
    const hp = 1 - Math.exp(-6.283 * 230 / sr), damp = 1 - Math.exp(-6.283 * 3900 / sr);
    let low = 0, l = 0, m = 0, n = 0;
    for (let i = 0; i < data.length; i++) {
      low += hp * (data[i] - low);
      const x = data[i] - low, ia = i % a.length, ib = i % b.length, ic = i % c.length, id = i % d.length, ie = i % e.length;
      const y = a[ia] - 0.72 * x;
      a[ia] = x + 0.72 * y;
      const z = b[ib] - 0.67 * y;
      b[ib] = y + 0.67 * z;
      l += damp * (c[ic] - l);
      m += damp * (d[id] - m);
      n += damp * (e[ie] - n);
      const sum = (l + m + n) * 2 / 3;
      c[ic] = z + 0.84 * (l - sum);
      d[id] = z + 0.8 * (m - sum);
      e[ie] = -z + 0.74 * (n - sum);
      data[i] += wet * (l + m - n) * 0.36;
    }
  }
  function processGuitar(bundle, perf) {
    const plan = perf.guitar;
    if (!plan || bundle.guitarProcessed) return bundle;
    bundle.guitarProcessed = true;
    const { actions, tps, spring } = plan, sr = bundle.sampleRate;
    const stem = bundle.stems.lead;
    const peak = Math.min(0.5, stem.peak || 0);
    for (const hand of ["left", "right"]) {
      const data = stem[hand];
      for (const act of actions) {
        const start = Math.round(act.tick * sr / tps), end = Math.min(data.length, Math.round(act.stop * sr / tps));
        const strength = peak * act.velocity / 127;
        const f = 440 * 2 ** ((act.pitch - 69) / 12);
        const size = Math.min(end - start, Math.round(sr * 0.011));
        const snap = plan.technique === "twang" ? 0.32 : act.action === "pull" || act.action === "hammer" ? -0.26 : 0.08;
        for (let j = 0; j < size; j++) data[start + j] *= 1 + snap * (1 - j / size) ** 2;
        if (act.feedback) {
          const w = 6.283 * 2 * f / sr, r = Math.exp(-15 / sr), coef = 2 * r * Math.cos(w);
          let v = 0, u = 0;
          for (let i = start; i < end; i++) {
            const sample = data[i], next = coef * v - r * r * u + (1 - r) * sample;
            u = v;
            v = next;
            const env = Math.min(1, (i - start) / (0.4 * sr), (end - i) / (0.065 * sr));
            data[i] += strength * 0.12 * env * env * Math.tanh(180 * v);
          }
        }
      }
    }
    for (const role of ["lead", "chords"]) {
      const track = bundle.stems[role], p = perf.resolvedPrograms[role].program;
      if (p < 24 || p > 31 || !track?.peak) continue;
      if (spring) {
        tank(track.left, sr, 0, role === "lead" ? 0.84 : 0.56);
        tank(track.right, sr, 91e-5, role === "lead" ? 0.84 : 0.56);
      }
      let pk = 0;
      for (let i = 0; i < track.left.length; i++) pk = Math.max(pk, Math.abs(track.left[i]), Math.abs(track.right[i]));
      track.peak = pk;
    }
    return bundle;
  }

  // src/studio.js
  var media = {
    chess_mono_54: ["Chess \xB7 South Side 1954", 62, 9600, 0, 6, 28e-5, 0.48],
    jump_club_52: ["Jump club \xB7 1952", 65, 11900, 0, 5, 19e-5, 0.4],
    atlantic_king_52: ["Atlantic / King \xB7 1952", 85, 11100, 0, 5, 17e-5, 0.36],
    doowop_hall_53: ["Church hall \xB7 1953", 48, 12300, 0, 2, 12e-5, 0.32],
    basement: ["Basement tape \xB7 mono", 65, 9200, 0, 8, 85e-5, 0.3],
    horn: ["Acoustic horn \xB7 mono", 330, 2380, 0, 9, 16e-4, 1.6],
    disc: ["Electric 78 \xB7 mono", 155, 4550, 0, 6, 1e-3, 1],
    mono: ["Mono tape", 65, 8700, 0, 5, 22e-5, 0.46],
    early: ["Twin-track tape", 48, 10400, 0.57, 4, 13e-5, 0.31],
    tape: ["Multitrack tape", 32, 14800, 0.88, 3, 6e-5, 0.17],
    glass: ["Glassy stereo", 38, 2e4, 1.15, 1, 0, 0],
    war: ["Loudness war", 25, 2e4, 1, 1, 0, 0],
    modern: ["Hyper-compressed", 20, 2e4, 1.2, 1, 0, 0],
    digital: ["Digital stereo", 0, 0, 1, 0, 0, 0]
  };
  function medium(year, eraMode = true) {
    if (eraMode) return year < 1925 ? "horn" : year < 1949 ? "disc" : year < 1959 ? "mono" : year < 1967 ? "early" : year < 1980 ? "tape" : year < 1995 ? "glass" : year < 2010 ? "war" : "modern";
    return year < 1925 ? "horn" : year < 1949 ? "disc" : year < 1959 ? "mono" : year < 1969 ? "early" : year < 1988 ? "tape" : "digital";
  }
  function printRecord(L, R, sr, id, peak) {
    if (!peak || !media[id] || id === "digital") return;
    const [, lo, hi, width, drive, noise, wow] = media[id];
    const a = 1 - Math.exp(-6.283 * lo / sr), b = 1 - Math.exp(-6.283 * Math.min(sr * 0.41, hi) / sr);
    const length = Math.ceil(sr * 5e-3), buf = new Float32Array(length);
    for (const data of [L, R]) {
      buf.fill(0);
      let low = 0, high = 0, high2 = 0, random = 1431, pop = 0, last = 0;
      for (let i = 0; i < data.length; i++) {
        const x = data[i], t = i / sr;
        buf[i % length] = x;
        const delay = sr * 1e-3 * wow * (1.3 + 0.82 * Math.sin(8.15 * t) + 0.13 * Math.sin(39 * t));
        const j = Math.floor(delay), frac = delay - j, k = (i + length - j) % length;
        const input = buf[k] * (1 - frac) + buf[(k + length - 1) % length] * frac;
        low += a * (input - low);
        random = Math.imul(random, 1664525) + 1013904223 >>> 0;
        const n = random / 2147483648 - 1;
        if (noise >= 1e-3 && n > 0.99942) pop = 12 * last;
        pop *= 0.68;
        const hiss = (n - last * 0.6 + pop) * noise * Math.min(1, i / (sr * 0.08), (data.length - i) / (sr * 0.15), peak * 12);
        last = n;
        const v = (input - low) * drive;
        high += b * (v / (1 + Math.abs(v)) / drive + hiss - high);
        high2 += b * (high - high2);
        data[i] = high2;
      }
    }
    for (let i = 0; i < L.length; i++) {
      const m = (L[i] + R[i]) * 0.5, s = (L[i] - R[i]) * 0.5 * width;
      L[i] = m + s;
      R[i] = m - s;
    }
  }
  function bulletHarp(perf) {
    const s = perf.studio;
    return perf.resolvedPrograms.lead?.program === 22 && !s.bypassLeadAmp && s.amp !== "direct" && !s.legacyDrive && (["harp_tweed", "bullet_harp", "tweed_harp"].includes(s.amp) || s.genreId === "chicago_blues");
  }
  var amps = { clean: [2, 65, 6100, 0.26], combo: [10, 104, 4070, 0.05], stack: [35, 90, 3450, -0.15], fuzz: [80, 165, 2800, 0.38] };
  function processRig(bundle, perf, deferSeat = false) {
    if (!perf.studio || bundle.rigApplied) return bundle;
    bundle.rigApplied = true;
    const { amp, cab, recording } = perf.studio;
    if (perf.studio.mutedBass) {
      const alpha = 1 - Math.exp(-2 * Math.PI * 1250 / bundle.sampleRate);
      const bass2 = bundle.stems.bass;
      let peak = 0;
      for (const samples of [bass2.left, bass2.right]) {
        let lp = 0;
        for (let i = 0; i < samples.length; i++) {
          lp += alpha * (samples[i] - lp);
          samples[i] = lp;
          peak = Math.max(peak, Math.abs(lp));
        }
      }
      bass2.peak = peak;
    }
    bundle.recording = recording;
    bundle.eraMode = !!perf.studio.eraMode;
    bundle.matchLevel = !!perf.studio.matchLevel;
    bundle.surface = !!perf.studio.surface;
    for (const role of ["lead", "chords"]) {
      if (!bundle.stems[role]?.peak) continue;
      const p = perf.resolvedPrograms[role].program;
      if (role === "lead" && perf.studio.bypassLeadAmp) continue;
      if (role === "chords" && (perf.studio.genreId || perf.studio.ensemble || perf.routes?.chords === "dampedGain")) continue;
      if (role === "lead" && bulletHarp(perf)) {
        const capture = perf.studio.capture;
        bulletDrive(bundle.stems.lead, bundle.sampleRate, !!capture && capture !== "off");
        bundle.harpTweed = true;
        continue;
      }
      if (p < 24 || p > 31 || amp === "direct" || amp === "auto" && p < 26) continue;
      if (perf.studio.splitFuzz && role === "lead" && p >= 26) {
        splitFuzz(bundle.stems.lead, bundle.sampleRate, perf.studio.garageDepth, cab, perf.studio.garageCircuit);
        bundle.garagePedal = true;
        continue;
      }
      if (perf.studio.splitFuzz && role === "chords") continue;
      const model = perf.studio.session18 && amp === "auto" && perf.studio.style === "garage_punk_60s" ? "fuzz" : amp === "auto" ? p === 30 ? "stack" : p === 29 ? "combo" : "clean" : amp;
      const [gain, hp, lp, bite] = amps[model] || amps.clean;
      const stem = bundle.stems[role], sr = bundle.sampleRate;
      const [cut, body, depth] = { small: [4900, 190, 0.12], open: [6200, 140, 0.2], closed: [3150, 95, 0.45] }[cab] || [lp, 125, 0.24];
      const pole2 = (f) => 1 - Math.exp(-6.283 * f / sr);
      const a = pole2(hp), b = pole2(cut), c = pole2(body), d = pole2(1550);
      let peak = 0;
      for (const data of [stem.left, stem.right]) {
        if (!perf.studio.legacyDrive) {
          const garage = model === "fuzz" && perf.studio.style === "garage_punk_60s";
          peak = Math.max(peak, driveCab(data, sr, model, gain, hp, cut, body, depth, bite, garage, role === "lead" && perf.studio.capture && perf.studio.capture !== "off"));
          continue;
        }
        let bass2 = 0, box = 0, mid = 0, y = 0, z = 0, prev = 0;
        for (let i = 0; i < data.length; i++) {
          const x = data[i];
          bass2 += a * (x - bass2);
          mid += d * (x - mid);
          const u = (x - bass2 + bite * (x - mid)) * gain;
          const sat = (q) => q / (1 + Math.abs(q));
          const clipped = (sat((prev + u) * 0.5) + sat(u)) * 0.5;
          prev = u;
          y += b * (clipped - y);
          z += b * (y - z);
          box += c * (z - box);
          data[i] = (z + depth * box) * (1 / gain + 0.063);
          peak = Math.max(peak, Math.abs(data[i]));
        }
      }
      stem.peak = peak;
    }
    if (perf.studio.genreId === "jump_blues" && perf.resolvedPrograms.lead.program === 66) {
      const stem = bundle.stems.lead;
      if (stem?.peak) {
        const k = 2.15 / stem.peak;
        let peak = 0;
        const pole2 = (hz) => 1 - Math.exp(-2 * Math.PI * hz / bundle.sampleRate);
        const a = pole2(810), b = pole2(2850), c = pole2(45);
        for (const samples of /* @__PURE__ */ new Set([stem.left, stem.right])) {
          let lo = 0, hi = 0, dc = 0;
          for (let i = 0; i < samples.length; i++) {
            const x = samples[i];
            lo += a * (x - lo);
            hi += b * (x - hi);
            const q = (x + 0.63 * (hi - lo)) * k;
            const wet = (q + 0.19 * q * q / (1 + q * q)) / (k * Math.sqrt(1 + 0.47 * q * q));
            dc += c * (wet - dc);
            samples[i] = 0.27 * x + 1.03 * (wet - dc);
            peak = Math.max(peak, Math.abs(samples[i]));
          }
        }
        stem.peak = peak;
      }
    }
    processGuitar(bundle, perf);
    room18(bundle, perf);
    if (perf.studio.style === "garage_punk_60s") {
      for (const role of ["lead", "chords"]) {
        if (role === "lead" || perf.resolvedPrograms[role]?.program === 18)
          garageTank(bundle.stems[role], bundle.sampleRate, role === "lead" && ["trash", "bounce", "minorDrop", "twoChord"].includes(perf.studio.duo) ? 0.75 : 0.34);
      }
    }
    if (!deferSeat) seatPlayers(bundle, perf);
    if (/^cuts[0-9]$/.test(perf.studio.duo)) tone19(bundle, perf, Number(perf.studio.duo.slice(-1)));
    return bundle;
  }
  function fretboard(notes, previous2 = 4) {
    const tuning2 = [40, 45, 50, 55, 59, 64], pcs = [...new Set(notes.map((n) => n % 12))];
    const count = Math.min(6, pcs.length);
    let best = null;
    for (let start = 0; start <= 6 - count; start++) for (let pos = 1; pos <= 17; pos++) {
      const walk = (shape, left) => {
        if (shape.length === count) {
          const pitches = shape.map((f, i) => tuning2[start + i] + f);
          const fingers = shape.filter(Boolean), hand = fingers.length ? Math.min(...fingers) : 1;
          const cost = Math.abs(hand - previous2) * 1.6 + hand * 0.18 + (pitches[0] % 12 === pcs[0] ? 0 : 5) + pitches.reduce((v, n, i) => v + Math.abs(n - notes[i]), 0) + Math.max(0, ...fingers) - (fingers.length ? hand : 0);
          if (!best || cost < best.cost) best = { pitches, hand, cost, start, shape };
          return;
        }
        const open = tuning2[start + shape.length];
        for (const pc5 of left) {
          let f = (pc5 - open % 12 + 12) % 12;
          if (f && f < pos) f += 12;
          if (!f || f >= pos && f <= pos + 3) walk([...shape, f], left.filter((x) => x !== pc5));
        }
      };
      walk([], pcs);
    }
    return best || (notes.length > 1 ? fretboard(notes.slice(0, -1), previous2) : { pitches: notes, hand: previous2 });
  }

  // src/tempo.js
  function draw(id, seed, lane) {
    let h = 2166136261;
    for (const ch of id + "/" + String(seed) + "/" + lane) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    h = Math.imul(h ^ h >>> 16, 2146121005);
    h = Math.imul(h ^ h >>> 15, 2221713035);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  }
  var feels = ["auto", "slow", "mid", "fast", "manual"];
  function tempoBands(id, range) {
    if (id === "chicago_blues" && range.min === 78)
      return { slow: [78, 93], mid: [94, 108], fast: [109, 118] };
    if (id === "doo_wop" && range.min === 62 && range.max === 138)
      return { slow: [62, 82], mid: [118, 127], fast: [128, 138] };
    if (id === "surf_rock") return range.archived ? { slow: [80, 102], mid: [112, 132], fast: [145, 168] } : { slow: [88, 112], mid: [115, 140], fast: [145, 168] };
    const { min, max } = range;
    const third = Math.floor((max - min + 1) / 3);
    return { slow: [min, min + third - 1], mid: [min + third, max - third], fast: [max - third + 1, max] };
  }
  function workshopTempo(style) {
    if (style.id === "surf_rock") return { min: 72, max: 168, default: style.bpm };
    const min = Math.max(60, style.bpm - 30), max = Math.min(210, style.bpm + 24);
    return { min, max, default: style.bpm };
  }
  function tempoChoice(id, range, seed, feel = "auto", bpm = range.default) {
    if (!feels.includes(feel)) throw RangeError("Unknown tempo feel");
    const bands2 = tempoBands(id, range);
    if (feel === "manual") {
      const band2 = bpm <= bands2.slow[1] ? "slow" : bpm >= bands2.fast[0] ? "fast" : "mid";
      return { tempoFeel: feel, tempoBand: band2, bpm };
    }
    const r = draw(id, seed, "feel");
    const band = feel === "auto" ? r < 0.25 ? "slow" : r < 0.7 ? "mid" : "fast" : feel;
    const [lo, hi] = id === "surf_rock" && !range.archived && band === "mid" && draw(id, seed, "chart") >= 0.4 ? [118, 138] : bands2[band];
    return { tempoFeel: feel, tempoBand: band, bpm: lo + Math.floor(draw(id, seed, "bpm") * (hi - lo + 1)) };
  }
  function phraseByTempo(sec, spec) {
    const band = spec.tempoBand;
    if (!band || band === "fast") return;
    const slow = band === "slow";
    const space = (events, spacing) => {
      let last = -Infinity;
      return events.filter((e) => {
        const onBeat = Math.abs(e.step8 % 2) < 1e-3;
        if (!onBeat && e.step8 - last < spacing) return false;
        last = e.step8;
        return true;
      });
    };
    const coastal = sec.surfPocket && spec.blueprintVersion >= 24;
    if (!sec.tremolo) sec.leadEvents = space(sec.leadEvents, slow ? 1.5 : 1);
    if (coastal && slow) {
      let next = 0;
      sec.leadEvents = sec.leadEvents.filter((e) => {
        if (e.step8 < next && !e.sustained) return false;
        next = e.step8 + 2;
        return true;
      });
    }
    sec.leadEvents.forEach((ev, i, events) => {
      const next = events[i + 1]?.step8 ?? sec.gridEighths;
      const limit6 = sec.spotlight && ev.step8 < sec.spotlight.start8 ? Math.min(next, sec.spotlight.start8) : next;
      const available = limit6 - ev.step8;
      if (available > ev.duration8) ev.duration8 = Math.min(available * 0.98, ev.duration8 * (slow ? 1.65 : 1.2));
      if (available >= 1) ev.gateFactor = Math.max(ev.gateFactor ?? 0, slow ? 0.98 : 0.9);
      if (coastal && slow) {
        ev.pick = false;
        ev.sustained = true;
        ev.duration8 = Math.min(available, Math.max(ev.duration8, Math.min(3.9, available * 0.94)));
      }
      if (i) ev.prevMidi = events[i - 1].midi;
      if (sec.surfPocket && (slow || sec.key !== "solo" || i % 3)) ev.pick = false;
    });
    if (!sec.preserveComp) sec.compEvents = space(sec.compEvents, slow ? 1.6 : 1);
    if (!sec.surfPocket) {
      const w = sec.eighthsPerBar;
      const fill = (e) => Math.floor(e.step8 / w) % 4 === 3 || e.step8 >= sec.gridEighths - w;
      sec.drumEvents = sec.drumEvents.filter((e, i) => {
        if (e.ghost) return !slow && i % 2 === 0;
        if (e.type !== "hihat_closed" || fill(e)) return true;
        const slot = spec.blueprintVersion >= 24 ? e.step8 * 2 : e.step8 * 16 / w;
        return slot % 2 === 0 || !slow && slot % 4 === 1;
      });
      if (!sec.spotlight && sec.bassEvents.length > sec.bars * 5) {
        sec.bassEvents = space(sec.bassEvents, slow ? 1 : 0.75);
      }
    }
  }

  // src/genres/archetypes/families.js
  var families = {
    piano_rag: ["ragtime", "stride_piano", 1, "Jazz", "straight_16th", "48ce", "grand", "stride", 0.61],
    jazz_combo: ["bebop", "swing_combo", 1, "Jazz", "swung_8th", "27a", "brass_sax_lead", "shell", 0.56],
    jazz_modal: ["cool_jazz", "swing_combo", 1, "Jazz", "swung_8th", "39d", "muted_trumpet_cool", "shell", 0.89],
    blues_acoustic: ["delta_blues", "blues", 1, "Blues", "shuffle", "02468ace", "resonator_biscuit_slide", "thumb", 0.8],
    blues_electric: ["chicago_blues", "blues", 1, "Blues", "shuffle", "02468ace", "harmonica_chicago_amp", "boogie", 0.79],
    bluegrass: ["bluegrass", "string_band", 1, "Folk", "double_time", "48c", "banjo_5string_mylar", "chop", 0.4],
    folk: ["appalachian_folk", "string_band", 1, "Folk", "straight_8th", "02468ace", "acoustic_plucked_string", "roll", 0.86],
    country: ["honky_tonk", "country_shuffle", 1, "Country", "shuffle", "048c", "pedal_steel_crying", "thumb", 0.7],
    twang: ["bakersfield_country", "country_shuffle", 1, "Country", "straight_8th", "26ae", "clean_twang_guitar", "chop", 0.66],
    rockabilly: ["rockabilly", "country_shuffle", 1, "Rock", "swung_8th", "246ace", "clean_twang_guitar", "boogie", 0.69],
    gospel: ["sanctified_gospel", "gospel", 1, "Gospel", "swung_8th", "048acf", "hammond_b3_organ", "response", 0.91],
    gospel_modern: ["urban_gospel", "gospel", 4, "Gospel", "swung_16th", "0369ce", "rhodes_electric_piano", "shell", 0.82],
    garage: ["garage_punk_60s", "garage_rock", 2, "Rock", "straight_8th", "0368ce", "clean_twang_guitar", "power", 0.72],
    surf: ["surf_rock", "surf_guitar", 2, "Rock", "straight_8th", "0268ae", "fender_jaguar_spring", "power", 0.54],
    rock: ["classic_arena_rock", "electric_rock", 2, "Rock", "straight_8th", "048c", "electric_guitar_lead", "power", 0.9],
    psych: ["surf_rock", "surf_guitar", 2, "Rock", "straight_8th", "039be", "chorus_guitar", "drone", 0.96],
    punk: ["punk_77", "punk", 2, "Punk", "straight_8th", "02468ace", "electric_guitar_lead", "power", 0.77],
    post_punk: ["punk_77", "punk", 2, "Rock", "straight_8th", "0269ce", "chorus_guitar", "dyad", 0.67],
    indie: ["classic_arena_rock", "electric_rock", 2, "Rock", "straight_8th", "02469c", "twelve_guitar", "roll", 0.82],
    metal: ["thrash_metal", "heavy_metal", 3, "Metal", "straight_16th", "0234678ace", "highgain_4x12_metal", "chug", 0.61],
    soul: ["motown_sound", "soul", 4, "Soul/R&B", "straight_8th", "46ce", "brass_sax_lead", "response", 0.63],
    rnb: ["neo_soul", "soul", 4, "Soul/R&B", "swung_16th", "039b", "rhodes_electric_piano", "shell", 0.91],
    funk: ["p_funk", "funk", 4, "Funk", "straight_16th", "037ad", "clavinet_autowah", "scratch", 0.39],
    disco: ["chicago_house", "house", 4, "Dance/Electronic", "straight_16th", "26ae", "rhodes_electric_piano", "octave", 0.52],
    boom_bap: ["boom_bap", "hip_hop", 5, "Hip Hop/Rap", "swung_16th", "059", "sp1200_12bit_hit", "slice", 0.66],
    g_funk: ["g_funk", "hip_hop", 5, "Hip Hop/Rap", "swung_16th", "037ad", "gfunk_whistle_sine", "octave", 0.74],
    trap: ["ny_drill", "hip_hop", 5, "Hip Hop/Rap", "half_time", "038b", "warm_analog_lead", "roll", 0.79],
    drill: ["ny_drill", "hip_hop", 5, "Hip Hop/Rap", "half_time", "069b", "pad", "slice", 0.68],
    electro: ["synthpop", "synth_pop", 5, "Dance/Electronic", "straight_16th", "0368ace", "warm_analog_lead", "octave", 0.52],
    breaks: ["boom_bap", "hip_hop", 5, "Dance/Electronic", "double_time", "0369be", "sp1200_12bit_hit", "slice", 0.49],
    house: ["chicago_house", "house", 5, "Dance/Electronic", "straight_16th", "26ae", "rhodes_electric_piano", "stab", 0.44],
    techno: ["chicago_house", "house", 5, "Dance/Electronic", "straight_16th", "03478acf", "warm_analog_lead", "pedal", 0.52],
    synth_pop: ["synthpop", "synth_pop", 6, "Pop", "straight_16th", "02468ace", "warm_analog_lead", "octave", 0.74],
    pop: ["yacht_rock", "soul", 6, "Pop", "straight_8th", "048c", "grand", "triad", 0.88],
    jump_blues: ["bebop", "jump_blues", 1, "Blues", "shuffle", "46ce", "brass_sax_lead", "barrelhouse", 0.67],
    early_rnb_club: ["sanctified_gospel", "early_rnb_club", 1, "Soul/R&B", "swung_8th", "2468ce", "clean_twang_guitar", "gospel_sway", 0.69],
    paleo_doowop: ["motown_sound", "paleo_doowop", 1, "Soul/R&B", "swung_8th", "048c", "clarinet", "triplets", 0.87],
    world: ["zydeco", "louisiana", 6, "Other Notable Genres", "swung_8th", "26ae", "accordion_reed_zydeco", "chop", 0.55]
  };
  var colors = {
    piano: "grand",
    tack: "upright_tack_piano",
    rhodes: "rhodes_electric_piano",
    fm: "fm",
    organ: "hammond_b3_organ",
    combo: "vox_combo_organ",
    clav: "clavinet_autowah",
    string: "acoustic_plucked_string",
    nylon: "nylon",
    twelve: "twelve_guitar",
    clean: "clean_twang_guitar",
    choir: "choir_formant_pad",
    jazz: "hollow_guitar",
    crunch: "electric_guitar_lead",
    fuzz: "germanium_fuzz_guitar",
    muted: "muted",
    chorus: "chorus_guitar",
    slide: "resonator_biscuit_slide",
    steel: "pedal_steel_crying",
    banjo: "banjo_5string_mylar",
    harp: "harmonica_chicago_amp",
    sax: "brass_sax_lead",
    alto: "alto_sax",
    bari: "bari_sax",
    clar: "clarinet",
    flute: "flute",
    brass: "brass_section",
    tpt: "trumpet",
    mutedbrass: "muted_trumpet_cool",
    pad: "pad",
    saw: "warm_analog_lead",
    sq: "gfunk_whistle_sine",
    reese: "synth_arp_bass",
    sub: "sub_808_booming",
    accordion: "accordion_reed_zydeco",
    horn: "solo_horn",
    oboe: "oboe"
  };

  // src/genres/feel.js
  var pools = {
    guitar: [4, 9, 2, 7, 0, 11],
    open: [7, 2, 9, 0, 4, 5],
    horn: [10, 5, 3, 0, 8, 7],
    piano: [0, 5, 10, 7, 3, 2],
    dark: [4, 2, 0, 6, 9, 11],
    soul: [5, 8, 10, 3, 0, 7],
    dance: [5, 7, 0, 2, 9, 10, 3],
    pop: [0, 2, 4, 5, 7, 9, 10]
  };
  var entrances = {
    recital: [72, 0, 28, 0],
    combo: [34, 14, 42, 10],
    porch: [64, 6, 28, 2],
    band: [35, 18, 37, 10],
    coast: [35, 21, 32, 12],
    rush: [24, 28, 45, 3],
    groove: [17, 23, 45, 15],
    floor: [15, 38, 34, 13],
    ballad: [57, 7, 31, 5]
  };
  var groups = {
    jump_blues: ["horn", "combo"],
    early_rnb_club: ["soul", "band"],
    paleo_doowop: ["soul", "ballad"],
    piano_rag: ["piano", "recital"],
    jazz_combo: ["horn", "combo"],
    jazz_modal: ["horn", "combo"],
    blues_acoustic: ["open", "porch"],
    blues_electric: ["guitar", "band"],
    bluegrass: ["open", "porch"],
    folk: ["open", "porch"],
    country: ["open", "band"],
    twang: ["guitar", "band"],
    rockabilly: ["guitar", "band"],
    gospel: ["soul", "ballad"],
    gospel_modern: ["soul", "groove"],
    garage: ["guitar", "rush"],
    surf: ["guitar", "coast"],
    rock: ["guitar", "band"],
    psych: ["dark", "ballad"],
    punk: ["guitar", "rush"],
    post_punk: ["dark", "groove"],
    indie: ["open", "band"],
    metal: ["dark", "rush"],
    soul: ["soul", "combo"],
    rnb: ["soul", "ballad"],
    funk: ["soul", "groove"],
    disco: ["dance", "floor"],
    boom_bap: ["dance", "groove"],
    g_funk: ["dark", "groove"],
    trap: ["dark", "floor"],
    drill: ["dark", "floor"],
    electro: ["dance", "floor"],
    breaks: ["dance", "floor"],
    house: ["dance", "floor"],
    techno: ["dark", "floor"],
    synth_pop: ["pop", "floor"],
    pop: ["pop", "ballad"],
    world: ["horn", "band"]
  };
  var source = /* @__PURE__ */ new Map();
  for (const [name, [style]] of Object.entries(families)) {
    if (!groups[name]) throw Error("Missing entrance and key pool for " + name);
    if (!source.has(style)) source.set(style, name);
  }
  function familyOf(spec) {
    return source.get(spec.primaryStyleId) ?? "pop";
  }
  function autoKey(spec, seed, family = familyOf(spec)) {
    const pool = pools[groups[family][0]];
    return pool[Math.floor(draw(spec.genreId ?? spec.primaryStyleId, seed, "tonic") * pool.length)];
  }
  function openPlan(plan) {
    return plan.key === "intro" ? { ...plan, texture: "full" } : plan;
  }
  function playEntrance(sec, spec, seed, family = familyOf(spec)) {
    if (sec.key !== "intro" || sec.spotlight || sec.breakOnly) return;
    const id = spec.genreId ?? spec.primaryStyleId;
    const weights = entrances[family === "surf" && spec.tempoBand === "slow" ? "ballad" : groups[family][1]];
    const first = sec.eighthsPerBar;
    const has = (events) => events.some((e) => e.step8 < first);
    const intimate = ["singer_songwriter_folk", "singer_songwriter_rock"].includes(id);
    const allowed = [has(sec.leadEvents), !intimate && has(sec.drumEvents), true, !intimate && has(sec.bassEvents)];
    let roll = draw(id, seed, "opening") * weights.reduce((total, w, i) => total + (allowed[i] ? w : 0), 0);
    const choice = weights.findIndex((weight, i) => allowed[i] && (roll -= weight) < 0);
    const guitar2 = spec.genreId !== "singer_songwriter_rock" && ["surf", "garage", "rock", "indie", "punk", "post_punk", "psych", "metal", "twang", "folk", "country", "blues_acoustic", "blues_electric", "rockabilly"].includes(family);
    const type = [guitar2 ? "guitar_pickup" : "lead_pickup", "drum_pickup", "full_band", "bass_hook"][choice];
    sec.entrance = type;
    const downbeat = (events) => {
      const e = events[0];
      if (e && e.step8 > 0 && e.step8 < first) e.step8 = 0;
    };
    if (type === "full_band") {
      downbeat(sec.leadEvents);
      downbeat(sec.drumEvents);
      if (!has(sec.leadEvents) && !has(sec.drumEvents)) downbeat(sec.compEvents);
      return;
    }
    const bars = choice === 0 && sec.bars > 2 && draw(id, seed, "pickup length") < 0.28 ? 2 : 1;
    const end = first * bars;
    const keep = ["leadEvents", "drumEvents", "", "bassEvents"][choice];
    for (const field of ["leadEvents", "compEvents", "bassEvents", "drumEvents"]) {
      if (field !== keep) sec[field] = sec[field].filter((e) => e.step8 >= end);
    }
    downbeat(sec[keep]);
    if (choice === 1) {
      const drums = sec.drumEvents.filter((e) => e.step8 >= end);
      const surf = family === "surf";
      const types = surf ? ["floortom", "midtom", "snare", "floortom"] : ["snare", "snare", "midtom", "lowtom"];
      drums.push({ step8: 0, type: "kick", velocity: 0.34 });
      for (let j = 0; j < 4; j++) drums.push({ step8: first - 2 + j * 0.5, type: types[j], velocity: 0.21 + 0.045 * j });
      sec.drumEvents = drums.sort((a, b) => a.step8 - b.step8);
    }
    for (const field of ["leadEvents", "bassEvents"]) {
      const head = sec[field][0];
      if (head) {
        head.prevMidi = head.midi;
        head.legato = false;
      }
    }
  }

  // src/genres/aliases.js
  var GENRE_ALIASES = Object.freeze({
    classic_arena_rock: "arena_rock",
    sanctified_gospel: "holiness_pentecostal_gospel",
    urban_gospel: "urban_contemporary_gospel",
    p_funk: "p_funk_parliament_funkadelic",
    bakersfield_country: "bakersfield_sound",
    ny_drill: "brooklyn_drill_ny_drill",
    punk_77: "punk_rock_u_s_original",
    chicago_house: "house_chicago_house",
    "60s_garage_rock": "garage_rock",
    "1960s_garage_rock": "garage_rock",
    garage_rock_60s: "garage_rock",
    garage_rock_1960s: "garage_rock",
    ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => 1960 + i).flatMap((year) => [
      [year + "_garage_rock", "garage_rock"],
      ["garage_rock_" + year, "garage_rock"]
    ])),
    "1963_surf_rock": "surf_rock",
    surf_rock_1963: "surf_rock",
    instrumental_surf_rock: "surf_rock",
    "1966_garage_fuzz_punk": "garage_punk_60s",
    garage_fuzz_punk_1966: "garage_punk_60s",
    garage_rock_revival_2000s: "garage_rock_revival",
    "2000s_garage_rock_revival": "garage_rock_revival"
  });
  var slug = (value) => String(value).toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  function aliasFor(value) {
    const key = slug(value);
    return Object.hasOwn(GENRE_ALIASES, key) ? GENRE_ALIASES[key] : void 0;
  }
  function promptGenre(text) {
    const words2 = " " + slug(text).replaceAll("_", " ") + " ";
    if (words2.includes(" garage rock revival ")) return "garage_rock_revival";
    if (words2.includes(" garage rock ")) return "garage_rock";
    if (words2.includes(" instrumental surf rock ")) return "surf_rock";
    if (words2.includes(" garage fuzz punk ")) return "garage_punk_60s";
  }
  var labels = {
    garage_rock: "60s Garage Rock",
    garage_rock_revival: "Garage rock revival \xB7 2000s",
    surf_rock: "Surf rock \xB7 instrumental",
    avant_garde_jazz: "Avant-garde jazz \xB7 alto",
    avant_garde_jazz_2: "Avant-garde jazz \xB7 trumpet",
    g_funk: "G-funk \xB7 whistle",
    g_funk_2: "G-funk \xB7 clavinet",
    no_wave: "No wave \xB7 baritone sax",
    no_wave_2: "No wave \xB7 fuzz",
    noise_rock: "Noise rock \xB7 fuzz",
    noise_rock_2: "Noise rock \xB7 overdrive",
    soul_blues: "Soul blues \xB7 organ",
    soul_blues_2: "Soul blues \xB7 sax",
    soul_jazz: "Soul jazz \xB7 organ",
    soul_jazz_2: "Soul jazz \xB7 sax"
  };
  var pickerName = (row) => labels[row.id] ?? row.name;

  // src/modal.js
  var pc = (n) => (n % 12 + 12) % 12;
  var supported = /* @__PURE__ */ new Set(["phrygian_dominant", "double_harmonic_major", "phrygian", "aeolian", "harmonic_minor"]);
  var suffix = { "4,7": "", "3,7": "m", "3,6": "dim", "4,8": "aug", "4,6": "(\u266D5)", "3,8": "m(\u266F5)" };
  var templates = {
    interchange: { verse: ["1"], bridge: ["b3", "b7", "b6"] },
    plagal: { all: ["1", "b7", "4", "1"] },
    melodic: { all: ["1", "4", "6", "5", "1", "3", "4", "1"] },
    noir: { all: ["1", "2", "1", "4", "6", "4", "2", "1"] },
    stomp: { all: ["1", "1", "4", "1", "5", "4", "7", "1"] },
    drive: { all: ["1", "1", "1", "1", "4", "4", "1", "1", "5", "4", "1", "5"] }
  };
  function surfSettings(spec) {
    if (spec.soundMode !== "auto" || (spec.genreId || spec.primaryStyleId) !== "surf_rock") return null;
    const acoustic = spec.surfVoice === "acoustic";
    const explicit = spec.mode && spec.mode !== "auto";
    const modern = spec.blueprintVersion >= 24;
    const seed = spec.seed64 ?? spec.seed;
    const choose2 = seed != null && modern;
    const color2 = draw("surf_rock", seed, "chart");
    const band = spec.tempoBand ?? (spec.bpm <= 112 ? "slow" : spec.bpm >= 145 ? "fast" : "mid");
    const auto = acoustic ? "plagal" : !choose2 ? "interchange" : band === "slow" ? "melodic" : band === "fast" ? color2 < 0.25 ? "interchange" : "drive" : color2 < 0.4 ? "noir" : "stomp";
    const chart = explicit || spec.blendRole === "harmony" && spec.blendStyleId ? null : Object.hasOwn(templates, spec.surfChart) ? spec.surfChart : auto;
    const slow = chart ? ["plagal", "melodic"].includes(chart) : acoustic;
    const flavor = draw("surf_rock", seed, "mode");
    const scale = {
      melodic: flavor < 0.65 ? "aeolian" : "dorian",
      noir: flavor < 0.33 ? "phrygian" : flavor < 0.68 ? "harmonic_minor" : "phrygian_dominant",
      plagal: "mixolydian",
      interchange: "ionian",
      stomp: flavor < 0.5 ? "mixolydian" : "ionian",
      drive: flavor < 0.45 ? "mixolydian" : "ionian"
    };
    return {
      surfHarmony: true,
      lowStrings: !modern && !acoustic,
      surfChart: chart,
      ...modern ? { leadRegister: [band === "slow" ? 57 : 55, 76] } : {},
      scaleId: explicit ? spec.mode : scale[chart] ?? "ionian",
      defaultKey: chart === "plagal" ? 2 : 4,
      tempo: slow ? 92 : 152
    };
  }
  function sectionMode(dna, key) {
    return dna.surfChart === "interchange" && key === "bridge" ? "aeolian" : dna.scaleId;
  }
  function applyChart(plan, dna) {
    const template = templates[dna.surfChart];
    if (!template) return plan;
    const pattern = template[plan.key] || template.all;
    if (!pattern) return plan;
    const driving = dna.surfChart === "drive" && ["verse", "solo"].includes(plan.key) && plan.bars >= 8;
    if (driving) plan = { ...plan, bars: 12 };
    const slots3 = Array.from({ length: plan.bars }, (_, i) => pattern[template.all ? i % pattern.length : Math.floor(i * pattern.length / plan.bars)]);
    if (template.all && plan.bars < pattern.length && plan.key !== "verse") slots3.splice(0, plan.bars, ...pattern.slice(-plan.bars));
    if (dna.surfChart === "drive" && (plan.final || plan.key === "outro")) slots3[slots3.length - 1] = "1";
    return { ...plan, texture: plan.texture === "breakdown" ? "full" : plan.texture, tokens: slots3 };
  }
  function surfScale(dna, scales, key) {
    if (dna.surfChart) return scales[sectionMode(dna, key)].degrees;
    return (dna.lowStrings || dna.surfHarmony) && supported.has(dna.scaleId) ? scales[dna.scaleId].degrees : null;
  }
  function fitChord(token, tonic, scale, names3) {
    const index = Number(token.match(/[1-7]/)?.[0]) - 1;
    if (!Number.isInteger(index) || scale.length !== 7) throw Error("Invalid modal chord degree");
    const notes = [0, 2, 4].map((offset) => pc(tonic + scale[(index + offset) % 7]));
    const [third, fifth] = notes.slice(1).map((n) => pc(n - notes[0]));
    return { notes, name: names3[notes[0]] + (suffix[[third, fifth]] ?? "(" + third + "," + fifth + ")") };
  }
  function fitSection(section, dna, tonic, scales) {
    const scale = surfScale(dna, scales, section.key);
    if (!scale) return;
    const allowed = (n) => scale.includes(pc(n - tonic));
    const nearest3 = (pitch, accept) => {
      for (let d = 0; d <= 6; d++) for (const n of [pitch - d, pitch + d]) if (n >= 0 && n <= 127 && accept(n)) return n;
      return pitch;
    };
    for (const events of section.surfPocket ? [section.leadEvents] : [section.leadEvents, section.bassEvents]) {
      for (const [i, e] of events.entries()) {
        const next = events[i + 1]?.midi;
        const passing = dna.scaleId === "aeolian" && e.step8 % 2 !== 0 && Math.abs(e.midi - next) === 1 && allowed(next);
        const pedal = dna.surfChart === "interchange" && section.key === "verse" && events === section.bassEvents;
        if (pedal) e.midi = nearest3(e.midi, (n) => pc(n - tonic) === 0);
        else if (!passing) e.midi = nearest3(e.midi, allowed);
        if (events === section.leadEvents && dna.leadRegister) {
          const [lo, hi] = dna.leadRegister;
          const prev = events[i - 1]?.midi;
          let best = Infinity, pitch = e.midi;
          for (let n = lo; n <= hi; n++) if (allowed(n)) {
            const cost = Math.abs(n - e.midi) + Math.max(0, Math.abs(n - (prev ?? n)) - 7) * 3;
            if (cost < best) {
              best = cost;
              pitch = n;
            }
          }
          e.midi = pitch;
        }
        if (e.prevMidi != null) e.prevMidi = events[i - 1]?.midi ?? e.midi;
      }
    }
    for (const e of section.compEvents) {
      const chord2 = section.chords[Math.floor(e.step8 / section.eighthsPerBar)];
      if (!chord2) continue;
      e.chordMidis = [...new Set(e.chordMidis.map((n) => nearest3(n, (p) => chord2.includes(pc(p)))))];
    }
  }

  // src/set18.js
  var set18 = [
    ["Tin Roof Cakewalk", "ragtime", "brisk", 137, 183701],
    ["A Letter from Sedalia", "ragtime", "concert", 106, 187055],
    ["The Empty Ballroom", "ragtime", "wistful", 89, 187218],
    ["Get Your Coat", "garage_punk_60s", "harp", 142, 188117],
    ["Busy Signal", "garage_punk_60s", "organ", 132, 182462],
    ["No Good After Midnight", "garage_punk_60s", "sax", 158, 186008],
    ["Cheap Red Plastic", "garage_punk_60s", "fuzz", 147, 184924, null, "fuzz"],
    ["Loose Change in the Dash", "rockabilly", "auto", 154, 183313, "direct", "clean"],
    ["Second Shift in Kern County", "bakersfield_country", "auto", 128, 185711, "direct", "clean"],
    ["Last Booth by the Bandstand", "honky_tonk", "auto", 112, 185546],
    ["West Side Slow Burn", "chicago_blues", "auto", 104, 188226],
    ["Saturday on the Bayou", "zydeco", "auto", 139, 184746]
  ];
  function sessionRecipe(i, style) {
    const [title, primaryStyleId, session18, bpm, seed, bank2, amp] = set18[i];
    return { title, style: primaryStyleId, primaryStyleId, session18, bpm, seed, year: style.year, library17: bank2 || "base", leadGear: bank2 ? "clean_twang_guitar" : "", amp: amp || "auto", cab: "auto", meter: "4/4", mode: "auto", key: "auto", structure: "auto", surface: false, level17: "match", matchLevel: true, recording: "auto", eraMode: true, technique: "auto", interplay: "auto", arrangementFlavor: "auto", fingering: "fretted", performance: 78, complexity: primaryStyleId === "ragtime" ? 90 : 50, songwriting: 70 };
  }
  function singleRecipe(i) {
    const [session18, seed, bpm, title] = [["stomp", 196610, 164, "Take Your Quarter Back"], ["sneer", 196627, 141, "Who Let You In"], ["haze", 196652, 126, "Wallpaper Eyes"]][i];
    return { ...sessionRecipe(6, { year: 1966 }), session18, seed, bpm, title, garageCircuit: "starve", garageDepth: 100, garagePart: "low" };
  }
  var rawSets = [
    ["trash", 196421, 158, "Get Off My Step", "E", 4],
    ["bounce", 196532, 148, "You Can Walk", "A", 9],
    ["minorDrop", 196643, 131, "Keep Your Lies", "A minor", 9],
    ["twoChord", 196754, 171, "Shut That Door", "G", 7]
  ];
  function rawRecipe(i) {
    const [session18, seed, bpm, title, , key] = rawSets[i];
    return { ...sessionRecipe(6, { year: 1964 + i }), session18, seed, bpm, title, key: String(key), recording: "basement", garageCircuit: "starve", garageDepth: 100, garagePart: "low" };
  }
  var sides19 = [
    ["Red Light Running", 168, 4, 196605, "Twin guitars", "clean_twang_guitar", "fuzz"],
    ["Busy Being Gone", 133, 9, 196528, "Organ hook", "vox_combo_organ", "combo"],
    ["The Cellar Shakes", 147, 4, 196611, "Floor toms", "muted", "fuzz"],
    ["Last Car over the Bridge", 154, 9, 196506, "Surf noir", "vox_combo_organ", "clean"],
    ["Big Mouth Friday", 162, 7, 196421, "Tenor sax", "brass_sax_lead", "combo"],
    ["Bottle Full of Rain", 127, 4, 196525, "Harp and fuzz", "harmonica_chicago_amp", "fuzz"],
    ["Borrowed Boots", 139, 2, 196619, "Acoustic strut", "acoustic_plucked_string", "combo"],
    ["Your Porch Light", 112, 9, 196616, "Minor lament", "vox_combo_organ", "clean"],
    ["No Time to Knock", 184, 4, 196627, "Runaway riff", "clean_twang_guitar", "fuzz"],
    ["Tin Roof Army", 150, 2, 196629, "Electric banjo", "banjo_5string_mylar", "combo"]
  ];
  function sideRecipe(i) {
    const [title, bpm, key, seed, , , amp] = sides19[i];
    return { ...rawRecipe(0), title, bpm, key: String(key), seed, year: Math.floor(seed / 100), amp, session18: "cuts" + i, cab: "small", performance: 60 };
  }

  // src/drums19.js
  var shoes19 = [
    [[0, 3, 4, 5.5], [0, 1, 4, 7]],
    // dual fuzz
    [[0, 4], [0, 3.5, 4]],
    // dry organ
    [[0, 1.5, 4, 5], [0, 3, 4, 6.5]],
    // floor tom
    [[0, 2.5, 4, 5.5], [0, 1, 4, 5.5]],
    // surf
    [[0, 3, 4, 7], [0, 1.5, 4, 5]],
    // sax
    [[0, 4, 7], [0, 3, 5]],
    // harp
    [[0, 3.5, 5], [0, 1.5, 4, 7]],
    // tambourine
    [[0, 5], [0, 3, 5.5]],
    // half time
    [[0, 1, 4, 5], [0, 3, 4, 5]],
    // runaway
    [[0, 2, 4, 6], [0, 2, 4, 6, 7]]
    // march
  ];
  function drums19(s, id, r) {
    const out = s.drumEvents || (s.drumEvents = []);
    const start = s.muteUntil ?? 0, limit6 = Math.min(s.bars * 8, s.stopAt ?? Infinity);
    const opening2 = s.key === "intro", rush = s.key === "rave";
    const loud = rush || s.key === "solo" || s.key === "chorus";
    const skins = { s: "snare", h: "hightom", m: "midtom", l: "lowtom" };
    const pick = (bank2) => bank2[Math.floor(bank2.length * r())];
    const fillBank = id === 3 ? ["hhmmllss", "sshhmmll", "hmllhmll"] : id === 9 ? ["ss-sss-s", "ss-s-sss"] : id === 2 ? ["llmmlhml", "mlmlssss"] : ["s-shmlls", "ss-s", "sshmll", "shml", "ss-sss", "ssmm-l"];
    const signature = pick(fillBank);
    for (let bar = 0; bar < s.bars; bar++) {
      let hit3 = function(t, type, v) {
        const at3 = base + t, k = t + "/" + type;
        if (t < 0 || t >= 8 || at3 < start || at3 >= limit6 || occupied.has(k)) return;
        occupied.add(k);
        out.push({ step8: at3, type, velocity: Math.min(0.5, Math.max(0.15, v * (0.93 + 0.14 * r()))) });
      }, line2 = function(type, times, v) {
        for (const t of times) hit3(t, type, v);
      };
      var hit2 = hit3, line = line2;
      const base = 8 * bar, odd = bar % 2, final = bar === s.bars - 1;
      if (base >= limit6 || base + 8 <= start) continue;
      const occupied = /* @__PURE__ */ new Set();
      if (s.key === "outro" && final) {
        hit3(0, "kick", 0.5);
        hit3(0, "snare", 0.5);
        hit3(0, "crash", 0.43);
        continue;
      }
      if (opening2 && id === 0 && bar === 0) {
        [0, 1, 2, 2.68, 3.34, 4, 4.5, 5, 5.47, 5.92, 6.35, 6.76, 7.35].forEach((t, i) => hit3(t, "snare", 0.23 + i * 0.017 + (i % 3 === 0 ? 0.08 : 0)));
        line2("kick", [0, 4], 0.43);
        continue;
      }
      if (s.breakOnly) {
        line2("clap", odd ? [2, 5.5, 6] : [2, 6], 0.44);
        for (let t = 0; t < 8; t++) hit3(t, "tambourine", t % 2 ? 0.32 : 0.205);
        if (bar >= Math.floor(s.bars / 2)) {
          line2("lowtom", [0, 1.5, 3, 4, 5], 0.38);
          if (final) line2("snare", [6, 6.5, 7, 7.5], 0.45);
        }
        continue;
      }
      const next = base + 8 < limit6;
      const fill = limit6 >= base + 8 && (final && (!opening2 || id !== 1) || bar % 4 === 3 && next && r() < (loud ? 0.74 : 0.43)) ? r() < 0.55 ? signature : pick(fillBank) : "";
      const edge = 8 - fill.length * 0.5;
      const kicks = rush ? [0, 2, 4, 6] : shoes19[id][odd];
      line2("kick", kicks, 0.45);
      if (odd && loud && r() < 0.47) hit3(7.5, "kick", 0.32);
      const back = rush ? [1, 3, 5, 7] : id === 7 && !loud ? [4] : id === 9 ? [0, 2, 4, 6] : [2, 6];
      line2("snare", back.filter((t) => t < edge), 0.475);
      if (!odd && (!bar && loud || rush && bar % 4 === 0 || opening2 && id === 3)) hit3(0, "crash", 0.34);
      if (opening2 && id === 0 && bar === 1) hit3(0, "crash", 0.44);
      if ((id === 0 || id === 4 || id === 8) && odd && edge > 5) hit3(5.5, "snare", 0.21);
      if (id === 1 && odd && edge > 7) hit3(7, "rim", 0.18);
      if (id === 3 && odd && !loud && edge > 6) line2("snare", [5, 5.5], 0.31);
      if (id === 9) line2("snare", [1.5, 3, 3.5, 5.5, 7, 7.5].filter((t) => t < edge), 0.255);
      for (let t = 0; t < edge; t++) {
        const off = t % 2 === 1;
        if (id === 2 && !loud) {
          hit3(t, "lowtom", off ? 0.295 : 0.438);
          if (t === 3 && odd) hit3(3.5, "midtom", 0.32);
        } else if (id === 9) {
          hit3(t, off ? "lowtom" : "pedal_hat", off ? 0.35 : 0.2);
          if (loud && off) hit3(t, "ride", 0.214);
        } else if (id === 7 && !loud) {
          if (!off) hit3(t, "pedal_hat", 0.204);
          if (t === 3 || t === 7) hit3(t, "lowtom", 0.295);
        } else if (id === 1) {
          if (!off || loud) hit3(t, "hihat_closed", off ? 0.17 : 0.214);
        } else {
          hit3(t, loud || id === 3 || id === 4 ? "ride" : "hihat_closed", off ? 0.17 : 0.248);
          if (id === 4 && off && t % 4 === 3) hit3(t, "ride_bell", 0.193);
        }
        if (id === 6 || id === 5 && loud || rush) hit3(t, "tambourine", off ? 0.295 : 0.185);
        else if (id === 4 && off) hit3(t, "maracas", 0.248);
        else if (loud && t % 4 === 2) hit3(t, "tambourine", 0.266);
        if (rush && off) hit3(t + 0.5, "tambourine", 0.184);
      }
      for (let j = 0; j < fill.length; j++) if (fill[j] !== "-")
        hit3(edge + j * 0.5, skins[fill[j]], 0.32 + 0.155 * j / fill.length);
    }
    out.sort((a, b) => a.step8 - b.step8);
  }

  // src/answers19.js
  function answers19(s, id, r) {
    const events = s.compEvents || (s.compEvents = []);
    if (s.breakOnly) return;
    const intro = s.key === "intro", hook = s.key === "chorus", solo = s.key === "solo";
    const rave = s.key === "rave", bridge = s.key === "bridge", out = s.key === "outro";
    const near = (pc5, n) => pc5 + 12 * Math.round((n - pc5) / 12);
    const drone = near(s.chords[0][0], 66) + 7;
    const entry = s.muteUntil ?? 0, end = s.stopAt ?? s.bars * 8;
    const guitar2 = [0, 2, 6, 8, 9].includes(id);
    for (let b = 0; b < s.bars; b++) {
      const at3 = b * 8, odd = b % 2 === 1, turn2 = b % 4 === 3;
      if (at3 + 8 <= entry || at3 >= end) continue;
      const pc5 = s.chords[b][0], third = (s.chords[b][1] - pc5 + 12) % 12 === 3 ? 3 : 4;
      const low = near(pc5, 48), organ = near(pc5, 68), reed2 = near(pc5, id === 4 ? 58 : 68);
      const push = (t, p, d, v, muted = false, upstroke = false) => {
        const step8 = at3 + t, duration8 = Math.min(d, end - step8, 8 - t);
        if (step8 < entry || duration8 <= 0) return;
        const chordMidis = Array.isArray(p) ? [...new Set(p)] : [p];
        const strumMs = guitar2 ? Math.round((muted ? 6 : 10) + r() * 6) : 1;
        events.push({ step8, duration8, chordMidis, velocity: v, strumMs, upstroke, muted });
      };
      const line = (base, stamps, intervals3, v, gate = 0.79) => {
        stamps.forEach((t, j) => {
          const space = (stamps[j + 1] ?? 8) - t;
          push(t, base + intervals3[j % intervals3.length], Math.min(2.65, space * gate), v - (j % 2 ? 9e-3 : 0));
        });
      };
      const fifth = [low, low + 7], open = [low, low + 7, low + 12, low + 12 + third];
      if (out) {
        if (b === 0) push(0, guitar2 ? id === 9 ? [low + 12, low + 19, drone] : fifth : id === 4 || id === 5 ? reed2 : [organ, organ + 7], id === 3 ? 5.4 : 1.55, guitar2 ? 0.24 : 0.26);
        continue;
      }
      switch (id) {
        case 0: {
          const strokes = hook || rave ? [0, 1, 2, 3, 4, 5, 6, 7] : odd ? [0, 1, 2.5, 4, 6, 7] : [0, 2, 3, 4, 5.5, 6];
          for (const t of strokes) {
            const rake = !hook && t % 2 !== 0;
            push(t, hook && t % 4 === 0 ? [...fifth, low + 12] : fifth, rake ? 0.54 : t === 0 && !odd && !rave ? 1.67 : 0.83, rake ? 0.205 : 0.247, rake, rake && t % 1 === 0);
          }
          break;
        }
        case 1: {
          const pin = s.hook[0], reply = s.hook.find((x) => x !== pin) ?? pin + 2;
          const notes = turn2 || solo && odd ? [pin, pin, reply, s.hook[2], s.hook[3], reply, pin] : [pin, pin, reply, pin, reply, pin, reply];
          if (bridge) push(0, [organ, organ + 7], 7.6, 0.205);
          else line(organ, solo ? [0, 0.5, 1, 2, 2.5, 3, 4, 5, 6, 7] : [0, 1, 2.5, 3, 4, 5.5, 7], notes, hook ? 0.25 : 0.236, 0.72);
          break;
        }
        case 2:
          if (hook || solo || rave) {
            for (const t of [0, 2, 4, 5, 6]) push(t, fifth, t === 0 ? 1.7 : 0.82, 0.234, t === 5);
          } else if (odd || bridge) {
            push(2, [low + 7, low + 12], 0.59, 0.218, true, true);
            push(6, fifth, turn2 ? 1.65 : 0.7, 0.247);
          }
          break;
        case 3:
          if (hook || rave) line(organ, [0, 1, 2, 3, 4, 6], [7, 8, 7, third, 2, 0], 0.225, 0.88);
          else if (turn2 && !solo) line(organ, [0, 2, 4, 6], [7, 6, 5, third], 0.216, 0.92);
          else {
            push(0, [organ, organ + third, organ + 8], 3.3, 0.201);
            push(4, [organ, organ + third, organ + 7], 3.55, 0.209);
          }
          break;
        case 4:
          if (solo || rave) {
            if (turn2) line(reed2, [0, 1, 1.5, 2, 3.5, 4, 5, 6], [12, 10, 7, 6, 5, 3, 0, -5], 0.272);
            else if (odd) line(reed2, [0, 1, 1.5, 2, 3, 4, 4.5, 5], [7, 7, 10, 12, 12, 10, 11, 12], 0.271, 0.93);
            else line(reed2, [0, 1, 2, 4, 5.5, 6], [0, 0, -5, 0, 3, 4], 0.274, 0.82);
          } else if (odd) {
            line(reed2, hook ? [0, 1, 2, 4, 5, 6] : [2, 3, 4, 4.5, 5], [0, 0, 3, 4, 7, 0], 0.27, 0.76);
          } else if (hook) push(0, reed2, 1.17, 0.265);
          break;
        case 5:
          if (rave && !odd) break;
          if (rave || solo) {
            if (odd) line(reed2, [0, 0.5, 1, 2, 3, 3.5, 4, 5, 6, 6.5], [6, 7, 10, 7, 6, 5, 3, 0, 3, 4], 0.272, 0.87);
            else line(reed2, [0, 0.5, 1, 2, 4, 4.5, 5], [3, 4, 7, 10, 6, 7, 7], 0.265, 0.94);
          } else if (odd) {
            if (turn2) line(reed2, [1, 2, 3.5, 4, 5, 6], [10, 7, 6, 5, 3, 0], 0.272, 0.87);
            else line(reed2, [3, 3.5, 4, 6], [3, 4, 7, 5], 0.26, 0.94);
          } else if (intro && b === 0) line(reed2, [0, 0.5, 1], [3, 4, 7], 0.26, 0.94);
          break;
        case 6: {
          const strokes = hook || rave ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 2, 3, 4.5, 6, 7];
          for (const t of strokes) {
            const up = t % 2 !== 0;
            const mute = up && !hook && (t === 3 || r() < 0.52);
            push(t, t === 0 && !hook ? low : up ? open.slice(1) : open, mute ? 0.57 : t === 0 && !hook ? 1.57 : 0.89, up ? 0.219 : 0.266, mute, up);
          }
          break;
        }
        case 7:
          if (solo || rave) {
            if (odd) line(organ, [0, 0.5, 1, 2.5, 3, 4, 5, 6], [7, 8, 7, 5, third, 2, 0, 7], 0.252, 0.9);
            else line(organ, [0, 2.5, 3, 3.5, 4, 7], [12, 10, 11, 12, 12, 10], 0.25, 0.95);
          } else if (hook) {
            for (const t of [0, 1.5, 3, 4, 6]) push(t, [organ, organ + third, organ + 7], t === 4 ? 1.3 : 0.72, 0.225);
          } else {
            push(0, [organ - 12, organ - 5, organ + third], odd ? 4.85 : 7.65, 0.21);
            if (odd) line(organ, [5, 6, 7], [7, 5, third], 0.221);
          }
          break;
        case 8:
          for (const t of hook || rave ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1.5, 2, 4, 5, 6.5]) {
            const slash = turn2 && t >= 5;
            push(t, slash ? [low + 1, low + 8] : fifth, t % 2 === 0 ? 0.77 : 0.45, 0.24, t % 2 !== 0 && !hook, t % 2 === 1);
          }
          break;
        case 9: {
          const home = near(pc5, 59);
          for (const t of bridge ? [0, 2, 4, 6] : [0, 1, 2, 3, 4, 5, 6, 7]) {
            const scrape = t % 2 === 1;
            if (scrape) push(t, drone, 0.58, 0.228, false, true);
            else push(t, [home, home + 7, drone], 0.72, 0.26);
            if ((solo || rave) && scrape) push(t + 0.5, home + (turn2 ? 6 : 7), 0.35, 0.226);
          }
          break;
        }
      }
    }
  }

  // src/studies.js
  var pc2 = (n) => (n + 120) % 12;
  var names = "C Db D Eb E F Gb G Ab A Bb B".split(" ");
  var nearest = (pitch, target) => pitch + 12 * Math.round((target - pitch) / 12);
  var choose = (r, a) => a[Math.floor(r() * a.length)];
  var intervals = { "": [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], dim: [0, 3, 6, 9], 6: [0, 4, 7, 9] };
  function harmony(s, root, type = "") {
    const notes = intervals[type].map((i) => pc2(root + i));
    s.chords.push(notes);
    s.chordNames.push(names[pc2(root)] + type);
    return notes;
  }
  function note(s, t, m, d, v = 0.29) {
    const a = s.leadEvents, prev = a.at(-1);
    if (prev && prev.step8 + prev.duration8 > t) prev.duration8 = Math.min(prev.duration8, t - prev.step8);
    a.push({ step8: t, midi: m, duration8: Math.min(d, s.gridEighths - t), velocity: v, prevMidi: prev?.midi, legato: !!prev && Math.abs(prev.midi - m) <= 2, sustained: d >= 2 });
  }
  function comp(s, t, notes, d, v = 0.2, strumMs = 1) {
    s.compEvents.push({ step8: t, chordMidis: notes, duration8: Math.min(d, s.gridEighths - t), velocity: v, strumMs, upstroke: t % 2 !== 0 });
  }
  function bass(s, t, m, d, v = 0.3) {
    s.bassEvents.push({ step8: t, midi: m, duration8: Math.min(d, s.gridEighths - t), velocity: v });
  }
  function hit(s, t, type, velocity) {
    s.drumEvents.push({ step8: t, type, velocity });
  }
  var cards = {
    I: [0, ""],
    i: [0, "m"],
    one: [0, "6"],
    I7: [0, "7"],
    ii: [2, "m7"],
    II: [2, "7"],
    III: [4, "7"],
    IV: [5, ""],
    iv: [5, "m"],
    V: [7, "7"],
    VI: [9, "7"],
    vi: [9, "m"],
    dim: [6, "dim"],
    lift: [1, "dim"],
    flat: [10, "7"],
    bVI: [8, ""],
    bIII: [3, ""],
    vii: [11, "dim"]
  };
  var charts = {
    A: ["I I7 IV dim I VI II V", "I lift ii V I III vi V", "I VI II V I I7 IV V"],
    B: ["vi III vi I7 IV iv II V", "IV dim I VI ii VI II V", "III vi II V I VI ii V"],
    C: ["one I7 IV iv I VI ii V", "I V I I7 IV dim I V", "one lift ii V I vi II V"],
    D: ["IV dim I VI II V I V", "I III vi I7 IV iv I V", "I VI II V IV dim I V"],
    M: ["i V i I7 iv i bVI V", "i vii i III iv bVI II V", "i iv V i bIII bVI iv V"]
  };
  var patterns = [
    [0, 1.5, 3, 4, 5.5, 7],
    [0, 0.5, 1.5, 2.5, 3, 4.5, 6, 7],
    [0.5, 1, 2.5, 3, 4.5, 5, 6.5, 7],
    [0, 1, 1.5, 3, 4, 5, 5.5, 7],
    [0, 1.5, 2, 3.5, 4, 5.5, 6, 7.5],
    [0, 0.5, 1, 2, 3.5, 4, 5, 6.5],
    [0.5, 2, 3.5, 5, 6, 7],
    [0, 1.5, 3, 4.5, 6, 7.5],
    [0, 1, 2.5, 4, 5, 6.5]
  ];
  function piano(s, key, section, repeat, last, kind, theme, r, spec, h, g) {
    const dark = kind === "wistful" && "IAB".includes(section);
    const tender = dark || section === "C";
    const center = pc2(key + ("CD".includes(section) ? 5 : 0) + (kind === "wistful" && section === "B" ? 3 : 0));
    const minor = dark && section !== "B", home = minor ? "i" : "I";
    const chart = section === "I" ? ["II", "V"] : choose(h, charts[minor ? "M" : section]).split(" ");
    if (section !== "I") {
      chart[6] = "V";
      chart[7] = home;
    }
    const motif = choose(theme, [[0, 2, 1, 0, 1, 2, 1, 0], [2, 1, 0, 1, 2, 0, 1, 2], [1, 2, 1, 2, 0, 1, 0, 2], [0, 1, 0, 2, 1, 0, 1, 2], [2, 0, 1, 2, 2, 1, 0, 1]]);
    const contour = choose(theme, [[0, 3, 0, -3, 4, 1, -2, 0], [2, -1, 3, 0, 5, 2, 0, -3], [-2, 2, 5, 3, 0, 4, 1, 0]]);
    const detail = (spec.complexity ?? 55) / 100;
    const grid = [choose(g, patterns.slice(tender ? 5 : 0)), choose(g, patterns), choose(g, patterns)];
    const register = choose(theme, [69, 71, 73, 75]) + (section === "D" ? 2 : 0);
    const lift = kind === "brisk" ? 1.05 : tender ? 0.87 : 1;
    for (let b = 0; b < s.bars; b++) {
      const start = b * 8, [delta, type] = cards[chart[b]], root = pc2(center + delta), c = harmony(s, root, type);
      const ending = b === s.bars - 1 && section !== "I";
      const lo = nearest(root, 39), mid = c.map((x) => nearest(x, 56)).sort((a, b2) => a - b2);
      const punch = mid.length === 4 ? mid.filter((x) => pc2(x) !== c[2]) : mid;
      const heel = b % 2 === 0 || r() < 0.6 ? nearest(c[2], 42) : lo + 12;
      bass(s, start, lo, 1.38, 0.32 * lift);
      if (!ending || !last) {
        bass(s, start + 4, heel, 1.25, 0.284 * lift);
        comp(s, start + 2, punch, 1.03, 0.199 * lift);
        if (!ending || repeat === 0) comp(s, start + 6, punch, 0.88, 0.183 * lift);
      }
      if (ending && last) {
        comp(s, start, [lo + 12, ...punch], 2.4, 0.24);
        bass(s, start + 4, lo, 3.6, 0.39);
        comp(s, start + 4, punch, 3.8, 0.26);
        note(s, start, nearest(c[2], 74), 1.48, 0.34);
        note(s, start + 2, nearest(c[1], 70), 1.25);
        note(s, start + 4, nearest(root, 78), 3.8, 0.36);
        continue;
      }
      if (ending) {
        note(s, start, nearest(root, 73), 2.5, 0.34);
        note(s, start + 3, nearest(c[2], 70), 1.1, 0.25);
        const next = nearest(center, 73);
        [next - 3, next - 2, next - 1].forEach((m, j) => note(s, start + 5 + j, m, 0.89, 0.245));
        continue;
      }
      let times = grid[b % 4 === 3 ? 2 : b % 2];
      if (section === "I") times = b === 0 ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 4, 5.5, 6, 6.5, 7, 7.5];
      if (b === 6) times = [0, 1, 1.5, 2.5, 3.5, 4.5, 5, 5.5, 6, 6.5, 7, 7.5];
      if ((b === 3 || b === 5) && detail > 0.35 && (!tender || repeat)) times = [0, 1.5, 3, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5];
      if (spec.arrangementFlavor === "sparse") times = times.filter((_, i) => i % 2 === 0);
      const top = register + contour[b] + (repeat && b === 5 ? 4 : 0);
      for (let j = 0; j < times.length; j++) {
        const t = times[j], step = start + t, gap = (times[j + 1] ?? 8) - t;
        const idx = motif[(j + (b % 4 === 3 ? 2 : 0)) % motif.length];
        let pitch = nearest(c[idx], top);
        if (b === 6 && t >= 5) pitch = nearest(center, 74) - Math.round((8 - t) * 2);
        else if (b === 3 && t >= 4) pitch = nearest(c[(j + 1) % 3], top + 4 - Math.floor(t - 4) * 2);
        else if (t % 1 && r() < 0.33) pitch = nearest(c[motif[(j + 1) % 8]], top) - 1;
        if (repeat && b % 2 && t === 0 && pitch < 74) pitch += 12;
        const previous2 = s.leadEvents.at(-1)?.midi;
        if (previous2 && j && b !== 6) {
          const alt = nearest(pc2(pitch), previous2);
          if (Math.abs(pitch - previous2) > 7 && alt >= 62 && alt <= 84) pitch = alt;
          if (pitch === previous2 && gap < 1.6) pitch += minor ? -1 : 2;
          if (j === 1 && gap <= 1.5 && Math.abs(pitch - previous2) > 3) pitch = previous2 + Math.sign(pitch - previous2) * (minor ? 1 : 2);
        }
        const emphasized = t % 2 !== 0 && gap >= 1;
        const v = lift * (emphasized ? 0.334 : t % 1 ? 0.238 : 0.285) * (1 + 0.05 * (b % 4));
        if (gap > 1 && r() < detail * 0.36 && t >= 1 && times[j - 1] <= t - 1) {
          const prev = s.leadEvents.at(-1);
          if (prev) prev.duration8 = Math.min(prev.duration8, step - 0.25 - prev.step8);
          note(s, step - 0.25, pitch - 1, 0.23, v * 0.65);
        }
        note(s, step, pitch, gap * (emphasized || tender ? 1 : 0.87), v);
        if (t % 2 !== 0 && r() < detail * (repeat ? 0.9 : 0.48)) {
          const below = Math.max(...c.map((x) => nearest(x, pitch - 6)).filter((x) => x <= pitch - 3));
          if (below >= 61) comp(s, step, [below], gap * 0.89, 0.149);
        }
      }
    }
  }
  function cellar(s, key, part, repeat, last, kind, theme, r, spec, h, g) {
    const chorus = part === "C", breakdown = part === "X", instrumental = part === "S", organ = kind === "organ", harp = kind === "harp", sax = kind === "sax";
    const chant = choose(theme, [[7, 7, 10, 7, 5, 3, 0], [12, 12, 10, 7, 10, 5, 3], [3, 4, 7, 7, 10, 7, 5], [10, 7, 5, 7, 3, 0, 0], [7, 10, 12, 10, 12, 7, 3]]);
    const riff2 = choose(theme, [[0, 0, 3, 5, 3, 0, -2, 0], [0, 7, 5, 3, 0, 3, 4, 7], [0, 3, 0, 5, 6, 7, 5, 3], [0, 0, -2, 3, 0, 5, 3, 0], [0, 3, 4, 7, 0, 10, 7, 5]]);
    const pulses3 = choose(g, [[0, 1, 2.5, 3, 4, 6, 7], [0, 1.5, 3, 4, 5, 6.5], [0, 2, 3, 4, 4.5, 6, 7], [0, 0.5, 2, 3.5, 4, 5.5, 7]]);
    const cycle = chorus ? choose(h, [[5, 10, 0, 0, 5, 5, 7, 7], [0, 10, 5, 0, 3, 5, 7, 7], [5, 3, 0, 0, 10, 5, 0, 7]]) : part === "V" || instrumental ? choose(h, [[0, 0, 0, 0, 5, 5, 0, 0, 7, 5, 0, 7], [0, 0, 10, 0, 5, 5, 0, 0, 3, 5, 0, 7], [0, 5, 0, 0, 5, 5, 0, 0, 7, 10, 5, 7]]) : [0, 0, 0, 0, 0, 5, 0, 7];
    const hook = choose(g, [[0, 1, 2, 3.5, 4, 5.5, 6], [0.5, 1.5, 2, 3, 4, 5, 6.5], [0, 1, 1.5, 3, 4.5, 5, 6]]);
    const low = nearest(key, 42), home = nearest(key, organ ? 69 : sax ? 60 : 65);
    const busy = spec.arrangementFlavor === "drive", lean = spec.arrangementFlavor === "sparse";
    for (let b = 0; b < s.bars; b++) {
      const at3 = b * 8, stop = last && b === s.bars - 1, turn2 = b % 4 === 3;
      const d = stop ? 0 : cycle[b % cycle.length], root = pc2(key + d);
      const fifth = nearest(root, 48), bottom = nearest(root, 40);
      harmony(s, root, d === 3 || d === 10 ? "" : "7");
      if (stop) {
        hit(s, at3, "kick", 0.53);
        hit(s, at3, "crash", 0.41);
        hit(s, at3, "snare", 0.45);
        bass(s, at3, low, 5, 0.39);
        comp(s, at3, [fifth, fifth + 7, fifth + 12], 6.5, 0.24, 11);
        note(s, at3, home + 12, 7.25, 0.36);
        continue;
      }
      const thin = breakdown && b < s.bars - 2;
      const cut = turn2 && (part === "V" || chorus || breakdown);
      const edge = cut ? 5 : 8;
      const fill = (instrumental || breakdown || turn2) && b % 2 === 1;
      if (!thin || b % 2 === 0) hit(s, at3, "kick", 0.48);
      if (!thin) {
        for (const t of [2, 6]) if (t < edge) {
          hit(s, at3 + t, "snare", 0.445);
          if (chorus || organ || busy) hit(s, at3 + t, "tambourine", 0.205);
        }
        for (const t of busy || chorus ? [3, 4, 5.5] : [4, 6.5]) if (t < edge) hit(s, at3 + t, "kick", 0.365);
        if (b === 0 && part !== "V") hit(s, at3, "crash", 0.32);
        for (let j = 0; j < edge; j++) if (!(fill && j >= 6)) hit(s, at3 + j, instrumental ? "ride" : "hihat_closed", j % 2 ? 0.135 : 0.22);
        if (fill && !cut) [6, 6.5, 7, 7.5].forEach((t, i) => hit(s, at3 + t, ["snare", "snare", "midtom", "lowtom"][i], 0.28 + 0.034 * i));
        if (cut && b === s.bars - 1) hit(s, at3 + 7.5, "snare", 0.255);
      } else for (const t of [2, 6]) hit(s, at3 + t, "tambourine", 0.16);
      const line = organ ? [0, 0, 7, 10, 0, 0, 3, 5] : [0, 0, 7, 7, 0, 3, 4, 7];
      for (let j = 0; j < edge; j++) {
        if ((thin || lean) && j % 2) continue;
        const n = thin ? 0 : !chorus && !instrumental && b % 2 === 0 ? riff2[j] : line[j];
        bass(s, at3 + j, bottom + n, thin ? 1.58 : 0.91, j % 2 ? 0.255 : 0.318);
      }
      const strokes = thin ? [0, 4] : organ || harp || sax ? pulses3 : [0, 2.5, 4, 6.5];
      for (let i = 0; i < strokes.length; i++) {
        const t = strokes[i];
        if (t >= edge || lean && i % 2) continue;
        const n = fifth + (chorus || thin ? 0 : riff2[i % 8]);
        const chord2 = kind === "fuzz" ? [fifth + 12, fifth + 16, fifth + 22] : chorus || thin ? [fifth, fifth + 7] : i % 3 === 0 ? [n, n + 7] : [n];
        comp(s, at3 + t, chord2, Math.min(edge - t, thin ? 3.4 : kind === "fuzz" ? 1.13 : 0.89), kind === "fuzz" ? 0.157 : 0.217, kind === "fuzz" ? 1 : 8);
      }
      let times = chorus ? hook : organ ? [0, 1, 2.5, 3, 4, 5, 6.5, 7] : pulses3;
      let pitches = chorus ? chant : riff2;
      if (!chorus && !organ && b % 2 === 0 && part === "V") {
        times = [0, 1.5, 3, 4];
        pitches = chant;
      }
      if (organ && b % 2 && !chorus) pitches = [7, 5, 3, 5, 7, 10, 7, 5];
      if (thin) {
        times = [0, 3.5, 5];
        pitches = [7, 10, 12];
      }
      if (instrumental || !chorus && turn2) {
        times = turn2 ? [0, 1, 2, 3, 4, 5.5, 6, 7] : [0, 0.5, 1, 2, 2.5, 3.5, 4, 5, 6, 6.5, 7];
        pitches = choose(r, [[0, 3, 4, 7, 10, 12, 10, 7, 6, 5, 3], [7, 7, 10, 12, 15, 12, 10, 7, 5, 3, 0], [12, 10, 7, 10, 7, 5, 6, 7, 5, 3, 0]]);
      }
      if (chorus && b % 2) {
        times = [0, 2, 3, 4];
        pitches = [7, 5, 3, 0];
      }
      if (part === "I" && b === 0 && kind !== "fuzz") continue;
      const answer = part === "V" && b % 2 === 1 && !organ;
      if (answer && !turn2) times = harp ? [2.5, 3, 4, 5.5] : [1, 2, 3.5, 4, 6];
      for (let j = 0; j < times.length; j++) {
        const t = times[j];
        let n = pitches[j % pitches.length];
        if (j === times.length - 1 && b % 2 && !chorus) n = r() < 0.5 ? 0 : 7;
        if (repeat && turn2 && j === 2) n += 3;
        const transpose = chorus ? 0 : d === 10 ? -2 : d;
        let m = home + n + transpose;
        if (m > 83) m -= 12;
        if (organ && j && Math.abs(m - s.leadEvents.at(-1).midi) > 7) m = nearest(pc2(m), s.leadEvents.at(-1).midi);
        if (m < 57 && organ) m += 12;
        const lowFuzz = kind === "fuzz" && spec.garagePart !== "original";
        if (lowFuzz && !instrumental) m -= 12;
        const gap = (times[j + 1] ?? 8) - t;
        const gate = lowFuzz && !instrumental ? 0.965 : thin || gap > 1.5 ? 0.97 : organ ? 0.73 : harp ? 0.92 : 0.77;
        note(s, at3 + t, m, gap * gate, (chorus ? 0.32 : 0.289) * (j % 2 ? 0.89 : 1) * (sax ? 1.09 : 1));
      }
    }
  }
  function study(spec, seed, dna, tonic, hash, rng) {
    const rag = spec.primaryStyleId === "ragtime", garage = spec.primaryStyleId === "garage_punk_60s";
    if (!spec.session18 || spec.session18 === "classic" || !rag && !garage || spec.structure !== "auto" || spec.meter !== "4/4" || spec.blendStyleId || spec.mode && spec.mode !== "auto") return;
    if (garage && /^cuts[0-9]$/.test(spec.session18)) {
      const id = Number(spec.session18.slice(-1));
      return cuts19(spec, id, seed, dna, spec.key != null && spec.key !== "auto" ? tonic : sides19[id][2], hash, rng);
    }
    if (garage && ["trash", "bounce", "minorDrop", "twoChord"].includes(spec.session18)) {
      const k = spec.key != null && spec.key !== "auto" ? tonic : choose(rng(hash(seed + "/rawKey")), [4, 9, 7, 2]);
      return basement185(spec, seed, dna, k, hash, rng);
    }
    const kinds = rag ? ["brisk", "concert", "wistful"] : ["harp", "organ", "sax", "fuzz"];
    const single = garage && ["stomp", "sneer", "haze"].includes(spec.session18);
    const duo = garage && ["keysFirst", "trade", "axeFirst"].includes(spec.session18);
    const kind = single ? "fuzz" : duo ? "organ" : kinds.includes(spec.session18) ? spec.session18 : choose(rng(hash(seed + "/seat")), kinds);
    const key = spec.key != null && spec.key !== "auto" ? tonic : choose(rng(hash(seed + "/key")), rag ? [0, 5, 7, 10, 3, 8] : [4, 9, 2, 7, 0]);
    if (rag) {
      dna.lead = dna.comp = dna.bass = kind === "brisk" ? "upright_tack_piano" : "grand";
      dna.swing = kind === "brisk" ? 0.065 : 0.022;
      dna.room = "none";
    } else {
      dna.lead = { harp: "harmonica_chicago_amp", organ: "vox_combo_organ", sax: "brass_sax_lead", fuzz: "clean_twang_guitar" }[kind];
      dna.comp = kind === "fuzz" ? "vox_combo_organ" : "clean_twang_guitar";
      dna.gesture = "plain";
      dna.swing = kind === "sax" ? 0.16 : kind === "harp" ? 0.095 : 0.024;
    }
    if (single) dna.swing = { stomp: 0.023, sneer: 0.16, haze: 0.065 }[spec.session18];
    const form = single ? { stomp: "IVCVCSICF", sneer: "IVCVCISCF", haze: "IVCVXSCF" }[spec.session18] : rag ? choose(rng(hash(seed + "/form")), kind === "concert" ? ["IAABBACCDD", "IAABBACDD"] : kind === "brisk" ? ["IAABBACC", "IAABACCD"] : ["IAABBACCA", "IAABACCA"]) : choose(rng(hash(seed + "/form")), ["IVCVCXSCF", "IVCVCXCF", "IVCVCSXCF"]);
    const title = rag ? { I: "Introduction", A: "A strain", B: "B strain", C: "Trio", D: "Final strain" } : { I: "Riff", V: "Verse", C: "Hook", X: "Feedback break", S: "Blues solo", F: "Tag" };
    const seen = {}, sections2 = [];
    for (const [index, part] of [...form].entries()) {
      const bars = single ? { I: index > 0 ? 2 : 4, V: spec.session18 === "sneer" ? 12 : 8, C: 8, S: 8, X: 8, F: 4 }[part] : rag ? part === "I" ? 2 : 8 : { I: 4, V: 12, C: 8, X: 4, S: 8, F: 4 }[part];
      const repeat = seen[part] || 0;
      seen[part] = repeat + 1;
      const sectionSeed = spec.sectionSeeds?.[index] ?? hash(seed + "/study/" + index);
      const s = { name: title[part] + (repeat ? " \xB7 " + (repeat + 1) : ""), index, key: rag ? part : { I: "intro", V: "verse", C: "chorus", X: "bridge", S: "solo", F: "outro" }[part], seed: sectionSeed, bars, eighthsPerBar: 8, gridEighths: bars * 8, texture: kind, energy: part === "X" ? 0.4 : part === "C" ? 0.96 : 0.78, figure: rag ? "Alternating piano stride" : "Blues riff and response", chords: [], chordNames: [], leadEvents: [], bassEvents: [], drumEvents: [], compEvents: [] };
      const group = seed + "/" + kind + "/" + part;
      const gen = (label) => rng(hash(group + "/" + label));
      const reroll = sectionSeed !== hash(seed + "/study/" + index) ? sectionSeed : "";
      if (single) single184(s, key, part, repeat, spec.session18, seed, spec, hash, rng, reroll);
      else (rag ? piano : cellar)(s, key, part, repeat, index === form.length - 1, kind, gen("notes" + spec.melodyVariation + reroll), rng(sectionSeed), spec, gen("chords" + spec.harmonyVariation), gen("groove" + spec.grooveVariation));
      if (duo) duo183(s, spec.session18, repeat);
      s.compEvents.sort((a, b) => a.step8 - b.step8);
      s.drumEvents.sort((a, b) => a.step8 - b.step8);
      sections2.push(s);
    }
    if (duo) {
      dna.lead = "clean_twang_guitar";
      dna.comp = "vox_combo_organ";
    }
    return { kind: duo ? "fuzz" : kind, sections: sections2, key };
  }
  function duo183(s, mode, repeat) {
    const melody = s.leadEvents, stabs = s.compEvents;
    s.leadEvents = [];
    s.compEvents = [];
    const keys2 = mode === "keysFirst", trade = mode === "trade";
    const hook = s.key === "chorus", solo = s.key === "solo", breakdown = s.key === "bridge";
    for (let b = 0; b < s.bars; b++) {
      const at3 = b * 8, here = (e) => e.step8 >= at3 && e.step8 < at3 + 8;
      const line = melody.filter(here), back = stabs.filter(here);
      const root = nearest(s.chords[b][0], 47);
      const guitarTurn = !line.length || breakdown || solo && b < 4 || !hook && (trade ? (b + repeat) % 2 === 0 : keys2 ? b % 4 === 3 : b % 4 !== 2);
      if (guitarTurn) {
        const phrase = breakdown ? [[0, 0, 3.6], [4, 10, 1], [5, 12, 2.8]] : b % 2 ? [[0, 0, 1.4], [1.5, 3, 0.48], [2, 4, 1.8], [4, 7, 1.3], [5.5, 5, 0.48], [6, 3, 1.6]] : [[0, 0, 1.8], [2, 0, 0.6], [3, 7, 0.8], [4, 10, 1.35], [5.5, 7, 0.48], [6, 0, 1.7]];
        if (solo && line.length) for (const e of line) note(s, e.step8, e.midi, e.duration8, 0.29);
        else for (const [t, n, d] of phrase) note(s, at3 + t, root + n, d, 0.29);
        if (line.length && !breakdown && !solo) {
          for (const e of line) if (e.step8 >= at3 + 4) comp(s, e.step8, [e.midi], e.duration8, 0.244);
        } else if (b % 2 || !breakdown) comp(s, at3 + 2, [root + 16, root + 22], breakdown ? 5.7 : 1.7, 0.176);
      } else {
        for (const e of line) comp(s, e.step8, [e.midi], e.duration8, 0.248);
        if (keys2 && !hook) {
          for (const e of back) if (e.step8 < at3 + 3 || e.step8 >= at3 + 6) note(s, e.step8, e.chordMidis[0], e.duration8, 0.24);
        } else {
          note(s, at3, root, hook ? 2.65 : 1.6, 0.274);
          if (!trade || hook) note(s, at3 + 3.5, root + 7, 0.48, 0.238);
          note(s, at3 + 4, root + (b % 2 ? 3 : 0), b % 2 ? 1.25 : 2.85, 0.262);
          if (b % 2) note(s, at3 + 6, root, 1.75, 0.273);
        }
      }
    }
  }
  function single184(s, key, part, repeat, design, seed, spec, hash, rng, reroll) {
    const fast = design === "stomp", psych = design === "haze", keys2 = design === "sneer";
    const stream2 = (id, n) => rng(hash([seed, design, id, n || 0, reroll].join("/")));
    const melody = stream2("riff", spec.melodyVariation), pocket2 = stream2("time", spec.grooveVariation);
    const chords = stream2("changes", spec.harmonyVariation), roll = rng(s.seed);
    const riff2 = choose(melody, fast ? [[0, 0, 3, 4, 7, 6, 5, 3], [0, 7, 0, 10, 7, 3, 4, 0], [0, 3, 5, 6, 7, 5, 3, 0]] : keys2 ? [[0, 0, 3, 5, 3, 0, -2, 0], [0, 3, 4, 7, 0, 10, 7, 5], [0, 7, 5, 3, 0, 3, 4, 7]] : [[0, 0, 10, 7, 6, 5, 3, 0], [0, 3, 0, 6, 5, 3, 0, -2], [0, 7, 10, 12, 10, 7, 6, 5]]);
    const chant = choose(melody, [[7, 7, 10, 7, 3, 0], [12, 12, 10, 7, 5, 3], [3, 4, 7, 10, 7, 0], [10, 10, 12, 10, 7, 3]]);
    const hits = choose(pocket2, fast ? [[0, 1, 2.5, 3, 4, 6, 7], [0, 1.5, 2, 3, 4.5, 6]] : keys2 ? [[0, 1.5, 3, 4, 6.5], [0, 2, 3, 4.5, 6, 7]] : [[0, 2.5, 3, 4, 5.5, 7], [0, 1, 3, 4.5, 6]]);
    const changes = choose(chords, fast ? [[0, 0, 3, 5, 0, 0, 10, 5], [0, 0, 5, 3, 0, 0, 10, 7]] : keys2 ? [[0, 0, 0, 0, 5, 5, 0, 0, 7, 5, 0, 7], [0, 0, 10, 0, 5, 5, 0, 0, 3, 5, 0, 7]] : [[0, 0, 10, 0, 0, 3, 5, 0], [0, 10, 0, 10, 0, 5, 3, 0]]);
    const refrain = choose(chords, [[5, 10, 0, 0, 5, 3, 7, 7], [0, 10, 5, 0, 3, 5, 0, 7], [0, 3, 5, 0, 10, 5, 7, 7]]);
    const chorus = part === "C", intro = part === "I", solo = part === "S", trip = part === "X";
    const rootBass = nearest(key, 39);
    s.stops = [];
    s.fills = [];
    for (let b = 0; b < s.bars; b++) {
      const at3 = b * 8, end = b === s.bars - 1, last = part === "F" && end;
      const change = last ? 0 : trip ? [0, 0, 3, 0, 0, 10, 5, 7][b] : chorus ? refrain[b % 8] : intro || part === "F" ? 0 : changes[b % changes.length];
      const root = pc2(key + change), g = nearest(root, 49), o = nearest(root, 67), lo = nearest(root, 39);
      harmony(s, root, trip ? "m7" : [3, 10].includes(change) ? "" : "7");
      const drum = (t, name, v) => hit(s, at3 + t, name, v);
      if (last) {
        drum(0, "kick", 0.55);
        drum(0, "crash", 0.4);
        drum(0, "snare", 0.48);
        bass(s, at3, rootBass, 6, 0.39);
        note(s, at3, g, 6.8, 0.35);
        comp(s, at3, [o, o + 4, o + 10], 5.7, 0.22);
        continue;
      }
      const stop = part === "V" && end || fast && intro && end || chorus && b === 3 || trip && end;
      const cut = stop ? trip ? 1 : chorus ? 3 : fast ? 2 : 4 : 8;
      if (stop) s.stops.push({ from: at3 + cut, to: at3 + 8 });
      const fill = !stop && (end || (b + 1) % 4 === 0 && roll() < 0.8 || solo && b % 2 === 1);
      const lead = (t, n, d, v = 0.3) => {
        if (t < cut) note(s, at3 + t, n, Math.min(cut - t, d), v);
      };
      const organ = (t, ns, d, v = 0.236) => {
        if (t < cut) comp(s, at3 + t, ns, Math.min(cut - t, d), v);
      };
      const low = (t, n, d) => {
        if (t < cut) bass(s, at3 + t, n, Math.min(cut - t, d), 0.32);
      };
      if (trip) {
        low(0, rootBass, 6.9);
        lead(0, g + (b % 2 ? 12 : 7), 6.8);
        organ(0, [o, o + 3], 3.6, 0.175);
        organ(4, [o + 7, nearest(key, 72) + 7 - b], 3.5, 0.17);
        drum(0, "kick", 0.41);
        if (!end) {
          drum(2, "lowtom", 0.32);
          drum(4, "tambourine", 0.23);
          if (b > 2) drum(6, "snare", 0.4);
        }
      } else {
        const launch = intro && b === 0;
        const accent = fast ? [0, 1, 4, 5.5] : keys2 ? [0, 3, 4, 6.5] : [0, 3.5, 5];
        if (!launch || fast) {
          for (const t of accent) if (t < cut) drum(t, "kick", t === 0 ? 0.5 : 0.36);
          for (const t of [2, 6]) if (t < cut && (!fill || t < 5)) drum(t, "snare", 0.45);
          for (let t = 0; t < cut && (!fill || t < 5); t++) if (!psych || t % 2 === 0 || chorus)
            drum(t, solo ? "ride" : "hihat_closed", t % 2 ? 0.13 : 0.205);
          if (chorus || keys2) {
            for (const t of [2, 6]) if (t < cut) drum(t, "tambourine", 0.21);
          }
          if (b === 0 || chorus && b === 4) drum(0, "crash", 0.31);
          const path = fast ? [0, 0, 7, 0, 0, 3, 4, 7] : keys2 ? [0, 0, 7, 10, 0, 0, 3, 5] : [0, 0, 7, 10, 0, 0, 3, 0];
          for (let t = 0; t < cut; t++) if (fast || chorus || t % 2 === 0 || t === 7) low(t, lo + path[t], fast || chorus ? 0.84 : t === 6 ? 0.82 : 1.45);
        }
        if (chorus) {
          if (b % 2 === 0) {
            [0, 1, 2.5, 3.5, 4, 6].forEach((t, j) => organ(t, [o + chant[j]], j === 5 ? 1.7 : 0.78));
            lead(0, g, 2.15);
            lead(4, g + 7, 1.55);
          } else {
            organ(0, [o, o + 7], 1.32, 0.195);
            [0, 1.5, 2, 3, 4, 6].forEach((t, j) => lead(t, g + [7, 5, 3, 4, 0, b === 7 ? 7 : 0][j], j === 4 ? 1.7 : 0.94));
          }
        } else if (solo) {
          const run = choose(roll, [[0, 3, 4, 7, 10, 12, 10, 7, 5, 3], [12, 10, 7, 6, 5, 3, 0, 3, 5, 7], [7, 10, 12, 15, 12, 10, 7, 5, 3, 0]]);
          [0, 0.5, 1, 1.5, 2, 3.5, 4, 5, 6, 7].forEach((t, j) => lead(t, g + 12 + run[j], j === 4 ? 1.4 : 0.87));
          organ(1, [o, o + 4, o + 10], 0.85, 0.18);
          organ(5, [o, o + 7], 1.6, 0.19);
        } else if (keys2 && (intro || b % 2 === 0)) {
          const answer = b % 2 ? [7, 5, 3, 5, 7, 10, 7, 5] : riff2;
          [0, 1, 2.5, 3, 4, 5, 6.5, 7].forEach((t, j) => organ(t, [o + answer[j]], 0.73));
          if (!launch) {
            lead(0, g, 1.6);
            lead(4, g + 3, 1.4);
            lead(6, g, 1.55);
          }
        } else {
          const reply = !intro && b % 2 === 1;
          const times = reply && !fast ? [0, 1.5, 2.5, 3] : hits;
          times.forEach((t, j) => lead(t, g + riff2[(j + (reply ? 2 : 0)) % 8], ((times[j + 1] ?? (reply && !fast ? 4 : 8)) - t) * 0.93));
          if (!launch && reply) {
            const ans = repeat ? [10, 7, 5, 3] : [3, 4, 7, 10];
            [4, 5, 6, 7].forEach((t, j) => organ(t, [o + ans[j]], 0.77));
          } else if (!launch) {
            organ(2, [o, o + 7], 0.72, 0.189);
            organ(6, [o + 4, o + 10], 0.85, 0.19);
          }
        }
      }
      if (fill) {
        const pattern = choose(roll, ["sshmll", "shhmls", "s-ms-l", "hmmlss", "s-s-hl"]);
        s.fills.push({ bar: b, pattern });
        [...pattern].forEach((c, j) => {
          if (c !== "-") drum(5 + j * 0.5, { s: "snare", h: "hightom", m: "midtom", l: "lowtom" }[c], 0.26 + 0.035 * j);
        });
      }
    }
  }
  function basement185(spec, seed, dna, key, hash, rng) {
    const mode = spec.session18, minor = mode === "minorDrop", vamp = mode === "twoChord", bounce3 = mode === "bounce";
    const swing = bounce3 ? 0.19 : minor ? 0.066 : 0.025;
    Object.assign(dna, { lead: "clean_twang_guitar", comp: "vox_combo_organ", bass: "fuzz_garage_bass", gesture: "plain", swing });
    const pick = (salt, choices) => choose(rng(hash([seed, mode, salt].join("/"))), choices);
    const cycles = { trash: [0, 10, 5, 0], bounce: [0, 5, 7, 5], minorDrop: [0, 10, 8, 7], twoChord: [0, 10, 0, 10] };
    const cycle = cycles[mode], motif = pick("riff" + spec.melodyVariation, [[0, 0, 3, 4, 5, 6, 7], [0, 7, 6, 5, 3, 0, 0], [0, 0, 10, 7, 6, 5, 3], [0, 3, 0, 5, 6, 7, 0]]);
    const times = pick("hits" + spec.grooveVariation, [[0, 1, 2.5, 3, 4, 5.5, 6], [0, 1.5, 2, 3.5, 4, 6, 7], [0, 2, 3, 4, 5, 6, 7]]);
    const shout = pick("yell" + spec.melodyVariation, [[0, 0, 7, 5], [7, 7, 3, 0], [10, 7, 5, 0]]);
    const titleHits = bounce3 ? [0, 2.5, 4] : minor ? [0, 1.5, 4] : [0, 1.5, 3, 4];
    const v = spec.bpm >= 145 ? 16 : 12, rave = Math.max(8, Math.round(spec.bpm / 32) * 4);
    const layout = [["intro", vamp ? 8 : 4, "Cold open"], ["verse", v, "Verse"], ["chorus", 8, "Title chant"], ["verse", v, "Verse 2"], ["chorus", 8, "Title chant 2"], ["solo", vamp ? 12 : 8, vamp ? "Handclaps and drums" : minor ? "Organ break" : "One-string break"], ["chorus", 8, "Last chant"], ["rave", rave, "Double time"], ["outro", 1, "Hard stop"]];
    const sections2 = [];
    for (const [index, [part, bars, name]] of layout.entries()) {
      const origin = hash(seed + "/cellar/" + index), sectionSeed = spec.sectionSeeds?.[index] ?? origin, roll = rng(sectionSeed);
      const s = { name, index, key: part, seed: sectionSeed, bars, eighthsPerBar: 8, gridEighths: bars * 8, texture: mode, energy: part === "rave" ? 1 : 0.83, figure: "Basement take", chords: [], chordNames: [], leadEvents: [], bassEvents: [], drumEvents: [], compEvents: [], calls: [] };
      const intro = part === "intro", hook = part === "chorus", breaktime = part === "solo", fast = part === "rave", end = part === "outro";
      for (let b = 0; b < bars; b++) {
        const at3 = b * 8, turn2 = b % 4 === 3, delta = end ? 0 : cycle[b % 4], root = pc2(key + delta);
        const g = nearest(root, 47), o = nearest(root, 68), l = nearest(root, 36);
        const flat = minor && delta === 0;
        harmony(s, root, flat ? "m" : "");
        const slam = hook && turn2, space = part === "verse" && b === bars - 1;
        const cut = space ? 3 : slam ? 5 : 8;
        const drum = (t, kind, v2) => {
          if (t < cut) hit(s, at3 + t, kind, v2);
        };
        const axe = (t, n, d, power = false) => {
          if (t >= cut) return;
          note(s, at3 + t, n, Math.min(cut - t, d), 0.285 + roll() * 0.054);
          if (power) s.leadEvents.at(-1).fifth = true;
        };
        const vox = (t, n, d, v2 = 0.247) => {
          if (t < cut) comp(s, at3 + t, Array.isArray(n) ? n : [n], Math.min(d, cut - t), v2);
        };
        const thud = (t, d) => {
          if (t < cut) bass(s, at3 + t, l, Math.min(d, cut - t), 0.36);
        };
        if (end) {
          axe(0, g, vamp ? 0.7 : 4.6, true);
          thud(0, vamp ? 0.62 : 2);
          vox(0, [o, o + 7], 0.77, 0.19);
          drum(0, "snare", 0.53);
          drum(0, "crash", 0.44);
          drum(0, "kick", 0.52);
          continue;
        }
        if (breaktime && vamp && b < 8) {
          for (const t of [2, 6]) drum(t, "clap", 0.48);
          for (let t = 0; t < 8; t++) drum(t, "tambourine", t % 2 ? 0.225 : 0.32);
          if (b >= 4) for (const t of [0, 3, 4, 5, 6]) drum(t, t === 6 ? "snare" : "lowtom", 0.42);
          continue;
        }
        const alone = intro && b < 2;
        if (!alone || bounce3) {
          const fill = !slam && !space && (b === bars - 1 || turn2 && roll() < (fast ? 0.87 : 0.53));
          if (!alone) for (let t = 0; t < 8; t += fast || hook || vamp ? 1 : 2) thud(t, fast ? 0.69 : hook || vamp ? 0.81 : 1.35);
          for (const t of fast ? [0, 2, 4, 6] : bounce3 ? [0, 3, 4, 7] : [0, 4, 5.5]) drum(t, "kick", 0.46);
          for (const t of fast ? [1, 3, 5, 7] : [2, 6]) if (!fill || t < 5) drum(t, "snare", 0.51);
          for (let t = 0; t < 8; t++) {
            if (!fill || t < 5) drum(t, fast || hook || breaktime ? "ride" : "hihat_closed", t % 2 ? 0.16 : 0.227);
            if (hook || fast || vamp || t % 4 === 2) drum(t, "tambourine", t % 2 ? 0.17 : 0.266);
            if (fast && t % 2 === 0) drum(t + 0.5, "tambourine", 0.147);
          }
          if (b === 0 && !intro || fast && b % 4 === 0) drum(0, "crash", 0.358);
          if (fill) {
            const shape = choose(roll, ["ssshml", "hmsmll", "sssssl", "smshls"]);
            [...shape].forEach((c, j) => drum(5 + j / 2, { s: "snare", h: "hightom", m: "midtom", l: "lowtom" }[c], 0.33 + roll() * 0.18));
          }
        }
        if (alone && bounce3) continue;
        if (alone && minor) {
          for (let t = 0; t < 8; t++) vox(t, o + [7, 8, 7, 3, 0, 3, 2, 0][t], 0.79);
          continue;
        }
        if (breaktime) {
          if (minor) {
            axe(0, g, 3.5, true);
            axe(4, g, 2.8, true);
            for (let t = 0; t < 16; t++) vox(t * 0.5, o + [0, 3, 6, 7, 6, 7, 10, 7][t % 8], 0.4);
          } else {
            const n = nearest(key, 63) + (b % 4 === 3 ? 7 : 5);
            for (let t = 0; t < 16; t++) axe(t * 0.5, n + (t > 11 ? 1 : 0), 0.425);
            vox(0, [o, o + 7], 6, 0.17);
          }
        } else if (fast) {
          for (let t = 0; t < 16; t++) if (t % 4 !== 3 || b >= bars - 4) axe(t / 2, g + (t >= 12 ? motif[t - 10] : 0), 0.43, t % 4 === 0);
          for (let t = 0; t < 8; t++) vox(t, o + (t % 4 === 3 ? 7 : 0), 0.57, 0.218);
        } else if (hook) {
          if (b % 2 === 0) {
            s.calls.push(at3);
            titleHits.forEach((t, j) => {
              axe(t, g, 0.89, true);
              vox(t, o + shout[j], j === titleHits.length - 1 ? 2.2 : 0.69);
            });
          } else {
            [0, 1, 2, 3, 4, 6].forEach((t, j) => axe(t, g + [7, 6, 5, 3, 0, 0][j], 0.89, j === 4));
            vox(0, [o, o + 7], 1.75, 0.194);
            vox(4, o, 0.77);
          }
        } else if (intro || vamp || b % 2 === 1) {
          times.forEach((t, j) => axe(t, g + motif[j], ((times[j + 1] ?? 8) - t) * 0.9, j === 0 && !alone));
          if (!alone) {
            if (minor) vox(0, [o, o + (flat ? 3 : 4)], 7.6, 0.17);
            else for (const t of [2, 3.5, 6, 7]) vox(t, o + (t === 7 ? 7 : 0), 0.59);
          }
        } else {
          for (const t of bounce3 ? [0, 1.5, 3, 4.5, 6] : [0, 2, 4, 6]) axe(t, g, 0.98, true);
          if (minor) for (let t = 0; t < 8; t++) vox(t, o + [7, 8, 7, 3, 0, 3, 2, 0][t], 0.74);
          else if (bounce3) for (let t = 0; t < 8; t++) vox(t, o + [0, 0, 7, 5, 3, 4, 7, 5][t], 0.68);
          else vox(1, [o, o + 7], 5.6, 0.169);
        }
      }
      s.drumEvents.sort((a, b) => a.step8 - b.step8);
      sections2.push(s);
    }
    return { kind: "fuzz", sections: sections2, key };
  }
  function cuts19(spec, id, seed, dna, key, hash, rng) {
    const random = (tag) => rng(hash(seed + "|" + id + "|" + tag));
    const player2 = (role) => spec.players?.[role]?.id || spec.bandId || "";
    const author = [1, 4, 7, 9].includes(id) ? "chords" : [2, 8].includes(id) ? "bass" : "lead";
    const music = random("music" + spec.melodyVariation + player2(author)), band = random("form" + spec.harmonyVariation + player2("lead"));
    const forms4 = [
      ["IVCVCSSCF", "IVCVSCVF"],
      ["IVVCVSCCF", "IVCVICSCF"],
      ["IVCVDVSCF", "IVVCSDCF"],
      ["IVCIVCSVCF", "IVCVSCICF"],
      ["IVCVSCCF", "IVSCVCVF"],
      ["IVCVRVCF", "IVCVCRCF"],
      ["IVCVSCVF", "IVCVCISCF"],
      ["IVCVCSDCF", "IVCVSVCF"],
      ["ICVCSVCF", "IVCVSCF"],
      ["IVDIVCSCF", "IVCVDSVCF"]
    ];
    const draft = choose(band, forms4[id]).replace("SS", "S");
    const reprise = ["VC", "VC", "IVC", "VC", "VC", "C", "VC", "VC", "VCVC", "VC"];
    const form = draft.slice(0, -1) + reprise[id] + "F";
    const sizes = [[2, 12, 8, 8], [4, 8, 8, 8], [4, 12, 6, 6], [4, 12, 8, 8], [2, 12, 8, 8], [4, 12, 6, 8], [4, 12, 8, 8], [4, 8, 6, 8], [2, 10, 6, 6], [4, 8, 8, 8]][id];
    const cycles = [
      [[0, 0, 5, 0], [0, 3, 5, 0]],
      [[0, 5], [0, 0, 5, 5]],
      [[0, 0, 0, 10], [0, 0, 5, 0]],
      [[0, 10, 8, 7], [0, 5, 8, 7]],
      [[0, 0, 0, 0, 5, 5, 0, 0, 7, 5, 0, 7], [0, 5, 0, 0, 5, 5, 0, 0, 7, 5, 0, 7]],
      [[0, 0, 10, 0], [0, 5, 0, 0]],
      [[0, 10, 5, 0], [0, 0, 10, 5]],
      [[0, 10, 8, 7], [0, 0, 5, 7]],
      [[0, 3, 5, 0], [0, 10, 5, 0]],
      [[0, 0, 0, 0], [0, 0, 0, 5]]
    ];
    const changes = choose(band, cycles[id]);
    const chorusChanges = [[5, 3, 0, 0], [0, 5], [0, 0, 10, 0], [5, 0, 8, 7], [5, 0, 7, 0], [5, 0, 10, 0], [5, 10, 0, 0], [3, 10, 5, 7], [5, 7, 0, 0], [0, 0, 0, 0]][id];
    const riffs = [
      [0, 0, 3, 5, 6, 5, 3, 0],
      [0, 7, 5, 3, 0, 7, 0, 3],
      [0, 0, 3, 5, 0, 0, 3, 6],
      [12, 10, 8, 7, 5, 3, 2, 0],
      [0, 3, 4, 7, 10, 7, 4, 3],
      [0, 3, 0, 6, 5, 3, 0, 7],
      [0, 4, 7, 9, 10, 9, 7, 4],
      [12, 7, 3, 2, 0, 3, 5, 7],
      [0, 1, 2, 3, 0, 6, 5, 4],
      [0, 0, 1, 0, 0, 6, 0, 1]
    ];
    const riff2 = riffs[id].slice();
    if (music() < 0.5) riff2.splice(4, 4, ...riff2.slice(4).reverse());
    const hook = choose(music, [[7, 7, 3, 0], [0, 3, 5, 0], [10, 7, 5, 3], [7, 10, 7, 0], [0, 0, 3, 5]]);
    const patterns2 = [[0, 1, 2, 3.5, 4, 6, 7], [0, 2, 4.5, 6], [0, 1.5, 4, 5], [0, 1.5, 2, 3, 4, 5.5, 6, 7], [0, 1.5, 3, 4, 6], [0, 2, 3.5, 4, 5, 6.5], [0, 1.5, 3, 4.5, 6, 7], [0, 3, 4, 6.5], [0, 0.5, 1, 2, 3, 4, 5, 6], [0, 2, 3, 4, 6]];
    const pulse = patterns2[id].slice();
    if (music() < 0.47) pulse[1] += pulse[2] - pulse[1] > 0.5 ? 0.5 : -0.125;
    Object.assign(dna, { lead: "clean_twang_guitar", comp: sides19[id][5], bass: "pick_rock_bass", gesture: "plain", swing: [0.04, 0.105, 0.02, 0.03, 0.26, 0.22, 0.34, 0.12, 0, 0.015][id] });
    const sections2 = [], seen = {}, drummer = random("drum" + spec.grooveVariation + player2("drums"));
    const stop = choose(drummer, [1, 2, 2, 0]), drive = 5 + Math.floor(drummer() * 5);
    const compact = spec.players?.lead?.activity != null ? spec.players.lead.activity > 0.72 : random("cut" + player2("lead"))() < 0.32;
    for (const [i, letter] of [...form].entries()) {
      const again = seen[letter] || 0;
      seen[letter] = again + 1;
      const part = { I: "intro", V: "verse", C: "chorus", S: "solo", R: "rave", D: "bridge", F: "outro" }[letter];
      const bars = { I: sizes[0], V: again && compact ? Math.ceil(sizes[1] / 4) * 2 : sizes[1], C: sizes[2], S: sizes[3], R: 12, D: 4, F: 1 }[letter];
      const solo = letter === "S", rush = letter === "R", hookBar = letter === "C", start = letter === "I", finish = letter === "F";
      const sectionSeed = spec.sectionSeeds?.[i] ?? hash(seed + "/club/" + i), roll = rng(sectionSeed);
      const bpm = spec.bpm + (id === 8 ? Math.round(i * 10 / (form.length - 1)) : rush || solo ? drive : hookBar ? drive - 1 : start ? -1 : again ? 2 : 0);
      const s = { index: i, key: part, name: { I: "Opening riff", V: "Verse", C: "Hook", S: "Break", R: "Rave-up", D: "Drum break", F: "Last hit" }[letter] + (again ? " " + (again + 1) : ""), seed: sectionSeed, bars, eighthsPerBar: 8, gridEighths: bars * 8, texture: "cuts" + id, energy: solo || rush ? 1 : hookBar ? 0.91 : 0.73, figure: sides19[id][4], chords: [], chordNames: [], leadEvents: [], bassEvents: [], compEvents: [], drumEvents: [], calls: [], hook, tempo19: bpm, breakOnly: letter === "D", muteUntil: 0, stopAt: bars * 8 };
      if (letter === "V" && again + 1 === stop && ![2, 9].includes(id)) s.stopAt -= 6;
      if (finish) s.stopAt = 5;
      const pickup = start && !again;
      for (let b = 0; b < bars; b++) {
        let guitar3 = function(t, n, length, power = false, bend = 0) {
          if (t >= cap) return;
          note(s, at3 + t, n, Math.min(length, cap - t), 0.27 + 0.076 * roll());
          Object.assign(s.leadEvents.at(-1), { fifth: power, bend19: bend, drone19: !power && [0, 2, 9].includes(id) && t === 0 && n > key + 39, ring19: finish && [0, 8].includes(id) });
        }, thump2 = function(t, n, d) {
          if (t < cap) bass(s, at3 + t, n, Math.min(d, cap - t), 0.32 + roll() * 0.052);
        };
        var guitar2 = guitar3, thump = thump2;
        const at3 = b * 8, odd = b % 2 !== 0, cycle = hookBar ? chorusChanges : changes;
        const delta = finish ? 0 : cycle[b % cycle.length], root = pc2(key + delta);
        const g = nearest(root, 48), l = nearest(root, 36);
        harmony(s, root, [0, 2, 3, 7, 8].includes(id) && delta === 0 || [3, 7].includes(id) && delta === 5 ? "m" : "");
        if (s.breakOnly || pickup && id === 0 && b === 0) continue;
        const cap = Math.min(8, s.stopAt - at3);
        if (finish) {
          guitar3(0, g, [0, 3, 7, 8].includes(id) ? 4.7 : 0.84, true);
          thump2(0, l, 1);
          continue;
        }
        if ([2, 8].includes(id) && !solo) {
          pulse.forEach((t, j) => {
            const n = riff2[j], d = ((pulse[j + 1] ?? 8) - t) * 0.79;
            thump2(t, g + n - 12, d);
            if (!(pickup && b < 2)) guitar3(t, g + n, d, j === 0 && hookBar);
          });
          continue;
        }
        if (!(pickup && b === 0 && [1, 3, 5, 7, 9].includes(id))) {
          const lowTimes = rush || id === 0 || id === 9 ? [0, 1, 2, 3, 4, 5, 6, 7] : id === 7 ? [0, 3, 4, 6.5] : id === 6 ? [0, 2, 3, 4, 6, 7] : [0, 2, 4, 6];
          lowTimes.forEach((t, j) => thump2(t, l + (id === 6 ? [0, 7, 9, 0, 5, 4][j] : id === 4 ? [0, 4, 7, 9][j] : id === 3 && t === 6 ? 7 : 0), ((lowTimes[j + 1] ?? 8) - t) * 0.76));
        }
        if (pickup && b < 2 && [1, 7, 9].includes(id)) continue;
        if (solo || rush) {
          if (id === 4 || id === 7 || id === 1 || id === 5 && odd) {
            for (const t of id === 7 ? [0, 4.5] : [1, 3, 5, 7]) guitar3(t, g, id === 7 ? 1.1 : 0.46, true);
          } else if (id === 3) {
            for (let j = 0; j < 16; j++) guitar3(j / 2, g + 12 + riff2[Math.floor(j / 2)], 0.415, false, j === 15 ? -0.55 : 0);
          } else if (id === 0 || id === 8 || rush) {
            const n = g + 12 + choose(roll, [5, 7, 10, 12]);
            for (let j = 0; j < 8; j++) guitar3(j, n + (j > 5 ? 1 : 0), j === 7 ? 0.97 : 0.68, false, j === 6 ? 0.44 : 0);
          } else if (id === 9 || id === 2) {
            for (const t of [0, 3, 6]) guitar3(t, g + (t === 0 ? 0 : 6), t === 0 ? 2.8 : 1.2, t === 0);
          } else {
            [0, 1, 1.5, 2.5, 4, 6].forEach((t, j) => guitar3(t, g + 12 + [7, 10, 12, 10, 7, 3][j], j === 4 ? 1.7 : 0.67, false, j === 4 ? 0.4 : 0));
          }
        } else if (hookBar && id !== 9) {
          if (!odd) {
            s.calls.push(at3);
            guitar3(0, g, 2.7, true);
            guitar3(3, g + 5, 0.77, true);
            guitar3(4, g, 3.6, true);
          } else [0, 1.5, 3, 4].forEach((t, j) => guitar3(t, g + hook[j], j === 3 ? 3.36 : 0.96, j === 3));
        } else if (id === 1 || id === 9) {
          for (const t of id === 1 ? [1, 3, 5, 7] : [0, 3, 4, 6]) guitar3(t, g, id === 1 ? 0.39 : 0.81, true);
        } else if (id === 7) {
          guitar3(0, g, 3.2, true);
          guitar3(4.5, g + 7, 2.7, false, odd ? -0.46 : 0);
        } else if ([4, 5].includes(id) && odd) {
          guitar3(0, g, 1.34, true);
          guitar3(4, g, 0.75, true);
        } else {
          pulse.forEach((t, j) => guitar3(t, g + riff2[(j + (odd ? 3 : 0)) % 8], ((pulse[j + 1] ?? 8) - t) * 0.84, j === 0 && id !== 3, j === 4 && odd ? 0.38 : 0));
        }
      }
      s.muteUntil = pickup && id === 0 ? 8 : 0;
      answers19(s, id, rng(sectionSeed ^ 14378));
      s.muteUntil = pickup && [1, 2, 3, 5, 7].includes(id) ? 8 : 0;
      drums19(s, id, rng(sectionSeed ^ hash("kit" + spec.grooveVariation + player2("drums"))));
      s.compEvents.sort((a, b) => a.step8 - b.step8);
      sections2.push(s);
    }
    return { kind: "fuzz", sections: sections2, key };
  }

  // src/surf_rhythm.js
  var pc3 = (n) => (n % 12 + 12) % 12;
  var nearBass = (root) => 28 + pc3(root - 4);
  var toms = ["hightom", "midtom", "floortom"];
  var bounce = [0, 7, 9, 7];
  var turn = [0, 4, 7, 9, 10, 9, 7, 4];
  function approach(root, next, scale, tonic) {
    const distance = pc3(next - root + 6) - 6;
    if (!distance) return [root, root];
    const direction = Math.sign(distance);
    const ladder = [];
    for (let n = root + distance - direction; ladder.length < 2; n -= direction) {
      if (scale.includes(pc3(n - tonic))) ladder.unshift(n);
    }
    return ladder.map((n) => n < 28 ? n + 12 : n);
  }
  function surfRhythm(song, profiles2, random, scales) {
    const { spec, sections: sections2, effDNA: dna, tonic } = song;
    if (!spec.tempoBand || (spec.genreId || spec.primaryStyleId) !== "surf_rock" || spec.blendStyleId && spec.blendRole === "rhythm" || (spec.meter || "4/4") !== "4/4") return;
    const fast = spec.tempoBand === "fast", slow = spec.tempoBand === "slow";
    const feelSeed = [song.seed, spec.grooveVariation || 0, profiles2.drums.id, profiles2.bass.id].join("/");
    const heartbeat = random(feelSeed + "/kick")() > 0.4;
    sections2.forEach((sec, index) => {
      if (sec.breakOnly) return;
      sec.surfPocket = spec.tempoBand;
      const feature = sec.spotlight;
      const soloHits = feature?.role === "drums" ? sec.drumEvents.filter((e) => e.step8 >= feature.start8 && e.step8 < feature.start8 + feature.duration8 && (e.type !== "kick" || e.step8 % 4 === 0) && e.type !== "crash") : null;
      const kit = sec.drumEvents = [], bass2 = sec.bassEvents = [];
      const lift = sec.key === "chorus" || sec.key === "solo";
      const scale = (scales[sectionMode(dna, sec.key)] || scales.mixolydian).degrees;
      const roll = random(feelSeed + "/" + sec.seed);
      for (let bar = 0; bar < sec.bars; bar++) {
        const start = 8 * bar, chord2 = sec.chords[bar], root = nearBass(chord2[0]);
        const next = sec.chords[bar + 1]?.[0] ?? sections2[index + 1]?.chords[0][0] ?? chord2[0];
        const transition = bar === sec.bars - 1 && index < sections2.length - 1;
        const end = bar === sec.bars - 1 && index === sections2.length - 1 && spec.structure !== "simple";
        const hit2 = (pos, type, v) => kit.push({ step8: start + pos, type, velocity: v * (0.77 + 0.23 * sec.energy) });
        const pluck3 = (pos, midi, duration8, velocity) => bass2.push({ step8: start + pos, midi, duration8, velocity, legato: false });
        if (feature && start >= feature.start8 && start < feature.start8 + feature.duration8) {
          if (soloHits) {
            kit.push(...soloHits.filter((e) => e.step8 >= start && e.step8 < start + 8));
            continue;
          }
        }
        if (!bar && (lift || !slow && index > 0)) hit2(0, "crash", 0.29);
        hit2(0, "kick", 0.4);
        if (end) {
          pluck3(0, root, slow ? 4 : 2, 0.33);
          continue;
        }
        if (!slow && heartbeat) hit2(3, "kick", 0.3);
        hit2(4, "kick", 0.365);
        hit2(2, "snare", slow ? 0.235 : 0.36);
        hit2(6, "snare", slow ? 0.25 : 0.37);
        const fill = transition && !slow;
        const limit6 = fill ? 6 : 8;
        for (let pos = 0; pos < limit6; pos += slow ? 2 : 1) {
          const type = lift ? "ride" : pos % 4 === 3 ? "midtom" : "floortom";
          hit2(pos, type, (pos % 2 ? 0.16 : 0.245) * (slow ? 0.72 : 1));
          if (fast && !lift && pos % 4 === 3 && roll() < 0.6) hit2(pos + 0.5, "hightom", 0.17);
        }
        if (fill) {
          const snareFirst = roll() > 0.5;
          for (let n = 0; n < 3; n++) hit2(6.5 + n * 0.5, n === 0 && snareFirst ? "snare" : toms[n], 0.23 + n * 0.045);
        }
        if (feature?.role === "chords" && start >= feature.start8 && start < feature.start8 + feature.duration8) continue;
        if (spec.blueprintVersion >= 24) {
          const fifth = chord2[2] == null ? 7 : pc3(chord2[2] - root);
          const change = next !== chord2[0] && (transition || bar % 4 === 3);
          const walk = change && roll() < 0.58 ? approach(root, next, scale, tonic) : null;
          if (slow) {
            pluck3(0, root, 3.62, 0.295);
            pluck3(4, root, walk ? 1.72 : 3.3, 0.254);
            if (walk) {
              pluck3(6, walk[0], 0.85, 0.221);
              pluck3(7, walk[1], 0.77, 0.213);
            }
          } else if (fast) {
            for (let i = 0; i < 8; i++) {
              const n = walk && i >= 6 ? walk[i - 6] : i === 7 ? root + fifth : root;
              pluck3(i, n, 0.77, i % 2 ? 0.234 : 0.304);
            }
          } else {
            const dark = dna.surfChart === "noir";
            const bounce3 = !dark && roll() < 0.66;
            for (let i = 0; i < (walk ? 3 : 4); i++)
              pluck3(i * 2, root + (i % 2 && bounce3 ? fifth : 0), dark ? 1.3 : 1.56, i % 2 ? 0.225 : 0.301);
            if (walk) {
              pluck3(6, walk[0], 0.87, 0.23);
              pluck3(7, walk[1], 0.78, 0.218);
            }
          }
        } else if (fast) {
          const walk = approach(root, next, scale, tonic);
          for (let i = 0; i < 8; i++) pluck3(i, i < 6 ? root : walk[i - 6], 0.85, i % 2 ? 0.255 : 0.32);
        } else if (slow) {
          for (const pos of [0, 4]) {
            pluck3(pos, root, 2.9, 0.31);
            pluck3(pos + 3, root, 0.78, 0.21);
          }
        } else {
          const degrees = (lift || bar % 4 === 3) && roll() < 0.78 ? turn : bounce;
          const stride = 8 / degrees.length;
          degrees.forEach((d, i) => {
            const interval = d === 4 && chord2[1] != null ? pc3(chord2[1] - root) : d === 7 && chord2[2] != null ? pc3(chord2[2] - root) : d;
            pluck3(i * stride, root + interval, stride * 0.83, i % 2 ? 0.24 : 0.31);
          });
        }
      }
      kit.sort((a, b) => a.step8 - b.step8);
    });
  }

  // src/pocket.js
  function lockPocket(song) {
    const { spec, effDNA, sections: sections2 } = song;
    const id = (effDNA.blendRole === "rhythm" && effDNA.blendStyle || effDNA.primaryStyle).id;
    const zy = id === "zydeco", slap = id === "rockabilly", blues = id === "chicago_blues", train = ["honky_tonk", "bakersfield_country"].includes(id);
    if (!zy && !slap && !train && !blues || spec.session18 === "classic") return;
    song.lockedPocket = id;
    effDNA.swing = song.meter === "6/8" ? 0 : blues ? 2 / 3 : slap ? 0.47 : zy ? 0.14 : id === "honky_tonk" ? 0.3 : 0.16;
    if (zy) {
      effDNA.room = "dance_hall";
      effDNA.gesture = "bellows";
    } else if (slap || train) effDNA.room = "short_single";
    for (const [index, s] of sections2.entries()) {
      const w = s.eighthsPerBar, compound = song.meter === "6/8", step = compound ? 3 : 2;
      s.figure = zy ? "Rubboard two-step" : slap ? "Upright slap" : blues ? "Chicago shuffle" : "Brush train";
      const keep = s.spotlight, inside = (e) => keep && e.step8 >= keep.start8 && e.step8 < keep.start8 + keep.duration8;
      const next = { bassEvents: [], compEvents: [], drumEvents: [] };
      const add = (field, e) => {
        if (!inside(e)) next[field].push(e);
      };
      for (let b = 0; b < s.bars; b++) {
        const at3 = b * w, c = s.chords[b], root = 33 + (c[0] + 3) % 12, fifth = root + 7;
        const target = s.chords[b + 1]?.[0] ?? sections2[index + 1]?.chords[0][0] ?? c[0];
        const upper = c.map((n) => 48 + n).sort((x, y) => x - y);
        const strength = (s.texture === "breakdown" ? 0.72 : 0.95) * (0.82 + 0.25 * s.energy);
        const turn2 = b === s.bars - 1 || b % 4 === 3;
        const push = (s.seed + b + song.seed + (spec.grooveVariation || 0)) % 3;
        const drum = (t, type, v) => {
          if (t < w) add("drumEvents", { step8: at3 + t, type, velocity: v * strength });
        };
        const low = (t, midi, d, v = 0.33) => add("bassEvents", { step8: at3 + t, midi, duration8: Math.min(w - t, d), velocity: v * strength });
        const chop = (t, notes = upper, d = 0.68, v = 0.215, mute = true) => {
          if (t < w) add("compEvents", { step8: at3 + t, chordMidis: notes, duration8: Math.min(d, w - t), velocity: v * strength, muted: mute, upstroke: t % step !== 0, strumMs: mute ? 6 : 11 });
        };
        if (b === s.bars - 1 && index === sections2.length - 1 && spec.structure !== "simple") {
          low(0, root, w - 0.3);
          drum(0, "kick", 0.41);
          chop(0, upper, w - 0.4, 0.235, false);
          continue;
        }
        for (let t = 0; t < w; t += step) {
          const beat2 = t / step, back = beat2 % 2 === 1, down = beat2 === 0, last = t + step === w;
          const off = t + step - 1;
          if (zy) {
            if (!back) {
              low(t, down ? root : fifth, 1.37, 0.37);
              drum(t, "kick", 0.44);
            } else {
              drum(t, "snare", 0.37);
              chop(t, upper, 0.63, 0.207);
            }
            drum(t, back ? "guiro_short" : "guiro_long", back ? 0.237 : 0.186);
            drum(off, back ? "cabasa" : "maracas", back ? 0.235 : 0.172);
            if (!back || push === 1) drum(off + 0.5, "guiro_short", 0.128);
            if (back || last) {
              low(off, turn2 && last ? 33 + (target + 2) % 12 : down || last ? root + 12 : fifth, 0.8, 0.272);
              drum(off, "kick", 0.297);
            } else chop(off, upper.slice(-2), 0.46, 0.164);
          } else if (blues) {
            const degree = [0, 4, 7, 9][beat2];
            low(t, root + degree, 1.35);
            low(off, last && turn2 ? 33 + (target + 2) % 12 : root + degree, 0.68, 0.242);
            drum(t, "kick", back ? 0.239 : 0.39);
            drum(t, "ride", 0.233);
            drum(off, "ride", 0.145);
            if (back) drum(t, "snare", 0.385);
            const dyad = [root + 12, root + 12 + [7, 9, 10, 9][beat2]];
            chop(t, dyad, 1.19, 0.183, false);
            chop(off, dyad, 0.58, 0.157);
          } else {
            const boom = !back && (beat2 < 2 || w === 8) || last && w === 6 && !back && compound;
            if (boom) {
              low(t, down ? root : fifth, slap ? 1.01 : 1.65, 0.37);
              drum(t, "kick", 0.438);
              if (train) chop(t, [down ? root + 12 : fifth + 12], 1, 0.15, false);
              if (slap && push === 1) low(off, root + 12, 0.46, 0.2);
            } else {
              drum(t, slap ? "rim" : "snare", slap ? 0.398 : 0.331);
              chop(t, upper, slap ? 0.49 : 0.81, slap ? 0.243 : 0.214);
              if (slap) {
                low(t, root + 12, 0.18, 0.24);
                drum(t + 0.04, "clack", 0.243);
              }
            }
            if (train) {
              drum(off, "snare", back ? 0.115 : 0.17);
              if (!back) drum(t + 0.5, "snare", 0.087);
              if (back) drum(t, "pedal_hat", 0.18);
              if (push === 2 && back) chop(off, upper.slice(-2), 0.43, 0.129);
            } else if (back || push === 0) drum(off, "hihat_closed", 0.168);
            if (last && turn2) {
              low(off, 33 + (target + 2) % 12, 0.78, 0.29);
              drum(off, "kick", 0.29);
            }
          }
        }
      }
      for (const field of Object.keys(next)) {
        const retained = s[field].filter(inside);
        if (field === "compEvents" && spec.technique === "travis" && s.compEvents.some((x) => x.finger)) continue;
        s[field] = [...retained, ...next[field]].sort((a, b) => a.step8 - b.step8);
      }
      if (zy && effDNA.lead === "accordion_reed_zydeco" && !spec.leadGear) {
        const notes = [];
        for (const e of s.leadEvents) {
          const t = e.step8;
          notes.push({ ...e, legato: false, duration8: Math.min(e.duration8, t % step === 0 ? 1.21 : 0.78) });
          if (e.duration8 >= 2 && t + 1 < s.gridEighths) {
            const pitches = s.chords[Math.floor(t / w)].map((x) => x + 12 * Math.round((e.midi - x) / 12)).filter((x) => x !== e.midi);
            notes.push({ ...e, step8: t + 1, midi: pitches[0] ?? e.midi, duration8: 0.68, velocity: e.velocity * 0.81, legato: false });
          }
        }
        s.leadEvents = notes.sort((a, b) => a.step8 - b.step8);
      }
    }
  }
  function accordion(notes, ctrl, tps) {
    for (const n of notes) {
      const len = n.endTick - n.startTick, beat2 = Math.floor(n.startTick / (tps * 0.55));
      const push = beat2 % 4 < 2;
      n.endTick = n.startTick + Math.max(1, Math.round(len * (push ? 0.86 : 0.79)));
      for (const [f, v] of [[0, push ? 106 : 84], [0.29, push ? 124 : 107], [0.82, push ? 104 : 81]]) {
        ctrl.push({ type: "cc", controller: 11, channel: 0, order: 23, tick: n.startTick + Math.floor(f * (n.endTick - n.startTick)), value: v });
      }
    }
  }

  // src/idioms.js
  var figures = {
    surf_rock: ["Rake and chop", "0268ae 246ace 0368ce", "surf", 0.52, "drums"],
    garage_punk_60s: ["Organ jabs", "0368c 047abe 0268ae", "jab", 0.61, "chords"],
    classic_arena_rock: ["Open fifths", "06ac 048e 0368b", "power", 0.95, "drums"],
    yacht_rock: ["Soft syncopation", "039e 057b 068d", "shell", 0.91, "bass"],
    rockabilly: ["Alternating thumb", "26ae 046ac 069ce", "boom", 0.56, "bass"],
    ragtime: ["Stride skips", "4c 47ce 24ac", "stride", 0.6, "chords"],
    bebop: ["Offbeat shells", "27a 49e 169b", "shell", 0.56, "chords"],
    cool_jazz: ["Suspended responses", "39 06b 5d", "shell", 0.93, "bass"],
    soul_jazz: ["Organ punches", "036a 269c 047b", "jab", 0.72, "chords"],
    sanctified_gospel: ["Choir responses", "068c 48be 089c", "choir", 0.98, "chords"],
    urban_gospel: ["Piano answers", "079e 036ac 049b", "shell", 0.78, "bass"],
    motown_sound: ["Backbeat piano", "46ce 47ac 24bc", "jab", 0.51, "bass"],
    neo_soul: ["Broken voicings", "039b 06d 27be", "ripple", 0.88, "chords"],
    p_funk: ["Horn punches", "037ad 169b 05abe", "jab", 0.39, "bass"],
    bluegrass: ["Bass and chop", "048c 0468ce 0478c", "boom", 0.51, "chords"],
    appalachian_folk: ["Crosspicking", "0268ce 0248ac 0468ae", "roll", 0.9, "chords"],
    honky_tonk: ["Bass and strum", "048ce 0468c 048ac", "boom", 0.66, "chords"],
    bakersfield_country: ["Steel answers", "269e 047ad 06bc", "ripple", 0.88, "bass"],
    delta_blues: ["Thumb and treble", "02468ace 0368bd 048ae", "boom", 0.75, "chords"],
    chicago_blues: ["Boogie sixths", "02468ace 02468ac 0468ace", "boogie", 0.78, "chords"],
    boom_bap: ["Sample cuts", "059 036a 08b", "slice", 0.55, "drums"],
    g_funk: ["Clavinet pops", "037ad 049b 36be", "octave", 0.55, "bass"],
    ny_drill: ["Broken minor chords", "06b 039d 08e", "roll", 0.85, "bass"],
    thrash_metal: ["Gallop", "0234678abcef 01345789bcdf 02348abc", "chug", 0.64, "drums"],
    punk_77: ["Downstrokes", "02468ace 02468ac 0268ace", "power", 0.84, "bass"],
    synthpop: ["Octave sequence", "02468ace 03478bcf 0268ae", "octave", 0.8, "chords"],
    chicago_house: ["Offbeat stabs", "26ae 267ae 36abe", "stab", 0.5, "drums"],
    zydeco: ["Two-step chops", "26ae 246ace 268ce", "jab", 0.48, "chords"]
  };
  function pulses(pattern, meter) {
    if (meter === "6/8") {
      const opt = ["02468a", "0369", "035689", "026a", "24689b", "046ab"];
      pattern = opt[parseInt(pattern.slice(-2), 16) % opt.length];
    }
    return [...pattern].map((n) => parseInt(n, 16) / 2).filter((t) => meter === "4/4" || t < 6);
  }
  function atLeast(pc5, lo) {
    return lo + (pc5 - lo % 12 + 12) % 12;
  }
  function voicing(chord2, kind, i, bar) {
    const root = atLeast(chord2[0], 40), body = chord2.map((n) => atLeast(n, 51)).sort((a, b) => a - b);
    const notes = chord2.map((n) => atLeast(n, root));
    const fifth = notes.find((x) => x === root + 7) ?? notes[2] ?? notes.at(-1);
    switch (kind) {
      case "surf":
        return i % 3 === 0 ? [root, fifth] : body.slice(-2);
      case "jab":
        return body.slice(-2);
      case "power":
        return [root, fifth, root + 12];
      case "chug":
        return i % 3 === 0 ? [root, fifth] : [root];
      case "stride":
        return body;
      case "shell":
        return chord2.length >= 4 ? [atLeast(chord2[1], 51), atLeast(chord2[3], 55)].sort((a, b) => a - b) : body;
      case "boom":
        return i % 2 ? body : [i % 4 === 0 ? root : fifth];
      case "boogie":
        return [root, i % 4 === 2 ? root + 9 : fifth];
      case "roll":
        return [body[(i + bar) % body.length]];
      case "octave":
        return [root + [12, 24, 12, 19][i % 4]];
      case "ripple":
        return i % 2 ? [body.at(-1) + 12] : body.slice(0, 3);
      case "choir":
        return i % 2 ? body.concat(body[0] + 12) : body;
      case "slice":
        return i % 2 ? body.slice(0, 2) : body;
      default:
        return body;
    }
  }
  function fingerpick(chord2, bar, w, compound, banjo, variant, strength, start) {
    const pitches = chord2.map((n) => atLeast(n, banjo ? 62 : 56)).sort((a, b) => a - b);
    const root = atLeast(chord2[0], banjo ? 50 : 40);
    const fifth = atLeast(chord2.find((n) => n === (root + 7) % 12) ?? chord2.at(-1), root);
    const events = [];
    function add(t, pitch, finger, velocity, len) {
      if (t >= w) return;
      events.push({
        step8: start + t,
        chordMidis: [pitch],
        duration8: Math.min(w - t, len),
        velocity: velocity * strength,
        strumMs: 1,
        upstroke: false,
        finger
      });
    }
    for (let t = 0, i = 0; t < w; t += compound ? 3 : 2, i++)
      add(t, i % 2 ? fifth : root, "thumb", i === 0 ? 0.255 : 0.216, banjo ? 0.75 : 1.22);
    const answers = compound ? [[0, 2, 4, 5], [1, 3, 5], [0, 1, 2, 4]] : [[0, 3, 5, 7], [1, 3, 4, 7], [0, 1, 3, 5, 6]];
    const line = answers[variant];
    line.forEach((t, i) => {
      const upper = (i + bar + variant) % 2;
      add(t, upper ? pitches.at(-1) : pitches[0], upper ? "middle" : "index", t % 2 ? 0.205 : 0.175, Math.min(1.6, (line[i + 1] ?? w) - t));
    });
    return events;
  }
  var byStep = (a, b) => a.step8 - b.step8;
  function breakPart(sec, role, seed, skill) {
    const w = sec.eighthsPerBar, bars = sec.bars >= 8 && seed % 3 === 0 ? 4 : sec.bars >= 4 ? 2 : 1;
    const start8 = Math.floor((sec.bars - bars) / 2) * w, duration8 = w * bars, end = start8 + duration8;
    const inside = (e) => e.step8 >= start8 && e.step8 < end;
    if (!sec.leadEvents.some((e) => !inside(e))) return;
    sec.spotlight = { role, start8, duration8 };
    sec.name += " \xB7 " + { drums: "Drum solo", chords: "Comping break", bass: "Bass break" }[role];
    for (const field of ["leadEvents", "compEvents", "bassEvents", "drumEvents"]) {
      const keep = field === { drums: "drumEvents", chords: "compEvents", bass: "bassEvents" }[role];
      if (keep || field === "drumEvents") continue;
      sec[field] = sec[field].filter((e) => !inside(e));
      for (const e of sec[field]) if (e.step8 < start8) e.duration8 = Math.min(e.duration8, start8 - e.step8);
    }
    const first = sec.leadEvents.find((e) => e.step8 >= end);
    if (first) {
      first.legato = false;
      first.prevMidi = first.midi;
    }
    if (role !== "drums") {
      for (const e of role === "chords" ? sec.compEvents : sec.bassEvents) if (inside(e)) e.velocity *= 1.22;
      return;
    }
    sec.drumEvents = sec.drumEvents.filter((e) => !inside(e));
    const voices3 = ["snare", "hightom", "midtom", "lowtom"];
    const responses2 = ["00112233", "30312021", "01023012", "22001133"];
    const push = (step8, type, velocity) => sec.drumEvents.push({ step8, type, velocity });
    for (let b = 0; b < bars; b++) {
      const phrase = responses2[(seed + b) % responses2.length];
      for (let j = 0; j < w; j++) {
        const t = start8 + b * w + j, accent = j % 3 === 0 || j === w - 1, last = b === bars - 1;
        if (j === 0 || j === w / 2 || !last && j === w - 1) push(t, "kick", 0.39);
        const voice3 = last && j >= w - 3 ? voices3[4 + j - w] : voices3[Number(phrase[j])];
        if (!accent && !last && (seed + b + j) % 5 === 0) continue;
        push(t, voice3, accent ? 0.42 : 0.3);
        if ((last || skill > 55 || j % 2 === 0) && (!accent || last || j === 0))
          push(t + 0.5, voice3, j === w - 1 ? 0.36 : 0.205);
      }
    }
    if (end < sec.gridEighths && !sec.drumEvents.some((e) => e.step8 === end && e.type === "crash")) push(end, "crash", 0.37);
    sec.drumEvents.sort(byStep);
  }
  function arrangeIdioms(song, profiles2, stream2) {
    const { spec, sections: sections2, effDNA } = song;
    const flavor = spec.arrangementFlavor || "classic";
    const manual = spec.technique === "travis";
    if (flavor === "classic" && !manual) return;
    const style = effDNA.primaryStyle.id;
    const [label, patterns2, kind, gate, feature] = figures[style];
    const options = patterns2.split(" ");
    const gear = spec.rhythmGear || effDNA.comp;
    const banjo = gear === "banjo_5string_mylar";
    const canPick = banjo || /guitar|jaguar|acoustic_plucked|muted|nylon|steel|slide|metal/.test(gear);
    const roll = stream2([song.seed, style, profiles2.chords.id, spec.grooveVariation || 0, "figure"].join("/"));
    const pattern = Math.floor(3 * roll()), variant = Math.floor(3 * roll());
    const usePick = canPick && (manual || spec.technique === "auto" && flavor !== "classic" && (/appalachian|delta_blues/.test(style) || /bluegrass|rockabilly|honky/.test(style) && roll() < 0.58));
    if (flavor === "classic" && !usePick) return;
    const seekBreak = flavor === "break" || flavor === "auto" && roll() < (style === "surf_rock" ? 0.72 : 0.29);
    const candidates = sections2.filter((s) => s.bars >= 4 && s.index !== sections2.length - 1);
    const selected = candidates.find((s) => s.key === "solo") || candidates[Math.floor(candidates.length / 2)] || sections2.find((s) => s.bars >= 4);
    for (const sec of sections2) {
      const w = sec.eighthsPerBar, final = sec.index === sections2.length - 1;
      const variation = stream2(sec.seed + "/" + profiles2.chords.id + "/answer");
      const answer = (pattern + 1 + Math.floor(variation() * 2)) % 3;
      sec.arrangementFlavor = flavor;
      sec.figure = usePick ? "Travis picking" : label;
      const comp2 = [];
      for (let bar = 0; bar < sec.bars; bar++) {
        const start = bar * w, notes = sec.chords[bar];
        const original = sec.compEvents.filter((e) => e.step8 >= start && e.step8 < start + w);
        const quiet = bar < sec.bars / 2 && ["pickup", "build", "breakdown"].includes(sec.texture);
        const ending = final && bar === sec.bars - 1;
        const preserve = quiet || ending || !usePick && flavor !== "drive" && flavor !== "sparse" && (bar % 4 === 2 || original.some((e) => e.answer));
        if (preserve) {
          comp2.push(...original);
          continue;
        }
        const strength = (0.68 + 0.32 * sec.energy) * (sec.texture === "spotlight" ? 0.85 : 1);
        if (usePick) {
          comp2.push(...fingerpick(notes, bar, w, song.meter === "6/8", banjo, bar % 4 === 3 ? answer : variant, strength, start));
          continue;
        }
        const choice = bar % 4 === 3 || bar % 2 === 1 && sec.texture === "lift" ? answer : pattern;
        let times = pulses(options[choice], song.meter);
        if (flavor === "drive") {
          const extra = sec.drumEvents.filter((e) => e.type === "kick" && e.step8 >= start && e.step8 < start + w).map((e) => e.step8 - start);
          times = [.../* @__PURE__ */ new Set([...times, ...extra, 0, w / 2])].sort((a, b) => a - b);
        } else if (flavor === "sparse") {
          times = times.filter((t, i) => !i || i === times.length - 1 && bar % 2);
        }
        times.forEach((t, i) => {
          const gap = (times[i + 1] ?? w) - t;
          const short = ["jab", "stab", "stride", "slice", "surf"].includes(kind);
          const duration8 = Math.min(short ? 0.82 : w, gap * gate);
          const velocity = (i === 0 ? 0.225 : 0.188) * strength * (t % 2 === 0 ? 1.07 : 1);
          comp2.push({
            step8: start + t,
            duration8,
            chordMidis: voicing(notes, kind, i, bar),
            strumMs: canPick ? gap < 1 ? 5 : 10 : 1,
            upstroke: style !== "punk_77" && !!(t % 2),
            velocity
          });
        });
      }
      sec.compEvents = comp2.sort(byStep);
      if (seekBreak && selected === sec) {
        const role = feature === "drums" && effDNA.drums === "zero_kit_solo" ? "chords" : feature;
        breakPart(sec, role, Math.floor(variation() * 4294967296), profiles2.drums.skill);
      }
    }
  }

  // src/rhythm.js
  var pockets = {
    surf_rock: ["surf", "08a 068 038a 08c", "048c 02468ac 048ac 028ace", "surf", 0.85],
    garage_punk_60s: ["garage", "08 068 08a 028", "048c 0248ac 068c 048e", "ostinato", 0.87],
    classic_arena_rock: ["arena", "068 08a 03a 068e", "068 08ac 0468 068ce", "root", 0.98],
    yacht_rock: ["yacht", "079 068b 038a 078c", "047b 0368b 047ac 068b", "melodic", 0.86],
    rockabilly: ["slap", "08 068 08a 048c", "048c 048ce 028c 0468c", "boogie", 0.73],
    ragtime: ["silent", "08", "08 08e 08 068", "stride", 0.58],
    bebop: ["bop", "0a 0 06d 0b", "048c 048ce 048c 0468c", "walk", 0.99],
    cool_jazz: ["cool", "0 08 0a 06", "08 048c 08c 048", "walk", 0.98],
    soul_jazz: ["jazz", "08 068 038 08a", "048c 0368c 048ce 06ac", "boogie", 0.88],
    sanctified_gospel: ["gospel", "08a 068 048c 068e", "048ce 068ac 048c 0268a", "melodic", 0.9],
    urban_gospel: ["clap", "039 067a 038b 05a", "0379 0368b 057ac 069d", "slap", 0.83],
    motown_sound: ["town", "048c 068 08a 0468c", "0468bc 0368ce 0248ac 048ace", "melodic", 0.95],
    neo_soul: ["rim", "078 03a 069 038b", "078b 036a 069d 03a", "melodic", 0.9],
    p_funk: ["funk", "036a 058b 037a 069", "0367ab 0358b 037ad 069be", "slap", 0.67],
    bluegrass: ["chop", "08", "08 08e 08 068", "stride", 0.8],
    appalachian_folk: ["silent", "08", "08 048 08c 08", "stride", 0.92],
    honky_tonk: ["country", "08 08a 048c 068", "08 048c 08e 048", "stride", 0.87],
    bakersfield_country: ["train", "048c 08 068 08a", "048c 048ce 08a 0468c", "boogie", 0.78],
    delta_blues: ["silent", "08", "048c 08c 02468ac 048ac", "boogie", 0.85],
    chicago_blues: ["shuffle", "048c 08 068 048a", "02468ace 048c 0468ac 0248ace", "boogie", 0.87],
    boom_bap: ["break", "03a 068 039 02b", "08 03a 06a 039", "sub", 0.96],
    g_funk: ["west", "068 03a 058b 038e", "036a 068d 038e 05a", "west", 0.92],
    ny_drill: ["drill", "06b 039e 05a 079d", "06b 039e 05a 079d", "sub", 1],
    thrash_metal: ["metal", "02368ab 01389b 025689ae 012389ab", "02368ab 01389b 025689ae 012389ab", "root", 0.72],
    punk_77: ["punk", "08a 068 028a 0268", "02468ace 02468ae 02468ace 0248ace", "root", 0.94],
    synthpop: ["synth", "048c 068a 048c 08", "02468ace 028a 0468ce 0268ace", "oct", 0.79],
    chicago_house: ["house", "048c", "26ae 267ae 2a 026ae", "oct", 0.64],
    zydeco: ["rub", "08 068 08a 048c", "08 048c 028a 068e", "stride", 0.76]
  };
  function rhythmRng(id) {
    let x = 2166136261;
    for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 16777619);
    return () => {
      x ^= x << 13;
      x ^= x >>> 17;
      x ^= x << 5;
      return (x >>> 0) / 4294967296;
    };
  }
  function slots(patterns2, index, meter) {
    const options = patterns2.split(" ");
    const pulse = [...options[index % options.length]].map((d) => parseInt(d, 16) / 2);
    if (meter === "4/4") return pulse;
    if (meter === "3/4") return pulse.filter((t) => t < 6);
    return [...new Set(pulse.map((t) => Math.min(5.5, Math.round(t * 1.5) / 2)))];
  }
  function nearby(pitch, reference) {
    while (pitch > reference + 6) pitch -= 12;
    while (pitch < reference - 6) pitch += 12;
    return pitch < 29 ? pitch + 12 : pitch > 54 ? pitch - 12 : pitch;
  }
  function bassLine(kind, chord2, next, positions, root, pattern, passing, w) {
    const fifth = root > 43 ? root - 5 : root + 7;
    const third = chord2.length > 2 ? root + (12 + chord2[1] - chord2[0]) % 12 : fifth;
    const octave = root > 42 ? root - 12 : root + 12;
    const seventh = chord2.length === 4 ? root + (12 + chord2[3] - chord2[0]) % 12 : root + 10;
    const target = nearby(36 + next, root);
    const walk = pattern % 2 ? [root, fifth, third, seventh] : [root, third, fifth, seventh];
    const direction = pattern > 1 ? 1 : -1;
    return positions.map((pos, i) => {
      const response = i === positions.length - 1 && pos >= w - 2;
      if (!i) return root;
      if (response && (kind === "walk" || passing)) return target + direction;
      switch (kind) {
        case "root":
          return response && pattern === 1 ? fifth : root;
        case "stride":
          return i % 2 ? fifth : root;
        case "boogie":
          return [root, third, fifth, root + 9, seventh, root + 9, fifth, third][i % 8];
        case "walk":
          return nearby(walk[i % 4], root + 2);
        case "melodic":
          return nearby((pattern % 2 ? [root, fifth, octave, third, fifth] : [root, third, fifth, third, root])[i % 5], root + 3);
        case "surf":
          return (pattern % 2 ? [root, fifth, root, third, fifth] : [root, root, fifth, octave, fifth])[i % 5];
        case "slap":
          return [root, octave, root, fifth, octave][i % 5];
        case "sub":
          return response && pattern % 2 ? octave : root;
        case "oct":
          return i % 2 ? octave : root;
        case "west":
          return [root, octave, fifth, root][i % 4];
        default:
          return i % 3 ? root : fifth;
      }
    });
  }
  function performRhythm(song, profiles2) {
    const { effDNA: dna, sections: sections2 } = song;
    const id = (dna.blendRole === "rhythm" && dna.blendStyle || dna.primaryStyle).id;
    const [kit, kicks, basses, kind, gate] = pockets[id] || pockets.classic_arena_rock;
    const { drums: d, bass: b } = profiles2;
    const roll = rhythmRng([song.seed, id, d.id, song.spec.grooveVariation || 0].join("/"));
    const kickChoice = Math.floor(roll() * 4), hatChoice = roll(), snareChoice = roll();
    const bassRoll = rhythmRng([song.seed, id, b.id, song.spec.grooveVariation || 0].join("/"));
    const pitchChoice = Math.floor(bassRoll() * 4), bassChoice = Math.floor(bassRoll() * 4);
    const airy = kit === "cool" || kit === "bop", fast = kit === "metal" || kit === "punk";
    const walk = kind === "walk", pair = kit === "drill" || kit === "metal";
    const meter = song.meter || "4/4", compound = meter === "6/8";
    sections2.forEach((sec, index) => {
      const w = sec.eighthsPerBar, strength = sec.energy;
      const lifted = sec.texture === "lift" || sec.texture === "answer";
      const key = sec.seed + "/" + id + "/" + sec.groove;
      const dr = rhythmRng(key + "/" + d.id + "/drums"), br = rhythmRng(key + "/" + b.id + "/bass");
      sec.bassEvents = [];
      sec.drumEvents = [];
      for (let j = 0; j < sec.bars; j++) {
        const start = j * w, notes = sec.chords[j];
        const next = sec.chords[j + 1]?.[0] ?? sections2[index + 1]?.chords[0][0] ?? sec.chords[0][0];
        const ending = index === sections2.length - 1 && song.spec.structure !== "simple" && j === sec.bars - 1;
        const quiet = j < sec.bars / 2 && ["build", "pickup", "breakdown"].includes(sec.texture);
        if (quiet && sec.texture === "pickup") continue;
        const turn2 = j === sec.bars - 1 || j % 4 === 3;
        const variation = sec.groove + Number(lifted) + Number(turn2);
        const kp = slots(kicks, kickChoice + variation, meter);
        const bp = slots(basses, bassChoice + variation, meter);
        const pattern = (pitchChoice + Number(turn2) + Number(lifted)) % 4;
        const root = 36 + notes[0];
        let positions = ending || quiet ? [0] : pair ? [...kp] : bp;
        if (!quiet && !ending && !walk && !pair) {
          const pickup = turn2 && br() < b.activity * 0.6 ? w - 0.5 : kp.at(-1);
          if (br() < b.activity * 0.55 && positions.every((s) => Math.abs(s - pickup) >= 0.5))
            positions = [...positions, pickup].sort((x, y) => x - y);
        }
        const passing = turn2 && br() < 0.15 + 0.65 * b.activity * b.skill / 100 && kind !== "sub";
        const pitches = bassLine(kind, notes, next, positions, root, pattern, passing, w);
        positions.forEach((s, i) => {
          const gap = (positions[i + 1] ?? w) - s;
          const midi = pitches[i];
          const slide = kit === "drill" && i > 0 && pitches[i - 1] !== midi;
          const velocity = (kp.includes(s) ? 0.38 : s % 1 ? 0.255 : 0.32) * (0.72 + 0.28 * strength);
          sec.bassEvents.push({
            step8: start + s,
            duration8: gap * (ending || quiet ? 0.96 : gate),
            velocity,
            midi,
            ...slide ? { legato: true, prevMidi: pitches[i - 1] } : {}
          });
        });
        if (kit === "silent" || dna.drums === "zero_kit_solo") continue;
        const hits = /* @__PURE__ */ new Map();
        const add = (t, type, v) => {
          if (t < 0 || t >= w) return;
          const name = t + "/" + type;
          const velocity = v * strength;
          if ((hits.get(name)?.velocity || 0) < velocity) hits.set(name, { step8: start + t, type, velocity });
        };
        const accent = (lifted || sec.texture === "spotlight") && j === 0;
        if (kit === "chop") {
          (compound ? [1.5, 4.5] : w === 6 ? [2, 4] : [2, 6]).forEach((t) => {
            if (!ending && !quiet) add(t, "rim", 0.21);
          });
        } else {
          const jazz = airy || kit === "jazz";
          if ((ending || accent) && !airy && kit !== "drill") add(0, "crash", 0.31);
          for (const s of ending || quiet ? [0] : kp) add(s, "kick", airy ? 0.22 : s % 1 ? 0.35 : 0.47);
          if (!ending) {
            const back = compound ? [3] : w === 6 ? [2, 4] : kit === "drill" || quiet ? [4] : [2, 6];
            if (airy) {
              back.forEach((t) => add(t, "pedal_hat", 0.25));
              if (dr() < 0.32 + d.activity * 0.5) add(dr() < 0.5 ? 1 : 3, kit === "cool" ? "rim" : "snare", 0.22);
            } else for (const t of back) {
              const type = kit === "rim" || kit === "country" && snareChoice < 0.5 ? "rim" : ["gospel", "house", "clap"].includes(kit) ? "clap" : "snare";
              add(t, type, 0.41);
            }
            for (let t = 0; t < w; t++) {
              if (quiet && t % 2) continue;
              const on = t % (compound ? 3 : 2) === 0;
              if (jazz || kit === "shuffle") {
                if (on || back.includes(t - 1)) add(t, lifted && j % 4 === 0 && t === 0 ? "ride_bell" : "ride", on ? 0.24 : 0.16);
              } else if (kit === "house") {
                if (!on) add(t, "hihat_closed", 0.24);
              } else if (kit === "train") {
                add(t, "snare", on ? 0.14 : 0.21);
                if (on) add(t, "hihat_closed", 0.17);
              } else if (kit === "surf") {
                if (on || hatChoice > 0.27) add(t, "ride", on ? 0.25 : 0.14);
              } else {
                const ride = lifted && ["arena", "garage", "punk"].includes(kit);
                if (!(hatChoice < 0.25 && fast && !on)) add(t, ride ? "ride" : "hihat_closed", on ? 0.2 : 0.14);
                if (kit === "drill" && t % 4 === 3 || kit === "funk" && dr() < d.activity * 0.55) add(t + 0.5, "hihat_closed", 0.13);
              }
              if (["garage", "town", "rub", "gospel"].includes(kit) && !quiet && (lifted || on && hatChoice > 0.45))
                add(t, "tambourine", back.includes(t) ? 0.22 : 0.135);
              if (kit === "town" && on) add(t, "snare", 0.24);
            }
            if (!quiet && !airy && !fast && dr() < d.activity * 0.65) add(back[0] - 0.5, "snare", 0.14);
            if (turn2 && !quiet && dr() < 0.32 + 0.56 * d.activity) {
              const fill = kit === "surf" || fast || kit === "arena" || kit === "garage";
              if (fill) {
                for (const [name, h] of hits) if (h.step8 >= start + w - 1.5 && h.type !== "kick") hits.delete(name);
                if (d.skill > 45) add(w - 1.5, "hightom", 0.32);
                add(w - 1, "midtom", 0.37);
                add(w - 0.5, "lowtom", 0.4);
              } else if (kit === "drill" || kit === "house") add(w - 0.5, "hihat_closed", 0.25);
              else {
                add(w - 1, "snare", 0.23);
                if (d.skill > 50) add(w - 0.5, "snare", 0.32);
              }
            }
          }
        }
        sec.drumEvents.push(...Array.from(hits.values()).sort((x, y) => x.step8 - y.step8));
      }
    });
    return song;
  }

  // src/players.js
  var limit3 = (v, a, b) => Math.max(a, Math.min(b, v));
  function stream(label) {
    let x = 2166136261;
    for (const c of label) x = Math.imul(x ^ c.charCodeAt(0), 16777619);
    return () => {
      x ^= x << 13;
      x ^= x >>> 17;
      x ^= x << 5;
      return (x >>> 0) / 4294967296;
    };
  }
  function lineup(spec) {
    const group = spec.bandId || "House band";
    return Object.fromEntries(["lead", "chords", "bass", "drums"].map((role) => {
      const p = spec.players?.[role] || {}, id = String(p.id || group + "/" + role);
      const r = stream("player/" + id);
      return [role, {
        id,
        skill: limit3(Number(p.skill ?? spec.performance ?? 78), 0, 100),
        activity: limit3(p.activity ?? r(), 0, 1),
        touch: limit3(p.touch ?? r(), 0, 1),
        pocket: r() * 2 - 1,
        signature: r()
      }];
    }));
  }
  var idioms = {
    surf_rock: ["cascade twist pedal", 0.7, 2, 0.01, 0.94],
    garage_punk_60s: ["shout blues jab", 0.53, -2, 0.08, 0.76],
    classic_arena_rock: ["anthem soar blues", 0.47, 2, 0.01, 1.04],
    yacht_rock: ["arc turn float", 0.45, 1, 0.13, 1],
    rockabilly: ["bounce twist blues", 0.59, 0, 0.15, 0.76],
    ragtime: ["bounce turn skip", 0.69, 5, 0.21, 0.72],
    bebop: ["line turn skip", 0.79, 2, 0.17, 0.94],
    cool_jazz: ["float arc turn", 0.42, 1, 0.12, 1.06],
    soul_jazz: ["blues line bounce", 0.61, 0, 0.16, 0.92],
    sanctified_gospel: ["soar blues anthem", 0.55, 2, 0.08, 1.05],
    urban_gospel: ["float turn arc", 0.44, 1, 0.13, 1.06],
    motown_sound: ["shout bounce soar", 0.52, 2, 0.15, 0.82],
    neo_soul: ["arc float blues", 0.39, 0, 0.21, 1.05],
    p_funk: ["jab pedal skip", 0.54, -3, 0.25, 0.55],
    bluegrass: ["skip twist bounce", 0.76, 3, 0, 0.9],
    appalachian_folk: ["arc skip float", 0.47, 0, 0, 1],
    honky_tonk: ["float soar twist", 0.39, 3, 0.02, 1.08],
    bakersfield_country: ["twist bounce skip", 0.64, 1, 0.06, 0.79],
    delta_blues: ["blues pedal cascade", 0.38, -3, 0.13, 1.04],
    chicago_blues: ["blues twist shout", 0.49, 1, 0.17, 0.94],
    boom_bap: ["sample jab float", 0.34, -2, 0.2, 0.73],
    g_funk: ["soar float cascade", 0.36, 0, 0.17, 1.08],
    ny_drill: ["dark sample pedal", 0.32, 3, 0.04, 0.85],
    thrash_metal: ["dark pedal cascade", 0.8, -5, 0.02, 0.66],
    punk_77: ["shout jab anthem", 0.66, -1, -0.05, 0.8],
    synthpop: ["anthem skip arc", 0.55, 2, 0.1, 0.95],
    chicago_house: ["pedal jab sample", 0.43, 1, 0.26, 0.64],
    zydeco: ["bounce turn twist", 0.62, 1, 0.16, 0.86]
  };
  var contours = {
    cascade: [7, 5, 4, 2, 0, -2, -4, 0],
    twist: [0, 4, 7, 5, 4, 2, 4, 0],
    pedal: [0, 0, 7, 0, 5, 0, 3, 0],
    shout: [0, 0, 0, 3, 3, 5, 3, 0],
    blues: [0, 3, 5, 6, 7, 5, 3, 0],
    jab: [0, 0, -2, 0, 5, 0, -3, 0],
    anthem: [0, 5, 7, 7, 5, 9, 7, 5],
    soar: [0, 7, 9, 12, 9, 7, 5, 4],
    arc: [0, 2, 4, 7, 5, 4, 2, 0],
    turn: [0, 2, -1, 0, 4, 2, 0, -3],
    float: [5, 4, 2, 0, 2, -3, 0, 4],
    bounce: [0, 7, 4, 7, 0, 4, 5, 7],
    skip: [0, 4, 2, 7, 4, 9, 5, 4],
    line: [0, 3, 7, 10, 9, 7, 5, 4],
    sample: [0, 0, -5, -2, 0, 0, -5, 3],
    dark: [0, 1, 0, -5, 0, 1, 3, 1]
  };
  function leadDesign(spec, style, seed) {
    const p = lineup(spec).lead;
    const [family, density, shift, offbeat, gate] = idioms[style];
    const choices = family.split(" ");
    const r = stream(style + "/" + seed + "/" + (spec.melodyVariation || 0));
    const pick = () => choices[Math.floor(r() * choices.length)];
    const signature = choices[Math.floor(p.signature * choices.length)];
    const cards2 = new Set((spec.cards || []).map((c) => String(c.type || c).toLowerCase()));
    const writing = limit3(spec.songwriting ?? 70, 0, 100) / 100;
    const details2 = limit3(spec.complexity ?? 50, 0, 100) / 100;
    const reuse = limit3((spec.catchiness ?? 55) / 100 * 0.52 + writing * 0.22 + (cards2.has("hook") ? 0.32 : 0), 0, 0.97);
    const main = r() < 0.33 ? signature : pick();
    const shape = r(), direction = shape < 0.25 ? -1 : 1;
    const base = contours[main].map((n) => direction * n);
    const palette = [base, base, contours[pick()], contours[signature], contours[pick()].slice().reverse()];
    return {
      density: density + 0.16 * (p.activity - 0.5) + 0.23 * (details2 - 0.5),
      shift,
      offbeat,
      gate,
      palette,
      reuse,
      hook: cards2.has("hook"),
      riff: cards2.has("riff"),
      solo: cards2.has("solo"),
      details: details2,
      writing,
      signature
    };
  }
  function expression(song, profiles2, design) {
    const { spec, effDNA } = song;
    const mode = spec.take || "studio", live = mode === "live", demo = mode === "rehearsal";
    const electronic = /drill|house|synthpop|boom_bap|g_funk/.test(effDNA.primaryStyle.id);
    for (const sec of song.sections) {
      const w = sec.eighthsPerBar;
      for (const [role, field] of Object.entries({ lead: "leadEvents", chords: "compEvents", bass: "bassEvents", drums: "drumEvents" })) {
        const p = profiles2[role], rough = 1 - p.skill / 100;
        const tight = electronic && (role === "drums" || role === "bass") ? 0.16 : 1;
        const looseness = (demo ? 1.65 : live ? 1.27 : 0.78) * tight;
        const events = sec[field];
        let prev;
        const seed = [p.id, song.seed, spec.takeSeed || 0, mode, role].join(":");
        const local = stream(seed + "/" + sec.seed), motif = stream(seed + "/refrain");
        const compKeys = /grand|rhodes|piano|organ|pad|clavinet/.test(effDNA.comp);
        for (const e of events) {
          const r = sec.key === "chorus" && e.step8 < w ? motif : local;
          const bar = Math.floor(e.step8 / w), accent = e.step8 % w === 0;
          const phrase = Math.sin(Math.PI * (e.step8 % (w * 2)) / (w * 2));
          const hit2 = role === "drums" && e.type === "snare" ? 3 : 0;
          const delta = (p.pocket * 7 + hit2 + (r() - 0.5) * (6 + rough * 29) + (live ? -2 : 0)) * looseness;
          const looseKit = sec.calls && role === "drums" && ["snare", "lowtom", "midtom", "hightom", "tambourine"].includes(e.type);
          e.offsetMs = +(e.step8 === 0 ? Math.max(0, delta) : delta + (looseKit ? (r() - 0.58) * 23 : 0)).toFixed(2);
          const strength = (0.91 + p.touch * 0.16) * (1 + (r() - 0.5) * (0.08 + rough * 0.24) + (accent ? 0.055 : 0) + 0.07 * (phrase - 0.5));
          if (!(spec.genreDNA && spec.blueprintVersion >= 24)) e.velocity = +limit3(e.velocity * strength * (live ? 1.055 : demo ? 0.96 : 1), 0.015, 0.95).toFixed(5);
          const last = song.spec.structure !== "simple" && sec.index === song.sections.length - 1 && bar === sec.bars - 1;
          if (role === "lead") {
            e.legato = !!(e.legato && /guitar|steel|slide|whistle|harmonica|fuzz/.test(effDNA.lead) && r() < 0.38);
            e.slide = !last && (!prev || e.step8 - prev.step8 > 1.5 || r() < 0.32);
            e.pick = !last && (sec.key === "solo" || r() < 0.54 + 0.39 * p.activity);
            if (!last) e.gateFactor = limit3(design.gate * (0.96 + r() * 0.08) * (live ? 0.97 : 1), 0.48, 1.1);
            prev = e;
          } else if (role === "chords") {
            e.strumMs = compKeys ? 1 : Math.round(limit3(e.strumMs * (0.72 + p.touch * 0.54 + r() * 0.19), 4, 24));
            if (!last && compKeys && /organ|pad/.test(effDNA.comp)) e.duration8 = Math.min(w - e.step8 % w, e.duration8 * 1.08);
            if (sec.tempo19) e.duration8 = Math.min(e.duration8, sec.stopAt - e.step8);
            for (const stop of sec.stops || []) if (e.step8 < stop.from) e.duration8 = Math.min(e.duration8, stop.from - e.step8);
          }
        }
      }
    }
  }
  function performBand(song, scales) {
    const profiles2 = lineup(song.spec), design = leadDesign(song.spec, song.effDNA.primaryStyle.id, song.seed);
    song.players = profiles2;
    if (song.study) {
      expression(song, profiles2, design);
      return song;
    }
    performRhythm(song, profiles2);
    if (song.spec.interplay && song.spec.interplay !== "classic") {
      for (const sec of song.sections) {
        const w = sec.eighthsPerBar;
        const mode = song.spec.interplay === "auto" ? ["reply", "lock", "space"][Math.floor(profiles2.chords.signature * 3 + song.seed + sec.index) % 3] : song.spec.interplay;
        sec.interplay = mode;
        const kicks = sec.drumEvents.filter((e) => e.type === "kick");
        for (const e of sec.bassEvents) {
          if (kicks.some((k) => k.step8 === e.step8)) e.velocity *= mode === "lock" ? 1.27 : 1.09;
        }
        for (const e of sec.compEvents) {
          const busy = sec.leadEvents.some((l) => l.step8 <= e.step8 && l.step8 + l.duration8 > e.step8);
          if (mode === "lock") {
            if (kicks.some((k) => k.step8 === e.step8)) e.velocity *= 1.2;
            else e.duration8 *= 0.65;
          } else if (busy) {
            e.velocity *= mode === "space" ? 0.56 : 0.82;
            e.duration8 *= 0.74;
          } else e.velocity *= 1.16;
        }
        if (mode === "reply" && sec.compEvents.length) {
          for (let bar = 1; bar < sec.bars - 1; bar += 2) {
            const end = (bar + 1) * w, at3 = end - 1.5;
            if (sec.leadEvents.some((e) => e.step8 < end && e.step8 >= at3)) continue;
            if (sec.compEvents.some((e) => e.step8 < end && e.step8 >= at3)) continue;
            for (const e of sec.compEvents) if (e.step8 < at3 && e.step8 + e.duration8 > at3) e.duration8 = at3 - e.step8;
            const last = sec.leadEvents.filter((e) => e.step8 < at3).at(-1);
            if (!last) continue;
            const tones = sec.chords[bar].map((pc5) => 48 + pc5).sort((a, b) => Math.abs(a - last.midi) - Math.abs(b - last.midi));
            for (let i = 0; i < 2; i++) sec.compEvents.push({ ...sec.compEvents[0], step8: at3 + i * 0.75, duration8: 0.55, velocity: 0.17, chordMidis: [tones[i % tones.length]], answer: true });
          }
          sec.compEvents.sort((a, b) => a.step8 - b.step8);
        }
      }
    }
    arrangeIdioms(song, profiles2, stream);
    lockPocket(song);
    if (scales) surfRhythm(song, profiles2, stream, scales);
    expression(song, profiles2, design);
    if (song.lockedPocket) for (const sec of song.sections) {
      const timing = /* @__PURE__ */ new Map();
      for (const field of ["drumEvents", "bassEvents", "compEvents", "leadEvents"]) for (const e of sec[field]) {
        if (!timing.has(e.step8)) timing.set(e.step8, e.offsetMs);
        e.offsetMs = timing.get(e.step8);
      }
    }
    return song;
  }

  // src/arrangement.js
  var charts2 = {
    twoStep: "1 1 5:7 1|1 4 5:7 1|1 1 4 1|1:7 4 1 5:7|1 5:7 1 1|1 4 1 1",
    surf: "1 4 1 5|1m b7 b6 5|1 6m 4 5|1 b7 4 1|1m 4m 5 1m|1 2m 5 1",
    garage: "1m b7 4 5|1 b7 4 1|1m b3 4 b7|1 4 b7 4|1m b6 b7 1m|1 b3 4 5",
    country: "1 1 4 5|1 4 5 1|1 6m 4 5|1 5 4 1|1 4 1 5|1 2:7 5:7 1",
    pop: "1 5 6m 4|6m 4 1 5|1 4 2m 5|4 5 3m 6m|1 6m 2m 5|1 3m 4 5",
    rock: "1 b7 4 1|1 5 4 5|1 4 6m 5|1m b6 b3 b7|1 4 b7 1|1m b7 4 1m",
    jazz: "2m7 5:7 1M7 6:7|1M7 6m7 2m7 5:7|3m7 6:7 2m7 5:7|1M7 4M7 2m7 5:7|1M7 3m7 6m7 2m7|2m7 5:7 3m7 6:7",
    modal: "1m7 4:7 1m7 4:7|1m7 b7M7 4:7 1m7|1m7 b3M7 2m7 5:7|1m7 4:7 b7M7 1m7|1m7 b6M7 2m7 5:7",
    soul: "1M7 6m7 2m7 5:7|1 4 6m 5|1 3m7 4 5:7|4M7 3m7 2m7 5:7|1 4 1 5:7|1 6m7 4 5:7",
    stride: "1 6:7 2m 5:7|1 3:7 6m 2:7|1 1:7 4 4m|1 2:7 5:7 1|1 6:7 2:7 5:7",
    funk: "1:7 1:7 4:7 1:7|1m7 4:7 1m7 b7|1m7 1m7 b7 4:7|1:7 b3:7 4:7 1:7|1m7 b7 1m7 4:7",
    blues: "1:7 1:7 4:7 5:7|1:7 4:7 1:7 5:7|1:7 4:7 5:7 1:7|1:7 1:7 4:7 1:7",
    minor: "1m b6 b3 b7|1m b7 b6 5|1m 4m b7 b3|1m b3 b7 4m|1m b6 4m 5|1m b7 1m b6",
    dark: "1m b2 1m b7|1m 1m b6 5|1m b6 b2 1m|1m b7 b6 b2|1m b2 b6 5",
    metal: "1p b2p b7p b6p|1p b3p b2p 1p|1p 1p b5p 4p|1p b6p b7p b2p|1p 4p b3p b2p",
    punk: "1p b6p b7p 5p|1p 4p 5p 4p|1p b3p b7p 4p|1p 5p 4p 1p|1p b7p 4p 5p|1p 4p b7p 1p"
  };
  var profiles = {
    surf_rock: "surf drive",
    garage_punk_60s: "garage rock",
    classic_arena_rock: "rock rock",
    yacht_rock: "jazz soul",
    rockabilly: "country train",
    ragtime: "stride stride",
    bebop: "jazz walk",
    cool_jazz: "modal walk",
    soul_jazz: "funk walk",
    sanctified_gospel: "soul gospel",
    urban_gospel: "soul soul",
    motown_sound: "soul motown",
    neo_soul: "modal soul",
    p_funk: "funk funk",
    bluegrass: "country train",
    appalachian_folk: "country pick",
    honky_tonk: "country train",
    bakersfield_country: "country drive",
    delta_blues: "blues pick",
    chicago_blues: "blues shuffle",
    boom_bap: "minor breaks",
    g_funk: "modal funk",
    ny_drill: "dark drill",
    thrash_metal: "metal metal",
    punk_77: "punk punk",
    synthpop: "pop dance",
    chicago_house: "modal house",
    zydeco: "twoStep shuffle"
  };
  var intervals2 = { sus: [0, 5, 7], add9: [0, 4, 7, 14], ":6": [0, 4, 7, 9], m6: [0, 3, 7, 9], dim: [0, 3, 6, 9], m9: [0, 3, 10, 14], ":9": [0, 4, 10, 14], "": [0, 4, 7], m: [0, 3, 7], p: [0, 7], ":7": [0, 4, 7, 10], m7: [0, 3, 7, 10], M7: [0, 4, 7, 11] };
  var names2 = "C C# D Eb E F F# G Ab A Bb B".split(" ");
  function chord(token, tonic) {
    const [, alteration, d, q, under] = /^([b#]?)([1-7])([^/]*)(?:\/([1-7]))?$/.exec(token);
    const degree = (n) => [0, 2, 4, 5, 7, 9, 11][n - 1];
    const root = (tonic + degree(d) + ({ "#": 1, "b": -1 }[alteration] ?? 0) + 12) % 12;
    if (under) return { notes: intervals2[q].map((i) => (root + i) % 12), name: names2[root] + "/" + names2[(tonic + degree(under)) % 12] };
    return { notes: intervals2[q].map((i) => (root + i) % 12), name: names2[root] + (q === "p" ? "5" : q === "M7" ? "maj7" : q === "dim" ? "dim7" : q.replace(":", "")) };
  }
  var idioms2 = {
    surf_rock: "1m b7 b6 5:7|1 1 b7 4|1m b2 1m 5|1 4 4m 1",
    garage_punk_60s: "1 b7 b3 4|1m 1m b7 4|1 1 b3 4|1m 4 b3 1m",
    classic_arena_rock: "1 4add9 1 5sus|1 b7 4 5|1 5 6m 4add9|1m b3 b7 4",
    yacht_rock: "1M7 3m7 4M7 5sus|4M7 3m7 2m9 5:9|1M7 6:7 2m9 b2:7|2m9 5:9 1M7 4M7",
    rockabilly: "1 1:7 4 5:7|1 4:7 1 5:7|1:6 1:6 4 5:7|1 4 2:7 5:7",
    ragtime: "1 6:7 2:7 5:7|4 4m 1 5:7|1 2dim 3m 6:7|1 3:7 6m 5:7",
    bebop: "1M7 b3dim 2m7 5:7|2m7 5:9 1:6 6:7|3m7 b3:7 2m7 b2:7|3:7 6:7 2:7 5:7",
    cool_jazz: "1m7 1m7 b2m7 b2m7|1m9 1m9 4:9 4:9|1m7 4:9 1m7 1m7|1m7 2m7 b3M7 2m7",
    soul_jazz: "1:9 4:9 1:9 5:7|1m7 1m7 4:9 b7:7|1:7 4:7 1:7 b7:7|1m7 4:9 b7M7 5:7",
    sanctified_gospel: "1 1:7 4 4m|1 4 1 5sus|1 6:7 2m7 5:7|4 4dim 1 5:7",
    urban_gospel: "1M7 3:7 6m7 5sus|4M7 3m7 6m7 2m9|1M7 6:7 2m9 5:9|1 4M7 2m7 5sus",
    motown_sound: "1 2m 3m 4|1 6m 4 5:7|1 2m 4 5|1 4 2m 5:7",
    neo_soul: "1m9 4:9 b7M7 b3M7|1m7 b3M7 b6M7 5:7|1m9 4:9 1m9 b2:7|1m9 b7M7 4:9 4m6",
    p_funk: "1:9 1:9 1:9 b7:9|1m7 b3:7 4:7 1m7|1:9 1:9 1:9 1:9|1m7 1m7 4:9 4:9",
    bluegrass: "1 4 1 1|1 b7 4 1|1 1 5:7 1|1 4 1 5:7",
    appalachian_folk: "1 1 b7 1|1 4 1 b7|1 1 5 1|1 b7 4 1",
    honky_tonk: "1 1:7 4 4|1 6:7 2:7 5:7|1 4 4m 1|1 1 2:7 5:7",
    bakersfield_country: "1 1 5:7 1|1 4 5:7 1|1 b7 4 1|1 1:7 4 1",
    delta_blues: "1 1 1:7 1|1 4 1 1|1 1 4 1",
    chicago_blues: "1:9 4:9 1:7 1:7|1:7 4:7 1:7 1:9|1:9 1:9 1:7 1:7",
    boom_bap: "1m7 b3M7 1m7 b7|1m7 1m7 b6M7 b6M7|1m 1m b3 4m|1m7 b6M7 4m7 5:7",
    g_funk: "1m7 4:9 1m7 4:9|1m7 1m7 b7 4|1m9 b7 1m9 b7|1m7 b3 4 4",
    ny_drill: "1m 1m 1m b2|1m b2 1m b2|1m 1m b2 b2|1m b7 b2 1m",
    thrash_metal: "1p 1p b2p b5p|1p b2p 1p b3p|1p b5p b2p 1p|1p b6p b5p 4p",
    punk_77: "1p 1p 4p 5p|1p b7p 4p 1p|1p 4p 1p 5p|1p b3p 4p b7p",
    synthpop: "6m 5 4add9 1|1 5sus 4 6m|1add9 6m 4 5|4 1 5 6m",
    chicago_house: "1m7 1m7 4m7 4m7|1m7 b7 1m7 b7|1m7 1m7 1m7 b7|1m7 b6M7 b3M7 b7",
    zydeco: "1 1 5 5|1 5 1 5|1 4:7 1 5:7|1 5:7 1 1"
  };
  var forms = {
    pop: ["ivcvcbco", "vvcvcco", "ivcvsc", "ivcvcbc", "vcvcsco", "ivvcsbc"],
    jazz: ["ivvbvssvo", "vvbvsvbv", "ivsvbvo", "vvbvsv", "ivbvsvvo"],
    dance: ["ivcvcbcco", "ivbcbcco", "ivcvbcvo", "ivcvbcco", "vcvcbco"],
    roots: ["vvcvsco", "ivcvscvo", "vsvcvco", "ivsvsvo", "vscvco"],
    loud: ["ivcvcso", "vcvcbc", "ivvcsco", "vcvcsco", "ivcvcbco"],
    blues: ["vsv", "ivsv", "vsvs", "ivvsvo", "vvsvo"],
    riff: ["ivcvscvo", "ivvbvso", "vcvsc", "ivsvbvo", "ivcsco"],
    beats: ["ivcvcvo", "cvccvo", "ivcvco", "ivbvcvo", "vcvcbo"]
  };
  var labels2 = { i: "intro", v: "verse", c: "chorus", b: "bridge", s: "solo", o: "outro" };
  function bluesChorus(delta, pick, solo) {
    const lines = delta ? [
      ["1 1 1 1:7", "1 4 1 1", "1:7 1 1 1", "1 4:7 1 1:7", "1:7 4 1 1", "1:7 1:7 1:7 1:7"],
      ["4 4 1 1", "4:7 4 1:7 1", "4 4:7 1 1:7"],
      ["5 4 1 5", "5:7 4:7 1 5:7", "5 5 1 1"]
    ] : [
      ["1:7 1:7 1:7 1:7", "1:7 4:7 1:7 1:7", "1:9 4:9 1:9 1:7", "1:9 1:9 1:7 1:7", "1:7 4:9 1:9 1:7", "1:9 4:7 1:7 1:9"],
      ["4:7 4:7 1:7 1:7", "4:9 4:9 1:9 1:7", "4:7 b5dim 1:7 6:7"],
      ["5:7 4:7 1:7 5:7", "5:9 4:9 1:9 5:9", "2m7 5:7 1:7 5:7"]
    ];
    return lines.map((line, i) => line[(pick("line" + i, line.length) + (solo && i ? 1 : 0)) % line.length]).join(" ").split(" ");
  }
  function architecture(spec, dna, seed, rand, manual) {
    const id = dna.primaryStyle.id;
    const color2 = dna.blendRole === "harmony" && dna.blendStyle ? dna.blendStyle.id : id;
    const family = profiles[color2].split(" ")[0];
    const g = profiles[id].split(" ")[1];
    const feel = dna.blendRole === "rhythm" && dna.blendStyle ? profiles[dna.blendStyle.id].split(" ")[1] : g;
    const group = /blues/.test(id) ? "blues" : /surf_rock|p_funk/.test(id) ? "riff" : /boom_bap|ny_drill|g_funk/.test(id) ? "beats" : /walk|stride/.test(g) ? "jazz" : /dance|house/.test(g) ? "dance" : /train|pick|shuffle/.test(g) ? "roots" : /metal|punk|rock/.test(g) ? "loud" : "pop";
    const auto = !spec.structure || spec.structure === "auto";
    const choose2 = (tag, n) => Math.floor(rand(seed + "/" + id + "/" + tag) * n);
    const pick = (tag, n) => (choose2(color2 + "/" + tag, n) + (spec.harmonyVariation || 0)) % n;
    const keys2 = auto ? [...forms[group][choose2("form", forms[group].length)]].map((k) => labels2[k]) : manual;
    if (auto && dna.surfChart === "interchange" && !keys2.includes("bridge")) {
      const spotlight = keys2.indexOf("solo");
      if (spotlight >= 0) keys2[spotlight] = "bridge";
      else keys2.splice(keys2.length - 1, 0, "bridge");
    }
    const pool = [...new Set((idioms2[color2] + "|" + charts2[family]).split("|"))];
    const base = pick("verse", pool.length);
    const signature = spec.bandId == null ? 0 : Math.floor(rand("band/" + spec.bandId + "/" + feel) * 4);
    const groove = (choose2("groove/" + feel, 4) + signature + (spec.grooveVariation || 0)) % 4;
    const power = family === "metal" || family === "punk";
    let home = power ? "1p" : family === "blues" ? "1:7" : /modal|minor|dark/.test(family) ? "1m7" : ["jazz", "soul"].includes(family) ? "1M7" : pool[base].split(" ").find((x) => x.startsWith("1")) || "1";
    if (!power && family !== "blues" && ["ionian", "aeolian"].includes(spec.mode)) home = spec.mode === "ionian" ? "1" : "1m";
    const isMinor = home.startsWith("1m");
    const dominant = power ? "5p" : /jazz|soul|stride|country|blues/.test(family) ? "5:7" : "5";
    const lengths = {
      verse: choose2("verse-bars", 3) === 0 ? 4 : 8,
      chorus: choose2("chorus-bars", 2) ? 8 : 4,
      bridge: group === "jazz" ? 8 : 4,
      solo: choose2("solo-bars", 3) ? 8 : 4,
      intro: choose2("intro-bars", 2) ? 4 : 2,
      outro: choose2("tag-bars", 2) ? 2 : 4
    };
    if (group === "blues") lengths.verse = lengths.solo = 12;
    if (group === "jazz") lengths.verse = 8;
    const budget = Math.min(64, Math.max(24, Math.floor((dna.primaryStyle.bpm || 120) * 0.52)));
    const barsTotal = () => keys2.reduce((s, k) => s + lengths[k], 0);
    if (auto) {
      for (const k of ["intro", "outro", "bridge", "solo", "verse", "chorus"]) {
        if (barsTotal() <= budget) break;
        if (lengths[k] === 12) continue;
        lengths[k] = Math.min(lengths[k], k === "intro" || k === "outro" ? 2 : 4);
      }
      if (group === "blues" && barsTotal() > budget && keys2.length >= 4 && keys2.filter((k) => k === "verse" || k === "solo").length > 3)
        keys2.splice(keys2.indexOf("verse"), 1);
    }
    const head = pool[base].split(" ");
    const chorus = pool[(base + 1 + choose2("lift", pool.length - 1)) % pool.length].split(" ");
    const vamp = /house|drill|boom_bap|g_funk|p_funk/.test(color2);
    const decorate = (token) => {
      if (/^1(m|m7|m9|M7)?$/.test(token) && family !== "blues" && family !== "funk") {
        if (token.startsWith("1m") !== isMinor) return home;
      }
      if (isMinor && ["garage", "surf", "rock"].includes(family)) {
        if (token === "6m") return "b6";
        if (token === "2m") return "4m";
      }
      return token;
    };
    return keys2.map((key, i) => {
      const final = i === keys2.length - 1 && spec.structure !== "simple";
      const short = key === "intro" || key === "outro";
      const bars = auto ? lengths[key] : 4;
      const blues = bars === 12 && family === "blues";
      const role = key === "intro" ? "chorus" : key === "outro" ? "verse" : key;
      const a = role === "verse" ? head : role === "chorus" ? chorus : role === "solo" && choose2("solo-back", 3) ? head : pool[pick(role, pool.length)].split(" ");
      const b = pool[pick(role + "-response", pool.length)].split(" ");
      let tokens = Array.from({ length: bars }, (_, j) => j < 4 || vamp ? a[j % 4] : j % 4 < 2 ? a[j % 4] : b[j % 4]);
      if (blues) tokens = bluesChorus(color2 === "delta_blues", pick, key === "solo");
      else {
        if (role === "verse" && !short) {
          const turn2 = choose2("turn", 6);
          if (turn2 === 1) tokens[1] = tokens[0];
          if (turn2 === 2) tokens[2] = b[2];
          if (turn2 === 3) tokens[1] = b[1];
          if (turn2 === 4) tokens[3] = b[3];
        }
        if (key === "bridge" && !vamp) {
          tokens[0] = power ? "4p" : isMinor ? "b6" : "4";
          tokens[bars - 1] = dominant;
        }
        if (bars === 2 && key === "intro" && !vamp) tokens[1] = dominant;
        if (!vamp && bars >= 4 && key === "verse" && keys2[i + 1] === "chorus" && choose2("lead-in", 2)) tokens[bars - 1] = dominant;
        tokens = tokens.map(decorate);
      }
      if (final) tokens[bars - 1] = home;
      const texture = short ? key === "intro" ? ["pickup", "build", "full"][choose2("entry", 3)] : "release" : key === "bridge" ? "breakdown" : key === "solo" ? "spotlight" : key === "chorus" ? "lift" : keys2.slice(0, i).includes("verse") ? "answer" : "pocket";
      return applyChart({ key, bars, final, tokens, feel, family, groove, texture }, dna);
    });
  }
  function voice(notes, prior2) {
    let v = notes.map((p) => 48 + p).sort((a, b) => a - b), best, cost = Infinity;
    for (let i = 0; i < notes.length; i++) {
      for (const shift of [-12, 0, 12]) {
        const option = v.map((n) => n + shift);
        if (option[0] < 44 || option.at(-1) > 72) continue;
        const score = option.reduce((s, n, j) => s + Math.abs(n - (prior2?.[j] ?? 52 + 4 * j)), 0);
        if (score < cost) {
          cost = score;
          best = option;
        }
      }
      v.push(v.shift() + 12);
    }
    return best;
  }
  function chartFor(plan, tonic, scale) {
    const data = plan.tokens.map((t) => scale ? fitChord(t, tonic, scale, names2) : chord(t, tonic));
    return { chords: data.map((x) => x.notes), chordNames: data.map((x) => x.name) };
  }
  var grids = {
    drive: ["0346 0246 04", "0247 0346 035", "01346 02457 045", "036 0247 03"],
    rock: ["0346 0246 04", "0257 0245 05", "014 0146 014", "0367 0347 034"],
    punk: ["01234567 01234567 045", "012456 01234567 034", "023467 023467 0145", "0123456 0124567 035"],
    metal: ["013457 013457 013457", "012346 012346 0134", "01456 01456 0145", "0124567 0124567 01457"],
    train: ["26 04 04", "1367 0246 04", "26 0347 045", "236 046 04"],
    stride: ["26 04 04", "267 04 04", "236 04 04", "126 04 04"],
    pick: ["0246 04 04", "036 046 04", "1357 04 04", "0347 0246 04"],
    walk: ["16 0246 04", "035 0246 05", "37 0246 04", "0257 0246 03"],
    funk: ["136 0356 035", "257 0147 014", "1347 0346 034", "356 0257 05"],
    soul: ["05 035 05", "037 0347 034", "16 0457 045", "046 036 03"],
    gospel: ["0246 0246 04", "034 0346 034", "025 0247 05", "146 0146 014"],
    motown: ["26 02467 04", "236 01346 034", "1267 02457 045", "246 03467 04"],
    shuffle: ["0246 0246 04", "0347 0247 04", "136 0246 045", "0256 02456 04"],
    breaks: ["05 05 035", "03 036 036", "16 047 047", "047 035 035"],
    drill: ["0 036 036", "06 037 037", "03 035 035", "15 057 057"],
    dance: ["0246 0246 0246", "1357 0357 0246", "034 01234567 0246", "0257 0145 0246"],
    house: ["1357 1357 0246", "136 0357 0246", "357 0347 0246", "1257 0157 0246"]
  };
  function arrange(plan, chords, energy2, dna, meter, random, nextRoot) {
    const { feel, texture, bars, groove, final } = plan;
    const w = meter === "4/4" ? 8 : 6;
    const compEvents = [], bassEvents = [], drumEvents = [];
    let prior2;
    const brisk = ["punk", "metal", "drive"].includes(feel), jazz = feel === "walk";
    for (let bar = 0; bar < bars; bar++) {
      let hit3 = function(s, type, v) {
        const id = s + "/" + type;
        if (!hits.has(id)) hits.set(id, { step8: start + s, type, velocity: v * energy2 * (0.945 + 0.1 * random()) });
      };
      var hit2 = hit3;
      const start = bar * w, notes = chords[bar], ending = final && bar === bars - 1;
      const sparse = bar < bars / 2 && ["pickup", "build", "breakdown"].includes(texture);
      const lift = texture === "lift" || texture === "answer";
      const variant = (groove + Number(lift) + Number(bar % 4 === 3)) % 4;
      let [comp2, bass2, kick] = grids[feel][variant].split(" ").map((p) => [...p].map(Number));
      if (w === 6) {
        [comp2, bass2, kick] = meter === "6/8" ? [[[0, 3], [0, 2, 3, 5], [1, 3, 5], [0, 3, 5]][variant], variant % 2 ? [0, 2, 3, 5] : [0, 3], [0, variant % 2 ? 4 : 3]] : [[[2, 4], [0, 2, 4], [0, 4], [1, 2, 4]][variant], variant % 2 ? [0, 2, 4] : [0, 4], [0]];
      }
      if (sparse) {
        comp2 = texture === "breakdown" ? [] : [0];
        bass2 = texture === "pickup" ? [] : [0];
        kick = [0];
      }
      if (ending) {
        comp2 = [0];
        bass2 = [0];
        kick = [0];
      }
      const voiced2 = voice(notes, prior2);
      prior2 = voiced2;
      const keys2 = /organ|piano|pad|clavinet/.test(dna.comp);
      comp2.forEach((s, i) => {
        const gap = (comp2[i + 1] ?? w) - s;
        const short = /funk|train|stride|motown|house/.test(feel);
        const pitches = feel === "pick" && !ending ? [voiced2[(i + bar) % voiced2.length]] : voiced2;
        compEvents.push({
          step8: start + s,
          duration8: ending ? w - 0.35 : short ? Math.min(0.72, gap) : gap * (brisk ? 0.79 : 0.92),
          chordMidis: pitches,
          velocity: (i ? 0.18 : 0.23) * energy2 * (texture === "spotlight" ? 0.78 : 1),
          strumMs: keys2 ? 2 : brisk ? 9 : 15,
          upstroke: !!(s % 2)
        });
      });
      const root = 36 + notes[0], next = chords[bar + 1]?.[0] ?? nextRoot ?? chords[0][0];
      bass2.forEach((s, i) => {
        const fifth = root > 43 ? root - 5 : root + 7;
        const third = root + (notes.includes((root + 3) % 12) ? 3 : 4);
        const gap = (bass2[i + 1] ?? w) - s;
        let midi = i === 0 ? root : brisk ? i % 4 === 3 ? fifth : root : jazz || feel === "shuffle" ? [root, third, fifth, third][i % 4] : i % 2 ? fifth : root;
        if (i && s >= w - 2 && (jazz || bar % 2 && random() < 0.6)) midi = 36 + next - 1;
        if (feel === "drill") midi = i ? root + (i === 1 ? 1 : 12) : root;
        bassEvents.push({
          step8: start + s,
          midi,
          duration8: gap * 0.91,
          velocity: (i ? 0.32 : 0.39) * (0.72 + 0.28 * energy2),
          legato: feel === "drill" && i === 1,
          prevMidi: root
        });
      });
      if (dna.drums === "zero_kit_solo" || sparse && texture === "pickup") continue;
      const hits = /* @__PURE__ */ new Map();
      if (ending || bar === 0 && (texture === "lift" || texture === "spotlight")) hit3(0, "crash", 0.35);
      kick.forEach((s) => hit3(s, "kick", 0.48));
      if (!ending) {
        const back = w === 6 ? meter === "6/8" ? [3] : [2, 4] : feel === "drill" || sparse ? [4] : [2, 6];
        back.forEach((s) => hit3(s, "snare", 0.41));
        if (feel === "motown" && !sparse && w === 8) [0, 4].forEach((s) => hit3(s, "snare", 0.22));
        for (let s = 0; s < w; s++) {
          if (sparse && s % 2) continue;
          const ride = jazz || dna.drums === "surf_tom_ride" || lift && brisk && variant % 2;
          hit3(s, ride ? "ride" : "hihat_closed", s % (meter === "6/8" ? 3 : 2) ? 0.14 : 0.22);
          if (feel === "drill" && s % 4 === 3) hit3(s + 0.5, "hihat_closed", 0.17);
        }
        if (bar === bars - 1 || bar % 4 === 3) {
          const pattern = [[w - 1], [w - 1, w - 0.5], [w - 2, w - 1], []][Math.floor(random() * 4)];
          pattern.forEach((s) => hit3(s, "snare", 0.31));
        }
      }
      drumEvents.push(...[...hits.values()].sort((x, y) => x.step8 - y.step8));
    }
    return { compEvents, bassEvents, drumEvents };
  }

  // src/composer.js
  var PMG = {};
  PMG.VERSION = APP_VERSION;
  var scoreVersion = (spec) => spec.schema && !spec.tempoFeel && !spec.soundMode ? "0.19.0" : APP_VERSION;
  var PC_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  var NOTE_TO_PC = {
    C: 0,
    "C#": 1,
    Db: 1,
    D: 2,
    "D#": 3,
    Eb: 3,
    E: 4,
    F: 5,
    "F#": 6,
    Gb: 6,
    G: 7,
    "G#": 8,
    Ab: 8,
    A: 9,
    "A#": 10,
    Bb: 10,
    B: 11
  };
  var SCALES = {
    ionian: { name: "Major (Ionian)", degrees: [0, 2, 4, 5, 7, 9, 11] },
    harmonic_minor: { name: "Harmonic minor", degrees: [0, 2, 3, 5, 7, 8, 11] },
    aeolian: { name: "Natural Minor", degrees: [0, 2, 3, 5, 7, 8, 10] },
    mixolydian: { name: "Mixolydian", degrees: [0, 2, 4, 5, 7, 9, 10] },
    dorian: { name: "Dorian", degrees: [0, 2, 3, 5, 7, 9, 10] },
    double_harmonic_major: { name: "Double harmonic major", degrees: [0, 1, 4, 5, 7, 8, 11] },
    phrygian_dominant: { name: "Phrygian dominant", degrees: [0, 1, 4, 5, 7, 8, 10] },
    phrygian: { name: "Phrygian", degrees: [0, 1, 3, 5, 7, 8, 10] },
    blues_hex: { name: "Blues Hexatonic", degrees: [0, 3, 5, 6, 7, 10] },
    bebop_dom: { name: "Bebop Dominant", degrees: [0, 2, 4, 5, 7, 9, 10, 11] },
    gospel_oct: { name: "Gospel Octatonic", degrees: [0, 2, 3, 4, 5, 7, 9, 10] },
    maj_pentatonic: { name: "Major Pentatonic", degrees: [0, 2, 4, 7, 9] },
    min_pentatonic: { name: "Minor Pentatonic", degrees: [0, 3, 5, 7, 10] }
  };
  function pc4(n) {
    return (Math.round(Number(n) || 0) % 12 + 12) % 12;
  }
  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }
  function hashStr(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }
  function mulberry32(seed) {
    let a = seed >>> 0 || 1831565813;
    return function() {
      a = a + 1831565813 >>> 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function nearestMidiWithPc(targetMidi, targetPc, minM, maxM) {
    const t = pc4(targetPc);
    let best = clamp(Math.round(targetMidi), minM, maxM);
    let bestD = 999;
    for (let m = minM; m <= maxM; m++) {
      if (pc4(m) === t) {
        const d = Math.abs(m - targetMidi);
        if (d < bestD) {
          bestD = d;
          best = m;
        }
      }
    }
    return best;
  }
  var STYLE_CATALOG = [
    // --- ROCK ---
    {
      id: "surf_rock",
      name: "Surf Rock (1963)",
      major: "Rock",
      year: 1963,
      bpm: 152,
      tonic: 4,
      scale: "mixolydian",
      swing: 0.08,
      wave: "v0.10",
      dna: { lead: "fender_jaguar_spring", comp: "fender_jaguar_spring", bass: "pick_rock_bass", gesture: "surf_double_pick", drums: "surf_tom_ride", room: "surf_spring_tank" },
      chords: [[0, 4, 7], [5, 9, 0], [0, 4, 7], [7, 11, 2]]
    },
    {
      id: "garage_punk_60s",
      name: "Garage Fuzz Punk (1966)",
      major: "Rock",
      year: 1966,
      bpm: 148,
      tonic: 9,
      scale: "blues_hex",
      swing: 0.04,
      wave: "v0.10",
      dna: { lead: "germanium_fuzz_guitar", comp: "vox_combo_organ", bass: "fuzz_garage_bass", gesture: "garage_fuzz_dyad", drums: "garage_tambourine", room: "garage_pre_cab_fuzz" },
      chords: [[0, 3, 7], [10, 2, 5], [5, 9, 0], [7, 11, 2]]
    },
    {
      id: "classic_arena_rock",
      name: "Classic Arena Rock (1975)",
      major: "Rock",
      year: 1975,
      bpm: 130,
      tonic: 7,
      scale: "mixolydian",
      swing: 0.03,
      wave: "v0.11",
      dna: { lead: "electric_guitar_lead", comp: "electric_guitar_lead", bass: "pick_rock_bass", gesture: "rock_riff_pocket", drums: "studio_rock_kit", room: "analog_tape_room" },
      chords: [[0, 4, 7], [10, 2, 5], [5, 9, 0], [0, 4, 7]]
    },
    {
      id: "yacht_rock",
      name: "Yacht Rock (1978)",
      major: "Rock",
      year: 1978,
      bpm: 110,
      tonic: 2,
      scale: "dorian",
      swing: 0.12,
      wave: "v0.11",
      dna: { lead: "rhodes_electric_piano", comp: "rhodes_electric_piano", bass: "finger_electric_bass", gesture: "rhodes_jazz_comp", drums: "studio_rock_kit", room: "analog_tape_room" },
      chords: [[2, 5, 9, 0], [7, 11, 2, 5], [0, 4, 7, 11], [9, 0, 4, 7]]
    },
    {
      id: "rockabilly",
      name: "Sun Rockabilly (1955)",
      major: "Rock",
      year: 1955,
      bpm: 158,
      tonic: 4,
      scale: "mixolydian",
      swing: 0.18,
      wave: "v0.10",
      dna: { lead: "clean_twang_guitar", comp: "clean_twang_guitar", bass: "upright_slap_bass", gesture: "country_carter_glide", drums: "country_train_kit", room: "sun_slapback_tape" },
      chords: [[0, 4, 7], [0, 4, 7], [5, 9, 0], [7, 11, 2]]
    },
    // --- JAZZ (v0.11 WAVE 2 UPGRADE) ---
    {
      id: "ragtime",
      name: "Ragtime Parlor Piano (1912)",
      major: "Jazz",
      year: 1912,
      bpm: 108,
      tonic: 0,
      scale: "ionian",
      swing: 0.06,
      wave: "v0.10",
      dna: { lead: "upright_tack_piano", comp: "upright_tack_piano", bass: "stride_left_hand", gesture: "ragtime_stride", drums: "zero_kit_solo", room: "parlor_1910_horn" },
      chords: [[0, 4, 7], [9, 1, 4], [2, 5, 9], [7, 11, 2]]
    },
    {
      id: "bebop",
      name: "Bebop Quintet (1947)",
      major: "Jazz",
      year: 1947,
      bpm: 156,
      tonic: 10,
      scale: "bebop_dom",
      swing: 0.24,
      wave: "v0.11",
      dna: { lead: "brass_sax_lead", comp: "rhodes_electric_piano", bass: "upright_acoustic_bass", gesture: "jazz_bebop_walk", drums: "jazz_ride_brush_kit", room: "wood_hall_acoustic" },
      chords: [[2, 5, 9, 0], [7, 11, 2, 5], [0, 4, 7, 11], [9, 1, 4, 7]]
    },
    {
      id: "cool_jazz",
      name: "Cool Jazz Quartet (1959)",
      major: "Jazz",
      year: 1959,
      bpm: 112,
      tonic: 5,
      scale: "dorian",
      swing: 0.2,
      wave: "v0.11",
      dna: { lead: "muted_trumpet_cool", comp: "rhodes_electric_piano", bass: "upright_acoustic_bass", gesture: "rhodes_jazz_comp", drums: "jazz_ride_brush_kit", room: "wood_hall_acoustic" },
      chords: [[0, 3, 7, 10], [5, 9, 0, 3], [2, 5, 9, 0], [7, 11, 2, 5]]
    },
    {
      id: "soul_jazz",
      name: "Soul Jazz Organ Trio (1964)",
      major: "Jazz",
      year: 1964,
      bpm: 122,
      tonic: 0,
      scale: "blues_hex",
      swing: 0.22,
      wave: "v0.11",
      dna: { lead: "hammond_b3_organ", comp: "hammond_b3_organ", bass: "finger_electric_bass", gesture: "gospel_b3_swell", drums: "jazz_ride_brush_kit", room: "analog_tape_room" },
      chords: [[0, 4, 7, 10], [5, 9, 0, 3], [2, 5, 9, 0], [7, 11, 2, 5]]
    },
    // --- GOSPEL (v0.11 WAVE 2 UPGRADE) ---
    {
      id: "sanctified_gospel",
      name: "Sanctified Choir & B3 Gospel (1968)",
      major: "Gospel",
      year: 1968,
      bpm: 114,
      tonic: 5,
      scale: "gospel_oct",
      swing: 0.16,
      wave: "v0.11",
      dna: { lead: "hammond_b3_organ", comp: "choir_formant_pad", bass: "finger_electric_bass", gesture: "gospel_b3_swell", drums: "gospel_clap_kit", room: "wood_hall_acoustic" },
      chords: [[0, 4, 7], [5, 9, 0], [0, 4, 7], [7, 11, 2]]
    },
    {
      id: "urban_gospel",
      name: "Urban Contemporary Gospel (1996)",
      major: "Gospel",
      year: 1996,
      bpm: 102,
      tonic: 3,
      scale: "gospel_oct",
      swing: 0.14,
      wave: "v0.11",
      dna: { lead: "choir_formant_pad", comp: "rhodes_electric_piano", bass: "slap_funk_bass", gesture: "gospel_b3_swell", drums: "gospel_clap_kit", room: "clean_studio_master" },
      chords: [[0, 4, 7, 11], [9, 0, 4, 7], [2, 5, 9, 0], [7, 11, 2, 5]]
    },
    // --- SOUL / R&B (v0.11 WAVE 2 UPGRADE) ---
    {
      id: "motown_sound",
      name: "Motown Hitsville Soul (1965)",
      major: "Soul/R&B",
      year: 1965,
      bpm: 122,
      tonic: 0,
      scale: "ionian",
      swing: 0.12,
      wave: "v0.11",
      dna: { lead: "brass_sax_lead", comp: "rhodes_electric_piano", bass: "finger_electric_bass", gesture: "motown_pocket", drums: "motown_tamb_kit", room: "analog_tape_room" },
      chords: [[0, 4, 7], [5, 9, 0], [9, 0, 4], [7, 11, 2]]
    },
    {
      id: "neo_soul",
      name: "Neo-Soul Rhodes Pocket (1998)",
      major: "Soul/R&B",
      year: 1998,
      bpm: 88,
      tonic: 3,
      scale: "dorian",
      swing: 0.18,
      wave: "v0.11",
      dna: { lead: "rhodes_electric_piano", comp: "rhodes_electric_piano", bass: "finger_electric_bass", gesture: "rhodes_jazz_comp", drums: "hiphop_sp1200_kit", room: "analog_tape_room" },
      chords: [[0, 3, 7, 10], [5, 9, 0, 2], [8, 0, 3, 7], [7, 10, 2, 5]]
    },
    // --- FUNK (v0.11 WAVE 2 UPGRADE) ---
    {
      id: "p_funk",
      name: "P-Funk Clavinet & Slap (1974)",
      major: "Funk",
      year: 1974,
      bpm: 108,
      tonic: 4,
      scale: "dorian",
      swing: 0.14,
      wave: "v0.11",
      dna: { lead: "clavinet_autowah", comp: "brass_sax_lead", bass: "slap_funk_bass", gesture: "funk_16th_skank", drums: "funk_pocket_kit", room: "analog_tape_room" },
      chords: [[0, 3, 7, 10], [5, 9, 0, 2], [0, 3, 7, 10], [10, 2, 5, 9]]
    },
    // --- FOLK & BLUEGRASS (v0.10 WAVE 1) ---
    {
      id: "bluegrass",
      name: "Bluegrass Scruggs Banjo (1954)",
      major: "Folk",
      year: 1954,
      bpm: 154,
      tonic: 7,
      scale: "maj_pentatonic",
      swing: 0.1,
      wave: "v0.10",
      dna: { lead: "banjo_5string_mylar", comp: "acoustic_plucked_string", bass: "upright_slap_bass", gesture: "bluegrass_scruggs_roll", drums: "bluegrass_mandolin_chop", room: "wood_hall_acoustic" },
      chords: [[0, 4, 7], [0, 4, 7], [5, 9, 0], [7, 11, 2]]
    },
    {
      id: "appalachian_folk",
      name: "Appalachian Acoustic Folk (1938)",
      major: "Folk",
      year: 1938,
      bpm: 108,
      tonic: 2,
      scale: "maj_pentatonic",
      swing: 0.06,
      wave: "v0.10",
      dna: { lead: "acoustic_plucked_string", comp: "acoustic_plucked_string", bass: "upright_acoustic_bass", gesture: "travis_fingerpick", drums: "zero_kit_solo", room: "wood_hall_acoustic" },
      chords: [[0, 4, 7], [9, 0, 4], [5, 9, 0], [7, 11, 2]]
    },
    // --- COUNTRY (v0.10 WAVE 1) ---
    {
      id: "honky_tonk",
      name: "Honky-Tonk Pedal Steel (1955)",
      major: "Country",
      year: 1955,
      bpm: 118,
      tonic: 7,
      scale: "mixolydian",
      swing: 0.12,
      wave: "v0.10",
      dna: { lead: "pedal_steel_crying", comp: "clean_twang_guitar", bass: "upright_slap_bass", gesture: "country_carter_glide", drums: "country_train_kit", room: "sun_slapback_tape" },
      chords: [[0, 4, 7], [5, 9, 0], [7, 11, 2], [0, 4, 7]]
    },
    {
      id: "bakersfield_country",
      name: "Bakersfield Telecaster Twang (1962)",
      major: "Country",
      year: 1962,
      bpm: 132,
      tonic: 9,
      scale: "mixolydian",
      swing: 0.1,
      wave: "v0.10",
      dna: { lead: "clean_twang_guitar", comp: "pedal_steel_crying", bass: "pick_rock_bass", gesture: "country_carter_glide", drums: "country_train_kit", room: "sun_slapback_tape" },
      chords: [[0, 4, 7], [5, 9, 0], [0, 4, 7], [7, 11, 2]]
    },
    // --- BLUES (v0.10 WAVE 1) ---
    {
      id: "delta_blues",
      name: "Delta Resonator Slide Blues (1928)",
      major: "Blues",
      year: 1928,
      bpm: 92,
      tonic: 9,
      scale: "blues_hex",
      swing: 0.22,
      wave: "v0.10",
      dna: { lead: "resonator_biscuit_slide", comp: "acoustic_plucked_string", bass: "upright_acoustic_bass", gesture: "piedmont_thumb", drums: "zero_kit_solo", room: "parlor_1910_horn" },
      chords: [[0, 4, 7, 10], [5, 9, 0, 3], [0, 4, 7, 10], [7, 11, 2, 5]]
    },
    {
      id: "chicago_blues",
      name: "Chicago Electric Blues (1954)",
      major: "Blues",
      year: 1954,
      bpm: 108,
      tonic: 4,
      scale: "blues_hex",
      swing: 0.2,
      wave: "v0.10",
      dna: { lead: "harmonica_chicago_amp", comp: "electric_guitar_lead", bass: "upright_acoustic_bass", gesture: "boogie_8_to_bar", drums: "jazz_ride_brush_kit", room: "sun_slapback_tape" },
      chords: [[0, 4, 7, 10], [5, 9, 0, 3], [0, 4, 7, 10], [7, 11, 2, 5]]
    },
    // --- HIP HOP / RAP (v0.10 WAVE 1) ---
    {
      id: "boom_bap",
      name: "Boom-Bap SP-1200 (1988)",
      major: "Hip Hop/Rap",
      year: 1988,
      bpm: 92,
      tonic: 0,
      scale: "dorian",
      swing: 0.18,
      wave: "v0.10",
      dna: { lead: "sp1200_12bit_hit", comp: "rhodes_electric_piano", bass: "sub_808_booming", gesture: "hiphop_mpc_chop", drums: "hiphop_sp1200_kit", room: "hiphop_12bit_vinyl" },
      chords: [[0, 3, 7, 10], [8, 0, 3, 7], [5, 8, 0, 3], [7, 10, 2, 5]]
    },
    {
      id: "g_funk",
      name: "West Coast G-Funk (1992)",
      major: "Hip Hop/Rap",
      year: 1992,
      bpm: 94,
      tonic: 2,
      scale: "dorian",
      swing: 0.16,
      wave: "v0.10",
      dna: { lead: "gfunk_whistle_sine", comp: "clavinet_autowah", bass: "sub_808_booming", gesture: "gfunk_whistle", drums: "hiphop_sp1200_kit", room: "analog_tape_room" },
      chords: [[0, 3, 7, 10], [5, 9, 0, 2], [8, 0, 3, 7], [7, 10, 2, 5]]
    },
    {
      id: "ny_drill",
      name: "Brooklyn NY Drill (2018)",
      major: "Hip Hop/Rap",
      year: 2018,
      bpm: 142,
      tonic: 0,
      scale: "phrygian",
      swing: 0.04,
      wave: "v0.10",
      dna: { lead: "rhodes_electric_piano", comp: "sp1200_12bit_hit", bass: "drill_sliding_808", gesture: "drill_808_glide", drums: "trap_drill_ratchet_kit", room: "modern_sub_master" },
      chords: [[0, 3, 7], [1, 5, 8], [0, 3, 7], [10, 2, 5]]
    },
    // --- METAL, PUNK, POP, ELECTRONIC, REGIONAL ---
    {
      id: "thrash_metal",
      name: "Bay Area Thrash Metal (1986)",
      major: "Metal",
      year: 1986,
      bpm: 176,
      tonic: 4,
      scale: "phrygian",
      swing: 0,
      wave: "v0.12-pre",
      dna: { lead: "highgain_4x12_metal", comp: "highgain_4x12_metal", bass: "pick_rock_bass", gesture: "metal_gallop", drums: "double_kick_kit", room: "clean_studio_master" },
      chords: [[0, 7], [1, 8], [10, 5], [8, 3]]
    },
    {
      id: "punk_77",
      name: "1977 NYC Punk Rock (1977)",
      major: "Punk",
      year: 1977,
      bpm: 180,
      tonic: 5,
      scale: "aeolian",
      swing: 0,
      wave: "v0.12-pre",
      dna: { lead: "electric_guitar_lead", comp: "highgain_4x12_metal", bass: "pick_rock_bass", gesture: "garage_fuzz_dyad", drums: "studio_rock_kit", room: "garage_pre_cab_fuzz" },
      chords: [[0, 7], [8, 3], [10, 5], [7, 2]]
    },
    {
      id: "synthpop",
      name: "80s Neon Synthpop (1984)",
      major: "Pop",
      year: 1984,
      bpm: 124,
      tonic: 0,
      scale: "ionian",
      swing: 0.02,
      wave: "v0.13-pre",
      dna: { lead: "warm_analog_lead", comp: "rhodes_electric_piano", bass: "synth_arp_bass", gesture: "rock_riff_pocket", drums: "four_on_floor_kit", room: "clean_studio_master" },
      chords: [[0, 4, 7], [7, 11, 2], [9, 0, 4], [5, 9, 0]]
    },
    {
      id: "chicago_house",
      name: "Chicago House (1986)",
      major: "Dance/Electronic",
      year: 1986,
      bpm: 126,
      tonic: 9,
      scale: "dorian",
      swing: 0.05,
      wave: "v0.13-pre",
      dna: { lead: "rhodes_electric_piano", comp: "warm_analog_lead", bass: "synth_arp_bass", gesture: "funk_16th_skank", drums: "four_on_floor_kit", room: "modern_sub_master" },
      chords: [[0, 3, 7, 10], [5, 9, 0, 2], [8, 0, 3, 7], [10, 2, 5, 9]]
    },
    {
      id: "zydeco",
      name: "Louisiana Zydeco Two-Step (1958)",
      major: "Other Notable Genres",
      year: 1958,
      bpm: 134,
      tonic: 5,
      scale: "mixolydian",
      swing: 0.14,
      wave: "v0.10",
      dna: { lead: "accordion_reed_zydeco", comp: "clean_twang_guitar", bass: "finger_electric_bass", gesture: "bellows", drums: "washboard_roots_kit", room: "dance_hall" },
      chords: [[0, 4, 7], [5, 9, 0], [7, 11, 2], [0, 4, 7]]
    }
  ];
  function getStyleById(id) {
    return STYLE_CATALOG.find((s) => s.id === id) || STYLE_CATALOG[0];
  }
  function parsePromptToMusicSpec(promptText, fallbackState) {
    const text = String(promptText || "").trim();
    const low = text.toLowerCase();
    const spec = Object.assign({
      schema: "RockNRolla.MusicSpec.v1",
      instrumental: true,
      prompt: text,
      primaryStyleId: fallbackState.subgenre || "surf_rock",
      blendStyleId: "",
      blendRole: "rhythm",
      year: fallbackState.year || 1963,
      bpm: fallbackState.bpm || 148,
      key: "auto",
      mode: "auto",
      meter: "4/4",
      energyCurve: "arc",
      structure: "auto",
      stereoWidth: 1,
      targetLufs: -14
    });
    const styleMatchers = [
      [/surf/, "surf_rock"],
      [/garage|fuzz/, "garage_punk_60s"],
      [/yacht/, "yacht_rock"],
      [/arena|classic rock/, "classic_arena_rock"],
      [/rockabilly/, "rockabilly"],
      [/ragtime|stride|parlor/, "ragtime"],
      [/bebop/, "bebop"],
      [/cool jazz/, "cool_jazz"],
      [/soul jazz/, "soul_jazz"],
      [/jazz/, "bebop"],
      [/gospel/, "sanctified_gospel"],
      [/motown/, "motown_sound"],
      [/neo.?soul/, "neo_soul"],
      [/soul|r&b/, "motown_sound"],
      [/funk|clavinet/, "p_funk"],
      [/bluegrass|banjo/, "bluegrass"],
      [/folk|appalachian/, "appalachian_folk"],
      [/honky|pedal steel|country/, "honky_tonk"],
      [/bakersfield/, "bakersfield_country"],
      [/delta/, "delta_blues"],
      [/chicago blues|blues/, "chicago_blues"],
      [/boom.?bap|sp.?1200/, "boom_bap"],
      [/g.?funk/, "g_funk"],
      [/drill|trap/, "ny_drill"],
      [/hip.?hop|rap/, "boom_bap"],
      [/metal|thrash/, "thrash_metal"],
      [/punk/, "punk_77"],
      [/synthpop|80s pop|pop/, "synthpop"],
      [/house|techno|electronic|dance/, "chicago_house"],
      [/zydeco|cajun|accordion/, "zydeco"]
    ];
    const matchedIds = [];
    for (const [rx, id] of styleMatchers) {
      if (rx.test(low) && !matchedIds.includes(id)) {
        matchedIds.push(id);
      }
    }
    if (matchedIds.length >= 1) {
      spec.primaryStyleId = matchedIds[0];
      const st = getStyleById(matchedIds[0]);
      spec.year = st.year;
      spec.bpm = st.bpm;
    }
    if (matchedIds.length >= 2) {
      spec.blendStyleId = matchedIds[1];
      if (/harmony|chord/.test(low)) spec.blendRole = "harmony";
      else if (/timbre|lead|guitar|synth|organ/.test(low)) spec.blendRole = "timbre";
      else spec.blendRole = "rhythm";
    }
    const canonical = promptGenre(text);
    if (canonical) {
      spec.genreId = canonical;
      spec.genreDNA = true;
      if (canonical === "garage_rock") spec.bpm = 137;
      if (canonical === "garage_rock_revival") {
        spec.bpm = 152;
        spec.year = 2003;
      }
    }
    const bpmMatch = low.match(/(\d{2,3})\s*bpm/);
    if (bpmMatch) spec.bpm = clamp(parseInt(bpmMatch[1], 10), 60, 210);
    const yrMatch = low.match(/\b(18[7-9]\d|19\d\d|20[0-3]\d)\b/);
    if (yrMatch) spec.year = clamp(parseInt(yrMatch[1], 10), 1877, 2035);
    if (/\b3\/4\b|waltz/.test(low)) spec.meter = "3/4";
    else if (/\b6\/8\b|compound/.test(low)) spec.meter = "6/8";
    else if (/\b4\/4\b/.test(low)) spec.meter = "4/4";
    const keyMatch = text.match(/\b([A-G][#b]?)\s*(major|minor|dorian|mixolydian|phrygian|blues)\b/i);
    if (keyMatch) {
      const kStr = keyMatch[1][0].toUpperCase() + (keyMatch[1][1] || "");
      if (NOTE_TO_PC[kStr] !== void 0) spec.key = String(NOTE_TO_PC[kStr]);
      const mStr = keyMatch[2].toLowerCase();
      if (mStr === "major") spec.mode = "ionian";
      else if (mStr === "minor") spec.mode = "aeolian";
      else if (mStr === "blues") spec.mode = "blues_hex";
      else spec.mode = mStr;
    }
    if (/build.?up|crescendo/.test(low)) spec.energyCurve = "buildup";
    else if (/anthem|drop|explosive/.test(low)) spec.energyCurve = "anthem";
    else if (/steady|loop|hypnotic/.test(low)) spec.energyCurve = "steady";
    else if (/laid.?back|chill|soft|intimate/.test(low)) spec.energyCurve = "laidback";
    spec.tempoFeel = bpmMatch ? "manual" : /\b(slow|ballad)\b/.test(low) ? "slow" : /\bmid[- ]tempo\b/.test(low) ? "mid" : /\b(fast|upbeat)\b/.test(low) ? "fast" : "auto";
    return spec;
  }
  var FORM_MAP = {
    full: ["intro", "verse", "chorus", "verse", "chorus", "bridge", "chorus"],
    showcase: ["intro", "verse", "chorus", "solo", "chorus", "outro"],
    "verse-chorus": ["verse", "chorus", "verse", "chorus"],
    epic: ["intro", "verse", "chorus", "bridge", "solo", "chorus", "outro"],
    simple: ["verse"]
  };
  function getEighthsPerBar(meter) {
    if (meter === "3/4" || meter === "6/8") return 6;
    return 8;
  }
  function resolveEffectiveDNA(spec) {
    const primary = getStyleById(spec.primaryStyleId);
    const blend = spec.blendStyleId ? getStyleById(spec.blendStyleId) : null;
    const effective = {
      primaryStyle: primary,
      blendStyle: blend,
      blendRole: spec.blendRole || "rhythm",
      lead: primary.dna.lead,
      comp: primary.dna.comp,
      bass: primary.dna.bass,
      gesture: primary.dna.gesture,
      drums: primary.dna.drums,
      room: primary.dna.room,
      scaleId: spec.mode && spec.mode !== "auto" ? spec.mode : primary.scale,
      ...surfSettings(spec),
      chords: primary.chords.map((c) => c.slice()),
      swing: primary.swing
    };
    if (blend) {
      if (spec.blendRole === "rhythm") {
        effective.drums = blend.dna.drums;
        effective.bass = blend.dna.bass;
        effective.swing = blend.swing;
      } else if (spec.blendRole === "harmony") {
        if (spec.mode === "auto") effective.scaleId = blend.scale;
        effective.chords = blend.chords.map((c) => c.slice());
        effective.comp = blend.dna.comp;
      } else if (spec.blendRole === "timbre") {
        effective.lead = blend.dna.lead;
        effective.room = blend.dna.room;
        effective.gesture = blend.dna.gesture;
      }
    }
    return effective;
  }
  function computeSectionEnergy(secKey, idx, total, curve) {
    const base = { intro: 0.62, verse: 0.78, chorus: 0.98, bridge: 0.72, solo: 1, outro: 0.6 }[secKey] || 0.8;
    const progress = total > 1 ? idx / (total - 1) : 0.5;
    if (curve === "buildup") return clamp(0.55 + progress * 0.45, 0.5, 1);
    if (curve === "steady") return 0.82;
    if (curve === "laidback") return clamp(base * 0.78, 0.48, 0.85);
    if (curve === "anthem") return secKey === "chorus" || secKey === "solo" ? 1 : base * 0.85;
    return base;
  }
  function writeLead(key, dna, meter, tonic, chords, energy2, master, sectionSeed, design) {
    const style = dna.primaryStyle.id, width = getEighthsPerBar(meter);
    const high = key === "solo" || key === "chorus";
    const role = key === "intro" || key === "outro" ? "hook" : key === "chorus" ? "hook" : key;
    const identity = [master, style, dna.gesture, meter].join("/");
    const shape = mulberry32(hashStr(identity + "/shape"));
    const hook = mulberry32(hashStr(identity + "/" + role));
    const answer = mulberry32(hashStr(identity + "/reply/" + sectionSeed));
    const pick = (r, a2) => a2[Math.floor(r() * a2.length)];
    const driving = /punk_77|thrash|bluegrass|bebop|surf_rock/.test(style);
    const sync = /funk|bop|jazz|soul|motown|house|boom_bap|ragtime/.test(style);
    const sparse = /folk|delta|cool_jazz|drill|honky/.test(style);
    const density = design.density + (shape() - 0.5) * 0.36 + (key === "solo" ? 0.15 : key === "verse" ? -0.08 : 0);
    const range = dna.leadRegister ?? (dna.lowStrings && !high ? [40, 60] : dna.lead === "gfunk_whistle_sine" ? [72, 85] : high ? [58, 78] : [53, 73]);
    const center = design.shift + Math.round((range[0] + range[1]) / 2) + pick(shape, [-3, -1, 0, 2, 3]);
    const scale = (SCALES[dna.scaleId] || SCALES.mixolydian).degrees;
    const tones = [];
    for (let m = range[0]; m <= range[1]; m++)
      if (scale.includes(pc4(m - tonic))) tones.push(m);
    const beat2 = meter === "6/8" ? 3 : 2;
    const figures2 = design.palette;
    const recurring = key === "chorus" || key === "intro" || design.riff;
    let first = true;
    function phrase(r, ending) {
      const pattern = first && recurring ? figures2[0] : pick(r, figures2);
      first = false;
      const offset = pick(r, [-3, 0, 0, 2, 4]);
      const starts = [];
      for (let t = 0; t < width; t++) {
        const chance = t === 0 ? sync ? 0.56 : 0.83 : density + (t % beat2 === 0 ? 0.1 : design.offbeat - 0.06);
        if (r() < chance) starts.push(t);
      }
      if (starts.length < 2) starts.splice(0, starts.length, 0, beat2);
      if (ending) {
        const land = width - pick(r, [2, beat2, beat2 + 1]);
        starts.splice(0, starts.length, ...starts.filter((t) => t < land), land);
      } else if ((sync || key === "solo") && r() < 0.17 + 0.54 * design.details) {
        const i = Math.floor(r() * (starts.length - 1));
        starts.splice(i + 1, 0, starts[i] + 0.5);
      }
      return starts.map((s, i) => {
        const span = (starts[i + 1] ?? width) - s;
        const d = ending && i === starts.length - 1 ? span : span > 1 && r() < 0.44 ? pick(r, [0.75, 1]) : span;
        return { s, d, target: center + offset + pattern[i % pattern.length], accent: s % beat2 === 0 };
      });
    }
    const a = phrase(hook, false), b = phrase(hook, false);
    const reply = phrase(answer, false), end = phrase(answer, true);
    const form = pick(hook, [[a, b, a, end], [a, a, reply, end], [a, reply, b, end]]);
    if (key === "solo") {
      form[2] = phrase(answer, false);
      if (design.solo || design.details > 0.65) {
        for (let bar = 0; bar < 3; bar++) {
          const notes = form[bar].slice(), i = notes.findIndex((n) => n.d >= 1);
          if (i < 0) continue;
          const src = notes[i];
          notes.splice(i, 1, { ...src, d: 0.5 }, { ...src, s: src.s + 0.5, d: src.d - 0.5, target: src.target + (bar % 2 ? -3 : 3), accent: false });
          form[bar] = notes;
        }
      }
    } else if (recurring && (design.hook || hook() < design.reuse)) form[2] = a;
    if (design.riff && key === "verse") form[1] = a;
    const out = [];
    for (let bar = 0; bar < chords.length; bar++) {
      const cells = form[bar], chord2 = chords[bar % chords.length];
      const anchor = [];
      for (let pitch = range[0]; pitch <= range[1]; pitch++)
        if (chord2.includes(pc4(pitch))) anchor.push(pitch);
      let pool = anchor;
      if (!pool.length) pool = tones;
      for (let i = 0; i < cells.length; i++) {
        let cost2 = function(m) {
          const jump2 = last ? Math.abs(last.midi - m) : 0;
          const repeat = last && last.midi === m && out.at(-2)?.midi === m;
          return Math.abs(m - c.target) + 0.45 * Math.max(0, jump2 - 4) + 4 * Math.max(0, jump2 - 7) + (repeat ? 5 : 0) + (c.accent && !chord2.includes(pc4(m)) ? 1.4 : 0) - (goal === pc4(m) ? 5 : 0);
        };
        var cost = cost2;
        const c = cells[i], last = out.at(-1), final = bar === 3 && i === cells.length - 1;
        const candidates = final || !i || c.accent && design.writing > 0.82 ? pool : tones;
        const goal = final ? chord2[0] : null;
        const midi = candidates.reduce((x, y) => cost2(x) <= cost2(y) ? x : y);
        const step8 = bar * width + c.s, sustained = c.d >= 2;
        const joined = last && last.step8 + last.duration8 === step8;
        out.push({
          step8,
          duration8: c.d,
          midi,
          prevMidi: last?.midi ?? midi,
          legato: !!joined && i > 0 && Math.abs(last.midi - midi) <= 2,
          sustained,
          velocity: +((0.232 + (c.accent ? 0.056 : 0) + (sustained ? 0.035 : 0)) * (0.78 + energy2 * 0.25)).toFixed(3)
        });
      }
    }
    return out;
  }
  function planFor(spec, dna, master) {
    return architecture(spec, dna, master, (label) => mulberry32(hashStr(label))(), FORM_MAP[spec.structure] || FORM_MAP.full);
  }
  function composeSymbolicSection(key, index, count, spec, dna, tonic, seed, master = seed, plans = planFor(spec, dna, master)) {
    const plan = plans[index], width = getEighthsPerBar(spec.meter);
    const chartScale = surfScale(dna, SCALES, key);
    const { chords, chordNames } = chartFor(plan, tonic, chartScale);
    const next = plans[index + 1];
    const energy2 = computeSectionEnergy(key, index, count, spec.energyCurve);
    const backing2 = arrange(plan, chords, energy2, dna, spec.meter, mulberry32(hashStr(seed + "/kit/" + plan.groove)), next ? chartFor(next, tonic, surfScale(dna, SCALES, next.key)).chords[0][0] : null);
    const leadEvents = [];
    const identity = master + "/" + (spec.melodyVariation || 0);
    const design = leadDesign(spec, dna.primaryStyle.id, master);
    const ability = clamp((spec.performance ?? 75) / 100, 0, 1);
    for (let start = 0; start < plan.bars; start += 4) {
      const slice = chords.slice(start, start + 4);
      const phrase = writeLead(
        key,
        dna.surfChart ? { ...dna, scaleId: sectionMode(dna, key) } : dna,
        spec.meter,
        tonic,
        slice,
        energy2,
        key === "solo" ? identity + "/" + start : identity,
        hashStr(seed + "/" + start),
        design
      );
      const accent = mulberry32(hashStr(seed + "/touch/" + start));
      for (const event of phrase) {
        const bar = start + Math.floor(event.step8 / width);
        if (plan.final && bar === plan.bars - 1) continue;
        if (plan.texture === "breakdown" && bar === 0) continue;
        if (plan.texture === "build" && bar === 0) continue;
        const touch = 1 + (accent() - 0.5) * (1 - ability) * 0.38 * (bar % 4 === 0 ? 0 : 1);
        leadEvents.push({ ...event, velocity: +(event.velocity * touch).toFixed(4), step8: event.step8 + start * width });
      }
    }
    if (plan.final) {
      const prev = leadEvents.at(-1)?.midi ?? 64;
      const midi = nearestMidiWithPc(prev, tonic, dna.lowStrings ? 40 : dna.lead === "gfunk_whistle_sine" ? 72 : 54, dna.lowStrings ? 60 : dna.lead === "gfunk_whistle_sine" ? 85 : 78);
      leadEvents.push({ step8: (plan.bars - 1) * width, duration8: width - 0.5, midi, prevMidi: prev, legato: false, sustained: true, velocity: 0.32 });
    }
    return {
      key,
      index,
      seed,
      name: key[0].toUpperCase() + key.slice(1),
      bars: plan.bars,
      eighthsPerBar: width,
      gridEighths: plan.bars * width,
      energy: +energy2.toFixed(2),
      chords,
      chordNames,
      texture: plan.texture,
      groove: plan.groove,
      feel: plan.feel,
      leadEvents,
      ...backing2
    };
  }
  function finalizeBand(song) {
    const result = performBand(song, SCALES);
    if (result.effDNA.surfHarmony) for (const sec of result.sections) fitSection(sec, result.effDNA, result.tonic, SCALES);
    if (!result.study) for (const sec of result.sections) {
      if (result.spec.blueprintVersion >= 24) playEntrance(sec, result.spec, result.seed);
      phraseByTempo(sec, result.spec);
    }
    return result;
  }
  function composeFullSong(spec, masterSeed) {
    if (spec.blueprintVersion == null && (spec.tempoFeel || !spec.schema && spec.soundMode !== "base"))
      spec = { ...spec, blueprintVersion: 24, seed64: String(masterSeed) };
    const bareSurf = spec.primaryStyleId === "surf_rock" && !spec.schema && !(spec.blueprintVersion <= 23);
    if (spec.tempoFeel || spec.soundMode !== "base" && (spec.bpm == null || bareSurf)) {
      const style = getStyleById(spec.primaryStyleId);
      const feel = spec.tempoFeel ?? (spec.bpm == null ? "auto" : "manual");
      spec = { ...spec, ...tempoChoice(style.id, { ...workshopTempo(style), archived: spec.blueprintVersion <= 23 }, masterSeed, feel, spec.bpm) };
    }
    spec = { ...spec, structure: spec.structure || "auto", meter: spec.meter || "4/4", bpm: clamp(Number(spec.bpm) || surfSettings(spec)?.tempo || getStyleById(spec.primaryStyleId).bpm, 60, 210) };
    for (const field of ["harmonyVariation", "grooveVariation", "melodyVariation"]) spec[field] = Number(spec[field]) >>> 0;
    masterSeed = masterSeed >>> 0;
    const effDNA = resolveEffectiveDNA(spec);
    const tonic = spec.key != null && spec.key !== "auto" ? pc4(parseInt(spec.key, 10)) : spec.blueprintVersion >= 24 ? autoKey(spec, spec.seed64 ?? masterSeed) : effDNA.defaultKey ?? effDNA.primaryStyle.tonic;
    const special3 = study(spec, masterSeed, effDNA, tonic, hashStr, mulberry32);
    if (special3) {
      const { sections: sections3, key, kind } = special3;
      const totalBars = sections3.reduce((n, s) => n + s.bars, 0);
      return finalizeBand({ version: scoreVersion(spec), seed: masterSeed, spec: JSON.parse(JSON.stringify(spec)), effDNA, tonic: key, bpm: spec.bpm, meter: spec.meter, study: kind, totalBars, totalEighths: totalBars * 8, durationSec: sections3[0].tempo19 ? sections3.reduce((sum, s) => sum + s.bars * 240 / s.tempo19, 0) : totalBars * 240 / spec.bpm, sections: sections3 });
    }
    const plans = planFor(spec, effDNA, masterSeed).map((p) => spec.blueprintVersion >= 24 ? openPlan(p) : p);
    const formKeys = plans.map((p) => p.key);
    const sections2 = formKeys.map((secKey, idx) => {
      const secSeed = spec.sectionSeeds?.[idx] ?? hashStr(`${masterSeed}::sec::${idx}::${secKey}`);
      return composeSymbolicSection(secKey, idx, formKeys.length, spec, effDNA, tonic, secSeed, masterSeed, plans);
    });
    const beatSec = 60 / clamp(spec.bpm, 60, 210);
    const eighthSec = beatSec * 0.5;
    let totalEighths = 0;
    sections2.forEach((s) => {
      totalEighths += s.gridEighths;
    });
    return finalizeBand({
      version: scoreVersion(spec),
      seed: masterSeed >>> 0,
      spec: JSON.parse(JSON.stringify(spec)),
      effDNA,
      tonic,
      bpm: spec.bpm,
      meter: spec.meter,
      totalBars: sections2.reduce((a, s) => a + s.bars, 0),
      totalEighths,
      durationSec: Number((totalEighths * eighthSec).toFixed(3)),
      sections: sections2
    });
  }
  function regenerateSingleSection(song, secIndex) {
    if (!song || !song.sections || !song.sections[secIndex]) return song;
    const oldSec = song.sections[secIndex];
    const newSeed = oldSec.seed + 2654435769 >>> 0;
    if (song.study) {
      const sectionSeeds = song.sections.map((s) => s.seed);
      sectionSeeds[secIndex] = newSeed;
      Object.assign(song, composeFullSong({ ...song.spec, sectionSeeds }, song.seed));
      return song;
    }
    const sections2 = song.sections.slice();
    sections2[secIndex] = composeSymbolicSection(
      oldSec.key,
      secIndex,
      song.sections.length,
      song.spec,
      song.effDNA,
      song.tonic,
      newSeed,
      song.seed
    );
    const scratch = { ...song, sections: sections2.map((s, i) => i === secIndex ? s : { ...s, leadEvents: [], compEvents: [], bassEvents: [], drumEvents: [] }) };
    song.sections[secIndex] = finalizeBand(scratch).sections[secIndex];
    song.spec.sectionSeeds = song.sections.map((s) => s.seed);
    return song;
  }

  // src/dsp.js
  function integratedLoudness(left, right, sr) {
    const k = Math.tan(Math.PI * 1681.974450955533 / sr);
    const r = k / 0.7071752369554196;
    const d = 1 + r + k * k;
    const vh = 10 ** (3.999843853973347 / 20);
    const vb = vh ** 0.4996667741545416;
    const b0 = (vh + vb * r + k * k) / d, b1 = 2 * (k * k - vh) / d, b2 = (vh - vb * r + k * k) / d;
    const a1 = 2 * (k * k - 1) / d, a2 = (1 - r + k * k) / d;
    const h = Math.tan(Math.PI * 38.13547087602444 / sr);
    const q = h / 0.5003270373238773;
    const c1 = 2 * (h * h - 1) / (1 + q + h * h), c2 = (1 - q + h * h) / (1 + q + h * h);
    const hop = Math.round(sr * 0.1);
    const hops = Math.max(4, Math.floor(left.length / hop));
    const energy2 = new Float64Array(hops);
    for (const channel of [left, right]) {
      let s1 = 0, s2 = 0, t1 = 0, t2 = 0;
      for (let j = 0, i = 0; j < hops; j++) {
        const stop = Math.min(channel.length, i + hop);
        let sum = 0;
        for (; i < stop; i++) {
          const x = channel[i];
          const y = b0 * x + s1;
          s1 = b1 * x - a1 * y + s2;
          s2 = b2 * x - a2 * y;
          const z = y + t1;
          t1 = -2 * y - c1 * z + t2;
          t2 = y - c2 * z;
          sum += z * z;
        }
        energy2[j] += sum / (4 * hop);
      }
    }
    const absolute = 10 ** ((-70 + 0.691) / 10);
    function gated(threshold) {
      let count = 0, sum = 0;
      for (let j = 3; j < hops; j++) {
        const v = energy2[j] + energy2[j - 1] + energy2[j - 2] + energy2[j - 3];
        if (v > threshold) {
          count++;
          sum += v;
        }
      }
      return count ? sum / count : 0;
    }
    const mean = gated(absolute);
    return mean ? 10 * Math.log10(gated(Math.max(absolute, mean / 10))) - 0.691 : -Infinity;
  }
  var phases = [0.25, 0.5, 0.75].map((f) => {
    const weights = Array.from({ length: 24 }, (_, j) => {
      const t = Math.PI * (j - 11 - f);
      return Math.sin(t) / t * (0.5 + 0.5 * Math.cos(t / 12));
    });
    const sum = weights.reduce((a, b) => a + b);
    return weights.map((v) => v / sum);
  });
  function reconstructedPeak(l, r, i, pk) {
    for (const coeff of phases) {
      let x = 0, y = 0;
      for (let j = 0; j < 24; j++) {
        x += coeff[j] * l[i + j - 11];
        y += coeff[j] * r[i + j - 11];
      }
      pk = Math.max(pk, Math.abs(x), Math.abs(y));
    }
    return pk;
  }
  function masterGain(left, right, sr, gain, peak, ceiling, fast = false) {
    if (gain * peak <= ceiling * 0.5) {
      for (let i = 0; i < left.length; i++) {
        left[i] *= gain;
        right[i] *= gain;
      }
      return;
    }
    const env = new Array(Math.ceil(left.length / 1024));
    const attack = Math.exp(-1 / (sr * (fast ? 65e-5 : 4e-3))), release = Math.exp(-1 / (sr * (fast ? 8e-3 : 0.065)));
    let p = 0;
    for (let i = left.length - 1; i >= 0; i--) {
      let pk = Math.max(Math.abs(left[i]), Math.abs(right[i]));
      if (i >= 11 && i + 12 < left.length && Math.max(pk, Math.abs(left[i + 1]), Math.abs(right[i + 1])) * gain > ceiling * 0.56)
        pk = reconstructedPeak(left, right, i, pk);
      p = Math.max(p * attack, pk);
      const value = Math.fround(p);
      if (value * gain > ceiling) {
        const page = env[i >>> 10] ??= new Float32Array(1024);
        page[i & 1023] = value;
      }
    }
    p = 0;
    for (let i = 0; i < left.length; i++) {
      p = Math.max(env[i >>> 10]?.[i & 1023] ?? 0, p * release);
      const g = p * gain > ceiling ? ceiling / p : gain;
      left[i] *= g;
      right[i] *= g;
    }
  }
  function mixAndMasterStems(bundle, mixOpts) {
    const opts = mixOpts || {};
    const masterVol = typeof opts.masterVolume === "number" ? opts.masterVolume : 0.88;
    const width = typeof opts.stereoWidth === "number" ? opts.stereoWidth : 1;
    const normalizeLufs = opts.normalizeLufs !== false;
    const recording = opts.recording || bundle.recording;
    const mode = opts.eraMode ?? bundle.eraMode;
    const match = opts.matchLevel ?? bundle.matchLevel;
    const targetLufs = typeof opts.targetLufs === "number" ? opts.targetLufs : mode ? eraTarget(recording) : -14;
    const inst = opts.instruments || {
      lead: { vol: 1, muted: false, solo: false },
      chords: { vol: 1, muted: false, solo: false },
      bass: { vol: 1, muted: false, solo: false },
      drums: { vol: 1, muted: false, solo: false }
    };
    const anySolo = Object.values(inst).some((v) => v.solo);
    const g = (k) => {
      const t = inst[k];
      if (t.solo) return t.vol;
      if (anySolo || t.muted) return 0;
      return t.vol;
    };
    const gL = g("lead"), gC = g("chords"), gB = g("bass"), gD = g("drums");
    const len = bundle.length;
    const left = new Float32Array(len);
    const right = new Float32Array(len);
    const sL = bundle.stems.lead, sC = bundle.stems.chords, sB = bundle.stems.bass, sD = bundle.stems.drums;
    const musicalLen = bundle.musicalDurationSec ? Math.min(len, Math.max(1, Math.round(bundle.musicalDurationSec * bundle.sampleRate))) : len;
    let hpL = 0, prevL = 0, hpR = 0, prevR = 0;
    let inputPeak = 0, nanCount = 0;
    const eraResult = mode ? eraMix(bundle, left, right, [gL, gC, gB, gD], width, recording, opts.surface ?? bundle.surface) : null;
    if (eraResult !== null) nanCount = eraResult;
    else
      for (let i = 0; i < len; i++) {
        let rL = sL.left[i] * gL + sC.left[i] * gC + sB.left[i] * gB + sD.left[i] * gD;
        let rR = sL.right[i] * gL + sC.right[i] * gC + sB.right[i] * gB + sD.right[i] * gD;
        if (!Number.isFinite(rL) || !Number.isFinite(rR)) {
          nanCount++;
          rL = 0;
          rR = 0;
        }
        hpL = 0.993 * (hpL + rL - prevL);
        prevL = rL;
        hpR = 0.993 * (hpR + rR - prevR);
        prevR = rR;
        const mid = (hpL + hpR) * 0.5;
        const side = (hpL - hpR) * 0.5 * width;
        const outL = mid + side;
        const outR = mid - side;
        left[i] = outL;
        right[i] = outR;
        inputPeak = Math.max(inputPeak, Math.abs(left[i]), Math.abs(right[i]));
      }
    const sr = bundle.sampleRate;
    if (eraResult === null) printRecord(left, right, sr, opts.recording || bundle.recording, inputPeak);
    if (opts.recording || bundle.recording) {
      inputPeak = 0;
      for (let i = 0; i < len; i++) inputPeak = Math.max(inputPeak, Math.abs(left[i]), Math.abs(right[i]));
    }
    const ceiling = 10 ** (-1.25 / 20);
    const region = bundle.legacyMeter ? len : musicalLen;
    const musicL = left.subarray(0, region), musicR = right.subarray(0, region);
    const measure2 = () => integratedLoudness(musicL, musicR, sr);
    let loudness = measure2();
    const volume = Math.max(0, masterVol);
    const hot = mode && (recording === "modern" || recording === "war");
    const calibrate = (normalizeLufs || mode && match) && volume > 0 && Number.isFinite(loudness);
    const goal = calibrate ? targetLufs + 20 * Math.log10(volume / 0.88) : null;
    for (let pass = 0; pass < 4; pass++) {
      const gain = calibrate ? 10 ** ((goal - loudness) / 20) : volume;
      masterGain(left, right, sr, gain, inputPeak, ceiling, hot);
      inputPeak = Math.min(ceiling, inputPeak * gain);
      loudness = measure2();
      if (!calibrate || !Number.isFinite(loudness) || Math.abs(goal - loudness) < 0.03) break;
    }
    if (mode && match && calibrate && Number.isFinite(loudness)) {
      const trim = 10 ** ((-14 + 20 * Math.log10(volume / 0.88) - loudness) / 20);
      if (trim < 1) {
        for (let i = 0; i < len; i++) {
          left[i] *= trim;
          right[i] *= trim;
        }
        loudness = measure2();
      }
    }
    let finalSumSq = 0, sumDC = 0, peak = 0, clipCount = 0;
    for (let i = 0; i < len; i++) {
      const xL = left[i], xR = right[i];
      const aL = Math.abs(xL), aR = Math.abs(xR);
      if (aL > peak) peak = aL;
      if (aR > peak) peak = aR;
      if (aL >= 0.999 || aR >= 0.999) clipCount++;
      sumDC += (xL + xR) * 0.5;
      if (i < musicalLen) {
        finalSumSq += (xL * xL + xR * xR) * 0.5;
      }
    }
    const finalRms = Math.sqrt(finalSumSq / Math.max(1, musicalLen));
    const measuredLufs = Number.isFinite(loudness) ? Number(loudness.toFixed(1)) : -70;
    const peakDbfs = peak > 1e-7 ? Number((20 * Math.log10(peak)).toFixed(1)) : -70;
    return {
      sampleRate: bundle.sampleRate,
      length: len,
      durationSec: bundle.durationSec,
      musicalDurationSec: bundle.musicalDurationSec || bundle.durationSec,
      numberOfChannels: 2,
      left,
      right,
      metrics: {
        rms: Number(finalRms.toFixed(5)),
        lufs: measuredLufs,
        measuredFrames: region,
        targetLufs: mode && match ? -14 : targetLufs,
        crestDb: finalRms > 0 ? Number((20 * Math.log10(peak / finalRms)).toFixed(2)) : 0,
        peak: Number(peak.toFixed(4)),
        peakDbfs,
        dcOffset: Number(Math.abs(sumDC / Math.max(1, len)).toFixed(6)),
        clippingRatio: Number((clipCount / Math.max(1, len)).toFixed(6)),
        nanCount,
        passed: nanCount === 0 && clipCount === 0 && peak > 0.01
      }
    };
  }
  function encodeStereoWAV(left, right, sampleRate) {
    const numFrames = left.length;
    const dataBytes = numFrames * 4;
    const out = new Uint8Array(44 + dataBytes);
    const dv = new DataView(out.buffer);
    const wStr = (off2, s) => {
      for (let i = 0; i < s.length; i++) out[off2 + i] = s.charCodeAt(i);
    };
    wStr(0, "RIFF");
    dv.setUint32(4, 36 + dataBytes, true);
    wStr(8, "WAVE");
    wStr(12, "fmt ");
    dv.setUint32(16, 16, true);
    dv.setUint16(20, 1, true);
    dv.setUint16(22, 2, true);
    dv.setUint32(24, sampleRate, true);
    dv.setUint32(28, sampleRate * 4, true);
    dv.setUint16(32, 4, true);
    dv.setUint16(34, 16, true);
    wStr(36, "data");
    dv.setUint32(40, dataBytes, true);
    let off = 44;
    for (let i = 0; i < numFrames; i++) {
      const sL = clamp(left[i] || 0, -1, 1), sR = clamp(right[i] || 0, -1, 1);
      dv.setInt16(off, sL < 0 ? sL * 32768 : sL * 32767, true);
      dv.setInt16(off + 2, sR < 0 ? sR * 32768 : sR * 32767, true);
      off += 4;
    }
    return out;
  }
  function fftRadix2(re, im) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) {
      let bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) {
        let tr = re[i];
        re[i] = re[j];
        re[j] = tr;
        let ti = im[i];
        im[i] = im[j];
        im[j] = ti;
      }
    }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = -2 * Math.PI / len;
      const wRe = Math.cos(ang), wIm = Math.sin(ang);
      for (let i = 0; i < n; i += len) {
        let curRe = 1, curIm = 0;
        const half = len >> 1;
        for (let k = 0; k < half; k++) {
          const uRe = re[i + k], uIm = im[i + k];
          const vRe = re[i + k + half] * curRe - im[i + k + half] * curIm;
          const vIm = re[i + k + half] * curIm + im[i + k + half] * curRe;
          re[i + k] = uRe + vRe;
          im[i + k] = uIm + vIm;
          re[i + k + half] = uRe - vRe;
          im[i + k + half] = uIm - vIm;
          const nextRe = curRe * wRe - curIm * wIm;
          curIm = curRe * wIm + curIm * wRe;
          curRe = nextRe;
        }
      }
    }
  }
  function computeFFTSpectralCentroid(left, right, sampleRate) {
    const N = 2048, hop = 1024, sr = sampleRate || 22050;
    const len = left ? left.length : 0;
    if (len < N) return { centroidHz: null, silent: true, status: "NOT_APPLICABLE_SILENCE", activeFrames: 0 };
    for (let i = 0; i < len; i++) {
      if (!Number.isFinite(left[i]) || right && !Number.isFinite(right[i])) {
        return { centroidHz: null, silent: false, status: "INVALID_NON_FINITE_PCM", activeFrames: 0 };
      }
    }
    const hann2 = new Float64Array(N);
    for (let i = 0; i < N; i++) hann2[i] = 0.5 * (1 - Math.cos(2 * Math.PI * i / (N - 1)));
    const re = new Float64Array(N), im = new Float64Array(N);
    const binHz = sr / N;
    const maxFrames = Math.min(64, Math.floor((len - N) / hop) + 1);
    let activeFrames = 0, weightedSum = 0, weightTot = 0;
    for (let f = 0; f < maxFrames; f++) {
      const off = f * hop;
      let sumSq = 0;
      for (let i = 0; i < N; i++) {
        const m = right ? (left[off + i] + right[off + i]) * 0.5 : left[off + i];
        sumSq += m * m;
        re[i] = m * hann2[i];
        im[i] = 0;
      }
      const rms = Math.sqrt(sumSq / N);
      if (rms < 1e-5) continue;
      fftRadix2(re, im);
      let magSum = 0, fMagSum = 0;
      for (let k = 0; k <= N >> 1; k++) {
        const mag = Math.sqrt(re[k] * re[k] + im[k] * im[k]);
        magSum += mag;
        fMagSum += k * binHz * mag;
      }
      if (magSum > 1e-12) {
        const e = rms * rms;
        weightedSum += fMagSum / magSum * e;
        weightTot += e;
        activeFrames++;
      }
    }
    if (activeFrames === 0) return { centroidHz: null, silent: true, status: "NOT_APPLICABLE_SILENCE", activeFrames: 0 };
    return { centroidHz: Number((weightedSum / weightTot).toFixed(1)), silent: false, status: "MEASURED", activeFrames };
  }
  function validateSongAndPCM(song, mixed, opts) {
    const o = opts || {};
    const errors = [];
    if (o.injectIntentionalFailure) errors.push("INTENTIONAL_FAULT_INJECTION");
    if (!song || !Array.isArray(song.sections) || song.sections.length === 0 || song.sections.some((s) => !s || !s.leadEvents || s.leadEvents.length === 0 && !(s.tempo19 && (s.compEvents?.length || s.drumEvents?.length || s.bassEvents?.length)))) {
      errors.push("MISSING_OR_EMPTY_SECTION");
    }
    if (mixed && mixed.left) {
      let peak = 0;
      for (let i = 0; i < mixed.left.length; i++) {
        const l = mixed.left[i], r = mixed.right[i];
        if (!Number.isFinite(l) || !Number.isFinite(r)) {
          errors.push("NON_FINITE_PCM_SAMPLE");
          break;
        }
        const a = Math.max(Math.abs(l), Math.abs(r));
        if (a > peak) peak = a;
      }
      if (!errors.includes("NON_FINITE_PCM_SAMPLE") && peak <= 1e-5) {
        errors.push("UNEXPECTED_SILENCE_ON_ACTIVE_SONG");
      }
    }
    return { passed: errors.length === 0, status: errors.length === 0 ? "PASSED" : "FAILED", errors };
  }
  function runFaultInjectionSuite(song, mixed) {
    const results = [];
    const nanL = Float32Array.from(mixed.left);
    nanL[Math.min(64, nanL.length - 1)] = NaN;
    const r1 = validateSongAndPCM(song, { left: nanL, right: mixed.right });
    results.push({ id: "INJECT_NAN_PCM", caught: !r1.passed && r1.errors.includes("NON_FINITE_PCM_SAMPLE"), status: r1.status, errors: r1.errors });
    const badSong = Object.assign({}, song, { sections: [null] });
    const r2 = validateSongAndPCM(badSong, mixed);
    results.push({ id: "INJECT_MISSING_SECTION", caught: !r2.passed && r2.errors.includes("MISSING_OR_EMPTY_SECTION"), status: r2.status, errors: r2.errors });
    const r3 = validateSongAndPCM(song, mixed, { injectIntentionalFailure: true });
    results.push({ id: "INJECT_INTENTIONAL_FAILURE", caught: !r3.passed && r3.errors.includes("INTENTIONAL_FAULT_INJECTION"), status: r3.status, errors: r3.errors });
    const passedCount = results.filter((r) => r.caught).length;
    return { passed: passedCount === 3, passedCount, executed: 3, tests: results };
  }

  // src/project/playback.js
  function createPlayback(onEnd, onPause) {
    const media2 = document.getElementById("masterPlayer");
    let url, master, context, live, cancelWait;
    let token = 0, path = "idle", until = Infinity;
    function position2() {
      if (path === "media") return media2.currentTime;
      if (path === "live") return Math.max(0, context.currentTime - live.anchor);
      return 0;
    }
    function safe(action) {
      try {
        action();
      } catch (error) {
        if (error.name !== "InvalidStateError" && error.name !== "InvalidAccessError") throw error;
      }
    }
    function retire(node2, fade = 0) {
      if (!node2 || node2.retired) return;
      node2.retired = true;
      const now = context.currentTime;
      node2.source.onended = null;
      if (fade) {
        node2.gain.gain.cancelScheduledValues(now);
        node2.gain.gain.setValueAtTime(node2.gain.gain.value, now);
        node2.gain.gain.linearRampToValueAtTime(0, now + fade);
      }
      const cleanup = () => {
        safe(() => node2.source.disconnect());
        safe(() => node2.gain.disconnect());
      };
      try {
        safe(() => node2.source.stop(now + fade));
      } finally {
        if (fade) setTimeout(cleanup, 80);
        else cleanup();
      }
    }
    function stop() {
      ++token;
      cancelWait?.();
      path = "idle";
      media2.onpause = media2.onended = media2.onerror = null;
      media2.pause();
      retire(live);
      live = null;
    }
    function clearMedia() {
      if (!url) return;
      media2.removeAttribute("src");
      media2.load();
      URL.revokeObjectURL(url);
      url = master = null;
    }
    function release() {
      stop();
      clearMedia();
    }
    function prime(pcm) {
      if (master === pcm && url && !media2.error) return;
      clearMedia();
      const wav = encodeStereoWAV(pcm.left, pcm.right, pcm.sampleRate);
      url = URL.createObjectURL(new Blob([wav], { type: "audio/wav" }));
      master = pcm;
      media2.src = url;
      media2.load();
    }
    function prepareLive() {
      if (!context || context.state === "closed") {
        const Context = window.AudioContext || window.webkitAudioContext;
        context = new Context({ latencyHint: "playback" });
      }
      return context.state === "running" ? Promise.resolve() : context.resume();
    }
    function waitReady() {
      return new Promise((resolve, reject) => {
        const done = (error) => {
          media2.removeEventListener("canplay", ready);
          media2.removeEventListener("error", fail);
          clearTimeout(timer);
          cancelWait = null;
          if (error) reject(error);
          else resolve();
        };
        const ready = () => done(), fail = () => done(Error("The rendered WAV could not be buffered. Tap Play to retry."));
        const timer = setTimeout(fail, 15e3);
        cancelWait = ready;
        media2.addEventListener("canplay", ready);
        media2.addEventListener("error", fail);
        if (media2.error) fail();
        else if (media2.readyState >= 3) ready();
      });
    }
    async function native(pcm, offset) {
      prime(pcm);
      const id = ++token;
      path = "media";
      if (media2.readyState < 3) await waitReady();
      if (id !== token) return false;
      if (Math.abs(media2.currentTime - offset) > 2e-3) media2.currentTime = offset;
      media2.onended = () => {
        if (id === token) onEnd();
      };
      media2.onpause = () => {
        if (id === token && media2.paused && !media2.ended) onPause();
      };
      media2.onerror = () => {
        if (id === token) onEnd("The device could not play the rendered WAV.");
      };
      try {
        await media2.play();
      } catch (error) {
        if (id !== token) return false;
        if (error.name === "NotAllowedError" && context?.state === "running") return audition(pcm, offset, until);
        throw error;
      }
      return id === token;
    }
    async function audition(pcm, offset, end, replace = false) {
      const id = ++token;
      await prepareLive();
      if (id !== token) return false;
      const buffer = context.createBuffer(2, pcm.left.length, pcm.sampleRate);
      buffer.copyToChannel(pcm.left, 0);
      buffer.copyToChannel(pcm.right, 1);
      const from = replace ? position2() : offset;
      if (from >= Math.min(end, buffer.duration)) {
        onEnd();
        return false;
      }
      const source2 = context.createBufferSource(), gain = context.createGain();
      source2.buffer = buffer;
      source2.connect(gain).connect(context.destination);
      const now = context.currentTime;
      if (live) {
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(1, now + 0.02);
        retire(live, 0.02);
      }
      if (path === "media") {
        media2.onpause = media2.onended = media2.onerror = null;
        media2.pause();
      }
      clearMedia();
      path = "live";
      live = { source: source2, gain, anchor: now - from };
      source2.onended = () => {
        if (live?.source === source2) onEnd();
      };
      if (Number.isFinite(end)) source2.start(now, from, end - from);
      else source2.start(now, from);
      return true;
    }
    function play(pcm, offset, end = Infinity, mixer = false) {
      stop();
      until = end;
      return mixer || Number.isFinite(end) ? audition(pcm, offset, end) : native(pcm, offset);
    }
    return {
      play,
      stop,
      release,
      prime,
      position: position2,
      prepareLive,
      remix: (pcm) => audition(pcm, 0, until, true),
      get path() {
        return path;
      }
    };
  }

  // src/project/feedback.js
  function bindFeedback({ getSong, getTitle, getTime, getPlayback }) {
    const form = document.getElementById("listenerNotes"), status = document.getElementById("noteStatus");
    const memory = /* @__PURE__ */ new Map();
    let key;
    const fields3 = ["seconds", "rating", "part", "output", "source", "markedRate", "works", "issue", "change"];
    const read = () => Object.fromEntries(fields3.map((k) => [k, form.elements.namedItem(k).value]));
    function save() {
      if (!key) return;
      memory.set(key, read());
      try {
        localStorage.setItem(key, JSON.stringify(read()));
        status.textContent = "Draft saved on this device.";
      } catch {
        status.textContent = "Saved for this tab only. Download notes before leaving.";
      }
    }
    function refresh() {
      const song = getSong();
      if (!song) return;
      const spec = song.spec;
      const next = "rnr/notes/21/" + JSON.stringify([spec.genreId || spec.primaryStyleId, String(song.seed), spec.takeSeed, spec.recording, spec.bpm, spec.library17, spec.mode, spec.key, spec.soundMode, spec.surfVoice, spec.surfChart, spec.routeChords, spec.routeBass, spec.routeDrums, spec.springSend, spec.dwell, spec.tankTone, spec.springMix, spec.cabCapture, spec.neuralAmp?.preset]);
      document.getElementById("feedbackSong").textContent = getTitle() + " \xB7 " + (spec.genreId || spec.primaryStyleId).replaceAll("_", " ") + " \xB7 Seed " + song.seed;
      if (next === key) return;
      key = next;
      let data = memory.get(key);
      try {
        data ??= JSON.parse(localStorage.getItem(key));
      } catch {
      }
      form.reset();
      for (const k of fields3) if (typeof data?.[k] === "string") form.elements.namedItem(k).value = data[k];
      status.textContent = data ? "Draft restored." : "";
    }
    form.oninput = (event) => {
      if (event.target.name === "seconds") {
        form.elements.source.value = "";
        form.elements.markedRate.value = "";
      }
      save();
    };
    document.getElementById("markMoment").onclick = () => {
      const { path, rate } = getPlayback();
      form.elements.namedItem("seconds").value = Math.max(0, getTime()).toFixed(1);
      form.elements.source.value = path === "media" ? "Native WAV" : path === "live" ? "Live mixer / section" : "";
      form.elements.markedRate.value = rate ?? "";
      save();
    };
    form.onsubmit = async (event) => {
      event.preventDefault();
      const song = getSong();
      if (!song) return;
      const { genreId, primaryStyleId, recording, takeSeed, bpm, library17 } = song.spec;
      const notes = read();
      if (![notes.works, notes.issue, notes.change].some((x) => x.trim())) {
        status.textContent = "Add at least one observation before sharing.";
        return;
      }
      const text = JSON.stringify({
        version: APP_VERSION,
        title: getTitle(),
        seed: String(song.seed),
        genreId,
        primaryStyleId,
        recording,
        takeSeed,
        bpm,
        library17,
        notes,
        realized: {
          tonic: song.tonic,
          scale: song.effDNA.scaleId,
          chart: song.effDNA.surfChart,
          entrance: song.sections[0].entrance,
          sourceSeed: song.sourceSeed ?? String(song.seed)
        },
        routing: Object.fromEntries(["mode", "key", "tempoFeel", "tempoBand", "soundMode", "surfVoice", "surfChart", "routeChords", "routeBass", "routeDrums", "springSend", "dwell", "tankTone", "springMix", "cabCapture"].map((k) => [k, song.spec[k]]))
      }, null, 2);
      if (event.submitter?.id === "copyNotes") {
        try {
          await navigator.clipboard.writeText(text);
          status.textContent = "Copied. Paste into a message to the organizer.";
        } catch {
          status.textContent = "Clipboard unavailable. Use Download notes instead.";
        }
        return;
      }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
      link.download = "workshop-feedback-" + song.seed + ".json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 3e4);
      status.textContent = "Send the downloaded file to the organizer.";
    };
    return refresh;
  }

  // src/project/offline_render.ts
  function aborted() {
    return Object.assign(Error("Superseded offline insert"), { code: "RENDER_CANCELED" });
  }
  function renderInsert(ctx, source2, nodes, signal) {
    if (signal?.aborted) return Promise.reject(aborted());
    return new Promise((resolve, reject) => {
      const cleanup = () => {
        signal?.removeEventListener("abort", cancel);
        for (const node2 of [source2, ...nodes]) node2.disconnect();
      };
      const cancel = () => {
        try {
          source2.stop(0);
        } catch {
        }
        cleanup();
        reject(aborted());
      };
      signal?.addEventListener("abort", cancel, { once: true });
      source2.start();
      ctx.startRendering().then(resolve, reject).finally(cleanup);
    });
  }

  // src/project/cabinet.ts
  function validateImpulse(ir) {
    if (!ir || typeof ir.name !== "string" || !Number.isInteger(ir.sampleRate) || ir.sampleRate < 8e3 || ir.sampleRate > 192e3 || !Number.isFinite(ir.gainDb) || ir.gainDb < -36 || ir.gainDb > 12 || !Array.isArray(ir.channels) || ![1, 2].includes(ir.channels.length)) throw Error("Invalid cabinet impulse.");
    const length = ir.channels[0]?.length;
    if (!length || length > 4096 || ir.channels.some((ch) => !Array.isArray(ch) || ch.length !== length || !ch.every((v) => Number.isFinite(v) && Math.abs(v) <= 1))) throw Error("Cabinet impulses require up to 4096 finite frames per channel.");
  }
  async function readCabinetImpulse(file, sampleRate) {
    if (file.size > 256 * 1024) throw Error("Choose a short cabinet impulse WAV (up to 4096 frames).");
    const decoder = new OfflineAudioContext(2, 1, sampleRate);
    const audio = await decoder.decodeAudioData(await file.arrayBuffer());
    const ir = { name: file.name, sampleRate, channels: Array.from({ length: audio.numberOfChannels }, (_, i) => Array.from(audio.getChannelData(i))), gainDb: 0 };
    validateImpulse(ir);
    return ir;
  }
  async function applyCabinet(stem, sampleRate, ir, signal) {
    if (signal?.aborted) throw aborted();
    validateImpulse(ir);
    const render = new OfflineAudioContext(2, stem.left.length, sampleRate);
    const source2 = render.createBufferSource();
    source2.buffer = render.createBuffer(2, stem.left.length, sampleRate);
    source2.buffer.copyToChannel(stem.left, 0);
    source2.buffer.copyToChannel(stem.right, 1);
    const taps = Math.max(1, Math.round(ir.channels[0].length * sampleRate / ir.sampleRate));
    const impulse2 = render.createBuffer(ir.channels.length, taps, sampleRate);
    ir.channels.forEach((samples, ch) => {
      const dst = impulse2.getChannelData(ch);
      for (let i = 0; i < taps; i++) {
        const pos = i * ir.sampleRate / sampleRate, k = Math.floor(pos), f = pos - k;
        dst[i] = ((samples[k] ?? 0) * (1 - f) + (samples[k + 1] ?? 0) * f) * ir.sampleRate / sampleRate;
      }
    });
    const cab = render.createConvolver();
    cab.normalize = false;
    cab.buffer = impulse2;
    const gain = render.createGain();
    gain.gain.value = 10 ** (ir.gainDb / 20);
    source2.connect(cab).connect(gain).connect(render.destination);
    const buffer = await renderInsert(render, source2, [cab, gain], signal);
    const left = buffer.getChannelData(0), right = buffer.getChannelData(1);
    let peak = 0;
    for (let i = 0; i < left.length; i++) peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
    return { left, right, peak };
  }

  // src/project/amp.ts
  var ampPresets = Object.freeze({ glass: "Glass combo", copper: "Copper drive", iron: "Iron stack", deluxe: "Deluxe Reverb \xB7 captured" });
  var cabinetPresets = Object.freeze({ none: "Direct", open: "Open 1 \xD7 12", closed: "Closed 4 \xD7 12" });
  function circuit(preset) {
    const [gain, bias, feedback, bass2, output] = {
      glass: [1.9, 0.28, 0.12, 0.12, 0.57],
      copper: [5.4, 2.1, 0.26, 0.26, 0.33],
      iron: [17, -0.7, 0.43, 0.42, 0.23]
    }[preset];
    return JSON.stringify({
      version: "0.5.4",
      architecture: "LSTM",
      sample_rate: 44100,
      metadata: { name: ampPresets[preset] },
      config: { num_layers: 1, input_size: 1, hidden_size: 2 },
      weights: [
        bias,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        gain,
        feedback,
        -bass2,
        gain,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        2,
        -3.5,
        -3.5,
        3.5,
        0,
        0,
        7,
        7,
        0,
        0,
        0,
        0,
        output,
        -bass2 * output,
        0
      ]
    });
  }
  var positive = (v, max) => Number.isInteger(v) && v > 0 && v <= max;
  function inspect(json) {
    if (typeof json !== "string" || json.length > 1024 * 1024) throw Error("Choose a NAM model of at most 1 MiB.");
    const m = JSON.parse(json);
    if (![44100, 48e3].includes(m?.sample_rate)) throw Error("Use a 44.1 or 48 kHz NAM model.");
    const a2 = m.architecture === "SlimmableContainer";
    const variants = a2 ? m.config?.submodels : [{ model: m }];
    if (!Array.isArray(variants) || !positive(variants.length, 4)) throw Error("Invalid NAM container.");
    for (const entry of variants) {
      const { architecture: architecture2, weights, config: c, sample_rate: rate } = entry?.model ?? {};
      if (!Array.isArray(weights) || !positive(weights.length, 65536) || !weights.every(Number.isFinite) || rate !== m.sample_rate || (c?.in_channels ?? 1) !== 1 || (c?.out_channels ?? 1) !== 1)
        throw Error("Invalid mono NAM weights or sample rate.");
      if (architecture2 === "LSTM" && !a2) {
        const h = c?.hidden_size, n = c?.num_layers;
        const count = 4 * h * (h + 2) + 2 * h + (n - 1) * (4 * h * (2 * h + 1) + 2 * h) + h + 1;
        if (c?.input_size !== 1 || !positive(n, 4) || !positive(h, 32) || count !== weights.length)
          throw Error("Unsupported LSTM dimensions.");
      } else if (architecture2 === "WaveNet") {
        if (!Array.isArray(c?.layers) || !positive(c.layers.length, 4)) throw Error("Invalid WaveNet.");
        for (const l of c.layers) {
          if (!positive(l?.channels, 32) || !positive(l.input_size, 32) || l.condition_size !== 1 || !Array.isArray(l.dilations) || !positive(l.dilations.length, 48) || !l.dilations.every((d) => positive(d, 4096)) || !(Array.isArray(l.kernel_sizes) ? l.kernel_sizes : [l.kernel_size]).every((k) => positive(k, 32)))
            throw Error("Unsupported WaveNet dimensions.");
        }
      } else throw Error("Choose a compact mono LSTM, WaveNet or A2 model.");
    }
    return m.sample_rate;
  }
  function validateAmp(rig) {
    if (!rig || typeof rig.cabinet !== "string" || !Object.hasOwn(cabinetPresets, rig.cabinet) || !Number.isFinite(rig.driveDb) || rig.driveDb < -18 || rig.driveDb > 18) throw Error("Invalid cabinet or input trim.");
    if (rig.preset === "custom") {
      if (!rig.capture || typeof rig.capture.name !== "string" || rig.capture.name.length > 255) throw Error("Missing NAM capture.");
      inspect(rig.capture.json);
    } else if (typeof rig.preset !== "string" || !Object.hasOwn(ampPresets, rig.preset) || rig.capture !== void 0)
      throw Error("Unknown amp model.");
  }
  var namRuntime;
  async function setNAMRuntime(bytes) {
    if (bytes.byteLength > 1024 * 1024) throw Error("Choose nam-engine.wasm version 4.1.0.");
    const copy = bytes.slice(0);
    const digest = await crypto.subtle.digest("SHA-256", copy);
    const hex = Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, "0")).join("");
    if (hex !== "1b287eda16341998b39c17c060080c7d4c4a9cbdcbbab5c767b61581e5e626d1")
      throw Error("Expected the unmodified nam-engine.wasm from neural-amp-modeler-wasm 4.1.0.");
    namRuntime = copy;
  }
  function supportsSimd() {
    try {
      return WebAssembly.validate(Uint8Array.of(
        0,
        97,
        115,
        109,
        1,
        0,
        0,
        0,
        1,
        5,
        1,
        96,
        0,
        1,
        123,
        3,
        2,
        1,
        0,
        10,
        22,
        1,
        20,
        0,
        253,
        12,
        ...Array(16).fill(0),
        11
      ));
    } catch {
      return false;
    }
  }
  async function getDeluxe(base, signal) {
    if (!supportsSimd()) throw Error("Deluxe Reverb requires WebAssembly SIMD.");
    const response = await fetch(new URL("deluxe.nam", assetRoot(base)), { signal });
    if (!response.ok) throw Error("Deluxe model unavailable.");
    const bytes = await response.arrayBuffer();
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const hash = Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, "0")).join("");
    if (hash !== "511c57a783d65363cb46bc6898681bd94dc7ba8c3e95fdccb18b00d0e39d5b5d")
      throw Error("Deluxe model integrity failure.");
    return new TextDecoder().decode(bytes);
  }
  async function prepare(rig, base, signal) {
    validateAmp(rig);
    const model = rig.preset === "custom" ? rig.capture.json : rig.preset === "deluxe" ? await getDeluxe(base, signal) : circuit(rig.preset);
    const { architecture: architecture2, config } = JSON.parse(model);
    const stacked = architecture2 === "LSTM" && config.num_layers === 3 && config.hidden_size === 24;
    const builtin = architecture2 === "LSTM" && (config.num_layers === 1 || stacked);
    if (!builtin && !namRuntime) throw Error("Import nam-engine.wasm 4.1.0 first for A2, WaveNet or multi-layer models.");
    return { model, stacked, rate: inspect(model), drive: 10 ** (rig.driveDb / 20), runtime: builtin ? void 0 : namRuntime };
  }
  function speaker(kind, rate) {
    if (kind === "none") return null;
    const closed = kind === "closed";
    let taps = Array(Math.round(rate * 0.023)).fill(0);
    taps[0] = 0.72;
    taps[Math.round(rate * 52e-5)] = closed ? 0.14 : -0.17;
    taps[Math.round(rate * 147e-5)] = closed ? -0.085 : 0.1;
    function band(type, hz, q, db = 0) {
      const w = 2 * Math.PI * hz / rate, c = Math.cos(w), a = Math.sin(w) / (2 * q), g = 10 ** (db / 40);
      const b = type === "high" ? (1 + c) / 2 : (1 - c) / 2;
      const [b0, b1, b2] = type === "bell" ? [1 + a * g, -2 * c, 1 - a * g] : [b, type === "high" ? -2 * b : 2 * b, b];
      let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      taps = taps.map((x) => {
        const y = (x * b0 + x1 * b1 + x2 * b2 + 2 * c * y1 - (1 - a / g) * y2) / (1 + a / g);
        x2 = x1;
        x1 = x;
        y2 = y1;
        y1 = y;
        return y;
      });
    }
    band("high", closed ? 83 : 109, closed ? 1.43 : 0.96);
    band("bell", closed ? 550 : 840, 1.55, closed ? -3 : 1.8);
    band("bell", closed ? 2310 : 3200, 1.6, 4);
    band("bell", closed ? 3380 : 4100, 2.8, -4);
    band("low", closed ? 4050 : 5530, 0.71);
    band("low", closed ? 5300 : 6800, 0.86);
    return { name: cabinetPresets[kind], sampleRate: rate, channels: [taps], gainDb: 0 };
  }
  var assetRoot = (base) => new URL(base ?? "assets/nam/", location.href);
  var cancelled = () => Object.assign(Error("Amp render cancelled."), { code: "RENDER_CANCELED" });
  function bounce2(samples, settings, base, signal) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(new URL("bounce.js", assetRoot(base)), { type: "module" });
      const timer = setTimeout(() => fail(Error("NAM render timed out. Try a smaller model.")), 18e4);
      function stop() {
        clearTimeout(timer);
        signal?.removeEventListener("abort", abort);
        worker.terminate();
      }
      function fail(e) {
        stop();
        reject(e);
      }
      function abort() {
        fail(cancelled());
      }
      signal?.addEventListener("abort", abort, { once: true });
      worker.onerror = (e) => fail(Error(e.message || "Cannot load local NAM engine."));
      worker.onmessage = ({ data }) => {
        stop();
        if (data.error) reject(Error(data.error));
        else resolve(data.samples);
      };
      worker.postMessage({ ...settings, samples }, [samples.buffer]);
    });
  }
  async function convert(samples, from, to, length) {
    if (from === to) return samples;
    const ctx = new OfflineAudioContext(1, length, to);
    const source2 = ctx.createBufferSource();
    source2.buffer = ctx.createBuffer(1, samples.length, from);
    source2.buffer.copyToChannel(samples, 0);
    source2.connect(ctx.destination);
    source2.start();
    return (await ctx.startRendering()).getChannelData(0);
  }
  async function applyNeuralAmp(stem, sampleRate, rig, options = {}) {
    const { signal, assetBaseUrl } = options;
    const frames = stem.left.length;
    if (![22050, 44100, 48e3].includes(sampleRate) || !frames || frames !== stem.right.length)
      throw Error("Invalid amp source.");
    function guard() {
      if (signal?.aborted) throw cancelled();
    }
    guard();
    const settings = await prepare(rig, assetBaseUrl, signal).catch((error) => {
      guard();
      throw error;
    });
    guard();
    const mono = new Float32Array(frames);
    for (let i = 0; i < frames; i++) mono[i] = (stem.left[i] + stem.right[i]) * 0.5;
    const atRate = await convert(mono, sampleRate, settings.rate, Math.ceil(frames * settings.rate / sampleRate));
    guard();
    const processed = await bounce2(atRate, settings, assetBaseUrl, signal);
    guard();
    const samples = await convert(processed, settings.rate, sampleRate, frames);
    guard();
    let dc = 0, peak = 0;
    const alpha = 1 - Math.exp(-2 * Math.PI * 28 / sampleRate);
    for (let i = 0; i < frames; i++) {
      const x = samples[i];
      if (!Number.isFinite(x)) throw Error("Non-finite NAM signal. Bypass this model.");
      dc += alpha * (x - dc);
      samples[i] = x - dc;
      peak = Math.max(peak, Math.abs(samples[i]));
    }
    if (peak < 1e-8 && stem.peak > 1e-5) throw Error("The loaded amp model returned silence.");
    const cabinet = speaker(rig.cabinet, sampleRate);
    const wet = { left: samples, right: samples, peak };
    const result = cabinet ? await applyCabinet(wet, sampleRate, cabinet, signal) : wet;
    guard();
    if (!Number.isFinite(result.peak)) throw Error("Invalid cabinet output.");
    if (result.peak > 0.88) {
      const scale = 0.88 / result.peak;
      for (let i = 0; i < frames; i++) {
        result.left[i] *= scale;
        if (result.right !== result.left) result.right[i] *= scale;
      }
      result.peak = 0.88;
    }
    if (result.left === result.right) result.right = result.left.slice();
    return result;
  }

  // src/project/amp_rack.js
  function bindNeuralRack(host, commit) {
    host.innerHTML = `<details class="score-editor"><summary>Lead amp \xB7 <span id="namTitle">Bypassed</span></summary>
    <p class="text-sm text-slate-300 mt-2">This insert follows the guitar rig. For a clean input, choose Direct electric and bypass the guitar amp. An imported speaker impulse replaces this insert\u2019s cabinet.</p>
    <div class="score-controls">
      <label>Neural model<select id="namPreset"></select></label>
      <label>Drive <output id="namDb">0 dB</output><input type="range" id="namDrive" min="-18" max="18" value="0" step="1"></label>
      <label>Cabinet<select id="namCab"></select></label>
      <button id="namPrint" type="button">Apply amp</button>
      <button id="namOff" type="button">Bypass</button>
    </div>
    <div class="score-controls"><label>Local NAM model<input id="namFile" type="file" accept=".nam" style="width:100%;max-width:17rem"></label></div>
    <p class="text-xs text-slate-400">Deluxe Reverb uses Steven Atkinson\u2019s captured vibrato channel. It takes longer to render and requires WebAssembly SIMD. The other three presets are modeled circuits. Imported mono NAM files (\u22641 MiB) are saved in the project.</p>
    <details><summary>Enable A2, WaveNet and multilayer models</summary>
      <p class="text-xs text-slate-400">For this session, select dist/nam-engine.wasm from neural-amp-modeler-wasm 4.1.0. The file is checked locally. Built-in presets, single-layer LSTMs and 3 \xD7 24 LSTMs work without it.</p>
      <label>Optional engine <input id="namRuntime" type="file" accept=".wasm" style="width:100%;max-width:17rem"></label>
    </details>
    <output id="namStatus"  role="status" class="text-sm text-sky-300"></output>
  </details>`;
    const el = (id) => host.querySelector("#nam" + id);
    const preset = el("Preset"), cabinet = el("Cab"), drive = el("Drive"), status = el("Status"), file = el("File");
    for (const [id, name] of Object.entries(ampPresets)) preset.add(new Option(name, id));
    for (const [id, name] of Object.entries(cabinetPresets)) cabinet.add(new Option(name, id));
    let capture, current = null, controller, revision = 0;
    const label = () => {
      el("Db").textContent = Number(drive.value) + " dB";
    };
    drive.oninput = label;
    const choose2 = () => {
      preset.querySelector('option[value="custom"]')?.remove();
      if (capture) preset.add(new Option(capture.name, "custom"));
    };
    const bypassed = () => current?.preset === "deluxe" && !supportsSimd();
    function restore(rig) {
      if (rig) validateAmp(rig);
      ++revision;
      capture = rig?.capture;
      choose2();
      current = rig ?? null;
      preset.value = rig?.preset ?? "copper";
      cabinet.value = rig?.cabinet ?? "open";
      drive.value = rig?.driveDb ?? 0;
      label();
      el("Off").disabled = !rig;
      el("Title").textContent = rig ? preset.selectedOptions[0].text : "Bypassed";
      if (bypassed()) {
        el("Title").textContent = "Deluxe bypassed \xB7 SIMD unavailable";
        status.textContent = "This device cannot run the Deluxe capture. Using the cabinet and spring controls instead.";
      } else status.textContent = "";
    }
    function draft() {
      const rig = { preset: preset.value, driveDb: Number(drive.value), cabinet: cabinet.value };
      if (rig.preset === "custom") rig.capture = capture;
      validateAmp(rig);
      return rig;
    }
    el("Runtime").onchange = async (event) => {
      const binary = event.target.files[0];
      event.target.value = "";
      if (!binary) return;
      try {
        if (binary.size > 1024 * 1024) throw Error("Select the version 4.1.0 engine.");
        await setNAMRuntime(await binary.arrayBuffer());
        status.textContent = "A2 engine verified for this session. Choose Apply amp to render.";
      } catch (e) {
        status.textContent = e.message;
      }
    };
    file.onchange = async () => {
      const target = file.files[0];
      file.value = "";
      if (!target) return;
      const request = ++revision;
      try {
        if (target.size > 1024 * 1024) throw Error("Choose a NAM file no larger than 1 MiB.");
        const candidate = { name: target.name, json: await target.text() };
        if (request !== revision) return;
        validateAmp({ preset: "custom", capture: candidate, cabinet: "none", driveDb: 0 });
        capture = candidate;
        choose2();
        preset.value = "custom";
        status.textContent = "Model loaded locally. Choose Apply amp to render.";
      } catch (e) {
        if (request === revision) status.textContent = "Cannot load this NAM model. " + e.message;
      }
    };
    async function apply(rig) {
      restore(rig);
      if (rig && !bypassed()) status.textContent = "Preparing the lead\u2026";
      await commit(rig);
    }
    el("Print").onclick = () => apply(draft());
    el("Off").onclick = () => apply(null);
    restore(null);
    return {
      restore,
      get bypassed() {
        return bypassed();
      },
      get rig() {
        return current;
      },
      cancel() {
        controller?.abort();
      },
      async render(stem, rate, overrideCab) {
        const rig = current;
        if (!rig) return stem;
        controller?.abort();
        const job = new AbortController();
        controller = job;
        status.textContent = "Rendering the neural amp\u2026";
        try {
          const processed = await applyNeuralAmp(stem, rate, overrideCab ? { ...rig, cabinet: "none" } : rig, { signal: job.signal });
          if (!job.signal.aborted) status.textContent = "Applied \xB7 " + rig.driveDb + " dB \xB7 " + (overrideCab ? "external impulse" : cabinetPresets[rig.cabinet]);
          return processed;
        } catch (e) {
          if (!job.signal.aborted) status.textContent = "Amp failed. " + e.message + " Try Bypass.";
          throw e;
        } finally {
          if (controller === job) controller = null;
        }
      }
    };
  }

  // src/offline.js
  function bindOfflineInstall() {
    const save = document.getElementById("saveProject");
    if (!save || document.getElementById("saveOffline")) return;
    const button = document.createElement("button");
    button.id = "saveOffline";
    button.type = "button";
    button.textContent = "Save for offline use";
    const status = document.createElement("span");
    status.setAttribute("role", "status");
    status.id = "offlineStatus";
    document.getElementById("offlineTools").append(button, status);
    let workers;
    try {
      workers = navigator.serviceWorker;
    } catch {
    }
    if (!workers || !["http:", "https:"].includes(location.protocol)) {
      button.disabled = true;
      status.textContent = "Open the Workshop over HTTPS or localhost in a browser that supports offline storage.";
      return;
    }
    const url = new URL("./sw.js", document.baseURI);
    const scope = new URL("./", url).href;
    function showReady(reg) {
      button.disabled = false;
      button.textContent = "Check offline update";
      status.textContent = reg.waiting ? "Update saved. Close all Workshop tabs to use it." : "Saved for offline use.";
    }
    function watch(reg) {
      const worker = reg.installing;
      if (!worker) {
        if (reg.active || reg.waiting) showReady(reg);
        return;
      }
      button.disabled = true;
      status.textContent = "Saving the Workshop and its SoundFonts\u2026";
      const change = () => {
        if (worker.state === "redundant") {
          if (!reg.active) registration = void 0;
          button.disabled = false;
          status.textContent = "Offline installation failed. Check storage and the connection, then retry.";
        } else if (worker.state === "activated" || worker.state === "installed" && reg.active) {
          showReady(reg);
        }
      };
      worker.addEventListener("statechange", change);
      change();
    }
    let registration;
    function observe(reg) {
      if (registration !== reg) {
        registration = reg;
        reg.addEventListener("updatefound", () => watch(reg));
      }
      watch(reg);
    }
    workers.getRegistration(scope).then((reg) => {
      if (reg && reg.scope === scope && [reg.active, reg.waiting, reg.installing].some((w) => w?.scriptURL === url.href)) observe(reg);
    }).catch(() => {
    });
    button.addEventListener("click", async () => {
      button.disabled = true;
      status.textContent = registration ? "Checking for an update\u2026" : "Preparing offline installation\u2026";
      try {
        if (registration) {
          await registration.update();
          watch(registration);
        } else {
          observe(await workers.register(url.href, { scope, updateViaCache: "none" }));
        }
      } catch (error) {
        button.disabled = false;
        status.textContent = "Could not save the Workshop offline. " + error.message;
      }
    });
  }

  // src/project/dawproject.js
  var utf8 = new TextEncoder();
  var crcTable = Uint32Array.from({ length: 256 }, (_, i) => {
    for (let bit = 0; bit < 8; bit++) i = i & 1 ? i >>> 1 ^ 3988292384 : i >>> 1;
    return i >>> 0;
  });
  function crc32(bytes) {
    let crc = 4294967295;
    for (const byte of bytes) crc = crcTable[(crc ^ byte) & 255] ^ crc >>> 8;
    return (crc ^ 4294967295) >>> 0;
  }
  function header(size, signature) {
    const bytes = new Uint8Array(size), data = new DataView(bytes.buffer);
    data.setUint32(0, signature, true);
    return { bytes, u16: (at3, n) => data.setUint16(at3, n, true), u32: (at3, n) => data.setUint32(at3, n, true) };
  }
  function storedZip(files) {
    let offset = 0, centralSize = 0;
    const filesData = [], central = [];
    for (const [path, bytes] of files) {
      const name = utf8.encode(path), crc = crc32(bytes);
      const local = header(30, 67324752), entry = header(46, 33639248);
      local.u16(4, 20);
      local.u16(6, 2048);
      local.u16(12, 33);
      local.u32(14, crc);
      local.u32(18, bytes.length);
      local.u32(22, bytes.length);
      local.u16(26, name.length);
      entry.u16(4, 20);
      entry.bytes.set(local.bytes.subarray(4, 28), 6);
      entry.u32(42, offset);
      filesData.push(local.bytes, name, bytes);
      central.push(entry.bytes, name);
      offset += 30 + name.length + bytes.length;
      centralSize += 46 + name.length;
    }
    if (offset + centralSize > 4294967295) throw Error("Project exceeds ZIP32 size limit.");
    const end = header(22, 101010256);
    end.u16(8, files.length);
    end.u16(10, files.length);
    end.u32(12, centralSize);
    end.u32(16, offset);
    return new Blob([...filesData, ...central, end.bytes], { type: "application/zip" });
  }
  var xml = (s) => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);
  function exportDawProject(song, performance2, bundle, title) {
    const parts = ["lead", "chords", "bass", "drums"], files = [];
    const duration = bundle.length / bundle.sampleRate;
    const tracks = [], lanes2 = [];
    for (const part of parts) {
      const stem = bundle.stems[part], path = "audio/" + part + ".wav";
      if (stem.left.length !== bundle.length || stem.right.length !== bundle.length) throw Error("Stem lengths differ.");
      files.push([path, encodeStereoWAV(stem.left, stem.right, bundle.sampleRate)]);
      tracks.push('<Track id="track_' + part + '" name="' + part + '" contentType="audio"><Channel id="channel_' + part + '" role="regular" audioChannels="2" destination="master"/></Track>');
      lanes2.push('<Lanes track="track_' + part + '"><Clips timeUnit="seconds"><Clip time="0" duration="' + duration + '" contentTimeUnit="seconds"><Audio channels="2" sampleRate="' + bundle.sampleRate + '" duration="' + duration + '"><File path="' + path + '" external="false"/></Audio></Clip></Clips></Lanes>');
    }
    tracks.push('<Track id="masterTrack" name="Master"><Channel id="master" role="master" audioChannels="2"/></Track>');
    const [numerator, denominator] = song.meter.split("/").map(Number);
    const markers = performance2.sectionTimeline.map((s) => '<Marker name="' + xml(s.name ?? s.key) + '" time="' + s.startSec + '"/>').join("");
    const tempos = performance2.sectionTimeline.map((s) => '<RealPoint value="' + (s.bpm ?? performance2.tempo ?? song.bpm) + '" interpolation="hold" time="' + s.startSec + '"/>').join("");
    const project = '<?xml version="1.0" encoding="UTF-8"?><Project version="1.0"><Application name="Rock N Rolla Song Workshop" version="' + APP_VERSION + '"/><Transport><Tempo id="tempo" value="' + (performance2.tempo ?? song.bpm) + '" unit="bpm"/><TimeSignature numerator="' + numerator + '" denominator="' + denominator + '"/></Transport><Structure>' + tracks.join("") + '</Structure><Arrangement name="' + xml(title) + '"><Lanes timeUnit="seconds">' + lanes2.join("") + '</Lanes><Markers timeUnit="seconds">' + markers + '</Markers><TempoAutomation timeUnit="seconds" unit="bpm"><Target parameter="tempo"/>' + tempos + "</TempoAutomation></Arrangement></Project>";
    files.unshift(["project.xml", utf8.encode(project)], ["metadata.xml", utf8.encode('<?xml version="1.0" encoding="UTF-8"?><MetaData><Title>' + xml(title) + "</Title></MetaData>")]);
    return storedZip(files);
  }

  // src/genres/idioms/profiles.js
  var previous = {
    chicago_blues: { row: ["blues_electric", 108, "harp", "02468ac", "mono"], part: { comp: "crunch", rule: "boogie", riff: "02468ace" } },
    jump_blues: { row: ["jazz_combo", 164, "bari", "46ce", "mono"] },
    rhythm_and_blues_original: { row: ["rockabilly", 132, "sax", "2468ce", "mono"] },
    doo_wop: { row: ["soul", 86, "choir", "048c", "mono"], part: { rule: "triplets", comp: "piano", grid: "porch", swing: 0.5, mode: "ionian" } }
  };
  var roots = {
    chicago_blues: {
      era: "chess_mono_54",
      year: 1954,
      band: [55, 9600],
      limits: [78, 124],
      meter: "4/4",
      flavors: { south_side: [84, 112], swamp: [96, 118], west_side: [78, 104] },
      parts: ["bullet harp and slide", "woody shuffle", "Chicago backbeat"],
      contour: "blues calls and slide replies",
      cadence: "V7 IV7 I7 turnaround",
      chart: "1:7 1:7 1:7 1:7 4:7 4:7 1:7 1:7 5:7 4:7 1:7 5:7",
      keys: ["verse", "solo", "verse"],
      bars: [12, 12, 12],
      pocket: [4, -1, 1, 5],
      forbidden: ["dry_harp", "synth_bass", "busy_comp_under_response"]
    },
    jump_blues: {
      era: "jump_club_52",
      year: 1952,
      band: [60, 11600],
      limits: [132, 168],
      meter: "4/4",
      flavors: { boogie: [132, 168], honk: [132, 168] },
      parts: ["tenor honk", "walking quarters", "ride shuffle"],
      contour: "riff and repeated-note shout",
      cadence: "ii V7 I6 turn",
      chart: "1:6 4:7 1:6 1:7 4:7 4:7 1:6 6:7 2m7 5:7 1:6 5:7",
      keys: ["verse", "solo", "chorus"],
      bars: [12, 12, 12],
      pocket: [-5, -4, -2, -3],
      forbidden: ["baritone_lead", "soft_backbeat", "straight_ride"]
    },
    rhythm_and_blues_original: {
      era: "atlantic_king_52",
      year: 1952,
      band: [85, 11900],
      limits: [95, 132],
      meter: "4/4",
      flavors: { gospel_club: [95, 118], guitar_sting: [104, 132] },
      parts: ["guitar sting and brass answer", "club pulse", "snare snap"],
      contour: "shout and guitar response",
      cadence: "IV iv, I7 IV #iv\xB07 I/V V7",
      chart: "1 1:7 4 #4dim 1/5 5:7 4 4m",
      keys: ["verse", "chorus", "verse", "chorus", "bridge", "chorus"],
      bars: [8, 4, 8, 4, 8, 4],
      pocket: [-2, 6, 3, 4],
      forbidden: ["train_beat", "boogie_octaves", "constant_horn_pad"]
    },
    doo_wop: {
      era: "doowop_hall_53",
      year: 1953,
      band: [55, 12900],
      limits: [62, 138],
      meter: "12/8",
      flavors: { ballad: [62, 82], bounce: [118, 138] },
      parts: ["legato scoop and close harmony", "featured bass", "feathered brushes"],
      contour: "singing arch and held notes",
      cadence: "I vi IV V7 or I vi ii V7",
      chart: "1 6m 4 5:7 1 6m 2m7 5:7",
      keys: ["verse", "bridge", "outro"],
      bars: [8, 8, 4],
      pocket: [28, 0, 0, 10],
      forbidden: ["unfiltered_choir", "oohs_in_bridge", "tenor_outside_bridge", "boogie_octaves"]
    }
  };
  function launchProfile(id, base, bpm, part, voices3) {
    const r = roots[id];
    const progression = chartFor({ tokens: r.chart.split(" ") }, 0).chords;
    const transitions = progression.map((_, i, a) => a.map((__, j) => Number(j === (i + 1) % a.length)));
    const energy2 = { verse: 0.8, chorus: 0.96, solo: 1, bridge: 0.84, outro: 0.77 };
    const [min, max] = r.limits, [highPassHz, lowPassHz] = r.band;
    const [lead, bass2, drums] = r.parts;
    const timingMs = Object.fromEntries(["lead", "comp", "bass", "drums"].map((k, i) => [k, r.pocket[i]]));
    return {
      instrumentation: voices3,
      groove: { ...base.groove, meter: r.meter, bpm: { min, default: bpm, max }, timingMs, ghostDensity: 0, swing: part.swing },
      harmony: { ...base.harmony, progression, transitions, maxLeap: 12, contour: r.contour, cadence: r.cadence, voicing: part.rule },
      gestures: { ...base.gestures, lead, comp: part.rule, bass: bass2, drums, accentPattern: part.riff },
      arrangement: {
        form: r.keys,
        bars: r.bars,
        energy: r.keys.map((k) => energy2[k]),
        forbidden: r.forbidden,
        rare: [{ type: id === "doo_wop" ? "bass_walkdown" : "stop_time", probability: 0.15 }]
      },
      dsp: { ...base.dsp, era: r.era, room: r.era, amp: "auto", surface: false, highPassHz, lowPassHz, bus: "mono" }
    };
  }
  function launchSettings(id, seed, tempo, options) {
    const r = roots[id];
    const pick = (lane) => draw(id, seed ?? 0, lane);
    const choices = Object.keys(r.flavors);
    const forced = options.flavor;
    if (forced != null && forced !== "auto" && !choices.includes(forced)) throw new RangeError("Unknown " + id + " flavor");
    let { bpm, tempoBand } = tempo;
    let flavor;
    if (choices.includes(forced)) {
      flavor = forced;
      if (tempo.tempoFeel !== "manual") {
        const [lo, hi] = r.flavors[flavor];
        if (bpm < lo || bpm > hi) {
          bpm = lo + Math.floor(pick("variant tempo") * (hi - lo + 1));
          tempoBand = id === "doo_wop" ? bpm < 100 ? "slow" : bpm < 128 ? "mid" : "fast" : bpm <= r.limits[0] + 12 ? "slow" : "mid";
        }
      }
    } else {
      const eligible = choices.filter((k) => bpm >= r.flavors[k][0] && bpm <= r.flavors[k][1]);
      flavor = eligible[Math.floor(pick("variant") * eligible.length)] ?? (id === "doo_wop" ? bpm < 100 ? "ballad" : "bounce" : "south_side");
    }
    const automatic = ["west_side", "gospel_club", "ballad"].includes(flavor) || flavor === "south_side" && bpm < 92 ? "12/8" : "4/4";
    const meter = options.meter ?? automatic;
    const beatUnit = ["6/8", "12/8"].includes(meter) ? 3 : 2;
    const extra = {};
    if (id === "chicago_blues" || id === "rhythm_and_blues_original") extra.capture = options.capture ?? "us";
    if (id === "doo_wop") {
      const chosen = options.topVoice;
      const color2 = pick("top");
      extra.topVoice = !chosen || chosen === "auto" ? color2 < 0.42 ? "clarinet" : color2 < 0.78 ? "clean" : "jazz" : chosen;
      if (!["clean", "clarinet", "jazz"].includes(extra.topVoice)) throw new RangeError("Unsupported doo-wop top voice");
    }
    if (flavor === "west_side" && (!options.mode || options.mode === "auto")) extra.mode = "aeolian";
    return { flavor, beatUnit, meter, bpm, tempoBand, ...extra };
  }

  // src/genres/meter.js
  var pulses2 = {
    "2/4": { beats: [0, 2], kicks: [0], snare: [2] },
    "3/4": { beats: [0, 2, 4], kicks: [0], snare: [2, 4] },
    "6/8": { beats: [0, 3], kicks: [0], snare: [3] },
    "5/4": { beats: [0, 2, 4, 6, 8], kicks: [0, 4, 6], snare: [2, 8] },
    "7/8": { beats: [0, 2, 4], kicks: [0, 4], snare: [2, 6] },
    "12/8": { beats: [0, 3, 6, 9], kicks: [0, 6], snare: [3, 9] }
  };
  var meters = Object.freeze(["4/4", ...Object.keys(pulses2)]);
  function compGrid(pattern, meter, rule, width) {
    const pulse = pulses2[meter];
    if (!pulse) return [...pattern].map((c) => parseInt(c, 16) * width / 16);
    if (["roll", "scratch", "chug"].includes(rule))
      return Array.from({ length: width * (rule === "chug" ? 2 : 1) }, (_, i) => i / (rule === "chug" ? 2 : 1));
    if (["chop", "stab"].includes(rule)) return pulse.beats.map((t) => t + 1);
    return pulse.beats;
  }
  function playMeter(sec, meter, grid, energy2, name) {
    const pulse = pulses2[meter];
    if (!pulse) return false;
    const [, , hats, , notes, color2, roll, gain] = grid, w = sec.eighthsPerBar;
    const drums = [], bass2 = [], power = gain * (0.7 + 0.36 * energy2);
    for (let bar = 0; bar < sec.bars; bar++) {
      const start = w * bar, chord2 = sec.chords[bar];
      const hit2 = (t, type, v) => drums.push({ step8: start + t, type, velocity: power * v });
      const thin = sec.texture === "breakdown" && !bar;
      for (const t of pulse.kicks) if (!thin || !t) hit2(t, "kick", t ? 0.335 : 0.398);
      for (const t of pulse.snare) hit2(t, ["clap", "rim"].includes(color2) ? color2 : "snare", 0.344);
      const fill = !thin && roll && (bar % 4 === 3 || bar === sec.bars - 1);
      if (!thin) {
        const cymbal = color2 === "ride" ? "ride" : "hihat_closed";
        for (let t = 0; t < w - (fill ? 1 : 0); t += hats.length <= 4 ? 2 : 1)
          hit2(t, cymbal, pulse.beats.includes(t) ? 0.249 : 0.162);
        if (fill) for (let i = 0, n = +roll[1]; i < n; i++) hit2(w - 1 + i / n, cymbal, 0.242 - i * 0.02);
      }
      const root = 29 + ((chord2[0] - 29) % 12 + 12) % 12;
      const line = thin ? [0] : notes.length <= 2 ? pulse.kicks : pulse.beats;
      for (const [j, t] of line.entries()) {
        const letter = notes[j % notes.length], glide = letter === "s" || name === "sliding" && j > 0;
        const offset = letter === "F" ? 7 : /[sO]/.test(letter) ? 12 : letter === "3" ? ((chord2[1] ?? root + 3) - root + 60) % 12 : 0;
        bass2.push({
          step8: start + t,
          duration8: ((line[j + 1] ?? w) - t) * 0.84,
          midi: root + offset,
          velocity: j ? 0.28 : 0.345,
          prevMidi: bass2.at(-1)?.midi ?? root,
          legato: glide
        });
      }
    }
    sec.drumEvents = drums.sort((a, b) => a.step8 - b.step8);
    sec.bassEvents = bass2;
    return true;
  }

  // src/genres/archetypes/parts.json
  var parts_default = {
    punk: { grid: "ram", rule: "power", riff: "02468ace", gate: 0.64 },
    punk_rock_u_s_original: { lead: "clean", grid: "bowery", rule: "power", riff: "024689ce", comp: "crunch", gate: 0.86 },
    folk_punk: { grid: "train", rule: "strum", comp: "string", bass: "upright_acoustic_bass", lead: "banjo", mode: "mixolydian", riff: "02468ace" },
    cowpunk: { grid: "country", comp: "twelve", rule: "strum" },
    ska_punk_u_s_third_wave: { grid: "skank", rule: "skank", lead: "brass", comp: "clean", bass: "finger_electric_bass", mode: "mixolydian", riff: "26ae" },
    skacore: { grid: "skank", rule: "skank", lead: "sax", comp: "crunch", riff: "26ae" },
    anarcho_punk_u_s_scene: { grid: "ram", rule: "power", riff: "02368ace", comp: "fuzz", gate: 0.53 },
    street_punk_u_s_scene: { grid: "stomp", rule: "power", riff: "0248ac", gate: 0.92, mode: "mixolydian" },
    hardcore_punk: { grid: "ram", gate: 0.46, riff: "024678ace" },
    skate_punk: { grid: "ram", comp: "muted", mode: "ionian" },
    garage_rock: { comp: "clean", rule: "power", grid: "bowery", riff: "048c" },
    garage_punk_60s: { rule: "power", grid: "bowery", riff: "02468ace", gate: 0.69 },
    garage_rock_revival: { comp: "crunch", grid: "ram", rule: "dyad" },
    indie_rock_revival: { rule: "jangle", comp: "chorus", grid: "skip" },
    college_rock_u_s: { rule: "jangle", comp: "twelve", mode: "mixolydian" },
    folk_rock: { rule: "jangle", comp: "twelve", grid: "porch", mode: "mixolydian" },
    power_pop: { rule: "jangle", comp: "twelve", grid: "bowery" },
    power_pop_revival: { rule: "strum", comp: "crunch", grid: "pop" },
    grunge: { rule: "contrast", comp: "fuzz", grid: "lurch", mode: "aeolian" },
    post_grunge: { rule: "contrast", comp: "crunch", grid: "pop", mode: "aeolian" },
    alternative_rock_mainstream_u_s: { rule: "contrast", comp: "crunch", grid: "bowery" },
    psychedelic_rock: { rule: "swells", comp: "combo", mode: "dorian", riff: "069c" },
    paisley_underground: { rule: "jangle", comp: "twelve", mode: "mixolydian" },
    post_punk: { rule: "jangle", comp: "chorus", grid: "motor", bass: "finger_electric_bass" },
    noise_rock: { rule: "drone", comp: "fuzz", grid: "lurch" },
    industrial_rock_u_s: { grid: "motor", rule: "chug" },
    blues_rock_u_s_wave: { rule: "boogie", comp: "organ", grid: "second", mode: "blues_hex" },
    southern_rock: { rule: "strum", comp: "crunch", grid: "country", mode: "mixolydian" },
    latin_rock_u_s_fusion: { drumDb: 0, grid: "clave", rule: "montuno", comp: "piano", mode: "dorian", bass: "finger_electric_bass" },
    singer_songwriter_rock: { rule: "twoHands", grid: "porch", comp: "piano", lead: "piano" },
    singer_songwriter_folk: { rule: "fingerstyle", comp: "string", lead: "string" },
    norte_o_u_s_crossover: { rule: "polka", grid: "polka", comp: "string", drums: "country_train_kit", mode: "ionian", swing: 0.51 },
    tejano_tex_mex_pop: { rule: "tejano", grid: "tex", comp: "rhodes", drums: "studio_rock_kit", bass: "finger_electric_bass", mode: "mixolydian", swing: 0.5 },
    cajun_modern_revival: { grid: "country", comp: "string", rule: "strum" },
    other_notable_genres: { grid: "second", comp: "piano", rule: "triad" },
    latin_trap_u_s_crossover: { grid: "dembow", rule: "slice" },
    moombahton: { rule: "stab", grid: "dembow" },
    freestyle_latin_freestyle: { grid: "clave", rule: "montuno", comp: "fm" },
    afro_gospel_u_s_scene: { grid: "interlock", comp: "clean", rule: "scratch" },
    acid_rock: { mode: "phrygian", rule: "drone" },
    deathcore: { rule: "breakdown", grid: "blast", mode: "phrygian" },
    symphonic_deathcore_u_s_wave: { rule: "breakdown", grid: "blast" },
    grindcore_u_s_scene: { grid: "blast", gate: 0.38 },
    deathgrind_u_s_scene: { grid: "blast", rule: "pedal" },
    death_metal_revival_u_s: { grid: "blast", mode: "phrygian" },
    metalcore: { rule: "breakdown", grid: "gallop" },
    melodic_metalcore: { rule: "breakdown", grid: "gallop", mode: "harmonic_minor" },
    speed_metal_u_s_wave: { grid: "gallop", riff: "0234678abcef" },
    thrash_metal: { rule: "chug", riff: "0234678abcef" },
    groove_metal: { grid: "lurch", rule: "chug", mode: "phrygian" },
    blackgaze_u_s_scene: { grid: "blast", rule: "tremolo", riff: "02468ace" },
    doom_metal_u_s_scene: { rule: "drone", grid: "doom", riff: "08", gate: 0.97 },
    drone_metal: { drumDb: -10, rule: "drone", grid: "doom", riff: "0", gate: 1 },
    stoner_metal: { grid: "lurch", rule: "drone", riff: "068b" },
    hair_metal: { grid: "bowery", rule: "power" },
    early_u_s_heavy_metal: { grid: "bowery", rule: "power" },
    power_metal_u_s_style: { grid: "gallop", mode: "harmonic_minor" },
    bluegrass_country_crossover: { rule: "strum", comp: "string", riff: "0248ac", gate: 0.78 },
    new_acoustic_newgrass: { rule: "jangle", comp: "twelve", mode: "dorian", riff: "039b" },
    alt_folk_indie: { rule: "fingerstyle", comp: "nylon", mode: "aeolian" },
    indie_folk: { rule: "jangle", comp: "twelve", riff: "0246ace" },
    folk: { rule: "fingerstyle", comp: "string" },
    hootenanny_folk: { rule: "strum", comp: "banjo", riff: "246ace", gate: 0.57 },
    protest_folk: { rule: "fingerstyle", lead: "harp", comp: "string", mode: "mixolydian" },
    cowboy_songs_western_folk: { rule: "strum", comp: "string", riff: "048c", gate: 0.95 },
    alt_country_americana: { grid: "porch", comp: "string", rule: "fingerstyle", drumDb: -5 },
    progressive_country: { comp: "piano", grid: "country", rule: "strum", mode: "dorian" },
    urban_cowboy: { comp: "fm", grid: "pulse", rule: "stab", swing: 0.51 },
    pluggnb: { comp: "rhodes", rule: "extensions", riff: "039b", drumDb: -6 },
    blue_eyed_soul_2000s_revival: { comp: "muted", rule: "scratch", mode: "dorian" },
    countrypolitan: { rule: "twoHands", comp: "piano", grid: "porch" },
    nashville_sound_country_western: { rule: "swells", comp: "pad", grid: "slow", riff: "08" },
    bro_country: { grid: "pop", comp: "crunch", rule: "strum" },
    outlaw_country: { rule: "strum", comp: "string", grid: "train" },
    post_bop: { rule: "extensions", comp: "piano", riff: "0359be" },
    avant_garde_jazz: { comp: "piano", rule: "quartal", riff: "16b" },
    acid_jazz_u_s_revival: { grid: "go", rule: "scratch", comp: "muted", bass: "finger_electric_bass", drums: "funk_pocket_kit", swing: 0.55, riff: "26bde" },
    jazztronica_u_s_acts: { grid: "breaks", rule: "extensions", comp: "rhodes", drums: "hiphop_sp1200_kit", swing: 0.52, riff: "037ae" },
    jazz_fusion: { rule: "extensions", comp: "rhodes", mode: "dorian" },
    jazz_funk: { rule: "scratch", comp: "clav", grid: "go" },
    boogie_blues: { rule: "barrelhouse", comp: "tack" },
    chicago_blues: { comp: "clean", bass: "upright_acoustic_bass", drums: "country_train_kit", rule: "boogie", riff: "02468ace", swing: 0.645, mode: "blues_hex" },
    soul_blues: { rule: "swells", comp: "organ", riff: "048c", mode: "dorian" },
    soul_blues_2: { rule: "extensions", comp: "rhodes", grid: "drag" },
    deep_soul: { rule: "swells", comp: "organ", grid: "slow", swing: 0.61 },
    jump_blues: { rule: "barrelhouse", comp: "piano", bass: "upright_acoustic_bass", drums: "country_train_kit", riff: "46ce", swing: 0.655, mode: "mixolydian" },
    rhythm_and_blues_original: { rule: "gospel_sway", comp: "piano", bass: "upright_acoustic_bass", drums: "country_train_kit", riff: "2468ce", swing: 0.585, mode: "gospel_oct" },
    doo_wop: { rule: "triplets", comp: "piano", bass: "upright_acoustic_bass", drums: "jazz_ride_brush_kit", riff: "048c", swing: 0.5, mode: "ionian" },
    motown_sound: { grid: "motown", rule: "stab", comp: "piano" },
    northern_soul: { grid: "motor", rule: "stab", comp: "brass" },
    progressive_soul: { rule: "extensions", grid: "drag", comp: "rhodes" },
    psychedelic_soul: { rule: "swells", grid: "go", comp: "fuzz", mode: "dorian" },
    quiet_storm: { rule: "extensions", grid: "slow", comp: "rhodes" },
    new_jack_swing: { grid: "jack", rule: "stab", swing: 0.61, comp: "fm" },
    funk_revival_retro_soul: { grid: "second", comp: "muted", rule: "scratch" },
    funk_rock: { rule: "scratch", grid: "bowery", comp: "crunch" },
    go_go_funk: { grid: "go", comp: "clav", rule: "scratch" },
    drill_chicago: { grid: "street", rule: "stab", comp: "tack", mode: "aeolian", riff: "08", drumDb: 0 },
    melodic_drill_ny: { grid: "sing", rule: "roll", comp: "piano", mode: "aeolian", riff: "02469c" },
    blog_era_rap: { grid: "club", rule: "octave", comp: "saw" },
    conscious_rap: { grid: "rim", rule: "extensions", comp: "rhodes", riff: "39b" },
    backpack_rap: { rule: "slice", comp: "jazz", riff: "03a" },
    alternative_hip_hop: { rule: "scratch", riff: "0269de" },
    gangsta_rap: { grid: "street", comp: "brass", rule: "stab" },
    hyphy_bay_area: { grid: "jersey", comp: "clav", rule: "octave" },
    chopped_and_screwed: { grid: "slow", comp: "pad", rule: "swells", riff: "08" },
    west_coast_hip_hop: { grid: "chop", comp: "rhodes", rule: "extensions" },
    old_school_hip_hop: { grid: "breaks", comp: "muted", rule: "scratch" },
    lo_fi_hip_hop: { rule: "extensions", riff: "039c" },
    detroit_techno: { grid: "motor", rule: "pedal", comp: "saw" },
    trance_u_s_club_wave: { grid: "pulse", rule: "roll", comp: "pad" },
    future_bass_u_s_acts: { grid: "half", rule: "swells", comp: "saw" },
    dubstep_u_s_brostep: { grid: "half", rule: "stab", comp: "reese" },
    hip_house_chicago: { grid: "jack", comp: "brass", rule: "stab" },
    ghetto_house: { grid: "jersey", comp: "sq", rule: "slice" },
    gospel_house_u_s: { rule: "swells" },
    chiptune_u_s_scene: { rule: "roll", comp: "sq", grid: "motor", riff: "0123456789abcdef" },
    yacht_rock: { rule: "extensions", comp: "rhodes", grid: "second" },
    psychedelic_pop_u_s: { rule: "swells", grid: "pop", comp: "combo", mode: "mixolydian" },
    sunshine_pop: { rule: "jangle", grid: "country", comp: "twelve" }
  };

  // src/genres/archetypes/sections.js
  var sections = {
    jump_blues: {},
    early_rnb_club: { cab: "us" },
    paleo_doowop: {},
    piano_rag: {},
    jazz_combo: { straightBass: true },
    jazz_modal: { straightBass: true },
    blues_acoustic: {},
    blues_electric: { snare: 6, cab: "us", spring: 0.12 },
    bluegrass: {},
    folk: {},
    country: { cab: "us", spring: 0.08 },
    twang: { cab: "us", spring: 0.15 },
    rockabilly: { cab: "us", spring: 0.19, snare: -3 },
    gospel: {},
    gospel_modern: { grid: "church" },
    garage: { cab: "us", snare: -4 },
    surf: { snare: -5 },
    rock: { cab: "us", grid: "bowery" },
    psych: { cab: "uk", grid: "porch" },
    punk: { cab: "uk", snare: -5, grid: "ram" },
    post_punk: { cab: "uk", grid: "motor", rule: "jangle" },
    indie: { cab: "us", grid: "pop", rule: "jangle" },
    metal: { cab: "uk", grid: "iron", snare: -2 },
    soul: { grid: "second" },
    rnb: { grid: "drag", rule: "extensions", snare: 4 },
    funk: { grid: "go", rule: "scratch" },
    disco: { grid: "pulse", rule: "scratch" },
    boom_bap: { grid: "crate", snare: 6 },
    g_funk: { grid: "chop", snare: 4 },
    trap: { grid: "southern" },
    drill: { grid: "sliding" },
    electro: { grid: "club" },
    breaks: { grid: "breaks" },
    house: { grid: "pulse" },
    techno: { grid: "motor" },
    synth_pop: { grid: "club" },
    pop: { grid: "pop" },
    world: {}
  };

  // src/genres/grooves.js
  var grids2 = {
    bowery: ["08a", "4c", "02468ace", "02468ace", "RRRFRRRF", "snare", "", 1.02],
    ram: ["0268a", "4c", "02468ace", "02468ace", "RRRRRRRF", "crash", "", 1.13],
    motor: ["048c", "4c", "26ae", "02468ace", "RROFRROF", "snare", "", 1.04],
    skank: ["08", "4c", "26ae", "048c", "R3FS", "snare", "", 1],
    polka: ["08", "4c", "48c", "08", "RF", "rim", "", 0.88],
    tex: ["06a", "4c", "26ae", "068d", "RFRO", "rim", "", 0.96],
    clave: ["06b", "4c", "02468ace", "36b", "FRF", "rim", "", 0.97],
    interlock: ["078b", "4c", "02568ade", "078b", "R3FO", "rim", "", 0.91],
    dembow: ["08", "6c", "02468ace", "068c", "RFRF", "rim", "", 1.11],
    motown: ["068b", "4c", "02468ace", "0368ace", "R3FFOSR", "tambourine", "", 1.01],
    iron: ["0278a", "4c", "02468ace", "0278a", "RRFRR", "crash", "", 1.11],
    doom: ["0a", "8", "048c", "08", "RF", "crash", "", 1.01],
    southern: ["06b", "8", "02468ace", "06be", "RROs", "clap", "e3", 1.07],
    mist: ["0b", "8", "26ae", "0b", "RF", "rim", "", 0.74],
    crooked: ["037d", "8", "0257ad", "037", "ROS", "snare", "73", 0.89],
    plugg: ["05ae", "8", "02469bce", "05ae", "R3FO", "clap", "c4", 0.83],
    phonk: ["038b", "4c", "02468ace", "038b", "RFFO", "ride_bell", "", 1.11],
    crunk: ["046ac", "8", "048c", "048c", "RROR", "clap", "", 1.22],
    tresillo: ["0368b", "38b", "02468ace", "0368b", "RFFRO", "rim", "", 0.97],
    street: ["057ae", "8", "02468ace", "057ae", "RRsRO", "snare", "64", 1.14],
    half: ["06", "8", "048c", "06c", "R3F", "rim", "", 0.84],
    highway: ["038a", "4c", "02468ace", "048c", "RFRF", "clap", "e3", 0.96],
    sing: ["0ad", "8", "02468ace", "0ad", "RFO", "clap", "e4", 0.9],
    sliding: ["059e", "8", "02468ace", "059de", "ROsFS", "snare", "a3", 1.18],
    chop: ["037a", "4c", "0268ad", "037a", "R3FO", "snare", "", 0.89],
    crate: ["06a", "4c", "02468ace", "06ab", "RFF3", "snare", "", 1.12],
    rim: ["09", "4c", "26ae", "049c", "R3FS", "rim", "", 0.78],
    brush: ["03a", "4c", "0468ce", "048c", "R3FS", "ride", "", 0.82],
    verse: ["029b", "4c", "02468ace", "029", "RRF", "snare", "", 0.97],
    breaks: ["0379e", "4c", "023568acef", "039e", "ROFR", "snare", "", 1.05],
    club: ["048be", "4c", "26ae", "08b", "RRF", "clap", "", 1.13],
    jersey: ["048ad", "4c", "26ade", "08ad", "RROS", "clap", "", 1.04],
    skip: ["048ad", "4c", "26a", "04ad", "R3OF", "rim", "d3", 0.85],
    stutter: ["0368bde", "4c", "0369ce", "0368bd", "RRFOFR", "clap", "93", 1.04],
    flight: ["038b", "8", "0269ce", "038", "RFO", "clap", "64", 0.85],
    pulse: ["048c", "4c", "26ae", "26ae", "RORO", "clap", "", 1.05],
    jack: ["048c", "4c", "02468ace", "0369be", "R3ROFO", "clap", "", 0.9],
    gospel: ["048c", "4c", "26ae", "04689c", "R3FROS", "tambourine", "", 0.96],
    stomp: ["048c", "4c", "48c", "08", "RR", "clap", "", 1.18],
    go: ["0378ac", "4c", "02468ace", "0378ac", "R3ORFS", "lowtom", "", 0.98],
    pop: ["068", "4c", "02468ace", "068b", "RFRO", "clap", "", 0.93],
    drag: ["07a", "4c", "02689e", "036a", "R3FS", "rim", "", 0.83],
    church: ["08", "4c", "048c", "048c", "R3FS", "tambourine", "", 0.82],
    pew: ["0", "4c", "4c", "08", "RF", "clap", "", 0.74],
    revival: ["068a", "4c", "02468ace", "0468ace", "R3FRFOS", "tambourine", "", 1.09],
    slow: ["08", "c", "26ae", "08c", "R3F", "rim", "", 0.71],
    gallop: ["0234678abcef", "4c", "02468ace", "0234678abcef", "RRRFRRROFRRR", "crash", "", 1.08],
    blast: ["0123456789abcdef", "13579bdf", "02468ace", "02468ace", "RRRFRRRO", "ride", "", 0.92],
    lurch: ["039b", "8", "048c", "039b", "RRFR", "crash", "", 1.01],
    train: ["08", "4c", "02468ace", "08", "RF", "snare", "", 0.88],
    porch: ["08", "4c", "48c", "08", "RF", "rim", "", 0.73],
    country: ["08a", "4c", "0468ce", "048ce", "RFFOS", "ride", "", 0.9],
    second: ["036a", "4c", "26ae", "036a", "RFO3", "tambourine", "", 1.12]
  };
  var hasGrid = (key) => Object.hasOwn(grids2, key);
  var slots2 = (s) => [...s].map((c) => parseInt(c, 16));
  function playPocket(sec, name, energy2, meter) {
    if (!Object.hasOwn(grids2, name)) throw Error("Unknown rhythm section " + name);
    if (playMeter(sec, meter, grids2[name], energy2, name)) return;
    const [kick, snare, hats, bass2, notes, color2, roll, gain] = grids2[name];
    const step = sec.eighthsPerBar / 16;
    const drums = [], line = [];
    const dynamic = gain * (0.7 + 0.36 * energy2);
    for (let bar = 0; bar < sec.bars; bar++) {
      const start = bar * sec.eighthsPerBar;
      const at3 = (i) => start + i * step;
      const last = bar === sec.bars - 1, fill = bar % 4 === 3 || last;
      const thin = sec.texture === "breakdown" && !bar;
      const hit2 = (i, type, v, ghost = false) => drums.push({ step8: at3(i), type, velocity: v * dynamic, ghost });
      for (const i of slots2(kick)) if (!thin || !i) hit2(i, "kick", i % 4 ? 0.315 : 0.406);
      for (const i of slots2(snare)) {
        hit2(i, ["rim", "clap"].includes(color2) ? color2 : "snare", name === "blast" ? 0.29 : 0.365);
        if (color2 === "tambourine") hit2(i, "tambourine", 0.25);
      }
      if (!thin) {
        for (const i of slots2(hats)) {
          if (roll && fill && i >= parseInt(roll[0], 16) && i < parseInt(roll[0], 16) + 2) continue;
          hit2(i, color2 === "ride" ? "ride" : "hihat_closed", i % 4 ? 0.177 : 0.264);
        }
        if (roll && fill) {
          const pos = parseInt(roll[0], 16), count = Number(roll[1]);
          for (let n = 0; n < count; n++) hit2(pos + n * 2 / count, "hihat_closed", 0.26 - 0.11 * n / count);
        }
        if (color2 === "lowtom" || color2 === "ride_bell") for (const i of [3, 6, 10, 13]) hit2(i, color2, 0.282);
        if (color2 === "crash" && !bar) hit2(0, color2, 0.31);
        if (name === "train") for (const i of [0, 2, 6, 8, 10, 14]) hit2(i, "snare", i % 4 ? 0.17 : 0.21, true);
        if (fill && !roll && name !== "blast" && name !== "train" && !snare.includes("f")) hit2(15, "snare", 0.18, true);
      }
      const chord2 = sec.chords[bar], next = sec.chords[(bar + 1) % sec.bars][0];
      const root = 29 + ((chord2[0] - 29) % 12 + 12) % 12;
      const positions = slots2(bass2);
      for (const [j, i] of positions.entries()) {
        if (thin && j) continue;
        const degree = notes[j];
        const pitch = {
          R: root,
          F: root + 7,
          O: root + 12,
          "3": root + ((chord2[1] ?? root + 3) - root + 48) % 12,
          S: 29 + (next - 29 + 36) % 12 - 1,
          s: root + 12
        }[degree];
        if (!Number.isInteger(pitch)) throw Error("Unvoiced bass pulse: " + name);
        const glide = degree === "s" || name === "sliding" && j > 0;
        line.push({
          step8: at3(i),
          duration8: ((positions[j + 1] ?? 16) - i) * step * (glide ? 0.98 : name === "jack" ? 0.54 : 0.85),
          velocity: !j ? 0.345 : degree === "O" ? 0.243 : 0.29,
          midi: pitch,
          legato: glide,
          prevMidi: line.at(-1)?.midi ?? pitch
        });
      }
    }
    sec.drumEvents = drums.sort((a, b) => a.step8 - b.step8);
    sec.bassEvents = line;
  }
  function listenToBand(sec, profile, chemistry) {
    if (!Number.isFinite(chemistry) || !sec.drumEvents.length) return;
    const mix = Math.max(0, Math.min(1, chemistry / 100));
    const pocket2 = profile.groove.timingMs;
    const drums = /* @__PURE__ */ new Map(), lead = /* @__PURE__ */ new Set();
    for (const e of sec.drumEvents) if (!e.ghost && ["kick", "snare", "clap", "rim"].includes(e.type)) {
      const key = Math.round(e.step8 * 96);
      if (e.type === "kick" || !drums.has(key)) drums.set(key, e);
    }
    for (const e of sec.leadEvents) lead.add(Math.round(e.step8 * 96));
    for (const [role, events, scale] of [["bass", sec.bassEvents, 290], ["comp", sec.compEvents, 460]]) {
      const [lo, hi] = profile.instrumentation[role].velocity;
      for (const note2 of events) {
        if (note2.responseVoice === "oohsPad" || note2.targetVelocity != null) continue;
        const key = Math.round(note2.step8 * 96), hit2 = drums.get(key);
        const partnered = hit2 && role === "bass" === (hit2.type === "kick");
        let accent = 1;
        if (partnered) {
          const target = pocket2[role] + hit2.offsetMs - pocket2.drums;
          note2.offsetMs = +(note2.offsetMs + (target - note2.offsetMs) * mix * (role === "bass" ? 0.88 : 0.55)).toFixed(2);
          accent += mix * (hit2.velocity - 0.23) * 0.5;
        }
        if (role === "comp" && lead.has(key)) accent -= mix * 0.14;
        note2.velocity = Math.max(lo, Math.min(hi, note2.velocity * scale * accent)) / scale;
      }
    }
  }

  // src/genres/schema.js
  var number = (minimum, maximum) => ({ type: "number", minimum, maximum });
  var integer = (minimum, maximum) => ({ ...number(minimum, maximum), type: "integer" });
  var string = { type: "string", minLength: 1 };
  var enumeration = (...values) => ({ enum: values });
  var array = (items, minItems = 1, maxItems = 256) => ({ type: "array", items, minItems, maxItems });
  var object = (properties, required = Object.keys(properties)) => ({
    type: "object",
    properties,
    required,
    additionalProperties: false
  });
  var roles = ["lead", "comp", "bass", "drums"];
  var eachRole = (field) => Object.fromEntries(roles.map((role) => [role, field]));
  var patch = object({
    bank: string,
    msb: integer(0, 128),
    lsb: integer(0, 127),
    program: integer(0, 127)
  });
  var voice2 = object({
    instrument: string,
    patch,
    gainDb: number(-96, 0),
    pan: number(-100, 100),
    velocity: array(integer(1, 127), 2, 2)
  });
  var silent = object({ instrument: string, silent: { const: true } });
  var GENRE_SCHEMA = {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    ...object({
      instrumentation: object({
        lead: voice2,
        comp: voice2,
        bass: voice2,
        drums: { oneOf: [silent, voice2] },
        accent: voice2
      }, roles),
      groove: object({
        meter: enumeration(...meters),
        bpm: object({ min: integer(30, 320), default: integer(30, 320), max: integer(30, 320) }),
        subdivision: enumeration("straight_8th", "swung_8th", "straight_16th", "swung_16th", "shuffle", "half_time", "double_time"),
        swing: number(0.5, 0.75),
        timingMs: object(eachRole(number(-50, 50))),
        ghostDensity: number(0, 1),
        velocityJitter: number(0, 32)
      }),
      harmony: object({
        scale: string,
        pitchClasses: array(integer(0, 11), 2, 12),
        voicing: string,
        progression: array(array(integer(0, 11), 1, 8)),
        transitions: array(array(number(0, 1))),
        cadence: string,
        maxLeap: integer(1, 24),
        contour: string
      }),
      gestures: object({ lead: string, comp: string, bass: string, drums: string, accentPattern: string, gate: number(0.05, 1) }),
      arrangement: object({
        form: array(string),
        bars: array(integer(1, 128)),
        energy: array(number(0, 1)),
        rare: array(object({ type: enumeration("stop_time", "drum_pickup", "bass_walkdown"), probability: number(0.1, 0.2) })),
        forbidden: array(string)
      }),
      dsp: object({
        era: enumeration("horn", "disc", "mono", "basement", "early", "tape", "glass", "war", "modern", "chess_mono_54", "jump_club_52", "atlantic_king_52", "doowop_hall_53"),
        highPassHz: number(0, 1e3),
        lowPassHz: number(1e3, 24e3),
        bus: enumeration("mono", "stereo"),
        surface: { type: "boolean" },
        targetLufs: { const: -14 },
        room: string,
        amp: string
      })
    })
  };
  function check(value, schema, path) {
    const fail = (reason) => {
      throw new TypeError(path + ": " + reason);
    };
    if (schema.oneOf) {
      const matches = schema.oneOf.filter((branch) => {
        try {
          check(value, branch, path);
          return true;
        } catch {
          return false;
        }
      });
      if (matches.length !== 1) fail("requires a silent role or a complete patch and mix");
      return;
    }
    if ("const" in schema && value !== schema.const) fail("must equal " + schema.const);
    if (schema.enum && !schema.enum.includes(value)) fail("expected one of " + schema.enum.join(", "));
    if (schema.type === "object") {
      if (!value || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) fail("expected object");
      for (const key of schema.required) if (!Object.hasOwn(value, key)) fail("missing " + key);
      for (const [key, child] of Object.entries(value)) {
        if (!Object.hasOwn(schema.properties, key)) fail("unknown property " + key);
        check(child, schema.properties[key], path + "." + key);
      }
    } else if (schema.type === "array") {
      if (!Array.isArray(value) || value.length < schema.minItems || value.length > schema.maxItems) fail("invalid array length");
      value.forEach((item, i) => check(item, schema.items, path + "[" + i + "]"));
    } else if (schema.type === "number" || schema.type === "integer") {
      if (!Number.isFinite(value) || value < schema.minimum || value > schema.maximum || schema.type === "integer" && !Number.isInteger(value)) fail("number out of range");
    } else if (schema.type && (typeof value !== schema.type || schema.minLength && !value.trim())) {
      fail("expected nonempty " + schema.type);
    }
  }
  function patchKey({ bank: bank2, msb, lsb, program }) {
    return [bank2, msb, lsb, program].join(":");
  }
  function validateGenre(profile, presets, id = "genre") {
    check(profile, GENRE_SCHEMA, id);
    const { bpm } = profile.groove;
    if (bpm.min > bpm.default || bpm.default > bpm.max) throw new RangeError(id + ": unordered BPM range");
    const { pitchClasses, progression, transitions } = profile.harmony;
    if (new Set(pitchClasses).size !== pitchClasses.length) throw new Error(id + ": duplicate pitch class");
    if (transitions.length !== progression.length || transitions.some((row) => row.length !== progression.length || Math.abs(row.reduce((a, b) => a + b, 0) - 1) > 1e-8)) {
      throw new Error(id + ": invalid harmonic transition matrix");
    }
    if (!/^(?:[0-9a-f]){1,16}$/.test(profile.gestures.accentPattern) || [...profile.gestures.accentPattern].sort().join("") !== profile.gestures.accentPattern || new Set(profile.gestures.accentPattern).size !== profile.gestures.accentPattern.length) throw new Error(id + ": invalid sixteenth-note accent pattern");
    const { form, bars, energy: energy2 } = profile.arrangement;
    if (form.length !== bars.length || bars.length !== energy2.length) throw new Error(id + ": unmatched form, bars and energy");
    for (const [role, voice3] of Object.entries(profile.instrumentation)) {
      if (voice3.silent) continue;
      if (voice3.velocity[0] > voice3.velocity[1]) throw new Error(id + ": unordered velocity range for " + role);
      if (role === "drums" !== (voice3.patch.msb === 128)) throw new Error(id + ": incorrect percussion bank for " + role);
      if (presets && !presets.has(patchKey(voice3.patch))) throw new Error(id + ": missing SoundFont preset " + patchKey(voice3.patch));
    }
    return profile;
  }

  // src/instrument_map.js
  var MAPPING_VERSION = "0.19.0-gm-gs";
  var MELODIC_INSTRUMENT_MAP = Object.freeze({
    twelve_guitar: { bankMSB: 8, bankLSB: 0, program: 25, cc7: 100, expectedName: "12-String Guitar", approximationNote: "GeneralUser GS 12-String Guitar" },
    clean2_guitar: { bankMSB: 12, bankLSB: 0, program: 27, cc7: 103, expectedName: "Clean Guitar 2", approximationNote: "GeneralUser GS Clean Guitar 2" },
    chorus_guitar: { bankMSB: 8, bankLSB: 0, program: 27, cc7: 101, expectedName: "Chorused Clean Gt.", approximationNote: "GeneralUser GS Chorused Clean Gt." },
    funk_guitar: { bankMSB: 8, bankLSB: 0, program: 28, cc7: 104, expectedName: "Funk Guitar", approximationNote: "GeneralUser GS Funk Guitar" },
    trumpet: { bankMSB: 0, bankLSB: 0, program: 56, cc7: 102, expectedName: "Trumpet", approximationNote: "GeneralUser GS Trumpet" },
    trumpet2: { bankMSB: 1, bankLSB: 0, program: 56, cc7: 102, expectedName: "Trumpet 2", approximationNote: "GeneralUser GS Trumpet 2" },
    trombone: { bankMSB: 0, bankLSB: 0, program: 57, cc7: 102, expectedName: "Trombone", approximationNote: "GeneralUser GS Trombone" },
    solo_horn: { bankMSB: 1, bankLSB: 0, program: 60, cc7: 105, expectedName: "Solo French Horn", approximationNote: "GeneralUser GS Solo French Horn" },
    brass_section: { bankMSB: 0, bankLSB: 0, program: 61, cc7: 98, expectedName: "Brass Section", approximationNote: "GeneralUser GS Brass Section" },
    soprano_sax: { bankMSB: 0, bankLSB: 0, program: 64, cc7: 106, expectedName: "Soprano Sax", approximationNote: "GeneralUser GS Soprano Sax" },
    alto_sax: { bankMSB: 0, bankLSB: 0, program: 65, cc7: 104, expectedName: "Alto Sax", approximationNote: "GeneralUser GS Alto Sax" },
    bari_sax: { bankMSB: 0, bankLSB: 0, program: 67, cc7: 103, expectedName: "Baritone Sax", approximationNote: "GeneralUser GS Baritone Sax" },
    clarinet: { bankMSB: 0, bankLSB: 0, program: 71, cc7: 108, expectedName: "Clarinet", approximationNote: "GeneralUser GS Clarinet" },
    flute: { bankMSB: 0, bankLSB: 0, program: 73, cc7: 109, expectedName: "Flute", approximationNote: "GeneralUser GS Flute" },
    oboe: { bankMSB: 0, bankLSB: 0, program: 68, cc7: 104, expectedName: "Oboe", approximationNote: "GeneralUser GS Oboe" },
    hollow_guitar: { bankMSB: 0, bankLSB: 0, program: 26, cc7: 102, expectedName: "Jazz guitar", approximationNote: "Hollow body" },
    nylon: { bankMSB: 0, bankLSB: 0, program: 24, cc7: 102, expectedName: "nylon", approximationNote: "Workshop instrument override" },
    muted: { bankMSB: 0, bankLSB: 0, program: 28, cc7: 102, expectedName: "muted", approximationNote: "Workshop instrument override" },
    grand: { bankMSB: 0, bankLSB: 0, program: 0, cc7: 102, expectedName: "grand", approximationNote: "Workshop instrument override" },
    fm: { bankMSB: 0, bankLSB: 0, program: 5, cc7: 102, expectedName: "fm", approximationNote: "Workshop instrument override" },
    pad: { bankMSB: 0, bankLSB: 0, program: 89, cc7: 102, expectedName: "pad", approximationNote: "Workshop instrument override" },
    accordion_reed_zydeco: { bankMSB: 0, bankLSB: 0, program: 21, cc7: 102, expectedName: "Accordion", approximationNote: "GM Accordion approximation for zydeco button accordion" },
    acoustic_plucked_string: { bankMSB: 0, bankLSB: 0, program: 25, cc7: 102, expectedName: "Steel Guitar", approximationNote: "GM Steel-String Acoustic Guitar" },
    banjo_5string_mylar: { bankMSB: 0, bankLSB: 0, program: 105, cc7: 104, expectedName: "Banjo", approximationNote: "GM Banjo with Scruggs roll articulation in shared timeline" },
    brass_sax_lead: { bankMSB: 0, bankLSB: 0, program: 66, cc7: 104, expectedName: "Tenor Sax", approximationNote: "GM Tenor Saxophone" },
    voice_oohs: { bankMSB: 0, bankLSB: 0, program: 53, cc7: 110, expectedName: "Voice Oohs", approximationNote: "Doo-wop backing trio through the ribbon filter" },
    choir_formant_pad: { bankMSB: 0, bankLSB: 0, program: 48, cc7: 88, expectedName: "Fast Strings", approximationNote: "Intentional strings substitution (GM 48) to avoid vocal patches for instrumental material" },
    clavinet_autowah: { bankMSB: 0, bankLSB: 0, program: 7, cc7: 102, expectedName: "Clavinet", approximationNote: "GM Clavinet approximation (without envelope auto-wah filter)" },
    clean_twang_guitar: { bankMSB: 0, bankLSB: 0, program: 27, cc7: 104, expectedName: "Clean Guitar", approximationNote: "GM Clean Electric Guitar" },
    drill_sliding_808: { bankMSB: 0, bankLSB: 0, program: 38, cc7: 108, expectedName: "Synth Bass 1", approximationNote: "GM Synth Bass 1 approximation for sliding 808 sub-bass (with bounded pitch-bend glides)" },
    electric_guitar_lead: { bankMSB: 0, bankLSB: 0, program: 29, cc7: 106, expectedName: "Overdrive Guitar", approximationNote: "GM Overdrive Guitar" },
    fender_jaguar_spring: { bankMSB: 0, bankLSB: 0, program: 27, cc7: 104, expectedName: "Clean Guitar", approximationNote: "GM Clean Guitar paired with surf_spring_tank room DSP and double-pick timeline" },
    finger_electric_bass: { bankMSB: 0, bankLSB: 0, program: 33, cc7: 106, expectedName: "Finger Bass", approximationNote: "GM Electric Bass (finger)" },
    fuzz_garage_bass: { bankMSB: 0, bankLSB: 0, program: 34, cc7: 106, expectedName: "Pick Bass", approximationNote: "GM Pick Bass approximation for fuzz garage bass" },
    germanium_fuzz_guitar: { bankMSB: 0, bankLSB: 0, program: 30, cc7: 104, expectedName: "Distortion Guitar", approximationNote: "GM Distortion Guitar approximation for vintage germanium fuzz" },
    gfunk_whistle_sine: { bankMSB: 0, bankLSB: 0, program: 80, cc7: 96, expectedName: "Square Lead", approximationNote: "GM Square Lead approximation for G-Funk high whistle synth" },
    hammond_b3_organ: { bankMSB: 0, bankLSB: 0, program: 16, cc7: 98, expectedName: "Tonewheel Organ", approximationNote: "GM Drawbar/Tonewheel Organ" },
    harmonica_chicago_amp: { bankMSB: 0, bankLSB: 0, program: 22, cc7: 102, expectedName: "Harmonica", approximationNote: "GM Harmonica approximation for amplified Chicago harp" },
    highgain_4x12_metal: { bankMSB: 0, bankLSB: 0, program: 30, cc7: 104, expectedName: "Distortion Guitar", approximationNote: "GM Distortion Guitar approximation for high-gain 4x12 stack" },
    muted_trumpet_cool: { bankMSB: 0, bankLSB: 0, program: 59, cc7: 102, expectedName: "Muted Trumpet", approximationNote: "GM Muted Trumpet" },
    pedal_steel_crying: { bankMSB: 0, bankLSB: 0, program: 26, cc7: 102, expectedName: "Jazz Guitar", approximationNote: "GM Jazz Guitar with bounded pitch-bend cry glides approximating pedal steel" },
    pick_rock_bass: { bankMSB: 0, bankLSB: 0, program: 34, cc7: 106, expectedName: "Pick Bass", approximationNote: "GM Electric Bass (pick)" },
    resonator_biscuit_slide: { bankMSB: 0, bankLSB: 0, program: 25, cc7: 104, expectedName: "Steel Guitar", approximationNote: "GM Steel Guitar with bounded pitch-bend slide glides approximating resonator" },
    rhodes_electric_piano: { bankMSB: 0, bankLSB: 0, program: 4, cc7: 98, expectedName: "Tine Electric Piano", approximationNote: "GM Electric Piano 1 (Rhodes)" },
    slap_funk_bass: { bankMSB: 0, bankLSB: 0, program: 36, cc7: 106, expectedName: "Slap Bass 1", approximationNote: "GM Slap Bass 1" },
    sp1200_12bit_hit: { bankMSB: 0, bankLSB: 0, program: 81, cc7: 96, expectedName: "Saw Lead", approximationNote: "GM Saw Lead paired with hiphop_12bit_vinyl room DSP for SP-1200 crunch approximation" },
    stride_left_hand: { bankMSB: 0, bankLSB: 0, program: 3, cc7: 94, expectedName: "Honky-Tonk Piano", approximationNote: "GM Honky-Tonk Piano for stride left-hand comping" },
    sub_808_booming: { bankMSB: 0, bankLSB: 0, program: 38, cc7: 108, expectedName: "Synth Bass 1", approximationNote: "GM Synth Bass 1 approximation for booming 808 sub-bass" },
    synth_arp_bass: { bankMSB: 0, bankLSB: 0, program: 39, cc7: 104, expectedName: "Synth Bass 2", approximationNote: "GM Synth Bass 2" },
    upright_acoustic_bass: { bankMSB: 0, bankLSB: 0, program: 32, cc7: 106, expectedName: "Acoustic Bass", approximationNote: "GM Acoustic Upright Bass" },
    upright_slap_bass: { bankMSB: 0, bankLSB: 0, program: 32, cc7: 106, expectedName: "Acoustic Bass", approximationNote: "GM Acoustic Bass approximation for rockabilly/country upright slap bass" },
    upright_tack_piano: { bankMSB: 0, bankLSB: 0, program: 3, cc7: 102, expectedName: "Honky-Tonk Piano", approximationNote: "GM Honky-Tonk Piano for parlor tack piano" },
    vox_combo_organ: { bankMSB: 0, bankLSB: 0, program: 18, cc7: 96, expectedName: "Rock Organ", approximationNote: "GM Rock Organ approximation for vintage Vox Continental combo organ" },
    warm_analog_lead: { bankMSB: 0, bankLSB: 0, program: 81, cc7: 98, expectedName: "Saw Lead", approximationNote: "GM Saw Lead approximation for warm analog synth lead" }
  });
  var DRUM_KIT_MAP = Object.freeze({
    // Silent solo kit
    zero_kit_solo: { silent: true, family: "Silent", bankMSB: 0, bankLSB: 0, program: null, cc7: 0, expectedName: null, approximationNote: "Solo instrumental kit \u2014 all-zero aligned drum stem with zero percussion events" },
    // Standard family -> GeneralUser GS Standard 1 (GM/GS drum program 0)
    surf_tom_ride: { silent: false, family: "Standard", bankMSB: 0, bankLSB: 0, program: 0, cc7: 102, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
    garage_tambourine: { silent: false, family: "Standard", bankMSB: 0, bankLSB: 0, program: 0, cc7: 102, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
    country_train_kit: { silent: false, family: "Standard", bankMSB: 0, bankLSB: 0, program: 0, cc7: 100, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
    funk_pocket_kit: { silent: false, family: "Standard", bankMSB: 0, bankLSB: 0, program: 0, cc7: 104, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
    gospel_clap_kit: { silent: false, family: "Standard", bankMSB: 0, bankLSB: 0, program: 0, cc7: 102, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
    motown_tamb_kit: { silent: false, family: "Standard", bankMSB: 0, bankLSB: 0, program: 0, cc7: 102, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
    washboard_roots_kit: { silent: false, family: "Standard", bankMSB: 0, bankLSB: 0, program: 0, cc7: 98, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
    bluegrass_mandolin_chop: { silent: false, family: "Standard", bankMSB: 0, bankLSB: 0, program: 0, cc7: 98, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit (percussive rhythm proxy)" },
    // Rock / Power family -> GeneralUser GS Power (GM/GS drum program 16)
    studio_rock_kit: { silent: false, family: "Rock/Power", bankMSB: 0, bankLSB: 0, program: 16, cc7: 104, expectedName: "Power", approximationNote: "Mapped to verified GeneralUser GS Power drum kit (prog 16)" },
    double_kick_kit: { silent: false, family: "Rock/Power", bankMSB: 0, bankLSB: 0, program: 16, cc7: 106, expectedName: "Power", approximationNote: "Mapped to verified GeneralUser GS Power drum kit (prog 16)" },
    // Jazz / Brush family -> GeneralUser GS Brush (GM/GS drum program 40)
    jazz_ride_brush_kit: { silent: false, family: "Jazz/Brush", bankMSB: 0, bankLSB: 0, program: 40, cc7: 98, expectedName: "Brush", approximationNote: "Mapped to verified GeneralUser GS Brush drum kit (prog 40)" },
    // Electronic family -> GeneralUser GS Electronic (24) & 808/909 (25)
    four_on_floor_kit: { silent: false, family: "Electronic", bankMSB: 0, bankLSB: 0, program: 24, cc7: 104, expectedName: "Electronic", approximationNote: "Mapped to verified GeneralUser GS Electronic drum kit (prog 24)" },
    hiphop_sp1200_kit: { silent: false, family: "Electronic", bankMSB: 0, bankLSB: 0, program: 25, cc7: 106, expectedName: "808/909", approximationNote: "Mapped to verified GeneralUser GS 808/909 drum kit (prog 25)" },
    trap_drill_ratchet_kit: { silent: false, family: "Electronic", bankMSB: 0, bankLSB: 0, program: 25, cc7: 106, expectedName: "808/909", approximationNote: "Mapped to verified GeneralUser GS 808/909 drum kit (prog 25)" }
  });
  var DRUM_HIT_MAP = Object.freeze({
    claves: 75,
    conga_high: 63,
    conga_low: 64,
    guiro_short: 73,
    guiro_long: 74,
    cabasa: 69,
    maracas: 70,
    clack: 76,
    brush_swish: 40,
    cowbell: 56,
    conga_mute: 62,
    hihat_open: 46,
    kick: 36,
    snare: 38,
    hihat_closed: 42,
    ride: 51,
    crash: 49,
    rim: 37,
    clap: 39,
    floortom: 41,
    lowtom: 45,
    midtom: 47,
    hightom: 50,
    tambourine: 54,
    ride_bell: 53,
    pedal_hat: 44
  });
  var STYLE_PROGRAM_OVERRIDES = Object.freeze({
    cool_jazz: { chords: { cc7: 75 } },
    soul_jazz: { chords: { cc7: 90 } },
    chicago_blues: { chords: { cc7: 94 } }
  });
  function findPresetInBank(presets, { bankMSB, bankLSB, program, isDrum }) {
    if (!Array.isArray(presets) || presets.length === 0) return null;
    if (isDrum) {
      return presets.find((p) => p.isGMGSDrum && p.program === program && p.bankMSB === bankMSB && p.bankLSB === bankLSB) || presets.find((p) => p.isGMGSDrum && p.program === program) || presets.find((p) => p.bankMSB === 120 && p.program === program) || null;
    }
    return presets.find((p) => !p.isGMGSDrum && p.bankMSB === bankMSB && p.bankLSB === bankLSB && p.program === program) || null;
  }
  function resolveMelodicInstrument(instId, role, availablePresets, styleId) {
    const diagnostics = [];
    const base = MELODIC_INSTRUMENT_MAP[instId];
    if (!base) {
      diagnostics.push({
        severity: "error",
        code: "UNKNOWN_MELODIC_ID",
        role,
        instrumentId: instId,
        message: `Unknown melodic instrument ID "${instId}" for ${role} track (no silent piano fallback).`
      });
      return {
        resolved: false,
        instrumentId: instId,
        role,
        bankMSB: null,
        bankLSB: null,
        program: null,
        cc7: 0,
        presetName: null,
        approximationNote: null,
        diagnostics
      };
    }
    let entry = { ...base };
    const override = styleId && STYLE_PROGRAM_OVERRIDES[styleId] && STYLE_PROGRAM_OVERRIDES[styleId][role];
    if (override) {
      entry = { ...entry, ...override };
    }
    let verifiedName = entry.expectedName;
    if (Array.isArray(availablePresets) && availablePresets.length > 0) {
      const match = findPresetInBank(availablePresets, {
        bankMSB: entry.bankMSB,
        bankLSB: entry.bankLSB,
        program: entry.program,
        isDrum: false
      });
      if (!match) {
        diagnostics.push({
          severity: "error",
          code: "MISSING_SF2_PRESET",
          role,
          instrumentId: instId,
          bankMSB: entry.bankMSB,
          bankLSB: entry.bankLSB,
          program: entry.program,
          message: `SF2 bank does not contain melodic preset bank ${entry.bankMSB}:${entry.bankLSB} program ${entry.program} for "${instId}".`
        });
        return {
          resolved: false,
          instrumentId: instId,
          role,
          bankMSB: entry.bankMSB,
          bankLSB: entry.bankLSB,
          program: entry.program,
          cc7: 0,
          presetName: null,
          approximationNote: entry.approximationNote,
          diagnostics
        };
      }
      verifiedName = match.name;
    }
    const cc7 = entry.cc7;
    return {
      resolved: true,
      instrumentId: instId,
      role,
      bankMSB: entry.bankMSB,
      bankLSB: entry.bankLSB,
      program: entry.program,
      cc7,
      presetName: verifiedName,
      approximationNote: entry.approximationNote,
      diagnostics
    };
  }
  function resolveDrumKit(kitId, availablePresets) {
    const diagnostics = [];
    const base = DRUM_KIT_MAP[kitId];
    if (!base) {
      diagnostics.push({
        severity: "error",
        code: "UNKNOWN_DRUM_KIT_ID",
        role: "drums",
        instrumentId: kitId,
        message: `Unknown drum kit ID "${kitId}" (no silent fallback).`
      });
      return {
        resolved: false,
        silent: true,
        instrumentId: kitId,
        role: "drums",
        family: "Unknown",
        bankMSB: null,
        bankLSB: null,
        program: null,
        cc7: 0,
        presetName: null,
        approximationNote: null,
        diagnostics
      };
    }
    if (base.silent) {
      return {
        resolved: true,
        silent: true,
        instrumentId: kitId,
        role: "drums",
        family: base.family,
        bankMSB: null,
        bankLSB: null,
        program: null,
        cc7: 0,
        presetName: "SILENT (zero_kit_solo)",
        approximationNote: base.approximationNote,
        diagnostics
      };
    }
    let verifiedName = base.expectedName;
    let actualProgram = base.program;
    let approximationNote = base.approximationNote;
    if (Array.isArray(availablePresets) && availablePresets.length > 0) {
      let match = findPresetInBank(availablePresets, {
        bankMSB: base.bankMSB,
        bankLSB: base.bankLSB,
        program: base.program,
        isDrum: true
      });
      if (!match && base.program !== 0) {
        const std = findPresetInBank(availablePresets, { bankMSB: 0, bankLSB: 0, program: 0, isDrum: true });
        if (std) {
          match = std;
          actualProgram = 0;
          approximationNote = `Specialty drum kit program ${base.program} absent in SF2; explicitly mapped to verified Standard kit (${std.name}).`;
          diagnostics.push({
            severity: "warning",
            code: "DRUM_KIT_STANDARD_APPROXIMATION",
            role: "drums",
            instrumentId: kitId,
            message: approximationNote
          });
        }
      }
      if (!match) {
        diagnostics.push({
          severity: "error",
          code: "MISSING_SF2_DRUM_PRESET",
          role: "drums",
          instrumentId: kitId,
          program: base.program,
          message: `SF2 bank does not contain drum kit program ${base.program} (nor Standard kit 0) for "${kitId}".`
        });
        return {
          resolved: false,
          silent: true,
          instrumentId: kitId,
          role: "drums",
          family: base.family,
          bankMSB: base.bankMSB,
          bankLSB: base.bankLSB,
          program: base.program,
          cc7: 0,
          presetName: null,
          approximationNote,
          diagnostics
        };
      }
      verifiedName = match.name;
    }
    return {
      resolved: true,
      silent: false,
      instrumentId: kitId,
      role: "drums",
      family: base.family,
      bankMSB: base.bankMSB,
      bankLSB: base.bankLSB,
      program: actualProgram,
      cc7: base.cc7,
      presetName: verifiedName,
      approximationNote,
      diagnostics
    };
  }
  function resolveSongInstruments(effDNA, availablePresets) {
    const styleId = effDNA?.primaryStyle?.id || null;
    const lead = resolveMelodicInstrument(effDNA.lead, "lead", availablePresets, styleId);
    const chords = resolveMelodicInstrument(effDNA.comp, "chords", availablePresets, styleId);
    const bass2 = resolveMelodicInstrument(effDNA.bass, "bass", availablePresets, styleId);
    const drums = resolveDrumKit(effDNA.drums, availablePresets);
    const diagnostics = [
      ...lead.diagnostics,
      ...chords.diagnostics,
      ...bass2.diagnostics,
      ...drums.diagnostics
    ];
    const allResolved = lead.resolved && chords.resolved && bass2.resolved && drums.resolved;
    return {
      mappingVersion: MAPPING_VERSION,
      allResolved,
      lead,
      chords,
      bass: bass2,
      drums,
      diagnostics
    };
  }

  // src/genres/resolver.js
  function freezeDeep(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.values(value).forEach(freezeDeep);
      Object.freeze(value);
    }
    return value;
  }
  function merge(parent, delta) {
    if (Array.isArray(delta)) return delta.map((item) => merge(void 0, item));
    if (delta === null || typeof delta !== "object") return delta;
    if (![null, Object.prototype].includes(Object.getPrototypeOf(delta))) throw new TypeError("Expected JSON object");
    const changesVoiceVariant = delta.silent === true || parent?.silent === true && "patch" in delta;
    const result = changesVoiceVariant ? {} : { ...parent };
    for (const [key, value] of Object.entries(delta)) {
      if (["constructor", "prototype", "__proto__"].includes(key)) throw new Error("Illegal genre key " + key);
      result[key] = merge(result[key], value);
    }
    return result;
  }
  function compileRegistry(records2, presets) {
    const byId = /* @__PURE__ */ new Map();
    const compiled = /* @__PURE__ */ Object.create(null);
    const visiting = /* @__PURE__ */ new Set();
    for (const entry of records2) {
      if (!/^[a-z0-9_]+$/.test(entry.id) || typeof entry.id !== "string" || byId.has(entry.id)) {
        throw new Error("Invalid or duplicate genre ID " + entry.id);
      }
      if (!entry.delta || typeof entry.delta !== "object" || Array.isArray(entry.delta)) {
        throw new TypeError(entry.id + ": expected profile delta");
      }
      byId.set(entry.id, entry);
    }
    function resolve(id) {
      if (Object.hasOwn(compiled, id)) return compiled[id];
      if (visiting.has(id)) throw new Error("Cyclic genre inheritance at " + id);
      const record = byId.get(id);
      if (!record) throw new Error("Unknown parent " + id);
      visiting.add(id);
      const parent = record.parent == null ? {} : resolve(record.parent);
      const result = merge(parent, record.delta);
      validateGenre(result, presets, id);
      visiting.delete(id);
      compiled[id] = freezeDeep(result);
      return compiled[id];
    }
    for (const id of byId.keys()) resolve(id);
    return Object.freeze(compiled);
  }

  // src/genres/archetypes/traditions.js
  var traditions = {
    surf_guitar: { source: "surf_rock", wave: 2, tempo: [132, 180], grid: "straight_8th", pocket: [-3, -1, 0, 0], ghost: 0.05, jitter: 6, maxLeap: 7, contour: "descending tremolo lines", voicing: "open fifths and top-string dyads", cadence: "dominant to tonic", comp: "damped offbeat rake", bass: "root-fifth eighths", drums: "rolling tom pickup", form: "riff", rare: "drum_pickup", forbidden: ["trap_hat_roll", "sweep_arpeggio"], era: "early", amp: "clean" },
    garage_rock: { source: "garage_punk_60s", wave: 2, tempo: [126, 172], grid: "straight_8th", pocket: [-2, -5, -4, -3], ghost: 0.08, jitter: 9, maxLeap: 7, contour: "short blues shouts", voicing: "raw fifths and organ dyads", cadence: "flat seven to tonic", comp: "clipped combo organ jabs", bass: "picked eighths", drums: "floor tom and tambourine", form: "riff", rare: "stop_time", forbidden: ["major_seventh_comp", "trap_hat_roll", "fade_out"], era: "basement", amp: "fuzz" },
    electric_rock: { source: "classic_arena_rock", wave: 2, tempo: [102, 160], grid: "straight_8th", pocket: [-2, -1, 0, 2], ghost: 0.06, jitter: 5, maxLeap: 9, contour: "sustained hook with a rising answer", voicing: "open fifths with octave doubling", cadence: "plagal landing", comp: "sustained open fifths", bass: "pedal then octave", drums: "large backbeat", form: "chorus", rare: "drum_pickup", forbidden: ["banjo_roll", "blast_beat"], era: "tape", amp: "crunch" },
    string_band: { source: "bluegrass", wave: 1, tempo: [114, 189], grid: "double_time", pocket: [-2, 2, -1, 0], ghost: 0.01, jitter: 6, maxLeap: 9, contour: "open string roll returns to drone", voicing: "alternating open root and fifth", cadence: "dominant pickup to tonic", comp: "mandolin backbeat chop", bass: "alternating root and fifth", drums: "light chop accents", form: "strophic", rare: "bass_walkdown", forbidden: ["trap_hat_roll", "extended_pad"], era: "mono", amp: "direct" },
    country_shuffle: { source: "honky_tonk", wave: 1, tempo: [88, 146], grid: "shuffle", pocket: [3, 0, -2, 2], ghost: 0.1, jitter: 6, maxLeap: 7, contour: "held upper note and sliding answer", voicing: "open triads with moving sixth", cadence: "two-five turnaround", comp: "boom-chick strum", bass: "alternating bass walkup", drums: "train snare", form: "strophic", rare: "bass_walkdown", forbidden: ["blast_beat", "quarter_kick"], era: "mono", amp: "clean" },
    stride_piano: { source: "ragtime", wave: 1, tempo: [72, 140], grid: "straight_16th", pocket: [1, 0, 0, 0], ghost: 0, jitter: 4, maxLeap: 9, contour: "syncopated upper-voice repeat", voicing: "closed-position triads over leaping bass", cadence: "secondary dominant chain", comp: "stride afterbeat", bass: "alternating low root and fifth", drums: "tacet", form: "strains", rare: "stop_time", forbidden: ["drums", "pitch_glide", "sustain_pad"], era: "horn", amp: "direct" },
    swing_combo: { source: "bebop", wave: 1, tempo: [112, 210], grid: "swung_8th", pocket: [-3, 5, 0, 1], ghost: 0.22, jitter: 6, maxLeap: 9, contour: "chromatic enclosure descending to chord tone", voicing: "rootless thirds and sevenths", cadence: "two-five-one with turnaround", comp: "irregular offbeat shells", bass: "walking quarters", drums: "feathered ride skip", form: "aaba", rare: "drum_pickup", forbidden: ["quarter_kick", "parallel_power_chords"], era: "disc", amp: "direct" },
    gospel: { source: "sanctified_gospel", wave: 1, tempo: [78, 142], grid: "swung_8th", pocket: [0, 4, 1, 4], ghost: 0.18, jitter: 7, maxLeap: 10, contour: "leader call and rising choir response", voicing: "upper harmony with common tone", cadence: "four to minor four to one", comp: "choir answers", bass: "passing tones into roots", drums: "handclap backbeat", form: "chorus", rare: "stop_time", forbidden: ["blast_beat", "acid_squelch"], era: "tape", amp: "direct" },
    soul: { source: "motown_sound", wave: 4, tempo: [88, 148], grid: "straight_8th", pocket: [-2, 3, -1, 4], ghost: 0.18, jitter: 5, maxLeap: 7, contour: "short pickup and sung answer", voicing: "upper-register gospel triads", cadence: "two-five pickup", comp: "backbeat piano jabs", bass: "melodic syncopated run", drums: "snare and tambourine", form: "chorus", rare: "bass_walkdown", forbidden: ["blast_beat", "trap_hat_roll"], era: "mono", amp: "direct" },
    funk: { source: "p_funk", wave: 4, tempo: [84, 126], grid: "straight_16th", pocket: [-1, -3, 2, 0], ghost: 0.24, jitter: 8, maxLeap: 12, contour: "repeated clavinet note and octave pop", voicing: "ninth chord upper voices", cadence: "dominant pedal vamp", comp: "sixteenth scratch", bass: "slap and octave pop", drums: "syncopated kick and ghost snare", form: "riff", rare: "stop_time", forbidden: ["walking_quarters", "continuous_pad"], era: "tape", amp: "direct" },
    blues: { source: "delta_blues", wave: 1, tempo: [62, 128], grid: "shuffle", pocket: [6, 1, 0, 0], ghost: 0.04, jitter: 9, maxLeap: 7, contour: "bent third answered by falling slide", voicing: "thumb pedal against changing treble", cadence: "twelve-bar five-four-one", comp: "alternating thumb", bass: "root pedal", drums: "tacet", form: "twelve", rare: "stop_time", forbidden: ["trap_hat_roll", "synth_arpeggio"], era: "disc", amp: "direct" },
    hip_hop: { source: "boom_bap", wave: 5, tempo: [68, 110], grid: "swung_16th", pocket: [3, 4, 2, 8], ghost: 0.2, jitter: 7, maxLeap: 7, contour: "cut-up sample cell and response", voicing: "short voiced minor chops", cadence: "loop reset on one", comp: "sample chops", bass: "syncopated low stab", drums: "broken kick and late snare", form: "beats", rare: "stop_time", forbidden: ["walking_quarters", "blast_beat"], era: "glass", amp: "direct" },
    heavy_metal: { source: "thrash_metal", wave: 3, tempo: [144, 210], grid: "straight_16th", pocket: [-2, -4, -2, 0], ghost: 0.04, jitter: 4, maxLeap: 7, contour: "low pedal alternating with chromatic accent", voicing: "low root and fifth", cadence: "flat two to one", comp: "palm-muted gallop", bass: "picked pedal sixteenths", drums: "double kick gallop", form: "riff", rare: "stop_time", forbidden: ["major_seventh_comp", "brush_swing"], era: "glass", amp: "crunch" },
    punk: { source: "punk_77", wave: 2, tempo: [144, 210], grid: "straight_8th", pocket: [-3, -6, -4, -3], ghost: 0.03, jitter: 7, maxLeap: 7, contour: "short shouted hook", voicing: "parallel fifths", cadence: "four-five-one", comp: "eighth-note downstrokes", bass: "picked root eighths", drums: "straight snare backbeat", form: "chorus", rare: "drum_pickup", forbidden: ["major_seventh_comp", "sustain_pad"], era: "tape", amp: "crunch" },
    synth_pop: { source: "synthpop", wave: 6, tempo: [90, 151], grid: "straight_16th", pocket: [0, 0, -1, 0], ghost: 0.02, jitter: 3, maxLeap: 12, contour: "repeating arpeggio with lifted chorus", voicing: "triads over octave sequence", cadence: "diatonic loop", comp: "gated synth sequence", bass: "alternating octaves", drums: "machine backbeat", form: "chorus", rare: "drum_pickup", forbidden: ["brush_swing", "banjo_roll"], era: "glass", amp: "direct" },
    house: { source: "chicago_house", wave: 5, tempo: [110, 138], grid: "straight_16th", pocket: [0, 2, 1, 0], ghost: 0.09, jitter: 3, maxLeap: 7, contour: "short chord tone ostinato", voicing: "minor seventh stabs", cadence: "two-chord vamp", comp: "offbeat chord stab", bass: "offbeat synth octave", drums: "four-on-floor and open hat", form: "dance", rare: "stop_time", forbidden: ["brush_swing", "blast_beat"], era: "glass", amp: "direct" },
    louisiana: { source: "zydeco", wave: 6, tempo: [104, 168], grid: "shuffle", pocket: [-2, 1, -1, 2], ghost: 0.17, jitter: 7, maxLeap: 7, contour: "bellows phrase and repeated answer", voicing: "short major and dominant triads", cadence: "five-one turnaround", comp: "offbeat guitar chop", bass: "two-step alternating bass", drums: "washboard scrape", form: "strophic", rare: "bass_walkdown", forbidden: ["trap_hat_roll", "double_kick"], era: "mono", amp: "direct" }
  };

  // src/genres/archetypes/variants.json
  var variants_default = {
    surf_rock: { parent: "surf_guitar" },
    garage_punk_60s: { parent: "garage_rock" },
    classic_arena_rock: { parent: "electric_rock" },
    yacht_rock: { parent: "soul", wave: 6, groove: { bpm: { min: 88, max: 124 }, subdivision: "straight_16th", timingMs: { lead: 4, bass: 4 } }, harmony: { voicing: "rootless Rhodes ninths", cadence: "secondary dominant into major seventh", contour: "long descending line" }, gestures: { comp: "syncopated electric piano", drums: "dry studio backbeat" }, era: "tape" },
    rockabilly: { parent: "country_shuffle", groove: { bpm: { min: 122, max: 196 }, subdivision: "swung_8th" }, gestures: { bass: "upright slap on backbeats", lead: "country_carter_glide" }, harmony: { contour: "twangy short phrases from tonic to sixth" }, amp: "clean" },
    ragtime: { parent: "stride_piano" },
    bebop: { parent: "swing_combo" },
    cool_jazz: { parent: "swing_combo", groove: { bpm: { min: 74, max: 138 }, timingMs: { lead: 7 }, ghostDensity: 0.12 }, harmony: { maxLeap: 5, contour: "spaced falling answers", voicing: "sustained modal shells" }, gestures: { comp: "widely spaced suspended answers", drums: "soft brush ride" }, era: "mono" },
    soul_jazz: { parent: "swing_combo", groove: { bpm: { min: 90, max: 152 }, subdivision: "shuffle" }, harmony: { voicing: "organ dominant ninths", cadence: "one-four blues vamp" }, gestures: { bass: "syncopated pedal bass", comp: "organ punches", drums: "shuffle ride" }, era: "early" },
    sanctified_gospel: { parent: "gospel" },
    urban_gospel: { parent: "gospel", groove: { subdivision: "swung_16th", timingMs: { drums: 9, bass: 5 } }, harmony: { voicing: "major ninths and passing diminished chords" }, gestures: { comp: "syncopated electric piano", bass: "slap pickups" }, era: "war" },
    motown_sound: { parent: "soul" },
    neo_soul: { parent: "soul", groove: { bpm: { min: 62, max: 100 }, subdivision: "swung_16th", timingMs: { drums: 12, bass: 8, comp: 9 } }, harmony: { voicing: "close minor ninths", contour: "sparse chromatic turns", cadence: "modal four-nine return" }, gestures: { comp: "broken upper extensions", drums: "late snare and lazy hats" }, era: "war" },
    p_funk: { parent: "funk" },
    bluegrass: { parent: "string_band" },
    appalachian_folk: { parent: "string_band", groove: { bpm: { min: 74, max: 138 }, subdivision: "straight_8th" }, harmony: { voicing: "open drone and alternating thumb", contour: "strophic falling answer" }, gestures: { comp: "crosspicking treble over open bass", drums: "tacet" }, era: "disc" },
    honky_tonk: { parent: "country_shuffle" },
    bakersfield_country: { parent: "country_shuffle", groove: { bpm: { min: 100, max: 170 }, subdivision: "straight_8th", timingMs: { lead: -2 } }, gestures: { comp: "short electric offbeat chops", lead: "country_carter_glide", bass: "picked bass eighths" }, harmony: { contour: "snappy open-string answer" }, era: "early" },
    delta_blues: { parent: "blues" },
    chicago_blues: { parent: "blues", groove: { bpm: { min: 72, max: 149 }, timingMs: { lead: 4, drums: 5 } }, harmony: { voicing: "boogie fifths and sixths" }, gestures: { comp: "amplified boogie sixths", drums: "shuffle backbeat", bass: "moving shuffle line" }, era: "mono", amp: "crunch" },
    boom_bap: { parent: "hip_hop" },
    g_funk: { parent: "hip_hop", groove: { bpm: { min: 72, max: 108 }, subdivision: "straight_16th", timingMs: { lead: 7, drums: 3 } }, harmony: { contour: "high whistle sliding into hook", cadence: "modal funk vamp" }, gestures: { comp: "clavinet pops", bass: "long legato synth bass" }, era: "glass" },
    ny_drill: { parent: "hip_hop", groove: { bpm: { min: 126, max: 160 }, subdivision: "half_time", timingMs: { bass: -2, drums: 0 } }, harmony: { voicing: "broken close minor triads", cadence: "flat two returns to low pedal", contour: "descending minor ostinato" }, gestures: { drums: "displaced snare and hat ratchet", bass: "sliding 808 sub" }, era: "modern" },
    thrash_metal: { parent: "heavy_metal" },
    punk_77: { parent: "punk" },
    synthpop: { parent: "synth_pop" },
    chicago_house: { parent: "house" },
    zydeco: { parent: "louisiana" }
  };

  // src/genres/canonical.json
  var canonical_default = [
    ["acid_jazz_u_s_revival", "Acid jazz (U.S. revival)", "jazz_modal", 106, "clav", "0369bc", "war"],
    ["acid_rock", "Acid rock", "psych", 132, "fuzz", "0368bce", "early"],
    ["afro_gospel_u_s_scene", "Afro-gospel (U.S. scene)", "gospel", 114, "organ", "0369be", "modern"],
    ["alt_country_americana", "Alt-country / Americana", "country", 112, "steel", "0468ce", "war"],
    ["alt_folk_indie", "Alt-folk (indie)", "folk", 94, "nylon", "0368be", "war"],
    ["alternative_hip_hop", "Alternative hip hop", "boom_bap", 98, "flute", "059c", "war"],
    ["alternative_metal", "Alternative metal", "metal", 110, "fuzz", "0368acd", "war"],
    ["alternative_r_b_early", "Alternative R&B (early)", "rnb", 79, "rhodes", "039b", "modern"],
    ["alternative_r_b_late", "Alternative R&B (late)", "rnb", 73, "pad", "058c", "modern"],
    ["alternative_rock_mainstream_u_s", "Alternative rock (mainstream U.S.)", "indie", 126, "crunch", "0468ce", "war"],
    ["alternative_trap", "Alternative trap", "trap", 142, "pad", "0359d", "modern"],
    ["americana", "Americana", "country", 102, "string", "048ce", "tape"],
    ["americana_folk", "Americana folk", "folk", 98, "string", "046ace", "war"],
    ["ameripolitan_roots", "Ameripolitan (roots)", "country", 126, "steel", "246ace", "modern"],
    ["anarcho_punk_u_s_scene", "Anarcho-punk (U.S. scene)", "punk", 184, "crunch", "02468ace", "glass"],
    ["anti_folk_ny", "Anti-folk (NY)", "folk", 108, "string", "048e", "glass"],
    ["appalachian_folk", "Appalachian folk", "folk", 108, "string", "0268ce", "disc"],
    ["arena_rock", "Arena rock", "rock", 130, "crunch", "048e", "tape"],
    ["art_rock_u_s_wave", "Art rock (U.S. wave)", "rock", 113, "organ", "0358bc", "tape"],
    ["avant_garde_jazz", "Avant-garde jazz", "jazz_combo", 142, "alto", "15be", "early"],
    ["avant_garde_jazz_2", "Avant-garde jazz", "jazz_combo", 168, "tpt", "069af", "tape"],
    ["backpack_rap", "Backpack rap", "boom_bap", 91, "rhodes", "059", "war"],
    ["bakersfield_sound", "Bakersfield sound", "twang", 132, "clean", "269e", "early"],
    ["baltimore_club", "Baltimore club", "breaks", 131, "brass", "036abde", "war"],
    ["baltimore_club_rap", "Baltimore club rap", "breaks", 134, "saw", "036bde", "modern"],
    ["baroque_pop_u_s_wave", "Baroque pop (U.S. wave)", "pop", 106, "oboe", "0368bc", "early"],
    ["bass_house_u_s_acts", "Bass house (U.S. acts)", "electro", 126, "reese", "0268ae", "modern"],
    ["bebop", "Bebop", "jazz_combo", 156, "sax", "27a", "disc"],
    ["big_beat_u_s_scene", "Big beat (U.S. scene)", "breaks", 123, "fuzz", "0369bce", "war"],
    ["big_room_u_s_festival_wave", "Big room (U.S. festival wave)", "house", 128, "saw", "048c", "modern"],
    ["black_gospel", "Black gospel", "gospel", 97, "organ", "048acf", "mono"],
    ["blackgaze_u_s_scene", "Blackgaze (U.S. scene)", "metal", 168, "chorus", "02468ace", "modern"],
    ["blog_era_rap", "Blog era rap", "boom_bap", 99, "saw", "0369c", "modern"],
    ["blue_eyed_soul", "Blue-eyed soul", "soul", 112, "organ", "46ce", "tape"],
    ["blue_eyed_soul_2000s_revival", "Blue-eyed soul (2000s revival)", "soul", 99, "rhodes", "0368bc", "modern"],
    ["bluegrass", "Bluegrass", "bluegrass", 154, "banjo", "48c", "mono"],
    ["bluegrass_country_crossover", "Bluegrass country (crossover)", "bluegrass", 142, "steel", "46ce", "tape"],
    ["bluegrass_gospel", "Bluegrass gospel", "bluegrass", 136, "banjo", "4c", "mono"],
    ["blues", "Blues", "blues_acoustic", 91, "slide", "02468ace", "disc"],
    ["blues_rock_u_s_wave", "Blues rock (U.S. wave)", "rock", 124, "crunch", "02468ce", "early"],
    ["boogie_blues", "Boogie blues", "blues_electric", 148, "piano", "02468ace", "mono"],
    ["boogie_funk", "Boogie funk", "funk", 116, "saw", "036ace", "glass"],
    ["boom_bap", "Boom bap", "boom_bap", 92, "saw", "059", "glass"],
    ["bounce_nola", "Bounce (NOLA)", "breaks", 103, "brass", "0369bde", "war"],
    ["breakbeat_hardcore_u_s_rave", "Breakbeat hardcore (U.S. rave)", "breaks", 161, "saw", "023689cef", "war"],
    ["bro_country", "Bro-country", "country", 96, "clean", "0368ce", "modern"],
    ["brooklyn_drill_ny_drill", "Brooklyn drill / NY drill", "drill", 142, "saw", "069b", "modern"],
    ["cajun_modern_revival", "Cajun (modern revival)", "world", 145, "accordion", "246ace", "modern"],
    ["chicago_blues", "Chicago blues", "blues_electric", 100, "harp", "02468ac", "mono", "launch"],
    ["chicago_gospel", "Chicago gospel", "gospel", 119, "piano", "468ce", "disc"],
    ["chicago_house_original", "Chicago house (original)", "house", 122, "rhodes", "26ae", "glass"],
    ["chicago_jazz", "Chicago jazz", "jazz_combo", 156, "clar", "48ce", "disc"],
    ["chillwave", "Chillwave", "synth_pop", 94, "chorus", "0369ce", "modern"],
    ["chiptune_u_s_scene", "Chiptune (U.S. scene)", "electro", 152, "sq", "02468acf", "modern"],
    ["chopped_and_screwed", "Chopped and screwed", "g_funk", 62, "pad", "048ac", "war"],
    ["christian_rap_holy_hip_hop", "Christian rap / Holy hip hop", "boom_bap", 94, "organ", "036ac", "war"],
    ["cloud_rap", "Cloud rap", "trap", 130, "choir", "039c", "modern"],
    ["college_rock_u_s", "College rock (U.S.)", "indie", 137, "twelve", "02468ace", "glass"],
    ["complextro_u_s_acts", "Complextro (U.S. acts)", "techno", 129, "reese", "02378bdf", "modern"],
    ["conscious_rap", "Conscious rap", "boom_bap", 95, "piano", "059b", "war"],
    ["contemporary_christian_music_ccm", "Contemporary Christian music (CCM)", "gospel_modern", 108, "piano", "048ce", "glass"],
    ["contemporary_folk", "Contemporary folk", "folk", 91, "nylon", "0348bc", "tape"],
    ["contemporary_r_b_80s_style", "Contemporary R&B (\u201980s style)", "rnb", 105, "fm", "036acf", "glass"],
    ["contemporary_r_b_90s_00s", "Contemporary R&B (\u201990s\u2013\u201900s)", "rnb", 92, "rhodes", "039be", "war"],
    ["contemporary_worship_pop", "Contemporary worship pop", "gospel_modern", 84, "pad", "048c", "modern"],
    ["cool_jazz", "Cool jazz", "jazz_modal", 112, "mutedbrass", "39", "mono"],
    ["country", "Country", "country", 113, "steel", "048c", "mono"],
    ["country_blues", "Country blues", "blues_acoustic", 103, "string", "0468ce", "disc"],
    ["country_folk", "Country folk", "folk", 102, "steel", "0468ac", "tape"],
    ["country_gospel", "Country gospel", "country", 100, "piano", "048ace", "mono"],
    ["country_pop", "Country pop", "country", 105, "piano", "0268ce", "glass"],
    ["country_rap_hick_hop", "Country rap (hick-hop)", "trap", 146, "banjo", "0368bd", "modern"],
    ["country_rock", "Country rock", "twang", 125, "twelve", "02468ae", "tape"],
    ["countrypolitan", "Countrypolitan", "country", 88, "choir", "048ac", "early"],
    ["cowboy_songs_western_folk", "Cowboy songs / Western folk", "folk", 86, "string", "048a", "disc"],
    ["cowpunk", "Cowpunk", "punk", 164, "clean", "2468ace", "glass"],
    ["crossover_thrash", "Crossover thrash", "metal", 191, "crunch", "0234678ace", "glass"],
    ["crunk", "Crunk", "trap", 148, "brass", "038bd", "modern"],
    ["crust_punk_u_s_scene", "Crust punk (U.S. scene)", "punk", 196, "fuzz", "0134678abcef", "glass"],
    ["dance_electronic", "Dance/Electronic", "house", 125, "saw", "26ae", "modern"],
    ["dance_punk_u_s_wave", "Dance-punk (U.S. wave)", "post_punk", 132, "muted", "036aef", "modern"],
    ["death_metal_revival_u_s", "Death metal revival (U.S.)", "metal", 179, "fuzz", "0134679abcef", "modern"],
    ["death_metal_u_s_origin", "Death metal (U.S. origin)", "metal", 186, "fuzz", "02346789bcef", "glass"],
    ["deathcore", "Deathcore", "metal", 148, "fuzz", "02368ab", "war"],
    ["deathgrind_u_s_scene", "Deathgrind (U.S. scene)", "metal", 206, "fuzz", "012346789bcdef", "war"],
    ["deep_soul", "Deep soul", "soul", 79, "organ", "048c", "early"],
    ["delta_blues", "Delta blues", "blues_acoustic", 92, "slide", "0368bd", "disc"],
    ["desert_rock_stoner_rock", "Desert rock / Stoner rock", "metal", 105, "fuzz", "0368ace", "war"],
    ["detroit_blues", "Detroit blues", "blues_electric", 116, "clean", "0468ce", "mono"],
    ["detroit_street_rap", "Detroit street rap", "g_funk", 105, "fm", "0369cf", "modern"],
    ["detroit_techno", "Detroit techno", "techno", 131, "fm", "03679bdf", "glass"],
    ["disco", "Disco", "disco", 119, "choir", "26ae", "tape"],
    ["doo_wop", "Doo-wop", "paleo_doowop", 72, "clar", "048c", "mono", "launch"],
    ["doom_metal_u_s_scene", "Doom metal (U.S. scene)", "metal", 68, "fuzz", "069c", "glass"],
    ["drill_chicago", "Drill (Chicago)", "drill", 136, "brass", "038bd", "modern"],
    ["drone_metal", "Drone metal", "metal", 62, "fuzz", "08", "war"],
    ["dubstep_u_s_brostep", "Dubstep (U.S. brostep)", "breaks", 140, "reese", "039b", "modern"],
    ["early_u_s_heavy_metal", "Early U.S. heavy metal", "metal", 131, "crunch", "02468ace", "tape"],
    ["east_coast_hip_hop", "East Coast hip hop", "boom_bap", 96, "tack", "059ac", "war"],
    ["electric_blues", "Electric blues", "blues_electric", 101, "crunch", "02468ce", "mono"],
    ["electro_breaks_florida", "Electro breaks (Florida)", "electro", 133, "saw", "03679be", "glass"],
    ["electro_folk_u_s_acts", "Electro-folk (U.S. acts)", "folk", 111, "fm", "037ace", "modern"],
    ["electro_funk", "Electro-funk", "funk", 117, "clav", "03679be", "glass"],
    ["electro_funk_l_a", "Electro-funk (L.A.)", "funk", 123, "sq", "037ace", "glass"],
    ["electro_hip_hop_electro_funk", "Electro (hip-hop/electro-funk)", "electro", 119, "sq", "0369acf", "glass"],
    ["electro_house_u_s_acts", "Electro house (U.S. acts)", "house", 128, "reese", "0368ac", "modern"],
    ["electro_rap", "Electro rap", "electro", 116, "saw", "0368be", "glass"],
    ["electroclash", "Electroclash", "electro", 128, "saw", "0268ae", "modern"],
    ["emo_pop", "Emo pop", "indie", 152, "crunch", "0268ace", "modern"],
    ["emo_rap", "Emo rap", "trap", 138, "chorus", "0359ce", "modern"],
    ["emo_revival", "Emo revival", "indie", 127, "clean", "0258be", "modern"],
    ["emo_second_wave", "Emo (second wave)", "indie", 122, "clean", "0368ade", "war"],
    ["emo_third_wave", "Emo (third wave)", "indie", 150, "crunch", "0268ce", "modern"],
    ["experimental", "Experimental", "psych", 97, "oboe", "0259be", "war"],
    ["experimental_rock", "Experimental rock", "psych", 116, "fuzz", "02579be", "tape"],
    ["folk", "Folk", "folk", 96, "string", "02468c", "disc"],
    ["folk_pop_90s_00s", "Folk-pop (\u201990s\u2013\u201900s)", "folk", 105, "twelve", "0268ae", "war"],
    ["folk_punk", "Folk punk", "punk", 161, "string", "02468ace", "war"],
    ["folk_revival", "Folk revival", "folk", 114, "string", "02468ae", "early"],
    ["folk_rock", "Folk rock", "indie", 119, "twelve", "02468ace", "early"],
    ["footwork_chicago", "Footwork (Chicago)", "breaks", 160, "sub", "0358bdf", "modern"],
    ["freak_folk_u_s_wave", "Freak folk (U.S. wave)", "folk", 82, "flute", "0359de", "modern"],
    ["free_improvisation_u_s_scene", "Free improvisation (U.S. scene)", "jazz_modal", 77, "bari", "149bf", "tape"],
    ["free_jazz", "Free jazz", "jazz_modal", 172, "sax", "125be", "early"],
    ["freestyle_latin_freestyle", "Freestyle (Latin freestyle)", "disco", 122, "saw", "036ace", "glass"],
    ["funk", "Funk", "funk", 104, "clav", "037ad", "tape"],
    ["funk_revival_retro_soul", "Funk revival (retro-soul)", "funk", 109, "organ", "037acf", "modern"],
    ["funk_rock", "Funk rock", "funk", 111, "crunch", "0368ad", "tape"],
    ["funk_soul_revival", "Funk-soul revival", "soul", 106, "brass", "037acf", "modern"],
    ["future_bass_u_s_acts", "Future bass (U.S. acts)", "breaks", 150, "pad", "0368b", "modern"],
    ["future_house_u_s_acts", "Future house (U.S. acts)", "house", 125, "fm", "26abe", "modern"],
    ["g_funk", "G-funk", "g_funk", 94, "sq", "037ad", "glass"],
    ["g_funk_2", "G-funk", "g_funk", 101, "clav", "0369ac", "war"],
    ["gangsta_rap", "Gangsta rap", "g_funk", 93, "saw", "036ad", "war"],
    ["garage_punk_60s", "Garage punk (\u201960s)", "garage", 148, "clean", "0368c", "basement"],
    ["garage_revival_2nd_wave", "Garage revival (2nd wave)", "garage", 159, "crunch", "02468ace", "modern"],
    ["garage_rock", "Garage rock", "garage", 137, "combo", "048ace", "basement"],
    ["garage_rock_revival", "Garage rock revival", "garage", 152, "fuzz", "0268ae", "tape"],
    ["ghetto_funk_u_s_dj_scene", "Ghetto funk (U.S. DJ scene)", "electro", 109, "clav", "0379ade", "modern"],
    ["ghetto_house", "Ghetto house", "house", 137, "sub", "26aef", "war"],
    ["glitch_u_s_electronic", "Glitch (U.S. electronic)", "breaks", 112, "fm", "01579bdf", "modern"],
    ["go_go", "Go-go", "funk", 96, "clav", "0379bdf", "glass"],
    ["go_go_funk", "Go-go funk", "funk", 102, "brass", "0369bdf", "glass"],
    ["golden_age_hip_hop", "Golden age hip hop", "boom_bap", 101, "brass", "036a", "glass"],
    ["gospel", "Gospel", "gospel", 110, "organ", "048ce", "mono"],
    ["gospel_blues", "Gospel blues", "blues_acoustic", 85, "harp", "048ce", "disc"],
    ["gospel_house_u_s", "Gospel house (U.S.)", "house", 124, "organ", "26ace", "war"],
    ["gospel_pop", "Gospel pop", "gospel_modern", 109, "rhodes", "0368ce", "glass"],
    ["grindcore_u_s_scene", "Grindcore (U.S. scene)", "metal", 209, "fuzz", "012345679bcdef", "glass"],
    ["groove_metal", "Groove metal", "metal", 112, "fuzz", "0368acd", "war"],
    ["grunge", "Grunge", "indie", 107, "fuzz", "038ce", "war"],
    ["hair_metal", "Hair metal", "metal", 129, "crunch", "02468ace", "glass"],
    ["hard_bop", "Hard bop", "jazz_combo", 153, "tpt", "2479d", "mono"],
    ["hard_house_u_s", "Hard house (U.S.)", "house", 144, "saw", "0268ae", "war"],
    ["hard_rock", "Hard rock", "rock", 133, "crunch", "0468ce", "tape"],
    ["hardcore_punk", "Hardcore punk", "punk", 204, "crunch", "0124568acdef", "glass"],
    ["hardstyle_u_s_festival_wave", "Hardstyle (U.S. festival wave)", "techno", 151, "saw", "048c", "modern"],
    ["hawaiian_slack_key_u_s_revival", "Hawaiian slack-key (U.S. revival)", "folk", 79, "nylon", "03468bc", "tape"],
    ["heartland_rock", "Heartland rock", "rock", 122, "piano", "02468ace", "tape"],
    ["hill_country_blues_north_mississippi", "Hill country blues (North Mississippi)", "blues_acoustic", 110, "slide", "02468ac", "disc"],
    ["hillbilly_music", "Hillbilly music", "country", 124, "banjo", "48ce", "disc"],
    ["hip_hop_rap", "Hip Hop/Rap", "boom_bap", 92, "saw", "059b", "war"],
    ["hip_house_chicago", "Hip house (Chicago)", "house", 124, "brass", "26abe", "glass"],
    ["holiness_pentecostal_gospel", "Holiness\u2013Pentecostal gospel", "gospel", 152, "organ", "246ace", "mono"],
    ["honky_tonk", "Honky-tonk", "country", 118, "steel", "048ce", "mono"],
    ["hootenanny_folk", "Hootenanny folk", "folk", 132, "banjo", "048ace", "early"],
    ["hot_jazz_chicago", "Hot jazz (Chicago)", "jazz_combo", 176, "tpt", "48ce", "disc"],
    ["house_chicago_house", "House (Chicago house)", "house", 126, "rhodes", "26ae", "glass"],
    ["hyphy_bay_area", "Hyphy (Bay Area)", "g_funk", 102, "brass", "036abe", "modern"],
    ["indie_folk", "Indie folk", "folk", 102, "nylon", "0368ce", "modern"],
    ["indie_gospel", "Indie gospel", "gospel_modern", 93, "string", "0368bc", "modern"],
    ["indie_rock_revival", "Indie rock revival", "indie", 138, "clean", "0268ae", "modern"],
    ["indietronica_u_s", "Indietronica (U.S.)", "synth_pop", 117, "fm", "0369ade", "modern"],
    ["industrial_metal_u_s", "Industrial metal (U.S.)", "metal", 126, "muted", "0134678ace", "war"],
    ["industrial_rock_u_s", "Industrial rock (U.S.)", "post_punk", 113, "fuzz", "01368ac", "glass"],
    ["industrial_u_s", "Industrial (U.S.)", "post_punk", 104, "saw", "0378bef", "glass"],
    ["inspirational_r_b_gospel", "Inspirational/R&B gospel", "gospel_modern", 82, "rhodes", "039b", "war"],
    ["jam_band_revival", "Jam band revival", "rock", 112, "clean", "0368bd", "war"],
    ["jamgrass", "Jamgrass", "bluegrass", 167, "banjo", "347bc", "war"],
    ["jazz", "Jazz", "jazz_combo", 128, "sax", "49e", "mono"],
    ["jazz_funk", "Jazz-funk", "jazz_modal", 111, "rhodes", "037acf", "tape"],
    ["jazz_fusion", "Jazz fusion", "jazz_modal", 142, "saw", "0259bce", "tape"],
    ["jazz_influenced_boom_bap_revival", "Jazz-influenced boom bap (revival)", "boom_bap", 86, "mutedbrass", "039b", "modern"],
    ["jazz_rap", "Jazz rap", "boom_bap", 94, "rhodes", "039ac", "war"],
    ["jazztronica_u_s_acts", "Jazztronica (U.S. acts)", "jazz_modal", 115, "fm", "037abe", "modern"],
    ["jersey_club_rap", "Jersey club rap", "breaks", 141, "saw", "036bde", "modern"],
    ["jubilee_gospel", "Jubilee gospel", "gospel", 130, "choir", "048c", "disc"],
    ["jug_band_revival", "Jug band revival", "folk", 118, "harp", "246ace", "early"],
    ["juke_chicago", "Juke (Chicago)", "breaks", 155, "sub", "0368bde", "modern"],
    ["jump_blues", "Jump blues", "jump_blues", 153, "sax", "46ce", "mono", "launch"],
    ["kansas_city_jazz", "Kansas City jazz", "jazz_combo", 172, "sax", "48ac", "disc"],
    ["latin_rock_u_s_fusion", "Latin rock (U.S. fusion)", "rock", 117, "crunch", "036abde", "tape"],
    ["latin_trap_u_s_crossover", "Latin trap (U.S. crossover)", "trap", 144, "nylon", "036ab", "modern"],
    ["lo_fi_hip_hop", "Lo-fi hip hop", "boom_bap", 77, "jazz", "059bd", "modern"],
    ["lo_fi_indie_u_s", "Lo-fi indie (U.S.)", "indie", 112, "chorus", "0368ac", "war"],
    ["loft_jazz_ny", "Loft jazz (NY)", "jazz_modal", 141, "flute", "17bcd", "tape"],
    ["louisiana_swamp_blues", "Louisiana swamp blues", "blues_electric", 88, "harp", "048ad", "mono"],
    ["lounge_revival", "Lounge revival", "jazz_modal", 105, "mutedbrass", "26ad", "war"],
    ["lyrical_rap_revival", "Lyrical rap revival", "boom_bap", 89, "piano", "0369b", "modern"],
    ["m_base_ny", "M-Base (NY)", "jazz_modal", 128, "alto", "02579ce", "glass"],
    ["mass_choir_gospel", "Mass choir gospel", "gospel", 102, "choir", "048acf", "tape"],
    ["math_rock_u_s", "Math rock (U.S.)", "post_punk", 147, "clean", "02579ce", "war"],
    ["math_rock_u_s_scene", "Math rock (U.S. scene)", "post_punk", 135, "twelve", "0358adf", "modern"],
    ["mathcore", "Mathcore", "metal", 176, "fuzz", "01368adf", "war"],
    ["melodic_drill_ny", "Melodic drill (NY)", "drill", 144, "nylon", "0369bd", "modern"],
    ["melodic_hardcore", "Melodic hardcore", "punk", 188, "crunch", "024678ace", "war"],
    ["melodic_metalcore", "Melodic metalcore", "metal", 161, "crunch", "0234678ace", "modern"],
    ["melodic_rap", "Melodic rap", "trap", 141, "fm", "0358bd", "modern"],
    ["memphis_blues", "Memphis blues", "blues_acoustic", 102, "harp", "0246ad", "disc"],
    ["metal", "Metal", "metal", 148, "crunch", "02468ace", "glass"],
    ["metalcore", "Metalcore", "metal", 153, "fuzz", "023468ac", "war"],
    ["miami_bass", "Miami bass", "electro", 132, "sub", "0369ace", "glass"],
    ["midwest_hip_hop_classic", "Midwest hip hop (classic)", "boom_bap", 97, "piano", "0369ad", "war"],
    ["minneapolis_sound", "Minneapolis sound", "rnb", 119, "saw", "036acf", "glass"],
    ["mixtape_era_street_rap", "Mixtape-era street rap", "trap", 149, "brass", "038b", "modern"],
    ["modal_jazz", "Modal jazz", "jazz_modal", 131, "tpt", "06b", "early"],
    ["modern_electric_blues_revival", "Modern electric blues revival", "blues_electric", 103, "crunch", "0368ae", "war"],
    ["moombahton", "Moombahton", "house", 108, "saw", "036ab", "modern"],
    ["motown_sound", "Motown sound", "soul", 122, "sax", "46ce", "mono"],
    ["mumble_rap", "Mumble rap", "trap", 134, "flute", "0369b", "modern"],
    ["nashville_sound_country_western", "Nashville sound (Country & Western)", "country", 94, "steel", "048ac", "mono"],
    ["neo_bop_young_lions", "Neo-bop (Young Lions)", "jazz_combo", 186, "tpt", "37ac", "glass"],
    ["neo_soul", "Neo-soul", "rnb", 88, "rhodes", "039b", "war"],
    ["neo_traditional_folk", "Neo-traditional folk", "folk", 97, "string", "0468be", "war"],
    ["neo_traditional_heavy_metal_u_s", "Neo-traditional heavy metal (U.S.)", "metal", 149, "crunch", "02468ace", "modern"],
    ["neotraditional_country", "Neotraditional country", "country", 124, "clean", "2468ce", "glass"],
    ["new_acoustic_newgrass", "New acoustic / Newgrass", "bluegrass", 148, "string", "26ac", "tape"],
    ["new_jack_swing", "New Jack Swing", "rnb", 105, "clav", "03679be", "glass"],
    ["new_jersey_club_rap", "New Jersey club rap", "breaks", 145, "sq", "036abde", "modern"],
    ["new_orleans_jazz_dixieland", "New Orleans jazz (Dixieland)", "jazz_combo", 121, "clar", "048c", "disc"],
    ["new_wave", "New wave", "post_punk", 138, "chorus", "269ce", "glass"],
    ["no_wave", "No wave", "post_punk", 151, "bari", "159bc", "tape"],
    ["no_wave_2", "No wave", "post_punk", 119, "fuzz", "0259bdf", "glass"],
    ["noise_pop_u_s_scene", "Noise pop (U.S. scene)", "indie", 135, "fuzz", "0268ace", "glass"],
    ["noise_rock", "Noise rock", "post_punk", 132, "fuzz", "0348ace", "glass"],
    ["noise_rock_2", "Noise rock", "post_punk", 148, "crunch", "02379ce", "war"],
    ["norte_o_u_s_crossover", "Norte\xF1o (U.S. crossover)", "world", 118, "accordion", "48ce", "modern"],
    ["northern_soul", "Northern soul", "soul", 135, "brass", "246ace", "early"],
    ["nu_jazz_u_s_wave", "Nu-jazz (U.S. wave)", "jazz_modal", 110, "rhodes", "036ac", "modern"],
    ["nu_metal", "Nu metal", "metal", 104, "fuzz", "0368ad", "war"],
    ["old_school_hip_hop", "Old school hip hop", "boom_bap", 110, "brass", "036ace", "tape"],
    ["other_notable_genres", "Other Notable Genres", "world", 108, "clar", "0369ce", "tape"],
    ["outlaw_country", "Outlaw country", "country", 103, "string", "048ae", "tape"],
    ["p_funk_parliament_funkadelic", "P-Funk (Parliament-Funkadelic)", "funk", 108, "clav", "037ad", "tape"],
    ["paisley_underground", "Paisley Underground", "psych", 123, "twelve", "0268bce", "glass"],
    ["pbr_b_alternative_r_b", "PBR&B / Alternative R&B", "rnb", 76, "pad", "039c", "modern"],
    ["philadelphia_soul_philly_soul", "Philadelphia soul (Philly soul)", "soul", 114, "choir", "246ace", "tape"],
    ["phonk_u_s_revival", "Phonk (U.S. revival)", "trap", 153, "fm", "036ad", "modern"],
    ["piedmont_blues", "Piedmont blues", "blues_acoustic", 124, "string", "03568bde", "disc"],
    ["pluggnb", "Pluggnb", "trap", 143, "fm", "0379be", "modern"],
    ["pop", "Pop", "pop", 119, "piano", "048ce", "modern"],
    ["post_bop", "Post-bop", "jazz_combo", 162, "alto", "259cf", "early"],
    ["post_grunge", "Post-grunge", "indie", 106, "crunch", "0368ce", "war"],
    ["post_hardcore", "Post-hardcore", "punk", 163, "crunch", "02368ace", "glass"],
    ["post_hardcore_2010s_wave", "Post-hardcore (2010s wave)", "punk", 152, "muted", "0368bde", "modern"],
    ["post_metal", "Post-metal", "metal", 83, "fuzz", "039bc", "modern"],
    ["post_punk", "Post-punk", "post_punk", 134, "chorus", "269ce", "tape"],
    ["post_punk_revival_u_s", "Post-punk revival (U.S.)", "post_punk", 149, "muted", "026ace", "modern"],
    ["post_rock_u_s", "Post-rock (U.S.)", "post_punk", 86, "clean", "037ac", "war"],
    ["post_rock_u_s_wave", "Post-rock (U.S. wave)", "post_punk", 78, "chorus", "059c", "modern"],
    ["post_sludge", "Post-sludge", "metal", 76, "fuzz", "0369c", "modern"],
    ["power_metal_u_s_style", "Power metal (U.S. style)", "metal", 173, "crunch", "0234678abcef", "glass"],
    ["power_pop", "Power pop", "indie", 142, "twelve", "02468ace", "tape"],
    ["power_pop_revival", "Power pop revival", "indie", 148, "crunch", "0268ace", "war"],
    ["powerviolence", "Powerviolence", "punk", 210, "fuzz", "012345679abcef", "war"],
    ["praise_and_worship_gospel", "Praise and worship gospel", "gospel_modern", 78, "piano", "048ac", "war"],
    ["progressive_country", "Progressive country", "country", 110, "steel", "0269ce", "tape"],
    ["progressive_gospel", "Progressive gospel", "gospel_modern", 105, "organ", "0369bc", "tape"],
    ["progressive_house_u_s", "Progressive house (U.S.)", "house", 127, "pad", "26ace", "modern"],
    ["progressive_rock_u_s", "Progressive rock (U.S.)", "rock", 128, "organ", "02479bd", "tape"],
    ["progressive_soul", "Progressive Soul", "soul", 94, "flute", "0369bd", "tape"],
    ["protest_folk", "Protest folk", "folk", 103, "string", "048ace", "early"],
    ["proto_punk", "Proto-punk", "garage", 145, "fuzz", "0246ace", "early"],
    ["psych_folk", "Psych folk", "folk", 83, "twelve", "0358ad", "early"],
    ["psychedelic_funk", "Psychedelic funk", "funk", 103, "fuzz", "037acf", "tape"],
    ["psychedelic_pop_u_s", "Psychedelic pop (U.S.)", "pop", 114, "combo", "0358be", "early"],
    ["psychedelic_revival_u_s", "Psychedelic revival (U.S.)", "psych", 117, "chorus", "0358bce", "war"],
    ["psychedelic_rock", "Psychedelic rock", "psych", 119, "combo", "0369ce", "early"],
    ["psychedelic_soul", "Psychedelic Soul", "soul", 106, "combo", "037ad", "early"],
    ["punk", "Punk", "punk", 176, "crunch", "02468ace", "tape"],
    ["punk_rock_u_s_original", "Punk rock (U.S. original)", "punk", 180, "crunch", "02468ace", "tape"],
    ["quartet_gospel", "Quartet gospel", "gospel", 107, "choir", "048ace", "mono"],
    ["queercore_u_s", "Queercore (U.S.)", "punk", 169, "fuzz", "02469ace", "war"],
    ["quiet_storm", "Quiet storm", "rnb", 70, "fm", "049c", "tape"],
    ["ragtime", "Ragtime", "piano_rag", 108, "tack", "47ce", "horn"],
    ["rap_metal", "Rap metal", "metal", 108, "fuzz", "0368ace", "war"],
    ["rap_rock_90s_u_s", "Rap rock (\u201990s U.S.)", "metal", 101, "crunch", "0368bd", "war"],
    ["red_dirt", "Red dirt", "country", 120, "crunch", "0268ce", "war"],
    ["rhythm_and_blues_original", "Rhythm and blues (original)", "early_rnb_club", 113, "clean", "2468ce", "mono", "launch"],
    ["riot_grrrl", "Riot grrrl", "punk", 162, "fuzz", "02468ae", "war"],
    ["rock", "Rock", "rock", 126, "crunch", "0468ac", "tape"],
    ["rock_and_roll_50s_form", "Rock and roll (\u201950s form)", "rockabilly", 160, "tack", "246ace", "mono"],
    ["rockabilly", "Rockabilly", "rockabilly", 158, "clean", "26ae", "mono"],
    ["roots_rock", "Roots rock", "rock", 121, "clean", "0468ce", "tape"],
    ["screamo", "Screamo", "punk", 171, "crunch", "01368ace", "war"],
    ["shape_note_sacred_harp_revival", "Shape note / Sacred Harp revival", "folk", 87, "choir", "048c", "disc"],
    ["singer_songwriter_folk", "Singer-songwriter folk", "folk", 84, "piano", "0348ce", "tape"],
    ["singer_songwriter_rock", "Singer-songwriter (rock)", "rock", 105, "piano", "0268ac", "tape"],
    ["ska_punk_u_s_third_wave", "Ska punk (U.S. third wave)", "punk", 168, "clean", "26ae", "war"],
    ["skacore", "Skacore", "punk", 186, "muted", "26abe", "war"],
    ["skate_punk", "Skate punk", "punk", 193, "crunch", "024678ace", "war"],
    ["skiffle_revival_u_s_scene", "Skiffle revival (U.S. scene)", "folk", 144, "banjo", "2468ace", "early"],
    ["sludge_metal_u_s_south", "Sludge metal (U.S. South)", "metal", 74, "fuzz", "038ce", "war"],
    ["smooth_jazz_u_s_peak", "Smooth jazz (U.S. peak)", "jazz_modal", 96, "alto", "039e", "glass"],
    ["smooth_soul", "Smooth Soul", "soul", 81, "rhodes", "048ac", "tape"],
    ["snap_music", "Snap music", "trap", 158, "sq", "048c", "modern"],
    ["soft_rock", "Soft rock", "pop", 100, "rhodes", "0268ac", "tape"],
    ["soul_blues", "Soul blues", "blues_electric", 82, "organ", "049c", "tape"],
    ["soul_blues_2", "Soul Blues", "blues_electric", 96, "sax", "047ac", "war"],
    ["soul_gospel", "Soul gospel", "gospel", 95, "organ", "047acf", "tape"],
    ["soul_jazz", "Soul jazz", "jazz_modal", 122, "organ", "036a", "early"],
    ["soul_jazz_2", "Soul Jazz", "jazz_modal", 108, "sax", "269c", "tape"],
    ["soul_motown_southern_philly", "Soul (Motown, Southern, Philly)", "soul", 111, "brass", "46ace", "tape"],
    ["soul_r_b", "Soul/R&B", "soul", 102, "sax", "046ace", "early"],
    ["soundcloud_rap", "SoundCloud rap", "trap", 155, "fuzz", "038cd", "modern"],
    ["southern_gospel", "Southern gospel", "gospel", 115, "tack", "48ce", "mono"],
    ["southern_hip_hop_early_form", "Southern hip hop (early form)", "g_funk", 90, "organ", "038bd", "war"],
    ["southern_metal", "Southern metal", "metal", 115, "crunch", "0368acd", "war"],
    ["southern_rock", "Southern rock", "rock", 112, "slide", "02468ac", "tape"],
    ["southern_soul", "Southern soul", "soul", 92, "organ", "048ce", "early"],
    ["speed_metal_u_s_wave", "Speed metal (U.S. wave)", "metal", 196, "crunch", "0234678abcef", "glass"],
    ["spiritual_jazz", "Spiritual jazz", "jazz_modal", 93, "flute", "049c", "tape"],
    ["st_louis_blues", "St. Louis blues", "blues_electric", 112, "tack", "02468ad", "disc"],
    ["stoner_metal", "Stoner metal", "metal", 87, "fuzz", "0368ace", "war"],
    ["street_punk_u_s_scene", "Street punk (U.S. scene)", "punk", 178, "crunch", "02468ace", "glass"],
    ["stride_piano", "Stride piano", "piano_rag", 142, "piano", "4c", "disc"],
    ["sunshine_pop", "Sunshine pop", "pop", 123, "choir", "0268ae", "early"],
    ["surf_rock", "Surf rock", "surf", 152, "clean", "0268ae", "early", "launch"],
    ["swamp_rock", "Swamp rock", "rock", 103, "clean", "0368c", "tape"],
    ["swing", "Swing", "jazz_combo", 154, "brass", "048c", "disc"],
    ["swing_revival_u_s", "Swing revival (U.S.)", "jazz_combo", 186, "brass", "246ace", "war"],
    ["symphonic_deathcore_u_s_wave", "Symphonic deathcore (U.S. wave)", "metal", 158, "choir", "02368bde", "modern"],
    ["synthwave_retrowave_u_s_scene", "Synthwave / Retrowave (U.S. scene)", "synth_pop", 103, "saw", "02468ace", "modern"],
    ["tech_house_u_s_club_scene", "Tech house (U.S. club scene)", "house", 125, "muted", "269e", "modern"],
    ["technical_death_metal_u_s_wave", "Technical death metal (U.S. wave)", "metal", 194, "fuzz", "0124679abdf", "modern"],
    ["tejano_tex_mex_pop", "Tejano / Tex-Mex pop", "world", 123, "accordion", "26ace", "glass"],
    ["texas_blues_acoustic", "Texas blues (acoustic)", "blues_acoustic", 96, "string", "0468ac", "disc"],
    ["texas_blues_electric", "Texas blues (electric)", "blues_electric", 117, "clean", "02478ac", "tape"],
    ["texas_country_modern", "Texas country (modern)", "country", 117, "clean", "048ace", "modern"],
    ["third_stream", "Third stream", "jazz_modal", 116, "horn", "039ae", "early"],
    ["thrash_metal", "Thrash metal", "metal", 176, "crunch", "0234678abcef", "glass"],
    ["tin_pan_alley_pop_u_s", "Tin Pan Alley pop (U.S.)", "piano_rag", 104, "piano", "048ac", "disc"],
    ["trance_u_s_club_wave", "Trance (U.S. club wave)", "techno", 138, "saw", "024678acef", "modern"],
    ["trap_edm_festival_trap", "Trap EDM (festival trap)", "breaks", 148, "brass", "038bde", "modern"],
    ["trap_gospel", "Trap gospel", "gospel_modern", 139, "sub", "038bd", "modern"],
    ["trap_soul", "Trap soul", "rnb", 136, "fm", "038bd", "modern"],
    ["trap_southern_trap", "Trap (Southern trap)", "trap", 140, "saw", "038bd", "modern"],
    ["truck_driving_country", "Truck-driving country", "country", 151, "clean", "246ace", "early"],
    ["urban_blues_postwar", "Urban blues (postwar)", "blues_electric", 109, "piano", "246ace", "mono"],
    ["urban_contemporary_gospel", "Urban contemporary gospel", "gospel_modern", 102, "rhodes", "0369ce", "war"],
    ["urban_cowboy", "Urban cowboy", "country", 114, "rhodes", "26ae", "glass"],
    ["urban_gospel_modern", "Urban gospel (modern)", "gospel_modern", 94, "fm", "0379de", "modern"],
    ["urban_praise", "Urban praise", "gospel_modern", 113, "organ", "036acf", "modern"],
    ["vaporwave_u_s_led", "Vaporwave (U.S.-led)", "electro", 72, "fm", "048c", "modern"],
    ["west_coast_blues", "West Coast blues", "blues_electric", 128, "jazz", "26ad", "mono"],
    ["west_coast_hip_hop", "West Coast hip hop", "g_funk", 98, "sq", "0369be", "war"],
    ["west_coast_jazz", "West Coast jazz", "jazz_modal", 133, "mutedbrass", "269d", "mono"],
    ["western_swing", "Western swing", "country", 143, "steel", "246ace", "disc"],
    ["western_swing_revival", "Western swing revival", "country", 156, "jazz", "269ce", "tape"],
    ["yacht_rock", "Yacht rock", "pop", 110, "rhodes", "039e", "tape"],
    ["zydeco", "Zydeco", "world", 134, "accordion", "26ae", "mono"]
  ];

  // src/genres/archetypes/pockets.json
  var pockets_default = {
    alternative_trap: ["crooked", "pad", -3],
    cloud_rap: ["mist", "choir", -4],
    country_rap_hick_hop: ["highway", "banjo", -2],
    crunk: ["crunk", "brass", -1],
    emo_rap: ["half", "chorus", -3],
    latin_trap_u_s_crossover: ["tresillo", "nylon", -2],
    melodic_rap: ["sing", "twelve", -4],
    mixtape_era_street_rap: ["street", "piano", -2],
    phonk_u_s_revival: ["phonk", "clav", 0],
    pluggnb: ["plugg", "fm", -3],
    trap_southern_trap: ["southern", "brass", -1],
    brooklyn_drill_ny_drill: ["sliding", "pad", -2],
    alternative_hip_hop: ["chop", "muted", -2],
    backpack_rap: ["crate", "jazz", -3],
    blog_era_rap: ["pop", "saw", -1],
    christian_rap_holy_hip_hop: ["church", "organ", -1],
    conscious_rap: ["verse", "piano", -2],
    east_coast_hip_hop: ["breaks", "brass", -1],
    jazz_influenced_boom_bap_revival: ["brush", "jazz", -2],
    jazz_rap: ["chop", "rhodes", -4],
    lo_fi_hip_hop: ["rim", "rhodes", -5],
    lyrical_rap_revival: ["verse", "string", 0],
    midwest_hip_hop_classic: ["street", "twelve", -3],
    baltimore_club: ["club", "brass", 0],
    baltimore_club_rap: ["club", "clav", -1],
    jersey_club_rap: ["jersey", "clav", -1],
    new_jersey_club_rap: ["skip", "brass", -4],
    juke_chicago: ["stutter", "saw", -4],
    future_bass_u_s_acts: ["flight", "saw", -6],
    trap_edm_festival_trap: ["southern", "saw", 0],
    glitch_u_s_electronic: ["crooked", "fm", -5],
    pbr_b_alternative_r_b: ["mist", "pad", -4],
    country: ["train", "string", -3],
    mass_choir_gospel: ["revival", "organ", -3],
    soul_motown_southern_philly: ["second", "brass", -3],
    gospel_house_u_s: ["gospel", "organ", -2],
    alternative_r_b_early: ["rim", "chorus", -2],
    country_gospel: ["church", "tack", -3],
    smooth_soul: ["slow", "rhodes", -3],
    g_funk_2: ["chop", "muted", 0],
    p_funk_parliament_funkadelic: ["go", "clav", -1],
    emo_third_wave: ["pop", "crunch", -3],
    hard_bop: [null, "piano", 0],
    urban_contemporary_gospel: ["gospel", "rhodes", -1],
    contemporary_worship_pop: ["half", "pad", -4],
    black_gospel: ["church", "piano", -1],
    neo_soul: ["drag", "jazz", -2],
    blue_eyed_soul_2000s_revival: ["pop", "nylon", -4],
    boogie_funk: ["jack", "fm", -2],
    big_room_u_s_festival_wave: ["stomp", "saw", 0],
    chicago_house_original: ["jack", "piano", -1],
    americana_folk: [null, "banjo", null],
    contemporary_christian_music_ccm: ["pop", "twelve", -3],
    avant_garde_jazz_2: [null, "bari", -4],
    death_metal_u_s_origin: ["blast", null, -2],
    desert_rock_stoner_rock: ["lurch", "fuzz", -3],
    americana: ["porch", "twelve", -4],
    ghetto_funk_u_s_dj_scene: ["breaks", "clav", -1],
    gospel: ["porch", "piano", -3],
    electro_folk_u_s_acts: [null, "pad", null],
    stride_piano: [null, "piano", null],
    country_blues: [null, "nylon", null],
    hawaiian_slack_key_u_s_revival: [null, "steel", null],
    country_pop: ["pop", "twelve", -2],
    dance_punk_u_s_wave: ["pulse", "muted", 0],
    nu_metal: ["lurch", null, -1],
    soul_jazz: [null, "organ", -3],
    bass_house_u_s_acts: ["jack", "reese", -3],
    future_house_u_s_acts: ["jack", "fm", -5],
    jubilee_gospel: ["pew", "piano", -5],
    funk_soul_revival: ["second", "clav", -2],
    urban_gospel_modern: ["flight", "organ", -3],
    sludge_metal_u_s_south: ["lurch", "fuzz", -5],
    roots_rock: ["country", "twelve", -3],
    inspirational_r_b_gospel: ["slow", "piano", -4],
    go_go: ["go", "muted", -2],
    thrash_metal: ["gallop", null, -2]
  };

  // src/genres/archetypes/heavy.json
  var heavy_default = {
    metal: {
      bpm: 128,
      mode: "aeolian",
      riff: "02468ac",
      gate: 0.74,
      lead: "highgain_4x12_metal",
      comp: "highgain_4x12_metal",
      bass: "pick_rock_bass",
      era: "tape",
      maxLeap: 7
    },
    alternative_metal: {
      bpm: 106,
      mode: "dorian",
      riff: "0368acd",
      gate: 0.4,
      lead: "highgain_4x12_metal",
      comp: "muted",
      bass: "slap_funk_bass",
      era: "war",
      maxLeap: 7
    },
    blackgaze_u_s_scene: {
      bpm: 154,
      mode: "aeolian",
      riff: "0123456789abcdef",
      gate: 0.96,
      lead: "chorus_guitar",
      comp: "highgain_4x12_metal",
      bass: "finger_electric_bass",
      era: "modern",
      maxLeap: 5
    },
    crossover_thrash: {
      bpm: 198,
      mode: "min_pentatonic",
      riff: "0234678abcef",
      gate: 0.48,
      lead: "electric_guitar_lead",
      comp: "highgain_4x12_metal",
      bass: "pick_rock_bass",
      era: "glass",
      maxLeap: 5
    },
    death_metal_revival_u_s: {
      bpm: 147,
      mode: "phrygian",
      riff: "0124789acf",
      gate: 0.68,
      lead: "germanium_fuzz_guitar",
      comp: "highgain_4x12_metal",
      bass: "fuzz_garage_bass",
      era: "modern",
      maxLeap: 6
    },
    death_metal_u_s_origin: {
      bpm: 184,
      mode: "phrygian",
      riff: "012356789bdef",
      gate: 0.47,
      lead: "highgain_4x12_metal",
      comp: "highgain_4x12_metal",
      bass: "pick_rock_bass",
      era: "glass",
      maxLeap: 6
    },
    deathcore: {
      bpm: 112,
      mode: "phrygian",
      riff: "0168bd",
      gate: 0.23,
      lead: "highgain_4x12_metal",
      comp: "muted",
      bass: "sub_808_booming",
      era: "modern",
      maxLeap: 4
    },
    deathgrind_u_s_scene: {
      bpm: 201,
      mode: "phrygian",
      riff: "012345689abdef",
      gate: 0.39,
      lead: "highgain_4x12_metal",
      comp: "highgain_4x12_metal",
      bass: "fuzz_garage_bass",
      era: "war",
      maxLeap: 5
    },
    desert_rock_stoner_rock: {
      bpm: 105,
      mode: "blues_hex",
      riff: "02689be",
      gate: 0.87,
      lead: "germanium_fuzz_guitar",
      comp: "electric_guitar_lead",
      bass: "fuzz_garage_bass",
      era: "war",
      maxLeap: 7
    },
    doom_metal_u_s_scene: {
      bpm: 68,
      mode: "aeolian",
      riff: "06ac",
      gate: 0.97,
      lead: "highgain_4x12_metal",
      comp: "germanium_fuzz_guitar",
      bass: "pick_rock_bass",
      era: "tape",
      maxLeap: 5
    },
    drone_metal: {
      bpm: 60,
      mode: "phrygian",
      riff: "08",
      gate: 1,
      lead: "germanium_fuzz_guitar",
      comp: "highgain_4x12_metal",
      bass: "fuzz_garage_bass",
      era: "war",
      maxLeap: 2
    },
    early_u_s_heavy_metal: {
      bpm: 119,
      mode: "blues_hex",
      riff: "0368ace",
      gate: 0.89,
      lead: "electric_guitar_lead",
      comp: "germanium_fuzz_guitar",
      bass: "finger_electric_bass",
      era: "tape",
      maxLeap: 7
    },
    grindcore_u_s_scene: {
      bpm: 209,
      mode: "phrygian",
      riff: "0123456789abcde",
      gate: 0.35,
      lead: "highgain_4x12_metal",
      comp: "highgain_4x12_metal",
      bass: "pick_rock_bass",
      era: "glass",
      maxLeap: 4
    },
    groove_metal: {
      bpm: 104,
      mode: "phrygian",
      riff: "01368bce",
      gate: 0.34,
      lead: "highgain_4x12_metal",
      comp: "muted",
      bass: "pick_rock_bass",
      era: "war",
      maxLeap: 5
    },
    hair_metal: {
      bpm: 132,
      mode: "mixolydian",
      riff: "024689ce",
      gate: 0.78,
      lead: "electric_guitar_lead",
      comp: "highgain_4x12_metal",
      bass: "pick_rock_bass",
      era: "glass",
      maxLeap: 12
    },
    hard_rock: {
      bpm: 116,
      mode: "blues_hex",
      riff: "02568ad",
      gate: 0.8,
      lead: "electric_guitar_lead",
      comp: "highgain_4x12_metal",
      bass: "finger_electric_bass",
      era: "tape",
      maxLeap: 9
    },
    industrial_metal_u_s: {
      bpm: 128,
      mode: "phrygian",
      riff: "01245689acd",
      gate: 0.39,
      lead: "highgain_4x12_metal",
      comp: "highgain_4x12_metal",
      bass: "synth_arp_bass",
      era: "war",
      maxLeap: 4
    },
    industrial_rock_u_s: {
      bpm: 111,
      mode: "aeolian",
      riff: "0368ade",
      gate: 0.57,
      lead: "electric_guitar_lead",
      comp: "fm",
      bass: "synth_arp_bass",
      era: "war",
      maxLeap: 7
    },
    mathcore: {
      bpm: 176,
      mode: "phrygian",
      riff: "01356acef",
      gate: 0.31,
      lead: "highgain_4x12_metal",
      comp: "muted",
      bass: "pick_rock_bass",
      era: "modern",
      maxLeap: 11
    },
    melodic_metalcore: {
      bpm: 168,
      mode: "aeolian",
      riff: "0234678abce",
      gate: 0.62,
      lead: "electric_guitar_lead",
      comp: "highgain_4x12_metal",
      bass: "pick_rock_bass",
      era: "modern",
      maxLeap: 7
    },
    metalcore: {
      bpm: 138,
      mode: "phrygian",
      riff: "013478acf",
      gate: 0.36,
      lead: "highgain_4x12_metal",
      comp: "muted",
      bass: "pick_rock_bass",
      era: "modern",
      maxLeap: 5
    },
    neo_traditional_heavy_metal_u_s: {
      bpm: 151,
      mode: "aeolian",
      riff: "02368abce",
      gate: 0.76,
      lead: "electric_guitar_lead",
      comp: "highgain_4x12_metal",
      bass: "pick_rock_bass",
      era: "modern",
      maxLeap: 9
    },
    nu_metal: {
      bpm: 94,
      mode: "phrygian",
      riff: "0269bc",
      gate: 0.32,
      lead: "highgain_4x12_metal",
      comp: "muted",
      bass: "slap_funk_bass",
      era: "war",
      maxLeap: 4
    },
    post_metal: {
      bpm: 78,
      mode: "dorian",
      riff: "048bc",
      gate: 0.99,
      lead: "chorus_guitar",
      comp: "highgain_4x12_metal",
      bass: "finger_electric_bass",
      era: "modern",
      maxLeap: 7
    },
    post_sludge: {
      bpm: 71,
      mode: "aeolian",
      riff: "0378c",
      gate: 0.94,
      lead: "germanium_fuzz_guitar",
      comp: "highgain_4x12_metal",
      bass: "fuzz_garage_bass",
      era: "modern",
      maxLeap: 6
    },
    power_metal_u_s_style: {
      bpm: 161,
      mode: "aeolian",
      riff: "0234678abcef",
      gate: 0.81,
      lead: "electric_guitar_lead",
      comp: "highgain_4x12_metal",
      bass: "pick_rock_bass",
      era: "glass",
      maxLeap: 12
    },
    powerviolence: {
      bpm: 204,
      mode: "min_pentatonic",
      riff: "012345789abc",
      gate: 0.29,
      lead: "germanium_fuzz_guitar",
      comp: "muted",
      bass: "pick_rock_bass",
      era: "war",
      maxLeap: 4
    },
    rap_metal: {
      bpm: 101,
      mode: "phrygian",
      riff: "0168acf",
      gate: 0.41,
      lead: "highgain_4x12_metal",
      comp: "muted",
      bass: "slap_funk_bass",
      era: "war",
      maxLeap: 5
    },
    sludge_metal_u_s_south: {
      bpm: 74,
      mode: "blues_hex",
      riff: "038abe",
      gate: 0.91,
      lead: "germanium_fuzz_guitar",
      comp: "highgain_4x12_metal",
      bass: "fuzz_garage_bass",
      era: "war",
      maxLeap: 6
    },
    southern_metal: {
      bpm: 109,
      mode: "blues_hex",
      riff: "035689cd",
      gate: 0.71,
      lead: "electric_guitar_lead",
      comp: "germanium_fuzz_guitar",
      bass: "pick_rock_bass",
      era: "war",
      maxLeap: 7
    },
    speed_metal_u_s_wave: {
      bpm: 194,
      mode: "aeolian",
      riff: "012346789bcef",
      gate: 0.52,
      lead: "highgain_4x12_metal",
      comp: "highgain_4x12_metal",
      bass: "pick_rock_bass",
      era: "glass",
      maxLeap: 9
    },
    stoner_metal: {
      bpm: 83,
      mode: "min_pentatonic",
      riff: "03589cd",
      gate: 0.96,
      lead: "germanium_fuzz_guitar",
      comp: "highgain_4x12_metal",
      bass: "fuzz_garage_bass",
      era: "war",
      maxLeap: 5
    },
    symphonic_deathcore_u_s_wave: {
      bpm: 152,
      mode: "phrygian",
      riff: "02368acdf",
      gate: 0.38,
      lead: "choir_formant_pad",
      comp: "highgain_4x12_metal",
      bass: "sub_808_booming",
      era: "modern",
      maxLeap: 10
    },
    technical_death_metal_u_s_wave: {
      bpm: 182,
      mode: "phrygian",
      riff: "0124568abdef",
      gate: 0.44,
      lead: "highgain_4x12_metal",
      comp: "muted",
      bass: "finger_electric_bass",
      era: "modern",
      maxLeap: 11
    },
    thrash_metal: {
      bpm: 188,
      mode: "phrygian",
      riff: "012346789abcef",
      gate: 0.43,
      lead: "highgain_4x12_metal",
      comp: "highgain_4x12_metal",
      bass: "pick_rock_bass",
      era: "glass",
      maxLeap: 7
    }
  };

  // src/genres/parts.js
  var at = (n, low) => low + ((n - low) % 12 + 12) % 12;
  var sort = (a, b) => a.step8 - b.step8;
  var bassNotes = (sec, bar, slots3, intervals3, gate = 0.84) => {
    const w = sec.eighthsPerBar, root = at(sec.chords[bar][0], 29);
    for (const [j, t] of slots3.entries()) {
      const duration8 = ((slots3[j + 1] ?? w) - t) * gate;
      sec.bassEvents.push({ step8: bar * w + t, duration8, midi: root + intervals3[j % intervals3.length], velocity: j ? 0.254 : 0.324 });
    }
  };
  function chordShape(chord2, rule) {
    const root = at(chord2[0], 40);
    const degrees = chord2.map((n) => (n - chord2[0] + 12) % 12);
    const third = degrees.includes(3) ? 3 : 4;
    const fifth = degrees.includes(6) ? 6 : degrees.includes(8) && !degrees.includes(7) ? 8 : 7;
    const seventh = degrees.includes(11) ? 11 : 10;
    if (rule === "quartal") return [root + 12, root + 17, root + 22];
    if (rule === "drone") return [root, root + 7, root + 12];
    if (rule === "extensions") return [root + third + 12, root + seventh, root + 14, root + 21].sort((a, b) => a - b);
    return [root, root + third, root + fifth, root + 12];
  }
  function compFigure(sec, rule, bar) {
    const chord2 = sec.chords[bar], c = chordShape(chord2, rule), w = sec.eighthsPerBar;
    const send = (t, notes, len, v, mute = false, up = false) => {
      sec.compEvents.push({
        step8: bar * w + t,
        chordMidis: notes,
        duration8: Math.min(w - t, len),
        velocity: v,
        strumMs: rule === "strum" ? 17 : 3,
        muted: mute,
        upstroke: up
      });
    };
    const treble = c.slice(1).map((n) => n + 12);
    if (w === 12 || w === 6) {
      const third = c[1] - c[0];
      for (let beat2 = 0; beat2 < w / 3; beat2++) {
        const t = beat2 * 3;
        if (rule === "barrelhouse") {
          const n = c[0] + [0, third, 7, 9][beat2];
          send(t, [n, n + 12], 1.6, 0.196);
          send(t + 2, treble.slice(0, 2), 0.76, 0.158);
        } else if (rule === "slow_blues_12_8" || rule === "boogie") {
          send(t, [c[0], c[2]], 1.8, 0.197, true);
          send(t + 2, [c[0], c[0] + (beat2 % 2 ? 10 : 9)], 0.69, 0.161, true);
        } else if (rule === "gospel_sway") {
          send(t, c.slice(1), 1.72, 0.16);
          send(t + 2, treble.slice(0, 2), 0.71, 0.135);
        } else {
          for (let i = 0; i < 3; i++) send(t + i, c.slice(1), 0.81, i ? 0.11 : 0.167);
        }
      }
      return;
    }
    switch (rule) {
      case "skank":
        for (const t of [1, 3, 5, 7]) send(t, treble, 0.46, 0.22, true, true);
        break;
      case "polka":
      case "tejano":
        for (const t of rule === "polka" ? [2, 6] : [1, 3, 4.5, 7]) send(t, c.slice(1), 0.63, 0.21, false, true);
        break;
      case "montuno":
        for (const [j, t] of (bar % 2 ? [0, 1.5, 3, 5, 7] : [0, 2, 3, 4.5, 6.5]).entries())
          send(t, j % 2 ? [c[1] + 12, c[2] + 12] : [c[0] + 12, c[0] + 24], 0.8, 0.2);
        break;
      case "triplets":
        for (let i = 0; i < 12; i++) send(i * 2 / 3, c.slice(1), 0.55, i % 3 ? 0.121 : 0.18);
        break;
      case "barrelhouse":
        for (let i = 0; i < 8; i++) {
          const low = c[0] + [0, 4, 7, 9, 10, 9, 7, 4][i];
          send(i, [low, low + 12], 0.69, i % 2 ? 0.15 : 0.202);
        }
        break;
      case "fingerstyle":
      case "twoHands":
        for (let i = 0; i < 4; i++) {
          send(i * 2, [i % 2 ? c[2] : c[0]], 1.45, i % 2 ? 0.145 : 0.204);
          if (rule === "twoHands") send(i * 2 + (i % 2 ? 0.5 : 0), treble.slice(0, 2), 1.45, 0.139);
          else send(i * 2 + (bar % 2 && i === 1 ? 0.5 : 1), [treble[(i + bar) % 3]], 0.96, 0.169);
        }
        break;
      case "breakdown":
        for (const t of [0, 1.5, 4, 7]) send(t, [c[0] - 5, c[0] + 2], t === 4 ? 1.55 : 0.59, 0.264, true);
        break;
    }
  }
  var fixed = /* @__PURE__ */ new Set(["polka", "tejano", "skank", "montuno", "triplets", "barrelhouse", "fingerstyle", "twoHands"]);
  function phraseParts(sec, spec, profile, family) {
    const id = spec.genreId, config = sections[family], w = sec.eighthsPerBar;
    const verse = sec.key === "verse", rise = sec.key === "chorus", bridge = sec.key === "bridge";
    let rule = profile.gestures.comp;
    const breakdown = rule === "breakdown" && (bridge || sec.key === "solo" || sec.texture === "breakdown");
    if (rule === "breakdown" && !breakdown) rule = "chug";
    if (rule === "contrast") rule = verse ? "jangle" : "power";
    const current = !(spec.blueprintVersion <= 25);
    const compound = current && (spec.meter === "6/8" || spec.meter === "12/8") && ["triplets", "gospel_sway", "slow_blues_12_8", "boogie", "barrelhouse"].includes(rule);
    if (compound || w === 8 && (fixed.has(rule) || breakdown)) {
      sec.preserveComp = true;
      sec.compEvents = [];
      for (let b = 0; b < sec.bars; b++) compFigure(sec, rule, b);
    }
    if (compound) {
      sec.bassEvents = [];
      const beats = Array.from({ length: w / 3 }, (_, i) => i * 3);
      for (let b = 0; b < sec.bars; b++) {
        const [root, third] = chordShape(sec.chords[b], rule);
        const walk = rule === "barrelhouse" || rule === "boogie" || rule === "slow_blues_12_8";
        bassNotes(sec, b, beats, walk ? [0, third - root, 7, 9] : [0, 7], 0.85);
      }
      for (const e of [...sec.bassEvents, ...sec.compEvents]) e.unswung = true;
    }
    if (w === 8 && (rule === "skank" || rule === "polka" || rule === "tejano" || breakdown)) {
      sec.bassEvents = [];
      for (let b = 0; b < sec.bars; b++) {
        if (rule === "skank") {
          const chord2 = sec.chords[b], shape = chordShape(chord2, rule), third = shape[1] - shape[0];
          const next = sec.chords[(b + 1) % sec.bars][0];
          const target = at(next, 29) - at(chord2[0], 29);
          const approach2 = target + (target <= 0 ? 1 : -1);
          bassNotes(sec, b, [0, 2, 4, 6], [0, third, 7, [0, third, 7].includes(approach2) ? target + 1 : approach2]);
        } else if (rule === "polka") bassNotes(sec, b, [0, 4], [0, 7], 0.6);
        else if (rule === "tejano") bassNotes(sec, b, [0, 3, 4, 6.5], [0, 7, 0, 12]);
        else bassNotes(sec, b, [0, 1.5, 4, 7], [-5], 0.69);
      }
    }
    if (rule === "scratch") {
      const occupied = new Set(sec.compEvents.map((e) => e.step8));
      for (let t = 0.5; t < sec.gridEighths; t += 2) {
        if (occupied.has(t) || spec.tempoBand === "slow" && t % 4 > 2) continue;
        const c = chordShape(sec.chords[Math.floor(t / w)], rule);
        sec.compEvents.push({
          step8: t,
          chordMidis: [c[2] + 12],
          duration8: 0.16,
          velocity: 0.083,
          strumMs: 1,
          muted: true,
          ghost: true,
          upstroke: true
        });
      }
      sec.compEvents.sort(sort);
    }
    for (const [i, e] of sec.compEvents.entries()) {
      const c = chordShape(sec.chords[Math.floor(e.step8 / w)], rule);
      if (rule === "extensions" || rule === "quartal" || rule === "drone") e.chordMidis = c;
      if (rule === "power") e.chordMidis = [c[0], c[0] + 7, c[0] + 12];
      if (rule === "jangle") {
        const note2 = [0, 2, 1, 3, 2, 1][i % 6];
        e.chordMidis = [c[note2] + (note2 === 0 ? 0 : 12)];
        e.duration8 = Math.min(w - e.step8 % w, Math.max(1.31, e.duration8));
        e.strumMs = 2;
      }
      if (rule === "chug") {
        const root = c[0] - (/death|nu_metal|groove_metal|sludge|metalcore/.test(id) ? 5 : 0);
        e.muted = e.step8 % 4 !== 0;
        e.chordMidis = e.muted ? [root] : [root, root + 7];
        e.upstroke = false;
        e.strumMs = 2;
        e.duration8 *= e.muted ? 0.82 : 1.08;
      }
      if (rule === "swells") {
        e.chordMidis = c.slice(1);
        e.swell = true;
        e.strumMs = 4;
        e.duration8 = Math.min(sec.gridEighths - e.step8, (sec.compEvents[i + 1]?.step8 ?? sec.gridEighths) - e.step8) * 0.96;
      }
      if (rule === "scratch" || rule === "slice") {
        e.muted = true;
        e.duration8 = Math.min(0.47, e.duration8);
      }
      if (rule === "strum") {
        e.chordMidis = c;
        e.strumMs = 16;
        e.upstroke = !!(i % 2);
      }
    }
    if (rule === "tremolo") {
      sec.tremolo = true;
      sec.leadEvents = sec.leadEvents.flatMap((e) => {
        const n = Math.max(1, Math.round(e.duration8 * 2));
        return Array.from({ length: n }, (_, j) => ({
          ...e,
          step8: e.step8 + j * e.duration8 / n,
          duration8: e.duration8 * 0.84 / n,
          velocity: e.velocity * (j % 2 ? 0.79 : 1),
          pick: false
        }));
      });
    }
    if (current) {
      const floor = family === "metal" && breakdown ? 24 : 28;
      for (const e of sec.bassEvents) {
        e.midi = Math.max(floor, e.midi);
        if (e.prevMidi != null) e.prevMidi = Math.max(floor, e.prevMidi);
      }
    }
    if (config.straightBass) for (const e of sec.bassEvents) e.unswung = true;
    if (rule === "triplets") for (const e of sec.compEvents) e.unswung = true;
    if (config.snare) {
      for (const e of sec.drumEvents) if (["snare", "rim", "clap"].includes(e.type)) e.pocketMs = config.snare;
    }
    if (profile.gestures.comp === "contrast") {
      for (const field of ["bassEvents", "drumEvents", "compEvents", "leadEvents"])
        for (const e of sec[field]) e.velocity *= verse ? field === "compEvents" ? 0.48 : 0.71 : rise ? 1.19 : 1;
      if (verse) sec.drumEvents = sec.drumEvents.filter((e) => !e.ghost && e.type !== "crash" && e.step8 % 1 === 0);
    }
    const electronic = ["house", "breaks", "techno", "electro"].includes(family);
    if (electronic && bridge) {
      sec.texture = "build";
      const entry = sec.gridEighths / 2;
      sec.bassEvents = sec.bassEvents.filter((e) => e.step8 >= entry);
      sec.drumEvents = sec.drumEvents.filter((e) => e.type !== "kick" || e.step8 >= entry);
      for (let t = sec.gridEighths - w; t < sec.gridEighths; t += 0.5)
        sec.drumEvents.push({ step8: t, type: "snare", velocity: 0.12 + 0.2 * (t - sec.gridEighths + w) / w });
      sec.drumEvents.sort(sort);
    }
    if (electronic && rise) {
      sec.texture = "drop";
      for (const e of sec.compEvents) if (e.step8 % 2 === 0) e.velocity *= 0.68;
    }
    if (breakdown) {
      sec.texture = "breakdown";
      sec.leadEvents = sec.leadEvents.filter((e) => e.step8 % w < w / 2);
    }
    if (["clave", "tex", "interlock", "dembow"].includes(profile.gestures.drums) && w === 8) {
      const interlock = profile.gestures.drums === "interlock";
      for (let b = 0; b < sec.bars; b++) {
        const row = b % 2 ? [2, 4] : [0, 3, 6];
        for (const t of row) sec.drumEvents.push({ step8: b * w + t, type: "claves", velocity: 0.22 });
        for (const t of interlock ? [0.5, 2.5, 5, 7] : [1.5, 4.5, 7])
          sec.drumEvents.push({ step8: b * w + t, type: t < 4 ? "conga_high" : "conga_low", velocity: 0.239 });
      }
      sec.drumEvents.sort(sort);
    }
    if (w === 8 && ["garage", "rock", "country", "punk", "twang", "indie"].includes(family) && !["skank", "montuno", "barrelhouse"].includes(rule) && spec.tempoBand === "slow") {
      sec.bassEvents = sec.bassEvents.filter((e) => e.step8 % 4 === 0 || e.step8 % w === 3 || e.step8 % 32 >= 30);
      for (const [j, e] of sec.bassEvents.entries()) e.duration8 = Math.min(3.4, (sec.bassEvents[j + 1]?.step8 ?? sec.gridEighths) - e.step8) * 0.88;
    }
  }

  // src/banks.js
  var roots2 = "roots_acoustic";
  var guitar = "heavy_vintage_guitars";
  var world = "world_brass_keys";
  var synth = "electronic_bass_synths";
  var machines = "vintage_drum_machines";
  var specialistBanks = {
    wurlitzer: ["electric_pianos", 4, "rhodes_electric_piano", "Wurlitzer EP200", 33, 96, "lead", 65],
    pianet: ["electric_pianos", 5, "rhodes_electric_piano", "Pianet T", 29, 88, "lead", 65],
    cp80: ["electric_pianos", 2, "grand", "CP80 Grand", 21, 108, "lead", 65],
    archtop: ["archtop_mic", 25, "acoustic_plucked_string", "Archtop Acoustic", 37, 84, "lead", 65],
    livingPiano: ["upright_kw", 0, "grand", "Living Room Piano", 21, 108, "lead", 65],
    spanish: ["classical_acoustic", 24, "nylon", "Spanish Acoustic", 40, 84, "lead", 65],
    fingerYR: ["electric_yr", 33, null, "Finger Electric", 28, 60, "bass", 65],
    pickYR: ["electric_yr", 34, null, "Pick Electric", 28, 60, "bass", 65],
    honk: ["tenor_honk", 66, "brass_sax_lead", "Tenor Honk", 44, 88, "lead", 66],
    alto: ["solo_saxes", 65, "alto_sax", "MTG Alto Sax", 49, 81, "lead", 66],
    bari: ["solo_saxes", 67, "bari_sax", "MTG Baritone Sax", 36, 69, "lead", 66],
    harp: ["chicago_harp", 22, "harmonica_chicago_amp", "Hohner Special 20", 55, 96, "lead", 66],
    b3: ["b3_drawbar", 16, "hammond_b3_organ", "B3 Drawbar", 33, 98, "lead", 67],
    uprightBass: ["upright_bass", 32, null, "Upright Bass", 28, 67, "bass", 66],
    brushKit: ["brush_kit", 40, null, "Brush Kit", 35, 59, "drums", 128],
    acousticKit: ["muldjord_kit", 0, null, "Muldjord Acoustic", 35, 59, "drums", 128],
    direct: ["direct", 0, "clean_twang_guitar", "Direct electric", 35, 86],
    clean: ["clean", 0, "clean_twang_guitar", "Clean electric", 35, 86],
    jazz: ["jazz", 0, "hollow_guitar", "Jazz electric", 35, 86],
    tenor: ["tenor", 0, "brass_sax_lead", "Tenor sax", 43, 89],
    clarinet: ["clarinet", 0, "clarinet", "Clarinet", 45, 91],
    steel: ["Workshop", 25, "acoustic_plucked_string", "Modeled steel"],
    coil: ["Workshop", 27, "clean_twang_guitar", "Modeled single coil"],
    reed: ["Workshop", 66, "brass_sax_lead", "Modeled tenor"],
    air: ["Workshop", 73, "flute", "Modeled flute"],
    membraneBanjo: [roots2, 105, "banjo_5string_mylar", "Membrane Banjo", 50, 84, "lead", 64],
    mandolin: [roots2, 25, "acoustic_plucked_string", "Paired Mandolin", 55, 88, "lead", 64],
    coneSlide: [roots2, 26, "resonator_biscuit_slide", "Cone Resonator", 38, 82, "lead", 64],
    slapUpright: [roots2, 32, null, "Slap Upright", 28, 62, "bass", 64],
    dampedGain: [guitar, 30, "highgain_4x12_metal", "Damped High Gain", 33, 80, "lead", 64],
    twelveString: [guitar, 27, "clean_twang_guitar", "Twelve String", 40, 84, "lead", 64],
    dividerCombo: [guitar, 18, "vox_combo_organ", "Divider Combo", 41, 88, "lead", 64],
    reedBox: [world, 21, "accordion_reed_zydeco", "Double Reed Box", 43, 85, "lead", 64],
    brassStab: [world, 61, "brass_section", "Brass Stab", 43, 83, "lead", 64],
    brassSwell: [world, 62, "brass_section", "Brass Swell", 43, 83, "lead", 64],
    latinKit: [world, 29, null, "Latin Hand Kit", 35, 81, "drums", 128],
    ladderSaw: [synth, 38, null, "Ladder Saw", 24, 72, "bass", 64],
    ladderPulse: [synth, 39, null, "Ladder Pulse", 24, 72, "bass", 64],
    acidSaw: [synth, 40, null, "Acid Saw", 24, 72, "bass", 64],
    acidPulse: [synth, 41, null, "Acid Pulse", 24, 72, "bass", 64],
    sineSub: [synth, 42, null, "Sine Sub", 24, 72, "bass", 64],
    resonantKit: [machines, 25, null, "Resonant Analog", 35, 81, "drums", 128],
    punchKit: [machines, 26, null, "Punch Analog", 35, 81, "drums", 128],
    dryKit: [machines, 27, null, "Dry Digital", 35, 81, "drums", 128],
    choppedKit: [machines, 28, null, "12-bit Chopped", 35, 81, "drums", 128]
  };
  function patchTrack(source2, choice, id, stem) {
    const track = structuredClone(source2);
    const limits = specialistBanks[id];
    Object.assign(track.patch, choice, { presetName: choice.name ?? choice.presetName });
    for (const e of track.events) {
      if (e.type === "program") e.program = choice.program;
      if (e.type === "cc" && e.controller === 0) e.value = choice.bankMSB;
      if (e.type === "cc" && e.controller === 32) e.value = choice.bankLSB;
      if (limits && Number.isFinite(e.pitch)) {
        if (stem === "drums") {
          if (e.pitch < limits[4] || e.pitch > limits[5]) throw Error("Kit does not cover drum key " + e.pitch);
          continue;
        }
        if (stem === "bass" && source2.boundedBass) e.pitch = Math.max(limits[4], e.pitch);
        while (e.pitch < limits[4]) e.pitch += 12;
        while (e.pitch > limits[5]) e.pitch -= 12;
      }
    }
    return track;
  }
  function specialistPerformance(perf, choice, id) {
    const stem = specialistBanks[id]?.[6] || "lead";
    const tracks = structuredClone(perf.tracks);
    for (const role of Object.keys(tracks)) if (role !== stem) tracks[role].silent = true;
    tracks[stem] = patchTrack(perf.tracks[stem], choice, id, stem);
    delete tracks[stem].voices;
    tracks[stem].localOverride = true;
    return { ...perf, tracks };
  }

  // src/genres/idioms/chicago_phrases.js
  var reed = [
    [
      [[0, 0, 0.57, "slap"], [1.5, 3, 0.88, "scoop"], [3.5, 10, 1.79, "fall"]],
      [[1.5, 7, 0.57], [2.5, 6, 0.36, "scoop"], [3, 5, 0.7]]
    ],
    [
      [[0.5, 3, 1.82, "dip"], [3, 0, 0.28, "chug"]],
      [[1.5, 5, 0.49], [2, 7, 1.48, "breath"]]
    ],
    [
      [[0, 7, 0.53, "slap"], [0.5, 6, 0.32, "scoop"], [1, 5, 0.88], [2.5, 3, 2.09, "fall"]],
      [[2.5, 0, 0.61, "chug"]]
    ],
    [
      [[1, 10, 1.71, "scoop"], [3, 7, 1.94, "breath"]],
      []
    ],
    [
      [[0, 0, 0.28, "chug"], [0.5, 0, 0.24, "chug"], [2.5, 3, 0.9, "scoop"]],
      [[0.5, 10, 1.02, "dip"], [2, 7, 0.32], [3, 5, 0.82]]
    ],
    [
      [[0.5, 7, 0.32], [1, 10, 0.87, "dip"], [2.5, 12, 1.72, "breath"]],
      [],
      [[1.5, 7, 0.45, "slap"], [2, 5, 0.34], [2.5, 3, 1.2, "fall"]],
      [[0.5, 0, 0.42, "chug"], [2, 0, 1.42, "breath"]]
    ]
  ];
  var strings = [
    [
      [[0.5, 3, 0.87, "blue3"], [2, 5, 0.36], [2.5, 7, 2.27, "hold"]],
      [[1.5, 10, 0.43], [2, 7, 0.37], [2.5, 3, 0.93, "blue3"]]
    ],
    [
      [[0, 3, 0.66, "blue3"], [1.5, 0, 0.7], [3.5, 12, 2.56, "hold"]],
      []
    ],
    [
      [[1, 7, 0.37, "slide"], [1.5, 10, 0.33], [2, 12, 1.12, "hold"]],
      [[1.5, 15, 0.67, "blue3"], [2.5, 12, 1.12]]
    ],
    [
      [[0, 5, 1.22, "slide"], [2, 3, 0.78, "blue3"]],
      [[0.5, 0, 0.37], [1.5, 3, 0.39], [2, 7, 1.74, "hold"]]
    ],
    [
      [[0.5, 10, 0.4, "slide"], [1, 12, 1.17], [3, 15, 1.74, "blue3"]],
      [[1, 12, 0.86], [2.5, 7, 0.53], [3.5, 3, 1.09, "blue3"]]
    ],
    [
      [[1.5, 3, 0.7, "blue3"], [3.5, 7, 2.76, "hold"]],
      [],
      [[0, 12, 0.63], [1, 10, 0.42], [1.5, 7, 1.1, "slide"]],
      [[1.5, 5, 0.47], [2, 3, 0.67, "blue3"], [3.5, 0, 0.55]]
    ]
  ];
  function drawNote({ lead, spec, random }, voice3, home, t, n, len, gesture) {
    const bite = gesture === "slap", chug = gesture === "chug";
    const vib = gesture === "breath" && len * spec.beatUnit >= 2;
    const detail = { harpVib: vib };
    const v = vib ? 0.337 : chug ? 0.19 : bite ? 0.267 : 0.217 + random() * 0.052;
    let bend = 0;
    if (chug || bite || gesture === "split") {
      const other = n === 7 ? 10 : n === 0 && bite ? 3 : 7;
      detail.dyad = [home + other];
      detail.dyadMs = bite ? Math.floor(42 + random() * 25) : Math.round(len * 53e3 / spec.bpm);
    } else if (["scoop", "dip", "fall"].includes(gesture) && [3, 6, 10].includes(n)) {
      detail.bendShape = gesture;
      detail.bendMs = gesture === "scoop" && len > 1.25 && spec.bpm < 100 ? Math.round(191 + random() * 75) : Math.round(61 + random() * 45);
      bend = gesture === "scoop" ? -1 - random() * (n === 3 ? 0.87 : 0.38) : gesture === "dip" ? -0.85 : -1.23;
    }
    lead(t, home + n, len, v, bend, 0, voice3, detail);
  }
  function pluck({ lead, random }, voice3, home, t, n, len, gesture) {
    const detail = { pick: true };
    let bend = 0, v = 0.215 + random() * 0.058;
    if (gesture === "hold") {
      bend = -2;
      v = 0.35;
      Object.assign(detail, { bendShape: "hold", bendMs: Math.round(182 + random() * 64), rake: true });
    } else if (gesture === "blue3") {
      bend = 0.35 + random() * 0.15;
      Object.assign(detail, { bendShape: "blue3", bendMs: Math.round(100 + random() * 66) });
    } else if (gesture === "slide") {
      bend = -1 - random() * 0.9;
      Object.assign(detail, { bendShape: "slide", bendMs: 77 });
    }
    if (len > 0.78) detail.vibratoHz = 5.8 + random() * 0.7;
    lead(t, home + n, len, v, bend, len > 0.78 ? gesture === "hold" ? 0.201 : 0.106 : 0, voice3, detail);
  }
  function speak(barData, plan) {
    const { bar, sec, spec, at: at3, tonic, off, beats, lead, final, random } = barData;
    const { west, swamp, stop, solo, response, trade, roll, handoff } = plan;
    const guitar2 = west ? !response : response;
    const voice3 = response ? west ? "harp" : "direct" : null;
    const root = at3(tonic, guitar2 ? west ? 57 : 50 : 55);
    const beat2 = (t) => t % 1 === 0.5 ? t - 0.5 + off : t;
    const previous2 = sec.leadEvents.at(-1);
    const handoffBeat = previous2 && (previous2.responseVoice ?? null) !== voice3 ? (previous2.step8 + previous2.duration8 - bar * sec.eighthsPerBar) / spec.beatUnit : 0;
    function play(t, n, len, gesture) {
      if (beat2(t) >= beats || beat2(t) < handoffBeat) return;
      (guitar2 ? pluck : drawNote)(barData, voice3, root, beat2(t), n, len, gesture);
    }
    if (final) {
      const start2 = Math.max(0, handoffBeat);
      play(start2, guitar2 ? 12 : 0, beats - start2 - 0.18, guitar2 ? "slide" : "breath");
      return;
    }
    if (stop) {
      play(0, 0, 0.53, guitar2 ? null : "slap");
      play(1, 7, 0.47);
      play(2.5, 3, 0.81, guitar2 ? "blue3" : "scoop");
      play(3.5, guitar2 ? 7 : 10, 1.56, guitar2 ? "hold" : "fall");
      return;
    }
    if (west && guitar2 && bar === 0) {
      play(0, 3, 0.91, "blue3");
      const climb = random() < 0.5 && root <= 64;
      if (climb) play(2.5, 10, 0.48, "slide");
      play(3.5, climb ? 19 : 12, 2.56, "hold");
      return;
    }
    if (west && guitar2 && (bar === 1 || bar === 8)) {
      const low = at3(barData.root, 48);
      const start2 = bar === 1 ? 2 : 0;
      lead(start2, low + 14, 0.62, 0.205, -1, 0, voice3, {
        bendShape: "slide",
        bendMs: 75,
        dyad: [low + barData.third, low + 10],
        dyadMs: Math.round(0.56 * 6e4 / spec.bpm)
      });
      if (bar === 8) play(3.5, 12, 2.47, "hold");
      return;
    }
    if (bar === 5 && !solo) return;
    if (!guitar2 && bar === 4 && barData.root === (tonic + 5) % 12 && random() < 0.63) {
      play(1.5, 3, 0.78, "split");
      play(3.5, 10, 1.73, "fall");
      return;
    }
    if (swamp && !guitar2 && bar % 4 === 0) {
      play(bar === 0 || random() < 0.54 ? 0.5 : 0, 0, 0.31, "chug");
      if (random() < 0.56) play(1.5, 0, 0.32, "chug");
      const colour = random();
      if (colour < 0.39) play(2.5, 3, 1.75, "dip");
      else if (colour < 0.64) play(3, 10, 1.65, "fall");
      else play(2.5, 7, 1.87, "breath");
      return;
    }
    if (swamp && guitar2 && bar % 2 === 0) {
      play(random() < 0.73 ? 1.5 : 0.5, 3, 0.76, "blue3");
      if (random() < 0.56) play(3.5, 7, 1.26, "slide");
      return;
    }
    if ((bar === 7 && !handoff || bar === 3 && !guitar2 && random() < 0.5) && beats >= 4) {
      if (!swamp) play(0.5, guitar2 ? 3 : 7, 0.84, guitar2 ? "blue3" : "slap");
      const count = random() < 0.5 ? 4 : 6, span = count === 4 ? 1 : 2;
      const pair = random() < 0.5 ? [7, 10] : [3, 5];
      for (let i = 0; i < count; i++) {
        lead(4 - span + i * span / count, at3(tonic, 55) + pair[i % 2], 0.92 * span / count, i % 2 ? 0.196 : 0.253, 0, 0, west ? "harp" : null, { unswung: true });
      }
      return;
    }
    if (guitar2 && bar % 4 === 3 && beats >= 4 && (!swamp || solo && random() < 0.34)) {
      const arrival = random() < 0.5 ? 7 : 12;
      play(0.5, arrival, 1.21, "hold");
      const notes = arrival === 7 ? [7, 5, 3] : [12, 10, 7];
      notes.forEach((n, i) => lead(
        2 + i / 3,
        root + n,
        0.302,
        0.226,
        -1.21,
        0,
        voice3,
        { bendShape: "slide", bendMs: 66, pick: i === 0, unswung: true }
      ));
      play(3, 0, 0.83);
      return;
    }
    const pool = guitar2 ? strings : reed;
    const lane = (i) => roll("phrase/" + sec.index + "/" + i + "/" + (guitar2 ? "guitar" : "harp"));
    const block = Math.floor(bar / 4);
    const long = (trade === 4 || handoff) && lane("long" + block) < 0.48;
    const start = Math.floor(lane("opening") * 5), stride = 1 + Math.floor(lane("order") * 4);
    const index = long ? pool.length - 1 : (start + Math.floor(bar / 2) * stride) % 5;
    const row = pool[index][bar % (long ? 4 : 2)];
    for (const [t, n, len, gesture] of row) {
      if (swamp && row.length > 1 && t >= 2 && gesture !== "breath") continue;
      if ((sec.stopBars?.includes(bar - 1) || west && bar === 9) && t < 1.5) continue;
      play(t, n, len, gesture);
    }
  }

  // src/genres/idioms/chicago_blues.js
  function turnaround({ comp: comp2, base, tonic, at: at3, bar, off, sec, third, beats, random }, ascending) {
    const floor = at3(tonic, 40), pedal = floor + 24;
    if (bar === 10) {
      const walk = ascending ? [12, 14, 16, 17] : [12, 10, 9, 8];
      walk.forEach((n, j) => comp2(j, [floor + n, pedal], j === 3 ? 0.49 : 0.8, 0.182, { strumMs: 5 }));
      if (sec.tokens[11] !== "5:7") comp2(3 + off, [floor + (ascending ? 19 : 7), pedal], 0.3, 0.186);
    } else {
      const bass2 = base + 12;
      comp2(0, [floor + (ascending ? 19 : 7), pedal], 1.29, 0.204, { strumMs: 8 });
      comp2(1 + off, [bass2 + third, bass2 + 10, bass2 + 14], 0.49, 0.21, { upstroke: true, slideFrom: -1, slideMs: 68 });
      if (random() < 0.61) comp2(beats - 1, [bass2, bass2 + 7], 0.49, 0.16, { muted: true });
    }
  }
  function backing(data, plan) {
    const { bar, root, tonic, at: at3, body, third, fifth, base, next, off, beats, pulse, hit: hit2, bass: bass2, comp: comp2, final, random } = data;
    const { stop, west, swamp, vamp, solo, roll } = plan;
    const turn2 = !west && !swamp && !vamp && bar >= 10 && beats >= 4 && !final;
    const rise = roll("turnaround/" + data.sec.index) < 0.36;
    const reach = bar % 4 === 2 || random() < 0.46;
    const shell = !swamp && !west && root !== tonic && (bar === 4 || bar === 8 || random() < 0.63);
    const bright = solo ? 0.165 : 0.196;
    pulse((j) => {
      if (stop && j >= 2 || final && j > 0) return;
      const down = j % 2 === 0;
      if (down) hit2(j, "kick", swamp ? 0.227 : west ? 0.327 : 0.382);
      else hit2(j, swamp ? "rim" : "snare", swamp ? 0.233 : west ? 0.342 : 0.416);
      if (final) {
        bass2(j, base, beats - 0.2, 0.338);
        comp2(j, west ? body : [base + 12, base + 19, base + 24], beats - 0.19, 0.202, { strumMs: 17 });
        return;
      }
      if (stop) {
        bass2(j, base + (j ? fifth : 0), 0.47, 0.358);
        comp2(j, [base + 12, base + 19], 0.42, 0.231, { muted: true, strumMs: 7 });
        return;
      }
      if (swamp) {
        if (down) {
          bass2(j, base + (j ? fifth : 0), 1.52, 0.325);
          hit2(j, "ride", 0.138);
          comp2(j + off, [base + 12, base + 19], 0.38, 0.162, { muted: true, upstroke: true });
        } else if (random() < 0.42) hit2(j + off, "rim", 0.119);
        return;
      }
      hit2(j, "ride", down ? 0.231 : 0.192);
      if (!down || !west && random() < 0.51) hit2(j + off, "ride", 0.146);
      const walk = [0, third, fifth, west ? 10 : 9];
      const move = bar % 4 === 3 && j === 3 && base !== next;
      const target = move ? next + Math.sign(base - next) : base + walk[j % 4];
      bass2(j, target, down ? 0.98 : 0.84, down ? 0.343 : 0.292);
      if (west) {
        if (j === 0) comp2(j, body, bar % 4 === 0 ? 2.36 : 1.63, 0.149, { strumMs: 18 });
        else if (j === 2) comp2(j + off, body.slice(1), 1.13, 0.137, { strumMs: 4 });
        if (bar === 5 && j === 3) comp2(j + off, [at3(root + third, 61)], 0.27, 0.182);
      } else if (!turn2) {
        const low = base + 12;
        if (shell && j === 0) {
          comp2(j, [low + third, low + 10, low + 14], 0.78, 0.216, { strumMs: 7, slideFrom: -1, slideMs: 76 });
          return;
        }
        const top = down ? reach && j === 2 ? 10 : 7 : 9;
        const dyad = [low, low + top];
        comp2(j, dyad, down ? 0.68 : 0.44, down ? bright : 0.154, { muted: !down, strumMs: 6 });
        if (!down && random() < (solo ? 0.31 : 0.65)) comp2(j + off, dyad, 0.25, 0.132, { muted: true, upstroke: true });
      }
    });
    if (turn2) turnaround(data, rise);
  }
  function chicago(spec, roll) {
    const swamp = spec.flavor === "swamp", west = spec.flavor === "west_side";
    const drone = swamp || !west && roll("vamp") < 0.27;
    const trade = spec.structure === "simple" || roll("trade") < 0.57 ? 2 : 4;
    const soloHandoff = roll("handoff") < 0.48;
    const quick = roll("quick change") < 0.44;
    return {
      home: west ? "1m7" : "1:7",
      chart(key) {
        if (west) return "1m7 4m7 1m7 1m7 4m7 4m7 1m7 1m7 b6:7 5:7 1m7 5:7".split(" ");
        if (drone && key !== "solo") return ["1:7"];
        return ["1:7", quick ? "4:7" : "1:7", ..."1:7 1:7 4:7 4:7 1:7 1:7 5:7 4:7 1:7 5:7".split(" ")];
      },
      play(data) {
        const { sec, bar, final } = data;
        const solo = sec.key === "solo", handoff = solo && soloHandoff;
        const response = !final && (handoff || Math.floor(bar / trade) % 2 === 1);
        const stop = !final && !swamp && !west && !solo && (bar === 3 || bar === 9 && roll("stop/" + sec.index) < 0.48);
        if (stop) (sec.stopBars ??= []).push(bar);
        const plan = { solo, west, swamp, vamp: drone && !solo, roll, trade, handoff, response, stop };
        backing(data, plan);
        speak(data, plan);
      }
    };
  }

  // src/genres/idioms/jump_blues.js
  function jump(spec, roll) {
    const piano2 = spec.flavor === "boogie";
    const aaba = roll("form") < 0.42;
    return {
      home: "1:6",
      ...aaba ? { keys: ["verse", "verse", "bridge", "verse", "solo", "chorus"], bars: [8, 8, 8, 8, 8, 8] } : {},
      chart(key) {
        if (key === "bridge") return "3:7 3:7 6:7 6:7 2:7 2:7 5:7 5:7".split(" ");
        if (aaba) return "1:6 6:7 2m7 5:7 4:7 b5dim 1:6 5:7".split(" ");
        return ["1:7", roll("quick") < 0.4 ? "4:7" : "1:7", ..."1:7 1:7 4:7 4:7 1:6 6:7 2m7 5:7 1:6 5:7".split(" ")];
      },
      play({ bar, sec, random, motif, root, third, fifth, base, next, off, beats, pulse, hit: hit2, bass: bass2, comp: comp2, lead, at: at3, answer, final }) {
        const shout = sec.key === "chorus", solo = ["bridge", "solo"].includes(sec.key);
        const honk = solo || bar % 4 === 2 || !piano2 && bar % 4 === 0;
        const pianoTurn = piano2 && (bar % 4 === 1 || bar % 4 === 3);
        const low = at3(root, 35);
        const sixth = third === 3 ? 8 : 9;
        const line = answer ? [0, third, fifth, sixth] : [0, fifth, sixth, fifth];
        const skip = answer ? [fifth, third + 2, 10, third] : [12, third, 10, third];
        const sax = at3(root, 48), brass = at3(root, 55);
        const punches = shout && bar >= sec.bars - 4 && !final;
        const pianoSolo = solo && (piano2 ? bar % 4 === 1 : bar % 4 === 3);
        const shell = [third, sec.tokens[bar].endsWith(":6") ? sixth : 10, 14].map((n) => at3(root + n, 55)).sort((x, y) => x - y);
        const stab = (t) => comp2(t, shell, 0.31, 0.19, { targetVelocity: (piano2 ? 84 : 69) + (shout ? 6 : 0), strumMs: 4 });
        pulse((j) => {
          if (final && j > 0) return;
          const back = j % 2 === 1;
          const lift = shout ? 4 : 0;
          const ride = back ? 86 + lift : 64 + lift;
          hit2(j, "ride", 0.24, { targetVelocity: ride, jitterMs: 2 });
          if (back) {
            hit2(j, "pedal_hat", 0.26, { targetVelocity: 86 + lift });
            hit2(j, "snare", 0.409, { targetVelocity: 108 + lift + Math.floor(random() * 4) });
            if (!final) {
              hit2(j + off, "ride", 0.19, { targetVelocity: Math.round(ride * 0.75), pocketMs: 11, jitterMs: 1.5 });
              if (random() < (answer ? 0.68 : 0.38))
                hit2(j + off, "snare", 0.16, { targetVelocity: 41, ghost: true, pocketMs: 7 });
            }
          } else hit2(j, "kick", 0.287);
          if (!final && j === 3 && answer) hit2(j + off, "kick", 0.206);
          const step = line[j % 4];
          const turn2 = j === 3 && answer && base !== next;
          const pop = !turn2 && back && random() < (shout ? 0.34 : 0.16);
          const walk = turn2 ? next + Math.sign(base - next) : base + step + (pop ? 12 : 0);
          const pickup = back && j + off < beats && random() < (answer ? 0.36 : 0.19);
          bass2(
            j,
            walk,
            final ? beats - 0.28 : pickup ? 0.47 : 0.76 + 0.08 * random(),
            0.33,
            { targetVelocity: pop ? 110 : back ? 98 : 87, jitterMs: 1.5 }
          );
          if (pickup) bass2(
            j + off,
            j === 3 ? next + 1 : base + step,
            0.14,
            0.15,
            { targetVelocity: 50, muted: true }
          );
          const lh = low + step, hand = { laybackMs: 5.5, jitterMs: 1 };
          comp2(j, j === 0 ? [lh, lh + 12] : [lh], 0.45, piano2 ? 0.218 : 0.164, hand);
          if (!final && !(pianoSolo && j >= 2))
            comp2(j + off, [low + skip[j % 4]], 0.31, piano2 ? 0.178 : 0.143, hand);
          if (final) comp2(0, shell, beats - 0.23, 0.18, { strumMs: 9 });
          else if (j === 1 && (answer || shout || piano2) || j === 3 && !pianoSolo && !pianoTurn) stab(j === 1 ? j + off : j);
        });
        if (pianoSolo && !final) {
          const top = at3(root + fifth, 59);
          for (let k = 0; k < 8; k++) comp2(
            2 + k / 4,
            [top + k % 2 * 12],
            0.21,
            0.18,
            { unswung: true, targetVelocity: (k % 2 ? 84 : 75) - k }
          );
          lead(0, sax + third, 0.66, 0.244, -0.57);
          lead(1, sax + 7, 0.52, 0.282, -0.8);
          return;
        }
        if (punches) {
          const riff2 = answer ? [[off, fifth], [1 + off, third], [3, 0]] : [[1 + off, third], [3, fifth]];
          for (const [t, n] of riff2) {
            if (t >= beats) continue;
            const note2 = at3(root + n, 53);
            lead(t, note2, 0.35, 0.319, -0.51, 0, "honk", { pocketMs: 4 });
            lead(t, note2, 0.35, 0.238, 0, 0, "brassStab", { pocketMs: 4 });
          }
          return;
        }
        if (final) {
          lead(0, sax + 12, beats - 0.28, 0.321, -0.49, 0.096);
          return;
        }
        if (honk || shout) {
          const lowRoot = at3(root, 44);
          const note2 = lowRoot + (motif("honk") < 0.59 ? 10 : 7);
          const bark = (t, pitch, accent, bend) => lead(
            t,
            pitch,
            accent ? 0.48 : 0.28,
            accent ? 0.372 : 0.246,
            bend,
            0,
            "honk"
          );
          if (answer) {
            bark(0, note2, true, -0.87);
            bark(1, note2, true, -0.39);
            bark(1 + off, note2, false, -0.17);
            if (bar % 4 === 3) lead(2, note2 + 12, 1.53, 0.334, -1.42, 0.255);
            else bark(2 + off, lowRoot + third, true, -0.63);
          } else {
            bark(0, note2, true, -1.04);
            bark(off, note2, false, -0.29);
            bark(1, note2, true, -0.58);
            if (shout || solo) bark(2, note2, true, -0.37);
            lead(2 + off, lowRoot + (motif("break") < 0.48 ? 12 : third), 1.17, 0.315, -0.97, 0.19);
          }
        } else if (!pianoTurn) {
          const n = motif("top") < 0.5 ? 12 : 9;
          lead(0, sax + third, 0.47, 0.274, -0.44);
          lead(off, sax + 7, 0.3, 0.238);
          lead(1, sax + n, 0.94, 0.288, -0.63, 0.08);
          if (random() < 0.55) lead(2 + off, sax + 7, 0.73, 0.247);
        } else {
          comp2(2, [low + 26], 0.135, 0.18);
          comp2(2.14, [low + 24 + third, low + 31], 0.38, 0.221);
          comp2(2 + off, [low + 29], 0.32, 0.199);
        }
        if (!shout && !solo && bar % 4 === 0 && random() < 0.45)
          lead(2 + off, brass + third, 1.22, 0.166, 0, 0, "brassSwell");
        if (beatHit(answer, shout, solo, bar)) {
          lead(2, brass + fifth, 0.47, shout ? 0.309 : 0.245, 0, 0, "brassStab");
          lead(3 + off, brass + third, 0.3, 0.246, 0, 0, "brassStab");
        }
      }
    };
  }
  function beatHit(answer, shout, solo, bar) {
    return shout || !solo && answer || solo && bar % 4 === 3;
  }

  // src/genres/idioms/early_rnb.js
  function pocket(ctx, gospel, stop) {
    const { sec, bar, at: at3, root, chord: chord2, third, fifth, body, base, next, off, beats, pulse, hit: hit2, bass: bass2, comp: comp2, answer, final, motif } = ctx;
    const shout = sec.key === "chorus", pedal = sec.tokens[bar] === "1/5";
    const low = pedal ? at3(root + 7, 29) : base;
    const upper = [root, root + third, chord2[3] ?? root + fifth].map((n) => at3(n, 54)).sort((a, b) => a - b);
    const rising = motif("piano") < 0.6;
    const key = (t, pitch, len, v) => comp2(t, [pitch], len, v / 460, { targetVelocity: v, unswung: true, laybackMs: 4, jitterMs: 5 });
    pulse((j) => {
      if (stop || final) {
        if (j) return;
        hit2(0, "kick", 0.37);
        bass2(0, low, stop ? 0.45 : beats - 0.2, 0.33);
        comp2(0, body, stop ? 0.48 : beats - 0.18, 0.218);
        return;
      }
      if (j % 2) {
        hit2(j, "snare", shout ? 0.408 : 0.381, { laybackMs: 16, jitterMs: 4 });
        if (shout) hit2(j, "clap", 0.302, { laybackMs: 24, jitterMs: 5 });
      } else {
        hit2(j, "kick", 0.347);
        const pitch = low + (j && !pedal ? fifth : 0);
        bass2(j, pitch, 1.4, 0.33);
        key(j, at3(pitch, 39), gospel ? 1.14 : 0.74, shout ? 69 : 62);
      }
      hit2(j, gospel ? "ride" : "hihat_closed", j % 2 ? 0.162 : 0.212);
      if (gospel || answer) hit2(j + off, gospel ? "ride" : "hihat_closed", 0.144);
      if (j === 1 && !gospel) hit2(j + off, "kick", 0.252);
      if (j === 3) bass2(j + off, next + Math.sign(low - next), 0.29, 0.229);
      if (j === 3 && answer) return;
      const lift = (shout ? 6 : 0) + (gospel ? 3 : 0) - (sec.key === "bridge" ? 7 : 0);
      const order = rising ? [0, 1, 2] : [1, 2, 0];
      for (let i = 0; i < 3; i++) {
        const tone = order[(i + j % 2) % 3];
        key(j + i / 3, upper[tone], 0.47, [59, 48, 54][i] + lift);
      }
    });
  }
  function riff({ at: at3, root, third, fifth, lead, off, motif, bar, sec }, start) {
    const r = at3(root, 55), dim = fifth === 6;
    const ninth = !dim && (bar % 4 === 1 || bar % 4 === 2 && motif("extension") < 0.5);
    const high = ninth ? 14 : 12;
    const inner = ninth ? 10 : 9;
    const shell = [r + third, r + inner];
    const count = 2 + Math.floor(3 * motif("length"));
    const climb = motif("direction") < 0.5;
    const shout = sec.key === "chorus";
    const punch = bar % 4 < 2 || motif("chop") < 0.38;
    if (punch) {
      lead(start, r + high, 0.33, shout ? 0.309 : 0.286, 0, 0, null, { dyad: shell, dyadMs: 158 });
    } else {
      lead(start, r + (climb ? third : 12), count === 2 ? 0.97 : 0.42, 0.306, climb ? -0.98 : -0.43, 0.072);
    }
    if (count === 4) lead(start + off, r + (climb ? fifth : inner), 0.27, 0.254);
    if (count >= 3) lead(start + 1, r + (climb ? inner : fifth), 0.39, 0.29, climb ? -0.47 : 0);
    const wide = motif("strings") < 0.5;
    const pair = wide ? climb ? [fifth, 12 + third] : [third, 12] : climb ? [inner, high] : [third, fifth];
    const bend = -0.5 - 0.5 * motif("slide");
    lead(
      start + 1 + off,
      r + pair[1],
      1.2 - off,
      shout ? 0.346 : 0.326,
      bend,
      0,
      null,
      { dyad: [r + pair[0]], dyadMs: 225, bendShape: "slide", bendMs: 76 }
    );
  }
  function horns({ lead, root, at: at3, third, fifth, off, bar, sec, random }, start, gospel) {
    const r = at3(root, 50);
    const shout = sec.key === "chorus";
    const swell = bar % 4 === 1 || bar % 4 === 3 && random() < (gospel ? 0.72 : 0.39);
    if (swell) {
      lead(start + off, r + fifth, 1.16, 0.25, 0, 0, "brassSwell");
      return;
    }
    if (shout || random() < 0.5) lead(start + off, r + fifth, 0.29, 0.24, 0, 0, "brassStab");
    lead(start + 1, r + third, 0.43, shout ? 0.303 : 0.275, 0, 0, "brassStab");
    if (shout && random() < 0.55) lead(start + 1 + off, r, 0.26, 0.235, 0, 0, "brassStab");
  }
  function tenor({ lead, at: at3, root, third, fifth, tonic, bar, sec, off, beats, motif, answer, last, nextKey, chord: chord2 }, stop) {
    const r = at3(root, 49);
    const sax = (t, pitch, len, v, bend = 0, carryBeats = 0) => lead(
      t,
      pitch,
      len,
      v,
      bend,
      len > 0.8 ? 0.115 : 0,
      "tenor",
      { bendShape: "scoop", bendMs: 112, laybackMs: 9, jitterMs: 5, carryBeats }
    );
    if (last && nextKey === "chorus") {
      sax(beats - 1, at3(tonic + 7, 60), 1, 0.321, -1.32, 0.45);
      return;
    }
    if (stop) return;
    if (answer) {
      sax(1, r + fifth, 0.43, 0.273, -0.58);
      if (motif("turn") < 0.6) sax(1 + off, r + third, 0.29, 0.243);
      sax(2, r, 0.86, 0.296, -0.77);
    } else {
      sax(motif("entry") < 0.5 ? 0 : off, r + third, 0.97, 0.305, -1.19);
      sax(1 + off, r + fifth, 0.32, 0.252);
      sax(2, r + (chord2[3] != null ? 10 : 9), 0.68, 0.285, -0.51);
      if (!last) {
        const next = sec.chords[bar + 1];
        const common = next.find((n) => chord2.includes(n)) ?? next[1];
        sax(beats - 1 + off, at3(common, 57), 1.54 - off, 0.317, -0.96);
      }
    }
  }
  function early2(spec, roll) {
    const gospel = spec.flavor === "gospel_club";
    const longStop = roll("hold") < 0.3;
    return {
      chart(key) {
        if (key === "chorus") return ["1", "4", "4m", "1"];
        if (key === "bridge") return "4 4m 1 6:7 2m7 5:7 1 5:7".split(" ");
        return "1 1:7 4 #4dim 1/5 5:7 4 4m".split(" ");
      },
      play(ctx) {
        const { sec, bar, last, nextKey, beats, final, lead, at: at3, root, third } = ctx;
        const stop = nextKey === "chorus" && (last || longStop && bar === sec.bars - 2);
        if (stop) (sec.stopBars ??= []).push(bar);
        pocket(ctx, gospel, stop);
        if (final) {
          lead(0, at3(root, 55) + 12, beats - 0.2, 0.288, -1.15, 0.129);
          return;
        }
        if (sec.key === "bridge") {
          tenor(ctx, stop);
          return;
        }
        if (stop) {
          lead(0, at3(root, 50) + third, 0.51, 0.273, 0, 0, "brassStab");
          return;
        }
        if (sec.key === "chorus" && beats === 4) {
          horns(ctx, 0, gospel);
          if (!last) riff(ctx, 2);
        } else {
          riff(ctx, 0);
          horns(ctx, 2, gospel);
        }
      }
    };
  }

  // src/genres/idioms/paleo_doowop.js
  function closeVoices(chord2, previous2, split) {
    const [r, third, fifth, colour] = chord2;
    const minor = (third - r + 12) % 12 === 3;
    const dominant = !minor && (colour - r + 12) % 12 === 10;
    const preferred = split ? [r, third, (r + 9) % 12] : dominant ? [third, fifth, colour] : [r, third, colour ?? fifth];
    const pool = [.../* @__PURE__ */ new Set([...preferred, ...chord2, (r + 2) % 12, (r + 9) % 12])].filter((n) => n < 11).sort((a, b) => a - b);
    let best, bestCost = Infinity;
    for (let a = 0; a < pool.length - 2; a++) for (let b = a + 1; b < pool.length - 1; b++) for (let c = b + 1; c < pool.length; c++) {
      const parts = [pool[a], pool[b], pool[c]];
      const notes = parts.map((n) => 60 + n);
      let cost = parts.filter((n) => !preferred.includes(n)).length * 16;
      for (let i = 0; i < 3; i++) {
        if (i && notes[i] - notes[i - 1] < 2) cost += 20;
        if (previous2) {
          const steps = Math.abs(notes[i] - previous2[i]);
          cost += steps + Math.max(0, steps - 2) * 2;
        }
      }
      if (cost < bestCost) {
        best = notes;
        bestCost = cost;
      }
    }
    return best;
  }
  function backbeat({ hit: hit2, pulse, spec, beats, final, motif }, slow, bridge, stop) {
    function strike(t, type, vel) {
      const detail = { targetVelocity: vel };
      if (type === "brush_swish") detail.duration8 = 0.85 * spec.beatUnit;
      hit2(t, type, vel / 240, detail);
    }
    strike(0, "kick", slow ? 48 + Math.floor(6 * motif("heel")) : 60);
    pulse((j) => {
      if ((stop || final) && j > 0) return;
      if (j % 2) strike(j, slow ? "snare" : "rim", slow ? 46 + Math.floor(7 * motif("tap" + j)) : 55);
      else if (slow) strike(j, "brush_swish", 52 + Math.floor(7 * motif("stir" + j)));
      if (bridge && (j === 0 || j === 2)) strike(j, "ride", j ? 43 : 40);
    });
    if (bridge && beats > 2 + 2 / 3) strike(2 + 2 / 3, "ride", 38);
  }
  function keys({ at: at3, comp: comp2, pulse, chord: chord2, beats, final, tonic, off }, slow, turn2, stop, dominant) {
    if (final && slow) {
      const base = at3(tonic, 42);
      comp2(0, [0, 12, 16, 21, 24].map((n) => base + n), beats - 0.12, 0.142, { strumMs: 45, laybackMs: 0, jitterMs: 0 });
      return;
    }
    function inversion(notes2) {
      const [r, third, fifth, seventh] = notes2;
      return [r, third, seventh ?? fifth].map((n) => at3(n, 54)).sort((a, b) => a - b);
    }
    const notes = inversion(chord2);
    if (stop || final) {
      comp2(0, notes, stop ? 0.39 : beats - 0.12, 0.14);
      return;
    }
    pulse((j) => {
      const tones = dominant && j >= 2 ? inversion(dominant) : notes;
      if (!slow) {
        if (j % 2) comp2(j + off, tones, 0.37, 0.146);
        return;
      }
      for (let i = 0; i < 3; i++) {
        const t = j + i / 3;
        if (t >= beats || turn2 && j === beats - 1 && i > 0) continue;
        const v = (j % 2 ? 44 : 54) + (i ? -3 : 5);
        comp2(t, [tones[i]], 0.62, v / 460, { targetVelocity: v, laybackMs: 0, jitterMs: 8 });
      }
    });
  }
  function upright(ctx, slow, turn2, feature, stop, split) {
    const { bass: bass2, at: at3, root, tonic, beats, off, pulse, bar, sec, last, nextKey, final, third, fifth } = ctx;
    const pitch = (n) => at3(n, 39);
    const pluck3 = (t, m, len, v) => bass2(t, m, len, v / 290, { targetVelocity: v });
    const base = pitch(root);
    if (final || stop) {
      pluck3(0, base, stop ? 0.57 : beats - 0.08, 85);
      return;
    }
    if (feature) {
      (sec.bassBreaks ??= []).push(bar);
      pulse((j) => pluck3(j, pitch(root + [0, third, fifth, 9][j % 4]), 0.94, 84 - j * 3));
      if (beats >= 4) pluck3(3 + off, pitch(root + 10), 0.32, 68);
      return;
    }
    if (!slow) {
      const walk = [0, third, fifth, third];
      pulse((j) => pluck3(j, pitch(root + walk[j % 4]), 0.87, j === 0 ? 89 : 80));
      return;
    }
    const intoBridge = last && nextKey === "bridge";
    if (turn2 && beats === 4) {
      (sec.bassBreaks ??= []).push(bar);
      const steps = intoBridge ? [0, 2, 0, -1] : [0, 0, 2, 4, 4];
      const time = intoBridge ? [0, 2, 2 + off, 3 + off] : [0, 2, 2 + off, 3, 3 + off];
      steps.forEach((interval, i) => {
        const t = time[i];
        const m = interval === -1 && base === 39 ? 50 : base + interval;
        pluck3(t, m > 53 ? m - 12 : m, i === 0 ? 1.82 : (time[i + 1] ?? 4) - t - 0.026, [87, 80, 75, 77, 67][i]);
      });
      return;
    }
    pluck3(0, base, Math.min(1.82, beats - 0.15), 88);
    const bassFifth = base + fifth > 53 ? base + fifth - 12 : base + fifth;
    if (beats > 2) pluck3(2, split ? pitch(tonic + 7) : bassFifth, Math.min(1.45, beats - 2), 80);
    const target = pitch(last ? intoBridge ? tonic + 5 : tonic : sec.chords[bar + 1][0]);
    if (beats >= 3) pluck3(beats - 1 + off, target + (target > base && target > 39 ? -1 : 1), 0.32, 70);
  }
  function sing(ctx, slow, bridge, stop, turn2, dominant, arc) {
    const { spec, lead, bar, sec, chord: chord2, motif, at: at3, beats, last, final, off } = ctx;
    const voice3 = bridge ? "tenor" : null;
    const top = spec.library17 && spec.library17 !== "auto" ? spec.library17 : spec.topVoice;
    const [low, high] = bridge ? [55, 68] : top === "clean" ? [55, 65] : top === "jazz" ? [55, 67] : [62, 75];
    const tones = (notes) => notes.map((n) => at3(n, low)).filter((n) => n <= high).sort((a, b) => a - b);
    const pool = tones(chord2);
    const highNote = pool.at(-1), lowNote = pool[0], middle = pool[Math.floor(pool.length / 2)];
    const reprise = bar >= 4;
    const apex = motif("flight" + reprise) < 0.46 || bridge ? highNote : middle;
    const opening2 = arc > 0.5 ? middle : lowNote;
    const atHome = at3(chord2[0], low);
    function note2(t, m, len, v, cry = false, grace2 = false) {
      const bend = cry ? -1 - 0.5 * motif("breath" + bar + "/" + t) : 0;
      lead(t, m, len, v, bend, 0, voice3, {
        ...cry ? { bendShape: "scoop", bendMs: bridge ? 150 : 145 } : {},
        modulate: !grace2,
        laybackMs: bridge ? 25 : 28,
        jitterMs: 6,
        grace: grace2
      });
    }
    function grace(t, target) {
      const neighbour = target - 2 < low ? target + 2 : target - 2;
      note2(t, neighbour, slow ? 0.099 : 0.135, 0.158, false, true);
    }
    if (final) {
      const home = atHome <= high ? atHome : opening2;
      note2(0, home, beats - 0.14, 0.227, true);
      return;
    }
    if (stop) {
      note2(0, opening2, 0.52, 0.238, true);
      return;
    }
    const odd = bar % 2 === 1;
    if (!odd) {
      const held = reprise && bar % 4 === 0 && beats >= 4;
      const long = bridge || motif("hold" + bar) < 0.4;
      const entry = held || bar % 4 ? apex : opening2;
      const delay = bar % 4 === 2 && !dominant && motif("space" + bar) < 0.5 ? off : 0;
      note2(delay, entry, held ? 2 + off : long ? 1.55 : 0.89, held ? 0.27 : 0.255, true);
      if (!held && beats >= 3) {
        const answer = dominant ? tones(dominant).at(-1) : bar % 4 === 0 ? apex : lowNote;
        const t = bridge && !delay ? 1 + off : 2;
        if (!reprise || bridge) grace(t - 0.15, answer);
        note2(t, answer, 0.78, 0.216);
      }
      if (!last && beats >= 3 && !dominant) {
        const next = tones(sec.chords[bar + 1]);
        const common = next.filter((n) => pool.includes(n));
        const choices = common.length ? common : next;
        const carry = choices[Math.floor(motif("carry" + bar) * choices.length)];
        note2(beats - 1 + (held ? 1 / 3 : off), carry, slow ? 1.29 : 1.16, 0.228);
      }
    } else {
      const t = beats > 2 ? reprise ? 1 : 1 + off : 1;
      const target = reprise ? middle : apex;
      if (bridge || bar % 4 === 1) grace(t - 0.16, target);
      note2(t, target, turn2 ? 0.85 : reprise ? 1.7 : 1.16, 0.233, bridge);
      if (!turn2 && beats >= 4 && (!reprise || bridge)) {
        const late = motif("response") < 0.5 ? lowNote : middle;
        note2(3, late, last ? 0.65 : 0.91, 0.206, true);
      }
    }
  }
  function doo(spec, roll) {
    const slow = spec.flavor === "ballad";
    const arc = roll("melody");
    let previous2;
    return {
      home: slow ? "1:6" : "1",
      ...!slow ? { keys: ["verse", "verse", "bridge", "verse"], bars: [8, 8, 8, 8] } : {},
      chart(key) {
        if (key === "bridge") return "4 4m 1 1:7 4 4m 2:7 5:7".split(" ");
        if (key === "outro") return "1 6m 4 1:6".split(" ");
        return "1 6m 4 5:7 1 6m 2m7 5:7".split(" ");
      },
      play(ctx) {
        const { bar, sec, final, tonic, beats, oohs, chord: chord2 } = ctx;
        const bridge = sec.key === "bridge", tag = sec.key === "outro";
        if (slow && tag) sec.name = "Tag";
        const feature = !slow && !bridge && !final && bar === sec.bars - 2;
        const turn2 = slow && !final && (bar + 1) % 4 === 0;
        const stop = !slow && !bridge && !final && bar % 8 === 3;
        const split = slow && tag && bar === 2 && beats >= 4;
        if (feature) {
          upright(ctx, slow, turn2, true, false, false);
          return;
        }
        if (stop) (sec.stopBars ??= []).push(bar);
        let dominant = null;
        if (split) {
          const next = chartFor({ tokens: ["5:7"] }, tonic);
          dominant = next.chords[0];
          sec.chordNames[bar] += " / " + next.chordNames[0];
        }
        if (!stop && (sec.key === "verse" || tag)) {
          const start = final ? 1 / 3 : 1;
          const len = Math.min(beats - start, final ? 3.55 : turn2 ? 2.15 : 2.85);
          previous2 = closeVoices(chord2, previous2, split);
          if (len > 0) oohs(start, previous2, len, final);
        }
        backbeat(ctx, slow, bridge, stop);
        upright(ctx, slow, turn2, false, stop, split);
        keys(ctx, slow, turn2, stop, dominant);
        sing(ctx, slow, bridge, stop, turn2, dominant, arc);
      }
    };
  }

  // src/genres/idioms/ensemble.js
  var writers = { chicago_blues: chicago, jump_blues: jump, rhythm_and_blues_original: early2, doo_wop: doo };
  var energy = { verse: 0.83, chorus: 0.98, bridge: 0.89, solo: 1, intro: 0.74, outro: 0.77 };
  var fields = ["leadEvents", "compEvents", "bassEvents", "drumEvents"];
  var at2 = (pitch, min) => min + ((pitch - min) % 12 + 12) % 12;
  var clamp2 = (m, lo, hi) => Math.max(lo, Math.min(hi, m));
  function measure(section, bar, spec, random, motif, tonic) {
    const sec = section, w = sec.eighthsPerBar, start = bar * w, u = spec.beatUnit;
    const beats = w / u, off = u === 3 ? 2 / 3 : 0.5;
    const chord2 = sec.chords[bar], root = chord2[0];
    const triad = chord2.slice(0, 3).map((n) => at2(n, 52)).sort((a, b) => a - b);
    const body = chord2.map((n) => at2(n, 52)).sort((a, b) => a - b);
    const degree = (n) => (chord2[n] - root + 12) % 12;
    const base = at2(root, 29), third = degree(1), fifth = degree(2);
    const row = (field, t, len, v, data) => {
      const step = t * u;
      if (t < 0 || step >= w - 1e-4) return;
      const note2 = { step8: start + step, velocity: v * (0.4 + 0.65 * sec.energy), ...data };
      if (len != null) note2.duration8 = Math.min(len * u, sec.gridEighths - note2.step8);
      if (u === 3) note2.unswung = true;
      sec[field].push(note2);
    };
    const hit2 = (t, type, v, detail = {}) => row("drumEvents", t, null, v, { type, ...detail });
    const bass2 = (t, pitch, len = 0.94, v = 0.321, detail = {}) => row("bassEvents", t, len, v, { midi: clamp2(pitch, 28, 67), ...detail });
    const comp2 = (t, notes, len, v, detail = {}) => row("compEvents", t, len, v, { chordMidis: notes, strumMs: 1, ...detail });
    const oohs = (t, notes, len, final = false) => {
      if (spec.backingVoices === false || sec.key === "bridge" || spec.soundMode === "base") return;
      comp2(t, notes, len, 0.174, {
        responseVoice: "oohsPad",
        finalBloom: final,
        unswung: true,
        staggerMs: notes.map((_, i) => 14 * i + 10 * draw(spec.genreId, sec.seed, "backing/" + bar + "/" + i) - 5),
        laybackMs: 0,
        jitterMs: 0
      });
    };
    const lead = (t, midi, len, v, bendFrom = 0, vibrato = 0, voice3, detail = {}) => {
      if (voice3 && spec.soundMode === "base") voice3 = null;
      const harp = spec.genreId === "chicago_blues" && (voice3 === "harp" || !voice3 && spec.flavor !== "west_side");
      const note2 = { midi: clamp2(midi, harp ? 55 : 45, 83), bendFrom: clamp2(bendFrom, -2, 2), vibrato, pick: false, gateFactor: 1.12, ...detail };
      if (voice3) note2.responseVoice = voice3;
      row("leadEvents", t, len, v, note2);
    };
    const pulse = (fn) => {
      for (let j = 0; j < beats; j++) fn(j);
    };
    const next = at2(sec.chords[(bar + 1) % sec.bars][0], 29);
    return {
      sec,
      bar,
      spec,
      random,
      motif,
      tonic,
      chord: chord2,
      root,
      triad,
      body,
      base,
      next,
      third,
      fifth,
      beats,
      off,
      pulse,
      hit: hit2,
      bass: bass2,
      comp: comp2,
      lead,
      oohs,
      at: at2,
      answer: bar % 2 === 1,
      last: bar === sec.bars - 1
    };
  }
  function phraseBreak(sec) {
    const start8 = sec.eighthsPerBar * Math.floor(sec.bars / 2);
    sec.spotlight = { role: "bass", start8, duration8: sec.eighthsPerBar };
    for (const field of ["leadEvents", "compEvents"]) sec[field] = sec[field].filter((e) => e.step8 < start8 || e.step8 >= start8 + sec.eighthsPerBar);
  }
  function finishVoices(sec) {
    const last = /* @__PURE__ */ new Map();
    for (const event of sec.leadEvents) {
      const voice3 = event.responseVoice === "honk" ? "main" : event.responseVoice || "main", prev = last.get(voice3);
      if (prev) prev.duration8 = Math.min(prev.duration8, event.step8 - prev.step8);
      event.prevMidi = prev?.midi ?? event.midi;
      last.set(voice3, event);
    }
    sec.leadEvents = sec.leadEvents.filter((e) => e.duration8 > 1e-3);
  }
  function writeEnsemble(spec, seed, tonic, profile, custom) {
    const writer = writers[spec.genreId], { form, bars } = profile.arrangement;
    const phraseSeed = [seed, spec.melodyVariation || 0, spec.bandId || ""].join("/");
    const roll = (lane) => draw(spec.genreId, phraseSeed, lane);
    const design = writer(spec, roll);
    const keys2 = custom || design.keys || form;
    const [num, den] = spec.meter.split("/").map(Number);
    const w = num * 8 / den;
    const song = keys2.map((key, index) => {
      const count = custom ? spec.structure === "simple" ? 4 : key === "intro" || key === "outro" ? 2 : 8 : (design.bars || bars)[index];
      const final = index === keys2.length - 1 && spec.structure !== "simple";
      const sectionSeed = spec.sectionSeeds?.[index] ?? hashStr(seed + "::sec::" + index + "::" + key);
      const random = mulberry32(hashStr(sectionSeed + "/responses/" + spec.grooveVariation));
      const changes = design.chart(key, index);
      const tokens = Array.from({ length: count }, (_, i) => changes[i % changes.length]);
      if (final) tokens[count - 1] = design.home ?? "1";
      const harmony2 = chartFor({ tokens }, tonic);
      const sec = {
        key,
        index,
        seed: sectionSeed,
        name: key[0].toUpperCase() + key.slice(1),
        bars: count,
        eighthsPerBar: w,
        gridEighths: w * count,
        energy: energy[key],
        texture: key === "chorus" ? "lift" : key === "solo" ? "spotlight" : "pocket",
        groove: spec.grooveVariation ?? 0,
        feel: spec.flavor,
        ...harmony2,
        tokens,
        leadEvents: [],
        compEvents: [],
        bassEvents: [],
        drumEvents: []
      };
      for (let bar = 0; bar < count; bar++) {
        const motif = (lane) => roll(key + "/" + bar % 4 + "/" + lane);
        const args = measure(sec, bar, spec, random, motif, tonic);
        design.play({ ...args, final: final && args.last, nextKey: keys2[index + 1] });
      }
      for (const field of fields) sec[field].sort((a, b) => a.step8 - b.step8);
      finishVoices(sec);
      return sec;
    });
    if (spec.arrangementFlavor === "break") {
      const candidate = song.find((s) => s.bars >= 4 && s.key === "solo") ?? song.find((s) => s.bars >= 4);
      if (candidate) phraseBreak(candidate);
    }
    return song;
  }

  // src/genres/roots_playing.js
  var pitchAt = (pc5, low) => low + ((pc5 - low) % 12 + 12) % 12;
  var beat = (bar, fraction) => bar.start + fraction * bar.length;
  var voiced = (chord2, low) => chord2.map((pc5) => pitchAt(pc5, low)).sort((a, b) => a - b);
  function pluck2(part, at3, length, midi, velocity, extra) {
    part.push({ step8: at3, duration8: length, midi, velocity, ...extra });
  }
  function playStride(s, bars, id, classic) {
    s.bassEvents = [];
    s.compEvents = [];
    for (const bar of bars) {
      const root = pitchAt(bar.chord[0], 32), fifth = pitchAt(bar.chord[2] ?? bar.chord[0] + 7, 34);
      const isStride = id === "stride_piano";
      pluck2(s.bassEvents, bar.start, 0.23 * bar.length, root, 0.32);
      pluck2(s.bassEvents, beat(bar, 0.5), 0.19 * bar.length, fifth, 0.28);
      if (!classic && isStride && bar.i % 2) {
        const target = pitchAt(bar.next[0], 32);
        pluck2(s.bassEvents, beat(bar, 0.75), 0.1 * bar.length, target + 2, 0.24);
        pluck2(s.bassEvents, beat(bar, 0.875), 0.09 * bar.length, target + 1, 0.22);
      }
      for (const fraction of !classic && isStride && bar.i % 2 ? [0.25, 0.625] : [0.25, 0.75]) {
        const pitches = voiced(bar.chord, isStride ? 53 : 50);
        s.compEvents.push({
          step8: beat(bar, fraction),
          duration8: bar.length * (isStride ? 0.12 : 0.09),
          chordMidis: pitches,
          velocity: fraction === 0.25 ? 0.21 : 0.18,
          strumMs: 1
        });
      }
    }
  }
  function playJazz(s, bars, id, random) {
    const traditional = /chicago_jazz|hot_jazz|dixieland/.test(id);
    const electric = /jazz_funk|acid_jazz|smooth_jazz|jazztronica|nu_jazz|m_base|fusion/.test(id);
    const suspended = /avant_garde_jazz_2|modal_jazz|spiritual_jazz|free_jazz|free_improvisation|loft_jazz/.test(id);
    const brushes = /west_coast|cool_jazz|lounge|third_stream/.test(id);
    s.bassEvents = [];
    const drums = [];
    for (const bar of bars) {
      const [pc5, third = pc5 + 3, fifth = pc5 + 7] = bar.chord;
      const root = pitchAt(pc5, 34), next = pitchAt(bar.next[0], 34);
      const positions = traditional ? [0, 0.5] : suspended ? [0, 0.625] : electric ? [0, 0.375, 0.625, 0.875] : [0, 0.25, 0.5, 0.75];
      const steps = traditional ? [root, pitchAt(fifth, 34)] : suspended ? [root, root + 7] : [root, pitchAt(third, 37), pitchAt(fifth, 35), next + (random() < 0.5 ? -1 : 1)];
      positions.forEach((pos, i) => {
        pluck2(
          s.bassEvents,
          beat(bar, pos),
          bar.length * ((positions[i + 1] ?? 1) - pos) * (electric ? 0.72 : 0.93),
          steps[i],
          i === 0 ? 0.32 : 0.26 + random() * 0.035
        );
      });
      if (id === "avant_garde_jazz_2") {
        for (const pos of bar.i % 2 ? [0.125, 0.5, 0.875] : [0, 0.375, 0.75])
          drums.push({ step8: beat(bar, pos), type: bar.i % 2 ? "ride_bell" : "ride", velocity: 0.29 });
        if (random() < 0.6) drums.push({ step8: beat(bar, 0.8125), type: "midtom", velocity: 0.26 });
        continue;
      }
      if (id === "hard_bop" && bar.i % 2) {
        const last = s.bassEvents.at(-1);
        last.duration8 = 0.11 * bar.length;
        pluck2(s.bassEvents, beat(bar, 0.875), 0.11 * bar.length, next - (last.midi - next), 0.23);
        drums.push({ step8: beat(bar, 0.875), type: "kick", velocity: 0.34 });
      }
      if (electric) continue;
      const skip = traditional ? [0, 0.25, 0.5, 0.75] : [0, 0.25, 0.405, 0.5, 0.75, 0.905];
      for (const pos of skip) {
        drums.push({
          step8: beat(bar, pos),
          type: traditional ? "hihat_closed" : "ride",
          velocity: (brushes ? 0.23 : 0.32) * (pos === 0.405 || pos === 0.905 ? 0.58 : 1)
        });
      }
      for (const pos of [0.25, 0.75]) drums.push({ step8: beat(bar, pos), type: "pedal_hat", velocity: 0.23 });
      if (!suspended) drums.push({ step8: bar.start, type: "kick", velocity: 0.14 });
      if (random() < (brushes ? 0.35 : 0.65)) {
        drums.push({ step8: beat(bar, bar.i % 2 ? 0.625 : 0.375), type: brushes ? "rim" : "snare", velocity: 0.2 });
      }
    }
    if (!electric && s.drumEvents.length) s.drumEvents = drums;
    if (!traditional) for (const e of s.compEvents) {
      const bar = bars[Math.min(bars.length - 1, Math.floor(e.step8 / s.eighthsPerBar))];
      const root = bar.chord[0], third = bar.chord[1] ?? root + 3, seventh = bar.chord[3] ?? root + 10;
      e.chordMidis = suspended ? voiced([root, root + 5, root + 10], 52) : voiced(electric ? [third, seventh, root + 14] : [third, seventh], 52);
      e.strumMs = 1;
    }
  }
  var rolls = {
    forward: [0, 1, 2, 3, 1, 2, 0, 2],
    alternating: [0, 1, 3, 2, 0, 1, 3, 2],
    forwardReverse: [0, 1, 2, 3, 2, 1, 0, 2]
  };
  function playStringBand(s, bars, id, tonic) {
    const grassy = /bluegrass|jamgrass|new_acoustic_newgrass/.test(id);
    const oldTime = /appalachian|old_time/.test(id);
    if (id === "hawaiian_slack_key_u_s_revival" || id === "americana_folk") {
      const slack = id === "hawaiian_slack_key_u_s_revival";
      s.compEvents = [];
      for (const bar of bars) {
        const root = pitchAt(bar.chord[0], 40);
        const order = slack ? [0, 12, 7, 16, 0, 19, 7, 16] : [0, 7, 12, 19, 7, 12, 19, 7];
        order.forEach((n, i) => s.compEvents.push({
          step8: beat(bar, i / 8),
          duration8: bar.length * (slack ? 0.21 : 0.095),
          chordMidis: [n === 16 ? pitchAt(bar.chord[1] ?? root + 4, root + 12) : root + n],
          velocity: i % 2 ? 0.16 : 0.21,
          strumMs: 1
        }));
      }
    }
    if (!grassy && !oldTime) return;
    const lead = [];
    for (const bar of bars) {
      const chord2 = voiced(bar.chord, 55);
      const strings3 = [chord2[0], chord2[1] ?? chord2[0], chord2[2] ?? chord2[0], pitchAt(tonic, 65)];
      const order = oldTime ? [0, null, 1, 3, 0, null, 2, 3] : id === "bluegrass_gospel" ? rolls.alternating : bar.i % 4 === 3 || id === "jamgrass" ? rolls.forwardReverse : rolls.forward;
      order.forEach((str, i) => {
        if (str == null) return;
        const duration = oldTime && (i === 0 || i === 4) ? 0.22 : 0.11;
        const previous2 = lead.at(-1)?.midi ?? strings3[str];
        pluck2(
          lead,
          beat(bar, i / 8),
          bar.length * duration,
          strings3[str],
          0.19 + (i === 0 || i === 4 ? 0.095 : str === 3 ? 0.015 : 0.045),
          { prevMidi: previous2, pick: false, sustained: false, legato: false }
        );
      });
    }
    s.leadEvents = lead;
    if (grassy) for (const e of s.compEvents) {
      e.duration8 = Math.min(0.55, e.duration8);
      e.muted = true;
      e.strumMs = 7;
    }
  }
  function playBlues(s, bars, id) {
    const boogie = /boogie|jump|west_coast|texas_blues_electric/.test(id);
    const pedal = /hill_country/.test(id);
    const piedmont = /piedmont/.test(id);
    s.bassEvents = [];
    for (const bar of bars) {
      const root = pitchAt(bar.chord[0], 32);
      const offsets = id === "country_blues" ? [0, 7] : pedal ? [0, 0, 0, 0] : boogie ? [0, 4, 7, 9, 10, 9, 7, 4] : piedmont ? [0, 7, 12, 7] : [0, 7, 0, 7];
      offsets.forEach((interval, i) => {
        pluck2(
          s.bassEvents,
          beat(bar, i / offsets.length),
          0.85 * bar.length / offsets.length,
          root + interval,
          i % 2 ? 0.23 : 0.31
        );
      });
      if (id === "country_blues" && bar.i % 4 === 3) {
        const start = beat(bar, 0.5), end = bar.start + bar.length;
        s.compEvents = s.compEvents.filter((e) => e.step8 < start || e.step8 >= end);
        for (let i = 0; i < 4; i++) s.compEvents.push({
          step8: beat(bar, 0.5 + i / 8),
          duration8: bar.length * 0.1,
          chordMidis: [root + 19 - i, root + 24],
          velocity: 0.18,
          strumMs: 8
        });
      }
      if (pedal) continue;
      if (piedmont) {
        for (const pos of [0.125, 0.4375, 0.625, 0.875]) {
          s.compEvents.push({
            step8: beat(bar, pos),
            duration8: 0.55,
            chordMidis: [pitchAt(bar.chord[1] ?? bar.chord[0], 57)],
            velocity: 0.135,
            strumMs: 1
          });
        }
      }
    }
  }
  function playCountry(s, bars, profile, family, id) {
    const steel = profile.instrumentation.lead.instrument === "pedal_steel_crying";
    const shuffle = family === "rockabilly" || /honky_tonk|western_swing|ameripolitan/.test(id);
    const brisk = family === "twang" || /hillbilly|neotraditional/.test(id);
    for (const bar of bars) {
      if (shuffle || brisk) {
        s.bassEvents = s.bassEvents.filter((e) => e.step8 < bar.start || e.step8 >= bar.start + bar.length);
        const root = pitchAt(bar.chord[0], 33);
        const line = family === "rockabilly" ? [0, 4, 7, 9, 10, 9, 7, 4] : shuffle ? [0, 7, 9, 7] : [0, 7];
        line.forEach((interval, i) => {
          pluck2(
            s.bassEvents,
            beat(bar, i / line.length),
            bar.length / line.length * (brisk ? 0.63 : 0.86),
            root + interval,
            i % 2 ? 0.25 : 0.32
          );
        });
      }
      if (steel && bar.i % 4 === 3) {
        const finish = bar.start + bar.length, entry = beat(bar, 0.5);
        const root = pitchAt(bar.chord[0], 55), third = pitchAt(bar.chord[1] ?? root + 4, root + 1);
        s.compEvents = s.compEvents.filter((e) => e.step8 < entry || e.step8 >= finish);
        s.leadEvents = s.leadEvents.filter((e) => e.step8 < entry || e.step8 >= finish);
        s.compEvents.push({ step8: entry, duration8: finish - entry, chordMidis: [root], velocity: 0.18, strumMs: 1 });
        pluck2(s.leadEvents, entry, finish - entry, third, 0.235, { prevMidi: third - 2, slide: true, legato: true, sustained: true });
      }
    }
  }
  function gospelResponses(s, bars, id, random) {
    const quartet = /quartet|jubilee/.test(id);
    const choir = /mass_choir|black_gospel|southern_gospel/.test(id);
    for (const bar of bars) {
      if (bar.i % 2 === 0) continue;
      const entry = beat(bar, quartet ? 0.375 : 0.5);
      s.compEvents = s.compEvents.filter((e) => e.step8 < entry || e.step8 >= bar.start + bar.length);
      const chord2 = voiced(bar.chord, choir ? 56 : 52);
      s.compEvents.push({
        step8: entry,
        duration8: (quartet ? 0.35 : 0.42) * bar.length,
        chordMidis: choir ? [...chord2, chord2[0] + 12] : chord2,
        velocity: choir ? 0.23 : 0.17,
        strumMs: 4
      });
      if (s.drumEvents.length && !quartet && random() < 0.8) {
        s.drumEvents.push({ step8: beat(bar, 0.75), type: "clap", velocity: choir ? 0.32 : 0.25 });
      }
    }
    if (quartet) s.drumEvents = s.drumEvents.filter((e) => e.type === "rim" || e.type === "pedal_hat" || e.type === "kick");
  }
  function applyRootsPlaying(section, family, profile, tonic, random, id = "", classic = false) {
    const length = section.eighthsPerBar;
    const bars = section.chords.slice(0, section.bars).map((chord2, i, all) => ({
      i,
      chord: chord2,
      next: all[(i + 1) % all.length],
      length,
      start: i * length
    }));
    if (!bars.length) return;
    if (family === "piano_rag") playStride(section, bars, id, classic);
    else if (family === "jazz_combo" || family === "jazz_modal") playJazz(section, bars, id, random);
    else if (family === "blues_acoustic" || family === "blues_electric") playBlues(section, bars, id);
    else if (family === "bluegrass" || family === "folk") playStringBand(section, bars, id, tonic);
    else if (family === "country" || family === "twang" || family === "rockabilly") playCountry(section, bars, profile, family, id);
    else if (family === "gospel" || family === "gospel_modern") gospelResponses(section, bars, id, random);
    else return;
    if (profile.instrumentation.drums.silent) section.drumEvents = [];
    for (const part of ["leadEvents", "compEvents", "bassEvents", "drumEvents"]) {
      section[part].sort((a, b) => a.step8 - b.step8);
    }
  }

  // src/genres/perform.js
  var fields2 = { lead: "leadEvents", comp: "compEvents", bass: "bassEvents", drums: "drumEvents" };
  var forms2 = {
    full: ["intro", "verse", "chorus", "verse", "chorus", "bridge", "chorus"],
    showcase: ["intro", "verse", "chorus", "solo", "chorus", "outro"],
    "verse-chorus": ["verse", "chorus", "verse", "chorus"],
    epic: ["intro", "verse", "chorus", "bridge", "solo", "chorus", "outro"],
    simple: ["verse"]
  };
  var clamp3 = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  function sourcePlans(spec, dna, profile, seed) {
    const { form, bars } = profile.arrangement;
    const custom = spec.structure !== "auto" && forms2[spec.structure];
    const keys2 = custom || (dna.surfChart === "interchange" && !form.includes("bridge") ? form.map((k) => k === "solo" ? "bridge" : k) : form);
    const random = (label) => mulberry32(hashStr(label))();
    const plans = architecture({ ...spec, structure: "genre" }, dna, seed, random, keys2);
    return plans.map((plan, i) => {
      const count = custom ? plan.bars : bars[i];
      if (dna.surfChart) return applyChart({ ...plan, bars: count, tokens: Array.from({ length: count }, (_, i2) => plan.tokens[i2 % plan.tokens.length]) }, dna);
      const head = plan.tokens;
      const rand = mulberry32(hashStr(seed + "/chart/" + i));
      let state2 = 0;
      const tokens = Array.from({ length: count }, (_, bar) => {
        if (count === 12 && ["delta_blues", "chicago_blues"].includes(spec.primaryStyleId)) {
          return bar === 8 ? "5:7" : bar === 9 || bar === 4 || bar === 5 ? "4:7" : bar === 11 ? "5:7" : "1:7";
        }
        if (!bar) return head[0];
        let choice = rand();
        const row = profile.harmony.transitions[state2];
        let next = 0;
        while (next < row.length - 1 && choice >= row[next]) choice -= row[next++];
        state2 = next;
        return head[state2 % head.length];
      });
      if (plan.final) tokens[count - 1] = head.at(-1);
      return { ...plan, bars: count, tokens };
    });
  }
  function voiceChord(chord2, rule, index) {
    const root = 40 + (chord2[0] - 4 + 12) % 12;
    const body = chord2.map((n) => 52 + (n - 4 + 12) % 12).sort((a, b) => a - b);
    switch (rule) {
      case "chug":
        return index % 4 ? [root] : [root, root + 7];
      case "power":
        return [root, root + 7, root + 12];
      case "pedal":
        return [root];
      case "boogie":
        return [root, root + (index % 4 >= 2 ? 9 : 7)];
      case "thumb":
        return index % 2 ? body : [root];
      case "octave":
        return [root + (index % 2 ? 12 : 0)];
      case "roll":
        return [body[index % body.length]];
      case "drone":
        return [root, body.at(-1)];
      case "shell":
        return chord2.length >= 4 ? [52 + (chord2[1] + 8) % 12, 60 + chord2[3]] : body;
      case "scratch":
      case "chop":
      case "dyad":
        return body.slice(-2);
      default:
        return body;
    }
  }
  function playComp(sec, profile, energy2, meter) {
    const { accentPattern, comp: comp2, gate } = profile.gestures;
    const pattern = compGrid(accentPattern, meter, comp2, sec.eighthsPerBar);
    sec.compEvents = [];
    for (let bar = 0; bar < sec.bars; bar++) {
      const chord2 = sec.chords[bar], w = sec.eighthsPerBar;
      for (let j = 0; j < pattern.length; j++) {
        const t = pattern[j];
        if (sec.texture === "breakdown" && bar === 0 && j > 1) continue;
        const length = (pattern[j + 1] ?? w) - t;
        const clipped = ["chop", "scratch", "stab", "chug"].includes(comp2);
        sec.compEvents.push({
          step8: bar * w + t,
          duration8: Math.max(0.1, length * gate),
          chordMidis: voiceChord(chord2, comp2, j),
          velocity: (j % 2 ? 0.183 : 0.21) * energy2,
          strumMs: clipped ? 3 : 9,
          muted: clipped,
          upstroke: comp2 === "chop" || comp2 === "stab"
        });
      }
    }
  }
  function resizeMeter(sec, width, modern) {
    const factor = width / sec.eighthsPerBar;
    if (factor === 1) return;
    for (const field of Object.values(fields2)) for (const e of sec[field]) {
      e.step8 *= factor;
      if (modern) e.step8 = Math.min(width * sec.bars - 0.5, Math.round(e.step8 * 2) / 2);
      if (e.duration8 != null) e.duration8 *= factor;
    }
    if (modern && sec.spotlight) {
      sec.spotlight.start8 *= factor;
      sec.spotlight.duration8 *= factor;
    }
    sec.eighthsPerBar = width;
    sec.gridEighths = width * sec.bars;
  }
  function keepFeature(sec) {
    if (!sec.spotlight) return null;
    const { role, start8, duration8 } = sec.spotlight;
    const inside = (e) => e.step8 >= start8 && e.step8 < start8 + duration8;
    const featured = { bass: "bassEvents", drums: "drumEvents", chords: "compEvents" }[role];
    const solo = sec[featured].filter(inside);
    return (clip2 = false) => {
      for (const field of Object.values(fields2)) {
        if (field === "drumEvents" && role !== "drums") continue;
        if (field === featured) {
          if (!clip2 && solo.length) sec[field] = sec[field].filter((e) => !inside(e)).concat(solo).sort((a, b) => a.step8 - b.step8);
          continue;
        }
        sec[field] = sec[field].filter((e) => !inside(e));
        for (const e of sec[field]) if (e.step8 < start8) e.duration8 = Math.min(e.duration8, start8 - e.step8);
        const next = sec[field].find((e) => e.step8 >= start8 + duration8);
        if (next?.midi != null) {
          next.legato = false;
          next.prevMidi = next.midi;
        }
      }
    };
  }
  function realizeRare(section, type, tonic, modern) {
    const w = section.eighthsPerBar, start = section.gridEighths - w;
    const cut = (role, at3) => {
      const field = fields2[role];
      section[field] = section[field].filter((e) => e.step8 < at3);
      for (const e of section[field]) if (e.duration8) e.duration8 = Math.min(e.duration8, at3 - e.step8);
    };
    const beat2 = modern ? Math.min(2, w / 2) : w / 4, half = modern ? w - 4 : w / 2, step = modern ? 1 : w / 8;
    if (type === "stop_time") {
      for (const role of Object.keys(fields2)) cut(role, start + beat2);
    } else if (type === "drum_pickup") {
      cut("drums", start + half);
      for (const [i, hit2] of ["snare", "midtom", "lowtom", "snare"].entries()) section.drumEvents.push({
        step8: start + half + i * step,
        type: hit2,
        velocity: 0.27 + i * 0.022
      });
    } else if (type === "bass_walkdown") {
      cut("bass", start + half);
      const root = 36 + tonic;
      for (let i = 0; i < 4; i++) section.bassEvents.push({ step8: start + half + i * step, midi: root + 3 - i, duration8: w * 0.11, velocity: 0.32 });
    }
  }
  function musicianScore(spec, role, key, fallback2) {
    const player2 = spec.players?.[role === "comp" ? "chords" : role] ?? {};
    const serviceKey = { technicalAbility: "Technical Ability", stageEnergy: "Stage Energy", creativeFlair: "Creative Flair", chemicalStability: "Chemical Stability" }[key];
    const get = (stats) => stats?.[key] ?? stats?.[serviceKey];
    const tier = key === "technicalAbility" ? spec.performance ?? performanceLevel[spec.tightness] : null;
    const n = Number(get(player2) ?? get(player2.attributes) ?? get(spec.musician) ?? get(spec.musician?.attributes) ?? get(spec) ?? tier ?? fallback2);
    return Number.isFinite(n) ? clamp3(n, 0, 100) : fallback2;
  }
  function shapePlaying(sec, profile, spec, tonic, progress) {
    const chemistry = clamp3(Number(spec.bandChemistry ?? 75), 0, 100) / 100;
    const fatigue = clamp3(Number(spec.fatigue ?? 0), 0, 100) / 100;
    const morale = clamp3(Number(spec.morale ?? 100), 0, 100) / 100;
    const voice3 = specialistBanks[spec.library17]?.[2] || spec.leadGear || profile.instrumentation.lead.instrument;
    const flexible = pitchFlexible(MELODIC_INSTRUMENT_MAP[voice3]?.program);
    const phase = mulberry32(hashStr(sec.seed + "/shared pulse"))() * 2 - 1;
    const allowed = SCALES[spec.mode]?.degrees ?? profile.harmony.pitchClasses;
    const kitRandom = mulberry32(hashStr(sec.seed + "/snare grace"));
    if (!sec.surfPocket && !profile.instrumentation.drums.silent && profile.groove.ghostDensity) {
      const width = sec.eighthsPerBar;
      for (let bar = 0; bar < sec.bars; bar++) {
        const t = bar * width + (spec.blueprintVersion >= 24 ? width - 2.5 : width * 11 / 16);
        if (kitRandom() >= profile.groove.ghostDensity || !sec.drumEvents.some((e) => e.type === "snare" && e.step8 >= bar * width && e.step8 < (bar + 1) * width)) continue;
        if (!sec.drumEvents.some((e) => e.type === "snare" && Math.abs(e.step8 - t) < 0.15)) sec.drumEvents.push({ step8: t, type: "snare", ghost: true, velocity: 0.13 });
      }
      sec.drumEvents.sort((a, b) => a.step8 - b.step8);
    }
    for (const [role, field] of Object.entries(fields2)) {
      let touch2 = function() {
        const first = random();
        return alternate ? alternate() : first;
      };
      var touch = touch2;
      const target = profile.instrumentation[role];
      if (target.silent) {
        sec[field] = [];
        continue;
      }
      const ability = musicianScore(spec, role, "technicalAbility", spec.performance ?? 75);
      const energy2 = musicianScore(spec, role, "stageEnergy", 50) / 100;
      const stability = musicianScore(spec, role, "chemicalStability", 75) / 100;
      const jitter = clamp3(15 - (ability - 35) * 13 / 60, 1, 24) * (1 + fatigue * progress) * (1 + (1 - stability) * 0.12);
      const strength = spec.blueprintVersion >= 26 && spec.tightness != null;
      const spread = strength ? clamp3((110 - ability) / 38, 0.32, 2.2) : 1;
      const tuning2 = mulberry32(hashStr(sec.seed + "/intonation/" + (spec.takeSeed ?? 0)));
      const flair = musicianScore(spec, role, "creativeFlair", 50);
      const shared = role === "drums" || role === "bass" ? chemistry * 0.7 : chemistry * 0.2;
      const pocketSeed = sec.seed + "/pocket/" + role + "/" + (spec.take ?? 0);
      const random = mulberry32(hashStr(pocketSeed));
      const alternate = spec.takeSeed && spec.blueprintVersion !== 20 ? mulberry32(hashStr(pocketSeed + "/retake/" + spec.takeSeed)) : null;
      let previous2 = null;
      const velocityScale = { lead: 340, comp: 460, bass: 290, drums: 240 }[role];
      sec[field] = sec[field].filter((event) => {
        if (event.responseVoice === "oohsPad") return true;
        if (role === "drums" && event.ghost && random() > (ability + 50) / 140) return false;
        const error = ((touch2() * 2 - 1) * (1 - shared) + phase * shared) * jitter;
        const delta = Number.isFinite(event.jitterMs) ? clamp3(error, -event.jitterMs, event.jitterMs) : error;
        event.offsetMs = +((event.laybackMs ?? profile.groove.timingMs[role]) + (event.pocketMs ?? 0) + delta - 4 * (energy2 - 0.5) * 2).toFixed(2);
        const dynamic = event.targetVelocity ?? event.velocity * velocityScale;
        const range = event.targetVelocity != null ? 2 : profile.groove.velocityJitter;
        const velocity = dynamic + (energy2 - 0.5) * 24 + (touch2() * 2 - 1) * range * spread - fatigue * progress * 10 - (1 - morale) * 4;
        event.velocity = (event.targetVelocity != null ? clamp3(velocity, 1, 127) : clamp3(velocity, ...target.velocity)) / velocityScale;
        if (event.duration8) event.duration8 = clamp3(event.duration8 * (1 - 0.14 * (energy2 - 0.5)), 0.04, sec.gridEighths - event.step8);
        if (role === "lead" && Number.isFinite(event.midi)) {
          if (strength && (event.responseVoice || flexible)) event.intonationCents = +((tuning2() * 2 - 1) * clamp3((100 - ability) * 0.29, 1, 26)).toFixed(2);
          if (spec.blueprintVersion >= 26 && roots[spec.genreId]) return true;
          if (previous2 != null) {
            let n = event.midi;
            while (n - previous2 > profile.harmony.maxLeap && n - 12 >= previous2 - profile.harmony.maxLeap) n -= 12;
            while (previous2 - n > profile.harmony.maxLeap && n + 12 <= previous2 + profile.harmony.maxLeap) n += 12;
            event.midi = clamp3(n, previous2 - profile.harmony.maxLeap, previous2 + profile.harmony.maxLeap);
            const mayPass = flair > 65 && event.step8 % 2 !== 0 && /enclosure|chromatic|turn|blues/.test(profile.harmony.contour);
            if (mayPass && random() < (flair - 65) / 160) event.midi += Math.sign(previous2 - event.midi);
            else if (!allowed.includes((event.midi - tonic + 120) % 12)) {
              const lo = Math.max(0, previous2 - profile.harmony.maxLeap), hi = Math.min(127, previous2 + profile.harmony.maxLeap);
              let best = previous2, distance = Infinity;
              for (let n2 = lo; n2 <= hi; n2++) if (allowed.includes((n2 - tonic + 120) % 12) && Math.abs(n2 - event.midi) < distance) {
                best = n2;
                distance = Math.abs(n2 - event.midi);
              }
              event.midi = best;
            }
            event.prevMidi = previous2;
          }
          previous2 = event.midi;
        }
        return true;
      });
    }
  }
  function performGenre(spec, masterSeed, profile, family) {
    const raw = masterSeed ?? spec.seed64 ?? 0;
    if (typeof raw === "number" && (!Number.isSafeInteger(raw) || raw < 0) || !["bigint", "number", "string"].includes(typeof raw) || !/^[0-9]{1,20}$/.test(String(raw))) {
      throw new RangeError("Supply an unsigned 64-bit seed as a decimal string, bigint or safe integer");
    }
    const bits = BigInt(raw);
    if (bits > 0xffffffffffffffffn) throw new RangeError("Seed exceeds 64 bits");
    const seedText = bits.toString();
    spec = { ...spec, seed64: seedText };
    const seed = bits <= 0xffffffffn ? Number(bits) : hashStr("wide seed/" + seedText);
    const dna = resolveEffectiveDNA(spec);
    for (const role of Object.keys(fields2)) dna[role] = profile.instrumentation[role].instrument;
    dna.swing = (profile.groove.swing - 0.5) * 4;
    if (!dna.surfHarmony) dna.scaleId = spec.mode && spec.mode !== "auto" ? spec.mode : profile.harmony.scale;
    if (!Object.hasOwn(SCALES, dna.scaleId)) throw new Error("Unsupported mode " + dna.scaleId);
    if (spec.blueprintVersion >= 25) dna.family = family;
    dna.room = profile.dsp.room;
    dna.gesture = profile.gestures.lead;
    const modern = spec.blueprintVersion >= 24;
    const tonic = spec.key != null && spec.key !== "auto" ? (Number(spec.key) % 12 + 12) % 12 : modern ? autoKey(spec, seedText, family) : dna.defaultKey ?? dna.primaryStyle.tonic;
    if (!Number.isInteger(tonic)) throw new RangeError("Invalid tonic");
    const [num, den] = spec.meter.split("/").map(Number);
    const launch = spec.blueprintVersion >= 26 && roots[spec.genreId];
    if (launch) {
      if (spec.soundMode !== "base") {
        if (spec.flavor === "west_side") {
          dna.lead = "clean_twang_guitar";
          dna.comp = "grand";
        }
        if (spec.topVoice === "jazz") dna.lead = "hollow_guitar";
        if (spec.topVoice === "clean") dna.lead = "clean_twang_guitar";
        if (spec.flavor === "swamp") dna.drums = "jazz_ride_brush_kit";
      }
      dna.chords = profile.harmony.progression.map((c) => c.slice());
      if (spec.beatUnit === 3) dna.swing = 0;
      else if (spec.genreId === "jump_blues") {
        dna.swing = (0.65 - clamp3(spec.bpm - 132, 0, 36) * 25e-4 - 0.5) * 4;
      } else if (spec.flavor === "bounce") dna.swing = 0.36;
      else if (spec.flavor === "swamp") dna.swing = 0.436;
    }
    const sourceMeter = ["4/4", "3/4", "6/8"].includes(spec.meter) ? spec.meter : "4/4";
    const baseSpec = { ...spec, meter: sourceMeter };
    const plans = launch ? null : sourcePlans(baseSpec, dna, profile, seed).map((p) => modern ? openPlan(p) : p);
    const sections2 = launch ? writeEnsemble(spec, seed, tonic, profile, forms2[spec.structure]) : plans.map((p, i) => composeSymbolicSection(
      p.key,
      i,
      plans.length,
      baseSpec,
      dna,
      tonic,
      spec.sectionSeeds?.[i] ?? hashStr(seed + "::sec::" + i + "::" + p.key),
      seed,
      plans
    ));
    const chart = {
      version: APP_VERSION,
      seed,
      sourceSeed: seedText,
      spec: structuredClone(spec),
      effDNA: dna,
      tonic,
      bpm: spec.bpm,
      meter: sourceMeter,
      sections: sections2,
      totalBars: sections2.reduce((s, x) => s + x.bars, 0)
    };
    const song = launch ? { ...chart, players: lineup(spec) } : performBand(chart, SCALES);
    song.genreMix = Object.fromEntries(Object.entries(profile.instrumentation).filter(([, v]) => !v.silent).map(([role, v]) => [role === "comp" ? "chords" : role, { gainDb: v.gainDb, pan: v.pan, velocity: [...v.velocity] }]));
    song.meter = spec.meter;
    song.totalEighths = song.totalBars * num * 8 / den;
    song.durationSec = +(song.totalEighths * (launch ? 60 / spec.beatUnit : 30) / spec.bpm).toFixed(3);
    if (launch) {
      for (const [i, sec] of sections2.entries()) {
        shapePlaying(sec, profile, spec, tonic, i / Math.max(1, sections2.length - 1));
        listenToBand(sec, profile, spec.bandChemistry);
        finishVoices(sec);
      }
      return song;
    }
    const rareRoll = mulberry32(hashStr(seed + "/rare"));
    const occurrence = profile.arrangement.rare[Math.floor(rareRoll() * profile.arrangement.rare.length)];
    const chance = clamp3(occurrence.probability + (musicianScore(spec, "lead", "creativeFlair", 50) - 50) / 1e3, 0.1, 0.2);
    const selected = rareRoll() < chance ? Math.floor(rareRoll() * Math.max(1, sections2.length - 1)) : -1;
    for (const [i, sec] of sections2.entries()) {
      resizeMeter(sec, num * 8 / den, modern);
      const meter = modern ? spec.meter : void 0;
      const feature = modern ? keepFeature(sec) : null;
      const energy2 = spec.structure === "auto" ? profile.arrangement.energy[i] : sec.energy;
      const surfKeys = spec.genreId === "surf_rock" && spec.soundMode === "auto" && ["acoustic", "keys"].includes(spec.surfVoice);
      playComp(sec, surfKeys ? { ...profile, gestures: { ...profile.gestures, comp: "shell" } } : profile, energy2, meter);
      if (sec.surfPocket && sec.spotlight && sec.spotlight.role !== "chords") {
        const { start8, duration8 } = sec.spotlight;
        sec.compEvents = sec.compEvents.filter((e) => e.step8 < start8 || e.step8 >= start8 + duration8);
      }
      const classic = spec.blueprintVersion === 20;
      const originalId = classic && ["hard_bop", "americana_folk", "country_blues", "hawaiian_slack_key_u_s_revival", "avant_garde_jazz_2"].includes(spec.genreId);
      applyRootsPlaying(sec, family, profile, tonic, mulberry32(hashStr(sec.seed + "/roots")), originalId ? "v20" : spec.genreId, classic);
      const current = spec.blueprintVersion >= 25;
      if (!sec.surfPocket && !classic && (current ? hasGrid(profile.gestures.drums) : pockets_default[spec.genreId]?.[0]))
        playPocket(sec, profile.gestures.drums, energy2, meter);
      if (current) phraseParts(sec, spec, profile, family);
      if (!feature && !sec.surfPocket && i === selected && !(occurrence.type === "drum_pickup" && profile.instrumentation.drums.silent)) {
        realizeRare(sec, occurrence.type, tonic, modern);
        sec.rareOccurrence = occurrence.type;
      }
      feature?.();
      if (modern) playEntrance(sec, spec, seedText, family);
      shapePlaying(sec, profile, dna.surfHarmony ? { ...spec, mode: sectionMode(dna, sec.key) } : spec, tonic, i / Math.max(1, sections2.length - 1));
      if (!classic) listenToBand(sec, profile, spec.bandChemistry);
      fitSection(sec, dna, tonic, SCALES);
      phraseByTempo(sec, spec);
      feature?.(true);
    }
    return song;
  }

  // src/genres/catalog_361.js
  var CATALOG_TARGET_COUNT = 361;
  var styles2 = new Map(STYLE_CATALOG.map((style) => [style.id, style]));
  var forms3 = {
    riff: [["intro", "verse", "chorus", "verse", "solo", "chorus", "outro"], [2, 8, 4, 8, 8, 4, 2]],
    chorus: [["intro", "verse", "chorus", "verse", "chorus", "bridge", "chorus"], [4, 8, 8, 8, 8, 4, 8]],
    strophic: [["verse", "verse", "solo", "verse", "outro"], [8, 8, 8, 8, 2]],
    strains: [["verse", "verse", "bridge", "bridge", "solo", "outro"], [8, 8, 8, 8, 8, 4]],
    aaba: [["verse", "verse", "bridge", "verse", "solo", "verse"], [8, 8, 8, 8, 8, 8]],
    twelve: [["verse", "solo", "verse"], [12, 12, 12]],
    beats: [["intro", "verse", "chorus", "verse", "chorus", "outro"], [4, 16, 8, 16, 8, 4]],
    dance: [["intro", "verse", "chorus", "bridge", "chorus", "outro"], [8, 8, 8, 8, 16, 8]]
  };
  var sectionEnergy = { intro: 0.66, verse: 0.78, chorus: 0.95, solo: 1, bridge: 0.68, outro: 0.7 };
  var bank = "generaluser-gs-2.0.3";
  var bands = { basement: [62, 9200], horn: [200, 2750], disc: [90, 5500], mono: [40, 13e3], early: [40, 16e3], tape: [35, 17e3], glass: [38, 2e4], war: [25, 2e4], modern: [20, 21e3] };
  var roles2 = ["lead", "comp", "bass", "drums"];
  function instrumentation(style) {
    return Object.fromEntries(roles2.map((role) => {
      const instrument = style.dna[role];
      const map = (role === "drums" ? DRUM_KIT_MAP : MELODIC_INSTRUMENT_MAP)[instrument];
      if (!map) throw new Error("Unknown v0.19 instrument " + instrument);
      if (map.silent) return [role, { instrument, silent: true }];
      return [role, {
        instrument,
        patch: { bank, msb: role === "drums" ? 128 : map.bankMSB, lsb: map.bankLSB, program: map.program },
        gainDb: Math.round(200 * Math.log10(map.cc7 / 127)) / 10,
        pan: { lead: 5, comp: -13, bass: 0, drums: 0 }[role],
        velocity: [24, 122]
      }];
    }));
  }
  function blueprint(style, tradition, delta = {}) {
    const era2 = delta.era ?? tradition.era;
    const [form, bars] = forms3[tradition.form];
    const matrix = style.chords.map((_, i, all) => all.map((__, j) => j === (i + 1) % all.length ? 0.85 : j === i ? 0.15 : 0));
    return {
      instrumentation: instrumentation(style),
      groove: {
        meter: "4/4",
        bpm: { min: tradition.tempo[0], default: style.bpm, max: tradition.tempo[1] },
        subdivision: tradition.grid,
        swing: 0.5 + style.swing / 4,
        timingMs: Object.fromEntries(roles2.map((role, i) => [role, tradition.pocket[i]])),
        ghostDensity: tradition.ghost,
        velocityJitter: tradition.jitter
      },
      harmony: {
        scale: style.scale,
        pitchClasses: SCALES[style.scale].degrees,
        voicing: tradition.voicing,
        progression: style.chords,
        transitions: matrix,
        cadence: tradition.cadence,
        maxLeap: tradition.maxLeap,
        contour: tradition.contour
      },
      gestures: { lead: style.dna.gesture, comp: tradition.comp, bass: tradition.bass, drums: tradition.drums, accentPattern: "048c", gate: 0.78 },
      arrangement: { form, bars, energy: form.map((s) => sectionEnergy[s]), rare: [{ type: tradition.rare, probability: 0.15 }], forbidden: tradition.forbidden },
      dsp: {
        era: era2,
        highPassHz: bands[era2][0],
        lowPassHz: bands[era2][1],
        bus: ["basement", "horn", "disc", "mono"].includes(era2) ? "mono" : "stereo",
        surface: ["horn", "disc"].includes(era2),
        targetLufs: -14,
        room: style.dna.room,
        amp: delta.amp ?? tradition.amp
      }
    };
  }
  var records = Object.entries(traditions).map(([name, t]) => ({ id: name + "_base", delta: blueprint(styles2.get(t.source), t) }));
  for (const style of STYLE_CATALOG) {
    const variant = variants_default[style.id];
    if (!variant || !Object.hasOwn(traditions, variant.parent)) throw new Error("Missing archetype for " + style.id);
    const t = traditions[variant.parent];
    const p = blueprint(style, t, variant);
    const delta = style.id === t.source ? {} : {
      instrumentation: p.instrumentation,
      groove: { bpm: { default: style.bpm }, swing: p.groove.swing, ...variant.groove },
      harmony: { scale: p.harmony.scale, pitchClasses: p.harmony.pitchClasses, progression: p.harmony.progression, transitions: p.harmony.transitions, ...variant.harmony },
      gestures: { lead: style.dna.gesture, ...variant.gestures },
      dsp: p.dsp
    };
    if (delta.groove) delta.groove.bpm = { ...variant.groove?.bpm, default: style.bpm };
    records.push({ id: "legacy_" + style.id, parent: variant.parent + "_base", delta });
  }
  var legacy = compileRegistry(records);
  var familyRecords = Object.entries(families).map(([id, family]) => {
    const [style, , , , subdivision, accentPattern, lead, comp2, gate] = family;
    const p = legacy["legacy_" + style];
    const delta = {
      ...p,
      instrumentation: instrumentation({ ...styles2.get(style), dna: { ...styles2.get(style).dna, lead } }),
      groove: { ...p.groove, subdivision },
      gestures: { ...p.gestures, comp: comp2, accentPattern, gate }
    };
    return { id: "family_" + id, delta };
  });
  var byFamily2 = new Map(familyRecords.map((record) => [record.id, record.delta]));
  var keyData = {
    garage: "blues_hex",
    hip_hop: "dorian",
    trap: "aeolian",
    drill: "phrygian",
    punk: "aeolian",
    post_punk: "dorian",
    indie: "ionian",
    psych: "mixolydian",
    rnb: "dorian",
    house: "dorian",
    techno: "aeolian",
    breaks: "aeolian",
    electro: "dorian",
    disco: "mixolydian"
  };
  var details = /* @__PURE__ */ new Map();
  var archivedMix = /* @__PURE__ */ new Map();
  var previousDetails = /* @__PURE__ */ new Map();
  function canonicalRecord([id, name, familyId, tempo, color2, riff2, era2, tier = "expansion"], index) {
    const [source2, , wave, group] = families[familyId];
    const parent = "family_" + familyId, p = byFamily2.get(parent);
    const style = styles2.get(source2), overrides = heavy_default[id] ?? {};
    const bpm = overrides.bpm ?? tempo;
    const scale = overrides.mode ?? keyData[familyId] ?? style.scale;
    const lead = overrides.lead ?? colors[color2];
    if (!lead || !SCALES[scale]) throw new Error(id + ": unknown timbre or mode");
    const patchDNA = { ...style.dna, lead, comp: overrides.comp ?? style.dna.comp, bass: overrides.bass ?? style.dna.bass };
    if (source2 === "garage_punk_60s" && patchDNA.lead === "germanium_fuzz_guitar") patchDNA.lead = "clean_twang_guitar";
    const recording = overrides.era ?? era2;
    const [low, high] = bands[recording];
    const width = ["jazz_combo", "metal", "folk"].includes(familyId) ? 26 : 16;
    const min = Math.max(40, bpm - width), max = Math.min(260, bpm + width);
    const delta = {
      instrumentation: instrumentation({ ...style, dna: patchDNA }),
      groove: { bpm: { min, default: bpm, max }, swing: ["straight_8th", "straight_16th", "double_time", "half_time"].includes(p.groove.subdivision) ? 0.5 : p.groove.subdivision === "shuffle" ? 0.665 : p.groove.subdivision === "swung_8th" ? 0.62 : 0.575 },
      harmony: { scale, pitchClasses: SCALES[scale].degrees, maxLeap: overrides.maxLeap ?? p.harmony.maxLeap },
      gestures: { accentPattern: overrides.riff ?? riff2, gate: overrides.gate ?? p.gestures.gate },
      dsp: { era: recording, highPassHz: low, lowPassHz: high, bus: ["horn", "disc", "mono", "basement"].includes(recording) ? "mono" : "stereo", surface: ["horn", "disc"].includes(recording) }
    };
    const pocket2 = pockets_default[id];
    if (pocket2) {
      archivedMix.set(id, structuredClone(delta.instrumentation));
      const [pattern, part, drumDb] = pocket2;
      if (pattern) delta.gestures.drums = pattern;
      if (part) delta.instrumentation.comp = instrumentation({ ...style, dna: { ...patchDNA, comp: colors[part] } }).comp;
      if (drumDb != null) delta.instrumentation.drums.gainDb = drumDb;
    }
    index.set(id, { id, name, wave, parent, group, family: familyId, source: source2, releaseTier: tier, year: { horn: 1918, disc: 1940, mono: 1955, basement: 1966, early: 1965, tape: 1975, glass: 1986, war: 1998, modern: 2016 }[recording] });
    return { id, parent, delta };
  }
  var canonicalRecords = canonical_default.map((row) => canonicalRecord(row, details));
  var oldRecords = canonical_default.filter(([id]) => previous[id]).map(([id, name]) => canonicalRecord([id, name, ...previous[id].row], previousDetails));
  var prior = compileRegistry([...familyRecords, ...oldRecords]);
  for (const id of Object.keys(pockets_default)) if (!details.has(id)) throw Error("Unknown rhythm profile " + id);
  if (new Set(details.keys()).size !== CATALOG_TARGET_COUNT) throw new Error("Canonical catalog must contain exactly 361 unique IDs");
  var archive = compileRegistry([...familyRecords, ...canonicalRecords]);
  for (const id of Object.keys(parts_default)) if (!details.has(id)) throw Error("Unknown section style " + id);
  var registry = { ...archive };
  function applyPart({ id, family, source: source2 }, base, part = {}, launch = false) {
    const config = sections[family];
    if (!config) throw Error("Missing section settings for " + family);
    const grid = part.grid ?? pockets_default[id]?.[0] ?? config.grid;
    if (grid && !hasGrid(grid)) throw Error("Missing grid " + grid + " for " + id);
    const rule = part.rule ?? config.rule ?? base.gestures.comp;
    for (const field of Object.keys(part)) if (!["grid", "rule", "riff", "mode", "gate", "swing", "drumDb", ...roles2].includes(field))
      throw Error(id + ": unknown part override " + field);
    if (![
      "stride",
      "shell",
      "boogie",
      "thumb",
      "chop",
      "roll",
      "response",
      "power",
      "drone",
      "dyad",
      "chug",
      "scratch",
      "octave",
      "slice",
      "stab",
      "pedal",
      "triad",
      "strum",
      "skank",
      "swells",
      "contrast",
      "jangle",
      "montuno",
      "twoHands",
      "fingerstyle",
      "polka",
      "tejano",
      "breakdown",
      "tremolo",
      "extensions",
      "quartal",
      "barrelhouse",
      "triplets",
      "gospel_sway",
      "slow_blues_12_8"
    ].includes(rule))
      throw Error(id + ": unknown comping rule " + rule);
    const style = styles2.get(source2);
    const voices3 = { ...base.instrumentation };
    for (const role of roles2) {
      if (!part[role]) continue;
      const instrument = colors[part[role]] ?? part[role];
      const voice3 = instrumentation({ ...style, dna: { ...style.dna, [role]: instrument } })[role];
      voices3[role] = voice3;
    }
    if (part.drumDb != null) voices3.drums = { ...voices3.drums, gainDb: part.drumDb };
    const scale = part.mode ?? base.harmony.scale;
    const profile = {
      ...base,
      instrumentation: voices3,
      gestures: {
        ...base.gestures,
        comp: rule,
        drums: grid ?? base.gestures.drums,
        accentPattern: part.riff ?? base.gestures.accentPattern,
        gate: part.gate ?? base.gestures.gate
      },
      groove: { ...base.groove, swing: part.swing ?? base.groove.swing },
      harmony: { ...base.harmony, scale, pitchClasses: SCALES[scale].degrees, voicing: part.rule ?? base.harmony.voicing }
    };
    const resolved = launch ? launchProfile(id, profile, base.groove.bpm.default, part, voices3) : profile;
    return freezeDeep(validateGenre(resolved, null, id));
  }
  for (const info of details.values()) {
    const { id } = info;
    registry[id] = applyPart(info, archive[id], parts_default[id], !!roots[id]);
    if (roots[id]) info.year = roots[id].year;
  }
  var prior25 = Object.fromEntries([...previousDetails].map(([id, info]) => [id, applyPart(info, prior[id], previous[id].part)]));
  Object.freeze(registry);
  var ARCHETYPE_PROFILES = freezeDeep(Object.fromEntries(familyRecords.map((r) => [r.id, registry[r.id]])));
  var GENRE_CATALOG = freezeDeep(canonicalRecords.map(({ id }) => {
    const profile = registry[id], info = details.get(id);
    return { ...info, tags: [info.group, profile.groove.subdivision, profile.harmony.scale], profile };
  }));
  function resolveGenreId(id) {
    if (details.has(id) || id === "synthpop") return id;
    const normalized = slug(id);
    const target = aliasFor(normalized) ?? normalized;
    if (details.has(target)) return target;
    throw new RangeError("Unknown genre ID " + id);
  }
  function genreInfo(id) {
    if (id === "synthpop") return { id, name: styles2.get(id).name, source: id, family: "synth_pop", year: 1984 };
    return details.get(resolveGenreId(id));
  }
  function getGenreProfile(id) {
    const info = genreInfo(id);
    return registry[info.id] ?? legacy["legacy_" + info.source];
  }
  function genreTempo(id, options = {}) {
    id = resolveGenreId(id);
    if (options.blueprintVersion <= 25 && prior25[id]) return prior25[id].groove.bpm;
    const range = getGenreProfile(id).groove.bpm;
    if (id === "surf_rock" && options.blueprintVersion <= 23 && options.tempoFeel)
      return { ...range, min: 72, archived: true };
    if (id === "surf_rock" && options.tempoFeel && options.soundMode === "base") return { ...range, min: 72 };
    if (["garage_rock", "garage_punk_60s", "rock", "arena_rock"].includes(id) && !(options.blueprintVersion <= 22))
      return { ...range, min: Math.min(range.min, 88), max: Math.max(range.max, 164) };
    const settings = surfSettings({ ...options, genreId: id, soundMode: options.soundMode ?? (options.blueprintVersion === 20 ? "base" : "auto") });
    return settings ? { ...range, min: 72, default: settings.tempo } : range;
  }
  function versionedProfile(id, version) {
    if (version <= 24) return prior[id] ?? archive[id] ?? getGenreProfile(id);
    if (version === 25 && prior25[id]) return prior25[id];
    return getGenreProfile(id);
  }
  function createGenreSpec(id, overrides = {}) {
    return specForSeed(id, overrides, overrides.seed64 ?? overrides.seed);
  }
  function specForSeed(id, overrides, seed) {
    const current = genreInfo(id);
    const version = overrides.blueprintVersion ?? 26;
    const info = version <= 25 && previousDetails.get(current.id) || current;
    const legacy2 = version <= 22;
    const p = versionedProfile(info.id, version);
    if (overrides.tightness != null && !["raw", "working", "tight"].includes(overrides.tightness)) throw new RangeError("Unknown band tightness");
    const tempoFeel = legacy2 ? void 0 : overrides.tempoFeel ?? (overrides.bpm == null ? "auto" : "manual");
    const range = genreTempo(id, { ...overrides, tempoFeel });
    const bpm = overrides.bpm ?? range.default;
    if (!Number.isFinite(bpm) || bpm < range.min || bpm > range.max) throw new RangeError(info.name + " tempo range is " + range.min + "\u2013" + range.max + " BPM");
    const meter = overrides.meter ?? p.groove.meter;
    if (!meters.includes(meter)) throw new RangeError("Unsupported meter " + meter);
    const soundMode = overrides.soundMode ?? (overrides.blueprintVersion === 20 ? "base" : "auto");
    const mode = soundMode === "auto" && info.id === "surf_rock" ? "auto" : p.harmony.scale;
    const tempo = tempoFeel && seed != null ? tempoChoice(info.id, range, seed, tempoFeel, bpm) : { bpm, ...tempoFeel ? { tempoFeel } : {} };
    const settings = version >= 26 && roots[info.id] ? launchSettings(info.id, seed, tempo, overrides) : {};
    const year = legacy2 ? info.year : { surf_rock: 1963, garage_rock_revival: 2003 }[info.id] ?? info.year;
    return {
      year,
      key: "auto",
      mode,
      meter,
      structure: "auto",
      soundMode,
      recording: p.dsp.era,
      amp: p.dsp.amp,
      eraMode: true,
      matchLevel: true,
      surface: p.dsp.surface,
      targetLufs: p.dsp.targetLufs,
      ...overrides,
      ...legacy2 ? {} : { blueprintVersion: version },
      primaryStyleId: info.source,
      genreId: info.id,
      genreDNA: true,
      ...tempo,
      ...settings
    };
  }
  function composeGenreSong(id, seed, options = {}) {
    const spec = specForSeed(id, options, seed ?? options.seed64 ?? 0);
    const profile = versionedProfile(spec.genreId, spec.blueprintVersion);
    const archived = spec.blueprintVersion === 20 && archivedMix.get(spec.genreId);
    const info = spec.blueprintVersion <= 25 && previousDetails.get(spec.genreId) || genreInfo(id);
    return performGenre(spec, seed, archived ? { ...profile, instrumentation: archived } : profile, info.family);
  }

  // src/genres/sessions.js
  var waves = [
    [
      ["ragtime", "The Ticket Window", 0],
      ["honky_tonk", "One Empty Booth", 2],
      ["bluegrass", "Across the Switchback", 7],
      ["delta_blues", "The Levee Road", 4],
      ["chicago_blues", "After the Last Train", 9],
      ["bebop", "Platform Change", 5],
      ["cool_jazz", "Corner Table", 3],
      ["hard_bop", "Second Set on Mercer", 10],
      ["western_swing", "Two Left Boots", 2],
      ["stride_piano", "Rosewood Steps", 0]
    ],
    [
      ["surf_rock", "Point Break at Dawn", 4],
      ["garage_punk_60s", "Blown Fuse", 7],
      ["garage_rock_revival", "Load Out at Two", 9],
      ["punk_rock_u_s_original", "Last Token", 4],
      ["hardcore_punk", "Forty Seconds Late", 2],
      ["post_punk", "Vacant Signal", 11],
      ["psychedelic_rock", "Opal Hour", 0],
      ["grunge", "Overcast Avenue", 6],
      ["noise_pop_u_s_scene", "Snow on the Aerial", 7],
      ["emo_second_wave", "Map in Pencil", 2]
    ],
    [
      ["doom_metal_u_s_scene", "The Low Bell", 2],
      ["thrash_metal", "Switchyard Teeth", 4],
      ["blackgaze_u_s_scene", "Ice Curtain", 3],
      ["groove_metal", "Steel Tread", 2],
      ["technical_death_metal_u_s_wave", "Fault Geometry", 1],
      ["power_metal_u_s_style", "Signal on the Ridge", 9],
      ["nu_metal", "Loose Concrete", 1],
      ["sludge_metal_u_s_south", "River Tar", 0],
      ["mathcore", "Odd Junction", 6],
      ["deathcore", "Below Grade", 11]
    ],
    [
      ["motown_sound", "Saturday on Woodward", 5],
      ["deep_soul", "Back Room Brass", 10],
      ["p_funk_parliament_funkadelic", "Borrowed Satellite", 4],
      ["disco", "Mirror Tiles", 9],
      ["go_go", "On the Corner Again", 7],
      ["neo_soul", "A Little Behind", 3],
      ["new_jack_swing", "Double Stitch", 1],
      ["quiet_storm", "Midnight Receiver", 8],
      ["ska_punk_u_s_third_wave", "Up on Two", 2],
      ["southern_soul", "Porch Light Blue", 5]
    ],
    [
      ["boom_bap", "Milk Crate Tuesday", 5],
      ["trap_southern_trap", "Three Lanes South", 1],
      ["brooklyn_drill_ny_drill", "Beneath the El", 6],
      ["g_funk", "Westbound Ramp", 4],
      ["lo_fi_hip_hop", "Window Seat", 3],
      ["chicago_house_original", "Basement Address", 9],
      ["detroit_techno", "Assembly Hours", 0],
      ["electro_breaks_florida", "Causeway Loop", 2],
      ["footwork_chicago", "Cross-Step", 10],
      ["dubstep_u_s_brostep", "Half-Speed Crossing", 5]
    ],
    [
      ["yacht_rock", "Channel Markers", 2],
      ["tejano_tex_mex_pop", "Southbound Two-Step", 7],
      ["norte_o_u_s_crossover", "Accordion Postcard", 0],
      ["latin_rock_u_s_fusion", "The Plaza at Dusk", 9],
      ["chiptune_u_s_scene", "Five Extra Lives", 4],
      ["baroque_pop_u_s_wave", "Paper Crown", 5],
      ["tin_pan_alley_pop_u_s", "Matinee on Forty-Third", 10],
      ["sunshine_pop", "Blinds Up", 2],
      ["zydeco", "Bayou Crossing", 7],
      ["power_pop", "Letters From Summer", 9]
    ]
  ];
  var studies = [
    ["chicago_blues", "South Side \xB7 Bullet Mic", 9, 100, "south_side", 1954],
    ["chicago_blues", "Cypress Road \xB7 Swamp Shuffle", 4, 105, "swamp", 1955],
    ["chicago_blues", "West Side \xB7 Minor Blues", 2, 82, "west_side", 1955],
    ["chicago_blues", "After Hours \xB7 Slow Slide", 7, 88, "south_side", 1954],
    ["jump_blues", "Boogie at the Regent", 5, 150, "boogie", 1953],
    ["jump_blues", "Tenor on the Bandstand", 10, 166, "honk", 1951],
    ["jump_blues", "Piano at Closing Time", 0, 136, "boogie", 1954],
    ["jump_blues", "Last Call \xB7 Horn Shout", 3, 157, "honk", 1952],
    ["rhythm_and_blues_original", "King Street \xB7 Gospel Shout", 5, 97, "gospel_club", 1952],
    ["rhythm_and_blues_original", "Atlantic Avenue \xB7 Guitar Sting", 9, 127, "guitar_sting", 1953],
    ["rhythm_and_blues_original", "Meet Me Downstairs \xB7 Club Sway", 3, 111, "gospel_club", 1951],
    ["rhythm_and_blues_original", "Answer the Bell \xB7 Stop Time", 7, 116, "guitar_sting", 1952],
    ["doo_wop", "Church Basement \xB7 Close Harmony", 10, 74, "ballad", 1953, "clean"],
    ["doo_wop", "Corner Store \xB7 Bass Break", 0, 133, "bounce", 1954, "jazz"],
    ["doo_wop", "One Porch Light \xB7 Guitar Ballad", 5, 78, "ballad", 1951, "jazz"],
    ["doo_wop", "Sidewalk Serenade \xB7 Street Bounce", 7, 120, "bounce", 1952, "clarinet"]
  ].map(([genreId, title, key, bpm, flavor, year, topVoice], i) => Object.freeze({
    number: 90 + i,
    wave: 7,
    genreId,
    title,
    key: String(key),
    bpm,
    flavor,
    year,
    topVoice,
    seed: 260783 + (i + 1) * 421
  }));
  var STUDIO_SESSIONS = Object.freeze(waves.flatMap((rows, wave) => rows.map(([genreId, title, key], i) => {
    const number2 = 30 + wave * 10 + i;
    return Object.freeze({ number: number2, wave: wave + 1, genreId, title, key: String(key), seed: 2000003 + number2 * 1009 });
  })).concat(studies));
  function studioSessionSpec(number2) {
    const row = STUDIO_SESSIONS.find((s) => s.number === number2);
    if (!row) throw new RangeError("Unknown workshop session " + number2);
    const { flavor, bpm, year, topVoice } = row;
    const spec = createGenreSpec(row.genreId, {
      key: row.key,
      tempoFeel: "manual",
      ...flavor ? { seed: row.seed, flavor, bpm, year, topVoice, tightness: "working" } : {}
    });
    return { ...spec, title: row.title, seed: row.seed, style: spec.primaryStyleId, mode17: "era", level17: "match", wear17: spec.surface ? "on" : "off" };
  }

  // src/routing.js
  var roles3 = ["lead", "chords", "bass", "drums"];
  var controls = { lead: "library17", chords: "routeChords", bass: "routeBass", drums: "routeDrums" };
  function compatibleVoice(id, role) {
    if (!Object.hasOwn(specialistBanks, id)) return false;
    const target = specialistBanks[id][6] || "lead";
    return target === role || role === "chords" && target === "lead";
  }
  var voices = {
    rhodes_electric_piano: "wurlitzer",
    grand: "livingPiano",
    nylon: "spanish",
    acoustic_plucked_string: "archtop",
    banjo_5string_mylar: "membraneBanjo",
    resonator_biscuit_slide: "coneSlide",
    twelve_guitar: "twelveString",
    vox_combo_organ: "dividerCombo",
    hollow_guitar: "jazz",
    clean_twang_guitar: "clean",
    fender_jaguar_spring: "direct",
    accordion_reed_zydeco: "reedBox",
    brass_sax_lead: "tenor",
    clarinet: "clarinet",
    finger_electric_bass: "fingerYR",
    pick_rock_bass: "pickYR",
    upright_slap_bass: "slapUpright",
    sub_808_booming: "sineSub",
    drill_sliding_808: "sineSub",
    synth_arp_bass: "ladderSaw",
    funk_pocket_kit: "acousticKit",
    surf_tom_ride: "acousticKit",
    studio_rock_kit: "acousticKit",
    double_kick_kit: "acousticKit",
    hiphop_sp1200_kit: "choppedKit",
    trap_drill_ratchet_kit: "resonantKit",
    four_on_floor_kit: "punchKit"
  };
  var defaults = {
    ragtime: { lead: "livingPiano", chords: "livingPiano", bass: "uprightBass" },
    avant_garde_jazz_2: { drums: "acousticKit" },
    soul_jazz: { drums: "acousticKit" },
    electric_blues: { drums: "acousticKit" },
    chicago_blues: { drums: "acousticKit" },
    louisiana_swamp_blues: { drums: "acousticKit" },
    modern_electric_blues_revival: { drums: "acousticKit" },
    soul_blues: { drums: "acousticKit" },
    st_louis_blues: { lead: "livingPiano" },
    electro_folk_u_s_acts: { chords: "archtop" },
    boogie_funk: { drums: "dryKit" },
    urban_gospel_modern: { lead: "cp80" },
    contemporary_worship_pop: { chords: "livingPiano" },
    go_go: { drums: "latinKit" },
    surf_rock: { lead: "direct", chords: "base", bass: "pickYR", drums: "acousticKit" },
    singer_songwriter_folk: { lead: "archtop", chords: "archtop" },
    singer_songwriter_rock: { lead: "livingPiano", chords: "livingPiano", bass: "fingerYR", drums: "acousticKit" },
    bluegrass: { lead: "membraneBanjo", chords: "mandolin" },
    rockabilly: { bass: "slapUpright" },
    synthwave_retrowave_u_s_scene: { bass: "ladderPulse", drums: "dryKit" },
    g_funk: { bass: "ladderSaw", drums: "resonantKit" }
  };
  var responses = Object.freeze({
    direct: { owner: "lead", channel: 3 },
    jazz: { owner: "lead", channel: 3 },
    // RC1 imports
    oohsPad: { owner: "chords", channel: 10, instrument: "voice_oohs", gm: true },
    honk: { owner: "lead", channel: 4 },
    harp: { owner: "lead", channel: 7, instrument: "harmonica_chicago_amp" },
    tenor: { owner: "lead", channel: 8 },
    brassStab: { owner: "chords", channel: 5 },
    brassSwell: { owner: "chords", channel: 6 }
  });
  var clusterRooms = Object.freeze({
    chicago_blues: "chess_mono_54",
    jump_blues: "jump_club_52",
    rhythm_and_blues_original: "atlantic_king_52",
    doo_wop: "doowop_hall_53"
  });
  function launchPalette(id, spec) {
    const west = spec.flavor === "west_side", swamp = spec.flavor === "swamp";
    const palette = { bass: "uprightBass", chords: "livingPiano", drums: "acousticKit" };
    switch (id) {
      case "chicago_blues":
        return { ...palette, lead: west ? "direct" : "harp", chords: west ? "livingPiano" : "clean", drums: swamp ? "brushKit" : "acousticKit" };
      case "jump_blues":
        return { ...palette, lead: "tenor" };
      case "rhythm_and_blues_original":
        return { ...palette, lead: "clean" };
      case "doo_wop":
        return { ...palette, lead: ["jazz", "clean"].includes(spec.topVoice) ? spec.topVoice : "clarinet", drums: "brushKit" };
    }
  }
  function auxiliaryHit(id, pitch) {
    return (id === "acousticKit" || id === "brushKit") && (pitch === 39 || pitch === 54 || pitch === 56 || pitch === 58 || pitch > 59);
  }
  function usesPercussionLane(id, track) {
    return Boolean((id === "brushKit" || track?.separatePercussion !== false) && track?.events.some((e) => auxiliaryHit(id, e.pitch)));
  }
  function kitCovers(id, track) {
    if (!track || track.silent || id === "auto" || id === "base" || id == null) return true;
    if (!compatibleVoice(id, "drums")) return false;
    const [, , , , low, high] = specialistBanks[id];
    return !track.events.some((e) => Number.isFinite(e.pitch) && (e.pitch < low || e.pitch > high) && !((track.separatePercussion !== false || id === "brushKit") && auxiliaryHit(id, e.pitch) && e.pitch <= 81));
  }
  function checkKit(id, track) {
    if (!kitCovers(id, track)) {
      const name = specialistBanks[id]?.[3] || "This kit";
      throw Object.assign(Error(name + " cannot play all the percussion in this arrangement. Choose Follow palette or GeneralUser GS."), { code: "KIT_RANGE" });
    }
  }
  function validateRoutes(spec) {
    for (const [role, field] of Object.entries(controls)) {
      const id = spec[field];
      if (id === void 0 || id === "auto" || id === "base") continue;
      if (role === "bass" && id === "livingPiano" && !(spec.blueprintVersion >= 26)) continue;
      if (typeof id !== "string" || !Object.hasOwn(specialistBanks, id) || role !== "lead" && !compatibleVoice(id, role))
        throw Error("Unknown or incompatible " + role + " SoundFont.");
    }
  }
  function planBanks(spec, tracks) {
    const id = spec.genreId || spec.primaryStyleId;
    const auto = spec.soundMode === "auto";
    const legacyDefault = id === "surf_rock" && ["keys", "acoustic"].includes(spec.surfVoice) ? { ...defaults.surf_rock, lead: spec.surfVoice === "acoustic" ? "archtop" : "direct", chords: "wurlitzer" } : defaults[id];
    const modern = spec.blueprintVersion >= 25;
    const latin = [
      "latin_rock_u_s_fusion",
      "freestyle_latin_freestyle",
      "latin_trap_u_s_crossover",
      "moombahton",
      "tejano_tex_mex_pop",
      "afro_gospel_u_s_scene",
      "go_go_funk"
    ].includes(id);
    const preferred = modern && latin ? { ...legacyDefault, drums: "latinKit" } : legacyDefault;
    const modern26 = spec.blueprintVersion >= 26;
    const palette = modern26 ? launchPalette(id, spec) ?? preferred : id === "ragtime" ? { ...preferred, bass: "livingPiano" } : id === "synthwave_retrowave_u_s_scene" ? void 0 : preferred;
    const routes = {};
    const legacyRole = specialistBanks[spec.library17]?.[6] || "lead";
    for (const role of roles3) {
      const track = tracks[role], inst = track.patch.instrumentId;
      let selection = spec[controls[role]] || "auto";
      if (legacyRole !== "lead" && role === "lead") selection = "auto";
      if (legacyRole !== "lead" && role === legacyRole) selection = spec.library17;
      if (selection === "auto") {
        const custom = role === "lead" && spec.leadGear || role === "chords" && spec.rhythmGear;
        selection = auto && (!custom && palette?.[role] || compatibleVoice(voices[inst], role) && voices[inst]) || "base";
        if (modern26 && auto && inst === "alto_sax") selection = "alto";
        if (modern26 && auto && inst === "bari_sax") selection = "bari";
        if (modern26 && auto && inst === "hammond_b3_organ" && (!palette?.[role] || custom)) selection = "b3";
        if (modern26 && auto && inst === "harmonica_chicago_amp" && (!palette?.[role] || custom)) selection = "harp";
        if (modern && auto && !custom && inst === "highgain_4x12_metal" && role === "chords") selection = "dampedGain";
        if (role === "bass" && auto && id === "surf_rock" && spec.tempoBand) selection = "fingerYR";
        if (auto && role === "bass" && track.dropBass) selection = "sineSub";
        if (role === "drums" && !kitCovers(selection, track)) {
          selection = "base";
        }
      }
      if (selection === "base") continue;
      if (!compatibleVoice(selection, role) && !(role === "bass" && selection === "livingPiano" && !modern26)) throw Error("Invalid " + role + " SoundFont: " + selection);
      if (role === "drums") checkKit(selection, track);
      if (!track.silent && track.noteCount) routes[role] = selection;
    }
    if (auto) for (const role of ["lead", "chords"]) {
      for (const voice3 of tracks[role].voices || []) {
        if (!responses[voice3.id]?.gm) routes[voice3.id] = voice3.id;
      }
    }
    return routes;
  }
  function bindRoutes(routes, manifest, base) {
    const entries = {};
    for (const [role, id] of Object.entries(routes || {})) {
      const secondary = Object.hasOwn(responses, role) && role === id && compatibleVoice(id, "lead");
      const archived = role === "bass" && id === "livingPiano";
      if (!secondary && !archived && (!roles3.includes(role) || !compatibleVoice(id, role))) throw Error("Invalid specialist " + role + ": " + id);
      const bankId = specialistBanks[id][0].toLowerCase();
      const row = manifest?.banks.find((b) => b.id === bankId);
      if (!row?.path || !/^[a-f0-9]{64}$/i.test(row.sha256)) throw Error("Missing registered SoundFont or checksum for " + bankId);
      entries[role] = { id, bankId, sha256: row.sha256, url: base ? new URL(row.path, base).href : row.path };
    }
    return entries;
  }
  function routedKeys(entries, selectedRoles) {
    return Object.keys(entries).filter((k) => !selectedRoles || selectedRoles.includes(responses[k]?.owner ?? k));
  }
  function partitionRoutes(entries) {
    const groups3 = /* @__PURE__ */ new Map();
    const weights = { lead: 3, chords: 3, drums: 2, bass: 1 };
    for (const role of ["lead", "chords", "drums", "bass"]) {
      const keys2 = routedKeys(entries, [role]).map((k) => entries[k].bankId);
      const joined = { roles: [role], weight: weights[role], banks: new Set(keys2) };
      for (const [k, g] of groups3) {
        if (!keys2.some((key) => g.banks.has(key))) continue;
        joined.roles.push(...g.roles);
        joined.weight += g.weight;
        for (const bank2 of g.banks) joined.banks.add(bank2);
        groups3.delete(k);
      }
      groups3.set(role, joined);
    }
    const result = [[], []], cost = [0, 0];
    for (const group of [...groups3.values()].sort((a, b) => b.weight - a.weight)) {
      const index = cost[0] <= cost[1] ? 0 : 1;
      result[index].push(...group.roles);
      cost[index] += group.weight;
    }
    return result;
  }

  // src/project/song.ts
  function compositionSeed(spec, seed) {
    if (!spec.genreDNA || spec.seed64 === void 0) return seed;
    if (typeof spec.seed64 !== "string" || !/^[0-9]{1,20}$/.test(spec.seed64) || BigInt(spec.seed64) > 0xffffffffffffffffn) {
      throw Error("Invalid project seed64.");
    }
    return spec.seed64;
  }
  function integer2(value, low, high) {
    return typeof value === "number" && Number.isSafeInteger(value) && value >= low && value <= high;
  }
  function object2(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  function validateEdit(value) {
    if (!object2(value) || !integer2(value.section, 0, 255) || !integer2(value.index, 0, 65535) || value.voice !== "leadEvents" && value.voice !== "bassEvents" || !integer2(value.midi, 0, 127) || typeof value.velocity !== "number" || !(value.velocity > 0 && value.velocity <= 1)) {
      throw Error("Invalid note address, pitch or velocity.");
    }
  }
  function changedNote(n, change, width) {
    const { midi, velocity } = change;
    const step8 = change.step8 === void 0 ? n.step8 : change.step8;
    const duration8 = change.duration8 === void 0 ? n.duration8 : change.duration8;
    if ((change.step8 !== void 0 || change.duration8 !== void 0) && (!Number.isFinite(step8) || !Number.isFinite(duration8) || step8 < 0 || duration8 <= 0 || step8 + duration8 > width + 1e-8)) throw Error("Keep the note inside this section.");
    return { ...n, midi, velocity, step8, duration8 };
  }
  function editNote(song, change) {
    validateEdit(change);
    const section = song.sections[change.section];
    const notes = section?.[change.voice];
    if (!notes?.[change.index]) throw Error("The selected note is outside this arrangement.");
    const next = notes.slice();
    next[change.index] = changedNote(notes[change.index], change, section.gridEighths);
    const sections2 = song.sections.slice();
    sections2[change.section] = { ...section, [change.voice]: next };
    return { ...song, sections: sections2 };
  }
  var Takes = class {
    cache = /* @__PURE__ */ new Map();
    song;
    compose;
    constructor(song, compose) {
      this.song = song;
      this.compose = compose;
    }
    section(lane, i) {
      if (!this.cache.has(lane)) {
        const { spec, seed } = this.song;
        const input = lane ? { ...spec, takeSeed: Number(spec.takeSeed ?? 0) + lane >>> 0 } : spec;
        this.cache.set(lane, this.compose(input, compositionSeed(input, seed)));
      }
      const section = this.cache.get(lane).sections[i];
      if (!section || section.gridEighths !== this.song.sections[i].gridEighths) {
        throw Error("The alternate take does not match the arrangement.");
      }
      return section;
    }
    baseline(takes) {
      if (takes !== void 0 && (!Array.isArray(takes) || takes.length !== this.song.sections.length || !takes.every((n) => integer2(n, 0, 3)))) throw Error("Invalid section takes.");
      const sections2 = this.song.sections.map((_, i) => this.section(takes?.[i] ?? 0, i));
      const result = { ...this.song, sections: sections2 };
      if (takes?.some(Boolean)) result.sectionTakes = takes.slice();
      else delete result.sectionTakes;
      return result;
    }
    select(song, { first, last, lane }) {
      if (!integer2(first, 0, song.sections.length - 1) || !integer2(last, first, song.sections.length - 1) || !integer2(lane, 0, 3)) throw Error("Invalid take range.");
      const selection = song.sections.map((_, i) => song.sectionTakes?.[i] ?? 0);
      const sections2 = song.sections.slice();
      for (let i = first; i <= last; i++) {
        if (selection[i] === lane) continue;
        const edits = sectionEdits(this.section(selection[i], i), song.sections[i], i);
        let replacement = this.section(lane, i);
        if (edits.length) {
          replacement = { ...replacement, leadEvents: replacement.leadEvents.slice(), bassEvents: replacement.bassEvents.slice() };
          for (const edit of edits) {
            const notes = replacement[edit.voice];
            if (!notes[edit.index]) throw Error("This take cannot retain the edited note.");
            notes[edit.index] = changedNote(notes[edit.index], edit, replacement.gridEighths);
          }
        }
        sections2[i] = replacement;
        selection[i] = lane;
      }
      const result = { ...song, sections: sections2 };
      if (selection.some(Boolean)) result.sectionTakes = selection;
      else delete result.sectionTakes;
      return result;
    }
  };
  function sectionEdits(section, saved, s) {
    const edits = [];
    const copy = { ...section };
    for (const voice3 of ["leadEvents", "bassEvents"]) {
      if (saved?.[voice3]?.length !== section[voice3].length) throw Error("Note count differs from the saved arrangement.");
      copy[voice3] = section[voice3].map((note2, i) => {
        const { midi, velocity, step8, duration8 } = saved[voice3][i];
        if (midi === note2.midi && velocity === note2.velocity && step8 === note2.step8 && duration8 === note2.duration8) return note2;
        const change = { section: s, voice: voice3, index: i, midi, velocity };
        if (step8 !== note2.step8) change.step8 = step8;
        if (duration8 !== note2.duration8) change.duration8 = duration8;
        validateEdit(change);
        edits.push(change);
        return changedNote(note2, change, section.gridEighths);
      });
    }
    if (JSON.stringify(copy) !== JSON.stringify(saved)) throw Error("This score uses arrangement edits that this project version cannot reproduce.");
    return edits;
  }
  function snapshot(song, takes) {
    const original = takes.baseline(song.sectionTakes);
    if (!Array.isArray(song.sections) || original.sections.length !== song.sections.length) throw Error("Section count differs from the saved arrangement.");
    const edits = original.sections.flatMap((sec, i) => sectionEdits(sec, song.sections[i], i));
    return original.sectionTakes ? { sectionTakes: original.sectionTakes, edits } : { edits };
  }
  function recreate(doc, takes) {
    if (!object2(doc) || !Array.isArray(doc.edits) || doc.edits.length > 32768) throw Error("Invalid project edit list.");
    const song = takes.baseline(doc.sectionTakes);
    const copied = /* @__PURE__ */ new Set();
    for (const edit of doc.edits) {
      validateEdit(edit);
      const section = song.sections[edit.section];
      if (!section?.[edit.voice][edit.index]) throw Error("The selected note is outside this arrangement.");
      if (!copied.has(edit.section)) {
        song.sections[edit.section] = { ...section, leadEvents: section.leadEvents.slice(), bassEvents: section.bassEvents.slice() };
        copied.add(edit.section);
      }
      const notes = song.sections[edit.section][edit.voice];
      notes[edit.index] = changedNote(notes[edit.index], edit, section.gridEighths);
    }
    return song;
  }
  var NoteHistory = class {
    past = [];
    future = [];
    takes;
    song;
    constructor(song, compose) {
      this.song = song;
      if (compose) this.takes = new Takes(song, compose);
    }
    // Rebase only recording options. Undoing note edits must keep the new rig.
    replaceSound(spec) {
      const update = (song) => ({ ...song, spec });
      const rebase = (e) => ({ ...e, before: update(e.before), after: update(e.after) });
      this.past = this.past.map(rebase);
      this.future = this.future.map(rebase);
      return this.song = update(this.song);
    }
    get canUndo() {
      return this.past.length > 0;
    }
    get canRedo() {
      return this.future.length > 0;
    }
    apply(command) {
      let next;
      if ("type" in command && command.type === "comp") {
        if (!this.takes) throw Error("A composer is required to select a take.");
        next = this.takes.select(this.song, command);
      } else next = editNote(this.song, command);
      this.past.push({ before: this.song, command: { ...command }, after: next });
      if (this.past.length > 100) this.past.shift();
      this.future = [];
      return this.song = next;
    }
    undo() {
      const entry = this.past.pop();
      if (entry) {
        this.future.push(entry);
        this.song = entry.before;
      }
      return this.song;
    }
    redo() {
      const entry = this.future.pop();
      if (entry) {
        this.past.push(entry);
        this.song = entry.after;
      }
      return this.song;
    }
    journal(compose) {
      const entries = [...this.past, ...this.future.slice().reverse()];
      const first = entries[0]?.before ?? this.song;
      return { initial: snapshot(first, new Takes(first, compose)), commands: entries.map((e) => ({ ...e.command })), cursor: this.past.length };
    }
  };
  function saveProject(song, title, compose, history) {
    const project = {
      schema: "RockNRolla.Project",
      appVersion: APP_VERSION,
      version: 2,
      title,
      seed: song.seed,
      musicSpec: structuredClone(song.spec),
      ...snapshot(song, new Takes(song, compose))
    };
    if (history?.song === song && (history.canUndo || history.canRedo)) project.history = history.journal(compose);
    if (new TextEncoder().encode(JSON.stringify(project)).length > 8 * 1024 * 1024) throw Error("Project exceeds 8 MiB.");
    return project;
  }
  function openProject(text, compose, knownGenres) {
    if (text.length > 8 * 1024 * 1024) throw Error("Project exceeds 8 MiB.");
    const doc = JSON.parse(text, (key, value) => {
      if (["__proto__", "prototype", "constructor"].includes(key)) throw Error("Invalid project key.");
      return value;
    });
    if (object2(doc) && object2(doc.musicSpec)) {
      const data = doc.musicSpec;
      const missingPrimary = !knownGenres.includes(String(data.primaryStyleId));
      if ((data.genreId != null || missingPrimary) && typeof (data.genreId ?? data.primaryStyleId) === "string") {
        const key = resolveGenreId(data.genreId ?? data.primaryStyleId);
        const row = GENRE_CATALOG.find((entry) => entry.id === key);
        if (row && (missingPrimary || data.genreId !== key)) {
          data.genreId = row.id;
          data.primaryStyleId = row.source;
          data.genreDNA = true;
        }
      }
    }
    if (!object2(doc) || !integer2(doc.seed, 0, 4294967295) || !object2(doc.musicSpec) || typeof doc.title !== "string" || doc.title.length > 500 || !knownGenres.includes(String(doc.musicSpec.primaryStyleId))) throw Error("Invalid project header or unknown style.");
    const native = doc.schema === "RockNRolla.Project";
    if (native ? doc.version !== 1 && doc.version !== 2 : doc.schema !== void 0 || !Array.isArray(doc.sections)) throw Error("Unsupported project version or MusicSpec document.");
    const spec = doc.musicSpec;
    if (spec.meter !== void 0 && !["4/4", "2/4", "3/4", "5/4", "6/8", "7/8", "12/8"].includes(String(spec.meter))) throw Error("Unsupported meter.");
    if (spec.rate17 !== void 0 && !["22050", "44100", "48000"].includes(String(spec.rate17))) throw Error("Unsupported sample rate.");
    if (native && doc.version === 1 && spec.genreDNA) spec.blueprintVersion = 20;
    validateRoutes(spec);
    if (spec.tempoFeel !== void 0 && !feels.includes(String(spec.tempoFeel))) throw Error("Unsupported tempo feel.");
    if (spec.genreDNA && spec.soundMode === void 0) spec.soundMode = "base";
    if (spec.tempoFeel !== void 0 && spec.blueprintVersion === void 0) spec.blueprintVersion = 23;
    if (spec.genreDNA && spec.soundMode === "base" && spec.blueprintVersion === void 0) spec.blueprintVersion = 21;
    if (spec.tempoFeel === void 0 && spec.blueprintVersion === void 0 && (spec.genreDNA && spec.soundMode === "auto" || spec.primaryStyleId === "surf_rock" && !spec.schema)) spec.blueprintVersion = 22;
    const [minimum, maximum] = spec.genreDNA ? [40, 260] : [60, 210];
    if (spec.bpm !== void 0 && (typeof spec.bpm !== "number" || !(spec.bpm >= minimum && spec.bpm <= maximum))) throw Error("Tempo is outside the engine range.");
    if (spec.sectionSeeds !== void 0 && (!Array.isArray(spec.sectionSeeds) || spec.sectionSeeds.length > 256 || !spec.sectionSeeds.every((seed) => integer2(seed, 0, 4294967295)))) throw Error("Invalid section seeds.");
    const base = compose(spec, compositionSeed(spec, doc.seed));
    if (base.seed !== doc.seed) throw Error("Saved seed does not match the project seed64.");
    const takes = new Takes(base, compose);
    const saved = native ? doc : snapshot({ ...base, sections: doc.sections }, takes);
    const song = recreate(saved, takes);
    if (doc.version === 2 && doc.history !== void 0) {
      const journal = doc.history;
      if (!object2(journal) || !Array.isArray(journal.commands) || journal.commands.length > 100 || !integer2(journal.cursor, 0, journal.commands.length)) throw Error("Invalid project history.");
      const history = new NoteHistory(recreate(journal.initial, takes), compose);
      for (const command of journal.commands) {
        if (!object2(command)) throw Error("Invalid history entry.");
        history.apply(command);
      }
      for (let i = journal.cursor; i < journal.commands.length; i++) history.undo();
      if (JSON.stringify(song.sections) !== JSON.stringify(history.song.sections) || JSON.stringify(song.sectionTakes) !== JSON.stringify(history.song.sectionTakes)) throw Error("Saved history disagrees with the score.");
      return { title: doc.title, song: history.song, history };
    }
    return { title: doc.title, song, history: new NoteHistory(song, compose) };
  }

  // src/project/roll.js
  var strings2 = { leadEvents: [64, 59, 55, 50, 45, 40], bassEvents: [43, 38, 33, 28] };
  var noteName = (midi) => ["C", "C\u266F", "D", "E\u266D", "E", "F", "F\u266F", "G", "A\u266D", "A", "B\u266D", "B"][midi % 12] + (Math.floor(midi / 12) - 1);
  var clamp4 = (x, min, max) => Math.max(min, Math.min(max, x));
  function tabPositions(events, voice3) {
    const tuning2 = strings2[voice3];
    let position2 = 3, previous2 = 0;
    return events.map((event) => {
      const choices = tuning2.map((open, string2) => ({ string: string2, fret: event.midi - open })).filter(({ fret }) => fret >= 0 && fret <= 21);
      if (!choices.length) return { string: tuning2.length, fret: "\xD7" };
      const cost = ({ string: string2, fret }) => (fret === 0 ? 0.35 : Math.abs(fret - position2)) + Math.abs(string2 - previous2) * 0.45;
      const choice = choices.sort((a, b) => cost(a) - cost(b))[0];
      choice.shift = choice.fret !== 0 && Math.abs(choice.fret - position2) > 5;
      previous2 = choice.string;
      if (choice.fret) position2 = choice.fret;
      return choice;
    });
  }
  function snapPitch(midi, tonic, degrees) {
    if (!degrees?.length) return midi;
    for (let d = 0; d <= 12; d++) {
      for (const n of [midi + d, midi - d]) {
        if (n >= 0 && n <= 127 && degrees.includes((n - tonic + 120) % 12)) return n;
      }
    }
    return midi;
  }
  function rollLayout(sec, voice3, tab, viewportWidth, zoom = 1) {
    const events = sec[voice3];
    const min = Math.min(...events.map((n) => n.midi), events[0]?.midi ?? 60) - 2;
    const max = Math.max(...events.map((n) => n.midi), events[0]?.midi ?? 60) + 2;
    const tuning2 = strings2[voice3];
    const rows = tab ? tuning2.length + 1 : Math.max(12, max - min + 1);
    const cell = tab ? 25 : clamp4(220 / rows, 10, 20);
    const top = 27, left = 42, bottom = top + rows * cell;
    const width = Math.round(Math.max(viewportWidth, left + Math.ceil(sec.gridEighths * 21) + 6) * zoom);
    return { top, left, bottom, width, height: bottom + 58, cell, rows, max, tuning: tuning2, unit: (width - left - 6) / sec.gridEighths, tab, voice: voice3 };
  }
  function paintRoll(canvas, layout, sec, events, selected, activeScale) {
    const { top, left, bottom, width, height, cell, rows, max, tuning: tuning2, tab, unit, voice: voice3 } = layout;
    const dpr = Math.min(2, window.devicePixelRatio || 1), ctx = canvas.getContext("2d");
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.height = height + "px";
    canvas.parentElement.style.width = width + "px";
    ctx.scale(dpr, dpr);
    const rect = (color2, x, y, w, h) => {
      ctx.fillStyle = color2;
      ctx.fillRect(x, y, w, h);
    };
    const label = (text, x, y, fill = "#9eb3ca", align = "left") => {
      ctx.fillStyle = fill;
      ctx.textAlign = align;
      ctx.fillText(text, x, y);
    };
    ctx.font = "11px ui-monospace, monospace";
    ctx.textBaseline = "middle";
    rect("#091522", 0, 0, width, height);
    for (let row = 0; row < rows; row++) {
      const pitch = max - row, y = top + row * cell;
      if (tab) {
        const playable = row < tuning2.length;
        if (playable) rect("#496077", left, y + cell / 2, width - left, 1);
        label(playable ? noteName(tuning2[row]) : "Out", 7, y + cell / 2, playable ? "#b4c6da" : "#e6ac79");
      } else {
        const inScale = activeScale(pitch);
        rect(inScale ? "#162c3d" : "#111e2e", left, y, width - left, cell - 1);
        if (cell > 13 || pitch % 12 === 0 || pitch === events[selected]?.midi)
          label(noteName(pitch), 6, y + cell / 2, pitch === events[selected]?.midi ? "#ffcf82" : inScale ? "#a5ccdc" : "#65768e");
      }
    }
    const perBar = sec.gridEighths / sec.bars;
    for (let bar = 0; bar < sec.bars; bar++) {
      const x = left + bar * unit * perBar;
      rect("#405570", x, top, 1, height - top);
      label(String(bar + 1), x + 4, 13);
      label(sec.chordNames?.[bar] ?? "", x + 27, 13, "#95dacd");
      for (let beat2 = 1; beat2 < perBar; beat2++) rect(beat2 % 2 ? "#253246" : "#324254", x + unit * beat2, top, 1, height - top);
    }
    rect("#415874", 0, bottom, width, 1);
    label("VEL", 7, bottom + 15);
    const positions = tab ? tabPositions(events, voice3) : null;
    const boxes = events.map((event, i) => {
      const x = left + event.step8 * unit;
      const y = top + (tab ? positions[i].string : max - event.midi) * cell;
      const w = Math.max(tab ? 20 : 5, event.duration8 * unit - 1);
      const h = cell - 2;
      const v = Math.max(2, Math.min(event.velocity, 1) * 46);
      return { x, y, w, h, v };
    });
    const order = events.map((_, i) => i).filter((i) => i !== selected);
    if (events[selected]) order.push(selected);
    order.forEach((i) => {
      const { x, y, w, h, v } = boxes[i], event = events[i];
      const color2 = i === selected ? "#ffcc81" : voice3 === "leadEvents" ? "#68dcca" : "#92baff";
      rect(color2, x, y, w, h);
      if (tab) label(String(positions[i].fret), x + 10, y + h / 2, "#0b1e2f", "center");
      else if (w > 28 && h >= 11) label(noteName(event.midi), x + 3, y + h / 2, "#102436");
      if (!tab && i === selected && w > 10) rect("#7c5015", x + w - 4, y + 2, 2, h - 4);
      rect(color2, x, height - 4 - v, Math.min(8, w), v);
    });
    if (!events.length) label("This part rests here. Choose another part or section.", left + 10, top + 30);
    return boxes;
  }
  var partColors = ["#68dcca", "#c9a8fc", "#91baff", "#efbc7c"];
  function overview(sec) {
    const canvas = document.createElement("canvas");
    canvas.width = 450;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ["leadEvents", "compEvents", "bassEvents", "drumEvents"].forEach((field, lane) => {
      const events = sec[field], pitches = events.map((e) => e.midi ?? e.chordMidis?.[0] ?? (e.type === "kick" ? 36 : e.type === "snare" ? 40 : 44));
      const min = Math.min(...pitches), range = Math.max(1, Math.max(...pitches) - min);
      ctx.fillStyle = "#081829";
      ctx.fillRect(0, lane * 32, 450, 30);
      ctx.fillStyle = partColors[lane];
      events.forEach((e, i) => {
        const y = lane * 32 + 23 - 20 * (pitches[i] - min) / range;
        ctx.globalAlpha = clamp4(e.velocity * 3, 0.55, 1);
        ctx.fillRect(450 * e.step8 / sec.gridEighths, y, Math.max(4, (e.duration8 ?? 0.25) * 450 / sec.gridEighths - 1), 5);
      });
      ctx.globalAlpha = 1;
    });
    canvas.setAttribute("aria-hidden", "true");
    return canvas;
  }

  // src/project/editor.js
  var $ = (id) => document.getElementById(id);
  var lanes = ["A", "B", "C", "D"];
  var node = (tag, text, css = "") => {
    const el = document.createElement(tag);
    el.textContent = text;
    el.className = css;
    return el;
  };
  var round = (x) => +x.toFixed(5);
  function bindScoreEditor({ getSong, getTitle, compose, genres, preflight, restore, save, notify, degrees, cue, timeline, ready }) {
    const section = $("scoreSection"), voice3 = $("scoreVoice"), note2 = $("scoreNote");
    const roll = $("editRoll"), pitch = $("scorePitch"), velocity = $("scoreVelocity");
    const step = $("scoreStep"), duration = $("scoreDuration"), board = $("takeBoard");
    const status = (text) => {
      $("editStatus").textContent = text;
    };
    const fail = (err) => {
      status(err.message);
      notify(err.message);
    };
    let history, boxes = [], layout, tab = false, drag = null, swipe = null, rendering = false;
    const current = () => getSong()?.sections[+section.value];
    const notes = () => current()?.[voice3.value] || [];
    const selected = () => notes()[note2.selectedIndex];
    const inScale = (midi) => degrees(current()?.key).includes((midi - getSong().tonic + 120) % 12);
    const lock = (midi) => $("scaleLock").checked ? snapPitch(midi, getSong().tonic, degrees(current()?.key)) : midi;
    const pane = $("rollViewport");
    function controls2() {
      $("applyNote").disabled = !selected();
      $("undoNote").disabled = rendering || !history?.canUndo;
      $("redoNote").disabled = rendering || !history?.canRedo;
      $("cueSection").disabled = rendering || !ready();
    }
    function draw2(preview = null) {
      if (!current()) return;
      const events = notes().slice();
      if (preview) events[note2.selectedIndex] = preview;
      else layout = rollLayout(current(), voice3.value, tab, pane.clientWidth, +$("rollZoom").value);
      const n = events[note2.selectedIndex];
      pitch.value = n?.midi ?? "";
      velocity.value = n ? Math.max(1, Math.round(n.velocity * 100)) : "";
      step.value = n ? round(n.step8) : "";
      duration.value = n ? round(n.duration8) : "";
      for (const field of [pitch, velocity, step, duration]) field.disabled = !n;
      boxes = paintRoll(roll, layout, current(), events, note2.selectedIndex, inScale);
      roll.setAttribute("aria-label", (tab ? "Tablature" : "Piano roll") + " for " + current().name + ", " + voice3.selectedOptions[0].text);
      $("viewRoll").setAttribute("aria-pressed", String(!tab));
      $("viewTab").setAttribute("aria-pressed", String(tab));
      $("rollHint").textContent = tab ? "Standard tuning \xB7 21 frets. \xD7 marks an out-of-range note. Drag sideways to move an attack or adjust the velocity lane below." : "Drag a note to change pitch or timing. Drag its right edge to resize. Drag a velocity bar to change dynamics. Blue rows mark scale tones.";
      let readout = "Rest";
      if (n) {
        const bar = Math.floor(n.step8 / current().eighthsPerBar);
        const chord2 = current().chordNames?.[bar] ?? "";
        const details2 = [noteName(n.midi), "Bar " + (bar + 1), chord2, "Velocity " + Math.round(n.velocity * 100) + "%"];
        if (tab) {
          const pos = tabPositions(events, voice3.value)[note2.selectedIndex];
          details2.push(pos.fret === "\xD7" ? "Out of range" : (pos.shift ? "Shift \xB7 " : "") + "String " + (pos.string + 1) + " \xB7 Fret " + pos.fret);
        }
        readout = details2.filter(Boolean).join("  \xB7  ");
      }
      $("positionReadout").textContent = readout;
      panState();
      controls2();
    }
    function panState() {
      $("panLeft").disabled = pane.scrollLeft < 1;
      $("panRight").disabled = pane.scrollLeft + pane.clientWidth >= pane.scrollWidth - 1;
    }
    pane.onscroll = panState;
    $("panLeft").onclick = () => {
      pane.scrollLeft -= layout.unit * current().eighthsPerBar;
    };
    $("panRight").onclick = () => {
      pane.scrollLeft += layout.unit * current().eighthsPerBar;
    };
    $("rollZoom").onchange = () => {
      draw2();
      const box = boxes[note2.selectedIndex];
      if (box) pane.scrollLeft = box.x - pane.clientWidth * 0.25;
    };
    function fillNotes(preserve = false) {
      const i = preserve ? note2.selectedIndex : 0;
      note2.replaceChildren(...notes().map((n, j) => new Option(j + 1 + " \xB7 " + noteName(n.midi), j)));
      note2.selectedIndex = clamp4(i, 0, note2.length - 1);
      draw2();
    }
    function boardSelection() {
      for (const el of board.querySelectorAll("[data-part]")) el.setAttribute("aria-pressed", String(+el.dataset.part === +section.value));
    }
    function drawBoard(song) {
      board.style.gridTemplateColumns = "62px " + song.sections.map((s) => s.bars + "fr").join(" ");
      board.style.minWidth = 80 + song.sections.reduce((n, s) => n + Math.max(s.bars * 13, 88), 0) + "px";
      const keys2 = node("div", "", "laneLabel laneKeys");
      ["Lead", "Chords", "Bass", "Drums"].forEach((key, i) => {
        const label = node("span", key);
        label.style.color = partColors[i];
        keys2.append(label);
      });
      board.replaceChildren(keys2);
      let bar = 1;
      song.sections.forEach((sec, i) => {
        const area = node("button", "", "partRegions");
        area.dataset.part = i;
        area.title = sec.name + " \xB7 " + sec.bars + " bars";
        area.append(node("strong", i + 1 + " \xB7 " + sec.name), node("small", "Bars " + bar + "\u2013" + (bar + sec.bars - 1)), overview(sec));
        area.onclick = () => {
          section.value = i;
          section.onchange();
        };
        board.append(area);
        bar += sec.bars;
      });
      lanes.forEach((name, lane) => {
        board.append(node("div", "Take " + name, "laneLabel"));
        song.sections.forEach((sec, i) => {
          const el = node("button", name);
          el.dataset.lane = lane;
          el.dataset.slot = i;
          el.setAttribute("aria-label", "Use take " + name + " for section " + (i + 1) + " " + sec.name);
          el.setAttribute("aria-pressed", String((song.sectionTakes?.[i] ?? 0) === lane));
          el.onclick = (e) => {
            if (e.detail === 0) selectTake(i, i, lane);
          };
          board.append(el);
        });
      });
      boardSelection();
      $("deskInfo").textContent = song.totalBars + " bars  \xB7  " + song.bpm + " BPM  \xB7  " + song.meter + "  \xB7  " + song.sections.length + " sections";
    }
    function refresh() {
      const song = getSong();
      if (!song) return;
      const changed = history?.song !== song;
      if (changed) history = new NoteHistory(song, compose);
      drag = swipe = null;
      const i = section.selectedIndex;
      section.replaceChildren(...song.sections.map((s, j) => new Option(j + 1 + " \xB7 " + s.name, j)));
      section.selectedIndex = changed ? 0 : clamp4(i, 0, section.length - 1);
      if (changed) {
        pane.scrollLeft = 0;
        status("");
      }
      drawBoard(song);
      fillNotes(!changed);
    }
    refresh.updateSound = (spec) => {
      const currentSong = getSong();
      return currentSong === history?.song ? history.replaceSound(spec) : { ...currentSong, spec };
    };
    refresh.tick = (time, playing) => {
      const tracks = timeline();
      if (!tracks || !layout) return;
      const now = playing ? tracks.findIndex((t) => time >= t.startSec && time < t.endSec) : -1;
      for (const el of board.querySelectorAll("[data-part]")) el.classList.toggle("playing", +el.dataset.part === now);
      const head = $("rollHead");
      head.hidden = now !== +section.value;
      if (!head.hidden) {
        const t = tracks[now];
        head.style.left = layout.left + (time - t.startSec) / (t.endSec - t.startSec) * layout.unit * current().gridEighths + "px";
      }
      $("cueSection").textContent = playing ? "\u25A0 Stop" : "\u25B6\uFE0E Play section";
      controls2();
    };
    let revision = 0;
    async function commit(song, message, title) {
      const seq = ++revision;
      rendering = true;
      controls2();
      status("Rendering changes\u2026");
      try {
        await restore(song, title);
        if (seq === revision && getSong() === song) status(ready() ? message : "Score updated. Audio is unavailable.");
      } catch (err) {
        if (seq === revision) {
          refresh();
          fail(err);
        }
      } finally {
        if (seq === revision) {
          rendering = false;
          controls2();
        }
      }
    }
    function selectTake(first, last, lane) {
      try {
        if (getSong().sections.slice(first, last + 1).every((_, i) => (getSong().sectionTakes?.[first + i] ?? 0) === lane)) return;
        section.value = first;
        commit(history.apply({ type: "comp", first, last, lane }), "Take " + lanes[lane] + " \xB7 " + (first === last ? "section " + (first + 1) : "sections " + (first + 1) + "\u2013" + (last + 1)));
      } catch (err) {
        fail(err);
      }
    }
    const clearSwipe = () => {
      board.querySelectorAll(".swiping").forEach((el) => el.classList.remove("swiping"));
      swipe = null;
    };
    function markSwipe() {
      for (const el of board.querySelectorAll("[data-lane]")) el.classList.toggle(
        "swiping",
        +el.dataset.lane === swipe.lane && +el.dataset.slot >= Math.min(swipe.first, swipe.last) && +el.dataset.slot <= Math.max(swipe.first, swipe.last)
      );
    }
    board.onpointerdown = (e) => {
      const el = e.target.closest("[data-lane]");
      if (!el || e.button !== 0 || !e.isPrimary) return;
      board.setPointerCapture(e.pointerId);
      swipe = { lane: +el.dataset.lane, first: +el.dataset.slot, last: +el.dataset.slot };
      markSwipe();
    };
    board.onpointermove = (e) => {
      if (!swipe || !e.isPrimary) return;
      const el = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-lane]");
      if (!el) return;
      swipe.last = +el.dataset.slot;
      markSwipe();
    };
    board.onpointercancel = clearSwipe;
    board.onpointerup = (e) => {
      if (!swipe || !e.isPrimary) return;
      const { first, last, lane } = swipe;
      clearSwipe();
      selectTake(Math.min(first, last), Math.max(first, last), lane);
    };
    section.onchange = () => {
      boardSelection();
      pane.scrollLeft = 0;
      fillNotes();
    };
    voice3.onchange = () => fillNotes();
    note2.onchange = () => {
      draw2();
      const box = boxes[note2.selectedIndex];
      if (box && (box.x < pane.scrollLeft || box.x + box.w > pane.scrollLeft + pane.clientWidth)) pane.scrollLeft = box.x - pane.clientWidth * 0.35;
    };
    $("viewTab").onclick = () => {
      tab = true;
      draw2();
    };
    $("viewRoll").onclick = () => {
      tab = false;
      draw2();
    };
    $("cueSection").onclick = () => cue(+section.value);
    $("jumpEditor").onclick = () => {
      requestAnimationFrame(() => {
        draw2();
        $("score-editor-title").focus({ preventScroll: true });
      });
    };
    function apply(n) {
      const prev = selected();
      const edit = { section: +section.value, voice: voice3.value, index: note2.selectedIndex, midi: n.midi, velocity: n.velocity };
      if (n.step8 !== prev.step8) edit.step8 = n.step8;
      if (n.duration8 !== prev.duration8) edit.duration8 = n.duration8;
      if (n.midi === prev.midi && n.velocity === prev.velocity && edit.step8 === void 0 && edit.duration8 === void 0) {
        draw2();
        return;
      }
      try {
        commit(history.apply(edit), noteName(n.midi) + " \xB7 Note " + (note2.selectedIndex + 1) + " updated.");
      } catch (err) {
        draw2();
        fail(err);
      }
    }
    $("applyNote").onclick = () => {
      const prev = selected();
      const original = (field, value) => field.valueAsNumber === round(value) ? value : field.valueAsNumber;
      const midi = pitch.valueAsNumber;
      apply({
        midi: Number.isInteger(midi) && midi >= 0 && midi <= 127 && midi !== prev.midi ? lock(midi) : midi,
        velocity: velocity.valueAsNumber === Math.max(1, Math.round(prev.velocity * 100)) ? prev.velocity : velocity.valueAsNumber / 100,
        step8: original(step, prev.step8),
        duration8: original(duration, prev.duration8)
      });
    };
    roll.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      const x = e.offsetX, y = e.offsetY, vel = y > layout.bottom;
      const i = boxes.findIndex((b2) => x >= b2.x && x <= b2.x + (vel ? 10 : b2.w) && (vel || y >= b2.y && y <= b2.y + b2.h));
      if (i < 0) {
        if (pane.scrollWidth > pane.clientWidth) {
          drag = { mode: "pan", origin: e.clientX, scroll: pane.scrollLeft };
          roll.setPointerCapture(e.pointerId);
        }
        return;
      }
      note2.selectedIndex = i;
      draw2();
      const b = boxes[i];
      drag = { x, y, mode: vel ? "velocity" : !tab && b.w > 10 && x > b.x + b.w - 6 ? "resize" : "move", n: selected() };
      roll.setPointerCapture(e.pointerId);
      if (vel) roll.onpointermove(e);
    };
    roll.onpointermove = (e) => {
      if (!drag || !e.isPrimary) return;
      if (drag.mode === "pan") {
        pane.scrollLeft = drag.scroll + drag.origin - e.clientX;
        return;
      }
      const n = { ...selected() }, grid = +$("snapGrid").value;
      const x = Math.round((e.offsetX - drag.x) / layout.unit / grid) * grid;
      const semis = tab ? 0 : Math.round((drag.y - e.offsetY) / layout.cell);
      if (drag.mode === "velocity") n.velocity = clamp4(Math.round((layout.height - 4 - e.offsetY) / 46 * 100), 1, 100) / 100;
      else if (drag.mode === "resize") n.duration8 = clamp4(n.duration8 + x, 0.04, current().gridEighths - n.step8);
      else {
        if (x) n.step8 = clamp4(n.step8 + x, 0, current().gridEighths - n.duration8);
        if (semis) n.midi = lock(clamp4(n.midi + semis, 0, 127));
      }
      drag.n = n;
      draw2(n);
    };
    roll.onpointerup = (e) => {
      if (drag && e.isPrimary) {
        const n = drag.n;
        drag = null;
        if (n) apply(n);
      }
    };
    roll.onpointercancel = () => {
      drag = null;
      draw2();
    };
    $("undoNote").onclick = () => commit(history.undo(), "Edit undone.");
    $("redoNote").onclick = () => commit(history.redo(), "Edit restored.");
    $("scoreDesk").onkeydown = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "z" || e.target.matches("input")) return;
      e.preventDefault();
      $(e.shiftKey ? "redoNote" : "undoNote").click();
    };
    $("saveProject").onclick = () => {
      try {
        save(saveProject(getSong(), getTitle(), compose, history));
      } catch (err) {
        fail(err);
      }
    };
    $("openProject").onchange = async (e) => {
      const file = e.target.files[0];
      e.target.value = "";
      if (!file) return;
      try {
        if (file.size > 8 * 1024 * 1024) throw Error("Project exceeds 8 MiB.");
        const project = openProject(await file.text(), compose, genres);
        const checked = preflight?.(project.song);
        if (checked && checked !== project.song) project.song = project.history.replaceSound(checked.spec);
        history = project.history;
        await commit(project.song, "Project loaded.", project.title);
      } catch (err) {
        fail(err);
      }
    };
    new ResizeObserver(() => {
      if (!drag && current() && pane.clientWidth) draw2();
    }).observe(pane);
    return refresh;
  }

  // src/qa/features.js
  var windowSize = 2048;
  var hann = Float64Array.from({ length: windowSize }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (windowSize - 1)));
  function accumulator() {
    return {
      duration: 0,
      attacks: 0,
      intervals: /* @__PURE__ */ new Map(),
      pitchClass: Array(12).fill(0),
      power: [0, 0, 0],
      frequencyMoment: 0,
      drumEnergy: 0,
      melodicEnergy: 0
    };
  }
  function countEnt(counts) {
    const total = counts.reduce((a, b) => a + b, 0);
    return counts.reduce((sum, n) => n ? sum - n / total * Math.log2(n / total) : sum, 0);
  }
  function addScore(acc, perf) {
    const times = /* @__PURE__ */ new Set();
    for (const [role, track] of Object.entries(perf.tracks)) {
      if (track.silent) continue;
      for (const e of track.events) {
        if (e.type !== "noteOn" || e.velocity <= 0) continue;
        times.add(e.tick);
        if (role !== "drums") acc.pitchClass[e.pitch % 12]++;
      }
    }
    const ticks = [...times].sort((a, b) => a - b);
    const secPerTick = 60 / (perf.tempo * perf.ppq);
    acc.attacks += ticks.length;
    acc.duration += perf.musicalDurationSec;
    for (let i = 1; i < ticks.length; i++) {
      const bin = Math.floor((ticks[i] - ticks[i - 1]) * secPerTick * 100);
      acc.intervals.set(bin, (acc.intervals.get(bin) || 0) + 1);
    }
  }
  function pcmHealth({ left, right }) {
    if (!left.length || left.length !== right.length) throw Error("Missing or unaligned stereo PCM");
    let peak = 0, clips = 0;
    for (const channel of [left, right]) {
      for (let i = 0; i < channel.length; i++) {
        const v = Math.abs(channel[i]);
        if (!Number.isFinite(v)) throw Error("Non-finite PCM at frame " + i);
        if (v >= 1) clips++;
        if (v > peak) peak = v;
      }
    }
    return { peak, clips };
  }
  function addSpectrum(acc, master, frames) {
    const step = windowSize / 2;
    const re = new Float64Array(windowSize), im = new Float64Array(windowSize);
    for (const ch of [master.left, master.right]) {
      for (let offset = 0; offset + windowSize <= frames; offset += step) {
        for (let i = 0; i < windowSize; i++) re[i] = ch[offset + i] * hann[i];
        im.fill(0);
        fftRadix2(re, im);
        for (let k = 1; k <= step; k++) {
          const hz = k * master.sampleRate / windowSize;
          const power = re[k] ** 2 + im[k] ** 2;
          acc.frequencyMoment += hz * power;
          acc.power[hz < 250 ? 0 : hz < 2500 ? 1 : 2] += power;
        }
      }
    }
  }
  function addStemEnergy(acc, stems, frames) {
    const melodic = Object.entries(stems).filter(([role]) => role !== "drums").map(([, s]) => s);
    for (const channel of ["left", "right"]) {
      const drum = stems.drums[channel];
      const mel = melodic.map((stem) => stem[channel]);
      for (let i = 0; i < frames; i++) {
        let v = 0;
        for (const track of mel) v += track[i];
        acc.melodicEnergy += v * v;
        acc.drumEnergy += drum[i] * drum[i];
      }
    }
  }
  function summarize(acc) {
    const totalPower = acc.power.reduce((a, b) => a + b, 0);
    if (!(totalPower > 0 && acc.duration > 0 && acc.melodicEnergy > 0)) {
      throw Error("Silence or insufficient material for acoustic analysis");
    }
    return {
      centroidHz: acc.frequencyMoment / totalPower,
      low: acc.power[0] / totalPower,
      mid: acc.power[1] / totalPower,
      high: acc.power[2] / totalPower,
      attacksPerSecond: acc.attacks / acc.duration,
      ioiEntropy: countEnt([...acc.intervals.values()]),
      pitchClassEntropy: countEnt(acc.pitchClass),
      drumMelodicRms: Math.sqrt(acc.drumEnergy / acc.melodicEnergy)
    };
  }
  var groups2 = [
    ["centroidHz", "low", "mid", "high"],
    ["attacksPerSecond", "ioiEntropy"],
    ["pitchClassEntropy"],
    ["drumMelodicRms"]
  ];
  function distanceMatrix(rows, minimum = 0.28) {
    if (rows.length < 2 || new Set(rows.map((row) => row.id)).size !== rows.length) {
      throw Error("The matrix needs at least two unique genres");
    }
    const normalization = {};
    for (const key of groups2.flat()) {
      const v = rows.map((row) => row.features[key]);
      if (v.some((x) => !Number.isFinite(x))) throw Error("Missing feature " + key);
      const mean = v.reduce((a, b) => a + b, 0) / v.length;
      const sd = Math.sqrt(v.reduce((a, b) => a + (b - mean) ** 2, 0) / v.length);
      normalization[key] = { mean, sd };
    }
    const pairs = [];
    for (let i = 1; i < rows.length; i++) {
      for (const a of rows.slice(0, i)) {
        const b = rows[i];
        const axes = groups2.map((keys2) => Math.sqrt(keys2.reduce((sum, key) => {
          const sd = normalization[key].sd;
          return sum + (sd ? ((a.features[key] - b.features[key]) / sd) ** 2 : 0);
        }, 0) / keys2.length));
        const distance = Math.hypot(...axes);
        pairs.push({ a: a.id, b: b.id, distance, axes, pass: distance >= minimum });
      }
    }
    pairs.sort((a, b) => a.distance - b.distance);
    return { minimum, groups: groups2, normalization, pairs };
  }

  // src/qa/launch.js
  var launchIds = ["chicago_blues", "jump_blues", "rhythm_and_blues_original", "doo_wop"];
  var pilotIds = ["ragtime", "bluegrass", "surf_rock", "garage_punk_60s", "afro_gospel_u_s_scene", "brooklyn_drill_ny_drill"];
  function opening(song, count) {
    const sections2 = [];
    for (const part of song.sections) {
      const bars = Math.min(part.bars, count), end = bars * part.eighthsPerBar;
      const sec = { ...part, bars, gridEighths: end, chords: part.chords.slice(0, bars) };
      for (const k of ["leadEvents", "bassEvents", "compEvents", "drumEvents"])
        sec[k] = part[k].filter((e) => e.step8 < end).map((e) => e.duration8 > 0 ? { ...e, duration8: Math.min(e.duration8, end - e.step8) } : e);
      sections2.push(sec);
      count -= bars;
      if (!count) break;
    }
    return { ...song, sections: sections2, totalBars: sections2.reduce((sum, s) => sum + s.bars, 0) };
  }
  function histogram(items) {
    const result = {};
    for (const value of items) result[value] = (result[value] || 0) + 1 / items.length;
    return result;
  }
  function difference(a, b) {
    let total = 0;
    for (const k of /* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])) total += Math.abs((a[k] || 0) - (b[k] || 0));
    return total / 2;
  }
  async function renderStudy(engine2, id, seed, bars = 8, options = {}) {
    const song = composeGenreSong(id, seed, { ...options, eraMode: true, matchLevel: true });
    const perf = engine2.buildPerformance(opening(song, bars));
    const bundle = await engine2.renderPerformance(perf, { sampleRate: DEFAULT_SAMPLE_RATE, releaseSec: DEFAULT_RELEASE_SEC });
    const master = mixAndMasterStems(bundle, { normalizeLufs: true });
    const health = pcmHealth(master);
    if (health.clips || !health.peak || master.metrics.nanCount) throw Error("Invalid PCM in " + id);
    const acc = accumulator(), frames = Math.min(master.left.length, Math.floor(perf.musicalDurationSec * master.sampleRate));
    addScore(acc, perf);
    addSpectrum(acc, master, frames);
    addStemEnergy(acc, bundle.stems, frames);
    const chords = song.sections.flatMap((s) => s.chords.map((c) => c.map((n) => (n - song.tonic + 120) % 12).sort((a, b) => a - b).join(".")));
    const progression = histogram(chords.slice(1).map((c, i) => chords[i] + ">" + c));
    const barTicks = perf.ppq * perf.meterNum * 4 / perf.meterDen;
    const hits = perf.tracks.drums.events.filter((e) => e.type === "noteOn" && e.velocity > 0);
    const weight = hits.reduce((v, e) => v + e.velocity, 0);
    const pocket2 = {};
    for (const e of hits) {
      const key = e.pitch + "@" + Math.round(e.tick / barTicks * 24) % 24;
      pocket2[key] = (pocket2[key] || 0) + e.velocity / weight;
    }
    const row = {
      id,
      seed,
      bpm: song.bpm,
      meter: song.meter,
      flavor: song.spec.flavor,
      era: bundle.recording,
      lead: perf.routes?.lead || perf.tracks.lead.patch.instrumentId,
      presets: bundle.actualPresets,
      routes: perf.routes,
      inserts: bundle.inserts || [],
      laneInserts: bundle.laneInserts ?? {},
      harpTweed: !!bundle.harpTweed,
      features: summarize(acc),
      lufs: master.metrics.lufs,
      peak: health.peak,
      sampleRate: bundle.sampleRate,
      releaseSec: bundle.releaseSec,
      pocket: pocket2,
      progression
    };
    return { row, master };
  }
  function auditPairs(rows) {
    const matrix = distanceMatrix(rows);
    for (const pair of matrix.pairs) {
      const a = rows.find((r) => r.id === pair.a), b = rows.find((r) => r.id === pair.b);
      pair.bpmDelta = Math.abs(a.bpm - b.bpm);
      pair.centroidDeltaHz = Math.abs(a.features.centroidHz - b.features.centroidHz);
      pair.densityDelta = Math.abs(a.features.attacksPerSecond - b.features.attacksPerSecond);
      pair.grooveDelta = difference(a.pocket, b.pocket);
      pair.chordDelta = difference(a.progression, b.progression);
      pair.differentLead = a.lead !== b.lead;
    }
    return { ...matrix, passed: matrix.pairs.every((p) => p.pass) };
  }

  // src/project/recording_state.js
  var soundDefaults = Object.freeze({
    soundMode: "auto",
    library17: "auto",
    routeChords: "auto",
    routeBass: "auto",
    routeDrums: "auto",
    surfChart: "auto",
    surfVoice: "electric",
    springSend: "auto",
    dwell: 65,
    tankTone: 70,
    springMix: 36,
    cabCapture: "auto"
  });
  var soundSpecOf = (state2) => Object.fromEntries(Object.keys(soundDefaults).map((key) => [key, state2[key]]));
  function normalizeRecording(spec) {
    validateRoutes(spec);
    const role = specialistBanks[spec.library17]?.[6];
    if (role === "bass" || role === "drums") {
      return { ...spec, [role === "bass" ? "routeBass" : "routeDrums"]: spec.library17, library17: "auto" };
    }
    return spec;
  }
  function manualSpring(state2, control, value) {
    const mix = control === "springMix" ? Number(value) : state2.springSend === "manual" ? state2.springMix : state2.springMix || 36;
    return { springMix: mix, springSend: "manual" };
  }
  function syncDrumOptions(select, track) {
    for (const option of select.options) {
      const name = specialistBanks[option.value]?.[3];
      if (!name) continue;
      option.disabled = !kitCovers(option.value, track);
      option.text = option.disabled ? name + " \xB7 missing percussion" : usesPercussionLane(option.value, track) ? name + " + GS percussion" : name;
    }
  }
  function commitSoundSpec(state2, editor, patch2) {
    const spec = { ...state2.song.spec, ...patch2 };
    for (const key of Object.keys(patch2)) if (patch2[key] === void 0) delete spec[key];
    state2.song = editor.updateSound(spec);
    state2.candidates = [];
    return spec;
  }
  function preparePerformance(song, build) {
    try {
      return { song, performance: build(song) };
    } catch (error) {
      if (error.code !== "KIT_RANGE") throw error;
      const spec = { ...normalizeRecording(song.spec), routeDrums: "auto" };
      const fixed2 = { ...song, spec };
      return { song: fixed2, performance: build(fixed2), notice: error.message + " Using Follow palette." };
    }
  }

  // assets/captures/manifest.json
  var manifest_default = {
    "vintage-us.wav": {
      name: "Vintage US",
      gainDb: 0,
      sha256: "a221a0a8e4ab6a8fb50ebaf4544f58064f8293d2e4ed19cef0510f8cf174258f",
      sampleRate: 44100,
      channels: 1,
      frames: 2048,
      author: "Kristoffer Ekstrand (Adventure Kid)",
      source: "https://www.adventurekid.se/wp-content/uploads/AK-SPKRS.zip#VintageUs/AK-SPKRS_VinUs_002.wav",
      inputSha256: "99b598497ac733ef73f75f1fb15a70d0c6acf0a7b420332224b06ebdb477f88f",
      license: "CC-BY-4.0",
      notice: "licenses/captures/README.md"
    },
    "vintage-uk.wav": {
      name: "Vintage UK",
      gainDb: 0,
      sha256: "68861566b2bcb22488698d209559fab197a5ac6dd7c0f21fbd8fb9266fb9448f",
      sampleRate: 44100,
      channels: 1,
      frames: 2048,
      author: "Kristoffer Ekstrand (Adventure Kid)",
      source: "https://www.adventurekid.se/wp-content/uploads/AK-SPKRS.zip#VintageUk/AK-SPKRS_VinUk_002.wav",
      inputSha256: "c7b01b202e01a3f23fb46b6ded10563a590331d6f26d36ac77efeae55578d642",
      license: "CC-BY-4.0",
      notice: "licenses/captures/README.md"
    },
    "spring-akg.wav": {
      name: "AKG R 20E spring",
      gainDb: 0,
      sha256: "984b4bd2e0090c1a5a6f91d52a732ea4458eb738271827ef1303b3959e07c226",
      sampleRate: 44100,
      channels: 2,
      frames: 110250,
      author: "yks",
      source: "https://freesound.org/people/yks/sounds/786481/",
      inputSha256: "c95728e3401f336d4c31bbab89b17b52fc74489ea3b1ba520b564aec4a2d25ef",
      license: "CC-BY-4.0",
      notice: "licenses/captures/README.md"
    }
  };

  // src/project/captures.js
  var cache = /* @__PURE__ */ new Map();
  var clamp5 = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  async function impulse(name, ctx, base) {
    const meta = manifest_default[name];
    if (!meta) throw Error("Unknown cabinet or spring");
    const url = new URL("assets/captures/" + name, base).href;
    const key = url + "#" + ctx.sampleRate;
    if (!cache.has(key)) {
      const task = (async () => {
        const response = await fetch(url);
        if (!response.ok) throw Error("Cannot load " + meta.name);
        const bytes = await response.arrayBuffer();
        const digest = await crypto.subtle.digest("SHA-256", bytes);
        if (Array.from(new Uint8Array(digest), (n) => n.toString(16).padStart(2, "0")).join("") !== meta.sha256)
          throw Error("Impulse checksum mismatch: " + meta.name);
        const ir = await ctx.decodeAudioData(bytes);
        if (ir.numberOfChannels !== meta.channels || Math.abs(ir.duration - meta.frames / meta.sampleRate) > 2 / ctx.sampleRate)
          throw Error("Invalid response: " + meta.name);
        const scale = meta.sampleRate / ctx.sampleRate * 10 ** (meta.gainDb / 20);
        for (let c = 0; c < ir.numberOfChannels; c++) {
          const data = ir.getChannelData(c);
          for (let j = 0; j < data.length; j++) data[j] *= scale;
        }
        return ir;
      })();
      cache.set(key, task);
      task.catch(() => cache.delete(key));
    }
    return cache.get(key);
  }
  function springPath(ctx, source2, ir, settings) {
    const drive = clamp5(settings.dwell ?? 55, 0, 100) / 100;
    const tone = clamp5(settings.tone ?? 60, 0, 100) / 100;
    const wet = clamp5(settings.spring, 0, 0.7);
    const filter2 = (type, hz, q) => {
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.value = hz;
      f.Q.value = q;
      return f;
    };
    const input = ctx.createGain(), shaper = ctx.createWaveShaper();
    input.gain.value = 10 ** ((drive * 22 - 7) / 20);
    shaper.curve = Float32Array.from({ length: 2049 }, (_, i) => 0.35 * Math.tanh((i / 1024 - 1) / 0.35));
    source2.connect(filter2("highpass", 235, 0)).connect(input).connect(shaper);
    const tank2 = ctx.createConvolver();
    tank2.normalize = false;
    tank2.buffer = ir;
    const returnEQ = filter2("lowpass", 2e3 + tone * 6100, 0);
    shaper.connect(tank2).connect(returnEQ);
    const path = ctx.createDelay(0.08);
    path.delayTime.value = 0.025;
    let tail = shaper.connect(filter2("bandpass", 2250, 1.15)).connect(path);
    for (let k = 0; k < 16; k++) tail = tail.connect(filter2("allpass", 960 + 65 * k, 6));
    const drip = ctx.createGain();
    drip.gain.value = 0.08 + 0.36 * drive;
    tail.connect(drip).connect(returnEQ);
    const mix = ctx.createGain();
    mix.gain.value = wet / Math.sqrt(input.gain.value);
    returnEQ.connect(mix).connect(ctx.destination);
    source2.connect(ctx.destination);
    return [input, shaper, tank2, path, drip, mix];
  }
  function hallSend(ctx, source2) {
    const rate = ctx.sampleRate, ir = ctx.createBuffer(1, Math.round(2.1 * rate), rate);
    const data = ir.getChannelData(0);
    let state2 = 1953, soft = 0, energy2 = 0;
    for (let i = Math.round(0.044 * rate); i < data.length; i++) {
      state2 = Math.imul(1664525, state2) + 1013904223 >>> 0;
      soft += 0.31 * (state2 / 2147483648 - 1 - soft);
      data[i] = soft * Math.exp(-7 * i / data.length);
      energy2 += data[i] * data[i];
    }
    const hall = ctx.createConvolver(), level2 = ctx.createGain();
    hall.normalize = false;
    hall.buffer = ir;
    level2.gain.value = 0.074 / Math.sqrt(energy2);
    source2.connect(hall).connect(level2).connect(ctx.destination);
    return [hall, level2];
  }
  async function capturedStem(stem, rate, name, settings, base = globalThis.location?.href, signal) {
    if (signal?.aborted) throw aborted();
    if (!stem.peak) return stem;
    if (typeof OfflineAudioContext === "undefined") throw Error("Captured responses require OfflineAudioContext.");
    const ctx = new OfflineAudioContext(2, stem.left.length, rate);
    const ir = await impulse(name, ctx, base);
    if (signal?.aborted) throw aborted();
    const source2 = ctx.createBufferSource();
    source2.buffer = ctx.createBuffer(2, stem.left.length, rate);
    source2.buffer.copyToChannel(stem.left, 0);
    source2.buffer.copyToChannel(stem.right, 1);
    let nodes;
    if (name === "spring-akg.wav") {
      nodes = springPath(ctx, source2, ir, settings);
      if (settings.recording === "doowop_hall_53") nodes.push(...hallSend(ctx, source2));
    } else {
      const cab = ctx.createConvolver();
      cab.normalize = false;
      cab.buffer = ir;
      source2.connect(cab).connect(ctx.destination);
      nodes = [cab];
    }
    const result = await renderInsert(ctx, source2, nodes, signal);
    const left = result.getChannelData(0), right = result.getChannelData(1);
    let peak = 0;
    for (let i = 0; i < left.length; i++) peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
    if (!Number.isFinite(peak) || peak === 0) throw Error("Invalid output from " + name);
    return { left, right, peak };
  }
  function replyPerformance(perf, id, skip) {
    const chicago2 = perf.studio.genreId === "chicago_blues";
    const harp = chicago2 && id === "harp", direct = chicago2 && id === "direct";
    const patch2 = perf.tracks.lead.voices.find((v) => v.id === id)?.patch;
    if (!patch2) throw Error("Missing patch for answering voice " + id);
    return {
      studio: {
        genreId: perf.studio.genreId,
        style: perf.studio.style,
        flavor: perf.studio.flavor,
        amp: harp ? "harp_tweed" : "auto",
        autoDeluxe: direct && !skip,
        bypassLeadAmp: direct,
        capture: harp || direct && !skip ? "us" : "off"
      },
      guitar: direct ? perf.responseGuitar : null,
      resolvedPrograms: { ...perf.resolvedPrograms, lead: patch2 }
    };
  }
  function level(stem, trim, ceiling) {
    const gain = Math.min(trim, ceiling / Math.max(stem.peak, 1e-8));
    if (gain === 1) return;
    for (const data of /* @__PURE__ */ new Set([stem.left, stem.right])) for (let i = 0; i < data.length; i++) data[i] *= gain;
    stem.peak *= gain;
  }
  async function processRecordedRig(bundle, perf, base, guard = () => {
  }, signal, options = {}) {
    guard();
    const separate = !!perf.studio?.genreId;
    const sr = bundle.sampleRate;
    async function lane(part, voice3, key) {
      let settings = voice3.studio || {};
      const harp = voice3.studio && bulletHarp(voice3);
      const chicago2 = settings.genreId === "chicago_blues";
      const program = voice3.resolvedPrograms.lead.program;
      const inserts = [];
      const active = !!part.stems.lead.peak;
      if (separate) (bundle.laneInserts ??= {})[key] = inserts;
      if (harp && !settings.capture) settings = { ...settings, capture: "us" };
      if (settings.autoDeluxe && !supportsSimd()) {
        settings = { ...settings, amp: "combo", bypassLeadAmp: false, autoDeluxe: false };
        bundle.ampNotice = "SIMD unavailable \xB7 using combo drive and speaker IR";
        if (active) inserts.push("combo");
      }
      if (settings !== voice3.studio && voice3.studio) voice3 = { ...voice3, studio: settings };
      const record = (name) => {
        inserts.push(name);
        if (!(bundle.inserts ??= []).includes(name)) bundle.inserts.push(name);
      };
      const insert = async (name) => {
        part.stems.lead = await capturedStem(part.stems.lead, sr, name, settings, base, signal);
        guard();
        record(name);
      };
      if (active && settings.spring > 0) await insert("spring-akg.wav");
      processRig(part, voice3, separate);
      if (!active) return;
      if (part.harpTweed) {
        bundle.harpTweed = true;
        inserts.push("harp_tweed");
      }
      if (settings.genreId === "jump_blues" && program === 66) inserts.push("reed_drive");
      if (settings.autoDeluxe) {
        if (chicago2) {
          guitarEQ(part.stems.lead, sr, "presence");
          inserts.push("presence");
        }
        const driveDb = chicago2 && settings.flavor !== "west_side" ? 5.5 : 8;
        part.stems.lead = await applyNeuralAmp(
          part.stems.lead,
          sr,
          { preset: "deluxe", driveDb, cabinet: "none" },
          { signal, assetBaseUrl: base ? new URL("assets/nam/", base).href : void 0 }
        );
        guard();
        record("deluxe.nam");
        if (settings.genreId === "rhythm_and_blues_original") {
          guitarEQ(part.stems.lead, sr, "lowpass");
          inserts.push("lowpass");
        }
      }
      if (settings.capture && settings.capture !== "off" && (!settings.bypassLeadAmp || settings.autoDeluxe))
        await insert("vintage-" + settings.capture + ".wav");
      if (harp) {
        harpSlapback(part.stems.lead, sr);
        inserts.push("slapback");
      }
      if (settings.autoDeluxe) level(part.stems.lead, 10 ** (-3 / 20), 0.88);
    }
    await lane(bundle, perf, "lead");
    guard();
    if (options.leadInsert && bundle.stems.lead.peak) {
      await options.leadInsert(bundle);
      guard();
    }
    const lead = bundle.stems.lead;
    const replies = bundle.leadReplies;
    delete bundle.leadReplies;
    for (const id of Object.keys(replies || {})) {
      const { samples, peak } = replies[id];
      delete replies[id];
      const voice3 = replyPerformance(perf, id, options.skipResponseAmp);
      const right = voice3.guitar || voice3.studio.autoDeluxe && !supportsSimd() ? samples.slice() : samples;
      const reply = { sampleRate: sr, stems: { lead: { left: samples, right, peak } } };
      await lane(reply, voice3, id);
      guard();
      const wet = reply.stems.lead;
      if (wet.left.length !== lead.left.length) throw Error("Unaligned " + id + " response");
      let mixPeak = 0;
      for (let i = 0; i < lead.left.length; i++) {
        lead.left[i] += wet.left[i];
        lead.right[i] += wet.right[i];
        mixPeak = Math.max(mixPeak, Math.abs(lead.left[i]), Math.abs(lead.right[i]));
      }
      if (!Number.isFinite(mixPeak)) throw Error("Non-finite " + id + " response");
      lead.peak = mixPeak;
    }
    if (separate) {
      seatPlayers(bundle, perf);
      level(lead, 1, 0.88);
    }
    return bundle;
  }

  // src/catalog.js
  function fingerprint(song) {
    const sets = { melody: /* @__PURE__ */ new Set(), rhythm: /* @__PURE__ */ new Set(), harmony: /* @__PURE__ */ new Set(), form: /* @__PURE__ */ new Set() };
    function windows(key, seq, n) {
      for (let i = 0; i <= seq.length - n; i++) sets[key].add(seq.slice(i, i + n).join(","));
    }
    for (const s of song.sections) {
      const notes = s.leadEvents;
      windows("melody", notes.slice(1).map((e, i) => e.midi - notes[i].midi), 4);
      windows("rhythm", notes.slice(1).map((e, i) => Math.round(4 * (e.step8 - notes[i].step8))), 5);
      windows("harmony", s.chords.map((c) => c.map((n) => (n - song.tonic + 120) % 12).join(".")), Math.min(3, s.chords.length));
    }
    windows("form", song.sections.map((s) => s.key + s.bars), Math.min(2, song.sections.length));
    return Object.fromEntries(Object.entries(sets).map(([k, v]) => [k, [...v].sort()]));
  }
  function nearest2(song, entries) {
    const fp = fingerprint(song);
    let best = null;
    for (const entry of entries) {
      const breakdown = {};
      let total = 0, weight = 0;
      for (const [key, w] of Object.entries({ melody: 55, rhythm: 23, harmony: 16, form: 6 })) {
        const a = new Set(fp[key]), b = entry.fp[key], size = a.size + b.length;
        if (!size) continue;
        const score2 = 200 * b.filter((x) => a.has(x)).length / size;
        breakdown[key] = Math.round(score2);
        total += w * score2;
        weight += w;
      }
      const score = Math.round(total / (weight || 1));
      if (!best || score > best.score) best = { score, breakdown, title: entry.title };
    }
    return best;
  }

  // src/articulations.js
  var limit4 = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  var cc = (events, channel, tick, controller, value, order = 24) => events.push({ tick: Math.round(tick), order, type: "cc", channel, controller, value: Math.round(value) });
  function backingTrio(event, start, gate, tps, notes, controls2, channel) {
    const offsets = event.staggerMs ?? [0, 14, 28];
    const stop = start + gate;
    for (const [i, pitch] of event.chordMidis.entries()) {
      const when = start + Math.round((offsets[i] ?? 14 * i) * tps / 1e3);
      if (when >= stop) continue;
      notes.push({ pitch, velocity: 78 + 2 * i, startTick: Math.max(0, when), endTick: stop });
    }
    const peak = event.finalBloom ? 104 : 105, tail = event.finalBloom ? 52 : 78;
    for (let i = 0; i <= 20; i++) {
      const u = i <= 9 ? i / 9 : (i - 9) / 11;
      const a = i <= 9 ? 45 : peak, b = i <= 9 ? peak : tail;
      cc(controls2, channel, start + gate * i / 20, 11, a + (b - a) * (0.5 - 0.5 * Math.cos(Math.PI * u)));
    }
  }
  function guitarTouch(plan, note2, previous2, tps, extras) {
    const t = note2.startTick;
    const connected = previous2 && t - previous2.stop < tps * 0.084;
    const pos = position(note2.pitch, connected ? previous2 : null, plan.home, connected);
    if (!pos) return;
    const move = note2.pitch - (previous2?.pitch ?? note2.pitch);
    const linked = connected && previous2.string === pos.string && move && Math.abs(move) <= 2 && !note2.bendShape && !note2.bendFrom && !note2.dyad?.length;
    const up = plan.actions.length % 2 === 1;
    note2.velocity = limit4(Math.round(note2.velocity * (linked ? 0.74 : up ? 0.94 : 1.04)), 1, 127);
    if (note2.rake) {
      const when = t - Math.round(0.047 * tps);
      if (when >= (previous2?.stop ?? 0) && when >= note2.sectionStart) {
        extras.push({
          startTick: when,
          endTick: t - Math.round(0.012 * tps),
          pitch: Math.max(40, note2.pitch - 5),
          velocity: Math.round(note2.velocity * 0.32)
        });
      }
    }
    const action = linked ? move > 0 ? "hammer" : "pull" : note2.bendShape === "slide" ? "slide" : note2.bendFrom ? "bend" : "pick";
    plan.actions.push({
      tick: t,
      stop: note2.endTick,
      pitch: note2.pitch,
      string: pos.string,
      fret: pos.fret,
      action,
      velocity: note2.velocity,
      up,
      shift: connected ? Math.abs(previous2.fret - pos.fret) : 0,
      rise: Math.abs(note2.bendFrom),
      feedback: false
    });
  }
  function wheel(controls2, channel, tick, semitones, order = 25) {
    controls2.push({ tick, order, type: "pitchBend", channel, value: limit4(Math.round(8192 + semitones * 4095.5), 0, 16383) });
  }
  function chordSlide(controls2, channel, start, gate, amount, ms, tps) {
    const ticks = Math.min(Math.floor(gate * 0.7), Math.round((ms ?? 72) * tps / 1e3));
    for (let i = 0; i <= 8; i++) wheel(controls2, channel, start + Math.round(i * ticks / 8), amount * (1 - i / 8) ** 2);
  }
  function envelope(shape, t, duration, attack, amount) {
    const ease = (u) => 1 - (1 - limit4(u, 0, 1)) ** 2.2;
    switch (shape) {
      case "dip":
        return amount * Math.sin(Math.PI * limit4((t / duration - 0.19) / 0.67, 0, 1)) ** 2;
      case "fall":
        return amount * ease((t / duration - 0.61) / 0.39);
      case "blue3":
        return limit4(Math.abs(amount), 0.35, 0.5) * ease(t / attack);
      case "hold":
        return -2 * (1 - ease(t / attack));
      default:
        return amount * (1 - ease(t / attack));
    }
  }
  function phraseBends(notes, controls2, channel, tps, program, song) {
    const guitar2 = program >= 24 && program <= 31;
    const harp = program === 22, flexible = pitchFlexible(program);
    const plan = guitar2 ? {
      technique: "blues",
      actions: [],
      partners: [],
      home: Math.round(3 + 6 * (song.players?.lead?.signature ?? 0.5)),
      spring: false,
      tps,
      seed: song.seed
    } : null;
    const extras = [];
    notes.sort((a, b) => a.startTick - b.startTick);
    for (const [i, n] of notes.entries()) {
      const start = n.startTick, next = notes[i + 1];
      if (next) n.endTick = Math.max(start + 1, Math.min(n.endTick, next.startTick - 1));
      const span = n.endTick - start, duration = span / tps;
      if (!flexible) continue;
      if (guitar2) guitarTouch(plan, n, plan.actions.at(-1), tps, extras);
      if (harp) {
        const sustained = n.harpVib && span >= 960;
        n.velocity = sustained ? limit4(n.velocity, 100, 120) : limit4(n.velocity, 60, 90);
      }
      for (const [j, pitch] of (n.dyad || []).entries()) {
        if (pitch === n.pitch || !Number.isInteger(pitch) || pitch < 0 || pitch > 127) continue;
        const when = start + (guitar2 ? Math.round((j + 1) * tps * 8e-3) : 0);
        const end = Math.min(n.endTick, start + Math.round(tps * (n.dyadMs ?? duration * 1e3) / 1e3));
        if (end > when) extras.push({ pitch, velocity: Math.round(n.velocity * (harp ? 0.65 : 0.81)), startTick: when, endTick: end });
      }
      const shape = n.bendShape || "scoop";
      const attack = Math.min(duration * 0.78, (n.bendMs ?? (shape === "hold" ? 216 : harp ? 94 : 122)) / 1e3);
      const delay = Math.max(0.17, attack + 0.048);
      const rate = n.vibratoHz ?? (guitar2 ? 6.16 : 5.25);
      const depth = harp || n.modulate ? 0 : n.vibrato;
      const continuous = depth || shape === "dip" || shape === "fall";
      const secs = continuous ? duration : attack;
      const steps = continuous ? Math.ceil(secs / 0.012) : n.bendFrom ? 10 : 1;
      for (let j = 0; j <= steps; j++) {
        const t = secs * j / steps, tick = start + Math.round(t * tps);
        if (tick >= n.endTick) break;
        const vib = depth * Math.sin(2 * Math.PI * rate * (t - delay)) * limit4((t - delay) * 7, 0, 1);
        wheel(controls2, channel, tick, envelope(shape, t, duration, attack, n.bendFrom) + vib + n.detune);
        if (!continuous && !n.bendFrom) break;
      }
      if (n.modulate && duration > 0.75 && !harp) {
        const curve = [[0, 0], [0.35, 32], [duration * 0.7, 48], [duration, 0]];
        for (let j = 1; j < curve.length; j++) {
          const [a, x] = curve[j - 1], [b, y] = curve[j];
          for (let k = 0; k < 6; k++) cc(controls2, channel, start + (a + (b - a) * k / 6) * tps, 1, x + (y - x) * k / 6);
        }
        cc(controls2, channel, n.endTick, 1, 0, 21);
      }
      wheel(controls2, channel, n.endTick, 0, 21);
    }
    notes.push(...extras);
    return plan;
  }

  // src/ensemble.js
  function ensemble(spec) {
    if (spec.soundMode !== "auto") return null;
    switch (spec.genreId || spec.primaryStyleId) {
      case "surf_rock":
        return ["keys", "acoustic"].includes(spec.surfVoice) ? spec.surfVoice : "electric";
      case "singer_songwriter_folk":
        return "fingerstyle";
      case "singer_songwriter_rock":
        return "piano";
      default:
        return null;
    }
  }
  var surfModes = /* @__PURE__ */ new Set(["electric", "keys", "acoustic"]);
  function setupParts(gear, dna, studio) {
    const mode = ensemble(gear);
    if (!mode) return;
    studio.ensemble = mode;
    dna.room = "none";
    if (surfModes.has(mode)) {
      if (gear.tempoBand) dna.bass = "finger_electric_bass";
      dna.comp = mode === "electric" ? "muted" : "rhodes_electric_piano";
      if (mode === "acoustic") dna.lead = "acoustic_plucked_string";
      if (mode === "acoustic" && (!gear.amp || gear.amp === "auto")) studio.amp = "direct";
      if (mode !== "acoustic" && !gear.amp) studio.amp = "clean";
    } else {
      dna.comp = dna.lead = mode === "fingerstyle" ? "acoustic_plucked_string" : "grand";
      dna.gesture = "plain";
      studio.amp = "direct";
    }
  }
  function shapeParts(sec, mode) {
    if (!mode) return sec;
    const folk = mode === "fingerstyle", piano2 = mode === "piano", acoustic = mode === "acoustic";
    const intimate = folk || piano2;
    const quiet = sec.key !== "chorus" && sec.key !== "solo";
    const velocity = (e, scale) => Math.max(0.01, Math.min(1, (e.velocity ?? 0.22) * scale));
    const leadEvents = sec.leadEvents.map((e) => ({
      ...e,
      velocity: velocity(e, intimate ? quiet ? 0.76 : 0.92 : acoustic ? 0.82 : 1),
      ...intimate || acoustic ? { pick: false, legato: false, gateFactor: 1 } : {}
    }));
    const compEvents = sec.compEvents.map((e) => {
      const active = leadEvents.find((n) => n.step8 <= e.step8 + 0.08 && n.step8 + n.duration8 > e.step8);
      const chordMidis = [...new Set(e.chordMidis.map((p) => {
        const min = piano2 ? 34 : 40;
        if (intimate && active) while (p >= active.midi - 2 && p - 12 >= min) p -= 12;
        return p;
      }))].filter((p) => !intimate || !active || p !== active.midi);
      return {
        ...e,
        chordMidis,
        muted: mode === "electric",
        upstroke: false,
        duration8: intimate ? e.duration8 * (quiet ? 1.45 : 1.18) : Math.min(e.duration8, mode === "electric" ? 0.46 : 0.86),
        strumMs: folk ? 46 : piano2 ? 4 : mode === "electric" ? 10 : 2,
        velocity: velocity(e, (intimate ? 0.93 : acoustic ? 0.6 : 0.78) * (active ? 0.83 : 1))
      };
    }).filter((e) => e.chordMidis.length);
    const bassEvents = sec.bassEvents.filter((e) => !intimate || !folk && !quiet && e.step8 % sec.eighthsPerBar < 0.2).map((e) => intimate || acoustic ? { ...e, velocity: velocity(e, 0.72) } : e);
    const drumEvents = sec.drumEvents.filter((e) => {
      if (folk) return false;
      if (piano2) return !quiet && ["kick", "snare"].includes(e.type);
      return !acoustic || !["crash", "ride_bell"].includes(e.type);
    }).map((e) => {
      const type = piano2 && e.type === "snare" ? "rim" : !sec.surfPocket && !acoustic && !intimate && e.type === "ride" ? "lowtom" : e.type;
      return { ...e, type, velocity: velocity(e, piano2 ? 0.52 : acoustic ? 0.6 : type === "lowtom" ? 1.1 : 1) };
    });
    return { ...sec, leadEvents, compEvents, bassEvents, drumEvents };
  }

  // src/winds.js
  var voices2 = {
    22: [55, 86, 0, 27, 74, 3.2, 0.042, 60],
    // harmonica
    56: [55, 82, 0, 13, 27, 4.3, 0.022, 39],
    // open trumpet
    57: [40, 72, -12, 14, 38, 3.9, 0.046, 51],
    59: [55, 82, 0, 17, 35, 4.5, 0.036, 45],
    60: [41, 74, -12, 6, 12, 4, 0.065, 8],
    61: [47, 83, 0, 5, 18, 4.1, 0.024, 25],
    64: [56, 87, 0, 16, 36, 4.3, 0.038, 36],
    65: [49, 80, 0, 18, 38, 4.2, 0.043, 43],
    66: [44, 77, 0, 19, 45, 3.9, 0.045, 55],
    67: [36, 68, -12, 17, 43, 3.7, 0.052, 39],
    68: [58, 89, 0, 12, 8, 5.6, 0.054, 6],
    71: [50, 87, 0, 5, 7, 4.9, 0.046, 5],
    73: [60, 95, 12, 12, 9, 3.2, 0.065, 9]
  };
  var limit5 = (n, a, b) => Math.max(a, Math.min(b, n));
  function fitRegister(notes, lo, hi, shift, rest) {
    let paths = [{ score: 0, octave: shift, prev: null }];
    for (let i = 0; i < notes.length; i++) {
      const note2 = notes[i];
      const connected = i && note2.startTick - notes[i - 1].endTick < rest;
      const candidates = [];
      for (let pitch = lo + ((note2.pitch - lo) % 12 + 12) % 12; pitch <= hi; pitch += 12) {
        const octave = pitch - note2.pitch;
        let best = null;
        for (const prev of paths) {
          const score = prev.score + Math.abs(octave - shift) + (connected ? 10 : 0.2) * Math.abs(octave - prev.octave);
          if (!best || score < best.score) best = { score, octave, prev };
        }
        candidates.push(best);
      }
      if (!candidates.length) return;
      paths = candidates;
    }
    let path = paths.reduce((a, b) => a.score <= b.score ? a : b);
    for (let i = notes.length - 1; i >= 0; i--) {
      notes[i].pitch += path.octave;
      path = path.prev;
    }
  }
  function performWinds(song, resolved, leadNotes, leadCtrl, ticksPerSec) {
    const voice3 = voices2[resolved.lead.program], mode = song.spec.technique;
    if (!voice3 || !leadNotes.length || !mode || mode === "classic") return;
    const [lo, hi, shift, depth, scoop, capacity, tongue, fall] = voice3;
    const player2 = song.players?.lead || {}, signature = player2.signature ?? 0.45;
    const skill = limit5((player2.skill ?? 78) / 100, 0, 1), rate = 4.55 + signature * 1.33;
    const phraseLimit = capacity * (0.68 + 0.41 * skill + 0.14 * signature) * ticksPerSec;
    const detached = mode === "staccato" || ["p_funk", "motown_sound"].includes(song.spec.primaryStyleId);
    const slur = mode === "legato" || song.spec.primaryStyleId === "cool_jazz";
    const blues = mode === "blues" || /blues|soul/.test(song.spec.primaryStyleId);
    const tick = (s) => Math.round(s * ticksPerSec);
    const expr = (at3, v) => leadCtrl.push({ tick: at3, channel: 0, type: "cc", controller: 11, order: 27, value: limit5(Math.round(v), 1, 127) });
    const bend = (at3, cents) => leadCtrl.push({ tick: at3, channel: 0, type: "pitchBend", order: 28, value: limit5(Math.round(8192 + cents * 40.96), 0, 16383) });
    const slides = new Set(leadCtrl.filter((e) => e.type === "pitchBend" && e.order === 25 && e.value !== 8192).map((e) => e.tick));
    const notes = leadNotes.slice().sort((a, b) => a.startTick - b.startTick);
    fitRegister(notes, lo, hi, shift, tick(0.22));
    let phraseStart = notes[0].startTick;
    let seed = ((song.seed || 0) ^ Math.round(signature * 2147483647) ^ (song.spec.takeSeed || 0)) >>> 0;
    const random = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
    for (let i = 0; i < notes.length; i++) {
      const n = notes[i], prev = notes[i - 1], next = notes[i + 1], start = n.startTick;
      const entrance = !prev || start - prev.endTick >= tick(0.118);
      if (entrance) phraseStart = start;
      const due = next && next.startTick - phraseStart > phraseLimit;
      let end = n.endTick;
      if (detached && end - start < tick(0.5)) end = start + Math.round((end - start) * 0.76);
      if (next) {
        const gap = due ? tick(0.16 + random() * 0.042) : tick(slur ? 6e-3 : next.pitch === n.pitch ? 0.032 : 0.017);
        if (slur && !due && next.startTick - end < tick(0.072)) end = next.startTick - gap;
        end = Math.min(end, next.startTick - gap);
      }
      end = Math.max(start + 1, end > start + tick(0.048) ? end : Math.min(n.endTick, start + tick(0.048), next ? next.startTick - 1 : Infinity));
      n.endTick = end;
      const tail = !next || next.startTick - end >= tick(0.118);
      const dur = (end - start) / ticksPerSec;
      const strength = limit5((start - phraseStart) / phraseLimit, 0, 1);
      n.velocity = limit5(Math.round(n.velocity * (entrance ? 1.1 : slur ? 0.96 : 1.04) * (1 - strength * 0.07)), 1, 127);
      const top = 127 - strength * 6, attack = Math.min(tongue * (entrance ? 1 : 0.6), dur * 0.23);
      const bendIn = entrance && dur > 0.134 && !slides.has(start) ? scoop * (blues ? 1.42 : 1) * (0.5 + 0.5 * random()) : 0;
      const bendOut = tail && dur > 0.28 && random() < (blues ? 0.78 : 0.43) ? fall : 0;
      const vibrato = depth * (0.75 + random() * 0.45) * (blues ? 1.22 : 1);
      const onset = 0.17 + random() * 0.11;
      const steps = Math.max(1, Math.ceil(dur / 0.018));
      for (let j = 0; j < steps; j++) {
        const at3 = start + Math.floor((end - start) * j / steps), t = (at3 - start) / ticksPerSec;
        const drift = Math.sin((rate * t + 0.1 * t * t) * Math.PI * 2) * limit5((t - onset) * 5, 0, 1);
        const attackDip = (entrance ? 26 : slur ? 8 : 13) * Math.max(0, 1 - t / attack);
        const release = limit5(1 - (dur - t) / Math.min(0.17, dur * 0.3), 0, 1);
        const swell = dur > 0.32 ? 10 * (1 - Math.sin(Math.PI * t / dur)) : 0;
        expr(at3, top - attackDip - (tail ? 28 : 6) * release - swell + 2.4 * drift);
        if (slides.has(start) && t < 0.09) continue;
        const lip = -bendIn * Math.pow(Math.max(0, 1 - t / 0.093), 2) - bendOut * release * release;
        if (bendIn || lip !== 0 || t > onset) bend(at3, lip + drift * vibrato);
      }
      leadCtrl.push({ tick: end, order: 22, type: "pitchBend", channel: 0, value: 8192 });
      if (!next) expr(end, 127);
    }
  }

  // src/performance.js
  var PERFORMANCE_PPQ = 960;
  var TICKS_PER_EIGHTH = PERFORMANCE_PPQ / 2;
  var PITCH_BEND_CENTER = 8192;
  var PITCH_BEND_RANGE_SEMITONES = 2;
  function parseMeter(meterStr) {
    const parts = String(meterStr || "4/4").split("/");
    const num = clamp(parseInt(parts[0], 10) || 4, 1, 32);
    const den = parseInt(parts[1], 10) || 4;
    const denPow = Math.max(0, Math.round(Math.log2(den)));
    return { num, den: Math.pow(2, denPow), denPow };
  }
  function semitonesToPitchBend(semitones, rangeSemitones = PITCH_BEND_RANGE_SEMITONES) {
    const norm = clamp(semitones / Math.max(0.5, rangeSemitones), -1, 1);
    return clamp(Math.round(PITCH_BEND_CENTER + norm * 8191), 0, 16383);
  }
  function buildTrackInitEvents(channel, patch2, isMonophonic, pan = 64) {
    const events = [];
    events.push({ tick: 0, order: 2, type: "cc", channel, controller: 0, value: patch2.bankMSB & 127 });
    events.push({ tick: 0, order: 3, type: "cc", channel, controller: 32, value: patch2.bankLSB & 127 });
    events.push({ tick: 0, order: 4, type: "program", channel, program: patch2.program & 127 });
    events.push({ tick: 0, order: 5, type: "cc", channel, controller: 7, value: clamp(patch2.cc7, 0, 127) });
    events.push({ tick: 0, order: 6, type: "cc", channel, controller: 11, value: 127 });
    events.push({ tick: 0, order: 7, type: "cc", channel, controller: 10, value: clamp(pan, 0, 127) });
    events.push({ tick: 0, order: 8, type: "cc", channel, controller: 91, value: 0 });
    events.push({ tick: 0, order: 9, type: "cc", channel, controller: 93, value: 0 });
    if (isMonophonic) {
      events.push({ tick: 0, order: 10, type: "cc", channel, controller: 101, value: 0 });
      events.push({ tick: 0, order: 11, type: "cc", channel, controller: 100, value: 0 });
      events.push({ tick: 0, order: 12, type: "cc", channel, controller: 6, value: PITCH_BEND_RANGE_SEMITONES });
      events.push({ tick: 0, order: 13, type: "cc", channel, controller: 38, value: 0 });
      events.push({ tick: 0, order: 14, type: "cc", channel, controller: 101, value: 127 });
      events.push({ tick: 0, order: 15, type: "cc", channel, controller: 100, value: 127 });
      events.push({ tick: 0, order: 16, type: "pitchBend", channel, value: PITCH_BEND_CENTER });
    }
    return events;
  }
  function finalizeNotesToEvents(rawNotes, channel, extraControlEvents, endTick) {
    const sorted = rawNotes.map((n, idx) => ({
      startTick: Math.max(0, Math.round(n.startTick)),
      endTick: Math.max(Math.round(n.startTick) + 1, Math.round(n.endTick)),
      pitch: clamp(Math.round(n.pitch), 0, 127),
      velocity: clamp(Math.round(n.velocity), 1, 127),
      idx
    })).sort((a, b) => a.startTick - b.startTick || a.pitch - b.pitch || a.idx - b.idx);
    const activeByPitch = /* @__PURE__ */ new Map();
    const cleanNotes = [];
    for (const n of sorted) {
      const prev = activeByPitch.get(n.pitch);
      if (prev && prev.endTick > n.startTick) {
        prev.endTick = Math.max(prev.startTick + 1, n.startTick - 1);
        if (n.startTick <= prev.startTick) {
          n.startTick = prev.endTick;
          if (n.endTick <= n.startTick) n.endTick = n.startTick + 1;
        }
      }
      cleanNotes.push(n);
      activeByPitch.set(n.pitch, n);
    }
    const events = [...extraControlEvents];
    for (const n of cleanNotes) {
      events.push({ tick: n.startTick, order: 30, type: "noteOn", channel, pitch: n.pitch, velocity: n.velocity });
      events.push({ tick: n.endTick, order: 20, type: "noteOff", channel, pitch: n.pitch, velocity: 0 });
    }
    events.sort((a, b) => a.tick - b.tick || a.order - b.order);
    const lastEventTick = events.length ? events[events.length - 1].tick : 0;
    const trackEndTick = Math.max(endTick, lastEventTick);
    return { events, noteCount: cleanNotes.length, trackEndTick };
  }
  function detuneLead(ctrl, offsets, notes) {
    if (!offsets.length) return;
    const curve = ctrl.filter((e) => e.channel === 0 && e.type === "pitchBend").sort((a, b) => a.tick - b.tick);
    const ordered = notes.slice().sort((a, b) => a.startTick - b.startTick);
    offsets.sort((a, b) => a.start - b.start);
    let c = 0, i = 0;
    for (const [j, note2] of ordered.entries()) {
      while (i + 1 < offsets.length && offsets[i + 1].start <= note2.startTick) i++;
      const { start, stop, cents } = offsets[i];
      if (note2.startTick < start || note2.startTick >= stop) continue;
      const end = Math.min(note2.endTick, ordered[j + 1]?.startTick ?? Infinity);
      const delta = Math.round(cents * 8192 / 200);
      while (c < curve.length && curve[c].tick < note2.startTick) c++;
      if (curve[c]?.tick !== note2.startTick || curve[c].order < 25)
        ctrl.push({ tick: note2.startTick, order: 25, type: "pitchBend", channel: 0, value: 8192 + delta });
      for (; c < curve.length && curve[c].tick < end; c++) {
        const e = curve[c];
        if (e.tick > note2.startTick || e.order >= 25) e.value = clamp(e.value + delta, 0, 16383);
      }
      ctrl.push({ tick: end, order: 21, type: "pitchBend", channel: 0, value: 8192 });
    }
  }
  function buildPerformance(song, profile = {}) {
    const modern = song.spec.blueprintVersion >= 26;
    const genreId = song.spec.genreId;
    const launch = modern && Object.hasOwn(clusterRooms, genreId);
    const compound = launch && ["6/8", "12/8"].includes(song.meter);
    const bpm = clamp(Number(song.bpm) || 120, 40, 260) * (compound ? 1.5 : 1);
    const meterStr = song.meter || "4/4";
    const meter = parseMeter(meterStr);
    const gear = { ...song.spec };
    for (const [key, selection] of [["leadGear", gear.library17], ["rhythmGear", gear.routeChords]]) {
      const voice3 = specialistBanks[selection];
      if (gear.soundMode && voice3?.[2]) gear[key] = voice3[2];
    }
    const effDNA = { ...song.effDNA };
    const studio = { style: gear.primaryStyleId, session18: song.study, legacyDrive: gear.session18 === "classic", eraMode: !!gear.eraMode, matchLevel: !!gear.matchLevel, surface: !!gear.surface, amp: gear.amp || "direct", cab: gear.cab || "auto", recording: gear.recording === "auto" ? medium(gear.year || effDNA.primaryStyle?.year, !!gear.eraMode) : gear.recording || "digital" };
    studio.legacyMeter = (!gear.soundMode || gear.soundMode === "base") && !gear.tempoFeel && !gear.genreDNA;
    setupParts(gear, effDNA, studio);
    if (gear.recording && effDNA.room === "parlor_1910_horn") effDNA.room = "none";
    if (gear.leadGear) {
      effDNA.lead = gear.leadGear;
      if (!/guitar|fender/.test(effDNA.lead)) effDNA.gesture = "plain";
    }
    if (gear.rhythmGear) effDNA.comp = gear.rhythmGear;
    let hand = 4;
    const swing = compound ? 0 : Number(effDNA.swing) || 0;
    function swingDelay(step8) {
      const phase = (step8 % 2 + 2) % 2;
      return Math.round((1 - Math.abs(phase - 1)) * swing * TICKS_PER_EIGHTH * 0.5);
    }
    const ticksPerSec = bpm / 60 * PERFORMANCE_PPQ;
    const eighthSec = 30 / bpm;
    let speed19 = 1;
    function eventTick(ev, swung = true) {
      const offset = Number.isFinite(ev.offsetMs) ? Math.round(ev.offsetMs * ticksPerSec / 1e3) : 0;
      const nominal = Math.round((cursorEighths + ev.step8 * speed19) * TICKS_PER_EIGHTH);
      return Math.max(0, nominal + (swung && !ev.unswung ? Math.round(speed19 * swingDelay(ev.step8)) : 0) + offset);
    }
    if (studio.style === "garage_punk_60s") {
      studio.amp = gear.amp || "auto";
      if (song.study === "fuzz") studio.duo = gear.session18;
      studio.garageCircuit = gear.garageCircuit || "reverse";
      studio.garageDepth = (gear.garageDepth ?? 84) / 100;
      studio.splitFuzz = ["auto", "fuzz"].includes(studio.amp);
    }
    const resolved = resolveSongInstruments(effDNA, profile.availablePresets || null);
    for (const [role, id] of [["lead", studio.splitFuzz && (gear.leadGear || effDNA.lead) === "germanium_fuzz_guitar" ? "clean_twang_guitar" : gear.leadGear], ["chords", gear.rhythmGear]]) if (id) {
      resolved[role] = resolveMelodicInstrument(id, role, profile.availablePresets, null);
      resolved.diagnostics = resolved.diagnostics.filter((d) => d.role !== role).concat(resolved[role].diagnostics);
    }
    resolved.allResolved = ["lead", "chords", "bass", "drums"].every((k) => resolved[k].resolved);
    const guitar2 = resolved.chords.program >= 24 && resolved.chords.program <= 31;
    const diagnostics = [...resolved.diagnostics];
    const sectionTimeline = [];
    let cursorEighths = 0;
    const guitarRows = [];
    const expressive = (gear.technique || studio.ensemble) && gear.technique !== "classic" && resolved.lead.program >= 24 && resolved.lead.program <= 31;
    const leadNotes = [];
    const leadCtrl = [];
    const responsesById = /* @__PURE__ */ new Map(), intonation = [], trioCtrl = [];
    function responseNotes(id) {
      if (!Object.hasOwn(responses, id)) throw Error("Unknown response voice " + id);
      if (!responsesById.has(id)) responsesById.set(id, []);
      return responsesById.get(id);
    }
    const dropBass = modern && effDNA.family === "metal" && song.sections.some((s) => s.texture === "breakdown" && s.bassEvents.some((e) => e.midi < 28));
    const lowBass = dropBass || ["sub_808_booming", "drill_sliding_808", "synth_arp_bass"].includes(effDNA.bass) ? 24 : 28;
    const chordsNotes = [];
    const chordsCtrl = [];
    const bassNotes2 = [];
    const bassCtrl = [];
    const drumNotes = [];
    const drumCtrl = [];
    const isLeadSlideInst = effDNA.lead === "pedal_steel_crying" || effDNA.lead === "resonator_biscuit_slide";
    const isBassSlideInst = effDNA.bass === "drill_sliding_808";
    const glideTicks = Math.max(12, Math.round(0.085 * ticksPerSec));
    function addMonophonicPitchGlide(ctrlList, channel, startTick, durTicks, fromSemitones) {
      const clampedFrom = clamp(fromSemitones, -PITCH_BEND_RANGE_SEMITONES, PITCH_BEND_RANGE_SEMITONES);
      if (Math.abs(clampedFrom) < 0.05) {
        ctrlList.push({ tick: startTick, order: 25, type: "pitchBend", channel, value: PITCH_BEND_CENTER });
        return;
      }
      const rampDur = Math.min(glideTicks, Math.max(12, Math.floor(durTicks * 0.45)));
      const steps = 6;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const tick = startTick + Math.round(rampDur * u);
        const semi = clampedFrom * (1 - u);
        ctrlList.push({
          tick,
          order: s === 0 ? 25 : 26,
          type: "pitchBend",
          channel,
          value: s === steps ? PITCH_BEND_CENTER : semitonesToPitchBend(semi)
        });
      }
    }
    song.sections.forEach((source2, secIdx) => {
      const sec = shapeParts(source2, studio.ensemble);
      speed19 = sec.tempo19 ? bpm / sec.tempo19 : 1;
      const secStartTick = Math.round(cursorEighths * TICKS_PER_EIGHTH);
      const secDurTicks = Math.round(sec.gridEighths * speed19 * TICKS_PER_EIGHTH);
      const secStartSec = cursorEighths * eighthSec;
      const secDurSec = sec.gridEighths * speed19 * eighthSec;
      sectionTimeline.push({
        ...sec.tempo19 ? { bpm: sec.tempo19 } : {},
        index: secIdx,
        name: sec.name,
        key: sec.key,
        startTick: secStartTick,
        endTick: secStartTick + secDurTicks,
        startSec: secStartSec,
        endSec: secStartSec + secDurSec
      });
      if (resolved.lead.resolved) {
        sec.leadEvents.forEach((ev) => {
          const startTick = eventTick(ev);
          const durTicks = Math.max(24, Math.round(ev.duration8 * speed19 * TICKS_PER_EIGHTH));
          const vel = clamp(Math.round((ev.velocity || 0.25) * 340), 1, 127);
          if (launch) {
            const id = ev.responseVoice === "honk" && (resolved.lead.program !== 66 || gear.library17 === "base") ? null : ev.responseVoice;
            const target = id ? responseNotes(id) : leadNotes;
            const start = clamp(startTick, secStartTick, secStartTick + secDurTicks - 1);
            const gate = Math.max(1, Math.round(durTicks * 0.88 * (ev.gateFactor ?? 1)));
            const carry = genreId === "rhythm_and_blues_original" && id === "tenor" && sec.key === "bridge" && song.sections[secIdx + 1]?.key === "chorus" ? clamp(ev.carryBeats || 0, 0, 1) : 0;
            const end = secStartTick + secDurTicks;
            const release = carry ? end + Math.round(carry * TICKS_PER_EIGHTH * gear.beatUnit) : Math.min(start + gate, end);
            target.push({
              ...ev,
              sectionStart: secStartTick,
              startTick: start,
              endTick: release,
              pitch: ev.midi,
              velocity: vel,
              bendFrom: clamp(ev.bendFrom || 0, -2, 2),
              vibrato: clamp(ev.vibrato || 0, 0, 0.5),
              detune: clamp(ev.intonationCents || 0, -50, 50) / 100
            });
            return;
          }
          if (modern && Number.isFinite(ev.intonationCents))
            intonation.push({ start: startTick, stop: startTick + durTicks, cents: clamp(ev.intonationCents, -50, 50) });
          if (expressive) {
            guitarRows.push({ chord: sec.chords[Math.floor(ev.step8 / sec.eighthsPerBar)], ev, start: startTick, duration: durTicks, velocity: vel, section: sec.key, end: secStartTick + secDurTicks });
          } else if (effDNA.gesture === "bluegrass_scruggs_roll" && ev.pick !== false && ev.duration8 >= 0.98) {
            const sub = Math.round(TICKS_PER_EIGHTH * 0.5);
            const gate = Math.max(16, Math.round(sub * 0.92));
            leadCtrl.push({ tick: startTick, order: 25, type: "pitchBend", channel: 0, value: PITCH_BEND_CENTER });
            leadNotes.push({ startTick, endTick: startTick + gate, pitch: ev.midi, velocity: vel });
            leadNotes.push({ startTick: startTick + sub, endTick: startTick + sub + gate, pitch: 65 + (song.tonic + (Math.floor(ev.step8) % 3 === 0 ? 7 : 0) - 5 + 12) % 12, velocity: clamp(Math.round(vel * 0.85), 1, 127) });
          } else if (effDNA.gesture === "surf_double_pick" && !ev.sustained && ev.pick !== false && ev.duration8 >= 0.98) {
            const half = Math.max(16, Math.round(durTicks * 0.5));
            const gate = Math.max(14, Math.round(half * 0.88));
            leadCtrl.push({ tick: startTick, order: 25, type: "pitchBend", channel: 0, value: PITCH_BEND_CENTER });
            leadNotes.push({ startTick, endTick: startTick + gate, pitch: ev.midi, velocity: vel });
            leadNotes.push({ startTick: startTick + half, endTick: startTick + half + gate, pitch: ev.midi, velocity: clamp(Math.round(vel * 0.86), 1, 127) });
          } else {
            const gate = Math.max(20, Math.round(durTicks * 0.88 * (ev.gateFactor ?? 1)));
            const hasLegatoSlide = Boolean((!modern || pitchFlexible(resolved.lead.program)) && (!gear.leadGear || resolved.lead.program >= 24 && resolved.lead.program <= 31) && ev.legato && Number.isFinite(ev.prevMidi) && ev.prevMidi !== ev.midi);
            if (isLeadSlideInst && ev.slide !== false) {
              addMonophonicPitchGlide(leadCtrl, 0, startTick, gate, -2);
            } else if (hasLegatoSlide && ev.slide !== false) {
              addMonophonicPitchGlide(leadCtrl, 0, startTick, gate, ev.prevMidi - ev.midi);
            } else {
              leadCtrl.push({ tick: startTick, order: 25, type: "pitchBend", channel: 0, value: PITCH_BEND_CENTER });
            }
            leadNotes.push({ startTick, endTick: startTick + gate, pitch: ev.midi, velocity: vel });
            leadCtrl.push({ tick: startTick + gate, order: 21, type: "pitchBend", channel: 0, value: PITCH_BEND_CENTER });
          }
        });
      }
      if (resolved.chords.resolved) {
        sec.compEvents.forEach((ev) => {
          const startTick = eventTick(ev);
          const durTicks = Math.max(24, Math.round(ev.duration8 * speed19 * TICKS_PER_EIGHTH));
          const gate = Math.max(20, Math.round(durTicks * (guitar2 && ev.muted ? 0.56 : launch && ev.targetVelocity != null ? 1 : 0.88)));
          if (launch && ev.responseVoice === "oohsPad") {
            const begin = clamp(startTick, secStartTick, secStartTick + secDurTicks - 1);
            backingTrio(
              ev,
              begin,
              Math.min(durTicks, secStartTick + secDurTicks - begin),
              ticksPerSec,
              responseNotes("oohsPad"),
              trioCtrl,
              responses.oohsPad.channel
            );
            return;
          }
          if (launch && guitar2 && ev.slideFrom) chordSlide(chordsCtrl, 1, startTick, gate, ev.slideFrom, ev.slideMs, ticksPerSec);
          if (ev.swell) {
            for (const [phase, value] of [[0, 64], [0.26, 91], [0.66, 120], [0.93, 98], [1, 127]])
              chordsCtrl.push({ tick: startTick + Math.round(phase * gate), order: 23, type: "cc", channel: 1, controller: 11, value });
          }
          let pitches = ev.chordMidis;
          if (guitar2 && gear.fingering === "fretted" && pitches.length > 1) {
            const shape = fretboard(pitches, hand);
            hand = shape.hand;
            pitches = shape.pitches;
          }
          if (pitches.length === 1 && (studio.duo === "cuts5" && resolved.chords.program === 22 || studio.duo === "cuts4" && resolved.chords.program === 66)) {
            const scoop = (ev.step8 % 8 === 0 || ev.step8 % 8 === 4) && ev.duration8 >= 0.69;
            addMonophonicPitchGlide(chordsCtrl, 1, startTick, gate, scoop ? studio.duo === "cuts5" ? -1.17 : -0.64 : 0);
          }
          const ordered = ev.upstroke ? pitches.slice().reverse() : pitches.slice();
          const strumTicks = Math.max(1, Math.round((launch ? ev.strumMs ?? 1 : gear.rhythmGear ? guitar2 ? Math.max(9, ev.strumMs || 12) : 1 : ev.strumMs || 16) / 1e3 * ticksPerSec));
          const density = Math.pow(Math.max(1, ordered.length), 0.3);
          const perVel = clamp(Math.round((ev.velocity || 0.16) * 460 / (ev.targetVelocity != null ? 1 : density)), 1, 127);
          ordered.forEach((m, idx) => {
            const brush = guitar2 ? 0.79 + 0.08 * ((Math.round(ev.step8 * 2) + secIdx) % 5) : 1;
            const nStart = startTick + Math.round(idx * strumTicks * brush * (ev.muted ? 0.7 : 1));
            chordsNotes.push({ startTick: nStart, endTick: nStart + gate, pitch: m, velocity: guitar2 ? clamp(Math.round(perVel * (1 - 0.065 * idx) * (ev.muted ? 0.89 : 1)), 1, 127) : perVel });
          });
        });
      }
      if (resolved.bass.resolved) {
        sec.bassEvents.forEach((ev) => {
          const startTick = eventTick(ev);
          const durTicks = Math.max(24, Math.round(ev.duration8 * speed19 * TICKS_PER_EIGHTH));
          const gate = Math.max(20, Math.round(durTicks * (ev.gateFactor ?? (launch && ev.targetVelocity != null ? 1 : 0.88))));
          const vel = clamp(Math.round((ev.velocity || 0.32) * 290), 1, 127);
          const hasLegatoSlide = Boolean(ev.legato && Number.isFinite(ev.prevMidi) && ev.prevMidi !== ev.midi);
          if (hasLegatoSlide || isBassSlideInst && Number.isFinite(ev.prevMidi) && ev.prevMidi !== ev.midi) {
            addMonophonicPitchGlide(bassCtrl, 2, startTick, gate, ev.prevMidi - ev.midi);
          } else {
            bassCtrl.push({ tick: startTick, order: 25, type: "pitchBend", channel: 2, value: PITCH_BEND_CENTER });
          }
          bassNotes2.push({ startTick, endTick: startTick + gate, pitch: modern ? Math.max(lowBass, ev.midi) : ev.midi, velocity: vel });
          bassCtrl.push({ tick: startTick + gate, order: 21, type: "pitchBend", channel: 2, value: PITCH_BEND_CENTER });
        });
      }
      if (resolved.drums.resolved && !resolved.drums.silent) {
        sec.drumEvents.forEach((ev) => {
          const gmNote = DRUM_HIT_MAP[ev.type];
          if (typeof gmNote !== "number") {
            diagnostics.push({
              severity: "warning",
              code: "UNRECOGNIZED_DRUM_HIT",
              role: "drums",
              hitType: ev.type,
              message: `Unrecognized drum hit type "${ev.type}" skipped (never substituted with kick).`
            });
            return;
          }
          const startTick = eventTick(ev);
          const vel = clamp(Math.round((ev.velocity || 0.28) * 240), 1, 127);
          const hitLen = launch && ev.duration8 ? Math.round(ev.duration8 * TICKS_PER_EIGHTH) : ev.type === "guiro_long" ? 390 : ev.type === "crash" || ev.type === "ride" ? 240 : 120;
          drumNotes.push({ startTick, endTick: startTick + hitLen, pitch: gmNote, velocity: vel });
        });
      }
      cursorEighths += sec.gridEighths * speed19;
    });
    let guitarInfo = null, responseGuitar;
    if (resolved.lead.program === 21 && gear.primaryStyleId === "zydeco") accordion(leadNotes, leadCtrl, ticksPerSec);
    if (launch) guitarInfo = phraseBends(leadNotes, leadCtrl, 0, ticksPerSec, resolved.lead.program, song);
    else {
      if (expressive) guitarInfo = guitarPlan(song, resolved, guitarRows, leadNotes, leadCtrl, ticksPerSec);
      performWinds(song, resolved, leadNotes, leadCtrl, ticksPerSec);
      if (pitchFlexible(resolved.lead.program)) detuneLead(leadCtrl, intonation, leadNotes);
    }
    const endTick = Math.round(cursorEighths * TICKS_PER_EIGHTH);
    const musicalDurationSec = cursorEighths * eighthSec;
    const leadInit = resolved.lead.resolved ? buildTrackInitEvents(0, resolved.lead, true, 68) : [];
    const chordsInit = resolved.chords.resolved ? buildTrackInitEvents(1, resolved.chords, [22, 66].includes(resolved.chords.program) && ["cuts4", "cuts5"].includes(studio.duo), 56) : [];
    const bassInit = resolved.bass.resolved ? buildTrackInitEvents(2, resolved.bass, true, 64) : [];
    const drumsInit = resolved.drums.resolved && !resolved.drums.silent ? buildTrackInitEvents(9, resolved.drums, false, 64) : [];
    const leadTrack = finalizeNotesToEvents(leadNotes, 0, [...leadInit, ...leadCtrl], endTick);
    if (guitarInfo?.partners.length) {
      const other = finalizeNotesToEvents(guitarInfo.partners, 4, buildTrackInitEvents(4, resolved.lead, false, 68), endTick);
      leadTrack.events.push(...other.events);
      leadTrack.events.sort((a, b) => a.tick - b.tick || a.order - b.order);
      leadTrack.noteCount += other.noteCount;
      leadTrack.trackEndTick = Math.max(leadTrack.trackEndTick, other.trackEndTick);
    }
    const chordsTrack = finalizeNotesToEvents(chordsNotes, 1, [...chordsInit, ...chordsCtrl], endTick);
    const bassTrack = finalizeNotesToEvents(bassNotes2, 2, [...bassInit, ...bassCtrl], endTick);
    const drumsTrack = finalizeNotesToEvents(drumNotes, 9, [...drumsInit, ...drumCtrl], endTick);
    const channels = /* @__PURE__ */ new Set();
    for (const [id, notes] of responsesById) {
      const { channel, owner, instrument } = responses[id];
      if (channels.has(channel)) throw Error("Conflicting response channels");
      channels.add(channel);
      const patch2 = resolveMelodicInstrument(instrument || specialistBanks[id][2], owner, profile.availablePresets, null);
      if (!patch2.resolved) throw Error("Missing response preset for " + id);
      const controls2 = buildTrackInitEvents(channel, patch2, id !== "oohsPad", owner === "lead" ? 68 : 56);
      if (id === "oohsPad") {
        for (const ev of controls2) if (ev.type === "cc") ev.value = { 7: 110, 91: 58, 11: 45, 10: 64 }[ev.controller] ?? ev.value;
        controls2.push(...trioCtrl);
      } else {
        const hand2 = phraseBends(notes, controls2, channel, ticksPerSec, patch2.program, song);
        if (hand2) responseGuitar = hand2;
      }
      const extra = finalizeNotesToEvents(notes, channel, controls2, endTick);
      const dest = owner === "lead" ? leadTrack : chordsTrack;
      (dest.voices ??= []).push({ id, channel, patch: patch2 });
      dest.events.push(...extra.events);
      dest.events.sort((a, b) => a.tick - b.tick || a.order - b.order);
      dest.noteCount += extra.noteCount;
      dest.trackEndTick = Math.max(dest.trackEndTick, extra.trackEndTick);
    }
    const finalEndTick = Math.max(endTick, leadTrack.trackEndTick, chordsTrack.trackEndTick, bassTrack.trackEndTick, drumsTrack.trackEndTick);
    const performance2 = {
      guitar: guitarInfo,
      ...responseGuitar ? { responseGuitar } : {},
      studio,
      ppq: PERFORMANCE_PPQ,
      tempo: bpm,
      meter: meterStr,
      meterNum: meter.num,
      meterDen: meter.den,
      meterDenPow: meter.denPow,
      room: effDNA.room || "none",
      sectionTimeline,
      endTick: finalEndTick,
      writtenEndTick: endTick,
      musicalDurationSec,
      resolvedPrograms: resolved,
      diagnostics,
      tracks: {
        lead: { name: "Lead", channel: 0, silent: !resolved.lead.resolved || leadTrack.noteCount === 0, patch: resolved.lead, events: leadTrack.events, noteCount: leadTrack.noteCount },
        chords: { name: "Chords", channel: 1, silent: !resolved.chords.resolved || chordsTrack.noteCount === 0, patch: resolved.chords, events: chordsTrack.events, noteCount: chordsTrack.noteCount },
        bass: { name: "Bass", channel: 2, silent: !resolved.bass.resolved || bassTrack.noteCount === 0, patch: resolved.bass, events: bassTrack.events, noteCount: bassTrack.noteCount },
        drums: { name: "Drums", channel: 9, silent: resolved.drums.silent || !resolved.drums.resolved || drumNotes.length === 0, patch: resolved.drums, events: drumsTrack.events, noteCount: drumsTrack.noteCount }
      }
    };
    performance2.tracks.drums.separatePercussion = modern;
    if (modern) {
      Object.assign(performance2.tracks.bass, { boundedBass: true, dropBass });
      if (leadTrack.voices) performance2.tracks.lead.voices = leadTrack.voices;
      if (chordsTrack.voices) performance2.tracks.chords.voices = chordsTrack.voices;
    }
    if (song.spec?.genreDNA && song.genreMix) {
      for (const [role, track] of Object.entries(performance2.tracks)) {
        const mix = song.genreMix[role];
        if (!mix || track.silent) continue;
        const volume = clamp(Math.round(127 * 10 ** (mix.gainDb / 20)), 0, 127);
        const pan = clamp(Math.round(63.5 + mix.pan * 0.635), 0, 127);
        for (const event of track.events) {
          if (event.channel === responses.oohsPad.channel) continue;
          if (event.type === "noteOn") event.velocity = clamp(event.velocity, ...mix.velocity);
          if (event.type === "cc" && event.controller === 7) event.value = volume;
          if (event.type === "cc" && event.controller === 10) event.value = pan;
        }
        track.patch.cc7 = volume;
      }
    }
    if (compound) performance2.beatUnit = 3;
    if (gear.soundMode) {
      performance2.routes = planBanks(gear, performance2.tracks);
      const drums = performance2.tracks.drums;
      if (usesPercussionLane(performance2.routes.drums, drums)) {
        drums.auxPatch = resolveDrumKit("surf_tom_ride", profile.availablePresets);
        if (!drums.auxPatch.resolved || drums.auxPatch.program !== 0) throw Error("Missing GM hand percussion preset");
      }
      studio.mutedBass = gear.tempoBand && (gear.genreId || gear.primaryStyleId) === "surf_rock" && performance2.routes.bass === "fingerYR";
      const surf = surfModes.has(studio.ensemble);
      const electric = surf && studio.ensemble !== "acoustic" && resolved.lead.program >= 26 && resolved.lead.program <= 31;
      const garage = (gear.genreId || gear.primaryStyleId) === "garage_punk_60s" && resolved.lead.program >= 26 && resolved.lead.program <= 31;
      const auto = gear.soundMode === "auto";
      const tradition = sections[effDNA.family];
      const pluggedIn = resolved.lead.program >= 26 && resolved.lead.program <= 31;
      const picked = auto && pluggedIn && !gear.leadGear && tradition;
      const blend = Number(gear.springMix);
      studio.spring = gear.springSend === "off" ? 0 : gear.springSend === "manual" && Number.isFinite(blend) ? clamp(blend, 0, 70) / 100 : surf ? electric ? 0.36 : studio.ensemble === "acoustic" ? 0.07 : 0 : picked?.spring ?? 0;
      studio.dwell = Number.isFinite(gear.dwell) ? clamp(gear.dwell, 0, 100) : 65;
      studio.tone = Number.isFinite(gear.tankTone) ? clamp(gear.tankTone, 0, 100) : 70;
      studio.capture = ["us", "uk", "off"].includes(gear.cabCapture) ? gear.cabCapture : auto && !gear.neuralAmp && studio.amp !== "direct" ? electric ? "us" : picked?.cab ?? (garage ? "uk" : "off") : "off";
      if (gear.cabinetImpulse) studio.capture = "off";
      studio.bypassLeadAmp = !!gear.neuralAmp || performance2.routes.lead === "dampedGain";
      if (performance2.routes.lead === "b3") {
        studio.bypassLeadAmp = true;
        if (!gear.cabCapture || gear.cabCapture === "auto") studio.capture = "off";
        if (!gear.springSend || gear.springSend === "auto") studio.spring = 0;
      }
      if (launch) {
        Object.assign(studio, { genreId, style: genreId, flavor: gear.flavor, neuralAmp: !!gear.neuralAmp });
        if (!gear.recording || gear.recording === "auto") studio.recording = clusterRooms[genreId];
        const chicago2 = genreId === "chicago_blues";
        const early3 = genreId === "rhythm_and_blues_original";
        if (!gear.amp || gear.amp === "auto") {
          studio.amp = chicago2 && resolved.lead.program === 22 ? "harp_tweed" : "auto";
          if ((chicago2 || early3) && auto && !gear.neuralAmp && pluggedIn && !studio.bypassLeadAmp) {
            studio.autoDeluxe = true;
            studio.bypassLeadAmp = true;
          }
        }
        if ((!gear.cabCapture || gear.cabCapture === "auto") && !gear.cabinetImpulse)
          studio.capture = auto && (chicago2 || early3) && (resolved.lead.program === 22 || pluggedIn) && studio.amp !== "direct" && !gear.neuralAmp ? "us" : "off";
        if (!gear.springSend || gear.springSend === "auto")
          studio.spring = studio.recording === "doowop_hall_53" ? 0.08 : 0;
      }
    }
    return performance2;
  }

  // src/midi.js
  function writeVLQ(arr, val) {
    let v = Math.max(0, Math.round(val));
    const bytes = [v & 127];
    while ((v >>= 7) > 0) bytes.push(v & 127 | 128);
    for (let i = bytes.length - 1; i >= 0; i--) arr.push(bytes[i]);
  }
  function eventToMidiBytes(ev) {
    switch (ev.type) {
      case "cc":
        return [176 | ev.channel & 15, ev.controller & 127, ev.value & 127];
      case "program":
        return [192 | ev.channel & 15, ev.program & 127];
      case "noteOn":
        return [144 | ev.channel & 15, ev.pitch & 127, ev.velocity & 127];
      case "noteOff":
        return [128 | ev.channel & 15, ev.pitch & 127, ev.velocity & 127];
      case "pitchBend": {
        const v = Math.max(0, Math.min(16383, Math.round(ev.value)));
        return [224 | ev.channel & 15, v & 127, v >> 7 & 127];
      }
      case "meta":
        return ev.bytes;
      default:
        return null;
    }
  }
  function makeTrackNameMeta(name) {
    const ascii = Array.from(String(name || "Track")).map((c) => c.charCodeAt(0) & 127);
    return { tick: 0, order: 0, type: "meta", bytes: [255, 3, ascii.length, ...ascii] };
  }
  function makeTempoAndMeterEvents(perf) {
    const usPerQuarter = Math.round(6e7 / perf.tempo);
    return [
      {
        tick: 0,
        order: 0,
        type: "meta",
        bytes: [255, 81, 3, usPerQuarter >> 16 & 255, usPerQuarter >> 8 & 255, usPerQuarter & 255]
      },
      {
        tick: 0,
        order: 1,
        type: "meta",
        bytes: [255, 88, 4, perf.meterNum & 255, perf.meterDenPow & 255, perf.beatUnit === 3 ? 36 : 24, 8]
      }
    ];
  }
  function buildTrackChunk(events, endTick) {
    const sorted = events.slice().sort((a, b) => a.tick - b.tick || a.order - b.order);
    const data = [];
    let lastTick = 0;
    for (const ev of sorted) {
      const bytes = eventToMidiBytes(ev);
      if (!bytes) continue;
      const tick = Math.max(lastTick, Math.round(ev.tick));
      writeVLQ(data, tick - lastTick);
      lastTick = tick;
      for (let i = 0; i < bytes.length; i++) data.push(bytes[i]);
    }
    const finalTick = Math.max(lastTick, Math.round(endTick || 0));
    writeVLQ(data, finalTick - lastTick);
    data.push(255, 47, 0);
    const chunk = new Uint8Array(8 + data.length);
    chunk[0] = 77;
    chunk[1] = 84;
    chunk[2] = 114;
    chunk[3] = 107;
    const dv = new DataView(chunk.buffer);
    dv.setUint32(4, data.length, false);
    chunk.set(data, 8);
    return chunk;
  }
  function assembleMidiFile(chunks, ppq, format = 1) {
    const header2 = new Uint8Array(14);
    header2[0] = 77;
    header2[1] = 84;
    header2[2] = 104;
    header2[3] = 100;
    const hdv = new DataView(header2.buffer);
    hdv.setUint32(4, 6, false);
    hdv.setUint16(8, format, false);
    hdv.setUint16(10, chunks.length, false);
    hdv.setUint16(12, ppq, false);
    const totalLen = header2.length + chunks.reduce((a, t) => a + t.length, 0);
    const midi = new Uint8Array(totalLen);
    midi.set(header2, 0);
    let pos = header2.length;
    for (const t of chunks) {
      midi.set(t, pos);
      pos += t.length;
    }
    return midi;
  }
  function encodeSongToMIDI(performanceOrSong) {
    const perf = performanceOrSong && performanceOrSong.tracks && performanceOrSong.ppq ? performanceOrSong : buildPerformance(performanceOrSong);
    const tempoMeter = makeTempoAndMeterEvents(perf);
    const trackOrder = ["lead", "chords", "bass", "drums"];
    const chunks = trackOrder.map((key, idx) => {
      const tr = perf.tracks[key];
      const baseEvents = [makeTrackNameMeta(tr.name)];
      if (idx === 0) baseEvents.push(...tempoMeter);
      return buildTrackChunk([...baseEvents, ...tr.events], perf.endTick);
    });
    return assembleMidiFile(chunks, perf.ppq, 1);
  }

  // src/engine.js
  function createSpessaAudioEngine(config = {}) {
    const workerUrl = config.workerUrl || "dist/spessa_worker.bundle.js";
    const manifestUrl = config.manifestUrl || "assets/soundfonts/manifest.json";
    let overrideBankUrl = config.bankUrl || null;
    const onStatusChange = typeof config.onStatusChange === "function" ? config.onStatusChange : () => {
    };
    const parallel = config.parallel ?? (typeof navigator !== "undefined" && navigator.hardwareConcurrency >= 2 && navigator.deviceMemory >= 4 && !/Android|iPad|iPhone/i.test(navigator.userAgent));
    const workers = [];
    let worker = null;
    let status = "idle";
    let lastError = null;
    let bankInfo = null, bankRegistry = null;
    let availablePresets = null;
    let initPromise = null;
    let jobCounter = 0;
    let requestEpoch = 0;
    let bankEpoch2 = 0;
    let rejectBankInit = null;
    let activeRender = null;
    function setStatus(next, err = null) {
      status = next;
      lastError = err;
      onStatusChange({ status, error: lastError, bankInfo });
    }
    function closeWorker(reason) {
      ++bankEpoch2;
      for (const w of workers.splice(0)) w.terminate();
      worker = null;
      bankInfo = bankRegistry = null;
      availablePresets = null;
      initPromise = null;
      rejectBankInit?.(reason);
      rejectBankInit = null;
    }
    function spawnWorker() {
      const next = new Worker(workerUrl);
      workers.push(next);
      next.onerror = (event) => {
        if (!workers.includes(next)) return;
        const error = new Error(event.message || "SpessaSynth worker crashed.");
        activeRender?.cleanup();
        activeRender?.reject(error);
        activeRender = null;
        closeWorker(error);
        setStatus("failed", error.message);
      };
      return next;
    }
    async function initBank(opts = {}) {
      if (opts.forceReload || opts.bankUrl !== void 0 && opts.bankUrl !== overrideBankUrl) {
        resetBank("RELOAD");
      }
      if (opts.bankUrl !== void 0) overrideBankUrl = opts.bankUrl;
      if (bankInfo && availablePresets && worker && status !== "failed" && !opts.forceReload) {
        return { bankInfo, presets: availablePresets };
      }
      if (initPromise && !opts.forceReload) return initPromise;
      setStatus("loading", null);
      const epoch = bankEpoch2;
      initPromise = (async () => {
        try {
          let bankMeta = { id: "generaluser-gs-2.0.3", name: "GeneralUser GS", path: "assets/soundfonts/GeneralUser-GS.sf3", sha256: null };
          if (!overrideBankUrl) {
            const mResp = await fetch(manifestUrl);
            if (!mResp.ok) throw new Error(`Failed to load SoundFont manifest (${mResp.status}) from ${manifestUrl}`);
            const manifest = await mResp.json();
            if (epoch !== bankEpoch2) throw Object.assign(new Error("Obsolete bank load"), { code: "RENDER_CANCELED" });
            bankRegistry = manifest;
            const bankId = config.bankId ?? manifest.activeBankId;
            const active = (manifest.banks || []).find((b) => b.id === bankId);
            if (config.bankId && !active?.sha256) throw new Error("Missing registered SoundFont or checksum for " + bankId);
            if (!active || !active.path) throw new Error("SoundFont manifest does not define an active bank path.");
            bankMeta = active;
          }
          const rawBankUrl = overrideBankUrl || bankMeta.path;
          const resolvedBankUrl = typeof location !== "undefined" && location.href ? new URL(rawBankUrl, location.href).href : rawBankUrl;
          if (epoch !== bankEpoch2) throw Object.assign(new Error("Obsolete SoundFont load"), { code: "RENDER_CANCELED" });
          const split = parallel && !config.bankId && !overrideBankUrl;
          let bankBytes;
          if (split) {
            const response = await fetch(resolvedBankUrl);
            if (!response.ok) throw Error("Failed to load SoundFont (" + response.status + ")");
            bankBytes = await response.arrayBuffer();
            if (epoch !== bankEpoch2) throw Object.assign(new Error("Obsolete SoundFont load"), { code: "RENDER_CANCELED" });
          }
          worker = spawnWorker();
          if (split) spawnWorker();
          const jobId = ++jobCounter;
          const [result] = await new Promise((resolve, reject) => {
            rejectBankInit = reject;
            const results = [];
            for (const w of workers) {
              const onMsg = ({ data }) => {
                if (data?.jobId !== jobId) return;
                w.removeEventListener("message", onMsg);
                if (data.type !== "init_ok") return reject(new Error(data.error || "Worker init failed."));
                results.push(data);
                if (results.length === workers.length) resolve(results);
              };
              w.addEventListener("message", onMsg);
              w.postMessage({
                type: "init",
                jobId,
                bankBytes,
                bankUrl: resolvedBankUrl,
                bankId: bankMeta.id,
                bankSha256: bankMeta.sha256
              });
            }
          });
          if (epoch !== bankEpoch2) throw Object.assign(new Error("Obsolete SoundFont load"), { code: "RENDER_CANCELED" });
          rejectBankInit = null;
          bankInfo = { ...bankMeta, ...result.bankInfo };
          availablePresets = result.presets;
          setStatus("ready", null);
          return { bankInfo, presets: availablePresets };
        } catch (err) {
          if (epoch !== bankEpoch2) throw err;
          closeWorker(err);
          initPromise = null;
          bankInfo = null;
          availablePresets = null;
          setStatus("failed", err && err.message ? err.message : String(err));
          throw err;
        }
      })();
      return initPromise;
    }
    function cancelActiveRender(reason = "RENDER_CANCELED") {
      ++requestEpoch;
      if (activeRender) {
        const ar = activeRender;
        activeRender = null;
        const err = new Error(reason);
        err.code = "RENDER_CANCELED";
        ar.controller.abort();
        ar.cleanup();
        for (const w of workers) w.postMessage({ type: "cancel", jobId: ar.jobId });
        setStatus(bankInfo ? "ready" : "idle");
        ar.reject(err);
      }
    }
    async function renderPerformance(performanceOrSong, options = {}) {
      cancelActiveRender("SUPERSEDED_BY_NEWER_RENDER");
      const epoch = requestEpoch;
      await initBank();
      if (epoch !== requestEpoch) {
        throw Object.assign(new Error("SUPERSEDED_DURING_INIT"), { code: "RENDER_CANCELED" });
      }
      const perf = performanceOrSong && performanceOrSong.tracks && performanceOrSong.ppq ? performanceOrSong : buildPerformance(performanceOrSong, { availablePresets });
      if (!perf.resolvedPrograms.allResolved) {
        const errMsgs = perf.diagnostics.filter((d) => d.severity === "error").map((d) => d.message).join(" ");
        setStatus("failed", errMsgs || "Unresolved instrument preset(s).");
        throw new Error(errMsgs || "Unresolved instrument preset(s).");
      }
      const entries = bindRoutes(options.routes ?? perf.routes, bankRegistry, globalThis.location?.href);
      checkKit(entries.drums?.id, perf.tracks.drums);
      const jobId = ++jobCounter;
      setStatus("rendering", null);
      return new Promise((resolve, reject) => {
        const listeners = /* @__PURE__ */ new Map();
        const timer = setTimeout(() => fail(Error("Audio render timed out. Retry to reload the SoundFonts.")), config.renderTimeoutMs ?? 18e4);
        function cleanup() {
          clearTimeout(timer);
          for (const [w, listener] of listeners) w.removeEventListener("message", listener);
          listeners.clear();
        }
        const controller = new AbortController();
        activeRender = { jobId, resolve, reject, cleanup, controller };
        const started = performance.now();
        const parts = [];
        const fail = (err) => {
          if (activeRender?.jobId !== jobId) return;
          cleanup();
          activeRender = null;
          controller.abort();
          closeWorker(err);
          setStatus("failed", err.message);
          reject(err);
        };
        const groups3 = workers.length === 2 ? partitionRoutes(entries) : [void 0];
        for (const [i, w] of workers.entries()) {
          const onMsg = async ({ data: d }) => {
            if (d?.jobId !== jobId) return;
            w.removeEventListener("message", onMsg);
            if (activeRender?.jobId !== jobId) return;
            if (d.type !== "render_ok") return fail(new Error(d.error || "SpessaSynth render failed."));
            parts[i] = d.bundle;
            if (parts.filter(Boolean).length !== groups3.length) return;
            const bundle = parts[0];
            try {
              if (parts.length === 2) {
                const second = parts[1];
                if (second.length !== bundle.length) throw Error("Unaligned performance stems");
                Object.assign(bundle.stems, second.stems);
                Object.assign(bundle.actualPresets, second.actualPresets);
                if (second.leadReplies) bundle.leadReplies = second.leadReplies;
                if (second.laneInserts) bundle.laneInserts = { ...bundle.laneInserts, ...second.laneInserts };
                parts[1] = null;
                bundle.renderTimeMs = +(performance.now() - started).toFixed(1);
              }
              if (Object.values(perf.tracks).some((t) => !t.silent && t.noteCount > 0) && !Object.values(bundle.stems).some((s) => s.peak > 1e-5) && !Object.values(bundle.leadReplies || {}).some((s) => s.peak > 1e-5)) throw Error("Silent render");
              bundle.routes = entries;
              const guard = () => {
                if (activeRender?.jobId !== jobId) throw Object.assign(Error("Obsolete capture"), { code: "RENDER_CANCELED" });
              };
              await processRecordedRig(bundle, perf, config.assetBaseUrl, guard, controller.signal, options);
              guard();
              bundle.renderTimeMs = +(performance.now() - started).toFixed(1);
            } catch (error) {
              fail(error);
              return;
            }
            cleanup();
            activeRender = null;
            setStatus("ready");
            resolve({ ...bundle, performance: perf, bankInfo });
          };
          listeners.set(w, onMsg);
          w.addEventListener("message", onMsg);
          try {
            w.postMessage({ type: "render", jobId, performance: perf, options: {
              isolateLead: !!perf.studio?.genreId,
              roles: groups3[i],
              routes: entries,
              terminateOnCancel: false,
              sampleRate: options.sampleRate || DEFAULT_SAMPLE_RATE,
              releaseSec: typeof options.releaseSec === "number" ? options.releaseSec : DEFAULT_RELEASE_SEC
            } });
          } catch (error) {
            fail(error);
            return;
          }
        }
      });
    }
    function resetBank(reason) {
      cancelActiveRender(reason);
      closeWorker(Object.assign(new Error(reason), { code: "RENDER_CANCELED" }));
    }
    function dispose() {
      resetBank("DISPOSED");
      setStatus("idle", null);
    }
    function setBankUrlOverride(url) {
      resetBank("BANK_CHANGED");
      overrideBankUrl = url;
      if (status !== "failed") setStatus("idle");
    }
    return {
      initBank,
      buildPerformance: (song) => buildPerformance(song, { availablePresets }),
      renderPerformance,
      encodeSongToMIDI,
      cancelActiveRender,
      dispose,
      getStatus: () => ({ status, error: lastError, bankInfo }),
      getAvailablePresets: () => availablePresets,
      setBankUrlOverride
    };
  }

  // src/app.js
  var $2 = (id) => document.getElementById(id);
  var setText = (id, v) => {
    const el = $2(id);
    if (el) el.textContent = v;
  };
  function showToast(msg, tone) {
    const box = $2("toastContainer");
    if (!box) return;
    const el = document.createElement("div");
    const color2 = tone === "error" ? "bg-rose-950/95 border-rose-500 text-rose-200" : tone === "success" ? "bg-emerald-950/95 border-emerald-500 text-emerald-200" : "bg-slate-900/95 border-sky-500 text-sky-200";
    el.className = `pointer-events-auto px-3.5 py-2.5 rounded-lg border text-xs font-semibold shadow-xl transition-all ${color2}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      setTimeout(() => el.remove(), 250);
    }, 3200);
  }
  var sessionFingerprintArchive = [];
  function extractMelodicTrigrams(song) {
    const set = /* @__PURE__ */ new Set();
    song.sections.forEach((sec) => {
      const notes = sec.leadEvents.map((e) => e.midi);
      for (let i = 0; i + 2 < notes.length; i++) {
        set.add(`${notes[i + 1] - notes[i]},${notes[i + 2] - notes[i + 1]}`);
      }
    });
    return set;
  }
  function checkOriginalityAgainstArchive(song, title) {
    const trigrams = extractMelodicTrigrams(song);
    let maxSim = 0;
    let closestTitle = "None (First track in session)";
    sessionFingerprintArchive.forEach((entry) => {
      if (entry.seed === song.seed && entry.style === song.spec.primaryStyleId) return;
      let inter = 0;
      trigrams.forEach((g) => {
        if (entry.trigrams.has(g)) inter++;
      });
      const union = trigrams.size + entry.trigrams.size - inter;
      const sim = union > 0 ? inter / union : 0;
      if (sim > maxSim) {
        maxSim = sim;
        closestTitle = `${entry.title} (Seed #${entry.seed})`;
      }
    });
    const match = nearest2(song, readCatalog(song));
    if (match && match.score / 100 >= maxSim) {
      maxSim = match.score / 100;
      closestTitle = match.title + " (band catalog)";
    }
    const noveltyPct = Number(((1 - maxSim) * 100).toFixed(1));
    return {
      noveltyPct,
      maxSimilarityPct: Number((maxSim * 100).toFixed(1)),
      closestMatch: closestTitle,
      trigramCount: trigrams.size,
      passed: maxSim < 0.88,
      trigrams
    };
  }
  function indexSongInArchive(song, title, trigrams) {
    if (sessionFingerprintArchive.some((e) => e.seed === song.seed && e.style === song.spec.primaryStyleId)) return;
    sessionFingerprintArchive.unshift({ seed: song.seed, style: song.spec.primaryStyleId, title, trigrams });
    if (sessionFingerprintArchive.length > 40) sessionFingerprintArchive.pop();
  }
  function evaluateCandidateCritics(song, mixed, title) {
    const bpmOk = Math.abs(song.bpm - song.spec.bpm) <= 1 ? 8 : 4;
    const meterOk = song.meter === song.spec.meter ? 6 : 2;
    const instOk = song.spec.instrumental ? 6 : 0;
    const controlPts = bpmOk + meterOk + instOk;
    let transitions = 0, yodels = 0, pocketHits = 0, sustainedCount = 0, totalNotes = 0;
    song.sections.forEach((sec) => {
      const m = sec.leadEvents.map((e) => e.midi);
      totalNotes += m.length;
      sec.leadEvents.forEach((e) => {
        if (e.sustained) sustainedCount++;
      });
      for (let i = 1; i < m.length; i++) {
        transitions++;
        if (Math.abs(m[i] - m[i - 1]) <= 4) pocketHits++;
        if (i >= 2) {
          const d1 = m[i - 1] - m[i - 2], d2 = m[i] - m[i - 1];
          if (Math.abs(d1) > 4 && Math.abs(d2) > 4 && d1 * d2 < 0) yodels++;
        }
      }
    });
    const antiYodelPct = transitions > 0 ? (transitions - yodels) / transitions * 100 : 100;
    const pocketPct = transitions > 0 ? pocketHits / transitions * 100 : 100;
    const melodicPts = Number(clamp(antiYodelPct / 100 * 13 + pocketPct / 100 * 12, 0, 25).toFixed(1));
    const uniqueSecs = new Set(song.sections.map((s) => s.key)).size;
    const sustainRatio = totalNotes > 0 ? sustainedCount / totalNotes : 0;
    const structPts = Number(clamp(10 + Math.min(5, uniqueSecs * 1.5) + Math.min(5, sustainRatio * 20), 0, 20).toFixed(1));
    const fft = computeFFTSpectralCentroid(mixed.left, mixed.right, mixed.sampleRate);
    const lufsErr = Math.abs(mixed.metrics.lufs - (mixed.metrics.targetLufs ?? -14));
    const audioPts = Number(clamp(
      (mixed.metrics.nanCount === 0 ? 6 : 0) + (mixed.metrics.clippingRatio === 0 ? 6 : 0) + (fft.status === "MEASURED" ? 4 : 0) + clamp(4 - lufsErr * 0.6, 0, 4),
      0,
      20
    ).toFixed(1));
    const orig = checkOriginalityAgainstArchive(song, title);
    const origPts = Number(clamp(orig.noveltyPct / 100 * 15, 0, 15).toFixed(1));
    const total = Number(clamp(controlPts + melodicPts + structPts + audioPts + origPts, 0, 100).toFixed(1));
    return {
      total,
      breakdown: {
        controlAdherence: { score: controlPts, max: 20, label: "Control Adherence (BPM/Meter/Instrumental)" },
        melodicPocket: { score: melodicPts, max: 25, label: `Anti-Yodel (${antiYodelPct.toFixed(0)}%) & Pocket (${pocketPct.toFixed(0)}%)` },
        structuralForm: { score: structPts, max: 20, label: `Form Coherence & Sustain (${(sustainRatio * 100).toFixed(0)}%)` },
        audioMastering: { score: audioPts, max: 20, label: `Mastering (${mixed.metrics.lufs} LUFS \xB7 FFT ${fft.centroidHz || "SILENT"} Hz)` },
        originality: { score: origPts, max: 15, label: `Originality Firewall (${orig.noveltyPct}% Novel)` }
      },
      fft,
      originality: orig
    };
  }
  var soundSpec = () => soundSpecOf(state);
  function commitSound(patch2) {
    const spec = commitSoundSpec(state, refreshEditor, patch2);
    renderCandidateDrawer();
    return spec;
  }
  var playerDefaults = { ...soundDefaults, tightness: "working", bandChemistry: 75, morale: 100, fatigue: 0, stageEnergy: 50, creativeFlair: 50, chemicalStability: 75, garageCircuit: "starve", garagePart: "low", garageDepth: 100, session18: "auto", mode17: "era", wear17: "off", level17: "era", rate17: "48000", technique: "auto", arrangementFlavor: "auto", leadGear: "", rhythmGear: "", amp: "auto", cab: "auto", fingering: "fretted", interplay: "auto", recording: "auto", bandId: "", take: "studio", performanceSkill: 78, inspire: "", complexity: 50, songwriting: 70, takeSeed: 0 };
  function tightnessFor(skill) {
    return skill < 60 ? "raw" : skill >= 90 ? "tight" : "working";
  }
  function loadBand(spec) {
    spec = normalizeRecording(spec);
    state.manualMeter = !!spec.manualMeter;
    state.presetFlavor = spec.flavor;
    state.topVoice = spec.topVoice ?? "auto";
    state.backingVoices = spec.backingVoices !== false;
    state.tempoFeel = spec.tempoFeel ?? "auto";
    state.lockBpm = spec.lockBpm ?? state.tempoFeel === "manual";
    state.blueprintVersion = spec.blueprintVersion;
    state.fixedRecipe = spec.tempoFeel == null && Number.isFinite(spec.bpm) ? { seed: spec.seed ?? state.seed, bpm: spec.bpm, style: spec.primaryStyleId ?? spec.style } : null;
    for (const [k, value] of Object.entries(playerDefaults)) {
      state[k] = (k === "performanceSkill" ? spec.performance : k === "inspire" ? spec.cards?.[0] : spec[k]) ?? value;
    }
    if (!spec.tightness || spec.performance != null) state.tightness = tightnessFor(state.performanceSkill);
    if (spec.tightness && spec.performance == null) state.performanceSkill = performanceLevel[state.tightness];
  }
  var state = {
    ...playerDefaults,
    level17: "match",
    title: "",
    titleEdited: false,
    seed: 12345,
    genre: "Rock",
    subgenre: "surf_rock",
    blendSubgenre: "",
    blendRole: "rhythm",
    year: 1963,
    bpm: 152,
    tempoFeel: "auto",
    key: "auto",
    mode: "auto",
    meter: "4/4",
    energyCurve: "arc",
    structure: "auto",
    melodyVariation: 0,
    grooveVariation: 0,
    harmonyVariation: 0,
    masterVolume: 0.88,
    stereoWidth: 1,
    normalizeLufs: true,
    instruments: {
      lead: { name: "\u{1F3B8} Lead Voice", vol: 1, muted: false, solo: false },
      chords: { name: "\u{1F3B9} Harmony/Comp", vol: 1, muted: false, solo: false },
      bass: { name: "\u{1F3B8} Bass Groove", vol: 1, muted: false, solo: false },
      drums: { name: "\u{1F941} Drum Kit", vol: 1, muted: false, solo: false }
    },
    song: null,
    performance: null,
    stemBundle: null,
    mixedMaster: null,
    critics: null,
    candidates: [],
    savedRecipes: [],
    lastQaReport: null,
    engineStatus: "loading",
    engineError: null,
    bankInfo: null
  };
  function composeScore(spec, seed) {
    return spec.genreDNA ? composeGenreSong(spec.genreId ?? spec.primaryStyleId, seed, spec) : composeFullSong(spec, seed);
  }
  var genreMode = true;
  var canonicalId = "surf_rock";
  var cabinetImpulse = null;
  var cabinetImportRevision = 0;
  var neuralRack = bindNeuralRack($2("neuralRack"), async (rig) => {
    if (!state.song) return;
    clearPendingSlider();
    commitSound({ neuralAmp: rig || void 0 });
    await renderCurrentSongAudio();
  });
  var renderSeq = 0;
  var insertJob = new AbortController();
  function supersede() {
    ++renderSeq;
    neuralRack.cancel();
    insertJob.abort();
    insertJob = new AbortController();
    special2?.cancelActiveRender();
    engine.cancelActiveRender();
    return renderSeq;
  }
  var pendingSliderRender = null;
  var pilotEngine = null;
  function clearPendingSlider() {
    if (pendingSliderRender !== null) clearTimeout(pendingSliderRender);
    pendingSliderRender = null;
  }
  function commitSliderEdit() {
    if (pendingSliderRender === null) return;
    clearPendingSlider();
    generateAndRender(false);
  }
  function bindScoreSlider(id, field, label) {
    const input = $2(id);
    if (!input) return;
    input.addEventListener("input", () => {
      const value = Number(input.value);
      if (!Number.isFinite(value) || value === state[field]) return;
      if (field === "bpm") {
        state.fixedRecipe = null;
        state.tempoFeel = "manual";
        $2("tempoFeel").value = "manual";
      }
      state[field] = value;
      if (field === "bpm") syncTempo();
      setText(label, value);
      if (pendingSliderRender === null) {
        supersede();
      }
      clearPendingSlider();
      pendingSliderRender = setTimeout(commitSliderEdit, 250);
      syncActionAvailability();
    });
    input.addEventListener("change", commitSliderEdit);
  }
  function updateEngineStatusUI({ status, error, bankInfo }) {
    state.engineStatus = status;
    state.engineError = error || null;
    if (bankInfo) state.bankInfo = bankInfo;
    const pill = $2("engineStatusPill");
    const retryBtn = $2("retryEngineBtn");
    const errBox = $2("engineErrorMsg");
    const statusText = $2("engineStatusText");
    if (statusText) {
      const bankLabel = bankInfo?.name ? bankInfo.name : "GeneralUser GS";
      statusText.textContent = `SpessaSynth / ${bankLabel}`;
    }
    if (pill) {
      pill.textContent = status;
      if (status === "ready") {
        pill.className = "font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40";
      } else if (status === "failed") {
        pill.className = "font-mono text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40";
      } else {
        pill.className = "font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40";
      }
    }
    if (retryBtn) {
      if (status === "failed") retryBtn.classList.remove("hidden");
      else retryBtn.classList.add("hidden");
    }
    if (errBox) {
      if (error) {
        errBox.textContent = error;
        errBox.classList.remove("hidden");
      } else {
        errBox.textContent = "";
        errBox.classList.add("hidden");
      }
    }
    syncActionAvailability();
  }
  function syncActionAvailability() {
    const pending = pendingSliderRender !== null;
    for (const id of ["exportMidiBtn", "exportJsonBtn", "saveRecipeBtn"]) {
      if ($2(id)) $2(id).disabled = pending;
    }
    const audioReady = !pending && state.engineStatus === "ready" && Boolean(state.stemBundle && state.mixedMaster);
    const playBtn = $2("playBtn");
    const mixerPlayBtn = $2("mixerPlayBtn");
    const exportWavBtn = $2("exportWavBtn");
    if (playBtn) playBtn.disabled = !audioReady;
    if (mixerPlayBtn) mixerPlayBtn.disabled = !audioReady;
    if (exportWavBtn) exportWavBtn.disabled = !audioReady;
    if ($2("exportDawBtn")) $2("exportDawBtn").disabled = !audioReady;
    document.querySelectorAll("button[data-dl-stem]").forEach((btn) => {
      btn.disabled = !audioReady;
      btn.classList.toggle("opacity-40", !audioReady);
    });
  }
  var engine = createSpessaAudioEngine({
    workerUrl: "dist/spessa_worker.bundle.js",
    manifestUrl: "assets/soundfonts/manifest.json",
    onStatusChange: updateEngineStatusUI
  });
  var transportState = "stopped";
  var pausedAtSec = 0;
  var totalDurSec = 24;
  var progTimer = null;
  var vizMode = "both";
  var mixerDebounceTimer = null;
  var playRevision = 0;
  var player = createPlayback((error) => {
    stopPlay();
    if (error) showToast(error, "error");
  }, () => pausePlay());
  window.addEventListener("pagehide", () => {
    stopPlay();
    player.release();
  });
  function stopSources() {
    ++playRevision;
    player.stop();
    clearInterval(progTimer);
    progTimer = null;
  }
  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }
  function transportProgress(c) {
    const pct = totalDurSec > 0 ? clamp(c / totalDurSec * 100, 0, 100) : 0;
    if ($2("tab-editor").classList.contains("active")) refreshEditor.tick(c, transportState === "playing");
    setText("playbackPath", transportState === "playing" ? player.path === "live" ? "Live mix" : "WAV" : "");
    const bar = $2("progBar");
    if (bar) bar.style.width = `${pct.toFixed(1)}%`;
    setText("timeElapsedLbl", fmtTime(c));
    setText("timeTotalLbl", fmtTime(totalDurSec));
  }
  function updateTransportUI(curSec) {
    const c = typeof curSec === "number" ? curSec : pausedAtSec;
    transportProgress(c);
    const pill = $2("transportStatusPill");
    const playBtn = $2("playBtn");
    const stopBtn = $2("stopBtn");
    if (state.engineStatus === "loading" || state.engineStatus === "rendering") {
      if (playBtn) playBtn.textContent = state.engineStatus === "loading" ? "Loading..." : "Rendering...";
      if (stopBtn) stopBtn.disabled = true;
      if (pill) {
        pill.textContent = state.engineStatus === "loading" ? "Loading" : "Rendering";
        pill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/50";
      }
      setText("nowPlayingLbl", state.engineStatus === "loading" ? "Loading instruments\u2026" : "Rendering four stems\u2026");
      return;
    }
    if (state.engineStatus === "failed") {
      if (playBtn) playBtn.textContent = "\u25B6 Play";
      if (stopBtn) stopBtn.disabled = true;
      if (pill) {
        pill.textContent = "\u26A0 Audio Failed";
        pill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-400/50";
      }
      setText("nowPlayingLbl", `Audio engine failed: ${state.engineError || "Retry required"}`);
      return;
    }
    if (transportState === "playing") {
      if (playBtn) playBtn.textContent = "\u23F8 Pause";
      if (stopBtn) stopBtn.disabled = false;
      if (pill) {
        pill.textContent = "\u25B6 Playing";
        pill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-400/50";
      }
      setText("nowPlayingLbl", `Playing "${state.title}" \xB7 ${state.meter} @ ${state.bpm} BPM`);
    } else if (transportState === "paused") {
      if (playBtn) playBtn.textContent = `\u25B6 Resume (${fmtTime(c)})`;
      if (stopBtn) stopBtn.disabled = false;
      if (pill) {
        pill.textContent = `\u23F8 Paused (${fmtTime(c)})`;
        pill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/50";
      }
      setText("nowPlayingLbl", `Paused at ${fmtTime(c)} \u2014 Click Resume to continue`);
    } else {
      if (playBtn) playBtn.textContent = "\u25B6 Play";
      if (stopBtn) stopBtn.disabled = c <= 0.01;
      if (pill) {
        pill.textContent = "\u25CF Ready";
        pill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35";
      }
      setText("nowPlayingLbl", "Ready \xB7 Click Play to listen");
    }
  }
  async function startPlay(offsetSec, endSec = Infinity, mixer = false) {
    if (pendingSliderRender !== null || !state.mixedMaster || state.engineStatus !== "ready") return;
    stopSources();
    const id = playRevision;
    const off = clamp(offsetSec || 0, 0, Math.max(0, totalDurSec - 0.05));
    pausedAtSec = off;
    transportState = "playing";
    updateTransportUI(off);
    try {
      if (!await player.play(state.mixedMaster, off, endSec, mixer) || id !== playRevision) return;
    } catch (error) {
      if (id !== playRevision) return;
      pausePlay();
      showToast(error.name === "NotAllowedError" ? "Tap Play to start audio on this device." : error.message, "info");
      return;
    }
    updateTransportUI(off);
    progTimer = setInterval(() => {
      if (transportState !== "playing") return;
      pausedAtSec = player.position();
      if (document.hidden) return;
      transportProgress(pausedAtSec);
      if ($2("tab-studio").classList.contains("active")) tickViz(pausedAtSec / Math.max(1, totalDurSec));
    }, lightDisplay.matches ? 250 : 125);
  }
  function applyCommittedMixChange() {
    if (!state.stemBundle) return;
    state.mixedMaster = mixAndMasterStems(state.stemBundle, {
      masterVolume: state.masterVolume,
      stereoWidth: state.stereoWidth,
      normalizeLufs: state.normalizeLufs,
      instruments: state.instruments
    });
    clearTimeout(mixerDebounceTimer);
    mixerDebounceTimer = null;
    const m = state.mixedMaster.metrics;
    if (state.song) studioDisplay(state.song, state.stemBundle.recording);
    setText("lufsBadge", `${m.lufs} LUFS (${m.peakDbfs} dBFS)`);
    setText("masterTelemetryLbl", `Measured: ${m.lufs} LUFS \xB7 Peak: ${m.peakDbfs} dBFS \xB7 DC: ${m.dcOffset} \xB7 Render: ${state.stemBundle.renderTimeMs}ms`);
    if (transportState === "playing") {
      player.remix(state.mixedMaster).catch((error) => {
        stopPlay();
        showToast(error.message, "error");
      });
    } else player.prime(state.mixedMaster);
  }
  function scheduleMixChange() {
    if (transportState === "playing") player.prepareLive().catch((error) => showToast(error.message, "info"));
    if (mixerDebounceTimer) clearTimeout(mixerDebounceTimer);
    mixerDebounceTimer = setTimeout(() => {
      mixerDebounceTimer = null;
      applyCommittedMixChange();
    }, 45);
  }
  function pausePlay() {
    if (transportState !== "playing") return;
    pausedAtSec = player.position();
    stopSources();
    transportState = "paused";
    updateTransportUI(pausedAtSec);
    drawVisualizer(pausedAtSec / Math.max(1, totalDurSec));
  }
  function stopPlay() {
    stopSources();
    transportState = "stopped";
    pausedAtSec = 0;
    updateTransportUI(0);
    drawVisualizer(0);
  }
  function releasePreset() {
    if (!genreMode || state.blueprintVersion <= 25) {
      const id = canonicalId || mappedStyle(state.subgenre);
      const catalog = createGenreSpec(id, { seed: state.seed });
      genreMode = true;
      canonicalId = id;
      state.subgenre = catalog.primaryStyleId;
      if (launchIds.includes(id)) Object.assign(state, { recording: catalog.recording, amp: catalog.amp, soundMode: "auto", year: catalog.year, mode: "auto" });
      state.blueprintVersion = void 0;
      state.session18 = "auto";
      if (state.fixedRecipe) state.soundMode = "auto";
      $2("bandDynamics").hidden = false;
    }
    state.fixedRecipe = null;
    if (!state.lockBpm && state.tempoFeel === "manual") state.tempoFeel = "auto";
    syncControlsFromState();
  }
  function fixedTempo() {
    return state.fixedRecipe?.seed === state.seed && state.fixedRecipe?.style === state.subgenre;
  }
  function syncTempo() {
    const id = canonicalId || state.subgenre;
    const range = genreMode ? genreTempo(id, state) : workshopTempo(getStyleById(id));
    const fixed2 = fixedTempo();
    const selection = tempoChoice(
      id,
      range,
      state.seed,
      fixed2 ? "manual" : state.tempoFeel,
      genreMode ? clamp(fixed2 ? state.fixedRecipe.bpm : state.bpm, range.min, range.max) : state.bpm
    );
    $2("lockBpm").checked = !!state.lockBpm;
    state.bpm = selection.bpm;
    if (genreMode && launchIds.includes(id) && !(state.blueprintVersion <= 25) && !state.manualMeter && !fixed2) {
      const auto = createGenreSpec(id, { seed: state.seed, bpm: state.bpm, tempoFeel: state.tempoFeel, takeSeed: state.takeSeed });
      state.meter = auto.meter;
      state.bpm = auto.bpm;
      $2("meterSelect").value = state.meter;
    }
    $2("tempoFeel").value = state.tempoFeel;
    if (id === "surf_rock") syncSurfScale();
    const value = $2("tempoRange");
    value.min = genreMode ? range.min : 60;
    value.max = genreMode ? range.max : 210;
    value.value = state.bpm;
    setText("tempoVal", state.bpm);
    const [lo, hi] = tempoBands(id, range)[selection.tempoBand];
    const manual = fixed2 || state.tempoFeel === "manual";
    const label = document.createElement("strong");
    label.textContent = manual ? (state.lockBpm ? "Locked \xB7 " : "This take \xB7 ") + state.bpm + " BPM" : { slow: "Slow", mid: "Mid", fast: "Fast" }[selection.tempoBand] + " \xB7 " + lo + "\u2013" + hi + " BPM";
    $2("tempoHint").replaceChildren(label, state.lockBpm ? "Stays fixed on Generate" : manual ? "Generate varies the tempo" : "Move the slider for this take");
  }
  $2("lockBpm").onchange = () => {
    $2("tempoFeel").value = $2("lockBpm").checked ? "manual" : "auto";
    $2("tempoFeel").dispatchEvent(new Event("change"));
  };
  $2("tempoFeel").addEventListener("change", (event) => {
    state.fixedRecipe = null;
    state.tempoFeel = event.target.value;
    state.lockBpm = state.tempoFeel === "manual";
    state.candidates = [];
    renderCandidateDrawer();
    syncTempo();
    generateAndRender(false);
  });
  function buildCurrentSpec() {
    syncTempo();
    const recall = fixedTempo() && !genreMode && state.soundMode === "base";
    return {
      schema: "RockNRolla.MusicSpec.v1",
      ...cabinetImpulse ? { cabinetImpulse } : {},
      ...neuralRack.rig ? { neuralAmp: neuralRack.rig } : {},
      ...genreMode ? {
        genreDNA: true,
        genreId: canonicalId,
        tightness: state.tightness,
        ...fixedTempo() && state.presetFlavor ? { flavor: state.presetFlavor } : {},
        ...canonicalId === "doo_wop" ? { topVoice: state.topVoice, backingVoices: state.backingVoices } : {},
        bandChemistry: state.bandChemistry,
        fatigue: state.fatigue,
        morale: state.morale,
        stageEnergy: state.stageEnergy,
        creativeFlair: state.creativeFlair,
        chemicalStability: state.chemicalStability
      } : {},
      instrumental: true,
      prompt: $2("promptInput") ? $2("promptInput").value.trim() : "",
      primaryStyleId: state.subgenre,
      blendStyleId: state.blendSubgenre,
      blendRole: state.blendRole,
      year: state.year,
      bpm: state.bpm,
      ...recall ? {} : { tempoFeel: fixedTempo() ? "manual" : state.tempoFeel, lockBpm: !!state.lockBpm },
      ...state.blueprintVersion ? { blueprintVersion: state.blueprintVersion } : {},
      key: state.key,
      mode: state.mode,
      ...genreMode && launchIds.includes(canonicalId) && !(state.blueprintVersion <= 25) && !fixedTempo() && !state.manualMeter ? {} : { meter: state.meter, ...state.manualMeter ? { manualMeter: true } : {} },
      energyCurve: state.energyCurve,
      garageCircuit: state.garageCircuit,
      garagePart: state.garagePart,
      garageDepth: state.garageDepth,
      session18: state.session18,
      technique: state.technique,
      arrangementFlavor: state.arrangementFlavor,
      ...soundSpec(),
      mode17: state.mode17,
      wear17: state.wear17,
      level17: state.level17,
      rate17: state.rate17,
      eraMode: state.mode17 !== "legacy",
      surface: state.wear17 === "on",
      matchLevel: state.level17 === "match",
      leadGear: state.leadGear,
      rhythmGear: state.rhythmGear,
      amp: state.amp,
      cab: state.cab,
      fingering: state.fingering,
      interplay: state.interplay,
      recording: state.recording,
      bandId: state.bandId || null,
      take: state.take,
      takeSeed: state.takeSeed,
      performance: state.performanceSkill,
      cards: state.inspire ? [state.inspire] : [],
      songwriting: state.songwriting,
      complexity: state.complexity,
      structure: state.structure,
      melodyVariation: state.melodyVariation,
      grooveVariation: state.grooveVariation,
      harmonyVariation: state.harmonyVariation,
      stereoWidth: state.stereoWidth,
      targetLufs: state.mode17 === "legacy" ? -14 : eraTarget(state.recording === "auto" ? medium(state.year) : state.recording)
    };
  }
  var pickTitle = createTitlePicker();
  function generateAutoTitle(spec) {
    const id = spec.genreId || mappedStyle(spec.primaryStyleId);
    return pickTitle(gameStyles.get(id)?.family, spec.year, state.title);
  }
  function nameCurrentTake(spec) {
    state.title = generateAutoTitle(spec);
    state.suggestedIn = spec.year;
    state.titleEdited = true;
    $2("songTitleInput").value = state.title;
  }
  function preflightSong(song) {
    const result = preparePerformance(song, (s) => engine.buildPerformance(s));
    if (result.notice) showToast(result.notice, "info");
    return result;
  }
  function buildCurrentPerformance() {
    const checked = preflightSong(state.song);
    if (checked.notice) {
      state.routeDrums = $2("routeDrums").value = "auto";
      commitSound({ routeDrums: "auto" });
    }
    return checked.performance;
  }
  async function renderCurrentSongAudio(opts = {}) {
    if (!state.song) return false;
    const seq = supersede();
    clearTimeout(mixerDebounceTimer);
    mixerDebounceTimer = null;
    $2("jump17").disabled = true;
    stopPlay();
    state.stemBundle = null;
    state.mixedMaster = null;
    player.release();
    syncActionAvailability();
    updateTransportUI(0);
    try {
      await engine.initBank();
      if (seq !== renderSeq) return false;
      const perf = buildCurrentPerformance();
      state.performance = perf;
      const bundle = await renderWithLead(perf, { sampleRate: +state.rate17, releaseSec: 3.2 }, seq);
      if (seq !== renderSeq) return false;
      const mixed = mixAndMasterStems(bundle, {
        masterVolume: state.masterVolume,
        stereoWidth: state.stereoWidth,
        normalizeLufs: state.normalizeLufs,
        instruments: state.instruments
      });
      state.stemBundle = bundle;
      if (neuralRack.bypassed) state.performance = { ...perf, studio: bundle.performance.studio };
      state.mixedMaster = mixed;
      player.prime(mixed);
      totalDurSec = bundle.durationSec;
      state.critics = evaluateCandidateCritics(state.song, state.mixedMaster, state.title);
      if (!opts.skipArchiveIndex) {
        indexSongInArchive(state.song, state.title, state.critics.originality.trigrams);
      }
      syncActionAvailability();
      refreshAllViews();
      return true;
    } catch (err) {
      if (err && err.code === "RENDER_CANCELED") {
        return false;
      }
      if (seq !== renderSeq) return false;
      state.stemBundle = null;
      state.mixedMaster = null;
      player.release();
      syncActionAvailability();
      refreshAllViews();
      showToast(`SpessaSynth render failed: ${err && err.message ? err.message : err}`, "error");
      return false;
    }
  }
  async function generateAndRender(autoPlayAfter, sectionSeeds = null) {
    clearPendingSlider();
    const wasPlaying = transportState === "playing";
    if (autoPlayAfter || wasPlaying) player.prepareLive().catch(() => {
    });
    stopPlay();
    const spec = buildCurrentSpec();
    if (sectionSeeds) spec.sectionSeeds = sectionSeeds;
    if (!state.titleEdited || state.suggestedIn != null && state.suggestedIn !== spec.year)
      nameCurrentTake(spec);
    state.song = composeScore(spec, state.seed);
    state.performance = buildCurrentPerformance();
    refreshAllViews();
    const ok = await renderCurrentSongAudio();
    if (ok && (autoPlayAfter || wasPlaying)) {
      await startPlay(0);
    }
  }
  async function runFourCandidateRerank() {
    releasePreset();
    player.prepareLive().catch(() => {
    });
    clearPendingSlider();
    const seq = supersede();
    stopPlay();
    const spec = buildCurrentSpec();
    const cands = [];
    try {
      await engine.initBank();
      for (let i = 0; i < 4; i++) {
        if (seq !== renderSeq) return;
        const cSeed = state.seed + i * 7919 >>> 0;
        const cTitle = generateAutoTitle(spec);
        const { song, performance: perf } = preflightSong(composeScore(spec, cSeed));
        let bundle = await renderWithLead(perf, { sampleRate: +state.rate17, releaseSec: 3.2 }, seq, true);
        if (seq !== renderSeq) return;
        let mixed = mixAndMasterStems(bundle, {
          masterVolume: state.masterVolume,
          stereoWidth: state.stereoWidth,
          normalizeLufs: state.normalizeLufs,
          instruments: state.instruments
        });
        const critics = evaluateCandidateCritics(song, mixed, cTitle);
        const metrics = { ...mixed.metrics };
        const diagnostics = perf.diagnostics.slice();
        bundle = null;
        mixed = null;
        cands.push({ seed: cSeed, title: cTitle, song, diagnostics, metrics, critics });
      }
      if (seq !== renderSeq) return;
      cands.sort((a, b) => b.critics.total - a.critics.total);
      state.candidates = cands;
      if (!await selectCandidate(0, false)) return;
      renderCandidateDrawer();
      showToast(`Reranked 4 candidates! Winner: "${cands[0].title}" (${cands[0].critics.total}/100)`, "success");
    } catch (err) {
      if (err && err.code === "RENDER_CANCELED") return;
      showToast(`4-Candidate rerank failed: ${err && err.message ? err.message : err}`, "error");
    }
  }
  async function selectCandidate(idx, autoPlay = false) {
    const c = state.candidates[idx];
    if (!c) return false;
    if (autoPlay) player.prepareLive().catch(() => {
    });
    clearPendingSlider();
    stopPlay();
    state.seed = c.seed;
    state.title = c.title;
    state.titleEdited = true;
    state.suggestedIn = c.song.spec.year;
    state.song = c.song;
    const spec = c.song.spec;
    genreMode = !!spec.genreDNA;
    canonicalId = spec.genreId ?? null;
    loadBand(spec);
    Object.assign(state, { subgenre: spec.primaryStyleId, genre: getStyleById(spec.primaryStyleId).major, blendSubgenre: spec.blendStyleId || "" });
    for (const field of ["melodyVariation", "harmonyVariation", "grooveVariation", "structure", "meter", "key", "mode", "bpm", "year", "energyCurve", "blendRole"]) state[field] = spec[field];
    syncControlsFromState();
    if ($2("seedInput")) $2("seedInput").value = String(c.seed);
    if ($2("songTitleInput")) $2("songTitleInput").value = c.title;
    renderCandidateDrawer();
    const ok = await renderCurrentSongAudio();
    if (!ok || state.song !== c.song) return false;
    renderCandidateDrawer();
    if (autoPlay) await startPlay(0);
    return true;
  }
  function renderCandidateDrawer() {
    const drawer = $2("candidateDrawer");
    const grid = $2("candidateGrid");
    if (!drawer || !grid) return;
    if (!state.candidates.length) {
      drawer.classList.add("hidden");
      return;
    }
    drawer.classList.remove("hidden");
    grid.innerHTML = "";
    state.candidates.forEach((c, idx) => {
      const isSelected = c.seed === state.seed;
      const card = document.createElement("div");
      card.className = `p-3 rounded-lg border cursor-pointer transition ${isSelected ? "bg-purple-500/20 border-purple-400" : "bg-studio-input border-studio-border hover:border-slate-500"}`;
      card.innerHTML = `
      <div class="flex justify-between items-center mb-1">
        <span class="font-mono text-[11px] font-bold ${idx === 0 ? "text-emerald-300" : "text-slate-400"}">${idx === 0 ? "\u{1F3C6} #1 Winner" : `Candidate #${idx + 1}`}</span>
        <span class="font-mono text-xs font-extrabold text-white">${c.critics.total} / 100</span>
      </div>
      <div class="text-xs font-bold text-white truncate">${c.title}</div>
      <div class="font-mono text-[10px] text-slate-400 mt-1">Seed #${c.seed} \xB7 Novelty ${c.critics.originality.noveltyPct}% \xB7 ${c.metrics.lufs} LUFS</div>
    `;
      card.addEventListener("click", () => {
        selectCandidate(idx, true);
      });
      grid.appendChild(card);
    });
  }
  function refreshAllViews() {
    refreshFeedback();
    if (state.song) {
      displayCatalog(state.song);
      refreshEditor();
    }
    syncSpring(state.performance?.studio);
    syncDrumOptions($2("routeDrums"), state.performance?.tracks.drums);
    const activeStyle = genreMode && gameStyles.has(canonicalId) ? pickerName(gameStyles.get(canonicalId)) : getStyleById(state.subgenre).name.replace(/\s*\(\d{4}\)$/, "");
    setText("genreProfileStatus", state.song?.spec.flavor ? { south_side: "South Side heavy", swamp: "Swamp shuffle", west_side: "West Side minor", boogie: "Boogie piano", honk: "Honking tenor", gospel_club: "Gospel club", guitar_sting: "Guitar sting", ballad: "Gospel ballad", bounce: "Street-corner bounce" }[state.song.spec.flavor] + (state.song.spec.beatUnit === 3 ? " \xB7 dotted-quarter pulse" : " \xB7 quarter-note pulse") : genreMode ? "Career catalog \xB7 361 styles with band dynamics" : "Archived arrangement \xB7 Generate creates a new catalog song");
    const song = state.song;
    if (!song) return;
    const dna = song.effDNA;
    const scaleObj = SCALES[dna.scaleId] || SCALES.mixolydian;
    const m = state.mixedMaster ? state.mixedMaster.metrics : null;
    const blendLabel = dna.blendStyle ? ` + ${dna.blendStyle.name} (${dna.blendRole})` : "";
    setText("eraBadge", `${Math.floor(state.year / 10) * 10}s (${state.year})`);
    setText("waveBadge", genreMode ? gameStyles.get(canonicalId)?.releaseTier === "launch" ? "Launch Core" : "Career style" : "Archive");
    setText("activeRigPill", `${(specialName() || state.performance?.resolvedPrograms?.lead?.presetName || dna.lead).replace(/_/g, " ").toUpperCase()} \xB7 ${song.meter}`);
    setText("songSubtitle", `${state.year} ${activeStyle}${blendLabel} \xB7 Key of ${PC_NAMES[song.tonic]} ${dna.surfChart === "interchange" && song.sections.some((s) => s.key === "bridge") ? "major \xB7 borrowed bridge" : scaleObj.name} \xB7 ${song.bpm} BPM \xB7 ${song.meter}`);
    setText("formSummaryPill", `${song.sections.length} Sections \xB7 ${song.totalBars} Bars (${fmtTime(song.durationSec)})`);
    if (m && state.stemBundle) {
      setText("lufsBadge", `${m.lufs} LUFS (${m.peakDbfs} dBFS)`);
      setText("masterTelemetryLbl", `Measured: ${m.lufs} LUFS \xB7 Peak: ${m.peakDbfs} dBFS \xB7 DC: ${m.dcOffset} \xB7 Render: ${state.stemBundle.renderTimeMs}ms`);
    } else {
      setText("lufsBadge", state.engineStatus === "failed" ? "Audio Failed" : "Rendering...");
      setText("masterTelemetryLbl", state.engineStatus === "failed" ? `Error: ${state.engineError}` : "Awaiting SpessaSynth offline render...");
    }
    if (state.critics) {
      setText("qualityBadge", `Score ${state.critics.total} / 100`);
      setText("originalityBadge", `Novelty ${state.critics.originality.noveltyPct}%`);
    }
    const pGrid = $2("sectionPlannerGrid");
    if (pGrid) {
      pGrid.innerHTML = "";
      song.sections.forEach((sec, idx) => {
        const chordStr = sec.chordNames.join(" \xB7 ");
        const card = document.createElement("div");
        card.className = "p-2.5 rounded-lg bg-studio-input border border-studio-border flex flex-col justify-between gap-1.5";
        card.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold text-white">${idx + 1}. ${sec.name}</span>
          <button data-regen-sec="${idx}" title="Regenerate only this section" class="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-sky-600 text-[10px] font-bold text-slate-200 transition">\u{1F504}</button>
        </div>
        <div class="font-mono text-[10px] text-sky-300">${chordStr}</div><div class="text-xs text-slate-400">${sec.bars} bars \xB7 ${sec.texture}${sec.spotlight ? " \xB7 " + sec.spotlight.role + " break" : ""}</div>
        <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div class="h-full bg-gradient-to-r from-sky-400 to-rose-400" style="width:${Math.round(sec.energy * 100)}%"></div>
        </div>
      `;
        pGrid.appendChild(card);
      });
      pGrid.querySelectorAll("button[data-regen-sec]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const idx = parseInt(btn.getAttribute("data-regen-sec"), 10);
          const wasPlaying = transportState === "playing";
          stopPlay();
          const seeds = state.song.sections.map((s) => s.seed);
          seeds[idx] = seeds[idx] + 2654435769 >>> 0;
          if (state.song.spec.genreDNA) state.song = composeScore({ ...state.song.spec, sectionSeeds: seeds }, state.song.seed);
          else {
            state.song = structuredClone(state.song);
            regenerateSingleSection(state.song, idx);
          }
          const ok = await renderCurrentSongAudio();
          if (ok) {
            showToast(`Regenerated Section ${idx + 1} (${state.song.sections[idx].name})!`, "success");
            if (wasPlaying) await startPlay(0);
          }
        });
      });
    }
    renderMixerStrips();
    const resolved = state.performance ? state.performance.resolvedPrograms : null;
    setText("dnaInspectorBox", JSON.stringify({
      rendererVersion: RENDERER_VERSION,
      mappingVersion: MAPPING_VERSION,
      bank: state.bankInfo ? { id: state.bankInfo.id, name: state.bankInfo.name, sha256: state.bankInfo.sha256 } : null,
      musicSpec: song.spec,
      actualPresets: state.stemBundle?.actualPresets,
      stemBanks: state.performance?.routes,
      resolvedPrograms: resolved ? {
        lead: { id: resolved.lead.instrumentId, program: resolved.lead.program, preset: resolved.lead.presetName },
        chords: { id: resolved.chords.instrumentId, program: resolved.chords.program, preset: resolved.chords.presetName },
        bass: { id: resolved.bass.instrumentId, program: resolved.bass.program, preset: resolved.bass.presetName },
        drums: { id: resolved.drums.instrumentId, program: resolved.drums.program, preset: resolved.drums.presetName, silent: resolved.drums.silent }
      } : null,
      masteringMetrics: m
    }, null, 2));
    const cBox = $2("criticBarsContainer");
    if (cBox && state.critics) {
      cBox.innerHTML = "";
      Object.values(state.critics.breakdown).forEach((item) => {
        const pct = clamp(item.score / item.max * 100, 0, 100);
        const row = document.createElement("div");
        row.innerHTML = `
        <div class="flex justify-between text-xs mb-1">
          <span class="text-slate-300 font-medium">${item.label}</span>
          <span class="font-mono font-bold text-sky-300">${item.score} / ${item.max}</span>
        </div>
        <div class="w-full h-2 bg-studio-input rounded-full overflow-hidden">
          <div class="h-full bg-gradient-to-r from-sky-400 to-emerald-400" style="width:${pct.toFixed(1)}%"></div>
        </div>
      `;
        cBox.appendChild(row);
      });
      const orig = state.critics.originality;
      setText("sessionArchiveCount", `${sessionFingerprintArchive.length} Tracks Indexed`);
      setText("originalityLogBox", [
        `Current Track : "${state.title}" (Seed #${song.seed})`,
        `Trigrams      : ${orig.trigramCount} unique melodic interval 3-grams`,
        `Novelty Score : ${orig.noveltyPct}% (Max Similarity: ${orig.maxSimilarityPct}%)`,
        `Closest Match : ${orig.closestMatch}`,
        `Firewall Gate : ${orig.passed ? "PASS (< 88% similarity threshold)" : "FLAGGED FOR REVIEW"}`
      ].join("\n"));
    }
    updateTransportUI(pausedAtSec);
    drawVisualizer(pausedAtSec / Math.max(1, totalDurSec));
  }
  function renderMixerStrips() {
    const grid = $2("mixerStripsGrid");
    if (!grid) return;
    const resolved = state.performance ? state.performance.resolvedPrograms : null;
    const dna = state.song ? state.song.effDNA : null;
    const labels3 = {
      lead: resolved?.lead?.presetName || (dna ? dna.lead : "lead"),
      chords: resolved?.chords?.presetName || (dna ? dna.comp : "comp"),
      bass: resolved?.bass?.presetName || (dna ? dna.bass : "bass"),
      drums: resolved?.drums?.presetName || (dna ? dna.drums : "drums")
    };
    grid.innerHTML = "";
    ["lead", "chords", "bass", "drums"].forEach((k) => {
      const tr = state.instruments[k];
      const pk = state.stemBundle ? Math.min(100, Math.round(state.stemBundle.stems[k].peak * 130)) : 0;
      const strip = document.createElement("div");
      strip.className = `p-3.5 rounded-xl bg-studio-alt border ${tr.solo ? "border-amber-400" : tr.muted ? "border-rose-500/70 opacity-60" : "border-studio-borderHi"} space-y-3`;
      strip.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <span class="font-bold text-xs text-white">${tr.name}</span>
        <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30 truncate max-w-[125px]" title="${labels3[k]}">${labels3[k]}</span>
      </div>
      <div class="w-full h-1.5 bg-studio-input rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r from-emerald-400 via-sky-400 to-rose-400" style="width:${tr.muted ? 0 : pk}%"></div>
      </div>
      <div>
        <div class="flex justify-between text-[11px] text-slate-300 mb-1">
          <span>Fader</span><span class="font-mono text-sky-300">${Math.round(tr.vol * 100)}%</span>
        </div>
        <input type="range" min="0" max="150" value="${Math.round(tr.vol * 100)}" data-stem-vol="${k}" class="w-full" />
      </div>
      <div class="flex gap-1.5">
        <button data-stem-mute="${k}" class="flex-1 py-1.5 rounded-lg text-xs font-bold border ${tr.muted ? "bg-rose-600 border-rose-400 text-white" : "bg-slate-800 border-slate-600 text-slate-200"}">${tr.muted ? "Muted" : "Mute"}</button>
        <button data-stem-solo="${k}" class="flex-1 py-1.5 rounded-lg text-xs font-bold border ${tr.solo ? "bg-amber-600 border-amber-400 text-white" : "bg-slate-800 border-slate-600 text-slate-200"}">${tr.solo ? "Soloed" : "Solo"}</button>
      </div>
      <button data-dl-stem="${k}" class="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-emerald-700 border border-slate-600 text-[11px] font-bold text-slate-200 transition">\u2B07 Export ${k.toUpperCase()} WAV</button>
    `;
      grid.appendChild(strip);
    });
    grid.querySelectorAll("input[data-stem-vol]").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        const k = e.target.getAttribute("data-stem-vol");
        state.instruments[k].vol = +e.target.value / 100;
        e.target.previousElementSibling.lastElementChild.textContent = `${e.target.value}%`;
        scheduleMixChange();
      });
      inp.addEventListener("change", () => applyCommittedMixChange());
    });
    grid.querySelectorAll("button[data-stem-mute]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-stem-mute");
        state.instruments[k].muted = !state.instruments[k].muted;
        applyCommittedMixChange();
        renderMixerStrips();
      });
    });
    grid.querySelectorAll("button[data-stem-solo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-stem-solo");
        const was = state.instruments[k].solo;
        Object.keys(state.instruments).forEach((n) => state.instruments[n].solo = false);
        state.instruments[k].solo = !was;
        applyCommittedMixChange();
        renderMixerStrips();
      });
    });
    grid.querySelectorAll("button[data-dl-stem]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-dl-stem");
        if (!state.stemBundle) return;
        const st = state.stemBundle.stems[k];
        const wav = encodeStereoWAV(st.left, st.right, state.stemBundle.sampleRate);
        downloadBytes(wav, "audio/wav", `${safeSlug(state.title)}_stem_${k}_seed${state.seed}.wav`);
        showToast(`Exported isolated ${k.toUpperCase()} stem WAV!`, "success");
      });
    });
    syncActionAvailability();
  }
  var lightDisplay = matchMedia("(pointer:coarse), (max-width:760px), (prefers-reduced-motion:reduce)");
  var rollCache;
  function drawVisualizer(playheadRatio) {
    const canvas = $2("vizCanvas");
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const key = [Math.floor(rect.width), Math.floor(rect.height), vizMode].join("/");
    if (rollCache?.song === state.song && rollCache?.key === key) return tickViz(playheadRatio, true);
    rollCache = { key, song: state.song };
    if (canvas.width !== Math.floor(rect.width) || canvas.height !== Math.floor(rect.height)) {
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(120, Math.floor(rect.height));
    }
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    ctx.fillStyle = "#060911";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(51, 65, 85, 0.28)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    const song = state.song;
    if (!song) return;
    const total8 = Math.max(1, song.totalEighths);
    const pxPer8 = W / total8;
    if (vizMode === "both" || vizMode === "roll") {
      let cur8 = 0;
      song.sections.forEach((sec) => {
        const sx = cur8 * pxPer8;
        ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
        ctx.beginPath();
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, H);
        ctx.stroke();
        ctx.fillStyle = "#94a3b8";
        ctx.font = "bold 10px ui-monospace, monospace";
        const room2 = sec.gridEighths * pxPer8 - 7;
        const title = sec.name.toUpperCase();
        const label = [title, title.slice(0, 3), title[0]].find((s) => s && ctx.measureText(s).width <= room2);
        if (label) ctx.fillText(label, sx + 4, 13);
        sec.drumEvents.forEach((d) => {
          const x = (cur8 + d.step8) * pxPer8;
          ctx.fillStyle = d.type === "kick" ? "#f59e0b" : d.type === "snare" ? "#fde047" : "rgba(148,163,184,0.35)";
          ctx.fillRect(x, d.type === "kick" ? H - 12 : d.type === "snare" ? H - 22 : H - 28, Math.max(2, pxPer8 * 0.45), 6);
        });
        sec.bassEvents.forEach((b) => {
          const x = (cur8 + b.step8) * pxPer8;
          const y = H - 36 - clamp((b.midi - 32) / 24, 0, 1) * 30;
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(x, y, Math.max(3, b.duration8 * pxPer8 * 0.85), 5);
        });
        sec.leadEvents.forEach((l) => {
          const x = (cur8 + l.step8) * pxPer8;
          const y = H - 72 - clamp((l.midi - 52) / 28, 0, 1) * (H - 92);
          ctx.fillStyle = l.sustained ? "#fb7185" : "#f43f5e";
          ctx.fillRect(x, y, Math.max(3, l.duration8 * pxPer8 * 0.88), 6);
        });
        cur8 += sec.gridEighths;
      });
    }
    $2("vizScope").width = W;
    $2("vizScope").height = H;
    tickViz(playheadRatio, true);
  }
  function tickViz(playheadRatio, reset = false) {
    if (document.hidden) return;
    const scope = $2("vizScope"), W = scope.width, H = scope.height;
    const head = $2("vizHead");
    head.hidden = playheadRatio <= 0;
    head.style.transform = "translateX(" + Math.round(W * playheadRatio) + "px)";
    if (lightDisplay.matches && !reset && vizMode !== "scope") return;
    const ctx = scope.getContext("2d");
    if (reset || vizMode !== "roll") ctx.clearRect(0, 0, W, H);
    if ((!lightDisplay.matches || vizMode === "scope") && (transportState === "playing" || vizMode === "scope") && state.mixedMaster && (vizMode === "both" || vizMode === "scope")) {
      const { left, right, sampleRate } = state.mixedMaster;
      const at3 = Math.floor(Math.max(0, pausedAtSec) * sampleRate);
      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 2;
      ctx.beginPath();
      const sw = W / 512;
      for (let i = 0; i < 512; i++) {
        const y = (1 + ((left[at3 + i] || 0) + (right[at3 + i] || 0)) * 0.5) * (H / 2);
        if (i === 0) ctx.moveTo(0, y);
        else ctx.lineTo(i * sw, y);
      }
      ctx.stroke();
    }
  }
  function safeSlug(s) {
    return String(s || "song").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  }
  function downloadBytes(bytes, mime, filename) {
    const blob = new Blob([bytes], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2500);
  }
  var STARTER_RECIPES = [
    { title: "Neon Summer", style: "surf_rock", blend: "", meter: "4/4", bpm: 152, year: 1963, seed: 12345, desc: "1963 Surf Rock \xB7 Double-Pick Clean Guitar \xB7 Spring Tank" },
    { title: "52nd Street Flight", style: "bebop", blend: "", meter: "4/4", bpm: 158, year: 1947, seed: 47158, desc: "Bebop Tenor Sax Lead \xB7 Walking Acoustic Bass \xB7 Brush Kit" },
    { title: "Sunday Sanctuary Swell", style: "sanctified_gospel", blend: "", meter: "6/8", bpm: 112, year: 1968, seed: 68112, desc: "6/8 Tonewheel Organ + Strings Pad \xB7 Standard Kit" },
    { title: "Hitsville Motor Groove", style: "motown_sound", blend: "p_funk", blendRole: "rhythm", meter: "4/4", bpm: 122, year: 1965, seed: 65122, desc: "Hybrid \xB7 Motown Horn & Rhodes + P-Funk Slap Bass" },
    { title: "Mothership Clavinet", style: "p_funk", blend: "", meter: "4/4", bpm: 108, year: 1974, seed: 74108, desc: "Clavinet Comp & Lead \xB7 Slap Bass \xB7 Funk Pocket" },
    { title: "Maple Leaf Parlor", style: "ragtime", blend: "", meter: "4/4", bpm: 108, year: 1912, seed: 19120, desc: "Solo Honky-Tonk Piano \xB7 Zero-Kit Solo \xB7 Parlor Horn DSP" },
    { title: "Blue Ridge Breakdown", style: "bluegrass", blend: "", meter: "4/4", bpm: 154, year: 1954, seed: 54154, desc: "GM Banjo Scruggs Roll + G4 Drone \xB7 Acoustic Bass" },
    { title: "Bakersfield Waltz", style: "honky_tonk", blend: "", meter: "3/4", bpm: 116, year: 1955, seed: 55116, desc: "3/4 Waltz \xB7 Pitch-Bend Pedal Steel Glide \xB7 Acoustic Bass" },
    { title: "Queensbridge SP-1200", style: "boom_bap", blend: "cool_jazz", blendRole: "harmony", meter: "4/4", bpm: 92, year: 1988, seed: 88092, desc: "Hybrid \xB7 808/909 Kit + 12-Bit Vinyl DSP + Cool Jazz Dorian" }
  ];
  function renderRecipes() {
    const sGrid = $2("starterRecipesGrid");
    if (sGrid) {
      sGrid.innerHTML = "";
      STARTER_RECIPES.forEach((r, idx) => {
        const st = getStyleById(r.style);
        const card = document.createElement("div");
        card.className = "p-3.5 rounded-xl bg-studio-alt border border-studio-borderHi flex flex-col justify-between gap-2.5";
        card.innerHTML = `
        <div>
          <div class="flex justify-between items-center mb-1">
            <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-800 text-sky-300">${r.year} \xB7 ${st.major} \xB7 ${r.meter}</span>
            <span class="font-mono text-[11px] text-slate-400">${r.bpm} BPM</span>
          </div>
          <h4 class="font-bold text-sm text-white"></h4>
          <p class="text-xs text-slate-400 mt-0.5">${r.desc}</p>
        </div>
        <button data-load-starter="${idx}" class="w-full py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition">\u25B6 Load &amp; Play</button>
      `;
        card.querySelector("h4").textContent = r.title;
        sGrid.appendChild(card);
      });
      sGrid.querySelectorAll("button[data-load-starter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          loadRecipe(STARTER_RECIPES[parseInt(btn.getAttribute("data-load-starter"), 10)], true);
        });
      });
    }
    const uGrid = $2("savedRecipesGrid");
    setText("savedCountBadge", `${state.savedRecipes.length} Saved`);
    if (uGrid) {
      if (!state.savedRecipes.length) {
        uGrid.innerHTML = `<div class="text-xs text-slate-500 col-span-full">No saved songs yet. Click "\u2B50 Bookmark Current Song" to save your current MusicSpec &amp; seed.</div>`;
        return;
      }
      uGrid.innerHTML = "";
      state.savedRecipes.forEach((r, idx) => {
        const card = document.createElement("div");
        card.className = "p-3.5 rounded-xl bg-studio-alt border border-studio-borderHi flex flex-col justify-between gap-2";
        card.innerHTML = `
        <div>
          <div class="font-mono text-[10px] text-purple-300">${r.year} \xB7 ${r.meter} \xB7 ${r.bpm} BPM \xB7 Seed #${r.seed}</div>
          <h4 class="font-bold text-sm text-white"></h4>
        </div>
        <button data-load-saved="${idx}" class="w-full py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold">\u25B6 Load &amp; Play</button>
      `;
        card.querySelector("h4").textContent = r.title;
        uGrid.appendChild(card);
      });
      uGrid.querySelectorAll("button[data-load-saved]").forEach((btn) => {
        btn.addEventListener("click", () => {
          loadRecipe(state.savedRecipes[parseInt(btn.getAttribute("data-load-saved"), 10)], true);
        });
      });
    }
  }
  async function loadRecipe(r, autoPlay) {
    $2("patch16").value = "";
    neuralRack.restore(r.neuralAmp);
    cabinetImportRevision++;
    cabinetImpulse = r.cabinetImpulse ?? null;
    $2("cabinetFile").value = "";
    setText("cabinetName", cabinetImpulse?.name ?? "Built-in cabinet");
    const target = r.genreId ?? (r.soundMode === "base" || r.session18 && !r.genreDNA ? null : mappedStyle(r.style));
    if (target && !r.genreId) {
      const defaults2 = createGenreSpec(target, { seed: r.seed });
      r = { ...defaults2, ...r, tempoFeel: r.tempoFeel, level17: "match" };
    }
    if (target) r = { ...r, genreDNA: true, genreId: resolveGenreId(target), style: createGenreSpec(target).primaryStyleId };
    genreMode = !!r.genreDNA;
    canonicalId = r.genreId ?? null;
    const st = getStyleById(r.style);
    state.genre = st.major;
    state.subgenre = st.id;
    state.blendSubgenre = r.blend || "";
    state.blendRole = r.blendRole || "rhythm";
    state.year = r.year;
    state.bpm = r.bpm;
    state.meter = r.meter || "4/4";
    state.seed = r.seed;
    loadBand(r);
    Object.assign(state, { structure: r.structure || "auto", mode: r.mode || "auto", key: r.key ?? "auto", energyCurve: r.energyCurve || "arc" });
    for (const k of ["melodyVariation", "harmonyVariation", "grooveVariation"]) state[k] = r[k] || 0;
    state.title = r.title ?? "";
    state.titleEdited = !!r.title;
    state.suggestedIn = null;
    syncControlsFromState();
    const studioTab = document.querySelector('.tab-btn[data-tab="tab-studio"]');
    if (studioTab) studioTab.click();
    await generateAndRender(autoPlay, r.sectionSeeds);
  }
  var gameStyles = new Map(GENRE_CATALOG.map((row) => [row.id, row]));
  function mappedStyle(id) {
    return id === "synthpop" ? "synthwave_retrowave_u_s_scene" : resolveGenreId(id);
  }
  function populateDropdowns() {
    const genres = new Set(GENRE_CATALOG.map((s) => s.group));
    $2("genreSelect").replaceChildren(new Option("All genres", ""), ...[...genres].sort().map((g) => new Option(g, g)));
    $2("canonicalGenre").replaceChildren(...GENRE_CATALOG.map((row) => new Option(pickerName(row), row.id)));
    for (const scale of new Set(GENRE_CATALOG.map((r) => r.profile.harmony.scale))) {
      if (!Array.from($2("modeSelect").options).some((o) => o.value === scale))
        $2("modeSelect").add(new Option(SCALES[scale]?.name || scale.replaceAll("_", " "), scale));
    }
    const bSel = $2("blendSubgenreSelect");
    if (bSel) {
      bSel.innerHTML = '<option value="">None (Pure Primary Style)</option>';
      STYLE_CATALOG.forEach((s) => {
        const o = document.createElement("option");
        o.value = s.id;
        o.textContent = `[${s.major}] ${s.name}`;
        bSel.appendChild(o);
      });
    }
  }
  function renderStyles() {
    const group = $2("genreSelect").value;
    const query = $2("findGenre").value.trim().toLowerCase();
    const sel = $2("subgenreSelect");
    const current = "game:" + (canonicalId || mappedStyle(state.subgenre));
    sel.replaceChildren();
    let count = 0;
    for (const row of GENRE_CATALOG) {
      if ($2("releaseTier").value === "launch" && row.releaseTier !== "launch") continue;
      if (group && row.group !== group) continue;
      const name = pickerName(row);
      if (!slug(name + " " + row.name + " " + row.id).includes(slug(query)) && aliasFor(query) !== row.id) continue;
      sel.append(new Option(name, "game:" + row.id));
      count++;
    }
    sel.value = current;
    if (sel.selectedIndex < 0) {
      const prompt = new Option(count ? "Choose a style\u2026" : "No matches", "");
      prompt.disabled = true;
      sel.prepend(prompt);
      sel.value = "";
    }
    sel.disabled = !count;
    setText("genreCount", count + " matches");
  }
  function syncControlsFromState() {
    $2("dooChoices").hidden = !(genreMode && canonicalId === "doo_wop" && !(state.blueprintVersion <= 25));
    $2("dooLead").value = state.topVoice ?? "auto";
    $2("dooBacking").checked = state.backingVoices !== false;
    $2("surfChoice").hidden = (canonicalId || state.subgenre) !== "surf_rock";
    syncSurfScale();
    syncSpring();
    $2("bandDynamics").hidden = !genreMode;
    syncTempo();
    for (const k of Object.keys(playerDefaults)) {
      const input = $2(k === "performanceSkill" ? "performance" : k);
      if (input) input.value = String(state[k]);
    }
    const active = gameStyles.get(canonicalId || mappedStyle(state.subgenre));
    $2("findGenre").value = "";
    if (active?.releaseTier !== "launch") $2("releaseTier").value = "all";
    $2("genreSelect").disabled = $2("releaseTier").value === "launch";
    $2("genreSelect").value = $2("genreSelect").disabled ? "" : active?.group || state.genre;
    $2("canonicalGenre").value = active?.id || "";
    renderStyles();
    for (const opt of $2("meterSelect").options) opt.hidden = !genreMode && !["4/4", "3/4", "6/8"].includes(opt.value);
    if ($2("blendSubgenreSelect")) $2("blendSubgenreSelect").value = state.blendSubgenre;
    if ($2("blendRoleSelect")) $2("blendRoleSelect").value = state.blendRole;
    if ($2("yearRange")) $2("yearRange").value = String(state.year);
    setText("yearVal", String(state.year));
    if ($2("tempoRange")) $2("tempoRange").value = String(state.bpm);
    setText("tempoVal", String(state.bpm));
    if ($2("keySelect")) $2("keySelect").value = state.key;
    if ($2("modeSelect")) $2("modeSelect").value = state.mode;
    if ($2("meterSelect")) $2("meterSelect").value = state.meter;
    if ($2("energyCurveSelect")) $2("energyCurveSelect").value = state.energyCurve;
    if ($2("structureSelect")) $2("structureSelect").value = state.structure;
    if ($2("seedInput")) $2("seedInput").value = String(state.seed);
    if ($2("songTitleInput")) $2("songTitleInput").value = state.title;
    syncSpring();
  }
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      const id = btn.dataset.tab;
      document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("active", p.id === id));
      window.scrollTo(0, 0);
      if (id === "tab-editor") refreshEditor();
      if (btn.getAttribute("data-tab") === "tab-studio") drawVisualizer(pausedAtSec / Math.max(1, totalDurSec));
    });
  });
  $2("retryEngineBtn")?.addEventListener("click", async () => {
    try {
      const seq = supersede();
      await engine.initBank({ forceReload: true });
      if (seq !== renderSeq || pendingSliderRender !== null) return;
      if (state.song && !await renderCurrentSongAudio()) return;
      showToast("SpessaSynth / GeneralUser GS reloaded successfully!", "success");
    } catch (err) {
      showToast(`Retry failed: ${err && err.message ? err.message : err}`, "error");
    }
  });
  $2("parsePromptBtn")?.addEventListener("click", () => {
    const txt = $2("promptInput").value.trim();
    if (!txt) {
      showToast("Enter a prompt first (or click one of the example chips).", "info");
      return;
    }
    if (genreMode) {
      state.recording = "auto";
      state.amp = "auto";
      state.session18 = "auto";
    }
    genreMode = false;
    canonicalId = null;
    resetVoices();
    const spec = parsePromptToMusicSpec(txt, state);
    state.fixedRecipe = null;
    state.tempoFeel = spec.tempoFeel ?? "auto";
    state.lockBpm = state.tempoFeel === "manual";
    state.blueprintVersion = void 0;
    state.manualMeter = false;
    state.presetFlavor = null;
    const exact = GENRE_CATALOG.find((row) => slug(row.name) === slug(txt) || slug(txt) === row.id);
    spec.genreId = exact?.id || spec.genreId || mappedStyle(spec.primaryStyleId);
    if (spec.genreId) {
      genreMode = true;
      canonicalId = resolveGenreId(spec.genreId);
      if (launchIds.includes(canonicalId) && exact) {
        const preset = createGenreSpec(canonicalId, { seed: state.seed });
        return loadRecipe({ ...preset, mode: "auto", seed: state.seed, tightness: state.tightness }, false);
      }
      const limits = genreTempo(canonicalId, spec);
      spec.bpm = clamp(spec.bpm, limits.min, limits.max);
      spec.primaryStyleId = createGenreSpec(canonicalId).primaryStyleId;
      state.recording = createGenreSpec(canonicalId).recording;
      state.amp = createGenreSpec(canonicalId).amp;
    }
    const st = getStyleById(spec.primaryStyleId);
    state.genre = st.major;
    state.subgenre = st.id;
    state.blendSubgenre = spec.blendStyleId;
    state.blendRole = spec.blendRole;
    state.year = spec.year;
    state.bpm = spec.bpm;
    state.key = spec.key;
    state.mode = spec.mode;
    state.meter = spec.meter;
    state.energyCurve = spec.energyCurve;
    state.titleEdited = false;
    syncControlsFromState();
    generateAndRender(false);
    showToast(`Applied ${genreMode ? pickerName(gameStyles.get(canonicalId)) : st.name}${spec.blendStyleId ? " + " + getStyleById(spec.blendStyleId).name : ""} \xB7 ${spec.meter} at ${state.bpm} BPM`, "success");
  });
  document.querySelectorAll(".prompt-chip").forEach((ch) => {
    ch.addEventListener("click", () => {
      $2("promptInput").value = ch.getAttribute("data-prompt");
      $2("parsePromptBtn").click();
    });
  });
  $2("dooLead").onchange = () => {
    state.topVoice = $2("dooLead").value;
    state.leadGear = $2("leadGear").value = "";
    state.library17 = $2("library17").value = "auto";
    $2("patch16").value = "";
    changeTake();
  };
  $2("dooBacking").onchange = () => {
    state.backingVoices = $2("dooBacking").checked;
    changeTake();
  };
  $2("releaseTier").onchange = () => {
    $2("genreSelect").disabled = $2("releaseTier").value === "launch";
    $2("genreSelect").value = "";
    $2("findGenre").value = "";
    renderStyles();
  };
  $2("genreSelect").onchange = () => {
    $2("findGenre").value = "";
    renderStyles();
  };
  $2("findGenre").oninput = () => {
    if ($2("findGenre").value) $2("genreSelect").value = "";
    renderStyles();
  };
  $2("promptInput").onkeydown = (e) => {
    if (e.key === "Enter") $2("parsePromptBtn").click();
  };
  $2("subgenreSelect")?.addEventListener("change", (e) => {
    if (e.target.value.startsWith("game:")) {
      $2("canonicalGenre").value = e.target.value.slice(5);
      return $2("genreProfileBtn").click();
    }
  });
  $2("blendSubgenreSelect")?.addEventListener("change", (e) => {
    state.blendSubgenre = e.target.value;
    syncSurfScale();
    generateAndRender(false);
  });
  $2("blendRoleSelect")?.addEventListener("change", (e) => {
    state.blendRole = e.target.value;
    syncSurfScale();
    generateAndRender(false);
  });
  bindScoreSlider("yearRange", "year", "yearVal");
  bindScoreSlider("tempoRange", "bpm", "tempoVal");
  $2("keySelect")?.addEventListener("change", (e) => {
    state.key = e.target.value;
    generateAndRender(false);
  });
  function syncSurfScale() {
    $2("surfHarmony").hidden = $2("surfChoice").hidden || state.soundMode !== "auto";
    const profile = surfSettings({
      ...state,
      blueprintVersion: state.blueprintVersion ?? 25,
      tempoBand: tempoChoice("surf_rock", genreTempo("surf_rock", state), state.seed, fixedTempo() ? "manual" : state.tempoFeel, state.bpm).tempoBand,
      blendStyleId: state.blendSubgenre,
      genreId: canonicalId,
      primaryStyleId: state.subgenre
    });
    const chart = profile?.surfChart;
    const chartName = { melodic: "Melodic", noir: "Noir", stomp: "Stomp", drive: "Driving 12-bar", interchange: "Major pedal", plagal: "Mixolydian return" };
    $2("surfScale").options[0].text = state.mode === "auto" && state.surfChart === "auto" ? "Auto \xB7 " + (chartName[chart] || "Follow blend") : "Auto \xB7 follow tempo";
    $2("surfScale").value = state.mode === "auto" ? state.surfChart : state.mode;
    $2("surfDetail").hidden = $2("surfHarmony").hidden;
    $2("surfDetail").textContent = chart === "interchange" ? ["showcase", "verse-chorus", "simple"].includes(state.structure) ? "I pedal \xB7 this form omits the bridge" : "I pedal in the verse \xB7 \u266DIII \u2013 \u266DVII \u2013 \u266DVI in the bridge" : chart === "plagal" ? "I \u2013 \u266DVII \u2013 IV \u2013 I \xB7 gentle return" : chartName[chart] ? chartName[chart] + " \xB7 " + SCALES[profile.scaleId].name : SCALES[state.mode]?.name || "Follow blend";
  }
  for (const option of $2("modeSelect").options) {
    if (!Array.from($2("surfScale").options).some((o) => o.value === option.value)) $2("surfScale").add(new Option(option.text, option.value));
  }
  for (const id of ["modeSelect", "surfScale"]) $2(id).addEventListener("change", (e) => {
    const fromSurf = id === "surfScale" && ["interchange", "plagal", "melodic", "noir", "stomp", "drive", "auto"].includes(e.target.value);
    state.surfChart = fromSurf ? e.target.value : "auto";
    state.mode = fromSurf ? "auto" : e.target.value;
    syncControlsFromState();
    generateAndRender(false);
  });
  $2("meterSelect")?.addEventListener("change", (e) => {
    state.manualMeter = true;
    state.meter = e.target.value;
    generateAndRender(false);
  });
  $2("energyCurveSelect")?.addEventListener("change", (e) => {
    state.energyCurve = e.target.value;
    generateAndRender(false);
  });
  function catalogKey(song) {
    return "rnr16/catalog/" + (song.spec.bandId || "House band").trim().toLowerCase();
  }
  var fallback = /* @__PURE__ */ new Map();
  function readCatalog(song) {
    const key = catalogKey(song);
    if (fallback.has(key)) return fallback.get(key);
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(data) ? data.filter((x) => x?.fp && ["melody", "rhythm", "harmony", "form"].every((k) => Array.isArray(x.fp[k]))) : [];
    } catch {
      return [];
    }
  }
  function displayCatalog(song) {
    const studyName = { brisk: "Bright cakewalk", concert: "Concert rag", wistful: "Minor-key rag", harp: "Echoed harmonica", sax: "Rough tenor", organ: "Combo organ", fuzz: "Fuzz lead" };
    const focus = ["ragtime", "garage_punk_60s"].includes(song.spec.primaryStyleId);
    $2("variant18").hidden = !focus;
    $2("pedal181").hidden = song.spec.primaryStyleId !== "garage_punk_60s";
    for (const opt of Array.from($2("session18").options || [])) opt.hidden = !!opt.dataset.style && opt.dataset.style !== song.spec.primaryStyleId;
    setText("now18", song.study && /^cuts[0-9]$/.test(song.spec.session18) ? sides19[+song.spec.session18.slice(-1)][4] + " \xB7 " + song.totalBars + " bars \xB7 " + song.sections.map((s) => s.tempo19).join(" \u2192 ") + " BPM" : song.study ? ({ trash: "Three-chord sneer", bounce: "Three-chord bounce", minorDrop: "Minor descent", twoChord: "Two-chord vamp", stomp: "Stop-time stomp", sneer: "Organ shout", haze: "Feedback break", keysFirst: "Organ hook + fuzz", trade: "Trading bars", axeFirst: "Fuzz riff + organ" }[song.spec.session18] || studyName[song.study]) + " \xB7 " + song.totalBars + " bars" : focus ? "General arrangement. Choose Auto form, 4/4, Auto mode and no blend for the dedicated arrangements." : song.lockedPocket ? "Shared rhythm pattern \xB7 " + song.sections[0].figure : "");
    const entries = readCatalog(song), m = nearest2(song, entries), p = state.performance;
    const rec = song.spec.recording === "auto" ? medium(song.spec.year, !!song.spec.eraMode) : song.spec.recording || "digital";
    studioDisplay(song, rec);
    const patches = state.stemBundle?.actualPresets;
    const rig = p?.studio, lanes2 = state.stemBundle?.laneInserts;
    const signal = ["lead", "chords", "bass", "drums"].map((role) => {
      const names3 = [patches?.[role], ...(p?.tracks[role].voices ?? []).map((v) => patches?.[v.id])].filter(Boolean);
      return role + " \xB7 " + (p?.tracks[role].silent ? "silent" : names3.join(" + ") || "rest");
    });
    setText("signal16", patches && p ? signal.join("   /   ") : "Preparing instrument routing\u2026");
    const inserts = [];
    if (state.stemBundle?.ampNotice) inserts.push(state.stemBundle.ampNotice);
    else if (neuralRack.bypassed) inserts.push("SIMD unavailable \xB7 Deluxe bypassed");
    if (lanes2?.lead?.includes("harp_tweed")) inserts.push("Harp \xB7 bullet mic, tweed and slapback");
    if (lanes2?.lead?.includes("deluxe.nam")) inserts.push("Guitar \xB7 Deluxe Reverb " + (rig?.genreId === "chicago_blues" && rig.flavor !== "west_side" ? "+5.5 dB" : "+8 dB"));
    if (lanes2?.direct?.includes("deluxe.nam")) inserts.push("Guitar reply \xB7 Deluxe Reverb +5.5 dB");
    if (lanes2?.harp?.includes("harp_tweed")) inserts.push("Harp reply \xB7 bullet mic, tweed and slapback");
    if (lanes2?.oohsPad) inserts.push("Backing oohs \xB7 ribbon and hall");
    setText("captureStatus", rig ? [
      ...inserts,
      rig.spring ? "AKG spring \xB7 " + Math.round(rig.spring * 100) + "%" : "Spring off",
      cabinetImpulse ? cabinetImpulse.name : rig.capture && rig.capture !== "off" ? "Vintage " + rig.capture.toUpperCase() : "Amp cabinet"
    ].join("  /  ") : "");
    setText("titles16", entries.map((e) => e.title + " (#" + e.seed + ")").join(" \xB7 ") || "No saved songs yet.");
    setText("memory16", (song.spec.bandId || "House band") + " \xB7 " + entries.length + " saved" + (fallback.has(catalogKey(song)) ? " (session only \u2014 storage unavailable)" : "") + (m ? " \xB7 Closest to \u201C" + m.title + "\u201D at " + m.score + "%" + (m.score >= 88 ? " \xB7 Strong resemblance" : "") + " \u2014 " + Object.entries(m.breakdown).map(([k, v]) => k + " " + v + "%").join(", ") : ""));
  }
  $2("save16").onclick = () => {
    const s = state.song;
    if (!s) return;
    const key = catalogKey(s), entries = readCatalog(s), fp = fingerprint(s);
    if (entries.some((e) => JSON.stringify(e.fp) === JSON.stringify(fp))) return showToast("Already in this band\u2019s catalog.", "info");
    entries.push({ title: state.title, seed: s.seed, fp });
    try {
      localStorage.setItem(key, JSON.stringify(entries));
      fallback.delete(key);
    } catch {
      fallback.set(key, entries);
    }
    state.candidates = [];
    $2("candidateDrawer").classList.add("hidden");
    displayCatalog(s);
  };
  $2("find16").onclick = () => {
    releasePreset();
    const spec = buildCurrentSpec(), list = readCatalog(state.song).concat({ fp: fingerprint(state.song), title: state.title });
    let best = 101, seed = state.seed;
    for (let i = 1; i <= 24; i++) {
      const n = state.seed + 7919 * i >>> 0, dist = nearest2(composeScore(spec, n), list).score;
      if (dist < best) {
        best = dist;
        seed = n;
      }
    }
    state.titleEdited = false;
    state.seed = seed;
    $2("seedInput").value = seed;
    state.candidates = [];
    $2("candidateDrawer").classList.add("hidden");
    generateAndRender(false);
  };
  var special2 = null;
  var specialUrl = null;
  var presets16 = [];
  var bankEpoch = 0;
  function selected16() {
    return $2("patch16").value ? presets16[Number($2("patch16").value)] : null;
  }
  var selectors = { lead: "library17", chords: "routeChords", bass: "routeBass", drums: "routeDrums" };
  for (const [role, control] of Object.entries(selectors)) {
    const select = $2(control);
    select.add(new Option("Follow palette", "auto"));
    select.add(new Option("GeneralUser GS", "base"));
    const groups3 = /* @__PURE__ */ new Map();
    for (const [id, row] of Object.entries(specialistBanks)) {
      if (!compatibleVoice(id, role)) continue;
      const label = row[7] === 65 || row[7] === 66 || id === "brushKit" || id === "acousticKit" || !row[6] && row[0] !== "Workshop" ? "Recorded" : "Modeled";
      if (!groups3.has(label)) {
        const group = document.createElement("optgroup");
        group.label = label;
        groups3.set(label, group);
        select.append(group);
      }
      groups3.get(label).append(new Option(id === "b3" ? "B3 Drawbar \xB7 rotary" : id === "harp" ? "Hohner Special 20 \xB7 harmonica" : row[3], id));
    }
  }
  function resetVoices() {
    Object.assign(state, soundDefaults, { leadGear: "", rhythmGear: "", technique: "auto", amp: "auto" });
    $2("patch16").value = "";
  }
  function syncSpring(rig) {
    const surf = (canonicalId || state.subgenre) === "surf_rock";
    const automatic = rig ? Math.round((rig.spring || 0) * 100) : !surf || state.surfVoice === "keys" ? 0 : state.surfVoice === "acoustic" ? 7 : 36;
    const amount = state.springSend === "manual" ? state.springMix : state.springSend === "off" ? 0 : automatic;
    for (const k of ["dwell", "tankTone", "springMix"]) {
      const value = k === "springMix" ? amount : state[k];
      $2(k + "Value").textContent = value + "%";
      $2(k).value = value;
    }
  }
  function specialName() {
    return selected16()?.name || state.stemBundle?.actualPresets?.lead;
  }
  async function updateSound() {
    if (!state.song) return;
    clearPendingSlider();
    commitSound(soundSpec());
    syncSpring();
    await renderCurrentSongAudio();
  }
  for (const k of ["dwell", "tankTone", "springMix"]) {
    $2(k).oninput = () => {
      $2(k + "Value").textContent = $2(k).value + "%";
    };
  }
  $2("deepDrip").onclick = () => {
    Object.assign(state, { springSend: "manual", dwell: 82, tankTone: 80, springMix: 48 });
    $2("springSend").value = "manual";
    syncSpring();
    updateSound();
  };
  $2("sf16").onchange = async () => {
    const file = $2("sf16").files[0];
    if (!file) return;
    const epoch = ++bankEpoch, url = URL.createObjectURL(file);
    const next = createSpessaAudioEngine({ bankUrl: url });
    setText("sfStatus", "Reading SoundFont\u2026");
    try {
      const { presets } = await next.initBank();
      if (epoch !== bankEpoch) {
        next.dispose();
        return;
      }
      const choices = presets.filter((p) => !p.isGMGSDrum);
      if (!choices.length) throw Error("No melodic presets.");
      special2?.cancelActiveRender();
      special2?.dispose();
      special2 = next;
      if (specialUrl) URL.revokeObjectURL(specialUrl);
      specialUrl = url;
      state.library17 = $2("library17").value = "base";
      presets16 = choices;
      $2("patch16").replaceChildren(new Option("Bundled sounds", ""));
      choices.forEach((p, i) => $2("patch16").add(new Option(p.name + " \xB7 " + p.bankMSB + "/" + p.bankLSB + "/" + p.program, String(i))));
      setText("sfStatus", file.name + " \xB7 " + choices.length + " presets");
      changeTake();
    } catch (e) {
      next.dispose();
      if (epoch === bankEpoch) setText("sfStatus", "Could not load bank. " + e.message);
    } finally {
      if (url !== specialUrl) URL.revokeObjectURL(url);
    }
  };
  $2("patch16").onchange = () => {
    state.library17 = $2("library17").value = "base";
    changeTake();
  };
  var roomNotes = {
    ...rootsRooms,
    basement: "Basement tape \u2022 mono, short room spill and overloaded tape.",
    horn: "Acoustic horn \u2022 narrow mono, a resonant midrange and a short, boxy room.",
    disc: "Early tube \u2022 warm mono, low-mid bloom and a gentle compression knee.",
    mono: "Tube hi-fi \u2022 rounded bass, tape saturation and a dark chamber.",
    early: "Early stereo \u2022 instruments split left and right with opposite room returns.",
    tape: "Classic analog \u2022 centered rhythm, tape drive and a close drum room.",
    glass: "Glassy stereo \u2022 bright chorus, a long hall and gated drums.",
    war: "Loudness war \u2022 scooped mids, bus pumping and a target of \u22128.2 LUFS.",
    modern: "Hyper-compressed \u2022 mono sub, multiband compression, ducked space and a target of \u22126.55 LUFS.",
    digital: "Digital reference \u2022 original stem balance without an era chain."
  };
  var previousRoom = "auto";
  function studioDisplay(song, rec) {
    const mono = song.spec.eraMode && (["basement", "horn", "disc", "mono"].includes(rec) || Object.hasOwn(rootsRooms, rec));
    const width = $2("stereoWidthRange");
    width.disabled = mono;
    width.title = mono ? "This recording chain sums both channels to mono." : "";
    setText("stereoWidthVal", mono ? "Mono recording" : Math.round(state.stereoWidth * 100) + "%");
    const idx = song.sections.findIndex((s) => s.spotlight);
    const info = song.sections[idx]?.spotlight;
    const when = info ? (song.sections.slice(0, idx).reduce((n, s) => n + s.gridEighths, 0) + info.start8) * 30 / (state.performance?.tempo || song.bpm) : 0;
    const figure = song.sections.find((s) => s.figure)?.figure;
    $2("jump17").hidden = !info;
    $2("jump17").disabled = !state.stemBundle;
    $2("jump17").onclick = () => {
      if (state.stemBundle) {
        startPlay(Math.max(0, when - 1.5));
      }
    };
    setText("player17", [figure, info ? info.role + " break at " + fmtTime(when) : "", state.performance?.guitar?.technique].filter(Boolean).join(" \xB7 "));
    setText("room17", (song.spec.eraMode ? roomNotes[rec] : "Original recording effects") + (state.mixedMaster ? "  \u2022  " + state.mixedMaster.metrics.lufs + " LUFS" : ""));
    setText("swap17", rec === "digital" ? "Return to " + (previousRoom === "auto" ? "year" : media[previousRoom]?.[0]) : "Compare with digital");
  }
  function setRoom() {
    if (!state.song) return;
    const s = { ...state.song.spec };
    for (const key of ["wear17", "level17", "recording", "mode17"]) s[key] = state[key];
    const recording = s.recording === "auto" ? medium(s.year, s.mode17 !== "legacy") : s.recording;
    const settings = { surface: s.wear17 === "on", matchLevel: s.level17 === "match", eraMode: s.mode17 !== "legacy" };
    commitSound({ ...s, ...settings, targetLufs: settings.eraMode ? eraTarget(recording) : -14 });
    if (!state.stemBundle || state.engineStatus !== "ready") return renderCurrentSongAudio();
    Object.assign(state.stemBundle, settings, { recording });
    Object.assign(state.performance.studio, settings, { recording });
    state.candidates = [];
    $2("candidateDrawer").classList.add("hidden");
    applyCommittedMixChange();
    state.critics = evaluateCandidateCritics(state.song, state.mixedMaster, state.title);
    refreshAllViews();
  }
  $2("swap17").onclick = () => {
    if (state.recording === "digital") state.recording = previousRoom;
    else {
      previousRoom = state.recording;
      state.recording = "digital";
    }
    $2("recording").value = state.recording;
    setRoom();
  };
  $2("surf17").onclick = () => {
    $2("patch16").value = "";
    state.candidates = [];
    $2("candidateDrawer").classList.add("hidden");
    loadRecipe({ ...starter17(), arrangementFlavor: "break", technique: "surf", rhythmGear: "clean_twang_guitar", level17: state.level17, rate17: state.rate17, bandId: state.bandId }, false);
  };
  function starter17() {
    return { style: "surf_rock", seed: 12345, year: 1963, bpm: 152, title: "Neon Summer \u2022 Drum break", meter: "4/4" };
  }
  async function renderWithLead(perf, opts, seq, scoring = false) {
    const ir = cabinetImpulse, signal = insertJob.signal;
    if (scoring && perf.studio.autoDeluxe) perf = { ...perf, studio: { ...perf.studio, autoDeluxe: false, capture: "off" } };
    if (neuralRack.bypassed) {
      const old = perf.studio;
      perf = { ...perf, studio: {
        ...old,
        bypassLeadAmp: false,
        capture: ir || state.cabCapture === "off" ? "off" : old.capture === "uk" ? "uk" : "us",
        spring: state.springSend === "off" ? 0 : state.springSend === "manual" ? old.spring : old.spring || 0.22
      } };
    }
    opts = { ...opts, skipResponseAmp: scoring };
    if (ir || neuralRack.rig && !neuralRack.bypassed) opts.leadInsert = async (bundle2) => {
      const cabinet = perf.studio.capture;
      const external = cabinet && cabinet !== "off";
      if (scoring && neuralRack.rig && !neuralRack.bypassed) return;
      if (neuralRack.rig && !neuralRack.bypassed && seq === renderSeq) {
        bundle2.stems.lead = await neuralRack.render(bundle2.stems.lead, bundle2.sampleRate, !!ir || external);
        if (!ir && external && seq === renderSeq)
          bundle2.stems.lead = await capturedStem(bundle2.stems.lead, bundle2.sampleRate, "vintage-" + cabinet + ".wav", perf.studio, void 0, signal);
      }
      if (ir && seq === renderSeq) bundle2.stems.lead = await applyCabinet(bundle2.stems.lead, bundle2.sampleRate, ir, signal);
    };
    const local = selected16();
    let bundle;
    if (local && special2 && !perf.tracks.lead.silent) {
      const routes = { ...perf.routes };
      delete routes.lead;
      const backing2 = { ...perf, tracks: { ...perf.tracks, lead: { ...perf.tracks.lead, silent: true } } };
      const [base, extra] = await Promise.all([
        engine.renderPerformance(backing2, { ...opts, leadInsert: void 0, routes }),
        special2.renderPerformance(specialistPerformance(perf, local), { ...opts, routes: {} })
      ]);
      if (extra.actualPresets.lead !== local.name || !extra.stems.lead.peak) throw Error("Local lead preset unavailable.");
      base.stems.lead = extra.stems.lead;
      base.actualPresets.lead = extra.actualPresets.lead;
      bundle = base;
    } else bundle = await engine.renderPerformance(perf, opts);
    return bundle;
  }
  for (const [id, row] of sides19.entries()) {
    $2("song18").add(new Option(id + 20 + " \xB7 " + row[0], String(id + 19)));
    const choice = new Option(row[4], "cuts" + id);
    choice.dataset.style = "garage_punk_60s";
    $2("session18").add(choice);
  }
  for (const session of STUDIO_SESSIONS) $2("song18").add(new Option(session.number + " \xB7 " + session.title, String(session.number - 1)));
  $2("wrong183").onclick = () => {
    $2("patch16").value = "";
    state.candidates = [];
    $2("candidateDrawer").classList.add("hidden");
    loadRecipe({ ...sessionRecipe(4, getStyleById("garage_punk_60s")), title: "Wrong Number", bpm: 139, seed: 669835, session18: "keysFirst", garageCircuit: "starve", garageDepth: 100, garagePart: "low", rate17: state.rate17 }, true);
  };
  $2("kick182").onclick = () => {
    const r = sessionRecipe(6, getStyleById("garage_punk_60s"));
    $2("patch16").value = "";
    state.candidates = [];
    $2("candidateDrawer").classList.add("hidden");
    loadRecipe({ ...r, title: "Kick the Door", bpm: 162, seed: 671940, garageDepth: 84, garageCircuit: "reverse", garagePart: "low", rate17: state.rate17 }, true);
  };
  $2("cue18").onclick = () => {
    const i = Number($2("song18").value) || 0;
    const r = i >= 29 ? studioSessionSpec(i + 1) : i >= 19 ? sideRecipe(i - 19) : i >= 15 ? rawRecipe(i - 15) : i >= 12 ? singleRecipe(i - 12) : sessionRecipe(i, getStyleById(set18[i][1]));
    $2("patch16").value = "";
    state.candidates = [];
    $2("candidateDrawer").classList.add("hidden");
    loadRecipe({ ...r, tempoFeel: void 0, lockBpm: false, soundMode: i < 29 ? "base" : "auto", rate17: state.rate17 }, true);
  };
  function changeTake() {
    state.candidates = [];
    $2("candidateDrawer").classList.add("hidden");
    generateAndRender(false, state.song?.spec.sectionSeeds);
  }
  for (const k of Object.keys(playerDefaults)) {
    const input = $2(k === "performanceSkill" ? "performance" : k);
    if (k === "takeSeed" || !input) continue;
    input.addEventListener("change", () => {
      if (k === "routeDrums") {
        try {
          checkKit(input.value, state.performance?.tracks.drums);
        } catch (error) {
          input.value = state[k];
          showToast(error.message, "info");
          return;
        }
      }
      state[k] = typeof playerDefaults[k] === "number" ? Number(input.value) : input.value.trim();
      if (k === "tightness") {
        state.performanceSkill = performanceLevel[state.tightness];
        $2("performance").value = String(state.performanceSkill);
      }
      if (input.type === "number") {
        state[k] = Math.round(clamp(state[k], 0, 100));
        input.value = state[k];
      }
      if (k === "performanceSkill") $2("tightness").value = state.tightness = tightnessFor(state.performanceSkill);
      if (k === "surfVoice") {
        state.mode = "auto";
        state.surfChart = "auto";
        state.leadGear = "";
        state.rhythmGear = "";
        state.amp = "auto";
        state.technique = "auto";
        state.library17 = "auto";
        state.routeChords = "auto";
        state.soundMode = "auto";
        state.springSend = "auto";
        state.cabCapture = "auto";
        $2("patch16").value = "";
        syncControlsFromState();
        return changeTake();
      }
      if (Object.hasOwn(soundDefaults, k)) {
        if (k === "library17") $2("patch16").value = "";
        if (["dwell", "tankTone", "springMix"].includes(k)) {
          Object.assign(state, manualSpring(state, k, input.value));
          $2("springSend").value = state.springSend;
        }
        if (k === "springSend" && state.springSend === "manual" && !state.springMix) state.springMix = 36;
        if (k === "soundMode") {
          if (genreMode) state.bpm = Math.max(state.bpm, genreTempo(canonicalId, state).min);
          syncControlsFromState();
          return changeTake();
        }
        return updateSound();
      }
      if (["wear17", "recording", "level17", "mode17"].includes(k)) return setRoom();
      if (k === "session18" && state.session18 !== "classic") {
        if (["trash", "bounce", "minorDrop", "twoChord", "stomp", "sneer", "haze", "keysFirst", "trade", "axeFirst"].includes(state.session18)) Object.assign(state, { garageCircuit: "starve", garageDepth: 100, garagePart: "low" });
        state.library17 = "base";
        state.leadGear = "";
        state.rhythmGear = "";
        state.amp = "auto";
        state.blendSubgenre = "";
        state.mode = "auto";
        state.structure = "auto";
        state.meter = "4/4";
        $2("patch16").value = "";
        if (["trash", "bounce", "minorDrop", "twoChord"].includes(state.session18)) state.recording = "basement";
        const tempo = { trash: 158, bounce: 148, minorDrop: 131, twoChord: 171, stomp: 164, sneer: 141, haze: 126, keysFirst: 139, trade: 124, axeFirst: 157, concert: 106, brisk: 137, wistful: 89, harp: 142, organ: 132, sax: 158, fuzz: 147 };
        if (/^cuts[0-9]$/.test(state.session18)) {
          const { bpm, amp, garageCircuit, garagePart, garageDepth, recording, cab } = sideRecipe(+state.session18.slice(-1));
          Object.assign(state, { bpm, amp, garageCircuit, garagePart, garageDepth, recording, cab });
        }
        if (tempo[state.session18]) state.bpm = tempo[state.session18];
        state.tempoFeel = "manual";
        state.fixedRecipe = null;
        state.lockBpm = false;
        syncControlsFromState();
        return generateAndRender(false);
      }
      if (k === "technique" && state.technique === "travis") {
        const g = state.rhythmGear || state.song?.effDNA.comp || "";
        if (!/banjo|guitar|jaguar|acoustic_plucked|muted|nylon|steel|slide|metal/.test(g)) state.rhythmGear = $2("rhythmGear").value = "acoustic_plucked_string";
      }
      if (k === "leadGear") {
        state.library17 = $2("library17").value = "auto";
        $2("patch16").value = "";
      }
      if (k === "rhythmGear") state.routeChords = $2("routeChords").value = "auto";
      changeTake();
    });
  }
  $2("retake").addEventListener("click", () => {
    state.takeSeed++;
    changeTake();
  });
  document.querySelectorAll("[data-vary]").forEach((button) => button.onclick = () => {
    const k = button.dataset.vary;
    state[k] = (state[k] || 0) + 1;
    state.candidates = [];
    $2("candidateDrawer").classList.add("hidden");
    generateAndRender(false, state.song?.spec.sectionSeeds);
  });
  $2("structureSelect")?.addEventListener("change", (e) => {
    state.structure = e.target.value;
    syncSurfScale();
    generateAndRender(false);
  });
  $2("seedInput")?.addEventListener("input", (e) => {
    state.seed = +e.target.value || 1;
    state.titleEdited = false;
    releasePreset();
    generateAndRender(false);
  });
  $2("nextSeedBtn")?.addEventListener("click", () => {
    state.seed = Math.floor(Math.random() * 899999 + 1e5);
    state.titleEdited = false;
    $2("seedInput").value = String(state.seed);
    releasePreset();
    generateAndRender(false);
  });
  $2("songTitleInput")?.addEventListener("input", (e) => {
    state.title = e.target.value || "Untitled";
    state.titleEdited = true;
    state.suggestedIn = null;
  });
  $2("rollTitleBtn")?.addEventListener("click", () => {
    nameCurrentTake({ genreId: canonicalId, primaryStyleId: state.subgenre, year: state.year });
    updateTransportUI(transportState === "playing" ? player.position() : pausedAtSec);
  });
  $2("genBtn")?.addEventListener("click", () => {
    state.seed = (state.seed + 1013904223) % 999999;
    state.titleEdited = false;
    $2("seedInput").value = String(state.seed);
    releasePreset();
    generateAndRender(false);
  });
  $2("rerankBtn")?.addEventListener("click", () => {
    runFourCandidateRerank();
  });
  $2("closeCandidateDrawerBtn")?.addEventListener("click", () => $2("candidateDrawer").classList.add("hidden"));
  var togglePlay = (event) => {
    if (transportState === "playing") pausePlay();
    else startPlay(pausedAtSec, Infinity, event?.currentTarget?.id === "mixerPlayBtn");
  };
  $2("playBtn")?.addEventListener("click", togglePlay);
  $2("mixerPlayBtn")?.addEventListener("click", togglePlay);
  $2("stopBtn")?.addEventListener("click", stopPlay);
  $2("scrubberTrack")?.addEventListener("click", (e) => {
    if (!state.stemBundle) return;
    const r = $2("scrubberTrack").getBoundingClientRect();
    const t = clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1) * totalDurSec;
    pausedAtSec = t;
    if (transportState === "playing") {
      startPlay(t);
    } else {
      transportState = "paused";
      updateTransportUI(t);
      drawVisualizer(t / Math.max(1, totalDurSec));
    }
  });
  function displayMode() {
    if (lightDisplay.matches && vizMode === "both") vizMode = "roll";
    const label = { roll: "Roll", scope: "Scope", both: "Roll + scope" }[vizMode];
    setText("vizModeBtn", label);
    $2("vizModeBtn").setAttribute("aria-label", "Player display, " + label + ". Change display");
  }
  displayMode();
  lightDisplay.addEventListener?.("change", displayMode);
  $2("vizModeBtn").addEventListener("click", () => {
    vizMode = vizMode === "both" ? "roll" : vizMode === "roll" ? "scope" : "both";
    displayMode();
    drawVisualizer(pausedAtSec / Math.max(1, totalDurSec));
  });
  var genrePicker = $2("canonicalGenre");
  $2("genreProfileBtn").onclick = () => {
    const id = genrePicker.value;
    const range = genreTempo(id);
    const lock = state.lockBpm && state.bpm >= range.min && state.bpm <= range.max;
    const spec = createGenreSpec(id, { seed: state.seed, tightness: state.tightness, performance: state.performanceSkill, ...lock ? { bpm: state.bpm, tempoFeel: "manual" } : {} });
    return loadRecipe({
      ...spec,
      ...roots[id] ? { mode: "auto" } : {},
      ...id === "doo_wop" ? { topVoice: "auto" } : {},
      genreDNA: true,
      style: spec.primaryStyleId,
      seed: state.seed,
      rate17: state.rate17,
      level17: "match",
      mode17: "era",
      wear17: spec.surface ? "on" : "off"
    }, false);
  };
  var refreshEditor = bindScoreEditor({
    degrees: (key) => (SCALES[sectionMode(state.song.effDNA, key)] || SCALES.mixolydian).degrees,
    ready: () => !!state.mixedMaster,
    timeline: () => state.performance?.sectionTimeline,
    cue: (index) => {
      if (transportState === "playing") return stopPlay();
      const range = state.performance?.sectionTimeline[index];
      if (range && state.mixedMaster) {
        startPlay(range.startSec, range.endSec);
      }
    },
    getSong: () => state.song,
    getTitle: () => state.title,
    compose: composeScore,
    genres: STYLE_CATALOG.map((style) => style.id),
    preflight: (song) => {
      const spec = normalizeRecording(song.spec);
      if (spec.cabinetImpulse) validateImpulse(spec.cabinetImpulse);
      if (spec.neuralAmp) validateAmp(spec.neuralAmp);
      return preflightSong(song).song;
    },
    notify: (message) => showToast(message, "error"),
    save: (project) => {
      if (selected16()) throw Error("Select a bundled SoundFont before saving a portable project.");
      downloadBytes(JSON.stringify(project), "application/json", safeSlug(state.title) + ".rnrproj");
    },
    restore: async (song, title) => {
      clearPendingSlider();
      if (title !== void 0) {
        const spec = song.spec;
        if (spec.rate17 != null && !["22050", "44100", "48000"].includes(String(spec.rate17))) throw Error("Unsupported project sample rate.");
        normalizeRecording(spec);
        if (spec.cabinetImpulse) validateImpulse(spec.cabinetImpulse);
        neuralRack.restore(spec.neuralAmp);
        cabinetImportRevision++;
        cabinetImpulse = spec.cabinetImpulse ?? null;
        setText("cabinetName", cabinetImpulse?.name ?? "Built-in cabinet");
        loadBand(spec);
        genreMode = !!spec.genreDNA;
        canonicalId = spec.genreId ?? null;
        Object.assign(state, {
          subgenre: spec.primaryStyleId,
          genre: getStyleById(spec.primaryStyleId).major,
          seed: song.seed,
          title,
          titleEdited: true,
          suggestedIn: null,
          bpm: song.bpm,
          year: spec.year ?? getStyleById(spec.primaryStyleId).year,
          meter: song.meter,
          key: spec.key ?? "auto",
          mode: spec.mode ?? "auto",
          structure: spec.structure,
          energyCurve: spec.energyCurve ?? "arc",
          blendSubgenre: spec.blendStyleId ?? "",
          blendRole: spec.blendRole ?? "rhythm"
        });
        for (const k of ["melodyVariation", "grooveVariation", "harmonyVariation"]) state[k] = spec[k] ?? 0;
        $2("promptInput").value = spec.prompt ?? "";
        $2("patch16").value = "";
        state.candidates = [];
        renderCandidateDrawer();
        syncControlsFromState();
      }
      state.song = song;
      state.performance = buildCurrentPerformance();
      refreshAllViews();
      await renderCurrentSongAudio();
    }
  });
  $2("exportWavBtn")?.addEventListener("click", () => {
    if (!state.stemBundle) return;
    if (mixerDebounceTimer !== null) applyCommittedMixChange();
    const mixed = state.mixedMaster;
    const wav = encodeStereoWAV(mixed.left, mixed.right, mixed.sampleRate);
    downloadBytes(wav, "audio/wav", `${safeSlug(state.title)}_${state.subgenre}_seed${state.seed}.wav`);
    showToast(`Exported ${mixed.metrics.lufs} LUFS Master WAV (${Math.round(wav.byteLength / 1024)} KB)`, "success");
  });
  $2("cabinetFile").onchange = async (event) => {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    const revision = ++cabinetImportRevision;
    try {
      const ir = await readCabinetImpulse(file, +state.rate17);
      if (revision !== cabinetImportRevision) return;
      cabinetImpulse = ir;
      setText("cabinetName", ir.name);
      commitSound({ cabinetImpulse: ir });
      await renderCurrentSongAudio();
    } catch (e) {
      showToast(e.message, "error");
    }
  };
  $2("cabinetBypass").onclick = async () => {
    ++cabinetImportRevision;
    cabinetImpulse = null;
    commitSound({ cabinetImpulse: void 0 });
    setText("cabinetName", "Built-in cabinet");
    await renderCurrentSongAudio();
  };
  bindOfflineInstall();
  $2("exportDawBtn").onclick = () => {
    if (!state.stemBundle || !state.performance) return;
    const zip = exportDawProject(state.song, state.performance, state.stemBundle, state.title);
    downloadBytes(zip, "application/zip", safeSlug(state.title) + ".dawproject");
  };
  $2("exportMidiBtn")?.addEventListener("click", () => {
    if (!state.song) return;
    const perf = state.performance || buildCurrentPerformance();
    const midi = encodeSongToMIDI(perf);
    downloadBytes(midi, "audio/midi", `${safeSlug(state.title)}_${state.subgenre}_seed${state.seed}.mid`);
    showToast(`Exported 4-Track Standard MIDI (${midi.byteLength} bytes)`, "success");
  });
  $2("exportJsonBtn")?.addEventListener("click", () => {
    if (!state.song) return;
    const perf = state.performance || buildCurrentPerformance();
    const rp = perf.resolvedPrograms;
    const payload = {
      specialistLead: specialistBanks[state.library17] || selected16() || null,
      version: APP_VERSION,
      rendererVersion: RENDERER_VERSION,
      mappingVersion: MAPPING_VERSION,
      sampleRate: state.stemBundle?.sampleRate || +state.rate17 || 48e3,
      bank: state.bankInfo ? {
        id: state.bankInfo.id,
        name: state.bankInfo.name,
        version: state.bankInfo.version || "2.0.3",
        sha256: state.bankInfo.sha256
      } : null,
      resolvedPrograms: {
        lead: { instrumentId: rp.lead.instrumentId, bankMSB: rp.lead.bankMSB, bankLSB: rp.lead.bankLSB, program: rp.lead.program, presetName: rp.lead.presetName },
        chords: { instrumentId: rp.chords.instrumentId, bankMSB: rp.chords.bankMSB, bankLSB: rp.chords.bankLSB, program: rp.chords.program, presetName: rp.chords.presetName },
        bass: { instrumentId: rp.bass.instrumentId, bankMSB: rp.bass.bankMSB, bankLSB: rp.bass.bankLSB, program: rp.bass.program, presetName: rp.bass.presetName },
        drums: { instrumentId: rp.drums.instrumentId, bankMSB: rp.drums.bankMSB, bankLSB: rp.drums.bankLSB, program: rp.drums.program, presetName: rp.drums.presetName, silent: rp.drums.silent }
      },
      title: state.title,
      seed: state.seed,
      musicSpec: state.song.spec,
      effDNA: state.song.effDNA,
      players: state.song.players,
      sections: state.song.sections
    };
    downloadBytes(JSON.stringify(payload, null, 2), "application/json", `${safeSlug(state.title)}_MusicSpec.json`);
    showToast("Exported MusicSpec & Symbolic Score JSON", "success");
  });
  $2("masterVolRange")?.addEventListener("input", (e) => {
    state.masterVolume = +e.target.value / 100;
    setText("masterVolVal", `${e.target.value}%`);
    scheduleMixChange();
  });
  $2("masterVolRange")?.addEventListener("change", () => applyCommittedMixChange());
  $2("stereoWidthRange")?.addEventListener("input", (e) => {
    state.stereoWidth = +e.target.value / 100;
    setText("stereoWidthVal", `${e.target.value}%`);
    scheduleMixChange();
  });
  $2("stereoWidthRange")?.addEventListener("change", () => applyCommittedMixChange());
  $2("lufsNormCheck")?.addEventListener("change", (e) => {
    state.normalizeLufs = e.target.checked;
    applyCommittedMixChange();
  });
  $2("resetMixerBtn")?.addEventListener("click", () => {
    Object.keys(state.instruments).forEach((k) => {
      state.instruments[k].vol = 1;
      state.instruments[k].muted = false;
      state.instruments[k].solo = false;
    });
    state.masterVolume = 0.88;
    state.stereoWidth = 1;
    if ($2("masterVolRange")) $2("masterVolRange").value = "88";
    setText("masterVolVal", "88%");
    if ($2("stereoWidthRange")) $2("stereoWidthRange").value = "100";
    setText("stereoWidthVal", "100%");
    applyCommittedMixChange();
    renderMixerStrips();
  });
  $2("saveRecipeBtn")?.addEventListener("click", () => {
    state.savedRecipes.unshift({
      title: state.title,
      style: state.subgenre,
      blend: state.blendSubgenre,
      blendRole: state.blendRole,
      ...buildCurrentSpec(),
      seed: state.seed,
      sectionSeeds: state.song?.spec.sectionSeeds
    });
    renderRecipes();
    showToast(`Bookmarked "${state.title}" to Saved Recipes!`, "success");
  });
  function setQaBadge(id, text, passed) {
    const el = $2(id);
    if (!el) return;
    el.textContent = text;
    el.className = passed ? "font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "font-mono text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40";
  }
  $2("runFftAuditBtn")?.addEventListener("click", () => {
    if (!state.mixedMaster || !state.stemBundle) {
      showToast("Wait for SpessaSynth render to complete before running FFT audit.", "info");
      return;
    }
    const m = state.mixedMaster.metrics;
    const fft = computeFFTSpectralCentroid(state.mixedMaster.left, state.mixedMaster.right, state.mixedMaster.sampleRate);
    const ok = m.passed && fft.status === "MEASURED";
    setQaBadge("qaPillar1Badge", ok ? "CURRENT_RUN \xB7 PASS" : "CURRENT_RUN \xB7 FAIL", ok);
    $2("qaPillar1Stats").innerHTML = `
    <div>FFT Centroid: ${fft.centroidHz ? fft.centroidHz + " Hz" : fft.status}</div>
    <div>LUFS / Peak : ${m.lufs} / ${m.peakDbfs} dBFS</div>
    <div>Dur (Mus/Rnd): ${state.stemBundle.musicalDurationSec.toFixed(1)}s / ${state.stemBundle.durationSec.toFixed(1)}s</div>
  `;
    setText("qaMasterBadge", ok ? "CURRENT_RUN \xB7 FFT VERIFIED" : "CHECK DSP");
    setText("qaConsoleBox", `[CURRENT_RUN \xB7 PILLAR 1 FFT & MASTERING AUDIT (SpessaSynth)]
\u2022 Track: "${state.title}" (${state.subgenre}, ${state.meter}, ${state.bpm} BPM)
\u2022 Musical Duration: ${state.stemBundle.musicalDurationSec.toFixed(2)}s | Rendered Duration (+${state.stemBundle.releaseSec}s tail): ${state.stemBundle.durationSec.toFixed(2)}s
\u2022 2048-pt Hann Radix-2 FFT Centroid: ${fft.centroidHz} Hz (${fft.activeFrames} active frames)
\u2022 Loudness: ${m.lufs} LUFS | Sample peak: ${m.peakDbfs} dBFS | DC Offset: ${m.dcOffset} | NaNs: ${m.nanCount}`);
  });
  $2("runDistinctivenessBtn")?.addEventListener("click", async () => {
    if (pilotEngine) return;
    const qa = pilotEngine = createSpessaAudioEngine({ parallel: false });
    const button = $2("runDistinctivenessBtn");
    const group = $2("qaGroup");
    button.disabled = group.disabled = true;
    state.lastQaReport = null;
    setQaBadge("qaPillar2Badge", "RUNNING", true);
    const ids = group.value === "cluster" ? launchIds : pilotIds;
    try {
      await qa.initBank();
      const rows = [];
      for (const id of ids) {
        setText("qaConsoleBox", "Rendering " + (rows.length + 1) + " of " + ids.length + " \xB7 " + pickerName(gameStyles.get(id)));
        rows.push((await renderStudy(qa, id, 12345)).row);
      }
      const matrix = auditPairs(rows);
      const { pairs, passed } = matrix;
      const lines = ["48 kHz \xB7 2048-point FFT \xB7 8 bars per style"];
      for (const row of rows) lines.push(row.id + " \xB7 " + row.bpm + " BPM \xB7 " + row.meter + " \xB7 " + row.lead + " \xB7 " + row.features.centroidHz.toFixed(1) + " Hz \xB7 " + row.features.attacksPerSecond.toFixed(2) + " onsets/s");
      lines.push("Pair distances \xB7 minimum 0.28. Groove, harmony and lead are independent diagnostics.");
      for (const p of pairs) lines.push(p.a + " / " + p.b + " \xB7 " + p.distance.toFixed(3) + " \xB7 \u0394 " + p.bpmDelta + " BPM \xB7 groove " + p.grooveDelta.toFixed(2) + " \xB7 chords " + p.chordDelta.toFixed(2) + " \xB7 " + (p.differentLead ? "different leads" : "same lead"));
      setQaBadge("qaPillar2Badge", passed ? "CURRENT_RUN \xB7 PASS" : "CURRENT_RUN \xB7 FAIL", passed);
      setText("qaPillar2Stats", pairs.length + " pairs \xB7 closest " + pairs[0].distance.toFixed(3) + " / 0.28 minimum");
      setText("qaConsoleBox", lines.join("\n"));
      state.lastQaReport = { version: APP_VERSION, rendererVersion: RENDERER_VERSION, executionStatus: "CURRENT_RUN", group: group.value, pilotFingerprints: rows, ...matrix };
    } catch (err) {
      setQaBadge("qaPillar2Badge", "FAIL", false);
      setText("qaConsoleBox", `[FAILED] Distinctiveness pilot failed: ${err && err.message ? err.message : err}`);
    } finally {
      qa.dispose();
      pilotEngine = null;
      group.disabled = button.disabled = false;
    }
  });
  $2("runFaultBtn")?.addEventListener("click", () => {
    if (!state.song || !state.mixedMaster) return;
    const res = runFaultInjectionSuite(state.song, state.mixedMaster);
    setQaBadge("qaPillar3Badge", res.passed ? "CURRENT_RUN \xB7 3/3" : "FAIL", res.passed);
    $2("qaPillar3Stats").innerHTML = res.tests.map((t) => `<div>${t.id.slice(0, 15).padEnd(15)}: ${t.caught ? "CAUGHT" : "MISSED"}</div>`).join("");
    setText("qaConsoleBox", `[CURRENT_RUN \xB7 3-TEST FAULT-INJECTION VERIFICATION]
` + res.tests.map((t) => `\u2022 [${t.caught ? "PASS" : "FAIL"}] ${t.id} -> validator returned ${t.status} (${t.errors.join(", ")})`).join("\n"));
  });
  $2("runExportQaBtn")?.addEventListener("click", () => {
    if (!state.song || !state.mixedMaster) return;
    const wav = encodeStereoWAV(state.mixedMaster.left, state.mixedMaster.right, state.mixedMaster.sampleRate);
    const perf = state.performance || buildCurrentPerformance();
    const midi = encodeSongToMIDI(perf);
    const wavOk = String.fromCharCode(wav[0], wav[1], wav[2], wav[3]) === "RIFF" && String.fromCharCode(wav[8], wav[9], wav[10], wav[11]) === "WAVE";
    const midiOk = String.fromCharCode(midi[0], midi[1], midi[2], midi[3]) === "MThd" && midi.byteLength > 32;
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setQaBadge("qaPillar4Badge", wavOk && midiOk ? "CURRENT_RUN \xB7 PASS" : "FAIL", wavOk && midiOk);
    $2("qaPillar4Stats").innerHTML = `
    <div>WAV RIFF/WAVE: ${wavOk ? "VALID" : "FAIL"}</div>
    <div>MIDI MThd    : ${midiOk ? "VALID" : "FAIL"}</div>
    <div>Physical iOS : ${isIOS ? "CURRENT_RUN" : "NOT_RUN"}</div>
  `;
    setText("qaConsoleBox", `[CURRENT_RUN \xB7 EXPORT & DEVICE EVIDENCE]
\u2022 WAV Header : ${wavOk ? "RIFF/WAVE Valid" : "Invalid"} (${Math.round(wav.byteLength / 1024)} KB)
\u2022 MIDI Header: ${midiOk ? "MThd Format-1 Valid" : "Invalid"} (${midi.byteLength} bytes)
\u2022 Physical iOS Device: ${isIOS ? "CURRENT_RUN (iOS detected)" : "NOT_RUN (Desktop browser session)"}`);
  });
  $2("exportQaReportBtn")?.addEventListener("click", () => {
    const rep = state.lastQaReport || { version: APP_VERSION, rendererVersion: RENDERER_VERSION, executionStatus: "NOT_RUN", note: "Run a QA pillar first to capture live measurements." };
    downloadBytes(JSON.stringify(rep, null, 2), "application/json", `rock_n_rolla_qa_report.json`);
  });
  window.addEventListener("resize", () => drawVisualizer(pausedAtSec / Math.max(1, totalDurSec)));
  window.addEventListener("beforeunload", () => {
    clearPendingSlider();
    special2?.dispose();
    pilotEngine?.dispose();
    stopPlay();
    engine.dispose();
  });
  window.RockNRollaEngine = {
    fingerprint,
    nearest: nearest2,
    medium,
    resolveGenreId,
    genreTempo,
    tempoBands,
    tempoChoice,
    createGenreSpec,
    composeGenreSong,
    version: APP_VERSION,
    rendererVersion: RENDERER_VERSION,
    mappingVersion: MAPPING_VERSION,
    createSpessaAudioEngine,
    composeFullSong,
    regenerateSingleSection,
    buildPerformance,
    encodeSongToMIDI,
    mixAndMasterStems,
    encodeStereoWAV
  };
  window.RNR_WORKSHOP = {
    state,
    engine,
    getTransportState: () => ({ transportState, pausedAtSec, totalDurSec, path: player.path }),
    generateAndRender,
    renderCurrentSongAudio,
    runFourCandidateRerank,
    selectCandidate,
    startPlay,
    pausePlay,
    stopPlay,
    applyCommittedMixChange
  };
  var refreshFeedback = bindFeedback({
    getSong: () => state.song,
    getTitle: () => state.title,
    getTime: () => transportState === "playing" ? player.position() : pausedAtSec,
    getPlayback: () => ({ path: player.path, rate: state.mixedMaster?.sampleRate })
  });
  $2("feedbackPlay").onclick = togglePlay;
  $2("songTitleInput").addEventListener("input", refreshFeedback);
  $2("rollTitleBtn").addEventListener("click", refreshFeedback);
  populateDropdowns();
  renderRecipes();
  syncControlsFromState();
  setText("qaConsoleBox", "[ROCK N ROLLA v" + APP_VERSION + " \xB7 SPESSASYNTH / GENERALUSER GS \xB7 TRUSTWORTHY QA ENGINE READY]\nAll verification pillars start as NOT_RUN. Click any button above to run live FFT, distinctiveness, fault-injection, or export checks.");
  generateAndRender(false);
})();
