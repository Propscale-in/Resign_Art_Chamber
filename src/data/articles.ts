// Blog articles. Each: slug, title, meta, date, links (collection slugs), lead (direct answer), sections [h2, html].
// PENDING: have Sudhir review each article before switching the author from the brand to him.
export type Article = {
  slug: string;
  title: string;
  meta: string;
  links: string[];
  lead: string;
  sections: [string, string][];
  date: string;
  metaTitle?: string;
  metaDescription?: string;
  byline?: string;
  faqs?: [question: string, answer: string][];
  shopCollections?: string[];
  relatedProductSlugs?: string[];
  youtube?: { id: string; title: string };
};
const A: Article[] = [];
type ArticleExtras = Omit<Partial<Article>, "slug" | "title" | "meta" | "links" | "lead" | "sections" | "date">;
const add = (slug: string, title: string, meta: string, links: string[], lead: string, sections: [string, string][], extras: ArticleExtras = {}) => A.push({ slug, title, meta, links, lead, sections, date: "2026-12-20", ...extras });

add("what-is-resin-art", "What Is Resin Art? A Complete Guide for Beginners",
  "What resin art is, the materials it uses, how pieces are made and where it is used, explained simply for beginners in India.",
  ["resin-jewellery", "resin-bookmarks"],
  "Resin art is the craft of mixing a liquid resin with a hardener (or curing it with UV light), adding colour or objects such as dried flowers, and letting it set into a hard, glass-like solid. It is used to make jewellery, bookmarks, keychains, coasters, trays and wall art.",
  [["What is resin, exactly?", "<p>Craft resin is a liquid polymer that turns solid through a chemical reaction. The two types most artists use are <strong>two-part epoxy resin</strong>, which cures when resin and hardener are mixed in a fixed ratio, and <strong>UV resin</strong>, a single liquid that hardens under an ultraviolet lamp.</p>"],
   ["How is a resin piece made?", "<ol><li>Measure and mix resin and hardener exactly as the manufacturer specifies.</li><li>Add pigments, mica powders, glitter or inclusions.</li><li>Pour into a silicone mould or open bezel.</li><li>Pop surface bubbles and leave it to cure, undisturbed and dust-free.</li><li>Demould, sand edges and add a finishing coat or fittings.</li></ol>"],
   ["What makes resin art unique?", "<p>Resin moves while it is liquid. Colours drift into each other and flowers settle at slightly different depths, so even pieces from the same mould turn out differently. That unpredictability is why handmade resin pieces are one of a kind.</p>"],
   ["Where is resin art used?", "<p>Small pieces such as <a href=\"/collections/resin-earrings/\">earrings</a>, <a href=\"/collections/resin-pendants/\">pendants</a> and <a href=\"/collections/resin-bookmarks/\">bookmarks</a> are the most common, because they need little resin and cure quickly. Larger work includes trays, clocks, tabletops and preserved-flower frames.</p>"],
   ["Is resin art safe to try at home?", "<p>Yes, with care. Wear nitrile gloves, work in a well-ventilated room, keep resin away from children and food areas, and wear a mask when sanding cured resin. Always follow the safety sheet that comes with your resin.</p>"]]);

add("resin-art-ideas-for-beginners", "Beautiful Resin Art Ideas for Beginners",
  "Easy resin art ideas for beginners: bookmarks, initial keychains, simple earrings and coasters, with tips on what to try first.",
  ["personalised-gifts", "resin-bookmarks"],
  "The best first resin projects are small, flat and forgiving: bookmarks, initial keychains, simple stud earrings and coasters. They use little resin, cure evenly and teach you mixing, pouring and demoulding without much waste.",
  [["1. Initial keychains", "<p>Alphabet moulds are cheap and the result is an instant personalised gift. Sprinkle a few coloured chips into clear resin, as in our <a href=\"/products/mosaic-letter-keychain/\">Mosaic Letter Keychain</a>.</p>"],
   ["2. Bookmarks", "<p>A long, flat mould is ideal for practising clarity. Add a printed picture, pressed leaves or glitter in the bottom third so the reading end stays clean.</p>"],
   ["3. Simple studs", "<p>Small round or flower moulds help you learn colour placement. Try a two-tone fade, like our <a href=\"/products/red-flower-earrings/\">Red Flower Studs</a>.</p>"],
   ["4. Coasters", "<p>Coasters show off cells and swirls. Use a deeper mould and pour in layers to avoid heat build-up.</p>"],
   ["5. Pressed-flower pieces", "<p>Once you are comfortable, seal a fully dried flower in an open bezel. Dry flowers completely first; moisture causes browning.</p>"],
   ["What to avoid as a beginner", "<p>Skip very deep pours and large tables until you understand cure times and heat. See our list of <a href=\"/blog/common-resin-art-mistakes/\">common beginner mistakes</a>.</p>"]]);

