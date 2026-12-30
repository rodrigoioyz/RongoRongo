param([Parameter(Mandatory=$true)][string]$Foto,[Parameter(Mandatory=$true)][string]$Destino)
$ErrorActionPreference='Stop'
if((Get-FileHash -LiteralPath $Foto -Algorithm SHA256).Hash -ne 'E2D351650D6C41FEF4E305F658DDD99C64C495543CD886EB846B937A54FC7910'){throw 'Se requiere la fotografía de Tahua de 3151 × 1231.'}
if(Test-Path -LiteralPath $Destino){throw 'Elija otro destino para el recorte.'}
Add-Type -AssemblyName System.Drawing
$src=[Drawing.Bitmap]::FromFile((Resolve-Path -LiteralPath $Foto).Path)
try{
 $ventana=[Drawing.Rectangle]::new(1625,857,716,180)
 $recorte=$src.Clone($ventana,[System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
 try{
  $recorte.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone)
  $recorte.Save([IO.Path]::GetFullPath($Destino),[Drawing.Imaging.ImageFormat]::Png)
 }finally{$recorte.Dispose()}
}finally{$src.Dispose()}
