import CursorHourglass from "./cursor-hourglass";
import Typewriter from "./typewriter";

export default function Home() {
  return (
    <main className="relative isolate grid min-h-svh place-items-center overflow-hidden p-8">
      <CursorHourglass />
      <div
        className="absolute -z-10 aspect-square w-[min(80vw,56rem)] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.06),transparent_68%)]"
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col items-start text-left">
        <h1 className="m-0 text-[clamp(2.25rem,8.5vw,6.5rem)] leading-[0.78] font-[650]">
          VENOS
        </h1>
        <Typewriter />
        <p className="self-center mt-70 text-lg">
          COMING SOON
        </p>
      </div>
    </main>
  );
}
