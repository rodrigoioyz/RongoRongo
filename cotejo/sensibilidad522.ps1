param([Parameter(Mandatory,Position=0)][string]$Calco,
 [Parameter(Mandatory,Position=1)][string]$Foto)
# Comparar el contorno seleccionado con las columnas vecinas. R < 128.
$null=. "$PSScriptRoot/lamina522.ps1" $Calco $Foto
$trazo=AbrirImagen522 $Calco '16EA0F887E90FC5CD69A07225CCB2BF5D7DFFE1ABA9FC5DDE902F3BA4C3CE0A9' 600 460
try{
 foreach($d in -1,0,1){
  foreach($zona in $zonas){
   $copia=$zona.Clone()
   foreach($i in 1..4){$copia[$i]+=$d}
   $r=Medir522 $copia 128
   [pscustomobject]@{Grupo=$r.Grupo;Desplazamiento=$d;DistanciaPx=$r.DistanciaPx;AltoPx=$r.AltoPx;Fraccion=$r.Fraccion}
  }
 }
}finally{$trazo.Dispose()}
