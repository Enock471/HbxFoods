export type SocialLink = {
  name: string;
  handle: string;
  url: string;
};

export const contactInfo = {
  emails: ["info@hbxfoods.com", "supply@hbxfoods.com"] as const,
  whatsapp: {
    e164: "919817575257",
    display: "+91 98175 75257",
    href: "https://wa.me/919817575257?text=Hello%20HBX%20Foods%2C%20I%20would%20like%20to%20enquire%20about%20your%20products.",
  },
  address: "India",
  social: [
    {
      name: "LinkedIn",
      handle: "HBX Foods",
      url: "https://www.linkedin.com/company/hbx-foods/",
    },
    {
      name: "Instagram",
      handle: "HBX.Foods",
      url: "https://www.instagram.com/hbx.foods",
    },
    {
      name: "Facebook",
      handle: "HBX Foods",
      url: "https://www.facebook.com/profile.php?id=61593987086248",
    },
  ] satisfies SocialLink[],
};

export const visibleSocialLinks = contactInfo.social.filter(
  (link) => link.url.trim().length > 0,
);
