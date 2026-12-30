param([string]$file,[string]$target)
$ErrorActionPreference='Stop'
if((Get-FileHash -LiteralPath $file).Hash -ne 'A25F4C8AD1EB6B1BD68572B49AA87424A7EFF485DA983FC6AF103C4AD530C0F8'){throw 'Comprobar foto de P'}
if(Test-Path -LiteralPath $target){throw 'Elegir un destino nuevo'}
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing.Common,System.Drawing.Primitives,System.Drawing,System.Private.Windows.Core,System.Private.Windows.GdiPlus -TypeDefinition @'
using System;
using System.Drawing;
public class LecturaDeTrama {
public static void Ver(string file, string target) {
 using(var im=new Bitmap(file)) using(var outp=new Bitmap(im.Width,im.Height)) {
 int w=im.Width,h=im.Height;
 double[,] p=new double[w,h], r=new double[w,h];
 for(int x=0;x<w;x++)for(int y=0;y<h;y++)p[x,y]=im.GetPixel(x,y).R;
 int[] coef={1,4,6,4,1};
 for(int x=2;x<w-2;x++)for(int y=2;y<h-2;y++)
 for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)r[x,y]+=coef[i+2]*coef[j+2]*p[x+i,y+j]/256.0;
 for(int x=10;x<w-10;x++)for(int y=10;y<h-10;y++){
 double s=0;
 for(int i=-8;i<=8;i+=2)for(int j=-8;j<=8;j+=2)s+=r[x+i,y+j]/81;
 int c=(int)Math.Max(0,Math.Min(255,150+5*(r[x,y]-s)));
 outp.SetPixel(x,y,Color.FromArgb(c,c,c));
 }
 outp.Save(target,System.Drawing.Imaging.ImageFormat.Png);
 }
}
}
'@
[LecturaDeTrama]::Ver((Resolve-Path $file).Path,(Join-Path (Get-Location) $target))

