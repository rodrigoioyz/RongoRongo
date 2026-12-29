param([Parameter(Mandatory)][string]$Ca,[Parameter(Mandatory)][string]$Cb,[Parameter(Mandatory)][string]$Destino)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
if(Test-Path -LiteralPath $Destino){throw 'Escoger un destino nuevo'}
function PanelFuente($archivo,$w,$h,$x,$y,$ancho,$alto,$k,$izq,$arriba){
 $src=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $archivo).Path)
 try{
  if($src.Width -ne $w -or $src.Height -ne $h){throw "Revisar la escala de $archivo"}
  $g.DrawImage($src,[Drawing.Rectangle]::new($izq,$arriba,($ancho*$k),($alto*$k)),$x,$y,$ancho,$alto,[Drawing.GraphicsUnit]::Pixel)
 }finally{$src.Dispose()}
}
$out=[Drawing.Bitmap]::new(1280,1010)
$g=[Drawing.Graphics]::FromImage($out)
$g.Clear([Drawing.Color]::White)
$g.TextRenderingHint='AntiAliasGridFit'
$g.InterpolationMode='NearestNeighbor'
$g.PixelOffsetMode='Half'
function RotularPanel([string]$t,[int]$x,[int]$y,[int]$size,[string]$color,[string]$peso='Regular'){
 $f=[Drawing.Font]::new('Segoe UI',$size,[Drawing.FontStyle]$peso,[Drawing.GraphicsUnit]::Pixel)
 $br=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 $g.DrawString($t,$f,$br,$x,$y)
 $br.Dispose()
 $f.Dispose()
}
$ink='#132D43'
$gris='#506577'
$azul='#006B79'
$ocre='#AE4C16'
function MarcarGrupo($x,$y,$w,$etiqueta,$color){
 $pen=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml($color),4)
 $g.DrawLine($pen,$x,$y,($x+$w),$y)
 $pen.Dispose()
 RotularPanel $etiqueta $x ($y+6) 23 $color Bold
}
function CentrarTexto($t,$x,$y,$tam,$color){
 $f=[Drawing.Font]::new('Segoe UI',$tam,[Drawing.FontStyle]::Bold,[Drawing.GraphicsUnit]::Pixel)
 $d=$g.MeasureString($t,$f)
 $f.Dispose()
 RotularPanel $t ([int]($x-$d.Width/2)) $y $tam $color Bold
}
RotularPanel 'Mamari    /    El cuerpo en aspa y la pareja del final' 40 20 37 $ink Bold
RotularPanel 'Los rótulos siguen el calco. Las fotografías se muestran sin reconstruir los trazos perdidos.' 42 80 23 $gris
RotularPanel 'Ca3   ·   Entre 252 y la siguiente figura 380.001' 40 142 28 $ink Bold
RotularPanel 'Calco  ×6' 42 197 19 $azul Bold
RotularPanel 'Fotografía  ×2' 691 197 19 $azul Bold
PanelFuente $Ca 600 482 292 69 100 35 6 45 230
PanelFuente "$PSScriptRoot/../mamari/Rongorongo_C-a_Mamari.jpg" 2040 1424 1075 1106 280 110 2 692 225
MarcarGrupo 153 432 152 '252' $gris
MarcarGrupo 326 432 100 '522f' $ocre
MarcarGrupo 452 432 122 '380.001' $gris
MarcarGrupo 924 447 124 'Cuerpo en aspa' $ocre
RotularPanel 'Cb5   ·   Dos figuras al final de la línea' 40 516 28 $ink Bold
RotularPanel 'Calco  ×6' 42 566 19 $azul Bold
RotularPanel 'Fotografía  ×1' 691 566 19 $azul Bold
PanelFuente $Cb 600 460 443 129 100 35 6 45 599
PanelFuente "$PSScriptRoot/../mamari/Rongorongo_C-b_Mamari.jpg" 2504 1720 1870 1038 560 222 1 692 594
MarcarGrupo 72 810 148 '061.024.061' $gris
MarcarGrupo 247 810 105 '006.074f' $gris
MarcarGrupo 367 810 116 '523f' $ocre
MarcarGrupo 512 810 83 '522f' $ocre
RotularPanel 'El desgaste dificulta comprobar las dos cabezas.' 690 827 22 $gris
RotularPanel 'Cb5   ·   Metoro cierra el pasaje con «e ariki erua».' 40 890 24 $ink Bold
RotularPanel 'Calcos de Barthel (1958)   ·   Fotos publicadas por Chauvet (1935), vía Wikimedia Commons   ·   CC BY-SA 3.0' 42 957 20 $gris
$out.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$out.Dispose()
