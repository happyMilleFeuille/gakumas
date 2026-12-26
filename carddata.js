// carddata.js
//    1 { id: "...",have: "item",item_effects: [ { type: "fixed", stats: { vocal: 30 } },
//      { type: "action", trigger: "lesson", stats: { vocal: 10 } }, 
// // max미지정 시 기본 99
// { type: "add_count", target: "get_drink", value: 1, max: 3 }],

export const cardList = [
    {
        id: "assist_free1",
        name: "당신은 자랑스러운 학생이에요",
        name_ja: "きみは、自慢の生徒です",
        extra1: "recovery", extra2: "enhance",
        type: "assist",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["goout"], targettext: "hp9" }],
        releasedAt: "2024-05-16",
        rarity: "SSR",
        abilities:
            [
                "hpmax",
                "suballsp_lessonup",
                "supportrateup",
                "allsp_recovery",
                "test_recovery",
                "event_recoveryup"
            ]
    },
    {
        id: "assist_free2",
        name: "식욕의 가을이네요",
        name_ja: "食欲の秋なんです",
        extra1: "recovery", extra2: "del",
        type: "assist",
        have: "item",
        item_effects: [{ type: "action", trigger: ["advice"], targettext: "discount20" }],
        releasedAt: "2024-10-28",
        plan: "free",
        rarity: "SSR",
        abilities:
            [
                "hpmax",
                "suballsp_lessonup",
                "supportrateup",
                "alllesson_ppoint",
                "ppoint",
                "event_recoveryup"
            ]
    },
    {
        id: "assist_fesfree1",
        name: "우리도 성장해 가자고!",
        name_ja: "私たちも成長していくぞ！",
        extra1: "ppoint", extra2: "ranenhance",
        type: "assist",
        have: "item",
        item_effects: [{ type: "action", trigger: ["spclass"], triggertext: ["ppoint200"], targettext: "ppoint70", max: 1 }],
        source: "limited_f",
        releasedAt: "2026-05-26",
        plan: "free",
        rarity: "SSR",
        abilities:
            [
                "allsp_lessonup",
                "gift2",
                "supportrateup",
                "advice2",
                "goout2",
                "event_ppointup"
            ],
        abilityTargets: {
            gift2: "visual",
            advice2: "vocal",
            goout2: "dance"
        }
    },
    {
        id: "vocal_free1",
        name: "귀여움과 귀여움으로 귀여워!",
        name_ja: "可愛いと可愛いで可愛い！",
        type: "vocal",
        releasedAt: "2024-05-16",
        have: "card_m",
        attrs: ["genki"],
        card_effects: [{
            kr: "✦ use1\n✦ draw1\n✦ 손패의 카드를 강화\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ use1\n✦ draw1\n✦ 手札をすべてレッスン中強化\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        plan: "free",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "get_active",
                "event_paraup"
            ]
    },
    {
        id: "vocal_free2",
        name: "다음 벚꽃의 계절에는",
        name_ja: "次の桜の季節には",
        type: "vocal",
        have: "card_m",
        card_effects: [{
            kr: "✦ 랜덤한 강화된 카드를 손패에 생성\n✦ use1\n✦ 다음 턴 draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ ランダムな強化済みスキルカードを、手札に生成\n✦ use1\n✦ 次のターン、draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-05-16",
        plan: "free",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "lesson_param",
                "enhance",
                "event_paraup"
            ]
    },
    {
        id: "vocal_free3",
        name: "어라, 우연이네",
        name_ja: "あら、偶然ね",
        type: "vocal",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[vocal]ターン開始時、\n✦ draw1\n✦ 固定genki2\n✦ inlesson3",
            kr: "[vocal]턴 개시 시 \n✦ draw1\n✦ 고정genki2\n✦ inlesson3",
        }],
        releasedAt: "2024-05-16",
        plan: "free",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "ppoint",
                "supportrateup",
                "lesson_param",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "vocal_free4",
        name: "또, 그렇게 무리를 하고",
        name_ja: "また、あんなに無理をして",
        type: "vocal",
        plan: "free",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[vocal]アクティブスキルカード使用時、\n✦ hp2\n✦ inlesson3",
            kr: "[vocal]액티브 카드 사용 시 \n✦ hp2\n✦ inlesson3",
        }],
        releasedAt: "2024-05-16",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "goout",
                "get_mental",
                "event_paraup"
            ]
    },
    {
        id: "vocal_free5",
        name: "뭐 하는 걸까,",
        name_ja: "何やってるんだろう、",
        type: "vocal",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[vocal]ターン開始時、\n✦ use1\n✦ inlesson1",
            kr: "[vocal]턴 개시 시 \n✦ use1\n✦ inlesson1",
        }],
        releasedAt: "2024-05-22",
        plan: "free",
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "lesson_param",
                "enhance",
                "event_paraup"
            ]
    },
    {
        id: "vocal_free6",
        name: "아직 그치지 않기를!",
        name_ja: "まだ上がりませんように！",
        type: "vocal",
        releasedAt: "2024-06-01",
        plan: "free",
        have: "card_m",
        attrs: ["genki"],
        card_effects: [{
            kr: "hpreduce1 \n✦ genki8\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "hpreduce1 \n✦ genki8\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "sp_param",
                "enhance_mental",
                "event_paraup"
            ]
    },
    {
        id: "vocal_free7",
        name: "두 사람이라면 눈 깜짝할 새네",
        name_ja: "二人ならあっという間だね",
        type: "vocal",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[vocal]ターン開始時、\n✦ パラメータ上昇量増加50%（1ターン）\n✦ inlesson3",
            kr: "[vocal]턴 개시 시 \n✦ 파라미터 상승량 증가 50% (1턴)\n✦ inlesson3"
        }],
        releasedAt: "2024-09-20",
        plan: "free",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "class",
                "supportrateup",
                "enhance",
                "sp_param",
                "event_paraup"
            ]
    },
    {
        id: "vocal_free8", // 한정인데 프리로 넣어버림 일단 그냥 둠
        name: "대운동회, 개최!",
        name_ja: "大運動会、開催っ！",
        type: "vocal",
        releasedAt: "2025-09-20",
        plan: "free",
        have: "card_m",
        card_effects: [{
            kr: "✦ 다음에 사용하는 카드의 체력소비를 0으로 고정 (1회)\n✦ draw1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ 次に使用したスキルカードの消費体力を0にする（1回）\n✦ draw1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SSR",
        source: "limited",
        source_details: "sale",
        gacha: false,
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "fixedparam",
                "allsp_recovery",
                "supportrateup",
                "class",
                "sp_param20",
                "event_paraup"
            ]
    },
    {
        id: "vocal_distfree1",
        name: "한 사람도 빠짐없이",
        name_ja: "一人たりとも欠ける事なく",
        type: "vocal",
        plan: "free",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[vocal]ターン開始時、lesshp50\n✦ hp4\n✦ inlesson1",
            kr: "[vocal]턴 개시 시 lesshp50\n✦ hp4\n✦ inlesson1"
        }],
        releasedAt: "2024-09-11",
        rarity: "SSR",
        source: "dist",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_recovery",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "vocal_distfree2",
        name: "자, 한 판 더!",
        name_ja: "さあ、もう一戦！",
        type: "vocal",
        plan: "free",
        have: "card_m",
        attrs: ["genki"],
        card_effects: [{
            kr: "✦ param5\n✦ genki5\n✦ 소비체력 감소 3턴\n✦ 다음 턴 draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ param5\n✦ genki5\n✦ 消費体力減少3ターン\n✦ 次のターン、draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2025-04-11",
        rarity: "SSR",
        source: "dist",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "sp_param",
                "get_mental",
                "event_paraup"
            ]
    },
    {
        id: "vocal_distfree3",
        name: "화해하죠",
        name_ja: "仲直りしましょう",
        type: "vocal",
        releasedAt: "2025-08-01",
        plan: "free",
        rarity: "SSR",
        have: "card_m",
        card_effects: [{
            kr: "startingcard \n✦ 소비체력 절감 1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "startingcard \n✦ 消費体力削減1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        source: "dist",
        extra1: "param", extra2: "troubledel",
        abilities:
            [
                "fixedparam",
                "ppoint",
                "supportrateup",
                "class",
                "delete",
                "event_paraup"
            ]
    },
    {
        id: "vocal_distfree4",
        name: "꼭 뽑고 말거야!",
        name_ja: "ぜったいにとるんだ！",
        type: "vocal",
        plan: "free",
        have: "card_m",
        attrs: ["genki"],
        card_effects: [{
            kr: "hpreduce1\n✦ 고정genki10\n✦ 체력이 50% 이상일 경우 use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "hpreduce1\n✦ 固定genki10\n✦ 体力が50%以上の場合、use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2025-11-10",
        rarity: "SSR",
        source: "dist",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_ssr",
                "gift_recovery",
                "event_paraup"
            ]
    },
    {
        id: "vocal_sense1",
        name: "여름을 즐겨봐요!",
        name_ja: "夏を楽しみましょう!",
        type: "vocal",
        plan: "sense",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[vocal]턴 개시 시 \n✦ concentration4\n✦ hpreduce2\n✦ inlesson1",
            jp: "[vocal]ターン開始時、\n✦ concentration4\n✦ hpreduce2\n✦ inlesson1",
        }],
        releasedAt: "2024-07-22",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "sp_param",
                "purchase_drink",
                "event_paraup"
            ]
    },
    {
        id: "vocal_sense2",
        name: "레디, 셋, 고!",
        name_ja: "レディ・セット、ゴー！",
        type: "vocal",
        plan: "sense",
        have: "card_a",
        card_effects: [{
            kr: "✦ param8\n✦ 집중이 15이상일 경우 다음 턴 param8 (호조 효과 2배 적용)\n✦ 호조가 12턴 이상일 경우 2턴 후 param8 (호조 효과 2배 적용)\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ param8\n✦ 集中が15以上の場合、次のターン、param8（好調効果を2倍適用）\n✦ 好調が12ターン以上の場合、2ターン後、param8（集中効果を2倍適用）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2025-10-31",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_item6",
                "enhance_active",
                "event_paraup"
            ]
    },
    {
        id: "vocal_sense3",
        name: "데, 데이트 신청!?",
        name_ja: "デ、デートのお誘い！？",
        type: "vocal",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["gift"], triggertext: ["vocal700"], stats: { vocal: 10 }, targettext: "hp4", max: 4 }],
        releasedAt: "2026-10-20",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "gift2",
                "supportrateup",
                "sp_param",
                "get_8concentration4",
                "event_paraup"
            ]
    },
    {
        id: "vocal_sense4",
        name: "아가씨, 실례하겠습니다",
        name_ja: "お嬢様、失礼いたします",
        type: "vocal",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_concentration"], triggertext: ["vocal900"], stats: { vocal: 20 }, targettext: "ppoint20", max: 3 }],
        releasedAt: "2026-11-16",
        rarity: "SSR",
        extra1: "param", extra2: "enhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "get_8concentration4",
                "event_paraup"
            ]
    },
    {
        id: "vocal_limitedsense1",
        name: "일시 휴전이에요",
        name_ja: "一時休戦です",
        type: "vocal",
        plan: "sense",
        have: "card_a",
        card_effects: [{
            kr: "hpreduce6\n✦ param45\n✦ 호조가 4턴 이상일 경우 2턴 후 hprecovery6\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "hpreduce6\n✦ param45\n✦ 好調が4ターン以上の場合、2ターン後、hprecovery6\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-07-12",
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "sp_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "vocal_limitedsense2",
        name: "완전히 가을빛이에요!",
        name_ja: "すっかり秋色ですわね！",
        type: "vocal",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["gift"], triggertext: ["vocal700"], target: "enhance", value: 2, max: 1 }],
        releasedAt: "2024-10-08",
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_goodcondition",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "vocal_limitedsense3",
        name: "여기는... 성!!",
        name_ja: "これは――お城ッ!!",
        type: "vocal",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["spclass"], triggertext: ["vocal400"], stats: { vocal: 30 }, targettext: ["ppoint20", "hp10"], max: 1 }],
        releasedAt: "2025-09-29",
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "gift",
                "supportrateup",
                "get_goodcondition",
                "customize6",
                "event_paraup"
            ]
    },
    {
        id: "vocal_limitedsense4",
        name: "귀중한 추억, 또 하나",
        name_ja: "大切な思い出、またひとつ",
        type: "vocal",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_concentration"], triggertext: ["vocal900"], stats: { vocal: 10 }, target: ["delete", "get"], targetdisplay: { ko: "카드를 선택해 삭제 후 카드(R)를 선택해 획득", ja: "スキルカードを選択して削除、スキルカード（R）を選択して獲得", en: "select a skill card to delete, select a skill card (R) to get" }, max: 2 }],
        releasedAt: "2026-08-26",
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "delete4",
                "supportrateup",
                "sp_param",
                "get_8concentration4",
                "event_paraup"
            ]
    },
    {
        id: "vocal_fessense1",
        name: "다시 한번, 처음부터!",
        name_ja: "もう一度、最初から！",
        type: "vocal",
        plan: "sense",
        have: "card_m",
        attrs: ["goodcondition"],
        card_effects: [{
            kr: "✦ goodcondition3\n✦ 손패를 전부 버리고 버린 만큼 드로우\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ goodcondition3\n✦ 手札をすべて入れ替える\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-12-26",
        rarity: "SSR",
        source: "limited_f",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "vocal_unitsense1",
        name: "다음은 내 차례야!",
        name_ja: "次はボクの番や！",
        type: "vocal",
        plan: "sense",
        have: "card_m",
        attrs: ["goodcondition"],
        card_effects: [{
            kr: "✦ concentration5\n✦ 이후 3회까지 멘탈 카드를 2회 사용할 때마다 집중 강화 10% (2턴)\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ concentration5\n✦ 以降3回まで、メンタルスキルカードを2回使用するごとに、集中強化10%（2ターン）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2026-11-27",
        rarity: "SSR",
        source: "limited_u",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "enhance_trouble3",
                "supportrateup",
                "sp_param",
                "gift",
                "event_paraup"
            ]
    },

    {
        id: "vocal_distsense1",
        name: "이 녀석들 성가셔~",
        name_ja: "こいつらめんどくさー",
        type: "vocal",
        plan: "sense",
        have: "card_m",
        attrs: ["goodcondition", "concentration"],
        card_effects: [{
            kr: "✦ concentration4\n✦ goodcondition4\n✦ 다음 턴 손패의 카드를 강화\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ concentration4\n✦ goodcondition4\n✦ 次のターン、手札をすべてレッスン中強化\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-05-16",
        rarity: "SSR",
        source: "dist",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_ppoint",
                "supportrateup",
                "sp_param",
                "enhance_mental",
                "event_paraup"
            ]
    },
    {
        id: "vocal_distsense2",
        name: "이런 사진도 있사와요",
        name_ja: "こんなお写真もありますね",
        type: "vocal",
        plan: "sense",
        have: "card_m",
        attrs: ["goodcondition", "concentration"],
        have: "item",
        item_effects: [{ type: "action", trigger: ["gift"], triggertext: ["vocal400"], stats: { vocal: 20 }, targettext: ["hp3"], max: 2 }],
        releasedAt: "2026-11-08",
        rarity: "SSR",
        source: "dist",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "gift",
                "get_ssr",
                "event_paraup"
            ]
    },
    {
        id: "vocal_logic1",
        name: "여전히 서투르네",
        name_ja: "相変わらず不器用ね",
        type: "vocal",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["spclass"], triggertext: "vocal200", targettext: ["ppoint100"], max: 1 }],
        releasedAt: "2025-04-22",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "get_goodimpression",
                "supportrateup",
                "sp_param",
                "goout",
                "event_paraup"
            ]
    },
    {
        id: "vocal_logic2",
        name: "당당하게 땡땡이치고 있어!?",
        name_ja: "堂々とサボってる!?",
        type: "vocal",
        plan: "logic",
        have: "card_m",
        attrs: ["goodimpression"],
        card_effects: [{
            kr: "의욕 소비 2\n✦ goodimpression4\n✦ use1\n✦ 다음 턴 draw1\n✦ 의욕이 6이상일 경우 draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "やる気消費2\n✦ goodimpression4\n✦ use1\n✦ 次のターン、draw1\n✦ やる気が6以上の場合、draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2026-01-05",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_goodimpression",
                "get_ssr",
                "event_paraup"
            ]
    },
    {
        id: "vocal_distlogic1",
        name: "찾았다.",
        name_ja: "みいつけた。",
        type: "vocal",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[vocal]턴 개시 시 lesshp50\n✦ motivation2\n✦ 소비체력 감소 2턴\n✦ inlesson1",
            jp: "[vocal]ターン開始時、 lesshp50\n✦ motivation2\n✦ 消費体力減少2ターン\n✦ inlesson1",
        }],
        releasedAt: "2026-01-27",
        rarity: "SSR",
        source: "dist",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "get_genki",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "vocal_distlogic2",
        name: "우리들에게 불가능이란 없다!",
        name_ja: "我々に不可能はないッ！",
        type: "vocal",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_motivation"], triggertext: "vocal700", stats: { vocal: 20 }, targettext: ["hp5"], max: 2 }],
        releasedAt: "2026-12-26",
        rarity: "SSR",
        source: "dist",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "vocal_limitedlogic1",
        name: "반드시 전해드리겠어욧!",
        name_ja: "絶対にお渡ししますわっ!",
        type: "vocal",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[vocal]アクティブスキルカード使用時、\n✦ パラメータ上昇量増加50％（1ターン）\n✦ genki2（やる気効果を1.3倍適用）\n✦ inlesson1",
            kr: "[vocal]액티브 카드 사용 시\n✦ 파라미터 증가량 증가 50% (1턴)\n✦ genki2 (의욕효과 1.3배 적용)\n✦ inlesson1",
        }],
        releasedAt: "2025-02-14",
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "lesson_param",
                "goout",
                "event_paraup"
            ]
    },
    {
        id: "vocal_limitedlogic2",
        name: "이런, 위험해",
        name_ja: "おっと、危ないよ",
        type: "vocal",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_motivation"], triggertext: ["vocal400"], stats: { vocal: 30 }, targettext: ["hp5"], max: 2 }],
        releasedAt: "2025-08-29",
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "class",
                "supportrateup",
                "sp_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "vocal_limitedlogic3",
        name: "츠키무라 테마리, 흥미롭네",
        name_ja: "月村手毬、興味深いわね",
        type: "vocal",
        plan: "logic",
        have: "card_m",
        attrs: ["goodimpression", "genki"],
        card_effects: [{
            kr: "✦ genki6\n✦ 호인상 강화+100% (3턴)\n✦ 호인상이 10이상일 경우 이후 3턴 간, 턴 개시 후 draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ genki6\n✦ 好印象強化+100%（3ターン）\n✦ 好印象が10以上の場合、以降の3ターンの間、ターン開始後、draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2025-10-10",
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "gift",
                "supportrateup",
                "sp_param",
                "delete",
                "event_paraup"
            ]
    },
    {
        id: "vocal_limitedlogic4",
        name: "다음 곡은~ 그 노래다!!",
        name_ja: "次の曲は～ッあの曲だ！！",
        type: "vocal",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[vocal]アクティブスキルカード使用時、元気が30以下の場合、\n✦ goodimpression3\n✦ パラメータ上昇量増加10%（5ターン）\n✦ inlesson1",
            kr: "[vocal]액티브 카드 사용 시 원기가 30이하일 경우\n✦ goodimpression3\n✦ 파라미터 상승량 증가 10% (5턴)\n✦ inlesson1",
        }],
        releasedAt: "2026-07-08",
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "delete4",
                "supportrateup",
                "sp_param",
                "get_8goodimpression4",
                "event_paraup"
            ]
    },
    {
        id: "vocal_unitlogic1",
        name: "추억의 보물상자, 네",
        name_ja: "思い出の宝箱だ、ね",
        type: "vocal",
        plan: "logic",
        have: "card_a",
        attrs: ["goodimpression"],
        card_effects: [{
            kr: "의욕 소비 2\n✦ 4턴 후 호인상의 120%만큼 파라미터 상승\n✦ 의욕이 3이상일 경우 이후 3턴 간, 턴 종료 시 goodimpression3\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "やる気消費2\n✦ 4ターン後、好印象の120%分パラメータ上昇\n✦ やる気が３以上の場合、以降の3ターンの間、ターン終了時、goodimpression3\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2026-01-27",

        rarity: "SSR",
        source: "limited_u",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "gift",
                "supportrateup",
                "test",
                "get_mental",
                "event_paraup"
            ]
    },
    {
        id: "vocal_feslogic1",
        name: "어떤 관계인거죠?",
        name_ja: "どんな関係なんですか?",
        type: "vocal",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[vocal]턴 개시 시 원기가 30이상인 경우 \n✦ goodimpression4\n✦ motivation4\n✦ genki2\n✦ inlesson1",
            jp: "[vocal]ターン開始時、元気が30以上の場合、 \n✦ goodimpression4\n✦ motivation4\n✦ genki2\n✦ inlesson1",
        }],
        releasedAt: "2025-06-30",
        rarity: "SSR",
        source: "limited_f",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_genki",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "vocal_feslogic2",
        name: "다들 읽어봐!",
        name_ja: "みんなも読んでみてっ！",
        type: "vocal",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_logic"], triggertext: "vocal900", stats: { vocal: 25 }, target: "enhance", targettext: ["random"], max: 2 }],
        releasedAt: "2026-11-06",
        rarity: "SSR",
        source: "limited_f",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "delete4",
                "event_paraup"
            ]
    },
    {
        id: "vocal_anomaly1",
        name: "내버려 둘 수 없는 신경 쓰이는 아이",
        name_ja: "放っておけない気になる子",
        type: "vocal",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_preservation"], triggertext: "vocal700", targettext: ["ppoint50", "hp5"], max: 2 }],
        releasedAt: "2025-07-17",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "delete",
                "supportrateup",
                "purchase_drink",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "vocal_anomaly2",
        name: "테마리의 리사이틀, 이네",
        name_ja: "手毬のリサイタル、だね",
        type: "vocal",
        plan: "anomaly",
        have: "card_m",
        attrs: ["fullpower"],
        card_effects: [{
            kr: "✦ genki7\n✦ fullpower2\n✦  이후 3회까지, 멘탈 카드 사용 시 비전력 상태일 경우 fullpower2\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ genki7\n✦ fullpower2\n✦ 以降3回まで、メンタルスキルカード使用時、非全力状態の場合、fullpower2\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2026-01-16",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "get_mental",
                "supportrateup",
                "sp_param",
                "get_ssr",
                "event_paraup"
            ]
    },
    {
        id: "vocal_anomaly3",
        name: "당신과 둘이, 전철에서",
        name_ja: "あなたとふたり、電車で",
        type: "vocal",
        plan: "anomaly",
        have: "card_a",
        attrs: ["enthusiasm"],
        card_effects: [{
            kr: "지침이 온존일 경우 사용 가능\n✦ 강기로 지침 변경\n✦ param16\n✦ 손패를 전부 버리고 버린 만큼 드로우\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "温存の場合、使用可\n✦ 強気に変更\n✦ param16\n✦ 手札をすべて入れ替える\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2026-04-29",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param20",
                "get_ssr",
                "event_paraup"
            ]
    },
    {
        id: "vocal_anomaly4",
        name: "풍기가 흐트러진다!",
        name_ja: "風紀が乱れるぞ！",
        type: "vocal",
        plan: "anomaly",
        have: "card_a",
        attrs: ["fullpower"],
        card_effects: [{
            kr: "레슨 중 누계 전력치가 10이상일 경우 사용 가능\n✦ param1 (3회)\n✦ fullpower5\n✦ 성장 : 직접효과로 지침을 3회 변경할 때마다 자신의 파라미터 값+10 (최대 3회)\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "このレッスン中の累計全力値が10以上の場合、使用可\n✦ param1（3回）\n✦ fullpower5\n✦ 成長：直接効果で指針を3回変更するたび、自身のパラメータ値増加+10（3回まで）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2026-07-31",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "purchase_card5",
                "event_paraup"
            ]
    },
    {
        id: "vocal_anomaly5",
        name: "나한테, 맡겨줘",
        name_ja: "わたしに、まかせて",
        type: "vocal",
        plan: "anomaly",
        have: "card_m",
        attrs: ["fullpower"],
        card_effects: [{
            kr: "✦ fullpower5\n✦ 지침이 전력이 아닐 경우 fullpower2\n✦ 지침이 전력일 경우 손패의 파라미터 값 증가+7\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ fullpower5\n✦ 非全力状態の場合、fullpower2\n✦ 全力状態の場合、手札のパラメータ値増加+7\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2026-09-20",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "get_8fullpower4",
                "supportrateup",
                "sp_param",
                "purchase_card5",
                "event_paraup"
            ]
    },

    {
        id: "vocal_limitedanomaly1",
        name: "v갸루 피ㅡㅡㅡ스v",
        name_ja: "vギャルピーーースッv",
        type: "vocal",
        plan: "anomaly",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[vocal]ターン開始時、指針を変更した回数が4回以上の場合、\n✦ パラメータ上昇量増加25%（1ターン）\n✦ genki8\n✦ inlesson2",
            kr: "[vocal]턴 개시 시 지침을 변경한 횟수가 4회 이상일 경우 \n✦ 파라미터 상승량 증가 25% (1턴)\n✦genki8\n✦ inlesson2"
        }],
        releasedAt: "2025-09-08",
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "gift",
                "delete",
                "event_paraup"
            ]
    },
    {
        id: "vocal_limitedanomaly3",
        name: "음식 리포터, 체질일지도!",
        name_ja: "食べレポ、得意かも！",
        type: "vocal",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["spclass"], triggertext: ["dance900down"], stats: { vocal: 25 }, target: "enhance", targettext: "spclassdiscount25", max: 1 }],
        releasedAt: "2026-08-17",
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "get_8preservation4",
                "supportrateup",
                "sp_param",
                "gift2",
                "event_paraup"
            ]
    },
    {
        id: "vocal_fesanomaly1",
        name: "자, 모두 함께♪",
        name_ja: "はいっ、みんなも一緒に♪",
        type: "vocal",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_preservation"], triggertext: ["vocal400"], target: "enhance", max: 2 }],
        releasedAt: "2025-01-09",
        rarity: "SSR",
        source: "limited_f",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "sp_recovery",
                "goout",
                "event_paraup"
            ]
    },
    {
        id: "vocal_distanomaly1",
        name: "모두의 의견을 들려줘♪",
        name_ja: "みんなの意見を聞かせて♪",
        type: "vocal",
        plan: "anomaly",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "レッスン開始後、 \n✦ プライド+を手札に移動 \n✦ inlesson1",
            kr: "레슨 개시 후 \n✦ 프라이드+를 손패에 생성 \n✦ inlesson1",
        }],
        releasedAt: "2025-06-01",
        rarity: "SSR",
        source: "dist",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "class",
                "enhance_active",
                "event_paraup"
            ]
    },




    {
        id: "dance_free1",
        name: "으으으윽.....!",
        name_ja: "ぐぬぬぬぬ…………！",
        type: "dance",
        releasedAt: "2024-05-16",
        plan: "free",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始時、\n✦ パラメータ上昇量増加50%（1ターン）\n✦ inlesson3",
            kr: "[dance]턴 개시 시 \n✦ 파라미터 상승량 증가 50% (1턴)\n✦ inlesson3"
        }],
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "gift",
                "get_mental",
                "event_paraup"
            ]
    },
    {
        id: "dance_free2",
        name: "자, 같이 들자?",
        name_ja: "ほら、一緒に持と?",
        type: "dance",
        releasedAt: "2024-05-16",
        plan: "free",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始時、\n✦ use1\n✦ inlesson1",
            kr: "[dance]턴 개시 시 \n✦ use1\n✦ inlesson1",
        }],
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "lesson_param",
                "get_active",
                "event_paraup"
            ]
    },
    {
        id: "dance_free3",
        name: "맛있는 얼굴, 받을게~!",
        name_ja: "おいしい顔、いただき~!",
        type: "dance",
        releasedAt: "2024-05-16",
        plan: "free",
        have: "card_a",
        attrs: ["genki"],
        card_effects: [{
            kr: "✦ param6\n✦ genki5\n✦ 다음 턴 draw1\n✦ 2턴 후 draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ param6\n✦ genki5\n✦ 次のターン、draw1\n✦ 2ターン後、draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "enhance",
                "event_paraup"
            ]
    },
    {
        id: "dance_free4",
        name: "실화냐",
        name_ja: "まじか。",
        type: "dance",
        releasedAt: "2024-05-16",
        plan: "free",
        have: "card_m",
        card_effects: [{
            kr: "✦ 소비체력 절감 1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ 消費体力削減1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_ppoint",
                "supportrateup",
                "lesson_param",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "dance_free5",
        name: "맑아졌네",
        name_ja: "晴れたね",
        type: "dance",
        releasedAt: "2024-06-10",
        plan: "free",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始時、アクティブスキルカード使用時、\n✦ hp2\n✦ inlesson3",
            kr: "[dance]턴 개시 시 액티브 카드 사용 시 \n✦ hp2\n✦ inlesson3",
        }],
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "rest",
                "goout",
                "event_paraup"
            ]
    },
    {
        id: "dance_free6",
        name: "혼자 설 수 있겠어요?",
        name_ja: "ひとりで立てますか?",
        type: "dance",
        releasedAt: "2025-03-21",
        plan: "free",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始時、lesshp50\n✦ 最大体力の15%分体力回復\n✦ inlesson2",
            kr: "[dance]턴 개시 시 lesshp50\n✦ 최대체력의 15%만큼 체력회복\n✦ inlesson2"
        }],
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "get_mental",
                "event_paraup"
            ]
    },
    {
        id: "dance_distfree1",
        name: "엄마냐!",
        name_ja: "お母さんか!",
        type: "dance",
        releasedAt: "2025-07-07",
        plan: "free",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[visual]ターン開始時、lesshp50\n✦ 固定genki10\n✦ inlesson1",
            kr: "[visual]턴 개시 시 lesshp50\n✦ 고정genki10\n✦ inlesson1"
        }],
        source: "dist",
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "sp_param",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "dance_distfree2",
        name: "분위기 살리고!",
        name_ja: "盛り上げてこー!",
        type: "dance",
        releasedAt: "2025-07-31",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["lesson"], triggertext: ["dance400"], targettext: "hp6", max: 3 }],
        source: "dist",
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "dance_fesfree1",
        name: "이게 우리들의, 3년",
        name_ja: "これが私達の、3年間",
        type: "dance",
        have: "item",
        item_effects: [{ type: "action", trigger: ["class"], targettext: ["hp2", "ppoint20"] }],
        source: "limited_f",
        releasedAt: "2025-01-02",
        plan: "free",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "sp_param",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "dance_unitfree1",
        name: "서로 이용해 먹는 게 친구!",
        name_ja: "利用し合うのが友達!",
        type: "dance",
        have: "item",
        item_effects: [{ type: "action", trigger: ["class"], triggertext: ["dance400"], target: "change", targettext: "select", stats: { dance: 10 }, max: 2 }],
        releasedAt: "2025-05-01",
        plan: "free",
        source: "limited_u",
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "fixedparam",
                "test",
                "supportrateup",
                "change3",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "dance_unitfree2",
        name: "언제까지고 계속된다면 좋을텐데",
        name_ja: "いつまでも続けばいいのに",
        type: "dance",
        releasedAt: "2025-07-31",
        plan: "free",
        have: "card_a",
        card_effects: [{
            kr: "덱 혹은 버림패에 있는 랜덤한 졸음 카드를 제외로 이동\n✦ use1\n✦ 이후 카드를 5회 사용할 때마다 param4\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "ランダムな山札か捨札の眠気を除外に移動\n✦ use1\n✦ 以降、スキルカードを5回使用するごとに、param4\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        source: "limited_u",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "get_drink",
                "supportrateup",
                "sp_param",
                "get_ssr",
                "event_paraup"
            ]
    },
    {
        id: "dance_sense1",
        name: "저기도 가고싶어요!",
        name_ja: "あっちも行きたいですわ!",
        type: "dance",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_goodcondition"], triggertext: ["dance200"], target: "get_drink", max: 4 }],
        releasedAt: "2024-08-22",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "get_active",
                "event_paraup"
            ]
    },
    {
        id: "dance_sense2",
        name: "어이, 왔다고!",
        name_ja: "おい、来てやったぞ!",
        type: "dance",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_concentration"], triggertext: ["dance700"], stats: { dance: 20 }, targettext: ["ppoint20", "hp5"], max: 3 }],
        releasedAt: "2025-08-12",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "get_drink",
                "event_paraup"
            ]
    },
    {
        id: "dance_distsense1",
        name: "완전 친함이란 느낌♪",
        name_ja: "すっかり仲良しって感じ♪",
        type: "dance",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "レッスン開始後、 \n✦ 静かな意志+を手札に移動 \n✦ inlesson1",
            kr: "레슨 개시 후 \n✦ 조용한 의지+를 손패에 생성 \n✦ inlesson1",
        }],
        releasedAt: "2025-06-01",
        plan: "sense",
        rarity: "SSR",
        source: "dist",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "dance_limitedsense1",
        name: "반짝반짝해서 예뻐~!",
        name_ja: "キラキラして綺麗~!",
        type: "dance",
        plan: "sense",
        have: "card_m",
        card_effects: [{
            kr: "✦ goodconditionz3\n✦ hprecovery4\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ goodconditionz3\n✦ hprecovery4\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-11-28",
        source: "limited",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "advice",
                "supportrateup",
                "sp_param",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "dance_limitedsense2",
        name: "여기서 시작하는구나!",
        name_ja: "ここからはじまるんだね!",
        type: "dance",
        plan: "sense",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[dance]턴 개시 시 \n✦ goodcondition3\n✦ hpreduce1\n✦ inlesson2",
            jp: "[dance]ターン開始時、\n✦ goodcondition3\n✦ hpreduce1\n✦ inlesson2",
        }],
        source: "limited",
        releasedAt: "2025-04-01",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "delete",
                "supportrateup",
                "sp_param",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "dance_limitedsense3",
        name: "합격 축하해!",
        name_ja: "合格おめでとう！",
        type: "dance",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_concentration"], triggertext: ["dance700"], stats: { dance: 35 }, targettext: ["ppoint30"], max: 2 }],
        source: "limited",
        releasedAt: "2026-02-27",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",

        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_ssr",
                "get_concentration",
                "event_paraup"
            ]
    },
    {
        id: "dance_fessense1",
        name: "자신과 마주할 시간이다",
        name_ja: "自分と向き合う時間だ",
        type: "dance",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["class"], triggertext: ["dance700"], targettext: ["ppoint40"], target: "get_drink", max: 2 }],
        releasedAt: "2025-12-26",
        source: "limited_f",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "get_goodcondition",
                "supportrateup",
                "sp_param",
                "sp_param20",
                "event_paraup"
            ]
    },
    {
        id: "dance_logic1",
        name: "슬슬 익었으려나?",
        name_ja: "そろそろ焼けたかな?",
        type: "dance",
        have: "card_m",
        attrs: ["genki", "motivation", "goodimpression"],
        releasedAt: "2024-11-06",
        card_effects: [{
            kr: "✦ genki7\n✦ motivation5\n✦ 원기가 30이상일 경우 goodimpression4\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ genki7\n✦ motivation5\n✦ 元気が30以上の場合、goodimpression4\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        plan: "logic",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "dance_logic2",
        name: "드디어 찾았다!",
        name_ja: "やっと見つけたぞ!",
        type: "dance",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[dance]직접효과로 의욕 증가 후\n✦ 호인상 증가량 증가+50% (2턴)\n✦ 의욕 증가량 증가+50% (2턴)\n✦ inlesson1",
            jp: "[dance]直接効果でやる気が増加後、\n✦ 好印象増加量増加+50%（2ターン）\n✦ やる気増加量増加+50%（2ターン）\n✦ inlesson1",
        }],
        releasedAt: "2025-11-16",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "delete",
                "event_paraup"
            ]
    },
    {
        id: "dance_logic3",
        name: "위인가!!",
        name_ja: "上かッ！！",
        type: "dance",
        plan: "logic",
        have: "card_m",
        attrs: ["motivation"],
        card_effects: [{
            kr: "3턴째 이후일 경우 사용 가능 \n✦ motivation3\n✦ 의욕 증가량 증가+50% (3턴)\n✦ 소비체력 절감 1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "3ターン目以降の場合、使用可\n✦ motivation3\n✦ やる気増加量増加+50%（３ターン）\n✦ 消費体力削減1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2026-04-10",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_param20",
                "supportrateup",
                "sp_param",
                "get_ssr",
                "event_paraup"
            ]
    },
    {
        id: "dance_distlogic1",
        name: "우리들, 하면 된다",
        name_ja: "わたしたち、やればできる",
        type: "dance",
        have: "card_m",
        attrs: ["motivation", "goodimpression"],
        releasedAt: "2024-05-16",
        card_effects: [{
            kr: "✦ goodimpression5\n✦ motivation4\n✦ 다음 턴 손패의 카드를 강화\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ goodimpression5\n✦ motivation4\n✦ 次のターン、手札をすべてレッスン中強化\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        plan: "logic",
        rarity: "SSR",
        source: "dist",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_ppoint",
                "supportrateup",
                "sp_param",
                "enhance_mental",
                "event_paraup"
            ]
    },
    {
        id: "dance_limitedlogic1",
        name: "정말! 차갑다구!",
        name_ja: "もうっ！冷たいよ!",
        type: "dance",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始時、 \n✦ やる気の50％分パラメータ上昇",
            kr: "[dance]턴 개시 시 \n✦ 의욕의 50%만큼 파라미터 증가",
        }],
        releasedAt: "2024-07-01",
        source: "limited",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "dance_limitedlogic2",
        name: "여름을 만끽하는 거야!",
        name_ja: "夏を満喫するわよ!",
        type: "dance",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始時、 \n✦ goodimpression2\n✦ hp1\n✦ inlesson2",
            kr: "[dance]턴 개시 시 \n✦ goodimpression2\n✦ hp1\n✦ inlesson2",
        }],
        releasedAt: "2024-08-11",
        source: "limited",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "enhance_mental",
                "supportrateup",
                "sp_param",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "dance_limitedlogic3",
        name: "어울리지 않아?",
        name_ja: "似合うんじゃない?",
        type: "dance",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始時、moregoodimpression3\n✦ motivation3\n✦ inlesson2",
            kr: "[dance]턴 개시 시 moregoodimpression3\n✦ motivation3\n✦ inlesson2",
        }],
        releasedAt: "2024-09-30",
        source: "limited",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "sp_param",
                "goout",
                "event_paraup"
            ]
    },
    {
        id: "dance_limitedlogic4",
        name: "너희들이 좋아",
        name_ja: "あなたたちのことが好き",
        type: "dance",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_goodimpression"], triggertext: ["dance700"], target: "enhance", max: 2 }],
        releasedAt: "2025-02-28",
        source: "limited",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "enhance_mental",
                "event_paraup"
            ]
    },
    {
        id: "dance_feslogic1",
        name: "날 즐겁게 해봐",
        name_ja: "私を楽しませろ",
        type: "dance",
        plan: "logic",
        have: "card_m",
        attrs: ["motivation"],
        card_effects: [{
            kr: "✦ motivation5\n✦ 손패를 전부 버리고 버린 만큼 드로우\n✦ draw1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ motivation5\n✦ 手札をすべて入れ替える\n✦ draw1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2026-06-05",
        source: "limited_f",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "gift2",
                "enhance_mental",
                "event_paraup"
            ]
    },
    {
        id: "dance_feslogic2",
        name: "장난치기 찬스♪",
        name_ja: "いたずらチャンス♪",
        type: "dance",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["sp"], triggertext: ["ppoint200"], stats: { dance: 35 }, target: ["delete", "get"], targetdisplay: { ko: "카드를 선택해 삭제 후 카드(R)를 선택해 획득", ja: "スキルカードを選択して削除、スキルカード（R）を選択して獲得", en: "select a skill card to delete, select a skill card (R) to get" }, max: 2 }],
        releasedAt: "2026-12-26",
        source: "limited_f",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_param",
                "supportrateup",
                "delete4",
                "get_motivation",
                "event_paraup"
            ]
    },
    {
        id: "dance_anomaly1",
        name: "기다리렴!",
        name_ja: "待ちなさーい!",
        type: "dance",
        plan: "anomaly",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始時、全力の場合、\n✦ param13 \n✦ inlesson2",
            kr: "[dance]턴 개시 시 지침이 전력일 경우\n✦ param13 \n✦ inlesson2",
        }],
        releasedAt: "2024-12-18",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "get_active",
                "event_paraup"
            ]
    },
    {
        id: "dance_anomaly2",
        name: "메리 크리스마스, 언니♪",
        name_ja: "メリクリ、おね一ちゃん♪",
        type: "dance",
        plan: "anomaly",
        have: "card_m",
        attrs: ["preservation"],
        card_effects: [{
            kr: "✦ 온존 2단계로 지침 변경\n✦ 열의 증가+50% (3턴)\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ 温存2段階目に変更\n✦ 熱意増加+50%（3ターン）\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2025-11-28",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "get_ssr",
                "supportrateup",
                "sp_param",
                "enhance",
                "event_paraup"
            ]
    },
    {
        id: "dance_anomaly3",
        name: "어째서 이런 곳에!?",
        name_ja: "なぜこんなところにッ!?",
        type: "dance",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_fullpower"], triggertext: ["dance700"], stats: { dance: 30 }, target: "get_drink", max: 2 }],
        releasedAt: "2025-12-08",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_ssr",
                "sp_param",
                "event_paraup"
            ]
    },
    {
        id: "dance_limitedanomaly1",
        name: "잘했다, 쿠라모토",
        name_ja: "よくやったな、倉本",
        type: "dance",
        plan: "anomaly",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始時、強気になった回数が3回以上の場合、\n✦ 熱意追加+10\n✦ inlesson1",
            kr: "[dance]턴 개시 시 강기로 지침 변경한 횟수가 3회 이상인 경우\n✦ 열의 추가+10\n✦ inlesson1",
        }],
        releasedAt: "2025-05-29",
        source: "limited",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "get_drink",
                "event_paraup"
            ]
    },
    {
        id: "dance_distanomaly1",
        name: "프로듀스란 건 큰일이네",
        name_ja: "プロデュースって大変ね",
        type: "dance",
        plan: "anomaly",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始時、温存の場合、\n✦ hp5 \n✦ inlesson1",
            kr: "[dance]턴 개시 시 지침이 온존일 경우\n✦ hp5 \n✦ inlesson1",
        }],
        releasedAt: "2024-11-16",
        source: "dist",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "gift_recovery",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "dance_distanomaly2",
        name: "파티 기대되네!",
        name_ja: "パーティー楽しみだねっ！",
        type: "dance",
        plan: "anomaly",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[dance]직접효과로 강기로 지침 변경할 시 원기가 0인 경우\n✦ 소비체력 감소 1턴",
            jp: "[dance]直接効果で強気になった時、元気が0の場合、\n✦ 消費体力減少1ターン",
        }],
        releasedAt: "2026-04-01",
        source: "dist",
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "enhance_active",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "dance_distanomaly3",
        name: "발목 잡지말라구",
        name_ja: "足を引っ張るなよ",
        type: "dance",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["advice"], triggertext: ["dance400"], stats: { dance: 20 }, targettext: ["hp3"], max: 2 }],
        releasedAt: "2026-11-27",
        source: "dist",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_8preservation4",
                "gift",
                "event_paraup"
            ]
    },

    {
        id: "visual_free1",
        name: "내 눈은 틀림없어",
        name_ja: "私の目には狂いはない",
        type: "visual",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[visual]ターン開始時、\n✦ use1\n✦ inlesson1",
            kr: "[visual]턴 개시 시 \n✦ use1\n✦ inlesson1",
        }],
        releasedAt: "2024-05-16",
        plan: "free",
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "class",
                "enhance",
                "event_paraup"
            ]
    },
    {
        id: "visual_free2",
        name: "수고했어, 치나쨩",
        name_ja: "お疲れ様、千奈ちゃん。",
        type: "visual",
        have: "card_m",
        card_effects: [{
            kr: "✦ hprecovery5\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ hprecovery5\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-05-16",
        plan: "free",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "lesson_param",
                "get_active",
                "event_paraup"
            ]
    },
    {
        id: "visual_free3",
        name: "언니한테 맡기렴!",
        name_ja: "お姉ちゃんに任せなさい！",
        type: "visual",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[visual]アクティブスキルカード使用時、\n✦ hp2\n✦ inlesson3",
            kr: "[visual]액티브 카드 사용 시 \n✦ hp2\n✦ inlesson3",
        }],
        releasedAt: "2024-05-16",
        plan: "free",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_ppoint",
                "supportrateup",
                "sp_param",
                "enhance",
                "event_paraup"
            ]
    },
    {
        id: "visual_free4",
        name: "마치 왕자님같은",
        name_ja: "まるで王子様みたいな",
        type: "visual",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[visual]ターン開始時、\n✦ 固定genki2\n✦ inlesson3",
            kr: "[visual]턴 개시 시 \n✦ 고정genki2\n✦ inlesson3",
        }],
        releasedAt: "2024-05-16",
        plan: "free",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "get_mental",
                "event_paraup"
            ]
    },
    {
        id: "visual_free5",
        name: "너한테도 만들어줄게!",
        name_ja: "あなたにも作ってあげる！",
        type: "visual",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[visual]ターン開始時、\n✦ パラメータ上昇量増加50%（1ターン）\n✦ inlesson3",
            kr: "[visual]턴 개시 시 \n✦ 파라미터 상승량 증가 50% (1턴)\n✦ inlesson3"
        }],
        releasedAt: "2024-05-16",
        plan: "free",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "ppoint",
                "supportrateup",
                "lesson_param",
                "rest",
                "event_paraup"
            ]
    },
    {
        id: "visual_free6",
        name: "새로운 도전의 성공이에요!",
        name_ja: "新たな挑戦の成功ですわ!",
        type: "visual",
        have: "item",
        item_effects: [{ type: "action", trigger: ["class"], stats: { visual: 15 }, targettext: ["hp2"], max: 9 }],
        releasedAt: "2024-09-11",
        plan: "free",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "lesson_param",
                "get_active",
                "event_paraup"
            ]
    },
    {
        id: "visual_free7",
        name: "반드시 따라잡아 주겠어!",
        name_ja: "ぜったい追いついてやる！",
        type: "visual",
        releasedAt: "2024-11-16",
        card_effects: [{
            kr: "✦ 저하 상태 무효 1회\n✦ draw2\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ 低下状態無効1回\n✦ draw2\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        plan: "free",
        have: "card_m",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "class",
                "supportrateup",
                "enhance",
                "sp_param",
                "event_paraup"
            ]
    },
    {
        id: "visual_distfree1",
        name: "일이라고 생각하고 임하렴",
        name_ja: "仕事のつもりで臨みなさい",
        type: "visual",
        releasedAt: "2024-05-16",
        plan: "free",
        have: "card_m",
        card_effects: [{
            kr: "startingcard \n✦ 소비체력 감소 4턴\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "startingcard \n✦ 消費体力減少4ターン\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        source: "dist",
        rarity: "SSR",
        extra1: "param", extra2: "troubledel",
        abilities:
            [
                "fixedparam",
                "ppoint",
                "supportrateup",
                "lesson_param",
                "get_mental",
                "event_paraup"
            ]
    },
    {
        id: "visual_distfree2",
        name: "제2회 교실 파티!",
        name_ja: "第2回教室パーティー!",
        type: "visual",
        releasedAt: "2024-05-22",
        plan: "free",
        have: "card_m",
        attrs: ["genki"],
        card_effects: [{
            kr: "✦ genki3\n✦ 다음 턴 손패의 카드를 강화\n✦ 2턴 후 손패의 카드를 강화\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ genki3\n✦ 次のターン、手札をすべてレッスン中強化\n✦ 2ターン後、手札をすべてレッスン中強化\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        source: "dist",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "lesson_param",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "visual_distfree3",
        name: "나랑 미스즈, 엄청 사이 좋아",
        name_ja: "わたしと美鈴、超仲良し",
        type: "visual",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[visual]턴 개시 시 체력이 50% 이하일 경우\n✦ 고정 genki10\n✦ inlesson1",
            jp: "[visual]ターン開始時、体力が50%以下の場合、\n✦ 固定genki10\n✦ inlesson1",
        }],
        releasedAt: "2025-05-16",
        plan: "free",
        source: "dist",
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "sp_param",
                "get_active",
                "event_paraup"
            ]
    },
    {
        id: "visual_distfree4",
        name: "줘봐, 시범을 보여주지!",
        name_ja: "貸せ、手本を見せてやる!",
        type: "visual",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "ターン開始時、直前にアクティブスキルカードを使用した状態の場合、\n✦ 山札か捨札にあるアイドル固有スキルカード1枚を手札に移動\n✦ ランダムな手札1枚をレッスン中強化\n✦ inlesson1",
            kr: "턴 개시 시 직전에 액티브 카드를 사용한 경우\n✦ 덱 혹은 버림패에 있는 아이돌 고유 카드 1장을 손패로 이동\n✦ 손패에 있는 랜덤한 카드 1장을 레슨 중 강화\n✦ inlesson1"
        }],
        releasedAt: "2025-11-28",
        plan: "free",
        source: "dist",
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_item6",
                "test_recovery",
                "event_paraup"
            ]
    },
    {
        id: "visual_fesfree1",
        name: "이제 곧 본선이네요",
        name_ja: "もうすぐ本番ですね",
        type: "visual",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["change"], triggertext: ["visual400"], stats: { visual: 25 }, targettext: ["hp2"], max: 3 }],
        releasedAt: "2026-09-10",
        rarity: "SSR",
        source: "limited_f",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "hpmax",
                "sp_recovery",
                "supportrateup",
                "change_normal3",
                "test15",
                "event_paraup"
            ]
    },
    {
        id: "visual_sense1",
        name: "풀어주는 시간이 중요해!",
        name_ja: "クールダウンが大切よ！",
        type: "visual",
        plan: "sense",
        have: "card_m",
        attrs: ["concentration"],
        card_effects: [{
            kr: "호조 소비 1턴\n 3턴째 이후일 경우 사용 가능\n✦ 집중 증가량 증가+50% (3턴)\n✦ 호조 상태일 경우 다음 턴 concentration6\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "好調消費1ターン\n 3ターン目以降の場合、使用可\n✦ 集中増加量増加+50%（3ターン）\n✦ 好調状態の場合、次のターン、concentration6\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2025-10-21",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "advice",
                "supportrateup",
                "get_ssr",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "visual_distsense1",
        name: "멋도 메이크업도♪",
        name_ja: "オシャレもメイクも♪",
        type: "visual",
        plan: "sense",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[visual]액티브 카드 사용 시 moregoodcondition3\n✦ concentration2\n✦ param4\n✦ inlesson1",
            jp: "[visual]アクティブスキルカード使用時、moregoodcondition3\n✦ concentration2\n✦ param4\n✦ inlesson1",
        }],
        source: "dist",
        releasedAt: "2026-01-05",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "goout",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "visual_limitedsense1",
        name: "불꽃놀이, 하지않을래요......?",
        name_ja: "花火、やりませんか……?",
        type: "visual",
        plan: "sense",
        have: "card_a",
        attrs: ["concentration"],
        card_effects: [{
            kr: "✦ param13 (집중 효과 1.5배 적용)\n✦ concentration5\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ param13（集中効果を1.5倍適用）\n✦ concentration5\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        source: "limited",
        releasedAt: "2024-08-01",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "get_active",
                "supportrateup",
                "sp_param",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "visual_limitedsense2", // 실수한거
        name: "항상 힘내고 있구나.",
        name_ja: "いつも頑張ってるね。",
        type: "visual",
        plan: "sense",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[visual]턴 개시 시 moregoodcondition10\n✦ goodconditionz4\n✦ genki10\n✦ inlesson1",
            jp: "[visual]ターン開始時、moregoodcondition10\n✦ goodconditionz4\n✦ genki10\n✦ inlesson1",
        }],
        releasedAt: "2025-06-19",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "delete",
                "supportrateup",
                "sp_param",
                "get_drink",
                "event_paraup"
            ]
    },
    {
        id: "visual_limitedsense3",
        name: "소악마가 되어버려♪",
        name_ja: "小悪魔になっちゃえ♪",
        type: "visual",
        plan: "sense",
        have: "card_m",
        attrs: ["goodcondition"],
        card_effects: [{
            kr: "집중 소비 2\n 3턴째 이후일 경우 사용 가능\n✦ 호조 증가량 추가+2 (3턴)\n✦ 다음 턴 goodcondition4\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "集中消費2\n 3ターン目以降の場合、使用可\n✦ 好調増加量追加+2（3ターン）\n✦ 次のターン、goodcondition4\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        source: "limited",
        releasedAt: "2026-09-30",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "get_8goodcondition4",
                "event_paraup"
            ]
    },
    {
        id: "visual_fessense1",
        name: "......시끄러운 축제네",
        name_ja: "……騒々しいお祭りね",
        type: "visual",
        plan: "sense",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[visual]턴 개시 후 moregoodcondition10\n✦ goodcondition3 \n✦ 덱 혹은 버림패에 있는 아이돌 고유 카드 1장을 손패로 이동\n✦ use1\n✦ inlesson1",
            jp: "[visual]ターン開始後、moregoodcondition10\n✦ goodcondition3 \n✦ 山札か捨札にあるアイドル固有スキルカード1枚を手札に移動\n✦ use1\n✦ inlesson1",
        }],
        releasedAt: "2026-05-16",
        rarity: "SSR",
        source: "limited_f",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "test",
                "supportrateup",
                "goout2",
                "sp_param",
                "event_paraup"
            ]
    },
    {
        id: "visual_unitsense1",
        name: "긴 여행 수고했어!",
        name_ja: "長旅おつかれさま！",
        type: "visual",
        plan: "sense",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[visual]턴 개시 시 버림패에 있는 카드가 7장 이상인 경우\n✦ goodcondition1",
            jp: "[visual]ターン開始時、捨札にあるスキルカードが7枚以上の場合、\n✦ goodcondition1",
        }],
        releasedAt: "2026-04-01",
        rarity: "SSR",
        source: "limited_u",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_goodcondition",
                "sp_param20",
                "event_paraup"
            ]
    },
    {
        id: "visual_logic1",
        name: "「아」가 아니라「에」",
        name_ja: "「ア」じゃなくて「エ」",
        type: "visual",
        plan: "logic",
        have: "card_m",
        attrs: ["goodimpression"],
        card_effects: [{
            kr: "hpreduce1\n✦ goodimpression6\n✦ 다음 턴 draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "hpreduce1\n✦ goodimpression6\n✦ 次のターン、draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-06-19",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "lesson_param",
                "get_mental",
                "event_paraup"
            ]
    },
    {
        id: "visual_logic2",
        name: "느긋하게 보내자",
        name_ja: "ゆっくりと過ごしましょう",
        type: "visual",
        plan: "logic",
        have: "card_a",
        card_effects: [{
            kr: "hpreduce4 \n✦ 호인상이 3이상일 경우 호인상의 150%만큼 파라미터 상승\n✦ 의욕이 3이상일 경우 원기의 70%만큼 파라미터 상승\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "hpreduce4 \n✦ 好印象が3以上の場合、好印象の150%分パラメータ上昇\n✦ やる気が3以上の場合、元気の70%分パラメータ上昇\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-09-01",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_recovery",
                "supportrateup",
                "sp_param",
                "purchase_drink",
                "event_paraup"
            ]
    },
    {
        id: "visual_logic3",
        name: "회장님, 준비만반입니다",
        name_ja: "会長、準備は万端です",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_genki"], triggertext: ["visual200"], target: "get_drink", max: 4 }],
        releasedAt: "2024-10-18",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "enhance_mental",
                "goout",
                "event_paraup"
            ]
    },
    {
        id: "visual_logic4",
        name: "조금 알고 있어요!",
        name_ja: "ちょっと詳しいんです!",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[visual]턴 개시 후\n✦ goodimpression3\n✦ 덱 혹은 버림패에 있는 랜덤한 카드(SSR)를 손패로 이동\n✦ inlesson1",
            jp: "[visual]ターン開始後、\n✦ goodimpression3\n✦ ランダムな山札か捨札にあるスキルカード（SSR）を手札に移動\n✦ inlesson1",
        }],
        releasedAt: "2025-09-17",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param20",
                "customize6",
                "event_paraup"
            ]
    },
    {
        id: "visual_logic5",
        name: "덤벼보렴!",
        name_ja: "かかってらっしゃい!",
        type: "visual",
        plan: "logic",
        have: "card_a",
        attrs: ["genki"],
        card_effects: [{
            kr: "hpreduce2 \n 의욕이 6이상일 경우 사용 가능\n✦ genki3\n✦ 원기의 130%만큼 파라미터 상승\n✦ 다음 턴 draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "hpreduce2 \n やる気が6以上の場合、使用可\n✦ genki3\n✦ 元気の130%分パラメータ上昇\n✦ 次のターン、draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2026-02-09",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_param20",
                "supportrateup",
                "get_genki",
                "get_mental",
                "event_paraup"
            ]
    },
    {
        id: "visual_logic6",
        name: "진화한 도시락, 신경쓰여",
        name_ja: "進化したお弁当、気になる",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "한 턴 이내에 카드를 2회 사용 시\n✦ goodimpression2\n✦ 호인상 강화+25%\n✦ inlesson1",
            jp: "ターン内にスキルカードを2回使用時、\n✦ goodimpression2\n✦ 好印象強化+25%\n✦ inlesson1",
        }],
        releasedAt: "2026-03-19",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_param",
                "supportrateup",
                "get_item6",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "visual_logic7",
        name: "어서오렴, 린쨩",
        name_ja: "いらっしゃい、りんちゃん",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_logic"], triggertext: ["visual400"], stats: { visual: 30 }, targettext: ["ppoint10"], max: 2 }],
        releasedAt: "2026-12-15",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_param",
                "supportrateup",
                "enhance",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "visual_limitedlogic1",
        name: "따뜻하네",
        name_ja: "あったかいね",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[visual]スキルカード使用後、moremotivation5\n✦ genki2\n✦ inlesson1",
            kr: "[visual]카드 사용 후 moremotivation5\n✦ genki2\n✦ inlesson1",
        }],
        source: "limited",
        releasedAt: "2024-12-09",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_mental",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "visual_limitedlogic2",
        name: "덕질의 시간, 이네!",
        name_ja: "推し活なひととき、だね！",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["gift"], triggertext: ["visual700"], target: "enhance", targettext: ["hp4"], max: 2 }],
        source: "limited",
        releasedAt: "2025-06-09",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "get_goodimpression",
                "supportrateup",
                "customize6",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "visual_limitedlogic3",
        name: "이것이 그 호박......",
        name_ja: "これがあのかぼちゃ……",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["enhance"], triggertext: ["visual900", "enhance_motivation"], stats: { visual: 30 }, targettext: ["ppoint40"], max: 2 }],
        source: "limited",
        releasedAt: "2026-10-09",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "customize3",
                "event_paraup"
            ]
    },

    {
        id: "visual_distlogic1",
        name: "미아의 안내 말씀 드립니다",
        name_ja: "迷子のおしらせです",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "レッスン開始後、 \n✦ 本番前夜+を手札に移動 \n✦ inlesson1",
            kr: "레슨 개시 후 \n✦ 본방전야+를 손패에 생성 \n✦ inlesson1",
        }],
        source: "dist",
        releasedAt: "2025-06-01",
        rarity: "SSR",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_mental",
                "enhance_mental",
                "event_paraup"
            ]
    },
    {
        id: "visual_distlogic2",
        name: "연어알~♪ 성게~♪",
        name_ja: "イクラ～♪ ウニ～♪",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["test"], targettext: ["hp6"], max: 4 }],
        source: "dist",
        releasedAt: "2026-09-04",
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get_item6",
                "get_goodimpression",
                "event_paraup"
            ]
    },
    {
        id: "visual_anomaly1",
        name: "혼잣말이에요",
        name_ja: "ひとりごとです",
        type: "visual",
        releasedAt: "2025-05-16",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["class"], triggertext: ["visual700"], target: ["delete", "get"], targetdisplay: { ko: "카드를 선택해 삭제 후 카드(해피~♪)를 획득", ja: "スキルカードを選択して削除、スキルカード（ハッピー♪）を獲得", en: "select a skill card to delete, get skill card (ハッピー♪)" }, max: 2 }],
        rarity: "SSR",
        extra1: "param", extra2: "ranchange",
        abilities:
            [
                "fixedparam",
                "change3",
                "supportrateup",
                "sp_param",
                "delete_active3",
                "event_paraup"
            ]
    },
    {
        id: "visual_distanomaly1",
        name: "끊기듯 이어지는 장마",
        name_ja: "さみだれ",
        type: "visual",
        releasedAt: "2024-11-16",
        plan: "anomaly",
        have: "card_m",
        attrs: ["preservation", "fullpower"],
        card_effects: [{
            kr: "✦ 온존 2단계로 지침 변경\n✦ fullpower4\n✦ 다음 턴 손패의 카드를 강화\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ 温存2段階目に変更\n✦ fullpower4\n✦ 次のターン、手札をすべてレッスン中強化\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SSR",
        source: "dist",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_ppoint",
                "supportrateup",
                "sp_param",
                "enhance_mental",
                "event_paraup"
            ]
    },
    {
        id: "visual_limitedanomaly1",
        name: "발렌타인♡회의중!",
        name_ja: "バレンタイン♡会議中ーっ!",
        type: "visual",
        releasedAt: "2025-02-01",
        plan: "anomaly",
        have: "card_m",
        attrs: ["preservation"],
        card_effects: [{
            kr: "hpreduce2\n✦ genki8\n✦ 온존으로 지침 변경\n✦ 이후 2턴 간, 턴 개시 시 온존으로 지침 변경\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "hpreduce2\n✦ genki8\n✦ 温存に変更\n✦ 以降2ターンの間、ターン開始時、温存に変更\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "delete",
                "supportrateup",
                "enhance_active",
                "sp_param",
                "event_paraup"
            ]
    },
    {
        id: "visual_limitedanomaly2",
        name: "새 생활의 시작이네",
        name_ja: "新生活のはじまりだね",
        type: "visual",
        releasedAt: "2025-03-10",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["goout"], stats: { visual: 15 }, target: "change", targettext: "select", max: 9 }],
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "lesson_param",
                "get_preservation",
                "event_paraup"
            ]
    },
    {
        id: "visual_limitedanomaly3",
        name: "상대로서 부족함 없어!",
        name_ja: "相手にとって不足なしよ!",
        type: "visual",
        releasedAt: "2025-04-11",
        plan: "anomaly",
        have: "card_m",
        card_effects: [{
            kr: "✦ 덱 혹은 버림패에 있는 카드를 선택해 보류로 이동\n✦ draw1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ 山札か捨札にあるスキルカードを選択し、保留に移動\n✦ draw1\n✦ use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "delete_mental3",
                "event_paraup"
            ]
    },
    {
        id: "visual_limitedanomaly4",
        name: "나의 승리, 에요~!",
        name_ja: "あたしの勝ち、ですね~!",
        type: "visual",
        releasedAt: "2026-03-09",
        plan: "anomaly",
        have: "card_a",
        attrs: ["preservation", "fullpower", "enthusiasm"],
        card_effects: [{
            kr: "✦ 강기로 지침 변경\n✦ fullpower3\n✦ param3 (2회)\n✦ 지침이 온존일 경우 draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ 強気に変更\n✦ fullpower3\n✦ param3（2回）\n✦ 温存の場合、draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "gift",
                "get_ssr",
                "event_paraup"
            ]
    },
    {
        id: "visual_limitedanomaly5",
        name: "오뎅, 지나갑니다~앗!",
        name_ja: "おでん、通りま～すッ！",
        type: "visual",
        releasedAt: "2026-06-26",
        plan: "anomaly",
        have: "card_a",
        attrs: ["fullpower"],
        card_effects: [{
            kr: "✦ fullpower1\n✦ 이후 4회까지, 턴 종료 시 지침이 전력일 경우 param6 (누적 전력치의 200%만큼 파라미터 상승량 증가)\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ fullpower1\n✦ 以降4回まで、ターン終了時、全力の場合、param6（累積全力値の200%分、パラメータ上昇量増加）\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SSR",
        source: "limited",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "get_ssr",
                "supportrateup",
                "sp_param",
                "goout2",
                "event_paraup"
            ]
    },
    {
        id: "visual_fesanomaly1",
        name: "인터뷰 부탁드립니다",
        name_ja: "インタビューお願いします",
        type: "visual",
        plan: "anomaly",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[visual]턴 개시 시 온존으로 지침 변경한 횟수가 4회 이상일 경우\n✦ 액티브 카드의 파라미터 값 증가+22 \n✦ inlesson1",
            jp: "[visual]ターン開始時、温存になった回数が4回以上の場合、\n✦ アクティブスキルカードのパラメータ値増加+22 \n✦ inlesson1",
        }],
        releasedAt: "2026-07-21",
        rarity: "SSR",
        source: "limited_f",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "get_8preservation4",
                "event_paraup"
            ]
    },
    {
        id: "visual_unitanomaly1",
        name: "어-떻게 되는 거야?",
        name_ja: "どーなちゃうの~?",
        type: "visual",
        plan: "anomaly",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[visual]ターン開始後、温存の場合、\n✦ genki3\n✦ ランダムな山札か捨札にある強気効果のスキルカードを手札に移動\n✦ inlesson3",
            kr: "[visual]턴 개시 후 지침이 온존일 경우\n✦ genki3\n✦ 덱 혹은 버림패에 있는 랜덤한 강기 카드를 손패로 이동\n✦ inlesson3",
        }],
        releasedAt: "2026-06-15",
        rarity: "SSR",
        source: "limited_u",
        extra1: "param", extra2: "ranenhance",
        abilities:
            [
                "percentparam",
                "spclass",
                "supportrateup",
                "sp_param",
                "gift2",
                "event_paraup"
            ]
    },













    //  SR 구간
    //  SR 구간
    //  SR 구간
    //  SR 구간
    {
        id: "assist_srfree1",
        name: "처음 사귄 친구",
        name_ja: "はじめてのお友達",
        extra1: "ppoint",
        type: "assist",
        plan: "free",
        rarity: "SR",
        source: "limited",
        source_details: "sale",
        gacha: false,
        have: "card_m",
        card_effects: [{
            kr: "✦ use1\n✦ 다음 턴 draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ use1\n✦ 次のターン、draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-05-16",
        rarity: "SR",
        abilities:
            [
                "assistppoint",
                "suballsp_lessonup",
                "supportrateup",
                "discount_drink",
                "alllesson_ppoint",
                "event_ppointup"
            ]
    },
    {
        id: "vocal_srfree1",
        name: "지금은 등을 돌리고",
        name_ja: "今はあえて、背を向けて",
        type: "vocal",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["sp"], triggertext: ["vocal400"], target: "enhance", targettext: ["random"], max: 9 }],
        releasedAt: "2024-05-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srfree2",
        name: "애정없는 암기는 어렵다",
        name_ja: "愛無き暗記は難しい",
        type: "vocal",
        have: "item",
        item_effects: [{ type: "action", trigger: ["audition", "test", "round_hif"], triggertext: ["vocal400"], stats: { vocal: 26 }, max: 9 }],
        releasedAt: "2024-05-16",
        plan: "free",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "ppoint",
                "supportrateup",
                "normallesson_param",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srfree3",
        name: "내버려둘 수 없는 클래스메이트",
        name_ja: "ほっとけないクラスメイト",
        type: "vocal",
        have: "item",
        item_effects: [{ type: "action", trigger: ["enhance"], triggertext: "vocal400", targettext: "ppoint15" }],
        releasedAt: "2024-05-16",
        plan: "free",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "alllesson_ppoint",
                "supportrateup",
                "enhance",
                "goout",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srfree4",
        name: "마이페이스, 마이라이프",
        name_ja: "マイペース、マイライフ",
        type: "vocal",
        have: "item",
        releasedAt: "2024-05-16",
        item_effects: [{ type: "action", trigger: ["lesson"], triggertext: ["hp50percentup"], stats: { vocal: 13 }, max: 9 }],
        plan: "free",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "ppoint",
                "supportrateup",
                "lesson_param",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srfree5",
        name: "느슨하게 확실히",
        name_ja: "のらりくらりしっかり",
        type: "vocal",
        plan: "free",
        have: "card_m",
        attrs: ["genki"],
        card_effects: [{
            kr: "원기가 0일 경우 사용 가능\n✦ genki6\n✦ 소비체력 감소 3턴\n✦ 다음 턴 draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "元気が0の場合、使用可\n✦ genki6\n✦ 消費体力減少3ターン\n✦ 次のターン、draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-05-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "lesson_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srfree6",
        name: "기초＞응용",
        name_ja: "基礎＞応用",
        type: "vocal",
        releasedAt: "2025-01-22",
        plan: "free",
        item_effects: [{ type: "action", trigger: ["sp"], target: "get_drink", value: 1, max: 2 }],
        have: "item",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "subhpmax",
                "get",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srunitfree1",
        name: "두 분, 안내합니다~♪",
        name_ja: "2名様、ご案内~♪",
        type: "vocal",
        plan: "free",
        item_effects: [{ type: "action", trigger: ["get_genki"], stats: { vocal: 6 }, max: 25 }],
        have: "item",
        releasedAt: "2025-05-01",
        source: "limited_u",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "goout",
                "supportrateup",
                "enhance",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srunitsense2",
        name: "양보할 수 없는 것",
        name_ja: "ゆずれないもの",
        type: "vocal",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["gift"], triggertext: ["vocal700"], stats: { vocal: 20 }, target: "get", display: { ko: "카드 복제", ja: "カードコピー", en: "Copy Card" }, max: 1 }],
        releasedAt: "2026-06-15",
        rarity: "SR",
        source: "limited_u",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "gift2",
                "event_paraup"
            ]
    },

    {
        id: "vocal_srsense1",
        name: "제5종 접근 조우",
        name_ja: "第五種接近遭遇",
        type: "vocal",
        releasedAt: "2024-07-22",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_concentration"], stats: { vocal: 6 }, max: 25 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "lesson_param",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srsense2",
        name: "잠자는 숲속의 왕자님",
        name_ja: "眠れる森の王子様",
        type: "vocal",
        releasedAt: "2025-10-31",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_concentration"], triggertext: "vocal700", targettext: ["ppoint20", "hp5"], max: 2 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_param20",
                "supportrateup",
                "delete",
                "spclass",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlimitedsense1",
        name: "흥미로운 음료",
        name_ja: "興味深い飲み物",
        type: "vocal",
        releasedAt: "2024-10-08",
        plan: "sense",
        have: "card_m",
        attrs: ["concentration"],
        card_effects: [{
            kr: "✦ concentration5\n✦ 집중이 3이상일 경우 다음 턴 손패의 카드를 강화\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ concentration5\n✦ 集中が3以上の場合、次のターン、手札をすべてレッスン中強化\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SR",
        source: "limited",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlimitedsense2",
        name: "잠자는 둘",
        name_ja: "おやすみのふたり",
        type: "vocal",
        releasedAt: "2026-08-26",
        plan: "sense",
        have: "card_m",
        attrs: ["concentration"],
        card_effects: [{
            kr: "✦ 이후 3턴 간, 턴 종료 시 concentration2\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ 以降の3ターンの間、ターン終了時、concentration2\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SR",
        source: "limited",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "get_drink10",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlogic1",
        name: "이어폰 나눠서",
        name_ja: "イヤホンはんぶんこ",
        type: "vocal",
        releasedAt: "2024-05-22",
        plan: "logic",
        have: "card_a",
        attrs: ["genki"],
        card_effects: [{
            kr: "✦ genki2\n✦ hprecovery5\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ genki2\n✦ hprecovery5\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_recovery",
                "supportrateup",
                "rest",
                "goout",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlogic2",
        name: "브레이크 타임은 커피로",
        name_ja: "ブレイクタイムは珈琲で",
        type: "vocal",
        releasedAt: "2024-09-20",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_goodimpression"], triggertext: ["vocal700"], targettext: ["ppoint40"], target: "get", display: { ko: "카드 복제", ja: "カードコピー", en: "Copy Card" }, max: 1 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "ppoint",
                "supportrateup",
                "lesson_param",
                "purchase_drink",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlogic3",
        name: "굴욕의 2위",
        name_ja: "屈辱の2位",
        type: "vocal",
        releasedAt: "2025-04-22",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_goodimpression"], triggertext: ["vocal700"], target: "enhance", max: 2 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "goout",
                "supportrateup",
                "test",
                "delete",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlogic4",
        name: "버디?",
        name_ja: "バディ?",
        type: "vocal",
        releasedAt: "2025-11-16",
        plan: "logic",
        item_effects: [{ type: "action", trigger: ["get_motivation"], triggertext: "vocal400", targettext: ["hp4"], max: 5 }],
        have: "item",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "delete",
                "supportrateup",
                "sp_param",
                "get_item6",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlogic5",
        name: "보글보글, 좋은 냄새♪",
        name_ja: "ぐつぐつ、いいにおい♪",
        type: "vocal",
        releasedAt: "2026-01-05",
        plan: "logic",
        have: "card_m",
        attrs: ["goodimpression", "motivation"],
        card_effects: [{
            kr: "덱 혹은 버림패에 있는 랜덤한 졸음 카드를 제외로 이동\n✦ goodimpression4\n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "ランダムな山札か捨札の眠気を除外に移動\n✦ goodimpression4\n✦ motivation3\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_param20",
                "supportrateup",
                "gift",
                "change3",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlogic6",
        name: "프리마스텔라와 왕자님",
        name_ja: "一番星と王子様",
        type: "vocal",
        releasedAt: "2026-02-09",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["sp"], triggertext: ["vocal700"], targettext: ["ppoint20"], stats: { vocal: 20 }, max: 2 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlogic7",
        name: "즐겁게 고민하자",
        name_ja: "楽しく悩もう",
        type: "vocal",
        releasedAt: "2026-12-15",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["class"], triggertext: ["vocal400"], stats: { vocal: 15 }, max: 3 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_param",
                "supportrateup",
                "class",
                "get_motivation",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlimitedlogic1",
        name: "바다, 즐기지 않으면",
        name_ja: "海、楽しまなきゃ",
        type: "vocal",
        releasedAt: "2024-07-12",
        plan: "logic",
        source: "limited",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_motivation"], stats: { vocal: 6 }, max: 25 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "alllesson_ppoint",
                "supportrateup",
                "sp_recovery",
                "rest",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlimitedlogic2",
        name: "진심을 담아",
        name_ja: "まごころを込めて",
        type: "vocal",
        releasedAt: "2025-02-14",
        plan: "logic",
        source: "limited",
        have: "card_a",
        attrs: ["genki"],
        card_effects: [{
            kr: "hpreduce3\n✦ genki7\n✦ 의욕의 340%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "hpreduce3\n✦ genki7\n✦ やる気の340%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "goout",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlimitedlogic3",
        name: "따끈한 발 경혈 마사지",
        name_ja: "あったか足ツボマッサージ",
        type: "vocal",
        releasedAt: "2025-10-10",
        plan: "logic",
        source: "limited",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_goodimpression"], triggertext: ["vocal700"], targettext: ["ppoint40"], target: "delete", max: 1 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "customize6",
                "supportrateup",
                "goout",
                "delete",
                "event_paraup"
            ]
    },
    {
        id: "vocal_sranomaly1",
        name: "스파르타&스파이스",
        name_ja: "スパルタ&スパイス",
        type: "vocal",
        releasedAt: "2025-07-17",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["spclass"], triggertext: ["vocal700"], targettext: ["ppoint40"], target: "delete_t", max: 1 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "sp_param",
                "get_preservation",
                "event_paraup"
            ]
    },

    {
        id: "vocal_srlimitedanomaly1",
        name: "뾰족뾰족 주의보",
        name_ja: "トゲトゲ注意報",
        type: "vocal",
        releasedAt: "2025-09-08",
        plan: "anomaly",
        source: "limited",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_preservation"], triggertext: ["vocal700"], stats: { vocal: 30 }, target: "delete_t", max: 1 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "get_ssr",
                "supportrateup",
                "spclass",
                "delete",
                "event_paraup"
            ]
    },
    {
        id: "vocal_limitedanomaly2", // 이거 실수로 코드명 이상하게함 수정하기엔 이미 늦음
        name: "☆친해지자는 표시☆",
        name_ja: "☆お近づきの印☆",
        type: "vocal",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_preservation"], triggertext: ["vocal700"], stats: { vocal: 20 }, target: "enhance", max: 1 }],
        releasedAt: "2026-03-09",
        rarity: "SR",
        source: "limited",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srlimitedanomaly2",
        name: "곤약같은 담력시험",
        name_ja: "こんにゃくなきもだめし",
        type: "vocal",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["test"], triggertext: ["vocal700"], stats: { vocal: 20 }, targettext: ["hp5"], max: 2 }],
        releasedAt: "2026-08-17",
        rarity: "SR",
        source: "limited",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "sp_param20",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srunitanomaly1",
        name: "잡아당기기 스트레칭",
        name_ja: "ひっぱりじゅーなん",
        type: "vocal",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", triggertext: ["vocal400"], trigger: ["advice"], targettext: ["ppoint30"], stats: { vocal: 30 }, max: 1 }],
        releasedAt: "2026-04-01",
        rarity: "SR",
        source: "limited_u",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "gift",
                "supportrateup",
                "get_preservation",
                "get_item6",
                "event_paraup"
            ]
    },
    {
        id: "vocal_srunitanomaly2",
        name: "히어로 참전",
        name_ja: "ヒーロー参上",
        type: "vocal",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_preservation"], targettext: ["ppoint20"], stats: { vocal: 5 }, max: 2 }],
        releasedAt: "2026-11-27",
        rarity: "SR",
        source: "limited_u",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "class",
                "supportrateup",
                "sp_param",
                "get_8preservation4",
                "event_paraup"
            ]
    },






    {
        id: "dance_srfree1",
        name: "매혹의 대퇴사두근",
        name_ja: "魅惑の大腿四頭筋",
        type: "dance",
        plan: "free",
        have: "card_a",
        card_effects: [{
            kr: "3턴째 이후 사용 가능\n✦ param3\n✦ 소비체력 감소 2턴\n✦ 다음 턴 손패의 카드를 강화\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "3ターン目以降の場合、使用可\n✦ param3\n✦ 消費体力減少2ターン\n✦ 次のターン、手札をすべてレッスン中強化\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-05-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "lesson_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "dance_srfree2",
        name: "폭신폭신 두근두근",
        name_ja: "ふわふわでワクワク",
        type: "dance",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["sp"], target: "get_drink", value: 2, max: 9 }],
        releasedAt: "2024-05-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "dance_srfree3",
        name: "기쁘고 부끄러운 꿈같은 기분",
        name_ja: "嬉し恥ずかし夢心地",
        type: "dance",
        have: "item",
        item_effects: [{ type: "action", trigger: ["audition", "test", "round_hif"], stats: { dance: 26 }, max: 9 }],
        plan: "free",
        releasedAt: "2024-05-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "ppoint",
                "supportrateup",
                "normallesson_param",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "dance_srfree4",
        name: "직접 먹어보다! 그 SSD",
        name_ja: "実食!例のSSD",
        type: "dance",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["lesson"], triggertext: ["hp50percentup"], stats: { dance: 13 }, max: 9 }],
        releasedAt: "2024-05-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_recovery",
                "supportrateup",
                "lesson_param",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "dance_srfree5",
        name: "칼로리/2로 해피x2",
        name_ja: "カロリー/2でハッピーx2",
        type: "dance",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["advice"], triggertext: ["dance700"], targettext: ["ppoint50"], stats: { dance: 13 }, max: 9 }],
        releasedAt: "2024-12-18",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "enhance",
                "supportrateup",
                "sp_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "dance_srfree6",
        name: "목표는 정상",
        name_ja: "目指すはテッペン",
        type: "dance",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["sp"], target: "get_drink", max: 2 }],
        releasedAt: "2025-01-22",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "subhpmax",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlimitedfree1",
        name: "폭신폭신한 가면?",
        name_ja: "ふわふわなお面?",
        type: "dance",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["sp_lesson"], triggertext: "dance400", targettext: "ppoint60", max: 2 }],
        releasedAt: "2024-08-11",
        source: "limited",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "goout",
                "event_paraup"
            ]
    },
    {
        id: "dance_srunitfree1",
        name: "오늘은 견학인데요",
        name_ja: "今日は見学なんです",
        type: "dance",
        plan: "free",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始時、\n✦ 固定genki4\n✦ 次のターン、低下状態無効1回\n✦ inlesson1",
            kr: "[dance]턴 개시 시 \n✦ 고정genki4\n✦ 다음 턴 저하 상태 무효 1회\n✦ inlesson1",
        }],
        releasedAt: "2025-07-31",
        source: "limited_u",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "delete_mental3",
                "supportrateup",
                "sp_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "dance_srsense1",
        name: "찰칵 포즈",
        name_ja: "パシャっとキメポ",
        type: "dance",
        releasedAt: "2024-06-01",
        plan: "sense",
        have: "card_m",
        attrs: ["goodcondition", "concentration"],
        card_effects: [{
            kr: "✦ goodcondition4\n✦ concentration3\n✦ 체력이 50% 이상인 경우 다음 턴 draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ goodcondition4\n✦ concentration3\n✦ 体力が50%以上の場合、次のターン、draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_recovery",
                "supportrateup",
                "lesson_param",
                "rest",
                "event_paraup"
            ]
    },
    {
        id: "dance_srsense2",
        name: "으랴꺄아아앗",
        name_ja: "どりゃぎゃ",
        type: "dance",
        releasedAt: "2024-06-10",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_goodcondition"], stats: { dance: 6 }, max: 25 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "lesson_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "dance_srsense3",
        name: "꽉 조여서",
        name_ja: "キュッと締めて",
        type: "dance",
        releasedAt: "2024-08-22",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", triggertext: ["dance700"], trigger: ["get_goodcondition"], targettext: ["ppoint40"], target: "delete", max: 1 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_recovery",
                "supportrateup",
                "lesson_param",
                "purchase_drink",
                "event_paraup"
            ]
    },
    {
        id: "dance_srsense4",
        name: "잠자리를 잡아서",
        name_ja: "トンボをつかまえて",
        type: "dance",
        releasedAt: "2024-10-28",
        plan: "sense",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[dance]턴 개시 시 moreconcentration5\n✦ param10\n✦ inlesson2",
            jp: "[dance]ターン開始時、 moreconcentration5\n✦ param10\n✦ inlesson2",
        }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "enhance",
                "supportrateup",
                "sp_param",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "dance_srsense5",
        name: "민망x2 패션쇼",
        name_ja: "むずx2ふぁっしょんしょー",
        type: "dance",
        releasedAt: "2025-06-19",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["gift"], triggertext: "dance700", targettext: ["hp5", "ppoint30"], max: 2 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_recovery",
                "supportrateup",
                "sp_param",
                "get_concentration",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlimitedsense1",
        name: "XL의 10배!",
        name_ja: "ディカプルエックスエル！",
        type: "dance",
        plan: "sense",
        have: "item",
        item_effects: [{
            type: "inexam",
            kr: "[dance]턴 개시 시 moreconcentration1\n✦ goodcondition3\n✦ 집중 소비 1\n✦ inlesson1",
            jp: "[dance]ターン開始時、 moreconcentration1\n✦ goodcondition3\n✦ 集中消費1\n✦ inlesson1",
        }],
        releasedAt: "2024-11-28",
        source: "limited",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "sp_param",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlimitedsense2",
        name: "걸즈♡토크",
        name_ja: "ガールズ♡トーク",
        type: "dance",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", triggertext: ["dance700"], trigger: ["get_goodcondition"], target: "enhance", max: 2 }],
        releasedAt: "2025-04-01",
        source: "limited",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "goout",
                "supportrateup",
                "sp_param",
                "enhance_mental",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlimitedsense3",
        name: "해피 할로위~~인!",
        name_ja: "はっぴぃはろうぃ～～ん!",
        type: "dance",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_goodcondition"], triggertext: ["dance700"], stats: { dance: 20 }, target: "get_drink", max: 2 }],
        releasedAt: "2025-09-29",
        source: "limited",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "delete",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlimitedsense4",
        name: "세탁물의 밸런스 타워",
        name_ja: "選択物のバランスタワー",
        type: "dance",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_goodcondition"], triggertext: ["dance400"], targettext: ["hp5"], target: "delete_t", max: 1 }],
        releasedAt: "2026-02-27",
        source: "limited",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "get",
                "supportrateup",
                "get_item6",
                "change3",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlimitedsense5",
        name: "겨울의 공주님과 왕자님",
        name_ja: "冬のお姫様と王子様",
        type: "dance",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["enhance"], triggertext: ["dance700", "enhance_goodcondition"], stats: { dance: 20 }, targettext: ["ppoint10"], max: 3 }],
        releasedAt: "2026-09-30",
        source: "limited",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "gift2",
                "get_8goodcondition4",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlogic1",
        name: "인기를 끌자!",
        name_ja: "バズっちゃお！",
        type: "dance",
        releasedAt: "2024-11-06",
        plan: "logic",
        have: "card_a",
        attrs: ["goodimpression"],
        card_effects: [{
            kr: "✦ goodimpression2\n✦ 호인상의 100%만큼 파라미터 상승\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ goodimpression2\n✦ 好印象の100%分パラメータ上昇\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "advice",
                "supportrateup",
                "goout",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlimitedlogic1",
        name: "치나의 은혜갚기",
        name_ja: "千奈の恩返し",
        type: "dance",
        releasedAt: "2024-09-30",
        plan: "logic",
        source: "limited",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始時、moregoodimpression6\n✦ 好印象の80%分パラメータ上昇\n✦ inlesson2",
            kr: "[dance]턴 개시 시 moregoodimpression6\n✦ 호인상의 80%만큼 파라미터 상승\n✦ inlesson2",
        }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "delete",
                "supportrateup",
                "sp_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlimitedlogic2",
        name: "큐루~웅 포즈☆",
        name_ja: "きゅる～んωポーズッ☆",
        type: "dance",
        releasedAt: "2024-12-09",
        plan: "logic",
        source: "limited",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_motivation"], stats: { dance: 6 }, max: 25 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlimitedlogic3",
        name: "퓨와 슈의 이중주",
        name_ja: "ピューとシューの二重奏",
        type: "dance",
        releasedAt: "2025-02-28",
        plan: "logic",
        source: "limited",
        have: "card_m",
        attrs: ["goodimpression"],
        card_effects: [{
            kr: "✦ goodimpression2\n✦ hprecovery3\n✦ 호인상이 10이상일 경우 use1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ goodimpression2\n✦ hprecovery3\n✦ 好印象が10以上の場合、use1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "enhance_mental",
                "supportrateup",
                "class",
                "get_goodimpression",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlimitedlogic4",
        name: "묵직한 수박 딜리셔스",
        name_ja: "ずっしりスイカでりしゃす",
        type: "dance",
        releasedAt: "2026-07-08",
        plan: "logic",
        source: "limited",
        have: "item",
        item_effects: [{ type: "action", trigger: ["sp"], triggertext: "dance700", targettext: ["hp2"], stats: { dance: 20 }, max: 3 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "get_goodimpression",
                "supportrateup",
                "sp_param20",
                "get",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlimitedlogic5",
        name: "둘이서 의상 만들기",
        name_ja: "ふたりで衣装作り",
        type: "dance",
        releasedAt: "2026-10-09",
        plan: "logic",
        source: "limited",
        have: "item",
        item_effects: [{ type: "action", trigger: ["enhance"], triggertext: ["dance700", "enhance_motivation"], targettext: ["ppoint10"], stats: { dance: 20 }, max: 3 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "advice2",
                "get_8motivation4",
                "event_paraup"
            ]
    },
    {
        id: "dance_sranomaly1",
        name: "뿅망치로 뿅",
        name_ja: "ピコピコでポーン",
        type: "dance",
        releasedAt: "2025-11-28",
        plan: "anomaly",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[dance]ターン開始後、強気の場合、\n✦ 手札のコスト値減少-3\n✦ inlesson1",
            kr: "[dance]턴 개시 후 지침이 강기일 경우\n✦ 손패의 코스트 수치 감소-3\n✦ inlesson1",
        }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "get_preservation",
                "supportrateup",
                "sp_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "dance_sranomaly2",
        name: "햇님 미소, 만개한 둘",
        name_ja: "ピコピコでポーン",
        type: "dance",
        releasedAt: "2026-01-16",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", triggertext: ["dance700"], trigger: ["get_preservation"], target: "get_drink", stats: { dance: 20 }, max: 2 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "spclass",
                "supportrateup",
                "test",
                "get_item6",
                "event_paraup"
            ]
    },
    {
        id: "dance_sranomaly3",
        name: "핵불맛! 하츠보시 카레!!",
        name_ja: "激辛！　初星カレー！！",
        type: "dance",
        releasedAt: "2026-09-20",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["enhance"], triggertext: ["dance700", "enhance_preservation"], targettext: ["ppoint10"], stats: { dance: 20 }, max: 3 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "goout2",
                "get_8preservation4",
                "event_paraup"
            ]
    },
    {
        id: "dance_srlimitedanomaly1",
        name: "앙 드 뜨와",
        name_ja: "あん・どぅ・とろわっ！",
        type: "dance",
        releasedAt: "2025-05-29",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_enthusiasm"], stats: { dance: 6 }, max: 25 }],
        source: "limited",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "enhance",
                "event_paraup"
            ]
    },



    {
        id: "visual_srfree1",
        name: "언젠가, 꼭 꽃이 핀다",
        name_ja: "いつか、きっと花開く",
        type: "visual",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["sp"], triggertext: ["visual400"], target: "enhance", max: 9 }],
        releasedAt: "2024-05-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "alllesson_ppoint",
                "supportrateup",
                "enhance",
                "rest",
                "event_paraup"
            ]
    },
    {
        id: "visual_srfree2",
        name: "몸으로 부딪치는 러브콜",
        name_ja: "体当たりのラブコール",
        type: "visual",
        plan: "free",
        have: "card_a",
        attrs: ["genki"],
        card_effects: [{
            kr: "레슨 클리어 100% 이하일 경우 사용 가능\n✦ param10\n✦ genki9\n✦ 다음 턴 draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "レッスンCLEARの100%以下の場合、使用可\n✦ param10\n✦ genki9\n✦ 次のターン、draw1\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-05-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "visual_srfree3",
        name: "하나하나 자세하게",
        name_ja: "てとりあしとり",
        type: "visual",
        plan: "free",
        have: "card_a",
        attrs: ["genki"],
        card_effects: [{
            kr: "체력이 50% 이상인 경우 사용 가능\n✦ param4\n✦ genki5\n✦ 다음 턴 손패의 카드를 강화\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "体力が50%以上の場合、使用可\n✦ param4\n✦ genki5\n✦ 次のターン、手札をすべてレッスン中強化\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-05-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_recovery",
                "supportrateup",
                "lesson_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "visual_srfree4",
        name: "볼따구, 말랑",
        name_ja: "ほっぺた、ぷに",
        type: "visual",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["audition", "test", "round_hif"], triggertext: ["visual400"], stats: { visual: 26 }, max: 9 }],
        releasedAt: "2024-05-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "normallesson_param",
                "class",
                "event_paraup"
            ]
    },
    {
        id: "visual_srfree5",
        name: "말하기가 바들바들",
        name_ja: "思惑とガクガク",
        type: "visual",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["lesson"], triggertext: ["hp50percentup"], stats: { visual: 13 }, max: 9 }],
        releasedAt: "2024-05-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "ppoint",
                "supportrateup",
                "lesson_param",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "visual_srfree6",
        name: "꽁치, 파닥파닥",
        name_ja: "サンマ、パタパタ",
        type: "visual",
        plan: "free",
        have: "card_a",
        card_effects: [{
            kr: "✦ param6 (2회)\n✦ 다음 턴 손패의 카드를 강화\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ param6（2回）\n✦ 次のターン、手札をすべてレッスン中強化\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-11-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "ppoint",
                "supportrateup",
                "sp_param",
                "enhance",
                "event_paraup"
            ]
    },
    {
        id: "visual_srfree7",
        name: "조금 더 뻗어",
        name_ja: "まだまだのばしてー",
        type: "visual",
        plan: "free",
        have: "item",
        item_effects: [{ type: "action", trigger: ["sp"], target: "get_drink", max: 2 }],
        releasedAt: "2025-01-22",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "subhpmax",
                "goout",
                "event_paraup"
            ]
    },
    {
        id: "visual_srsense1",
        name: "시원한 한때",
        name_ja: "ちべたなひととき",
        type: "visual",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", triggertext: ["visual700"], trigger: ["get_concentration"], target: "delete_t", stats: { visual: 30 }, max: 1 }],
        releasedAt: "2025-08-12",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "get",
                "supportrateup",
                "sp_param",
                "delete",
                "event_paraup"
            ]
    },
    {
        id: "visual_srsense2",
        name: "안녕하시와요 같은 인사♪",
        name_ja: "ごきげんような挨拶♪",
        type: "visual",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_goodcondition"], triggertext: "visual400", targettext: ["hp4"], max: 5 }],
        releasedAt: "2025-10-21",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "get_item6",
                "delete",
                "event_paraup"
            ]
    },
    {
        id: "visual_srsense3",
        name: "위풍당당 낮잠타임",
        name_ja: "威風堂々・お昼寝タイム",
        type: "visual",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["gift"], triggertext: "visual700", stats: { visual: 10 }, targettext: ["ppoint25"], max: 2 }],
        releasedAt: "2026-10-20",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "gift2",
                "event_paraup"
            ]
    },
    {
        id: "visual_srsense4",
        name: "우당탕, 청소",
        name_ja: "どたばた、おそうじ",
        type: "visual",
        plan: "sense",
        have: "item",
        item_effects: [{ type: "action", trigger: ["class"], triggertext: "visual700", target: "enhance", stats: { visual: 15 }, targettext: "select", max: 1 }],
        releasedAt: "2026-11-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "class",
                "supportrateup",
                "sp_param",
                "get_8concentration4",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlimitedsense1",
        name: "상냥하고, 따뜻해",
        name_ja: "やさしさ、あったかい",
        type: "visual",
        plan: "sense",
        have: "card_m",
        attrs: ["goodcondition"],
        card_effects: [{
            kr: "✦ goodcondition5\n✦ 다음 턴 draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ goodcondition5\n✦ 次のターン、draw2\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2024-08-01",
        source: "limited",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_recovery",
                "supportrateup",
                "lesson_param",
                "goout",
                "event_paraup"
            ]
    },
    {
        id: "visual_srunitsense1",
        name: "친하다는 증거",
        name_ja: "仲良しの証",
        type: "visual",
        releasedAt: "2026-01-27",
        plan: "sense",
        source: "limited_u",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_concentration"], triggertext: ["visual400"], targettext: ["ppoint20"], stats: { visual: 15 }, max: 2 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "get_item6",
                "supportrateup",
                "enhance",
                "spclass",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlogic1",
        name: "뻣뻣 스트레칭",
        name_ja: "かちこちストレッチ",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_goodimpression"], stats: { visual: 6 }, max: 25 }],
        releasedAt: "2024-06-19",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "alllesson_ppoint",
                "supportrateup",
                "sp_param",
                "advice",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlogic2",
        name: "훌륭한 억새!",
        name_ja: "りっぱなすすき!",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_motivation"], triggertext: ["visual400"], targettext: ["hp2"], target: "enhance", max: 1 }],
        releasedAt: "2024-09-01",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "goout",
                "supportrateup",
                "sp_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlogic3",
        name: "SSD의 비밀",
        name_ja: "SSDのひみつ",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", triggertext: ["visual700"], trigger: ["get_goodimpression"], targettext: ["ppoint40"], target: "delete", max: 1 }],
        releasedAt: "2024-10-18",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "gift",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlogic4",
        name: "복근과 등으로 코어 유지!",
        name_ja: "腹筋で背筋で体幹キープ!",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", triggertext: ["visual700"], trigger: ["get_goodimpression"], stats: { visual: 30 }, target: "delete_t", max: 1 }],
        releasedAt: "2025-09-17",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "get_goodimpression",
                "supportrateup",
                "sp_param",
                "get_item6",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlogic5",
        name: "기사와 말괄량이 공주",
        name_ja: "騎士とおてんば姫",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[visual]スキルカードコストで体力減少時、\n✦ goodimpression2\n✦ 消費体力減少2ターン\n✦ inlesson1",
            kr: "[visual]카드 코스트로 체력 감소 시\n✦ goodimpression2\n✦ 소비체력 감소 2턴\n✦ inlesson1",
        }],
        releasedAt: "2026-03-19",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "get",
                "sp_param20",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlogic6",
        name: "와구와구 오물오물",
        name_ja: "パクパクもぐもぐ",
        type: "visual",
        releasedAt: "2026-04-10",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", triggertext: ["visual400"], trigger: ["get_motivation"], target: "change", targettext: "select", max: 2 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "get",
                "supportrateup",
                "change3",
                "get_item6",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlimitedlogic1",
        name: "철푸덕",
        name_ja: "ばたんきゅー",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", triggertext: ["visual200"], trigger: ["get_goodimpression"], target: "enhance", max: 1 }],
        source: "limited",
        releasedAt: "2025-06-09",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "delete_mental3",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlimitedlogic2",
        name: "사제의 수행",
        name_ja: "師弟の修行",
        type: "visual",
        plan: "logic",
        have: "item",
        item_effects: [{ type: "action", triggertext: ["visual400"], trigger: ["spclass"], stats: { visual: 30 }, max: 2 }],
        source: "limited",
        releasedAt: "2025-08-29",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "customize6",
                "supportrateup",
                "sp_param",
                "get_motivation",
                "event_paraup"
            ]
    },
    {
        id: "visual_sranomaly1",
        name: "생과자, 단맛, 말차, 떫은맛",
        name_ja: "主菓子、甘い、薄茶、渋み",
        type: "visual",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["enhance"], triggertext: ["visual700", "enhance_preservation"], target: "enhance", targettext: ["random"], max: 2 }],
        releasedAt: "2025-05-16",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "visual_sranomaly2",
        name: "우메 썰매 레이스, 질주!",
        name_ja: "佑芽ソリレース、疾走!",
        type: "visual",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", triggertext: ["visual400"], trigger: ["get_fullpower"], stats: { visual: 15 }, target: "get", display: { ko: "카드 복제", ja: "カードコピー" }, max: 1 }],
        releasedAt: "2025-12-08",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_param20",
                "supportrateup",
                "get_preservation",
                "get_item6",
                "event_paraup"
            ]
    },
    {
        id: "visual_sranomaly3",
        name: "느긋하고 맛있는 한때",
        name_ja: "のんびり美味しいひととき",
        type: "visual",
        plan: "anomaly",
        have: "item",
        item_effects: [{
            type: "inexam",
            jp: "[visual]直接効果で全力値が増加後、全力の場合、\n✦ fullpower6\n✦ inlesson1",
            kr: "[visual]직접효과로 전력치가 증가 후 지침이 전력일 경우\n✦ fullpower6\n✦ inlesson1",
        }],
        releasedAt: "2026-04-29",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param20",
                "get",
                "event_paraup"
            ]
    },
    {
        id: "visual_sranomaly4",
        name: "우연한 필연",
        name_ja: "奇遇な必然",
        type: "visual",
        releasedAt: "2026-07-31",
        plan: "anomaly",
        have: "item",
        item_effects: [{ type: "action", trigger: ["goout"], triggertext: ["visual700"], stats: { visual: 40 }, target: "change", targettext: "select", max: 1 }],
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "delete",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlimitedanomaly1",
        name: "SSC의 탄생",
        name_ja: "SSCの爆誕",
        type: "visual",
        plan: "anomaly",
        source: "limited",
        have: "card_m",
        attrs: ["fullpower"],
        card_effects: [{
            kr: "지침이 온존일 경우 사용 가능 \n✦ fullpower3\n✦ hprecovery3\n✦ 덱에 있는 카드를 선택해 보류로 이동\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "温存の場合、使用可 \n✦ fullpower3\n✦ hprecovery3\n✦ 山札にあるスキルカードを選択し、保留に移動\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2025-02-01",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "sp_lessonup",
                "supportrateup",
                "sp_param",
                "goout",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlimitedanomaly2",
        name: "벌레를 사랑하는 왕자님",
        name_ja: "虫愛づる王子様",
        type: "visual",
        plan: "anomaly",
        source: "limited",
        have: "card_a",
        attrs: ["fullpower", "preservation"],
        card_effects: [{
            kr: "✦ 다음 턴 온존으로 지침 변경\n✦ 다음 턴 fullpower3\n✦ 지침이 전력일 경우 param24\n <span style='color:#8B8FD8'>nooverlab limit1",
            jp: "✦ 次のターン、温存に変更\n✦ 次のターン、fullpower3\n✦ 全力の場合、param24\n <span style='color:#8B8FD8'>nooverlab limit1",
        }],
        releasedAt: "2025-03-10",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "enhance",
                "supportrateup",
                "goout",
                "delete",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlimitedanomaly3",
        name: "오의, 3단뛰기!",
        name_ja: "奥義、三重とび!",
        type: "visual",
        plan: "anomaly",
        source: "limited",
        have: "item",
        item_effects: [{ type: "action", trigger: ["get_fullpower"], stats: { visual: 6 }, max: 25 }],
        releasedAt: "2025-04-11",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "fixedparam",
                "enhance_mental",
                "supportrateup",
                "class",
                "test",
                "event_paraup"
            ]
    },
    {
        id: "visual_srlimitedanomaly4",
        name: "나른 하품 얼굴",
        name_ja: "ゆるるんあくび顔",
        type: "visual",
        plan: "anomaly",
        source: "limited",
        have: "item",
        item_effects: [{ type: "action", trigger: ["advice"], triggertext: ["visual400"], stats: { visual: 10 }, target: "get", targetdisplay: { ko: "랜덤한 카드(R) 획득", ja: "ランダムなスキルカード（R）獲得", en: "get a random skill card(R)" }, max: 2 }],
        releasedAt: "2026-06-26",
        rarity: "SR",
        extra1: "param",
        abilities:
            [
                "percentparam",
                "gift2",
                "supportrateup",
                "sp_param",
                "get_preservation",
                "event_paraup"
            ]
    },




    // --- R 등급 가챠 전용 서포트 카드 ---
    { id: "rvocal_free1", name: "전력, 그 이후", name_ja: "全力、その後", rarity: "R", type: "vocal", plan: "free", encyclopedia: false, releasedAt: "2024-05-16" },
    { id: "rvocal_free2", name: "왕자님의 짧은 텀", name_ja: "王子様のひと呼吸", rarity: "R", type: "vocal", plan: "free", encyclopedia: false, releasedAt: "2024-05-16" },
    { id: "rvocal_free3", name: "이미지 트레이닝", name_ja: "イメージとれーにんぐ", rarity: "R", type: "vocal", plan: "free", encyclopedia: false, releasedAt: "2024-05-16" },
    { id: "rvocal_free4", name: "제 페이스로", name_ja: "わたしのペースで", rarity: "R", type: "vocal", plan: "free", encyclopedia: false, releasedAt: "2025-05-26" },
    { id: "rdance_free1", name: "머리카락을 빙글", name_ja: "枝毛をくるり", rarity: "R", type: "dance", plan: "free", encyclopedia: false, releasedAt: "2024-05-16" },
    { id: "rdance_free2", name: "동경을 목표로", name_ja: "憧れを目指して", rarity: "R", type: "dance", plan: "free", encyclopedia: false, releasedAt: "2024-05-16" },
    { id: "rdance_free3", name: "스위치 ON!", name_ja: "スイッチ ON!", rarity: "R", type: "dance", plan: "free", encyclopedia: false, releasedAt: "2024-05-16" },
    { id: "rdance_free4", name: "언니가 가르쳐준 메뉴", name_ja: "お姉ちゃん直伝メニュー", rarity: "R", type: "dance", plan: "free", encyclopedia: false, releasedAt: "2024-06-01" },
    { id: "rdance_free5", name: "근엄성실", name_ja: "謹厳実直", rarity: "R", type: "dance", plan: "free", encyclopedia: false, releasedAt: "2025-11-26" },
    { id: "rvisual_free1", name: "철저한 스트레칭", name_ja: "念入りにストレッチ", rarity: "R", type: "visual", plan: "free", encyclopedia: false, releasedAt: "2024-05-16" },
    { id: "rvisual_free2", name: "한결같이 몰두하는 레슨", name_ja: "ひたむき居残りレッスン", rarity: "R", type: "visual", plan: "free", encyclopedia: false, releasedAt: "2024-05-16" },
    { id: "rvisual_free3", name: "믿을 만한 선배 언니", name_ja: "頼れる先輩お姉さん", rarity: "R", type: "visual", plan: "free", encyclopedia: false, releasedAt: "2024-05-16" },
    { id: "rvisual_free4", name: "완전무결의 플래닝", name_ja: "完全無欠のプランニング", rarity: "R", type: "visual", plan: "free", encyclopedia: false, releasedAt: "2024-11-26" },
    { id: "rvisual_free5", name: "일하기 전의 준비운동", name_ja: "お仕え前の準備運動", rarity: "R", type: "visual", plan: "free", encyclopedia: false, releasedAt: "2026-11-26" },
];
