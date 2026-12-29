param(
 [Parameter(Mandatory)][string]$Calco,
 [Parameter(Mandatory)][string]$Foto,
 [Parameter(Mandatory)][string]$Destino
)
# PowerShell 7 con System.Drawing en Windows. Descargue las dos imágenes completas.
# https://commons.wikimedia.org/wiki/File:Barthel_Aa.png
# https://commons.wikimedia.org/wiki/File:Rongorongo_A-a_Tahua_left.jpg
# Se acepta la foto en JPG o su copia PNG a tamaño natural.
# Lámina CC BY-SA 3.0 https://creativecommons.org/licenses/by-sa/3.0/
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
if(Test-Path -LiteralPath $Destino){throw 'Seleccione un destino nuevo'}
function TextoAa2([string]$texto,[int]$x,[int]$y,[int]$tam,[string]$color,[string]$peso='Regular',[bool]$centrar=$false){
 $fuente=[Drawing.Font]::new('Segoe UI',$tam,[Drawing.FontStyle]$peso,[Drawing.GraphicsUnit]::Pixel)
 $brocha=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 try{
  if($centrar){$x-=[int]($g.MeasureString($texto,$fuente).Width/2)}
  $g.DrawString($texto,$fuente,$brocha,$x,$y)
 }finally{$fuente.Dispose();$brocha.Dispose()}
}
# Origen (0,0) en la esquina superior izquierda. Se recorta antes de girar.
function PanelAa2($imagen,$x,$y,$w,$h,$k,$izq,$arriba,$giro){
 $corte=$imagen.Clone([Drawing.Rectangle]::new($x,$y,$w,$h),$imagen.PixelFormat)
 try{
  if($giro){$corte.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone)}
  $g.DrawImage($corte,[Drawing.Rectangle]::new($izq,$arriba,($w*$k),($h*$k)),0,0,$w,$h,[Drawing.GraphicsUnit]::Pixel)
 }finally{$corte.Dispose()}
}
function EtiquetasAa2($ejes,$y){
 $etiquetas='522fy','011','007','004.600','741'
 foreach($i in 0..4){
  $x=$ejes[$i]
  $color=if($i -eq 3){$ocre}elseif($i -eq 0){$azul}else{$verde}
  $pluma=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml($color),4)
  try{$g.DrawLine($pluma,($x-20),$y,($x+20),$y)}finally{$pluma.Dispose()}
  TextoAa2 $etiquetas[$i] $x ($y+6) 24 $color Bold $true
 }
}
$azul='#0F2E43'
$gris='#465D6E'
$ocre='#A84511'
$verde='#006C71'
$a=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $Calco).Path)
$b=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $Foto).Path)
$lienzo=[Drawing.Bitmap]::new(1280,1480)
$g=[Drawing.Graphics]::FromImage($lienzo)
$linea=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#BFCFD4'),2)
try{
 if($a.Width -ne 2466 -or $a.Height -ne 397 -or $b.Width -ne 3424 -or $b.Height -ne 1136){throw 'Se requieren fuentes a resolución completa'}
 # Los dos segmentos horizontales se miden en el calco, nunca en la fotografía.
 foreach($tramo in @(@{y=64;x1=2000;x2=2008},@{y=68;x1=2001;x2=2007})){
  $rojos=foreach($x in $tramo.x1..$tramo.x2){$a.GetPixel($x,$tramo.y).R}
  $maximo=($rojos|Measure-Object -Maximum).Maximum
  [pscustomobject]@{Fuente='Barthel_Aa';Y=$tramo.y;X1=$tramo.x1;X2=$tramo.x2;MaximoR=$maximo;TintaContinua=($maximo -lt 128)}
  if($maximo -ge 128){throw 'Revisar la versión del calco antes de generar la lámina'}
 }
 $g.Clear([Drawing.Color]::White)
 $g.InterpolationMode='NearestNeighbor'
 $g.PixelOffsetMode='Half'
 $g.TextRenderingHint='AntiAliasGridFit'
 TextoAa2 'Tahua   /   Aa2, grupos 78 a 82' 40 15 40 $azul Bold
 TextoAa2 'Los rótulos siguen la edición digital. El punto de 004.600 indica que se catalogan juntos.' 42 78 24 $gris
 TextoAa2 'Calco de Barthel   ·   ×8' 43 133 25 $azul Bold
 PanelAa2 $a 1915 45 150 44 8 40 177 $false
 EtiquetasAa2 @(202,396,552,794,1064) 519
 $g.DrawLine($linea,45,580,1235,580)
 TextoAa2 'Fotografía del Museo del Trocadéro   ·   giro de 180°   ·   ×2' 43 597 25 $azul Bold
 PanelAa2 $b 850 812 580 148 2 60 648 $true
 EtiquetasAa2 @(266,430,578,798,1050) 958
 $g.DrawLine($linea,45,1017,1235,1017)
 TextoAa2 'Detalle de G81' 43 1040 28 $ocre Bold
 TextoAa2 'Calco   ×18' 628 1040 22 $gris Bold
 TextoAa2 'Foto   ×5' 959 1040 22 $gris Bold
 TextoAa2 'Barthel une la barra a la figura con dos trazos.' 44 1099 24 $azul
 TextoAa2 'La foto muestra ambas formas muy próximas.' 44 1146 24 $azul
 TextoAa2 'La falta de nitidez impide saber si los surcos' 44 1193 24 $azul
 TextoAa2 'se tocan en la madera.' 44 1227 24 $azul
 PanelAa2 $a 1994 58 17 17 18 611 1080 $false
 PanelAa2 $b 1060 859 58 60 5 952 1083 $true
 $g.DrawLine($linea,45,1400,1235,1400)
 TextoAa2 'T. S. Barthel (1958) y Museo del Trocadéro, publicado por S.-C. Chauvet (1935)   ·   Wikimedia Commons' 43 1410 19 $gris
 TextoAa2 'Recortes, giro y rótulos   ·   CC BY-SA 3.0   ·   https://creativecommons.org/licenses/by-sa/3.0/' 43 1441 19 $gris
 $lienzo.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)
}finally{$g.Dispose();$lienzo.Dispose();$linea.Dispose();$a.Dispose();$b.Dispose()}
