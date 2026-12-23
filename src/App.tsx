import ExtensionBox from "./components/ExtensionBox"
import Footer from "./components/Footer"
import Header from "./components/Header"

function App() {
  return (
    <>
      <Header />
      <main>
        <h1>🐱ねこの拡張機能</h1>

        <span>拡張機能名をクリックすることで<br/>ダウンロードページに移動することができます。</span>

        <h3>🛠️便利パッチ詰め合わせ系</h3>
        <div className="extensions">
          <ExtensionBox
            name="X Patcher"
            description={"Xをより便利にするパッチを提供しています。"}
            icon_url="https://raw.githubusercontent.com/sharkbot-neko/XPatcher/refs/heads/main/public/icons/icon128.png"
            supported_site_name="x.com"
            supported_site_url="https://x.com/"
            download_url="https://chromewebstore.google.com/detail/x-patcher/ehkebahhnblicgllempkfehkamocncje"
           />
        </div>

        <h3>👾ゲームMod</h3>
        <div className="extensions">
          <ExtensionBox
            name="野獣クライアント"
            description={"とあるゲームのクライアントMod。\n便利機能などを提供しています。"}
            icon_url="https://raw.githubusercontent.com/sharkbot-neko/YajuClient/refs/heads/main/public/icons/icon128.png"
            supported_site_name="homonster810.pages.dev"
            supported_site_url="https://homonster810.pages.dev/"
            download_url="https://github.com/sharkbot-neko/YajuClient/releases"
           />

          <ExtensionBox
            name="野獣のサーバー接続ツール"
            description={"とあるゲームのサーバーに参加\nするための拡張機能です。"}
            icon_url="https://git.nuko-server.xyz/owner/HoMonsterHunter-Client/raw/branch/main/icons/icon128.png"
            supported_site_name="homonster810.pages.dev"
            supported_site_url="https://homonster810.pages.dev/"
            download_url="https://git.nuko-server.xyz/owner/HoMonsterHunter-Client/releases"
           />
        </div>

        <h3>❓Zip形式拡張機能を導入する方法</h3>
        <ol>
          <li>最新リリースのZipをダウンロードする</li>
          <li>ダウンロードしたZipを解凍し、Chromeを開く</li>
          <li>「chrome://extensions/」をURLバーに入力して開く</li>
          <li>「デベロッパー モード」のトグルをONにする</li>
          <li>「パッケージ化されていない拡張機能を読み込む」を押す</li>
          <li>ダウンロードしたZipを解凍したフォルダを開く</li>
          <li>導入される</li>
        </ol>

        <h3>📢ご利用の際のご注意</h3>
        <p>このサイトで紹介された拡張機能の使用は<br/>すべて「自己責任」となります。</p>
      </main>
      <Footer />
    </>
  )
}

export default App
