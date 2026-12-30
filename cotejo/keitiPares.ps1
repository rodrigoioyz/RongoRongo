param([Parameter(Mandatory)][string]$CalcoVerso,[Parameter(Mandatory)][string]$Destino)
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
$out=[Drawing.Bitmap]::new(1280,788)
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
RotularPanel 'Keiti    /    Dos cabezas y un mismo título' 50 27 40 $ink Bold
RotularPanel 'Metoro dice «e ariki» en el centro de dos secuencias distintas.' 53 97 26 $gris
$pluma=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#C8D6DC'),2)
$g.DrawLine($pluma,52,160,1228,160)
$g.DrawLine($pluma,640,185,640,580)
CentrarTexto 'Ev4   ·   405s a ambos lados' 330 188 26 $ink
CentrarTexto 'Ev8   ·   755 a ambos lados' 950 188 26 $ink
PanelFuente $CalcoVerso 936 298 664 113 84 34 6 78 249
PanelFuente $CalcoVerso 936 298 251 262 66 34 6 752 249
$z=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml($ocre),5)
foreach($x in 330,950){
 $g.DrawLine($z,($x-57),461,($x+57),461)
 CentrarTexto 'e ariki' $x 528 34 $azul
}
CentrarTexto '405s' 169 475 23 $gris
CentrarTexto '522f' 330 475 25 $ocre
CentrarTexto '405s' 490 475 23 $gris
CentrarTexto '755' 826 475 23 $gris
CentrarTexto '099' 950 475 25 $ocre
CentrarTexto '755' 1082 475 23 $gris
$g.DrawLine($pluma,52,604,1228,604)
RotularPanel 'En Ev4, la palabra manu se repite antes y después del título. En Ev8 se repite tara.' 51 629 25 $ink
RotularPanel 'Los dibujos siguen el orden del calco. En estas líneas, la recitación avanza de derecha a izquierda.' 51 678 22 $gris
RotularPanel 'Calco de T. S. Barthel (1958), vía Wikimedia Commons    ·    Recortes a escala ×6    ·    CC BY-SA 3.0' 52 740 19 $gris
$z.Dispose()
$pluma.Dispose()
$out.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$out.Dispose()
