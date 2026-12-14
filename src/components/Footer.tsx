function Footer() {
    return (
        <footer>
            <div className="footer-title">
                <h3 onClick={() => location.href = "/"}>🐱ねこの拡張機能</h3>
                <span>
Copyright© 2026<br />
NukoServer All rights reserved.
                </span>
            </div>

            <div className="footer-menus">
                <h5>🔗リンク集</h5>
                <ul>
                    <li><a href="https://nuko-server.xyz/">ぬこぬこサーバー</a></li>
                    <li><a href="https://discord.gg/adEJ7SfJUN">Discordサーバー</a></li>
                </ul>
            </div>
        </footer>
    )
}

export default Footer
