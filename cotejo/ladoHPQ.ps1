param(
 [Parameter(Mandatory)][string]$Tahua,
 [Parameter(Mandatory)][string]$Mamari,
 [Parameter(Mandatory)][string]$Destino
)
# PowerShell 7, Windows, System.Drawing. Sin inversión ni retoque de los dibujos.
# https://commons.wikimedia.org/wiki/File:Barthel_Aa.png
# https://commons.wikimedia.org/wiki/File:Barthel_Cb.png
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
if(Test-Path -LiteralPath $Destino){throw 'Elija una ruta de salida nueva'}
$aa=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $Tahua).Path)
$cb=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $Mamari).Path)
if($aa.Width -ne 2466 -or $aa.Height -ne 397 -or $cb.Width -ne 600 -or $cb.Height -ne 460){throw 'Revisar dimensiones'}
$hoja=[Drawing.Bitmap]::new(1380,1240)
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
function PonerLado($fuente,[int]$centro,[int]$base,[string]$titulo,$caja,[int]$k,$ejes,$ids,$voces){
 $x,$y,$w,$h=$caja
 $izq=[int]($centro-$w*$k/2)
 $arriba=$base+55+[int]((300-$k*$h)/2)
 EscribirLado $titulo $centro $base 25 $tinta Bold $true
 $g.DrawImage($fuente,[Drawing.Rectangle]::new($izq,$arriba,$w*$k,$h*$k),$x,$y,$w,$h,[Drawing.GraphicsUnit]::Pixel)
 foreach($j in 0..($ejes.Length-1)){
  $u=[int]($izq+($ejes[$j]-$x)*$k)
  $tono=if($ids[$j] -eq '007'){$verde}elseif($ids[$j] -match '099|522'){$ocre}else{$gris}
  EscribirLado $ids[$j] $u ($base+360) 24 $tono Bold $true
  EscribirLado $voces[$j] $u ($base+394) 28 $tono Italic $true
 }
}
try{
 EscribirLado 'La posición de ariki respecto de Rei' 48 22 43 $tinta Bold
 EscribirLado 'En Tahua la figura va después de 007. En Mamari va antes. En cada fila cambia la cabeza.' 51 87 25 $gris
 $g.DrawLine($linea,52,142,1328,142)
 $g.DrawLine($linea,690,167,690,1076)
 $g.DrawLine($linea,52,620,1328,620)
 PonerLado $aa 350 165 'Tahua   ·   Aa4   ·   G4–5   ·   W4–6' @(73,150,80,38) 7 @(86,111.5,138) @('600','007','099a') @('manu','Rei','ariki')
 PonerLado $aa 1030 165 'Tahua   ·   Aa7   ·   G12–13   ·   W15–17' @(276,301,76,39) 7 @(290,315.5,340.5) @('605','007','522Vfy') @('manu','Rei','ariki')
 PonerLado $cb 350 644 'Mamari   ·   Cb12   ·   G16–17   ·   W18–19' @(391,359,38,30) 10 @(401,420) @('099','007') @('ariki','Rei')
 PonerLado $cb 1030 644 'Mamari   ·   Cb13   ·   G12–13   ·   W12–13' @(182,392,41,30) 10 @(194,214) @('522f','007') @('ariki','Rei')
 $g.DrawLine($linea,52,1099,1328,1099)
 EscribirLado 'G indica el grupo en la primera matriz y W el segmento oral. Se destacan palabras del recitado de Metoro.' 51 1120 22 $gris
 EscribirLado 'Cada recorte conserva el orden del calco. Ampliaciones de 7× en Tahua y 10× en Mamari.' 51 1155 21 $gris
 EscribirLado 'T. S. Barthel (1958) vía Wikimedia Commons   ·   Recortes y rótulos de 2026   ·   CC BY-SA 3.0' 51 1192 19 $gris
 $hoja.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)
}finally{$g.Dispose();$hoja.Dispose();$linea.Dispose();$aa.Dispose();$cb.Dispose()}
