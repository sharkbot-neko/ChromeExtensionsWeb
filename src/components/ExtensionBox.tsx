function ExtensionBox(
    { 
        name, 
        description, 
        icon_url,
        supported_site_name,
        supported_site_url,
        download_url
    }: 
    {
        name: string,
        description: string,
        icon_url: string,
        supported_site_name: string,
        supported_site_url: string,
        download_url: string
    }
) {
    return (
        <div className="extension-box">
            <div className="extension-box-section" onClick={() => window.open(download_url)}>
                <img src={icon_url} />
                <h2>{name}</h2>
            </div>

            <span>✅️対応サイト: <a href={supported_site_url}>{supported_site_name}</a></span>

            <p style={{ whiteSpace: "pre-wrap" }}>{description}</p>
        </div>
    )
}

export default ExtensionBox
