param([string]$Origen,[string]$Salida)
# B103. https://commons.wikimedia.org/wiki/File:Rongorongo_I_Santiago_Staff_(section).jpg
if ((Get-FileHash -LiteralPath $Origen -Algorithm SHA256).Hash -ne '60D4C5D2B8E19FBA12F9A44AEBEB4D46B8C529564976B8FA40003EAFA00FD0C5') { throw 'Revise el archivo original' }
Add-Type -AssemblyName System.Drawing
$a=[Drawing.Bitmap]::FromFile($Origen)
$b=[Drawing.Bitmap]::new(1200,212)
$g=[Drawing.Graphics]::FromImage($b)
try{
 $g.Clear([Drawing.Color]::White)
 $g.InterpolationMode='HighQualityBicubic'
 $g.TranslateTransform(600,99)
 $g.RotateTransform(204)
 $g.ScaleTransform(2,2)
 $g.DrawImage($a,[Drawing.Rectangle]::new(-293,-140,586,438),[Drawing.Rectangle]::new(0,0,586,438),[Drawing.GraphicsUnit]::Pixel)
 $b.Save($Salida,[Drawing.Imaging.ImageFormat]::Png)
}finally{$g.Dispose();$b.Dispose();$a.Dispose()}