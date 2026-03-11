// Hide the floating quest indicator that covers important UI

class HideQuestFloatPatch extends globalThis.CorrectoratePatch {
  constructor() {
    super({
      id: "hideQuestFloat",
      displayName: "Hide Quest Float",
      description: "Remove the floating quest notification icon.",
    });
  }

  apply(animation) {
    const CastleFrame =
      globalThis.views?.mainFrame?.CastleFrame ??
      globalThis.roma?.views?.mainFrame?.CastleFrame;
    if (!CastleFrame) return false;

    CastleFrame.prototype.addNewTaskBtn = function () {};
    CastleFrame.prototype.newTaskHandle = function () {};

    return true;
  }
}

new HideQuestFloatPatch();
