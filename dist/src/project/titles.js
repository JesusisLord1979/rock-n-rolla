// Title suggestions are editorial metadata. They never advance a music PRNG,
// alter the composition, or set a player's key, tempo or performance.
const words=s=>s.split('|');
const scene=(families,motifs,places)=>({families:families.split(' '),motifs:words(motifs),places:words(places)});
const scenes=[
  scene('surf','Riptide|Jetty|Backwash|Breaker|Sandbar|Whitewater|Undertow|Sea Mist|Shoreline|Swell|Rip Current|Foam Trail',
    'Salt Point|Pelican Cove|Needle Rock|Mermaid Pier|Moonstone Beach|Shark Alley|Beacon Bay|Seal Harbor|Coral Pass|Twin Fins'),
  scene('piano_rag jazz_combo jazz_modal jump_blues','Hat Check|Side Street|Silhouette|Night Train|Brass Button|Raincoat|Blue Note|Taxi Fare|Half Step|Parasol',
    'West Forty-Third|Maple Square|Lantern Hall|Belleview|Canal Street|The Savoy Room|Chestnut Hill|Ashland Avenue'),
  scene('blues_acoustic blues_electric','Freight Train|Dust Bowl|Payday|Coal Smoke|Levee|Loose Change|Lonesome Whistle|Tin Cup|Back Door|Empty Pocket',
    'Hollow Bend|Beale Street|East Memphis|River Road|Clarksdale|Union Depot|Blackwater|Lowell County'),
  scene('bluegrass folk country twang','Wagon Wheel|Fence Post|Honeysuckle|Tin Roof|Pine Needle|Blackbird|County Line|Haywire|Horseshoe|Wedding Ring',
    'Laurel Fork|Copper Ridge|Stone Creek|Dry Gulch|Mercer County|Sweetwater|Possum Run|Cottonwood|Cedar Hollow|Denton'),
  scene('gospel gospel_modern','Morning Star|Mercy|Promise|Benediction|Glory|Pilgrim|Dawn Chorus|River Crossing',
    'Jordan|Zion Hill|Providence|The Chapel Door|Shiloh|Canaan|The River Gate|Mercy Street'),
  scene('garage rockabilly rock punk','Tailpipe|Loose Screw|Doorbell|Dead End|Firecracker|Chrome Wheel|Double Dare|Bad Habit|Kick Drum|Knockout',
    'Switchblade Alley|Union Street|The Doghouse|Red Rock|Ramble Hill|The South End|Motor City|Exit Nine|Lucky Lane'),
  scene('psych post_punk indie','Glass House|Mirror Maze|Paper Crown|Dandelion|Hollow Tree|Porcelain Bird|Quiet Parade|Daydream|Wallpaper|Fire Escape',
    'Cinder Park|Willow Court|Juniper Hill|The Glass Arcade|Rosewater|Mercury Square|Orchard Lane|Room Seven'),
  scene('metal','Iron Crown|Ash Cloud|Wraith|War Drum|Serpent|Thunderhead|Pyre|Stone Giant|Blood Moon|Broken Oath|Furnace|Obsidian Gate',
    'The Iron Keep|Wolf Mountain|The Black Quarry|Raven Hill|The Seventh Gate|Ghost Valley|The Furnace Door|Titan Ridge'),
  scene('soul rnb early_rnb_club paleo_doowop','Second Chance|Slow Dance|Sweet Talk|First Kiss|Love Letter|Heartache|Velvet Glove|Tender Touch|Lover’s Knot|Teardrop',
    'Clover Street|The Blue Room|Magnolia Place|The Terrace|Starlight Square|The Corner Booth|Honey Hill|My Front Door'),
  scene('funk disco','Hip Pocket|Heel Tap|Strut|Night Shift|Gold Chain|Floor Show|Fancy Footwork|Hot Step|Backbeat|Two-Step',
    'The Peacock Room|The Uptown Club|Brass Alley|The Gold Coast|Sixth Street|Club Delia|The Floor|Market Square'),
  scene('boom_bap g_funk trap drill','Night Shift|Corner Store|Loose Change|Front Step|Day Rate|Paper Trail|Pressure|Rain Check|Double Shift|Side Door',
    'The East Side|The Heights|Fifth and Pine|The West End|South Park|Station Road|The Yard|The Crossroads|The Last Stop'),
  scene('electro breaks house techno','Phase Shift|Motion|Undercurrent|Signal|Afterimage|Gravity|Frequency|Circuit|Refraction|Daybreak|Orbit|Cascade',
    'The Outer Ring|Sector Nine|North Pier|The Exchange|The Loop|The Warehouse|The Meridian|The Lower Deck'),
  scene('world','Courtyard|Garden Dance|Sunflower|Riverboat|Accordion|Sunrise|Sea Breeze|Carnival|Moonflower|Rhythm',
    'The Plaza|The Old Mill|The Port|The Islands|The Market|The Back Steps|The Courtyard|The Garden Gate'),
  scene('synth_pop pop','Photograph|Lullaby|First Love|Lucky Penny|Paper Heart|Firefly|Window Seat|Summer Rain|Secret|Goodbye',
    'The Balcony|Marble Arch|The Seaside|The Old Bridge|Primrose Hill|The Fairground|The Fountain|Sunset Park')
];

