import type { AnchorHTMLAttributes } from "react";

import { SiteConfig } from "siteConfig";

// Links that leave the site (Discord, Godot, GitHub, developer docs...) open in a new tab
// so readers keep the page they were on. Links to the site itself stay in the same tab.
const isExternalHref = (href: string | undefined): boolean => {
  if (!href || !/^https?:\/\//i.test(href)) {
    return false;
  }
  try {
    return new URL(href).hostname !== SiteConfig.domain;
  } catch {
    return true;
  }
};

export const MdxLink = (props: AnchorHTMLAttributes<HTMLAnchorElement>) => {
  if (!isExternalHref(props.href)) {
    return <a {...props} />;
  }
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
};
