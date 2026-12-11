# 起名 v2：新增候选来源与语境研究

日期：2026-12-11。状态：**AI 辅助编辑研究稿，未经过实际人工审核**。本稿只供 N07–N09 转入编辑数据前使用，不等于已合并、已发布或完成全部质量验收。

本次从本地原始语料及已有规范诗作研究得到 **185 组新增不同双字候选**，已与现有 43 组去重；全部接入后为 228 组。原文定位按原文件的记录序号、段落序号保存，均从 0 计数，原始字符串不改写。取字在规范简体副本中连续出现，未把词牌、标题或跨标点拼接当作正文词组。少数连续字不构成原文中独立词组的情况，已在语境说明中区分命名联想。

| 建议批次 | 来源 | 新增数量 |
| --- | --- | ---: |
| N07 | 诗经 / 楚辞 | 41 / 31，共 72 |
| N08 | 唐诗 | 58 |
| N09 | 宋诗 / 宋词 | 18 / 37，共 55 |
| 合计 | 五类来源 | 185 |

数量分配优先让位给出处与语境质量，没有为了每批整齐而凑够相同数量。采用的每个来源先从规范层确认未被去重丢失，再回原始文件核对；下方 source 可用于构建时再次严格检查。

## 编辑口径与转入要求

- note 是命名联想；contextNote 交代诗中场景、负面或复杂情绪，以及现代联想与原义的区别。没有把释意伪装成古籍原注。
- genders 仅是编辑审美倾向，不代表真实人物性别、统计结论或硬筛选；未贴倾向时用 neutral。styles、meanings 同为建议标签，后续可审定；空 meanings 表示没有强行附加现有词表不适合的意义。
- 所有记录是 Codex 的 AI 辅助编辑；不得转为“人工已审”。出处存在性、取字关系、读音、五行和姓名适用性仍按 v2 合同分别验证，不能由本稿一次性代替。
- 同源多名分别计为不同名字，未把同名多出处重复计数；原文为繁体时不得只用 name 在 original 中做简体字面命中。
- 本稿不自动派生单字名。单字另行写释意与复核，以免复制双字的语境说明造成误读。

## 需要实际人工讨论的重点

| 类别 | 具体候选或来源 | 再确认内容 |
| --- | --- | --- |
| 古义、语助、读音 | 乐胥、缉熙、敬止、思成、思柔、燕绥、攸宜、令闻、淑离、纤云 | 古义与现代字面不同；多音读法和文化接受度须逐项确认，不能套首个字典读音 |
| 易混的原义 | 文茵、穆清、秋水、金风、清圆、修竹、静宜 | 文茵为车中坐垫；秋水在所选来源指《庄子》篇章；清圆为荷景；其余详见逐项 contextNote，不把借字联想说成原文词典义 |
| 生僻与读写成本 | 琼琚、采蘩、羲和、远岫、霁色、青霭、汀兰、晚籁、修篁、瑞霭 | 书写、口头介绍和全名试读；不声称一定可以或不可以登记 |
| 神话、祭仪或宫廷背景 | 纯熙、和铃、秉文、正则、羲和、扬灵、云旗、齐光、扶桑、玉宇、瑞霭 | 家庭是否愿意采用相应文化背景；不恢复神力、运势或富贵承诺 |
| 离别、战争、等待或失意 | 淑慎、如玉、依依、霏霏、惠然、怀信、佳期、青山、长安、锦江、秋月、白露、知音、锦书、月满、岁寒、良辰 | 向用户明确语境，不能只展示积极短句；听雨、晚籁等更偏笔名的语感尤其应试读 |
| 年龄与常用词联想 | 桑榆、嘉宾、小荷、红杏、冰心 | 晚年意象、日常称谓、昵称感、成语或作家笔名联想；不虚构重名率 |
| 本库异文 | 《一剪梅》的锦书、月满；《望海潮》的清嘉 | 本库分别为“雪中谁寄锦书来”和“重湖叠𪩘清嘉”，保留原文，发布前可另做版本考证 |

初筛中没有采用《新台》的“燕婉”、跨语法截取的“怀真/知新/知微/安之”等条目；没有把本库“佩九/琼九”自行改成通行写法“佩玖/琼玖”。这类未入选条目不计入下面数组。其他没有明确依据的候选也未强行补齐数量。

## 可转入的编辑草稿

以下数组所有 source 均指向当前原始文件；新增标签与释意仍是上述 AI 辅助编辑身份。

