// Fix Castle4Ani using "field.castle3" instead of "field.castle4"

class Castle4Patch extends globalThis.CorrectoratePatch {
  constructor() {
    super({
      id: "castle4",
      displayName: "Castle 4 Fix",
      description:
        "Fix visual bug: level 4 cities appear as level 3 cities in the world map.",
    });
  }

  apply(animation) {
    if (!animation.animationData?.worldMap?.Castle4Ani) return false;
    const Base = animation.BaseAnimationData;
    function PatchedCastle4Ani() {
      return Base.call(this, 128, 96, 1, null, "field.castle4") || this;
    }
    __extends(PatchedCastle4Ani, Base);
    animation.animationData.worldMap.Castle4Ani = PatchedCastle4Ani;

    const fieldAni = animation.AnimationManager.fieldAni;
    if (fieldAni) {
      const fixed = new PatchedCastle4Ani();
      fieldAni._castle4 = fixed;
      const mgr = animation.aniSet.FieldAniSetManager.instance;
      if (mgr) mgr.castelAry[3] = fixed;
    }
    return true;
  }
}

new Castle4Patch();
