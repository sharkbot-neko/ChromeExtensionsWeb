function GameBox(
    { 
        name, 
        description, 
        icon_url,
        supported_game_name,
        supported_game_url,
        onClick
    }: 
    {
        name: string,
        description: string,
        icon_url: string,
        supported_game_name: string,
        supported_game_url: string,
        onClick: () => void;
    }
) {
    return (
        <div className="extension-box">
            <div className="extension-box-section" onClick={() => onClick()}>
                <img src={icon_url} />
                <h2>{name}</h2>
            </div>

            <span>🕹️対応ゲーム: <a href={supported_game_url}>{supported_game_name}</a></span>

            <p style={{ whiteSpace: "pre-wrap" }}>{description}</p>
        </div>
    )
}

export default GameBox
