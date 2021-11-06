import Head from "next/Head";
import privacyPolicyContent from "../content/privacyPolicyContent";
import DynamicPage from "../components/DynamicPage";

const PrivacyPolicy = () => {
  return (
    <React.Fragment>
      <Head>
        <title>Privacy Policy | 1K kirana Bazaar</title>
      </Head>

      <DynamicPage data={privacyPolicyContent} />
    </React.Fragment>
  );
};

export default PrivacyPolicy;
