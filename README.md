# たぬの作戦参謀室 Ver.2.7

Last War 非公式攻略支援ツールの GitHub Pages 用静的サイトです。戦闘診断は参考推定であり、ゲーム内の計算式を再現するものではありません。

## GitHub Pages に載せる
1. ZIPを解凍し、中身をリポジトリのルートへアップロードします（ZIPファイルそのものではありません）。
2. `index.html`、各JS/CSS、`manifest.json`、`assets/`、`ocr/` を同じ構成で保存します。画像やOCR用ファイルも必要です。
3. Settings → Pages → Source: Deploy from a branch → main → /(root) → Save。
4. Pages画面に表示されたサイトURLを開きます。

公式手順: https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 注意
- GitHub Pages は通常インターネット上に公開されます。自分だけに限定したい場合は、既存の非公開ChatGPT Siteを継続利用するか、リポジトリをPrivateで保存するだけにしてください。
- 個人の登録データはブラウザの保存領域にあります。別のURLへは自動では移りません。元のツールの設定・バックアップからJSONを出力し、新URLの同じ機能から復元してください。バックアップファイルはGitHubにアップロードしないでください。
- この配布ファイルにユーザーの登録済み英雄・戦闘履歴・バックアップ・認証情報は含めていません。
- 日本語OCRには外部の学習モデル取得が必要です。通信状況によって英数字OCRに切り替わる場合があります。
- 画像やゲーム名称はそれぞれの権利者に帰属します。非公式の参考ツールです。

## 更新内容
登録済み編成を基にした診断、英雄・ドローン・ゴリラ・装備・研究・施設・兵士11の兵装研究・栄誉の殿堂の一括入力、保存前の変更確認、ライトモードのボタン改善。