add("what-is-epoxy-resin-art", "What Is Epoxy Resin Art?",
  "Epoxy resin art explained: how two-part epoxy works, what it is used for, cure times and how it compares with UV resin.",
  ["resin-jewellery"],
  "Epoxy resin art is resin art made with two-part epoxy: a resin and a hardener mixed in a precise ratio, which react and cure into a hard, clear plastic over several hours to days. It is the most common resin for jewellery, coasters, trays and larger pours.",
  [["How epoxy cures", "<p>When the two parts are mixed, a chemical reaction starts that gives off gentle heat. Most craft epoxies are touch-dry within a day and fully cured over several days, though every brand differs, so the label is your guide.</p>"],
   ["Epoxy versus UV resin", "<table><thead><tr><th>Feature</th><th>Two-part epoxy</th><th>UV resin</th></tr></thead><tbody><tr><td>How it cures</td><td>Chemical reaction</td><td>UV lamp or sunlight</td></tr><tr><td>Cure time</td><td>Hours to days</td><td>Minutes, in thin layers</td></tr><tr><td>Best for</td><td>Moulds, larger pours</td><td>Small, thin pieces and touch-ups</td></tr><tr><td>Cost per piece</td><td>Lower for large work</td><td>Higher for large work</td></tr></tbody></table>"],
   ["Why artists choose epoxy", "<p>Epoxy self-levels, stays clear when mixed well and gives working time to place flowers and colours carefully, which is why most pendants and earrings start as epoxy pours.</p>"]]);

