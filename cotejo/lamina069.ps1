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
$out=[Drawing.Bitmap]::new(1280,1054)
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
RotularPanel 'Mamari   /   Dos signos intercambian sus posiciones' 47 21 36 $ink Bold
RotularPanel 'En cada franja se conservan los cuatro 002. Las palabras son del recitado de Metoro.' 48 80 25 $gris
foreach($n in @(0,1)){
 $y=149+423*$n
 if(!$n){
  $id='Ca9'
  $el='a'
  $archivo=$Ca
  $puntos=@(11,23,32,43,58,69,83)
  $figuras=@('002','010','002','005','002','069','002')
  $voz='W22   te hau tea                 W24   kua iri kua puo'
  $cx=390
  $cy=275
  $ch=482
 }else{
  $id='Cb9'
  $el='b'
  $archivo=$Cb
  $puntos=@(11,21,31,41,53,65,79)
  $figuras=@('002','010','002','069','002','005','002')
  $voz='W24   tagata kua puo tona mea                 W26   te hau tea'
  $cx=350
  $cy=260
  $ch=460
 }
 RotularPanel $id 47 $y 29 $ink Bold
 RotularPanel 'CALCO' 154 ($y+7) 19 $gris Bold
 RotularPanel 'FOTOGRAFÍA' 782 ($y+7) 19 $gris Bold
 PanelFuente $archivo 600 $ch $cx $cy 95 35 7 36 ($y+58)
 $foto=Join-Path $PSScriptRoot "../mamari/Rongorongo_C-${el}_Mamari.jpg"
 if(!$n){PanelFuente $foto 2040 1424 1460 490 400 123 1 826 ($y+113)}
 else{PanelFuente $foto 2504 1720 1470 640 420 123 1 816 ($y+113)}
 for($i=0;$i -lt 7;$i++){
  $c=switch($figuras[$i]){'005'{$azul} '069'{$ocre} default{$gris}}
  $x=36+7*$puntos[$i]+3
  CentrarTexto $figuras[$i] $x ($y+304) 22 $c
  if($i -eq 3 -or $i -eq 5){
   $pen=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml($c),4)
   $g.DrawLine($pen,($x-28),($y+290),($x+28),($y+290))
   if(!$n){$p=if($i -eq 3){1012}else{1096}}
   else{$p=if($i -eq 3){985}else{1097}}
   $g.DrawLine($pen,($p-15),($y+244),($p+15),($y+244))
   CentrarTexto $figuras[$i] $p ($y+249) 19 $c
   $pen.Dispose()
  }
 }
 RotularPanel $voz 51 ($y+351) 25 $ink Bold
}
RotularPanel 'Calcos de Barthel (1958)   ·   Fotos publicadas por Chauvet (1935), vía Wikimedia Commons   ·   CC BY-SA 3.0' 48 1001 20 $gris
$out.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$out.Dispose()
