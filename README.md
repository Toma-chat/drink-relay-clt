# Drink Relay 店舗別独立版

スマホのスタッフ用ハンディは、通常の `index.html` を開いてログインすると利用できます。画面幅600px以下ではカテゴリと商品を左右に表示し、画面下の「商品を選ぶ」「注文内容を確認」で切り替えます。下部に杯数と合計を表示し、注文内容画面で杯ごとの届け先・卓・席、カスタム、会計を確認して「注文送信」を押します。

管理画面のメニュー順は「設定 → 管理画面の並び順」の上下ボタンで変更できます。この端末の受付メニューの分類・商品順のみを自動保存し、お客様画面・飲み放題・Warmupの順番や共有メニューは変更しません。別端末には共有されません。「よく出る」の商品順は注文数による自動順です。並び順の初期化ボタンもあります。

系列店へ渡すための、1店舗ごとに独立して導入するパッケージです。

## セキュリティ更新

店舗管理画面はSupabase Authとスタッフ許可リストで保護し、通常飲み放題は検証済みEdge Function経由で注文します。既存環境へは適用順序があります。公開前に [SECURITY-UPGRADE.md](./SECURITY-UPGRADE.md) の手順どおり、`security-foundation.sql`、Function・画面、`security-lockdown.sql` の順に適用してください。Supabase接続値と既存固定QRは変更しません。

このパッケージには現在店舗のSupabase接続情報と注文履歴は含まれていません。ブラウザ内の保存領域と端末間同期チャンネルも `store-config.js` の店舗IDごとに分離されます。

## 同梱される初期データ

`initial-settings.js` に、作成時点の以下の設定だけを収録しています。

- ドリンク、フード、その他の商品メニュー
- 商品価格、選択オプション、作り方メモ
- よく使うオプションカテゴリ
- 通知音の割り当て

現在店舗の注文、未提供件数、会計状況、端末設定、Supabase URL・キーは収録していません。空のメニューから始める場合は `initial-settings.js` の各値を空配列・空オブジェクトに変更してください。

## 導入手順

既存店舗で時刻同期の修正を導入する場合は、先にSupabase SQL Editorで `supabase/time-sync.sql` を実行し、更新したHTML・JS（`time-sync.js` を含む）を公開して各端末を再読み込みしてください。経過時間・注文時刻はDB時刻を基準に計算します。通常の注文画面は復帰・再接続時と1分ごとに共有注文を再取得します。通常の飲み放題はサーバー時刻を取得できるまでコード発行・アクティベート・再接続を止め、理由を表示します。飲み放題の22:30終了は端末のタイムゾーンにかかわらず日本時間で計算します。通常注文の時刻取得が失敗した場合は警告が表示され、初回同期前は端末時計を使用します。既に保存された不正な注文時刻は自動変更しません。

1. 導入店舗専用の新しいSupabaseプロジェクトを作成します。
2. そのプロジェクトのSQL Editorで `supabase-schema.sql` を実行します。
3. `store-config.js` を編集します。
4. Supabaseのpublishable keyを設定し、`node scripts/build-site.cjs --production` が出力したディレクトリを店舗専用URLに公開します。GitHub Pagesは公開ソースをGitHub Actionsに設定し、`Publish Drink Relay` ワークフローを使います。
5. 受付・バー・各端末で同じURLを開き、バー端末では開店時にベルの試聴ボタンを1回押します。

`store-config.js` の設定例:

```js
window.DRINK_RELAY_STORE_CONFIG = Object.freeze({
  instanceId: "shinjuku-store",
  storeName: "新宿店",
  supabaseUrl: "https://xxxxxxxx.supabase.co",
  supabaseAnonKey: "導入店舗専用のpublishableまたはanon key",
});
```

- `instanceId`: 店舗ごとに重複しない半角英数字・ハイフンのID
- `storeName`: ブラウザのタイトルに表示する店舗名
- `supabaseUrl`: 導入店舗専用SupabaseのProject URL
- `supabaseAnonKey`: 導入店舗専用Supabaseのpublishable keyまたはanon public key

現在店舗と同じSupabase URL・キーは絶対に設定しないでください。同じURLへ複数店舗を接続すると注文が混ざります。

ローカルで本番Supabaseに接続せず画面を確認する場合は、`node scripts/build-site.cjs --demo` の出力先をWebサーバーのルートとして使用します。

## 独立確認チェック

- 店舗ごとに別のSupabaseプロジェクトを使っている
- 店舗ごとに異なる `instanceId` を設定している
- 店舗ごとに異なる公開URLまたはサブドメインを使っている
- 受付からテスト注文を送り、その店舗のバー端末だけに届く
- 別店舗の画面にテスト注文が出ない

## 公開先

有償提供する場合は、商用利用できるホスティングサービスまたは店舗管理サーバーを利用してください。Cloudflare Pages、Netlify、Vercelなどが候補です。GitHub Pagesは商用SaaSのホスティング用途には適しません。

## セキュリティ上の注意

`supabase-schema.sql` は匿名アクセスを遮断します。スタッフ認証と許可リストを有効にするには、上記のセキュリティ更新を導入し、店舗ごとのSupabaseで権限を確認してください。

`service_role` キーはブラウザに設定しないでください。ブラウザへ設定するのはpublishable keyまたはanon public keyだけです。

## 主なファイル

- `index.html`: アプリ画面
- `app.js`: 注文・受信・設定処理
- `styles.css`: 画面デザイン
- `store-config.js`: 店舗固有の接続設定
- `initial-settings.js`: 初回用メニュー・通知音・作り方設定
- `supabase-schema.sql`: 店舗専用データベースの作成SQL
- `DISTRIBUTION-NOTES.md`: 1店舗向け提供条件のひな形
- `unlimited-customer.html`: 飲み放題利用者向けのモバイル注文画面
- `unlimited-config.js`: プラン別の商品対象・時間設定
- `UNLIMITED-DRINKS.md`: 固定QRの作り方、運用、セキュリティ上の注意

Supabase未設定の間はローカルデモモードで動きますが、別端末への注文共有は行われません。
