param([Parameter(Mandatory)][string]$Calco,[Parameter(Mandatory)][string]$Destino)
$ErrorActionPreference='Stop'
if((Get-FileHash -LiteralPath $Calco).Hash -ne 'E5D118765309D84C2B35B69D0CC93FA35BC8CE88B41770DB6199CE2968D9C90A'){throw 'Se necesita el calco original de 2835 × 617.'}
if(Test-Path -LiteralPath $Destino){throw 'La imagen de salida ya existe.'}
Add-Type -AssemblyName System.Drawing
$src=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $Calco).Path)
$im=[Drawing.Bitmap]::new(1170,1440)
$g=[Drawing.Graphics]::FromImage($im)
$g.Clear([Drawing.Color]::White)
$g.TextRenderingHint='AntiAliasGridFit'
$g.InterpolationMode='NearestNeighbor'
$g.PixelOffsetMode='Half'
function Dibujar-Leyenda300($texto,$x,$y,$tam,$color,$estilo='Regular'){
 $fuente=[Drawing.Font]::new('Segoe UI',[float]$tam,[Drawing.FontStyle]$estilo,[Drawing.GraphicsUnit]::Pixel)
 $pincel=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 try{$g.DrawString($texto,$fuente,$pincel,[float]$x,[float]$y)}finally{$fuente.Dispose();$pincel.Dispose()}
}
function Dibujar-Franja300($x,$y,$w,$h,$color){
 $pincel=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 try{$g.FillRectangle($pincel,[int]$x,[int]$y,[int]$w,[int]$h)}finally{$pincel.Dispose()}
}
$azul='#132f47'
$tenue='#455f72'
$verde='#00796a'
$ocre='#ad4909'

try{
 Dibujar-Leyenda300 'B A S T Ó N   D E   S A N T I A G O     /     I' 44 20 20 $verde 'Bold'
 Dibujar-Leyenda300 'La figura de perfil y la terminación V71' 40 52 43 $azul 'Bold'
 Dibujar-Leyenda300 'La raya de color delimita el grupo completo. Todos los recortes tienen la misma escala.' 43 119 22 $tenue
 $series=@(
  @(1,1873,1898,'I1   ·   grupo 94','300.V71','11  —  300.V71  —  V27.76',$verde),
  @(13,485,494,'I13   ·   grupo 26','73f','11  —  73f  —  27.76',$ocre),
  @(6,2301,2319,'I6   ·   grupo 110','V300','55a  —  V300  —  67.76',$azul),
  @(1,545,571,'I1   ·   grupo 28','320.V71','76  —  320.V71  —  308.6',$verde),
  @(4,917,949,'I4   ·   grupo 44','320.V71','490.22  —  320.V71  —  20.52xh.76',$verde),
  @(2,1058,1080,'I2   ·   grupo 52','220.V71','76  —  220.V71  —  V72.62',$verde),
  @(5,1383,1414,'I5   ·   grupo 72','220.V71','4?f  —  220.V71  —  … .76',$verde)
 )
 $y=171
 foreach($s in $series){
  $n,$l,$r,$id,$f,$sec,$color=$s
  $x=[Math]::Floor(($l+$r)/2)-72
  $top=44*($n-1)+7
  foreach($col in @(($l-1),$r)){foreach($j in $top..($top+33)){
    if($src.GetPixel($col,$j).R -lt 128){throw "Corte en $id"}
  }}
  Dibujar-Franja300 44 $y 1080 2 '#d3e1e7'
  Dibujar-Leyenda300 $id 46 ($y+15) 20 $tenue 'Bold'
  Dibujar-Leyenda300 $f 43 ($y+41) 37 $color 'Bold'
  Dibujar-Leyenda300 $sec 45 ($y+101) 20 $azul
  $g.DrawImage($src,[Drawing.Rectangle]::new(402,($y+5),720,150),[Drawing.Rectangle]::new($x,($top+1),144,30),[Drawing.GraphicsUnit]::Pixel)
  Dibujar-Franja300 (402+5*($l-$x)) ($y+155) (5*($r-$l)) 5 $color
  $y+=170
 }
 Dibujar-Franja300 44 1365 1080 2 '#d3e1e7'
 Dibujar-Leyenda300 'Fuente   T. S. Barthel (1958), calco de I y transcripción impresa. Grupos numerados según I.csv.' 44 1383 21 $tenue
 $im.Save([IO.Path]::GetFullPath($Destino),[Drawing.Imaging.ImageFormat]::Png)
}finally{$g.Dispose();$im.Dispose();$src.Dispose()}
