export interface StoryBrief {
  slug: string;
  label: string;
  heroImage: string;
  clientBrief: string[];
  designApproach: string[];
}

export const STORY_BRIEFS: StoryBrief[] = [
  {
    slug: "living",
    label: "Living",
    heroImage: "/LIVING/liv-1.webp",
    clientBrief: [
      "The client wanted a home that brought together the warmth and character of traditional design with a contemporary aesthetic. The spaces needed to feel rich and timeless while remaining practical, open and comfortable for everyday living.",
    ],
    designApproach: [
      "We translated the traditional influence through the extensive use of warm wood veneers, natural textures and refined detailing, keeping the overall language contemporary and uncluttered.",
      "One of the key design challenges was the openness of the living area. Rather than closing the space with a conventional partition, we introduced a custom totem as a central design element. It subtly divides the large living space into two functional zones, allowing the family to use each area for their individual needs while maintaining visual connection between them.",
      "The totem therefore works beyond its function as a divider — it becomes a focal architectural element, adding depth, character and a sense of definition to an otherwise open space.",
      "The result is a home where traditional warmth meets contemporary simplicity, creating spaces that feel connected, considered and personal.",
    ],
  },
  {
    slug: "kitchen",
    label: "Kitchen",
    heroImage: "/KITCHEN/kit-1.webp",
    clientBrief: [
      "The kitchen needed to be highly functional for everyday use while carrying forward the home's traditional warmth with a contemporary character. The design also needed to make the most of the available space and provide comfortable circulation.",
    ],
    designApproach: [
      "We used warm veneer shutters to continue the material language of the home, while olive green laminates introduce a richer tone and add depth to the kitchen. Fluted glass was incorporated on both sides to visually define the space while maintaining openness and allowing smoother circulation.",
      "At the centre, a dedicated island table with breakfast seating creates a practical everyday zone for the family while also becoming a key element within the composition.",
      "The overall kitchen was designed around the idea that function and design should work together — using the available space efficiently, improving movement and storage, and creating a kitchen that feels as considered as the rest of the home.",
    ],
  },
  {
    slug: "bedroom",
    label: "Bedroom",
    heroImage: "/BEDROOM/Bed-1.webp",
    clientBrief: [
      "The bedroom was envisioned as a calm and comfortable personal space, carrying the warmth of the home's traditional influence while maintaining a contemporary feel.",
    ],
    designApproach: [
      "We created a softer interpretation of the home's design language through warm wood tones, understated textures and layered lighting. The detailing was intentionally kept refined, allowing the material palette and proportions to create a sense of quiet luxury without making the room feel heavy.",
    ],
  },
  {
    slug: "kid-room",
    label: "Kid's Room",
    heroImage: "/KID%20ROOM/kid-1.webp",
    clientBrief: [
      "Designed for a four-year-old, the room needed to be more than just a sleeping space. The client's vision was to create an engaging environment where the child could play, learn, explore and enjoy independent activities. Every available square foot had to serve a purpose without compromising the room's playful character.",
    ],
    designApproach: [
      "We approached the room with the idea of making every square foot functional while turning the entire space into a little world of discovery. Corners were thoughtfully utilised for dedicated toy storage and book storage, keeping everything organised while making it easily accessible for the child.",
      "The bunk bed was designed with functionality beyond sleeping. The space beneath was transformed into a study zone with an integrated study table and multiple adjustable shelves. An additional bookshelf in the corner provides easy access to books, encouraging curiosity and independent learning.",
      "To bring play directly into the room, we incorporated a multi-bar slide with a ball pit, creating an interactive play zone that makes the space exciting and engaging.",
      "Every element, from storage and study to play, was carefully planned around the child's everyday needs, creating a room where functionality meets imagination, and every square foot becomes an opportunity to play, learn and grow.",
    ],
  },
  {
    slug: "bathroom",
    label: "Bathroom",
    heroImage: "/BATHROOM/bath-1.webp",
    clientBrief: [
      "The intention was to create a bathroom that felt unexpected and expressive, rather than treating it as just another functional space. The client wanted to introduce drama and make a strong visual statement through colour, patterns and distinctive detailing.",
    ],
    designApproach: [
      "We deliberately stepped away from the softer material palette used throughout the rest of the home and took a bolder design direction for the bathroom. Deep red mosaic wall finishes set the tone, bringing intensity and character to the space. This was further enhanced with heavily patterned wallpaper, creating a dramatic contrast and a visually immersive experience.",
      "The bold expression was carried through every detail — from the statement mirror and custom wardrobe to the sink design and sliding shower enclosure. Each element was thoughtfully designed to contribute to the same visual language, ensuring that no detail felt disconnected from the overall concept.",
      "The result is a bathroom that breaks away from convention, where colour, pattern and detailing take centre stage, turning an everyday space into a bold design statement.",
    ],
  },
  {
    slug: "cafe",
    label: "Cafes",
    heroImage: "/cafe/Modern Industrial Café Interior.png",
    clientBrief: [
      "The café required an identity that felt distinctive and inviting, while remaining practical for everyday customer use. The design needed to create a memorable atmosphere without becoming visually overwhelming.",
    ],
    designApproach: [
      "We explored multiple design directions before developing a concept that balanced character, functionality and visual identity. Material choices, lighting, furniture and spatial details were brought together to create an environment that feels contemporary yet warm, giving the café its own recognisable personality.",
    ],
  },
];

export function getStoryBrief(slug: string): StoryBrief | undefined {
  return STORY_BRIEFS.find((story) => story.slug === slug);
}
