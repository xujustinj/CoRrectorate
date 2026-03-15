// Fix tax rate always displaying 20% in the resource bar (alongside sesterces,
// crops, etc.). The eui binding on texRate doesn't update when the value changes,
// so we refresh the tax label every frame like the gold display (FormatLabel1/2).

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

class TaxRatePatch extends globalThis.CorrectoratePatch {
  constructor() {
    super({
      id: "taxRate",
      displayName: "Tax Rate Fix",
      description:
        "Fix visual bug: tax rate always showing 20% instead of actual value.",
    });
  }

  apply(animation) {
    const CastleTab =
      globalThis.CastleTab ?? find(["mainFrame", "CastleTab"]);
    if (!CastleTab?.prototype?.OnEnterFrame) return false;

    const original = CastleTab.prototype.OnEnterFrame;
    CastleTab.prototype.OnEnterFrame = function (e) {
      original.call(this, e);
      const label = this.Label3 ?? this.label3;
      if (this.resManager && label) {
        label.text = this.resManager.texRate + "%";
      }
    };

    return true;
  }
}

new TaxRatePatch();
