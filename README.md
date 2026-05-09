# つむぐ住まい工房 ホームページ3案

GitHub Pagesで公開するための静的HTML/CSS/JavaScript一式です。

## ページ構成

- トップページ: `index.html`
- A案: `proposal-a/index.html`
- B案: `proposal-b/index.html`
- C案: `proposal-c/index.html`
- 画像: `assets/images/`
- 共通JavaScript: `proposal-common.js`

## GitHubにアップロードするファイル一式

以下をリポジトリのルートに置いてください。

```text
index.html
site-index.css
proposal-a/index.html
proposal-b/index.html
proposal-c/index.html
proposal-a.css
proposal-b.css
proposal-c.css
proposal-common.js
assets/images/
README.md
.nojekyll
```

`proposal-a.html` などの旧確認用ファイルが手元に残っていても公開自体は動きますが、GitHubへアップロードするのは上記一式だけで十分です。

## 公開URLの形

GitHub Pages公開後は、以下のURLで見られます。

```text
https://GitHubユーザー名.github.io/リポジトリ名/
https://GitHubユーザー名.github.io/リポジトリ名/proposal-a/
https://GitHubユーザー名.github.io/リポジトリ名/proposal-b/
https://GitHubユーザー名.github.io/リポジトリ名/proposal-c/
```

## GitHub Pages公開手順

1. GitHubで新しいリポジトリを作成します。
2. 上の「GitHubにアップロードするファイル一式」をリポジトリへアップロードします。
3. GitHubのリポジトリ画面で `Settings` を開きます。
4. 左メニューの `Pages` を開きます。
5. `Build and deployment` の `Source` を `Deploy from a branch` にします。
6. `Branch` を `main`、フォルダを `/root` にして `Save` します。
7. 数分待つと、GitHub Pagesの公開URLが表示されます。

## 公開前に差し替える項目

- 電話番号
- LINE相談のURL
- 実際の施工写真
- テレビ紹介実績の番組名、放送日、掲載許可済みURL
- 問い合わせフォームの送信先

## 注意

現在のフォームは静的ページ用の見た目です。実際に問い合わせを受け取るには、フォームサービスやメール送信機能との接続が必要です。
