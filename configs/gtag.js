import getConfig from "next/config";

const { publicRuntimeConfig } = getConfig();

// - TODO - Import from env
const GA_TRACKING_ID = publicRuntimeConfig.GA_TRACKING_ID;

// - For Page View
const pageview = (url) => {
  if (GA_TRACKING_ID) {
    window.gtag("config", GA_TRACKING_ID, {
      page_path: url,
    });
  }
};

// - For generating event
const event = ({ action, category, label, value }) => {
  window.gtag("event", action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

export { event, pageview, GA_TRACKING_ID };
