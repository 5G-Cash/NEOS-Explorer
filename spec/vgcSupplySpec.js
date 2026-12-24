describe('5G-CASH supply schedule', function() {
  var supplyAt = require('../lib/vgc-supply');
  var lib = require('../lib/explorer');
  var settings = require('../lib/settings');

  it('should give the premine plus every block reward', function() {
    expect(supplyAt(0)).toEqual(0);
    expect(supplyAt(1)).toEqual(0);
    expect(supplyAt(2)).toEqual(13000000);
    expect(supplyAt(630956)).toEqual(14255176.1498);
  });

  it('should change the reward right after the last block of each step', function() {
    var steps = [[105120, 3, 2.5], [630720, 1.25, 1], [1051200, 0.25, 0.1]];
    steps.forEach(function(s) {
      expect(supplyAt(s[0]) - supplyAt(s[0] - 1)).toBeCloseTo(s[1], 4);
      expect(supplyAt(s[0] + 1) - supplyAt(s[0])).toBeCloseTo(s[2], 4);
    });
  });

  it('should refuse a bad height', function() {
    expect(supplyAt('There was an error. Check your console.')).toBeNull();
    expect(supplyAt(undefined)).toBeNull();
    expect(supplyAt(-1)).toBeNull();
    expect(supplyAt(1.5)).toBeNull();
  });

  describe('get_supply', function() {
    var before;
    beforeEach(function() { before = settings.supply; settings.supply = 'SCHEDULE'; jasmine.clock().install(); });
    afterEach(function() { settings.supply = before; jasmine.clock().uninstall(); });

    it('should use the current block height', function() {
      spyOn(lib, 'get_blockcount').and.callFake(function(cb) { cb(630956); });
      var got = [];
      lib.get_supply(function(s) { got.push(s); });
      expect(got).toEqual([14255176.1498]);
    });

    it('should try again when the node is not ready', function() {
      var heights = ['There was an error. Check your console.', 630956], got = [];
      spyOn(lib, 'get_blockcount').and.callFake(function(cb) { cb(heights.shift()); });
      lib.get_supply(function(s) { got.push(s); });
      expect(got).toEqual([]);
      jasmine.clock().tick(10000);
      expect(got).toEqual([14255176.1498]);
    });
  });
});
