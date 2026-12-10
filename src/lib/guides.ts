/**
 * Q&A guides.
 *
 * These exist to be *quoted* — by Google's rich results and, increasingly, by
 * the AI assistants women actually ask ("I'm burnt out, what do I do?").
 * That drives the shape of the content:
 *
 *   - every answer is self-contained, so it still makes sense when an assistant
 *     lifts it out of the page and shows it alone
 *   - answers stay in the 40-70 word range: long enough to be useful, short
 *     enough to be quoted whole rather than summarised away
 *   - questions are phrased the way a woman would actually type them
 *
 * Voice: warm, plain, frum-safe, never preachy. EXHALE is not a shiur, not
 * seminary, and not chizuk — the frum details are handled so she doesn't have
 * to think about them, and then nobody teaches her anything. Guides must never
 * drift into mussar or inspiration.
 *
 * Anything not verifiable from the retreat record, the kashrus page or the
 * terms page is deliberately routed to "ask us" rather than asserted.
 */

export type GuideQA = {
  q: string;
  a: string;
};

export type Guide = {
  slug: string;
  /** Eyebrow label above the H1. */
  eyebrow: string;
  /** On-page H1. */
  title: string;
  /** <title> — keep under ~60 chars so it isn't truncated in results. */
  metaTitle: string;
  /** Meta description — keep under ~155 chars. */
  description: string;
  /** Short standfirst under the H1. */
  intro: string;
  qas: GuideQA[];
  /** ISO date, surfaced as dateModified in JSON-LD. */
  updated: string;
  related: string[];
};

