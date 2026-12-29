param(
 [string]$Destino,
 [string]$Muestras=(Join-Path $PSScriptRoot 'muestrasHPQ.json'),
 [string]$Directorio
)
# PowerShell 7 y System.Drawing en Windows. Las coordenadas parten de cero.
# Para regenerar el archivo de muestras, suministre -Directorio con Hr.png,
# Pr.png y Qr.png de 1000 px de ancho. Las fuentes y escalas quedan en el JSON.
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
if($Destino -and (Test-Path -LiteralPath $Destino)){throw 'Escoger una ruta de imagen nueva'}
$datos=@(
 @{id='Hr7';grupos='G37 a G44';original=@(1410,445);escala=@(1000,316);caja=@(767,158,111,26);aumento=8;
   codigos='005kt 099 011 007 004 600 522y 606s';ejes=@(769.5,780.5,792.5,801.5,811.5,826.5,845,865);
   pasos=@(@{x1=852;x2=853;y1=158;y2=183})},
 @{id='Pr7';grupos='G7 a G14';original=@(1595,418);escala=@(1000,262);caja=@(114,143,95,24);aumento=10;
   codigos='005kt 099 011 007 004 600a 522b 606os';ejes=@(117,126,136.5,144,152.5,164,179,197);
   pasos=@(@{x1=186;x2=187;y1=143;y2=154},@{x1=183;x2=187;y1=154;y2=154},@{x1=183;x2=184;y1=154;y2=166})},
 @{id='Qr7';grupos='G22 a G29';original=@(1106,333);escala=@(1000,301);caja=@(504,201,136,32);aumento=7;
   codigos='005kt 099? 011 007 004b 600 522c 606s';ejes=@(508,522,536,547.5,562.5,578,599,624);
   pasos=@(@{x1=609;x2=610;y1=201;y2=232})}
)
if($Directorio){
 if(Test-Path -LiteralPath $Muestras){throw 'Escoger una ruta de muestras nueva'}
 foreach($f in $datos){
  $nombre=$f.id.Substring(0,2)
  $archivo=(Resolve-Path -LiteralPath (Join-Path $Directorio "$nombre.png")).Path
  $f.url="https://commons.wikimedia.org/wiki/File:Barthel_$nombre.png"
  $f.sha256=(Get-FileHash -LiteralPath $archivo -Algorithm SHA256).Hash
  $a=[Drawing.Bitmap]::new($archivo)
  try{
   if($a.Width -ne $f.escala[0] -or $a.Height -ne $f.escala[1]){throw "Comprobar escala de $nombre"}
   $x,$y,$ancho,$alto=$f.caja
   $b=$a.Clone([Drawing.Rectangle]::new($x,$y,$ancho,$alto),$a.PixelFormat)
   $flujo=[IO.MemoryStream]::new()
   try{
    $b.Save($flujo,[Drawing.Imaging.ImageFormat]::Png)
    $f.png=[Convert]::ToBase64String($flujo.ToArray())
   }finally{$flujo.Dispose();$b.Dispose()}
  }finally{$a.Dispose()}
 }
 ConvertTo-Json -InputObject $datos -Depth 6 | Set-Content -LiteralPath $Muestras -Encoding utf8NoBOM
}
$filas=Get-Content -Raw -LiteralPath $Muestras | ConvertFrom-Json
if($filas.Count -ne 3){throw 'Faltan recortes'}
function EscribirHPQ([string]$t,[int]$x,[int]$y,[int]$tam,[string]$color,[string]$peso='Regular',[bool]$centrar=$false){
 $fuente=[Drawing.Font]::new('Segoe UI',$tam,[Drawing.FontStyle]$peso,[Drawing.GraphicsUnit]::Pixel)
 $brocha=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 try{
  if($centrar){$x-=[int]($g.MeasureString($t,$fuente).Width/2)}
  $g.DrawString($t,$fuente,$brocha,$x,$y)
 }finally{$fuente.Dispose();$brocha.Dispose()}
}
$azul='#0F2E43'
$gris='#465D6E'
$ocre='#A84511'
$verde='#006C71'
$papel=[Drawing.Bitmap]::new(1280,1330)
$g=[Drawing.Graphics]::FromImage($papel)
$linea=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#BFCFD4'),2)
try{
 $g.Clear([Drawing.Color]::White)
 $g.InterpolationMode='NearestNeighbor'
 $g.PixelOffsetMode='Half'
 $g.TextRenderingHint='AntiAliasGridFit'
 EscribirHPQ 'Cuatro signos en tres tablillas' 40 17 41 $azul Bold
 EscribirHPQ 'Los tres calcos conservan el orden de 011, 007, 004 y 600. Cambian algunos detalles del dibujo.' 43 85 24 $gris
 foreach($i in 0..2){
  $f=$filas[$i]
  $x,$y,$ancho,$alto=$f.caja
  $k=$f.aumento
  $flujo=[IO.MemoryStream]::new([Convert]::FromBase64String($f.png))
  $b=[Drawing.Bitmap]::new($flujo)
  try{
   if($b.Width -ne $ancho -or $b.Height -ne $alto){throw 'Cambió la resolución del recorte'}
   $paso=foreach($z in $f.pasos){
    $rojos=foreach($u in $z.x1..$z.x2){foreach($v in $z.y1..$z.y2){$b.GetPixel(($u-$x),($v-$y)).R}}
    ($rojos | Measure-Object -Minimum).Minimum
   }
   $min=($paso|Measure-Object -Minimum).Minimum
   [pscustomobject]@{Linea=$f.id;MinimosR=($paso -join ',');MinimoGlobal=$min;SeparacionR128=($min -ge 128)}
   $base=144+337*$i
   $izq=725-[int]($ancho*$k/2)
   $arriba=$base+15+[int]((240-$alto*$k)/2)
   $g.DrawLine($linea,45,$base,1235,$base)
   EscribirHPQ $f.id 43 ($base+75) 38 $azul Bold
   EscribirHPQ $f.grupos 44 ($base+133) 22 $gris
   EscribirHPQ "Calco  ×$k" 44 ($base+177) 20 $gris
   $g.DrawImage($b,[Drawing.Rectangle]::new($izq,$arriba,($ancho*$k),($alto*$k)),0,0,$ancho,$alto,[Drawing.GraphicsUnit]::Pixel)
   $codigos=$f.codigos -split ' '
   foreach($j in 0..7){
    $centro=[int]($izq+($f.ejes[$j]-$x)*$k)
    $color=if($j -in 1,6){$ocre}elseif($j -in 0,7){$gris}else{$verde}
    $pluma=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml($color),3)
    try{$g.DrawLine($pluma,($centro-15),($base+262),($centro+15),($base+262))}finally{$pluma.Dispose()}
    EscribirHPQ $codigos[$j] $centro ($base+274) 24 $color Bold $true
   }
  }finally{$b.Dispose();$flujo.Dispose()}
 }
 $g.DrawLine($linea,45,1155,1235,1155)
 EscribirHPQ 'La edición digital marca 099? en Qr7. La forma del calco es compatible con 099, aunque queda la duda.' 42 1178 23 $azul
 EscribirHPQ 'Los códigos conservan las letras del catálogo digital. Cada fila se amplía sin girar ni separar las figuras.' 42 1222 22 $gris
 EscribirHPQ 'Calcos de T. S. Barthel (1958), vía Wikimedia Commons   ·   Recortes y rótulos de 2026   ·   CC BY-SA 3.0' 43 1281 19 $gris
 if($Destino){$papel.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)}
}finally{$g.Dispose();$papel.Dispose();$linea.Dispose()}