const early=scene('early','Wedding Bell|Garden Gate|Songbird|Railway|Butterfly|Ribbon|Parasol|Carriage|Sparrow|Sweetheart',
      'Lantern Hill|Clover Creek|Maple Square|Belmont|Cedar Hollow|Rosewood|Briar Lane|Old Elm Park');
const era=(start,colors,artifacts,patterns)=>({start,colors:words(colors),artifacts:words(artifacts),patterns:words(patterns)});
// Each period supplies both objects of its time and contemporary phrasing.
// A year override takes precedence even when the style is much newer.
const eras=[
  era(1877,'Golden|Merry|Dear Old|Little|Jolly|Silver|Sweet|Rosy|Bonny',
    'Parlor Waltz|Carriage Ride|Promenade|Garden Polka|Lantern Song|Sunday Stroll|Bandstand March|Penny Post',
    'The {a} {m}|{o} for Nell|The {p} Waltz|The {p} Two-Step|A Letter from {p}|The {a} {o}|A Stroll Through {p}|A Sunday at {p}|The {m} Polka|The {a} {m} March'),
  era(1910,'Merry|Blue|Wayward|Dapper|Lucky|Crooked|Silver|Dandy|Jolly|Little',
    'Hatpin|Trolley Bell|Dance Card|Ragtime Doll|Tin Parade|Pocket Watch|Straw Hat|Steam Whistle|Piano Roll|Newsboy',
    '{p} Rag|The {m} Stomp|The {a} {o}|{a} {m} Blues|The {p} Strut|Down by {p}|{a} {m} Rag|Whistle Me Back to {p}|The {m} Two-Step|{a} {o} Shuffle'),
  era(1930,'Blue|Silken|Sleepy|Midnight|Rambling|Wistful|Lonesome|Sweet|Saturday|Swinging',
    'Radio Hour|Telegram|Postcard|Dance Band|Victory Garden|Penny Arcade|Streetcar|Satin Slipper|Little Ballroom|Night Express',
    'Moonlight over {p}|{m} for Two|{a} {m}|{p} Serenade|The {o} Swing|Save Me a Dance at {p}|{m} in the Rain|{o} for Two|{a} {o}|When We Met at {p}'),
  era(1950,'Cherry Red|Double|Wild|Little|Blue|Golden|Rocking|Lonesome|Lucky|Crazy',
    'Drive-In|Soda Fountain|Jukebox|Diner|Pay Phone|Hot Rod|Record Hop|Bowling Alley|Rocket Ship|Motor Lodge',
    '{m} Hop|Meet Me at the {o}|{a} {m}|{p} Shuffle|One Dime for the {o}|{a} {o}|{m} Boogie|Saturday at {p}|{a} {m} Blues|Last Bus to {p}'),
  era(1960,'Wild|Blue|Twilight|Cherry|Midnight|Golden|Flying|Secret|Lucky|Savage|Tangerine|Royal',
    'Transistor|Go-Go Boots|Moonshot|Drive-In|Motor Scooter|Station Wagon|Beach Buggy|Picture Sleeve|Discothèque|Rocket Ride',
    '{m} a Go-Go|{p} Stomp|{a} {m}|The {m}|{p} Twist|Out past {p}|{a} {o}|{m} Shake|{p} after Dark|{a} {m} Ride|Runaway {m}|{p} Special'),
  era(1970,'Slow|Super|Electric|Free|Stone Cold|Sunday|Big|Heavy|Dusty|Velvet|Golden|Silver',
    'Eight-Track|Mirror Ball|High-Rise|Van|Turntable|Roller Rink|Midnight Special|Platform Shoes|Pinball|City Bus',
    '{a} {m}|{m} (Take Me Home)|On the Way to {p}|{a} {o}|Do the {m}|{p} Jam|{a} {m} Revue|{p} on My Mind|The {m} Part II|The Long Way from {p}'),
  era(1980,'Electric|Midnight|Chrome|Automatic|Diamond|Hot|Crystal|Wild|Double|Laser|Silver|After-Hours',
    'Video Club|Arcade|Cassette|Answering Machine|Pager|Satellite|Synthesizer|Night Flight|Taxi Radio|Videotape',
    '{a} {m}|{m} Tonight|{p} Express|The Last {o}|{p} at Midnight|{a} {o}|{m} on the Line|Escape from {p}|{m} (After Hours)|One Night in {p}'),
  era(1990,'Broken|Plastic|Cheap|Faded|Liquid|Sunday|Blind|Secondhand|Concrete|Static|Crushed|Velvet',
    'Mixtape|Video Store|Dial Tone|Payphone|Camcorder|Photocopy|Basement Show|Cable Box|Record Shop|Lost Tape',
    '{a} {m}|{o} Blues|{m} Again|Somewhere Near {p}|{m} (Side B)|{a} {o}|Back to {p}|No Sleep in {p}|{m} Weather|{p}, 3 AM'),
  era(2000,'Slow Motion|Last|Cheap|Satellite|Faded|Digital|Summer|Paper|Broken|Lucky|Restless|Distant',
    'Flip Phone|Burned CD|Screen Name|Missed Call|Disposable Camera|Chat Room|Photo Booth|Voicemail|Demo Disc|Ringtone',
    '{a} {m}|{m} Season|Postcards from {p}|Your {o}|I Left My {m} in {p}|{a} {o}|Lost Outside {p}|{m} on Repeat|All the Way to {p}|{m} and Other Stories'),
  era(2010,'Soft|Faded|Late|Low|Glass|Hollow|Afterglow|Midnight|Daylight|Quiet|Slow|Distant',
    'Voice Note|Read Receipt|Last Text|Night Mode|Missed Call|Screenshot|Airplane Mode|Playlist|Group Chat|Lost Signal',
    '{m} Theory|{a} {m}|{p} at 2 AM|Your {o}|Stuck in {p}|{a} {o}|{m} in Reverse|Meet Me Outside {p}|{p} Interlude|{m} on Mute'),
  era(2020,'Quiet|Soft|Distant|Blurry|Offline|Half-Speed|Frosted|Late|Slow|Silver|Small|Low',
    'Voice Memo|Night Mode|Screen Time|Draft Folder|Muted Chat|Deleted Text|Video Call|Camera Roll|Shared Location|Private Story',
    '{m} Energy|{a} {m}|{p} at 4 AM|Your {o}|Still in {p}|{a} {o}|{m} in Slow Motion|{p} Looks Different|{m} on Read|{m} (Reprise)')
];
const special=[
  ['piano_rag',1896,1935,'{p} Rag|{a} {m} Rag|The {m} Cakewalk|{a} {m} Two-Step|{p} Ragtime|{p} Frolic|The {o} Rag'],
  ['jazz_combo jazz_modal',1930,1975,'{m} for Two|{p} Nocturne|{m} in Blue|{a} {m}|{p} Sessions|{m} by Moonlight|{p} at Four'],
  ['rockabilly',1950,1969,'{p} Bop|{m} Boogie|{a} {m} Baby|Hey, {p}|{a} {m} Rock|The {m} Hop'],
  ['funk disco',1965,1987,'{p} Hustle|Get the {m}|{a} {m} Strut|{m} Fever|{m} All Night|Do the {m}|Down at {p}'],
  ['boom_bap g_funk trap drill',1980,2035,'{p} Freestyle|From {p} with Love|{m} Business|{m} Money|{p} Tapes|{m} Talk|Straight out of {p}|{m} (No Hook)'],
  ['psych',1964,1975,'The {a} {m}|{m} in Bloom|Dreams of {p}|{m} Kaleidoscope|Floating over {p}|{a} {m} Garden'],
  ['surf',1958,1970,'The {a} {m}|{p} Run|Shoot the Curl at {p}|{p} Rumble|The {m} Patrol|{a} {m} Stomp|Last Wave at {p}|{p} Break|{m} Express|{a} {m}'],
  ['metal',1968,2035,'Beneath {p}|{m} of the Fallen|The Siege of {p}|Forged in {p}|{m} Unbound|Ashes of {p}|{m} Ascending|{m} of the Void|Beyond {p}|{m} Eternal'],
  ['folk bluegrass country twang blues_acoustic blues_electric',1920,2035,'A Mile from {p}|My {a} {m}|Long Road to {p}|Six Miles from {p}|When I Left {p}|One More Train to {p}|{m} Blues|If I Get Back to {p}|Two Days in {p}|{a} {m} Waltz'],
  ['gospel gospel_modern',1880,2035,'Lead Me to {p}|{m} on Sunday|The Road to {p}|{m} of Grace|I Heard the Bells at {p}|Gather at {p}|{m} at Dawn'],
  ['house techno electro breaks',1980,2035,'{m} Sequence|{p} Dub|{a} {m}|{p} Transmission|{m} in Motion|{m} Shift|{p} Afterhours|{m} / {o}'],
  ['soul rnb',1950,2035,'Let Me Keep Your {m}|{m} for Sale|{p} on a Sunday|Just One {m}|I Waited at {p}|{m} in the Morning|That {a} {m}'],
  ['garage punk',1960,2035,'Get Out of {p}|No More {m}|{m} Riot|{a} {m}|No Rules at {p}|{p} Rejects|{m} for Breakfast']
];

