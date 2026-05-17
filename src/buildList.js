const { version } = require("../package.json");
const fenine = require("./tokens/fenine.json");

module.exports = function buildList() {
  const parsed = version.split(".");

  const tokens = [...fenine].sort((t1, t2) => {
    if (t1.chainId === t2.chainId) {
      return t1.symbol.toLowerCase() < t2.symbol.toLowerCase() ? -1 : 1;
    }
    return t1.chainId < t2.chainId ? -1 : 1;
  });

  return {
    name: "Fenine Default",
    timestamp: new Date().toISOString(),
    version: {
      major: +parsed[0],
      minor: +parsed[1],
      patch: +parsed[2],
    },
    tags: {},
    logoURI: "https://raw.githubusercontent.com/AvenBreaks/fenine-assets/main/logo.png",
    keywords: ["fenine", "default"],
    tokens,
  };
};
