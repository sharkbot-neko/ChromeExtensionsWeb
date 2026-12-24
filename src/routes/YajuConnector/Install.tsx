import ExtensionBox from "../../components/ExtensionBox";

function Install() {
    return (
        <>
            <main>
                <div>
                    <h1>💻インストールする</h1>

                    <p>野獣のサーバー接続ツールはここからインストールできます↓</p>

                    <div className="extensions">
                    <ExtensionBox
                        name="野獣のサーバー接続ツール"
                        description={"ここからインストールできます。"}
                        icon_url="https://git.nuko-server.xyz/owner/HoMonsterHunter-Client/raw/branch/main/icons/icon128.png"
                        supported_site_name="homonster810.pages.dev"
                        supported_site_url="https://homonster810.pages.dev/"
                        download_url="https://git.nuko-server.xyz/owner/HoMonsterHunter-Client/releases"
                    />
                    </div><br/>

                    <a href="/yaju-connector/servers" className="go-server-list">
                        サーバーの一覧を見る
                    </a>
                </div>
            </main>
        </>
    )
}

export default Install
