param(
 [Parameter(Mandatory,Position=0)][string]$Calco,
 [Parameter(Mandatory,Position=1)][string]$Foto,
 [Parameter(Position=2)][string]$Destino
)
# PowerShell 7 en Windows. Ver la ficha del estudio para fuentes y licencia.
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
function AbrirImagen522([string]$ruta,[string]$huella,[int]$ancho,[int]$alto){
 if((Get-FileHash -LiteralPath $ruta -Algorithm SHA256).Hash -ne $huella){
  Write-Warning "La codificación puede variar. Verifique la procedencia de $ruta y las medidas publicadas antes de interpretar la imagen."
 }
 $imagen=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $ruta).Path)
 if($imagen.Width -ne $ancho -or $imagen.Height -ne $alto){
  $imagen.Dispose()
  throw "Resolución incorrecta en $ruta"
 }
 $imagen
}
function Medir522($registro,$umbral){
 # Extremos verticales en dos bandas manuales. Coordenadas inclusivas desde cero.
 $id,$u,$v,$a,$b,$y0,$y1,$y2=$registro
 $alto=$y2+1
 $pie=-1
 $punta=-1
 foreach($j in $y0..$y2){
  foreach($i in $a..$b){
   if($trazo.GetPixel($i,$j).R -lt $umbral){
    $pie=$j
    if($j -lt $alto){$alto=$j}
   }
  }
  if($j -le $y1){
   foreach($i in $u..$v){
    if($trazo.GetPixel($i,$j).R -lt $umbral){$punta=$j}
   }
  }
 }
 if($punta -lt 0 -or $pie -le $alto){throw "No se pudieron medir los contornos de $id"}
 [pscustomobject]@{Grupo=$id;Rmenor=$umbral;Cima=$alto;Punta=$punta;Pie=$pie;
  AltoPx=$pie-$alto+1;DistanciaPx=$pie-$punta;
  Fraccion=[math]::Round(($pie-$punta)/($pie-$alto+1),4)}
}
function Rotular522([string]$s,[int]$x,[int]$y,[int]$tam,[string]$color,[string]$peso='Regular'){
 $font=[Drawing.Font]::new('Segoe UI',$tam,[Drawing.FontStyle]$peso,[Drawing.GraphicsUnit]::Pixel)
 $pincel=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 try{$g.DrawString($s,$font,$pincel,$x,$y)}finally{$font.Dispose();$pincel.Dispose()}
}
function Recorte522($fuente,$x,$y,$w,$h,$k,$izq,$arriba){
 $g.DrawImage($fuente,[Drawing.Rectangle]::new($izq,$arriba,($w*$k),($h*$k)),$x,$y,$w,$h,[Drawing.GraphicsUnit]::Pixel)
}
$g=$salida=$linea=$puntero=$madera=$null
$trazo=AbrirImagen522 $Calco '16EA0F887E90FC5CD69A07225CCB2BF5D7DFFE1ABA9FC5DDE902F3BA4C3CE0A9' 600 460
try{
 $madera=AbrirImagen522 $Foto '25FCE8AC16169BCD2A4713BC28EA12FCDD48EA0558375E56EE3AF93ECEA5725E' 2504 1720
 # Grupo, x de la punta, x del eje y los pies, y inicial, fin de punta, fin de pies.
 # Se excluyen restos del glifo vecino bajo el extremo del arco en Cb11.
 $zonas=@(
  @('Cb13 G1',25,30,4,20,392,422,422),
  @('Cb13 G7',116,123,97,113,392,422,422),
  @('Cb13 G12',200,205,183,198,392,422,422),
  @('Cb11 G14',275,279,258,272,326,344,353),
  @('Cb12 G24',529,532,514,527,358,377,386)
 )
 $resultados=foreach($umbral in 32,64,96,128,160,192,224){
  foreach($zona in $zonas){Medir522 $zona $umbral}
 }
 $base=@($resultados | Where-Object Rmenor -eq 128)
 $resultados
 if(($base.DistanciaPx -join ',') -ne '9,6,11,11,15' -or ($base.AltoPx -join ',') -ne '24,24,25,24,22'){
  throw 'Los contornos del calco difieren de la medición publicada. Revise la versión de la imagen.'
 }
 if(!$Destino){return}
 if(Test-Path -LiteralPath $Destino){throw 'Elegir una ruta nueva para la lámina'}
 $salida=[Drawing.Bitmap]::new(1240,1135)
 $g=[Drawing.Graphics]::FromImage($salida)
 $g.Clear([Drawing.Color]::White)
 $g.TextRenderingHint='AntiAliasGridFit'
 $g.InterpolationMode='NearestNeighbor'
 $g.PixelOffsetMode='Half'
 $tinta='#132D43'
 $gris='#425D70'
 $verde='#006B79'
 $ocre='#AE4C16'
 $linea=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#D3DFE3'),2)
 $puntero=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml($ocre),3)
 Rotular522 'Mamari   /   Tres figuras 522f en la línea Cb13' 39 24 39 $tinta Bold
 Rotular522 'La punta del arco queda más cerca de la base de los pies en la figura central del calco.' 42 87 25 $gris
 $g.DrawLine($linea,44,149,1196,149)
 $cajas=@(@(1,156,246),@(94,526,173),@(178,838,163))
 for($n=0;$n -lt 3;$n++){
  $izq=40+395*$n
  $m=$base[$n]
  $xc,$xf,$yf=$cajas[$n]
  Rotular522 $m.Grupo $izq 174 30 $tinta Bold
  Rotular522 'CALCO   ×8' $izq 229 19 $verde Bold
  Recorte522 $trazo $xc 392 32 32 8 ($izq+18) 269
  $yA=269+8*($m.Punta-392)+4
  $yB=269+8*($m.Pie-392)+4
  $px=$izq+296
  $g.DrawLine($puntero,$px,$yA,$px,$yB)
  $g.DrawLine($puntero,($px-14),$yA,($px+14),$yA)
  $g.DrawLine($puntero,($px-14),$yB,($px+14),$yB)
  Rotular522 "$($m.DistanciaPx) px de separación" $izq 533 25 $ocre Bold
  Rotular522 'FOTOGRAFÍA   ×2' $izq 606 19 $verde Bold
  Recorte522 $madera $xf $yf 150 130 2 $izq 648
 }
 $g.DrawLine($linea,44,943,1196,943)
 Rotular522 'Las distancias se miden en píxeles del calco digital original de 600 × 460, con rojo < 128.' 42 965 23 $tinta
 Rotular522 'La foto permite situar las tres figuras. El grano impide medir cada remate con la misma precisión.' 42 1005 23 $tinta
 Rotular522 'Barthel (1958)   ·   Foto publicada por Chauvet (1935)   ·   Wikimedia Commons   ·   Recortes y lámina CC BY-SA 3.0' 42 1074 19 $gris
 $salida.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)
}finally{
 foreach($recurso in @($g,$salida,$linea,$puntero,$trazo,$madera)){
  if($null -ne $recurso){$recurso.Dispose()}
 }
}
