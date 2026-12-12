import DevelopmentTools from "./DevelopmentTools";
import Workstation from "./Workstation";
import UsesGroup from "./UsesGroup";
import { webDevelopmentSkills } from "./usesData";

export default function UsesSections() {
  return (
    <div className="uses-sections">
      <Workstation />
      <DevelopmentTools />
      <UsesGroup
        id="web-development-skills"
        title="Skills I am developing"
        items={webDevelopmentSkills}
      />
    </div>
  );
}
