# R165 y R166. Ver procedencia y licencia CC BY-SA 3.0 en relieve059.md.
param([string]$Destino=$PSScriptRoot)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$datos=@(
    @('Rongorongo_C-a_Mamari.jpg','33C768BE356F158F614C6181CA8D66C8542F6C6F871D16CA045EAB2F5C2D51F1',592,719,356,116,'Ca7-059.png',0),
    @('Rongorongo_A-b_Tahua_right.jpg','CEB3C0BFCDF6A578AA6EE4DD94FE606FEE2CE1550F5A3C222253080C78CD12ED',2038,758,557,154,'Ab2-144.png',180)
)
foreach ($d in $datos) {
    $src=Join-Path $PSScriptRoot $d[0]
    if ((Get-FileHash -LiteralPath $src -Algorithm SHA256).Hash -ne $d[1]) { throw $d[0] }
    $im=[Drawing.Bitmap]::FromFile($src)
    try {
        $r=[Drawing.Rectangle]::new($d[2],$d[3],$d[4],$d[5])
        $v=$im.Clone($r,[Drawing.Imaging.PixelFormat]::Format24bppRgb)
        try {
            if ($d[7] -eq 180) { $v.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone) }
            $v.Save((Join-Path $Destino $d[6]),[Drawing.Imaging.ImageFormat]::Png)
        } finally { $v.Dispose() }
    } finally { $im.Dispose() }
}
