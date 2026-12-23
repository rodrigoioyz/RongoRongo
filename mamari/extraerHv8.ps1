# R183-R190. Procedencia y licencias en paraleloHv8.md.
param([string]$Destino=$PSScriptRoot)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$h='Rongorongo_H-v_Great_Santiago_unretouched.jpg'
$p='Rongorongo_P-v_Great_St_Petersburg.jpg'
$c='Rongorongo_A-b_Tahua_center.jpg'
$d='Rongorongo_A-b_Tahua_right.jpg'
$origen=@{}
$origen[$c]='E2D351650D6C41FEF4E305F658DDD99C64C495543CD886EB846B937A54FC7910'
$origen[$d]='CEB3C0BFCDF6A578AA6EE4DD94FE606FEE2CE1550F5A3C222253080C78CD12ED'
$origen[$h]='8780486C271EE527BDC3425792392D3C305B6E7BDC510140A14639DF890A65E2'
$origen[$p]='A25F4C8AD1EB6B1BD68572B49AA87424A7EFF485DA983FC6AF103C4AD530C0F8'
foreach ($f in $origen.Keys) {
 if((Get-FileHash -LiteralPath (Join-Path $PSScriptRoot $f) -Algorithm SHA256).Hash -ne $origen[$f]){ throw $f }
}
# x, y, ancho, alto en el JPEG de origen, antes del giro.
$zonas=@(
 @($c,965,160,930,175,0,'Ab7-Rei.png'),
 @($d,1730,175,890,177,0,'Ab7-hetuu.png'),
 @($h,0,92,1414,138,180,'Hv8-franja.png'),
 @($p,0,248,1760,194,0,'Pv9-10-franja.png')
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
