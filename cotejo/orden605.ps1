param(
 [string]$Destino,
 [string]$Muestras=(Join-Path $PSScriptRoot 'muestras605.json'),
 [string]$Directorio
)
# PowerShell 7, System.Drawing en Windows. Ejecute ./orden605.ps1 -Destino prueba.png
# con muestras605.json para reproducir la figura y las mediciones sin conexión.
# Para extraer de las vistas de 1000 px de Wikimedia, añada -Directorio carpeta
# y -Muestras nueva.json. Los archivos se llaman Ab.png, Pr.png, Qr.png y Hr.png.
# Caja = x,y,ancho,alto en esa vista, origen 0 arriba a la izquierda.
# Ejes de los rótulos en x de la vista. Las parejas indican índices desde cero.
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
if($Destino -and (Test-Path -LiteralPath $Destino)){throw 'Elegir una ruta nueva para la imagen'}
$datos=@(
 @{id='Ab3';grupos='G23 a G30';original=@(2500,400);escala=@(1000,160);caja=@(312,41,109,20);aumento=10;
   codigos='670.003a 099a 605s.003a 605s.003a 007 600 630es 752';ejes=@(320.5,334.5,349.5,367,380,391,404,415);pares='0,1 1,2 2,3 3,4 4,5'},
 @{id='Ab5';grupos='G30 a G36';original=@(2500,400);escala=@(1000,160);caja=@(373,82,96,19);aumento=11;
   codigos='670.003a 099 605.003a 007a 600 445 752';ejes=@(382,396,411.5,428,440,453,464);pares='0,1 1,2 2,3 3,4'},
 @{id='Pr3';grupos='G43 a G47';original=@(1595,418);escala=@(1000,262);caja=@(647,46,77,24);aumento=11;
   codigos='480a.004.003a 099 007 605bs 752';ejes=@(658,675,687,701,717);pares='0,1 1,2 2,3 3,4'},
 @{id='Qr3';grupos='G38 a G41';original=@(1106,333);escala=@(1000,301);caja=@(847,70,94,31);aumento=8;
   codigos='670.003a 099b 007 605';ejes=@(861,885,903,927);pares='0,1 1,2 2,3'},
 @{id='Hr3';grupos='G50 a G52';original=@(1410,445);escala=@(1000,316);caja=@(812,54,51,26);aumento=10;
   codigos='670 099 007';ejes=@(822,840,855);pares='0,1 1,2'},
 @{id='Hr4';grupos='G1 a G2';original=@(1410,445);escala=@(1000,316);caja=@(1,80,36,26);aumento=10;
   codigos='605s 752a';ejes=@(12.5,29.5);pares='0,1'}
)
if($Directorio){
 if(Test-Path -LiteralPath $Muestras){throw 'Elegir una ruta nueva para las muestras'}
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
if($filas.Count -ne 6){throw 'Faltan recortes'}
function EscribirOrden([string]$t,[int]$x,[int]$y,[int]$tam,[string]$color,[string]$peso='Regular',[bool]$centrar=$false){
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
$papel=[Drawing.Bitmap]::new(1410,1910)
$g=[Drawing.Graphics]::FromImage($papel)
$linea=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#BFCFD4'),2)
try{
 $g.Clear([Drawing.Color]::White)
 $g.InterpolationMode='NearestNeighbor'
 $g.PixelOffsetMode='Half'
 $g.TextRenderingHint='AntiAliasGridFit'
 EscribirOrden 'El orden de 605 y 007 después de 099' 40 15 43 $azul Bold
 EscribirOrden 'En Ab3 y Ab5, 605 precede a 007. En Pr3, Qr3 y el paso de Hr3 a Hr4, 007 va primero.' 42 76 25 $gris
 foreach($i in 0..5){
  $f=$filas[$i]
  $x,$y,$ancho,$alto=$f.caja
  $k=$f.aumento
  $flujo=[IO.MemoryStream]::new([Convert]::FromBase64String($f.png))
  $b=[Drawing.Bitmap]::new($flujo)
  try{
   if($b.Width -ne $ancho -or $b.Height -ne $alto){throw 'Cambió la resolución del recorte'}
   $codigos=$f.codigos -split ' '
   # En cada columna entre dos ejes se toma el píxel más oscuro.
   # Se informa el máximo de esos mínimos y la primera x que lo alcanza.
   # Una columna clara separa la tinta en esta copia. Su ausencia no prueba contacto.
   foreach($par in ($f.pares -split ' ')){
    $a1,$a2=($par -split ',')
    $ini=[int][Math]::Ceiling([double]$f.ejes[$a1])
    $fin=[int][Math]::Floor([double]$f.ejes[$a2])
    $max=-1
    foreach($u in $ini..$fin){
     $min=255
     for($v=0;$v -lt $alto;$v++){$min=[Math]::Min([int]$min,[int]$b.GetPixel(($u-$x),$v).R)}
     if($min -gt $max){$max=$min;$columna=$u}
    }
    [pscustomobject]@{Linea=$f.id;Izq=$codigos[$a1];Der=$codigos[$a2];X=$columna;MaxMinR=$max;PasoR128=($max -ge 128)}
   }
   $base=124+332*[Math]::Min($i,4)
   $izq=266
   $arriba=$base+12+[int]((264-$alto*$k)/2)
   if($i -lt 5){$g.DrawLine($linea,45,$base,1365,$base)}
   $rotulo=43
   if($i -eq 5){$rotulo=830;$izq=989;$g.DrawLine($linea,800,($base+29),800,($base+292))}
   EscribirOrden $f.id $rotulo ($base+69) 38 $azul Bold
   EscribirOrden $f.grupos $rotulo ($base+128) 22 $gris
   EscribirOrden "Calco  ×$k" $rotulo ($base+171) 20 $gris
   if($i -eq 3){
    EscribirOrden 'El texto siguiente' 1090 ($base+84) 23 $gris
    EscribirOrden 'figura como incierto' 1090 ($base+120) 23 $gris
    EscribirOrden 'en la edición digital.' 1090 ($base+156) 23 $gris
   }
   $g.DrawImage($b,[Drawing.Rectangle]::new($izq,$arriba,($ancho*$k),($alto*$k)),0,0,$ancho,$alto,[Drawing.GraphicsUnit]::Pixel)
   for($j=0;$j -lt $codigos.Count;$j++){
    $centro=[int]($izq+($f.ejes[$j]-$x)*$k)
    $color=switch -Wildcard ($codigos[$j]){'605*'{$ocre} '007*'{$verde} '099*'{$azul} default{$gris}}
    $pluma=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml($color),3)
    try{$g.DrawLine($pluma,($centro-14),($base+280),($centro+14),($base+280))}finally{$pluma.Dispose()}
    EscribirOrden $codigos[$j] $centro ($base+289) 22 $color Bold $true
   }
  }finally{$b.Dispose();$flujo.Dispose()}
 }
 $g.DrawLine($linea,45,1784,1365,1784)
 EscribirOrden 'Los rótulos siguen la edición digital. Se conservan la orientación y los espacios de cada recorte.' 42 1795 23 $azul
 EscribirOrden 'La barra vertical separa el final de Hr3 del comienzo de Hr4. Las ampliaciones no indican tamaños físicos.' 42 1830 21 $gris
 EscribirOrden 'Calcos de T. S. Barthel (1958) vía Wikimedia Commons    ·    Recortes y rótulos de 2026    ·    CC BY-SA 3.0' 43 1870 19 $gris
 if($Destino){$papel.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)}
}finally{$g.Dispose();$papel.Dispose();$linea.Dispose()}
