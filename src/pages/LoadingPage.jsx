import Header from "../components/Header";
import Loader from "../components/Loader";

function LoadingPage({ title, subtitle }) {
  return (
    <>
      <Header />

      <div className="container">
        <h1 className="title">Salesforce Switch</h1>

        <p className="description">
          This tool provides an interface to easily enable and disable components
          in your Salesforce Org - Workflows, Triggers and Validation Rules. Very
          useful when doing data migrations and needing to disable certain
          automation.
        </p>

        <p className="description">
          None of your organisation information or data is captured or kept from
          running this tool.
        </p>

        <Loader title={title} subtitle={subtitle} />
      </div>
    </>
  );
}

export default LoadingPage;