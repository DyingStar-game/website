import { NewsSection } from "@app/[locale]/(landing)/_components/newsSection";
import { CtaWithButton } from "@components/DS/CTA/ctaWithButton";
import { JsonLd } from "@components/DS/jsonLd";
import { LogoDiscordSvg } from "@components/svg/logoDiscord";
import { LINKS } from "@feat/navigation/Links";
import { LayoutMain } from "@feat/page/layout";
// This is necessary because NEXT_PUBLIC_DISCORD_INVITE_ID is a variable that can be used in both the front and back ends.
import { env } from "@lib/env/client";
import { combineWithParentMetadata } from "@lib/metadata";
import { createLocalizedUrl } from "@lib/serverUrl";
import type { ResolvingMetadata } from "next";
import { getTranslations } from "next-intl/server";
import type { VideoGame, WebSite, WithContext } from "schema-dts";

export const generateMetadata = async (
  props: {
    params: Record<string, string>;
    searchParams?: Record<string, string | string[] | undefined>;
  },
  parent: ResolvingMetadata,
) => {
  const t = await getTranslations("Landing.Metadata");

  const mergeFn = combineWithParentMetadata({
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    openGraph: {
      url: LINKS.Landing.Landing.href(),
      type: "website",
    },
    alternates: {
      canonical: LINKS.Landing.Landing.href(),
    },
  });
  return mergeFn(props, parent);
};

const HomePage = async (props: PageProps<"/[locale]">) => {
  const locale = (await props.params).locale;
  const t = await getTranslations("Landing");

  const websiteJsonLd: WithContext<WebSite> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: t("JsonLd.WebSite.name"),
    url: createLocalizedUrl(locale, LINKS.Landing.Landing.href()),
    description: t("JsonLd.WebSite.description"),
    inLanguage: locale,
  };

  const videoGameJsonLd: WithContext<VideoGame> = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: t("JsonLd.VideoGame.name"),
    description: t("JsonLd.VideoGame.description"),
    inLanguage: locale,
  };

  return (
    <>
      <CtaWithButton
        title={t("CTA.contribute.title")}
        titleAs={"h1"}
        action={{
          label: t("CTA.contribute.action"),
          // The contribute page is hidden for now: the developer docs explain how to start.
          href: LINKS.Project.DeveloperDocs.href(),
          target: "_blank",
          rel: "noopener noreferrer",
        }}
      />

      <LayoutMain size="full">
        <NewsSection />
        {/* <ProjectDescriptionSection /> */}
        {/* <TaskSection /> */}
        <CtaWithButton
          title={t("CTA.discord.title")}
          action={{
            label: t("CTA.discord.action"),
            icon: <LogoDiscordSvg />,
            href: `https://discord.gg/${env.NEXT_PUBLIC_DISCORD_INVITE_ID}`,
            target: "_blank",
          }}
        />
        {/* <YoutubeSection /> */}
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={videoGameJsonLd} />
      </LayoutMain>
    </>
  );
};

export default HomePage;
