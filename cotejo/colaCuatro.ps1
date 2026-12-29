param([Parameter(Mandatory)][string]$Mamari,[Parameter(Mandatory)][string]$Destino)
# https://commons.wikimedia.org/wiki/File:Barthel_Cb.png (600 x 460)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
if(Test-Path -LiteralPath $Destino){throw 'Escoger una ruta nueva'}
$cb=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $Mamari).Path)
if($cb.Width -ne 600 -or $cb.Height -ne 460){throw 'El calco debe medir 600 por 460'}
$hoja=[Drawing.Bitmap]::new(1350,1335)
$g=[Drawing.Graphics]::FromImage($hoja)
$g.Clear([Drawing.Color]::White)
$g.PixelOffsetMode='Half'
$g.InterpolationMode='NearestNeighbor'
$g.TextRenderingHint='AntiAliasGridFit'
$tinta='#13344a';$gris='#465e70';$ocre='#ab4100';$verde='#006866'
$linea=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#bdcfd5'),2)
function RotuloCola([string]$s,[int]$x,[int]$y,[int]$tam,[string]$color,[string]$peso='Regular',[bool]$centro=$false){
 $tipo=[Drawing.Font]::new('Segoe UI',$tam,[Drawing.FontStyle]$peso,[Drawing.GraphicsUnit]::Pixel)
 $brocha=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 try{
  if($centro){$x-=[int]($g.MeasureString($s,$tipo).Width/2)}
  $g.DrawString($s,$tipo,$brocha,$x,$y)
 }finally{$tipo.Dispose();$brocha.Dispose()}
}
function FilaCola($y,$id,$grupos,$x0,$y0,$w,$ejes,$rotulos){
 $origen=[int](740-8*($ejes[1]-$x0))
 $g.DrawLine($linea,46,$y,1304,$y)
 RotuloCola $id 44 ($y+107) 34 $tinta Bold
 RotuloCola $grupos 47 ($y+163) 22 $gris
 $g.DrawImage($cb,[Drawing.Rectangle]::new($origen,($y+24),($w*8),256),$x0,$y0,$w,32,[Drawing.GraphicsUnit]::Pixel)
 foreach($j in 0..($ejes.Length-1)){
  $u=[int]($origen+8*($ejes[$j]-$x0))
  $tono=if($j -eq 0){$ocre}elseif($j -eq 1){$verde}else{$tinta}
  $pluma=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml($tono),3)
  try{$g.DrawLine($pluma,($u-14),($y+293),($u+14),($y+293))}finally{$pluma.Dispose()}
  RotuloCola $rotulos[$j] $u ($y+304) 24 $tono Bold $true
 }
}
try{
 RotuloCola 'Mamari   /   El grupo anterior cambia y 099 permanece' 42 20 40 $tinta Bold
 RotuloCola 'En Cb8 y Cb11 siguen dos pares 004 y 002. En Cb12 la continuación cambia a 007.' 45 88 25 $gris
 FilaCola 153 'Cb8' 'G11 a G16' 211 228 105 @(231.5,261.5,275.5,288,301,311) @('671.003','099','004','002','004','002')
 FilaCola 511 'Cb11' 'G1 a G6' 0 325 117 @(27,61.5,77,87.5,99.5,111) @('003.670','099','004','002','004','002')
 FilaCola 869 'Cb12' 'G15 a G17' 356 359 73 @(374,401.5,420) @('670.003','099','007')
 $g.DrawLine($linea,46,1227,1304,1227)
 RotuloCola 'Los tres recortes se amplían 8 veces sin giro. La numeración sigue la transcripción digital.' 44 1246 23 $gris
 RotuloCola 'T. S. Barthel (1958), vía Wikimedia Commons   ·   Recortes y rótulos de 2026   ·   CC BY-SA 3.0' 45 1290 19 $gris
 $hoja.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)
}finally{$g.Dispose();$hoja.Dispose();$linea.Dispose();$cb.Dispose()}
