# B326 · pwsh -File baston/puntosI6.ps1 ruta/a/i72.png
param([Parameter(Mandatory=$true)][string]$Imagen)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$ruta = (Resolve-Path -LiteralPath $Imagen).Path
$firma = (Get-FileHash -LiteralPath $ruta -Algorithm SHA256).Hash
if ($firma -ne 'B95F8A39F47606B71FFB0527C3A0A1E78BF1026069275F21DA3223306C4FFC68') {
    throw 'Esta medición requiere la copia de 871 × 1230 especificada en puntosI6.md'
}
$pagina = [Drawing.Bitmap]::FromFile($ruta)
try {
    $zonas = @(
        @('I6',494,382),
        @('I7',416,666),
        @('I8',410,1023),
        @('duda',397,310)
    )
    $datos = foreach ($zona in $zonas) {
        $nombre,$x,$y = $zona
        $pixeles = [byte[]]@(foreach ($j in 0..16) {
            foreach ($i in 0..8) { $pagina.GetPixel(($x+$i),($y+$j)).R }
        })
        [ordered]@{id=$nombre; x=$x; y=$y; r=[Convert]::ToBase64String($pixeles)}
    }
    [ordered]@{sha256=$firma; dimensiones=@($pagina.Width,$pagina.Height); ventanas=$datos} | ConvertTo-Json -Depth 6
} finally { $pagina.Dispose() }
