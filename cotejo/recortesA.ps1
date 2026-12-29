param([Parameter(Mandatory)][string]$Directorio,[Parameter(Mandatory)][string]$Salida)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
# Sin interpolar ni volver a comprimir a JPEG. Para Aa6 recortar y luego girar.
if(Test-Path -LiteralPath $Salida){throw 'Usar una carpeta de salida nueva'}
$destino=(New-Item -ItemType Directory -Path $Salida).FullName
$entradas=@(
 @('right','0796157E271EA6FAD96EF6361A8844E9F22D2FC4CC22F12DD9DF8FBC7FC449C1',@(
   @('Aa1',400,934,480,128,0),@('Aa8',2170,86,417,148,180)
 )),
 @('center','F0265A30650A7C6BB969D5E52DA567895B96F4F1CF6DC41059F344830CD3514F',@(
   @('Aa6-53',375,380,460,190,180),@('Aa7-34',280,213,478,181,0)
 )),
 @('left','E3D5B5E727C35F71155691A7AAD87E67753DFBB2C75033C374110BC51BB375DA',@(
   @('Aa6-66',1810,315,430,180,180),@('Aa7-22',2110,155,500,175,0),@('Aa7-34bis',3130,151,294,177,0),@('Aa6-88',0,294,298,190,180)
 ))
)
foreach($e in $entradas){
 $lado,$sha,$recortes=$e
 $ruta=Join-Path $Directorio "Rongorongo_A-a_Tahua_$lado.jpg"
 if($lado -eq 'left' -and !(Test-Path -LiteralPath $ruta)){$ruta=Join-Path $Directorio 'a-a-tahua-left.jpg'}
 if((Get-FileHash -LiteralPath $ruta).Hash -ne $sha){throw "Revisar copia de $lado"}
 $imagen=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $ruta).Path)
 try{
  foreach($recorte in $recortes){
   $id,$x,$y,$w,$h,$giro=$recorte
   $pieza=$imagen.Clone([Drawing.Rectangle]::new($x,$y,$w,$h),[Drawing.Imaging.PixelFormat]::Format24bppRgb)
   if($giro){$pieza.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone)}
   $pieza.Save((Join-Path $destino "$id.png"),[Drawing.Imaging.ImageFormat]::Png)
   $pieza.Dispose()
  }
 }finally{$imagen.Dispose()}
}
