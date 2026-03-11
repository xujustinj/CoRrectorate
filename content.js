// CoRrectorate - Call of Roma QoL

globalThis.CorrectoratePatch = class Patch {
  static patches = [];

  constructor({ id = "", displayName = "", description = "" } = {}) {
    this.id = id;
    this.displayName = displayName;
    this.description = description;
    CorrectoratePatch.patches.push(this);
  }

  apply(animation) {
    return false;
  }
};

const run = () => {
  const animation = globalThis.animation;
  if (!animation) {
    setTimeout(run, 50);
    return;
  }
  const done = CorrectoratePatch.patches.every((p) => p.apply(animation));
  if (!done) setTimeout(run, 50);
};

setTimeout(run, 100);
