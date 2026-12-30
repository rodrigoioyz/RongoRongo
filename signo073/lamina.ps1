param([Parameter(Mandatory)][string]$Calco,[Parameter(Mandatory)][string]$Destino)
$ErrorActionPreference='Stop'
if((Get-FileHash -LiteralPath $Calco).Hash -ne 'E5D118765309D84C2B35B69D0CC93FA35BC8CE88B41770DB6199CE2968D9C90A'){throw 'Se necesita el calco original de 2835 × 617.'}
if(Test-Path -LiteralPath $Destino){throw 'La imagen de salida ya existe.'}
Add-Type -AssemblyName System.Drawing
$src=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $Calco).Path)
$im=[Drawing.Bitmap]::new(1160,1760)
$g=[Drawing.Graphics]::FromImage($im)
$g.Clear([Drawing.Color]::White)
$g.TextRenderingHint='AntiAliasGridFit'
$g.InterpolationMode='NearestNeighbor'
$g.PixelOffsetMode='Half'
function Dibujar-Leyenda073($texto,$x,$y,$tam,$color,$estilo='Regular'){
 $fuente=[Drawing.Font]::new('Segoe UI',[float]$tam,[Drawing.FontStyle]$estilo,[Drawing.GraphicsUnit]::Pixel)
 $pincel=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 try{$g.DrawString($texto,$fuente,$pincel,[float]$x,[float]$y)}finally{$fuente.Dispose();$pincel.Dispose()}
}
function Dibujar-Franja073($x,$y,$w,$h,$color){
 $pincel=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 try{$g.FillRectangle($pincel,[int]$x,[int]$y,[int]$w,[int]$h)}finally{$pincel.Dispose()}
}
$azul='#132f47'
$tenue='#455f72'
$verde='#00796a'
$ocre='#ad4909'
try{
 Dibujar-Leyenda073 'RONGORONGO     /     BASTÓN DE SANTIAGO     /     I' 42 23 19 $verde 'Bold'
 Dibujar-Leyenda073 '¿Dónde aparece 073?' 40 52 43 $azul 'Bold'
 Dibujar-Leyenda073 'La línea de color señala el grupo comparado. Cada recorte conserva la escala del calco.' 42 117 22 $tenue
 $series=@(
  @(3,624,676,699,'I3   ·   29–31','073.006','090.076 – 013 – 073.006',$verde),
  @(7,923,978,999,'I7   ·   44–46','073.064','720.076 – 070 – 073.064',$verde),
  @(7,2054,2110,2124,'I7   ·   99–101','073f:490','090.076 – 607 – 073f:490',$ocre),
  @(6,1381,1439,1449,'I6   ·   68–70','073f','202.076 – 073f – 639',$ocre),
  @(7,2164,2222,2233,'I7   ·   106–108','073f','440.076 – 073f – 631',$ocre),
  @(1,1823,1872,1899,'I1   ·   92–95','300.071','386.076 – 011 – 300.071 – 027V.076',$azul),
  @(13,426,485,494,'I13   ·   24–27','073f','072.076 – 011 – 073f – 027.076',$ocre)
 )
 $y=161
 for($i=0;$i -lt $series.Length;$i++){
  if($i -in 0,3,5){
   $rotulo=@{0='01    Tercer grupo, antes de una barra registrada en T';3='02    Segundo grupo, después de 076';5='03    Entre 011 y 027, con variantes en los extremos'}[$i]
   Dibujar-Franja073 40 $y 1080 43 '#e9f1f3'
   Dibujar-Leyenda073 $rotulo 53 ($y+6) 21 $azul 'Bold'
   $y+=48
  }
  $n,$x,$l,$r,$id,$f,$secuencia,$tinta=$series[$i]
  Dibujar-Leyenda073 $id 48 ($y+31) 20 $tenue 'Bold'
  Dibujar-Leyenda073 $f 46 ($y+62) 34 $tinta 'Bold'
  Dibujar-Leyenda073 $secuencia 48 ($y+116) 19 $azul
  $origen=[Drawing.Rectangle]::new($x,((44*($n-1))+7),134,34)
  $g.DrawImage($src,[Drawing.Rectangle]::new(440,($y+3),670,170),$origen,[Drawing.GraphicsUnit]::Pixel)
  Dibujar-Franja073 (440+5*($l-$x)) ($y+173) (5*($r-$l)) 5 $tinta
  $y+=192
 }
 Dibujar-Franja073 40 1662 1080 2 '#c8d6dc'
 Dibujar-Leyenda073 'Fuente   T. S. Barthel, calco de I (Wikimedia Commons). Grupos según la transcripción T.' 42 1678 19 $tenue
 Dibujar-Leyenda073 'Los trazos dañados se conservan sin completar. En I13 la matriz D2 deja indeterminado el último 076.' 42 1711 19 $tenue
 $im.Save([IO.Path]::GetFullPath($Destino),[Drawing.Imaging.ImageFormat]::Png)
}finally{$g.Dispose();$im.Dispose();$src.Dispose()}
