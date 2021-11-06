import { GoLocation } from "react-icons/go";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import colors from "../configs/colors";

const contactPageContent = {
  hero: {
    title: "Contact 1K Kirana Bazaar team",
    description:
      "Whether you have a question about returns, cancellations, advice or anything else, our team is ready to answer all your questions.",
    image: "/assets/images/contact/hero.svg",
  },
  title: "Contact us",
  sidebar: {
    title: "Get in touch",
    description:
      "If you would like to distribute your products through us, drop us a line!",
    items: [
      // {
      //   image: (
      //     <GoLocation
      //       size={23}
      //       style={{
      //         color: colors.primary,
      //       }}
      //     />
      //   ),
      //   text:
      //     "STEP 01 WorkSpaces, 25-B, Institutional Area, Sector 32, Gurgaon 122001, Haryana",
      //   link: "",
      // },
      {
        image: (
          <HiOutlineMail
            size={23}
            style={{
              color: colors.primary,
            }}
          />
        ),
        text: "support@1knetworks.com",
        link: "mailto:support@1knetworks.com",
      },
      // {
      //   image: (
      //     <HiOutlinePhone
      //       size={23}
      //       style={{
      //         color: colors.primary,
      //       }}
      //     />
      //   ),
      //   text: "9999999999",
      //   link: "tel:9999999999",
      // },
    ],
  },
};

export default contactPageContent;
