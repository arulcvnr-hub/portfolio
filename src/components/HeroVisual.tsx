import { useEffect, useRef, useState } from "react";
import { Code2, GraduationCap } from "lucide-react";
import type { Application } from "@splinetool/runtime";
import { assetPath } from "@/data/portfolio";

/** The original template's scene, with a readable fallback on every device. */
export default function HeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!canvas || motionPreference.matches) return;

    // Avoid downloading the 3D runtime when graphics support is unavailable.
    const probe = document.createElement("canvas");
    try {
      const context = probe.getContext("webgl2");
      if (!context) return;
      context.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      return;
    }

    let cancelled = false;
    let application: Application | undefined;
    const showFallback = () => {
      cancelled = true;
      setReady(false);
      application?.dispose();
      application = undefined;
    };
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) showFallback();
    };

    canvas.addEventListener("webglcontextlost", showFallback);
    motionPreference.addEventListener("change", onMotionChange);

    async function loadScene() {
      try {
        const { Application } = await import("@splinetool/runtime");
        if (cancelled || !canvas) return;
        application = new Application(canvas, {
          renderMode: "auto",
          renderer: "webgl",
          htmlContentMode: "none",
        });
        await application.load(assetPath("/assets/scene.splinecode"));
        if (!cancelled) setReady(true);
      } catch {
        if (!cancelled) showFallback();
      }
    }

    void loadScene();
    return () => {
      cancelled = true;
      canvas.removeEventListener("webglcontextlost", showFallback);
      motionPreference.removeEventListener("change", onMotionChange);
      application?.dispose();
    };
  }, []);

  return (
    <div className={`hero-visual${ready ? " scene-ready" : ""}`} aria-hidden="true">
      <div className="hero-fallback">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="editor-window">
          <div className="editor-header"><span className="window-dots"><i /><i /><i /></span><span>hello.py</span><Code2 size={16} /></div>
          <div className="editor-body">
            <div className="code-line comment"># A little about me</div>
            <div className="code-line"><span className="code-purple">class</span> <span className="code-blue">Arul</span>:</div>
            <div className="code-line indent">role = <span className="code-green">"Developer"</span></div>
            <div className="code-line indent">mindset = <span className="code-green">"Always learning"</span></div>
            <div className="code-line blank">&nbsp;</div>
            <div className="code-line indent">interests = [</div>
            <div className="code-line indent-two code-green">"Web development",</div>
            <div className="code-line indent-two code-green">"Artificial intelligence"</div>
            <div className="code-line indent">]</div>
            <div className="code-line blank">&nbsp;</div>
            <div className="code-line"><span className="code-blue">print</span>(<span className="code-green">"Let’s build something."</span>)</div>
          </div>
          <div className="editor-terminal"><span>OUTPUT</span><p>Let’s build something.<span className="terminal-caret" /></p></div>
        </div>
        <div className="learning-note"><span className="note-icon"><GraduationCap size={24} /></span><span><strong>Built on curiosity.</strong><small>Growing with every project.</small></span></div>
      </div>
      <div className="spline-stage"><canvas ref={canvasRef} tabIndex={-1} /></div>
    </div>
  );
}
