import Head from "next/Head";
import termsOfUsageContent from "../content/termsOfUsageContent";
import DynamicPage from "../components/DynamicPage";

const Terms = () => (
  <React.Fragment>
    <Head>
      <title>Terms of Use | 1K kirana Bazaar</title>
    </Head>

    <DynamicPage data={termsOfUsageContent} />
  </React.Fragment>
);

export default Terms;