add(
  "how-handmade-resin-jewellery-is-made",
  "How Handmade Resin Jewellery Is Created: Step by Step",
  "See how handmade resin jewellery is created, from drying flowers and mixing epoxy to pouring, curing, sanding and finishing. A step-by-step guide by Resin Art Chamber.",
  ["resin-earrings", "resin-pendants", "floral-resin-jewellery", "resin-jewellery"],
  "Handmade resin jewellery is created in eight stages: designing the piece, preparing inclusions such as dried flowers, measuring and mixing resin, colouring it, pouring it into a mould or bezel, letting it cure, demoulding and sanding, and finally adding a glossy finish and fittings. Because resin needs time to cure properly, a single piece usually takes several days from idea to finished jewellery.",
  [
    [
      "What is resin jewellery made from?",
      `<p>Most handmade resin jewellery starts with a clear craft resin, plus colour, inclusions and metal fittings. Here is what goes into a typical piece:</p><table><thead><tr><th>Material</th><th>What it does</th></tr></thead><tbody><tr><td>Two-part epoxy resin</td><td>A resin and a hardener that cure into a hard, glass-clear solid. Used for most moulded pieces.</td></tr><tr><td>UV resin</td><td>A single liquid that hardens under a UV lamp in minutes. Useful for thin layers, doming and small fixes.</td></tr><tr><td>Pigments, mica and glitter</td><td>Create colour, shimmer and fades from clear to deep tones.</td></tr><tr><td>Dried flowers and leaves</td><td>Real botanicals sealed inside, so every floral piece is one of a kind.</td></tr><tr><td>Silicone moulds and open bezels</td><td>Give each piece its shape: drops, moons, hearts, jhumkas and more.</td></tr><tr><td>Fittings</td><td>Hooks, studs, chains, bails and jump rings that turn a resin shape into wearable jewellery.</td></tr></tbody></table>`,
    ],
    [
      "Step 1: Designing the piece",
      "<p>Every piece starts with an idea: a colour story, a flower, a symbol or a shape. At this stage we decide the size, how the colours will sit, and whether the piece will be a stud, drop earring, jhumka, pendant or full set.</p>",
    ],
    [
      "Step 2: Preparing flowers and inclusions",
      "<p>Anything that goes inside the resin must be completely dry. Flowers are pressed flat or dried in silica gel, then sealed lightly so the resin doesn't soak into the petals. Moisture is the main reason flowers turn brown inside resin, so this step can't be rushed.</p>",
    ],
    [
      "Step 3: Measuring and mixing the resin",
      "<p>Epoxy resin and hardener are measured exactly as the manufacturer specifies, by weight or volume. They are stirred slowly for several minutes, scraping the sides and bottom of the cup, so the mixture cures evenly. Stirring too fast traps air bubbles; an inaccurate ratio leaves resin soft or sticky.</p>",
    ],
    [
      "Step 4: Adding colour",
      `<p>Pigment is added a little at a time. A few drops give a transparent tint; more gives a rich, opaque colour. To create the fades you see in our <a href="/products/purple-wave-earrings/">wave earrings</a>, colour is placed at one end of the mould and allowed to drift into clear resin.</p>`,
    ],
    [
      "Step 5: Pouring in layers",
      "<p>Resin is poured into silicone moulds or open metal bezels. Floral pieces are usually poured in layers: a thin base layer first, then the flower is positioned, then more resin on top. Layering keeps the flower at the right depth and stops it from floating.</p>",
    ],
    [
      "Step 6: Curing",
      "<p>The piece rests on a level surface, covered from dust, while the resin hardens. Epoxy is usually touch-dry within a day but takes several days to cure fully, depending on the brand and room temperature. Demoulding too early can leave dents or bends.</p>",
    ],
    [
      "Step 7: Demoulding, sanding and shaping",
      "<p>Once cured, the piece is released from the mould. Any sharp edges are sanded smooth, starting with a coarse grit and moving to a fine one, so the jewellery is comfortable against the skin.</p>",
    ],
    [
      "Step 8: Finishing and adding fittings",
      "<p>A final thin coat of resin, called doming, restores a glass-like gloss to the surface. After it cures, holes are drilled where needed and hooks, studs, chains or jhumka fittings are attached. Each piece is checked for clarity, smooth edges and secure fittings before it is packed.</p>",
    ],
    [
      "Watch the process",
      "<p>Here is a real piece being made on the Resin Art Chamber YouTube channel:</p>",
    ],
    [
      "Why every handmade piece is slightly different",
      "<p>Liquid resin moves while it cures. Colours drift, glitter settles at different depths and no two dried flowers are identical. That is why a handmade piece may differ slightly from its photograph. These small variations are a sign of handwork, not a defect.</p>",
    ],
    [
      "Frequently asked questions",
      "<h3>How long does it take to make resin jewellery?</h3><p>The hands-on work may take only an hour or two, but curing, sanding and finishing spread it over several days.</p><h3>Is resin jewellery heavy?</h3><p>No. Resin is much lighter than metal or stone, which is why large statement earrings and jhumkas stay comfortable.</p><h3>Can I get a piece made with my own flowers?</h3><p>Yes. Flowers from a special day can be dried and preserved in a <a href=\"/custom-resin-art/\">custom resin piece</a>.</p><h3>How do I keep resin jewellery looking new?</h3><p>Keep it away from water, perfume and long exposure to sunlight, and store pieces separately. Read our <a href=\"/blog/how-to-care-for-resin-jewellery/\">resin jewellery care guide</a>.</p>",
    ],
  ],
  {
    metaTitle: "How Handmade Resin Jewellery Is Made | Step-by-Step Guide",
    metaDescription:
      "See how handmade resin jewellery is created, from drying flowers and mixing epoxy to pouring, curing, sanding and finishing. A step-by-step guide by Resin Art Chamber.",
    byline: "By Resin Art Chamber · 20 December 2026 · 7 min read",
    faqs: [
      [
        "How long does it take to make resin jewellery?",
        "The hands-on work may take only an hour or two, but curing, sanding and finishing spread it over several days.",
      ],
      [
        "Is resin jewellery heavy?",
        "No. Resin is much lighter than metal or stone, which is why large statement earrings and jhumkas stay comfortable.",
      ],
      [
        "Can I get a piece made with my own flowers?",
        'Yes. Flowers from a special day can be dried and preserved in a custom resin piece.',
      ],
      [
        "How do I keep resin jewellery looking new?",
        "Keep it away from water, perfume and long exposure to sunlight, and store pieces separately. Read our resin jewellery care guide.",
      ],
    ],
    shopCollections: [
      "resin-earrings",
      "resin-pendants",
      "floral-resin-jewellery",
      "resin-jewellery",
    ],
    relatedProductSlugs: [
      "amber-swirl-earrings",
      "purple-wave-earrings",
      "floral-resin-pendant",
      "om-resin-pendant",
    ],
    youtube: {
      id: "j_L1ybba6T4",
      title: "Making Resin Jhumka with Dry Flowers",
    },
  },
);

