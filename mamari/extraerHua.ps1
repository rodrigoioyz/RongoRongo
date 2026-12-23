# R159 · Extracción documental. Licencias y procedencia en tresHua.md.
param([string]$Destino = $PSScriptRoot)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
# (x, y, ancho, alto) sobre cada JPEG, origen superior izquierdo.
$zonas = @(
 @('Ca7', 'Rongorongo_C-a_Mamari.jpg', '33C768BE356F158F614C6181CA8D66C8542F6C6F871D16CA045EAB2F5C2D51F1', 463, 711, 442, 132),
 @('Gv4', 'Rongorongo_G-v_Small_Santiago.jpg', '2BE0EF448E2EA8295932CFBC75AE0183E24310A983E32ABB30B58C025F158E74', 50, 405, 413, 115),
 @('Hv11', 'Rongorongo_H-v_Great_Santiago_unretouched.jpg', '8780486C271EE527BDC3425792392D3C305B6E7BDC510140A14639DF890A65E2', 66, 28, 1278, 136)
)
foreach ($z in $zonas) {
 $src = Join-Path $PSScriptRoot $z[1]
 if ((Get-FileHash -LiteralPath $src -Algorithm SHA256).Hash -ne $z[2]) { throw $z[1] }
 $im = [Drawing.Bitmap]::FromFile($src)
 try {
   $r = [Drawing.Rectangle]::new($z[3], $z[4], $z[5], $z[6])
   $v = $im.Clone($r,[Drawing.Imaging.PixelFormat]::Format24bppRgb)
   try {
     if ($z[0] -eq 'Gv4') { $v.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone) }
     $v.Save((Join-Path $Destino ($z[0]+'-074.png')),[Drawing.Imaging.ImageFormat]::Png)
   } finally { $v.Dispose() }
 } finally { $im.Dispose() }
}
