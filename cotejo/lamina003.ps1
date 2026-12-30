param(
 [string]$Destino,
 [string]$Muestras=(Join-Path $PSScriptRoot 'muestras003.json'),
 [string]$Directorio
)
# PowerShell 7 en Windows. Sin argumentos se comprueban las tres muestras.
# -Destino salida.png genera el panel desde las muestras incluidas.
# -Directorio con Hr.png, Pr.png y Qr.png exige copias a 1000 píxeles de ancho
# y una nueva ruta -Muestras para crear otro inventario de recortes.
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
if($Destino -and (Test-Path -LiteralPath $Destino)){throw 'Elegir una nueva ruta de imagen'}
$datos=@(
 @{id='Hr3';grupos='G48–52';original=@(1410,445);escala=@(1000,316);caja=@(765,54,99,25);aumento=11;
  codigos='600.003a 385.003a 670 099 007';ejes=@(776,800,822.5,839.5,855.5);
  banda=@(828,830,57,74);control=@(2,5,5,5);observacion='El extremo derecho de 670 se curva y acaba arriba.'},
 @{id='Pr3';grupos='G41–45';original=@(1595,418);escala=@(1000,262);caja=@(608,47,85,22);aumento=13;
  codigos='606a.003a 386ay 480a.004.003a 099 007';ejes=@(620,639.5,658.5,675,687);
  banda=@(665,667,51,66);control=@(5,10,14,16);observacion='Hay una barra delgada a la derecha de otro cuerpo, catalogado como 480a.004.003a.'},
 @{id='Qr3';grupos='G36–40';original=@(1106,333);escala=@(1000,301);caja=@(789,72,124,28);aumento=9;
  codigos='600.003a 385.003a 670.003a 099b 007';ejes=@(803.5,833.8,862,885.5,903.5);
  banda=@(872,874,77,96);control=@(17,19,19,20);observacion='A la derecha del contorno de 670 desciende una barra con muescas.'}
)
if($Directorio){
 if(Test-Path -LiteralPath $Muestras){throw 'Elegir una nueva ruta para las muestras'}
 foreach($d in $datos){
  $nombre=$d.id.Substring(0,2)
  $ruta=(Resolve-Path -LiteralPath (Join-Path $Directorio "$nombre.png")).Path
  $d.url="https://commons.wikimedia.org/wiki/File:Barthel_$nombre.png"
  $d.sha256=(Get-FileHash -LiteralPath $ruta -Algorithm SHA256).Hash
  $a=[Drawing.Bitmap]::new($ruta)
  try{
   if($a.Width -ne $d.escala[0] -or $a.Height -ne $d.escala[1]){throw "Comprobar escala de $nombre"}
   $x,$y,$w,$h=$d.caja
   $b=$a.Clone([Drawing.Rectangle]::new($x,$y,$w,$h),$a.PixelFormat)
   $m=[IO.MemoryStream]::new()
   try{
    $b.Save($m,[Drawing.Imaging.ImageFormat]::Png)
    $d.png=[Convert]::ToBase64String($m.ToArray())
   }finally{$m.Dispose();$b.Dispose()}
  }finally{$a.Dispose()}
 }
 ConvertTo-Json -InputObject $datos -Depth 6 | Set-Content -LiteralPath $Muestras -Encoding utf8NoBOM
}
$filas=Get-Content -Raw -LiteralPath $Muestras | ConvertFrom-Json
if($filas.Count -ne 3){throw 'Faltan recortes'}
function EscribirTres([string]$texto,[int]$x,[int]$y,[int]$tam,[string]$color,[string]$peso='Regular',[bool]$centro=$false){
 $tipo=[Drawing.Font]::new('Segoe UI',$tam,[Drawing.FontStyle]$peso,[Drawing.GraphicsUnit]::Pixel)
 $brocha=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 try{
  if($centro){$x-=[int]($g.MeasureString($texto,$tipo).Width/2)}
  $g.DrawString($texto,$tipo,$brocha,$x,$y)
 }finally{$tipo.Dispose();$brocha.Dispose()}
}
$hoja=[Drawing.Bitmap]::new(1420,1610)
$g=[Drawing.Graphics]::FromImage($hoja)
$g.Clear([Drawing.Color]::White)
$g.PixelOffsetMode='Half'
$g.InterpolationMode='NearestNeighbor'
$g.TextRenderingHint='AntiAliasGridFit'
$tinta='#10334b';$gris='#475e72';$ocre='#a94300';$verde='#006864'
$linea=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#bdcfd5'),2)
$indicador=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml($ocre),5)
try{
 EscribirTres 'La barra de 003 antes de 099 en tres copias' 42 18 42 $tinta Bold
 EscribirTres 'El trazo naranja señala la franja examinada en el extremo del grupo anterior a 099. Los calcos no se han retocado.' 45 81 23 $gris
 foreach($i in 0..2){
  $f=$filas[$i]
  $base=140+442*$i
  $g.DrawLine($linea,48,$base,1372,$base)
  $x,$y,$w,$h=$f.caja
  $k=$f.aumento
  $m=[IO.MemoryStream]::new([Convert]::FromBase64String($f.png))
  $b=[Drawing.Bitmap]::new($m)
  try{
   if($b.Width -ne $w -or $b.Height -ne $h){throw 'Dimensiones del recorte distintas de las esperadas'}
   $x1,$x2,$y1,$y2=$f.banda
   $valores=@(foreach($t in 96,128,160,192){
    $ys=@(foreach($v in $y1..$y2){
     foreach($u in $x1..$x2){
      if($b.GetPixel(($u-$x),($v-$y)).R -lt $t){$v;break}
     }
    })
    $ys.Count
   })
   if(($valores -join ',') -ne ($f.control -join ',')){throw "La medición no se reproduce en $($f.id)"}
   [pscustomobject]@{Linea=$f.id;Filas=($y2-$y1+1);R96=$valores[0];R128=$valores[1];R160=$valores[2];R192=$valores[3]}
   EscribirTres $f.id 43 ($base+103) 38 $tinta Bold
   EscribirTres $f.grupos 44 ($base+160) 24 $gris
   EscribirTres "Calco ×$k" 44 ($base+201) 22 $gris
   $izq=795-[int]($w*$k/2)
   $arriba=$base+30+[int]((290-$h*$k)/2)
   $g.DrawImage($b,[Drawing.Rectangle]::new($izq,$arriba,($w*$k),($h*$k)),0,0,$w,$h,[Drawing.GraphicsUnit]::Pixel)
   $g.DrawLine($indicador,($izq+($x1-$x)*$k),($arriba-5),($izq+($x2+1-$x)*$k),($arriba-5))
   $g.DrawLine($indicador,($izq+($x1-$x)*$k),($arriba+$h*$k+3),($izq+($x2+1-$x)*$k),($arriba+$h*$k+3))
   $codigos=$f.codigos -split ' '
   foreach($j in 0..4){
    $u=[int]($izq+($f.ejes[$j]-$x)*$k)
    $tono=if($j -eq 2){$ocre}elseif($j -eq 3){$verde}else{$gris}
    EscribirTres $codigos[$j] $u ($base+330) 25 $tono Bold $true
   }
   EscribirTres $f.observacion 218 ($base+385) 23 $tinta
  }finally{$b.Dispose();$m.Dispose()}
 }
 $g.DrawLine($linea,48,1466,1372,1466)
 EscribirTres 'G indica el grupo según la edición digital. Los tres lugares pertenecen a un mismo pasaje paralelo.' 45 1487 23 $gris
 EscribirTres 'Calcos de T. S. Barthel (1958), vía Wikimedia Commons   ·   Recortes y rótulos de 2026   ·   CC BY-SA 3.0' 45 1542 21 $gris
 if($Destino){$hoja.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)}
}finally{$g.Dispose();$hoja.Dispose();$linea.Dispose();$indicador.Dispose()}
