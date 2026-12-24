import { useState } from "react"
import GameBox from "../../components/GameBox";

function Servers() {
    const [isModalOpen, setModalOpen] = useState(false);
    const [serverTitle, setServerTitle] = useState("");
    const [serverDescription, setServerDescription] = useState("");
    const [serverURL, setServerURL] = useState("");
        
    return (
        <>
            {isModalOpen ? <div
                onClick={() => setModalOpen(false)}
                style={{
                    position: "fixed",
                    inset: 0,
                    backgroundColor: "rgba(0, 0, 0, 0.55)",
                    display: "grid",
                    placeItems: "center",
                    zIndex: 1000,
                }}
            >
                <div
                    onClick={(e) => e.stopPropagation()}
                    style={{
                    background: "#30472b",
                    color: "white",
                    borderRadius: 8,
                    padding: 24,
                    maxWidth: 480,
                    width: "90%",
                    }}
                >
                    <h1 style={{
                        borderBottom: "2px solid #ffffff"
                    }}>{serverTitle}</h1>
                    <p>
                        <code style={{
                            backgroundColor: "rgba(0, 0, 0, 0.45)",
                            borderRadius: "10px",
                            padding :"5px"
                        }}>{serverDescription}</code><br/>

                        🌐サーバーURL: <code style={{
                            backgroundColor: "rgba(0, 0, 0, 0.45)",
                            borderRadius: "10px",
                            padding :"5px"
                        }}>{serverURL}</code>

                        <div style={{
                            display: "flex",
                            justifyContent: "flex-end"
                        }}>
                            <button onClick={() => setModalOpen(false)} style={{
                                backgroundColor: "rgba(0, 0, 0, 0)",
                                color: "white",
                                borderRadius: "10px",
                                padding: "10px",
                                marginTop: "20px"
                            }}>閉じる</button>
                        </div>
                    </p>
                </div>
            </div> : ""}

            <main>
                <div>
                    <h1>🌐サーバーの一覧</h1>

                    <p>私たちは一部のホモンスターハンターのサーバーをホストしています。</p>

                    <h3>🕹️マッチングサーバー</h3>
                    <div className="extensions">
                    <GameBox
                        name="マッチングサーバー1"
                        description={"マッチングサーバー（一個目）"}
                        icon_url="https://raw.githubusercontent.com/sharkbot-neko/YajuClient/refs/heads/main/public/icons/icon128.png"
                        supported_game_name="homonster810.pages.dev"
                        supported_game_url="https://homonster810.pages.dev/"
                        onClick={() => {
                            setModalOpen(true)
                            setServerTitle("マッチングサーバー1")
                            setServerDescription("一個目のマッチングサーバーです。")
                            setServerURL("https://homo-server1.nuk.red/")
                        }}
                    />
                    </div><br/>

                    <a href="/" className="go-server-list">
                        トップへ戻る
                    </a>
                </div>
            </main>
        </>
    )
}

export default Servers
