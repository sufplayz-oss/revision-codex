/* Growth gimmick: each subject's plant grows through 6 stages as
   cumulative revision hours add up. */
(function (App) {
  var STAGES = [
    { id: 'seed', minHours: 0, label: 'Seed' },
    { id: 'sprout', minHours: 1, label: 'Sprout' },
    { id: 'sapling', minHours: 3, label: 'Sapling' },
    { id: 'young-tree', minHours: 6, label: 'Young tree' },
    { id: 'mature-tree', minHours: 12, label: 'Mature tree' },
    { id: 'blooming-tree', minHours: 25, label: 'Blooming tree' },
  ];
  App.GROWTH_STAGES = STAGES;

  App.getGrowthStage = function (hours) {
    var current = STAGES[0];
    for (var i = 0; i < STAGES.length; i++) {
      if (hours >= STAGES[i].minHours) current = STAGES[i];
    }
    return current;
  };

  App.getStageProgress = function (hours) {
    var stage = App.getGrowthStage(hours);
    var index = STAGES.indexOf(stage);
    var next = STAGES[index + 1];
    if (!next) return 1;
    var span = next.minHours - stage.minHours;
    return Math.min(1, (hours - stage.minHours) / span);
  };

  var GROUND = ''
    + '<ellipse class="plant-shadow" cx="50" cy="132" rx="26" ry="4"/>'
    + '<path class="plant-pot" d="M35 112 L65 112 L60 134 L40 134 Z"/>'
    + '<ellipse class="plant-soil" cx="50" cy="112" rx="15" ry="3.5"/>';

  var STEM = function (topY) {
    return '<line class="plant-stem" x1="50" y1="111" x2="50" y2="' + topY + '"/>';
  };

  var LEAF = function (cx, cy, rx, ry, rotation) {
    return '<ellipse class="plant-leaf" cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry
      + '" transform="rotate(' + rotation + ' ' + cx + ' ' + cy + ')"/>';
  };

  var CANOPY_CIRCLE = function (cx, cy, r) {
    return '<circle class="plant-leaf" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>';
  };

  var FLOWER = function (cx, cy) {
    return '<circle class="plant-flower" cx="' + cx + '" cy="' + cy + '" r="2.2"/>';
  };

  var STAGE_ART = {
    'seed': function () {
      return '<ellipse class="plant-seed" cx="50" cy="108" rx="4.5" ry="3.5"/>';
    },
    'sprout': function () {
      return STEM(100)
        + LEAF(44, 100, 6, 3, -35)
        + LEAF(56, 100, 6, 3, 35);
    },
    'sapling': function () {
      return STEM(82)
        + LEAF(42, 104, 7, 3.5, -30)
        + LEAF(58, 96, 7, 3.5, 30)
        + LEAF(42, 88, 6, 3, -30)
        + LEAF(58, 82, 6, 3, 30);
    },
    'young-tree': function () {
      return STEM(70)
        + CANOPY_CIRCLE(41, 70, 11)
        + CANOPY_CIRCLE(59, 68, 12)
        + CANOPY_CIRCLE(50, 58, 12);
    },
    'mature-tree': function () {
      return STEM(62)
        + CANOPY_CIRCLE(34, 66, 12)
        + CANOPY_CIRCLE(66, 64, 13)
        + CANOPY_CIRCLE(50, 70, 13)
        + CANOPY_CIRCLE(44, 50, 13)
        + CANOPY_CIRCLE(60, 48, 12);
    },
    'blooming-tree': function () {
      return STEM(62)
        + CANOPY_CIRCLE(34, 66, 12)
        + CANOPY_CIRCLE(66, 64, 13)
        + CANOPY_CIRCLE(50, 70, 13)
        + CANOPY_CIRCLE(44, 50, 13)
        + CANOPY_CIRCLE(60, 48, 12)
        + FLOWER(30, 62) + FLOWER(45, 42) + FLOWER(62, 40)
        + FLOWER(70, 60) + FLOWER(50, 66) + FLOWER(38, 48);
    },
  };

  App.renderPlantSvg = function (stageId) {
    var art = STAGE_ART[stageId] ? STAGE_ART[stageId]() : STAGE_ART.seed();
    return ''
      + '<svg class="plant-art stage-' + stageId + '" viewBox="0 0 100 140" aria-hidden="true">'
      + GROUND
      + '<g class="plant-sway">' + art + '</g>'
      + '</svg>';
  };
})(window.App = window.App || {});
