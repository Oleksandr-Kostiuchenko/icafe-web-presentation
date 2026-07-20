import Cover from "./components/Cover";
import Divider from "./components/Divider";
import Audit from "./components/Audit";
import AIConcierge from "./components/AIConcierge";
import Impact from "./components/Impact";
import Growth from "./components/Growth";
import Roadmap from "./components/Roadmap";
import Closing from "./components/Closing";
import ProgressRail from "./components/ProgressRail";

export default function App() {
  return (
    <div className="overflow-x-clip">
      <ProgressRail />
      <Cover />
      <Divider />
      <Audit />
      <AIConcierge />
      <Impact />
      <Growth />
      {/* <Roadmap /> */}
      <Closing />
    </div>
  );
}
