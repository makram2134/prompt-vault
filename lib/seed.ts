import type { PromptItem } from "./types";

/**
 * 12 original sample prompts, written for this vault.
 * Each one is a ready-to-paste video prompt for an AI video tool.
 */
export const SEED_PROMPTS: PromptItem[] = [
  {
    id: "seed-01",
    title: "Golden Hour Street Chase",
    category: "Cinematic",
    tool: "Kling",
    description: "A moody golden-hour chase through a rainy old-town street, shot like a film trailer.",
    prompt:
      "Cinematic tracking shot following a courier sprinting down a narrow cobblestone street at golden hour, rain-slick stones reflecting warm shop lights, coat flapping, camera gliding low behind him. Shallow depth of field, anamorphic lens flare, film grain, 24fps, dramatic orchestral tension, ends on a slow-motion turn as he looks back.",
    tags: ["golden hour", "chase", "rain", "film look"],
    favorite: true,
    createdAt: 1,
  },
  {
    id: "seed-02",
    title: "The Perfect Sizzle",
    category: "Food",
    tool: "Seedance",
    description: "Extreme close-up of butter melting into a hot pan — pure ASMR food energy.",
    prompt:
      "Extreme macro shot of a butter cube sliding into a hot cast-iron pan, sizzling and foaming instantly, golden bubbles rising, steam curling up in soft window light. Slow, hypnotic camera push-in, warm rustic kitchen background blurred, crisp ASMR sizzle sound, rich amber tones.",
    tags: ["macro", "asmr", "butter", "kitchen"],
    favorite: false,
    createdAt: 2,
  },
  {
    id: "seed-03",
    title: "Fox in Fresh Snow",
    category: "Animals",
    tool: "Runway",
    description: "A red fox stepping carefully through untouched snow at dawn.",
    prompt:
      "A red fox with a thick winter coat steps delicately through fresh powder snow at dawn, each paw print crisp in the white, breath visible in the cold air, soft pink morning light on pine trees behind. Gentle slow camera orbit, wildlife documentary style, calm and quiet mood.",
    tags: ["fox", "snow", "wildlife", "dawn"],
    favorite: true,
    createdAt: 3,
  },
  {
    id: "seed-04",
    title: "Waterfall in the Mist",
    category: "Nature",
    tool: "Luma",
    description: "A towering waterfall seen through drifting morning mist.",
    prompt:
      "Drone shot rising slowly through morning mist toward a tall waterfall pouring into a jade-green pool, ferns and moss-covered rocks in the foreground, soft god rays breaking through the canopy. Dreamy, peaceful atmosphere, gentle water sound, lush saturated greens.",
    tags: ["waterfall", "drone", "mist", "forest"],
    favorite: false,
    createdAt: 4,
  },
  {
    id: "seed-05",
    title: "The Old Map Maker",
    category: "History",
    tool: "Flow",
    description: "A 16th-century cartographer drawing a sea chart by candlelight.",
    prompt:
      "A candlelit study in the 1500s, an old map maker hunched over a huge parchment sea chart, quill scratching coastlines, brass compass and ink pots scattered, dust floating in warm candle glow. Slow push-in on his weathered hands, painterly lighting, quiet and mysterious mood.",
    tags: ["1500s", "candlelight", "map", "craft"],
    favorite: false,
    createdAt: 5,
  },
  {
    id: "seed-06",
    title: "Watch Drop — Product Hero",
    category: "Product",
    tool: "Seedance",
    description: "A luxury watch floating and rotating on a clean studio background.",
    prompt:
      "Studio product shot of a minimalist steel watch floating in mid-air, rotating slowly to catch a soft strip of light across the brushed dial, deep charcoal background, a single water droplet sliding down the glass. Ultra-clean, premium commercial look, subtle reflections below, no text.",
    tags: ["product", "watch", "studio", "luxury"],
    favorite: false,
    createdAt: 6,
  },
  {
    id: "seed-07",
    title: "The Cat Who Judges",
    category: "Comedy",
    tool: "Pika",
    description: "A very serious cat silently judging its owner for 10 seconds.",
    prompt:
      "A fluffy grey cat sits perfectly still on a kitchen counter, staring directly into the camera with a deeply unimpressed expression while its owner fumbles with a cereal box in the background. Deadpan comedy timing, slow zoom on the cat's face, sitcom lighting, the cat blinks exactly once at the end.",
    tags: ["cat", "deadpan", "comedy", "pet"],
    favorite: true,
    createdAt: 7,
  },
  {
    id: "seed-08",
    title: "Santorini Blue Hour",
    category: "Travel",
    tool: "Kling",
    description: "Whitewashed lanes and blue domes as the island lights come on.",
    prompt:
      "Walking shot through a whitewashed Santorini lane at blue hour, blue domes glowing against a violet sky, warm lights flickering on in tiny doorways, a cat crossing the steps ahead. Smooth gimbal movement, travel-vlog energy, gentle breeze in bougainvillea, cinematic teal and warm-white palette.",
    tags: ["santorini", "blue hour", "travel", "island"],
    favorite: false,
    createdAt: 8,
  },
  {
    id: "seed-09",
    title: "Neon Rain City",
    category: "Cinematic",
    tool: "Sora",
    description: "A lone figure under a glowing umbrella in a neon-soaked alley.",
    prompt:
      "Wide cinematic shot of a lone figure with a glowing transparent umbrella standing in a rain-soaked neon alley, pink and cyan signs reflecting in puddles, steam rising from a vent, camera slowly craning up. Cyberpunk mood, volumetric light, film grain, moody synth atmosphere.",
    tags: ["neon", "rain", "cyberpunk", "night"],
    favorite: false,
    createdAt: 9,
  },
  {
    id: "seed-10",
    title: "Honey Drizzle Loop",
    category: "Food",
    tool: "Any tool",
    description: "A slow golden honey drizzle over warm pancakes — built to loop.",
    prompt:
      "Top-down slow-motion shot of golden honey drizzling in a thick ribbon over a tall stack of warm pancakes, honey pooling and dripping off the edges, soft morning light, wooden table and linen napkin in frame. Seamless looping motion, warm appetising tones, satisfying and calm.",
    tags: ["honey", "pancakes", "loop", "slow motion"],
    favorite: false,
    createdAt: 10,
  },
  {
    id: "seed-11",
    title: "Owl at Midnight",
    category: "Animals",
    tool: "Runway",
    description: "A barn owl turning its head in a moonlit barn.",
    prompt:
      "Close-up of a barn owl perched on an old wooden beam inside a moonlit barn, pale moonlight through broken slats, the owl slowly turning its head 180 degrees to look straight at the camera. Eerie but beautiful, dust motes floating, deep shadows, quiet night atmosphere.",
    tags: ["owl", "moonlight", "night", "barn"],
    favorite: false,
    createdAt: 11,
  },
  {
    id: "seed-12",
    title: "Desert Dunes at Sunrise",
    category: "Nature",
    tool: "Kling",
    description: "Wind rippling over endless dunes as the sun crests the horizon.",
    prompt:
      "Aerial shot gliding low over endless desert dunes at sunrise, wind rippling sand along the ridges, long shadows carving the curves, a tiny caravan of camels crossing far below. Epic scale, warm orange and soft violet sky, slow majestic movement, cinematic score feel.",
    tags: ["desert", "dunes", "sunrise", "aerial"],
    favorite: false,
    createdAt: 12,
  },
];
