export const moodExperiments = {
  nothing: {
    label: '何もしたくない',
    emoji: '😵',
    experiments: [
      {
        id: 'nothing-1',
        name: '5秒実験',
        shortDesc: 'たった5秒だけ。',
        description: '「5秒だけやる」と決める。\n5秒後にやめていい。本当にやめていい。',
        timerSeconds: 5,
      },
      {
        id: 'nothing-2',
        name: 'めくる実験',
        shortDesc: '読まなくていい。',
        description: '教科書やテキストをパラパラめくる。\n読まなくていい。眺めるだけ。',
        timerSeconds: null,
      },
      {
        id: 'nothing-3',
        name: 'だらーん実験',
        shortDesc: '全力で脱力する。',
        description: '思い切りだらーんと脱力する。\n5秒キープ。ゆっくり戻ってくる。',
        timerSeconds: 5,
      },
    ],
  },
  busy: {
    label: '頭が忙しい',
    emoji: '🌪',
    experiments: [
      {
        id: 'busy-1',
        name: 'しまう実験',
        shortDesc: '「あとでね」と言ってしまう。',
        description: '気になることを紙に書いて折り、\n引き出しか箱に入れる。「あとでね」と言う。',
        timerSeconds: null,
      },
      {
        id: 'busy-2',
        name: '天井実験',
        shortDesc: '1分、何もしない。',
        description: 'タイマーを1分セットして、天井を見る。\n何もしない。ただ見る。',
        timerSeconds: 60,
      },
      {
        id: 'busy-3',
        name: '窓5cm実験',
        shortDesc: '外の空気を少し入れる。',
        description: '窓を5cmだけ開ける。\n外の音と空気が少し入る。',
        timerSeconds: null,
      },
    ],
  },
  alone: {
    label: '一人だと進まない',
    emoji: '👥',
    experiments: [
      {
        id: 'alone-1',
        name: 'タイピング音実験',
        shortDesc: '誰かの作業音を借りる。',
        description: 'YouTubeで「タイピング音」を検索して流す。\n誰かが作業している気配が生まれる。',
        timerSeconds: null,
      },
      {
        id: 'alone-2',
        name: 'カフェ音実験',
        shortDesc: 'ここはカフェ、のつもりで。',
        description: 'YouTubeで「カフェ 環境音」を検索して流す。\n「ここはカフェ」と思って座る。',
        timerSeconds: null,
      },
      {
        id: 'alone-3',
        name: 'カメラ置き実験',
        shortDesc: '録画しなくていい。',
        description: 'スマホのカメラを自分に向けて机の上に置く。\n録画しなくていい。なぜか少し緊張する。',
        timerSeconds: null,
      },
    ],
  },
  distracted: {
    label: '気が散る',
    emoji: '🎯',
    experiments: [
      {
        id: 'distracted-1',
        name: '色さわり実験',
        shortDesc: '机の上の好きな色を触る。',
        description: '机の上の一番好きな色のものをさわる。',
        timerSeconds: null,
      },
      {
        id: 'distracted-2',
        name: '一行だけ実験',
        shortDesc: '一行だけ見える状態にする。',
        description: '紙で教科書の一行だけを残して、上下を隠す。\nその一行だけ読む。',
        timerSeconds: null,
      },
      {
        id: 'distracted-3',
        name: '遠く見る実験',
        shortDesc: '20秒、遠くを見る。',
        description: '窓の外の一番遠いものを20秒見る。\n目の焦点が変わる。',
        timerSeconds: 20,
      },
    ],
  },
  why: {
    label: 'なぜやらなきゃならない？',
    emoji: '🤔',
    experiments: [
      {
        id: 'why-1',
        name: '宇宙人実験',
        shortDesc: '宇宙人に説明するとしたら。',
        description: '宇宙人に「これは何のためにやること？」\nと説明してみる。声に出して。',
        timerSeconds: null,
      },
      {
        id: 'why-2',
        name: '逆から開く実験',
        shortDesc: '最後のページから開く。',
        description: 'テキストを最後のページから開く。\nちょっと新鮮。',
        timerSeconds: null,
      },
      {
        id: 'why-3',
        name: '目次だけ実験',
        shortDesc: '目次だけ1分見る。',
        description: '目次を1分だけ見る。\nどこに何があるかだけ確認する。',
        timerSeconds: 60,
      },
    ],
  },
};

export const allExperiments = Object.values(moodExperiments).flatMap((m) => m.experiments);
