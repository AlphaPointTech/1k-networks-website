import Head from "next/Head";
import refundPolicyContent from "../content/refundPolicyContent";
import DynamicPage from "../components/DynamicPage";

const RefundPolicy = () => (
  <React.Fragment>
    <Head>
      <title>Refund Policy | 1K kirana Bazaar</title>
    </Head>

    <DynamicPage data={refundPolicyContent} />
  </React.Fragment>
);

export default RefundPolicy;
