param([Parameter(Mandatory,Position=0)][string]$Recto,[Parameter(Mandatory,Position=1)][string]$Verso)
# Control de Keiti. Las bandas verticales se cortan antes del brazo del mismo lado.
# Los dos últimos casos se miden hacia la izquierda. Registro de Barthel con letras.
Add-Type -AssemblyName System.Drawing
$ErrorActionPreference='Stop'
$r=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $Recto).Path)
$v=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $Verso).Path)
try{
 if($r.Width -ne 985 -or $r.Height -ne 333 -or $v.Width -ne 936 -or $v.Height -ne 298){throw 'Revisar escalas'}
 foreach($z in @(
  @('Ev2 G3','522f',$v,75,78,62,74,36,50,70),
  @('Ev4 G33','522f',$v,713,716,697,712,111,127,146),
  @('Ev8 G19','522f',$v,388,391,370,387,260,278,297),
  @('Ev4 G20','522fy',$v,351,354,355,368,111,128,146),
  @('Er4 G37','526y',$r,819,822,823,832,108,126,146)
 )){
  $id,$forma,$img,$u,$w,$a,$b,$y0,$y1,$y2=$z
  $alto=$y2+1
  $pie=-1
  $punta=-1
  foreach($j in $y0..$y2){
   foreach($i in $a..$b){
    if($img.GetPixel($i,$j).R -lt 128){
     $pie=$j
     if($j -lt $alto){$alto=$j}
    }
   }
   if($j -le $y1){
    foreach($i in $u..$w){
     if($img.GetPixel($i,$j).R -lt 128){$punta=$j}
    }
   }
  }
  [pscustomobject]@{Grupo=$id;Codigo=$forma;Cima=$alto;Punta=$punta;Pie=$pie;
   AltoPx=$pie-$alto+1;DistanciaPx=$pie-$punta;
   Fraccion=[math]::Round(($pie-$punta)/($pie-$alto+1),4)}
 }
}finally{$r.Dispose();$v.Dispose()}
