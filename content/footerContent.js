import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";

const footerContent = {
  about: {
    image: "/assets/icons/1k-logo.svg",
    title: "1k Networks",
    downloadApp: {
      title: "Download 1K Kirana App from playstore",
      image: "/assets/images/playstore-download.png",
      link:
        "https://play.google.com/store/apps/details?id=com.niyotail.consumer",
    },
  },
  contact: {
    title: "Contact",
    address:
      "STEP 01 WorkSpaces, 25-B, Institutional Area, Sector 32, Gurgaon 122001, Haryana",
    email: {
      link: "mailto:support@1knetworks.com",
      title: "support@1knetworks.com",
    },
  },
  links: {
    title: "Quick Links",
    items: [
      // {
      //   title: "FAQ's",
      //   link: "/frequently-asked-questions",
      // },
      {
        title: "About Us",
        link: "/about",
      },
      {
        title: "Our Apps",
        link: "/download-1k-apps",
      },
      {
        title: "Become Partner",
        link: "/become-partner",
      },
      {
        title: "Contact Us",
        link: "/contact",
      },
      {
        type: "external",
        title: "Careers",
        link: "https://angel.co/company/1knetworks/jobs",
      },
      {
        title: "Offers",
        link: "/offers",
      },
    ],
    items2: [
      {
        title: "Privacy Policy",
        link: "/privacy-policy",
      },
      {
        title: "Terms of use",
        link: "/terms-of-use",
      },

      {
        title: "Refund & Cancellation",
        link: "/refund-and-cancellation-policy",
      },
    ],
  },
  copyright: {
    title:
      "Copyright © 2020 Odicea Distribution Technologies Pvt. Ltd. | All rights reserved",
    socialLinks: {
      title: "Follow Us:",
      items: [
        {
          type: "facebook",
          title: "Follow us on Facebook",
          link: "https://www.facebook.com/1KKiranaBazaar/",
          image: <FaFacebookF />,
        },
        {
          type: "linkedin",
          title: "Follow us on LinkedIn",
          link: "https://www.linkedin.com/company/1knetworks/",
          image: <FaLinkedinIn />,
        },
      ],
    },
  },
};

export default footerContent;
