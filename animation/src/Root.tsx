import {Composition} from "remotion";
import {ProfileIntro} from "./Composition";
export const RemotionRoot = () => <>
  <Composition id="ProfileDark" component={ProfileIntro} width={840} height={280} fps={15} durationInFrames={120} defaultProps={{theme: "dark"}} />
  <Composition id="ProfileLight" component={ProfileIntro} width={840} height={280} fps={15} durationInFrames={120} defaultProps={{theme: "light"}} />
</>;
