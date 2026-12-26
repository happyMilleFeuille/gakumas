// producedata.js
export const produceList = [
    // --- 리나미 SSR (PSSR) ---
    {
        id: "ssrrinami_1st", name: "clumsy trick", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "normal", jumpTime2: 10.3, releasedAt: "2024-05-16", youtube_url: "https://youtu.be/ND5MsmApfTE?si=GLya6fTOH15jVFMq",
        item: {
            name: "等身大のレディリップ",
            name_kr: "있는 그대로의 레이디 립스틱",
            desc: "남은 턴이 2턴 이내일 때 턴 개시 시 \n✦ param5\n✦ inlesson2",
            desc_ja: "残り2ターン以内のターン開始時、\n✦ param5\n✦ inlesson2",
        },
        itemplus: {
            desc: "남은 턴이 3턴 이내일 때 턴 개시 시 \n✦ param5\n✦ inlesson3",
            desc_ja: "残り3ターン以内のターン開始時、\n✦ param5\n✦ inlesson3",
        },
        card: {
            name: "距離感",
            name_kr: "거리감",
            desc: "✦ concentration4\n✦ hprecovery4\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ concentration4\n✦ hprecovery4\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ concentration5\n✦ hprecovery5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ concentration5\n✦ hprecovery5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "효과 변경", ja: "効果変更" },
                cost: "100",
                desc: {
                    ko: "✦ 이후 턴 개시 시 체력이 50% 이상일 경우 concentration2\n✦ hprecovery5\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ 以降、ターン開始時、morehp50concentration2\n✦ hprecovery5\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "✦ concentration5\n✦ hprecovery5\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ concentration5\n✦ hprecovery5\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                }
            }
        }
    },
    { id: "ssrrinami_1st2another", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", rarity: "PSSR", plan: "sense", category: "season", osusume: "concentration", releasedAt: "2024-08-01", source: "limited", another: true, jumpTime2: 6.2 },
    { id: "ssrrinami_1st3another", name: "가장광소곡", name_en: "Fancy dress party", name_ja: "仮装狂騒曲", rarity: "PSSR", category: "season", plan: "sense", osusume: "concentration", jumpTime2: 8.2, releasedAt: "2024-09-30", source: "limited", another: true },
    { id: "ssrrinami_1st4another", name: "White Night! White Wish!", rarity: "PSSR", plan: "sense", osusume: "concentration", category: "season", source: "limited", releasedAt: "2024-11-28", another: true, jumpTime2: 8.1 },
    { id: "ssrrinami_1st6another", name: "눈녹을 쯤에", name_en: "Yukidokeni", name_ja: "雪解けに", rarity: "PSSR", category: "season", osusume: "concentration", releasedAt: "2025-02-28", plan: "sense", jumpTime2: 6.3, source: "limited", another: true },
    { id: "ssrrinami_1st7another", name: "벚꽃 포토그래프", name_en: "Sakura Photograph", name_ja: "桜フォトグラフ", category: "season", rarity: "PSSR", osusume: "concentration", releasedAt: "2025-04-11", jumpTime2: 7.1, plan: "sense", source: "limited", another: true },
    { id: "ssrrinami_1st8another", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", rarity: "PSSR", plan: "sense", osusume: "concentration", jumpTime2: 7.1, source: "normal", releasedAt: "2025-05-09", another: true },
    { id: "ssrrinami_1st10another", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", name_ja: "ミラクルナナウ(˚∀˚)!", category: "live", releasedAt: "2025-08-29", rarity: "PSSR", plan: "sense", osusume: "concentration", jumpTime2: 7.7, source: "limited", another: true },
    { id: "ssrrinami_1st11another", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", category: "live", jumpTime2: 8.0, releasedAt: "2025-09-29", rarity: "PSSR", plan: "sense", osusume: "concentration", source: "limited", another: true },
    { id: "ssrrinami_1st12another", name: "ENDLESS DANCE", rarity: "PSSR", plan: "sense", osusume: "concentration", category: "live", source: "limited", jumpTime2: 7.2, releasedAt: "2026-02-27", another: true },
    { id: "ssrrinami_1st13another", name: "GO MY WAY!!", rarity: "PSSR", plan: "sense", osusume: "concentration", category: "live", source: "limited", releasedAt: "2026-06-26", another: true, jumpTime2: 7.4 },
    { id: "ssrrinami_1st14another", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", rarity: "PSSR", plan: "sense", osusume: "concentration", category: "gravia", source: "limited", releasedAt: "2026-08-16", another: true, jumpTime2: 7.5 },
    { id: "ssrrinami_1st15another", name: "Agitato", rarity: "PSSR", plan: "sense", osusume: "concentration", category: "gravia", source: "limited", releasedAt: "2026-09-30", another: true, jumpTime2: 6.2 },
    {
        id: "ssrrinami_2nd", name: "L.U.V", osusume: "goodimpression", rarity: "PSSR", plan: "logic", releasedAt: "2024-10-18", source: "normal", jumpTime2: 11.4,
        item: {
            name: "これでばっちり",
            name_kr: "이걸로 확실히",
            desc: "체력 회복 효과의 카드 사용 후\n✦ 원기의 50%만큼 호인상을 증가시키고 원기를 전부 소모\n✦ 호인상의 200%만큼 파라미터 상승\n✦ hpreduce5\n✦ inlesson1",
            desc_ja: "体力回復効果のスキルカード使用後、\n✦ 元気の50%分好印象増加させ、元気を0にする\n✦ 好印象の200%分パラメータ上昇\n✦ hpreduce5\n✦ inlesson1",
        },
        itemplus: {
            desc: "체력 회복 효과의 카드 사용 후\n✦ 원기의 70%만큼 호인상을 증가시키고 원기를 전부 소모\n✦ 호인상의 200%만큼 파라미터 상승\n✦ hpreduce5\n✦ inlesson1",
            desc_ja: "体力回復効果のスキルカード使用後、\n✦ 元気の70%分好印象増加させ、元気を0にする\n✦ 好印象の200%分パラメータ上昇\n✦ hpreduce5\n✦ inlesson1",
        },
        card: {
            name: "また、明日",
            name_kr: "또, 내일 보자",
            desc: "호인상이 1이상일 경우 사용 가능\n✦ 최대체력의 10%만큼 체력 회복\n✦ goodimpression3 \n✦ genki5\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "好印象が1以上の場合、使用可\n✦ 最大体力の10%分体力回復\n✦ goodimpression3 \n✦ genki5\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "호인상이 1이상일 경우 사용 가능\n✦ 최대체력의 10%만큼 체력 회복\n✦ goodimpression5 \n✦ genki10\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "好印象が1以上の場合、使用可\n✦ 最大体力の10%分体力回復\n✦ goodimpression5 \n✦ genki10\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrrinami_3rd", name: "36℃ U.B.U", osusume: "goodimpression", rarity: "PSSR", plan: "logic", releasedAt: "2025-09-17", source: "normal", jumpTime2: 8.7, youtube_url: "https://youtu.be/szxn42peP3M?si=0Fa3iBImUAHj4Rsm",
        item: {
            name: "アイドルになりたい",
            name_kr: "아이돌이 되고 싶어",
            desc: "직접 효과로 호인상이 7이상 증가하고 원기가 30이상일 시\n✦ 호인상의 250%만큼 파라미터 상승\n✦ hprecovery3\n✦ inlesson2",
            desc_ja: "直接効果で好印象が7以上増加後、元気が30以上の場合、\n✦ 好印象の250%分パラメータ上昇\n✦ hprecovery3\n✦ inlesson2",
        },
        itemplus: {
            desc: "직접 효과로 호인상이 7이상 증가하고 원기가 30이상일 시\n✦ 호인상의 250%만큼 파라미터 상승\n✦ hprecovery3\n✦ inlesson3",
            desc_ja: "直接効果で好印象が7以上増加後、元気が30以上の場合、\n✦ 好印象の250%分パラメータ上昇\n✦ hprecovery3\n✦ inlesson3",
        },
        card: {
            name: "微熱ノスタルジー",
            name_kr: "미열 노스탤지어",
            desc: "hpreduce7\n호인상이 10이상일 경우 사용 가능\n✦ genki2\n✦ motivation2\n✦ 덱 혹은 버림패에 있는 카드 1장 당 goodimpression2\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce7\n好印象が10以上の場合、使用可\n✦ genki2\n✦ motivation2\n✦ 山札か捨札にあるスキルカード1枚につき、goodimpression2\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce5\n호인상이 10이상일 경우 사용 가능\n✦ genki6\n✦ motivation4\n✦ 덱 혹은 버림패에 있는 카드 1장 당 goodimpression2\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce5\n好印象が10以上の場合、使用可\n✦ genki6\n✦ motivation4\n✦ 山札か捨札にあるスキルカード1枚につき、goodimpression2\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        primacard: {
            name: "笑顔を生み出す一番星",
            name_kr: "미소를 만들어내는 첫 번째 별",
            desc: "startingcard\n✦ goodimpression10\n✦ use1\n✦ 「미열 노스탤지어♡」를 덱의 랜덤한 위치에 5장 생성\n✦ 다음 턴 제외패 이외에 있는 「미열 노스탤지어」를 손패로 이동\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ goodimpression10\n✦ use1\n✦ 「微熱ノスタルジー♡」を山札のランダムな位置に5枚生成\n✦ 次のターン、除外以外にある「微熱ノスタルジー」を手札に移動\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        tokencard: {
            name: "微熱ノスタルジー♡",
            name_kr: "미열 노스탤지어♡",
            desc: "✦ goodimpression2\n✦ 호인상 강화+20% (3턴)\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression2\n✦ 好印象強化+20%（3ターン）\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },

    // --- 사키 SSR (PSSR) ---
    {
        id: "ssrsaki_1st", name: "Fighting My Way", osusume: "goodcondition", rarity: "PSSR", plan: "sense", source: "normal", jumpTime2: 6.2, releasedAt: "2024-05-16", youtube_url: "https://youtu.be/T1GK55fsIhw?si=co4Dg0YTDqRSh5hQ",
        item: {
            name: "共に戦うタオル",
            name_kr: "같이 싸워 온 타올",
            desc: "액티브 카드 사용 후 \n✦ goodcondition1\n✦ use1\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用後、\n✦ goodcondition1\n✦ use1\n✦ inlesson1",
        },
        itemplus: {
            desc: "액티브 카드 사용 후 \n✦ goodcondition1\n✦ use1\n✦ genki5\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用後、\n✦ goodcondition1\n✦ use1\n✦ genki5\n✦ inlesson1",
        },
        card: {
            name: "絶対に負けない",
            name_kr: "절대 지지 않아",
            desc: "✦ param34\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param34\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param48\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param48\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "효과 추가", ja: "効果追加" },
                cost: "120",
                desc: {
                    ko: "✦ param48\n✦ 턴 추가+1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ param48\n✦ ターン追加+1\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "✦ param48\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ param48\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                }
            }
        }
    },
    { id: "ssrsaki_1st1another", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", rarity: "PSSR", category: "season", plan: "sense", osusume: "goodcondition", source: "limited", releasedAt: "2024-07-01", another: true },
    { id: "ssrsaki_1st3another", name: "가장광소곡", name_en: "Fancy dress party", name_ja: "仮装狂騒曲", rarity: "PSSR", category: "season", jumpTime2: 8.2, plan: "sense", osusume: "goodcondition", source: "limited", releasedAt: "2024-09-30", another: true },
    { id: "ssrsaki_1st4another", name: "White Night! White Wish!", rarity: "PSSR", plan: "sense", osusume: "goodcondition", category: "season", source: "limited", releasedAt: "2024-12-09", another: true },
    { id: "ssrsaki_1st5another", name: "해피 밀푀유", name_en: "happymillefeuille", name_ja: "ハッピーミルフィーユ", category: "season", rarity: "PSSR", plan: "sense", osusume: "goodcondition", source: "limited", releasedAt: "2025-02-01", another: true, jumpTime2: 7.2 },
    { id: "ssrsaki_1st6another", name: "눈녹을 쯤에", name_en: "Yukidokeni", name_ja: "雪解けに", rarity: "PSSR", category: "season", plan: "sense", osusume: "goodcondition", source: "limited", jumpTime2: 7.2, releasedAt: "2025-03-10", another: true },
    { id: "ssrsaki_1st9another", name: "Howling over the World", rarity: "PSSR", releasedAt: "2025-05-29", plan: "sense", category: "live", osusume: "goodcondition", source: "limited", jumpTime2: 7.2, releasedAt: "2025-05-29", another: true },
    { id: "ssrsaki_1st10another", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", name_ja: "ミラクルナナウ(˚∀˚)!", category: "live", releasedAt: "2025-08-29", rarity: "PSSR", plan: "sense", osusume: "goodcondition", source: "limited", jumpTime2: 7.8, releasedAt: "2025-08-29", another: true },
    { id: "ssrsaki_1st12another", name: "ENDLESS DANCE", rarity: "PSSR", plan: "sense", osusume: "goodcondition", category: "live", source: "limited", jumpTime2: 9.3, releasedAt: "2026-02-27", another: true },
    { id: "ssrsaki_1st14another", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", rarity: "PSSR", plan: "sense", osusume: "goodcondition", category: "gravia", source: "limited", releasedAt: "2026-08-16", another: true, jumpTime2: 7.5 },
    {
        id: "ssrsaki_2nd", name: "Boom Boom Pow", osusume: "goodimpression", rarity: "PSSR", releasedAt: "2024-06-19", plan: "logic", source: "normal", jumpTime2: 9.3,
        item: {
            name: "勝へのこだわり",
            name_kr: "승리를 향한 고집",
            desc: "직접 효과로 체력이 감소했을 경우\n✦ goodimpression2\n✦ inlesson4",
            desc_ja: "直接効果で体力が減少した時、\n✦ goodimpression2\n✦ inlesson4",
        },
        itemplus: {
            desc: "직접 효과로 체력이 감소했을 경우\n✦ goodimpression2",
            desc_ja: "直接効果で体力が減少した時、\n✦ goodimpression2",
        },
        card: {
            name: "POW!",
            desc: "hpreduce5\n✦ 호인상의 250%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce5\n✦ 好印象の250%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",

        },
        cardplus: {
            desc: "hpreduce3\n✦ 호인상의 260%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ 好印象の260%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrsaki_3rd", name: "Wildest Flower", osusume: "goodimpression", rarity: "PSSR", releasedAt: "2026-03-19", plan: "logic", source: "normal", jumpTime2: 7.2, youtube_url: "https://youtu.be/iiiLtE4w2pE?si=1LC4wWMxbAt-huak",
        item: {
            name: "すべてを超えた先へ",
            name_kr: "모든 걸 넘은 앞에는",
            desc: "lessonstart\n✦ 파라미터 상승량 감소 20%(4턴)\n✦ 3턴 후 motivation2・use1\n✦ 6턴 후 goodimpression4\n✦ inlesson1",
            desc_ja: "lessonstart\n✦ パラメータ上昇量減少20%（4ターン）\n✦ 3ターン後、motivation2・use1\n✦ 6ターン後、goodimpression4\n✦ inlesson1",
        },
        itemplus: {
            desc: "lessonstart\n✦ 파라미터 상승량 감소 20%(4턴)\n✦ 3턴 후 motivation2・use1\n✦ 6턴 후 goodimpression4・use1\n✦ inlesson1",
            desc_ja: "lessonstart\n✦ パラメータ上昇量減少20%（4ターン）\n✦ 3ターン後、motivation2・use1\n✦ 6ターン後、goodimpression4・use1\n✦ inlesson1",
        },
        card: {
            name: "鮮やかに咲く花",
            name_kr: "선명하게 피는 꽃",
            desc: "startingcard\n✦ 이후 호인상이 6이상인 경우 호인상 효과의 카드를 3회 사용할 때마다 호인상 추가 발동+1 (3턴)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ 以降、好印象が6以上の場合、好印象効果のスキルカードを3回使用するごとに、好印象追加発動+1（3ターン）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "startingcard\n✦ 이후 호인상이 6이상인 경우 호인상 효과의 카드를 3회 사용할 때마다 호인상 추가 발동+1 (3턴)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ 以降、好印象が6以上の場合、好印象効果のスキルカードを3回使用するごとに、好印象追加発動+1（3ターン）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        primacard: {
            name: "先陣を切る一番星",
            name_kr: "선두를 달리는 첫 번째 별",
            desc: "✦ goodimpression5\n✦ 호인상 강화+30%\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression5\n✦ 好印象強化+30%\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },


    // --- 치나 SSR (PSSR) ---
    {
        id: "ssrchina_1st", name: "Wonder scale", osusume: "motivation", rarity: "PSSR", plan: "logic", source: "normal", jumpTime2: 8.3, releasedAt: "2024-05-16", youtube_url: "https://youtu.be/NkC8ahzYm3k?si=PvNkLoCN_-yhNxPE",
        item: {
            name: "ひみつ特訓カーデ",
            name_kr: "비밀의 특훈 가디건",
            desc: "직접 효과로 의욕이 증가할 시\n✦ motivation3\n✦ inlesson2",
            desc_ja: "直接効果でやる気が増加後、\n✦ motivation3\n✦ inlesson2",
        },
        itemplus: {
            desc: "직접 효과로 의욕이 증가할 시\n✦ motivation3\n✦ inlesson3",
            desc_ja: "直接効果でやる気が増加後、\n✦ motivation3\n✦ inlesson3",
        },
        card: {
            name: "お嬢様の晴れ舞台",
            name_kr: "아가씨의 빛나는 무대",
            desc: "hpreduce4\n✦ genki2\n✦ 원기의 100%만큼 파라미터 상승\n✦ motivation2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\n✦ genki2\n✦ 元気の100%分パラメータ上昇\n✦ motivation2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce4\n✦ genki5\n✦ 원기의 120%만큼 파라미터 상승\n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\n✦ genki5\n✦ 元気の120%分パラメータ上昇\n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "파라미터+", ja: "元気分パラメータ+" },
                cost: "100",
                desc: {
                    ko: "hpreduce4\n✦ genki5\n✦ 원기의 180%만큼 파라미터 상승\n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "hpreduce4\n✦ genki5\n✦ 元気の180%分パラメータ上昇\n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "hpreduce4\n✦ genki5\n✦ 원기의 120%만큼 파라미터 상승\n✦ motivation3\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "hpreduce4\n✦ genki5\n✦ 元気の120%分パラメータ上昇\n✦ motivation3\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                }
            }
        },
    },
    { id: "ssrchina_1st1another", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", category: "season", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "limited", releasedAt: "2024-07-12", another: true },
    { id: "ssrchina_1st2another", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", rarity: "PSSR", category: "season", releasedAt: "2024-08-11", plan: "logic", osusume: "motivation", source: "limited", another: true },
    { id: "ssrchina_1st4another", name: "White Night! White Wish!", rarity: "PSSR", plan: "logic", category: "season", osusume: "motivation", releasedAt: "2024-11-28", source: "limited", another: true, jumpTime2: 8.2 },
    { id: "ssrchina_1st5another", name: "해피 밀푀유", name_en: "happymillefeuille", name_ja: "ハッピーミルフィーユ", category: "season", rarity: "PSSR", plan: "logic", osusume: "motivation", jumpTime2: 7.3, releasedAt: "2025-02-14", source: "limited", another: true },
    { id: "ssrchina_1st7another", name: "벚꽃 포토그래프", name_en: "Sakura Photograph", name_ja: "桜フォトグラフ", category: "season", rarity: "PSSR", releasedAt: "2025-04-01", plan: "logic", source: "limited", another: true, jumpTime2: 7.1 },
    { id: "ssrchina_1st8another", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "normal", releasedAt: "2025-05-09", another: true },
    { id: "ssrchina_1st10another", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", name_ja: "ミラクルナナウ(˚∀˚)!", category: "live", releasedAt: "2025-08-29", rarity: "PSSR", plan: "logic", osusume: "motivation", jumpTime2: 7.8, source: "limited", releasedAt: "2025-08-29", another: true },
    { id: "ssrchina_1st11another", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", category: "live", releasedAt: "2025-09-29", rarity: "PSSR", plan: "logic", jumpTime2: 8.0, osusume: "motivation", source: "limited", another: true },
    { id: "ssrchina_1st12another", name: "ENDLESS DANCE", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "live", source: "limited", jumpTime2: 7.3, releasedAt: "2026-02-27", another: true },
    { id: "ssrchina_1st13another", name: "GO MY WAY!!", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "live", source: "limited", releasedAt: "2026-06-26", another: true, jumpTime2: 7.3 },
    { id: "ssrchina_1st14another", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "gravia", source: "limited", releasedAt: "2026-08-16", another: true, jumpTime2: 7.5 },
    { id: "ssrchina_1st15another", name: "Agitato", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "gravia", source: "limited", releasedAt: "2026-09-30", another: true, jumpTime2: 7.5 },
    {
        id: "ssrchina_2nd", name: "매일, 발견적 스텝!", name_en: "Every steps are for discovery!", name_ja: "日々、発見的ステップ!", osusume: "goodcondition", rarity: "PSSR", releasedAt: "2024-08-22", plan: "sense", source: "normal", jumpTime2: 9.4,
        item: {
            name: "ときめきのいっぱい",
            name_kr: "두근거림의 가득",
            desc: "마지막 턴 개시 시 \n✦ param3 (레슨 중 사용한 카드 1장 당 파라미터 상승량+3)\n✦ hpreduce2\n✦ inlesson1",
            desc_ja: "最終ターンのターン開始時、\n✦ param3（レッスン中に使用したスキルカード1枚につき、パラメータ上昇量+3）\n✦ hpreduce2\n✦ inlesson1",
        },
        itemplus: {
            desc: "마지막 턴 개시 시 \n✦ param5 (레슨 중 사용한 카드 1장 당 파라미터 상승량+3)\n✦ hpreduce2\n✦ inlesson1",
            desc_ja: "最終ターンのターン開始時、\n✦ param5（レッスン中に使用したスキルカード1枚につき、パラメータ上昇量+3）\n✦ hpreduce1\n✦ inlesson1",
        },
        card: {
            name: "お茶会へようこそ",
            name_kr: "다과회에 어서오세요",
            desc: "✦ genki3\n✦ goodconditionz2\n✦ use1\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki3\n✦ goodconditionz2\n✦ use1\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki5\n✦ goodconditionz3\n✦ use1\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki5\n✦ goodconditionz3\n✦ use1\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrchina_3rd", name: "하늘과 약속", name_en: "A Tiny Brave Promise", osusume: "goodcondition", name_ja: "空と約束", rarity: "PSSR", plan: "sense", releasedAt: "2025-10-21", source: "normal", jumpTime2: 9.0, youtube_url: "https://youtu.be/WxFmsuy4nrM?si=AD1GxXNrDtL2AG29",
        item: {
            name: "届けたい想い",
            name_kr: "전하고 싶은 마음",
            desc: "남은 턴이 3턴 이내일 때 턴 개시 시 \n✦ 덱 혹은 버림패에 있는 랜덤한 카드 (SSR)를 손패로 이동\n✦ 호조의 20%만큼 집중 증가\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "残り3ターン以内のターン開始時、\n✦ ランダムな山札か捨札にあるスキルカード（SSR）を手札に移動\n✦ 好調の20%分集中増加\n✦ hpreduce1\n✦ inlesson3",
        },
        itemplus: {
            desc: "남은 턴이 3턴 이내일 때 턴 개시 시 \n✦ 덱 혹은 버림패에 있는 랜덤한 카드 (SSR)를 손패로 이동\n✦ 호조의 30%만큼 집중 증가\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "残り3ターン以内のターン開始時、\n✦ ランダムな山札か捨札にあるスキルカード（SSR）を手札に移動\n✦ 好調の30%分集中増加\n✦ hpreduce1\n✦ inlesson3",
        },
        card: {
            name: "世界一の勇気",
            name_kr: "세계 제일의 용기",
            desc: "✦ 호조의 1100%만큼 파라미터를 상승시킨 후 호조를 전부 소모\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 好調の1100%分パラメータを上昇させ、好調を0にする\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 호조의 1100%만큼 파라미터를 상승시킨 후 호조를 전부 소모\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 好調の1100%分パラメータを上昇させ、好調を0にする\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        primacard: {
            name: "皆に愛される一番星",
            name_kr: "모두에게 사랑받는 첫 번째 별",
            desc: "startingcard\n✦ goodcondition4\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ goodcondition4\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },


    // --- 카나에 SSR (PSSR) ---
    {
        id: "ssrkanae_1st", name: "메타모르포제", name_en: "Metamorphose", name_ja: "メタモルフォーゼ", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "normal", jumpTime2: 9.3, releasedAt: "2026-11-16", youtube_url: "https://youtu.be/Y_I_NOHVwzI?si=Y0IYpN7NUQE54l5Q",
        item: {
            name: "なにかが変わる予感",
            name_kr: "무언가 변할 것 같은 예감",
            desc: "레슨 개시 시\n✦ 메타모르포제 (준비)\n✦ concentration1\n✦ inlesson1\n※ 메타모르포제 (준비) : 전반 턴 동안 집중・호조・절호조의 증가량+1, 파라미터 상승량 25% 감소, 전반 턴 종료 후 「메타모르포제 (선보임)」로 변경 \n※ 메타모르포제 (선보임) : 파라미터 상승량이 25% 증가하며 집중・호조・절호조의 증가량-1",
            desc_ja: "レッスン開始時、\n✦ メタモルフォーゼ（支度）\n✦ concentration1\n✦ inlesson1\n※ メタモルフォーゼ（支度）：前半ターンの間、集中と好調と絶好調の増加量を+1、パラメータ上昇量を25%減少。前半ターン終了後、「メタモルフォーゼ（披露）」になる。\n※ メタモルフォーゼ（披露）：パラメータ上昇量を25%増加、集中と好調と絶好調の増加量を-1する",
        },
        itemplus: {
            desc: "레슨 개시 시\n✦ 메타모르포제 (준비)\n✦ concentration1 \n✦ goodcondition1\n✦ inlesson1\n※ 메타모르포제 (준비) : 전반 턴 동안 집중・호조・절호조의 증가량+1, 파라미터 상승량 25% 감소, 전반 턴 종료 후 「메타모르포제 (선보임)」로 변경 \n※ 메타모르포제 (선보임) : 파라미터 상승량이 25% 증가하며 집중・호조・절호조의 증가량-1",
            desc_ja: "レッスン開始時、\n✦ メタモルフォーゼ（支度）\n✦ concentration1\n✦ goodcondition1\n✦ inlesson1\n※ メタモルフォーゼ（支度）：前半ターンの間、集中と好調と絶好調の増加量を+1、パラメータ上昇量を25%減少。前半ターン終了後、「メタモルフォーゼ（披露）」になる。\n※ メタモルフォーゼ（披露）：パラメータ上昇量を25%増加、集中と好調と絶好調の増加量を-1する",
        },
        card: {
            name: "柔らかな光の中で",
            name_kr: "온화한 빛 속에서",
            desc: "집중이 3이상일 경우 사용 가능\n✦ use1\n✦ 다음 턴의 턴 종료 시 param2 (2회)\n✦ 2턴 후의 턴 종료 시 param2 (3회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "集中が3以上の場合、使用可\n✦ use1\n✦ 次のターンのターン終了時、param2（2回）\n✦ 2ターン後のターン終了時、param2（3回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "집중이 3이상일 경우 사용 가능\n✦ use1\n✦ param2\n✦ 다음 턴의 턴 종료 시 param2 (2회)\n✦ 2턴 후의 턴 종료 시 param2 (3회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "集中が3以上の場合、使用可\n✦ use1\n✦ param2\n✦ 次のターンのターン終了時、param2（2回）\n✦ 2ターン後のターン終了時、param2（3回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },

    // --- 스미카 SSR (PSSR) ---
    {
        id: "ssrsumika_1st", name: "Tame-Lie-One-Step", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "normal", jumpTime2: 6.4, releasedAt: "2024-05-16", youtube_url: "https://youtu.be/O0Ylv6GNWMQ?si=0OKoVjMM8dpoSSeN",
        item: {
            name: "ゲーセンの戦利品",
            name_kr: "게임 센터에서의 전리품",
            desc: "레슨 개시 시\n✦ concentration3\n✦ inlesson1",
            desc_ja: "レッスン開始時、\n✦ concentration3\n✦ inlesson1",
        },
        itemplus: {
            desc: "레슨 개시 시\n✦ concentration4\n✦ inlesson1",
            desc_ja: "レッスン開始時、\n✦ concentration4\n✦ inlesson1",
        },
        card: {
            name: "ワンモアステップ",
            name_kr: "원 모어 스텝",
            desc: "✦ param7 (2회)\n✦ 집중이 6이상일 경우 param7\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param7（2回）\n✦ 集中が6以上の場合、param7\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param9 (2회)\n✦ 집중이 6이상일 경우 param9\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param9（2回）\n✦ 集中が6以上の場合、param9\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "파라미터 추가", ja: "パラメータ追加" },
                cost: "100",
                desc: {
                    ko: "✦ param9 (2회)\n✦ 집중이 6이상일 경우 param9\n✦ 다음 턴 param5\n✦ 2턴 후 param5\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ param9（2回）\n✦ 集中が6以上の場合、param9\n✦ 次のターン、param5\n✦ 2ターン後、param5\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "✦ param9 (2회)\n✦ 집중이 6이상일 경우 param9\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ param9（2回）\n✦ 集中が6以上の場合、param9\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                }
            }
        }
    },
    { id: "ssrsumika_1st2another", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", releasedAt: "2024-08-01", category: "season", rarity: "PSSR", plan: "sense", osusume: "concentration", source: "limited", another: true, jumpTime2: 6.3 },
    { id: "ssrsumika_1st3another", name: "가장광소곡", name_en: "Fancy dress party", name_ja: "仮装狂騒曲", category: "season", releasedAt: "2024-10-08", rarity: "PSSR", plan: "sense", osusume: "concentration", jumpTime2: 8.2, source: "limited", another: true },
    { id: "ssrsumika_1st4another", name: "White Night! White Wish!", rarity: "PSSR", releasedAt: "2024-11-28", category: "season", plan: "sense", osusume: "concentration", source: "limited", another: true },
    { id: "ssrsumika_1st5another", name: "해피 밀푀유", name_en: "happymillefeuille", name_ja: "ハッピーミルフィーユ", category: "season", rarity: "PSSR", releasedAt: "2025-02-14", plan: "sense", osusume: "concentration", source: "limited", another: true },
    { id: "ssrsumika_1st6another", name: "눈녹을 쯤에", name_en: "Yukidokeni", name_ja: "雪解けに", rarity: "PSSR", category: "season", releasedAt: "2025-02-28", plan: "sense", jumpTime2: 7.3, source: "limited", another: true },
    { id: "ssrsumika_1st8another", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", jumpTime2: 7.1, rarity: "PSSR", plan: "sense", osusume: "concentration", source: "normal", releasedAt: "2025-05-09", another: true },
    { id: "ssrsumika_1st9another", name: "Howling over the World", rarity: "PSSR", releasedAt: "2025-05-29", plan: "sense", category: "live", osusume: "concentration", source: "limited", jumpTime2: 7.3, another: true },
    { id: "ssrsumika_1st11another", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", category: "live", rarity: "PSSR", releasedAt: "2025-09-29", jumpTime2: 8.0, plan: "sense", osusume: "concentration", source: "limited", another: true },
    { id: "ssrsumika_1st12another", name: "ENDLESS DANCE", rarity: "PSSR", plan: "sense", osusume: "concentration", category: "live", source: "limited", jumpTime2: 7.4, releasedAt: "2026-02-27", another: true },
    { id: "ssrsumika_1st13another", name: "GO MY WAY!!", rarity: "PSSR", plan: "sense", osusume: "concentration", category: "live", source: "limited", releasedAt: "2026-06-26", another: true, jumpTime2: 7.4 },
    { id: "ssrsumika_1st14another", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", rarity: "PSSR", plan: "sense", osusume: "concentration", category: "gravia", source: "limited", releasedAt: "2026-08-16", another: true, jumpTime2: 7.6 },
    { id: "ssrsumika_1st15another", name: "Agitato", rarity: "PSSR", plan: "sense", osusume: "concentration", category: "gravia", source: "limited", releasedAt: "2026-09-30", another: true, jumpTime2: 5.9 },
    {
        id: "ssrsumika_2nd", name: "숨겼던 나", name_en: "Two Sides Of The Same Me", osusume: "fullpower", name_ja: "カクシタワタシ", releasedAt: "2024-12-18", rarity: "PSSR", plan: "anomaly", source: "normal", jumpTime2: 12.2,
        item: {
            name: "あの日のビニール傘",
            name_kr: "그 날의 비닐 우산",
            desc: "턴 개시 시 레슨 중 얻은 누계 전력치가 5이상일 경우\n✦ fullpower5\n✦ 踏切の先に를 보류로 이동\n✦ inlesson1",
            desc_ja: "ターン開始時、このレッスン中の累計全力値が5以上の場合、\n✦ fullpower5\n✦ 踏切の先にを保留に移動\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 레슨 중 얻은 누계 전력치가 5이상일 경우\n✦ fullpower8\n✦ 踏切の先に를 보류로 이동\n✦ inlesson1",
            desc_ja: "ターン開始時、このレッスン中の累計全力値が5以上の場合、\n✦ fullpower8\n✦ 踏切の先にを保留に移動\n✦ inlesson1",
        },
        card: {
            name: "踏切の先に",
            name_kr: "건널목 너머에",
            desc: "지침이 전력일 경우 사용 가능\n✦ param10 (3회) \n✦ 다음 턴 온존 2단계로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "全力の場合、使用可\n✦ param10（3回） \n✦ 次のターン、温存2段階目に変更\n <span style='color:#8B8FD8'>nooverlab limit1",

        },
        cardplus: {
            desc: "지침이 전력일 경우 사용 가능\n✦ param16 (3회) \n✦ 다음 턴 온존 2단계로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "全力の場合、使用可\n✦ param16（3回） \n✦ 次のターン、温存2段階目に変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrsumika_3rd", name: "Love & Joy", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "normal", releasedAt: "2025-06-19", jumpTime2: 8.6, youtube_url: "https://youtu.be/YzBr_c61TsU?si=tVarpAMm8HEV5kU1",
        item: {
            name: "あの日の約束",
            name_kr: "그날의 약속",
            desc: "액티브 카드를 2회 사용할 때마다\n✦ 집중 증가량 증가+25% (5턴)\n✦ inlesson2",
            desc_ja: "アクティブスキルカードを2回使用するごとに、\n✦ 集中増加量増加+25%（5ターン）\n✦ inlesson2",
        },
        itemplus: {
            desc: "액티브 카드를 2회 사용할 때마다\n✦ 집중 증가량 증가+25% (5턴)\n✦ inlesson3",
            desc_ja: "アクティブスキルカードを2回使用するごとに、\n✦ 集中増加量増加+25%（5ターン）\n✦ inlesson3",
        },
        card: {
            name: "もうためらわない",
            name_kr: "더는 망설이지 않아",
            desc: "hpreduce6\n✦ 이후 직접 효과로 집중이 7이상 증가할 시 param12（집중 효과 1.5배 적용）\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce6\n✦ 以降、直接効果で集中が7以上増加後、param12（集中効果を1.5倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce3\n✦ 이후 직접 효과로 집중이 7이상 증가할 시 param12（집중 효과 1.5배 적용）\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ 以降、直接効果で集中が7以上増加後、param12（集中効果を1.5倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        primacard: {
            name: "背中を押す一番星",
            name_kr: "등을 밀어주는 첫 번째 별",
            desc: "startingcard\n✦ 집중 증가량 증가+10%\n✦ use1\n✦ 다음 턴 concentration4\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ 集中増加量増加+10%\n✦ use1\n✦ 次のターン、concentration4\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },


    // --- 마오 SSR (PSSR) ---
    {
        id: "ssrmao_1st", name: "Fluorite", osusume: "goodcondition", rarity: "PSSR", plan: "sense", source: "normal", jumpTime2: 9.2, releasedAt: "2024-05-16", youtube_url: "https://youtu.be/4AcOcsvGluY?si=1bIuj1lCYg4Ca5IQ",
        item: {
            name: "内なる光の耳飾り",
            name_kr: "내면의 빛이 담긴 귀걸이",
            desc: "턴 개시 후 호조 상태일 경우\n✦ concentration2\n✦ genki1\n✦ inlesson2",
            desc_ja: "ターン開始後、好調状態の場合、\n✦ concentration2\n✦ genki1\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 개시 후 호조 상태일 경우\n✦ concentration3\n✦ genki1\n✦ inlesson2",
            desc_ja: "ターン開始後、好調状態の場合、\n✦ concentration3\n✦ genki1\n✦ inlesson2",
        },
        card: {
            name: "盛装の華形",
            name_kr: "화려한 차림의 주인공",
            desc: "✦ param12\n✦ 호조 상태일 경우 param14\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param12\n✦ 好調状態の場合、param14\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param18\n✦ 호조 상태일 경우 param20\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param18\n✦ 好調状態の場合、param20\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "효과 변경", ja: "効果変更" },
                cost: "100",
                desc: {
                    ko: "✦ param18 (호조 효과 2배 적용)\n✦ 호조 상태일 경우 param20 (집중 효과 3배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ param18（好調効果を2倍適用）\n✦ 好調状態の場合、param20（集中効果を3倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "✦ param18\n✦ 호조 상태일 경우 param20\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ param18\n✦ 好調状態の場合、param20\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                }
            }
        }
    },
    { id: "ssrmao_1st2another", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", rarity: "PSSR", plan: "sense", category: "season", osusume: "goodcondition", source: "limited", jumpTime2: 6.3, releasedAt: "2024-08-01", another: true },
    { id: "ssrmao_1st3another", name: "가장광소곡", name_en: "Fancy dress party", name_ja: "仮装狂騒曲", category: "season", releasedAt: "2024-10-08", rarity: "PSSR", plan: "sense", osusume: "goodcondition", source: "limited", another: true },
    { id: "ssrmao_1st4another", name: "White Night! White Wish!", rarity: "PSSR", releasedAt: "2024-11-28", category: "season", jumpTime2: 7.8, plan: "sense", osusume: "goodcondition", source: "limited", another: true },
    { id: "ssrmao_1st5another", name: "해피 밀푀유", name_en: "happymillefeuille", name_ja: "ハッピーミルフィーユ", category: "season", rarity: "PSSR", releasedAt: "2025-02-01", jumpTime2: 7.2, plan: "sense", osusume: "goodcondition", source: "limited", another: true },
    { id: "ssrmao_1st7another", name: "벚꽃 포토그래프", name_en: "Sakura Photograph", name_ja: "桜フォトグラフ", category: "season", rarity: "PSSR", releasedAt: "2025-04-11", jumpTime2: 7.1, plan: "sense", osusume: "goodcondition", source: "limited", another: true },
    { id: "ssrmao_1st8another", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", rarity: "PSSR", plan: "sense", osusume: "goodcondition", jumpTime2: 6.4, source: "normal", releasedAt: "2025-05-09", another: true },
    { id: "ssrmao_1st9another", name: "Howling over the World", rarity: "PSSR", releasedAt: "2025-05-29", plan: "sense", category: "live", osusume: "goodcondition", source: "limited", another: true, jumpTime2: 7.3 },
    { id: "ssrmao_1st11another", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", category: "live", releasedAt: "2025-09-29", rarity: "PSSR", plan: "sense", jumpTime2: 8.0, osusume: "goodcondition", source: "limited", another: true },
    { id: "ssrmao_1st12another", name: "ENDLESS DANCE", rarity: "PSSR", plan: "sense", osusume: "goodcondition", category: "live", source: "limited", jumpTime2: 7.2, releasedAt: "2026-02-27", another: true },
    { id: "ssrmao_1st13another", name: "GO MY WAY!!", rarity: "PSSR", plan: "sense", osusume: "goodcondition", category: "live", source: "limited", releasedAt: "2026-06-26", another: true, jumpTime2: 7.4 },
    { id: "ssrmao_1st14another", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", rarity: "PSSR", plan: "sense", osusume: "goodcondition", category: "gravia", source: "limited", releasedAt: "2026-08-16", another: true, jumpTime2: 7.5 },
    { id: "ssrmao_1st15another", name: "Agitato", rarity: "PSSR", plan: "sense", osusume: "goodcondition", category: "gravia", source: "limited", releasedAt: "2026-09-30", another: true, jumpTime2: 6.1 },
    {
        id: "ssrmao_2nd", name: "Feel Jewel Dream", osusume: "goodimpression", rarity: "PSSR", plan: "logic", releasedAt: "2024-09-20", source: "normal", jumpTime2: 11.2,
        item: {
            name: "スタイリッシュモード",
            name_kr: "스타일리쉬 모드",
            desc: "턴 개시 시 의욕이 3이상인 경우 \n✦ goodimpression3\n✦ 의욕 소비 1\n✦ inlesson3",
            desc_ja: "ターン開始時、やる気が3以上の場合、\n✦ goodimpression3\n✦ やる気消費1\n✦ inlesson3",
        },
        itemplus: {
            desc: "턴 개시 시 의욕이 3이상인 경우 \n✦ goodimpression3\n✦ 의욕 소비 1\n✦ inlesson4",
            desc_ja: "ターン開始時、やる気が3以上の場合、\n✦ goodimpression3\n✦ やる気消費1\n✦ inlesson4",
        },
        card: {
            name: "月夜のランウェイ",
            name_kr: "달밤의 런웨이",
            desc: "✦ motivation3 \n✦ 이후 호인상 효과의 카드 사용 후, 호인상의 30%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ motivation3 \n✦ 以降、好印象効果のスキルカード使用後、好印象の30%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ motivation3 \n✦ 이후 호인상 효과의 카드 사용 후, 호인상의 50%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ motivation3 \n✦ 以降、好印象効果のスキルカード使用後、好印象の50%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrmao_3rd", name: "봐줘", name_en: "Face Me", name_ja: "見て", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "normal", releasedAt: "2025-10-31", jumpTime2: 11.2, youtube_url: "https://youtu.be/nKO8cTM9jrI?si=5zmdnmkquuK_IEQg",
        item: {
            name: "水も滴る王子様",
            name_kr: "싱그러운 아름다움의 왕자님",
            desc: "액티브 카드 사용 시 \n✦ 집중의 50%만큼 호조 증가\n✦ concentration1\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用時、\n✦ 集中の50%好調増加\n✦ concentration1\n✦ inlesson1",
        },
        itemplus: {
            desc: "액티브 카드 사용 시 \n✦ 집중의 50%만큼 호조 증가\n✦ concentration3\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用時、\n✦ 集中の50%好調増加\n✦ concentration3\n✦ inlesson1",
        },
        card: {
            name: "見つけた世界で",
            name_kr: "발견한 세계에서",
            desc: "✦ 호조의 100%만큼 집중 증가\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 好調の100%分集中増加\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 호조의 100%만큼 집중 증가\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 好調の100%分集中増加\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        primacard: {
            name: "舞台で輝く一番星",
            name_kr: "무대에서 빛나는 첫 번째 별",
            desc: "startingcard\n✦ concentration4\n✦ 손패에 있는 랜덤한 멘탈 카드(SR) 1장을 코스트 소비없이 사용\n✦ use1\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ concentration4\n✦ ランダムな手札にあるメンタルスキルカード（SR）1枚をコストを消費せず使用\n✦ use1\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },

    // --- 코토네 SSR (PSSR) ---
    {
        id: "ssrkotone_1st", name: "세계에서 제일 귀여운 나", name_en: "Sekaiichi kawaii watashi", osusume: "goodimpression", name_ja: "世界一可愛い私", rarity: "PSSR", plan: "logic", source: "normal", jumpTime2: 5.3, releasedAt: "2024-05-16", youtube_url: "https://youtu.be/cHaEJgn4HYc?si=b6kiMK7AwkQuMJB1",
        item: {
            name: "ピッグドリーム貯金箱",
            name_kr: "피그 드림 저금통",
            desc: "카드 사용 후 호인상이 6이상일 경우\n✦ goodimpression3\n✦ use1\n✦ inlesson1",
            desc_ja: "スキルカード使用後、好印象が6以上の場合、\n✦ goodimpression3\n✦ use1\n✦ inlesson1",
        },
        itemplus: {
            desc: "카드 사용 후 호인상이 6이상일 경우\n✦ goodimpression5\n✦ use1\n✦ inlesson1",
            desc_ja: "スキルカード使用後、好印象が6以上の場合、\n✦ goodimpression5\n✦ use1\n✦ inlesson1",
        },
        card: {
            name: "よそ見はダメ♪",
            name_kr: "한눈팔기는 안돼♪",
            desc: "✦ genki2\n✦ goodimpression7\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki2\n✦ goodimpression7\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki4\n✦ goodimpression9\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki4\n✦ goodimpression9\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "효과 추가", ja: "効果追加" },
                cost: "100",
                desc: {
                    ko: "✦ genki4\n✦ goodimpression9\n✦ 호인상 강화+50% (5턴)\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ genki4\n✦ goodimpression9\n✦ 好印象強化+50%（5ターン）\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "✦ genki4\n✦ goodimpression9\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ genki4\n✦ goodimpression9\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                }
            }
        },
    },
    { id: "ssrkotone_1st1another", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", category: "season", rarity: "PSSR", plan: "logic", osusume: "goodimpression", source: "limited", releasedAt: "2024-07-01", another: true },
    { id: "ssrkotone_1st3another", name: "가장광소곡", name_en: "Fancy dress party", releasedAt: "2024-09-30", category: "season", name_ja: "仮装狂騒曲", rarity: "PSSR", plan: "logic", osusume: "goodimpression", source: "limited", another: true, jumpTime2: 8.1 },
    { id: "ssrkotone_1st5another", name: "해피 밀푀유", name_en: "happymillefeuille", name_ja: "ハッピーミルフィーユ", category: "season", releasedAt: "2025-02-01", rarity: "PSSR", plan: "logic", jumpTime2: 9.4, osusume: "goodimpression", source: "limited", another: true },
    { id: "ssrkotone_1st6another", name: "눈녹을 쯤에", name_en: "Yukidokeni", name_ja: "雪解けに", rarity: "PSSR", category: "season", releasedAt: "2025-03-10", jumpTime2: 7.1, plan: "logic", osusume: "goodimpression", source: "limited", another: true },
    { id: "ssrkotone_1st7another", name: "벚꽃 포토그래프", name_en: "Sakura Photograph", name_ja: "桜フォトグラフ", category: "season", rarity: "PSSR", releasedAt: "2025-04-11", plan: "logic", osusume: "goodimpression", source: "limited", jumpTime2: 7.2, another: true },
    { id: "ssrkotone_1st8another", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", rarity: "PSSR", plan: "logic", osusume: "goodimpression", source: "normal", jumpTime2: 6.3, releasedAt: "2025-05-09", another: true },
    { id: "ssrkotone_1st9another", name: "Howling over the World", rarity: "PSSR", releasedAt: "2025-05-29", category: "live", plan: "logic", osusume: "goodimpression", jumpTime2: 6.3, source: "limited", another: true },
    { id: "ssrkotone_1st10another", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", category: "live", name_ja: "ミラクルナナウ(˚∀˚)!", releasedAt: "2025-08-29", rarity: "PSSR", jumpTime2: 7.7, plan: "logic", osusume: "goodimpression", source: "limited", another: true },
    { id: "ssrkotone_1st12another", name: "ENDLESS DANCE", rarity: "PSSR", plan: "logic", osusume: "goodimpression", category: "live", source: "limited", jumpTime2: 7.2, releasedAt: "2026-02-27", another: true },
    { id: "ssrkotone_1st14another", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", rarity: "PSSR", plan: "logic", osusume: "goodimpression", category: "gravia", source: "limited", releasedAt: "2026-08-16", another: true, jumpTime2: 7.5 },
    { id: "ssrkotone_1st15another", name: "Agitato", rarity: "PSSR", plan: "logic", osusume: "goodimpression", category: "gravia", source: "limited", releasedAt: "2026-09-30", another: true, jumpTime2: 6.2 },
    {
        id: "ssrkotone_2nd", name: "Yellow Big Bang!", osusume: "goodcondition", rarity: "PSSR", plan: "sense", releasedAt: "2024-06-10", source: "normal", jumpTime2: 10.3,
        item: {
            name: "最高にハッピーの源",
            name_kr: "제일 좋은 해피의 근원",
            desc: "「아드레날린 전개」 사용 시\n✦ goodcondition3\n✦ 고정genki5\n✦ inlesson1",
            desc_ja: "「アドレナリン全開」使用時、\n✦ goodcondition3\n✦ 固定genki5\n✦ inlesson1",
        },
        itemplus: {
            desc: "「아드레날린 전개」 사용 시\n✦ goodcondition3\n✦ 고정genki11\n✦ inlesson1",
            desc_ja: "「アドレナリン全開」使用時、\n✦ goodcondition3\n✦ 固定genki11\n✦ inlesson1",
        },
        card: {
            name: "アドレナリン全開",
            name_kr: "아드레날린 전개",
            desc: "✦ goodcondition3\n✦ goodconditionz4\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodcondition3\n✦ goodconditionz4\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ goodcondition4\n✦ goodconditionz5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodcondition4\n✦ goodconditionz5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrkotone_3rd", name: "자기긍정감 떡상↑↑ 슈키슈키송", name_en: "Self-affirmation Explosion! Love Love Song", osusume: "concentration", name_ja: "自己肯定感爆上げ↑↑しゅきしゅきソング", releasedAt: "2025-08-12", rarity: "PSSR", plan: "sense", source: "normal", jumpTime2: 8.1, youtube_url: "https://youtu.be/WCDLyXJgbIo?si=sUASzokNaAkg68Ho",
        item: {
            name: "しゅきしゅきはーと",
            name_kr: "슈키슈키 하-트",
            desc: "멘탈 카드 사용 후 집중이 13이상일 경우 \n✦ genki2\n✦ 다음에 사용하는 멘탈 카드의 효과를 1번 더 발동 (1회・1턴)\n✦ draw1\n✦ use1\n✦ inlesson1",
            desc_ja: "メンタルスキルカード使用後、集中が13以上の場合、\n✦ genki2\n✦ 次に使用するメンタルスキルカードの効果をもう1回発動（1回・1ターン）\n✦ draw1\n✦ use1\n✦ inlesson1",
        },
        itemplus: {
            desc: "멘탈 카드 사용 후 집중이 13이상일 경우 \n✦ genki10\n✦ 다음에 사용하는 멘탈 카드의 효과를 1번 더 발동 (1회・1턴)\n✦ draw2\n✦ use1\n✦ inlesson1",
            desc_ja: "メンタルスキルカード使用後、集中が13以上の場合、\n✦ genki10\n✦ 次に使用するメンタルスキルカードの効果をもう1回発動（1回・1ターン）\n✦ draw2\n✦ use1\n✦ inlesson1",
        },
        card: {
            name: "自己肯定感爆上げ↑↑",
            name_kr: "자기긍정감 떡상↑↑",
            desc: "hpreduce3\n✦ 이후 멘탈 카드 사용 시 concentration2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ 以降、メンタルスキルカード使用時、concentration2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce3\n✦ concentration1\n✦ 이후 멘탈 카드 사용 시 concentration2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ concentration1\n✦ 以降、メンタルスキルカード使用時、concentration2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        primacard: {
            name: "好きを集める一番星",
            name_kr: "호감과 사랑을 모으는 첫 번째 별",
            desc: "startingcard \n✦ concentration7\n✦ use1\n✦ 덱 혹은 버림패에 있는 카드를 2장 선택해 덱의 맨 앞으로 이동\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard \n✦ concentration7\n✦ use1\n✦ 山札か捨札にあるスキルカードを2枚まで選択し、山札の一番上に移動\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },

    // --- 테마리 SSR (PSSR) ---
    {
        id: "ssrtemari_1st", name: "Luna say maybe", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "normal", jumpTime2: 11.4, releasedAt: "2024-05-16", youtube_url: "https://youtu.be/Sq5Dj0U06vQ?si=z7zi9RBA43D7QpwX",
        item: {
            name: "自分を守るイヤホン",
            name_kr: "나를 지키는 이어폰",
            desc: "카드 사용 후 집중이 5이상일 경우\n✦ use1\n✦ concentration1\n✦ inlesson1",
            desc_ja: "スキルカード使用後、集中が5以上の場合、\n✦ use1\n✦ concentration1\n✦ inlesson1",
        },
        itemplus: {
            desc: "카드 사용 후 집중이 5이상일 경우\n✦ use1\n✦ concentration3\n✦ inlesson1",
            desc_ja: "スキルカード使用後、集中が5以上の場合、\n✦ use1\n✦ concentration3\n✦ inlesson1",
        },
        card: {
            name: "それぞれの道",
            name_kr: "각각의 길",
            desc: "✦ param14\n✦ concentration5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param14\n✦ concentration5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param15\n✦ concentration5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param15\n✦ concentration5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "효과 추가", ja: "効果追加" },
                cost: "100",
                desc: {
                    ko: "✦ param15\n✦ concentration5\n✦ 이후 3턴 간, 턴 종료 시 param5・hpreduce1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ param15\n✦ concentration5\n✦ 以降の3ターンの間、ターン終了時、param5・hpreduce1\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "✦ param15\n✦ concentration5\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ param15\n✦ concentration5\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                }
            }
        }
    },
    { id: "ssrtemari_1st1another", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", category: "season", rarity: "PSSR", plan: "sense", osusume: "concentration", source: "limited", jumpTime2: 6.4, releasedAt: "2024-07-01", another: true },
    { id: "ssrtemari_1st2another", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", rarity: "PSSR", plan: "sense", category: "season", osusume: "concentration", source: "limited", jumpTime2: 6.4, releasedAt: "2024-08-01", another: true },
    { id: "ssrtemari_1st4another", name: "White Night! White Wish!", rarity: "PSSR", plan: "sense", osusume: "concentration", category: "season", source: "limited", another: true, releasedAt: "2024-12-09", jumpTime2: 8.0 },
    { id: "ssrtemari_1st5another", name: "해피 밀푀유", name_en: "happymillefeuille", name_ja: "ハッピーミルフィーユ", category: "season", releasedAt: "2025-02-14", rarity: "PSSR", plan: "sense", osusume: "concentration", source: "limited", another: true },
    { id: "ssrtemari_1st7another", name: "벚꽃 포토그래프", name_en: "Sakura Photograph", name_ja: "桜フォトグラフ", category: "season", releasedAt: "2025-04-01", rarity: "PSSR", plan: "sense", osusume: "concentration", jumpTime2: 10.2, source: "limited", another: true },
    { id: "ssrtemari_1st8another", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", rarity: "PSSR", plan: "sense", osusume: "concentration", source: "normal", releasedAt: "2025-05-09", another: true },
    { id: "ssrtemari_1st9another", name: "Howling over the World", rarity: "PSSR", plan: "sense", category: "live", osusume: "concentration", source: "limited", another: true, releasedAt: "2025-05-29", jumpTime2: 6.4 },
    { id: "ssrtemari_1st10another", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", category: "live", name_ja: "ミラクルナナウ(˚∀˚)!", releasedAt: "2025-08-29", rarity: "PSSR", plan: "sense", osusume: "concentration", jumpTime2: 7.8, source: "limited", another: true },
    { id: "ssrtemari_1st12another", name: "ENDLESS DANCE", rarity: "PSSR", plan: "sense", category: "live", osusume: "concentration", source: "limited", releasedAt: "2026-02-27", jumpTime2: 7.2, another: true },
    { id: "ssrtemari_1st13another", name: "GO MY WAY!!", rarity: "PSSR", plan: "sense", category: "live", osusume: "concentration", source: "limited", releasedAt: "2026-06-26", jumpTime2: 7.6, another: true },
    { id: "ssrtemari_1st15another", name: "Agitato", rarity: "PSSR", plan: "sense", osusume: "concentration", category: "gravia", source: "limited", releasedAt: "2026-09-30", another: true, jumpTime2: 6.1 },
    {
        id: "ssrtemari_2nd", name: "아이비", name_en: "IVY", osusume: "goodimpression", name_ja: "アイヴイ", rarity: "PSSR", releasedAt: "2024-05-22", plan: "logic", source: "normal", jumpTime2: 9.3,
        item: {
            name: "これが、私",
            name_kr: "이것이, 나",
            desc: "턴 종료 시\n✦ 호인상의 100%만큼 파라미터 상승\n✦ genki3\n✦ inlesson2",
            desc_ja: "ターン終了時、好印象が10以上の場合、\n✦ 好印象の100%分パラメータ上昇\n✦ genki3\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 종료 시\n✦ 호인상의 100%만큼 파라미터 상승\n✦ genki3\n✦ inlesson3",
            desc_ja: "ターン終了時、好印象が10以上の場合、\n✦ 好印象の100%分パラメータ上昇\n✦ genki3\n✦ inlesson3",
        },
        card: {
            name: "絡まる想い",
            name_kr: "뒤엉키는 마음",
            desc: "startingcard \n✦ goodimpression8\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard \n✦ goodimpression8\n <span style='color:#8B8FD8'>nooverlab limit1",

        },
        cardplus: {
            desc: "startingcard \n✦ goodimpression10\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard \n✦ goodimpression10\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrtemari_3rd", name: "대체 언제부터", name_en: "Ittai itsukara", osusume: "fullpower", name_ja: "一体いつから", rarity: "PSSR", releasedAt: "2026-01-16", plan: "anomaly", jumpTime2: 9.3, source: "normal", youtube_url: "https://youtu.be/PE_iyDsY5xM?si=8v9OKPXlkxqQwl4r",
        item: {
            name: "憧れのはじまり",
            name_kr: "동경의 시작",
            desc: "전력으로 지침 변경 시\n✦ 다음에 사용하는 액티브 카드의 소비체력을 0으로 고정 (1회)\n✦ 멘탈 카드의 원기 수치 증가+4\n✦ inlesson2",
            desc_ja: "全力になった時、\n✦ 次に使用したアクティブスキルカードの消費体力を0にする（1回）\n✦ メンタルスキルカードの元気値増加+4\n✦ inlesson2",
        },
        itemplus: {
            desc: "전력으로 지침 변경 시\n✦ 다음에 사용하는 액티브 카드의 소비체력을 0으로 고정 (1회)\n✦ 멘탈 카드의 원기 수치 증가+5\n✦ inlesson3",
            desc_ja: "全力になった時、\n✦ 次に使用したアクティブスキルカードの消費体力を0にする（1回）\n✦ メンタルスキルカードの元気値増加+5\n✦ inlesson3",
        },
        card: {
            name: "置き去りな自分",
            name_kr: "뒤처진 나",
            desc: "온존으로 지침 변경\n✦ fullpower2\n✦ 전력 액티브 카드의 파라미터 값 증가+40・코스트 수치 증가+8\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "温存に変更\n✦ fullpower2\n✦ 全力効果のアクティブスキルカードのパラメータ値増加+40・コスト値増加+8\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "온존으로 지침 변경\n✦ fullpower2\n✦ 전력 액티브 카드의 파라미터 값 증가+50・코스트 수치 증가+8\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "温存に変更\n✦ fullpower2\n✦ 全力効果のアクティブスキルカードのパラメータ値増加+50・コスト値増加+8\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        primacard: {
            name: "高みへ羽ばたく一番星",
            name_kr: "높은 곳으로 날갯짓하는 첫 번째 별",
            desc: "\n✦ fullpower5\n✦ use1\n✦ 이후 1회까지 턴 개시 시 전력인 경우 제외패 이외에 있는 카드 1장 선택해 코스트를 소비해서 사용\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "\n✦ fullpower5\n✦ use1\n✦ 以降1回まで、ターン開始時、全力の場合、除外以外のスキルカードを1枚選択し、コストを消費して使用\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },

    // --- 릴리야 SSR (PSSR) ---
    {
        id: "ssrlilja_1st", name: "백선", name_en: "Hakusen", name_ja: "白線", osusume: "goodimpression", rarity: "PSSR", plan: "logic", source: "normal", jumpTime2: 6.3, releasedAt: "2024-05-16", youtube_url: "https://youtu.be/m4VahiqP9vA?si=SUBYu3W6gLIyRf9M",
        item: {
            name: "夢へのライフログ",
            name_kr: "꿈을 향한 일상 기록",
            desc: "턴 종료 시 원기가 7이상인 경우\n✦ 호인상 1.5배\n✦ 호인상의 30%만큼 파라미터 상승\n✦ inlesson1",
            desc_ja: "ターン終了時、元気が7以上の場合、\n✦ 好印象1.5倍\n✦ 好印象の30%分パラメータ上昇\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 종료 시 원기가 7이상인 경우\n✦ 호인상 1.5배\n✦ 호인상의 100%만큼 파라미터 상승\n✦ inlesson1",
            desc_ja: "ターン終了時、元気が7以上の場合、\n✦ 好印象1.5倍\n✦ 好印象の100%分パラメータ上昇\n✦ inlesson1",
        },
        card: {
            name: "もう怖くないから",
            name_kr: "더 이상 두렵지 않아",
            desc: "✦ goodimpression3\n✦ 이후 턴 종료 시 goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression3\n✦ 以降、ターン終了時、goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ goodimpression4\n✦ 이후 턴 종료 시 goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression4\n✦ 以降、ターン終了時、goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "개시 손패에 추가", ja: "開始時手札に入る" },
                cost: "70",
                desc: {
                    ko: "startingcard\n✦ goodimpression4\n✦ 이후 턴 종료 시 goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "startingcard\n✦ goodimpression4\n✦ 以降、ターン終了時、goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "✦ goodimpression4\n✦ 이후 턴 종료 시 goodimpression1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ goodimpression4\n✦ 以降、ターン終了時、goodimpression1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                }
            }
        },
    },
    { id: "ssrlilja_1st1another", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", category: "season", releasedAt: "2024-07-01", rarity: "PSSR", plan: "logic", osusume: "goodimpression", source: "limited", releasedAt: "2024-07-01", another: true },
    { id: "ssrlilja_1st3another", name: "가장광소곡", name_en: "Fancy dress party", name_ja: "仮装狂騒曲", rarity: "PSSR", category: "season", plan: "logic", osusume: "goodimpression", source: "limited", releasedAt: "2024-10-08", another: true },
    { id: "ssrlilja_1st5another", name: "해피 밀푀유", name_en: "happymillefeuille", name_ja: "ハッピーミルフィーユ", category: "season", releasedAt: "2025-02-01", rarity: "PSSR", plan: "logic", jumpTime2: 7.7, osusume: "goodimpression", source: "limited", another: true },
    { id: "ssrlilja_1st6another", name: "눈녹을 쯤에", name_en: "Yukidokeni", name_ja: "雪解けに", rarity: "PSSR", category: "season", releasedAt: "2025-03-10", plan: "logic", osusume: "goodimpression", jumpTime2: 8.2, source: "limited", another: true },
    { id: "ssrlilja_1st8another", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", rarity: "PSSR", plan: "logic", osusume: "goodimpression", source: "normal", releasedAt: "2025-05-09", another: true, jumpTime2: 6.4 },
    { id: "ssrlilja_1st10another", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", name_ja: "ミラクルナナウ(˚∀˚)!", category: "live", releasedAt: "2025-08-29", rarity: "PSSR", plan: "logic", osusume: "goodimpression", jumpTime2: 7.6, source: "limited", another: true },
    { id: "ssrlilja_1st11another", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", category: "live", releasedAt: "2025-09-29", jumpTime2: 8.0, rarity: "PSSR", plan: "logic", osusume: "goodimpression", source: "limited", another: true },
    { id: "ssrlilja_1st12another", name: "ENDLESS DANCE", rarity: "PSSR", plan: "logic", osusume: "goodimpression", category: "live", source: "limited", releasedAt: "2026-02-27", jumpTime2: 7.4, another: true },
    { id: "ssrlilja_1st13another", name: "GO MY WAY!!", rarity: "PSSR", plan: "logic", osusume: "goodimpression", category: "live", source: "limited", releasedAt: "2026-06-26", another: true, jumpTime2: 7.3 },
    { id: "ssrlilja_1st14another", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", rarity: "PSSR", plan: "logic", osusume: "goodimpression", category: "gravia", source: "limited", releasedAt: "2026-08-16", another: true, jumpTime2: 7.5 },
    {
        id: "ssrlilja_2nd", name: "극광", name_en: "Kyokkoo", name_ja: "極光", osusume: "enthusiasm", rarity: "PSSR", releasedAt: "2025-03-21", plan: "anomaly", source: "normal", jumpTime2: 9.6,
        item: {
            name: "ちいさな銀河",
            name_kr: "작은 은하",
            desc: "멘탈 카드 사용 시 지침이 강기 2단계인 경우\n✦ 멘탈 카드의 원기 수치 증가+4\n✦ hpreduce2\n✦ inlesson3",
            desc_ja: "メンタルスキルカード使用時、強気2段階目の場合、\n✦ メンタルスキルカードの元気値増加+4\n✦ hpreduce2\n✦ inlesson3",
        },
        itemplus: {
            desc: "멘탈 카드 사용 시 지침이 강기 2단계인 경우\n✦ 멘탈 카드의 원기 수치 증가+4\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "メンタルスキルカード使用時、強気2段階目の場合、\n✦ メンタルスキルカードの元気値増加+4\n✦ hpreduce1\n✦ inlesson3",
        },
        card: {
            name: "きらきらプリズム",
            name_kr: "반짝반짝 프리즘",
            desc: "지침이 온존일 경우 사용 가능\n✦ 강기 2단계로 지침 변경\n✦ 이후 멘탈 카드 사용 시 지침이 강기 2단계일 경우 강기 효과 카드의 파라미터 값 증가+7\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "温存の場合、使用可\n✦ 強気2段階目に変更\n✦ 以降、メンタルスキルカード使用時、強気2段階目の場合、強気効果のスキルカードのパラメータ値増加+7\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "지침이 온존일 경우 사용 가능\n✦ 강기 2단계로 지침 변경\n✦ 이후 멘탈 카드 사용 시 지침이 강기 2단계일 경우 강기 효과 카드의 파라미터 값 증가+8\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "温存の場合、使用可\n✦ 強気2段階目に変更\n✦ 以降、メンタルスキルカード使用時、強気2段階目の場合、強気効果のスキルカードのパラメータ値増加+8\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrlilja_3rd", name: "Atmosphere", osusume: "fullpower", rarity: "PSSR", plan: "anomaly", source: "normal", releasedAt: "2025-12-08", jumpTime2: 9.5, youtube_url: "https://youtu.be/R9PEnLmv6zI?si=CG6jPxmYp4dGctXo",
        item: {
            name: "交わした約束",
            name_kr: "서로 나눈 약속",
            desc: "턴 종료 시 전력치가 10이상인 경우 あふれ出る思い를 보류로 이동\n✦ genki5\n✦ 다음 턴 전력치 증가량 증가+50% (1턴)\n✦ inlesson2",
            desc_ja: "ターン終了時、全力値が10以上の場合、あふれ出る思いを保留に移動\n✦ genki5\n✦ 次のターン、全力値増加量増加+50%（1ターン）\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 종료 시 전력치가 10이상인 경우 あふれ出る思い를 보류로 이동\n✦ genki5\n✦ 다음 턴 전력치 증가량 증가+50% (1턴)\n✦ inlesson3",
            desc_ja: "ターン終了時、全力値が10以上の場合、あふれ出る思いを保留に移動\n✦ genki5\n✦ 次のターン、全力値増加量増加+50%（1ターン）\n✦ inlesson3",
        },
        card: {
            name: "あふれ出る思い",
            name_kr: "흘러넘치는 마음",
            desc: "전력치 소비 6\n✦ use1\n✦ 다음 턴 fullpower2\n✦ 이후 3회까지 턴 종료 시 전력치가 9이하인 경우 param2 (누계 전력치의 100%만큼 파라미터 상승량 증가)\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "全力値消費6\n✦ use1\n✦ 次のターン、fullpower2\n✦ 以降3回まで、ターン終了時、全力値が9以下の場合、param2（累計全力値の100%分、パラメータ上昇量増加）\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "전력치 소비 4\n✦ use1\n✦ 다음 턴 fullpower3\n✦ 이후 3회까지 턴 종료 시 전력치가 9이하인 경우 param2 (누계 전력치의 100%만큼 파라미터 상승량 증가)\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "全力値消費4\n✦ use1\n✦ 次のターン、fullpower3\n✦ 以降3回まで、ターン終了時、全力値が9以下の場合、param2（累計全力値の100%分、パラメータ上昇量増加）\n <span style='color:#8B8FD8'>nooverlab",
        },
        primacard: {
            name: "勇気を届ける一番星",
            name_kr: "용기를 전해주는 첫 번째 별",
            desc: "\n✦ param20 (누계 전력치의 650%만큼 파라미터 상승량 증가)\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "\n✦ param20（累積全力値の650%分、パラメータ上昇量増加）\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },


    // --- 히로 SSR (PSSR) ---
    {
        id: "ssrhiro_1st", name: "광경", name_en: "Koukei", name_ja: "光景", osusume: "motivation", rarity: "PSSR", plan: "logic", source: "normal", jumpTime2: 10.3, releasedAt: "2024-05-16", youtube_url: "https://youtu.be/VJk2etK8I1w?si=OA8K2zri7qLpp5l2",
        item: {
            name: "みちくさ研究ノート",
            name_kr: "길가의 풀 연구 노트",
            desc: "남은 턴이 2턴 이내일 때 턴 개시 시\n✦ 원기의 50%만큼 파라미터 상승\n✦ hpreduce1",
            desc_ja: "残り2ターン以内のターン開始時、\n✦ 元気の50%分パラメータ上昇\n✦ hpreduce1",
        },
        itemplus: {
            desc: "남은 턴이 2턴 이내일 때 턴 개시 시\n✦ 원기의 65%만큼 파라미터 상승\n✦ hpreduce1",
            desc_ja: "残り2ターン以内のターン開始時、\n✦ 元気の65%分パラメータ上昇\n✦ hpreduce1",
        },
        card: {
            name: "本気の魅力",
            name_kr: "진심의 매력",
            desc: "✦ genki5\n✦ 의욕이 3이상일 경우 genki4\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki5\n✦ やる気が3以上の場合、genki4\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki7\n✦ 의욕이 3이상일 경우 genki7\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki7\n✦ やる気が3以上の場合、genki7\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "원기 추가", ja: "元気追加" },
                cost: "100",
                desc: {
                    ko: "✦ genki7\n✦ 의욕이 3이상일 경우 genki7\n✦ genki3 (의욕 효과 1.5배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ genki7\n✦ やる気が3以上の場合、genki7\n✦ genki3（やる気効果を1.5倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "레슨 중 1회제한 해제", ja: "レッスン中1回の制限削除" },
                cost: "40",
                desc: {
                    ko: "✦ genki7\n✦ 의욕이 3이상일 경우 genki7\n <span style='color:#8B8FD8'>nooverlab",
                    ja: "✦ genki7\n✦ やる気が3以上の場合、genki7\n <span style='color:#8B8FD8'>nooverlab",
                }
            }
        },
    },
    { id: "ssrhiro_1st1another", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", category: "season", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "limited", releasedAt: "2024-07-12", another: true, jumpTime2: 6.3 },
    { id: "ssrhiro_1st2another", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", rarity: "PSSR", plan: "logic", category: "season", osusume: "motivation", jumpTime2: 7.7, source: "limited", releasedAt: "2024-08-11", another: true },
    { id: "ssrhiro_1st4another", name: "White Night! White Wish!", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "season", releasedAt: "2024-12-09", jumpTime2: 8.1, source: "limited", another: true },
    { id: "ssrhiro_1st6another", name: "눈녹을 쯤에", name_en: "Yukidokeni", name_ja: "雪解けに", rarity: "PSSR", category: "season", plan: "logic", osusume: "motivation", source: "limited", releasedAt: "2025-02-28", another: true, jumpTime2: 8.2 },
    { id: "ssrhiro_1st7another", name: "벚꽃 포토그래프", name_en: "Sakura Photograph", name_ja: "桜フォトグラフ", category: "season", rarity: "PSSR", releasedAt: "2025-04-01", plan: "logic", osusume: "motivation", jumpTime2: 7.2, source: "limited", another: true },
    { id: "ssrhiro_1st8another", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "normal", releasedAt: "2025-05-09", another: true },
    { id: "ssrhiro_1st9another", name: "Howling over the World", rarity: "PSSR", releasedAt: "2025-05-29", plan: "logic", category: "live", osusume: "motivation", source: "limited", jumpTime2: 7.3, another: true },
    { id: "ssrhiro_1st11another", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", category: "live", releasedAt: "2025-09-29", rarity: "PSSR", jumpTime2: 8.0, plan: "logic", osusume: "motivation", source: "limited", another: true },
    { id: "ssrhiro_1st12another", name: "ENDLESS DANCE", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "live", source: "limited", releasedAt: "2026-02-27", jumpTime2: 7.5, another: true },
    { id: "ssrhiro_1st13another", name: "GO MY WAY!!", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "live", source: "limited", releasedAt: "2026-06-26", another: true, jumpTime2: 7.3 },
    { id: "ssrhiro_1st14another", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "gravia", source: "limited", releasedAt: "2026-08-16", another: true, jumpTime2: 7.5 },
    { id: "ssrhiro_1st15another", name: "Agitato", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "gravia", source: "limited", releasedAt: "2026-09-30", another: true, jumpTime2: 6.1 },
    {
        id: "ssrhiro_2nd", name: "콘트라스트", name_en: "Contrast", name_ja: "コントラスト", osusume: "concentration", rarity: "PSSR", plan: "sense", releasedAt: "2024-07-22", source: "normal", jumpTime2: 10.3,
        item: {
            name: "まだ見ぬ世界へ",
            name_kr: "아직 보지 못한 세계에",
            desc: "턴 개시 후 lesshp50\n✦ concentration5\n✦ 소비체력 절감 2\n✦ inlesson1",
            desc_ja: "ターン開始後、lesshp50\n✦ concentration5\n✦ 消費体力削減2\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 후 lesshp50\n✦ concentration7\n✦ 소비체력 절감 3\n✦ inlesson1",
            desc_ja: "ターン開始後、lesshp50\n✦ concentration7\n✦ 消費体力削減3\n✦ inlesson1",
        },
        card: {
            name: "バスに揺られて",
            name_kr: "버스에 흔들려서",
            desc: "✦ param5 (집중 효과 2.3배 적용）\n✦ 현재 lesshp50 genki6\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param5（集中効果を2.3倍適用）\n✦ lesshp50genki6\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param8 (집중 효과 2.6배 적용）\n✦ 현재 lesshp50 genki12\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param8（集中効果を2.6倍適用）\n✦ lesshp50genki12\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrhiro_3rd", name: "SUNFADED", name_en: "SUNFADED", name_ja: "サンフェーデッド", osusume: "enthusiasm", rarity: "PSSR", releasedAt: "2025-07-17", plan: "anomaly", source: "normal", jumpTime2: 8.3, youtube_url: "https://youtu.be/XLwmEuM0dIw?si=kG6RqnAE6FqImH1J",
        item: {
            name: "原点へのチケット",
            name_kr: "원점을 향한 티켓",
            desc: "카드 코스트로 체력이 감소할 경우\n✦ 열의 증가+40%\n✦ inlesson3",
            desc_ja: "スキルカードコストで体力減少時、\n✦ 熱意増加+40%\n✦ inlesson3",
        },
        itemplus: {
            desc: "카드 코스트로 체력이 감소할 경우\n✦ 열의 증가+60%\n✦ inlesson3",
            desc_ja: "スキルカードコストで体力減少時、\n✦ 熱意増加+60%\n✦ inlesson3",
        },
        card: {
            name: "日が差す方へ",
            name_kr: "햇빛이 쬐는 곳으로",
            desc: "hpreduce1\n✦ 지침이 강기인 경우 사용 가능\n✦ 온존으로 지침 변경\n✦ genki5\n✦ netsui8\n✦ 멘탈 카드의 코스트 수치 증가+1・체력 소비 코스트 증가+1\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "hpreduce1\n✦ 強気の場合、使用可\n✦ 温存に変更\n✦ genki5\n✦ netsui8\n✦ メンタルスキルカードのコスト値増加+1・体力消費コスト値増加+1\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "hpreduce1\n✦ 지침이 강기인 경우 사용 가능\n✦ 온존으로 지침 변경\n✦ genki8\n✦ netsui10\n✦ 멘탈 카드의 코스트 수치 증가+1・체력 소비 코스트 증가+1\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "hpreduce1\n✦ 強気の場合、使用可\n✦ 温存に変更\n✦ genki8\n✦ netsui10\n✦ メンタルスキルカードのコスト値増加+1・体力消費コスト値増加+1\n <span style='color:#8B8FD8'>nooverlab",
        },
        primacard: {
            name: "奇跡を起こした一番星",
            name_kr: "기적을 일으키는 첫 번째 별",
            desc: "\n✦ 다음에 사용하는 「햇빛이 쬐는 곳으로」의 소비체력을 0으로 고정 (5회)\n✦ use1\n✦ 강기 효과 카드의 파라미터 값 증가+11\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "\n✦ 次に使用した「日が差す方へ」の消費体力を0にする（5回）\n✦ use1\n✦ 強気効果のスキルカードのパラメータ値増加+11\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrhiro_4th", name: "메", name_en: "Me", name_ja: "め", osusume: "fullpower", rarity: "PSSR", releasedAt: "2026-09-20", plan: "anomaly", source: "normal", jumpTime2: 10.1, youtube_url: "https://youtu.be/lYafXo-rjU8?si=CtEO8rFuI4IEXewd",
        item: {
            name: "止まない風",
            name_kr: "멈추지 않는 바람",
            desc: "턴 개시 시 \n✦ 전력치 증가량 증가+25% (1턴)\n✦ 온존으로 지침 변경\n✦ genki2\n✦ 강화 상태 코스트 증가 1턴",
            desc_ja: "ターン開始時、\n✦ 全力値増加量増加+25%（1ターン）\n✦ 温存に変更\n✦ genki2\n✦ 強化状態コスト増加1ターン",
        },
        itemplus: {
            desc: "턴 개시 시 \n✦ 전력치 증가량 증가+40% (1턴)\n✦ 온존으로 지침 변경\n✦ genki2\n✦ 강화 상태 코스트 증가 1턴",
            desc_ja: "ターン開始時、\n✦ 全力値増加量増加+40%（1ターン）\n✦ 温存に変更\n✦ genki2\n✦ 強化状態コスト増加1ターン",
        },
        card: {
            name: "わたしは、風！",
            name_kr: "나는, 바람!",
            desc: "전력치 소비 2\n✦ 전력 강화+10% (1턴)\n✦ param2 (누계 전력치의 120%만큼 파라미터 상승량 증가・2회)\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "全力値消費2\n✦ 全力強化+10%（1ターン）\n✦ param2（累計全力値の120%分、パラメータ上昇量増加・2回）\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "전력치 소비 2\n✦ 전력 강화+10% (1턴)\n✦ param5 (누계 전력치의 150%만큼 파라미터 상승량 증가・2회)\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "全力値消費2\n✦ 全力強化+10%（1ターン）\n✦ param5（累計全力値の150%分、パラメータ上昇量増加・2回）\n <span style='color:#8B8FD8'>nooverlab",
        },
    },

    // --- 츠바메 SSR (PSSR) ---    
    {
        id: "ssrtsubame_1st", name: "이론무장하고", name_en: "RIRONBUSO SITE", name_ja: "理論武装して", osusume: "motivation", rarity: "PSSR", plan: "logic", source: "normal", jumpTime2: 7.8, releasedAt: "2025-11-16", youtube_url: "https://youtu.be/0ZWUdwVQOJA?si=4OJ6d8ZxH0k0LmvB",
        item: {
            name: "ふさわしい、私",
            name_kr: "그에 걸맞게 된 나",
            desc: "직접 효과로 의욕이 증가한 경우 원기가 7이상일 때 \n✦ motivation4\n✦ genki1\n✦ hpreduce2\n✦ inlesson2",
            desc_ja: "直接効果でやる気が増加後、元気が7以上の場合、\n✦ motivation4\n✦ genki1\n✦ hpreduce2\n✦ inlesson2",
        },
        itemplus: {
            desc: "직접 효과로 의욕이 증가한 경우 원기가 7이상일 때 \n✦ motivation6\n✦ genki1\n✦ hpreduce2\n✦ inlesson2",
            desc_ja: "直接効果でやる気が増加後、元気が7以上の場合、\n✦ motivation6\n✦ genki1\n✦ hpreduce2\n✦ inlesson2",
        },
        card: {
            name: "私は、決して",
            name_kr: "나는, 결코",
            desc: "의욕이 9이상인 경우 사용 가능\n✦ 프라이드 (5턴)\n✦ use1\n✦ goodimpression8\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1\n※ 프라이드 : 의욕 혹은 호인상 중 작은 쪽을 기준으로 수치 1마다 파라미터 상승량 2% 증가 (최대 50%)",
            desc_ja: "やる気が9以上の場合、使用可\n✦ プライド（5ターン）\n✦ use1\n✦ goodimpression8\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1\n※ プライド：やる気か好印象の最小値に応じて、１ごとに、パラメータ上昇量を2%増加（最大50%）",
        },
        cardplus: {
            desc: "의욕이 9이상인 경우 사용 가능\n✦ 프라이드 (5턴)\n✦ use1\n✦ goodimpression9\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1\n※ 프라이드 : 의욕 혹은 호인상 중 작은 쪽을 기준으로 수치 1마다 파라미터 상승량 2% 증가 (최대 50%)",
            desc_ja: "やる気が9以上の場合、使用可\n✦ プライド（5ターン）\n✦ use1\n✦ goodimpression9\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1\n※ プライド：やる気か好印象の最小値に応じて、１ごとに、パラメータ上昇量を2%増加（最大50%）",
        },
    },
    { id: "ssrtsubame_1st12another", name: "ENDLESS DANCE", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "limited", category: "live", releasedAt: "2026-02-27", jumpTime2: 7.2, another: true },
    { id: "ssrtsubame_1st6another", name: "눈녹을 쯤에", name_en: "Yukidokeni", name_ja: "雪解けに", rarity: "PSSR", category: "season", plan: "logic", osusume: "motivation", source: "limited", jumpTime2: 7.1, releasedAt: "2026-04-13", another: true },
    { id: "ssrtsubame_1st7another", name: "벛꽃 포토그래프", name_en: "Sakura Photograph", name_ja: "桜フォトグラフ", category: "season", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "limited", jumpTime2: 7.5, releasedAt: "2026-04-21", another: true },
    { id: "ssrtsubame_1st13another", name: "GO MY WAY!!", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "limited", category: "live", releasedAt: "2026-06-26", jumpTime2: 7.3, another: true },
    { id: "ssrtsubame_1st9another", name: "Howling over the World", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "limited", category: "live", releasedAt: "2026-07-15", jumpTime2: 7.3, another: true },
    { id: "ssrtsubame_1st1another", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", category: "season", rarity: "PSSR", plan: "logic", osusume: "motivation", jumpTime2: 8.3, source: "limited", releasedAt: "2026-08-14", another: true },
    { id: "ssrtsubame_1st2another", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", rarity: "PSSR", plan: "logic", jumpTime2: 8.3, category: "season", osusume: "motivation", releasedAt: "2026-08-14", source: "limited", another: true, },
    { id: "ssrtsubame_1st3another", name: "가장광소곡", name_en: "Fancy dress party", name_ja: "仮装狂騒曲", rarity: "PSSR", jumpTime2: 7.5, category: "season", plan: "logic", osusume: "motivation", releasedAt: "2026-08-14", source: "limited", another: true },
    { id: "ssrtsubame_1st4another", name: "White Night! White Wish!", rarity: "PSSR", plan: "logic", osusume: "motivation", jumpTime2: 7.5, category: "season", source: "limited", releasedAt: "2026-08-14", another: true, },
    { id: "ssrtsubame_1st5another", name: "해피 밀푀유", name_en: "happymillefeuille", name_ja: "ハッピーミルフィーユ", jumpTime2: 8.2, category: "season", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "limited", releasedAt: "2026-08-14", another: true },
    { id: "ssrtsubame_1st8another", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", rarity: "PSSR", jumpTime2: 10.3, plan: "logic", osusume: "motivation", source: "normal", releasedAt: "2026-08-14", another: true },
    { id: "ssrtsubame_1st14another", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "gravia", source: "limited", releasedAt: "2026-08-16", another: true, jumpTime2: 7.5 },
    { id: "ssrtsubame_1st15another", name: "Agitato", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "gravia", source: "limited", releasedAt: "2026-09-30", another: true, jumpTime2: 7.0 },
    { id: "ssrtsubame_1st10another", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", name_ja: "ミラクルナナウ(˚∀˚)!", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "live", source: "limited", releasedAt: "2026-10-22", another: true, jumpTime2: 7.8 },
    { id: "ssrtsubame_1st11another", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "live", source: "limited", releasedAt: "2026-10-30", another: true, jumpTime2: 10.7 },

    {
        id: "ssrtsubame_3rd", name: "쿠라이아이", name_en: "Kuraiai", name_ja: "クライアイ", osusume: "fullpower", rarity: "PSSR", plan: "anomaly", source: "normal", jumpTime2: 7.6, releasedAt: "2026-07-31", youtube_url: "https://youtu.be/Ik1VyCRlAts?si=ICEMqa9JLt-XFVHK",
        item: {
            name: "花火散るナイトキラー",
            name_kr: "불꽃 흩날리는 나이트 킬러",
            desc: "전력으로 지침 변경 시 전력치가 10이상일 경우 \n✦ genki6\n✦ fullpower6\n✦ 모든 카드의 파라미터 값 증가+3\n inlesson2",
            desc_ja: "全力になった時、全力値が10以上の場合、\n✦ genki6\n✦ fullpower6\n✦ すべてのスキルカードのパラメータ値増加+3\n inlesson2",
        },
        itemplus: {
            desc: "전력으로 지침 변경 시 전력치가 10이상일 경우 \n✦ genki6\n✦ fullpower6\n✦ 모든 카드의 파라미터 값 증가+3\n inlesson3",
            desc_ja: "全力になった時、全力値が10以上の場合、\n✦ genki6\n✦ fullpower6\n✦ すべてのスキルカードのパラメータ値増加+3\n inlesson3",
        },
        card: {
            name: "星を散らせ",
            name_kr: "별을 흩뜨려",
            desc: "✦ 덱 혹은 버림패에 있는 카드를 선택해 보류로 이동 \n✦ 이후 2회까지 카드 사용 시 전력일 경우 fullpower5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 山札か捨札にあるスキルカードを選択し、保留に移動 \n✦ 以降2回まで、スキルカード使用時、全力の場合、fullpower5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 덱 혹은 버림패에 있는 카드를 선택해 보류로 이동 \n✦ 이후 3회까지 카드 사용 시 전력일 경우 fullpower5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 山札か捨札にあるスキルカードを選択し、保留に移動 \n✦ 以降3回まで、スキルカード使用時、全力の場合、fullpower5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        primacard: {
            name: "恩に報いる一番星",
            name_kr: "은혜에 보답하는 첫 번째 별",
            desc: "✦ use1\n✦ 이후 1회까지 전력으로 지침 변경 시 전력치가 10이상일 경우 제외 이외에 있는 카드 최대 2개를 선택 후 plusattack1・파라미터 값 증가+10・체력 소비 코스트 증가+5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ use1\n✦ 以降1回まで、全力になった時、全力値が10以上の場合、除外以外のスキルカードを２枚まで選択し、plusattack1・パラメータ値増加+10・体力消費コスト値増加+5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },

    // --- 세나 SSR (PSSR) ---
    {
        id: "ssrsena_1st", name: "작은 야망", name_en: "Tiny Ambition", name_ja: "ちいさな野望", osusume: "enthusiasm", rarity: "PSSR", plan: "anomaly", source: "normal", jumpTime2: 9.4, releasedAt: "2024-11-16", youtube_url: "https://youtu.be/UwA_4TafA_g?si=XjElH7VzQHnl7TGi",
        item: {
            name: "新しい、私",
            name_kr: "새로운 나",
            desc: "액티브 카드 사용 후 \n✦ param8\n✦ hprecovery4\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用後、\n✦ param8\n✦ hprecovery4\n✦ inlesson1",
        },
        itemplus: {
            desc: "액티브 카드 사용 후 \n✦ param12\n✦ hprecovery6\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用後、\n✦ param12\n✦ hprecovery6\n✦ inlesson1",
        },
        card: {
            name: "一番高い星",
            name_kr: "제일 높은 별",
            desc: "✦ 강기로 지침 변경\n✦ param3 (2회) \n✦ 성장 : 강기 효과의 카드 사용 후 자신의 파라미터 값 증가+10・코스트 수치 증가+1 (최대 2회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ param3（2回） \n✦ 成長：強気効果のスキルカード使用後、自身のパラメータ値増加+10・コスト値増加+1（2回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",

        },
        cardplus: {
            desc: "✦ 강기로 지침 변경\n✦ param6 (2회) \n✦ 성장 : 강기 효과의 카드 사용 후 자신의 파라미터 값 증가+15・코스트 수치 증가+1 (최대 2회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ param6（2回） \n✦ 成長：強気効果のスキルカード使用後、自身のパラメータ値増加+15・コスト値増加+1（2回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "성장 변경", ja: "成長変更" },
                cost: "100",
                desc: {
                    ko: "✦ 강기로 지침 변경\n✦ param6 (2회) \n✦ 성장 : 강기 효과의 카드 사용 후 자신의 파라미터 값 증가+15・코스트 수치 증가+1・plusattack1 (최대 2회)\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ 強気に変更\n✦ param6（2回） \n✦ 成長：強気効果のスキルカード使用後、自身のパラメータ値増加+15・コスト値増加+1・plusattack1（2回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "✦ 강기로 지침 변경\n✦ param6 (2회) \n✦ 성장 : 강기 효과의 카드 사용 후 자신의 파라미터 값 증가+15・코스트 수치 증가+1 (최대 2회)\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ 強気に変更\n✦ param6（2回） \n✦ 成長：強気効果のスキルカード使用後、自身のパラメータ値増加+15・コスト値増加+1（2回まで）\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                }
            }
        },
    },
    { id: "ssrsena_1st6another", name: "눈녹을 쯤에", name_en: "Yukidokeni", name_ja: "雪解けに", rarity: "PSSR", category: "season", plan: "anomaly", osusume: "enthusiasm", source: "limited", jumpTime2: 7.0, releasedAt: "2025-02-28", another: true },
    { id: "ssrsena_1st7another", name: "벚꽃 포토그래프", name_en: "Sakura Photograph", name_ja: "桜フォトグラフ", category: "season", rarity: "PSSR", plan: "anomaly", osusume: "enthusiasm", source: "limited", jumpTime2: 8.2, releasedAt: "2025-04-11", another: true },
    { id: "ssrsena_1st8another", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", jumpTime2: 6.3, rarity: "PSSR", plan: "anomaly", osusume: "enthusiasm", source: "normal", releasedAt: "2025-05-09", another: true },
    { id: "ssrsena_1st9another", name: "Howling over the World", rarity: "PSSR", plan: "anomaly", osusume: "enthusiasm", category: "live", source: "limited", releasedAt: "2025-05-29", jumpTime2: 7.4, another: true },
    { id: "ssrsena_1st1another", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", category: "season", rarity: "PSSR", plan: "anomaly", jumpTime2: 7.0, osusume: "enthusiasm", source: "limited", releasedAt: "2025-07-07", another: true },
    { id: "ssrsena_1st2another", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", rarity: "PSSR", category: "season", plan: "anomaly", osusume: "enthusiasm", jumpTime2: 7.9, source: "limited", releasedAt: "2025-08-22", another: true },
    { id: "ssrsena_1st10another", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", name_ja: "ミラクルナナウ(˚∀˚)!", category: "live", rarity: "PSSR", plan: "anomaly", osusume: "enthusiasm", source: "limited", jumpTime2: 7.8, releasedAt: "2025-08-29", another: true },
    { id: "ssrsena_1st11another", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", category: "live", rarity: "PSSR", plan: "anomaly", jumpTime2: 8.0, osusume: "enthusiasm", source: "limited", releasedAt: "2025-09-29", another: true },
    { id: "ssrsena_1st3another", name: "가장광소곡", name_en: "Fancy dress party", name_ja: "仮装狂騒曲", category: "season", rarity: "PSSR", plan: "anomaly", jumpTime2: 8.1, osusume: "enthusiasm", source: "limited", releasedAt: "2025-11-07", another: true },
    { id: "ssrsena_1st4another", name: "White Night! White Wish!", rarity: "PSSR", plan: "anomaly", category: "season", jumpTime2: 8.5, osusume: "enthusiasm", source: "limited", releasedAt: "2025-12-18", another: true },
    { id: "ssrsena_1st13another", name: "GO MY WAY!!", rarity: "PSSR", plan: "anomaly", osusume: "enthusiasm", source: "limited", category: "live", releasedAt: "2026-06-26", another: true, jumpTime2: 7.3 },
    { id: "ssrsena_1st15another", name: "Agitato", rarity: "PSSR", plan: "anomaly", osusume: "enthusiasm", category: "gravia", source: "limited", releasedAt: "2026-09-30", another: true, jumpTime2: 6.4 },
    {
        id: "ssrsena_2nd", name: "Our Chant", osusume: "goodimpression", rarity: "PSSR", plan: "logic", source: "normal", jumpTime2: 10.1, releasedAt: "2025-04-22",
        item: {
            name: "一番星の挑戦状",
            name_kr: "프리마스텔라의 도전장",
            desc: "카드 사용 후 호인상이 6이상인 경우\n✦ goodimpression2\n✦ motivation2\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "スキルカード使用後、好印象が6以上の場合、\n✦ goodimpression2\n✦ motivation2\n✦ hpreduce1\n✦ inlesson3",
        },
        itemplus: {
            desc: "카드 사용 후 호인상이 6이상인 경우\n✦ goodimpression2\n✦ motivation2\n✦ inlesson3",
            desc_ja: "スキルカード使用後、好印象が6以上の場合、\n✦ goodimpression2\n✦ motivation2\n✦ inlesson3",
        },
        card: {
            name: "湧き上がる気持ち",
            name_kr: "솟구치는 마음",
            desc: "✦ 호인상 증가량 증가+100%(3턴)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 好印象増加量増加+100%（3ターン）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 호인상 증가량 증가+100%(3턴)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 好印象増加量増加+100%（3ターン）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrsena_3rd", name: "적나라", name_en: "SEKIRARA", name_ja: "赤裸々", osusume: "motivation", rarity: "PSSR", plan: "logic", source: "normal", jumpTime2: 7.6, releasedAt: "2026-02-09", youtube_url: "https://youtu.be/afh9Sq0Dtq4?si=vfvCdWpuf85lfBk5",
        item: {
            name: "最初の鳥",
            name_kr: "최초의 새",
            desc: "2턴마다 원기가 30이상인 경우\n✦ hprecovery1\n✦ 제외패에 있는 「나를 넘어서 (비상)」 1장 당 원기의 20%만큼 파라미터 상승",
            desc_ja: "2ターンごとに、元気が30以上の場合、\n✦ hprecovery1\n✦ 除外にある「私を超えて（翔）」1枚につき、元気の20%分パラメータ上昇量",
        },
        itemplus: {
            desc: "2턴마다 원기가 30이상인 경우\n✦ hprecovery2\n✦ 제외패에 있는 「나를 넘어서 (비상)」 1장 당 원기의 25%만큼 파라미터 상승",
            desc_ja: "2ターンごとに、元気が30以上の場合、\n✦ hprecovery2\n✦ 除外にある「私を超えて（翔）」1枚につき、元気の25%分パラメータ上昇量",
        },
        card: {
            name: "私を超えて",
            name_kr: "나를 넘어서",
            desc: "startingcard\n✦ use1\n✦ 이후 원기 효과의 카드를 2회 사용할 때마다 「나를 넘어서 (비상)」를 덱의 제일 앞에 생성\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ use1\n✦ 以降、元気効果のスキルカードを2回使用するごとに、「私を超えて（翔）」を山札の一番上に生成\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "startingcard\n✦ use1\n✦ 이후 원기 효과의 카드를 2회 사용할 때마다 「나를 넘어서 (비상)」를 덱의 제일 앞에 생성\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ use1\n✦ 以降、元気効果のスキルカードを2回使用するごとに、「私を超えて（翔）」を山札の一番上に生成\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        tokencard: {
            name: "私を超えて（翔）",
            name_kr: "나를 넘어서 (비상)",
            desc: "hpreduce1\n✦ 원기가 15이상인 경우 사용 가능\n✦ 원기의 80%만큼 파라미터 상승\n✦ use1\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce1\n✦ 元気が15以上の場合、使用可\n✦ 元気の80%分パラメータ上昇\n✦ use1\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        primacard: {
            name: "夢を追い続ける一番星",
            name_kr: "계속 꿈을 쫒아가는 첫 번째 별",
            desc: "✦ 이후 4회까지 카드 코스트로 체력 감소 시 genki5\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 以降4回まで、スキルカードコストで体力減少時、genki5\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrsena_4th", name: "Roar", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "normal", jumpTime2: 7.7, releasedAt: "2026-10-20", youtube_url: "https://youtu.be/Mdyk3h5-TQE?si=IbPPBkLP3eGxJ5Tx",
        item: {
            name: "世界を魅了する姿",
            name_kr: "세계를 매료시키는 모습",
            desc: "남은 턴이 4턴 이내일 때 턴 개시 후\n✦ genki1\n✦ 제외에 있는 「사냥감은 당신」 1장을 손패로 이동\n✦ hpreduce1\n✦ 강화 상태 코스트 증가 1턴\n✦ inlesson4",
            desc_ja: "残り4ターン以内のターン開始後、\n✦ genki1\n✦ 除外にある「獲物はあなた」1枚を手札に移動\n✦ hpreduce1\n✦ 強化状態コスト増加1ターン\n✦ inlesson4",
        },
        itemplus: {
            desc: "남은 턴이 5턴 이내일 때 턴 개시 후\n✦ genki2\n✦ 제외에 있는 「사냥감은 당신」 1장을 손패로 이동\n✦ hpreduce1\n✦ 강화 상태 코스트 증가 1턴\n✦ inlesson5",
            desc_ja: "残り5ターン以内のターン開始後、\n✦ genki2\n✦ 除外にある「獲物はあなた」1枚を手札に移動\n✦ hpreduce1\n✦ 強化状態コスト増加1ターン\n✦ inlesson5",
        },
        card: {
            name: "獲物はあなた",
            name_kr: "사냥감은 당신",
            desc: "집중이 6이상일 경우 사용 가능\n✦ concentration4\n✦ use1\n✦ 남은 턴이 5턴 이내일 경우 param5\n✦ 최종 턴일 경우 param10\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "集中が6以上の場合、使用可\n✦ concentration4\n✦ use1\n✦ 残り5ターン以内の場合、param5\n✦ 最終ターンの場合、param10\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "집중이 6이상일 경우 사용 가능\n✦ concentration6\n✦ use1\n✦ 남은 턴이 5턴 이내일 경우 param5\n✦ 최종 턴일 경우 param10\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "集中が6以上の場合、使用可\n✦ concentration6\n✦ use1\n✦ 残り5ターン以内の場合、param5\n✦ 最終ターンの場合、param10\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },

    // --- 우메 SSR (PSSR) ---
    {
        id: "ssrume_1st", name: "The Rolling Riceball", osusume: "motivation", rarity: "PSSR", plan: "logic", source: "normal", jumpTime2: 9.4, releasedAt: "2024-06-01", youtube_url: "https://youtu.be/FL-NhmFGQYw?si=NR38ucVx1cmxrs-C",
        item: {
            name: "転がり続ける元気の源",
            name_kr: "굴러가는 원기의 근원",
            desc: "멘탈 카드 사용 후 의욕이 5이상인 경우\n✦ motivation3\n✦ use1\n✦ inlesson1",
            desc_ja: "メンタルスキルカード使用後、やる気が5以上の場合、\n✦ motivation3\n✦ use1\n✦ inlesson1",
        },
        itemplus: {
            desc: "멘탈 카드 사용 후 의욕이 5이상인 경우\n✦ motivation5\n✦ use1\n✦ inlesson1",
            desc_ja: "メンタルスキルカード使用後、やる気が5以上の場合、\n✦ motivation5\n✦ use1\n✦ inlesson1",
        },
        card: {
            name: "おっきなおにぎり",
            name_kr: "엄청 큰 삼각김밥",
            desc: "hpreduce3\n✦ genki2 (레슨 중 사용한 카드 1장 당 원기 증가량+5)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ genki2（レッスン中に使用したスキルカード1枚につき、元気増加量+5）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce3\n✦ genki2 (레슨 중 사용한 카드 1장 당 원기 증가량+8)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ genki2（レッスン中に使用したスキルカード1枚につき、元気増加量+8）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "효과변경", ja: "効果変更" },
                cost: "100",
                desc: {
                    ko: "hpreduce3\n✦ 이후 2회까지 액티브 카드를 3회 사용할 때마다 genki2 (레슨 중 사용한 카드 1장 당 원기 증가량+12)\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "hpreduce3\n✦ 以降2回まで、アクティブスキルカードを3回使用するごとに、genki2（レッスン中に使用したスキルカード1枚につき、元気増加量+12）\n <span style='color:#8B8FD8'>nooverlab limit1"
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "hpreduce3\n✦ genki2 (레슨 중 사용한 카드 1장 당 원기 증가량+8)\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "hpreduce3\n✦ genki2（レッスン中に使用したスキルカード1枚につき、元気増加量+8）\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                }
            }
        },
    },
    { id: "ssrume_1st1another", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", category: "season", rarity: "PSSR", plan: "logic", osusume: "motivation", jumpTime2: 6.2, source: "limited", releasedAt: "2024-07-12", another: true },
    { id: "ssrume_1st2another", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", rarity: "PSSR", plan: "logic", category: "season", osusume: "motivation", source: "limited", releasedAt: "2024-08-11", jumpTime2: 8.4, another: true },
    { id: "ssrume_1st3another", name: "가장광소곡", name_en: "Fancy dress party", name_ja: "仮装狂騒曲", rarity: "PSSR", category: "season", plan: "logic", osusume: "motivation", jumpTime2: 8.3, source: "limited", releasedAt: "2024-09-30", another: true },
    { id: "ssrume_1st8another", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "normal", releasedAt: "2025-05-09", another: true, jumpTime2: 6.3 },
    { id: "ssrume_1st9another", name: "Howling over the World", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "limited", category: "live", releasedAt: "2025-05-29", jumpTime2: 7.5, another: true },
    { id: "ssrume_1st10another", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", name_ja: "ミラクルナナウ(˚∀˚)!", category: "live", rarity: "PSSR", plan: "logic", jumpTime2: 7.8, osusume: "motivation", source: "limited", releasedAt: "2025-08-29", another: true },
    { id: "ssrume_1st11another", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", category: "live", rarity: "PSSR", plan: "logic", jumpTime2: 8.0, osusume: "motivation", source: "limited", releasedAt: "2025-09-29", another: true },
    { id: "ssrume_1st5another", name: "해피 밀푀유", name_en: "happymillefeuille", name_ja: "ハッピーミルフィーユ", category: "season", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "limited", jumpTime2: 8.2, releasedAt: "2026-02-14", another: true },
    { id: "ssrume_1st6another", name: "눈녹을 쯤에", name_en: "Yukidokeni", name_ja: "雪解けに", rarity: "PSSR", category: "season", plan: "logic", osusume: "motivation", source: "limited", jumpTime2: 7.2, releasedAt: "2026-04-13", another: true },
    { id: "ssrume_1st7another", name: "벛꽃 포토그래프", name_en: "Sakura Photograph", name_ja: "桜フォトグラフ", category: "season", rarity: "PSSR", plan: "logic", osusume: "motivation", source: "limited", jumpTime2: 8.1, releasedAt: "2026-04-21", another: true },
    { id: "ssrume_1st14another", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", rarity: "PSSR", plan: "logic", osusume: "motivation", category: "gravia", source: "limited", releasedAt: "2026-08-16", another: true, jumpTime2: 7.5 },
    {
        id: "ssrume_2nd", name: "구-스-피-", name_en: "Gu-Su-Pi", name_ja: "グースーピー", osusume: "enthusiasm", rarity: "PSSR", plan: "anomaly", source: "normal", jumpTime2: 9.2, releasedAt: "2025-11-28",
        item: {
            name: "地球とランデブー！",
            name_kr: "지구와 랑데부!",
            desc: "턴 개시 시 지침을 변경한 횟수가 4회 이상인 경우\n✦ 덱 혹은 버림패에 있는 랜덤한 온존 효과의 카드를 손패로 이동\n✦ グーチョキパーデポン의 plusattack1・파라미터 값 증가+10・코스트 수치 증가+4\n✦ inlesson2",
            desc_ja: "ターン開始時、指針を変更した回数が4回以上の場合、\n✦ ランダムな山札か捨札の温存効果のスキルカードを手札に移動\n✦ グーチョキパーデポンのplusattack1・パラメータ値増加+10・コスト値増加+4\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 개시 시 지침을 변경한 횟수가 4회 이상인 경우\n✦ 덱 혹은 버림패에 있는 랜덤한 온존 효과의 카드를 손패로 이동\n✦ グーチョキパーデポン의 plusattack1・파라미터 값 증가+15・코스트 수치 증가+3\n✦ inlesson2",
            desc_ja: "ターン開始時、指針を変更した回数が4回以上の場合、\n✦ ランダムな山札か捨札の温存効果のスキルカードを手札に移動\n✦ グーチョキパーデポンのplusattack1・パラメータ値増加+15・コスト値増加+3\n✦ inlesson2",
        },
        card: {
            name: "グーチョキパーデポン",
            name_kr: "가위바위보",
            desc: "✦ 강기로 지침 변경\n✦ param8\n✦ 성장 : 직접 효과로 강기로 지침 변경 시 자신의 파라미터 값 증가+5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ param8\n✦ 成長：直接効果で強気になった時、自身のパラメータ値増加+5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 강기로 지침 변경\n✦ param10\n✦ 성장 : 직접 효과로 강기로 지침 변경 시 자신의 파라미터 값 증가+5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ param10\n✦ 成長：直接効果で強気になった時、自身のパラメータ値増加+5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrume_3rd", name: "새하얀 페이지와 수채의 주인공", name_en: "A Blank White Page and a Watercolor Hero", name_ja: "真っ白いページと水彩の主人公", osusume: "motivation", rarity: "PSSR", plan: "logic", source: "normal", releasedAt: "2026-04-10", jumpTime2: 7.6, youtube_url: "https://youtu.be/zpDB6GzOXq0?si=lrT8tCS6sSxg6QB1",
        item: {
            name: "夢を創るステッキ",
            name_kr: "꿈을 장식하는 배턴",
            desc: "3턴마다 턴 종료 시,\n✦ 원기의 110%만큼 파라미터를 상승시키고 원기를 전부 소모\n✦다음 턴 draw1\n✦ inlesson3",
            desc_ja: "3ターンごとのターン終了時、\n✦ 元気の110%分パラメータ上昇させ、元気を0にする\n✦ 次のターン、draw1\n✦ inlesson3",
        },
        itemplus: {
            desc: "3턴마다 턴 종료 시,\n✦ 원기의 130%만큼 파라미터를 상승시키고 원기를 전부 소모\n✦ 다음 턴 draw2\n✦ inlesson3",
            desc_ja: "3ターンごとのターン終了時、\n✦ 元気の130%分パラメータ上昇させ、元気を0にする\n✦ 次のターン、draw2\n✦ inlesson3",
        },
        card: {
            name: "あたしがいるよ",
            name_kr: "내가 곁에 있어",
            desc: "✦ genki2\n✦ motivation1\n✦ 이후 3회까지 턴 개시 시 원기가 0인 경우 레슨 중 소비한 원기의 80%만큼 원기 증가\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki2\n✦ motivation1\n✦ 以降3回まで、ターン開始時、元気が0の場合、レッスン中に消費した元気の80%分元気増加\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki2\n✦ motivation3\n✦ 이후 3회까지 턴 개시 시 원기가 0인 경우 레슨 중 소비한 원기의 80%만큼 원기 증가\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki2\n✦ motivation3\n✦ 以降3回まで、ターン開始時、元気が0の場合、レッスン中に消費した元気の80%分元気増加\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        primacard: {
            name: "証明し続ける一番星",
            name_kr: "증명해 나가는 첫 번째 별",
            desc: "startingcard\n✦ use1\n✦ 이후 5턴 간, 직접 효과로 의욕이 증가할 시 덱 혹은 버림패에 있는 랜덤한 멘탈 카드를 덱의 맨 앞으로 이동\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ use1\n✦ 以降の5ターンの間、直接効果でやる気が増加後、ランダムな山札か捨札にあるメンタルスキルカード1枚を山札の一番上に移動\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },



    // --- 미스즈 SSR (PSSR) ---
    {
        id: "ssrmisuzu_1st", name: "달거북이", name_en: "Moon Turtle", name_ja: "ツキノカメ", osusume: "preservation", rarity: "PSSR", plan: "anomaly", source: "normal", jumpTime2: 11.3, releasedAt: "2025-05-16", youtube_url: "https://youtu.be/E74wm1P6CPI?si=aXXLizwFsr42Igwf",
        item: {
            name: "いつもの持ち物",
            name_kr: "항상 가지고 다니는 물건",
            desc: "온존 효과의 카드 사용 후 지침이 전력일 경우\n✦ 누계 전력치의 140%만큼 파라미터 상승\n✦ hpreduce1",
            desc_ja: "温存効果のスキルカード使用後、全力の場合、\n✦ 累計全力値の140%分パラメータ上昇\n✦ hpreduce1",
        },
        itemplus: {
            desc: "온존 효과의 카드 사용 후 지침이 전력일 경우\n✦ 누계 전력치의 140%만큼 파라미터 상승",
            desc_ja: "温存効果のスキルカード使用後、全力の場合、\n✦ 累計全力値の140%分パラメータ上昇",
        },
        card: {
            name: "屋上から景色",
            name_kr: "옥상에서 바라본 풍경",
            desc: "startingcard\n✦ fullpower2\n✦ 전력 효과 카드의 파라미터 값 증가+4\n✦ 이후 턴 개시 시 지침이 온존인 경우 여유로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ fullpower2\n✦ 全力効果のスキルカードのパラメータ増加+4\n✦ 以降、ターン開始時、温存の場合、のんびりに変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "startingcard\n✦ fullpower3\n✦ 전력 효과 카드의 파라미터 값 증가+9\n✦ 이후 턴 개시 시 지침이 온존인 경우 여유로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ fullpower3\n✦ 全力効果のスキルカードのパラメータ増加+9\n✦ 以降、ターン開始時、温存の場合、のんびりに変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    { id: "ssrmisuzu_1st1another", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", category: "season", rarity: "PSSR", plan: "anomaly", osusume: "preservation", jumpTime2: 7.6, source: "limited", releasedAt: "2025-07-07", another: true },
    { id: "ssrmisuzu_1st2another", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", rarity: "PSSR", category: "season", plan: "anomaly", osusume: "preservation", source: "limited", jumpTime2: 7.2, releasedAt: "2025-08-22", another: true },
    { id: "ssrmisuzu_1st10another", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", name_ja: "ミラクルナナウ(˚∀˚)!", rarity: "PSSR", category: "live", plan: "anomaly", jumpTime2: 7.8, osusume: "preservation", releasedAt: "2025-08-29", source: "limited", another: true },
    { id: "ssrmisuzu_1st11another", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", rarity: "PSSR", category: "live", jumpTime2: 8.0, plan: "anomaly", osusume: "preservation", source: "limited", releasedAt: "2025-09-29", another: true },
    { id: "ssrmisuzu_1st3another", name: "가장광소곡", name_en: "Fancy dress party", name_ja: "仮装狂騒曲", category: "season", rarity: "PSSR", plan: "anomaly", osusume: "preservation", source: "limited", jumpTime2: 8.2, releasedAt: "2025-11-07", another: true },
    { id: "ssrmisuzu_1st8another", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", rarity: "PSSR", plan: "anomaly", osusume: "preservation", releasedAt: "2025-11-21", source: "normal", another: true },
    { id: "ssrmisuzu_1st4another", name: "White Night! White Wish!", rarity: "PSSR", plan: "anomaly", category: "season", osusume: "preservation", source: "limited", releasedAt: "2025-12-18", jumpTime2: 8.3, another: true },
    { id: "ssrmisuzu_1st5another", name: "해피 밀푀유", name_en: "happymillefeuille", name_ja: "ハッピーミルフィーユ", category: "season", rarity: "PSSR", plan: "anomaly", osusume: "preservation", jumpTime2: 8.1, source: "limited", releasedAt: "2026-02-14", another: true },
    { id: "ssrmisuzu_1st6another", name: "눈녹을 쯤에", name_en: "Yukidokeni", name_ja: "雪解けに", rarity: "PSSR", category: "season", plan: "anomaly", osusume: "preservation", source: "limited", jumpTime2: 7.1, releasedAt: "2026-04-13", another: true },
    { id: "ssrmisuzu_1st7another", name: "벛꽃 포토그래프", name_en: "Sakura Photograph", name_ja: "桜フォトグラフ", category: "season", rarity: "PSSR", plan: "anomaly", osusume: "preservation", source: "limited", jumpTime2: 8.1, releasedAt: "2026-04-21", another: true },
    { id: "ssrmisuzu_1st13another", name: "GO MY WAY!!", rarity: "PSSR", plan: "anomaly", osusume: "preservation", source: "limited", category: "live", releasedAt: "2026-06-26", another: true, jumpTime2: 7.5 },
    { id: "ssrmisuzu_1st9another", name: "Howling over the World", rarity: "PSSR", plan: "anomaly", osusume: "preservation", category: "live", source: "limited", releasedAt: "2026-07-15", jumpTime2: 7.2, another: true },
    { id: "ssrmisuzu_1st15another", name: "Agitato", rarity: "PSSR", plan: "anomaly", osusume: "preservation", category: "gravia", source: "limited", releasedAt: "2026-09-30", another: true, jumpTime2: 6.5 },
    {
        id: "ssrmisuzu_2nd", name: "Superlative", osusume: "goodimpression", rarity: "PSSR", plan: "logic", source: "normal", jumpTime2: 7.2, releasedAt: "2026-01-05",
        item: {
            name: "だから、おいで",
            name_kr: "그러니 이리와",
            desc: "턴 개시 시 호인상이 6이상인 경우\n✦ goodimpression10\n✦ 파라미터 상승량 감소 60% (2턴)\n✦ 이후 5회까지 멘탈 카드 사용 시 motivation1\n✦ inlesson1",
            desc_ja: "ターン開始時、好印象が6以上の場合、\n✦ goodimpression10\n✦ パラメータ上昇量減少60%（2ターン）\n✦ 以降5回まで、メンタルスキルカード使用時、motivation1\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 호인상이 6이상인 경우\n✦ goodimpression13\n✦ 파라미터 상승량 감소 60% (2턴)\n✦ 이후 5회까지 멘탈 카드 사용 시 motivation1\n✦ inlesson1",
            desc_ja: "ターン開始時、好印象が6以上の場合、\n✦ goodimpression13\n✦ パラメータ上昇量減少60%（2ターン）\n✦ 以降5回まで、メンタルスキルカード使用時、motivation1\n✦ inlesson1",
        },
        card: {
            name: "夢と現の境界線",
            name_kr: "꿈과 현실의 경계선",
            desc: "✦ use1\n✦ 의욕이 8이하인 경우 호인상 1.1배\n✦ 의욕이 9이상인 경우 호인상의 140%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ use1\n✦ やる気が8以下の場合、好印象1.1倍\n✦ やる気が9以上の場合、好印象の140%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "✦ use1\n✦ 의욕이 8이하인 경우 호인상 1.1배\n✦ 의욕이 9이상인 경우 호인상의 250%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ use1\n✦ やる気が8以下の場合、好印象1.1倍\n✦ やる気が9以上の場合、好印象の250%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        }
    },
    {
        id: "ssrmisuzu_3rd", name: "VEIL", osusume: "enthusiasm", rarity: "PSSR", plan: "anomaly", source: "normal", jumpTime2: 7.2, releasedAt: "2026-04-29", youtube_url: "https://youtu.be/AbxzlgJTM-I?si=u1JejBnCmOJ1RGgX",
        item: {
            name: "夜空を従える花",
            name_kr: "밤하늘을 거느리는 꽃",
            desc: "지침을 가지고 있으며 강기 카드를 3회 사용할 때마다 \n✦ 여유로 지침 변경\n✦ 열의 증가+40% (1턴)\n✦ genki3\n✦ inlesson3",
            desc_ja: "いずれかの指針の場合、強気効果のスキルカード使用後3回ごとに、\n✦ のんびりに変更\n✦ 熱意増加+40%（1ターン）\n✦ genki3\n✦ inlesson5",
        },
        itemplus: {
            desc: "지침을 가지고 있으며 강기 카드를 3회 사용할 때마다 \n✦ 여유로 지침 변경\n✦ 열의 증가+40% (1턴)\n✦ genki3",
            desc_ja: "いずれかの指針の場合、強気効果のスキルカード使用後3回ごとに、\n✦ のんびりに変更\n✦ 熱意増加+40%（1ターン）\n✦ genki3",
        },
        card: {
            name: "教えてあげる",
            name_kr: "가르쳐 줄께",
            desc: "✦ 강기로 지침 변경\n✦ param6\n✦ netsui2 (2턴)\n✦ 다음 턴 draw2\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ 強気に変更\n✦ param6\n✦ netsui2 (2ターン)\n✦ 次のターン、draw2\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "✦ 강기로 지침 변경\n✦ param6\n✦ netsui2 (2턴)\n✦ 다음 턴 draw2\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ 強気に変更\n✦ param6\n✦ netsui2 (2ターン)\n✦ 次のターン、draw2\n <span style='color:#8B8FD8'>nooverlab",
        },
        primacard: {
            name: "星々を見下ろす一番星",
            name_kr: "별들을 내려다보는 첫 번째 별",
            desc: "✦ genki4\n✦ 열의 증가+30%\n✦ use1\n✦ 이후 3회까지 턴 개시 시 온존 상태가 아니라면 여유로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki4\n✦ 熱意増加+30%\n✦ use1\n✦ 以降3回まで、ターン開始時、非温存状態の場合、のんびりに変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrmisuzu_4th", name: "바다 연주 럴러바이", name_en: "Ocean Lullaby", name_ja: "海奏ララバイ", osusume: "motivation", rarity: "PSSR", plan: "logic", source: "normal", jumpTime2: 10.0, releasedAt: "2026-12-15", youtube_url: "https://youtu.be/MRIGyEg6qps?si=UrU06C4EgeLbq6dQ",
        item: {
            name: "零れ落ちるメロディー",
            name_kr: "쏟아져 내리는 멜로디",
            desc: "액티브 카드 사용 시 \n✦ 덱 혹은 버림패에 있는 랜덤한 액티브 카드 2장을 손패로 이동\n✦ use1\n✦ hpreduce1\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用時、\n✦ ランダムな山札か捨札にあるアクティブスキルカード2枚を手札に移動\n✦ use1\n✦ hpreduce1\n✦ inlesson1",
        },
        itemplus: {
            desc: "액티브 카드 사용 시 \n✦ 덱 혹은 버림패에 있는 랜덤한 액티브 카드 2장을 손패로 이동\n✦ use1\n✦ genki2\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用時、\n✦ ランダムな山札か捨札にあるアクティブスキルカード2枚を手札に移動\n✦ use1\n✦ genki2\n✦ inlesson1",
        },
        card: {
            name: "海底のゆりかご",
            name_kr: "해저의 요람",
            desc: "✦ use1\n✦ draw1\n✦ 4턴 후 원기의 100%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ use1\n✦ draw1\n✦ 4ターン後、元気の100%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ use1\n✦ draw1\n✦ 4턴 후 원기의 130%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ use1\n✦ draw1\n✦ 4ターン後、元気の130%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },



    // 특별 통상
    {
        id: "ssrrinami_onsen", name: "어서오세요 초성온천", name_en: "Welcome to Hatsuboshi Onsen", name_ja: "ようこそ初星温泉", category: "location", osusume: "motivation", rarity: "PSSR", releasedAt: "2024-09-01", plan: "logic", source: "normal", jumpTime2: 12.3,
        item: {
            name: "ぱたぱたうちわ",
            name_kr: "파닥파닥 부채",
            desc: "카드를 3회 사용할 때마다\n✦ genki1\n✦ motivation3\n✦ inlesson2",
            desc_ja: "スキルカードを3回使用するごとに、\n✦ genki1\n✦ motivation3\n✦ inlesson2",
        },
        itemplus: {
            desc: "카드를 3회 사용할 때마다\n✦ genki2\n✦ motivation4\n✦ inlesson2",
            desc_ja: "スキルカードを3回使用するごとに、\n✦ genki2\n✦ motivation4\n✦ inlesson2",
        },
        card: {
            name: "さっぱりひといき",
            name_kr: "개운하게 한숨 돌리기",
            desc: "hpreduce5 \n✦ genki2 (의욕 효과 2.3배 적용)\n✦ 원기의 50%만큼 파라미터 상승\n✦ 소비체력 절감 1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce5 \n✦ genki2（やる気効果を2.3倍適用）\n✦ 元気の50%分パラメータ上昇\n✦ 消費体力削減1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce4 \n✦ genki2 (의욕 효과 2.3배 적용)\n✦ 원기의 80%만큼 파라미터 상승\n✦ 소비체력 절감 1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4 \n✦ genki2（やる気効果を2.3倍適用）\n✦ 元気の80%分パラメータ上昇\n✦ 消費体力削減1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrchina_onsen", name: "어서오세요 초성온천", name_en: "Welcome to Hatsuboshi Onsen", name_ja: "ようこそ初星温泉", category: "location", osusume: "concentration", rarity: "PSSR", plan: "sense", releasedAt: "2024-09-11", source: "normal", jumpTime2: 11.3,
        item: {
            name: "温泉の後のお楽しみ",
            name_kr: "온천 후 즐거움",
            desc: "카드를 4회 사용할 때마다\n✦ 집중 1.3배\n✦ 固定genki2\n✦ inlesson2",
            desc_ja: "スキルカードを4回使用するごとに、\n✦ 集中1.3倍\n✦ 固定genki2\n✦ inlesson2",
        },
        itemplus: {
            desc: "카드를 4회 사용할 때마다\n✦ 집중 1.3배\n✦ 固定genki7\n✦ inlesson2",
            desc_ja: "スキルカードを4回使用するごとに、\n✦ 集中1.3倍\n✦ 固定genki7\n✦ inlesson2",
        },
        card: {
            name: "こくらくひとくち",
            name_kr: "극락의 한입",
            desc: "startingcard\n✦ concentration3\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ concentration3\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "startingcard\n✦ concentration4\n✦ 소비체력 감소 1턴\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ concentration4\n✦ 消費体力減少1ターン\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrsaki_animate", name: "고금동서 식은 죽 먹기", name_en: "All times, All places, ChoChoiNoChoi", name_ja: "古今東西ちょちょいのちょい", category: "collabo", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "normal", releasedAt: "2024-10-28", jumpTime2: 11.2,
        item: {
            name: "アニメイト装備",
            name_kr: "애니메이트 장비",
            desc: "2턴마다 호조 상태일 경우\n✦ 호조의 40%만큼 집중 증가\n✦ concentration1\n✦ inlesson2",
            desc_ja: "2ターンごとに、好調状態の場合、\n✦ 好調の40%分集中増加\n✦ concentration1\n✦ inlesson2",
        },
        itemplus: {
            desc: "2턴마다 호조 상태일 경우\n✦ 호조의 50%만큼 집중 증가\n✦ concentration1\n✦ genki3\n✦ inlesson2",
            desc_ja: "2ターンごとに、好調状態の場合、\n✦ 好調の50%分集中増加\n✦ concentration1\n✦ genki3\n✦ inlesson2",
        },
        card: {
            name: "ちょちょいのちょい",
            name_kr: "식은 죽 먹기",
            desc: "✦ goodcondition2 \n✦ 이후 3턴 간, 턴 종료 시 param4\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodcondition2 \n✦ 以降3ターンの間、ターン終了時、param4\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ goodcondition2 \n✦ 이후 5턴 간, 턴 종료 시 param4\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodcondition2 \n✦ 以降5ターンの間、ターン終了時、param4\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },




    // 시루베
    {
        id: "ssrmao_shirube", name: "시루베", name_en: "Shirube", name_ja: "標", category: "shirube", osusume: "goodcondition", rarity: "PSSR", plan: "sense", source: "normal", releasedAt: "2026-09-04", jumpTime2: 6.2, youtube_url: "https://youtu.be/TZ7LwdN--FI?si=XeofsQAu7xHTWhvo",
        item: {
            name: "憧れの標",
            name_kr: "동경의 길잡이",
            desc: "액티브 카드 사용 후 호조가 8턴 이상일 경우\n✦ goodcondition4\n✦ use1\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用後、好調が8ターン以上の場合、\n✦ goodcondition4\n✦ use1\n✦ inlesson1",
        },
        itemplus: {
            desc: "액티브 카드 사용 후 호조가 8턴 이상일 경우\n✦ goodcondition5\n✦ use1\n✦ genki5\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用後、好調が8ターン以上の場合、\n✦ goodcondition5\n✦ use1\n✦ genki5\n✦ inlesson1",
        },
        card: {
            name: "受け止める光",
            name_kr: "받아들이는 빛",
            desc: "호조가 8턴 이상일 경우 사용 가능 \n✦ param100\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "好調が8ターン以上の場合、使用可 \n✦ param100\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "호조가 8턴 이상일 경우 사용 가능 \n✦ param140\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "好調が8ターン以上の場合、使用可 \n✦ param140\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrchina_shirube", name: "시루베", name_en: "Shirube", name_ja: "標", category: "shirube", osusume: "motivation", rarity: "PSSR", plan: "logic", source: "normal", releasedAt: "2026-09-04", jumpTime2: 6.2, youtube_url: "https://youtu.be/TZ7LwdN--FI?si=XeofsQAu7xHTWhvo",
        item: {
            name: "可能性の標",
            name_kr: "가능성의 길잡이",
            desc: "남은 턴이 3턴 이내일 때 턴 개시 시\n✦ 원기의 65%만큼 파라미터 상승\n✦ hpreduce2",
            desc_ja: "残り2ターン以内のターン開始時、\n✦ 元気の65%分パラメータ上昇\n✦ hpreduce2",
        },
        itemplus: {
            desc: "남은 턴이 3턴 이내일 때 턴 개시 시\n✦ 원기의 80%만큼 파라미터 상승\n✦ hpreduce2",
            desc_ja: "残り2ターン以内のターン開始時、\n✦ 元気の80%分パラメータ上昇\n✦ hpreduce2",
        },
        card: {
            name: "出発進行ですわ～♪",
            name_kr: "자 출발이에요~♪",
            desc: "✦ genki7\n✦ 의욕이 6이상일 경우 genki5\n✦ 의욕이 9이상일 경우 draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki7\n✦ やる気が6以上の場合、genki5\n✦ やる気が9以上次のターン、draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki7\n✦ 의욕이 6이상일 경우 genki10\n✦ 의욕이 9이상일 경우 draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki7\n✦ やる気が6以上の場合、genki10\n✦ やる気が9以上次のターン、draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrsumika_shirube", name: "시루베", name_en: "Shirube", name_ja: "標", category: "shirube", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "normal", releasedAt: "2026-09-04", jumpTime2: 6.2, youtube_url: "https://youtu.be/TZ7LwdN--FI?si=XeofsQAu7xHTWhvo",
        item: {
            name: "勇気の標",
            name_kr: "용기의 길잡이",
            desc: "카드 사용 시 집중이 13이상일 경우\n✦ use1\n✦ concentration4\n✦ inlesson1",
            desc_ja: "スキルカード使用時、集中が13以上の場合、\n✦ use1\n✦ concentration4\n✦ inlesson1",
        },
        itemplus: {
            desc: "카드 사용 시 집중이 13이상일 경우\n✦ use1\n✦ concentration7\n✦ inlesson1",
            desc_ja: "スキルカード使用時、集中が13以上の場合、\n✦ use1\n✦ concentration7\n✦ inlesson1",
        },
        card: {
            name: "応えたい気持ち",
            name_kr: "부응하고 싶은 마음",
            desc: "✦ param10 (집중 효과 2배 적용)\n✦ concentration5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param10（集中効果を2倍適用）\n✦ concentration5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param20 (집중 효과 2배 적용)\n✦ concentration6\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param20（集中効果を2倍適用）\n✦ concentration6\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrtemari_shirube", name: "시루베", name_en: "Shirube", name_ja: "標", category: "shirube", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "normal", releasedAt: "2026-12-08", jumpTime2: 6.2, youtube_url: "https://youtu.be/TZ7LwdN--FI?si=XeofsQAu7xHTWhvo",
        item: {
            name: "飛翔の標",
            name_kr: "비상의 길잡이",
            desc: "남은 턴이 3턴 이내일 때 턴 개시 후 \n✦ param9\n✦ hpreduce1\n✦ inlesson2",
            desc_ja: "残り3ターン以内のターン開始後、\n✦ param9\n✦ hpreduce1\n✦ inlesson2",
        },
        itemplus: {
            desc: "남은 턴이 3턴 이내일 때 턴 개시 후 \n✦ param9\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "残り3ターン以内のターン開始後、\n✦ param9\n✦ hpreduce1\n✦ inlesson3",
        },
        card: {
            name: "スーパースターの光",
            name_kr: "수퍼스타의 빛",
            desc: "집중이 6이상일 경우 사용 가능\n✦ concentration5\n✦ hprecovery7\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "集中が6以上の場合、使用可\n✦ concentration5\n✦ hprecovery7\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "집중이 6이상일 경우 사용 가능\n✦ concentration7\n✦ hprecovery7\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "集中が6以上の場合、使用可\n✦ concentration7\n✦ hprecovery7\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrrinami_shirube", name: "시루베", name_en: "Shirube", name_ja: "標", category: "shirube", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "normal", releasedAt: "2026-12-08", jumpTime2: 6.1, youtube_url: "https://youtu.be/TZ7LwdN--FI?si=XeofsQAu7xHTWhvo",
        item: {
            name: "幸せの標",
            name_kr: "행복의 길잡이",
            desc: "턴 개시 시 집중이 8이상일 경우\n✦ concentration7\n✦ hpreduce1\n✦ inlesson1",
            desc_ja: "ターン開始時、集中が8以上の場合、\n✦ concentration7\n✦ hpreduce1\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 집중이 8이상일 경우\n✦ concentration9\n✦ hpreduce1\n✦ inlesson1",
            desc_ja: "ターン開始時、集中が8以上の場合、\n✦ concentration9\n✦ hpreduce1\n✦ inlesson1",
        },
        card: {
            name: "私のなりたい姿",
            name_kr: "내가 되고싶은 모습",
            desc: "✦ param10 (2회)\n✦ 집중이 10이상일 경우 param3 (집중효과 2배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param10（2回）\n✦ 集中が10以上の場合、param3（集中効果を2倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param10 (2회)\n✦ 집중이 10이상일 경우 param6 (집중효과 2배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param10（2回）\n✦ 集中が10以上の場合、param6（集中効果を2倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },









    // 페스 (Campus Fes)
    {
        id: "ssrrinami_campusfes", name: "Campus mode!!", osusume: "fullpower", rarity: "PSSR", category: "nia", plan: "anomaly", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", jumpTime2: 8.3, releasedAt: "2025-01-02",
        item: {
            name: "きみが見つけた私",
            name_kr: "너가 찾아준 나",
            desc: "「기분 좋은 오산」 사용 후\n✦ 파라미터 상승량 증가 60% (2턴)\n✦ fullpower10\n✦ hpreduce1\n✦ inlesson1",
            desc_ja: "「嬉しい誤算」使用後、\n✦ パラメータ上昇量増加60%（2ターン）\n✦ fullpower10\n✦ hpreduce1\n✦ inlesson1",
            referimage: ["anomaly-r8"]
        },
        itemplus: {
            desc: "「기분 좋은 오산」 사용 후\n✦ 파라미터 상승량 증가 60% (2턴)\n✦ fullpower15\n✦ hpreduce1\n✦ inlesson1",
            desc_ja: "「嬉しい誤算」使用後、\n✦ パラメータ上昇量増加60%（2ターン）\n✦ fullpower15\n✦ hpreduce1\n✦ inlesson1",
            referimage: ["anomaly-r8"]
        },
        card: {
            name: "アイドルにしてくれた",
            name_kr: "아이돌이 되게 해줬어",
            desc: "전력으로 지침을 변경한 횟수가 1회 이상일 경우 사용가능 \n✦ param20\n✦ 성장 : 전력으로 지침 변경 시 자신의 plusattack1 (최대 4회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "全力になった回数が1回以上の場合、使用可 \n✦ param20\n✦ 成長：全力になった時、自身のplusattack1（4回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "전력으로 지침을 변경한 횟수가 1회 이상일 경우 사용가능 \n✦ param25\n✦ 성장 : 전력으로 지침 변경 시 자신의 plusattack1 (최대 4회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "全力になった回数が1回以上の場合、使用可 \n✦ param25\n✦ 成長：全力になった時、自身のplusattack1（4回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrchina_campusfes", name: "Campus mode!!", osusume: "motivation", rarity: "PSSR", plan: "logic", category: "nia", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", releasedAt: "2025-01-09", jumpTime2: 8.4,
        item: {
            name: "描いた夢へのあゆみ",
            name_kr: "그려운 꿈을 향한 발걸음",
            desc: "「느긋하고 포근한 수다」 사용 시 \n✦ 턴 추가+1\n✦ 원기 1.5배\n✦ hpreduce2\n✦ inlesson1",
            desc_ja: "「ゆるふわおしゃべり」使用時、\n✦ ターン追加+1\n✦ 元気1.5倍\n✦ hpreduce2\n✦ inlesson1",
            referimage: ["logic-r2"]
        },
        itemplus: {
            desc: "「느긋하고 포근한 수다」 사용 시 \n✦ 턴 추가+1\n✦ 원기 1.5배\n✦ inlesson1",
            desc_ja: "「ゆるふわおしゃべり」使用時、\n✦ ターン追加+1\n✦ 元気1.5倍\n✦ inlesson1",
            referimage: ["logic-r2"]
        },
        card: {
            name: "広がり続ける世界",
            name_kr: "계속해 넓어지는 세계",
            desc: "hpreduce3\n✦ motivation4\n✦ 다음 턴 genki5\n✦ 마지막 턴 종료 시 원기의 130%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ motivation4\n✦ 次のターン、genki5\n✦ 最終ターンのターン終了時、元気の130%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce3\n✦ motivation6\n✦ 다음 턴 genki8\n✦ 마지막 턴 종료 시 원기의 130%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ motivation6\n✦ 次のターン、genki8\n✦ 最終ターンのターン終了時、元気の130%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrtsubame_campusfes", name: "Campus mode!!", osusume: "goodcondition", rarity: "PSSR", category: "nia", plan: "sense", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", jumpTime2: 8.5, releasedAt: "2025-12-26",
        item: {
            name: "あの頃憧れたヒーロー",
            name_kr: "그 시절 동경했던 히어로",
            desc: "「출연 계획」 사용 시 \n✦ use1\n✦ 제외패에 있는 「다크 히어로의 탄생」을 손패로 이동\n✦ goodcondition7\n✦ hpreduce3\n✦ inlesson1",
            desc_ja: "「出演計画」使用時、\n✦ use1\n✦ 除外にある「ダークヒーローの誕生」を手札に移動\n✦ goodcondition7\n✦ hpreduce3\n✦ inlesson1",
            referimage: ["sense-sr11"]
        },
        itemplus: {
            desc: "「출연 계획」 사용 시 \n✦ use1\n✦ 제외패에 있는 「다크 히어로의 탄생」을 손패로 이동\n✦ goodcondition9\n✦ inlesson1",
            desc_ja: "「出演計画」使用時、\n✦ use1\n✦ 除外にある「ダークヒーローの誕生」を手札に移動\n✦ goodcondition9\n✦ inlesson1",
            referimage: ["sense-sr11"]
        },
        card: {
            name: "ダークヒーローの誕生",
            name_kr: "다크 히어로의 탄생",
            desc: "startingcard\n✦ 파라미터 상승량 증가 10%\n✦ 마지막 턴 종료 시 param30 (호조 효과 2배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ パラメータ上昇量増加10%\n✦ 最終ターンのターン終了時、param30（好調効果を2倍適用） \n<span style = 'color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "startingcard\n✦ 파라미터 상승량 증가 10%\n✦ 마지막 턴 종료 시 param50 (호조 효과 2배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ パラメータ上昇量増加10%\n✦ 最終ターンのターン終了時、param50（好調効果を2倍適用） \n<span style = 'color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrsena_campusfes", name: "Campus mode!!", osusume: "goodcondition", rarity: "PSSR", category: "nia", plan: "sense", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", jumpTime2: 8.4, releasedAt: "2025-01-02",
        item: {
            name: "いつかの小さな星",
            name_kr: "언젠가의 작은 별",
            desc: "「팬 서비스」 사용 후\n✦ 턴 추가+1\n✦ goodconditionz2\n✦ hpreduce3\n✦ inlesson2",
            desc_ja: "「ファンサ」使用後、\n✦ ターン追加+1\n✦ goodconditionz2\n✦ hpreduce3\n✦ inlesson2",
            referimage: ["sense-r4"]
        },
        itemplus: {
            desc: "「팬 서비스」 사용 후\n✦ 턴 추가+1\n✦ goodconditionz3\n✦ hpreduce2\n✦ inlesson2",
            desc_ja: "「ファンサ」使用後、\n✦ ターン追加+1\n✦ goodconditionz3\n✦ hpreduce2\n✦ inlesson2",
            referimage: ["sense-r4"]
        },
        card: {
            name: "夢はまだ続く",
            name_kr: "꿈은 아직 계속된다",
            desc: "호조 상태일 경우 사용 가능 \n✦ 호조의 100%만큼 파라미터 상승\n✦ goodcondition1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "好調状態の場合、使用可 \n✦ 好調の100%分パラメータ上昇\n✦ goodcondition1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "호조 상태일 경우 사용 가능 \n✦ 호조의 150%만큼 파라미터 상승\n✦ goodcondition3\n✦ use1\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "好調状態の場合、使用可 \n✦ 好調の150%分パラメータ上昇\n✦ goodcondition3\n✦ use1\n <span style='color:#8B8FD8'>nooverlab",
        },
    },
    {
        id: "ssrmisuzu_campusfes", name: "Campus mode!!", osusume: "motivation", rarity: "PSSR", category: "nia", plan: "logic", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", jumpTime2: 8.3, releasedAt: "2025-06-30",
        item: {
            name: "太陽を追い越す歌声",
            name_kr: "태양을 앞지르는 노랫소리",
            desc: "「햇볕 쬐기」 사용 시\n✦ motivation15\n✦ 파라미터 상승량 감소 75% (2턴)\n✦ 3턴 후, 파라미터 상승량 증가 50% (4턴)\n✦ inlesson1",
            desc_ja: "「ひなたぼっこ」使用時、\n✦ motivation15\n✦ パラメータ上昇量減少75%（2ターン）\n✦ 3ターン後、パラメータ上昇量増加50%（4ターン）\n✦ inlesson1",
            referimage: ["logic-sr12"]
        },
        itemplus: {
            desc: "「햇볕 쬐기」 사용 시\n✦ motivation15\n✦ 파라미터 상승량 감소 50% (2턴)\n✦ 3턴 후, 파라미터 상승량 증가 50% (4턴)\n✦ inlesson1",
            desc_ja: "「ひなたぼっこ」使用時、\n✦ motivation15\n✦ パラメータ上昇量減少50%（2ターン）\n✦ 3ターン後、パラメータ上昇量増加50%（4ターン）\n✦ inlesson1",
            referimage: ["logic-sr12"]
        },
        card: {
            name: "憧れのアイドル",
            name_kr: "동경의 아이돌",
            desc: "hpreduce2\n✦ motivation2\n✦ 다음 턴 genki3\n✦ 이후 직접 효과로 원기가 30이상 증가할 경우 원기의 20%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce2\n✦ motivation2\n✦ 次のターン、genki3\n✦ 以降、直接効果で元気が30以上増加後、元気の20%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce2\n✦ motivation3\n✦ 다음 턴 genki3\n✦ 이후 직접 효과로 원기가 30이상 증가할 경우 원기의 30%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce2\n✦ motivation3\n✦ 次のターン、genki3\n✦ 以降、直接効果で元気が30以上増加後、元気の30%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrsaki_campusfes", name: "Campus mode!!", osusume: "goodcondition", rarity: "PSSR", category: "nia", plan: "sense", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", jumpTime2: 8.4, releasedAt: "2024-12-26",
        item: {
            name: "向き合う覚悟",
            name_kr: "마주할 각오",
            desc: "「가벼운 발걸음」 사용 후\n✦ goodcondition1\n✦ use1\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "「軽い足取り」使用後、\n✦ goodcondition1\n✦ use1\n✦ hpreduce1\n✦ inlesson3",
            referimage: ["sense-r1"]
        },
        itemplus: {
            desc: "「가벼운 발걸음」 사용 후\n✦ goodcondition2\n✦ use1\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "「軽い足取り」使用後、\n✦ goodcondition2\n✦ use1\n✦ hpreduce1\n✦ inlesson3",
            referimage: ["sense-r1"]
        },
        card: {
            name: "これまでもこれからも",
            name_kr: "지금까지도 그리고 앞으로도",
            desc: "호조가 4턴 이상일 경우 사용 가능\n✦ param40 (호조 효과 2.5배 적용)\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "好調が4ターン以上の場合、使用可\n✦ param40（好調効果を2.5倍適用）\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "호조가 4턴 이상일 경우 사용 가능\n✦ param55 (호조 효과 3배 적용)\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "好調が4ターン以上の場合、使用可\n✦ param55（好調効果を3倍適用）\n <span style='color:#8B8FD8'>nooverlab",
        },
    },
    {
        id: "ssrtemari_campusfes", name: "Campus mode!!", osusume: "concentration", rarity: "PSSR", category: "nia", plan: "sense", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", jumpTime2: 8.3, releasedAt: "2024-12-26",
        item: {
            name: "太陽を追い越す歌声",
            name_kr: "태양까지 닿는 노랫소리",
            desc: "「기세에 맡겨」 사용 후\n✦ concentration1\n✦ use1\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "「勢い任せ」使用後、\n✦ concentration1\n✦ use1\n✦ hpreduce1\n✦ inlesson3",
            referimage: ["sense-r5"]
        },
        itemplus: {
            desc: "「기세에 맡겨」 사용 후\n✦ concentration2\n✦ use1\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "「勢い任せ」使用後、\n✦ concentration2\n✦ use1\n✦ hpreduce1\n✦ inlesson3",
            referimage: ["sense-r5"]
        },
        card: {
            name: "嫌いな自分にバイバイ",
            name_kr: "싫었던 나 자신에게 바이바이",
            desc: "✦ concentration5\n✦ 마지막 턴 종료 시 param15 (집중 효과 2.5배 적용)\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ concentration5\n✦ 最終ターンのターン終了時、param15（集中効果を2.5倍適用）\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "✦ concentration7\n✦ 마지막 턴 종료 시 param15 (집중 효과 2.5배 적용)\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ concentration7\n✦ 最終ターンのターン終了時、param15（集中効果を2.5倍適用）\n <span style='color:#8B8FD8'>nooverlab",
        },
    },
    {
        id: "ssrkotone_campusfes", name: "Campus mode!!", osusume: "goodimpression", rarity: "PSSR", category: "nia", plan: "logic", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", jumpTime2: 8.3, releasedAt: "2024-12-26",
        item: {
            name: "あたしだけの一番星",
            name_kr: "나만의 첫 번째 별",
            desc: "「추억으로 짓는 웃음」 사용 후\n✦ goodimpression2\n✦ use1\n✦ hpreduce2\n✦ inlesson3",
            desc_ja: "「思い出し笑い」使用後、\n✦ goodimpression2\n✦ use1\n✦ hpreduce2\n✦ inlesson3",
            referimage: ["logic-r9"]
        },
        itemplus: {
            desc: "「추억으로 짓는 웃음」 사용 후\n✦ goodimpression3\n✦ use1\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "「思い出し笑い」使用後、\n✦ goodimpression3\n✦ use1\n✦ hpreduce1\n✦ inlesson3",
            referimage: ["logic-r9"]
        },
        card: {
            name: "自慢のお姉ちゃんだぞ",
            name_kr: "자랑스러운 언니라고",
            desc: "✦ 이후 남은 턴이 3턴 이내일 때 턴 종료 시, 호인상의 140%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 以降、残り3ターン以内のターン終了時、好印象の140%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 이후 남은 턴이 3턴 이내일 때 턴 종료 시, 호인상의 180%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 以降、残り3ターン以内のターン終了時、好印象の180%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrmao_campusfes", name: "Campus mode!!", osusume: "enthusiasm", rarity: "PSSR", plan: "anomaly", category: "nia", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", jumpTime2: 8.3, releasedAt: "2025-01-02",
        item: {
            name: "ボクの一部",
            name_kr: "나의 일부",
            desc: "「스타라이트」 사용 시 온존일 경우\n✦ draw1\n✦ 소비체력 감소 1턴\n✦ 「스타라이트」의 파라미터 값 증가+10\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "「スターライト」使用時、温存の場合、\n✦ draw1\n✦ 消費体力減少1ターン\n✦ 「スターライト」のパラメータ値増加+10\n✦ hpreduce1\n✦ inlesson3",
            referimage: ["anomaly-r2"]
        },
        itemplus: {
            desc: "「스타라이트」 사용 시 온존일 경우\n✦ draw2\n✦ 소비체력 감소 1턴\n✦ 「스타라이트」의 파라미터 값 증가+10\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "「スターライト」使用時、温存の場合、\n✦ draw2\n✦ 消費体力減少1ターン\n✦ 「スターライト」のパラメータ値増加+10\n✦ hpreduce1\n✦ inlesson3",
            referimage: ["anomaly-r2"]
        },
        card: {
            name: "手にした答え",
            name_kr: "손에 얻은 대답",
            desc: "✦ 「스타라이트」의 plusattack1 \n✦ 덱 혹은 버림패에 있는 「스타라이트+」 1장을 손패로 이동\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 「スターライト」のplusattack1 \n✦ 山札か捨札にある「スターライト+」1枚を手札に移動\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 온존 2단계로 지침 변경\n✦ 「스타라이트」의 plusattack1 \n✦ 덱 혹은 버림패에 있는 「스타라이트+」 1장을 손패로 이동\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 温存2段階目に変更\n✦ 「スターライト」のplusattack1 \n✦ 山札か捨札にある「スターライト+」1枚を手札に移動\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrlilja_campusfes", name: "Campus mode!!", osusume: "concentration", rarity: "PSSR", category: "nia", plan: "sense", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", jumpTime2: 9.1, releasedAt: "2025-01-16",
        item: {
            name: "いつか見た夢",
            name_kr: "언젠가 보았던 꿈",
            desc: "「준비 운동」 사용 후\n✦ concentration1\n✦ hpreduce3\n✦ 이후 3턴 간, 턴 개시 시 concentration3\n✦ inlesson2",
            desc_ja: "「準備運動」使用後、\n✦ concentration1\n✦ hpreduce3\n✦ 以降の3ターンの間、ターン開始時、concentration3\n✦ inlesson2",
            referimage: ["sense-r3"]
        },
        itemplus: {
            desc: "「준비 운동」 사용 후\n✦ concentration1\n✦ hpreduce1\n✦ 이후 3턴 간, 턴 개시 시 concentration3\n✦ inlesson2",
            desc_ja: "「準備運動」使用後、\n✦ concentration1\n✦ hpreduce1\n✦ 以降の3ターンの間、ターン開始時、concentration3\n✦ inlesson2",
            referimage: ["sense-r3"]
        },
        card: {
            name: "いつか見た景色",
            name_kr: "언젠가 보았던 경치",
            desc: "집중이 6이상일 경우 사용 가능 \n✦ 집중 1.3배\n✦ 다음 턴 param9 (3회・집중 효과 1.5배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "集中が6以上の場合、使用可 \n✦ 集中1.3倍\n✦ 次のターン、param9（3回・集中効果を1.5倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "집중이 6이상일 경우 사용 가능 \n✦ 집중 1.5배\n✦ 다음 턴 param9 (3회・집중 효과 1.5배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "集中が6以上の場合、使用可 \n✦ 集中1.5倍\n✦ 次のターン、param9（3回・集中効果を1.5倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrsumika_campusfes", name: "Campus mode!!", osusume: "goodimpression", rarity: "PSSR", category: "nia", plan: "logic", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", jumpTime2: 8.3, releasedAt: "2025-01-16",
        item: {
            name: "翼",
            name_kr: "날개",
            desc: "「리스타트」 사용 후 원기가 7이상인 경우\n✦ 호인상 1.5배\n✦ 다음 턴 제외에 있는 「다시 날아오르다」를 손패로 이동\n✦ hpreduce2\n✦ inlesson2",
            desc_ja: "「リスタート」使用時、元気が7以上の場合、\n✦ 好印象1.5倍\n✦ 次のターン、除外にある「また、飛べる」を手札に移動\n✦ hpreduce2\n✦ inlesson2",
            referimage: ["logic-r6"]
        },
        itemplus: {
            desc: "「리스타트」 사용 후 원기가 7이상인 경우\n✦ 호인상 1.5배\n✦ 다음 턴 제외에 있는 「다시 날아오르다」를 손패로 이동\n✦ inlesson2",
            desc_ja: "「リスタート」使用時、元気が7以上の場合、\n✦ 好印象1.5倍\n✦ 次のターン、除外にある「また、飛べる」を手札に移動\n✦ inlesson2",
            referimage: ["logic-r6"]
        },
        card: {
            name: "また、飛べる",
            name_kr: "다시 날아오르다",
            desc: "✦ genki1\n✦ goodimpression3\n use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki1\n✦ goodimpression3\n use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki2\n✦ goodimpression5\n use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki2\n✦ goodimpression5\n use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrhiro_campusfes", name: "Campus mode!!", osusume: "motivation", rarity: "PSSR", category: "nia", plan: "logic", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", jumpTime2: 8.3, releasedAt: "2025-01-09",
        item: {
            name: "選びとった熱",
            name_kr: "스스로 선택한 열정",
            desc: "「에이에이오」 사용 시、morehp50\n✦ motivation2\n✦ use1\n✦ 최대체력의 15%만큼 체력 소비\n✦ inlesson5",
            desc_ja: "「えいえいおー」使用時、morehp50\n✦ motivation2\n✦ use1\n✦ 最大体力の15%分体力消費\n✦ inlesson5",
            referimage: ["logic-r7"]
        },
        itemplus: {
            desc: "「에이에이오」 사용 시、morehp50\n✦ motivation3\n✦ use1\n✦ 최대체력의 15%만큼 체력 소비\n✦ inlesson5",
            desc_ja: "「えいえいおー」使用時、morehp50\n✦ motivation3\n✦ use1\n✦ 最大体力の15%分体力消費\n✦ inlesson5",
            referimage: ["logic-r7"]
        },
        card: {
            name: "エウレカ！",
            name_kr: "유레카!",
            desc: "✦ use1\n✦ 이후 턴 개시 시 lesshp50 원기의 30%만큼 파라미터 상승・최대체력의 5%만큼 체력 회복\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ use1\n✦ 以降、ターン開始時、lesshp50元気の30%分パラメータ上昇・最大体力の5%分体力回復\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ use1\n✦ 이후 턴 개시 시 lesshp50 원기의 40%만큼 파라미터 상승・최대체력의 10%만큼 체력 회복\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ use1\n✦ 以降、ターン開始時、lesshp50元気の40%分パラメータ上昇・最大体力の10%分体力回復\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrume_campusfes", name: "Campus mode!!", osusume: "fullpower", rarity: "PSSR", category: "nia", plan: "anomaly", source: "limited_f", youtube_url: "https://youtu.be/l1T_2zCHTk0?si=m_wD7y2f5s_Jj1vl", releasedAt: "2025-01-09",
        item: {
            name: "叶える覚悟",
            name_kr: "이루겠다는 각오",
            desc: "「저스트 어필」 사용 후 보류에 있는 카드가 1장 이상일 시\n✦ 온존으로 지침 변경\n✦ fullpower2\n✦ 보류에 있는 카드의 plusattack1・코스트 수치 증가+2\n✦ inlesson1",
            desc_ja: "「ジャストアピール」使用後、保留にあるスキルカードが1枚以上の場合、\n✦ 温存に変更\n✦ fullpower2\n✦ 保留にあるスキルカードのplusattack1・コスト値増加+2\n✦ inlesson1",
            referimage: ["anomaly-r1"]
        },
        itemplus: {
            desc: "「저스트 어필」 사용 후 보류에 있는 카드가 1장 이상일 시\n✦ 온존 2단계로 지침 변경\n✦ fullpower4\n✦ 보류에 있는 카드의 plusattack1・코스트 수치 증가+1\n✦ inlesson1",
            desc_ja: "「ジャストアピール」使用後、保留にあるスキルカードが1枚以上の場合、\n✦ 温存2段階目に変更\n✦ fullpower4\n✦ 保留にあるスキルカードのplusattack1・コスト値増加+1\n✦ inlesson1",
            referimage: ["anomaly-r1"]
        },
        card: {
            name: "新たなステージ",
            name_kr: "새로운 스테이지",
            desc: "✦ 덱 혹은 버림패에 있는 카드를 선택해 보류로 이동\n✦ fullpower1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ 山札か捨札にあるスキルカードを選択し、保留に移動 \n✦ fullpower1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "✦ 덱 혹은 버림패에 있는 카드를 선택해 보류로 이동\n✦ fullpower2\n✦ use1\n✦ 보류에 있는 카드의 파라미터 값 증가+5\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ 山札か捨札にあるスキルカードを選択し、保留に移動 \n✦ fullpower2\n✦ use1\n✦ 保留にあるスキルカードのパラメータ値増加+5\n <span style='color:#8B8FD8'>nooverlab",
        },
    },
    {
        id: "ssrtemari_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "motivation", rarity: "PSSR", youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", jumpTime2: 7.5, plan: "logic", source: "limited_f", releasedAt: "2026-05-16",
        item: {
            name: "太陽を超える輝き",
            name_kr: "태양을 넘은 반짝임",
            desc: "마지막 턴 개시 시\n✦ 레슨 중 소비한 원기의 75%만큼 원기 증가\n✦ draw2\n✦ hpreduce3\n✦ inlesson1",
            desc_ja: "最終ターンのターン開始時、\n✦ レッスン中に消費した元気の75%分元気増加\n✦ draw2\n✦ hpreduce3\n✦ inlesson1",
        },
        itemplus: {
            desc: "마지막 턴 개시 시\n✦ 레슨 중 소비한 원기의 75%만큼 원기 증가\n✦ draw2\n✦ hpreduce1\n✦ inlesson1",
            desc_ja: "最終ターンのターン開始時、\n✦ レッスン中に消費した元気の75%分元気増加\n✦ draw2\n✦ hpreduce1\n✦ inlesson1",
        },
        card: {
            name: "クールすぎるアイドル",
            name_kr: "너무 쿨한 아이돌",
            desc: "✦ motivation4\n✦ 「타오르는 푸른 불꽃」을 덱의 맨 앞으로 이동\n소비체력 증가 1턴\n✦ 재연 : 「타오르는 푸른 불꽃」을 사용 후 자신을 재사용 (최대 2회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ motivation4\n✦ 燃え盛る青い炎」を山札の上に移動\n消費体力増加1ターン\n✦ 再演 : 「燃え盛る青い炎」使用後、自身を再使用（2回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>	nooverlab limit1",
        },
        cardplus: {
            desc: "✦ motivation5\n✦ 「타오르는 푸른 불꽃」을 덱의 맨 앞으로 이동\n소비체력 증가 1턴\n✦ 재연 : 「타오르는 푸른 불꽃」을 사용 후 자신을 재사용 (최대 2회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ motivation5\n✦ 「燃え盛る青い炎」を山札の上に移動\n消費体力増加1ターン\n✦ 再演 : 「燃え盛る青い炎」使用後、自身を再使用（2回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>	nooverlab limit1",
        },
        cardsecond: {
            name: "燃え盛る青い炎",
            name_kr: "타오르는 푸른 불꽃",
            desc: "✦ genki15\n✦ motivation5\n✦ 마지막 턴 종료 시 원기의 150%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki15\n✦ motivation5\n✦ 最終ターンのターン終了時、元気の150%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardsecondplus: {
            desc: "✦ genki27\n✦ motivation5\n✦ 마지막 턴 종료 시 원기의 150%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki27\n✦ motivation5\n✦ 最終ターンのターン終了時、元気の150%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrrinami_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "goodcondition", rarity: "PSSR", youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", jumpTime2: 7.6, plan: "sense", source: "limited_f", releasedAt: "2026-05-16",
        item: {
            name: "憧れ続けた輝き",
            name_kr: "계속 동경해왔던 반짝임",
            desc: "호조가 8턴 이상인 경우 호조 카드를 4회 사용할 때마다\n✦ goodconditionz1\n✦ use1\n✦ draw1\n✦ hpreduce1\n✦ inlesson5",
            desc_ja: "好調が8ターン以上の場合、好調効果のスキルカードを4回使用するごとに、\n✦ goodconditionz1\n✦ use1\n✦ draw1\n✦ hpreduce1\n✦ inlesson5",
        },
        itemplus: {
            desc: "호조가 6턴 이상인 경우 호조 카드를 4회 사용할 때마다\n✦ goodconditionz1\n✦ use1\n✦ draw1\n✦ inlesson5",
            desc_ja: "好調が6ターン以上の場合、好調効果のスキルカードを4回使用するごとに、\n✦ goodconditionz1\n✦ use1\n✦ draw1\n✦ inlesson5",
        },
        card: {
            name: "お姉さんの感覚",
            name_kr: "누나의 감각",
            desc: "hpreduce6\n호조가 4턴 이상인 경우\n✦ goodcondition4\n✦ 최대체력의 10%만큼 체력 회복\n✦ 재연 : 카드 사용 후 손패에 「자연스러움의 매력」이 1장 이상일 경우 자신을 재사용 (최대 4회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce6\n好調が4ターン以上の場合、使用可\n✦ goodcondition4\n✦ 最大体力の10%分体力回復\n✦ 再演：スキルカード使用後、手札にある「自然体の魅力」が1枚以上の場合、自身を再使用（4回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce6\n호조가 4턴 이상인 경우\n✦ goodcondition6\n✦ 최대체력의 10%만큼 체력 회복\n✦ 재연 : 카드 사용 후 손패에 「자연스러움의 매력」이 1장 이상일 경우 자신을 재사용 (최대 4회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce6\n好調が4ターン以上の場合、使用可\n✦ goodcondition6\n✦ 最大体力の10%分体力回復\n✦ 再演：スキルカード使用後、手札にある「自然体の魅力」が1枚以上の場合、自身を再使用（4回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>	nooverlab limit1",
        },
        cardsecond: {
            name: "自然体の魅力",
            name_kr: "자연스러움의 매력",
            desc: "conreduce5\n호조가 12턴 이상일 경우 사용 가능\n✦ 최대체력의 10%만큼 체력 회복\n✦ 현재 체력의 800% 만큼 파라미터 상승\n✦ 파라미터+2 (레슨 중 사용한 카드 1장마다 파라미터 상승량+9)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "conreduce5\n好調が12ターン以上の場合、使用可\n✦ 最大体力の10%分体力回復\n✦ 体力の800%分パラメータ上昇\nパラメータ+2（レッスン中に使用したカード1枚につき、パラメータ上昇量+9）\n <span style='color:#8B8FD8'>	nooverlab limit1",
        },
        cardsecondplus: {
            desc: "conreduce5\n호조가 12턴 이상일 경우 사용 가능\n✦ 최대체력의 20%만큼 체력 회복\n✦ 현재 체력의 1000% 만큼 파라미터 상승\n✦ 파라미터+2 (레슨 중 사용한 카드 1장마다 파라미터 상승량+14)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "conreduce5\n好調が12ターン以上の場合、使用可\n✦ 最大体力の20%分体力回復\n✦ 体力の1000%分パラメータ上昇\nパラメータ+2（レッスン中に使用したカード1枚につき、パラメータ上昇量+14）\n <span style='color:#8B8FD8'>　nooverlab limit1",
        }
    },
    {
        id: "ssrhiro_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "concentration", rarity: "PSSR", youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", plan: "sense", jumpTime2: 8.3, source: "limited_f", releasedAt: "2026-05-26",
        item: {
            name: "すべてを賭けた輝き",
            name_kr: "모든 것을 건 반짝임",
            desc: "아이돌 고유 카드 사용 후 morehp80\n✦ 소비체력 절감 1\n✦ use1\n✦ hpreduce2\n✦ inlesson3",
            desc_ja: "アイドル固有スキルカード使用後、morehp80\n✦ 消費体力削減1\n✦ use1\n✦ hpreduce2\n✦ inlesson3",
        },
        itemplus: {
            desc: "아이돌 고유 카드 사용 후 morehp80\n✦ 소비체력 절감 1\n✦ genki1\n✦ use1\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "アイドル固有スキルカード使用後、morehp80\n✦ 消費体力削減1\n✦ genki1\n✦ use1\n✦ hpreduce1\n✦ inlesson3",
        },
        card: {
            name: "わたしだけの思い出",
            name_kr: "나만의 추억",
            desc: "hpreduce5\nstartingcard\n✦ draw1\n✦ 집중강화 5%\n✦ 이후 2턴 간, 턴 종료 시 concentration2\n✦ 재연 : 2턴마다 morehp80 자신을 재사용 (최대 2회・턴 내 1회 제한)\n <span style='color:#8B8FD8'> nooverlab limit1",
            desc_ja: "hpreduce5\nstartingcard\n✦ draw1\n✦ 集中強化5%\n✦ 以降の2ターンの間、ターン終了時、concentration2\n✦ 再演：2ターンごとに、morehp80自身を再使用（2回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>　nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce3\nstartingcard\n✦ draw1\n✦ 집중강화 5%\n✦ 이후 2턴 간, 턴 종료 시 concentration2\n✦ 재연 : 2턴마다 morehp80 자신을 재사용 (최대 2회・턴 내 1회 제한)\n <span style='color:#8B8FD8'> nooverlab limit1",
            desc_ja: "hpreduce3\nstartingcard\n✦ draw1\n✦ 集中強化5%\n✦ 以降の2ターンの間、ターン終了時、concentration2\n✦ 再演：2ターンごとに、morehp80自身を再使用（2回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>　nooverlab limit1",
        },
        cardsecond: {
            name: "あなたがくれた夢",
            name_kr: "너가 주었던 꿈",
            desc: "hpreduce7\nstartingcard\n✦ 최대체력의 20%만큼 체력 회복\n✦ 집중 증가량 추가+2\nmorehp80 use1\n <span style='color:#8B8FD8'> nooverlab",
            desc_ja: "hpreduce7\nstartingcard\n✦ 最大体力の20%分体力回復\n✦ 集中増加量追加+2\nmorehp80use1\n <span style='color:#8B8FD8'>	nooverlab",
        },
        cardsecondplus: {
            desc: "hpreduce4\nstartingcard\n✦ 최대체력의 20%만큼 체력 회복\n✦ 집중 증가량 추가+2\nmorehp80 use1\n <span style='color:#8B8FD8'> nooverlab",
            desc_ja: "hpreduce4\nstartingcard\n✦ 最大体力の20%分体力回復\n✦ 集中増加量追加+2\nmorehp80スキルカード使用数追加+1\n <span style='color:#8B8FD8'>	nooverlab",
        }
    },
    {
        id: "ssrlilja_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "motivation", rarity: "PSSR", youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", plan: "logic", jumpTime2: 7.6, source: "limited_f", releasedAt: "2026-06-05",
        item: {
            name: "強い意志の輝き",
            name_kr: "강한 의지의 반짝임",
            desc: "직접 효과로 의욕이 5회 증가 시\n✦ genki10 (의욕 효과 2배 적용)\n✦ hpreduce1\n✦ inlesson2",
            desc_ja: "直接効果でやる気が5回増加時、\n✦ genki10（やる気効果を2倍適用）\n✦ hpreduce1\n✦ inlesson2",
        },
        itemplus: {
            desc: "직접 효과로 의욕이 5회 증가 시\n✦ genki15 (의욕 효과 2배 적용)\n✦ inlesson2",
            desc_ja: "直接効果でやる気が5回増加時、\n✦ genki15（やる気効果を2倍適用）\n✦ inlesson2",
        },
        card: {
            name: "わたしを支える言葉",
            name_kr: "나를 지탱해주는 말",
            desc: "✦ motivation3\n✦ 의욕 증가량 추가+1 (2턴)\n✦ 다음 턴 draw1\n✦ 재연 : 직접 효과로 의욕이 5회 증가할 경우 자신을 재사용 (최대 2회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ motivation3\n✦ やる気増加量追加+1（2ターン）\n✦ 次のターン、draw1\n✦ 再演：直接効果でやる気が5回増加時、自身を再使用（2回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ motivation3\n✦ 의욕 증가량 추가+1 (2턴)\n✦ 다음 턴 draw1\n✦ 재연 : 직접 효과로 의욕이 5회 증가할 경우 자신을 재사용 (최대 2회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ motivation3\n✦ やる気増加量追加+1（2ターン）\n✦ 次のターン、draw1\n✦ 再演：直接効果でやる気が5回増加時、自身を再使用（2回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardsecond: {
            name: "理想に手が届く日まで",
            name_kr: "이상에 손이 닿을 날까지",
            desc: "✦ motivation1\n✦ use1\n이동 시 효과 : 해당 카드가 손패에 들어온 경우 \n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ motivation1\n✦ use1\n移動時効果：手札に移動した時、\n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardsecondplus: {
            desc: "✦ motivation3\n✦ use1\n이동 시 효과 : 해당 카드가 손패에 들어온 경우 \n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ motivation3\n✦ use1\n移動時効果：手札に移動した時、\n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab",
        }
    },
    {
        id: "ssrsaki_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "enthusiasm", rarity: "PSSR", jumpTime2: 7.6, youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", plan: "anomaly", jumpTime2: 7.6, source: "limited_f", releasedAt: "2026-07-21",
        item: {
            name: "不屈の輝き",
            name_kr: "불굴의 반짝임",
            desc: "「손을 뻗은 앞에는」를 사용 후 온존으로 지침 변경한 횟수가 2회 이상일 경우\n✦ 「손을 뻗은 앞에는」의 파라미터 값+100\n✦ 다음 턴 draw1\n✦ hpreduce3\n✦ inlesson2",
            desc_ja: "「手を伸ばした先に」使用後、温存になった回数が2回以上の場合、\n✦ 「手を伸ばした先に」のパラメータ値増加+100\n✦ 次のターン、draw1\n✦ hpreduce3\n✦ inlesson2",
        },
        itemplus: {
            desc: "「손을 뻗은 앞에는」를 사용 후 온존으로 지침 변경한 횟수가 2회 이상일 경우\n✦ 「손을 뻗은 앞에는」의 파라미터 값+100\n✦ 다음 턴 draw1\n✦ inlesson2",
            desc_ja: "「手を伸ばした先に」使用後、温存になった回数が2回以上の場合、\n✦ 「手を伸ばした先に」のパラメータ値増加+100\n✦ 次のターン、draw1\n✦ inlesson2",
        },
        card: {
            name: "手を伸ばした先に",
            name_kr: "손을 뻗은 앞에는",
            desc: "온존으로 지침 변경한 횟수가 2회 이상일 경우 사용 가능 \n✦ param1 (열의 효과 2배 적용)\n✦ genki1\n✦ 지침이 강기일 경우 온존으로 지침 변경\n✦ 재연 : 남은 턴이 3턴 이내일 때 턴 종료 시 자신을 재사용 (최대 3회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "温存になった回数が2回以上の場合、使用可\n✦ param1（熱意効果を2倍適用）\n✦ genki1\n✦ 強気の場合、温存に変更\n✦ 再演：残り3ターン以内のターン終了時、自身を再使用（3回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "온존으로 지침 변경한 횟수가 2회 이상일 경우 사용 가능 \n✦ param1 (열의 효과 2배 적용)\n✦ genki1\n✦ 지침이 강기일 경우 온존 2단계로 지침 변경\n✦ 재연 : 남은 턴이 3턴 이내일 때 턴 종료 시 자신을 재사용 (최대 3회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "温存になった回数が2回以上の場合、使用可\n✦ param1（熱意効果を2倍適用）\n✦ genki1\n✦ 強気の場合、温存2段階目に変更\n✦ 再演：残り3ターン以内のターン終了時、自身を再使用（3回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardsecond: {
            name: "わたしの人生を込めて",
            name_kr: "내 인생을 담아",
            desc: "✦ 강기로 지침 변경\n✦ 「손을 뻗은 앞에는」의 원기 수치 증가+5・파라미터 상승 횟수 증가+2\n✦ 다음 턴 온존으로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ 「手を伸ばした先に」の元気値増加+5・パラメータ上昇回数増加+2\n✦ 次のターン、温存に変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardsecondplus: {
            desc: "✦ 강기로 지침 변경\n✦ 「손을 뻗은 앞에는」의 원기 수치 증가+5・파라미터 상승 횟수 증가+2\n✦ 다음 턴 온존으로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ 「手を伸ばした先に」の元気値増加+5・パラメータ上昇回数増加+2\n✦ 次のターン、温存に変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrsena_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "goodimpression", rarity: "PSSR", youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", plan: "logic", jumpTime2: 8.2, source: "limited_f", releasedAt: "2026-09-10",
        item: {
            name: "頂点の輝き",
            name_kr: "정점의 반짝임",
            desc: "마지막 턴 개시 후 \n✦ goodimpression5\n✦ 턴 추가+1\n✦ 호인상 소비 6\n✦ inlesson2",
            desc_ja: "最終ターンのターン開始後、\n✦ goodimpression5\n✦ ターン追加+1\n✦ 好印象消費6\n✦ inlesson2",
        },
        itemplus: {
            desc: "마지막 턴 개시 후 \n✦ goodimpression5\n✦ 턴 추가+1\n✦ hprecovery1\n✦ 호인상 소비 6\n✦ inlesson2",
            desc_ja: "最終ターンのターン開始後、\n✦ goodimpression5\n✦ ターン追加+1\n✦ hprecovery1\n✦ 好印象消費6\n✦ inlesson2",
        },
        card: {
            name: "光り輝く道しるべ",
            name_kr: "환하게 빛나는 길잡이",
            desc: "호인상 소비 5\n✦ goodimpression3\n✦ motivation1\n✦ use1\n✦ 재연 : 마지막 턴 개시 후 자신을 재사용 (최대 3회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "好印象消費5\n✦ goodimpression3\n✦ motivation1\n✦ use1\n✦ 再演：最終ターンのターン開始後、自身を再使用（3回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "호인상 소비 5\n✦ goodimpression4\n✦ motivation3\n✦ use1\n✦ 재연 : 마지막 턴 개시 후 자신을 재사용 (최대 3회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "好印象消費5\n✦ goodimpression4\n✦ motivation3\n✦ use1\n✦ 再演：最終ターンのターン開始後、自身を再使用（3回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardsecond: {
            name: "先へ進む姿",
            name_kr: "앞으로 나아가는 모습",
            desc: "호인상 소비 4\n✦ 레슨 중 소비한 호인상의 85%만큼 호인상 증가\n✦ 호인상의 180%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "好印象消費4\n✦ レッスン中に消費した好印象の85%分好印象増加\n✦ 好印象の180%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardsecondplus: {
            desc: "호인상 소비 4\n✦ 레슨 중 소비한 호인상의 85%만큼 호인상 증가\n✦ 호인상의 270%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "好印象消費4\n✦ レッスン中に消費した好印象の85%分好印象増加\n✦ 好印象の270%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        }
    },
    {
        id: "ssrtsubame_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "enthusiasm", rarity: "PSSR", youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", plan: "anomaly", jumpTime2: 8.9, source: "limited_f", releasedAt: "2026-10-28",
        item: {
            name: "ヒーローの輝き",
            name_kr: "히어로의 반짝임",
            desc: "턴 개시 후 레슨 중 얻은 누계 전력치가 10이상일 경우\n✦ genki4\n✦ 파라미터 상승량 증가 25%\n✦ 덱 혹은 버림패에 있는 「결과로서의 지금」 1장을 손패로 이동\n✦ inlesson1",
            desc_ja: "ターン開始後、このレッスン中の累計全力値が10以上の場合、\n✦ genki4\n✦ パラメータ上昇量増加25%\n✦ 山札か捨札にある「結果としての今」1枚を手札に移動\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 후 레슨 중 얻은 누계 전력치가 10이상일 경우\n✦ genki11\n✦ 파라미터 상승량 증가 25%\n✦ 덱 혹은 버림패에 있는 「결과로서의 지금」 1장을 손패로 이동\n✦ inlesson1",
            desc_ja: "ターン開始後、このレッスン中の累計全力値が10以上の場合、\n✦ genki11\n✦ パラメータ上昇量増加25%\n✦ 山札か捨札にある「結果としての今」1枚を手札に移動\n✦ inlesson1",
        },
        card: {
            name: "結果としての今",
            name_kr: "결과로서의 지금",
            desc: "전력치 소비 2\n 레슨 중 얻은 누계 전력치가 10이상일 경우 사용 가능\n✦ hprecovery4\n✦ 현재 턴 종료 시 열의 연장 (1턴)\n✦ 재연 : 턴 개시 후 자신을 재사용 (최대 1회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "全力値消費2\n このレッスン中の累計全力値が10以上の場合、使用可\n✦ hprecovery4\n✦ このターンのターン終了時、熱意延長（1ターン）\n✦ 再演：ターン開始後、自身を再使用（1回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "전력치 소비 2\n 레슨 중 얻은 누계 전력치가 10이상일 경우 사용 가능\n✦ hprecovery7\n✦ 현재 턴 종료 시 열의 연장 (1턴)\n✦ 재연 : 턴 개시 후 자신을 재사용 (최대 1회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "全力値消費2\n このレッスン中の累計全力値が10以上の場合、使用可\n✦ hprecovery7\n✦ このターンのターン終了時、熱意延長（1ターン）\n✦ 再演：ターン開始後、自身を再使用（1回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardsecond: {
            name: "ファンが望むこと",
            name_kr: "팬이 바라는 것",
            desc: "hpreduce7\n startingcard \n✦ 온존으로 지침 변경\n✦ 이후 직접 효과로 지침을 강기로 변경할 시 fullpower2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce7\n startingcard \n✦ 温存に変更\n✦ 以降、直接効果で強気になった時、fullpower2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardsecondplus: {
            desc: "hpreduce4\n startingcard \n✦ 온존으로 지침 변경\n✦ 이후 직접 효과로 지침을 강기로 변경할 시 fullpower2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\n startingcard \n✦ 温存に変更\n✦ 以降、直接効果で強気になった時、fullpower2\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrchina_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "fullpower", rarity: "PSSR", youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", plan: "anomaly", jumpTime2: 8.1, source: "limited_f", releasedAt: "2026-11-06",
        item: {
            name: "夢見る輝き",
            name_kr: "꿈을 품은 반짝임",
            desc: "「조금씩 나아가는 발걸음」 사용 후\n✦ 제외에 있는 「조금씩 나아가는 발걸음」 1장을 덱의 맨 위로 이동\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "「わずかずつの歩み」使用後、\n✦ 除外にある「わずかずつの歩み」1枚を山札の一番上に移動\n✦ hpreduce1\n✦ inlesson3",
        },
        itemplus: {
            desc: "「조금씩 나아가는 발걸음」 사용 후\n✦ 제외에 있는 「조금씩 나아가는 발걸음」 1장을 덱의 맨 위로 이동\n✦ genki2\n✦ inlesson3",
            desc_ja: "「わずかずつの歩み」使用後、\n✦ 除外にある「わずかずつの歩み」1枚を山札の一番上に移動\n✦ genki2\n✦ inlesson3",
        },
        card: {
            name: "なにかを続ける尊さ",
            name_kr: "꾸준히 이어가는 숭고함",
            desc: "✦ fullpower1 \n✦ use1\n✦ 재연 : 지침이 전력일 경우 한 턴 내에 카드를 2회 사용할 시 자신을 재사용 (최대 3회・턴 내 1회 제한)\n<span style = 'color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ fullpower1 \n✦ use1\n✦ 再演：全力の場合、ターン内にスキルカードを2回使用するごとに、自身を再使用（3回まで・ターン内1回まで）\n<span style = 'color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ fullpower2 \n✦ use1\n✦ 재연 : 지침이 전력일 경우 한 턴 내에 카드를 2회 사용할 시 자신을 재사용 (최대 3회・턴 내 1회 제한)\n<span style = 'color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ fullpower2 \n✦ use1\n✦ 再演：全力の場合、ターン内にスキルカードを2回使用するごとに、自身を再使用（3回まで・ターン内1回まで）\n<span style = 'color:#8B8FD8'>nooverlab limit1",
        },
        cardsecond: {
            name: "わずかずつの歩み",
            name_kr: "조금씩 나아가는 발걸음",
            desc: "hpreduce8\n✦ 보류에 있는 카드를 손패로 이동\n✦ use3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce8\n✦ 保留にあるスキルカードを手札に移動\n✦ use3\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardsecondplus: {
            desc: "hpreduce5\n✦ genki1\n✦ 보류에 있는 카드를 손패로 이동\n✦ use3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce5\n✦ genki1\n✦ 保留にあるスキルカードを手札に移動\n✦ use3\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrmisuzu_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "goodimpression", rarity: "PSSR", youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", plan: "logic", jumpTime2: 8.1, source: "limited_f", releasedAt: "2026-11-06",
        item: {
            name: "星々を統べる輝き",
            name_kr: "별들을 거느리는 반짝임",
            desc: "직접 효과로 호인상이 4회 증가 시\n✦ 호인상 추가 발동+1 (2턴)\n✦ 호인상 강화+10% (2턴)\n✦ hpreduce1",
            desc_ja: "直接効果で好印象が4回増加時、\n✦ 好印象追加発動+1（2ターン）\n✦ 好印象強化+10%（2ターン）\n✦ hpreduce1",
        },
        itemplus: {
            desc: "직접 효과로 호인상이 4회 증가 시\n✦ 호인상 추가 발동+1 (2턴)\n✦ 호인상 강화+10% (2턴)",
            desc_ja: "直接効果で好印象が4回増加時、\n✦ 好印象追加発動+1（2ターン）\n✦ 好印象強化+10%（2ターン）",
        },
        card: {
            name: "ありのままのわたし",
            name_kr: "있는 그대로의 나",
            desc: "✦genki3\n✦ 호인상 강화+50%\n✦ 재연 : 직접 효과로 호인상이 3회 증가 시 자신을 재사용 (최대 2회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦genki3\n✦ 好印象強化+50%\n✦ 再演：直接効果で好印象が3回増加時、自身を再使用（2回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦genki4\n✦ 호인상 강화+50%\n✦ 재연 : 직접 효과로 호인상이 3회 증가 시 자신을 재사용 (최대 2회・턴 내 1회 제한)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦genki4\n✦ 好印象強化+50%\n✦ 再演：直接効果で好印象が3回増加時、自身を再使用（2回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardsecond: {
            name: "認めてくれるひと",
            name_kr: "나를 인정해 주는 사람",
            desc: "✦goodimpression3\n✦ 제외에 있는 카드가 7장 이상일 경우 goodimpression5 \n✦ 제외에 있는 카드가 11장 이상일 경우 호인상의 170%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦goodimpression3\n✦ 除外にあるスキルカードが7枚以上の場合、goodimpression5 \n✦ 除外にあるスキルカードが11枚以上の場合、好印象の170%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardsecondplus: {
            desc: "✦goodimpression3\n✦ 제외에 있는 카드가 7장 이상일 경우 goodimpression5 \n✦ 제외에 있는 카드가 11장 이상일 경우 호인상의 280%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦goodimpression3\n✦ 除外にあるスキルカードが7枚以上の場合、goodimpression5 \n✦ 除外にあるスキルカードが11枚以上の場合、好印象の280%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        }
    },
    {
        id: "ssrume_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "goodcondition", rarity: "PSSR", youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", plan: "sense", jumpTime2: 8.3, source: "limited_f", releasedAt: "2026-12-26",
        item: {
            name: "燃え上がる輝き",
            name_kr: "뜨겁게 타오르는 반짝임",
            desc: "호조 상태일 경우 호조 효과의 카드를 2회 사용할 때마다\n✦ 「여러분을 푹 빠지게 (반짝임)」을 덱의 맨 앞에 생성",
            desc_ja: "好調状態の場合、好調効果のスキルカードを2回使用するごとに、\n✦ 「皆さんを夢中に（輝）」を山札の一番上に生成",
        },
        itemplus: {
            desc: "호조 상태일 경우 호조 효과의 카드를 2회 사용할 때마다\n✦ 「여러분을 푹 빠지게 (반짝임)」을 덱의 맨 앞에 생성\n✦ genki1",
            desc_ja: "好調状態の場合、好調効果のスキルカードを2回使用するごとに、\n✦ 「皆さんを夢中に（輝）」を山札の一番上に生成\n✦ genki1",
        },
        card: {
            name: "叶えた夢は、いまも",
            name_kr: "이루었던 꿈은 지금도",
            desc: "호조가 20턴 이상일 경우 사용 가능\n✦ genki7\n✦ concentration2\n✦ goodconditionz2\n✦ 제외에 있는 「여러분을 푹 빠지게 (반짝임)」 1장마다 호조 1턴\n✦ 재연 : 남은 턴이 3턴 이내일 때 턴 개시 후 자신을 재사용 (최대 3회・턴 내 1회 제한) \n <span style='color:#8B8FD8'>　nooverlab limit1",
            desc_ja: "好調が20ターン以上の場合、使用可\n✦ genki7\n✦ concentration2\n✦ goodconditionz2\n✦ 除外にある「皆さんを夢中に（輝）」1枚につき、goodcondition1\n✦ 再演：残り3ターン以内のターン開始後、自身を再使用（3回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>　nooverlab limit1",
        },
        cardplus: {
            desc: "호조가 20턴 이상일 경우 사용 가능\n✦ genki9\n✦ concentration2\n✦ goodconditionz2\n✦ 제외에 있는 「여러분을 푹 빠지게 (반짝임)」 1장마다 호조 1턴\n✦ 재연 : 남은 턴이 3턴 이내일 때 턴 개시 후 자신을 재사용 (최대 3회・턴 내 1회 제한) \n <span style='color:#8B8FD8'>　nooverlab limit1",
            desc_ja: "好調が20ターン以上の場合、使用可\n✦ genki9\n✦ concentration2\n✦ goodconditionz2\n✦ 除外にある「皆さんを夢中に（輝）」1枚につき、goodcondition1\n✦ 再演：残り3ターン以内のターン開始後、自身を再使用（3回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>　nooverlab limit1",
        },
        cardsecond: {
            name: "皆さんを夢中に",
            name_kr: "여러분을 푹 빠지게",
            desc: "✦ use1\n✦ 이후 5회까지 「여러분을 푹 빠지게 (반짝임)」 사용 시 호조 3턴\n <span style='color:#8B8FD8'> nooverlab limit1",
            desc_ja: "✦ use1\n✦ 以降5回まで、「皆さんを夢中に（輝）」使用時、好調3ターン\n <span style='color:#8B8FD8'>	nooverlab limit1",
        },
        cardsecondplus: {
            desc: "✦ use1\n✦ 이후 5회까지 「여러분을 푹 빠지게 (반짝임)」 사용 시 호조 3턴\n <span style='color:#8B8FD8'> nooverlab limit1",
            desc_ja: "✦ use1\n✦ 以降5回まで、「皆さんを夢中に（輝）」使用時、好調3ターン\n <span style='color:#8B8FD8'>	nooverlab limit1",
        },
        tokencard: {
            name: "皆さんを夢中に（輝）",
            name_kr: "여러분을 푹 빠지게 (반짝임)",
            desc: "집중 소비 1\n✦ genki2\n✦ use1\n✦ draw1\n✦ 호조가 10턴 이상일 경우 param1 (제외에 있는 「여러분을 푹 빠지게 (반짝임)」 1장마다 파라미터+4)\n <span style='color:#8B8FD8'>　nooverlab limit1",
            desc_ja: "集中消費1\n✦ genki2\n✦ use1\n✦ draw1\n✦ 好調が10ターン以上の場合、param1（除外にある「皆さんを夢中に（輝）」1枚につき、パラメータ+4）\n <span style='color:#8B8FD8'>　nooverlab limit1",
        }

    },
    {
        id: "ssrkotone_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "motivation", rarity: "PSSR", youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", plan: "logic", jumpTime2: 8.3, source: "limited_f", releasedAt: "2026-12-26",
        item: {
            name: "夢中にさせる輝き",
            name_kr: "빠져들게 만드는 반짝임",
            desc: "레슨 개시 시\n✦ motivation1\n✦ 다음에 사용하는 「전해져라~~~앗!」의 효과를 1회 더 발동 (1회)\n✦ hpreduce1\n✦ inlesson1",
            desc_ja: "レッスン開始時、\n✦ motivation1\n✦ 次に使用する「伝われ～～～っ！」の効果をもう1回発動（1回）\n✦ hpreduce1\n✦ inlesson1",
        },
        itemplus: {
            desc: "레슨 개시 시\n✦ motivation1\n✦ 다음에 사용하는 「전해져라~~~앗!」의 효과를 1회 더 발동 (1회)\n✦ inlesson1",
            desc_ja: "レッスン開始時、\n✦ motivation1\n✦ 次に使用する「伝われ～～～っ！」の効果をもう1回発動（1回）\n✦ inlesson1",
        },
        card: {
            name: "夢みたいな現実",
            name_kr: "꿈만 같은 현실",
            desc: "✦ genki4 (의욕 효과 1.6배 적용)\n✦ hprecovery1\n✦ 재연 : 2턴 마다 의욕이 12이상일 경우 자신을 재사용 (최대 2회・턴 내 1회 제한) \n <span style='color:#8B8FD8'>　nooverlab limit1",
            desc_ja: "✦ genki4（やる気効果を1.6倍適用）\n✦ hprecovery1\n✦ 再演：2ターンごとに、やる気が12以上の場合、自身を再使用（2回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>　nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki4 (의욕 효과 1.6배 적용)\n✦ hprecovery2\n✦ 재연 : 2턴 마다 의욕이 12이상일 경우 자신을 재사용 (최대 2회・턴 내 1회 제한) \n <span style='color:#8B8FD8'>　nooverlab limit1",
            desc_ja: "✦ genki4（やる気効果を1.6倍適用）\n✦ hprecovery2\n✦ 再演：2ターンごとに、やる気が12以上の場合、自身を再使用（2回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>　nooverlab limit1",
        },
        cardsecond: {
            name: "伝われ～～～っ！",
            name_kr: "전해져라~~~앗!",
            desc: "✦ motivation1\n✦ 턴 추가+1\n✦ use1\n✦ draw1 \n <span style='color:#8B8FD8'> nooverlab limit1",
            desc_ja: "✦ motivation1\n✦ ターン追加+1\n✦ use1\n✦ draw1 \n <span style='color:#8B8FD8'> nooverlab limit1",
        },
        cardsecondplus: {
            desc: "✦ motivation2\n✦ 턴 추가+1\n✦ use1\n✦ draw1 \n <span style='color:#8B8FD8'> nooverlab limit1",
            desc_ja: "✦ motivation2\n✦ ターン追加+1\n✦ use1\n✦ draw1 \n <span style='color:#8B8FD8'> nooverlab limit1",
        }
    },/*
    {
        id: "ssrmao_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "goodimpression", rarity: "PSSR", youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", plan: "logic", jumpTime2: 8.3, source: "limited_f", releasedAt: "2027-01-04",
        item: {
            name: "トップスターの輝き",
            name_kr: "톱스타의 반짝임",
            desc: "미확인",
            desc_ja: "未確認",
        },
        itemplus: {
            desc: "직접 효과로 의욕이 2회 증가 시 \n✦ 호인상 증가량 추가+1 (1턴)\n✦ hprecovery1\n✦ 고정genki3\n✦ 의욕 소비 1",
            desc_ja: "直接効果でやる気が2回増加時、\n✦ 好印象増加量追加+1（1ターン）\n✦ hprecovery1\n✦ 固定genki3\n✦ やる気消費1",
        },
        card: {
            name: "ぜんぶを掴み取って",
            name_kr: "전부를 거머쥐어서",
            desc: "미확인",
            desc_ja: "未確認",
        },
        cardplus: {
            desc: "✦ motivation2\n✦ 호인상 강화+30% (1턴)\n✦ 다음 턴 draw1\n✦ 재연 : 직접 효과로 호인상이 증가 후 호인상이 10이상일 경우 자신을 재사용 (최대 5회・턴 내 1회 제한) \n <span style='color:#8B8FD8'>　nooverlab limit1",
            desc_ja: "✦ motivation2\n✦ 好印象強化+30%（1ターン）\n✦ 次のターン、draw1\n✦ 再演：直接効果で好印象が増加後、好印象が10以上の場合、自身を再使用（5回まで・ターン内1回まで）\n <span style='color:#8B8FD8'>　nooverlab limit1",
        },
        cardsecond: {
            name: "走り続ける姿",
            name_kr: "달려 나아가는 모습",
            desc: "미확인",
            desc_ja: "未確認",
        },
        cardsecondplus: {
            desc: "호인상이 10이상일 경우 사용 가능\n✦ use1\n✦ 이후 직접효과로 호인상이 7이상 증가할 시 호인상의 240%만큼 파라미터 상승\n <span style='color:#8B8FD8'> nooverlab limit1",
            desc_ja: "好印象が10以上の場合、使用可\n✦ use1\n✦ 以降、直接効果で好印象が7以上増加後、好印象の240%分パラメータ上昇\n <span style='color:#8B8FD8'> nooverlab limit1",
        }
    },
    {
        id: "ssrsumika_hiffes", name: "가라쿠타 로드", name_ja: "ガラクタロード", name_en: "GARAKUTA ROAD", category: "hif", osusume: "fullpower", rarity: "PSSR", youtube_url: "https://youtu.be/O9oCfxSJXTY?si=52fg2ny6E-8hIYe8", plan: "anomaly", jumpTime2: 8.1, source: "limited_f", releasedAt: "2027-01-04",
        item: {
            name: "踏み出した輝き",
            name_kr: "발걸음을 내디딘 반짝임",
            desc: "미확인",
            desc_ja: "未確認",
        },
        itemplus: {
            desc: "레슨 개시 후\n✦ 온존으로 지침 변경\n✦ 전력치 증가량 추가+5 (2턴)\n✦ genki10\n✦ 전력 변경 불가 2턴\n✦ 슬럼프 2턴\n✦ 현재 턴 종료 시 덱 혹은 버림패에 있는 카드를 2장 선택해 덱의 맨 앞으로 이동\n✦ inlesson1",
            desc_ja: "レッスン開始後、\n✦ 温存に変更\n✦ 全力値増加量追加+5（2ターン）\n✦ genki10\n✦ 全力変更不可2ターン\n✦ スランプ2ターン\n✦ このターンのターン終了時、山札か捨札にあるスキルカードを2枚まで選択し、保存に移動\n✦ inlesson1",
        },
        card: {
            name: "未来に向かうために",
            name_kr: "미래로 향하기 위해",
            desc: "미확인",
            desc_ja: "未確認",
        },
        cardplus: {
            desc: "✦ 누계 전력치의 120%만큼 파라미터 상승\n✦ 재연 : 턴 개시 시 지침이 전력일 경우 자신을 재사용 (최대 2회・턴 내 1회 제한)\n✦ 성장 : 자신을 사용 후 전력으로 지침을 변경한 횟수가 2회 이상일 경우 자신의 파라미터 상승 횟수 증가+1 (최대 2회)\n<span style = 'color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 累計全力値の120%分パラメータ上昇\n✦ 再演：ターン開始時、全力の場合、自身を再使用（2回まで・ターン内1回まで）\n✦ 成長：自信使用後、全力になった回数が2回以上の場合、自身のパラメータ上昇回数増加+1（2回まで）\n<span style = 'color:#8B8FD8'>nooverlab limit1",
        },
        cardsecond: {
            name: "楽しさをみんなにも",
            name_kr: "즐거움을 모두에게도",
            desc: "미확인",
            desc_ja: "未確認",
        },
        cardsecondplus: {
            desc: "startingcard\n✦ fullpower1\n✦ draw1\n✦ use1\n✦ 다음 턴 fullpower1・draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ fullpower1\n✦ draw1\n✦ use1\n✦ 次のターン、fullpower1・draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    }, */




















    // 한정 (Limited)
    {
        id: "ssrmao_summerdist", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", osusume: "concentration", releasedAt: "2024-07-01", rarity: "PSSR", category: "season", plan: "sense", source: "dist", youtube_url: "https://youtu.be/Z-LWjF5J6Mw?si=iDZ_xMAwUs5PeSz6",
        item: {
            name: "最後の夏の思い出",
            name_kr: "마지막 여름의 추억",
            desc: "턴 개시 시 집중이 3이상일 경우\n✦ genki10\n✦ inlesson1",
            desc_ja: "ターン開始後、集中が3以上の場合、\n✦ genki10\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 집중이 3이상일 경우\n✦ genki14\n✦ inlesson1",
            desc_ja: "ターン開始後、集中が3以上の場合、\n✦ genki14\n✦ inlesson1",
        },
        card: {
            name: "ひんやり一休み",
            name_kr: "시원하게 한숨 돌리기",
            desc: "✦ param9 (3회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param9（3回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param14 (3회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param14（3回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrrinami_summerlimited", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", osusume: "goodcondition", releasedAt: "2024-07-12", rarity: "PSSR", category: "season", plan: "sense", source: "limited", jumpTime2: 10.4, youtube_url: "https://youtu.be/Z-LWjF5J6Mw?si=iDZ_xMAwUs5PeSz6",
        item: {
            name: "きみと分け合う夏",
            name_kr: "너와 나눈 여름",
            desc: "턴 개시 후 소비체력 감소 상태일 경우\n✦ goodconditionz1\n✦ draw1\n✦ inlesson2",
            desc_ja: "ターン開始後、消費体力減少状態の場合、\n✦ goodconditionz1\n✦ draw1\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 개시 후 소비체력 감소 상태일 경우\n✦ goodconditionz1\n✦ draw1\n✦ inlesson3",
            desc_ja: "ターン開始後、消費体力減少状態の場合、\n✦ goodconditionz1\n✦ draw1\n✦ inlesson3",
        },
        card: {
            name: "入道雲と、きみ",
            name_kr: "적란운과 너",
            desc: "✦ 다음에 사용하는 액티브 카드의 효과를 한 번 더 발동 (1회・1턴)\n✦ goodcondition3\n✦ 소비체력 감소 2턴\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 次に使用するアクティブスキルカードの効果をもう1回発動（1回・1ターン）\n✦ goodcondition3\n✦ 消費体力減少2ターン\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 다음에 사용하는 액티브 카드의 효과를 한 번 더 발동 (1회・1턴)\n✦ goodcondition5\n✦ 소비체력 감소 2턴\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 次に使用するアクティブスキルカードの効果をもう1回発動（1回・1ターン）\n✦ goodcondition5\n✦ 消費体力減少2ターン\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "효과 추가", ja: "効果追加" },
                cost: "100",
                desc: {
                    ko: "✦ 다음에 사용하는 액티브 카드의 효과를 한 번 더 발동 (1회・1턴)\n✦ goodcondition5\n✦ 소비체력 감소 2턴\n✦ 덱 혹은 버림패에 있는 랜덤한 카드 (SSR) 3장을 덱의 맨 앞으로 이동\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ 次に使用するアクティブスキルカードの効果をもう1回発動（1回・1ターン）\n✦ goodcondition5\n✦ 消費体力減少2ターン\n✦ ランダムな山札か捨札にあるスキルカード（SSR）3枚を山札の一番上に移動\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "✦ 다음에 사용하는 액티브 카드의 효과를 한 번 더 발동 (1회・1턴)\n✦ goodcondition5\n✦ 소비체력 감소 2턴\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "✦ 次に使用するアクティブスキルカードの効果をもう1回発動（1回・1ターン）\n✦ goodcondition5\n✦ 消費体力減少2ターン\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                }
            }
        }
    },
    {
        id: "ssrsumika_summerlimited", name: "너와 세미블루", name_en: "Kimi to Semi Blue", name_ja: "キミトセミブルー", osusume: "motivation", releasedAt: "2024-07-01", rarity: "PSSR", category: "season", plan: "logic", source: "limited", jumpTime2: 10.2, youtube_url: "https://youtu.be/Z-LWjF5J6Mw?si=iDZ_xMAwUs5PeSz6",
        item: {
            name: "カエル印の扇風機",
            name_kr: "개구리 마크의 선풍기",
            desc: "액티브 카드 사용 후 의욕이 12이상인 경우 \n✦ 의욕의 270%만큼 파라미터 상승\n✦ hpreduce2\n✦ inlesson4",
            desc_ja: "アクティブスキルカード使用後、やる気が12以上の場合、\n✦ やる気の270%分パラメータ上昇\n✦ hpreduce2\n✦ inlesson4",
        },
        itemplus: {
            desc: "액티브 카드 사용 후 의욕이 12이상인 경우 \n✦ 의욕의 340%만큼 파라미터 상승\n✦ hpreduce2\n✦ inlesson4",
            desc_ja: "アクティブスキルカード使用後、やる気が12以上の場合、\n✦ やる気の340%分パラメータ上昇\n✦ hpreduce2\n✦ inlesson4",
        },
        card: {
            name: "昼下がりのそよ風",
            name_kr: "오후의 산들바람",
            desc: "hpreduce3\n✦ motivation7 \n✦ 의욕이 6이상인 경우 motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ motivation7 \n✦ やる気が6以上の場合、motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",

        },
        cardplus: {
            desc: "hpreduce3\n✦ motivation8 \n✦ 의욕이 6이상인 경우 motivation5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ motivation8 \n✦ やる気が6以上の場合、motivation5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "효과 변경", ja: "効果変更" },
                cost: "100",
                desc: {
                    ko: "hpreduce3\n✦ motivation8\n✦ 이후 5회까지 직접 효과로 의욕이 증가할 시 motivation5\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "hpreduce3\n✦ motivation8\n✦ 以降5回まで、直接効果でやる気が増加後、motivation5\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "hpreduce3\n✦ motivation8 \n✦ 의욕이 6이상인 경우 motivation5\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "hpreduce3\n✦ motivation8 \n✦ やる気が6以上の場合、motivation5\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            }
        }
    },
    {
        id: "ssrsaki_kanmuridist", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", osusume: "goodimpression", releasedAt: "2024-08-01", rarity: "PSSR", category: "season", plan: "logic", source: "dist", youtube_url: "https://youtu.be/E8G7BMd2a7g?si=4Q4zuYDOCt5A0pK4",
        item: {
            name: "敗れ知らずのポイ",
            name_kr: "찢어짐을 모르는 뜰채",
            desc: "턴 개시 시 호인상이 6이상인 경우 \n✦ hprecovery4\n✦ inlesson2",
            desc_ja: "ターン開始時、好印象が6以上の場合、\n✦ hprecovery4\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 개시 시 호인상이 6이상인 경우 \n✦ hprecovery5\n✦ inlesson2",
            desc_ja: "ターン開始時、好印象が6以上の場合、\n✦ hprecovery5\n✦ inlesson2",
        },
        card: {
            name: "金魚すくいで勝負",
            name_kr: "금붕어 건지기로 승부",
            desc: "hpreduce2\n✦ goodimpression3 \n✦ use1\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce2\n✦ goodimpression3 \n✦ use1\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1",

        },
        cardplus: {
            desc: "hpreduce2\n✦ goodimpression5 \n✦ use1\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce2\n✦ goodimpression5 \n✦ use1\n✦ draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrkotone_kanmurilimited", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", osusume: "motivation", releasedAt: "2024-08-11", rarity: "PSSR", category: "season", plan: "logic", source: "limited", jumpTime2: 10.2, youtube_url: "https://youtu.be/E8G7BMd2a7g?si=4Q4zuYDOCt5A0pK4",
        item: {
            name: "ぱちぱち線香花火",
            name_kr: "타닥타닥 선향 불꽃놀이",
            desc: "3턴마다 호인상이 6이상인 경우 \n✦ 호인상의 100%만큼 원기 증가\n✦ motivation1\n✦ hpreduce1\n✦ inlesson4",
            desc_ja: "3ターンごとに、好印象が6以上の場合、\n✦ 好印象の100%分元気増加\n✦ motivation1\n✦ hpreduce1\n✦ inlesson4",
        },
        itemplus: {
            desc: "3턴마다 호인상이 6이상인 경우 \n✦ 호인상의 100%만큼 원기 증가\n✦ motivation1\n✦ hpreduce1",
            desc_ja: "3ターンごとに、好印象が6以上の場合、\n✦ 好印象の100%分元気増加\n✦ motivation1\n✦ hpreduce1",
        },
        card: {
            name: "夏宵の線香花火",
            name_kr: "여름 저녁의 선향 불꽃놀이",
            desc: "hpreduce4\nstartingcard\n✦ goodimpression3\n✦ motivation2 \n✦ 이후 원기 효과의 카드 사용 후 goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\nstartingcard\n✦ goodimpression3\n✦ motivation2 \n✦ 以降、元気効果のスキルカード使用後、goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce4\nstartingcard\n✦ goodimpression4\n✦ motivation3 \n✦ 이후 원기 효과의 카드 사용 후 goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\nstartingcard\n✦ goodimpression4\n✦ motivation3 \n✦ 以降、元気効果のスキルカード使用後、goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "효과 변경", ja: "効果変更" },
                cost: "100",
                desc: {
                    ko: "hpreduce4\nstartingcard\n✦ goodimpression4\n✦ motivation3 \n✦ 이후 원기 효과의 카드 사용 후 goodimpression2\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "hpreduce4\nstartingcard\n✦ goodimpression4\n✦ motivation3 \n✦ 以降、元気効果のスキルカード使用後、goodimpression2\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "hpreduce4\nstartingcard\n✦ goodimpression4\n✦ motivation3 \n✦ 이후 원기 효과의 카드 사용 후 goodimpression1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "hpreduce4\nstartingcard\n✦ goodimpression4\n✦ motivation3 \n✦ 以降、元気効果のスキルカード使用後、goodimpression1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            }
        }
    },
    {
        id: "ssrlilja_kanmurilimited", name: "관국", name_en: "Kamurogiku", name_ja: "冠菊", osusume: "goodcondition", rarity: "PSSR", releasedAt: "2024-08-01", category: "season", plan: "sense", source: "limited", jumpTime2: 9.3, youtube_url: "https://youtu.be/E8G7BMd2a7g?si=4Q4zuYDOCt5A0pK4",
        item: {
            name: "瓶の中のきらめき",
            name_kr: "병 속의 반짝임",
            desc: "턴 종료 시 호조가 6턴 이상일 경우\n✦ goodcondition2\n✦ inlesson3",
            desc_ja: "ターン終了時、好調が6ターン以上の場合、\n✦ goodcondition2\n✦ inlesson3",
        },
        itemplus: {
            desc: "턴 종료 시 호조가 3턴 이상일 경우\n✦ goodcondition2\n✦ inlesson4",
            desc_ja: "ターン終了時、好調が3ターン以上の場合、\n✦ goodcondition2\n✦ inlesson4",
        },
        card: {
            name: "はじめてのラムネ",
            name_kr: "처음 먹는 라무네",
            desc: "호조 상태일 경우 사용 가능\n✦ param9\n✦ 호조의 200%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "好調状態の場合、使用可\n✦ param9\n✦ 好調の200%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "호조 상태일 경우 사용 가능\n✦ param12\n✦ 호조의 300%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "好調状態の場合、使用可\n✦ param12\n✦ 好調の300%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardcustom: {
            custom1: {
                name: { ko: "효과 변경", ja: "効果変更" },
                cost: "100",
                desc: {
                    ko: "호조 상태일 경우 사용 가능\n✦ param12 (호조 효과 3배 적용)\n✦ 호조의 300%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "好調状態の場合、使用可\n✦ param12（好調効果を3倍適用）\n✦ 好調の300%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            },
            custom2: {
                name: { ko: "스킬카드 사용 수+", ja: "スキルカード使用数+" },
                cost: "100",
                desc: {
                    ko: "호조 상태일 경우 사용 가능\n✦ param12\n✦ 호조의 300%만큼 파라미터 상승\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                    ja: "好調状態の場合、使用可\n✦ param12\n✦ 好調の300%分パラメータ上昇\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
                },
            }
        }
    },
    {
        id: "ssrchina_halloweendist", name: "가장광소곡", name_en: "Fancy dress party", name_ja: "仮装狂騒曲", osusume: "concentration", releasedAt: "2024-09-30", category: "season", rarity: "PSSR", plan: "sense", source: "dist", youtube_url: "https://youtu.be/8YNzp2vRS9I?si=iI19xe6asn2wlShB",
        item: {
            name: "う～ら～め～し～や～",
            name_kr: "원~망~스~럽~다~",
            desc: "액티브 카드 사용 후 \n✦ 고정genki5 \n✦ inlesson2",
            desc_ja: "アクティブスキルカード使用後、\n✦ 固定genki5 \n✦ inlesson2",
        },
        itemplus: {
            desc: "액티브 카드 사용 후 \n✦ 고정genki7 \n✦ inlesson2",
            desc_ja: "アクティブスキルカード使用後、\n✦ 固定genki7 \n✦ inlesson2",
        },
        card: {
            name: "悪戯しちゃいますわ！",
            name_kr: "장난쳐 버릴 거에요!",
            desc: "✦ param8 (2회)\n✦ 집중이 3이상일 경우 concentration2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param8（2回）\n✦ 集中が3以上の場合、concentration2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param10 (2회)\n✦ 집중이 3이상일 경우 concentration4\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param10（2回）\n✦ 集中が3以上の場合、concentration4\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrtemari_halloweenlimited", name: "가장광소곡", name_en: "Fancy dress party", jumpTime2: 10.3, name_ja: "仮装狂騒曲", osusume: "motivation", category: "season", releasedAt: "2024-09-30", rarity: "PSSR", plan: "logic", source: "limited", youtube_url: "https://youtu.be/8YNzp2vRS9I?si=iI19xe6asn2wlShB",
        item: {
            name: "ぶきっちょコウモリ",
            name_kr: "서투른 박쥐",
            desc: "3턴마다 호인상이 3이상인 경우\n✦ 원기의 90%만큼 파라미터 상승\n✦ 의욕의 160%만큼 파라미터 상승\n✦ 호인상 소비2\n✦ inlesson3",
            desc_ja: "3ターンごとに、好印象が3以上の場合、\n✦ 元気の90%分パラメータ上昇\n✦ やる気の160%分パラメータ上昇\n✦ 好印象消費2\n✦ inlesson3",
        },
        itemplus: {
            desc: "3턴마다 호인상이 3이상인 경우\n✦ 원기의 100%만큼 파라미터 상승\n✦ 의욕의 230%만큼 파라미터 상승\n✦ 호인상 소비2\n✦ inlesson3",
            desc_ja: "3ターンごとに、好印象が3以上の場合、\n✦ 元気の100%分パラメータ上昇\n✦ やる気の230%分パラメータ上昇\n✦ 好印象消費2\n✦ inlesson3",
        },
        card: {
            name: "悪戦苦闘ハンドメイド",
            name_kr: "악전고투 핸드메이드",
            desc: "hpreduce4\n✦ goodimpression4 \n✦ motivation4\n✦ 호인상이 3이상인 경우 use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\n✦ goodimpression4 \n✦ motivation4\n✦ 好印象が3以上の場合、use1\n <span style='color:#8B8FD8'>nooverlab limit1",

        },
        cardplus: {
            desc: "hpreduce4\n✦ goodimpression6 \n✦ motivation5\n✦ 호인상이 3이상인 경우 use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\n✦ goodimpression6 \n✦ motivation5\n✦ 好印象が3以上の場合、use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrhiro_halloweenlimited", name: "가장광소곡", name_en: "Fancy dress party", jumpTime2: 10.3, name_ja: "仮装狂騒曲", osusume: "goodcondition", category: "season", rarity: "PSSR", releasedAt: "2024-10-08", plan: "sense", source: "limited", youtube_url: "https://youtu.be/8YNzp2vRS9I?si=iI19xe6asn2wlShB",
        item: {
            name: "いたずらパペット",
            name_kr: "장난스러운 퍼펫",
            desc: "액티브 카드 사용 후 현재 lesshp50\n✦ 레슨 중 소비한 체력의 180%만큼 파라미터 상승\n✦ hprecovery5\n✦ 원기 증가 무효 2턴\n✦ inlesson2",
            desc_ja: "アクティブスキルカード使用後、lesshp50\n✦ レッスン中に消費した体力の180%分パラメータ上昇\n✦ hprecovery5\n✦ 元気増加無効2ターン\n✦ inlesson2",
        },
        itemplus: {
            desc: "액티브 카드 사용 후 현재 lesshp50\n✦ 레슨 중 소비한 체력의 220%만큼 파라미터 상승\n✦ hprecovery6\n✦ 원기 증가 무효 2턴\n✦ inlesson2",
            desc_ja: "アクティブスキルカード使用後、lesshp50\n✦ レッスン中に消費した体力の220%分パラメータ上昇\n✦ hprecovery6\n✦ 元気増加無効2ターン\n✦ inlesson2",
        },
        card: {
            name: "正確無比な看板づくり",
            name_kr: "빈틈없이 정확한 간판 만들기",
            desc: "startingcard \n✦ goodcondition3\n✦ 저하 상태 무효 1회\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard \n✦ goodcondition3\n✦ 低下状態無効1回\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "startingcard \n✦ goodcondition5\n✦ 저하 상태 무효 1회\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard \n✦ goodcondition5\n✦ 低下状態無効1回\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrkotone_christmasdist", name: "White Night! White Wish!", osusume: "motivation", rarity: "PSSR", plan: "logic", releasedAt: "2024-11-28", category: "season", source: "dist", youtube_url: "https://youtu.be/MXWTuX-QC00?si=9SLS_nXFeHS0nAl_",
        item: {
            name: "費用0円愛情MAX",
            name_kr: "비용 0엔 애정 MAX",
            desc: "턴 개시 시 의욕이 5이상인 경우\n✦ genki4\n✦ inlesson2",
            desc_ja: "ターン開始時、やる気が5以上の場合、\n✦ genki4\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 개시 시 의욕이 5이상인 경우\n✦ genki6\n✦ inlesson2",
            desc_ja: "ターン開始時、やる気が5以上の場合、\n✦ genki6\n✦ inlesson2",
        },
        card: {
            name: "メリクリで～す♪",
            name_kr: "메리 크리스마~스♪",
            desc: "✦ goodimpression3 \n✦ 이후 멘탈 카드 사용 시 motivation1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression3 \n✦ 以降、メンタルスキルカード使用時、motivation1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ goodimpression5 \n✦ 이후 멘탈 카드 사용 시 motivation1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression5 \n✦ 以降、メンタルスキルカード使用時、motivation1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrume_christmaslimited", name: "White Night! White Wish!", osusume: "goodcondition", jumpTime2: 10.7, rarity: "PSSR", plan: "sense", category: "season", source: "limited", releasedAt: "2024-11-28", youtube_url: "https://youtu.be/MXWTuX-QC00?si=9SLS_nXFeHS0nAl_",
        item: {
            name: "めりくりらりおん",
            name_kr: "메리 크리스마스 라이온",
            desc: "남은 턴이 3턴 이내일 때 턴 개시 시\n✦ 호조의 70%만큼 파라미터 상승\n✦ hpreduce1\n✦ inlesson2",
            desc_ja: "残り2ターン以内のターン開始時、\n✦ 好調の70%分パラメータ上昇\n✦ hpreduce1\n✦ inlesson2",
        },
        itemplus: {
            desc: "남은 턴이 3턴 이내일 때 턴 개시 시\n✦ 호조의 70%만큼 파라미터 상승\n✦ inlesson2",
            desc_ja: "残り2ターン以内のターン開始時、\n✦ 好調の70%分パラメータ上昇\n✦ inlesson2",
        },
        card: {
            name: "おすそわけですっ！",
            name_kr: "이거 나눠 드릴게요!",
            desc: "✦ concentration1 \n✦ 이후 턴 개시 시 goodcondition2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ concentration1 \n✦ 以降、ターン開始時、goodcondition2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ concentration3 \n✦ 이후 턴 개시 시 goodcondition2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ concentration3 \n✦ 以降、ターン開始時、goodcondition2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrlilja_christmaslimited", name: "White Night! White Wish!", osusume: "motivation", jumpTime2: 10.7, rarity: "PSSR", category: "season", releasedAt: "2024-12-09", plan: "logic", source: "limited", youtube_url: "https://youtu.be/MXWTuX-QC00?si=9SLS_nXFeHS0nAl_",
        item: {
            name: "海の向こうまで",
            name_kr: "바다 너머까지",
            desc: "턴 개시 후 의욕이 5이상인 경우\n✦ 의욕 1.3배\n✦ draw1\n✦ hpreduce1\n✦ inlesson3",
            desc_ja: "ターン開始後、やる気が5以上の場合、\n✦ やる気1.3倍\n✦ draw1\n✦ hpreduce1\n✦ inlesson3",
        },
        itemplus: {
            desc: "턴 개시 후 의욕이 5이상인 경우\n✦ 의욕 1.3배\n✦ draw1\n✦ inlesson3",
            desc_ja: "ターン開始後、やる気が5以上の場合、\n✦ やる気1.3倍\n✦ draw1\n✦ inlesson3",
        },
        card: {
            name: "愛をこめて",
            name_kr: "사랑을 담아",
            desc: "✦ genki4 (의욕 효과 1.8배 적용) \n✦ 의욕의 300%만큼 파라미터 상승 \n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki4（やる気効果を1.8倍適用）\n✦ やる気の300%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki6 (의욕 효과 2배 적용) \n✦ 의욕의 400%만큼 파라미터 상승 \n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki6（やる気効果を2倍適用）\n✦ やる気の400%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrhiro_valentinedist", name: "해피 밀푀유", name_en: "happymillefeuille", osusume: "fullpower", name_ja: "ハッピーミルフィーユ", category: "season", releasedAt: "2025-02-01", rarity: "PSSR", plan: "anomaly", source: "dist", youtube_url: "https://youtu.be/AON5aAVG3QU?si=jjjTsAYWxnD3L_Wd",
        item: {
            name: "れんしゅーのしるし",
            name_kr: "연습의 증표",
            desc: "전력 효과의 카드 사용 시 \n✦ genki10\n✦ inlesson1",
            desc_ja: "全力効果のスキルカード使用時、\n✦ genki10\n✦ inlesson1",
        },
        itemplus: {
            desc: "전력 효과의 카드 사용 시 \n✦ genki13\n✦ inlesson1",
            desc_ja: "全力効果のスキルカード使用時、\n✦ genki13\n✦ inlesson1",
        },
        card: {
            name: "がんばった、よ",
            name_kr: "힘냈, 어",
            desc: "✦ fullpower4 \n✦ 덱 혹은 버림패에 있는 카드를 선택해 보류로 이동\n✦ 이후 턴 개시 시 지침이 전력인 경우 모든 카드의 파라미터 값 증가+2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ fullpower4 \n✦ 山札か捨札にあるスキルカードを選択し、保留に移動\n✦ 以降、ターン開始時、全力の場合、すべてのスキルカードのパラメータ値増加+2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ fullpower5 \n✦ 덱 혹은 버림패에 있는 카드를 선택해 보류로 이동\n✦ 이후 턴 개시 시 지침이 전력인 경우 모든 카드의 파라미터 값 증가+2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ fullpower5 \n✦ 山札か捨札にあるスキルカードを選択し、保留に移動\n✦ 以降、ターン開始時、全力の場合、すべてのスキルカードのパラメータ値増加+2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrrinami_valentinelimited", name: "해피 밀푀유", name_en: "happymillefeuille", osusume: "enthusiasm", name_ja: "ハッピーミルフィーユ", category: "season", releasedAt: "2025-02-01", rarity: "PSSR", plan: "anomaly", source: "limited", jumpTime2: 9.3, youtube_url: "https://youtu.be/AON5aAVG3QU?si=jjjTsAYWxnD3L_Wd",
        item: {
            name: "あまいくちどけ",
            name_kr: "달콤하게 녹는 식감",
            desc: "턴 종료 시 지침이 강기인 경우\n✦ 온존으로 지침 변경\n✦ genki2\n✦ inlesson2",
            desc_ja: "ターン終了時、強気の場合、\n✦ 温存に変更\n✦ genki2\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 종료 시 지침이 강기인 경우\n✦ 온존으로 지침 변경\n✦ genki5\n✦ inlesson2",
            desc_ja: "ターン終了時、強気の場合、\n✦ 温存に変更\n✦ genki5\n✦ inlesson2",
        },
        card: {
            name: "受け取ってくれる？",
            name_kr: "받아 주지 않을래?",
            desc: "✦ 온존으로 지침 변경 \n✦ 이후 강기 효과의 카드 사용 후 강기 효과 카드의 파라미터 값 증가+2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 温存に変更 \n✦ 以降、強気効果のスキルカード使用後、強気効果のスキルカードのパラメータ値増加+2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 온존으로 지침 변경 \n✦ 이후 강기 효과의 카드 사용 후 강기 효과 카드의 파라미터 값 증가+3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 温存に変更 \n✦ 以降、強気効果のスキルカード使用後、強気効果のスキルカードのパラメータ値増加+3\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrsena_valentinelimited", name: "해피 밀푀유", name_en: "happymillefeuille", osusume: "motivation", name_ja: "ハッピーミルフィーユ", category: "season", releasedAt: "2025-02-14", rarity: "PSSR", plan: "logic", source: "limited", jumpTime2: 9.8, youtube_url: "https://youtu.be/AON5aAVG3QU?si=jjjTsAYWxnD3L_Wd",
        item: {
            name: "相手への深い愛",
            name_kr: "상대를 향한 깊은 사랑",
            desc: "액티브 카드 사용 시 의욕이 8이상인 경우\n✦ genki2 (의욕 효과 2.2배 적용)\n✦ hpreduce2\n✦ inlesson2",
            desc_ja: "アクティブスキルカード使用時、やる気が8以上の場合、\n✦ genki2（やる気効果を2.2倍適用）\n✦ hpreduce2\n✦ inlesson2",
        },
        itemplus: {
            desc: "액티브 카드 사용 시 의욕이 8이상인 경우\n✦ genki2 (의욕 효과 2.2배 적용)\n✦ inlesson2",
            desc_ja: "アクティブスキルカード使用時、やる気が8以上の場合、\n✦ genki2（やる気効果を2.2倍適用）\n✦ inlesson2",
        },
        card: {
            name: "あなたにあげる",
            name_kr: "당신에게 줄게",
            desc: "✦ 이후 3턴 간, 턴 종료 시 원기의 60%만큼 파라미터 상승 \n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 以降の3ターン間、ターン終了時、元気の60%分パラメータ上昇 \n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 이후 3턴 간, 턴 종료 시 원기의 80%만큼 파라미터 상승 \n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 以降の3ターン間、ターン終了時、元気の80%分パラメータ上昇 \n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrtemari_yukidokenidist", name: "눈녹을 쯤에", name_en: "Yukidokeni", osusume: "enthusiasm", name_ja: "雪解けに", rarity: "PSSR", category: "season", releasedAt: "2025-02-28", plan: "anomaly", source: "dist", youtube_url: "https://youtu.be/ZnUy-qYDhAo?si=6Awhdq0VlneX_z9s",
        item: {
            name: "勝利の1枚",
            name_kr: "승리의 1장",
            desc: "턴 개시 시 지침이 강기인 경우\n✦ genki6\n✦ inlesson2",
            desc_ja: "ターン開始時、強気の場合、\n✦ genki6\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 개시 시 지침이 강기인 경우\n✦ genki8\n✦ inlesson2",
            desc_ja: "ターン開始時、強気の場合、\n✦ genki8\n✦ inlesson2",
        },
        card: {
            name: "おてつき注意！",
            name_kr: "오답 주의!",
            desc: "startingcard\n✦ 이후 5턴 간, 턴 개시 시 지침이 강기가 아닌 경우 강기로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ 以降の5ターンの間、ターンの開始時、非強気の場合、強気に変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "startingcard\n✦ 이후 5턴 간, 턴 개시 시 지침이 강기가 아닌 경우 강기로 지침 변경\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ 以降の5ターンの間、ターンの開始時、非強気の場合、強気に変更\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrchina_yukidokenilimited", name: "눈녹을 쯤에", name_en: "Yukidokeni", osusume: "goodimpression", name_ja: "雪解けに", rarity: "PSSR", category: "season", releasedAt: "2025-02-28", plan: "logic", source: "limited", jumpTime2: 9.3, youtube_url: "https://youtu.be/ZnUy-qYDhAo?si=6Awhdq0VlneX_z9s",
        item: {
            name: "春のおとずれ",
            name_kr: "봄의 방문",
            desc: "카드 코스트로 강화 상태를 소비했을 때 호인상이 3이상인 경우\n✦ goodimpression2\n✦ motivation1\n✦ hpreduce1\n✦ inlesson4",
            desc_ja: "スキルカードコストで強化状態を消費した時、好印象が3以上の場合、\n✦ goodimpression2\n✦ motivation1\n✦ hpreduce1\n✦ inlesson4",
        },
        itemplus: {
            desc: "카드 코스트로 강화 상태를 소비했을 때 호인상이 3이상인 경우\n✦ goodimpression2\n✦ motivation1\n✦ inlesson4",
            desc_ja: "スキルカードコストで強化状態を消費した時、好印象が3以上の場合、\n✦ goodimpression2\n✦ motivation1\n✦ inlesson4",
        },
        card: {
            name: "ちいさなおひさま",
            name_kr: "작은 햇님",
            desc: "의욕 소비 1\n✦ goodimpression3\n✦ 다음 턴 draw1\n✦ 호인상이 10이상인 경우 호인상의 140%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "やる気消費\n✦ goodimpression3\n✦ 次のターン、draw1\n✦ 好印象が10以上の場合、好印象の140%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "의욕 소비 1\n✦ goodimpression3\n✦ 다음 턴 draw1\n✦ 호인상이 10이상인 경우 호인상의 220%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "やる気消費\n✦ goodimpression3\n✦ 次のターン、draw1\n✦ 好印象が10以上の場合、好印象の220%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        },
    },
    {
        id: "ssrmao_yukidokenilimited", name: "눈녹을 쯤에", name_en: "Yukidokeni", osusume: "fullpower", name_ja: "雪解けに", rarity: "PSSR", category: "season", releasedAt: "2025-03-10", plan: "anomaly", source: "limited", jumpTime2: 11.4, youtube_url: "https://youtu.be/ZnUy-qYDhAo?si=6Awhdq0VlneX_z9s",
        item: {
            name: "まあるい春色",
            name_kr: "동그란 봄의 색",
            desc: "전력으로 지침 변경 시 강기로 지침 변경된 횟수가 1회 이상인 경우\n✦ 전력 효과 액티브 카드의 파라미터 값 증가+11\n✦ 다음 턴 온존 2단계로 지침 변경\n✦ hpreduce2\n✦ inlesson2",
            desc_ja: "全力になった時、強気になった回数が1回以上の場合、\n✦ 全力効果のアクティブスキルカードのパラメータ値増加+11\n✦ 次のターン、温存2段階目に変更\n✦ hpreduce2\n✦ inlesson2",
        },
        itemplus: {
            desc: "전력으로 지침 변경 시 강기로 지침 변경된 횟수가 1회 이상인 경우\n✦ 전력 효과 액티브 카드의 파라미터 값 증가+11\n✦ 다음 턴 온존 2단계로 지침 변경\n✦ inlesson2",
            desc_ja: "全力になった時、強気になった回数が1回以上の場合、\n✦ 全力効果のアクティブスキルカードのパラメータ値増加+11\n✦ 次のターン、温存2段階目に変更\n✦ inlesson2",
        },
        card: {
            name: "頬張る3色",
            name_kr: "입안 가득 3색",
            desc: "✦ 강기로 지침 변경\n✦ fullpower5\n✦ 전력 효과 액티브 카드의 파라미터 값 증가+2\n✦ 다음 턴 온존으로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ fullpower5\n✦ 全力効果のアクティブスキルカードのパラメータ値増加+2\n✦ 次のターン、温存に変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 강기로 지침 변경\n✦ fullpower5\n✦ 전력 효과 액티브 카드의 파라미터 값 증가+4\n✦ 다음 턴 온존으로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ fullpower5\n✦ 全力効果のアクティブスキルカードのパラメータ値増加+4\n✦ 次のターン、温存に変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrlilja_sakuradist", name: "벚꽃 포토그래프", name_en: "Sakura Photograph", osusume: "fullpower", name_ja: "桜フォトグラフ", category: "season", releasedAt: "2025-04-01", rarity: "PSSR", plan: "anomaly", source: "dist", youtube_url: "https://youtu.be/CcA49B2t7j4?si=gG3MWuAlBx7zQEBR",
        item: {
            name: "積み重ねた努力",
            name_kr: "쌓아온 노력",
            desc: "턴 개시 시 레슨 중 얻은 누계 전력치가 5이상인 경우\n✦ genki6\n✦ inlesson2",
            desc_ja: "ターン開始時、このレッスン中累計全力値が5以上の場合、\n✦ genki6\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 개시 시 레슨 중 얻은 누계 전력치가 5이상인 경우\n✦ genki8\n✦ inlesson2",
            desc_ja: "ターン開始時、このレッスン中累計全力値が5以上の場合、\n✦ genki8\n✦ inlesson2",
        },
        card: {
            name: "放課後おしゃべり",
            name_kr: "방과 후 수다",
            desc: "✦ fullpower2\n✦ 다음 턴 param8(누계 전력치의 300% 만큼 파라미터 상승량 증가)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ fullpower2\n✦ 次のターン、param8（累計全力値の300%分、パラメータ上昇量増加）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ fullpower5\n✦ 다음 턴 param8(누계 전력치의 300% 만큼 파라미터 상승량 증가)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ fullpower5\n✦ 次のターン、param8（累計全力値の300%分、パラメータ上昇量増加）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrsumika_sakuralimited", name: "벚꽃 포토그래프", name_en: "Sakura Photograph", osusume: "goodcondition", name_ja: "桜フォトグラフ", category: "season", releasedAt: "2025-04-01", rarity: "PSSR", jumpTime2: 10.3, plan: "sense", source: "limited", youtube_url: "https://youtu.be/CcA49B2t7j4?si=gG3MWuAlBx7zQEBR",
        item: {
            name: "Pっち",
            name_kr: "P치",
            desc: "집중이 8이상인 경우 카드를 2회 사용할 때마다 \n✦ goodcondition3 \n✦ 집중 소비 1",
            desc_ja: "集中が8以上の場合、スキルカードを2回使用するごとに、\n✦ goodcondition3 \n✦ 集中消費1",
        },
        itemplus: {
            desc: "집중이 3이상인 경우 카드를 2회 사용할 때마다 \n✦ goodcondition3 \n✦ 집중 소비 1",
            desc_ja: "集中が3以上の場合、スキルカードを2回使用するごとに、\n✦ goodcondition3 \n✦ 集中消費1",
        },
        card: {
            name: "ヒーローと出会い",
            name_kr: "히어로와의 만남",
            desc: "✦ goodcondition4\n✦ concentration1 \n✦ 호조가 4턴 이상인 경우 다음 턴 use1\n✦ 호조가 12턴 이상인 경우 2턴 후 use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodcondition4\n✦ concentration1 \n✦ 好調が4ターン以上の場合、次のターン、use1\n✦ 好調が12ターン以上の場合、2ターン後、use1\n <span style='color:#8B8FD8'>nooverlab limit1",

        },
        cardplus: {
            desc: "✦ goodcondition4\n✦ concentration2 \n✦ 호조가 4턴 이상인 경우 다음 턴 use1\n✦ 호조가 12턴 이상인 경우 2턴 후 use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodcondition4\n✦ concentration2 \n✦ 好調が4ターン以上の場合、次のターン、use1\n✦ 好調が12ターン以上の場合、2ターン後、use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrsaki_sakuralimited", name: "벚꽃 포토그래프", name_en: "Sakura Photograph", osusume: "fullpower", name_ja: "桜フォトグラフ", category: "season", rarity: "PSSR", releasedAt: "2025-04-11", plan: "anomaly", jumpTime2: 11.4, source: "limited", youtube_url: "https://youtu.be/CcA49B2t7j4?si=gG3MWuAlBx7zQEBR",
        item: {
            name: "運命の出逢い",
            name_kr: "운명적인 인연",
            desc: "턴 개시 후 지침이 전력일 경우\n✦ genki10\n✦ fullpower3\n✦ 손패 카드의 파라미터 값 증가+10\n✦ 다음 턴 온존으로 지침 변경\n✦ hpreduce3\n✦ inlesson1",
            desc_ja: "ターン開始後、全力の場合、\n✦ genki10\n✦ fullpower3\n✦ 手札のパラメータ値増加+10\n✦ 次のターン、温存に変更\n✦ hpreduce3\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 후 지침이 전력일 경우\n✦ genki10\n✦ fullpower3\n✦ 손패 카드의 파라미터 값 증가+10\n✦ 다음 턴 온존으로 지침 변경\n✦ inlesson1",
            desc_ja: "ターン開始後、全力の場合、\n✦ genki10\n✦ fullpower3\n✦ 手札のパラメータ値増加+10\n✦ 次のターン、温存に変更\n✦ inlesson1",
        },
        card: {
            name: "あの日、この場所で",
            name_kr: "그 날, 그 장소에서",
            desc: "hpreduce6\n✦ fullpower10\n✦ 덱 혹은 버림패에 있는 카드를 선택해 보류로 이동\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce6\n✦ fullpower10\n✦ 山札か捨札にあるスキルカードを選択し、保留に移動\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce4\n✦ fullpower10\n✦ 덱 혹은 버림패에 있는 카드를 2장 선택해 보류로 이동\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\n✦ fullpower10\n✦ 山札か捨札にあるスキルカードを2枚選択し、保留に移動\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrrinami_howlingdist", name: "Howling over the World", osusume: "concentration", rarity: "PSSR", releasedAt: "2025-05-29", category: "live", plan: "sense", source: "dist", youtube_url: "https://youtu.be/NBJ67a459u8?si=n1AX0T-I27T5_Jjz",
        item: {
            name: "世界を救ったマイク",
            name_kr: "세계를 구한 마이크",
            desc: "집중 효과의 카드 사용 후\n✦ 소비체력 감소 2턴\n✦ inlesson2",
            desc_ja: "集中効果のスキルカード使用後、\n✦ 消費体力減少2ターン\n✦ inlesson2",
        },
        itemplus: {
            desc: "집중 효과의 카드 사용 후\n✦ 소비체력 감소 2턴\n✦ inlesson3",
            desc_ja: "集中効果のスキルカード使用後、\n✦ 消費体力減少2ターン\n✦ inlesson3",
        },
        card: {
            name: "どんな世界でも",
            name_kr: "어떤 세계라도",
            desc: "✦ param7 (집중 효과 2배 적용)\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param7（集中効果を2倍適用）\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param17 (집중 효과 2배 적용)\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param17（集中効果を2倍適用）\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrchina_howlinglimited", name: "Howling over the World", osusume: "enthusiasm", rarity: "PSSR", releasedAt: "2025-05-29", category: "live", plan: "anomaly", source: "limited", jumpTime2: 8.1, youtube_url: "https://youtu.be/NBJ67a459u8?si=n1AX0T-I27T5_Jjz",
        item: {
            name: "伝説のidol装備",
            name_kr: "전설의 idol 장비",
            desc: "직접 효과로 지침을 강기로 변경할 시 원기가 50이상일 경우 \n✦ 원기의 440% 만큼 파라미터를 상승시키고 원기를 전부 소모\n✦ hpreduce2\n✦ inlesson2",
            desc_ja: "直接効果で強気になった時、元気が50以上の場合、\n✦ 元気の440%分パラメータ上昇させ、元気を0にする\n✦ hpreduce2\n✦ inlesson2",
        },
        itemplus: {
            desc: "직접 효과로 지침을 강기로 변경할 시 원기가 50이상일 경우 \n✦ 원기의 500% 만큼 파라미터를 상승시키고 원기를 전부 소모\n✦ inlesson2",
            desc_ja: "直接効果で強気になった時、元気が50以上の場合、\n✦ 元気の500%分パラメータ上昇させ、元気を0にする\n✦ inlesson2",
        },
        card: {
            name: "次こそは、必ず",
            name_kr: "다음 번엔, 반드시",
            desc: "hpreduce6\n✦ startingcard\n✦ 온존으로 지침 변경\n✦ 멘탈 카드의 원기 수치 증가+8\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce6\n✦ startingcard\n✦ 温存に変更\n✦ メンタルスキルカードの元気値増加+8\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce6\n✦ startingcard\n✦ 온존으로 지침 변경\n✦ 멘탈 카드의 원기 수치 증가+11\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce6\n✦ startingcard\n✦ 温存に変更\n✦ メンタルスキルカードの元気値増加+11\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrlilja_howlinglimited", name: "Howling over the World", osusume: "goodimpression", rarity: "PSSR", releasedAt: "2025-06-09", category: "live", plan: "logic", source: "limited", jumpTime2: 7.3, youtube_url: "https://youtu.be/NBJ67a459u8?si=n1AX0T-I27T5_Jjz",
        item: {
            name: "シルベスター出撃！",
            name_kr: "실베스타 출격!",
            desc: "2턴마다 턴 종료 시 제외에 있는 카드가 8장 이하일 경우 \n✦ 호인상 강화+70% (3턴)\n✦ hpreduce1",
            desc_ja: "2ターンごとのターン終了時、除外にあるスキルカードが8枚以下の場合、\n✦ 好印象強化+70%（3ターン）\n✦ hpreduce1",
        },
        itemplus: {
            desc: "2턴마다 턴 종료 시 제외에 있는 카드가 8장 이하일 경우 \n✦ 호인상 강화+70% (3턴)",
            desc_ja: "2ターンごとのターン終了時、除外にあるスキルカードが8枚以下の場合、\n✦ 好印象強化+70%（3ターン）",
        },
        card: {
            name: "戦う理由",
            name_kr: "싸우는 이유",
            desc: "✦ genki2 \n✦ goodimpression3 \n✦ 호인상 1.1배\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ genki2 \n✦ goodimpression3 \n✦ 好印象1.1倍\n <span style='color:#8B8FD8'>nooverlab",

        },
        cardplus: {
            desc: "✦ genki3 \n✦ goodimpression4 \n✦ 호인상 1.1배\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ genki3 \n✦ goodimpression4 \n✦ 好印象1.1倍\n <span style='color:#8B8FD8'>nooverlab",
        },
    },
    {
        id: "ssrsumika_miracledist", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", name_ja: "ミラクルナナウ(˚∀˚)!", osusume: "goodimpression", category: "live", releasedAt: "2025-08-29", rarity: "PSSR", plan: "logic", source: "dist", youtube_url: "https://youtu.be/dp-x87l413o?si=Hv_16Q1XBERH5SNg",
        item: {
            name: "シェアハピ缶バッジ",
            name_kr: "셰어 해피 캔 배지",
            desc: "2턴 마다\n✦ hprecovery3\n✦ goodimpression1\n✦ inlesson2",
            desc_ja: "2ターンごとに、\n✦ hprecovery3\n✦ goodimpression1\n✦ inlesson2",
        },
        itemplus: {
            desc: "2턴 마다\n✦ hprecovery3\n✦ goodimpression2\n✦ inlesson2",
            desc_ja: "2ターンごとに、\n✦ hprecovery3\n✦ goodimpression2\n✦ inlesson2",
        },
        card: {
            name: "爆盛れ最強ルック",
            name_kr: "역대급 최강의 룩",
            desc: "✦ genki3 \n✦ goodimpression4 \n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki3 \n✦ goodimpression4 \n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",

        },
        cardplus: {
            desc: "✦ genki3 \n✦ goodimpression6 \n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki3 \n✦ goodimpression6 \n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrmao_miraclelimited", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", name_ja: "ミラクルナナウ(˚∀˚)!", osusume: "motivation", category: "live", releasedAt: "2025-08-29", rarity: "PSSR", plan: "logic", source: "limited", jumpTime2: 9.2, youtube_url: "https://youtu.be/dp-x87l413o?si=Hv_16Q1XBERH5SNg",
        item: {
            name: "ミラクルヘッド",
            name_kr: "미라클 헤드폰",
            desc: "턴 개시 시\n✦ 의욕증가량 증가+50%\n✦ 다음 턴 genki2\n✦ hpreduce2\n✦ inlesson1",
            desc_ja: "ターン開始時、\n✦ やる気増加量増加+50%\n✦ 次のターン、genki2\n✦ hpreduce2\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시\n✦ 의욕증가량 증가+50%\n✦ 다음 턴 genki2\n✦ inlesson1",
            desc_ja: "ターン開始時、\n✦ やる気増加量増加+50%\n✦ 次のターン、genki2\n✦ inlesson1",
        },
        card: {
            name: "ドラマチックホリデー",
            name_kr: "드라마틱 홀리데이",
            desc: "✦ 이후 의욕이 6이상이고 액티브 카드를 2회 사용할 때마다 genki7 \n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 以降、やる気が6以上の場合、アクティブスキルカードを2回使用するごとに、genki7\n <span style='color:#8B8FD8'>nooverlab limit1",

        },
        cardplus: {
            desc: "✦ motivation3\n✦ 이후 의욕이 6이상이고 액티브 카드를 2회 사용할 때마다 genki8 \n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ motivation3\n✦ 以降、やる気が6以上の場合、アクティブスキルカードを2回使用するごとに、genki8\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrhiro_miraclelimited", name: "미라클 나나우(˚∀˚)!", name_en: "Mirakulu Na Now(ﾟ∀ﾟ)！", name_ja: "ミラクルナナウ(˚∀˚)!", osusume: "fullpower", category: "live", rarity: "PSSR", jumpTime2: 7.4, releasedAt: "2025-09-08", plan: "anomaly", source: "limited", youtube_url: "https://youtu.be/dp-x87l413o?si=Hv_16Q1XBERH5SNg",
        item: {
            name: "たこやきテクノドッグ",
            name_kr: "타코야키 테크노 독",
            desc: "전력 상태 해제 후 제외패에 「데코레이트 매직」가 1장 이상일 경우\n✦ 「데코레이트 매직」를 보류로 이동\n✦ 「데코레이트 매직」의 전력치 증가+2・파라미터 값 증가+5・체력 소비 코스트 증가+2\n✦ inlesson3",
            desc_ja: "全力を解除後、除外にある「でこれーとまじっく」が1枚以上の場合、\n✦ 「でこれーとまじっく」を保留に移動\n✦ 「でこれーとまじっく」の全力値増加+2・パラメータ値増加+5・体力消費コスト値増加+2\n✦ inlesson3",
        },
        itemplus: {
            desc: "전력 상태 해제 후 제외패에 「데코레이트 매직」가 1장 이상일 경우\n✦ 「데코레이트 매직」를 보류로 이동\n✦ 「데코레이트 매직」의 전력치 증가+2・파라미터 값 증가+12・체력 소비 코스트 증가+2\n✦ inlesson3",
            desc_ja: "全力を解除後、除外にある「でこれーとまじっく」が1枚以上の場合、\n✦ 「でこれーとまじっく」を保留に移動\n✦ 「でこれーとまじっく」の全力値増加+2・パラメータ値増加+12・体力消費コスト値増加+2\n✦ inlesson3",
        },
        card: {
            name: "でこれーとまじっく",
            name_kr: "데코레이트 매직",
            desc: "hpreduce1 \n✦ fullpower2\n✦ genki6\n✦ 누계 전력치의 100%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce1 \n✦ fullpower2\n✦ genki6\n✦ 累計全力値の100%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce1 \n✦ fullpower2\n✦ genki9\n✦ 누계 전력치의 150%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce1 \n✦ fullpower2\n✦ genki9\n✦ 累計全力値の150%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrsaki_gamusyaradist", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", osusume: "enthusiasm", category: "live", releasedAt: "2025-09-29", rarity: "PSSR", plan: "anomaly", source: "dist", youtube_url: "https://youtu.be/RVazZ92UGL8?si=3CuzdLdv9TMvOY5H",
        item: {
            name: "ごちゃまぜパッション",
            name_kr: "뒤죽박죽 열정",
            desc: "턴 개시 시 지침이 강기일 경우 \n✦ 온존으로 지침 변경\n✦ genki6\n✦ inlesson1",
            desc_ja: "ターン開始時、強気の場合、\n✦ 温存に変更\n✦ genki6\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 지침이 강기일 경우 \n✦ 온존으로 지침 변경\n✦ genki10\n✦ inlesson1",
            desc_ja: "ターン開始時、強気の場合、\n✦ 温存に変更\n✦ genki10\n✦ inlesson1",
        },
        card: {
            name: "泥臭くあれ！",
            name_kr: "진흙투성이가 되더라도 해라!",
            desc: "✦ 강기로 지침 변경 \n✦ param10\n✦ genki5\n✦ 다음 턴 온존으로 지침 변경\n✦ 성장 : 직접 효과로 강기로 지침 변경 시 자신의 파라미터 값 증가+4 (최대 4회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更 \n✦ param10\n✦ genki5\n✦ 次のターン、温存に変更\n✦ 成長：直接効果で強気になった時、自身のパラメータ値増加+4（4回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 강기로 지침 변경 \n✦ param10\n✦ genki10\n✦ 다음 턴 온존으로 지침 변경\n✦ 성장 : 직접 효과로 강기로 지침 변경 시 자신의 파라미터 값 증가+4 (최대 4회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更 \n✦ param10\n✦ genki10\n✦ 次のターン、温存に変更\n✦ 成長：直接効果で強気になった時、自身のパラメータ値増加+4（4回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrkotone_gamusyaralimited", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", osusume: "goodcondition", category: "live", releasedAt: "2025-09-29", jumpTime2: 8.3, rarity: "PSSR", plan: "sense", source: "limited", youtube_url: "https://youtu.be/RVazZ92UGL8?si=3CuzdLdv9TMvOY5H",
        item: {
            name: "フレフレあたし！",
            name_kr: "힘내라 힘내라 나 자신!",
            desc: "액티브 카드 사용 후 절호조 상태일 경우 \n✦ use1\n✦ draw1\n✦ hpreduce1\n✦ inlesson2",
            desc_ja: "アクティブスキルカード使用後、絶好調状態の場合、\n✦ use1\n✦ draw1\n✦ hpreduce1\n✦ inlesson2",
        },
        itemplus: {
            desc: "액티브 카드 사용 후 절호조 상태일 경우 \n✦ use1\n✦ draw2\n✦ inlesson2",
            desc_ja: "アクティブスキルカード使用後、絶好調状態の場合、\n✦ use1\n✦ draw2\n✦ inlesson2",
        },
        card: {
            name: "かましちゃえ♪",
            name_kr: "한 방 먹여 버려!",
            desc: "✦ goodcondition2 \n✦ goodconditionz1\n✦ 절호조가 5턴 이상인 경우 호조의 350%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ goodcondition2 \n✦ goodconditionz1\n✦ 絶好調が5ターン以上の場合、好調の350%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "✦ goodcondition3 \n✦ goodconditionz2\n✦ 절호조가 5턴 이상인 경우 호조의 350%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ goodcondition3 \n✦ goodconditionz2\n✦ 絶好調が5ターン以上の場合、好調の350%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        },
    },
    {
        id: "ssrtemari_gamusyaralimited", name: "닥치는 대로 가자!", name_en: "GAMUSHARA NI IKOU!", name_ja: "がむしゃらに行こう！", osusume: "goodimpression", category: "live", releasedAt: "2025-10-10", jumpTime2: 6.5, rarity: "PSSR", plan: "logic", source: "limited", youtube_url: "https://youtu.be/RVazZ92UGL8?si=3CuzdLdv9TMvOY5H",
        item: {
            name: "高くジャンプ！",
            name_kr: "높게 점프!",
            desc: "한 턴 내에 카드를 2회 사용할 때마다\n✦ genki5\n✦ 호인상 증가량 증가+50% (1턴)\n✦ hpreduce1\n✦ inlesson2",
            desc_ja: "ターン内にスキルカードを2回使用するごとに、\n✦ genki5\n✦ 好印象増加量増加+50%（1ターン）\n✦ hpreduce1\n✦ inlesson2",
        },
        itemplus: {
            desc: "한 턴 내에 카드를 2회 사용할 때마다\n✦ genki7\n✦ 호인상 증가량 증가+50% (1턴)\n✦ inlesson2",
            desc_ja: "ターン内にスキルカードを2回使用するごとに、\n✦ genki7\n✦ 好印象増加量増加+50%（1ターン）\n\n✦ inlesson2",
        },
        card: {
            name: "空まで一直線",
            name_kr: "하늘까지 일직선",
            desc: "✦ goodimpression3\n✦ 호인상 강화+20%\n✦ use1\n✦ 소비체력 증가 1턴\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ goodimpression3\n✦ 好印象強化+20%\n✦ use1\n✦ 消費体力増加1ターン\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "✦ goodimpression4\n✦ 호인상 강화+20%\n✦ use1\n✦ 소비체력 증가 1턴\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ goodimpression4\n✦ 好印象強化+20%\n✦ use1\n✦ 消費体力増加1ターン\n <span style='color:#8B8FD8'>nooverlab",
        },
    },
    {
        id: "ssrmisuzu_endlessdist", name: "ENDLESS DANCE", osusume: "goodimpression", rarity: "PSSR", plan: "logic", source: "dist", releasedAt: "2026-02-27", category: "live", youtube_url: "https://youtu.be/j38KXTf08Rs?si=Axb5vfeKIrhRR9K7",
        item: {
            name: "箱庭のバラ",
            name_kr: "상자 속 정원의 장미",
            desc: "멘탈 카드 사용 후 호인상이 6이상인 경우\n✦ genki1\n✦ goodimpression1\n✦ inlesson2",
            desc_ja: "メンタルスキルカード使用後、好印象が6以上の場合、\n✦ genki1\n✦ goodimpression1\n✦ inlesson2",
        },
        itemplus: {
            desc: "멘탈 카드 사용 후 호인상이 6이상인 경우\n✦ genki1\n✦ goodimpression2\n✦ inlesson2",
            desc_ja: "メンタルスキルカード使用後、好印象が6以上の場合、\n✦ genki1\n✦ goodimpression2\n✦ inlesson2",
        },
        card: {
            name: "虜になあれ",
            name_kr: "포로가 되어라",
            desc: "✦ goodimpression3\n✦ 호인상강화+50% (5턴)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression3\n✦ 好印象強化+50% (5ターン)\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ goodimpression5\n✦ 호인상강화+50% (5턴)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression5\n✦ 好印象強化+50% (5ターン)\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrume_endlesslimited", name: "ENDLESS DANCE", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "limited", jumpTime2: 7.4, category: "live", releasedAt: "2026-02-27", youtube_url: "https://youtu.be/j38KXTf08Rs?si=Axb5vfeKIrhRR9K7",
        item: {
            name: "知らない世界へ",
            name_kr: "알지 못하는 세계로",
            desc: "집중 효과의 카드를 3회 사용할 때마다\n✦ 제외패에 있는 카드 2장 당 concentration1",
            desc_ja: "集中効果のスキルカードを3回使用するごとに、\n✦ 除外にあるスキルカード2枚につきconcentration1",
        },
        itemplus: {
            desc: "집중 효과의 카드를 3회 사용할 때마다\n✦ 제외패에 있는 카드 2장 당 concentration1\n✦ genki2",
            desc_ja: "集中効果のスキルカードを3回使用するごとに、\n✦ 除外にあるスキルカード2枚につきconcentration1\n✦ genki2",
        },
        card: {
            name: "狂い咲け！",
            name_kr: "미친 듯이 피어라!",
            desc: "✦ concentration1\n✦ use1\n✦ 제외패에 있는 카드가 4장 이상인 경우 param5\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ concentration1\n✦ use1\n✦ 除外にあるスキルカードが4枚以上にの場合、param5\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "✦ concentration3\n✦ use1\n✦ 제외패에 있는 카드가 4장 이상인 경우 param5\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ concentration3\n✦ use1\n✦ 除外にあるスキルカードが4枚以上にの場合、param5\n <span style='color:#8B8FD8'>nooverlab",
        }
    },
    {
        id: "ssrsena_endlesslimited", name: "ENDLESS DANCE", osusume: "enthusiasm", rarity: "PSSR", plan: "anomaly", source: "limited", jumpTime2: 7.3, category: "live", releasedAt: "2026-03-09", youtube_url: "https://youtu.be/j38KXTf08Rs?si=Axb5vfeKIrhRR9K7",
        item: {
            name: "ユートピアへの誘い",
            name_kr: "유토피아에서의 초대",
            desc: "직접 효과로 강기로 지침 변경 시 전력치가 5이상일 경우\n✦ genki4\n✦ 액티브 카드의 파라미터 값 증가+3\n✦ 전력치 저하 2\n✦ 다음 턴 draw1",
            desc_ja: "直接効果で強気にになった時、全力値が5以上に場合、\n✦ genki4\n✦ アクティブスキルカードのパラメータ値増加+3\n✦ 全力値低下2\n✦ 次のターン、draw1",
        },
        itemplus: {
            desc: "직접 효과로 강기로 지침 변경 시 전력치가 5이상일 경우\n✦ genki6\n✦ 액티브 카드의 파라미터 값 증가+3\n✦ 전력치 저하 2\n✦ 다음 턴 draw1",
            desc_ja: "直接効果で強気にになった時、全力値が5以上に場合、\n✦ genki6\n✦ アクティブスキルカードのパラメータ値増加+3\n✦ 全力値低下2\n✦ 次のターン、draw1",
        },
        card: {
            name: "踊り狂え！",
            name_kr: "미친 듯이 춤춰라!",
            desc: "✦ 강기로 지침 변경\n✦ param2\n✦ genki2\n✦ fullpower2\n✦ 성장 : 직접 효과로 강기로 지침 변경 시 자신의 파라미터 값 증가+2・원기 수치 증가+1\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ 強気に変更\n✦ param2\n✦ genki2\n✦ fullpower2\n✦ 成長：直接効果で強気になった時、自身のパラメータ値増加+2・元気値増加+1\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "✦ 강기로 지침 변경\n✦ param2 (2회)\n✦ genki2\n✦ fullpower2\n✦ 성장 : 직접 효과로 강기로 지침 변경 시 자신의 파라미터 값 증가+2・원기 수치 증가+1\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ 強気に変更\n✦ param2（2回）\n✦ genki2\n✦ fullpower2\n✦ 成長：直接効果で強気になった時、自身のパラメータ値増加+2・元気値増加+1\n <span style='color:#8B8FD8'>nooverlab",
        }
    },
    {
        id: "ssrsaki_gomywaydist", name: "GO MY WAY!!", osusume: "goodcondition", rarity: "PSSR", plan: "sense", source: "dist", category: "live", jumpTime2: 7.4, releasedAt: "2026-06-26",
        item: {
            name: "ふらいとライオン",
            name_kr: "플라이트 라이온",
            desc: "턴 개시 시 호조가 6턴 이상일 경우\n✦ goodconditionz3\n✦ 소비체력 감소 2턴\n✦ inlesson1",
            desc_ja: "ターン開始時、好調が6ターン以上の場合、\n✦ goodconditionz3\n✦ 消費体力減少2ターン\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 호조가 6턴 이상일 경우\n✦ goodconditionz4\n✦ 소비체력 감소 3턴\n✦ inlesson1",
            desc_ja: "ターン開始時、好調が6ターン以上の場合、\n✦ goodconditionz4\n✦ 消費体力減少3ターン\n✦ inlesson1",
        },
        card: {
            name: "伝説への挑戦",
            name_kr: "전설을 향한 도전",
            desc: "param4\n✦ 절호조 상태일 경우 param10 (호조 효과 3배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "param4\n✦ 絶好調状態の場合、param10（好調効果を3倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "param8\n✦ 절호조 상태일 경우 param20 (호조 효과 3배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "param8\n✦ 絶好調状態の場合、param20（好調効果を3倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrkotone_gomywaylimited", name: "GO MY WAY!!", osusume: "fullpower", rarity: "PSSR", plan: "anomaly", source: "limited", category: "live", jumpTime2: 7.4, releasedAt: "2026-06-26",
        item: {
            name: "あこがれチャージャー",
            name_kr: "동경하는 마음 충전기",
            desc: "전력으로 지침 변경 시\n✦ 전력 강화+25%\n✦ inlesson4",
            desc_ja: "全力になった時、\n✦ 全力強化+25%\n✦ inlesson4",
        },
        itemplus: {
            desc: "전력으로 지침 변경 시\n✦ 전력 강화+35%\n✦ inlesson4",
            desc_ja: "全力になった時、\n✦ 全力強化+35%\n✦ inlesson4",
        },
        card: {
            name: "弱気じゃいられない！",
            name_kr: "약한 마음으로 있을 수 없어!",
            desc: "✦ use1\n✦ 이후 2회까지 전력 상태 해제 후 지침이 전력이 아닐 경우 fullpower9\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ use1\n✦ 以降2回まで、全力を解除後、非全力状態の場合、fullpower9\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ use1\n✦ 이후 2회까지 전력 상태 해제 후 지침이 전력이 아닐 경우 fullpower10\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ use1\n✦ 以降2回まで、全力を解除後、非全力状態の場合、fullpower10\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrume_gomywaylimited", name: "GO MY WAY!!", osusume: "goodimpression", rarity: "PSSR", plan: "logic", source: "limited", category: "live", jumpTime2: 8.2, releasedAt: "2026-07-08",
        item: {
            name: "アイドル博士の必需品",
            name_kr: "아이돌 박사의 필수품",
            desc: "호인상이 10이상일 경우 액티브 카드를 2회 사용할 때마다\n✦ goodimpression6\n✦ 다음 턴 draw1\n✦ inlesson2",
            desc_ja: "好印象が10以上の場合、アクティブスキルカードを2回使用するごとに、\n✦ goodimpression6\n✦ 次のターン、draw1\n✦ inlesson2",
        },
        itemplus: {
            desc: "호인상이 10이상일 경우 액티브 카드를 2회 사용할 때마다\n✦ goodimpression6\n✦ 다음 턴 draw1\n✦ inlesson3",
            desc_ja: "好印象が10以上の場合、アクティブスキルカードを2回使用するごとに、\n✦ goodimpression6\n✦ 次のターン、draw1\n✦ inlesson3",
        },
        card: {
            name: "これぞアイドル！",
            name_kr: "이것이 아이돌!",
            desc: "✦ goodimpression2\n✦ 호인상이 10이상일 경우 다음 턴 호인상의 300%만큼 파라미터 상승\n✦ 호인상이 15이상일 경우 2턴 후 호인상의 500%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression2\n✦ 好印象が10以上の場合、次のターン、好印象の300%分パラメータ上昇\n✦ 好印象が15以上の場合、2ターン後、好印象の500%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ goodimpression2\n✦ 호인상이 10이상일 경우 다음 턴 호인상의 440%만큼 파라미터 상승\n✦ 호인상이 15이상일 경우 2턴 후 호인상의 550%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression2\n✦ 好印象が10以上の場合、次のターン、好印象の440%分パラメータ上昇\n✦ 好印象が15以上の場合、2ターン後、好印象の550%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrsena_summer2dist", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", rarity: "PSSR", plan: "sense", osusume: "concentration", source: "dist", category: "gravia", jumpTime2: 7.4, releasedAt: "2026-08-17", youtube_url: "https://youtu.be/ebTsJRw7e0c?si=5flzzHh-cGgEQhNd",
        item: {
            name: "溶けてゆく夏",
            name_kr: "녹아가는 여름",
            desc: "3턴 마다 \n✦ genki3\n✦ concentration2\n✦ inlesson2",
            desc_ja: "3ターンごとに\n✦ genki3\n✦ concentration2\n✦ inlesson2",
        },
        itemplus: {
            desc: "3턴 마다 \n✦ genki5\n✦ concentration3\n✦ inlesson2",
            desc_ja: "3ターンごとに\n✦ genki5\n✦ concentration3\n✦ inlesson2",
        },
        card: {
            name: "見惚れる横顔",
            name_kr: "반할 듯한 옆모습",
            desc: "✦ concentration1\n✦ 집중 강화 15% (3턴)\n✦ 집중이 3이상일 경우 param13 (집중 효과 1.5배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ concentration1\n✦ 集中強化15%（3ターン）\n✦ 集中が3以上の場合、param13（集中効果を1.5倍適用）\n <span style = 'color:#8B8FD8' > nooverlab limit1",
        },
        cardplus: {
            desc: "✦ concentration3\n✦ 집중 강화 15% (3턴)\n✦ 집중이 3이상일 경우 param13 (집중 효과 1.5배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ concentration3\n✦ 集中強化15%（3ターン）\n✦ 集中が3以上の場合、param13（集中効果を1.5倍適用）\n <span style = 'color:#8B8FD8' > nooverlab limit1",
        }
    },
    {
        id: "ssrtemari_summer2limited", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", osusume: "enthusiasm", rarity: "PSSR", plan: "anomaly", source: "limited", category: "gravia", jumpTime2: 9.1, releasedAt: "2026-08-17", youtube_url: "https://youtu.be/ebTsJRw7e0c?si=5flzzHh-cGgEQhNd",
        item: {
            name: "夏を編んだ影",
            name_kr: "여름을 엮어 만든 그림자",
            desc: "강기 효과의 카드 사용 시 지침이 강기 2단계일 경우\n✦ 강기 강화 +35%\n✦ 다음 턴 온존으로 지침 변경\n✦ inlesson2",
            desc_ja: "強気効果のスキルカード使用時、強気2段階目の場合、\n✦ 強気強化+35%\n✦ 次のターン、温存に変更\n✦ inlesson2",
        },
        itemplus: {
            desc: "강기 효과의 카드 사용 시 지침이 강기 2단계일 경우\n✦ 강기 강화 +60%\n✦ 다음 턴 온존으로 지침 변경\n✦ inlesson2",
            desc_ja: "強気効果のスキルカード使用時、強気2段階目の場合、\n✦ 強気強化+60%\n✦ 次のターン、温存に変更\n✦ inlesson2",
        },
        card: {
            name: "夏風の通り道",
            name_kr: "여름바람이 지나가는 길",
            desc: "✦ 온존으로 지침 변경\n✦ genki5\n✦ 지침이 강기일 경우 다음 턴 강기 2단계로 변경\n✦ 이후 2회까지 직접 효과로 강기 2단계로 지침 변경 시, 다음에 사용하는 카드의 체력소비를 0으로 고정 (1회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 温存に変更\n✦ genki5\n✦ 強気の場合、次のターン、強気2段階目に変更\n✦ 以降2回まで、直接効果で強気2段階目になった時、次に使用したスキルカードの消費体力を0にする（1回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 온존으로 지침 변경\n✦ genki13\n✦ 지침이 강기일 경우 다음 턴 강기 2단계로 변경\n✦ 이후 2회까지 직접 효과로 강기 2단계로 지침 변경 시, 다음에 사용하는 카드의 체력소비를 0으로 고정 (1회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 温存に変更\n✦ genki13\n✦ 強気の場合、次のターン、強気2段階目に変更\n✦ 以降2回まで、直接効果で強気2段階目になった時、次に使用したスキルカードの消費体力を0にする（1回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrmisuzu_summer2limited", name: "「저기, 말할 게 있어.」", name_ja: "「ねえ、言っちゃうよ。」", name_en: "\"Listen... I have to say it.\"", osusume: "concentration", rarity: "PSSR", plan: "sense", source: "limited", category: "gravia", jumpTime2: 9.5, releasedAt: "2026-08-26", youtube_url: "https://youtu.be/ebTsJRw7e0c?si=5flzzHh-cGgEQhNd",
        item: {
            name: "夏の足音",
            name_kr: "여름의 발소리",
            desc: "카드 코스트로 강화 상태를 소비했을 때 집중이 13이상인 경우\n✦ concentration2\n✦ 집중 강화 5% (1턴)\n✦ genki1",
            desc_ja: "スキルカードコストで強化状態を消費した時、集中が13以上の場合、\n✦ concentration2\n✦ 集中強化5%（1ターン）\n✦ genki1",
        },
        itemplus: {
            desc: "카드 코스트로 강화 상태를 소비했을 때 집중이 13이상인 경우\n✦ concentration3\n✦ 집중 강화 5% (1턴)\n✦ genki1",
            desc_ja: "スキルカードコストで強化状態を消費した時、集中が13以上の場合、\n✦ concentration3\n✦ 集中強化5%（1ターン）\n✦ genki1",
        },
        card: {
            name: "波間に揺れる光",
            name_kr: "물결 사이로 흔들리는 빛",
            desc: "집중 소비 2\n✦ param3 (집중 효과 2배 적용)\n✦ 집중 증가량 추가+1 (4턴)\n✦ 다음 턴 draw2\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "集中消費2\n✦ param3（集中効果を2倍適用）\n✦ 集中増加量追加+1（4ターン）\n✦ 次のターン、draw2\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "집중 소비 1\n✦ param7 (집중 효과 2배 적용)\n✦ 집중 증가량 추가+1 (4턴)\n✦ 다음 턴 draw2\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "集中消費1\n✦ param7（集中効果を2倍適用）\n✦ 集中増加量追加+1（4ターン）\n✦ 次のターン、draw2\n <span style='color:#8B8FD8'>nooverlab",
        }
    },
    {
        id: "ssrume_halloween2dist", name: "Agitato", osusume: "fullpower", rarity: "PSSR", plan: "anomaly", source: "dist", category: "gravia", jumpTime2: 9.5, releasedAt: "2026-09-30", youtube_url: "https://youtu.be/hSg9Yb28vZA?si=KyAR4ctKezAZiB8o",
        item: {
            name: "小悪魔の色気",
            name_kr: "소악마의 색기",
            desc: "턴 개시 시 지침이 전력일 경우 \n✦ genki7\n✦ fullpower1\n✦ inlesson2",
            desc_ja: "ターン開始時、全力の場合、\n✦ genki7\n✦ fullpower1\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 개시 시 지침이 전력일 경우 \n✦ genki7\n✦ fullpower2\n✦ inlesson2",
            desc_ja: "ターン開始時、全力の場合、\n✦ genki7\n✦ fullpower2\n✦ inlesson2",
        },
        card: {
            name: "悪戯ハートジャック",
            name_kr: "장난스러운 하트 재킹",
            desc: "✦ param4 (2회)\n✦ 성장 : 전력 효과의 카드를 2회 사용할 때마다 자신의 파라미터 값 증가+8 (최대 3회)\n <span style = 'color:#8B8FD8'> nooverlab limit1",
            desc_ja: "✦ param4（2回）\n✦ 成長：全力効果のスキルカードを2回使用するごとに、自身のパラメータ値増加+8（3回まで）\n <span style = 'color:#8B8FD8'> nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param4 (2회)\n✦ 성장 : 전력 효과의 카드를 2회 사용할 때마다 자신의 파라미터 값 증가+15 (최대 3회)\n <span style = 'color:#8B8FD8'> nooverlab limit1",
            desc_ja: "✦ param4（2回）\n✦ 成長：全力効果のスキルカードを2回使用するごとに、自身のパラメータ値増加+15（3回まで）\n <span style = 'color:#8B8FD8'> nooverlab limit1",
        }
    },
    {
        id: "ssrlilja_halloween2limited", name: "Agitato", osusume: "goodcondition", rarity: "PSSR", plan: "sense", source: "limited", category: "gravia", jumpTime2: 8.0, releasedAt: "2026-09-30", youtube_url: "https://youtu.be/hSg9Yb28vZA?si=KyAR4ctKezAZiB8o",
        item: {
            name: "天性の才能",
            name_kr: "천성의 재능",
            desc: "카드 사용 후 손패에 졸음 카드가 1장 이상일 경우 \n✦ 호조의 30%만큼 파라미터 상승",
            desc_ja: "スキルカード使用後、手札の眠気が1枚以上の場合、\n✦ 好調の30%分パラメータ上昇",
        },
        itemplus: {
            desc: "카드 사용 후 손패에 졸음 카드가 1장 이상일 경우 \n✦ genki1\n✦ 호조의 50%만큼 파라미터 상승",
            desc_ja: "スキルカード使用後、手札の眠気が1枚以上の場合、\n✦ genki1\n✦ 好調の50%分パラメータ上昇",
        },
        card: {
            name: "無自覚チャーム",
            name_kr: "무자각 유혹",
            desc: "호조가 8턴 이상일 경우 사용 가능\n✦ goodcondition10\n✦ 졸음 카드를 덱의 맨 앞에 생성\n✦ 다음 턴 draw2・use1\n✦ 2턴 후 draw1\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "好調が8ターン以上の場合、使用可\n✦ goodcondition10\n✦ 眠気を山札の一番上に生成\n✦ 次のターン、draw2・use1\n✦ 2ターン後、draw1\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "호조가 8턴 이상일 경우 사용 가능\n✦ goodcondition10\n✦ 졸음 카드를 덱의 맨 앞에 생성\n✦ 다음 턴 draw2・use1\n✦ 2턴 후 draw2\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "好調が8ターン以上の場合、使用可\n✦ goodcondition10\n✦ 眠気を山札の一番上に生成\n✦ 次のターン、draw2・use1\n✦ 2ターン後、draw2\n <span style='color:#8B8FD8'>nooverlab",
        }
    },
    {
        id: "ssrsaki_halloween2limited", name: "Agitato", osusume: "motivation", rarity: "PSSR", plan: "logic", source: "limited", category: "gravia", jumpTime2: 9.4, releasedAt: "2026-10-09", youtube_url: "https://youtu.be/hSg9Yb28vZA?si=KyAR4ctKezAZiB8o",
        item: {
            name: "規格外の魅力",
            name_kr: "규격 외의 매력",
            desc: "의욕이 5이상일 경우 멘탈 카드를 2회 사용할 때마다 \n✦ motivation4\n✦ 소비체력 절감 1\n✦ inlesson2",
            desc_ja: "やる気が5以上の場合、メンタルスキルカードを2回使用するごとに、\n✦ motivation4\n✦ 消費体力削減1\n✦ inlesson2",
        },
        itemplus: {
            desc: "의욕이 5이상일 경우 멘탈 카드를 2회 사용할 때마다 \n✦ motivation5\n✦ goodimpression1\n✦ 소비체력 절감 1\n✦ inlesson2",
            desc_ja: "やる気が5以上の場合、メンタルスキルカードを2回使用するごとに、\n✦ motivation5\n✦ goodimpression1\n✦ 消費体力削減1\n✦ inlesson2",
        },
        card: {
            name: "スイートトラップ",
            name_kr: "스위트 트랩",
            desc: "✦ 저하상태 무효 1회\n✦ use1\n✦ 이후 턴 개시 시 원기가 40이상일 경우 덱과 버림패에 있는 랜덤한 액티브 카드를 덱의 맨 앞으로 이동・hprecovery2\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ 低下状態無効1回\n✦ use1\n✦ 以降、ターン開始時、元気が40以上の場合、ランダムな山札か捨札のアクティブスキルカードを山札の一番上に移動・hprecovery2\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "✦ 저하상태 무효 1회\n✦ use1\n✦ 이후 턴 개시 시 원기가 40이상일 경우 덱과 버림패에 있는 랜덤한 액티브 카드를 덱의 맨 앞으로 이동・hprecovery2\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ 低下状態無効1回\n✦ use1\n✦ 以降、ターン開始時、元気が40以上の場合、ランダムな山札か捨札のアクティブスキルカードを山札の一番上に移動・hprecovery2\n <span style='color:#8B8FD8'>nooverlab",
        }
    },




























    // 유닛 (unit)
    {
        id: "ssrsena_starmineunit", name: "Star-mine", osusume: "fullpower", rarity: "PSSR", plan: "anomaly", source: "limited_u", jumpTime2: 10.6, releasedAt: "2025-07-31", youtube_url: "https://youtu.be/BLkCR5h_Sv4?si=_4ic9SB8p_Ze-2aQ",
        item: {
            name: "夢見る星",
            name_kr: "꿈을 품은 별",
            desc: "지침이 전력일 경우 한 턴 내에 카드를 3회 사용할 때마다 \n✦ 전력치 증가량 증가+50% (1턴)\n✦ hpreduce1\n✦ 다음 턴 온존 2단계로 지침 변경",
            desc_ja: "全力の場合、ターン内にスキルカードを3回使用するごとに、\n✦ 全力値増加量増加+50%（1ターン）\n✦ hpreduce1\n✦ 次のターン、温存2段階目に変更",
        },
        itemplus: {
            desc: "지침이 전력일 경우 한 턴 내에 카드를 3회 사용할 때마다 \n✦ 전력치 증가량 증가+50% (1턴)\n✦ 다음 턴 온존 2단계로 지침 변경",
            desc_ja: "全力の場合、ターン内にスキルカードを3回使用するごとに、\n✦ 全力値増加量増加+50%（1ターン）\n✦ 次のターン、温存2段階目に変更",
        },
        card: {
            name: "待ち望んだ瞬間",
            name_kr: "기다려 왔던 순간",
            desc: "✦ 온존 2단계로 지침 변경\n✦ 이후 직접 효과로 전력치가 증가할 시 지침이 온존일 경우 fullpower1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 温存2段階目に変更\n✦ 以降、直接効果で全力値が増加後、温存の場合、fullpower1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 온존 2단계로 지침 변경\n✦ 이후 직접 효과로 전력치가 증가할 시 지침이 온존일 경우 fullpower1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 温存2段階目に変更\n✦ 以降、直接効果で全力値が増加後、温存の場合、fullpower1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrume_starmineunit", name: "Star-mine", osusume: "goodimpression", rarity: "PSSR", plan: "logic", source: "limited_u", jumpTime2: 10.4, releasedAt: "2025-07-31", youtube_url: "https://youtu.be/BLkCR5h_Sv4?si=_4ic9SB8p_Ze-2aQ",
        item: {
            name: "咲き誇る星",
            name_kr: "화려하게 만개하는 별",
            desc: "멘탈 카드 사용 후 원기가 30이상일 경우 \n✦ 원기의 50%만큼 호인상 증가\n✦ goodimpression2\n✦ inlesson1",
            desc_ja: "メンタルスキルカード使用後、元気が30以上の場合、\n✦ 元気の50%分好印象増加\n✦ goodimpression2\n✦ inlesson1",
        },
        itemplus: {
            desc: "멘탈 카드 사용 후 원기가 30이상일 경우 \n✦ 원기의 50%만큼 호인상 증가\n✦ goodimpression5\n✦ inlesson1",
            desc_ja: "メンタルスキルカード使用後、元気が30以上の場合、\n✦ 元気の50%分好印象増加\n✦ goodimpression5\n✦ inlesson1",
        },
        card: {
            name: "つかみ取った未来",
            name_kr: "움켜 잡은 미래",
            desc: "✦ genki2 (레슨 중 사용한 카드 1장 당 원기 증가량+5)\n✦ goodimpression2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki2（レッスン中に使用したスキルカード1枚につき、元気増加量+5）\n✦ goodimpression2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki2 (레슨 중 사용한 카드 1장 당 원기 증가량+8)\n✦ goodimpression2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki2（レッスン中に使用したスキルカード1枚につき、元気増加量+8）\n✦ goodimpression2\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrmisuzu_starmineunit", name: "Star-mine", osusume: "goodcondition", rarity: "PSSR", plan: "sense", source: "limited_u", jumpTime2: 11.0, releasedAt: "2025-07-31", youtube_url: "https://youtu.be/BLkCR5h_Sv4?si=_4ic9SB8p_Ze-2aQ",
        item: {
            name: "夜闇の星",
            name_kr: "깊은 밤의 별",
            desc: "4번째 턴 개시 시 \n✦ 호조 증가량 증가+50% (4턴)\n✦ inlesson1",
            desc_ja: "4ターン目開始時、\n✦ 好調増加量増加+50%（4ターン）\n✦ inlesson1",
        },
        itemplus: {
            desc: "4번째 턴 개시 시 \n✦ 호조 증가량 증가+50% (5턴)\n✦ inlesson1",
            desc_ja: "4ターン目開始時、\n✦ 好調増加量増加+50%（5ターン）\n✦ inlesson1",
        },
        card: {
            name: "朝が満たすまで",
            name_kr: "아침이 오기까지",
            desc: "✦ 호조 소비 2턴\n✦ concentration3\n✦ 3턴 후, 호조 5턴\n✦ 4턴 후, use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 好調消費2ターン\n✦ concentration3\n✦ 3ターン後、好調5ターン\n✦ 4ターン後、use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 호조 소비 2턴\n✦ concentration5\n✦ 3턴 후, 호조 7턴\n✦ 4턴 후, use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 好調消費2ターン\n✦ concentration5\n✦ 3ターン後、好調7ターン\n✦ 4ターン後、use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrsaki_ameagariunit", name: "비 갠 뒤의 아이리스", name_en: "Ameagari no Iris", name_ja: "雨上がりのアイリス", osusume: "motivation", rarity: "PSSR", releasedAt: "2025-05-01", plan: "logic", source: "limited_u", jumpTime2: 10.1, youtube_url: "https://youtu.be/SPXHpau0jJI?si=oODrMuHOaMtcjNzu",
        item: {
            name: "雨上がりの花",
            name_kr: "비가 그친 뒤의 꽃",
            desc: "턴 개시 시 \n✦ motivation9\n✦ hpreduce4\n✦ 3턴 후 불안 5턴\n✦ inlesson1",
            desc_ja: "ターン開始時、\n✦ motivation9\n✦ hpreduce4\n✦ 3ターン後、不安5ターン\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 \n✦ motivation10\n✦ hpreduce3\n✦ 3턴 후 불안 5턴\n✦ inlesson1",
            desc_ja: "ターン開始時、\n✦ motivation10\n✦ hpreduce3\n✦ 3ターン後、不安5ターン\n✦ inlesson1",
        },
        card: {
            name: "わたしらしい色",
            name_kr: "새로운 색",
            desc: "✦ 의욕 1.5배 \n✦ 저하상태 회복 1 \n✦ 다음 턴 genki4\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ やる気1.5倍\n✦ 低下状態回復1\n✦ 次のターン、genki4\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 의욕 1.5배 \n✦ 저하상태 회복 2 \n✦ 다음 턴 genki8\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ やる気1.5倍\n✦ 低下状態回復2\n✦ 次のターン、genki8\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
    },
    {
        id: "ssrtemari_ameagariunit", name: "비 갠 뒤의 아이리스", name_en: "Ameagari no Iris", name_ja: "雨上がりのアイリス", osusume: "goodcondition", rarity: "PSSR", releasedAt: "2025-05-01", plan: "sense", source: "limited_u", jumpTime2: 10.2, youtube_url: "https://youtu.be/SPXHpau0jJI?si=oODrMuHOaMtcjNzu",
        item: {
            name: "雨上がりの女神",
            name_kr: "비가 그친 뒤의 여신",
            desc: "턴 개시 시\n✦ use1\n✦ genki5\n✦ 졸음 카드를 덱의 맨 앞에 생성\n✦ inlesson5",
            desc_ja: "ターン開始時、\n✦ use1\n✦ genki5\n✦ 眠きを山札の1番上に生成\n✦ inlesson5",
        },
        itemplus: {
            desc: "턴 개시 시\n✦ use1\n✦ genki6\n✦ 졸음 카드를 덱의 맨 앞에 생성\n✦ inlesson5",
            desc_ja: "ターン開始時、\n✦ use1\n✦ genki6\n✦ 眠きを山札の1番上に生成\n✦ inlesson5",
        },
        card: {
            name: "希望が届くまで",
            name_kr: "희망이 전해질 때까지",
            desc: "✦ 以降、スキルカードが除外に移動した時、goodcondition2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 以降、スキルカードが除外に移動した時、goodcondition2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 以降、スキルカードが除外に移動した時、goodcondition2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 以降、スキルカードが除外に移動した時、goodcondition2\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrkotone_ameagariunit", name: "비 갠 뒤의 아이리스", name_en: "Ameagari no Iris", name_ja: "雨上がりのアイリス", osusume: "enthusiasm", rarity: "PSSR", releasedAt: "2025-05-01", plan: "anomaly", source: "limited_u", jumpTime2: 9.4, youtube_url: "https://youtu.be/SPXHpau0jJI?si=oODrMuHOaMtcjNzu",
        item: {
            name: "雨上がりの虹",
            name_kr: "비가 그친 뒤의 무지개",
            desc: "멘탈 카드 사용 후 지침이 온존 2단계인 경우\n✦ hpreduce1\n✦ netsui4\n✦ inlesson4",
            desc_ja: "メンタルスキルカード使用後、温存2段階目の場合、\n✦ hpreduce1\n✦ netsui4\n✦ inlesson4",
        },
        itemplus: {
            desc: "멘탈 카드 사용 후 지침이 온존 2단계인 경우\n✦ netsui4\n✦ inlesson4",
            desc_ja: "メンタルスキルカード使用後、温存2段階目の場合、\n✦ netsui4\n✦ inlesson4",
        },
        card: {
            name: "あたらしい光",
            name_kr: "새로운 빛",
            desc: "✦ 온존 2단계로 지침 변경\n✦ netsui5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 温存2段階目に変更\n✦ netsui5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 온존 2단계로 지침 변경\n✦ netsui8\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 温存2段階目に変更\n✦ netsui8\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrchina_michinaruunit", name: "미지로 펼쳐지는", name_en: "Unknown Unbound", name_ja: "みちなるひろがる", osusume: "concentration", releasedAt: "2026-01-27", rarity: "PSSR", plan: "sense", source: "limited_u", jumpTime2: 8.2, youtube_url: "https://youtu.be/qwfpgEhngVI?si=VRd8V2lIVDiOGYgO",
        item: {
            name: "ひろがる未来へ",
            name_kr: "펼쳐지는 미래에",
            desc: "카드 코스트로 강화 상태를 소비했을 때 호조가 3턴 이상인 경우\n✦ concentration2\n✦ 다음 턴 draw1\n✦ 호조 소비 1",
            desc_ja: "スキルカードコストで強化状態を消費した時、好調が3ターン以上の場合、\n✦ concentration2\n✦ 次のターン、draw1\n✦ 好調消費1",
        },
        itemplus: {
            desc: "카드 코스트로 강화 상태를 소비했을 때 호조가 3턴 이상인 경우\n✦ concentration2\n✦ 다음 턴 draw2\n✦ 호조 소비 1",
            desc_ja: "スキルカードコストで強化状態を消費した時、好調が3ターン以上の場合、\n✦ concentration2\n✦ 次のターン、draw2\n✦ 好調消費1",
        },
        card: {
            name: "どきどきはそのまま",
            name_kr: "두근두근은 그대로",
            desc: "호조 소비 2턴\n✦ concentration2\n✦ 집중이 2이상인 경우 param40 (집중 효과의 5배 적용)\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "好調消費2ターン\n✦ concentration2\n✦ 集中が2以上の場合、param40（集中効果を5倍適用）\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "호조 소비 2턴\n✦ concentration2\n✦ 집중이 2이상인 경우 param67 (집중 효과의 5.5배 적용)\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "好調消費2ターン\n✦ concentration2\n✦ 集中が2以上の場合、param67（集中効果を5.5倍適用）\n <span style='color:#8B8FD8'>nooverlab"
        }
    },
    {
        id: "ssrhiro_michinaruunit", name: "미지로 펼쳐지는", name_en: "Unknown Unbound", name_ja: "みちなるひろがる", osusume: "goodimpression", releasedAt: "2026-01-27", rarity: "PSSR", plan: "logic", source: "limited_u", jumpTime2: 8.3, youtube_url: "https://youtu.be/qwfpgEhngVI?si=VRd8V2lIVDiOGYgO",
        item: {
            name: "みちなるシグナル",
            name_kr: "미지의 시그널",
            desc: "lessonstart\n✦ genki7\n✦ motivation4\n✦ 최대체력의 80%만큼 체력 소비 \n✦ 이후 카드 코스트로 강화 상태를 소비할 경우 최대체력의 20%만큼 체력 회복・호인상 강화+10%\n✦ inlesson1",
            desc_ja: "lessonstart\n✦ genki7\n✦ motivation4\n✦ 最大体力の80%分体力消費 \n✦ 以降、スキルカードコストで強化状態を消費した時、最大体力の20%分体力回復・好印象強化+10%\n✦ inlesson1",
        },
        itemplus: {
            desc: "lessonstart\n✦ genki7\n✦ motivation4\n✦ 최대체력의 80%만큼 체력 소비 \n✦ 이후 카드 코스트로 강화 상태를 소비할 경우 최대체력의 20%만큼 체력 회복・호인상 강화+10%\n✦ inlesson1",
            desc_ja: "lessonstart\n✦ genki8\n✦ motivation5\n✦ 最大体力の80%分体力消費 \n✦ 以降、スキルカードコストで強化状態を消費した時、最大体力の20%分体力回復・好印象強化+10%\n✦ inlesson1",
        },
        card: {
            name: "心が跳ねるままに",
            name_kr: "마음이 뛰는 대로",
            desc: "의욕 소비 2✦ goodimpression1\n✦ 다음 턴 draw2\n✦ morehp50 goodimpression1\n✦ morehp80 goodimpression2\n✦ 현재 체력이 100%인 경우 호인상의 220%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "やる気消費2✦ goodimpression1\n✦ 次のターン、draw2\n✦ morehp50goodimpression1\n✦ morehp80goodimpression2\n✦ 体力が100%の場合、好印象の220%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "의욕 소비 2✦ goodimpression1\n✦ 다음 턴 draw2\n✦ morehp50 goodimpression1\n✦ morehp80 goodimpression2\n✦ 현재 체력이 100%인 경우 호인상의 320%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "やる気消費2✦ goodimpression1\n✦ 次のターン、draw2\n✦ morehp50goodimpression1\n✦ morehp80goodimpression2\n✦ 体力が100%の場合、好印象の320%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        }
    },
    {
        id: "ssrlilja_dokimekiunit", name: "두근두근 이모션", name_en: "Tokimeki Emotion", name_ja: "どきめきエモーション", osusume: "goodcondition", releasedAt: "2026-04-01", rarity: "PSSR", plan: "sense", source: "limited_u", jumpTime2: 8.3, youtube_url: "https://youtu.be/QulHtowM_6o?si=Benh9o2SxRGcRtG-",
        item: {
            name: "わたしたちの約束",
            name_kr: "우리들의 약속",
            desc: "직접 효과로 호조가 7턴 이상 증가했을 시 집중이 13이상인 경우\n✦ 집중의 75%만큼 호조를 증가시키고 집중을 절반으로 감소\n✦ goodconditionz1\n✦ genki2",
            desc_ja: "直接効果で好調が7以上増加後、集中が13以上の場合、\n✦ 集中の75%分好調増加させ、集中を半分にする\n✦ goodconditionz1\n✦ genki2",
        },
        itemplus: {
            desc: "직접 효과로 호조가 7턴 이상 증가했을 시 집중이 13이상인 경우\n✦ 집중의 75%만큼 호조를 증가시키고 집중을 절반으로 감소\n✦ goodconditionz2\n✦ genki2",
            desc_ja: "直接効果で好調が7以上増加後、集中が13以上の場合、\n✦ 集中の75%分好調増加させ、集中を半分にする\n✦ goodconditionz2\n✦ genki2",
        },
        card: {
            name: "いつかあなたの隣で",
            name_kr: "언젠가 너의 곁에",
            desc: "✦ goodcondition7\n✦ 다음 턴 호조 100%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ goodcondition7\n✦ 次のターン、好調の100%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "✦ goodcondition7\n✦ 다음 턴 호조 100%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ goodcondition7\n✦ 次のターン、好調の100%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab",
        }
    },
    {
        id: "ssrsumika_dokimekiunit", name: "두근두근 이모션", name_en: "Tokimeki Emotion", name_ja: "どきめきエモーション", osusume: "enthusiasm", releasedAt: "2026-04-01", rarity: "PSSR", plan: "anomaly", source: "limited_u", jumpTime2: 8.3, youtube_url: "https://youtu.be/QulHtowM_6o?si=Benh9o2SxRGcRtG-",
        item: {
            name: "あたしたちの約束",
            name_kr: "우리들의 약속",
            desc: "턴 종료 시 레슨 중 얻은 누계 전력치가 13이상인 경우\n✦ いつもあなたの隣で의 plusattack1\n✦ hpreduce1\n✦ 다음 턴 「항상 당신의 곁에」를 손패로 이동\n✦ inlesson2",
            desc_ja: "ターン終了時、このレッスン中累計全力値が13以上の場合、\n✦ いつもあなたの隣でのplusattack1\n✦ hpreduce1\n✦ 次のターン、「いつもあなたの隣で」を手札に移動\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 종료 시 레슨 중 얻은 누계 전력치가 13이상인 경우\n✦ いつもあなたの隣で의 plusattack1\n✦ 다음 턴 「항상 당신의 곁에」를 손패로 이동\n✦ inlesson2",
            desc_ja: "ターン終了時、このレッスン中累計全力値が13以上の場合、\n✦ いつもあなたの隣でのplusattack1\n✦ 次のターン、「いつもあなたの隣で」を手札に移動\n✦ inlesson2",
        },
        card: {
            name: "いつもあなたの隣で",
            name_kr: "항상 당신의 곁에",
            desc: "✦ 강기로 지침 변경\n✦ param7\n✦ genki7 \n✦ 성장 : 직접 효과로 온존이 되었을 시 자신의 파라미터 상승치+7 (최대 2회)\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ 強気に変更\n✦ param7\n✦ genki7 \n✦ 成長：直接効果で温存になった時、自身のパラメータ増加値+7（2回まで）\n <span style='color:#8B8FD8'>nooverlab",
        },
        cardplus: {
            desc: "✦ 강기로 지침 변경\n✦ param7\n✦ genki7 \n✦ 성장 : 직접 효과로 온존이 되었을 시 자신의 파라미터 상승치+7 (최대 2회)\n <span style='color:#8B8FD8'>nooverlab",
            desc_ja: "✦ 強気に変更\n✦ param7\n✦ genki7 \n✦ 成長：直接効果で温存になった時、自身のパラメータ増加値+7（2回まで）\n <span style='color:#8B8FD8'>nooverlab",
        }
    },
    {
        id: "ssrmao_sugarunit", name: "SUGAR FLAVOR", osusume: "goodcondition", releasedAt: "2026-06-15", rarity: "PSSR", plan: "sense", source: "limited_u", jumpTime2: 9.1, youtube_url: "https://youtu.be/z2WzTPOIWkE?si=IeVc4KvH4bf1ij8N",
        item: {
            name: "溢れ出る想い",
            name_kr: "넘쳐나는 마음",
            desc: "호조가 5턴 이상인 경우 멘탈 카드 사용 시 3회마다 \n✦ goodcondition3\n✦ goodconditionz1\n✦ inlesson3",
            desc_ja: "好調が5ターン以上の場合、メンタルスキルカード使用後3回ごとに、\n✦ goodcondition3\n✦ goodconditionz1\n✦ inlesson3",
        },
        itemplus: {
            desc: "호조가 5턴 이상인 경우 멘탈 카드 사용 시 3회마다 \n✦ goodcondition3\n✦ goodconditionz1\n✦ genki3\n✦ inlesson3",
            desc_ja: "好調が5ターン以上の場合、メンタルスキルカード使用後3回ごとに、\n✦ goodcondition3\n✦ goodconditionz1\n✦ genki3\n✦ inlesson3",
        },
        card: {
            name: "奪われる心",
            name_kr: "빼앗기는 마음",
            desc: "✦ 이후 3회까지 액티브 카드 사용 2회마다 호조의 150%만큼 파라미터 상승 \n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 以降3回まで、アクティブスキルカード使用時2回ごとに、好調の150%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 이후 3회까지 액티브 카드 사용 2회마다 호조의 200%만큼 파라미터 상승 \n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 以降3回まで、アクティブスキルカード使用時2回ごとに、好調の200%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrrinami_sugarunit", name: "SUGAR FLAVOR", osusume: "enthusiasm", releasedAt: "2026-06-15", rarity: "PSSR", plan: "anomaly", source: "limited_u", jumpTime2: 9.1, youtube_url: "https://youtu.be/z2WzTPOIWkE?si=IeVc4KvH4bf1ij8N",
        item: {
            name: "揺れ動く想い",
            name_kr: "흔들리는 마음",
            desc: "액티브 사용 시 강기로 변경된 횟수가 4회 이상일 경우 \n✦ 강기로 지침 변경\n✦ 열의 추가+3 (1턴)",
            desc_ja: "アクティブスキルカード使用時、強気になった回数が4回以上の場合、\n✦ 強気に変更\n✦ 熱意追加+3（1ターン）",
        },
        itemplus: {
            desc: "액티브 사용 시 강기로 변경된 횟수가 3회 이상일 경우 \n✦ 강기로 지침 변경\n✦ 열의 추가+3 (1턴)",
            desc_ja: "アクティブスキルカード使用時、強気になった回数が3回以上の場合、\n✦ 強気に変更\n✦ 熱意追加+3（1ターン）",
        },
        card: {
            name: "甘く溶ける心",
            name_kr: "달콤하게 녹아 내리는 마음",
            desc: "✦ 강기로 지침 변경\n✦ draw1\n✦ 이후 3회까지 액티브 사용 시 강기 2단계일 경우 온존으로 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ draw1\n✦ 以降3回まで、アクティブスキルカード使用時、強気2段階目の場合、温存に変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 강기로 지침 변경\n✦ draw1\n✦ 이후 3회까지 액티브 사용 시 강기 2단계일 경우 온존 2단계로 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ draw1\n✦ 以降3回まで、アクティブスキルカード使用時、強気2段階目の場合、温存2段階目に変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrtsubame_unbalanceunit", name: "언밸런스", name_en: "Unbalance", name_ja: "アンバランス", osusume: "concentration", releasedAt: "2026-11-27", rarity: "PSSR", plan: "sense", source: "limited_u", jumpTime2: 10.5, youtube_url: "https://youtu.be/kMGWOyHvOi0?si=oEqHsbehuurLPfkM",
        item: {
            name: "乖離する美学",
            name_kr: "괴리하는 미학",
            desc: "집중이 13이상일 경우 멘탈 카드를 3회 사용할 때마다\n✦ concentration6\n✦ inlesson3",
            desc_ja: "集中が13以上の場合、メンタルスキルカードを3回使用するごとに、\n✦ concentration6\n✦ inlesson3",
        },
        itemplus: {
            desc: "집중이 13이상일 경우 멘탈 카드를 3회 사용할 때마다\n✦ concentration6\n✦ genki5\n✦ inlesson3",
            desc_ja: "集中が13以上の場合、メンタルスキルカードを3回使用するごとに、\n✦ concentration6\n✦ genki5\n✦ inlesson3",
        },
        card: {
            name: "噛み合わない理屈",
            name_kr: "맞물리지 않는 이치",
            desc: "hpreduce3\n✦ use1\n✦ 이후 2회까지 직접효과로 호조가 7이상 증가할 시 호조 6턴・집중 소비 1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ use1\n✦ 以降2回まで、直接効果で好調が7以上増加後、好調6ターン・集中消費1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce1\n✦ use1\n✦ 이후 2회까지 직접효과로 호조가 7이상 증가할 시 호조 6턴・집중 소비 1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce1\n✦ use1\n✦ 以降2回まで、直接効果で好調が7以上増加後、好調6ターン・集中消費1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "ssrmao_unbalanceunit", name: "언밸런스", name_en: "Unbalance", name_ja: "アンバランス", osusume: "enthusiasm", releasedAt: "2026-11-27", rarity: "PSSR", plan: "anomaly", source: "limited_u", jumpTime2: 11.2, youtube_url: "https://youtu.be/kMGWOyHvOi0?si=oEqHsbehuurLPfkM",
        item: {
            name: "轟く名前",
            name_kr: "울려 퍼지는 이름",
            desc: "전력으로 지침을 변경한 횟수가 1회 이상일 경우 강기 효과 카드를 3회 사용할 때마다\n✦ 온존 2단계로 지침 변경\n✦ 강기 강화+30%\n✦ genki6\n✦ inlesson2",
            desc_ja: "全力になった回数が1回以上の場合、強気効果のスキルカード使用後3回ごとに、\n✦ 温存2段階目に変更\n✦ 強気強化+30%\n✦ genki6\n✦ inlesson2",
        },
        itemplus: {
            desc: "전력으로 지침을 변경한 횟수가 1회 이상일 경우 강기 효과 카드를 3회 사용할 때마다\n✦ 온존 2단계로 지침 변경\n✦ 강기 강화+30%\n✦ genki14\n✦ inlesson2",
            desc_ja: "全力になった回数が1回以上の場合、強気効果のスキルカード使用後3回ごとに、\n✦ 温存2段階目に変更\n✦ 強気強化+30%\n✦ genki14\n✦ inlesson2",
        },
        card: {
            name: "噛み合わないプライド",
            name_kr: "맞물리지 않는 프라이드",
            desc: "✦ 강기로 지침 변경\n✦ param8\n✦ 지침이 온존일 경우 draw1\n✦ 성장 : 전력으로 지침 변경 시 자신의 plusattack1・파라미터치 증가+10 (최대 1회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ param8\n✦ 温存の場合、draw1\n✦ 成長：全力になった時、自身のplusattack1・パラメータ値増加+10（1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 강기로 지침 변경\n✦ param13\n✦ 지침이 온존일 경우 draw1\n✦ 성장 : 전력으로 지침 변경 시 자신의 plusattack1・파라미터치 증가+15 (최대 1회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ param13\n✦ 温存の場合、draw1\n✦ 成長：全力になった時、自身のplusattack1・パラメータ値増加+15（1回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },





























    // --- PSR (Produce SR) ---
    {
        id: "srrinami_1sr", name: "『나다움』의 시작", name_en: "The Beginning of \"Being Myself\"", name_ja: "『私らしさ』のはじまり", osusume: "concentration", rarity: "PSR", plan: "sense", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "君への差し入れ",
            name_kr: "널 위한 선물",
            desc: "턴 개시 시 집중이 5이상일 경우 \n✦ hprecovery2\n✦ inlesson3",
            desc_ja: "ターン開始時、集中が5以上の場合、\n✦ hprecovery2\n✦ inlesson3",
        },
        itemplus: {
            desc: "턴 개시 시 집중이 5이상일 경우 \n✦ hprecovery2\n✦ inlesson4",
            desc_ja: "ターン開始時、集中が5以上の場合、\n✦ hprecovery2\n✦ inlesson4",
        },
        card: {
            name: "寄り添う気持ち",
            name_kr: "곁을 지켜주려는 마음",
            desc: "✦ genki10\n✦ concentration4\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki10\n✦ concentration4\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki12\n✦ concentration5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki12\n✦ concentration5\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srchina_1sr", name: "가슴을 펴고 한걸음씩", name_en: "Chest Out, One Step at a Time", name_ja: "胸を張って一歩ずつ", osusume: "motivation", rarity: "PSR", plan: "logic", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "しょげないハンカチ",
            name_kr: "풀이 죽지 않는 손수건",
            desc: "액티브 카드 사용 후 \n✦ 원기의 60%만큼 파라미터 상승\n✦ hpreduce2\n✦ inlesson2",
            desc_ja: "アクティブスキルカード使用後、\n✦ 元気の60%分パラメータ上昇\n✦ hpreduce2\n✦ inlesson2",
        },
        itemplus: {
            desc: "액티브 카드 사용 후 \n✦ 원기의 70%만큼 파라미터 상승\n✦ hpreduce2\n✦ inlesson2",
            desc_ja: "アクティブスキルカード使用後、\n✦ 元気の70%分パラメータ上昇\n✦ hpreduce2\n✦ inlesson2",
        },
        card: {
            name: "いっしょけんめい",
            name_kr: "열심히",
            desc: "✦ genki1\n✦ motivation5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki1\n✦ motivation5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki4\n✦ motivation6\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki4\n✦ motivation6\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srtsubame_1sr", name: "초지관철", name_en: "Stay True to My First Resolve", name_ja: "初志貫徹", osusume: "goodimpression", rarity: "PSR", plan: "logic", source: "normal", releasedAt: "2025-11-16",
        item: {
            name: "一筆入魂",
            name_kr: "일필입혼",
            desc: "직접 효과로 의욕이 증가할 시 호인상이 6이상일 경우 \n✦ 프라이드 (2턴)\n✦ motivation4\n✦ inlesson1",
            desc_ja: "直接効果でやる気が増加後、好印象が6以上の場合、\n✦ プライド（2ターン）\n✦ motivation4\n✦ inlesson1",
        },
        itemplus: {
            desc: "직접 효과로 의욕이 증가할 시 호인상이 6이상일 경우 \n✦ 프라이드 (3턴)\n✦ motivation5\n✦ inlesson1",
            desc_ja: "直接効果でやる気が増加後、好印象が6以上の場合、\n✦ プライド（3ターン）\n✦ motivation5\n✦ inlesson1",
        },
        card: {
            name: "紫電一閃",
            name_kr: "자전일섬",
            desc: "✦ goodimpression2\n✦ 이후 4회까지 턴 종료 시 의욕이 6이상인 경우 호인상의 80%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression2\n✦ 以降4回まで、ターン終了時、やる気が6以上の場合、好印象の80%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ goodimpression4\n✦ 이후 4회까지 턴 종료 시 의욕이 6이상인 경우 호인상의 80%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression4\n✦ 以降4回まで、ターン終了時、やる気が6以上の場合、好印象の80%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srsena_1sr", name: "첫 번째 별", name_en: "First Star", name_ja: "一番星", osusume: "fullpower", rarity: "PSR", plan: "anomaly", source: "normal", releasedAt: "2024-11-16",
        item: {
            name: "みんなの憧れ",
            name_kr: "모두의 동경",
            desc: "카드 사용 시 지침이 전력일 경우\n✦ param9\n✦ genki9\n✦ inlesson1",
            desc_ja: "スキルカード使用時、全力の場合、\n✦ param9\n✦ genki9\n✦ inlesson1",
        },
        itemplus: {
            desc: "카드 사용 시 지침이 전력일 경우\n✦ param18\n✦ genki9\n✦ inlesson1",
            desc_ja: "スキルカード使用時、全力の場合、\n✦ param18\n✦ genki9\n✦ inlesson1",
        },
        card: {
            name: "王者の御出まし",
            name_kr: "패왕의 등장",
            desc: "✦ fullpower4\n✦ 소비체력 감소 2턴\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ fullpower4\n✦ 消費体力減少2ターン\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ fullpower5\n✦ 소비체력 감소 3턴\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ fullpower5\n✦ 消費体力減少3ターン\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srume_1sr", name: "아이돌 시작!", name_en: "Starting Out as an Idol!", name_ja: "アイドル、はじめっ!", osusume: "motivation", rarity: "PSR", plan: "logic", source: "normal", releasedAt: "2024-06-01",
        item: {
            name: "柴犬ポシェット",
            name_kr: "시바견 파우치백",
            desc: "2턴마다 \n✦ genki5\n✦ inlesson2",
            desc_ja: "2ターンごとに、\n✦ genki5\n✦ inlesson2",
        },
        itemplus: {
            desc: "2턴마다 \n✦ genki5\n✦ inlesson3",
            desc_ja: "2ターンごとに、\n✦ genki5\n✦ inlesson3",
        },
        card: {
            name: "打倒お姉ちゃん",
            name_kr: "타도 언니",
            desc: "hpreduce4\n✦ genki3\n✦ 원기의 100%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\n✦ genki3\n✦ 元気の100%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce4\n✦ genki3\n✦ 원기의 140%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\n✦ genki3\n✦ 元気の140%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srmisuzu_1sr", name: "느긋하게, 한 걸음씩", name_en: "Slowly, One Step at a Time", name_ja: "ゆっくり、一歩ずつ", osusume: "preservation", rarity: "PSR", plan: "anomaly", source: "normal", releasedAt: "2025-05-16",
        item: {
            name: "そよ風に揺れる髪飾り",
            name_kr: "산들바람에 흔들리는 머리 장식",
            desc: " 액티브 카드 사용 후 \n✦ 온존으로 지침 변경\n✦ 강기 효과의 카드의 파라미터 수치 증가+3\n✦ hpreduce2\n✦ inlesson2",
            desc_ja: "アクティブスキルカード使用後、\n✦ 温存に変更\n✦ 強気効果のスキルカードのパラメータ値増加+3\n✦ hpreduce2\n✦ inlesson2",
        },
        itemplus: {
            desc: " 액티브 카드 사용 후 \n✦ 온존으로 지침 변경\n✦ 강기 효과의 카드의 파라미터 수치 증가+3\n✦ hpreduce2\n✦ inlesson3",
            desc_ja: "アクティブスキルカード使用後、\n✦ 温存に変更\n✦ 強気効果のスキルカードのパラメータ値増加+3\n✦ hpreduce2\n✦ inlesson3",
        },
        card: {
            name: "休み休み、前へ",
            name_kr: "쉬엄쉬엄, 앞으로",
            desc: "startingcard\n✦ 온존으로 지침 변경\n✦ 이후 턴 개시 시 지침이 온존인 경우 여유로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ 温存に変更\n✦ 以降、ターン開始時、温存の場合、のんびりに変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "startingcard\n✦ 온존으로 지침 변경\n✦ 이후 턴 개시 시 지침이 온존인 경우 여유로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "startingcard\n✦ 温存に変更\n✦ 以降、ターン開始時、温存の場合、のんびりに変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srhiro_1sr", name: "가장 적성에 안맞는 일", name_en: "The Thing I'm Least Suited For", name_ja: "一番向いてないこと", osusume: "motivation", rarity: "PSR", plan: "logic", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "だれでもわかる入門書",
            name_kr: "누구라도 알기 쉬운 입문서",
            desc: "턴 개시 시 원기가 7이상인 경우\n✦ motivation5\n✦ inlesson1",
            desc_ja: "ターン開始時、元気が7以上の場合、\n✦ motivation5\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 원기가 7이상인 경우\n✦ motivation6\n✦ inlesson1",
            desc_ja: "ターン開始時、元気が7以上の場合、\n✦ motivation6\n✦ inlesson1",
        },
        card: {
            name: "苦しいのが好き",
            name_kr: "괴로운 게 좋아",
            desc: "✦ genki6\n✦ 의욕의 250%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki6\n✦ やる気の250%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki7\n✦ 의욕의 350%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki7\n✦ やる気の350%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srlilja_1sr", name: "한 발 내딛은 앞에는", name_en: "Beyond That First Step", name_ja: "一つ踏み出した先に", osusume: "goodimpression", rarity: "PSR", plan: "logic", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "思い出ロボ",
            name_kr: "추억의 로봇",
            desc: "턴 개시 시 체력이 50% 이상인 경우\n✦ goodimpression3\n✦ inlesson1",
            desc_ja: "ターン開始時、morehp50\n✦ goodimpression3\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 체력이 50% 이상인 경우\n✦ goodimpression4\n✦ inlesson1",
            desc_ja: "ターン開始時、morehp50\n✦ goodimpression4\n✦ inlesson1",
        },
        card: {
            name: "純白の妖精",
            name_kr: "순백의 요정",
            desc: "✦ goodimpression2\n✦ 호인상의 120%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression2\n✦ 好印象の120%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ goodimpression2\n✦ 호인상의 160%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression2\n✦ 好印象の160%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srmao_1sr", name: "시작은 멋있게", name_en: "A Cool Start", name_ja: "はじまりはカッコよく", osusume: "goodcondition", rarity: "PSR", plan: "sense", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "Dearリトルプリンス",
            name_kr: "Dear 리틀 프린스",
            desc: "직접 효과로 호조가 증가할 시 \n✦ goodcondition3\n✦ inlesson1",
            desc_ja: "直接効果で好調が増加後、\n✦ goodcondition3\n✦ inlesson1",
        },
        itemplus: {
            desc: "직접 효과로 호조가 증가할 시 \n✦ goodcondition4\n✦ inlesson1",
            desc_ja: "直接効果で好調が増加後、\n✦ goodcondition4\n✦ inlesson1",
        },
        card: {
            name: "らしさ",
            name_kr: "나다움",
            desc: "✦ param4\n✦ 호조 상태일 경우 concentration3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param4\n✦ 好調状態の場合、 concentration3\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param6\n✦ 호조 상태일 경우 concentration4\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param6\n✦ 好調状態の場合、 concentration4\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srkotone_1sr", name: "귀여움♡시작했어요", name_en: "Started Being Cute♡", name_ja: "カワイイ♡はじめました", osusume: "goodimpression", rarity: "PSR", plan: "logic", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "お気にのスニーカー",
            name_kr: "마음에 드는 운동화",
            desc: "턴 종료 시 원기가 7이상인 경우\n✦ goodimpression4\n✦ inlesson1",
            desc_ja: "ターン終了時、元気が7以上の場合、\n✦ goodimpression4\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 종료 시 원기가 7이상인 경우\n✦ goodimpression5\n✦ inlesson1",
            desc_ja: "ターン終了時、元気が7以上の場合、\n✦ goodimpression5\n✦ inlesson1",
        },
        card: {
            name: "Colorful Cute!",
            desc: "✦ goodimpression6\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression6\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ ✦ goodimpression8\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression8\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srsumika_1sr", name: "꿈을 향한 리스타트", name_en: "Restart Towards Her Dreams", name_ja: "夢へのリスタート", osusume: "concentration", rarity: "PSR", plan: "sense", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "放課後のらくがき",
            name_kr: "방과 후의 낙서",
            desc: "직접 효과로 집중이 증가할 시 체력이 50%이상인 경우 \n✦ concentration2\n✦ inlesson2",
            desc_ja: "直接効果で集中が増加後、morehp50\n✦ concentration2\n✦ inlesson2",
        },
        itemplus: {
            desc: "직접 효과로 집중이 증가할 시 \n✦ concentration2\n✦ inlesson2",
            desc_ja: "直接効果で集中が増加後、\n✦ concentration2\n✦ inlesson2",
        },
        card: {
            name: "勇気の一歩",
            name_kr: "용기의 한걸음",
            desc: "✦ param17 (집중 효과 2배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param17（集中効果を2倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param24 (집중 효과 2.5배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param24（集中効果を2.5倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srtemari_1sr", name: "한마리의 늑대", name_en: "A Lone Wolf", name_ja: "一匹狼", osusume: "concentration", rarity: "PSR", plan: "sense", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "私の「初」の楽譜",
            name_kr: "나의 「첫」 악보",
            desc: "턴 개시 시 원기가 0일 경우\n✦ hpreduce1\n✦ concentration3\n✦ inlesson2",
            desc_ja: "ターン開始時、元気が0の場合、\n✦ hpreduce1\n✦ concentration3\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 개시 시 원기가 0일 경우\n✦ hpreduce1\n✦ concentration4\n✦ inlesson2",
            desc_ja: "ターン開始時、元気が0の場合、\n✦ hpreduce1\n✦ concentration4\n✦ inlesson2",
        },
        card: {
            name: "ローン・ウルフ",
            name_kr: "고독한 늑대",
            desc: "✦ param12\n✦ 집중이 3이상인 경우 param12\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param12\n✦ 集中が3以上の場合、param12\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param12\n✦ 집중이 3이상인 경우 param12\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param12\n✦ 集中が3以上の場合、param12\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srsaki_1sr", name: "내가 1번!", name_en: "I'm Number One!", name_ja: "わたしが一番!", osusume: "goodcondition", rarity: "PSR", plan: "sense", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "咲季の完全食レシピ",
            name_kr: "사키의 완전식 레시피",
            desc: "턴 개시 시 호조 상태일 경우\n✦ genki9\n✦ inlesson1",
            desc_ja: "ターン開始時、好調状態の場合、\n✦ genki9\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 호조 상태일 경우\n✦ genki12\n✦ inlesson1",
            desc_ja: "ターン開始時、好調状態の場合、\n✦ genki12\n✦ inlesson1",
        },
        card: {
            name: "一番は譲らない",
            name_kr: "1등은 양보할 수 없어",
            desc: "✦ param18\n✦ goodcondition3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param18\n✦ goodcondition3\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param26\n✦ goodcondition4\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param26\n✦ goodcondition4\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "srkanae_1sr", name: "동경을 품에 안고 한발씩", name_en: "With dreams in my heart, one step at a time", name_ja: "憧れを抱いて一歩ずつ", osusume: "goodcondition", rarity: "PSR", plan: "sense", source: "normal", releasedAt: "2026-11-16",
        item: {
            name: "お返しの髪飾り",
            name_kr: "답례의 머리 장식",
            desc: "남은 턴이 2턴 이내일 때 턴 종료 시 \n✦ param3\n✦ inlesson2",
            desc_ja: "残り2ターン以内のターン終了時、\n✦ param3\n✦ inlesson2",
        },
        itemplus: {
            desc: "남은 턴이 2턴 이내일 때 턴 종료 시 \n✦ param5\n✦ inlesson2",
            desc_ja: "残り2ターン以内のターン終了時、\n✦ param5\n✦ inlesson2",
        },
        card: {
            name: "忠義を胸に",
            name_kr: "충의를 가슴에",
            desc: "✦ goodcondition4\n✦ concentration1\n✦ goodconditionz1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodcondition4\n✦ concentration1\n✦ goodconditionz1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ goodcondition4\n✦ concentration1\n✦ goodconditionz1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodcondition4\n✦ concentration1\n✦ goodconditionz1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },


    // --- PR (Produce R) ---
    {
        id: "rrinami_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "concentration", rarity: "PR", plan: "sense", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "いつものメイクポーチ",
            name_kr: "늘 쓰던 화장품 파우치",
            desc: "액티브 카드 사용 시 체력이 50% 이상일 경우\n✦ concentration2\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用時、体力が50%以上の場合、\n✦ concentration2\n✦ inlesson1",
        },
        itemplus: {
            desc: "액티브 카드 사용 시 체력이 50% 이상일 경우\n✦ concentration3\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用時、体力が50%以上の場合、\n✦ concentration3\n✦ inlesson1",
        },
        card: {
            name: "包容力",
            name_kr: "포용력",
            desc: "✦ param3\n✦ genki4\n✦ hprecovery2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param3\n✦ genki4\n✦ hprecovery2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param2\n✦ genki1\n✦ hprecovery2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param2\n✦ genki1\n✦ hprecovery2\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rrinami_2r", name: "초심", name_en: "First Mind", name_ja: "初心", osusume: "motivation", rarity: "PR", plan: "logic", source: "normal", releasedAt: "2024-09-07",
        item: {
            name: "初心の証・莉波",
            name_kr: "초심의 증표・리나미",
            desc: "카드를 3회 사용할 때마다 \n✦ motivation2\n✦ inlesson2",
            desc_ja: "スキルカードを3回使用するごとに、\n✦ motivation2\n✦ inlesson2",
        },
        itemplus: {
            desc: "카드를 3회 사용할 때마다 \n✦ motivation3\n✦ inlesson2",
            desc_ja: "スキルカードを3回使用するごとに、\n✦ motivation3\n✦ inlesson2",
        },
        card: {
            name: "初めてのお相手",
            name_kr: "처음의 상대",
            desc: "hpreduce4\n✦ genki2 (의욕 효과 1.5배 적용)\n✦ 원기의 40%만큼 파라미터 상승\n✦ 소비체력 절감 1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\n✦ genki2（やる気効果を1.5倍適用）\n✦ 元気の40%分パラメータ上昇\n✦ 消費体力削減1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce3\n✦ genki2 (의욕 효과 1.5배 적용)\n✦ 원기의 50%만큼 파라미터 상승\n✦ 소비체력 절감 1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ genki2（やる気効果を1.5倍適用）\n✦ 元気の50%分パラメータ上昇\n✦ 消費体力削減1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rchina_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "motivation", rarity: "PR", plan: "logic", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "願いを叶えるお守り",
            name_kr: "염원을 이뤄주는 부적",
            desc: "직접 효과로 의욕이 증가할 시\n✦ motivation2\n✦ inlesson1",
            desc_ja: "直接効果でやる気が増加後、\n✦ motivation2\n✦ inlesson1",
        },
        itemplus: {
            desc: "직접 효과로 의욕이 증가할 시\n✦ motivation3\n✦ inlesson1",
            desc_ja: "直接効果でやる気が増加後、\n✦ motivation3\n✦ inlesson1",
        },
        card: {
            name: "元気いっぱい",
            name_kr: "원기 가득",
            desc: "hpreduce4\n✦ genki2\n✦ 의욕의 50%만큼 파라미터 상승\n✦ motivation2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\n✦ genki2\n✦ やる気の50%分パラメータ上昇\n✦ motivation2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce4\n✦ genki2\n✦ 의욕의 70%만큼 파라미터 상승\n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce4\n✦ genki2\n✦ やる気の70%分パラメータ上昇\n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rchina_2r", name: "초심", name_en: "First Mind", name_ja: "初心", osusume: "goodcondition", rarity: "PR", plan: "sense", source: "normal", releasedAt: "2024-09-07",
        item: {
            name: "初心の証・千奈",
            name_kr: "초심의 증표・치나",
            desc: "마지막 턴 개시 시 \n✦ param2 (레슨 중 사용한 카드 1장 당 파라미터 상승량+1)\n✦ hpreduce1\n✦ inlesson1",
            desc_ja: "最終ターンのターン開始時、\n✦ param2（レッスン中に使用したスキルカード1枚につき、パラメータ上昇量+1）\n✦ hpreduce1\n✦ inlesson1",
        },
        itemplus: {
            desc: "마지막 턴 개시 시 \n✦ param6 (레슨 중 사용한 카드 1장 당 파라미터 상승량+1)\n✦ hpreduce1\n✦ inlesson1",
            desc_ja: "最終ターンのターン開始時、\n✦ param6（レッスン中に使用したスキルカード1枚につき、パラメータ上昇量+1）\n✦ hpreduce1\n✦ inlesson1",
        },
        card: {
            name: "初めての色",
            name_kr: "처음의 색",
            desc: "✦ genki5\n✦ goodconditionz2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki5\n✦ goodconditionz2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki5\n✦ goodconditionz3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki5\n✦ goodconditionz3\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rtsubame_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "enthusiasm", rarity: "PR", plan: "anomaly", source: "normal", releasedAt: "2025-11-16",
        item: {
            name: "はばたくブローチ",
            name_kr: "날갯짓하는 브로치",
            desc: "직접 효과로 강기로 지침 변경 시\n✦ netsui3\n✦ inlesson1",
            desc_ja: "直接効果で強気になった時、\n✦ netsui3\n✦ inlesson1",
        },
        itemplus: {
            desc: "직접 효과로 강기로 지침 변경 시\n✦ netsui5\n✦ inlesson1",
            desc_ja: "直接効果で強気になった時、\n✦ netsui5\n✦ inlesson1",
        },
        card: {
            name: "プライドの魂",
            name_kr: "프라이드의 혼",
            desc: "지침이 온존일 경우 사용 가능\n✦ 강기로 지침 변경\n✦ param5 (2회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "温存の場合、使用可\n✦ 強気に変更\n✦ param5（2回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "지침이 온존일 경우 사용 가능\n✦ 강기로 지침 변경\n✦ param8 (2회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "温存の場合、使用可\n✦ 強気に変更\n✦ param8（2回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rsena_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "enthusiasm", rarity: "PR", plan: "anomaly", source: "normal", releasedAt: "2024-11-16",
        item: {
            name: "ティーキャディー",
            name_kr: "티 캐디",
            desc: "액티브 카드 사용 후 지침이 강기일 경우\n✦ param5\n✦ hprecovery1\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用後、強気の場合、\n✦ param5\n✦ hprecovery1\n✦ inlesson1",
        },
        itemplus: {
            desc: "액티브 카드 사용 후 지침이 강기일 경우\n✦ param7\n✦ hprecovery3\n✦ inlesson1",
            desc_ja: "アクティブスキルカード使用後、強気の場合、\n✦ param7\n✦ hprecovery3\n✦ inlesson1",
        },
        card: {
            name: "学園一のアイドル",
            name_kr: "학원 제일의 아이돌",
            desc: "✦ 강기로 지침 변경\n✦ param2 (2회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ param2（2回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 강기로 지침 변경\n✦ param4 (2회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 強気に変更\n✦ param4（2回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rsena_2r", name: "초전", name_en: "First Battle", name_ja: "初陣", osusume: "motivation", rarity: "PR", plan: "logic", source: "normal", releasedAt: "2025-07-04",
        item: {
            name: "初陣の証・星南",
            name_kr: "초전의 증표・세나",
            desc: "액티브 카드 사용 시 의욕이 5 이상일 경우\n✦ genki1 (의욕효과 1.4배 적용)\n✦ hpreduce1\n✦ inlesson2",
            desc_ja: "アクティブスキルカードを使用時、やる気が5以上の場合、\n✦ genki1（やる気効果を1.4倍適用）\n✦ hpreduce1\n✦ inlesson2",
        },
        itemplus: {
            desc: "액티브 카드 사용 시 의욕이 5 이상일 경우\n✦ genki1 (의욕효과 1.4배 적용)\n✦ inlesson2",
            desc_ja: "アクティブスキルカードを使用時、やる気が5以上の場合、\n✦ genki1（やる気効果を1.4倍適用）\n✦ inlesson2",
        },
        card: {
            name: "初めての野望",
            name_kr: "처음의 야망",
            desc: "✦ 이후 2턴 간 턴 종료 시 원기의 50%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 以降の2ターンの間、ターン終了時、元気の50%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 이후 3턴 간 턴 종료 시 원기의 50%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 以降の3ターンの間、ターン終了時、元気の50%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rume_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "motivation", rarity: "PR", plan: "logic", source: "normal", releasedAt: "2024-06-01",
        item: {
            name: "テクノドッグ",
            name_kr: "테크노 독",
            desc: "카드 사용 후 의욕이 3이상일 경우\n✦ motivation2\n✦ inlesson1",
            desc_ja: "スキルカード使用後、やる気が3以上の場合、\n✦ motivation2\n✦ inlesson1",
        },
        itemplus: {
            desc: "카드 사용 후 의욕이 3이상일 경우\n✦ motivation3\n✦ inlesson1",
            desc_ja: "スキルカード使用後、やる気が3以上の場合、\n✦ motivation3\n✦ inlesson1",
        },
        card: {
            name: "未完の大器",
            name_kr: "미완성의 큰 그릇",
            desc: "hpreduce3\n✦ genki2 (레슨 중 사용한 카드 1장 당 원기 증가량+3)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ genki2（レッスン中使用したスキルカード1枚につき、元気増加量+3）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce3\n✦ genki4 (레슨 중 사용한 카드 1장 당 원기 증가량+4)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ genki4（レッスン中使用したスキルカード1枚につき、元気増加量+4）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rume_2r", name: "초전", name_en: "First Battle", name_ja: "初陣", osusume: "goodcondition", rarity: "PR", plan: "sense", source: "normal", releasedAt: "2025-07-04",
        item: {
            name: "初陣の証・佑芽",
            name_kr: "초전의 증표・우메",
            desc: "남은 턴이 3턴 이내일 때 턴 개시 시\n✦ 호조의 30%만큼 파라미터 상승\n✦ hpreduce1\n✦ inlesson2",
            desc_ja: "残り2ターン以内のターン開始時、\n✦ 好調の30%分パラメータ上昇\n✦ hpreduce1\n✦ inlesson2",
        },
        itemplus: {
            desc: "남은 턴이 3턴 이내일 때 턴 개시 시\n✦ 호조의 30%만큼 파라미터 상승\n✦ inlesson2",
            desc_ja: "残り2ターン以内のターン開始時、\n✦ 好調の30%分パラメータ上昇\n✦ inlesson2",
        },
        card: {
            name: "初めての神降臨",
            name_kr: "처음의 신 강림",
            desc: "✦ concentration2\n✦ goodcondition2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ concentration2\n✦ goodcondition2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ concentration2\n✦ goodcondition3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ concentration2\n✦ goodcondition3\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rmisuzu_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "preservation", rarity: "PR", plan: "anomaly", source: "normal", releasedAt: "2025-05-16",
        item: {
            name: "休憩中のおやつ",
            name_kr: "휴식 중의 간식",
            desc: "온존 효과의 카드 사용 후 지침이 전력일 경우\n✦ 누계 전력치의 60%만큼 파라미터 상승\n✦ inlesson3",
            desc_ja: "温存効果のスキルカード使用後、全力の場合、\n✦ 累計全力値の60%分パラメータ上昇\n✦ inlesson3",
        },
        itemplus: {
            desc: "온존 효과의 카드 사용 후 지침이 전력일 경우\n✦ 누계 전력치의 60%만큼 파라미터 상승",
            desc_ja: "温存効果のスキルカード使用後、全力の場合、\n✦ 累計全力値の60%分パラメータ上昇",
        },
        card: {
            name: "のんびり屋さん",
            name_kr: "느긋한 사람",
            desc: "✦ fullpower1\n✦ 이후 턴 개시 후 지침이 온존일 경우 여유로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ fullpower1\n✦ 以降、ターン開始後、温存の場合、のんびりに変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ fullpower3\n✦ 이후 턴 개시 후 지침이 온존일 경우 여유로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ fullpower3\n✦ 以降、ターン開始後、温存の場合、のんびりに変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rmisuzu_2r", name: "초전", name_en: "First Battle", name_ja: "初陣", osusume: "motivation", rarity: "PR", plan: "logic", source: "normal", releasedAt: "2025-07-04",
        item: {
            name: "初陣の証・美鈴",
            name_kr: "초전의 증표・미스즈",
            desc: "턴 개시 시\n✦ 원기 증가 무효 2턴\n✦ 3턴 후 motivation8\n✦ inlesson1",
            desc_ja: "ターン開始時、\n✦ 元気増加無効2ターン\n✦ 3ターン後、motivation8\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시\n✦ 원기 증가 무효 2턴\n✦ 3턴 후 motivation10\n✦ inlesson1",
            desc_ja: "ターン開始時、\n✦ 元気増加無効2ターン\n✦ 3ターン後、motivation10\n✦ inlesson1",
        },
        card: {
            name: "初めての息",
            name_kr: "처음의 숨",
            desc: "✦ genki5\n✦ motivation2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki5\n✦ motivation2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki7\n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki7\n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rsaki_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "goodcondition", rarity: "PR", plan: "sense", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "ばくおんライオン",
            name_kr: "폭음 라이온",
            desc: "턴 개시 시 호조 상태일 경우\n✦ param6\n✦ inlesson1",
            desc_ja: "ターン開始時、好調状態の場合、\n✦ param6\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 호조 상태일 경우\n✦ param11\n✦ inlesson1",
            desc_ja: "ターン開始時、好調状態の場合、\n✦ param11\n✦ inlesson1",
        },
        card: {
            name: "新進気鋭",
            name_kr: "신진기예",
            desc: "✦ param17\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param17\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param25\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param25\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rsaki_2r", name: "초성", name_en: "First Voice", name_ja: "初声", osusume: "goodimpression", rarity: "PR", plan: "logic", source: "normal", releasedAt: "2024-08-10",
        item: {
            name: "初声の証・咲季",
            name_kr: "초성의 증표・사키",
            desc: "직접 효과로 체력이 감소했을 시\n✦ goodimpression2\n✦ inlesson2",
            desc_ja: "直接効果で体力が減少した時、\n✦ goodimpression2\n✦ inlesson2",
        },
        itemplus: {
            desc: "직접 효과로 체력이 감소했을 시\n✦ goodimpression2\n✦ inlesson3",
            desc_ja: "直接効果で体力が減少した時、\n✦ goodimpression2\n✦ inlesson3",
        },
        card: {
            name: "처음의 미래",
            desc: "hpreduce5\n✦ 호인상의 190%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce5\n✦ 好印象の190%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce3\n✦ 호인상의 200%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce3\n✦ 好印象の200%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rtemari_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "concentration", rarity: "PR", plan: "sense", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "必携ステンレスボトル",
            name_kr: "필수 스테인리스 물병",
            desc: "턴 개시 시 집중이 3이상일 경우\n✦ concentration4\n✦ inlesson1",
            desc_ja: "ターン開始時、集中が3以上の場合、\n✦ concentration4\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 집중이 3이상일 경우\n✦ concentration6\n✦ inlesson1",
            desc_ja: "ターン開始時、集中が3以上の場合、\n✦ concentration6\n✦ inlesson1",
        },
        card: {
            name: "意地っ張り",
            name_kr: "고집쟁이",
            desc: "✦ param7\n✦ concentration3 \n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param7\n✦ concentration3 \n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param7\n✦ concentration5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param7\n✦ concentration5\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rtemari_2r", name: "초성", name_en: "First Voice", name_ja: "初声", osusume: "goodimpression", rarity: "PR", plan: "logic", source: "normal", releasedAt: "2024-08-10",
        item: {
            name: "初声の証・手毬",
            name_kr: "초성의 증표・테마리",
            desc: "턴 종료 시 호인상이 6 이상일 경우\n✦ 호인상의 100%만큼 파라미터 상승\n✦ inlesson2",
            desc_ja: "ターン終了時、好印象が6以上の場合、\n✦ 好印象の100%分パラメータ上昇\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 종료 시 호인상이 6 이상일 경우\n✦ 호인상의 100%만큼 파라미터 상승\n✦ inlesson3",
            desc_ja: "ターン終了時、好印象が6以上の場合、\n✦ 好印象の100%分パラメータ上昇\n✦ inlesson3",
        },
        card: {
            name: "初めての場所",
            name_kr: "처음의 장소",
            desc: "✦ goodimpression6\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression6\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ goodimpression8\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression8\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rkotone_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "goodimpression", rarity: "PR", plan: "logic", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "ちびども手作りメダル",
            name_kr: "꼬마 녀석들의 수제 메달",
            desc: "턴 종료 시 호인상이 6이상일 경우\n✦ goodimpression2\n✦ inlesson2",
            desc_ja: "ターン終了時、好印象が6以上の場合、\n✦ goodimpression2\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 종료 시 호인상이 6이상일 경우\n✦ goodimpression2\n✦ inlesson3",
            desc_ja: "ターン終了時、好印象が6以上の場合、\n✦ goodimpression2\n✦ inlesson3",
        },
        card: {
            name: "アルバイター",
            name_kr: "아르바이터",
            desc: "✦ param2\n✦ goodimpression5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param2\n✦ goodimpression5\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param6\n✦ goodimpression6\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param6\n✦ goodimpression6\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rkotone_2r", name: "초성", name_en: "First Voice", name_ja: "初声", osusume: "goodcondition", rarity: "PR", plan: "sense", source: "normal", releasedAt: "2024-08-10",
        item: {
            name: "初声の証・ことね",
            name_kr: "초성의 증표・코토네",
            desc: "「처음의 보상」 사용 시\n✦ goodcondition2\n✦ inlesson1",
            desc_ja: "「初めてのご褒美」使用時、\n✦ goodcondition2\n✦ inlesson1",
        },
        itemplus: {
            desc: "「처음의 보상」 사용 시\n✦ goodcondition2\n✦ 고정 genki5\n✦ inlesson1",
            desc_ja: "「初めてのご褒美」使用時、\n✦ goodcondition2\n✦ 固定genki5\n✦ inlesson1",
        },
        card: {
            name: "初めてのご褒美",
            name_kr: "처음의 보상",
            desc: "✦ goodcondition3\n✦ goodconditionz2\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodcondition3\n✦ goodconditionz2\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ goodcondition4\n✦ goodconditionz3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodcondition4\n✦ goodconditionz3\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rmao_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "goodcondition", rarity: "PR", plan: "sense", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "紳士風ハンカチーフ",
            name_kr: "신사풍 손수건",
            desc: "턴 개시 시 호조 상태일 경우\n✦ concentration1\n✦ inlesson2",
            desc_ja: "ターン開始時、好調状態の場合、\n✦ concentration1\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 개시 시 호조 상태일 경우\n✦ concentration2\n✦ inlesson2",
            desc_ja: "ターン開始時、好調状態の場合、\n✦ concentration2\n✦ inlesson2",
        },
        card: {
            name: "リトル・プリンス",
            name_kr: "리틀 프린스",
            desc: "✦ param8\n✦ 호조 상태일 경우 param3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param8\n✦ 好調状態の場合、param3\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param13\n✦ 호조 상태일 경우 param5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param13\n✦ 好調状態の場合、param5\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rmao_2r", name: "초연", name_en: "First Love", name_ja: "初恋", osusume: "goodimpression", rarity: "PR", plan: "logic", source: "normal", releasedAt: "2024-10-14",
        item: {
            name: "初恋の証・麻央",
            name_kr: "초연의 증표・마오",
            desc: "턴 개시 시 의욕이 3이상일 경우\n✦ motivation3\n✦ 의욕 소비 1\n✦ inlesson1",
            desc_ja: "ターン開始時、やる気が3以上の場合、\n✦ motivation3\n✦ やる気消費1\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 시 의욕이 3이상일 경우\n✦ motivation3\n✦ 의욕 소비 1\n✦ inlesson2",
            desc_ja: "ターン開始時、やる気が3以上の場合、\n✦ motivation3\n✦ やる気消費1\n✦ inlesson2",
        },
        card: {
            name: "初めての結晶",
            name_kr: "처음의 결정",
            desc: "✦ motivation3\n✦ 호인상의 80%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ motivation3\n✦ 好印象の80%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ motivation3\n✦ 호인상의 120%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ motivation3\n✦ 好印象の120%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rlilja_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "goodimpression", rarity: "PR", plan: "logic", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "緑のお揃いブレス",
            name_kr: "초록색 커플 팔찌",
            desc: "직접 효과로 호인상이 증가 후\n✦ goodimpression3\n✦ inlesson1",
            desc_ja: "直接効果で好印象が増加後、\n✦ goodimpression3\n✦ inlesson1",
        },
        itemplus: {
            desc: "직접 효과로 호인상이 증가 후\n✦ goodimpression5\n✦ inlesson1",
            desc_ja: "直接効果で好印象が増加後、\n✦ goodimpression5\n✦ inlesson1",
        },
        card: {
            name: "内気系少女",
            name_kr: "내성적인 소녀",
            desc: "✦ goodimpression1\n✦ 이후 턴 종료 시 goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression1\n✦ 以降、ターン終了時、goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ goodimpression2\n✦ 이후 턴 종료 시 goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ goodimpression2\n✦ 以降、ターン終了時、goodimpression1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rlilja_2r", name: "초심", name_en: "First Mind", name_ja: "初心", osusume: "goodcondition", rarity: "PR", plan: "sense", source: "normal", releasedAt: "2024-09-07",
        item: {
            name: "初心の証・リーリヤ",
            name_kr: "초심의 증표・릴리야",
            desc: "턴 종료 시 호조가 6턴 이상일 경우 \n✦ goodcondition2\n✦ hpreduce1\n✦ inlesson2",
            desc_ja: "ターン終了時、好調が6ターン以上の場合、\n✦ goodcondition2\n✦ hpreduce1\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 종료 시 호조가 6턴 이상일 경우 \n✦ goodcondition2\n✦ inlesson2",
            desc_ja: "ターン終了時、好調が6ターン以上の場合、\n✦ goodcondition2\n✦ inlesson2",
        },
        card: {
            name: "初めての地平",
            name_kr: "처음의 지평",
            desc: "✦ 호조의 200%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 好調の200%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ 호조의 250%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ 好調の250%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rsumika_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "concentration", rarity: "PR", plan: "sense", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "ピンクのお揃いブレス",
            name_kr: "핑크색 커플 팔찌",
            desc: "턴 개시 시\n✦ concentration1\n✦ inlesson2",
            desc_ja: "ターン開始時、\n✦ concentration1\n✦ inlesson2",
        },
        itemplus: {
            desc: "턴 개시 시\n✦ concentration1\n✦ inlesson3",
            desc_ja: "ターン開始時、\n✦ concentration1\n✦ inlesson3",
        },
        card: {
            name: "フレンドリー",
            name_kr: "친근함",
            desc: "✦ param10\n✦ 집중이 6이상일 경우 param10\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param10\n✦ 集中が6以上の場合、param10\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param12 (2회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param12（2回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rsumika_2r", name: "초연", name_en: "First Love", name_ja: "初恋", osusume: "motivation", rarity: "PR", plan: "logic", source: "normal", releasedAt: "2024-10-14",
        item: {
            name: "初恋の証・清夏",
            name_kr: "초연의 증표・스미카",
            desc: "카드 사용 후 의욕이 8이상일 경우\n✦ 의욕의 150%만큼 파라미터 상승\n✦ hpreduce1\n✦ inlesson2",
            desc_ja: "スキルカード使用後、やる気が8以上の場合、\n✦ やる気の150%分パラメータ上昇\n✦ hpreduce1\n✦ inlesson2",
        },
        itemplus: {
            desc: "카드 사용 후 의욕이 8이상일 경우\n✦ 의욕의 210%만큼 파라미터 상승\n✦ hpreduce1\n✦ inlesson2",
            desc_ja: "スキルカード使用後、やる気が8以上の場合、\n✦ やる気の210%分パラメータ上昇\n✦ hpreduce1\n✦ inlesson2",
        },
        card: {
            name: "初めての結晶",
            desc: "hpreduce2\n✦ motivation4\n✦ 의욕이 6이상일 경우 motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce2\n✦ motivation4\n✦ やる気が6以上の場合、motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "hpreduce2\n✦ motivation6\n✦ 의욕이 6이상일 경우 motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "hpreduce2\n✦ motivation6\n✦ やる気が6以上の場合、motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rhiro_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "motivation", rarity: "PR", plan: "logic", source: "normal", releasedAt: "2024-05-16",
        item: {
            name: "超絶あんみんマスク",
            name_kr: "초절 숙면 마스크",
            desc: "마지막 턴 개시 시\n✦ 원기의 50%만큼 파라미터 상승\n✦ hpreduce1",
            desc_ja: "最終タンのターン開始時、\n✦ 元気の50%分パラメータ上昇\n✦ hpreduce1",
        },
        itemplus: {
            desc: "마지막 턴 개시 시\n✦ 원기의 70%만큼 파라미터 상승\n✦ hpreduce1",
            desc_ja: "最終タンのターン開始時、\n✦ 元気の70%分パラメータ上昇\n✦ hpreduce1",
        },
        card: {
            name: "超高学歴アイドル",
            name_kr: "초고학력 아이돌",
            desc: "✦ genki2\n✦ 의욕이 6이상일 경우 genki3\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki2\n✦ やる気が6以上の場合、genki3\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ genki4\n✦ 의욕이 6이상일 경우 genki5\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ genki4\n✦ やる気が6以上の場合、genki5\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rhiro_2r", name: "초연", name_en: "First Love", name_ja: "初恋", osusume: "concentration", rarity: "PR", plan: "sense", source: "normal", releasedAt: "2024-10-14",
        item: {
            name: "初恋の証・広",
            name_kr: "초연의 증표・히로",
            desc: "턴 개시 후 체력이 50% 이하일 경우\n✦ concentration2\n✦ 소비체력 절감 1\n✦ 손패의 랜덤한 카드 1장 강화\n✦ inlesson1",
            desc_ja: "ターン開始後、体力が50%以下の場合、\n✦ concentration2\n✦ 体力消費削減1\n✦ ランダム手札1枚をレッスン中強化\n✦ inlesson1",
        },
        itemplus: {
            desc: "턴 개시 후 체력이 50% 이하일 경우\n✦ concentration4\n✦ 소비체력 절감 2\n✦ 손패의 랜덤한 카드 1장 강화\n✦ inlesson1",
            desc_ja: "ターン開始後、体力が50%以下の場合、\n✦ concentration4\n✦ 体力消費削減2\n✦ ランダム手札1枚をレッスン中強化\n✦ inlesson1",
        },
        card: {
            name: "初めてのたのしみ",
            name_kr: "처음의 즐거움",
            desc: "✦ param6 (집중효과 1.5배 적용)\n✦ 체력이 50% 이하일 경우 genki4\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param6 (集中効果を1.5倍適用)\n✦ 体力が50%以下の場合、genki4\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param8 (집중효과 2배 적용)\n✦ 체력이 50% 이하일 경우 genki7\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param8 (集中効果を2倍適用)\n✦ 体力が50%以下の場合、genki7\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },
    {
        id: "rkanae_1r", name: "학원생활", name_en: "School Life", name_ja: "学園生活", osusume: "concentration", rarity: "PR", plan: "sense", source: "normal", releasedAt: "2026-11-16",
        item: {
            name: "従者の必需品",
            name_kr: "시종의 필수품",
            desc: "레슨 개시 후 \n✦ concentration2\n✦ 파라미터 상승량 감소 10% (2턴)\n✦ inlesson1",
            desc_ja: "レッスン開始後、\n✦ concentration2\n✦ パラメータ上昇量減少10%（2ターン）\n✦ inlesson1",
        },
        itemplus: {
            desc: "레슨 개시 후 \n✦ concentration3\n✦ 파라미터 상승량 감소 10% (2턴)\n✦ inlesson1",
            desc_ja: "レッスン開始後、\n✦ concentration3\n✦ パラメータ上昇量減少10%（2ターン）\n✦ inlesson1",
        },
        card: {
            name: "一途な従者",
            name_kr: "일편단심인 시종",
            desc: "✦ param3\n✦ 다음 턴의 턴 종료 시 param3 (2회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param3\n✦ 次のターンのターン終了時、param3（2回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        },
        cardplus: {
            desc: "✦ param3\n✦ 다음 턴의 턴 종료 시 param3 (2회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            desc_ja: "✦ param3\n✦ 次のターンのターン終了時、param3（2回）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }
    },

];

// 모든 데이터에 자동으로 category: "produce" 추가 (매번 적지 않아도 되도록)
produceList.forEach(item => {
    if (!item.type) item.type = "produce";
});
