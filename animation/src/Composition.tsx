import {AbsoluteFill, Interactive, useCurrentFrame, useVideoConfig} from "remotion";

type Props = {theme: "dark" | "light"};
const TerminalLine = ({text, start, color}: {text: string; start: number; color: string}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const characters = Math.max(0, Math.min(text.length, Math.floor((frame / fps - start) * 32)));
  return <div style={{height: 37, whiteSpace: "pre", color, fontSize: 21}}>
    {text.slice(0, characters)}
    {frame / fps >= start && characters < text.length ? <span style={{color: "#3fb950"}}>▌</span> : ""}
  </div>;
};
export const ProfileIntro = ({theme}: Props) => {
  const dark = theme === "dark";
  return <AbsoluteFill style={{backgroundColor: dark ? "#0d1117" : "#ffffff", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", padding: 26}}>
    <div style={{height: "100%", border: `1px solid ${dark ? "#30363d" : "#d0d7de"}`, borderRadius: 12, overflow: "hidden", backgroundColor: dark ? "#161b22" : "#f6f8fa"}}>
      <div style={{height: 40, display: "flex", alignItems: "center", gap: 8, padding: "0 20px", borderBottom: `1px solid ${dark ? "#30363d" : "#d0d7de"}`}}>
        <span style={{color: "#f85149"}}>●</span><span style={{color: "#d29922"}}>●</span><span style={{color: "#3fb950"}}>●</span>
        <Interactive.Span name="Terminal title" style={{fontSize: 14, color: dark ? "#8b949e" : "#57606a", marginLeft: 12}}>dskhairnar — shipping.log</Interactive.Span>
      </div>
      <div style={{padding: "22px 25px"}}>
        <TerminalLine text="$ whoami" start={0.3} color={dark ? "#79c0ff" : "#0969da"} />
        <TerminalLine text="Dinesh / full-stack engineer / Flexprice" start={1} color={dark ? "#e6edf3" : "#1f2328"} />
        <TerminalLine text="$ ship pricing, usage, credits" start={2.7} color={dark ? "#79c0ff" : "#0969da"} />
        <TerminalLine text="Billing: less exciting. You're welcome." start={4.1} color={dark ? "#7ee787" : "#1a7f37"} />
      </div>
    </div>
  </AbsoluteFill>;
};
