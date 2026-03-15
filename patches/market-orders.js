// Fix Market buy and sell orders showing the same data. MarketWinSkin.exml incorrectly
// binds both fieldDG1 and fieldDG2 to sellResouceArr. Layout: Buy button (top) + fieldDG1,
// Sell button (bottom) + fieldDG2. Buy needs Offers (sellResouceArr), Sell needs Bids
// (buyItemResouceArr). fieldDG1 already gets offers from skin; fieldDG2 needs the patch.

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

class MarketOrdersPatch extends globalThis.CorrectoratePatch {
  constructor() {
    super({
      id: "marketOrders",
      displayName: "Market Orders Fix",
      description:
        "Fix buy and sell order lists showing the same data in the Market.",
    });
  }

  apply(animation) {
    const MarketWin =
      find(["windows", "buildings", "market", "MarketWin"]) ??
      globalThis.views?.windows?.buildings?.market?.MarketWin;
    if (!MarketWin?.prototype?.findTradesResponse) return false;

    const original = MarketWin.prototype.findTradesResponse;
    MarketWin.prototype.findTradesResponse = function (e) {
      original.call(this, e);
      if (e?.isSuccess() && this.fieldDG2 && this.buyItemResouceArr) {
        this.fieldDG2.dataProvider = this.buyItemResouceArr;
      }
    };

    return true;
  }
}

new MarketOrdersPatch();
