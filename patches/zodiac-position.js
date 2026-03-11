// Lower the zodiac icon position on screen

const BUTTON_TARGET_Y = 409; // Original: 405

function find(path) {
  const roots = [
    globalThis.views,
    globalThis.roma?.views,
    typeof window !== "undefined" && window.views,
    typeof window !== "undefined" && window.roma?.views,
  ];
  for (const root of roots) {
    const val = path.reduce((o, k) => o?.[k], root);
    if (val != null) return val;
  }
  return null;
}

function findTurntableButton() {
  return find(["windows", "functionWins", "turntable", "TurntableButton"]);
}

function findMainContainer() {
  return (
    find(["MainContainer"]) ??
    globalThis.MainContainer ??
    (typeof window !== "undefined" && window.MainContainer)
  );
}

class ZodiacPositionPatch extends globalThis.CorrectoratePatch {
  constructor() {
    super({
      id: "zodiac-position",
      displayName: "Zodiac Position",
      description:
        "Move the Zodiac Ceremony icon lower to align with the rest of the UI.",
    });
  }

  apply(animation) {
    const Turntable = find([
      "windows",
      "functionWins",
      "turntable",
      "Turntable",
    ]);
    if (!Turntable?.prototype?.setMin) return false;

    const TurntableButton = findTurntableButton();
    const stage =
      findMainContainer()?.instance?.stage ||
      globalThis.egret?.MainContext?.instance?.stage;

    if (!stage?.addEventListener) return false;

    const forceButtonY = () => {
      const btn = TurntableButton?.instance;
      if (btn?.visible && btn.stage) btn.y = BUTTON_TARGET_Y;
    };

    stage.addEventListener(egret.Event.ENTER_FRAME, forceButtonY, stage);
    return true;
  }
}

new ZodiacPositionPatch();
