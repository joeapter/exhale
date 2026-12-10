import type { Metadata } from "next";
import HomeHero from "@/components/sections/HomeHero";
import HomeIntro from "@/components/sections/HomeIntro";
import HomeExperience from "@/components/sections/HomeExperience";
import HomeAtmosphere from "@/components/sections/HomeAtmosphere";
import HomeTestimonials from "@/components/sections/HomeTestimonials";
import HomeRetreatCTA from "@/components/sections/HomeRetreatCTA";
import HomeWhisperWaitlist from "@/components/sections/HomeWhisperWaitlist";
import { getSiteImage } from "@/lib/site-images";
import { getHomeContent } from "@/lib/home-content";
import { getWhisperMode } from "@/lib/site-settings";
import { getFeaturedRetreat, retreatCta } from "@/lib/featured-retreat";

export const metadata: Metadata = {
  // `absolute` bypasses the root "%s — EXHALE" template, which would
  // otherwise render "EXHALE — Luxury Escapes for Women — EXHALE".
  title: { absolute: "EXHALE — Luxury Escapes for Women" },
  description:
    "Women-only luxury escapes in Israel. Rest, nourishment, stillness and beauty — a few days to return to yourself.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [featured, heroImage, introImage, content, whisperMode] = await Promise.all([
    getFeaturedRetreat(),
    getSiteImage("hero_home"),
    getSiteImage("intro_home"),
    getHomeContent(),
    getWhisperMode(),
  ]);

  const experiences = [1, 2, 3].map((number) => ({
    number: content[`home.experience.${number}.number`],
    title: content[`home.experience.${number}.title`],
    body: content[`home.experience.${number}.body`],
  }));

  return (
    <>
      <HomeHero
        retreatEyebrow={content["home.hero.eyebrow"]}
        hasUpcomingRetreat={Boolean(featured)}
        ctaLabel={featured ? retreatCta(featured.status) : "Explore retreats"}
        heroImage={heroImage}
        titleLine1={content["home.hero.titleLine1"]}
        titleLine2={content["home.hero.titleLine2"]}
        body={content["home.hero.body"]}
      />
      {whisperMode ? (
        <>
          <HomeWhisperWaitlist title={content["home.whisper.title"]} />
          <HomeTestimonials />
        </>
      ) : (
        <>
          <HomeIntro
            eyebrow={content["home.intro.eyebrow"]}
            titleLine1={content["home.intro.titleLine1"]}
            titleLine2={content["home.intro.titleLine2"]}
            body1={content["home.intro.body1"]}
            body2={content["home.intro.body2"]}
            linkLabel={content["home.intro.linkLabel"]}
            imageSrc={introImage ?? undefined}
          />
          <HomeExperience
            eyebrow={content["home.experience.eyebrow"]}
            titleLine1={content["home.experience.titleLine1"]}
            titleLine2={content["home.experience.titleLine2"]}
            experiences={experiences}
          />
          <HomeAtmosphere
            titleLine1={content["home.atmosphere.titleLine1"]}
            titleLine2={content["home.atmosphere.titleLine2"]}
          />
          <HomeTestimonials />
          <HomeRetreatCTA retreat={featured} />
        </>
      )}
    </>
  );
}
