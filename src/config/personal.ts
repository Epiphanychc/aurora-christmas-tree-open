export interface MemoryItem {
  id: number;
  title: string;
  date: string;
  caption: string;
  /** 默认照片路径；未上传自定义照片时自动呈现精致暗房星辰占位画 */
  photo: string;
  /** 当照片尚未上传时，占位插画使用的梦幻渐变配色 */
  placeholderPalette: [string, string, string];
  placeholderSymbol: string;
}

export interface PersonalConfigData {
  recipientName: string;
  senderName: string;
  bgmPath: string;
  bgmLabel: string;
  mountainReveal: {
    message: string;
    subtitle: string;
  };
  memories: MemoryItem[];
  loveLetter: {
    heading: string;
    dateLine: string;
    paragraphs: string[];
    signature: string;
  };
}

export const DEFAULT_PERSONAL_CONFIG: PersonalConfigData = {
  recipientName: '亲爱的你',
  senderName: '永远偏爱你的我',
  bgmPath: './audio/bgm.mp3',
  bgmLabel: '星夜八音盒',
  mountainReveal: {
    message: 'I love you',
    subtitle: '流星坠落的方向，也是我永远望向你的方向',
  },
  memories: [
    {
      id: 1,
      title: '初次心动的微光',
      date: '2026.01.14',
      caption: '那天风有点轻，你一抬头，我就觉得往后的四季都有了偏爱的方向。',
      photo: './photos/1.jpg',
      placeholderPalette: ['#1e1b4b', '#6d28d9', '#f472b6'],
      placeholderSymbol: '✦',
    },
    {
      id: 2,
      title: '并肩走过的晚霞',
      date: '2026.03.22',
      caption: '街灯一盏盏亮起来的时候，我偷偷希望这条路永远没有尽头。',
      photo: './photos/2.jpg',
      placeholderPalette: ['#0f172a', '#0284c7', '#c084fc'],
      placeholderSymbol: '☾',
    },
    {
      id: 3,
      title: '夏夜里的微风与星光',
      date: '2026.06.18',
      caption: '夏夜的晚风拂过台阶，冰镇气泡水在手心轻轻冒着细泡，连夜色都跟着温柔起来。',
      photo: './photos/3.jpg',
      placeholderPalette: ['#064e3b', '#0d9488', '#5eead4'],
      placeholderSymbol: '✧',
    },
    {
      id: 4,
      title: '山顶的万家灯火',
      date: '2026.08.08',
      caption: '整座城市的万家灯火都在脚下闪烁；可偏过头时才发现，最移不开眼的风景是你被晚风轻拂的侧脸。',
      photo: './photos/4.jpg',
      placeholderPalette: ['#3b0764', '#a855f7', '#fb7185'],
      placeholderSymbol: '❋',
    },
    {
      id: 5,
      title: '偷偷藏起的小惊喜',
      date: '2026.09.25',
      caption: '早早把心意偷偷藏进了礼物盒里。谢谢你跨越山海奔赴而来，接住我每一次笨拙又认真的浪漫。',
      photo: './photos/5.jpg',
      placeholderPalette: ['#082f49', '#2563eb', '#67e8f9'],
      placeholderSymbol: '❄',
    },
    {
      id: 6,
      title: '镜头里的满目金黄',
      date: '2026.10.28',
      caption: '秋叶悄然染成一片金黄，我第一时间想把最温柔的一场深秋举到你眼前，落叶沙沙作响，都在替我想你。',
      photo: './photos/6.jpg',
      placeholderPalette: ['#312e81', '#7c3aed', '#f9a8d4'],
      placeholderSymbol: '✵',
    },
    {
      id: 7,
      title: '窗外落下的第一场雪',
      date: '2026.11.30',
      caption: '清晨醒来推开窗，整座城市正悄然飘着今年的第一场初雪。银装素裹美得像童话，而看见你才是最好的风景。',
      photo: './photos/7.jpg',
      placeholderPalette: ['#172554', '#6366f1', '#f0abfc'],
      placeholderSymbol: '❅',
    },
    {
      id: 8,
      title: '冬夜里的暖灯与悄悄话',
      date: '2026.12.14',
      caption: '窗外寒风凛冽，屋里却暖意融融。和你断断续续说着悄悄话，是我这一年里最安心的时刻。',
      photo: './photos/8.jpg',
      placeholderPalette: ['#1e1b4b', '#db2777', '#fbcfe8'],
      placeholderSymbol: '♥',
    },
    {
      id: 9,
      title: '赴一场极光之约',
      date: '2026.12.25',
      caption: '今天先用代码为你点亮这棵极光圣诞树；以后的某一年，我一定要牵着你去看真的极光。',
      photo: './photos/9.jpg',
      placeholderPalette: ['#042f2e', '#0891b2', '#c084fc'],
      placeholderSymbol: '★',
    },
  ],
  loveLetter: {
    heading: '致我最爱的你',
    dateLine: '2026 年圣诞夜 · 极光流星雨下',
    paragraphs: [
      '圣诞快乐，我亲爱的你。',
      '当这 9 颗藏在极光里的水晶球被你一一唤醒，属于我们的这一年，好像又在眼前温柔地重演了一遍。',
      '谢谢你出现在我的生活里，让原本按部就班的日子，长出了像极光一样绚烂又安静的色彩。',
      '我想把这片冬夜极光悄悄装进屏幕里寄给你。无论你此刻身在何处，只要点开这里，星尘就会为你亮起，我的心跳也会像那颗极光爱心一样，始终奔向你。',
      '愿你平安喜乐，眼底永远有光。圣诞快乐，不止今天，而是以后的每一个冬夜。',
    ],
    signature: '永远偏爱你的我 ✦ 2026.12.25',
  },
};

export function clonePersonalConfig(src: PersonalConfigData): PersonalConfigData {
  return {
    recipientName: src.recipientName,
    senderName: src.senderName,
    bgmPath: src.bgmPath,
    bgmLabel: src.bgmLabel,
    mountainReveal: { ...src.mountainReveal },
    memories: src.memories.map((m) => ({
      ...m,
      placeholderPalette: [...m.placeholderPalette] as [string, string, string],
    })),
    loveLetter: {
      heading: src.loveLetter.heading,
      dateLine: src.loveLetter.dateLine,
      paragraphs: [...src.loveLetter.paragraphs],
      signature: src.loveLetter.signature,
    },
  };
}

/** 运行时生效配置（会被浏览器本地定制数据自动覆盖更新） */
export const PERSONAL_CONFIG: PersonalConfigData = clonePersonalConfig(DEFAULT_PERSONAL_CONFIG);
