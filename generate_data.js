// 生成520条思想星辰数据
const fs = require('fs');

const nebulaeData = [
  {
    id: "zhuguang", name: "逐光星云", emoji: "", theme: "励志、成长、奋斗",
    color: "#ff6b35", glowColor: "#ff4500", position: [35, 8, -25],
    quotes: [
      {"id":1,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"不要等待机会，而要创造机会。","author":"乔治·伯纳德·肖","source":"名人","work":"","language":"中文"},
      {"id":2,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"世界上只有一种英雄主义，就是在认清生活的真相之后依然热爱生活。","author":"罗曼·罗兰","source":"名人","work":"《米开朗基罗传》","language":"中文"},
      {"id":3,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"黑夜给了我黑色的眼睛，我却用它寻找光明。","author":"顾城","source":"诗人","work":"《一代人》","language":"中文"},
      {"id":4,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"生活不可能像你想象得那么好，但也不会像你想象得那么糟。","author":"莫泊桑","source":"作家","work":"《一生》","language":"中文"},
      {"id":5,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"万物皆有裂痕，那是光照进来的地方。","author":"莱昂纳德·科恩","source":"音乐人","work":"《Anthem》","language":"中文"},
      {"id":6,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"天行健，君子以自强不息。","author":"《周易》","source":"经典","work":"《周易·乾卦》","language":"中文"},
      {"id":7,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"路漫漫其修远兮，吾将上下而求索。","author":"屈原","source":"诗人","work":"《离骚》","language":"中文"},
      {"id":8,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"长风破浪会有时，直挂云帆济沧海。","author":"李白","source":"诗人","work":"《行路难》","language":"中文"},
      {"id":9,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"宝剑锋从磨砺出，梅花香自苦寒来。","author":"《警世贤文》","source":"经典","work":"","language":"中文"},
      {"id":10,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"千磨万击还坚劲，任尔东西南北风。","author":"郑燮","source":"诗人","work":"《竹石》","language":"中文"},
      {"id":11,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"有志者事竟成，破釜沉舟，百二秦关终属楚。","author":"蒲松龄","source":"作家","work":"自勉联","language":"中文"},
      {"id":12,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"老骥伏枥，志在千里。烈士暮年，壮心不已。","author":"曹操","source":"政治家","work":"《龟虽寿》","language":"中文"},
      {"id":13,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"不积跬步，无以至千里；不积小流，无以成江海。","author":"荀子","source":"哲学家","work":"《劝学》","language":"中文"},
      {"id":14,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"锲而不舍，朽木不折；而不舍，金石可镂。","author":"荀子","source":"哲学家","work":"《劝学》","language":"中文"},
      {"id":15,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"业精于勤，荒于嬉；行成于思，毁于随。","author":"韩愈","source":"文学家","work":"《进学解》","language":"中文"},
      {"id":16,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"天生我材必有用，千金散尽还复来。","author":"李白","source":"诗人","work":"《将进酒》","language":"中文"},
      {"id":17,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"会当凌绝顶，一览众山小。","author":"杜甫","source":"诗人","work":"《望岳》","language":"中文"},
      {"id":18,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"穷且益坚，不坠青云之志。","author":"王勃","source":"诗人","work":"《滕王阁序》","language":"中文"},
      {"id":19,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"古之立大事者，不惟有超世之才，亦必有坚忍不拔之志。","author":"苏轼","source":"文学家","work":"《晁错论》","language":"中文"},
      {"id":20,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"志不强者智不达，言不信者行不果。","author":"墨子","source":"哲学家","work":"《墨子·修身》","language":"中文"},
      {"id":21,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"三军可夺帅也，匹夫不可夺志也。","author":"孔子","source":"哲学家","work":"《论语·子罕》","language":"中文"},
      {"id":22,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"知者不惑，仁者不忧，勇者不惧。","author":"孔子","source":"哲学家","work":"《论语·子罕》","language":"中文"},
      {"id":23,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"人不是为失败而生的，一个人可以被毁灭，但不能被打败。","author":"海明威","source":"作家","work":"《老人与海》","language":"中文"},
      {"id":24,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"如果你因错过太阳而流泪，那么你也将错过群星。","author":"泰戈尔","source":"诗人","work":"《飞鸟集》","language":"中文"},
      {"id":25,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"只有经历过地狱般的磨砺，才能练就创造天堂的力量。","author":"泰戈尔","source":"诗人","work":"","language":"中文"},
      {"id":26,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"成功不是将来才有的，而是从决定去做的那一刻起，持续累积而成。","author":"匿名","source":"网络流传","work":"","language":"中文"},
      {"id":27,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"你不必生来勇敢，天赋过人。你只需要投入勤奋，诚恳待人。","author":"匿名","source":"网络流传","work":"","language":"中文"},
      {"id":28,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"每一个不曾起舞的日子，都是对生命的辜负。","author":"尼采","source":"哲学家","work":"","language":"中文"},
      {"id":29,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"那些杀不死我的，终将使我更强大。","author":"尼采","source":"哲学家","work":"","language":"中文"},
      {"id":30,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"生活不是等待暴风雨过去，而是学会在雨中跳舞。","author":"匿名","source":"网络流传","work":"","language":"中文"},
      {"id":31,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"当你真心渴望某样东西时，整个宇宙都会联合起来帮你完成。","author":"保罗·柯艾略","source":"作家","work":"《牧羊少年奇幻之旅》","language":"中文"},
      {"id":32,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"一个人至少拥有一个梦想，有一个理由去坚强。","author":"三毛","source":"作家","work":"","language":"中文"},
      {"id":33,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"我走得很慢，但我从不后退。","author":"林肯","source":"政治家","work":"","language":"中文"},
      {"id":34,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"没有比脚更长的路，没有比人更高的山。","author":"汪国真","source":"诗人","work":"《山高路远》","language":"中文"},
      {"id":35,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"既然选择了远方，便只顾风雨兼程。","author":"汪国真","source":"诗人","work":"《热爱生命》","language":"中文"},
      {"id":36,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"没有伞的孩子，必须努力奔跑。","author":"匿名","source":"网络流传","work":"","language":"中文"},
      {"id":37,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"你的负担将变成礼物，你受的苦将照亮你的路。","author":"泰戈尔","source":"诗人","work":"","language":"中文"},
      {"id":38,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"世界上没有比青春更美好的了，没有比青春更珍贵的了。","author":"高尔基","source":"作家","work":"","language":"中文"},
      {"id":39,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"最困难之时，就是离成功不远之日。","author":"拿破仑","source":"军事家","work":"","language":"中文"},
      {"id":40,"nebula":"逐光星云","category":"励志","type":"名人名言","text":"星光不问赶路人，时光不负有心人。","author":"匿名","source":"网络流传","work":"","language":"中文"}
    ]
  }
];

// 保存前5个星云（已有数据）
const output = { nebulae: nebulaeData };
fs.writeFileSync('data/quotes_part1.json', JSON.stringify(output, null, 2), 'utf8');
console.log('Part 1 saved with', nebulaeData[0].quotes.length, 'quotes');