add("personalised-resin-gift-ideas-india", "Best Personalised Resin Art Gift Ideas in India",
  "Personalised resin gift ideas for birthdays, festivals and anniversaries in India: initial keychains, bookmarks, floral pendants and keepsakes.",
  ["personalised-gifts", "spiritual-resin-art"],
  "The best personalised resin gifts are small things people use every day, made meaningful with a detail chosen for them: an initial keychain, a name bookmark, a pendant with their favourite flower, or a devotional piece for festivals.",
  [["For birthdays", "<p>An <a href=\"/products/mosaic-letter-keychain/\">initial keychain</a> or a pendant in their favourite colour. Both are affordable and genuinely useful.</p>"],
   ["For readers and students", "<p>A <a href=\"/collections/resin-bookmarks/\">resin bookmark</a> with a name, quote or illustration lasts far longer than paper.</p>"],
   ["For festivals", "<p>Om and Krishna pieces from our <a href=\"/collections/spiritual-resin-art/\">spiritual collection</a> are thoughtful gifts for family and elders.</p>"],
   ["For anniversaries", "<p>A <a href=\"/custom-resin-art/\">custom keepsake</a> holding colours or a flower from a meaningful day.</p>"],
   ["Ordering tip", "<p>Personalised pieces need curing time, so order well before the date and confirm the timeline with us when you enquire.</p>"]]);

add("how-to-care-for-resin-jewellery", "How to Care for Resin Jewellery",
  "Simple care rules that keep handmade resin jewellery clear, glossy and scratch-free for years.",
  ["resin-jewellery", "resin-earrings"],
  "To care for resin jewellery, keep it away from water, perfume, heat and long periods of direct sunlight, wipe it with a soft dry cloth, and store each piece separately in a pouch or box.",
  [["Daily wear", "<ul><li>Put jewellery on <em>after</em> perfume, lotion and hairspray.</li><li>Take it off before bathing, swimming, cooking or exercise.</li><li>Avoid hand sanitiser on rings and bangles.</li></ul>"],
   ["Cleaning", "<p>Wipe with a soft, dry microfibre cloth. If needed, use a barely damp cloth and dry immediately. Do not use alcohol, acetone or abrasive cleaners.</p>"],
   ["Storage", "<p>Resin is softer than metal and stone, so store pieces apart to prevent scratches. A cool, dark drawer is ideal.</p>"],
   ["Sunlight and heat", "<p>Ultraviolet light slowly yellows most resins, and high heat (like a car dashboard) can soften them. Short everyday exposure is fine; long storage in the sun is not.</p>"],
   ["Metal parts", "<p>Hooks and chains are separate from the resin. Keep them dry to protect their finish.</p>"]]);

add("how-long-does-resin-art-last", "How Long Does Resin Art Last?",
  "How long handmade resin art lasts, what causes yellowing and wear, and how to make resin jewellery last for years.",
  ["resin-jewellery"],
  "Fully cured, well-made resin art can last for many years. Its lifespan depends mainly on three things: how well it was mixed and cured, how much UV light and heat it is exposed to, and how carefully it is handled and stored.",
  [["What shortens its life", "<ul><li><strong>UV exposure:</strong> causes gradual yellowing, especially in clear pieces.</li><li><strong>Heat:</strong> can soften or warp resin.</li><li><strong>Chemicals:</strong> perfumes and solvents can dull the surface.</li><li><strong>Scratches:</strong> from storing pieces together.</li></ul>"],
   ["Do preserved flowers fade?", "<p>Dried flowers sealed in resin are protected from air, but strong light can still fade natural colour over time. Keep floral pieces out of direct sun when not being worn.</p>"],
   ["How to make it last", "<p>Follow our <a href=\"/blog/how-to-care-for-resin-jewellery/\">resin jewellery care guide</a>: store pieces apart, out of sunlight, and clean them with a dry cloth.</p>"]]);

