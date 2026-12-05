// Exhaustively count malignant location triples (signature multiplicities).
#include <array>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
struct Group{int g,t,m;vector<int>s[2];};
int D[32],L[32];
bool bad(const Group&a,const Group&b,const Group&c,int sec) {
  if(a.s[sec].empty()||b.s[sec].empty()||c.s[sec].empty())return false;
  for(int x:a.s[sec])for(int y:b.s[sec])for(int z:c.s[sec]){
    int e[5]={}; e[a.g]^=x;e[b.g]^=y;e[c.g]^=z;
    if((e[0]|e[1]|e[2]|e[3])>>10)continue;
    int p=D[(e[0]&31)^((e[0]>>5)&31)],q=D[(e[1]&31)^((e[1]>>5)&31)];
    if(sec==0)q^=p;else p^=q;
    p^=e[4]&31;q^=(e[4]>>5)&31;
    p^=(e[2]&31)^D[p^((e[2]>>5)&31)];
    q^=(e[3]&31)^D[q^((e[3]>>5)&31)];
    if(L[p]||L[q])return true;
  }
  return false;
}
int main(){
 for(int i=0;i<32;i++){L[i]=__builtin_popcount((unsigned)i)>2;D[i]=L[i]?i^31:i;}
 int n;cin>>n;vector<Group>G(n);
 for(auto&g:G){cin>>g.g>>g.t>>g.m;for(auto&s:g.s){int k;cin>>k;s.resize(k);for(auto&x:s)cin>>x;}}
 uint64_t total=0,tests=0,coeff[4]={};
 for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){
   auto&a=G[i];auto&b=G[j];auto&c=G[k];
   uint64_t w=uint64_t(a.m)*b.m*c.m;
   if(i==k)w=uint64_t(a.m)*(a.m-1)*(a.m-2)/6;
   else if(i==j)w=uint64_t(a.m)*(a.m-1)*c.m/2;
   else if(j==k)w=uint64_t(b.m)*(b.m-1)*a.m/2;
   if(w==0)continue;
   tests+=w;
   if(bad(a,b,c,0)||bad(a,b,c,1)){total+=w; if((a.t==1||a.t==6)&&(b.t==1||b.t==6)&&(c.t==1||c.t==6))coeff[(a.t==6)+(b.t==6)+(c.t==6)]+=w;}
 }
 cout<<"Contracted coefficients (0..3 CNOTs): ";for(auto x:coeff)cout<<x<<" ";cout<<"\n";
 cout<<"Location triples scanned "<<tests<<"; malignant "<<total<<"\n";
 return 0;
}
