param([string]$H='h.jpg',[string]$T='hv.jpg',[string]$G='thu.jpg')
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
function Obtener-PerfilHv6([string]$Ruta,[int]$Centro,[int]$Semialto,[string]$Esperada){
  if((Get-FileHash -LiteralPath $Ruta -Algorithm SHA256).Hash -ne $Esperada){throw "Archivo distinto: $Ruta"}
  $i=[Drawing.Bitmap]::FromFile((Resolve-Path -LiteralPath $Ruta).Path)
  try{
    $v=@()
    for($x=0;$x -lt $i.Width;$x++){
      $m=0
      for($y=$Centro-$Semialto;$y -le $Centro+$Semialto;$y++){
        $m+=$i.GetPixel($x,$y).R
      }
      $v+=$m
    }
    $v
  }finally{$i.Dispose()}
}
$Huella='8780486C271EE527BDC3425792392D3C305B6E7BDC510140A14639DF890A65E2'
[ordered]@{
   'T'=Obtener-PerfilHv6 $T 144 7 '0B99DC125ED0482E42E671CC106ED74EEB26F34D35E95F2E5EBAE51CE39A59F7'
   'H'=Obtener-PerfilHv6 $H 248 8 $Huella
   'H1'=Obtener-PerfilHv6 $H 245 7 $Huella
   'H2'=Obtener-PerfilHv6 $H 251 7 $Huella
   'G'=Obtener-PerfilHv6 $G 132 6 '29281A3CB6DAAA322925933FF32C7D58EC62A7508EBDC46142F721B548656AD3'
}|ConvertTo-Json -Depth 5 -Compress