add("resin-art-vs-epoxy-art", "Resin Art vs Epoxy Art: What Is the Difference?",
  "Resin art and epoxy art compared: why all epoxy art is resin art but not all resin art is epoxy, with a simple comparison table.",
  ["resin-jewellery"],
  "All epoxy art is resin art, but not all resin art is epoxy art. \"Resin art\" is the umbrella term for work made with any craft resin; \"epoxy art\" is resin art made specifically with two-part epoxy resin.",
  [["Quick comparison", "<table><thead><tr><th></th><th>Resin art</th><th>Epoxy art</th></tr></thead><tbody><tr><td>Meaning</td><td>Any craft resin</td><td>Two-part epoxy only</td></tr><tr><td>Materials</td><td>Epoxy, UV resin, others</td><td>Epoxy resin + hardener</td></tr><tr><td>Typical use</td><td>Jewellery to furniture</td><td>Moulds, trays, river tables</td></tr></tbody></table>"],
   ["Which term should you search for?", "<p>If you are shopping for finished pieces, both terms describe the same kind of product. If you are buying supplies, check the label, because epoxy and UV resin are used very differently. Learn more in <a href=\"/blog/what-is-epoxy-resin-art/\">What Is Epoxy Resin Art?</a></p>"]]);

add("how-to-choose-handmade-resin-jewellery", "How to Choose Handmade Resin Jewellery",
  "What to look for when buying handmade resin jewellery: clarity, finish, fittings, weight and the seller's transparency.",
  ["resin-jewellery", "resin-earrings"],
  "Good handmade resin jewellery is clear where it should be clear, smooth at the edges, light to wear, and sold by someone who shows real photographs and explains that each piece varies slightly.",
  [["Check the finish", "<p>Edges should be smooth to the touch, without sharp burrs. A few tiny bubbles are normal in handwork; large cloudy patches or a sticky surface are not.</p>"],
   ["Think about weight and shape", "<p>Resin is light, so long earrings such as our <a href=\"/products/purple-wave-earrings/\">wave drops</a> are comfortable. Studs suit daily wear; statement pieces suit occasions.</p>"],
   ["Look at the fittings", "<p>Ask what the hooks and chains are made of if you have sensitive skin.</p>"],
   ["Buy from transparent makers", "<p>Look for original photographs, clear policies and a maker you can contact. Our pieces are photographed by us and made in our own studio.</p>"]]);

add("floral-resin-art-ideas", "Creative Floral Resin Art Ideas",
  "Floral resin art ideas using pressed flowers, leaves and ferns: pendants, hair clips, bookmarks and keepsakes, with drying tips.",
  ["floral-resin-jewellery"],
  "Floral resin art seals dried flowers, petals or leaves in clear resin. The most rewarding ideas are pendants, hair clips, bookmarks and keepsakes made from flowers with personal meaning.",
  [["Pendants with a single bloom", "<p>One flower filling a round bezel, like our <a href=\"/products/daisy-pendant/\">Preserved Daisy Pendant</a>, is simple and striking.</p>"],
   ["Layered botanicals", "<p>Combine a flower with ferns over shimmer, as in the <a href=\"/products/botanical-triangle-pendant/\">Botanical Triangle Pendant</a>.</p>"],
   ["Hair clips", "<p>Flat clips are a wonderful canvas for tiny pressed daisies and gold flakes. See our <a href=\"/products/pressed-flower-hair-clips/\">Pressed Flower Hair Clips</a>.</p>"],
   ["Memory keepsakes", "<p>Flowers from a wedding, puja or special day can be dried and preserved. Ask about a <a href=\"/custom-resin-art/\">custom keepsake</a>.</p>"],
   ["Drying flowers properly", "<p>Flowers must be completely dry, flat-pressed or dried in silica gel, before they meet resin. Any moisture causes browning.</p>"]]);

add("common-resin-art-mistakes", "Common Resin Art Mistakes Beginners Should Avoid",
  "The most common resin art mistakes: wrong ratios, fast stirring, cold rooms, damp flowers and demoulding too early, and how to avoid them.",
  ["resin-jewellery"],
  "Most beginner resin problems come from six mistakes: inaccurate mixing ratios, stirring too fast, working in a cold room, using damp inclusions, pouring too deep at once and demoulding before a full cure.",
  [["The six mistakes", "<ol><li><strong>Guessing the ratio.</strong> Measure exactly; the wrong ratio leaves resin soft or sticky.</li><li><strong>Whipping in bubbles.</strong> Stir slowly and scrape the sides.</li><li><strong>Cold rooms.</strong> Resin thickens and cures poorly when cold.</li><li><strong>Damp flowers.</strong> Moisture turns petals brown.</li><li><strong>Pouring too deep.</strong> Deep pours can overheat; pour in layers.</li><li><strong>Demoulding early.</strong> Wait for a full cure to avoid dents and bends.</li></ol>"],
   ["Safety is not optional", "<p>Gloves, ventilation and a mask for sanding should be part of every session.</p>"],
   ["Learn by watching", "<p>Our <a href=\"/resin-art-tutorials/\">tutorials</a> and <a href=\"https://www.youtube.com/@ResinArtChamber\" rel=\"noopener\">YouTube channel</a> show techniques step by step.</p>"]]);

