(() => {
  const dir = "assets/images/";
  const detail = name => dir + "details/" + name;
  const team = "https://4thriveswalee.com/team/";
  const stories = {
    pmgo: "https://www.geosuper.tv/latest/56632-pakistans-4thrives-crowned-pmgo-2026-champions-in-indonesia",
    trophy: "https://www.brandsynario.com/media-advertising/4thrives-walee-pmgo-2026-season-2-south-asia-champions/",
    celebration: "https://propakistani.pk/2026/09/24/from-jakarta-to-pakistan-can-4thrives-walee-defend-their-global-crown-at-home/"
  };
  const mapDetails = {
    erangel: ["Island landmarks", "Stalber sits among the island’s elevated landmarks, while Georgopol and Pochinki are named urban locations. The Military Base is another landmark singled out in the map guide."],
    miramar: ["Places and features", "PUBG highlights Partona, Resort, Truck Stop and the southern island. The official guide also lists sandstorms and ziplines among Miramar’s features."],
    sanhok: ["Places to explore", "Paradise, Bootcamp, Ruins and Cave are the locations highlighted by the official guide. Sanhok’s compact 4 × 4 layout creates a different sense of scale from the larger islands."],
    vikendi: ["Places to explore", "The official guide features Observatory, Glacier and Lab Camp, Train Station, Lumber Yard and Cave. It also lists the snowmobile among the map’s features."],
    deston: ["The city of Ripton", "The Update 18.2 notes describe Ripton as a flooded city with skyscrapers. Elsewhere, Deston includes overgrown algae farms and large desalination plants."],
    taego: ["Places to explore", "PUBG’s map guide highlights Terminal, Buk San Sa, Ho San Prison and School. Ho San Prison also connects the location to the game’s fictional history."]
  };
  const map = (slug, title, size, setting, description, places, notes) => ({
    title, category: "Maps", kicker: "PUBG: BATTLEGROUNDS", intro: description,
    facts: [["Map size", size], ["Environment", setting], ["Category", "Battleground map"]],
    sections: [["Landscape", notes], ["Notable locations", places], mapDetails[slug]],
    images: [{ src: dir + "pubg-" + slug + ".webp", caption: title + " · showcase artwork" },
      ...[1, 2, 3].map(n => ({ src: detail(slug + "-gallery-" + n + ".webp"), caption: title + " · official gallery " + n }))],
    sources: [["PUBG official map guide", "https://pubg.com/en/game-info/maps/" + slug],
      ...(slug === "deston" ? [["PUBG Update 18.2 notes", "https://www.pubg.com/en-asia/news/1367"]] : [])]
  });
  const player = (slug, title, name, role, description, notes) => ({
    title, category: "Players", kicker: "4THRIVES WALEE", intro: description,
    facts: [["Player name", name], ["In-game name", title], ["Roster role", role], ["Team", "4Thrives Walee"], ["Game", "PUBG MOBILE"]],
    sections: [["Roster profile", notes], ["Team context", "The team’s published roster lists five players. Its timeline records a regional breakthrough in May 2026 and a PMGO Season 1 global title in June 2026. Roles and rosters can change between events."]],
    images: [{ src: detail(slug + "-portrait.webp"), caption: name + " · team portrait" },
      { src: detail("team-jerseys.webp"), caption: "4Thrives Walee · team photo" },
      { src: detail("team-culture.webp"), caption: "4Thrives Walee · competition jersey culture feature" }],
    sources: [["4Thrives Walee team roster and timeline", team]]
  });
  const event = (title, intro, facts, sections, images, source) => ({
    title, category: "Achievements", kicker: "ESPORTS ARCHIVE", intro, facts, sections,
    images: images.map(([src, caption]) => ({ src, caption })), sources: source
  });
  const skin = (slug, title, palette, intro, notes, source) => ({
    title, category: "Cosmetics", kicker: "PUBG MOBILE COLLECTION", intro,
    facts: [["Game", "PUBG MOBILE"], ["Collection", "Cosmetic finish"], ["Design palette", palette]],
    sections: [["Visual design", notes], ["Collection notes", "This entry documents the in-game cosmetic appearance. The gallery shows published appearance previews. Visual effects and availability can change with game updates."]],
    images: [1, 2, 3].map(n => ({ src: detail(slug + "-" + n + ".webp"), caption: title + " · " + (n === 1 ? "base preview" : "appearance preview " + n) })),
    sources: [["MadTamizha cosmetic gallery", source],
      ...(slug === "fool-m416" ? [["Dunia Games design feature", "https://duniagames.co.id/amp/discover/article/how-to-get-m416-the-fool-weapon-skin-in-pubg-mobile/en"]] :
        [["PUBG MOBILE Glacier series feature", "https://www.youtube.com/watch?v=o8E2SxruK3M"]])]
  });
  window.PUBG_ENTRIES = {
    erangel: map("erangel", "Erangel", "8 × 8 km", "Grasslands and towns", "Erangel is the island associated with the first official Battlegrounds. Its landscape mixes open grassland, mountains, towns and coastal settlements.", "The official guide highlights Stalber, Georgopol, Pochinki and the Military Base. These landmarks illustrate the contrast between elevated terrain, urban areas and the southern island.", "The island combines broad fields with connected roads and built-up areas. PUBG’s guide also lists the Erangel Ferry and secret rooms among its features."),
    miramar: map("miramar", "Miramar", "8 × 8 km", "Desert and settlements", "Miramar is a large desert battleground characterized by dry terrain, exposed ridges and scattered settlements.", "The official guide presents Miramar as a former racing destination in PUBG’s fictional universe. Its arid landscape gives the map a distinct visual identity.", "Rocky hills and sparse vegetation break up the desert. Towns and road networks connect the more built-up parts of the map."),
    sanhok: map("sanhok", "Sanhok", "4 × 4 km", "Tropical jungle", "Sanhok is a compact tropical battleground with dense vegetation and a faster pace than the larger maps.", "Paradise, Bootcamp, Ruins and Cave appear in the official map guide. Their built structures and surrounding vegetation give each area a different silhouette.", "The smaller footprint concentrates settlements, waterways and jungle terrain into a relatively close-knit landscape."),
    vikendi: map("vikendi", "Vikendi", "8 × 8 km", "Snow and mountains", "Vikendi’s reborn landscape is defined by snowfields, mountain terrain and severe winter weather.", "The official guide features locations such as Observatory and describes blizzards as part of the map’s setting.", "Snow covers large stretches of the island. Settlements and mountain routes create visual breaks in the frozen terrain."),
    deston: map("deston", "Deston", "8 × 8 km", "Wetlands and cityscape", "Deston combines flooded urban districts with wetlands, coasts and industrial facilities.", "Ripton is a sprawling flooded city with tall buildings. The map also features desalination plants and overgrown algae farms.", "Introduced in PUBG’s Update 18.2, Deston was previously known by the development name Kiki. Its diverse terrain includes swamps, mountains and islands."),
    taego: map("taego", "Taego", "8 × 8 km", "Rural South Korean setting", "Taego brings reed fields, rural settlements and the Ho San Prison into a large South Korean-inspired battleground.", "The official guide identifies Ho San Prison as an important location in the fictional story behind the Battlegrounds.", "Fields and hills alternate with villages and larger built-up sites. The setting draws on the landscapes of South Korea."),
    falak: player("falak", "FALAK", "Falak Sher", "Fragger", "Falak Sher competes under the name FALAK on the 4Thrives Walee PUBG MOBILE roster.", "The organization’s team page lists FALAK in the fragger role. He is one of the five players presented in its roster feature."),
    iq: player("iq", "IQ", "Shayan Asad", "In-game leader", "Shayan Asad, known as IQ, is listed as the in-game leader for 4Thrives Walee.", "The in-game leader coordinates team decisions during a match. The organization identifies IQ with this role in its roster."),
    huzaifa: player("huzaifa", "HUZAIFA", "Muhammad Huzaifa", "Fragger", "Muhammad Huzaifa appears as HUZAIFA on the 4Thrives Walee PUBG MOBILE roster.", "The team’s roster feature lists HUZAIFA in the fragger role alongside the other four players."),
    "pmgo-champions": event("PMGO Champions", "4Thrives won the PUBG MOBILE Global Open 2026 Season 1 in Jakarta, Indonesia, on 7 June 2026.",
      [["Event", "PMGO 2026 Season 1"], ["Location", "Jakarta, Indonesia"], ["Result", "1st place"], ["Final score", "122 points"], ["Prize", "US$62,500"]],
      [["The final", "Geo Super reported that 4Thrives earned three match wins in the decisive series. ULF Esports finished second with 104 points and FURIA Esports third with 97."], ["Why it mattered", "The result marked a global title for the Pakistani team after its South Asia regional victory in May 2026."]],
      [[detail("pmgo-story.jpg"), "4Thrives with the PMGO Season 1 trophy · Geo Super"], [dir + "4t-pmgo-global.jpg", "Showcase championship photo"], [detail("team-jerseys.webp"), "4Thrives Walee · team photo"]],
      [["Geo Super championship report", stories.pmgo], ["Team timeline", team]]),
    "championship-trophy": event("Championship Trophy", "4Thrives Walee defended its regional title at the PMGO 2026 Season 2 South Asia Finals in Kathmandu, Nepal.",
      [["Event", "PMGO 2026 Season 2 South Asia Finals"], ["Location", "Kathmandu, Nepal"], ["Result", "Regional champions"], ["Report date", "19 September 2026"]],
      [["Regional title", "Brand Synario reported that the team competed against 15 other South Asian teams over four days and secured a place at the Season 2 global event."], ["Tournament context", "The win followed the team’s Season 1 South Asia title. The regional final and global final are separate stages of the competition."]],
      [[detail("trophy-story.jpeg"), "Season 2 South Asia report · Brand Synario"], [dir + "4t-south-asia.jpg", "Showcase trophy photo"], [detail("team-jerseys.webp"), "4Thrives Walee · team photo"]],
      [["Brand Synario regional finals report", stories.trophy], ["Team timeline", team]]),
    "champion-celebration": event("Champion Celebration", "A look at 4Thrives Walee’s championship celebrations and the team’s 2026 competitive season.",
      [["Team", "4Thrives Walee"], ["Game", "PUBG MOBILE"], ["Milestone", "PMGO Season 1 global title"]],
      [["The season", "The team timeline records a May regional win followed by the June 2026 global championship. The celebrations became part of the team’s public story."], ["Looking ahead", "ProPakistani’s September feature discussed the team’s return to Pakistan and the challenge of defending its global crown."]],
      [[dir + "4t-champions.jpg", "Showcase championship stage photo"], [detail("celebration-story.jpg"), "ProPakistani feature image"], [detail("pmgo-story.jpg"), "Season 1 trophy photo · Geo Super"]],
      [["ProPakistani feature", stories.celebration], ["Geo Super championship report", stories.pmgo], ["Team timeline", team]]),
    "glacier-m416": skin("glacier-m416", "Glacier M416", "Ice blue and white", "Glacier M416 is an icy blue PUBG MOBILE cosmetic from the Glacier series.", "The design uses pale blue, white and crystalline forms to suggest ice. PUBG MOBILE has featured the Glacier series in its official promotional material.", "https://www.madtamizha.com/skins/item/glacier-m416-52308d8"),
    "the-fool-m416": skin("fool-m416", "The Fool M416", "Purple and contrasting accents", "The Fool M416 is a colorful PUBG MOBILE cosmetic built around a jester-inspired visual theme.", "The finish combines a prominent grinning face with purple and contrasting accents. Published previews show how its appearance changes across upgrade stages.", "https://www.madtamizha.com/skins/item/the-fool-m416-1ed598f"),
    "glacier-akm": skin("glacier-akm", "Glacier AKM", "Frost blue and white", "Glacier AKM is a frosty blue PUBG MOBILE cosmetic in the Glacier series.", "The finish uses cool tones and ice-inspired detailing. PUBG MOBILE has promoted it alongside Glacier M416 as part of the same cosmetic series.", "https://www.madtamizha.com/skins/item/glacier-akm-6dcd662"),
    "explore-maps": {
      title: "Explore the Maps", category: "Maps", kicker: "GAME INFO", intro: "Explore the six battlegrounds featured in this showcase, from Erangel’s grasslands to Vikendi’s snowy terrain.",
      facts: [["Game", "PUBG: BATTLEGROUNDS"], ["Showcase maps", "6"]],
      sections: [["Map collection", "Each map has a distinct setting. Open a map entry below to see its landscape, notable places and official gallery."]],
      images: ["erangel", "miramar", "sanhok"].map(s => ({ src: dir + "pubg-" + s + ".webp", caption: s[0].toUpperCase() + s.slice(1) + " · showcase artwork" })),
      sources: [["PUBG official map directory", "https://pubg.com/en/game-info/maps/erangel"]]
    },
    "more-battlegrounds": {
      title: "More Battlegrounds", category: "Maps", kicker: "MAP COLLECTION", intro: "Discover Vikendi, Deston and Taego, three contrasting landscapes in PUBG: BATTLEGROUNDS.",
      facts: [["Game", "PUBG: BATTLEGROUNDS"], ["Featured maps", "3"]],
      sections: [["Three environments", "Vikendi is shaped by winter conditions, Deston combines flooded cityscapes and wetlands, and Taego draws on rural South Korean landscapes."]],
      images: ["vikendi", "deston", "taego"].map(s => ({ src: dir + "pubg-" + s + ".webp", caption: s[0].toUpperCase() + s.slice(1) + " · showcase artwork" })),
      sources: ["vikendi", "deston", "taego"].map(s => ["PUBG official " + s + " guide", "https://pubg.com/en/game-info/maps/" + s])
    }
  };
})();
