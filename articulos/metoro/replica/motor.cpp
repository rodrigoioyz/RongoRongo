// Acelerador opcional para la función efecto. Especializado al corpus de Metoro, 2 ediciones.
// El sorteo se mantiene en NumPy. Compilar sin fast-math. No requiere bibliotecas externas.
#include <vector>
#include <cmath>
#include <algorithm>
#include <array>
#include <map>
#include <stdexcept>
using namespace std;
#ifdef _WIN32
#define PUBLIC extern "C" __declspec(dllexport)
#else
#define PUBLIC extern "C"
#endif
const int W=736,C=781;
using V=vector<int>;
struct Fila { int T; vector<V> g,s; V id,al; vector<V> palabras; };
struct Peso {int c; double p;};
struct Ocur {int f,k;};
struct Candidato {int idx; double p;};
static void exigir(bool b){if(!b)throw runtime_error("entrada");}
static vector<V> leer(const int*& src,int lim){
 int n=*src++; exigir(n>0&&n<2000);
 vector<V> v(n);
 for(auto &a:v){int m=*src++;exigir(m>=0&&m<500);
 for(int j=0;j<m;j++){int t=*src++;exigir(t>=0&&t<lim);a.push_back(t);}}
 return v;
}
static double emp(double x){return nearbyint(x*1e9);}
PUBLIC int efecto_cpp(const int* datos,const double* idf,int* ruta,double* salida){
 try{
 const int n=*datos++;exigir(n==83);
 vector<Fila> f(n);
 map<V,int> ids; vector<vector<Ocur>> apariciones;
 for(auto &r:f){r.T=*datos++;exigir(r.T>=0&&r.T<4);r.g=leer(datos,C);r.s=leer(datos,W);
   r.palabras.resize(r.g.size());r.al.resize(r.s.size());
   for(auto &g:r.g){int k=(int)ids.size();r.id.push_back(ids.emplace(g,k).first->second);}}
 apariciones.resize(ids.size());
 vector<vector<unsigned char>> vec(4,vector<unsigned char>(C*W));
 for(int t=0;t<4;t++){
   V freq(W),norm(C),orden,ind(1,0);int N=0;
   vector<Candidato> can;can.reserve(220000);
   V activo(C*W);V usados;
   for(auto &r:f)if(r.T!=t){
     int a=(int)r.s.size(),m=(int)r.g.size();
     for(int j=0;j<a;j++){
       vector<Peso> pos;
       for(int k=0;k<m;k++){
         double d=((k+.5)/m-(j+.5)/a)*a;
         if(fabs(d)<5)for(int c:r.g[k])pos.push_back({c,exp(-0.125*(d*d))});
       }
       for(int w:r.s[j]){
         if(freq[w]++==0)orden.push_back(w);N++;
         for(auto z:pos){int h=z.c*W+w;
           if(!activo[h]){activo[h]=1;usados.push_back(h);norm[z.c]=1;}
           can.push_back({h,z.p});}
         ind.push_back((int)can.size());
       }
     }
   }
   vector<double> prob(C*W),cuenta(C*W),p(can.size());
   for(int x:usados)prob[x]=1.;
   for(int iter=0;iter<5;iter++){
     for(int x:usados)cuenta[x]=0;
     for(int j=0;j<N;j++){
       double suma=0;
       for(int k=ind[j];k<ind[j+1];k++){auto z=can[k];suma+=p[k]=z.p*prob[z.idx];}
       if(suma>0)for(int k=ind[j];k<ind[j+1];k++)cuenta[can[k].idx]+=p[k]/suma;
     }
     for(int c=0;c<C;c++)if(norm[c]){
       double suma=0;int off=c*W;
       for(int w:orden)suma+=cuenta[off+w];
       if(suma>0)for(int w:orden)prob[off+w]=cuenta[off+w]/suma;
     }
   }
   vector<double> b(W);for(int w=0;w<W;w++)b[w]=freq[w]?double(freq[w])/N:2e-5;
   for(int x:usados)vec[t][x]=(prob[x]>.01&&prob[x]/b[x%W]>2);
   for(auto &r:f)if(r.T==t){
     int a=(int)r.s.size(),m=(int)r.g.size();V paso(a*m);
     vector<double> antes(m,-1e9),ahora(m);
     const double pen[4]={.7,0.,1.,2.};
     for(int j=0;j<a;j++){
       for(int k=0;k<m;k++){
         double mejor=-1e9;int d0=0;
         if(j==0){ if(k>=3){ahora[k]=-1e9;continue;} mejor=-k;}
         else{
           double red=-1e30;
           for(int d=0;d<4;d++){
             double v=(d<=k?antes[k-d]:-1e9)-pen[d];
             if(d==0||v>mejor)mejor=v;
             if(emp(v)>red){red=emp(v);d0=d;}
           }
         }
         double s=0;
         if(!r.g[k].empty())for(int w:r.s[j]){
           double valor=0;
           for(int c:r.g[k])valor+=norm[c]? .7*prob[c*W+w]+(1.-.7)*b[w] : b[w];
           s+=log(valor/r.g[k].size()/b[w]);
         }
         ahora[k]=s+mejor;paso[j*m+k]=d0;
       }antes.swap(ahora);
     }
     int k=0;double mx=-1e30;
     for(int i=0;i<m;i++){double x=emp(antes[i]-.5*(m-1-i));if(x>mx){k=i;mx=x;}}
     for(int j=a-1;j>=0;j--){r.al[j]=k;k-=paso[j*m+k];}
   }
 }
 int ix=0;
 for(int i=0;i<n;i++){
   auto &r=f[i]; V usado(r.g.size());
   for(int j=0;j<(int)r.s.size();j++){int k=r.al[j];ruta[ix++]=k;
     if(!usado[k]&&!r.g[k].empty())apariciones[r.id[k]].push_back({i,k});
     usado[k]=1;auto &v=r.palabras[k];v.insert(v.end(),r.s[j].begin(),r.s[j].end());
   }
   for(auto &v:r.palabras){sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());}
 }
 // 3 conjuntos (total, AB y CE), 2 versiones, 3 clases de coincidencias, suma y n.
 fill(salida,salida+36,0.);
 for(auto &lst:apariciones)for(int a=0;a<(int)lst.size();a++)for(int h=a+1;h<(int)lst.size();h++){
   auto u=lst[a],v=lst[h];if(u.f==v.f)continue;
   auto &A=f[u.f],&B=f[v.f];int i=u.k,j=v.k;
   int m=(int)A.g.size(),l=(int)B.g.size();
   if(i==0||j==0||i+1>=m||j+1>=l)continue;
   int tramo=1,pares=0;
   for(int d:{-1,1}){
     if(!A.g[i+d].empty()&&A.id[i+d]==B.id[j+d])pares++;
     for(int x=i+d,y=j+d;x>=0&&y>=0&&x<m&&y<l&&A.id[x]==B.id[y];x+=d,y+=d)tramo++;
   }
   if(tramo>3)continue;
   auto &x=A.palabras[i],&y=B.palabras[j];
   auto quitar=[&](int w){for(int d:{-1,1}){
     for(int c:A.g[i+d])if(vec[A.T][c*W+w])return true;
     for(int c:B.g[j+d])if(vec[B.T][c*W+w])return true;}return false;};
   double sx[2]={},sy[2]={},xy[2]={};int p=0,q=0;
   while(p<(int)x.size()||q<(int)y.size()){
     int a1=p<(int)x.size()?x[p]:W, b1=q<(int)y.size()?y[q]:W,w=min(a1,b1);
     double z=idf[w]*idf[w];int limite=quitar(w)?1:2;
     for(int s=0;s<limite;s++){if(a1==w)sx[s]+=z;if(b1==w)sy[s]+=z;if(a1==b1)xy[s]+=z;}
     if(a1==w)p++;if(b1==w)q++;
   }
   for(int s=0;s<2;s++){
     if(s&&(!sx[s]||!sy[s]))continue;
     double r=(sx[s]&&sy[s])?xy[s]/sqrt(sx[s]*sy[s]):0.;
     int k=s*6+pares*2;salida[k]+=r;salida[k+1]++;
     if(A.T/2==B.T/2){k+=12*(1+A.T/2);salida[k]+=r;salida[k+1]++;}
   }
 }
 return 0;
 }catch(...){return 1;}
}