add("guide-to-personalised-resin-gifts", "A Complete Guide to Personalised Resin Gifts",
  "Everything you need to order a personalised resin gift: what can be personalised, what to share, timelines and care.",
  ["personalised-gifts"],
  "A personalised resin gift is a resin piece made around a detail you choose, such as an initial, name, colour, flower or symbol. To order one, decide on the type of piece, gather your details and a reference image, and allow time for the resin to cure.",
  [["What can be personalised", "<ul><li>Initials and names</li><li>Colours and colour fades</li><li>Dried flowers from an occasion</li><li>Symbols and illustrations</li></ul>"],
   ["What to share when you order", "<p>The type of piece, your idea in a few sentences, a reference photo and your date. Use our <a href=\"/custom-resin-art/\">custom order form</a>.</p>"],
   ["How long it takes", "<p>Resin needs curing time and every design is different, so we confirm a timeline with you before you commit.</p>"]]);

add("resin-earrings-vs-traditional-earrings", "Resin Earrings vs Traditional Earrings",
  "Resin earrings compared with metal, glass and stone earrings on weight, colour, durability, care and price.",
  ["resin-earrings"],
  "Resin earrings are much lighter than metal, glass or stone earrings of the same size and can hold colours and inclusions those materials cannot. They are softer, so they need a little more care to avoid scratches and heat.",
  [["Side-by-side", "<table><thead><tr><th></th><th>Resin</th><th>Metal / stone</th></tr></thead><tbody><tr><td>Weight</td><td>Very light</td><td>Heavier</td></tr><tr><td>Colour range</td><td>Unlimited, translucent</td><td>Limited by material</td></tr><tr><td>Inclusions</td><td>Flowers, glitter, art</td><td>Rare</td></tr><tr><td>Scratch resistance</td><td>Lower</td><td>Higher</td></tr><tr><td>Care</td><td>Avoid heat and chemicals</td><td>Varies</td></tr></tbody></table>"],
   ["Who resin earrings suit", "<p>Anyone who loves bold, long or colourful earrings but finds heavy pieces uncomfortable. Browse our <a href=\"/collections/resin-earrings/\">resin earrings</a>.</p>"]]);

add("how-to-choose-resin-bookmark", "How to Choose the Perfect Resin Bookmark",
  "How to choose a resin bookmark: size, thickness, design, personalisation and care tips for readers.",
  ["resin-bookmarks"],
  "The perfect resin bookmark is thin enough not to strain a book's spine, long enough to stand out of the pages, smooth at the edges and carries a design that means something to the reader.",
  [["Thickness and edges", "<p>Choose a slim bookmark with rounded, sanded edges so it will not mark pages.</p>"],
   ["Design", "<p>Illustrations, like our <a href=\"/products/krishna-resin-bookmark/\">Krishna bookmark</a>, pressed flowers or a name all work well.</p>"],
   ["Care", "<p>Keep it out of hot cars and direct sun, and wipe it clean with a dry cloth.</p>"]]);

add("story-behind-handmade-resin-art", "The Story Behind Handmade Resin Art",
  "How Resin Art Chamber began in 2022 with founder Sudhir Singh from a village in Ghazipur, and what handmade resin art means to us.",
  ["resin-jewellery", "personalised-gifts"],
  "Resin Art Chamber was started in 2022 by Sudhir Singh, who grew up in a small village in Ghazipur, Uttar Pradesh. It began with a belief that art can be worn, gifted and used every day, and grew into a handmade brand and a YouTube community of more than 100,000 subscribers.",
  [["Why handmade matters", "<p>A machine-made piece is identical every time. A handmade resin piece carries the small decisions of the person who poured it: where a flower settles, how far a colour drifts.</p>"],
   ["Read the full story", "<p>Meet <a href=\"/founder/\">Sudhir Singh</a> and learn more <a href=\"/about-us/\">about Resin Art Chamber</a>.</p>"]]);

export const articles = A;
