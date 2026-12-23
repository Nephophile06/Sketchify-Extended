/* =========================================================
   Sketchify — The Journal (Interactive Editorial Engine)
   Provenance dossier, spec decoder, skill drills, full reader
   ========================================================= */
(function () {
  "use strict";

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  const STORAGE_SAVED = "sketchify.journal.saved";
  const STORAGE_DRILLS = "sketchify.journal.drills";

  /* ---------------------------------------------------------
     1. Full Editorial Essays (12 Distinct Studies)
     --------------------------------------------------------- */
  const ARTICLES = {
    "cotton-paper": {
      id: "cotton-paper",
      kicker: "Cover Essay · Paper Craft · 8 min read",
      title: "Why 100% cotton paper outlasts everything else on your desk.",
      dek: "Before upgrading your paints or brushes, look underneath the nib—paper fibre chemistry determines whether colour glows or dies flat.",
      img: "assets/img/products/cotton-paper.jpg",
      alt: "Stacks of handmade deckle-edged cotton rag papers beside waxed binding thread.",
      shopHref: "collection.html?cat=art-paper",
      shopLabel: "Explore Sketchbooks & Paper",
      quote: "Cheap paper fights your hand on every stroke; honest cotton paper makes beginner paint look like gallery work.",
      sections: [
        {
          heading: "Where wood pulp fails—and cotton quietly wins",
          paragraphs: [
            "Most everyday notebooks are milled from short wood-pulp cellulose. Wood pulp naturally contains traces of lignin (the substance that makes tree trunks rigid), which yellows over years and swells rapidly when soaked. Lay two wet watercolour washes over wood pulp and the surface fibres lift into fuzzy grey pills.",
            "Cotton linters—the fine, silky fibres harvested around cotton seeds—are almost pure cellulose with zero lignin. Traditional cylinder-mould mills in Europe, India, and Japan interlock those long fibres in random directions so a 300 gsm sheet expands evenly, stays flat, and survives centuries without browning."
          ]
        },
        {
          heading: "The secret ingredient nobody mentions: sizing",
          paragraphs: [
            "Raw cotton absorbs water like a bath towel—which would turn crisp strokes into uncontrollable blots. Papermakers solve this with 'sizing' (plant starch or vegan gelatine mixed both inside the vat and across the sheet's surface). Good internal sizing slows water absorption by several precious minutes, giving you time to soften edges, lift highlights with a clean damp brush, and glaze luminous layers without disturbing the paint underneath."
          ]
        },
        {
          heading: "How to read surface textures in ten seconds",
          paragraphs: [
            "Hot-pressed paper is ironed between heated rollers until satin-smooth—ideal for fineliner botanical work, calligraphy, and sharp coloured-pencil detail. Cold-pressed (also called 'Not') carries gentle dimples that catch granulation and suit 90% of painters. Rough paper offers deep valleys where dry-brush strokes break naturally into sparkling light."
          ]
        }
      ],
      takeaways: [
        "If you have Tk. 1,500 to upgrade your watercolour setup, spend 65% of it on 300 gsm cotton paper before buying pricier paint.",
        "Always check for 'Acid-Free' and '100% Cotton'—even a 25% cotton blend behaves noticeably closer to wood pulp under heavy glazing.",
        "For pen & ink sketching without heavy washes, 140–160 gsm hot-pressed paper preserves felt tips and prevents feathering."
      ]
    },

    "gansai-kyoto": {
      id: "gansai-kyoto",
      kicker: "Origin Study · Watercolour Chemistry · 6 min read",
      title: "Kyoto Gansai vs. Western watercolour pans: why Japanese pigment cakes feel like silk.",
      dek: "Born from Nara ink-stick studios in 1902, Kuretake’s Gansai Tambi pans follow a completely different aesthetic philosophy than European tubes.",
      img: "assets/img/products/gansai-tambi-48.jpg",
      alt: "Kuretake Gansai Tambi Japanese watercolour box with botanical lid.",
      shopHref: "collection.html?cat=painting",
      shopLabel: "Browse Painting Shelf",
      quote: "Western watercolour prizes transparent glass; Japanese Gansai prizes the quiet glow of hand-dyed silk.",
      sections: [
        {
          heading: "From sumi ink makers to Nihonga painting",
          paragraphs: [
            "Kuretake began in Nara, Japan in 1902 crafting traditional sumi carbon ink sticks. When they formulated Gansai ('mineral-style face paint'), they kept traditional Japanese calligraphy brushes in mind—wide, soft goat- and weasel-hair brushes that sweep broad, confident strokes across absorbent washi paper.",
            "That explains why every Gansai pan is twice the size of a Western half-pan. You never have to dig a tiny brush into a cramped well; a flat wash brush glides straight across the tray."
          ]
        },
        {
          heading: "Why demand stays intense among modern illustrators",
          paragraphs: [
            "Western watercolours use gum arabic as a binder and stay deliberately transparent so white paper shines through. Gansai uses a subtle starch-and-sweetener binder that rewets almost instantaneously and carries higher opacity. Thinned with plenty of water, it behaves like classic watercolour; used thick ('butter consistency'), it covers like velvety gouache—and the metallic gold and mica pans glow vividly even over deep black cardstock."
          ]
        }
      ],
      takeaways: [
        "Mist your Gansai pans lightly with clean water 60 seconds before painting—they bloom into cream immediately.",
        "Avoid stacking heavy dark glazes while wet, as the fast-rewetting binder can lift lower layers unless laid with a gentle touch.",
        "Ideal for botanical greeting cards, comic flat washes, calligraphy accents, and sketchbook studies."
      ]
    },

    "polychromos-core": {
      id: "polychromos-core",
      kicker: "Origins & Demand · Coloured Pencils · 7 min read",
      title: "Oil-core vs. wax-core coloured pencils: why Nuremberg’s Polychromos commands lifelong loyalty.",
      dek: "First launched in 1908 by Faber-Castell in Stein near Nuremberg, an oil-based pigment core solves the single biggest frustration in coloured pencil art.",
      img: "assets/img/products/polychromos-set.jpg",
      alt: "Faber-Castell Polychromos 120 wooden chest arranged in chromatic rows.",
      shopHref: "collection.html?cat=sketching",
      shopLabel: "Explore Pencils & Sketching",
      quote: "Wax bloom clouds a finished drawing months after you frame it; oil-bound pigment stays crisp for decades.",
      sections: [
        {
          heading: "The chemistry behind 'wax bloom'",
          paragraphs: [
            "Every coloured pencil combines dry pigment with a binder. Most student and soft-core pencils rely heavily on paraffin or beeswax. Wax feels buttery on the first pass, which is why beginners enjoy it—but after three or four layers, excess wax migrates to the surface as a hazy whitish film known as 'wax bloom,' dulling your deepest shadows.",
            "In 1908, Faber-Castell engineered Polychromos ('many colours') using vegetable oil binders instead of heavy wax. The core holds a razor-fine tip without crumbling, resists smudging, and lets illustrators build twelve translucent colour glazes without ever clogging the paper's grain."
          ]
        },
        {
          heading: "Why you should start with 12–24 pencils, not 120",
          paragraphs: [
            "Huge collector chests look breathtaking on a studio shelf, yet master botanical and portrait artists rarely touch more than twenty shades per piece. Because oil cores layer cleanly like watercolour glazes, layering Ultramarine over Burnt Ochre yields richer, livelier neutrals than any pre-mixed grey pencil straight from a tin."
          ]
        }
      ],
      takeaways: [
        "Keep a light touch on your first five layers—let paper tooth catch pigment gradually before burnishing.",
        "Use a gentle rotary or steel-blade sharpener; oil-core leads are bonded lengthwise to the cedar casing to prevent hidden breakage.",
        "Pair oil-core pencils with medium-tooth 160–250 gsm Bristol or hot-pressed cotton paper for effortless layering."
      ]
    },

    "lamy-heidelberg": {
      id: "lamy-heidelberg",
      kicker: "Design History · Everyday Ink · 5 min read",
      title: "Designed for German schoolchildren in 1980: why architects still swear by the Lamy Safari.",
      dek: "Wolfgang Fabian’s moulded grip and brass-wire clip broke every rule of luxury pen making—and created the world’s most dependable daily sketching pen.",
      img: "assets/img/products/lamy-pen.jpg",
      alt: "Matte black Lamy Safari fountain pen nib resting on handwritten cream linen paper.",
      shopHref: "collection.html?cat=pens",
      shopLabel: "Shop Pens & Markers",
      quote: "A fountain pen asks zero downward pressure from your fingers—which is why your hand stops cramping after page three.",
      sections: [
        {
          heading: "Bauhaus pragmatism in ABS plastic",
          paragraphs: [
            "In 1980, Heidelberg penmaker Lamy partnered with industrial designer Wolfgang Fabian to solve a simple classroom problem: students gripped heavy brass pens too tightly and dropped them constantly. Fabian chose tough ABS plastic—the exact material used in Lego bricks—sculpted subtle recessed facets into the grip to align thumb and forefinger naturally, and cut a small ink-window slot straight through the barrel so you never run dry mid-sentence."
          ]
        },
        {
          heading: "Why urban sketchers and writers obsess over it",
          paragraphs: [
            "Ballpoint pens require thick paste ink and downward force to roll the ball, which fatigues your wrist and produces stiff, tense strokes. A fountain pen feeds liquid ink by capillary action the instant steel meets paper. Better still, Lamy’s stainless-steel nibs slide right off the feed—letting you swap from an Extra-Fine (EF) sketching tip to a 1.1 mm calligraphy stub in five seconds without buying a second pen."
          ]
        }
      ],
      takeaways: [
        "Flush a new fountain pen with lukewarm water before its first ink fill to rinse away microscopic factory oils.",
        "Pair with 100–120 gsm smooth fountain-friendly paper so lines stay razor-crisp with zero feathering.",
        "Load waterproof carbon pigment ink in a converter if you plan to paint watercolour over your sketches."
      ]
    },

    "soft-pastel-science": {
      id: "soft-pastel-science",
      kicker: "Material Science · Dry Pigment · 6 min read",
      title: "Inside a stick of handmade soft pastel: pure pigment, minimal binder, and why toothy paper is half the secret.",
      dek: "Pastel is the closest medium to painting with raw powdered earth—no drying time, no brush rinsing, and colour saturation oil paint can barely match.",
      img: "assets/img/products/mamut-soft-pastels.jpg",
      alt: "Handmade soft pastel sticks swatched across textured paper in slate blue shades.",
      shopHref: "collection.html?cat=painting",
      shopLabel: "Explore Pastels & Painting",
      quote: "A soft pastel does not sit on top of paper like paint—it locks mechanically into thousands of microscopic paper valleys.",
      sections: [
        {
          heading: "Why handmade sticks feel completely different from chalk",
          paragraphs: [
            "Inexpensive classroom pastels contain up to 60% white calcium-carbonate filler and heavy gum binder so machines can extrude them rapidly without snapping. That filler leaves colours dusty and chalky. Small-batch handmade pastels flip the recipe: up to 90% pure finely ground pigment bound with just enough gum tragacanth to hold shape when rolled gently by hand.",
            "The result feels closer to cool velvet than chalk—touching the paper deposits luminous, light-scattering colour with virtually zero friction."
          ]
        },
        {
          heading: "Pairing tooth, layering, and keeping colours clean",
          paragraphs: [
            "Because soft pastel relies on friction, smooth printer paper fills up after a single pass. Always reach for sanded, velour, or textured cotton pastel paper (160 gsm+). Work from harder pastels in your early blocking stage to your softest, creamiest sticks for final highlights—and resist the urge to smear everything with your finger, which flattens light and dulls vibrancy."
          ]
        }
      ],
      takeaways: [
        "Layer lighter strokes using the broad side of a broken 3 cm stick before refining edges with its corner.",
        "Tap excess pastel dust vertically into a folded scrap sheet rather than blowing across the page.",
        "Interleave finished pastel pages with glassine or translucent vellum sheets so neighbouring pages never transfer."
      ]
    },

    "palette-knife-edge": {
      id: "palette-knife-edge",
      kicker: "Technique Tutorial · Impasto & Mixing · 5 min read",
      title: "Put down the brush for one weekend: painting fearless edges with three steel palette knives.",
      dek: "Switching to a flexible tapered steel blade breaks timid over-blending habits and teaches decisive colour placement faster than any brush.",
      img: "assets/img/products/palette-knives.jpg",
      alt: "Three numbered wooden-handle steel Rosa Studio palette knives on canvas.",
      shopHref: "collection.html?cat=painting",
      shopLabel: "Shop Painting Tools",
      quote: "A palette knife refuses to let you fuss over tiny details—it forces you to see broad planes of light.",
      sections: [
        {
          heading: "Why every painter needs a knife even if they only paint with brushes",
          paragraphs: [
            "Mixing thick acrylic or oil colours with a brush drives pigment deep into the metal ferrule, splitting bristles and wasting a third of your paint inside the hairs. A flexible steel mixing knife blends cleaner, brighter colours in half the time and wipes spotless on a cotton rag in two seconds—zero water, zero solvent."
          ]
        },
        {
          heading: "Three blades, three distinct marks",
          paragraphs: [
            "A broad trowel blade (#03) sweeps flat skies and mixes generous puddles cleanly. A slender diamond blade (#12) lays crisp architectural roofs, table edges, and sharp horizon lines by dragging paint off the thin side edge. A small pointed tip (#15) drops bright impasto highlights onto water ripples or floral petals without disturbing the wet layer underneath."
          ]
        }
      ],
      takeaways: [
        "Hold the cranked neck parallel to the canvas at a shallow 15° angle—dragging steep scrapes paint back off.",
        "Wipe the blade clean between every single colour pick-up to keep hues jewel-bright instead of muddy.",
        "Try one 20-minute still-life study using ONLY your #12 knife to cure over-rendering."
      ]
    },

    "jeju-mineral-crayons": {
      id: "jeju-mineral-crayons",
      kicker: "Origins & Demand · Jeju Island Craft · 6 min read",
      title: "Volcanic earth & natural wax: why Jeju’s pebble mineral crayons captivated modern sketchbooks.",
      dek: "Inspired by the porous basalt stones and muted coastal palette of Jeju Island, hand-poured mineral wax blocks bring tactile honesty back to drawing.",
      img: "assets/img/products/stone-mineral-crayons.jpg",
      alt: "Pebble-shaped handmade mineral wax crayons from Jeju Island nestled in a white gift tray.",
      shopHref: "collection.html?cat=painting",
      shopLabel: "Explore Painting & Pastels",
      quote: "A sharp stick pushes you toward outlines; a pebble block invites you to draw with whole patches of weather and light.",
      sections: [
        {
          heading: "Shaped by volcanic stone and coastal colour",
          paragraphs: [
            "Conventional crayons are cast as slender cylinders designed for a tight schoolroom grip. Makers on South Korea’s Jeju Island reimagined the medium as faceted mineral stones modelled after the island’s weathered basalt, moss, red volcanic clay (Song Yi), and sea-mist hues.",
            "Because there is no wrapper to peel and no fragile wooden point to snap in transit, every corner, curved ridge, and flat base becomes a usable drawing edge—from thin hairline marks to wide atmospheric sky sweeps."
          ]
        },
        {
          heading: "Why artists reach for mineral wax blocks on the move",
          paragraphs: [
            "Formulated with natural beeswax and plant oils alongside rich earth pigments, mineral blocks stay virtually crumb-free and leave zero dusty residue across opposing sketchbook pages. Unlike oil pastels that smear for days, mineral wax sets into a soft satin film immediately—making them effortless companions for café journaling, outdoor colour thumbnails, and mixed-media collage layering."
          ]
        }
      ],
      takeaways: [
        "Hold the broad flat underside to block skies and ground planes in under ten seconds, then tilt onto a crisp corner for branches and roofs.",
        "Layer translucent ink washes straight over wax blocks—the water beads off the wax, creating crisp resist textures effortlessly.",
        "Rub lightly with a scrap of textured cloth to buff finished areas into a quiet ceramic-like sheen."
      ]
    },

    "zebra-mildliner-calm": {
      id: "zebra-mildliner-calm",
      kicker: "Design & Demand · Tokyo Stationery Lab · 5 min read",
      title: "How Tokyo’s Zebra Mildliner quietly ended the era of harsh neon highlighters.",
      dek: "By cooling bright pigments with subtle drops of grey and beige, Japanese ink engineers solved visual glare and redefined modern study desks.",
      img: "assets/img/products/moleskine-mildliner-study-kit.jpg",
      alt: "Japanese Zebra Mildliner pastel packs beside stitch-bound Moleskine Cahier journals and pastel memo pads.",
      shopHref: "collection.html?cat=pens",
      shopLabel: "Shop Pens & Markers",
      quote: "A good highlighter should lower the temperature of a busy page—not shout louder than the sentence you wanted to remember.",
      sections: [
        {
          heading: "Why neon fluorescent ink exhausts the eye",
          paragraphs: [
            "Classic 1970s yellow and pink highlighters rely on optical brightening dyes engineered to bounce maximum glare back toward your retina. On a single line they draw quick focus; across a dense textbook spread or journal calendar, competing neon bars create high-contrast visual noise that makes rereading harder rather than calmer.",
            "In 2009, Tokyo penmaker Zebra asked a simple question: what if highlighters whispered instead of shouted? By muting water-based pigment inks with whisper-soft grey, sage, dusty rose, and warm oat undertones, the Mildliner highlighted clearly while preserving natural ink legibility."
          ]
        },
        {
          heading: "The dual-tip workflow that built a worldwide following",
          paragraphs: [
            "Pairing a 4 mm chisel blade with a 1.0–1.4 mm bullet tip turned one marker into both a soft wash bar and a margin-heading pen. Combined with stitch-bound notebooks (like 100–120 gsm Cahiers), Mildliners behave almost like portable dry watercolours—ideal for quick tonal shading in urban sketches, weekly habit trackers, and low-bleed annotation."
          ]
        }
      ],
      takeaways: [
        "Highlight AFTER your gel or fountain pen ink dries for 10 seconds to keep edges spotless with zero grey dragging.",
        "Assign only two muted shades per spread (one neutral warm grey, one accent) for editorial-looking study notes.",
        "Test layering a light Mildliner pass over simple pencil sketches for instant depth without carrying a water cup."
      ]
    },

    "subtractive-eraser-light": {
      id: "subtractive-eraser-light",
      kicker: "Skill Tutorial · Graphite Technique · 6 min read",
      title: "Subtractive drawing: carving hair, mist, and reflected light with a 2.3 mm precision eraser.",
      dek: "Most beginners only reach for an eraser when something goes wrong. Experienced draughtsmen treat it as their brightest white brush.",
      img: "assets/img/products/mechanical-pencils.jpg",
      alt: "Pair of Tombow MONO Zero precision 2.3 mm round and rectangular elastomer erasers.",
      shopHref: "collection.html?cat=sketching",
      shopLabel: "Explore Sketching Tools",
      quote: "Once you lay down a calm mid-tone wash of graphite, drawing light becomes faster and more expressive than drawing shadow.",
      sections: [
        {
          heading: "Why toning the paper first unlocks instant realism",
          paragraphs: [
            "Starting on blazing white paper tricks beginners into under-shading—every mark feels too dark against the empty expanse. Instead, shade the background area gently with the broad side of a 2B pencil and soften it with a clean paper tissue until your page rests at a peaceful silver-grey."
          ]
        },
        {
          heading: "Precision carving with a 2.3 mm elastomer tip",
          paragraphs: [
            "A chunky rectangular block eraser lifts huge clouds, not eyelashes, glass rims, or single stray hairs. Slim metal-sleeved elastomer erasers (2.3 mm round or 2.5 × 5 mm flat rectangle) trim cleanly with a pocket blade so the edge stays razor crisp—letting you pull sharp specular sparks out of eyes, dew drops, sunlit grass blades, and metallic reflections in one effortless flick."
          ]
        }
      ],
      takeaways: [
        "Clean the elastomer tip every 4–5 strokes by tapping it gently against clean scrap paper so it never smears graphite back onto highlights.",
        "Use the flat rectangular tip turned sideways to slice sharp sunlit architectural edges and window frames.",
        "Try one 15-minute teacup study starting from a mid-grey toned square—you will never look at erasers the same way again."
      ]
    },

    "stretching-kraft-tape": {
      id: "stretching-kraft-tape",
      kicker: "Studio Tutorial · Wet-Media Prep · 5 min read",
      title: "Drum-tight washes: the traditional gummed kraft tape method for stretching wet sheets flat.",
      dek: "If your watercolour skies pool into dark valleys inside buckling paper waves, thirty seconds of water-activated framing tape will change your painting life.",
      img: "assets/img/products/kraft-tape.jpg",
      alt: "Three rolls of natural brown water-activated gummed kraft framing and stretching tape on wood.",
      shopHref: "collection.html?cat=craft-tools",
      shopLabel: "Shop Craft Tools",
      quote: "A sheet stretched under wet kraft tape shrinks evenly into tension—drying flat as a drum head after the heaviest sky wash.",
      sections: [
        {
          heading: "Why ordinary masking tape fails mid-wash",
          paragraphs: [
            "Cellulose paper fibres expand outward when wet and shrink back tight as they dry. Pressure-sensitive masking tape fights that pull with rubber adhesive designed for dry walls—so the moment water seeps under the rim, masking tape curls away, leaving warped hills where pigment collects unevenly."
          ]
        },
        {
          heading: "The five-step traditional board stretch",
          paragraphs: [
            "First, cut four strips of brown water-activated gummed kraft tape slightly longer than each side of your sheet. Soak or sponge your heavyweight paper briefly (1–2 minutes until limp) and lay it flat onto a clean sealed wooden board.",
            "Moisten the glossy starch side of each kraft strip with a damp sponge and seal all four borders half on the paper, half on the wood. As both paper and kraft tape dry horizontally over 20–30 minutes, they tighten simultaneously—locking the sheet completely flat through every wash."
          ]
        }
      ],
      takeaways: [
        "Always let stretched paper dry flat away from direct hairdryer heat or harsh sun so glue bonds evenly around all four edges.",
        "When the painting is finished and bone dry, slice cleanly inside the brown border with a metal ruler and craft blade for a crisp frameable margin.",
        "For quick light sketchbook washes (under 15% wet coverage), low-tack masking tape still works neatly without leaving permanent borders."
      ]
    },

    "graphite-kiln-ratios": {
      id: "graphite-kiln-ratios",
      kicker: "Material Science · Core Chemistry · 6 min read",
      title: "From 2H silver to 12B velvet: inside the Conté kiln formula that governs shine and tonal depth.",
      dek: "Why heavy 6B graphite turns metallic and glossy under desk lamps, and how understanding Nicolas-Jacques Conté’s 1795 clay-and-carbon blend fixes it.",
      img: "assets/img/products/kasimir-graphite-14.jpg",
      alt: "Close-up row of matte black graded artist graphite pencils stamped from 2H through 12B.",
      shopHref: "collection.html?cat=sketching",
      shopLabel: "Explore Pencils & Sketching",
      quote: "The darkness of a pencil line isn’t only about how hard you press—it’s baked into the ratio of clay and graphite inside the kiln.",
      sections: [
        {
          heading: "A 1795 wartime recipe still used in every artist studio",
          paragraphs: [
            "When trade blockades cut France off from pure English graphite mines in 1795, inventor Nicolas-Jacques Conté crushed impure graphite powder, blended it with refined kaolin clay and water, pressed the paste into slender rods, and fired them in a kiln. More clay fired harder and paler (the 'H' grades); more graphite stayed softer and blacker (the 'B' grades)."
          ]
        },
        {
          heading: "Solving the dreaded 'graphite sheen' in dark shadows",
          paragraphs: [
            "Because pure graphite consists of flat, microscopic carbon platelets, pressing heavily with a 6B or 8B aligns those plates flat like tiny mirrors—bouncing bright lamp glare back at your eyes and turning rich shadows into shiny silver. Working progressively from HB to 2B to 4B fills paper texture gradually without crushing the tooth, and switching to matte carbon/black-charcoal blends (such as 10B–12B matte cores) restores true velvet light-absorbing blacks."
          ]
        }
      ],
      takeaways: [
        "Build deep tones in three gentle angled passes instead of one heavy crushing stroke.",
        "Rotate your pencil slowly between your fingers every minute so the tip wears into a consistent wedge rather than flattening unevenly.",
        "Check finished graphite studies under indirect daylight before fixing with a light matte workable spray."
      ]
    },

    "twenty-min-habit": {
      id: "twenty-min-habit",
      kicker: "Daily Practice · Creative Ritual · 5 min read",
      title: "The twenty-minute evening studio: how small, imperfect pages outperform weekend marathons.",
      dek: "Most sketchbooks stay empty not from lack of talent, but from waiting for a mythical three-hour Sunday afternoon.",
      img: "assets/img/products/ink-bookmarks.jpg",
      alt: "Open cream notebook with four misty indigo ink-wash mountain bookmarks.",
      shopHref: "collection.html?cat=notebooks",
      shopLabel: "Explore Notebooks & Journals",
      quote: "Twenty unhurried minutes five evenings a week builds more skill in a month than a single frustrated Sunday.",
      sections: [
        {
          heading: "Break the 'precious first page' curse immediately",
          paragraphs: [
            "A crisp, linen-bound journal feels too pristine to ruin—so it gathers dust while your skills stall. Try the studio rule: skip page one completely (save it as a title page later) and use page two for messy pen swatches, ink tests, and crooked warm-up boxes. Once a book has one imperfect page inside it, the spell of perfectionism breaks for good."
          ]
        },
        {
          heading: "A three-part evening spread you can copy tonight",
          paragraphs: [
            "Divide a single A5 page gently with a 2H pencil into three quiet zones: top-left for one tiny 5-minute observational sketch of something on your table (a tea cup, keys, a mango leaf); top-right for three colour swatches mixed from whatever is in front of you; bottom half for six lines of honest handwritten reflection on your day. Zero pressure to make a masterpiece—just showing up for twenty calm minutes."
          ]
        }
      ],
      takeaways: [
        "Keep ONE notebook and ONE favourite pen permanently open on your desk—reducing setup friction to 3 seconds doubles consistency.",
        "Date every page quietly in the top corner; flipping back three months later reveals progress you never felt week to week.",
        "Stop while you still feel a spark of energy so sitting down tomorrow feels inviting rather than exhausting."
      ]
    }
  };

  /* ---------------------------------------------------------
     2. Provenance & Demand Dossier Data (5 Unique Specimens)
     --------------------------------------------------------- */
  const SPECIMENS = {
    gansai: {
      img: "assets/img/products/gansai-tambi-48.jpg",
      alt: "Kuretake Gansai Tambi Japanese watercolour trays in a traditional botanical-printed wooden box.",
      origin: "Nara & Kyoto, Japan · Traditional Nihonga lineage",
      tag: "Origin Study · Watercolour Chemistry",
      title: "Kuretake Gansai Tambi — Silk-Finish Japanese Pans",
      where: "Developed by Kuretake in Nara, Japan, descending from sumi ink-stick making and traditional Nihonga mineral pigments formulated for soft calligraphy brushes rather than stiff bristles.",
      why: "Unlike Western gum-arabic pans that stay strictly transparent, Gansai dissolves immediately on wet contact and dries with a rich, velvety sheen—even on toned or dark paper.",
      value: "Oversized pans let wide wash brushes load in one sweep, giving illustrators bold flat colour without scrubbing delicate paper fibres.",
      specs: [
        { label: "Binder", value: "Plant starch & honey" },
        { label: "Signature", value: "Instant rewet, satin sheen" },
        { label: "Pair with", value: "Washi or 300 gsm cotton" }
      ],
      articleId: "gansai-kyoto",
      shopHref: "collection.html?cat=painting",
      shopLabel: "View in Painting shelf →"
    },
    polychromos: {
      img: "assets/img/products/polychromos-set.jpg",
      alt: "Faber-Castell Polychromos 120 wooden chest displaying chromatic rows of oil-based pencils.",
      origin: "Stein, Nuremberg, Germany · Crafted since 1908",
      tag: "Origin Study · Oil-Bound Pigment Core",
      title: "Faber-Castell Polychromos — Zero Wax-Bloom Layering",
      where: "Milled in Stein near Nuremberg—one of the oldest pencil workshops on earth (founded 1761)—bonding high-lightfast pigments in vegetable oil rather than paraffin wax.",
      why: "Artists wait years for Polychromos because oil cores never develop milky 'wax bloom,' resist smudging, and hold a needle-sharp tip through ten translucent layers.",
      value: "Lets botanical, portrait, and architectural artists blend subtle skin tones and crisp edges cleanly without pressing hard or grooving the paper.",
      specs: [
        { label: "Binder", value: "Vegetable-oil pigment core" },
        { label: "Signature", value: "Zero wax bloom, crisp tip" },
        { label: "Pair with", value: "160–250 gsm Bristol / cotton" }
      ],
      articleId: "polychromos-core",
      shopHref: "collection.html?cat=sketching",
      shopLabel: "View in Pencils & Sketching →"
    },
    lamy: {
      img: "assets/img/products/lamy-pen.jpg",
      alt: "Matte black Lamy Safari fountain pen nib resting on handwritten cream linen paper.",
      origin: "Heidelberg, Germany · Designed by Wolfgang Fabian, 1980",
      tag: "Design History · Everyday Ergonomics",
      title: "Lamy Safari — The Bauhaus Sketching & Writing Icon",
      where: "Created in Heidelberg in 1980 as a nearly indestructible classroom fountain pen using Lego-grade ABS polymer, a moulded triangular grip, and an instant-read ink window.",
      why: "Zero-pressure capillary ink flow relieves hand fatigue during long journaling sessions, while slide-off steel nibs let one barrel switch from Extra-Fine sketching to calligraphy in seconds.",
      value: "A refillable converter replaces dozens of disposable plastic pens over its lifetime and unlocks hundreds of archival and coloured bottled inks.",
      specs: [
        { label: "Body & Nib", value: "ABS polymer · Swappable steel" },
        { label: "Signature", value: "Zero-pressure ink flow" },
        { label: "Pair with", value: "100–120 gsm satin journal" }
      ],
      articleId: "lamy-heidelberg",
      shopHref: "collection.html?cat=pens",
      shopLabel: "View in Pens & Markers →"
    },
    pastels: {
      img: "assets/img/products/mamut-soft-pastels.jpg",
      alt: "Handmade soft pastel sticks swatched across textured paper in cool cerulean and slate shades.",
      origin: "Small-Batch Artisan Pigment Mills · Hand-Rolled",
      tag: "Material Science · High-Pigment Dry Media",
      title: "Handmade Soft Pastels — Pure Velvet Colour",
      where: "Hand-mixed in small batches using finely ground mineral and organic pigments bound with minimal gum tragacanth, air-dried gently instead of forced through high-pressure steel extruders.",
      why: "Carry up to 90% pure pigment with negligible chalk filler, so strokes glide effortlessly across textured paper and reflect light with extraordinary luminosity.",
      value: "Zero drying wait, zero brush washing—ideal for expressive atmospheric skies, colour-study thumbnails, and bold tonal blocking.",
      specs: [
        { label: "Composition", value: "~90% pure ground pigment" },
        { label: "Signature", value: "Velvet glide, zero dry time" },
        { label: "Pair with", value: "Toothy / sanded pastel paper" }
      ],
      articleId: "soft-pastel-science",
      shopHref: "collection.html?cat=painting",
      shopLabel: "View in Painting shelf →"
    },
    knives: {
      img: "assets/img/products/palette-knives.jpg",
      alt: "Three numbered wooden-handle steel Rosa Studio palette knives on canvas.",
      origin: "Forged Spring-Steel Studio Blades · Tapered Temper",
      tag: "Craft Tool · Texture & Clean Mixing",
      title: "Tapered Steel Palette Knives — Fearless Planes & Edges",
      where: "Forged from single-piece tempered spring steel with an offset cranked neck that lifts your knuckles cleanly above wet paint while flexing smoothly under wrist pressure.",
      why: "Preserves expensive brushes by handling all heavy palette mixing, wipes spotless in two seconds on a cloth, and builds crisp sculptural impasto ridges brushes simply cannot mimic.",
      value: "Teaches beginners to paint in confident, simplified shapes of light and shadow instead of endlessly over-blending.",
      specs: [
        { label: "Blade", value: "Tempered offset spring steel" },
        { label: "Signature", value: "2-second wipe, crisp edges" },
        { label: "Pair with", value: "Heavy acrylic or oil paint" }
      ],
      articleId: "palette-knife-edge",
      shopHref: "collection.html?cat=painting",
      shopLabel: "View in Painting shelf →"
    }
  };

  /* ---------------------------------------------------------
     3. Interactive Decoder Data (GSM Meters, Nibs, Graphite)
     --------------------------------------------------------- */
  const GSM_DATA = {
    "80": {
      title: "80 gsm — Everyday Draft & Copy Sheet",
      desc: "Light, thin, and economical for rapid thumbnail ideas, pencil warm-ups, and ballpoint notes. Wet ink or alcohol markers will ghost or bleed straight through to the reverse side.",
      tip: "Great for loose blind-contour drills or pencil planning—never judge your marker or fountain pen performance on 80 gsm office paper.",
      meters: [
        { label: "Fountain & Dip Ink", rating: "Low (ghosts)", pct: 32 },
        { label: "Watercolour Glazing", rating: "Not suited", pct: 12 },
        { label: "Brush & Alcohol Markers", rating: "Bleeds through", pct: 18 },
        { label: "Eraser & Layering", rating: "Light pressure", pct: 42 }
      ]
    },
    "120": {
      title: "120 gsm — The Sweet Spot for Daily Journals",
      desc: "Substantial enough to feel calm and opaque beneath fountain pens, gel pens, fineliners, and light mildliner highlights without turning a 160-page notebook into a heavy brick.",
      tip: "Look for 100–120 gsm ivory cream paper for bullet journals and daily handwriting—easier on the eyes under desk lamps than harsh bleached white.",
      meters: [
        { label: "Fountain & Dip Ink", rating: "Excellent", pct: 90 },
        { label: "Watercolour Glazing", rating: "Dry tint only", pct: 34 },
        { label: "Brush & Alcohol Markers", rating: "Water-based OK", pct: 68 },
        { label: "Eraser & Layering", rating: "Reliable", pct: 74 }
      ]
    },
    "160": {
      title: "160 gsm — Mixed-Media & Sketchbook Heavyweight",
      desc: "A versatile studio workhorse. Absorbs layered coloured pencils, charcoal, ink washes, brush pens, and dry gouache without bleeding through to the next spread.",
      tip: "Choose 160 gsm if you want one single travel sketchbook that handles morning coffee sketches, pasted tickets, and light colour accents.",
      meters: [
        { label: "Fountain & Dip Ink", rating: "Crisp & opaque", pct: 92 },
        { label: "Watercolour Glazing", rating: "1–2 light washes", pct: 64 },
        { label: "Brush & Alcohol Markers", rating: "Minimal ghost", pct: 84 },
        { label: "Eraser & Layering", rating: "Strong tooth", pct: 88 }
      ]
    },
    "300": {
      title: "300 gsm — Cold-Pressed Cotton Watercolour Rag",
      desc: "The gold standard for wet media. Thick enough to absorb multiple washes without curling into waves, with subtle valleys ('tooth') that trap pigment granulation beautifully.",
      tip: "Look for 'acid-free' and '100% cotton' on the belly band—wood-pulp 300 gsm stays stiff, but dries faster and lifts unevenly.",
      meters: [
        { label: "Fountain & Dip Ink", rating: "Zero bleed", pct: 96 },
        { label: "Watercolour Glazing", rating: "6+ rich glazes", pct: 100 },
        { label: "Brush & Alcohol Markers", rating: "Heavy-duty", pct: 92 },
        { label: "Eraser & Layering", rating: "Built to scrub", pct: 98 }
      ]
    }
  };

  const NIB_DATA = {
    "0.05": {
      title: "0.05 mm — Needle Tip",
      note: "Hold almost upright with feather pressure. Ideal for eyelashes, distant rooftops, and delicate botanical veins—pressing hard bends the ultra-fine nylon tip.",
      pair: "Best paper: Hot-pressed smooth Bristol or 120 gsm satin journal"
    },
    "0.1": {
      title: "0.1 mm — Fine Technical Hatch",
      note: "Perfect for subtle parallel cross-hatching, quiet margin dates, and secondary shadow tones that recede behind your main contour lines.",
      pair: "Best paper: 120–160 gsm smooth sketchbook sheet"
    },
    "0.2": {
      title: "0.2 mm — Urban Sketching Favourite",
      note: "The most balanced everyday drawing nib. Fine enough for window mullions and foliage, yet sturdy enough to survive smooth-to-medium sketchbook paper.",
      pair: "Best paper: 160 gsm mixed-media or hot-pressed cotton pad"
    },
    "0.3": {
      title: "0.3 mm — All-Round Ink & Journaling",
      note: "Comfortable for both expressive handwriting and crisp comic-style outlines. If you only pack one waterproof fineliner, carry a 0.3 mm.",
      pair: "Best paper: 100–160 gsm daily journal or dot-grid pad"
    },
    "0.5": {
      title: "0.5 mm — Foreground Weight & Accent",
      note: "Use selectively on the nearest edges of objects and underside cast shadows to lift subjects off the page with immediate architectural depth.",
      pair: "Best paper: Smooth or cold-pressed cotton (under washes)"
    },
    "0.8": {
      title: "0.8 mm — Bold Framing & Solid Blacks",
      note: "Draws confident panel borders, deep window interiors, and dark graphic accents without wearing down your finer nibs.",
      pair: "Best paper: 120 gsm+ matte archival drawing paper"
    }
  };

  const GRAPHITE_DATA = {
    "2H": {
      title: "2H — Architectural Under-Grid",
      desc: "High clay content leaves a clean, pale silver line that stays sharp for ages and erases almost invisibly—ideal for perspective guidelines and watercolour underdrawings.",
      pair: "Hot-pressed smooth cotton or Bristol board + kneaded putty eraser."
    },
    "HB": {
      title: "HB — Balanced Everyday Writing & Light Sketch",
      desc: "Sits right at the midpoint of the graphite scale. Reliable for margin notes, crisp lettering drafts, and clean light contour studies.",
      pair: "100–120 gsm cream notebook + fine steel single-hole sharpener."
    },
    "2B": {
      title: "2B — The Studio Workhorse",
      desc: "Soft enough to glide smoothly without denting paper grain, yet crisp enough to hold a point for five minutes of sketching. If you carry only one pencil in your pocket, make it a 2B.",
      pair: "120–160 gsm medium-tooth sketch paper + soft Japanese PVC block eraser for clean lifting."
    },
    "4B": {
      title: "4B — Expressive Mid-Shadows & Shading",
      desc: "Rich, silky graphite laydown that transitions effortlessly from soft silver halftones to confident dark folds with simple wrist tilt.",
      pair: "160 gsm cold-pressed sketch pad + paper blending stump for soft edges."
    },
    "6B": {
      title: "6B — Deep Value Anchors",
      desc: "High graphite ratio lays velvety dark shadows in a single gentle pass—essential for creating three-value thumbnail contrast without pressing hard.",
      pair: "Medium-tooth rag paper + 2.3 mm elastomer eraser to carve bright highlights."
    },
    "8B": {
      title: "8B — Near-Charcoal Velvet Black",
      desc: "Ultra-soft core reserved for dramatic cast shadows, pupils, and focal dark accents. Keep a kneaded eraser close to lift crisp reflected light.",
      pair: "Toothy cotton drawing sheet + light matte workable fixative spray."
    }
  };

  /* ---------------------------------------------------------
     4. Local State Helpers (Saved Reading List & Practised Drills)
     --------------------------------------------------------- */
  function readJsonSet(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch (_) {
      return new Set();
    }
  }

  function writeJsonSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (_) {}
  }

  const savedSet = readJsonSet(STORAGE_SAVED);
  const drillsSet = readJsonSet(STORAGE_DRILLS);

  function syncSavedUI() {
    const countEl = $("[data-saved-count]");
    if (countEl) countEl.textContent = String(savedSet.size);

    $$("[data-bookmark]").forEach((btn) => {
      const id = btn.dataset.bookmark;
      const isSaved = savedSet.has(id);
      btn.classList.toggle("is-saved", isSaved);
      btn.setAttribute("aria-pressed", String(isSaved));
      const label = btn.querySelector("span");
      if (label) label.textContent = isSaved ? "Saved" : "Save";
    });

    const readerBm = $("[data-reader-bookmark]");
    if (readerBm && readerBm.dataset.currentId) {
      const isSaved = savedSet.has(readerBm.dataset.currentId);
      readerBm.classList.toggle("is-saved", isSaved);
      readerBm.setAttribute("aria-pressed", String(isSaved));
      const label = readerBm.querySelector("span");
      if (label) label.textContent = isSaved ? "Saved" : "Save";
    }
  }

  function toggleSaved(id) {
    if (!ARTICLES[id]) return;
    if (savedSet.has(id)) savedSet.delete(id);
    else savedSet.add(id);
    writeJsonSet(STORAGE_SAVED, savedSet);
    syncSavedUI();
  }

  /* ---------------------------------------------------------
     5. Provenance Dossier Interactions
     --------------------------------------------------------- */
  const dossierStage = $("[data-dossier-stage]");
  $$("[data-specimen]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.specimen;
      const sp = SPECIMENS[key];
      if (!sp || !dossierStage) return;

      $$("[data-specimen]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      dossierStage.classList.add("is-switching");
      window.setTimeout(() => {
        const img = $("[data-sp-img]", dossierStage);
        if (img) {
          img.src = sp.img;
          img.alt = sp.alt;
        }
        const setT = (s, txt) => {
          const el = $(s, dossierStage);
          if (el) el.textContent = txt;
        };
        setT("[data-sp-origin]", sp.origin);
        setT("[data-sp-tag]", sp.tag);
        setT("[data-sp-title]", sp.title);
        setT("[data-sp-where]", sp.where);
        setT("[data-sp-why]", sp.why);
        setT("[data-sp-value]", sp.value);

        const specsBox = $("[data-sp-specs]", dossierStage);
        if (specsBox && Array.isArray(sp.specs)) {
          specsBox.innerHTML = sp.specs
            .map((row) => `<div><span>${row.label}</span><strong>${row.value}</strong></div>`)
            .join("");
        }

        const readBtn = $("[data-sp-read]", dossierStage);
        if (readBtn) readBtn.dataset.openArticle = sp.articleId;
        const shopLink = $("[data-sp-shop]", dossierStage);
        if (shopLink) {
          shopLink.href = sp.shopHref;
          shopLink.textContent = sp.shopLabel;
        }

        dossierStage.classList.remove("is-switching");
      }, 150);
    });
  });

  /* ---------------------------------------------------------
     6. Interactive Spec Decoder (Tabs + GSM Meters + Nibs + Graphite)
     --------------------------------------------------------- */
  $$("[data-dec-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.decTab;
      $$("[data-dec-tab]").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      $$("[data-dec-pane]").forEach((pane) => {
        pane.hidden = pane.dataset.decPane !== target;
      });
    });
  });

  function renderGsm(key) {
    const d = GSM_DATA[key];
    if (!d) return;
    $$("[data-gsm]").forEach((b) => b.classList.toggle("is-active", b.dataset.gsm === key));

    const metersEl = $("[data-gsm-meters]");
    if (metersEl) {
      metersEl.innerHTML = d.meters
        .map(
          (m) => `
          <div>
            <div class="jn-meter-row-top">
              <strong>${m.label}</strong>
              <span>${m.rating}</span>
            </div>
            <div class="jn-meter-bar">
              <div class="jn-meter-fill" style="width:${m.pct}%"></div>
            </div>
          </div>`
        )
        .join("");
    }

    const title = $("[data-gsm-title]");
    const desc = $("[data-gsm-desc]");
    const tip = $("[data-gsm-tip]");
    if (title) title.textContent = d.title;
    if (desc) desc.textContent = d.desc;
    if (tip) tip.textContent = d.tip;
  }

  $$("[data-gsm]").forEach((btn) => {
    btn.addEventListener("click", () => renderGsm(btn.dataset.gsm));
  });
  renderGsm("300");

  $$("[data-nib]").forEach((row) => {
    row.addEventListener("click", () => {
      const d = NIB_DATA[row.dataset.nib];
      if (!d) return;
      $$("[data-nib]").forEach((r) => r.classList.toggle("is-active", r === row));
      const t = $("[data-nib-title]");
      const n = $("[data-nib-note]");
      const p = $("[data-nib-pair]");
      if (t) t.textContent = d.title;
      if (n) n.textContent = d.note;
      if (p) p.textContent = d.pair;
    });
  });

  $$("[data-grade]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = GRAPHITE_DATA[btn.dataset.grade];
      if (!d) return;
      $$("[data-grade]").forEach((b) => b.classList.toggle("is-active", b === btn));
      const t = $("[data-grade-title]");
      const desc = $("[data-grade-desc]");
      const pair = $("[data-grade-pair]");
      if (t) t.textContent = d.title;
      if (desc) desc.textContent = d.desc;
      if (pair) pair.textContent = d.pair;
    });
  });

  /* ---------------------------------------------------------
     7. Guided Skill Drills Accordion & Practice Tracker
     --------------------------------------------------------- */
  function syncDrillsProgress() {
    const total = $$("[data-drill-check]").length;
    const done = drillsSet.size;
    const badge = $("[data-drill-progress]");
    if (badge) {
      badge.textContent =
        done === total
          ? `All ${total} studio drills practised`
          : `${done} of ${total} drills practised`;
    }
    $$("[data-drill-check]").forEach((cb) => {
      cb.checked = drillsSet.has(cb.dataset.drillCheck);
    });
  }

  $$(".jn-drill-item").forEach((item) => {
    const trigger = $(".jn-drill-trigger", item);
    const body = $(".jn-drill-body", item);
    if (!trigger || !body) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      item.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
      body.hidden = isOpen;
    });
  });

  $$("[data-drill-check]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const id = cb.dataset.drillCheck;
      if (cb.checked) drillsSet.add(id);
      else drillsSet.delete(id);
      writeJsonSet(STORAGE_DRILLS, drillsSet);
      syncDrillsProgress();
    });
  });
  syncDrillsProgress();

  /* ---------------------------------------------------------
     8. Editorial Archive Topic Filter
     --------------------------------------------------------- */
  $$("[data-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const topic = btn.dataset.topic;
      $$("[data-topic]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      const cards = $$("[data-story-topic]");
      cards.forEach((card) => {
        const match = topic === "all" || card.dataset.storyTopic === topic;
        card.hidden = !match;
      });
      if (window.SketchifyMotion && typeof window.SketchifyMotion.stagger === "function") {
        window.SketchifyMotion.stagger(cards.filter((c) => !c.hidden), 20, 45);
      }
    });
  });

  /* ---------------------------------------------------------
     9. Slide-Over Editorial Reading Sheet & Saved List Drawer
     --------------------------------------------------------- */
  const readerBackdrop = $("[data-reader-backdrop]");
  const readerScroll = $("[data-reader-scroll]");
  const readerBody = $("[data-reader-body]");
  const readerKicker = $("[data-reader-kicker]");
  const readerBookmark = $("[data-reader-bookmark]");
  const readerProgressBar = $("[data-reader-progress-bar]");

  function openArticle(id) {
    const art = ARTICLES[id];
    if (!art || !readerBackdrop || !readerBody) return;

    if (readerKicker) readerKicker.textContent = art.kicker;
    if (readerBookmark) readerBookmark.dataset.currentId = art.id;

    const sectionsHtml = art.sections
      .map(
        (sec) => `
        <h3>${sec.heading}</h3>
        ${sec.paragraphs.map((p) => `<p>${p}</p>`).join("")}
      `
      )
      .join("");

    const takeawaysHtml = art.takeaways.map((t) => `<li>${t}</li>`).join("");

    readerBody.innerHTML = `
      <h2 id="jn-reader-title">${art.title}</h2>
      <p class="jn-reader-dek">${art.dek}</p>
      <img class="jn-reader-img" src="${art.img}" alt="${art.alt}">
      ${sectionsHtml}
      <blockquote class="jn-reader-quote">“${art.quote}”</blockquote>
      <div class="jn-reader-takeaways">
        <h4>Studio Takeaways</h4>
        <ul>${takeawaysHtml}</ul>
      </div>
      <div class="jn-reader-shop">
        <span>Tools referenced in this study</span>
        <a class="jn-read-btn" href="${art.shopHref}">${art.shopLabel} &rarr;</a>
      </div>
    `;

    syncSavedUI();
    readerBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (readerScroll) readerScroll.scrollTop = 0;
    if (readerProgressBar) readerProgressBar.style.width = "0%";
  }

  function closeReader() {
    if (readerBackdrop) readerBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  if (readerScroll && readerProgressBar) {
    readerScroll.addEventListener(
      "scroll",
      () => {
        const max = readerScroll.scrollHeight - readerScroll.clientHeight;
        const pct = max > 0 ? Math.min(100, (readerScroll.scrollTop / max) * 100) : 0;
        readerProgressBar.style.width = pct.toFixed(1) + "%";
      },
      { passive: true }
    );
  }

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-article]");
    if (openBtn) {
      e.preventDefault();
      openArticle(openBtn.dataset.openArticle);
      return;
    }

    const bmBtn = e.target.closest("[data-bookmark]");
    if (bmBtn) {
      e.preventDefault();
      toggleSaved(bmBtn.dataset.bookmark);
    }
  });

  readerBookmark?.addEventListener("click", () => {
    if (readerBookmark.dataset.currentId) {
      toggleSaved(readerBookmark.dataset.currentId);
    }
  });

  $("[data-reader-close]")?.addEventListener("click", closeReader);
  readerBackdrop?.addEventListener("click", (e) => {
    if (e.target === readerBackdrop) closeReader();
  });

  // Saved reading list drawer
  const savedBackdrop = $("[data-saved-backdrop]");
  const savedListEl = $("[data-saved-list]");

  function renderSavedDrawer() {
    if (!savedListEl) return;
    const ids = Array.from(savedSet).filter((id) => ARTICLES[id]);
    if (!ids.length) {
      savedListEl.innerHTML =
        '<p class="jn-saved-empty">Your reading list is currently empty. Tap <strong>Save</strong> on any essay or material study to keep it handy for later.</p>';
      return;
    }
    savedListEl.innerHTML = ids
      .map((id) => {
        const a = ARTICLES[id];
        return `
          <div class="jn-saved-row">
            <button type="button" data-saved-open="${a.id}">
              <strong>${a.title}</strong>
              <span>${a.kicker}</span>
            </button>
            <button type="button" class="jn-saved-remove" data-saved-del="${a.id}">Remove</button>
          </div>`;
      })
      .join("");

    $$("[data-saved-open]", savedListEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        closeSavedDrawer();
        openArticle(btn.dataset.savedOpen);
      });
    });

    $$("[data-saved-del]", savedListEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleSaved(btn.dataset.savedDel);
        renderSavedDrawer();
      });
    });
  }

  function closeSavedDrawer() {
    if (savedBackdrop) savedBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  $("[data-open-saved]")?.addEventListener("click", () => {
    renderSavedDrawer();
    if (savedBackdrop) savedBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  });

  $("[data-saved-close]")?.addEventListener("click", closeSavedDrawer);
  savedBackdrop?.addEventListener("click", (e) => {
    if (e.target === savedBackdrop) closeSavedDrawer();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeReader();
      closeSavedDrawer();
    }
  });

  /* ---------------------------------------------------------
     10. Studio Guide Topic Request Form
     --------------------------------------------------------- */
  const topicForm = $("[data-topic-form]");
  const topicStatus = $("[data-topic-status]");
  if (topicForm && topicStatus) {
    topicForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#jn-topic-input", topicForm);
      const val = input ? input.value.trim() : "";
      if (!val) {
        topicStatus.textContent = "Write a short topic or material question first.";
        topicStatus.hidden = false;
        input?.focus();
        return;
      }
      topicStatus.textContent = `Noted for our next issue: “${val}”. Thank you for writing in.`;
      topicStatus.hidden = false;
      if (input) input.value = "";
    });
  }

  syncSavedUI();
})();
