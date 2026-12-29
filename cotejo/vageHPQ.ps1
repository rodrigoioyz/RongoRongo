param([Parameter(Mandatory)][string]$Mamari,[Parameter(Mandatory)][string]$Destino)
# https://commons.wikimedia.org/wiki/File:Barthel_Cb.png (600 x 460)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
if(Test-Path -LiteralPath $Destino){throw 'Elija una ruta de salida nueva'}

$cb=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $Mamari).Path)
if($cb.Width -ne 600 -or $cb.Height -ne 460){throw 'Revisar dimensiones'}
$hoja=[Drawing.Bitmap]::new(1160,1100)
$g=[Drawing.Graphics]::FromImage($hoja)
$g.Clear([Drawing.Color]::White)
$g.PixelOffsetMode='Half'
$g.InterpolationMode='NearestNeighbor'
$g.TextRenderingHint='AntiAliasGridFit'
$tinta='#10334b';$gris='#475e72';$ocre='#a94300';$verde='#006864'
$linea=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#bdcfd5'),2)
function EscribirLado([string]$s,[int]$x,[int]$y,[int]$tam,[string]$color,[string]$peso='Regular',[bool]$centro=$false){
 $tipo=[Drawing.Font]::new('Segoe UI',$tam,[Drawing.FontStyle]$peso,[Drawing.GraphicsUnit]::Pixel)
 $brocha=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 try{
  if($centro){$x-=[int]($g.MeasureString($s,$tipo).Width/2)}
  $g.DrawString($s,$tipo,$brocha,$x,$y)
 }finally{$tipo.Dispose();$brocha.Dispose()}
}

function FilaVage([int]$y,[int]$x0,[int]$y0,[int]$w,[string]$titulo,[string]$signos,[string]$frase,[string]$resto){
 $g.DrawLine($linea,48,$y,1112,$y)
 $g.DrawImage($cb,[Drawing.Rectangle]::new((590-10*$w),($y+6),($w*10),300),$x0,$y0,$w,30,[Drawing.GraphicsUnit]::Pixel)
 EscribirLado $titulo 608 ($y+44) 24 $gris Bold
 EscribirLado $signos 608 ($y+92) 33 $tinta Bold
 EscribirLado $frase 608 ($y+155) 30 $ocre Italic
 EscribirLado $resto 608 ($y+203) 30 $verde Italic
}
try{
 EscribirLado 'Mamari   /   Tres figuras delante de 007' 44 17 38 $tinta Bold
 EscribirLado 'En tres líneas seguidas, Metoro conserva vage Rei y cambia las palabras anteriores.' 46 77 24 $gris
 FilaVage 130 529 325 58 'Cb11   ·   G27–28   ·   W29–30' '254   +   007' 'tagata iri' 'ki te vage Rei'
 FilaVage 438 391 359 38 'Cb12   ·   G16–17   ·   W18–19' '099   +   007' 'e ariki kua iri' 'ki te vage Rei'
 FilaVage 746 182 392 41 'Cb13   ·   G12–13   ·   W12–13' '522f   +   007' 'te ariki' 'te vage Rei'
 $g.DrawLine($linea,48,1053,1112,1053)
 EscribirLado 'Calco de T. S. Barthel (1958) vía Wikimedia Commons   ·   Recortes ×10 y rótulos de 2026   ·   CC BY-SA 3.0' 46 1063 18 $gris
 $hoja.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)
}finally{$g.Dispose();$hoja.Dispose();$linea.Dispose();$cb.Dispose()}