export const guides: Guide[] = [
  {
    slug: "frum-mother-burnout",
    eyebrow: "Coping",
    title: "Burnout when you're a frum mother",
    metaTitle: "Burnout as a Frum Mother — Questions & Answers",
    description:
      "Honest answers about exhaustion, short fuses and running on empty as a religious mother — what burnout actually is, and what helps.",
    intro:
      "The questions women ask when they are past tired and don't quite have a word for it.",
    updated: "2026-09-02",
    related: ["taking-time-away-guilt", "retreat-vs-therapy-vs-shabbos-away"],
    qas: [
      {
        q: "How do I know if I'm burnt out or just tired?",
        a: "Tired lifts after a good night's sleep. Burnout doesn't. The clearest sign is that rest stops working — you sleep, and wake up just as flat. Alongside that: a much shorter fuse, dreading ordinary tasks, and feeling numb about things you used to enjoy. Tired is a state. Burnout is an accumulation.",
      },
      {
        q: "Is it normal to feel this way when my life is objectively good?",
        a: "Yes, and it's one of the most common things women say. Burnout isn't caused by a bad life — it's caused by an unrelieved one. You can love your husband, your children and your home, and still be running a workload with no gaps in it. Gratitude and exhaustion sit together comfortably.",
      },
      {
        q: "I snap at my kids and then feel terrible about it. What's happening?",
        a: "Patience is a resource, not a character trait, and it runs out. When you're depleted, the gap between feeling irritated and acting on it gets very small. The guilt afterwards is real but it isn't information about who you are — it's information about how depleted you've become.",
      },
      {
        q: "Why doesn't sleep fix it?",
        a: "Because sleep repays a sleep debt, and burnout is a different debt. What's usually missing isn't hours — it's stretches of time where nobody needs anything from you and you're not tracking anyone else's needs in the background. That mental offloading is what's actually depleted, and sleep doesn't restore it.",
      },
      {
        q: "Does feeling like this mean something is wrong with my emunah?",
        a: "No. Being depleted is a physical and emotional state, not a spiritual verdict, and treating it as one usually just adds a layer of guilt on top of the exhaustion. Plenty of women carrying real emunah are also completely worn out. The two questions are separate, and the tiredness is worth addressing on its own terms.",
      },
      {
        q: "What actually helps when you can't change your circumstances?",
        a: "Three things, consistently: genuine breaks where you're not on call, being cared for rather than doing the caring, and lowering the number of decisions you have to make. Most mothers can't reduce their responsibilities much — but the cumulative load eases noticeably when the breaks are real rather than theoretical.",
      },
      {
        q: "I can't go anywhere. What can I do this week?",
        a: "Pick one thing that removes decisions rather than adding an activity. Hand over one recurring task completely, not just for one night. Leave the house without a purpose for an hour. Say no to one thing you'd normally absorb. Small, but it has to be a genuine subtraction — adding self-care to an overloaded list rarely works.",
      },
      {
        q: "When should I speak to a professional?",
        a: "If the flatness has lasted more than a few weeks, if you're struggling to function day to day, if you're not sleeping or eating normally, or if you have thoughts of harming yourself — speak to your doctor or a mental health professional. Rest helps exhaustion. It isn't a treatment for depression or anxiety, and those deserve proper care.",
      },
      {
        q: "Will going away actually help, or is it just a band-aid?",
        a: "It won't change what you come home to, and anyone promising otherwise is overselling. What a real break does is interrupt the depletion and give you back some capacity — which is usually what's needed to make anything else manageable. Think of it as restoring the reserve, not solving the workload.",
      },
    ],
  },
  {
    slug: "taking-time-away-guilt",
    eyebrow: "Coping",
    title: "The guilt of going away without your family",
    metaTitle: "Going Away Without Your Husband and Kids — Q&A",
    description:
      "Is it okay to go away on your own? Honest answers on guilt, logistics, telling your children, and whether it's fair to ask your husband to cover.",
    intro:
      "Most women decide they want to go long before they decide they're allowed to.",
    updated: "2026-09-02",
    related: ["frum-mother-burnout", "coming-on-your-own"],
    qas: [
      {
        q: "Is it okay to go away without my husband and children?",
        a: "Yes. A couple of nights away is not abandonment, and framing it that way is usually the guilt talking rather than an actual assessment. Your children will be looked after by people who love them. The version of you that comes home rested is worth more to your family than the two days you were gone.",
      },
      {
        q: "I feel selfish even considering it.",
        a: "That feeling is extremely common and it isn't evidence of anything. Almost every woman who goes says the same sentence beforehand. Consider that you'd tell a friend in your position to go without hesitating — the standard you're holding yourself to is one you don't apply to anyone else.",
      },
      {
        q: "My husband works hard too. Is it fair to ask him to cover?",
        a: "It's a fair thing to discuss rather than assume the answer to. Most husbands, asked directly, would rather manage a couple of days than watch their wife run on empty for another year. It also helps to frame it as a two-way arrangement — you cover something for him in return.",
      },
      {
        q: "Who will manage the house while I'm gone?",
        a: "Whoever is there. Practically: write down the non-obvious things — medication, pickup times, which child needs what — and then hand it over properly rather than managing remotely. The handover is the work. Once it's done, it's done. Things will be done differently, and differently is usually fine.",
      },
      {
        q: "How do I tell my children I'm going away?",
        a: "Simply and without apology, a few days ahead. Children take their cue from your tone — if you present it as normal, most treat it as normal. Tell them where you'll be, who's looking after them, and when you're back. Avoid over-explaining or over-promising; it reads as anxiety and invites more.",
      },
      {
        q: "What if my kids get upset?",
        a: "Some do, briefly, usually at the moment you leave and rarely for long afterwards. It's worth knowing that a child being sad you're going is not the same as a child being harmed by you going. Short separations that end reliably are how children learn that you come back.",
      },
      {
        q: "What if something happens while I'm away?",
        a: "You're reachable and you can come home. That's genuinely the whole answer. Being two hours away is not being unreachable, and the scenarios that feel vivid at 2am are almost never the ones that occur. Leave your details with whoever's covering and let that be enough.",
      },
      {
        q: "How long should I go for?",
        a: "Two nights is the usual sweet spot. One night is mostly travel and you barely land before it's over. Two nights gives you a full day in the middle with nothing attached to it, which is where the actual rest happens — and it's short enough that the logistics at home stay simple.",
      },
      {
        q: "How do I stop thinking about home once I'm there?",
        a: "Expect the first several hours to be noisy — most women spend them mentally running the household from a distance. It passes, usually by the first evening. Not checking in constantly helps more than anything; every check-in restarts the clock on settling.",
      },
    ],
  },
  {
    slug: "what-happens-at-a-womens-retreat",
    eyebrow: "Practical",
    title: "What actually happens at a women's retreat",
    metaTitle: "What Happens at a Women's Retreat — Honest Q&A",
    description:
      "What a women's retreat actually involves — the schedule, whether you have to join in, group sharing, phones, what to wear, and what it isn't.",
    intro:
      "Written for women who want to know exactly what they're walking into before they commit.",
    updated: "2026-09-02",
    related: ["coming-on-your-own", "kashrus-away-from-home"],
    qas: [
      {
        q: "Is this a shiur, or some kind of inspirational programme?",
        a: "No. Nobody is going to teach you, inspire you, or give you something to work on. There's no speaker, no theme you're meant to absorb, and nothing you're expected to come away having learned. It's a few days of rest with the practical details handled — that's genuinely the entire concept.",
      },
      {
        q: "So what actually fills the day?",
        a: "Less than you'd think, deliberately. There's morning movement, meals at unhurried times, some workshops and activities in the afternoon, and a bonfire kumzits in the evening. Between all of it are long stretches with nothing scheduled — and the empty stretches are the point, not the gaps between the point.",
      },
      {
        q: "Do I have to join in with everything?",
        a: "Nothing is required. The movement session, the workshops, the evening gathering — all of them are invitations. Women sleep through sessions, read instead, go for a walk, or sit and do nothing, and none of that is remarked on. There is no register and nobody chasing you.",
      },
      {
        q: "Will there be group sharing? I don't want to talk about my feelings in a circle.",
        a: "You will never be put on the spot. There's no processing circle, no going round the room, and no expectation that you disclose anything about yourself. Some women end up in long conversations they didn't plan; others speak to almost nobody. Both are completely normal.",
      },
      {
        q: "What are the sleeping arrangements?",
        a: "Furnished glamping tents — actual beds, proper linens, towels and basic toiletries provided. Accommodation options differ, so check which one you're booking for the occupancy and layout. If sharing or not sharing matters to you, it's worth sorting at the point of registration rather than after.",
      },
      {
        q: "Is it women only?",
        a: "Yes, entirely. That's not a feature added on — it's the basic premise, and it's what makes the atmosphere what it is.",
      },
      {
        q: "What do I wear?",
        a: "Whatever you're comfortable in, among women. Practically: layers, because desert nights are cool even in summer, and comfortable shoes for walking on uneven ground. Nobody dresses up. A full packing list is sent once you've registered.",
      },
      {
        q: "Do I have to hand in my phone?",
        a: "No. Nobody confiscates anything and there's no digital detox you're signed up to. Most women find they check it far less than usual within about half a day, simply because there's nothing pulling at them — but that happens on its own, not because it was imposed.",
      },
      {
        q: "What if I just want to sleep the entire time?",
        a: "Then sleep the entire time. It's a completely legitimate way to spend it, and more women do it than you'd expect — particularly on the first day. Nobody will come and find you, and nobody will comment.",
      },
      {
        q: "Who else will be there?",
        a: "A small group of women, kept deliberately small so the food can be prepared with care and every guest is known by name. They tend to be women at a similar point — running households, working, and long overdue a break. Many arrive not knowing anybody.",
      },
    ],
  },
  {
    slug: "kashrus-away-from-home",
    eyebrow: "Practical",
    title: "Kashrus when you're away from your own kitchen",
    metaTitle: "Kashrus Away From Home — Retreat Q&A",
    description:
      "How to check kashrus standards before booking anything away from home, and the hechsherim EXHALE's kitchen works with.",
    intro:
      "The questions worth asking before you eat anywhere you haven't kashered yourself.",
    updated: "2026-09-02",
    related: ["what-happens-at-a-womens-retreat", "cost-and-spending-on-yourself"],
    qas: [
      {
        q: "How do I check whether a retreat's kashrus is reliable?",
        a: "Ask three specific things: who the hechsher is, which hechsherim they accept on incoming products, and whether the kitchen is under supervision for the duration of your stay. A place that can answer all three immediately and in writing is telling you something. Vagueness is the warning sign, not strictness.",
      },
      {
        q: "Whose hashgacha is EXHALE's food under?",
        a: "The kitchen operates under Rabbi Lewin's Mehadrin Hechsher. The full list of hechsherim accepted on products coming into the kitchen is published on the kashrus page rather than summarised — so you can check it against your own standards before you book, instead of asking on arrival.",
      },
      {
        q: "Which hechsherim do you accept on products?",
        a: "Badatz Eidah Chareidis, Badatz Mehadrin (Rav Rubin), Sheiris Yisroel, Landau, Kehilos for meat and chicken only, Vaadat Mehadrin of Tenuva for dairy, Beefland meats under Rav Shmuel Aryeh Levine, and chicken under Rav Mordechai Gross. The kashrus page lists each one with its specific note.",
      },
      {
        q: "What if my family holds by something not on that list?",
        a: "Ask before you book rather than after. Standards vary legitimately between families, and the honest answer is that no single kitchen matches everybody. It's a short conversation and far better had in advance — we'd rather tell you plainly than have you arrive and find it doesn't work for you.",
      },
      {
        q: "Can you handle dietary needs as well as kashrus?",
        a: "Yes — vegetarian, vegan, gluten-free and most other requirements are accommodated. Put them in the registration form clearly rather than mentioning them on arrival, so the kitchen can plan properly. Being catered for without having to negotiate it at every meal is a large part of what makes the break restful.",
      },
      {
        q: "Why does this matter so much on a retreat specifically?",
        a: "Because if you're checking, asking or quietly worrying about the food, you aren't resting — you're working. For most frum women the kitchen is one of the heaviest ongoing mental loads. Handing it over completely, without reservations, is the difference between a holiday and an actual break.",
      },
      {
        q: "Is there separate meat and dairy?",
        a: "Yes. If you have a specific question about the kitchen setup, keilim or a particular product, ask us directly and you'll get a straight answer rather than a reassurance.",
      },
      {
        q: "Can I see the kashrus details before I commit?",
        a: "Yes, and you should. It's all published openly on the kashrus page, with the certifications shown. Anywhere reluctant to put this in front of you before you've paid is worth reconsidering.",
      },
    ],
  },
  {
    slug: "after-yom-tov-recovery",
    eyebrow: "Timing",
    title: "Recovering after Yom Tov",
    metaTitle: "Exhausted After Yom Tov — Q&A for Mothers",
    description:
      "Why Tishrei and Pesach flatten mothers, how long recovery actually takes, and how to plan the year so the next one lands more softly.",
    intro:
      "The wipe-out after a chag is predictable, seasonal, and almost never planned for.",
    updated: "2026-09-02",
    related: ["frum-mother-burnout", "taking-time-away-guilt"],
    qas: [
      {
        q: "Why am I so wiped out after Yom Tov?",
        a: "Because you ran a sustained operation — catering, hosting, cleaning, managing children out of routine — usually across weeks, usually while everyone else was off. The exhaustion isn't disproportionate. It's the accurate cost of what you actually did, arriving late because there was no room for it at the time.",
      },
      {
        q: "Is it normal to feel low once the chag is over?",
        a: "Very. The drop after an intense, high-demand stretch is well recognised — the adrenaline that carried you through recedes and everything you postponed lands at once. Add the anticlimax of the house emptying out, and a flat week or two afterwards is the norm rather than a sign something's wrong.",
      },
      {
        q: "How long does it take to recover from Tishrei?",
        a: "Longer than most women allow for. Cheshvan tends to be the hardest month of the year precisely because it's treated as back-to-normal when the debt from Tishrei hasn't been paid. Assume weeks, not days — and note that going straight back to full pace is what stretches it out.",
      },
      {
        q: "When is the hardest time of year for frum mothers?",
        a: "Broadly three: the run-up to Pesach, the whole of Tishrei, and the long stretch of summer bein hazmanim with children home. They're different kinds of hard — Pesach is physical, Tishrei is relentless, summer is unstructured — but each ends with mothers considerably more depleted than they started.",
      },
      {
        q: "When's the best time to actually go away?",
        a: "After the intensity, not during the lull before it. Post-Pesach and post-Tishrei are the two windows where a break does the most work, because you're recovering from something specific rather than topping up generally. Early summer, before bein hazmanim, is the other sensible one.",
      },
      {
        q: "How do I plan so next Yom Tov is less brutal?",
        a: "Book the recovery at the same time you start the preparation, not afterwards. The reason it never happens is that by the time you're free enough to arrange something, you're too depleted to organise it. Putting a date in before the season starts is the single most effective change.",
      },
      {
        q: "Everyone else seems to manage. What's wrong with me?",
        a: "Nothing, and they mostly don't. What you're comparing against is other women's public composure, which is not the same thing as their private state. Ask two or three friends directly how they're doing after Yom Tov and the answers tend to be strikingly similar to yours.",
      },
    ],
  },
  {
    slug: "coming-on-your-own",
    eyebrow: "Practical",
    title: "Coming on your own when you don't know anyone",
    metaTitle: "Going to a Retreat Alone — Q&A",
    description:
      "What it's actually like to attend a women's retreat on your own — who else comes alone, rooming, and what happens if you'd rather keep to yourself.",
    intro:
      "The most common thing women worry about, and the one that resolves fastest.",
    updated: "2026-09-02",
    related: ["what-happens-at-a-womens-retreat", "taking-time-away-guilt"],
    qas: [
      {
        q: "Can I come on my own?",
        a: "Yes, and a large proportion of women do. Coming alone is unremarkable here — it's close to the default. Nobody will ask why you came by yourself, and you won't be the odd one out in a group of pre-formed pairs.",
      },
      {
        q: "Will I be the only one who doesn't know anybody?",
        a: "No. Most women arrive knowing nobody, which is precisely why it works — everyone is in the same position at the same moment, so nobody has to break into an established group. The women who come with a friend are usually the minority.",
      },
      {
        q: "I'm quite introverted. Will I be forced to socialise?",
        a: "No. There's no icebreaker, no pairing exercise and no expectation that you circulate. Meals are the natural point of contact and everything else is optional. Plenty of women speak to almost nobody for the first day and find they warm up on their own schedule, or don't.",
      },
      {
        q: "What if I don't click with anyone?",
        a: "Then you've had two quiet nights away with good food and nothing asked of you, which was the point. The social side is a bonus rather than the product. It's worth going in with that expectation — the women who enjoy it most tend to be the ones who came for the rest.",
      },
      {
        q: "Do I have to share a room with a stranger?",
        a: "It depends which accommodation option you book, so check the occupancy before you pay rather than after. If having your own space matters to you, say so at registration — it's much easier to arrange in advance than to change once the group is allocated.",
      },
      {
        q: "What if I'm much older or younger than everyone else?",
        a: "The range is usually wider than women expect, and it matters less than you'd think — what people have in common is the stage of life and the depletion, not the birth year. Conversations tend to organise around that rather than around age.",
      },
      {
        q: "Can I come with a friend or my sister?",
        a: "Yes, and many do. If you want to be roomed together, note it at registration. Worth saying: coming as a pair works best when you both give each other permission to disappear separately for stretches — the women who stay welded together sometimes rest less than the ones who came alone.",
      },
    ],
  },
  {
    slug: "retreat-vs-therapy-vs-shabbos-away",
    eyebrow: "Deciding",
    title: "Retreat, therapy, or a Shabbos away?",
    metaTitle: "Retreat vs Therapy vs Shabbos Away — Which Do You Need?",
    description:
      "An honest comparison of a women's retreat, therapy, a hotel break and a Shabbos away — what each one does, and when a retreat is the wrong choice.",
    intro:
      "These solve different problems. Picking the wrong one is why breaks sometimes don't work.",
    updated: "2026-09-02",
    related: ["frum-mother-burnout", "cost-and-spending-on-yourself"],
    qas: [
      {
        q: "Is a retreat a substitute for therapy?",
        a: "No, and it shouldn't be treated as one. Therapy addresses how you think, cope and process, over time, with a trained professional. A retreat addresses depletion. If what you're dealing with is anxiety, depression, grief or trauma, therapy is the appropriate route and a few days away won't stand in for it.",
      },
      {
        q: "I'm already in therapy. Is a retreat still worth it?",
        a: "Often yes — they work on different things and don't compete. Several women find the space useful precisely because it gives them room to sit with what they're already working through, without a household running in the background. If in doubt, ask your therapist; most have a clear view.",
      },
      {
        q: "What's the difference between a retreat and a Shabbos away?",
        a: "A Shabbos away is usually still social and often still hosted — you're a guest, which carries its own low-level obligations. A retreat asks nothing of you. The other difference is duration: two nights midweek gives you a full unclaimed day, which a Shabbos rarely does.",
      },
      {
        q: "Wouldn't a hotel be the same thing, and cheaper?",
        a: "It can be, and for some women it genuinely is the right answer. The differences are that a hotel leaves you to fill the time and sort your own food — including the kashrus — and that you're alone rather than among women in the same position. If what you want is a locked door and silence, book the hotel.",
      },
      {
        q: "When is a retreat the wrong choice?",
        a: "If you're in crisis, if you're hoping it will resolve something in your marriage, if you'd spend the whole time anxious about home, or if the cost would create real financial strain. Under any of those, the money is better spent elsewhere and the timing is wrong.",
      },
      {
        q: "How do I decide?",
        a: "Ask what specifically is wrong. If you're sad, stuck or struggling to cope — therapy. If you need to reconnect with your husband — go away together. If you're functioning but running on empty and cannot remember the last time nobody needed you — that's the gap a retreat fills.",
      },
      {
        q: "Can I do more than one?",
        a: "Yes, and the combination often works better than either alone. Therapy plus a genuine break addresses both the processing and the depletion. They're complementary, not alternatives — the mistake is expecting either one to do the other's job.",
      },
    ],
  },
  {
    slug: "cost-and-spending-on-yourself",
    eyebrow: "Deciding",
    title: "The cost, and the guilt of spending it on yourself",
    metaTitle: "Women's Retreat Cost — And Spending It On Yourself",
    description:
      "What a women's retreat in Israel costs, what's included, how deposits and payment work, and the honest question of spending money on yourself.",
    intro:
      "The conversation most women have with themselves privately, and rarely out loud.",
    updated: "2026-09-02",
    related: ["retreat-vs-therapy-vs-shabbos-away", "taking-time-away-guilt"],
    qas: [
      {
        q: "What does a women's retreat in Israel cost?",
        a: "It varies by accommodation option, and current prices are listed on the retreat page rather than quoted here so you're never working from stale figures. What's worth comparing is what's included — a lower headline price with meals excluded frequently ends up higher once you've eaten for three days.",
      },
      {
        q: "What's included in the price?",
        a: "Accommodation, every meal from the arrival dinner through to the closing breakfast, the morning movement sessions, the workshops and activities, and a welcome amenity kit. Linens, towels and basic toiletries are provided. In practice, once you've arrived you shouldn't need to spend anything further.",
      },
      {
        q: "Do I have to pay the whole thing upfront?",
        a: "No. You can secure your place with a deposit at registration, and the remaining balance isn't due until the end of the retreat. You can also pay in full at registration if you'd rather have it done. Both options are offered at checkout.",
      },
      {
        q: "The balance is really only due at the end?",
        a: "Yes — at the end of the retreat, not before it. It's unusual, and it's deliberate: it means you're not paying the bulk of it while you're still deciding whether it was worth it. The deposit holds your place and the rest follows afterwards.",
      },
      {
        q: "Can I pay in dollars?",
        a: "Yes. Card payments can be made in either shekels or dollars — you choose the currency on the payment page, and the rate is quoted and fixed for that payment. Pricing and balances are accounted for in shekels.",
      },
      {
        q: "I feel guilty spending this on myself.",
        a: "Almost every woman says so. One reframe that tends to land: work out what you spend annually on things that keep the household running smoothly, then notice that you are also infrastructure. Nobody calls the boiler service self-indulgent. Whether it's affordable is a fair question — whether you're worth it isn't.",
      },
      {
        q: "Can my husband give it as a gift?",
        a: "Yes, and it's a common way it happens — often for a birthday or anniversary, and often because he's noticed the state you're in before you've admitted it. If that's easier than deciding to spend it on yourself, it's a perfectly good route in.",
      },
      {
        q: "What if I need to cancel?",
        a: "The cancellation terms, including the refund windows, are set out in full on the terms page — read them before you book rather than relying on a summary. If your circumstances are unusual or something has changed, contact us directly and we'll talk it through.",
      },
      {
        q: "Is it worth the money?",
        a: "That depends entirely on where you're starting from. If you're moderately tired and generally coping, probably not — take a quiet weekend. If you've been running on empty for a year or more and can't remember the last unclaimed day you had, the women in that position are the ones who say it was.",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function getRelatedGuides(guide: Guide): Guide[] {
  return guide.related
    .map(getGuide)
    .filter((g): g is Guide => Boolean(g));
}

export const guideSlugs = guides.map((g) => g.slug);
