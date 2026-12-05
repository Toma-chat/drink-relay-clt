// Initial menu/settings only. No orders or store connection credentials are included.
window.DRINK_RELAY_INITIAL_SETTINGS = Object.freeze({
  "menu": [
    {
      "id": "soft",
      "items": [
        {
          "id": "oolong-tea",
          "name": "水",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "option-1783049350897",
              "label": "常温",
              "choices": [
                "常温"
              ],
              "required": false
            }
          ],
          "subcategory_id": "water-tea"
        },
        {
          "id": "sparkling-water",
          "name": "炭酸水",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "ice",
              "label": "氷",
              "choices": [
                "氷あり",
                "氷なし"
              ],
              "required": true
            }
          ],
          "subcategory_id": "water-tea"
        },
        {
          "id": "green-tea",
          "name": "緑茶",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "ice-1783054740261",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            },
            {
              "id": "hot-1783054749635",
              "label": "hot",
              "choices": [
                "hot"
              ],
              "required": false
            }
          ],
          "subcategory_id": "water-tea"
        },
        {
          "id": "item-1783049172799",
          "name": "烏龍茶",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "ice-1783054781915",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            },
            {
              "id": "hot-1783054787157",
              "label": "hot",
              "choices": [
                "hot"
              ],
              "required": false
            }
          ],
          "subcategory_id": "water-tea"
        },
        {
          "id": "item-1783049181927",
          "name": "紅茶",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "ice-1783054798016",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            },
            {
              "id": "hot-1783054800632",
              "label": "hot",
              "choices": [
                "hot"
              ],
              "required": false
            }
          ],
          "subcategory_id": "water-tea"
        },
        {
          "id": "item-1783049320701",
          "name": "ジャスミン茶",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-hot",
              "label": "hot",
              "choices": [
                "hot"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "water-tea"
        },
        {
          "id": "item-1783049326313",
          "name": "梅昆布茶",
          "price": 600,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "water-tea"
        },
        {
          "id": "item-1790128481339",
          "name": "ドクペテスト中",
          "price": 0,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "water-tea"
        },
        {
          "id": "cola",
          "name": "コーヒー",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-hot",
              "label": "hot",
              "choices": [
                "hot"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            },
            {
              "id": "fanfo-milk",
              "label": "ミルク",
              "choices": [
                "ミルクあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-gum-syrup",
              "label": "ガムシロップ",
              "choices": [
                "ガムシロップあり",
                "ガムシロップ2個"
              ],
              "required": false
            }
          ],
          "subcategory_id": "juice"
        },
        {
          "id": "ginger-ale",
          "name": "カフェオレ",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-milk",
              "label": "牛乳",
              "choices": [
                "牛乳多め"
              ],
              "required": false
            },
            {
              "id": "fanfo-hot",
              "label": "hot",
              "choices": [
                "hot"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            },
            {
              "id": "fanfo-gum-syrup",
              "label": "ガムシロップ",
              "choices": [
                "ガムシロップあり",
                "ガムシロップ2個"
              ],
              "required": false
            }
          ],
          "subcategory_id": "juice"
        },
        {
          "id": "orange-juice",
          "name": "ココア",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-milk",
              "label": "牛乳",
              "choices": [
                "牛乳多め"
              ],
              "required": false
            },
            {
              "id": "fanfo-hot",
              "label": "hot",
              "choices": [
                "hot"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "juice"
        },
        {
          "id": "iced-coffee",
          "name": "コーラ",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-bottle",
              "label": "瓶",
              "choices": [
                "瓶のまま"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "juice"
        },
        {
          "id": "item-1783049531455",
          "name": "ジンジャーエール",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-bottle",
              "label": "瓶",
              "choices": [
                "瓶のまま"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "juice"
        },
        {
          "id": "item-1783049570152",
          "name": "カルピス",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ソーダ",
                "牛乳"
              ],
              "required": false
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            },
            {
              "id": "fanfo-hot",
              "label": "hot",
              "choices": [
                "hot"
              ],
              "required": false
            }
          ],
          "subcategory_id": "juice"
        },
        {
          "id": "item-1783049580653",
          "name": "マンゴージュース",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ソーダ",
                "牛乳"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "juice"
        },
        {
          "id": "item-1783049589844",
          "name": "パインジュース",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ソーダ",
                "牛乳"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "juice"
        },
        {
          "id": "item-1783049599311",
          "name": "オレンジジュース",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "juice"
        },
        {
          "id": "item-1783049610093",
          "name": "グレープフルーツジュース",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "juice"
        },
        {
          "id": "item-1783049624848",
          "name": "トマトジュース",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "juice"
        },
        {
          "id": "item-1783049632280",
          "name": "ペリエ",
          "price": 600,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "juice"
        },
        {
          "id": "item-1783049641395",
          "name": "牛乳",
          "price": 600,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-ice-in",
              "label": "氷",
              "choices": [
                "氷あり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "juice"
        },
        {
          "id": "item-1783049677236",
          "name": "レッドブル（ノーマル）",
          "price": 700,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "subcategory-1783049665677-2"
        },
        {
          "id": "item-1790095632221",
          "name": "レッドブル（ノンシュガー）",
          "price": 700,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "subcategory-1783049665677-2"
        },
        {
          "id": "item-1790095653411",
          "name": "レッドブル（パープル）",
          "price": 700,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "subcategory-1783049665677-2"
        }
      ],
      "label": "ソフトドリンク",
      "subcategories": [
        {
          "id": "water-tea",
          "label": "水、お茶"
        },
        {
          "id": "juice",
          "label": "ジュース"
        },
        {
          "id": "subcategory-1783049665677-2",
          "label": "エナジードリンク"
        }
      ]
    },
    {
      "id": "alcohol",
      "items": [
        {
          "id": "beer",
          "name": "生ビール",
          "price": 800,
          "recipe": "生ビール入れる\nそのあと生ビールを入れて\n最後に生ビールを入れる",
          "optionGroups": [
            {
              "id": "fanfo-ice-in",
              "label": "氷",
              "choices": [
                "氷あり"
              ],
              "required": false
            },
            {
              "id": "fanfo-beer-foam",
              "label": "泡",
              "choices": [
                "泡なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "default"
        },
        {
          "id": "highball",
          "name": "コロナビール",
          "price": 800,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-lemon-lime",
              "label": "レモンライム",
              "choices": [
                "レモン",
                "ライム",
                "なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "default"
        },
        {
          "id": "lemon-sour",
          "name": "ハイネケン",
          "price": 800,
          "recipe": "",
          "optionGroups": [
            {
              "id": "strength",
              "label": "濃さ",
              "choices": [
                "濃いめ",
                "薄め"
              ],
              "required": false
            }
          ],
          "subcategory_id": "default"
        },
        {
          "id": "cocktail",
          "name": "PUNK IPA",
          "price": 800,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783052887295",
          "name": "レッドアイ",
          "price": 800,
          "recipe": "生ビールとトマトジュースを1:1で注ぐ\n軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-ice-in",
              "label": "氷",
              "choices": [
                "氷あり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783052901930",
          "name": "シャンディガフ",
          "price": 800,
          "recipe": "生ビールとジンジャーエールを1:1で注ぐ\n軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-ice-in",
              "label": "氷",
              "choices": [
                "氷あり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783052913210",
          "name": "ビアコーク",
          "price": 800,
          "recipe": "生ビールとコーラを1:1で注ぐ\n軽くステアする",
          "optionGroups": [
            {
              "id": "ice-1783055524014",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783052940322",
          "name": "角",
          "price": 800,
          "recipe": "水割り・お湯割り・炭酸割り・コーラ割り・ジンジャーエール割り：ウイスキー30mlを入れ、割り材で満たす\nロック：ウイスキー45mlを氷入りグラスに注ぐ",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯",
                "コーラ",
                "ジンジャーエール"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783052929215-1"
        },
        {
          "id": "item-1783052950604",
          "name": "メーカーズマーク",
          "price": 800,
          "recipe": "水割り・お湯割り・炭酸割り・コーラ割り・ジンジャーエール割り：ウイスキー30mlを入れ、割り材で満たす\nロック：ウイスキー45mlを氷入りグラスに注ぐ",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯",
                "コーラ",
                "ジンジャーエール"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783052929215-1"
        },
        {
          "id": "item-1783052961537",
          "name": "ジャックダニエル",
          "price": 800,
          "recipe": "水割り・お湯割り・炭酸割り・コーラ割り・ジンジャーエール割り：ウイスキー30mlを入れ、割り材で満たす\nロック：ウイスキー45mlを氷入りグラスに注ぐ",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯",
                "コーラ",
                "ジンジャーエール"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-lemon",
              "label": "レモン",
              "choices": [
                "レモンあり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783052929215-1"
        },
        {
          "id": "item-1783052970872",
          "name": "I.W ハーパー",
          "price": 800,
          "recipe": "水割り・お湯割り・炭酸割り・コーラ割り・ジンジャーエール割り：ウイスキー30mlを入れ、割り材で満たす\nロック：ウイスキー45mlを氷入りグラスに注ぐ",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯",
                "コーラ",
                "ジンジャーエール"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-lemon",
              "label": "レモン",
              "choices": [
                "レモンあり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783052929215-1"
        },
        {
          "id": "item-1783052986175",
          "name": "ワイルドターキー8年",
          "price": 800,
          "recipe": "水割り・お湯割り・炭酸割り・コーラ割り・ジンジャーエール割り：ウイスキー30mlを入れ、割り材で満たす\nロック：ウイスキー45mlを氷入りグラスに注ぐ",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯",
                "コーラ",
                "ジンジャーエール"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-lemon",
              "label": "レモン",
              "choices": [
                "レモンあり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783052929215-1"
        },
        {
          "id": "item-1783053011214",
          "name": "ジョニーウォーカー",
          "price": 800,
          "recipe": "水割り・お湯割り・炭酸割り・コーラ割り・ジンジャーエール割り：ウイスキー30mlを入れ、割り材で満たす\nロック：ウイスキー45mlを氷入りグラスに注ぐ",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯",
                "コーラ",
                "ジンジャーエール"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-lemon",
              "label": "レモン",
              "choices": [
                "レモンあり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783052929215-1"
        },
        {
          "id": "item-1783053031793",
          "name": "グレンフィディック12年",
          "price": 1100,
          "recipe": "水割り・お湯割り・炭酸割り・コーラ割り・ジンジャーエール割り：ウイスキー30mlを入れ、割り材で満たす\nロック：ウイスキー45mlを氷入りグラスに注ぐ",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯",
                "コーラ",
                "ジンジャーエール"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-lemon",
              "label": "レモン",
              "choices": [
                "レモンあり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783052929215-1"
        },
        {
          "id": "item-1783053058497",
          "name": "ボウモア12年",
          "price": 1300,
          "recipe": "水割り・お湯割り・炭酸割り・コーラ割り・ジンジャーエール割り：ウイスキー30mlを入れ、割り材で満たす\nロック：ウイスキー45mlを氷入りグラスに注ぐ",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯",
                "コーラ",
                "ジンジャーエール"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-lemon",
              "label": "レモン",
              "choices": [
                "レモンあり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783052929215-1"
        },
        {
          "id": "item-1783053081313",
          "name": "ラフロイグ10年",
          "price": 1300,
          "recipe": "水割り・お湯割り・炭酸割り・コーラ割り・ジンジャーエール割り：ウイスキー30mlを入れ、割り材で満たす\nロック：ウイスキー45mlを氷入りグラスに注ぐ",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯",
                "コーラ",
                "ジンジャーエール"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-lemon",
              "label": "レモン",
              "choices": [
                "レモンあり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783052929215-1"
        },
        {
          "id": "item-1783053108895",
          "name": "白州",
          "price": 1600,
          "recipe": "水割り・お湯割り・炭酸割り・コーラ割り・ジンジャーエール割り：ウイスキー30mlを入れ、割り材で満たす\nロック：ウイスキー45mlを氷入りグラスに注ぐ",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯",
                "コーラ",
                "ジンジャーエール"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-lemon",
              "label": "レモン",
              "choices": [
                "レモンあり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783052929215-1"
        },
        {
          "id": "item-1783053128094",
          "name": "マッカラン",
          "price": 1800,
          "recipe": "水割り・お湯割り・炭酸割り・コーラ割り・ジンジャーエール割り：ウイスキー30mlを入れ、割り材で満たす\nロック：ウイスキー45mlを氷入りグラスに注ぐ",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯",
                "コーラ",
                "ジンジャーエール"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-lemon",
              "label": "レモン",
              "choices": [
                "レモンあり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783052929215-1"
        },
        {
          "id": "item-1783053159689",
          "name": "いいちこ",
          "price": 800,
          "recipe": "焼酎45mlを入れる\nロック・水割り・お湯割り・炭酸割りの指定に合わせて仕上げる",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053152022-2"
        },
        {
          "id": "item-1783053169552",
          "name": "黒霧島",
          "price": 800,
          "recipe": "焼酎45mlを入れる\nロック・水割り・お湯割り・炭酸割りの指定に合わせて仕上げる",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053152022-2"
        },
        {
          "id": "item-1783053184965",
          "name": "鍛高譚",
          "price": 800,
          "recipe": "焼酎45mlを入れる\nロック・水割り・お湯割り・炭酸割りの指定に合わせて仕上げる",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "水",
                "お湯"
              ],
              "required": true
            },
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053152022-2"
        },
        {
          "id": "item-1783053231839",
          "name": "レモンサワー",
          "price": 800,
          "recipe": "レモンサワーのもと30mlを入れる\n炭酸で満たして軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053225761-3"
        },
        {
          "id": "item-1783053242905",
          "name": "グレープフルーツサワー",
          "price": 800,
          "recipe": "サワーベース30mlとグレープフルーツジュース30mlを入れる\n炭酸で満たして軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053225761-3"
        },
        {
          "id": "item-1783053258647",
          "name": "ウーロンハイ",
          "price": 800,
          "recipe": "サワーベース30mlを入れる\nウーロン茶で満たして軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053225761-3"
        },
        {
          "id": "item-1783053270509",
          "name": "紅茶ハイ",
          "price": 800,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053225761-3"
        },
        {
          "id": "item-1783053301898",
          "name": "緑茶ハイ",
          "price": 800,
          "recipe": "サワーベース30mlを入れる\n緑茶で満たして軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053225761-3"
        },
        {
          "id": "item-1783053313814",
          "name": "ジャスミンハイ",
          "price": 800,
          "recipe": "サワーベース30mlを入れる\nジャスミン茶で満たして軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-strength",
              "label": "濃さ",
              "choices": [
                "濃いめ"
              ],
              "required": false
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053225761-3"
        },
        {
          "id": "item-1783053335099",
          "name": "カシス",
          "price": 800,
          "recipe": "カシスソーダ：カシス30mlを炭酸で満たす\nカシスオレンジ：カシス30mlをオレンジジュースで満たす\nカシスグレープフルーツ：カシス30mlをグレープフルーツジュースで満たす",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "炭酸",
                "オレンジジュース",
                "グレープフルーツジュース",
                "烏龍茶",
                "牛乳"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053327331-4"
        },
        {
          "id": "item-1783053343148",
          "name": "ピーチ",
          "price": 800,
          "recipe": "ピーチウーロン：ピーチ30mlをウーロン茶で満たす\nファジーネーブル：ピーチ30mlをオレンジジュースで満たす",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "オレンジジュース",
                "烏龍茶",
                "紅茶",
                "炭酸",
                "牛乳"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053327331-4"
        },
        {
          "id": "item-1783053351523",
          "name": "マリブ",
          "price": 800,
          "recipe": "マリブコーク：マリブ30mlをコーラで満たす\nマリブミルク：マリブ30mlを牛乳で満たす",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "コーラ",
                "牛乳",
                "パインジュース"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053327331-4"
        },
        {
          "id": "item-1783053364849",
          "name": "ミスティア",
          "price": 800,
          "recipe": "ミスティアコーク：ミスティア30mlをコーラで満たし、レモンを添える\nミスティアジンジャー：ミスティア30mlをジンジャーエールで満たし、レモンを添える",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ジンジャーエール",
                "コーラ",
                "トニックウォーター",
                "炭酸",
                "オレンジジュース",
                "グレープフルーツジュース",
                "ロック"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053327331-4"
        },
        {
          "id": "item-1783053374220",
          "name": "カルーア",
          "price": 800,
          "recipe": "カルーア30mlを牛乳で満たして軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "牛乳",
                "コーヒー",
                "ウォッカ"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053327331-4"
        },
        {
          "id": "item-1783053387039",
          "name": "コアントロー",
          "price": 800,
          "recipe": "コアントロー30mlをトニックウォーターで満たす\nレモンを添えて軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "トニックウォーター",
                "コーラ",
                "オレンジジュース",
                "ジンジャーエール",
                "ロック"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053327331-4"
        },
        {
          "id": "item-1783053467999",
          "name": "ディタ",
          "price": 800,
          "recipe": "ディタトニック：ディタ30mlをトニックウォーターで満たす\nディタオレンジ：ディタ30mlをオレンジジュースで満たす\nディタグレープフルーツ：ディタ30mlをグレープフルーツジュースで満たす",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "炭酸",
                "トニックウォーター",
                "オレンジ",
                "グレープフルーツジュース"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053440536-5"
        },
        {
          "id": "item-1783053480000",
          "name": "チャイナブルー",
          "price": 800,
          "recipe": "ディタ30ml、グレープフルーツジュース45ml、ブルーキュラソー10mlを入れる\nトニックウォーターで満たして軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053440536-5"
        },
        {
          "id": "item-1783053488436",
          "name": "ディタ・サクラドロップ",
          "price": 800,
          "recipe": "ディタ30ml、カルピス20ml、グレナデンシロップ1tspを入れる\n炭酸で満たして軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053440536-5"
        },
        {
          "id": "item-1783053519044",
          "name": "ジン",
          "price": 800,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ロック",
                "ストレート",
                "炭酸",
                "コーラ"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053510979-6"
        },
        {
          "id": "item-1783053527395",
          "name": "ジントニック",
          "price": 800,
          "recipe": "ジン30mlを入れる\nトニックウォーターで満たす\nライムを添えて軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053510979-6"
        },
        {
          "id": "item-1783053542344",
          "name": "ジンバック",
          "price": 800,
          "recipe": "ジン30mlを入れる\nジンジャーエールで満たす\nライムを添えて軽くステアする",
          "optionGroups": [],
          "subcategory_id": "subcategory-1783053510979-6"
        },
        {
          "id": "item-1783053550529",
          "name": "ジンリッキー",
          "price": 800,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053510979-6"
        },
        {
          "id": "item-1783053560628",
          "name": "ジンライム",
          "price": 800,
          "recipe": "ジン45mlとライムを入れる\n軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053510979-6"
        },
        {
          "id": "item-1783053581016",
          "name": "ウォッカ",
          "price": 800,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ストレート",
                "ロック",
                "炭酸",
                "コーラ",
                "オレンジジュース",
                "パインジュース"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053571774-7"
        },
        {
          "id": "item-1783053600099",
          "name": "ウォッカトニック",
          "price": 800,
          "recipe": "ウォッカ30mlを入れる\nトニックウォーターで満たす\nライムを添えて軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053571774-7"
        },
        {
          "id": "item-1783053614958",
          "name": "スクリュードライバー",
          "price": 800,
          "recipe": "ウォッカ30mlを入れる\nオレンジジュースで満たして軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice-in",
              "label": "氷",
              "choices": [
                "氷あり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053571774-7"
        },
        {
          "id": "item-1783053634194",
          "name": "モスコミュール",
          "price": 800,
          "recipe": "ウォッカ30mlとライムジュース1tspを入れる\nジンジャーエールで満たす\nライムを添えて軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053571774-7"
        },
        {
          "id": "item-1783053673092",
          "name": "サウザテキーラ",
          "price": 800,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "炭酸",
                "トニックウォーター",
                "オレンジジュース"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053664141-8"
        },
        {
          "id": "item-1783053684700",
          "name": "テコニック",
          "price": 800,
          "recipe": "テキーラ30mlを入れる\nトニックウォーターで満たす\nライムを添えて軽くステアする",
          "optionGroups": [],
          "subcategory_id": "subcategory-1783053664141-8"
        },
        {
          "id": "item-1783053693108",
          "name": "テキーラサンライズ",
          "price": 800,
          "recipe": "テキーラ30mlを入れる\nオレンジジュースで満たす\nグレナデンシロップ1tspを加える",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053664141-8"
        },
        {
          "id": "item-1783053712244",
          "name": "ラム",
          "price": 800,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-mix",
              "label": "割り方",
              "choices": [
                "ストレート",
                "ロック",
                "炭酸",
                "コーラ",
                "オレンジジュース",
                "パインジュース"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053704766-9"
        },
        {
          "id": "item-1783053717209",
          "name": "キューバリバー",
          "price": 800,
          "recipe": "ラム30mlを入れる\nコーラで満たす\nライムを添えて軽くステアする",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053704766-9"
        },
        {
          "id": "item-1783053728835",
          "name": "モヒート",
          "price": 800,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053704766-9"
        },
        {
          "id": "item-1783053789682",
          "name": "レッドブルウォッカ",
          "price": 1000,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-red-bull",
              "label": "レッドブル種類",
              "choices": [
                "ノーマル",
                "ノンシュガー",
                "パープル"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053775892-11"
        },
        {
          "id": "item-1783053801370",
          "name": "レッドブルテキーラ",
          "price": 1000,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-red-bull",
              "label": "レッドブル種類",
              "choices": [
                "ノーマル",
                "ノンシュガー",
                "パープル"
              ],
              "required": true
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053775892-11"
        },
        {
          "id": "item-1783053812842",
          "name": "レッドブルラム",
          "price": 1000,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-red-bull",
              "label": "レッドブル種類",
              "choices": [
                "ノーマル",
                "ノンシュガー",
                "パープル"
              ],
              "required": true
            },
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053775892-11"
        },
        {
          "id": "item-1783053833910",
          "name": "テキーラ",
          "price": 1000,
          "recipe": "",
          "optionGroups": [
            {
              "id": "option-1783056471789",
              "label": "テキーラ",
              "choices": [
                "アネホ1800",
                "サウザテキーラ",
                "タランチュラ"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053826271-12"
        },
        {
          "id": "item-1783053853703",
          "name": "♤スペード",
          "price": 1000,
          "recipe": "パルフェタムール30ml、炭酸45ml、トニックウォーターの順に注いでステアする\nレモンをグラスの縁に塗って果汁を絞る\nレモンの形を整えてグラスに入れ、軽くステアして完成",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053844217-13"
        },
        {
          "id": "item-1783053872384",
          "name": "♡ハート",
          "price": 1000,
          "recipe": "ワイングラスに氷1個を入れる\nメックスストロベリー30mlと牛乳30mlを入れてステアする\nホイップクリームを乗せ、中央にベリージャムを乗せる\nフルーツクランチを少量かけ、ストローを刺して完成",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053844217-13"
        },
        {
          "id": "item-1783053884444",
          "name": "♢ダイヤ",
          "price": 1000,
          "recipe": "ピーチツリー20mlとミスティア20mlを入れる\nマンゴージュースで満たしてステアする\nレモンを絞らずに添えて完成",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053844217-13"
        },
        {
          "id": "item-1783053895517",
          "name": "♧クラブ",
          "price": 1000,
          "recipe": "ラム30ml、カルピス20ml、牛乳20mlを入れ、オレンジジュースで満たしてステアする\nブルーキュラソーシロップ1.5tspを入れる\nブルーキュラソーが馴染むまでステアする\nレモンを絞らずに添え、ストローを刺して完成",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice",
              "label": "氷",
              "choices": [
                "氷少なめ",
                "氷なし"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053844217-13"
        },
        {
          "id": "item-1783053908293",
          "name": "岩茶オリジナルカクテル",
          "price": 1000,
          "recipe": "ミスティア30mlとカルピス20mlを入れ、炭酸で満たしてステアする\nグレナデンシロップ1tspを入れる\nミント一房（小枝1本・葉3枚ほど）を乗せる\nカクテルピックにマラスキーノチェリー2個を刺し、提供後に乗せる",
          "optionGroups": [
            {
              "id": "fanfo-straw",
              "label": "ストロー",
              "choices": [
                "ストローあり"
              ],
              "required": false
            },
            {
              "id": "fanfo-ice-in",
              "label": "氷",
              "choices": [
                "氷あり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "subcategory-1783053844217-13"
        }
      ],
      "label": "アルコール",
      "subcategories": [
        {
          "id": "default",
          "label": "ビール"
        },
        {
          "id": "subcategory-1783052929215-1",
          "label": "ウィスキー"
        },
        {
          "id": "subcategory-1783053152022-2",
          "label": "焼酎"
        },
        {
          "id": "subcategory-1783053225761-3",
          "label": "サワー"
        },
        {
          "id": "subcategory-1783053327331-4",
          "label": "カクテル"
        },
        {
          "id": "subcategory-1783053440536-5",
          "label": "ディタ"
        },
        {
          "id": "subcategory-1783053510979-6",
          "label": "ジン"
        },
        {
          "id": "subcategory-1783053571774-7",
          "label": "ウォッカ"
        },
        {
          "id": "subcategory-1783053664141-8",
          "label": "サウザテキーラ"
        },
        {
          "id": "subcategory-1783053704766-9",
          "label": "ラム"
        },
        {
          "id": "subcategory-1783053775892-11",
          "label": "レッドブル割り"
        },
        {
          "id": "subcategory-1783053826271-12",
          "label": "ショット"
        },
        {
          "id": "subcategory-1783053844217-13",
          "label": "オリジナルカクテル"
        }
      ]
    },
    {
      "id": "food",
      "items": [
        {
          "id": "item-1783053946670",
          "name": "カレーライス",
          "price": 1000,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-fukujinzuke",
              "label": "福神漬け",
              "choices": [
                "福神漬けあり",
                "福神漬けなし"
              ],
              "required": true
            }
          ],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783053957753",
          "name": "ミックスピザ",
          "price": 1100,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783053968677",
          "name": "マルゲリータ",
          "price": 1100,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783053977037",
          "name": "クアトロピザ",
          "price": 1100,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-honey",
              "label": "はちみつ",
              "choices": [
                "はちみつあり"
              ],
              "required": true
            }
          ],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783054001469",
          "name": "パスタ（ボロネーゼ）",
          "price": 800,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783054014869",
          "name": "パスタ（カルボナーラ）",
          "price": 800,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783054026902",
          "name": "パスタ（めんたいこ）",
          "price": 800,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783054042539",
          "name": "焼きうどん",
          "price": 800,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783054053006",
          "name": "みそだれホルモン",
          "price": 500,
          "recipe": "",
          "optionGroups": [
            {
              "id": "fanfo-mayonnaise",
              "label": "マヨネーズ",
              "choices": [
                "マヨネーズあり"
              ],
              "required": false
            }
          ],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783054084432",
          "name": "取り皿",
          "price": 0,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "default"
        }
      ],
      "label": "フード",
      "subcategories": [
        {
          "id": "default",
          "label": "フード"
        }
      ]
    },
    {
      "id": "all-you-can-drink",
      "items": [
        {
          "id": "unlimited-soft-2h",
          "name": "2時間ソフトドリンク飲み放題",
          "price": 1500,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "two-hours"
        },
        {
          "id": "unlimited-soft-sp-2h",
          "name": "2時間ソフトドリンクSP飲み放題",
          "price": 2000,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "two-hours"
        },
        {
          "id": "unlimited-alcohol-2h",
          "name": "2時間アルコール飲み放題",
          "price": 2500,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "two-hours"
        },
        {
          "id": "unlimited-alcohol-sp-2h",
          "name": "2時間 アルコールSP飲み放題",
          "price": 3000,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "two-hours"
        },
        {
          "id": "unlimited-soft-all-day",
          "name": "終日ソフトドリンク飲み放題",
          "price": 3000,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "all-day"
        },
        {
          "id": "unlimited-soft-sp-all-day",
          "name": "終日ソフトドリンクSP飲み放題",
          "price": 3500,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "all-day"
        },
        {
          "id": "unlimited-alcohol-all-day",
          "name": "終日 アルコール飲み放題",
          "price": 4000,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "all-day"
        },
        {
          "id": "unlimited-alcohol-sp-all-day",
          "name": "終日 アルコールSP飲み放題",
          "price": 5000,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "all-day"
        }
      ],
      "label": "飲み放題",
      "subcategories": [
        {
          "id": "two-hours",
          "label": "2時間"
        },
        {
          "id": "all-day",
          "label": "終日"
        }
      ]
    },
    {
      "id": "other",
      "items": [
        {
          "id": "other-item",
          "name": "ブランケット",
          "price": 0,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "default"
        },
        {
          "id": "item-1783054117700",
          "name": "ストロー",
          "price": 0,
          "recipe": "",
          "optionGroups": [],
          "subcategory_id": "default"
        }
      ],
      "label": "その他",
      "subcategories": [
        {
          "id": "default",
          "label": "サービス"
        }
      ]
    }
  ],
  "soundChoices": {
    "cast": "bell",
    "food": "bell",
    "soft": "bell",
    "alcohol": "bell",
    "unmade10": "nurse-call"
  },
  "optionTemplates": [
    {
      "id": "hot",
      "label": "hot",
      "choices": [
        "hot"
      ],
      "required": false
    },
    {
      "id": "ice",
      "label": "氷",
      "choices": [
        "氷少なめ",
        "氷なし"
      ],
      "required": false
    },
    {
      "id": "bottle",
      "label": "瓶",
      "choices": [
        "瓶のまま"
      ],
      "required": false
    },
    {
      "id": "mix",
      "label": "割り方",
      "choices": [
        "ソーダ",
        "牛乳",
        "ロック",
        "ストレート",
        "炭酸",
        "水",
        "お湯",
        "コーラ",
        "ジンジャーエール",
        "オレンジジュース",
        "紅茶",
        "烏龍茶"
      ],
      "required": false
    },
    {
      "id": "strength",
      "label": "濃さ",
      "choices": [
        "濃いめ"
      ],
      "required": false
    },
    {
      "id": "lemon-lime",
      "label": "レモンライム",
      "choices": [
        "レモン",
        "ライム",
        "なし"
      ],
      "required": false
    },
    {
      "id": "straw",
      "label": "ストロー",
      "choices": [
        "ストローあり"
      ],
      "required": false
    }
  ]
});

// Revised store menu (2026-09-28). This final assignment is the active initial menu.
(() => {
  const option = (id, label, choices, required = false) => ({ id, label, choices, required });
  const item = (id, name, price, subcategory_id, optionGroups = [], recipe = "") => ({
    id,
    name,
    price,
    recipe,
    optionGroups: optionGroups.map((group) => ({ ...group, choices: [...group.choices] })),
    subcategory_id,
  });

  const hot = option("hot", "hot", ["hot"]);
  const ice = option("ice", "氷", ["氷少なめ", "氷なし"]);
  const iceIn = option("ice-in", "氷", ["氷あり"]);
  const straw = option("straw", "ストロー", ["ストローあり"]);
  const strength = option("strength", "濃さ", ["濃いめ"]);
  const whiskeyMix = option(
    "whiskey-mix",
    "割り方",
    ["ロック", "ストレート", "炭酸", "水", "お湯", "コーラ", "ジンジャーエール"],
    true
  );
  const shochuMix = { ...whiskeyMix, choices: [...whiskeyMix.choices, "緑茶", "烏龍茶", "紅茶"] };
  const spiritMix = option(
    "spirit-mix",
    "割り方",
    ["ストレート", "ロック", "炭酸", "コーラ", "オレンジジュース"],
    true
  );

  const whiskeyRecipe =
    "水割り・お湯割り・炭酸割り・コーラ割り・ジンジャーエール割り：ウイスキー30mlを入れ、割り材で満たす\nロック：ウイスキー45mlを氷入りグラスに注ぐ";

  const menu = [
    {
      id: "water-tea",
      label: "お茶・水",
      subcategories: [{ id: "default", label: "未分類" }],
      items: [
        item("oolong-tea", "ミネラルウォーター", 500, "default", [option("room-temperature", "常温", ["常温"])]),
        item("sparkling-water", "炭酸水", 600, "default", [option("ice", "氷", ["氷あり", "氷なし"], true)]),
        item("green-tea", "緑茶", 600, "default", [ice, hot]),
        item("item-1783049172799", "烏龍茶", 600, "default", [ice, hot]),
        item("item-1783049181927", "紅茶", 600, "default", [
          ice,
          hot,
          option("milk", "ミルク", ["ミルクあり", "ミルクなし"]),
          option("sugar", "砂糖", ["砂糖あり", "砂糖なし"]),
        ]),
        item("item-1783049320701", "ジャスミン茶", 600, "default", [hot, ice]),
        item("item-1783049326313", "梅昆布茶", 600, "default"),
        item("item-1783049632280", "ペリエ", 700, "default"),
      ],
    },
    {
      id: "juice",
      label: "ジュース類",
      subcategories: [{ id: "default", label: "未分類" }],
      items: [
        item("cola", "コーヒー", 600, "default", [
          hot,
          ice,
          option("milk", "ミルク", ["ミルクあり"]),
          option("gum-syrup", "ガムシロップ", ["ガムシロップあり", "ガムシロップ2個"]),
        ]),
        item("ginger-ale", "カフェオレ", 600, "default", [
          option("more-milk", "牛乳", ["牛乳多め"]),
          hot,
          ice,
          option("gum-syrup", "ガムシロップ", ["ガムシロップあり", "ガムシロップ2個"]),
        ]),
        item("orange-juice", "ココア", 600, "default", [option("more-milk", "牛乳", ["牛乳多め"]), hot, ice]),
        item("iced-coffee", "コーラ", 600, "default", [ice]),
        item("melon-soda", "メロンソーダ", 600, "default", [ice]),
        item("item-1783049531455", "ジンジャーエール", 600, "default", [ice]),
        item("sonic", "ソニック", 600, "default", [ice], "炭酸水とトニックウォーターを合わせる"),
        item("tonic", "トニック", 600, "default", [ice], "トニックウォーターを注ぐ"),
        item("item-1783049570152", "カルピス", 600, "default", [
          option("calpis-mix", "割り方", ["炭酸", "水", "牛乳", "マンゴー", "オレンジ"], true),
          strength,
          ice,
          hot,
        ]),
        item("item-1783049580653", "マンゴージュース", 600, "default", [
          option("mango-mix", "割り方", ["ソーダ", "牛乳"]),
          ice,
        ]),
        item("item-1783049599311", "オレンジジュース", 600, "default", [ice]),
        item("item-1783049610093", "グレープフルーツジュース", 600, "default", [ice]),
        item("corn-potage", "コーンポタージュ", 600, "default"),
        item("onion-soup", "オニオンスープ", 600, "default"),
        item("bottle-cola", "瓶コーラ", 600, "default", [option("bottle", "瓶", ["瓶のまま"])]),
      ],
    },
    {
      id: "red-bull",
      label: "レッドブル",
      subcategories: [{ id: "default", label: "未分類" }],
      items: [
        item("item-1783049677236", "レッドブル（ノーマル）", 700, "default"),
        item("item-1790095632221", "レッドブル（ノンシュガー）", 700, "default"),
        item("item-1783053789682", "レッドブルウォッカ", 1000, "default", [
          option("red-bull", "レッドブル種類", ["ノーマル", "ノンシュガー"], true),
          straw,
          ice,
        ]),
      ],
    },
    {
      id: "alcohol",
      label: "アルコール",
      subcategories: [
        { id: "beer", label: "ビール" },
        { id: "whiskey", label: "ウィスキー" },
        { id: "sour", label: "サワー" },
        { id: "tea-highs", label: "お茶ハイ" },
        { id: "shochu", label: "焼酎" },
        { id: "cocktail", label: "カクテル" },
        { id: "mistia", label: "MISTIA" },
        { id: "dita", label: "SP LIQUEUR" },
        { id: "gin", label: "ジン" },
        { id: "vodka", label: "ウォッカ" },
        { id: "rum", label: "ラム" },
        { id: "alcohol-other", label: "その他" },
        { id: "special", label: "SPECIAL" },
      ],
      items: [
        item(
          "beer",
          "アサヒ生ビール（マルエフ）",
          800,
          "beer",
          [iceIn, option("beer-foam", "泡", ["泡なし"])],
          "生ビール入れる\nそのあと生ビールを入れて\n最後に生ビールを入れる"
        ),
        item("highball", "コロナビール", 800, "beer", [
          option("lemon-lime", "レモンライム", ["レモン", "ライム", "なし"]),
        ]),
        item(
          "item-1783052901930",
          "シャンディガフ",
          800,
          "beer",
          [iceIn],
          "生ビールとジンジャーエールを1:1で注ぐ\n軽くステアする"
        ),
        item("orange-beer", "オレンジビール", 800, "beer", [], "生ビールとオレンジジュースを合わせる"),
        item("kahlua-beer", "カルーアビール", 800, "beer", [], "生ビールとカルーアを合わせる"),
        item("diesel", "ディーゼル", 800, "beer", [], "生ビールとコーラを合わせる"),
        item("nikka-highball", "ハイボール", 800, "whiskey", [strength, straw, ice], "ブラックニッカを炭酸で割る"),
        item("nikka-cola-high", "コークハイ", 800, "whiskey", [strength, straw, ice], "ブラックニッカをコーラで割る"),
        item("nikka-ginger-high", "ジンジャーハイ", 800, "whiskey", [strength, straw, ice], "ブラックニッカをジンジャーエールで割る"),
        item("whiskey-rock", "ウイスキーロック", 800, "whiskey", [option("chaser", "チェイサー", ["チェイサーあり", "チェイサーなし"], true)], "ブラックニッカを氷入りグラスに注ぐ"),
        item("whiskey-straight", "ウイスキーストレート", 800, "whiskey", [option("chaser", "チェイサー", ["チェイサーあり", "チェイサーなし"], true)], "ブラックニッカをストレートで提供する"),
        item("item-1783052950604", "メーカーズマーク", 800, "whiskey", [whiskeyMix, strength], whiskeyRecipe),
        item("item-1783052961537", "ジャックダニエル", 800, "whiskey", [
          whiskeyMix,
          strength,
          option("lemon", "レモン", ["レモンあり"]),
        ], whiskeyRecipe),

        item("item-1783053231839", "レモンサワー", 800, "sour", [strength, straw, ice], "レモンサワーのもと30mlを入れる\n炭酸で満たして軽くステアする"),
        item("item-1783053242905", "グレープフルーツサワー", 800, "sour", [strength, straw, ice], "サワーベース30mlとグレープフルーツジュース30mlを入れる\n炭酸で満たして軽くステアする"),
        item("calpis-sour", "カルピスサワー", 800, "sour", [strength, straw, ice]),
        item("item-1783053258647", "ウーロンハイ", 800, "tea-highs", [strength, straw, ice], "サワーベース30mlを入れる\nウーロン茶で満たして軽くステアする"),
        item("item-1783053270509", "紅茶ハイ", 800, "tea-highs", [strength, straw, ice]),
        item("item-1783053301898", "緑茶ハイ", 800, "tea-highs", [strength, straw, ice], "サワーベース30mlを入れる\n緑茶で満たして軽くステアする"),
        item("item-1783053313814", "ジャスミンハイ", 800, "tea-highs", [strength, straw, ice], "サワーベース30mlを入れる\nジャスミン茶で満たして軽くステアする"),

        item("ichiryuno-mugi", "二階堂（麦）", 800, "shochu", [shochuMix, strength]),
        item("tomino-hozan", "黒霧島（芋）", 800, "shochu", [shochuMix, strength]),
        item("jasmine-jj", "JJ", 800, "shochu", [straw, ice]),
        item("jasmine-jr", "JR", 800, "shochu", [straw, ice]),
        item("jasmine-jk", "JK", 800, "shochu", [straw, ice]),

        item("item-1783053335099", "カシス", 800, "cocktail", [
          option("cassis-mix", "割り方", ["炭酸", "オレンジジュース", "グレープフルーツジュース", "烏龍茶", "牛乳"], true),
          straw,
          ice,
        ], "カシスソーダ：カシス30mlを炭酸で満たす\nカシスオレンジ：カシス30mlをオレンジジュースで満たす\nカシスグレープフルーツ：カシス30mlをグレープフルーツジュースで満たす"),
        item("item-1783053343148", "ピーチ", 800, "cocktail", [
          option("peach-mix", "割り方", ["オレンジジュース", "烏龍茶", "紅茶", "炭酸", "牛乳"], true),
          straw,
          ice,
        ], "ピーチウーロン：ピーチ30mlをウーロン茶で満たす\nファジーネーブル：ピーチ30mlをオレンジジュースで満たす"),
        item("item-1783053351523", "マリブ", 800, "cocktail", [
          option("malibu-mix", "割り方", ["コーラ", "炭酸", "牛乳", "マンゴージュース"], true),
          straw,
          ice,
        ], "マリブコーク：マリブ30mlをコーラで満たす\nマリブミルク：マリブ30mlを牛乳で満たす"),
        item("item-1783053374220", "カルーア", 800, "cocktail", [
          option("kahlua-mix", "割り方", ["牛乳", "コーヒー", "ウォッカ"], true),
          straw,
          ice,
        ], "カルーア30mlを牛乳で満たして軽くステアする"),
        item("amaretto", "アマレット", 800, "cocktail", [
          option("amaretto-mix", "割り方", ["ミルク", "ジンジャーエール", "コーラ", "烏龍茶"], true),
          straw,
          ice,
        ], "アマレット30mlを入れ、選択した割り材で満たして軽くステアする"),
        item("mistia-cola", "ミスティアコーク", 800, "mistia", [straw, ice],
          "ミスティア30mlを入れる\nコーラで満たす\nレモンを添えて軽くステアする"),
        item("mistia-ginger", "ミスティアジンジャー", 800, "mistia", [straw, ice],
          "ミスティア30mlを入れる\nジンジャーエールで満たす\nレモンを添えて軽くステアする"),
        item("mistia-soda", "ミスティアソーダ", 800, "mistia", [straw, ice],
          "ミスティア30mlを入れる\n炭酸で満たす\nレモンを添えて軽くステアする"),

        item("dita", "ディタ", 800, "dita", [
          option("dita-mix", "割り方", ["炭酸", "グレープフルーツジュース"], true),
          straw,
          ice,
        ]),
        item("tiffin", "ティフィン", 800, "dita", [
          option("tiffin-mix", "割り方", ["牛乳", "ジンジャーエール"], true),
          straw,
          ice,
        ]),

        item("item-1783053519044", "ジン", 800, "gin", [spiritMix, straw, ice]),
        item("item-1783053527395", "ジントニック", 800, "gin", [straw, ice], "ジン30mlを入れる\nトニックウォーターで満たす\nライムを添えて軽くステアする"),
        item("item-1783053542344", "ジンバック", 800, "gin", [straw, ice], "ジン30mlを入れる\nジンジャーエールで満たす\nライムを添えて軽くステアする"),
        item("item-1783053600099", "ウォッカトニック", 800, "vodka", [straw, ice], "ウォッカ30mlを入れる\nトニックウォーターで満たす\nライムを添えて軽くステアする"),
        item("item-1783053614958", "スクリュードライバー", 800, "vodka", [straw, iceIn], "ウォッカ30mlを入れる\nオレンジジュースで満たして軽くステアする"),
        item("item-1783053634194", "モスコミュール", 800, "vodka", [straw, ice], "ウォッカ30mlとライムジュース1tspを入れる\nジンジャーエールで満たす\nライムを添えて軽くステアする"),
        item("item-1783053717209", "ラムコーク", 800, "rum", [straw, ice], "ラム30mlを入れる\nコーラで満たす\nライムを添えて軽くステアする"),
        item("rum-tonic", "ラムトニック", 800, "rum", [straw, ice]),

        item("plum-wine", "梅酒", 800, "alcohol-other", [whiskeyMix, strength]),

        item("item-1783053833910", "テキーラ SHOT", 1000, "special"),
        item("kleiner", "クライナー", 1000, "special"),
        item("cast-drink", "Cast Drink", 1000, "special"),
      ],
    },
    {
      id: "all-you-can-drink",
      label: "飲み放題",
      subcategories: [
        { id: "two-hours", label: "2時間" },
        { id: "all-day", label: "終日" },
      ],
      items: [
        item("unlimited-soft-2h", "2時間ソフトドリンク飲み放題", 1500, "two-hours"),
        item("unlimited-soft-sp-2h", "2時間ソフトドリンクSP飲み放題", 2000, "two-hours"),
        item("unlimited-alcohol-2h", "2時間アルコール飲み放題", 2500, "two-hours"),
        item("unlimited-alcohol-sp-2h", "2時間 アルコールSP飲み放題", 3000, "two-hours"),
        item("unlimited-soft-all-day", "終日ソフトドリンク飲み放題", 3000, "all-day"),
        item("unlimited-soft-sp-all-day", "終日ソフトドリンクSP飲み放題", 3500, "all-day"),
        item("unlimited-alcohol-all-day", "終日 アルコール飲み放題", 4000, "all-day"),
        item("unlimited-alcohol-sp-all-day", "終日 アルコールSP飲み放題", 5000, "all-day"),
      ],
    },
    {
      id: "other",
      label: "その他",
      subcategories: [{ id: "default", label: "サービス" }],
      items: [item("item-1783054117700", "ストロー", 0, "default")],
    },
  ];

  window.DRINK_RELAY_INITIAL_SETTINGS = Object.freeze({
    menu,
    soundChoices: {
      cast: "bell",
      food: "bell",
      soft: "bell",
      alcohol: "bell",
      unmade10: "nurse-call",
    },
    optionTemplates: [
      hot,
      ice,
      option("bottle", "瓶", ["瓶のまま"]),
      option("mix", "割り方", [
        "ソーダ",
        "牛乳",
        "ロック",
        "ストレート",
        "炭酸",
        "水",
        "お湯",
        "コーラ",
        "ジンジャーエール",
        "オレンジジュース",
        "紅茶",
        "烏龍茶",
      ]),
      strength,
      option("lemon-lime", "レモンライム", ["レモン", "ライム", "なし"]),
      straw,
    ],
  });
})();
