// Temporary "Christmas" room for Brain Jumble.
// Only appears from 1 Dec 2026 to the end of 30 Dec 2026 (add ?xmas=1 to the address to preview, ?xmas=0 to hide).
// After that the room vanishes by itself and any saved Christmas pick falls back to Classic.
// To remove for good: delete this file and the three "xmas" lines in words.js.

const w = s => s.trim().split(/\s+/);

export const XMAS_ON = (() => {
  const now = new Date();
  const inSeason = now >= new Date(2026, 11, 1) && now < new Date(2026, 11, 31);
  const q = typeof location !== "undefined" ? /[?&]xmas=([01])/.exec(location.search) : null;
  return q ? q[1] === "1" : inSeason;
})();

export const XMAS_ROOM = {
  id: "xmas", name: "Christmas", emoji: "🎄", door: "#F2B4B4", blurb: "Santa, sprouts and sleigh bells",
  words: w(`Santa Rudolph reindeer elf elves sleigh stocking tinsel bauble turkey sprouts pudding mince-pie cracker paper-hat bad-joke
    snowman snowball igloo mistletoe holly ivy carol jingle chimney present wrapping-paper Sellotape gift parcel Grinch Scrooge
    Nativity angel shepherd star manger advent tree fairy-lights fireplace sherry eggnog mulled-wine gingerbread candy-cane chestnut
    roast cranberry stuffing gravy leftovers Boxing-Day Quality-Street selection-box Secret-Santa Christmas-jumper snow-globe Yule
    winter frost icicle sleigh-bells ho-ho-ho! Noel North-Pole wishlist naughty-list nice-list grotto Queen's-speech carol-singer
    wrap unwrap carol decorate jingle stuff hang twinkle sparkle festive jolly merry snowy frosty magical tipsy stuffed naughty nice cosy
    glittery sprout-juice chimney-sweep tangerine pigs-in-blankets nutcracker wreath candle snowflake Jack-Frost`),
  prompts: [
    "What Santa really does in July", "A review of Mum's Christmas dinner", "The note left out for Santa", "Why Rudolph's nose is red",
    "The worst present I ever got", "What the elves say about the boss", "A Christmas cracker joke that flopped", "Dad's Christmas Eve plan",
    "The turkey's last words", "What the sprouts are plotting", "A letter to Santa from a very naughty adult", "The Grinch's complaint to the council",
    "Why the tree fell over again", "Nan after her third sherry", "A carol nobody asked for", "The reindeer's group chat",
    "What the snowman said when the sun came out", "The Secret Santa gift nobody wanted", "Instructions for untangling fairy lights",
    "A new Christmas jumper slogan", "What the stocking hopes to hold", "The Queen's speech if it was about sprouts",
    "Santa's out-of-office reply", "A Christmas song for the very tired", "Why the dog ate the pudding", "The worst thing to find in a cracker",
    "Mistletoe etiquette gone wrong", "What the angel on the tree can see", "A toast at the family Christmas table",
    "The Boxing Day leftovers report", "A tip for wrapping presents badly", "What the elf on the shelf did last night",
    "The chimney's complaint to Santa", "Christmas dinner, reviewed by a pigeon", "Santa's sat-nav gave up"
  ]
};

export const XMAS_PERSONA = {
  open: w("ho-ho-ho! oh hello sorry merry mate"), end: ["!", "!", "."],
  verbs: w("wrap unwrap carol decorate jingle stuff hang twinkle sparkle"),
  adjs: w("festive jolly merry snowy frosty magical tipsy stuffed naughty nice cosy glittery"),
  tpl: [
    "{SA} {s} {N} [in|on|under] {N} !", "[I|we] [will|can|must] {v} {N} [and|then] {v} {N} !",
    "{S} is {a} [and|but] I {v} {N} !", "{i} {N} [and|then] {i} {N} !", "{x} {S} {W} {N} !",
    "my {n1} is {a} [and|but] your {n1} is {a} !", "{S} {W} {N} [in|on|under] {N} !", "beware {A} !"
  ]
};

export const XMAS_CREW = w("Holly Noel Nicholas Carol Robin");