export function titlePeriod(year){
  return eras.findLast(e=>Number(year)>=e.start)??eras[0];
}
const byFamily=new Map(scenes.flatMap(row=>row.families.map(f=>[f,row])));
export function createTitlePicker(random=Math.random){
  const recent=[];
  let lastPattern='';
  const pick=items=>items[Math.floor(random()*items.length)];
  return (family,year,current='')=>{
    const period=titlePeriod(year);
    // For a deliberately mismatched historical year, use period imagery
    // instead of an instrument or place that did not yet exist.
    const validBefore1950=['gospel','gospel_modern','piano_rag','jazz_combo','jazz_modal','country','folk','bluegrass','twang','world'];
    const vintage=year<1950&&!validBefore1950.includes(family);
    const theme=vintage?(family?.startsWith('blues')?'blues_acoustic':'jazz_combo'):family;
    const palette=year<1910?early:byFamily.get(theme)??byFamily.get('pop');
    const forms=special.find(([names,start,end])=>year>=start&&year<=end&&names.split(' ').includes(family));
    const variants=forms&&words(forms[3]);
    for(let attempt=0;attempt<128;attempt++){
      const custom=forms&&random() < (family==='metal' ? .92 : .55);
      const pattern=pick(custom?variants:period.patterns);
      const parts={a:pick(period.colors),o:pick(period.artifacts),m:pick(palette.motifs),p:pick(palette.places)};
      const title=pattern.replace(/\{(.)\}/g,(_,k)=>parts[k]).replace(/ The /g,' the ');
      if(title===current||recent.includes(title)||pattern===lastPattern||
         /\b(\w+)\s+\1\b/i.test(title)||title.length>37)continue;
      recent.push(title);
      if(recent.length>48)recent.shift();
      lastPattern=pattern;
      return title;
    }
    for(const adj of period.colors)for(const noun of palette.motifs){
      const title=adj+' '+noun;
      if(title!==current&&!recent.includes(title)){
        recent.push(title);
        if(recent.length>48)recent.shift();
        return title;
      }
    }
  };
}
