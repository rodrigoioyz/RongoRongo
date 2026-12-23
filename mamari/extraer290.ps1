# R174-R176. Copias documentales y licencia CC BY-SA 3.0 en figuras290.md.
param([string]$Destino=$PSScriptRoot)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$c='Rongorongo_C-a_Mamari.jpg'
$a='Rongorongo_A-b_Tahua_left.jpg'
$origen=@{}
$origen[$c]='33C768BE356F158F614C6181CA8D66C8542F6C6F871D16CA045EAB2F5C2D51F1'
$origen[$a]='ED009C6EBC5ADC8A54FB1BC906C14B05491D91B594204C6D15A773AF7C0E1CD2'
foreach ($f in $origen.Keys) {
 if((Get-FileHash -LiteralPath (Join-Path $PSScriptRoot $f) -Algorithm SHA256).Hash -ne $origen[$f]){ throw $f }
}
# x, y, ancho, alto en el JPEG de origen, antes del giro.
$zonas=@(
 @($c,130,39,923,156,180,'Ca14-borde.png'),
 @($c,306,1240,1104,121,0,'Ca1-canto.png'),
 @($a,826,280,744,190,180,'Ab6-detalle.png')
)
foreach ($z in $zonas) {
 $im=[Drawing.Bitmap]::FromFile((Join-Path $PSScriptRoot $z[0]))
 try {
   $r=[Drawing.Rectangle]::new($z[1],$z[2],$z[3],$z[4])
   $v=$im.Clone($r,[Drawing.Imaging.PixelFormat]::Format24bppRgb)
   try{
     if($z[5]){$v.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone)}
     $v.Save((Join-Path $Destino $z[6]),[Drawing.Imaging.ImageFormat]::Png)
   } finally {$v.Dispose()}
 } finally {$im.Dispose()}
}
