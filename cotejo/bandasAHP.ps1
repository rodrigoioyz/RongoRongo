param([Parameter(Mandatory)][string]$Aa,[Parameter(Mandatory)][string]$Hv,[Parameter(Mandatory)][string]$CalcoP,[Parameter(Mandatory)][string]$Destino)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
if(Test-Path -LiteralPath $Destino){throw 'Escoger una salida nueva'}
$entradas=@(
 @($Aa,'C2EAD84201B63B04A62C0A2D2EE490D52C28DB360426F5A78E4A7F8A1C602C02',@(
  @('Aa1',63,384,1641,1667,8,30),@('Aa1',65,384,1698,1729,7,31),
  @('Aa6',53,386,1342,1370,251,35),@('Aa6',66,386,1734,1761,251,33)
 )),
 @($Hv,'4A23CCDA655BFF37ADDD4A790F6B2803C04ACEE398AD28E9FABB8FF0F8EAC461',@(
  @('Hv6',18,384,332,347,135,19),@('Hv10',42,384,513,527,238,19)
 )),
 @($CalcoP,'001542D2E7019860E4F59675E6A675CB3A2F41F89D42EAE8CB44B1A5B2D63DCF',@(
  @('Pv7',60,386,869,855,146,19),@('Pv7',62,386,895,906,146,18),
  @('Pv11',47,384,661,672,241,17),@('Pv11',53,384,748,757,241,17)
 ))
)
$bandas=foreach($e in $entradas){
 $archivo,$suma,$puntos=$e
 if((Get-FileHash -LiteralPath $archivo).Hash -ne $suma){throw "Revisar $archivo"}
 $src=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $archivo).Path)
 try{
  foreach($p in $puntos){
   $id,$n,$c,$x,$v,$y,$h=$p
   $lado=[Math]::Sign($v-$x)
   $fin=[Math]::Abs($v-$x)-2
   $inicio=[int][Math]::Min(4,[Math]::Floor($h*0.25+0.5)-1)
   $ultimo=[int][Math]::Max(13,[Math]::Floor($h*0.4+0.5)+1)
   $filas=foreach($j in $inicio..$ultimo){
     $muestras=foreach($i in 2..$fin){$src.GetPixel(($x+$lado*$i),($y+$j)).R}
     [Convert]::ToHexString([byte[]]$muestras)
   }
   [ordered]@{I=$id;G=$n;c=$c;x=$x;v=$v;y=$y;H=$h;D=$fin+2;inicio=$inicio;fin=$fin;filas=$filas}
  }
 }finally{$src.Dispose()}
}
$bandas | ConvertTo-Json -Depth 4 -Compress | Set-Content -Encoding utf8NoBOM $Destino