```json
[
  {
    "name": "蓁蓁",
    "collection": "shijing",
    "theme": "nature",
    "note": "取树叶繁盛的样子，联想到充沛的生机，叠字也轻巧。",
    "contextNote": "《桃夭》这一章以叶茂起兴祝贺婚嫁；名字借草木之盛，不把婚育要求加给孩子。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 5,
      "paragraph": 2,
      "original": "桃之夭夭，其叶蓁蓁。之子于归，宜其家人。"
    }
  },
  {
    "name": "淑慎",
    "collection": "shijing",
    "theme": "character",
    "note": "温和而谨慎，重在待人有善意、做事有分寸。",
    "contextNote": "《燕燕》在送别与追念中赞其品行；这份端谨并不等于要求人压抑情绪。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "classic",
      "simple"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 27,
      "paragraph": 3,
      "original": "仲氏任只，其心塞渊。终温且惠，淑慎其身。先君之思，以勖寡人。"
    }
  },
  {
    "name": "如英",
    "collection": "shijing",
    "theme": "gentle",
    "note": "像花一样鲜明美好，字面舒展，保留赞赏而不夸张。",
    "contextNote": "《汾沮洳》以“美如英”赞美人物；“英”在这里取花之美，不据此推断性别。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 107,
      "paragraph": 1,
      "original": "彼汾一方，言采其桑。彼其之子，美如英。美如英，殊异乎公行。"
    }
  },
  {
    "name": "如玉",
    "collection": "shijing",
    "theme": "gentle",
    "note": "取“温其如玉”的温润气质，联想不张扬的亲和。",
    "contextNote": "《小戎》此处是思念远行者的温柔赞语，前后有兵车与牵挂；不是一首单纯的吉祥颂词。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 127,
      "paragraph": 1,
      "original": "言念君子，温其如玉。在其板屋，乱我心曲。"
    }
  },
  {
    "name": "琼瑶",
    "collection": "shijing",
    "theme": "gentle",
    "note": "以美玉寄托珍重，两个字明净而有古典意味。",
    "contextNote": "《木瓜》写赠答与长久相好；美玉是情意的比喻，不是财富许诺。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "brightness"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 63,
      "paragraph": 1,
      "original": "投我以木桃，报之以琼瑶。匪报也，永以为好也！"
    }
  },
  {
    "name": "琼琚",
    "collection": "shijing",
    "theme": "gentle",
    "note": "取美玉与佩饰的精致感，适合偏古雅的名字。",
    "contextNote": "《木瓜》用玉饰回应木瓜之赠；“琚”较少用，读写便利和读音需另确认。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "诗经/shijing.json",
      "record": 63,
      "paragraph": 0,
      "original": "投我以木瓜，报之以琼琚。匪报也，永以为好也！"
    }
  },
  {
    "name": "巧笑",
    "collection": "shijing",
    "theme": "bright",
    "note": "取笑容灵动的画面，明快而有亲近感。",
    "contextNote": "《硕人》这一段描写人物容貌；这里仅取笑意，不把容貌当成人的价值标准。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [],
    "source": {
      "path": "诗经/shijing.json",
      "record": 56,
      "paragraph": 1,
      "original": "手如柔荑，肤如凝脂，领如蝤蛴，齿如瓠犀，螓首蛾眉，巧笑倩兮，美目盼兮。"
    }
  },
  {
    "name": "静好",
    "collection": "shijing",
    "theme": "calm",
    "note": "安静而和乐，读起来像一种不紧不慢的生活愿望。",
    "contextNote": "《女曰鸡鸣》写夫妻相处与偕老之愿；名字借和谐氛围，不承诺未来关系。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 81,
      "paragraph": 1,
      "original": "弋言加之，与子宜之。宜言饮酒，与子偕老。琴瑟在御，莫不静好。"
    }
  },
  {
    "name": "乐胥",
    "collection": "shijing",
    "theme": "calm",
    "note": "取宴饮相聚时的和乐，古意较浓。",
    "contextNote": "《桑扈》以君子宴乐与受福相联系；命名只取和乐，不承接天命赐福之说；读音需确认。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 214,
      "paragraph": 0,
      "original": "交交桑扈，有莺其羽。君子乐胥，受天之祜。"
    }
  },
  {
    "name": "纯熙",
    "collection": "shijing",
    "theme": "bright",
    "note": "借光明盛大的古语，联想到明朗开阔。",
    "contextNote": "《酌》歌咏王师与周王功业；转成个人名字的光亮愿望属于编辑联想。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "brightness"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 292,
      "paragraph": 0,
      "original": "于铄王师，遵养时晦。时纯熙矣，是用大介。我龙受之，蹻蹻王之造。载用有嗣，实维尔公允师。"
    }
  },
  {
    "name": "缉熙",
    "collection": "shijing",
    "theme": "character",
    "note": "取承续光明、不断修养的联想，适合偏典雅的名字。",
    "contextNote": "《维清》颂文王之典，“缉熙”是古语；字义和“缉”的读法需结合诗义确认。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "integrity",
      "brightness"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 267,
      "paragraph": 0,
      "original": "维清缉熙，文王之典。肇禋，迄用有成，维周之祯。"
    }
  },
  {
    "name": "敬止",
    "collection": "shijing",
    "theme": "character",
    "note": "取敬慎与自持，提醒自己对人对事认真一些。",
    "contextNote": "《文王》在王朝礼制叙述中颂其庄敬；“止”有古语助词用法，不能逐字解释成停止。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 234,
      "paragraph": 3,
      "original": "穆穆文王，于缉熙敬止。假哉天命。有商孙子。商之孙子，其丽不亿。上帝既命，侯于周服。"
    }
  },
  {
    "name": "思成",
    "collection": "shijing",
    "theme": "character",
    "note": "借字寄托愿意思考、把事情做成的期待，朴实有方向。",
    "contextNote": "《那》是祭祖乐歌，“思成”不能简单逐字译成思考成功；这里的个人志向是命名联想。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "aspiration"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 300,
      "paragraph": 0,
      "original": "猗与那与！置我鞉鼓。奏鼓简简，衎我烈祖。汤孙奏假，绥我思成。"
    }
  },
  {
    "name": "思柔",
    "collection": "shijing",
    "theme": "gentle",
    "note": "借“柔”留下柔和、不过分强硬的气质。",
    "contextNote": "《丝衣》原句写旨酒柔和，“思”有语助色彩；温柔性情是取字后的联想。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [],
    "source": {
      "path": "诗经/shijing.json",
      "record": 291,
      "paragraph": 0,
      "original": "丝衣其紑，载弁俅俅。自堂徂基，自羊徂牛，鼐鼎及鼒，兕觥其觩。旨酒思柔。不吴不敖，胡考之休。"
    }
  },
  {
    "name": "柔惠",
    "collection": "shijing",
    "theme": "gentle",
    "note": "柔和而有善意，同时不失正直，气质温厚。",
    "contextNote": "《崧高》直接赞申伯“柔惠且直”；不能只剩柔顺而漏掉原句的正直。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "peace",
      "integrity"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 258,
      "paragraph": 7,
      "original": "申伯之德，柔惠且直。揉此万邦，闻于四国。吉甫作诵，其诗孔硕。其风四好，以赠申伯。"
    }
  },
  {
    "name": "燕绥",
    "collection": "shijing",
    "theme": "calm",
    "note": "取安适与相聚的暖意，两个字舒缓。",
    "contextNote": "《南有嘉鱼》写宴饮宾客，“燕”关联宴乐，“绥”有关安定；不是燕子飞翔的原意。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 170,
      "paragraph": 2,
      "original": "南有樛木，甘瓠累之。君子有酒，嘉宾式燕绥之。"
    }
  },
  {
    "name": "攸宜",
    "collection": "shijing",
    "theme": "calm",
    "note": "取合宜、自在的联想，古雅而不繁复。",
    "contextNote": "《棫朴》此章写奉璋礼仪与髦士各得其宜；“攸”不宜硬拆成现代日常词义。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 237,
      "paragraph": 1,
      "original": "济济辟王，左右奉璋。奉璋峨峨，髦士攸宜。"
    }
  },
  {
    "name": "斯年",
    "collection": "shijing",
    "theme": "calm",
    "note": "借悠长岁月寄托珍惜日常、从容长大的愿望。",
    "contextNote": "《下武》说“于万斯年”，置于王朝受祜的语境；不据此作寿命或家运判断。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 242,
      "paragraph": 4,
      "original": "昭兹来许，绳其祖武。于万斯年，受天之祜。"
    }
  },
  {
    "name": "维清",
    "collection": "shijing",
    "theme": "calm",
    "note": "取清明端肃的氛围，字形简洁，读来平稳。",
    "contextNote": "《维清》颂礼典与周室，“维”带古语句式作用；清澈性情是编辑借字联想。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "peace",
      "brightness"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 267,
      "paragraph": 0,
      "original": "维清缉熙，文王之典。肇禋，迄用有成，维周之祯。"
    }
  },
  {
    "name": "文茵",
    "collection": "shijing",
    "theme": "gentle",
    "note": "名字可联想到文雅与柔软的草木质感，声音温和。",
    "contextNote": "《小戎》的“文茵”实际是有文饰的车中坐垫，篇中又有征行思念；书卷气不是原句释义。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [],
    "source": {
      "path": "诗经/shijing.json",
      "record": 127,
      "paragraph": 0,
      "original": "小戎俴收，五楘梁辀。游环胁驱，阴靷鋈续。文茵畅毂，驾我骐馵。"
    }
  },
  {
    "name": "子佩",
    "collection": "shijing",
    "theme": "gentle",
    "note": "从佩饰取雅致与珍重，像给名字留一件小小的纪念。",
    "contextNote": "《子衿》写对佩饰主人悠长的思念；“子”指对方，不是这里在赞一个孩子。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [],
    "source": {
      "path": "诗经/shijing.json",
      "record": 90,
      "paragraph": 1,
      "original": "青青子佩，悠悠我思。纵我不往，子宁不来？"
    }
  },
  {
    "name": "悠悠",
    "collection": "shijing",
    "theme": "calm",
    "note": "声音绵长舒缓，适合喜欢叠字、轻松节奏的人。",
    "contextNote": "《子衿》的“悠悠”写思念悠长，并非无忧无虑；从容感是离开原境后的命名联想。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 90,
      "paragraph": 0,
      "original": "青青子衿，悠悠我心。纵我不往，子宁不嗣音？"
    }
  },
  {
    "name": "依依",
    "collection": "shijing",
    "theme": "gentle",
    "note": "取杨柳轻柔的样子，亲切而有草木气息。",
    "contextNote": "《采薇》回望出征与归途，结尾明确伤悲；此名只取柳姿，保留战争与离别背景提醒。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "诗经/shijing.json",
      "record": 166,
      "paragraph": 5,
      "original": "昔我往矣，杨柳依依。今我来思，雨雪霏霏。行道迟迟，载渴载饥。我心伤悲，莫知我哀！"
    }
  },
  {
    "name": "霏霏",
    "collection": "shijing",
    "theme": "nature",
    "note": "细雪纷飞，画面轻盈，适合偏清新的叠字名。",
    "contextNote": "《采薇》把归来时的雨雪与饥渴伤悲并写；不能把全段包装成轻快赏雪。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 166,
      "paragraph": 5,
      "original": "昔我往矣，杨柳依依。今我来思，雨雪霏霏。行道迟迟，载渴载饥。我心伤悲，莫知我哀！"
    }
  },
  {
    "name": "德音",
    "collection": "shijing",
    "theme": "character",
    "note": "取美好的声誉与言行，重在让人信赖。",
    "contextNote": "《鹿鸣》“德音孔昭”赞宾客的德行声名；不是声音好听或音乐天赋的评价。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "simple"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 160,
      "paragraph": 1,
      "original": "呦呦鹿鸣，食野之蒿。我有嘉宾，德音孔昭。视民不恌，君子是则是效。我有旨酒，嘉宾式燕以敖。"
    }
  },
  {
    "name": "惠然",
    "collection": "shijing",
    "theme": "gentle",
    "note": "取欣然来访的亲切感，像愿意相见、愿意回应。",
    "contextNote": "《终风》同时写受伤与盼望，“惠然肯来”并非全诗关系和美；需接受这层复杂语境。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 29,
      "paragraph": 1,
      "original": "终风且霾，惠然肯来，莫往莫来，悠悠我思。"
    }
  },
  {
    "name": "和铃",
    "collection": "shijing",
    "theme": "bright",
    "note": "借车铃清亮相应，联想到和谐、轻快的声音。",
    "contextNote": "《载见》写朝见与祭享中的车马仪仗；铃声是礼仪场景的一部分。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "brightness"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 282,
      "paragraph": 0,
      "original": "载见辟王，曰求厥章。龙旂阳阳，和铃央央。鞗革有鸧，休有烈光。率见昭考，以孝以享。"
    }
  },
  {
    "name": "秉文",
    "collection": "shijing",
    "theme": "character",
    "note": "取秉持文德的意思，寄托有修养、肯学习的期待。",
    "contextNote": "《清庙》在祭祀中称颂文王之德；“文”不是考试成绩，也不承诺文才。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "simple"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 265,
      "paragraph": 0,
      "original": "于穆清庙，肃雍显相。济济多士，秉文之德。对越在天，骏奔走在庙。不显不承，无射于人斯。"
    }
  },
  {
    "name": "令德",
    "collection": "shijing",
    "theme": "character",
    "note": "美好的品德，意思直接，古典而端正。",
    "contextNote": "《蓼萧》在见君子与宴饮的语境中赞德；名字沿用褒义，不把福寿辞当预测。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 172,
      "paragraph": 2,
      "original": "蓼彼萧斯，零露泥泥。既见君子，孔燕岂弟。宜兄宜弟，令德寿岂。"
    }
  },
  {
    "name": "令闻",
    "collection": "shijing",
    "theme": "character",
    "note": "取值得信任的好声名，重在踏实积累的口碑。",
    "contextNote": "《江汉》此处颂天子文德与声闻；“闻”在这一词义中的读音需核对，不按普通听闻机械套用。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 261,
      "paragraph": 5,
      "original": "虎拜稽首，对扬王休。作召公考：天子万寿！明明天子，令闻不已，矢其文德，洽此四国。"
    }
  },
  {
    "name": "令望",
    "collection": "shijing",
    "theme": "character",
    "note": "借美好的声望，联想到言行一致、受人尊重。",
    "contextNote": "《卷阿》把“令闻令望”与君子为纲相连；用作个人名字是从王朝颂赞语境中取义。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 251,
      "paragraph": 5,
      "original": "颙颙卬卬，如圭如璋，令闻令望。岂弟君子，四方为纲。"
    }
  },
  {
    "name": "穆清",
    "collection": "shijing",
    "theme": "calm",
    "note": "取庄重、清肃的氛围，不热闹，却有定力。",
    "contextNote": "《清庙》原文是“于穆清庙”，指向宗庙与祭祀；名字连取两字，不冒称原文已有人名式词组。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [],
    "source": {
      "path": "诗经/shijing.json",
      "record": 265,
      "paragraph": 0,
      "original": "于穆清庙，肃雍显相。济济多士，秉文之德。对越在天，骏奔走在庙。不显不承，无射于人斯。"
    }
  },
  {
    "name": "振鹭",
    "collection": "shijing",
    "theme": "bright",
    "note": "借白鹭振飞的画面，联想到干净、开阔与行动感。",
    "contextNote": "《振鹭》以鹭群起兴并赞来客仪容；“振”不作保证振兴家业的解释。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [],
    "source": {
      "path": "诗经/shijing.json",
      "record": 277,
      "paragraph": 0,
      "original": "振鹭于飞，于彼西雍。我客戾止，亦有斯容。在彼无恶，在此无斁。庶几夙夜，以永终誉。"
    }
  },
  {
    "name": "凯风",
    "collection": "shijing",
    "theme": "gentle",
    "note": "和暖的南风，借来表达照拂与温厚。",
    "contextNote": "《凯风》围绕母亲的劳苦与子女的感念展开；用作名字不附加必须报答的道德压力。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "诗经/shijing.json",
      "record": 31,
      "paragraph": 0,
      "original": "凯风自南，吹彼棘心。棘心夭夭，母氏劬劳。"
    }
  },
  {
    "name": "菁菁",
    "collection": "shijing",
    "theme": "nature",
    "note": "草木长得丰茂，带一点明亮、活泼的书卷气。",
    "contextNote": "《菁菁者莪》以草木与相见的喜悦相映；具体篇旨不在这里替各家注解定论。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 175,
      "paragraph": 0,
      "original": "菁菁者莪，在彼中阿。既见君子，乐且有仪。"
    }
  },
  {
    "name": "采苓",
    "collection": "shijing",
    "theme": "nature",
    "note": "从山间采草取一份朴素清新的气息。",
    "contextNote": "《采苓》后半反复劝人不要轻信人言；不能只把它说成一次轻松郊游。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 124,
      "paragraph": 0,
      "original": "采苓采苓，首阳之巅。人之为言，苟亦无信。舍旃舍旃，苟亦无然。人之为言，胡得焉？"
    }
  },
  {
    "name": "采蘩",
    "collection": "shijing",
    "theme": "nature",
    "note": "借采白蒿的动作，留下草木与日常劳作的质感。",
    "contextNote": "《采蘩》与公侯祭事相连；“蘩”较少用，书写及读音需要用户额外确认。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 12,
      "paragraph": 0,
      "original": "于以采蘩？于沼于沚。于以用之？公侯之事。"
    }
  },
  {
    "name": "静嘉",
    "collection": "shijing",
    "theme": "calm",
    "note": "取洁净、美好的意思，声音安稳，字形也常见。",
    "contextNote": "《既醉》的“笾豆静嘉”写祭品洁美；宁静生活是命名延伸，不是原句在形容人的性格。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 246,
      "paragraph": 3,
      "original": "其告维何？笾豆静嘉。朋友攸摄，摄以威仪。"
    }
  },
  {
    "name": "鹿鸣",
    "collection": "shijing",
    "theme": "nature",
    "note": "取林野中的鹿声，也借宴客诗留一点欢迎与相聚。",
    "contextNote": "《鹿鸣》由鹿群起兴，转入礼遇宾客；不附会鹿带来财富等解释。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 160,
      "paragraph": 0,
      "original": "呦呦鹿鸣，食野之苹。我有嘉宾，鼓瑟吹笙。吹笙鼓簧，承筐是将。人之好我，示我周行。"
    }
  },
  {
    "name": "嘉鱼",
    "collection": "shijing",
    "theme": "nature",
    "note": "鱼群游动的画面朴素有生气，适合轻巧的名字。",
    "contextNote": "《南有嘉鱼》借鱼起兴写宴饮相乐；不把“鱼”转成财运或年年有余的承诺。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "诗经/shijing.json",
      "record": 170,
      "paragraph": 0,
      "original": "南有嘉鱼，烝然罩罩。君子有酒，嘉宾式燕以乐。"
    }
  },
  {
    "name": "嘉宾",
    "collection": "shijing",
    "theme": "gentle",
    "note": "把被珍惜、以礼相待的关系放进名字里。",
    "contextNote": "《鹿鸣》的嘉宾就是受到款待的客人；它也是常用日常名词，正式姓名的语感需结合姓氏判断。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "诗经/shijing.json",
      "record": 160,
      "paragraph": 0,
      "original": "呦呦鹿鸣，食野之苹。我有嘉宾，鼓瑟吹笙。吹笙鼓簧，承筐是将。人之好我，示我周行。"
    }
  },
  {
    "name": "正则",
    "collection": "chuci",
    "theme": "character",
    "note": "端正、有准则，意思明白，带鲜明的古典根底。",
    "contextNote": "《离骚》开篇以“正则”自述名字；沿用的是名义和品格联想，不作命格解释。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "aspiration",
      "integrity"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 3,
      "original": "名余曰正则兮，字余曰灵均。"
    }
  },
  {
    "name": "修能",
    "collection": "chuci",
    "theme": "character",
    "note": "愿意修养自己、增长能力，重在持续学习。",
    "contextNote": "《离骚》把内美与修能并提；具体词义须按古义理解，不等同现代职业技能清单。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "aspiration",
      "integrity"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 4,
      "original": "纷吾既有此内美兮，又重之以修能。"
    }
  },
  {
    "name": "江离",
    "collection": "chuci",
    "theme": "nature",
    "note": "借香草江离取清芬与自守，轻灵而不甜腻。",
    "contextNote": "《离骚》以香草佩饰表现自我追求；“江离”是植物名，不是江水离去。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 5,
      "original": "扈江离与辟芷兮，纫秋兰以为佩。"
    }
  },
  {
    "name": "杜衡",
    "collection": "chuci",
    "theme": "nature",
    "note": "取香草之名，质朴、沉静，也有一点山野感。",
    "contextNote": "《离骚》写种植多种芳草；植物意象不意味着药用、健康或医学功效。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 26,
      "original": "畦留夷与揭车兮，杂杜衡与芳芷。"
    }
  },
  {
    "name": "芳芷",
    "collection": "chuci",
    "theme": "gentle",
    "note": "香草清芬，寄托温润与珍重内在的愿望。",
    "contextNote": "《离骚》在种芳草的语境中列举芳芷；品格寓意来自全篇香草传统，不是字库的客观性格标签。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 26,
      "original": "畦留夷与揭车兮，杂杜衡与芳芷。"
    }
  },
  {
    "name": "峻茂",
    "collection": "chuci",
    "theme": "character",
    "note": "取向上生长、枝叶繁茂的力量感。",
    "contextNote": "《离骚》先盼枝叶茂盛，紧接着忧芳草芜秽；名字保留生长愿望，不删去原作忧思的存在。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "simple"
    ],
    "meanings": [
      "aspiration"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 27,
      "original": "冀枝叶之峻茂兮，愿俟时乎吾将刈。"
    }
  },
  {
    "name": "落英",
    "collection": "chuci",
    "theme": "nature",
    "note": "取花瓣或花朵的轻盈意象，偏古雅，也适合笔名。",
    "contextNote": "《离骚》写餐秋菊之落英，含高洁自守意味；“落英”的具体古义有注解差异，别强定为凋零或初花。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 33,
      "original": "朝饮木兰之坠露兮，夕餐秋菊之落英。"
    }
  },
  {
    "name": "信芳",
    "collection": "chuci",
    "theme": "character",
    "note": "取真诚与芳洁，像对内心所信的一点坚持。",
    "contextNote": "《离骚》此处说即使不被理解也守其芳；不是以花香证明一个人的品格。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "simple"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 58,
      "original": "不吾知其亦已兮，苟余情其信芳。"
    }
  },
  {
    "name": "昭质",
    "collection": "chuci",
    "theme": "character",
    "note": "取明净的内在质地，字面端正而有力度。",
    "contextNote": "《离骚》在华美佩饰之后强调昭质未亏；“质”不是对新生儿天赋的鉴定。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "integrity",
      "brightness"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 60,
      "original": "芳与泽其杂糅兮，唯昭质其犹未亏。"
    }
  },
  {
    "name": "琼枝",
    "collection": "chuci",
    "theme": "gentle",
    "note": "玉枝般清润的想象，精致而有神话气息。",
    "contextNote": "《离骚》神游求索中折琼枝续佩，附近还有失望与求女情节；不是现实树种。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 110,
      "original": "溘吾游此春宫兮，折琼枝以继佩。"
    }
  },
  {
    "name": "若木",
    "collection": "chuci",
    "theme": "nature",
    "note": "借神话之树寄托向光生长的想象，简洁而开阔。",
    "contextNote": "《离骚》写以若木拂日的神游；若木不是普通“好像木头”的组合，也不由此推算五行。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 99,
      "original": "折若木以拂日兮，聊逍遥以相羊。"
    }
  },
  {
    "name": "羲和",
    "collection": "chuci",
    "theme": "bright",
    "note": "借驾日神话联想到日光与时间，古意很浓。",
    "contextNote": "《离骚》请羲和缓行，含惜时与求索的急迫；神话称谓不等于日后前程承诺，“羲”读写偏难。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 96,
      "original": "吾令羲和弭节兮，望崦嵫而勿迫。"
    }
  },
  {
    "name": "芳菲",
    "collection": "chuci",
    "theme": "gentle",
    "note": "取芳香丰盛的气息，柔和而有春日感。",
    "contextNote": "《离骚》此处写佩饰芳香愈加显明；名字借清芬，不把它改写成原作中的春天花海。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 62,
      "original": "佩缤纷其繁饰兮，芳菲菲其弥章。"
    }
  },
  {
    "name": "扬灵",
    "collection": "chuci",
    "theme": "bright",
    "note": "借显耀、灵动的画面，读来有向外舒展的力量。",
    "contextNote": "《离骚》这一段涉及神巫降临与告语；现代积极意涵是编辑联想，不据此说名字能通灵或保佑。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 143,
      "original": "皇剡剡其扬灵兮，告余以吉故。"
    }
  },
  {
    "name": "扬波",
    "collection": "chuci",
    "theme": "bright",
    "note": "水波涌起，寄托有活力、敢行动的想象。",
    "contextNote": "《河伯》在神人同游九河的想象中写风起扬波；不是承诺人生顺风顺水。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 8,
      "paragraph": 0,
      "original": "与女游兮九河，冲风起兮水扬波"
    }
  },
  {
    "name": "容与",
    "collection": "chuci",
    "theme": "calm",
    "note": "取舒缓行游的姿态，像给生活留一点余地。",
    "contextNote": "《离骚》在神游赤水时写容与；这个古词也可含徘徊意味，不单等于一切从容无忧。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 177,
      "original": "忽吾行此流沙兮，遵赤水而容与。"
    }
  },
  {
    "name": "云旗",
    "collection": "chuci",
    "theme": "bright",
    "note": "云般舒卷的旗帜，开阔鲜明，带一点想象力。",
    "contextNote": "《离骚》原景是八龙、车驾与云旗的神游仪仗；更适合接受浓厚神话色彩的使用者。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 182,
      "original": "驾八龙之婉婉兮，载云旗之委蛇。"
    }
  },
  {
    "name": "秉德",
    "collection": "chuci",
    "theme": "character",
    "note": "取持守德行，朴实直接，重点在选择与行动。",
    "contextNote": "《橘颂》借橘树赞无私与自守；不把植物特征说成名字能决定人的品格。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 20,
      "paragraph": 13,
      "original": "秉德无私，参天地兮。"
    }
  },
  {
    "name": "淑离",
    "collection": "chuci",
    "theme": "gentle",
    "note": "取美好而不放纵的古典气质，声音轻柔。",
    "contextNote": "《橘颂》“离”有古义或通假解释，原句不是赞美离别；现代字面易误会，建议人工确认释义。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 20,
      "paragraph": 15,
      "original": "淑离不淫，梗其有理兮。"
    }
  },
  {
    "name": "嘉月",
    "collection": "chuci",
    "theme": "bright",
    "note": "美好的月份与出行时节，温暖而有明朗感。",
    "contextNote": "《危俊》写远游前整驾自修，前文有离开中州之意；不把它误说成专写月亮。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 40,
      "paragraph": 1,
      "original": "陶嘉月兮总驾，搴玉英兮自修。"
    }
  },
  {
    "name": "安歌",
    "collection": "chuci",
    "theme": "calm",
    "note": "舒缓地歌唱，联想到自在表达、不急不躁。",
    "contextNote": "《东皇太一》写祭神乐舞中的缓节安歌；命名借声音和节奏，不承接祭神功能。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 1,
      "paragraph": 4,
      "original": "扬枹兮拊鼓，疏缓节兮安歌"
    }
  },
  {
    "name": "乐康",
    "collection": "chuci",
    "theme": "calm",
    "note": "欢乐安适，愿望朴素，读来明快。",
    "contextNote": "《东皇太一》以众乐繁会、神灵欣悦收束；名字不作健康或长寿保证。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 1,
      "paragraph": 7,
      "original": "五音纷兮繁会，君欣欣兮乐康。"
    }
  },
  {
    "name": "宜修",
    "collection": "chuci",
    "theme": "character",
    "note": "取修饰得宜、举止合宜的联想，含蓄而端整。",
    "contextNote": "《湘君》此处关联美好仪容与桂舟，整篇有盼望与失落；不直接等同“应该努力学习”。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 3,
      "paragraph": 1,
      "original": "美要眇兮宜修，沛吾乘兮桂舟"
    }
  },
  {
    "name": "杜若",
    "collection": "chuci",
    "theme": "nature",
    "note": "香草之名，清新而有古典植物感。",
    "contextNote": "《湘君》采杜若拟赠所思之人，随后感叹时不可再；不附带药效与健康寓意。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 3,
      "paragraph": 17,
      "original": "采芳洲兮杜若，将以遗兮下女"
    }
  },
  {
    "name": "怀信",
    "collection": "chuci",
    "theme": "character",
    "note": "怀抱诚信，在不被理解时仍珍惜所信。",
    "contextNote": "《涉江》原句写怀信而失意远行，情绪沉重；用于新生儿需接受忧患背景，积极愿望属于取字联想。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 14,
      "paragraph": 29,
      "original": "怀信佗傺，忽乎吾将行兮！"
    }
  },
  {
    "name": "飞扬",
    "collection": "chuci",
    "theme": "bright",
    "note": "向上舒展、心意昂扬，意思鲜明有活力。",
    "contextNote": "《河伯》登昆仑四望而心飞扬，仍有日暮思念；不是性格外向或成功的预测。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration",
      "brightness"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 8,
      "paragraph": 2,
      "original": "登昆仑兮四望，心飞扬兮浩荡"
    }
  },
  {
    "name": "云中",
    "collection": "chuci",
    "theme": "nature",
    "note": "借云间行游的广阔画面，淡一些，也自由一些。",
    "contextNote": "《云中君》写神灵升举云中；它也是常见处所词，名字主要借景，不宣称神性。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 2,
      "paragraph": 4,
      "original": "灵皇皇兮既降，猋远举兮云中"
    }
  },
  {
    "name": "既明",
    "collection": "chuci",
    "theme": "bright",
    "note": "天色渐明，取清楚、明朗的愿望。",
    "contextNote": "《东君》写迎日神时夜色将明；“既”带古语已然意味，个人成长的解释是延伸。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration",
      "brightness"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 7,
      "paragraph": 1,
      "original": "抚余马兮安驱，夜皎皎兮既明"
    }
  },
  {
    "name": "齐光",
    "collection": "chuci",
    "theme": "bright",
    "note": "借与日月同光的壮阔比喻，明亮而有气势。",
    "contextNote": "《云中君》原本赞神灵光辉；命名借意象，不把人比作神灵或承诺功名。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "aspiration",
      "brightness"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 2,
      "paragraph": 2,
      "original": "謇将憺兮寿宫，与日月兮齐光"
    }
  },
  {
    "name": "扶桑",
    "collection": "chuci",
    "theme": "nature",
    "note": "神话中的日出之树，画面温暖而辽阔。",
    "contextNote": "《离骚》把扶桑放在咸池、若木的神游路途中；不是据此认定真实树种或地域身份。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 0,
      "paragraph": 98,
      "original": "饮余马于咸池兮，总余辔乎扶桑。"
    }
  },
  {
    "name": "青云",
    "collection": "chuci",
    "theme": "bright",
    "note": "取青云与高空的明快意象，也可寄托开阔眼界。",
    "contextNote": "《东君》原句是以青云为衣、持弓射天狼的神灵形象；升迁富贵是后加联想，本条不作许诺。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "楚辞/chuci.json",
      "record": 7,
      "paragraph": 9,
      "original": "青云衣兮白霓裳，举长矢兮射天狼"
    }
  },
  {
    "name": "佳期",
    "collection": "tang",
    "theme": "gentle",
    "note": "取值得期待的相聚时光，温柔而有盼头。",
    "contextNote": "《望月怀远》以梦中相会收尾，真实情绪是远隔思念；名字只借美好约期，不隐去离别。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "全唐诗/poet.tang.3000.json",
      "record": 89,
      "paragraph": 3,
      "original": "不堪盈手贈，還寢夢佳期。"
    }
  },
  {
    "name": "海平",
    "collection": "tang",
    "theme": "bright",
    "note": "借江潮与海面相接的辽阔，联想到平稳、开阔的心境。",
    "contextNote": "《春江花月夜》此句写涨潮景象，“平”不是海上没有风浪；平稳人生是编辑愿望。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "brightness"
    ],
    "source": {
      "path": "全唐诗/poet.tang.1000.json",
      "record": 390,
      "paragraph": 0,
      "original": "春江潮水連海平，海上明月共潮生。"
    }
  },
  {
    "name": "潮生",
    "collection": "tang",
    "theme": "bright",
    "note": "潮水涌起、明月同升，取生命展开的动感。",
    "contextNote": "《春江花月夜》从江海月潮起笔，后来转入宇宙与离情；不把自然景象当作命理。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.1000.json",
      "record": 390,
      "paragraph": 0,
      "original": "春江潮水連海平，海上明月共潮生。"
    }
  },
  {
    "name": "江月",
    "collection": "tang",
    "theme": "calm",
    "note": "江上的月光，简洁清亮，也留一点看世界的耐心。",
    "contextNote": "《春江花月夜》这一段追问月与人的时间关系；不只是赞美月色，更有生命之思。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.1000.json",
      "record": 390,
      "paragraph": 5,
      "original": "江畔何人初見月？江月何年初照人？"
    }
  },
  {
    "name": "云深",
    "collection": "tang",
    "theme": "calm",
    "note": "取山中云气深远，保留安静与一点探索感。",
    "contextNote": "《寻隐者不遇》说隐者在山中却不知所在；不是形容家世深厚或心机深藏。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.32000.json",
      "record": 94,
      "paragraph": 1,
      "original": "只在此山中，雲深不知處。"
    }
  },
  {
    "name": "清溪",
    "collection": "tang",
    "theme": "nature",
    "note": "取澄澈的山溪，朴素清新，适合轻一些的名字。",
    "contextNote": "《宿王昌龄隐居》以深溪孤云写隐居环境；“清”不等于浅，仍保留山居的幽深感。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 904,
      "paragraph": 0,
      "original": "清溪深不測，隱處唯孤雲。"
    }
  },
  {
    "name": "青山",
    "collection": "tang",
    "theme": "nature",
    "note": "青山有颜色也有分量，愿望朴素，读来稳当。",
    "contextNote": "《送友人》以城郭山水起笔，下一联便是离别远行；名字借青山，不把全篇写成欢聚。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 498,
      "paragraph": 0,
      "original": "青山橫北郭，白水遶東城。"
    }
  },
  {
    "name": "白水",
    "collection": "tang",
    "theme": "nature",
    "note": "清亮的水色，干净直接，适合喜欢简洁意象的人。",
    "contextNote": "《送友人》原句写白水绕城，与青山相对；“白水”不是没有价值的白开水，也不是水质检测结论。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 498,
      "paragraph": 0,
      "original": "青山橫北郭，白水遶東城。"
    }
  },
  {
    "name": "新雨",
    "collection": "tang",
    "theme": "nature",
    "note": "一场刚下过的雨，联想到清新、舒展与重新开始。",
    "contextNote": "《山居秋暝》写秋日晚雨后的山居；名字可借新意，不必说成春雨或出生天气。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 11,
      "paragraph": 0,
      "original": "空山新雨後，天氣晚來秋。"
    }
  },
  {
    "name": "清川",
    "collection": "tang",
    "theme": "nature",
    "note": "清朗的河川，既有流动感，也有安静的余地。",
    "contextNote": "《归嵩山作》写归隐途中水木与闲行；不是功成名就之后才可拥有的生活保证。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 13,
      "paragraph": 0,
      "original": "清川帶長薄，車馬去閑閑。"
    }
  },
  {
    "name": "长安",
    "collection": "tang",
    "theme": "calm",
    "note": "借古城名表达长久安定的愿望，声音平实有古意。",
    "contextNote": "《子夜吴歌·秋歌》实写长安月夜捣衣与玉关征人；平安祝愿是借字，不是原诗已写团圆。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 128,
      "paragraph": 0,
      "original": "長安一片月，萬戶擣衣聲。"
    }
  },
  {
    "name": "玉壶",
    "collection": "tang",
    "theme": "gentle",
    "note": "清润、端正，借玉壶盛冰的比喻表达珍惜内在。",
    "contextNote": "《芙蓉楼送辛渐》在送别中托友告亲，玉壶是冰心的衬托；不把它当作真实古董出处。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 868,
      "paragraph": 1,
      "original": "洛陽親友如相問，一片冰心在玉壺。"
    }
  },
  {
    "name": "冰心",
    "collection": "tang",
    "theme": "character",
    "note": "借澄明的心意，寄托坦诚、自持的期待。",
    "contextNote": "《芙蓉楼送辛渐》以冰在玉壶自明心迹；也与现代作家笔名相同，命名时可考虑这一强联想。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "simple"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 868,
      "paragraph": 1,
      "original": "洛陽親友如相問，一片冰心在玉壺。"
    }
  },
  {
    "name": "时鸣",
    "collection": "tang",
    "theme": "bright",
    "note": "借山鸟不时鸣叫，联想到自然表达、不急着争先。",
    "contextNote": "《鸟鸣涧》用鸟声衬出春山夜静；“适时发声”的人生解释是编辑延伸，不是原句训诫。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration"
    ],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 143,
      "paragraph": 1,
      "original": "月出驚山鳥，時鳴春澗中。"
    }
  },
  {
    "name": "春涧",
    "collection": "tang",
    "theme": "nature",
    "note": "春日山涧，清新而有轻轻流动的画面。",
    "contextNote": "《鸟鸣涧》是在夜里写月出、鸟鸣，不是白日游春；名字保留山水气息。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 143,
      "paragraph": 1,
      "original": "月出驚山鳥，時鳴春澗中。"
    }
  },
  {
    "name": "露华",
    "collection": "tang",
    "theme": "gentle",
    "note": "取露水光润的样子，明亮、轻盈，偏典雅。",
    "contextNote": "《清平调》借花与露写人物之美；不把宫廷赞美转换成容貌评价或性别标准。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "brightness"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 86,
      "paragraph": 0,
      "original": "雲想衣裳花想容，春風拂檻露華濃。"
    }
  },
  {
    "name": "梨花",
    "collection": "tang",
    "theme": "nature",
    "note": "借洁白花开的画面，朴素、明快，也适合作为笔名。",
    "contextNote": "《白雪歌》以梨花比飞雪，眼前并非真的梨花盛开；全诗有边地严寒和送别。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.9000.json",
      "record": 660,
      "paragraph": 1,
      "original": "忽然一夜春風來，千樹萬樹梨花開。"
    }
  },
  {
    "name": "春风",
    "collection": "tang",
    "theme": "gentle",
    "note": "取花草香中的和暖春风，亲切而有生机。",
    "contextNote": "《绝句二首》这一首写迟日、春风、燕子与鸳鸯；本条来自真实春景，不拼接其他名句。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "brightness"
    ],
    "source": {
      "path": "全唐诗/poet.tang.11000.json",
      "record": 429,
      "paragraph": 0,
      "original": "遲日江山麗，春風花草香。"
    }
  },
  {
    "name": "锦城",
    "collection": "tang",
    "theme": "bright",
    "note": "借城中乐声与江风，联想到鲜明、开阔的生活气息。",
    "contextNote": "《赠花卿》描写成都音乐，篇旨有不同理解；不据“天上有”承诺富贵或音乐天赋。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "brightness"
    ],
    "source": {
      "path": "全唐诗/poet.tang.11000.json",
      "record": 264,
      "paragraph": 0,
      "original": "錦城絲管日紛紛，半入江風半入雲。"
    }
  },
  {
    "name": "锦江",
    "collection": "tang",
    "theme": "nature",
    "note": "江水与春色相映，既有地域感，也有宽广的画面。",
    "contextNote": "《登楼》把锦江春色与时局忧思并置；不是一首单纯赞美安稳繁华的诗。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.11000.json",
      "record": 454,
      "paragraph": 1,
      "original": "錦江春色來天地，玉壘浮雲變古今。"
    }
  },
  {
    "name": "云锦",
    "collection": "tang",
    "theme": "bright",
    "note": "像云彩织成的锦，色彩鲜明，带一点山河的气势。",
    "contextNote": "《庐山谣》用云锦比庐山屏风般的山势；不直接解释成精美衣饰或家境。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "brightness"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 371,
      "paragraph": 3,
      "original": "廬山秀出南斗傍，屏風九疊雲錦張，影落明湖青黛光。"
    }
  },
  {
    "name": "晴翠",
    "collection": "tang",
    "theme": "nature",
    "note": "晴日里的青草色，明净而不浓艳。",
    "contextNote": "《赋得古原草送别》写芳草接荒城，末尾又归送别；翠色的生机与离情同时存在。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.22000.json",
      "record": 574,
      "paragraph": 2,
      "original": "遠芳侵古道，晴翠接荒城。"
    }
  },
  {
    "name": "远芳",
    "collection": "tang",
    "theme": "nature",
    "note": "芳草延伸到远处，借来寄托温和而持久的影响。",
    "contextNote": "《赋得古原草送别》的“芳”首先是芳草，不是功名远扬；后者只是可能的命名联想。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.22000.json",
      "record": 574,
      "paragraph": 2,
      "original": "遠芳侵古道，晴翠接荒城。"
    }
  },
  {
    "name": "星辰",
    "collection": "tang",
    "theme": "bright",
    "note": "取夜空里的星光，明亮而开阔，两个字也熟悉。",
    "contextNote": "《无题》以昨夜星辰回望相遇；这是一段情意记忆，不是天文学或占星结论。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "brightness"
    ],
    "source": {
      "path": "全唐诗/poet.tang.29000.json",
      "record": 403,
      "paragraph": 0,
      "original": "昨夜星辰昨夜風，畫樓西畔桂堂東。"
    }
  },
  {
    "name": "灵犀",
    "collection": "tang",
    "theme": "gentle",
    "note": "借相知相通，寄托愿意理解别人、也被理解的愿望。",
    "contextNote": "《无题》原本以犀角的传统比喻写情意相通；不意味着读心术或先天共情能力。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "全唐诗/poet.tang.29000.json",
      "record": 403,
      "paragraph": 1,
      "original": "身無綵鳳雙飛翼，心有靈犀一點通。"
    }
  },
  {
    "name": "蓝田",
    "collection": "tang",
    "theme": "gentle",
    "note": "借蓝田玉的温润意象，简洁而有地域根底。",
    "contextNote": "《锦瑟》在珠泪、玉烟等意象中追忆惘然；不是一条单纯的美玉商品注释。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "全唐诗/poet.tang.29000.json",
      "record": 293,
      "paragraph": 2,
      "original": "滄海月明珠有淚，藍田日暖玉生煙。"
    }
  },
  {
    "name": "锦瑟",
    "collection": "tang",
    "theme": "gentle",
    "note": "有锦饰的瑟，联想到音乐、细腻与古典美感。",
    "contextNote": "《锦瑟》从乐器引出华年追忆与惘然，篇旨并不单一；不许诺艺术才能。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "全唐诗/poet.tang.29000.json",
      "record": 293,
      "paragraph": 0,
      "original": "錦瑟無端五十絃，一絃一柱思華年。"
    }
  },
  {
    "name": "桑榆",
    "collection": "tang",
    "theme": "calm",
    "note": "可借两种树木留下朴素的生长感，也有珍惜时光的意味。",
    "contextNote": "《酬乐天咏老见示》“桑榆晚”借指晚年，诗意积极却明确谈老；新生儿用名需接受这层年龄意象。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [],
    "source": {
      "path": "全唐诗/poet.tang.18000.json",
      "record": 807,
      "paragraph": 5,
      "original": "莫道桑榆晚，微霞尚滿天。"
    }
  },
  {
    "name": "山光",
    "collection": "tang",
    "theme": "bright",
    "note": "山中的光色，清朗、自然，不必过分华丽。",
    "contextNote": "《题破山寺后禅院》把山光与鸟性、潭影与人心相映；原景含佛寺氛围，不附加宗教功效。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 939,
      "paragraph": 2,
      "original": "山光悅鳥性，潭影空人心。"
    }
  },
  {
    "name": "潭影",
    "collection": "tang",
    "theme": "calm",
    "note": "静水映影，联想到沉静与愿意停下来细看。",
    "contextNote": "《题破山寺后禅院》以潭影写心境澄静；不是形容孤独阴郁，也不承诺心理疗效。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 939,
      "paragraph": 2,
      "original": "山光悅鳥性，潭影空人心。"
    }
  },
  {
    "name": "晴空",
    "collection": "tang",
    "theme": "bright",
    "note": "晴朗高空，愿望直接，读来轻快开阔。",
    "contextNote": "《秋词》有意反转悲秋传统，用鹤上云霄提振诗兴；本条保留这份向上的观察。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.19000.json",
      "record": 370,
      "paragraph": 1,
      "original": "晴空一鶴排雲上，便引詩情到碧霄。"
    }
  },
  {
    "name": "诗情",
    "collection": "tang",
    "theme": "gentle",
    "note": "对日常景物保有感受力，温柔而有表达的愿望。",
    "contextNote": "《秋词》写秋景引出诗兴；名字不等于拥有写诗天赋，也不是课程或职业定位。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "aspiration"
    ],
    "source": {
      "path": "全唐诗/poet.tang.19000.json",
      "record": 370,
      "paragraph": 1,
      "original": "晴空一鶴排雲上，便引詩情到碧霄。"
    }
  },
  {
    "name": "碧霄",
    "collection": "tang",
    "theme": "bright",
    "note": "清碧高空，取开阔与向上的想象。",
    "contextNote": "《秋词》原句是诗情随鹤入碧霄；腾达之意可作联想，不能据此承诺仕途。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.19000.json",
      "record": 370,
      "paragraph": 1,
      "original": "晴空一鶴排雲上，便引詩情到碧霄。"
    }
  },
  {
    "name": "秋月",
    "collection": "tang",
    "theme": "calm",
    "note": "取秋夜月色的清亮，平实而带一点古典气息。",
    "contextNote": "《玉阶怨》写久候、露冷与隔帘望月，属于宫怨语境；不能只说悠闲赏月。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 72,
      "paragraph": 1,
      "original": "却下水晶簾，玲瓏望秋月。"
    }
  },
  {
    "name": "玲珑",
    "collection": "tang",
    "theme": "gentle",
    "note": "借通透明净的月色，声音圆润而轻巧。",
    "contextNote": "《玉阶怨》的玲珑关联帘外月色，不是直接赞人聪慧；前文有夜深等待与寒意。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 72,
      "paragraph": 1,
      "original": "却下水晶簾，玲瓏望秋月。"
    }
  },
  {
    "name": "白露",
    "collection": "tang",
    "theme": "nature",
    "note": "清晨或夜里的露珠意象，清新、简洁。",
    "contextNote": "《玉阶怨》实际写夜露侵袜、等待生寒；与同名节气可有联想，但原句不标定节气。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 72,
      "paragraph": 0,
      "original": "玉階生白露，夜久侵羅襪。"
    }
  },
  {
    "name": "秋水",
    "collection": "tang",
    "theme": "calm",
    "note": "可借清朗水色取安静开阔，读音也平稳。",
    "contextNote": "所选《赠宣城宇文太守》说“静谈秋水篇”，指《庄子》篇章；水色是取字后的联想，非此句实景。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 325,
      "paragraph": 22,
      "original": "過此無一事，靜談秋水篇。"
    }
  },
  {
    "name": "晴岚",
    "collection": "tang",
    "theme": "nature",
    "note": "晴日山间的雾气，清淡而有层次。",
    "contextNote": "《代春赠》写山岚、辛夷和柳色，又比较江西与帝乡；名字借景，不抹去迁居心绪。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.22000.json",
      "record": 816,
      "paragraph": 0,
      "original": "山吐晴嵐水放光，辛夷花白柳梢黃。"
    }
  },
  {
    "name": "远岫",
    "collection": "tang",
    "theme": "nature",
    "note": "取远处层层山峰，画面开阔，古意较浓。",
    "contextNote": "《送王孝廉觐省》在送行景色中连写江转山连；“岫”读写较少见，应另确认。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 509,
      "paragraph": 2,
      "original": "窈窕晴江轉，參差遠岫連。"
    }
  },
  {
    "name": "荷风",
    "collection": "tang",
    "theme": "nature",
    "note": "风带荷香，清爽而有夏日的余地。",
    "contextNote": "《夏日南亭怀辛大》先写消夏，随后感叹无知音并怀友；不是只有闲适的一面。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "peace",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.7000.json",
      "record": 679,
      "paragraph": 2,
      "original": "荷風送香氣，竹露滴清響。"
    }
  },
  {
    "name": "清响",
    "collection": "tang",
    "theme": "gentle",
    "note": "清脆的声响，轻一些，也有安静的辨识度。",
    "contextNote": "《夏日南亭怀辛大》原声是竹上露滴，与随后思友相连；并非赞人物歌声。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "全唐诗/poet.tang.7000.json",
      "record": 679,
      "paragraph": 2,
      "original": "荷風送香氣，竹露滴清響。"
    }
  },
  {
    "name": "竹露",
    "collection": "tang",
    "theme": "nature",
    "note": "竹叶上的露水，清新、细小而不张扬。",
    "contextNote": "《夏日南亭怀辛大》借露滴写清响，后面转入怀友；不据竹、露两个字自动给五行结论。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.7000.json",
      "record": 679,
      "paragraph": 2,
      "original": "荷風送香氣，竹露滴清響。"
    }
  },
  {
    "name": "霁色",
    "collection": "tang",
    "theme": "bright",
    "note": "雪雨过后初晴的光色，联想到明朗与舒展。",
    "contextNote": "《终南望余雪》同时写山上雪霁与城中暮寒；“霁”稍生僻，不能只解释为天气转暖。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 337,
      "paragraph": 1,
      "original": "林表明霽色，城中增暮寒。"
    }
  },
  {
    "name": "松月",
    "collection": "tang",
    "theme": "calm",
    "note": "松间月光，安静而有清凉感。",
    "contextNote": "《宿业师山房期丁大不至》写山房夜色与等候友人，标题已点出未至；名字借景，保留等待背景。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.7000.json",
      "record": 698,
      "paragraph": 1,
      "original": "松月生夜涼，風泉滿清聽。"
    }
  },
  {
    "name": "成蹊",
    "collection": "tang",
    "theme": "character",
    "note": "借桃李成蹊的联想，愿意用真实行动慢慢赢得信任。",
    "contextNote": "李白此句承接桃李典故并写友谊期待；不是凭名字就能受到追随，“蹊”的读音需确认。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "aspiration",
      "integrity"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 227,
      "paragraph": 2,
      "original": "桃李君不言，攀花願成蹊。"
    }
  },
  {
    "name": "清晖",
    "collection": "tang",
    "theme": "bright",
    "note": "清朗的光辉，不耀眼，却照得见山水。",
    "contextNote": "《酬殷明佐见赠五云裘歌》借受赠衣裘引发山水与诗兴；名字取光，不假造一首同名月夜诗。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 214,
      "paragraph": 7,
      "original": "故人贈我我不違，著令山水含清暉。"
    }
  },
  {
    "name": "初晴",
    "collection": "tang",
    "theme": "bright",
    "note": "刚刚放晴，留下重新舒展、重新出发的轻快感。",
    "contextNote": "《郑果州相过》写春末初晴与来客，带日常待客情味；并非经历灾祸之后才能使用。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "peace",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 10,
      "paragraph": 0,
      "original": "麗日照殘春，初晴草木新。"
    }
  },
  {
    "name": "初霁",
    "collection": "tang",
    "theme": "bright",
    "note": "雨后初歇，取明朗与清爽的起点。",
    "contextNote": "《府西池北新葺水斋》在晚雨、凉风中招友闲游；原作有老年自适，不等于婴儿天气记事。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "peace",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.23000.json",
      "record": 977,
      "paragraph": 14,
      "original": "簷雨晚初霽，窗風涼欲休。"
    }
  },
  {
    "name": "飞泉",
    "collection": "tang",
    "theme": "bright",
    "note": "山泉飞落，取清亮、鲜活的力量。",
    "contextNote": "《访戴天山道士不遇》写竹霭、飞泉与寻人不遇；活泼感是景象，不是性格判断。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 748,
      "paragraph": 2,
      "original": "野竹分青靄，飛泉挂碧峰。"
    }
  },
  {
    "name": "流云",
    "collection": "tang",
    "theme": "nature",
    "note": "取云的流动与舒展，轻一些，不急着固定自己。",
    "contextNote": "《南都行》原句以“遏流云”夸张清歌动人；流动的自由感是命名延伸，不冒称原句在写云游。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 140,
      "paragraph": 6,
      "original": "清歌遏流雲，豔舞有餘閑。"
    }
  },
  {
    "name": "凌云",
    "collection": "tang",
    "theme": "bright",
    "note": "借直上云端的气势，寄托眼界与志向。",
    "contextNote": "《秋日炼药院镊白发》把桂枝凌云与年岁感怀相连；不承诺功成，也不沿用炼药求仙之说。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 265,
      "paragraph": 1,
      "original": "桂枝日已綠，拂雪凌雲端。"
    }
  },
  {
    "name": "知音",
    "collection": "tang",
    "theme": "gentle",
    "note": "愿意听懂彼此，也愿意认真回应，温和而有人情。",
    "contextNote": "《夏日南亭怀辛大》原句是“恨无知音赏”，核心是怀友与缺憾；名字借相知的愿望而非已得圆满。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "全唐诗/poet.tang.7000.json",
      "record": 679,
      "paragraph": 3,
      "original": "欲取鳴琴彈，恨無知音賞。"
    }
  },
  {
    "name": "青霭",
    "collection": "tang",
    "theme": "nature",
    "note": "山中淡青的雾气，柔和、清新，适合偏诗意的名字。",
    "contextNote": "《访戴天山道士不遇》此处有野竹与飞泉，最后仍是寻人未遇；“霭”较难写读，需额外确认。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 748,
      "paragraph": 2,
      "original": "野竹分青靄，飛泉挂碧峰。"
    }
  },
  {
    "name": "轻舟",
    "collection": "tang",
    "theme": "bright",
    "note": "轻舟过山，取轻快、行动与路途渐开的想象。",
    "contextNote": "《早发白帝城》确写舟行迅疾；个人前行顺畅是读者联想，不是对人生阻碍的保证。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.8000.json",
      "record": 673,
      "paragraph": 1,
      "original": "兩岸猨聲啼不盡，輕舟已過萬重山。"
    }
  },
  {
    "name": "丽日",
    "collection": "tang",
    "theme": "bright",
    "note": "明丽的日光，朴实开朗，不靠繁复字形。",
    "contextNote": "《郑果州相过》写春末晴日与简朴待客；“丽”在这里首先形容日光，不单指人物外貌。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 10,
      "paragraph": 0,
      "original": "麗日照殘春，初晴草木新。"
    }
  },
  {
    "name": "文心",
    "collection": "tang",
    "theme": "character",
    "note": "借文字与用心，寄托愿意感受、愿意表达的期待。",
    "contextNote": "刘禹锡这首寄怀联句把文心与苦行心对举，含长斋和解闷语境；不是直接引《文心雕龙》。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "simple"
    ],
    "meanings": [
      "aspiration",
      "integrity"
    ],
    "source": {
      "path": "全唐诗/poet.tang.43000.json",
      "record": 544,
      "paragraph": 0,
      "original": "五月長齋月，文心苦行心。"
    }
  },
  {
    "name": "汀兰",
    "collection": "tang",
    "theme": "nature",
    "note": "水边兰草，清淡、安静，也有不争的气息。",
    "contextNote": "《钓台》在不求荣的隐逸语境中写汀兰暖而重生；“汀”指水边平地，读写需确认。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.39000.json",
      "record": 444,
      "paragraph": 2,
      "original": "溪鳥寒來浴，汀蘭暖重生。"
    }
  },
  {
    "name": "晴柔",
    "collection": "song",
    "theme": "gentle",
    "note": "晴光柔和，明亮里带一点不刺眼的温柔。",
    "contextNote": "《小池》把水、树阴与晴日写得有情；“爱晴柔”是拟人景物，不是对性格的客观判断。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "peace",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.song.139000.json",
      "record": 453,
      "paragraph": 0,
      "original": "泉眼無聲惜細流，樹陰照水愛晴柔。"
    }
  },
  {
    "name": "小荷",
    "collection": "song",
    "theme": "nature",
    "note": "荷叶初生，清新、轻巧，也有刚刚展开的生机。",
    "contextNote": "《小池》写才露尖角的嫩荷与蜻蜓，不是已经盛开的荷花；“小”字的正式姓名语感需自行取舍。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.song.139000.json",
      "record": 453,
      "paragraph": 1,
      "original": "小荷纔露尖尖角，早有蜻蜓立上頭。"
    }
  },
  {
    "name": "映日",
    "collection": "song",
    "theme": "bright",
    "note": "映着日光，取明亮、舒展与鲜明的生命感。",
    "contextNote": "《晓出净慈寺送林子方》原句写荷花映日；不能据此推断孩子一定热情外向。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.song.141000.json",
      "record": 18,
      "paragraph": 1,
      "original": "接天蓮葉無窮碧，映日荷花別樣紅。"
    }
  },
  {
    "name": "天光",
    "collection": "song",
    "theme": "bright",
    "note": "天空的光色映入水中，明净而有开阔感。",
    "contextNote": "《观书有感》由池水映天引出源头活水之问，常联系读书思考；不是纯粹风景宣传。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration",
      "brightness"
    ],
    "source": {
      "path": "全唐诗/poet.song.147000.json",
      "record": 787,
      "paragraph": 0,
      "original": "半畝方塘一鑑開，天光雲影共徘徊。"
    }
  },
  {
    "name": "云影",
    "collection": "song",
    "theme": "calm",
    "note": "水面云影轻轻移动，取安静中有变化的美感。",
    "contextNote": "《观书有感》写天光云影共徘徊，再问清水来源；不把“徘徊”硬译成人生犹疑。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.song.147000.json",
      "record": 787,
      "paragraph": 0,
      "original": "半畝方塘一鑑開，天光雲影共徘徊。"
    }
  },
  {
    "name": "如梦",
    "collection": "ci",
    "theme": "gentle",
    "note": "取相逢如梦的轻柔与珍惜，适合偏诗意的名字。",
    "contextNote": "《鹊桥仙》写相会短暂、离别不舍及两情长久；美梦感不是对全词情绪的概括。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "宋词/ci.song.3000.json",
      "record": 753,
      "paragraph": 2,
      "original": "柔情似水，佳期如梦，忍顾鹊桥归路。"
    }
  },
  {
    "name": "纤云",
    "collection": "ci",
    "theme": "gentle",
    "note": "细云轻巧，清淡、柔和，不用太浓的颜色。",
    "contextNote": "《鹊桥仙》用纤云起笔写七夕相会；“纤”在这里的读法及多音提示需核对。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.3000.json",
      "record": 753,
      "paragraph": 0,
      "original": "纤云弄巧，飞星传恨，银汉迢迢暗度。"
    }
  },
  {
    "name": "金风",
    "collection": "ci",
    "theme": "bright",
    "note": "秋风清爽，借来表达干净利落的气息。",
    "contextNote": "《鹊桥仙》的金风是秋日意象，与玉露相逢；不是一条已核验的汉字五行分类。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.3000.json",
      "record": 753,
      "paragraph": 1,
      "original": "金风玉露一相逢，便胜却、人间无数。"
    }
  },
  {
    "name": "玉露",
    "collection": "ci",
    "theme": "gentle",
    "note": "露水如玉般清润，清新而带一点古典光泽。",
    "contextNote": "《鹊桥仙》把秋风、秋露放在七夕相会中；不解释成真正的玉液或养生功效。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "peace",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.3000.json",
      "record": 753,
      "paragraph": 1,
      "original": "金风玉露一相逢，便胜却、人间无数。"
    }
  },
  {
    "name": "清圆",
    "collection": "ci",
    "theme": "calm",
    "note": "清润圆整，借水上荷叶留下安定、舒展的形象。",
    "contextNote": "《苏幕遮》这一句写水面荷叶与风荷，不是月亮；后面转入故乡遥远的思念。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.4000.json",
      "record": 396,
      "paragraph": 2,
      "original": "叶上初阳乾宿雨，水面清圆，一一风荷举。"
    }
  },
  {
    "name": "初阳",
    "collection": "ci",
    "theme": "bright",
    "note": "早晨刚起的阳光，简单明亮，也有重新开始的意味。",
    "contextNote": "《苏幕遮》写初阳晒干荷叶宿雨，随后问何日归乡；不是一首纯粹庆生词。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.4000.json",
      "record": 396,
      "paragraph": 2,
      "original": "叶上初阳乾宿雨，水面清圆，一一风荷举。"
    }
  },
  {
    "name": "风荷",
    "collection": "ci",
    "theme": "nature",
    "note": "风里举起的荷叶，清爽而有姿态。",
    "contextNote": "《苏幕遮》先写荷景再抒乡愁；名字借景，不把它改写成已经归家的团圆。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.4000.json",
      "record": 396,
      "paragraph": 2,
      "original": "叶上初阳乾宿雨，水面清圆，一一风荷举。"
    }
  },
  {
    "name": "盈盈",
    "collection": "ci",
    "theme": "gentle",
    "note": "轻盈美好的姿态，叠字亲切，也带一点欢喜。",
    "contextNote": "《青玉案》写元夕人群笑语，再转入寻人；审美联想不代表身体或性别标准。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "宋词/ci.song.11000.json",
      "record": 195,
      "paragraph": 5,
      "original": "笑语盈盈暗香去。"
    }
  },
  {
    "name": "笑语",
    "collection": "ci",
    "theme": "bright",
    "note": "笑声与说话声，借来寄托轻松相处、愿意表达的期待。",
    "contextNote": "《青玉案》这一句是节夜游人的声态，不是直接描写被寻找者的全部性格。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [],
    "source": {
      "path": "宋词/ci.song.11000.json",
      "record": 195,
      "paragraph": 5,
      "original": "笑语盈盈暗香去。"
    }
  },
  {
    "name": "玉宇",
    "collection": "ci",
    "theme": "bright",
    "note": "借清亮广阔的想象空间，古雅而有气势。",
    "contextNote": "《水调歌头》写琼楼玉宇又惧高处寒，最后眷恋人间；不把天宫当作现实或升迁象征。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "brightness"
    ],
    "source": {
      "path": "宋词/ci.song.1000.json",
      "record": 459,
      "paragraph": 2,
      "original": "我欲乘风归去，又恐琼楼玉宇，高处不胜寒。"
    }
  },
  {
    "name": "清影",
    "collection": "ci",
    "theme": "calm",
    "note": "清晰而轻盈的身影，安静里也有舞动的生气。",
    "contextNote": "《水调歌头》以起舞弄影回应天宫与人间的选择，仍含月下不眠和思亲。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.1000.json",
      "record": 459,
      "paragraph": 3,
      "original": "起舞弄清影，何似在人间。"
    }
  },
  {
    "name": "婵娟",
    "collection": "ci",
    "theme": "gentle",
    "note": "借美好月色，温柔、圆润，也有共赏一轮月的情意。",
    "contextNote": "《水调歌头》用月连接相隔千里的人；不承诺永远团圆，“婵”需注意读写。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "peace",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.1000.json",
      "record": 459,
      "paragraph": 7,
      "original": "但愿人长久，千里共婵娟。"
    }
  },
  {
    "name": "长久",
    "collection": "ci",
    "theme": "calm",
    "note": "珍惜长久陪伴，愿望朴素，字面也直接。",
    "contextNote": "《水调歌头》在承认悲欢圆缺后表达愿望；“人长久”是祝愿，不是健康或寿命保证。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "宋词/ci.song.1000.json",
      "record": 459,
      "paragraph": 7,
      "original": "但愿人长久，千里共婵娟。"
    }
  },
  {
    "name": "清梦",
    "collection": "ci",
    "theme": "calm",
    "note": "取清明而轻柔的梦境，留一点安静的想象空间。",
    "contextNote": "苏轼这首《临江仙》写梦醒与忆友，并劝友早归；不把酒后之梦包装成睡眠改善建议。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "宋词/ci.song.1000.json",
      "record": 489,
      "paragraph": 2,
      "original": "酒阑清梦觉，春草满池塘。"
    }
  },
  {
    "name": "清风",
    "collection": "ci",
    "theme": "nature",
    "note": "清爽的夜风，干净、轻快，与日常很近。",
    "contextNote": "《西江月》写乡村夏夜，后有稻香、蛙鸣与雨意；不是“永无风雨”的意思。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "peace",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.11000.json",
      "record": 272,
      "paragraph": 0,
      "original": "明月别枝惊鹊，清风半夜鸣蝉。"
    }
  },
  {
    "name": "稻花",
    "collection": "ci",
    "theme": "nature",
    "note": "稻田里细小的花，朴素、有生机，也有泥土气息。",
    "contextNote": "《西江月》由稻花香想到丰年，是田野观察与盼望；不保证物质丰收或财富。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.11000.json",
      "record": 272,
      "paragraph": 1,
      "original": "稻花香里说丰年。"
    }
  },
  {
    "name": "南枝",
    "collection": "song",
    "theme": "nature",
    "note": "取树木南向枝条的画面，温和而带一点向光感。",
    "contextNote": "《次韵正辅同游白水山》此处写游山摘花，兼有仕途感叹与神游想象；向光是编辑联想。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "peace",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.song.46000.json",
      "record": 236,
      "paragraph": 5,
      "original": "仙山一見五色羽，雪樹兩摘南枝花。"
    }
  },
  {
    "name": "疏雨",
    "collection": "ci",
    "theme": "calm",
    "note": "疏疏落落的雨，轻一些，也留得住景物的空隙。",
    "contextNote": "苏轼这首《满庭芳》有苍桧、友人及送别，疏雨过林并非独立的欢快小景。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.1000.json",
      "record": 455,
      "paragraph": 5,
      "original": "疏雨过，风林舞破，烟盖云幢。"
    }
  },
  {
    "name": "晓寒",
    "collection": "ci",
    "theme": "calm",
    "note": "清晨一点轻寒，清醒、清淡，带早春的层次。",
    "contextNote": "宋祁《玉楼春》写晓寒轻与春意闹相衬；“寒”不必解释成人情冷淡，但应接受字面凉意。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.0.json",
      "record": 585,
      "paragraph": 2,
      "original": "绿杨烟外晓寒轻，红杏枝头春意闹。"
    }
  },
  {
    "name": "红杏",
    "collection": "ci",
    "theme": "nature",
    "note": "春日杏花鲜明，联想到活力与不拘束的颜色。",
    "contextNote": "宋祁《玉楼春》只写杏枝春意；日常成语可能带来另一种联想，正式姓名尤其建议人工试读讨论。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.0.json",
      "record": 585,
      "paragraph": 2,
      "original": "绿杨烟外晓寒轻，红杏枝头春意闹。"
    }
  },
  {
    "name": "春意",
    "collection": "ci",
    "theme": "bright",
    "note": "春天显露的生气，意思朴素，读来有暖意。",
    "contextNote": "《玉楼春》以杏花写春意热闹，同时感叹时光；不据此定义出生季节或恋爱意味。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [],
    "source": {
      "path": "宋词/ci.song.0.json",
      "record": 585,
      "paragraph": 2,
      "original": "绿杨烟外晓寒轻，红杏枝头春意闹。"
    }
  },
  {
    "name": "绿杨",
    "collection": "ci",
    "theme": "nature",
    "note": "春日杨柳的绿色，清新、日常，也有舒展感。",
    "contextNote": "《玉楼春》写绿杨烟外的轻寒；这是景物取字，不要求用户姓杨。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.0.json",
      "record": 585,
      "paragraph": 2,
      "original": "绿杨烟外晓寒轻，红杏枝头春意闹。"
    }
  },
  {
    "name": "清嘉",
    "collection": "ci",
    "theme": "gentle",
    "note": "清美可喜，既明净又不显冷淡。",
    "contextNote": "《望海潮》本库“重湖叠𪩘清嘉”赞湖山之美；保留扩展字原文，不擅改通行版本。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.0.json",
      "record": 184,
      "paragraph": 5,
      "original": "重湖叠巘清嘉。"
    }
  },
  {
    "name": "荷香",
    "collection": "ci",
    "theme": "nature",
    "note": "荷叶荷花的清香，柔和、清爽，贴近日常嗅觉。",
    "contextNote": "柳永《如鱼水》写湖塘游赏、画舫歌声与宴游，并非只写无人荷塘；不附加疗愈功效。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.0.json",
      "record": 185,
      "paragraph": 3,
      "original": "芰荷香。"
    }
  },
  {
    "name": "桂子",
    "collection": "ci",
    "theme": "nature",
    "note": "取桂花细小清香，轻巧、亲切，有秋日气息。",
    "contextNote": "《望海潮》写三秋桂子与十里荷花，是城市风物；“子”在这里不代表求子或儿子。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "fresh",
      "simple"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.0.json",
      "record": 184,
      "paragraph": 6,
      "original": "有三秋桂子，十里荷花。"
    }
  },
  {
    "name": "月白",
    "collection": "ci",
    "theme": "calm",
    "note": "月光清白，画面干净，也有一点旧时的温柔。",
    "contextNote": "欧阳修《采桑子》追忆十年前月白风清，紧接忧患与流年；并非无忧的当下记录。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.0.json",
      "record": 610,
      "paragraph": 0,
      "original": "十年前是尊前客，月白风清。"
    }
  },
  {
    "name": "风清",
    "collection": "ci",
    "theme": "calm",
    "note": "清爽的风，简洁、不繁复，愿望也平实。",
    "contextNote": "欧阳修《采桑子》在回忆宴饮与光阴变化时用此景；不直接解释成官场清廉的原义。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace",
      "brightness",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.0.json",
      "record": 610,
      "paragraph": 0,
      "original": "十年前是尊前客，月白风清。"
    }
  },
  {
    "name": "锦书",
    "collection": "ci",
    "theme": "gentle",
    "note": "珍重的一封书信，联想到有回应、有牵挂的关系。",
    "contextNote": "《一剪梅》此库写“雪中谁寄锦书来”，与常见“云中”不同；全词是相思闲愁，须保留异文提示。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "宋词/ci.song.6000.json",
      "record": 693,
      "paragraph": 2,
      "original": "雪中谁寄锦书来，雁字回时，月满西楼。"
    }
  },
  {
    "name": "月满",
    "collection": "ci",
    "theme": "calm",
    "note": "月色充满楼前，借来表达充盈与相伴的愿望。",
    "contextNote": "《一剪梅》实际是月满西楼而人怀相思；本库相邻原句有“雪中”异文，不改成通行写法。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.6000.json",
      "record": 693,
      "paragraph": 2,
      "original": "雪中谁寄锦书来，雁字回时，月满西楼。"
    }
  },
  {
    "name": "听雨",
    "collection": "ci",
    "theme": "calm",
    "note": "愿意停下来听雨，安静、有感受力，更偏诗意笔名。",
    "contextNote": "蒋捷《虞美人》跨少年、壮年、暮年写悲欢与漂泊，结尾沉痛；新生儿使用需特别接受整篇背景。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "宋词/ci.song.18000.json",
      "record": 519,
      "paragraph": 0,
      "original": "少年听雨歌楼上。"
    }
  },
  {
    "name": "蕙质",
    "collection": "song",
    "theme": "gentle",
    "note": "借兰蕙的清芬质地，联想到内在细腻而不张扬。",
    "contextNote": "苏轼所选诗实际咏瑞香并写“一逢兰蕙质”；不是把“贤淑”规定为某一性别的义务。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [],
    "source": {
      "path": "全唐诗/poet.song.45000.json",
      "record": 874,
      "paragraph": 5,
      "original": "一逢蘭蕙質，稍回鐵石心。"
    }
  },
  {
    "name": "清芬",
    "collection": "song",
    "theme": "gentle",
    "note": "清淡而持久的香气，也可借作安静的好影响。",
    "contextNote": "《和赵景贶栽桧》写桧木与书室，清芬不是这里在专指兰花；品格含义属于命名延伸。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "全唐诗/poet.song.45000.json",
      "record": 927,
      "paragraph": 3,
      "original": "王孫有古意，書室延清芬。"
    }
  },
  {
    "name": "怀玉",
    "collection": "song",
    "theme": "character",
    "note": "珍惜内在，愿意守住真正看重的东西。",
    "contextNote": "杨万里这首题亭诗以竹、莲说君子，写泥中怀玉；不承诺财富，也不把人简单分成君子小人。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "simple"
    ],
    "meanings": [
      "integrity"
    ],
    "source": {
      "path": "全唐诗/poet.song.140000.json",
      "record": 429,
      "paragraph": 1,
      "original": "泥中懷玉避俗塵，水上開花超大地。"
    }
  },
  {
    "name": "晚籁",
    "collection": "song",
    "theme": "calm",
    "note": "傍晚山谷里的声响，沉静而有层次，偏适合笔名。",
    "contextNote": "《村行》由晚籁、斜阳转向乡思；不是无人的绝对寂静，“籁”较难写读，需确认。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "全唐诗/poet.song.3000.json",
      "record": 274,
      "paragraph": 1,
      "original": "萬壑有聲含晚籟，數峰無語立斜陽。"
    }
  },
  {
    "name": "微吟",
    "collection": "song",
    "theme": "gentle",
    "note": "轻声吟诗，喜欢表达，也不急着热闹。",
    "contextNote": "《山园小梅》赏梅而吟，不须檀板金尊助兴；这份安静不等于写作才能的保证。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "全唐诗/poet.song.5000.json",
      "record": 573,
      "paragraph": 3,
      "original": "幸有微吟可相狎，不須檀板共金尊。"
    }
  },
  {
    "name": "修竹",
    "collection": "ci",
    "theme": "character",
    "note": "高而修长的竹，借来寄托清正与向上生长。",
    "contextNote": "苏轼这首《水龙吟》从修竹引出笛声与音乐典故，并非全篇只咏竹林；人格寓意是借物联想。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "simple"
    ],
    "meanings": [
      "integrity",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.1000.json",
      "record": 449,
      "paragraph": 0,
      "original": "楚山修竹如云，异材秀出千林表。"
    }
  },
  {
    "name": "霁月",
    "collection": "song",
    "theme": "bright",
    "note": "雨雪后明净的月，清朗、沉静，古意较浓。",
    "contextNote": "杨万里题经训堂之诗将霁月放在寒夜读书中，兼写家贫与精神富足；不把山鬼等修辞当事实。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.song.139000.json",
      "record": 366,
      "paragraph": 3,
      "original": "山鬼來聽鶴驚起，萬壑無人霽月孤。"
    }
  },
  {
    "name": "景星",
    "collection": "song",
    "theme": "bright",
    "note": "明亮的星，借来寄托清朗与卓然自持的期待。",
    "contextNote": "所选诗是咏景星山顶孤石，以天上星比山石；不据传统祥瑞词判断个人运气。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.song.140000.json",
      "record": 88,
      "paragraph": 0,
      "original": "山頭孤立玉竛𥪁，天上何年墮景星。"
    }
  },
  {
    "name": "安然",
    "collection": "song",
    "theme": "calm",
    "note": "安安稳稳地待着，平实、松弛，不需要宏大的愿望。",
    "contextNote": "邹浩此诗写游山问禅后归庵安坐，末句含神游修辞；不是平安无事的预测。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "全唐诗/poet.song.70000.json",
      "record": 244,
      "paragraph": 0,
      "original": "遊了諸山問了禪，却來庵裏坐安然。"
    }
  },
  {
    "name": "平生",
    "collection": "ci",
    "theme": "calm",
    "note": "一生的日常，寄托愿意踏实走过晴雨的心愿。",
    "contextNote": "《定风波》在风雨行路中写自持；原意不是从此没有困难，也不等于无所作为。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "宋词/ci.song.1000.json",
      "record": 509,
      "paragraph": 4,
      "original": "一蓑烟雨任平生。"
    }
  },
  {
    "name": "岁寒",
    "collection": "ci",
    "theme": "character",
    "note": "借青松守岁寒，联想到处境难时仍保有原则。",
    "contextNote": "苏轼这首《减字木兰花》说官况阑珊而愧对青松；有失意背景，不宜只包装成轻松冬景。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "classic",
      "simple"
    ],
    "meanings": [
      "integrity",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.1000.json",
      "record": 659,
      "paragraph": 7,
      "original": "惭愧青松守岁寒。"
    }
  },
  {
    "name": "修篁",
    "collection": "ci",
    "theme": "nature",
    "note": "修长竹林，清雅、挺拔，带安静的庭院气息。",
    "contextNote": "《迎春乐》回忆旧游及竹上曾刻名字，别后翠藓渐生；“篁”较少用，故事里也有离别。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "peace",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.4000.json",
      "record": 384,
      "paragraph": 4,
      "original": "墙里修篁森似束。"
    }
  },
  {
    "name": "如兰",
    "collection": "song",
    "theme": "gentle",
    "note": "如幽兰般清芬，取含蓄、不争而有存在感的气质。",
    "contextNote": "《送焦浚明》以幽兰比朋友，随后写春风使香满襟；不把兰草之美限定给女性。",
    "genders": [
      "feminine"
    ],
    "styles": [
      "elegant",
      "simple"
    ],
    "meanings": [
      "peace",
      "integrity"
    ],
    "source": {
      "path": "全唐诗/poet.song.57000.json",
      "record": 394,
      "paragraph": 9,
      "original": "焦子初見我，如蘭生幽林。"
    }
  },
  {
    "name": "雪晴",
    "collection": "ci",
    "theme": "bright",
    "note": "雪停之后天色放晴，清爽、明亮，有舒展感。",
    "contextNote": "苏轼此《浣溪沙》并写江上麦车与但愿人饱，含民生关切；名字不承诺丰收或人生转运。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.1000.json",
      "record": 677,
      "paragraph": 1,
      "original": "雪晴江上麦千车。"
    }
  },
  {
    "name": "寒梅",
    "collection": "ci",
    "theme": "character",
    "note": "寒中先觉春意的梅，寄托坚韧与敏锐的期待。",
    "contextNote": "《减字木兰花》由梅花感春转到读信相思；梅的“先觉”是拟人，不是预知能力。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "simple"
    ],
    "meanings": [
      "integrity",
      "nature"
    ],
    "source": {
      "path": "宋词/ci.song.1000.json",
      "record": 661,
      "paragraph": 2,
      "original": "却羡寒梅。"
    }
  },
  {
    "name": "良辰",
    "collection": "ci",
    "theme": "bright",
    "note": "值得珍惜的好时光，温暖、平实，愿望不张扬。",
    "contextNote": "苏轼此《浣溪沙》偏说良辰乐事难全，继而感时怀旧；名字借愿望，需保留缺憾背景。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "brightness"
    ],
    "source": {
      "path": "宋词/ci.song.1000.json",
      "record": 690,
      "paragraph": 1,
      "original": "良辰乐事古难全。"
    }
  },
  {
    "name": "瑞霭",
    "collection": "song",
    "theme": "bright",
    "note": "借礼仪诗中彩云般的气氛，取温暖、明朗的想象。",
    "contextNote": "《天申节致语》实属宫廷祝颂，瑞霭与炉香同写；不把祥瑞当作真实征兆，“霭”读写偏难。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "classic",
      "elegant"
    ],
    "meanings": [
      "brightness",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.song.136000.json",
      "record": 784,
      "paragraph": 1,
      "original": "半空瑞靄爐香馥，一點紅雲黼座深。"
    }
  },
  {
    "name": "元夕",
    "collection": "ci",
    "theme": "bright",
    "note": "取元宵灯夜，明亮而有人间热闹，字形也简洁。",
    "contextNote": "《御带花》写京城元夕的彩饰风光；名字借节日氛围，不要求出生日期恰好是元宵。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "brightness"
    ],
    "source": {
      "path": "宋词/ci.song.0.json",
      "record": 747,
      "paragraph": 0,
      "original": "青春何处风光好，帝里偏爱元夕。"
    }
  },
  {
    "name": "静宜",
    "collection": "song",
    "theme": "calm",
    "note": "借安静中自觉相宜，寄托能找到适合自己节奏的愿望。",
    "contextNote": "陆游《夜兴》写清池夜游又有醉歌与飞仙想象；“与静宜”是句中关系，名字为连续取字后的联想。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace"
    ],
    "source": {
      "path": "全唐诗/poet.song.129000.json",
      "record": 172,
      "paragraph": 0,
      "original": "鶴瘦龜饑與靜宜，更闌徙倚竝清池。"
    }
  },
  {
    "name": "远游",
    "collection": "song",
    "theme": "bright",
    "note": "愿意走出去看看，眼界宽一些，也保留好奇心。",
    "contextNote": "《和陶拟古》从少年远游写到海南山川与饱食自足；不是鼓励远离亲人或把漂泊包装成唯一理想。",
    "genders": [
      "masculine"
    ],
    "styles": [
      "fresh",
      "bold"
    ],
    "meanings": [
      "aspiration"
    ],
    "source": {
      "path": "全唐诗/poet.song.46000.json",
      "record": 337,
      "paragraph": 0,
      "original": "少年好遠遊，蕩志隘八荒。"
    }
  },
  {
    "name": "云起",
    "collection": "tang",
    "theme": "calm",
    "note": "坐看云起，取从容观察、允许变化发生的心境。",
    "contextNote": "《终南别业》写山中独往与偶遇林叟，是闲行之乐；不把它机械解释成困境一定逆转。",
    "genders": [
      "neutral"
    ],
    "styles": [
      "simple",
      "elegant"
    ],
    "meanings": [
      "peace",
      "nature"
    ],
    "source": {
      "path": "全唐诗/poet.tang.6000.json",
      "record": 12,
      "paragraph": 2,
      "original": "行到水窮處，坐看雲起時。"
    }
  }
]
```

## 本地核查记录

本稿生成时确认：185 个名字均为两个 Unicode 码点；与已有 43 组名字无重合；本稿内部名字无重复；所有 source 原始文件、记录、段落及 original 字符串逐项相等；每个来源均可在当前规范诗作中定位；规范简体段落中连续含有相应名字。该检查只证明数据对应关系，不冒称人工审美或姓名登记验收。
