// Fix Cliff lv 9 and Cliff lv 10 appearing as Cliff lv 8 on the world map

class CliffPatch extends globalThis.CorrectoratePatch {
  constructor() {
    super({
      id: "cliff",
      displayName: "Cliff Fix",
      description:
        "Fix visual bug: level 9+ cliffs appear as level 5-8 deserts on the world map.",
    });
  }

  apply(animation) {
    if (!animation.animationData?.worldMap?.Desert3Ani) return false;
    const Base = animation.BaseAnimationData;
    function PatchedDesert3Ani() {
      return Base.call(this, 128, 96, 1, null, "field.desert3") || this;
    }
    __extends(PatchedDesert3Ani, Base);
    animation.animationData.worldMap.Desert3Ani = PatchedDesert3Ani;

    const fieldAni = animation.AnimationManager.fieldAni;
    if (fieldAni) {
      const fixed = new PatchedDesert3Ani();
      fieldAni._desert3 = fixed;
      const mgr = animation.aniSet.FieldAniSetManager.instance;
      if (mgr) mgr.desertAry[2] = fixed;
    }
    return true;
  }
}

new CliffPatch();
