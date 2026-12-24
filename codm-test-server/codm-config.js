const testServerData = {
    
    // 1 = Open | 0 = Closed
    status: 1
    ,
    
    lastUpdated: "December 24, 2026",
    
    // Server Build Information
    updateDescription: "Global Public Test Server for Season 1 and Season 2 2027 content. Access is expected to close on December 30, 2026, about one week after launch.",
    season: "Season 1 & Season 2 2027",
    releaseDate: "December 23, 2026",
    expectedCloseDate: "December 30, 2026",

    links: [
        {
            device: "iOS (TestFlight)",
            url: "https://testflight.apple.com/join/7M4pPKqb"
        },
        {
            device: "Android (32-bit)",
            url: "https://bit.ly/CODM_32Bit_1223"
        },
        {
            device: "Android (64-bit)",
            url: "https://bit.ly/CODM_64Bit_1223"
        }
    ]

};

const notARobot = {
    code: "0822896",
    
    // Both the link and the embedded video will pull this exact source:
    codeSource: "https://youtu.be/oRoUVGgtEpQ"
};
