$ErrorActionPreference = 'Stop'
$directory = Join-Path $PSScriptRoot 'assets/images/details'
New-Item -ItemType Directory -Force -Path $directory | Out-Null
function Save-PublicImage($url, $name) {
    try {
        $extension = [System.IO.Path]::GetExtension(([uri]$url).AbsolutePath)
        if ($extension -notin @('.webp','.jpg','.jpeg','.png')) { return }
        $file = Join-Path $directory ($name + $extension)
        Invoke-WebRequest -Uri $url -UseBasicParsing -OutFile $file -TimeoutSec 25
        Write-Output "$name $extension $((Get-Item $file).Length)"
    } catch { Write-Output "Failed $name : $($_.Exception.Message)" }
}
foreach ($map in @('erangel','miramar','sanhok','vikendi','deston','taego')) {
    try {
        $page = Invoke-WebRequest -Uri "https://pubg.com/en/game-info/maps/$map" -UseBasicParsing -TimeoutSec 30
        $tags = [regex]::Matches($page.Content, '<img\b[^>]*>') | ForEach-Object { $_.Value }
        $gallery = @($tags | Where-Object { $_ -match 'alt="gallery image"' } | ForEach-Object {
            if ($_ -match 'src="([^"]+)"') { $Matches[1] }
        } | Select-Object -Unique -First 3)
        $n = 0
        foreach ($url in $gallery) { $n++; Save-PublicImage $url "$map-gallery-$n" }
        Write-Output "$map gallery count $n"
    } catch { Write-Output "Failed map $map : $($_.Exception.Message)" }
}
$teamBase = 'https://4thriveswalee.com/wp-content/uploads/2026/11/'
Save-PublicImage ($teamBase + '4thrives-walee-falak-red-hero-portrait-819x1024.webp') 'falak-portrait'
Save-PublicImage ($teamBase + '4thrives-walee-iq-shayan-asad-red-hero-portrait-819x1024.webp') 'iq-portrait'
Save-PublicImage ($teamBase + '4thrives-walee-huzaifa-red-hero-portrait-819x1024.webp') 'huzaifa-portrait'
Save-PublicImage ($teamBase + '4thrives-walee-team-red-jerseys-1024x755.webp') 'team-jerseys'
Save-PublicImage ($teamBase + '4thrives-our-culture-red-jersey.webp') 'team-culture'
