// Evaluación del modelo de escritura mixta para la prueba lingüística B1095.
// Se guardan exclusivamente puntajes del contraste. Los bloques de cuatro son casillas fonológicas.
using System;
using System.IO;
using System.Globalization;
using System.Threading.Tasks;
using V = System.Runtime.Intrinsics.Vector256<double>;
using static System.Runtime.Intrinsics.Vector256;
public class AjusteRiu {
  const int a=40,k=75,m=76,w=19;
  double[] n,e,b,l,ex,jb,je,mat=new double[a*m];
  V[] fr=new V[a*w], rv=new V[a*w], entrada=new V[m*w], salida=new V[m*w], ei=new V[m*w], es=new V[m*w];
  int[] ocupado=new int[m],pos=new int[a],opt=new int[a],comienzos;
  int semilla;
  static double[] take(BinaryReader f,int count) {
    var x=new double[count];f.BaseStream.ReadExactly(System.Runtime.InteropServices.MemoryMarshal.AsBytes(x.AsSpan()));return x;
  }
  public AjusteRiu(BinaryReader f) {
    n=take(f,a*a);e=take(f,a*a);b=take(f,m*m);l=take(f,a*m);
    semilla=f.ReadInt32(); comienzos=new int[8*a];
    for(int i=0;i<8*a;i++) comienzos[i]=f.ReadByte();
    ex=new double[m*m];jb=new double[m*m];je=new double[m*m];
    for(int i=0;i<b.Length;i++)ex[i]=1-Math.Exp(b[i]);
    for(int x=0;x<m;x++) for(int y=0;y<m;y++){
      jb[x*m+y]=b[x*m+y]+b[y*m+x]-b[x*m+x]-b[y*m+y];
      je[x*m+y]=ex[x*m+y]+ex[y*m+x]-ex[x*m+x]-ex[y*m+y];
    }
    for(int x=0;x<m;x++)for(int t=0;t<w;t++){
      int y=t*4,r=x*w+t;
      entrada[r]=Create(b[y*m+x],b[(y+1)*m+x],b[(y+2)*m+x],b[(y+3)*m+x]);
      salida[r]=Create(b.AsSpan(x*m+y,4));
      ei[r]=Create(ex[y*m+x],ex[(y+1)*m+x],ex[(y+2)*m+x],ex[(y+3)*m+x]);
      es[r]=Create(ex.AsSpan(x*m+y,4));
    }
    for(int i=0;i<a;i++)for(int y=0;y<m;y++)
      mat[i*m+y]=l[i*m+y]+n[i*a+i]*b[y*m+y]+e[i*a+i]*ex[y*m+y];
    System.Runtime.InteropServices.MemoryMarshal.Cast<double,V>(mat.AsSpan()).CopyTo(fr);
  }
  // Al cambiar la asignación de j, solo cambia su contribución en las otras filas.
  void contrib(int j,int anterior,int nuevo){
    if(anterior==nuevo)return;
    Span<V> delta=stackalloc V[4*w];
    for(int s=0;s<w;s++){
      int u=nuevo*w+s,v=anterior*w+s;
      delta[s]=entrada[u]-entrada[v];delta[w+s]=salida[u]-salida[v];
      delta[2*w+s]=ei[u]-ei[v];delta[3*w+s]=es[u]-es[v];
    }
    V[] z=rv;
    for(int i=0;i<a;i++) if(i!=j) {
      int ij=i*a+j,ji=j*a+i;
      var ca=Create(n[ij]);var cb=Create(n[ji]);var cc=Create(e[ij]);var cd=Create(e[ji]);
      int h=i*w;
      if(n[ij]==0 && n[ji]==0){
        for(int s=0;s<w;s++) z[h+s]+=(cc*delta[2*w+s]+cd*delta[3*w+s]);
      }else{
        for(int s=0;s<w;s++) z[h+s]+=(ca*delta[s]+cb*delta[w+s])+(cc*delta[2*w+s]+cd*delta[3*w+s]);
      }
    }
  }
  double score(){
    double r=0;
    for(int i=0;i<a;i++) {
      int x=pos[i];r+=l[i*m+x];
      for(int j=0;j<a;j++){
        int h=x*m+pos[j];r+=n[i*a+j]*b[h]+e[i*a+j]*ex[h];
      }
    }
    return r;
  }
  double ajustar(bool test){
    Array.Fill(ocupado,-1);Array.Copy(fr,rv,fr.Length);
    for(int i=0;i<a;i++) if(pos[i]!=k){
      if(ocupado[pos[i]]!=-1)throw new Exception("casilla repetida");
      ocupado[pos[i]]=i;contrib(i,k,pos[i]);
    }
    var R=System.Runtime.InteropServices.MemoryMarshal.Cast<V,double>(rv.AsSpan());
    double sIni=test?score():0;
    for(int t=0;t<400;t++){
      int bi=-1,by=-1; double best=1e-7;
      for(int i=0;i<a;i++){
        int x=pos[i],h=i*m;double prev=R[h+x];
        for(int y=0;y<m;y++){
          int j=ocupado[y];if(x==y || (j>=0 && j<i && x!=k))continue;
          double d=R[h+y]-prev;
          if(j>=0)d+=R[j*m+x]-R[j*m+y]+(n[i*a+j]+n[j*a+i])*jb[x*m+y]+(e[i*a+j]+e[j*a+i])*je[x*m+y];
          if(d>best){best=d;bi=i;by=y;}
        }
      }
      if(bi<0)break;
      int old=pos[bi],otro=ocupado[by];contrib(bi,old,by);pos[bi]=by;
      if(otro>=0){contrib(otro,by,old);pos[otro]=old;}
      if(old!=k)ocupado[old]=otro;
      if(by!=k)ocupado[by]=bi;
      if(test){double exact=score();if(Math.Abs(exact-sIni-best)>1e-6)throw new Exception("diferencia de puntuación");sIni=exact;}
    }
    return score();
  }
  public double[] ejecutar(int iter,bool test){
    var rng=new Random(semilla);double mejor=double.NegativeInfinity;
    double[] registro=new double[4];
    for(int t=-8;t<iter;t++){
      if(t<0)Array.Copy(comienzos,(8+t)*a,pos,0,a);
      else{
        Array.Copy(opt,pos,a);int v=rng.Next(2,26);
        for(int u=0;u<v;u++){
          int i=rng.Next(a),y=Math.Min(k,rng.Next(a+k));
          if(y<k)for(int j=0;j<a;j++)if(pos[j]==y)pos[j]=pos[i];
          pos[i]=y;
        }
      }
      double s=ajustar(test && t<1);
      if(s>mejor+1e-9){mejor=s;Array.Copy(pos,opt,a);}
      if(t==-1)registro[0]=mejor;
      if(t==31)registro[1]=mejor;
      if(t==127)registro[2]=mejor;
    }
    registro[3]=mejor;return registro;
  }
  public static void Procesar(string folder,int iter,int workers,int maximo){
    if(!BitConverter.IsLittleEndian || iter<128)throw new Exception("formato o presupuesto");
    using var fin=new BinaryReader(File.OpenRead(Path.Combine(folder,"ajustes.bin")));
    int n=fin.ReadInt32(); if(maximo>0)n=Math.Min(maximo,n);
    var reloj=System.Diagnostics.Stopwatch.StartNew();
    using var salida=new StreamWriter(Path.Combine(folder,maximo>0?"muestra.tsv":"puntos.tsv"));
    for(int o=0;o<n;o+=120){
      int c=Math.Min(n-o,120);var data=new AjusteRiu[c];var rows=new string[c];
      for(int j=0;j<c;j++)data[j]=new AjusteRiu(fin);
      Parallel.For(0,c,new ParallelOptions{MaxDegreeOfParallelism=workers},j=>{
        var r=data[j].ejecutar(iter,o==0 && j%10==0);
        rows[j]=string.Join("\t",Array.ConvertAll(r,x=>x.ToString("R",CultureInfo.InvariantCulture)));
      });
      foreach(string s in rows)salida.WriteLine(s);salida.Flush();
      if(o%600==0 || o+c==n)Console.WriteLine("{0}/{1}, {2:F1} s",o+c,n,reloj.Elapsed.TotalSeconds);
    }
    if(maximo<1 && fin.BaseStream.Position!=fin.BaseStream.Length)throw new Exception("registros sobrantes");
  }
}
