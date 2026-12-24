// 5G-CASH coin supply: the premine plus every block reward up to a height.
// Same steps as GetBlockSubsidy in the 5G-CASH node (src/main.cpp).
// Update this list when the block reward or block time changes.
// Each step: [last block of the step, reward per block in VGC x 10000]
var STEPS = [
  [1, 0], [2, 130000000000], [1500, 1], [2500, 10000],
  [105120, 30000], [210240, 25000], [315360, 20000], [420480, 17500],
  [525600, 15000], [630720, 12500], [735840, 10000], [840960, 7500],
  [946080, 5000], [1051200, 2500], [Infinity, 1000]
];
module.exports = function (height) {
  height = Number(height);
  if ((height >= 0 && height % 1 === 0) === false) return null;
  var total = 0, from = 0;
  for (var i = 0; i < STEPS.length && from < height; i++) {
    var to = Math.min(height, STEPS[i][0]);
    total += (to - from) * STEPS[i][1];
    from = to;
  }
  return total / 10000;
};
