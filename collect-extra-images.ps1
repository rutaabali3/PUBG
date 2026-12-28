$ErrorActionPreference = 'Stop'
$directory = Join-Path $PSScriptRoot 'assets/images/details'
function Save-ExtraImage($url, $name) {
    try {
        $extension = [System.IO.Path]::GetExtension(([uri]$url).AbsolutePath)
        if ($extension -notin @('.webp','.jpg','.jpeg','.png')) { return }
        $file = Join-Path $directory ($name + $extension)
        Invoke-WebRequest -Uri $url -UseBasicParsing -OutFile $file -TimeoutSec 25
        Write-Output "$name $extension $((Get-Item $file).Length)"
    } catch { Write-Output "Failed $name : $($_.Exception.Message)" }
}
$skins = @{
    'glacier-m416' = 'https://www.madtamizha.com/skins/item/glacier-m416-52308d8'
    'fool-m416' = 'https://www.madtamizha.com/skins/item/the-fool-m416-1ed598f'
    'glacier-akm' = 'https://www.madtamizha.com/skins/item/glacier-akm-6dcd662'
}
foreach ($key in $skins.Keys) {
    try {
        $page = Invoke-WebRequest $skins[$key] -UseBasicParsing -TimeoutSec 30
        $images = @([regex]::Matches($page.Content, '<img\b[^>]*>') | ForEach-Object {
            $tag = $_.Value
            if ($tag -match 'alt="([^"]+)"' -and $Matches[1] -match '^(Glacier|The Fool)') {
                if ($tag -match 'src="(https://[^"]+)"') { $Matches[1] }
            }
        } | Select-Object -Unique -First 4)
        $n = 0
        foreach ($url in $images) { $n++; Save-ExtraImage $url "$key-$n" }
    } catch { Write-Output "Failed $key : $($_.Exception.Message)" }
}
$stories = @{
    'pmgo' = 'https://www.geosuper.tv/latest/56632-pakistans-4thrives-crowned-pmgo-2026-champions-in-indonesia'
    'trophy' = 'https://www.brandsynario.com/media-advertising/4thrives-walee-pmgo-2026-season-2-south-asia-champions/'
    'celebration' = 'https://propakistani.pk/2026/09/24/from-jakarta-to-pakistan-can-4thrives-walee-defend-their-global-crown-at-home/'
}
foreach ($key in $stories.Keys) {
    try {
        $page = Invoke-WebRequest $stories[$key] -UseBasicParsing -TimeoutSec 30
        $tag = [regex]::Matches($page.Content, '<meta\b[^>]*>') | ForEach-Object { $_.Value } | Where-Object { $_ -match 'property="og:image"' } | Select-Object -First 1
        if ($tag -match 'content="([^"]+)"') { Save-ExtraImage ([System.Net.WebUtility]::HtmlDecode($Matches[1])) "$key-story" }
    } catch { Write-Output "Failed $key : $($_.Exception.Message)" }
}
