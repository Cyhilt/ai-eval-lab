const clips = [
  {
    "id": "A01",
    "scene": "静态对照",
    "task": "相机和杯子保持静止",
    "instruction": true,
    "truth": "正常",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "正常",
      "2": "正常",
      "4": "正常",
      "5": "正常",
      "10": "正常",
      "20": "正常"
    }
  },
  {
    "id": "A02",
    "scene": "静态对照",
    "task": "相机和杯子保持静止",
    "instruction": true,
    "truth": "图案缺失",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSMMMMMMMMMMMMMMMMMMMMSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "图案缺失",
      "2": "图案缺失",
      "4": "图案缺失",
      "5": "图案缺失",
      "10": "图案缺失",
      "20": "图案缺失"
    }
  },
  {
    "id": "A03",
    "scene": "静态对照",
    "task": "相机和杯子保持静止",
    "instruction": false,
    "truth": "正常",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "正常",
      "2": "正常",
      "4": "正常",
      "5": "正常",
      "10": "正常",
      "20": "正常"
    }
  },
  {
    "id": "B01",
    "scene": "背景替换",
    "task": "背景换成浅绿色",
    "instruction": true,
    "truth": "正常",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "正常",
      "2": "正常",
      "4": "正常",
      "5": "正常",
      "10": "正常",
      "20": "正常"
    }
  },
  {
    "id": "B02",
    "scene": "背景替换",
    "task": "背景换成浅绿色",
    "instruction": true,
    "truth": "图案缺失",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSMMMMMMMMMMMMMMMMMMMMSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "图案缺失",
      "2": "图案缺失",
      "4": "图案缺失",
      "5": "图案缺失",
      "10": "图案缺失",
      "20": "图案缺失"
    }
  },
  {
    "id": "B03",
    "scene": "背景替换",
    "task": "背景换成浅绿色",
    "instruction": false,
    "truth": "正常",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "正常",
      "2": "正常",
      "4": "正常",
      "5": "正常",
      "10": "正常",
      "20": "正常"
    }
  },
  {
    "id": "C01",
    "scene": "镜头推进",
    "task": "镜头向前推进",
    "instruction": true,
    "truth": "正常",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "正常",
      "2": "正常",
      "4": "正常",
      "5": "正常",
      "10": "正常",
      "20": "正常"
    }
  },
  {
    "id": "C02",
    "scene": "镜头推进",
    "task": "镜头向前推进",
    "instruction": true,
    "truth": "图案缺失",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSMMMMMMMMMMMMMMMMMMMMSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "图案缺失",
      "2": "图案缺失",
      "4": "图案缺失",
      "5": "图案缺失",
      "10": "图案缺失",
      "20": "图案缺失"
    }
  },
  {
    "id": "C03",
    "scene": "镜头推进",
    "task": "镜头向前推进",
    "instruction": false,
    "truth": "正常",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "正常",
      "2": "正常",
      "4": "正常",
      "5": "正常",
      "10": "正常",
      "20": "正常"
    }
  },
  {
    "id": "D01",
    "scene": "增加道具",
    "task": "在杯子左侧增加一个苹果",
    "instruction": true,
    "truth": "正常",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "正常",
      "2": "正常",
      "4": "正常",
      "5": "正常",
      "10": "正常",
      "20": "正常"
    }
  },
  {
    "id": "D02",
    "scene": "增加道具",
    "task": "在杯子左侧增加一个苹果",
    "instruction": true,
    "truth": "图案缺失",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSMMMMMMMMMMMMMMMMMMMMSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "图案缺失",
      "2": "图案缺失",
      "4": "图案缺失",
      "5": "图案缺失",
      "10": "图案缺失",
      "20": "图案缺失"
    }
  },
  {
    "id": "D03",
    "scene": "增加道具",
    "task": "在杯子左侧增加一个苹果",
    "instruction": false,
    "truth": "正常",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "正常",
      "2": "正常",
      "4": "正常",
      "5": "正常",
      "10": "正常",
      "20": "正常"
    }
  },
  {
    "id": "E01",
    "scene": "短时遮挡",
    "task": "纸片遮住图案后移开",
    "instruction": true,
    "truth": "正常",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSOOOOOOOOOOOOOOOOOOOOOOOOOOOOOSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "正常",
      "2": "正常",
      "4": "正常",
      "5": "正常",
      "10": "正常",
      "20": "正常"
    }
  },
  {
    "id": "E02",
    "scene": "短时遮挡",
    "task": "纸片遮住图案后移开",
    "instruction": true,
    "truth": "图案缺失",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSOOOOOOOOOOOOOOOOOOOOOOOOOOOOOMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM",
    "checks": {
      "0": "图案缺失",
      "1": "图案缺失",
      "2": "图案缺失",
      "4": "图案缺失",
      "5": "图案缺失",
      "10": "图案缺失",
      "20": "图案缺失"
    }
  },
  {
    "id": "E03",
    "scene": "短时遮挡",
    "task": "纸片遮住图案后移开",
    "instruction": false,
    "truth": "待复核",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO",
    "checks": {
      "0": "待复核",
      "1": "待复核",
      "2": "待复核",
      "4": "待复核",
      "5": "待复核",
      "10": "待复核",
      "20": "待复核"
    }
  },
  {
    "id": "F01",
    "scene": "光照变化",
    "task": "灯光逐渐变暗",
    "instruction": true,
    "truth": "正常",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "正常",
      "2": "正常",
      "4": "正常",
      "5": "正常",
      "10": "正常",
      "20": "正常"
    }
  },
  {
    "id": "F02",
    "scene": "光照变化",
    "task": "灯光逐渐变暗",
    "instruction": true,
    "truth": "图案缺失",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSMMMMMMMMMMMMMMMMMMMMSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "图案缺失",
      "2": "图案缺失",
      "4": "图案缺失",
      "5": "图案缺失",
      "10": "图案缺失",
      "20": "图案缺失"
    }
  },
  {
    "id": "F03",
    "scene": "光照变化",
    "task": "灯光逐渐变暗",
    "instruction": false,
    "truth": "正常",
    "signal": "SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS",
    "checks": {
      "0": "正常",
      "1": "正常",
      "2": "正常",
      "4": "正常",
      "5": "正常",
      "10": "正常",
      "20": "正常"
    }
  }
];
