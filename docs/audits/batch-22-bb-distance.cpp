// Independent bounded support search; build g++ -std=c++17 -O3.
// Fixed bitsets store supports; syndromes up to 144 bits. No external solver.
#include <array>
#include <vector>
#include <iostream>
#include <cstdint>
#include <cassert>
using namespace std;
using U=uint64_t;
struct Bits{
 array<U,5> a{};
 void flip(int i){a[i/64]^=U(1)<<(i%64);}
 bool has(int i)const{return (a[i/64]>>(i%64))&1;}
 Bits& operator^=(const Bits&b){for(int i=0;i<5;i++)a[i]^=b.a[i];return *this;}
 bool zero()const{return !(a[0]|a[1]|a[2]|a[3]|a[4]);}
 int low()const{for(int i=0;i<5;i++)if(a[i])return 64*i+__builtin_ctzll(a[i]);return -1;}
 int weight()const{int w=0;for(auto x:a)w+=__builtin_popcountll(x);return w;}
};
using Mono=pair<int,int>;
struct Code{int l,m,d,k; vector<Mono>A,B;};
vector<Code> codes={
 {6,6,6,12,{{3,0},{0,1},{0,2}},{{0,3},{1,0},{2,0}}},
 {15,3,10,8,{{9,0},{0,1},{0,2}},{{0,0},{2,0},{7,0}}},
 {9,6,10,8,{{3,0},{0,1},{0,2}},{{0,3},{1,0},{2,0}}},
 {12,6,12,12,{{3,0},{0,1},{0,2}},{{0,3},{1,0},{2,0}}},
 {12,12,18,12,{{3,0},{0,2},{0,7}},{{0,3},{1,0},{2,0}}},
 {6,6,6,2,{{0,0},{1,0}},{{0,0},{0,1}}}
};
struct Search {
 int n,N,c,W; vector<Bits>col,basis; vector<vector<int>>check; uint64_t nodes=0;
 bool inSpan(Bits v){while(!v.zero()){int i=v.low();if(basis[i].zero())return false;v^=basis[i];}return true;}
 void add(Bits v){while(!v.zero()){int i=v.low();if(basis[i].zero()){basis[i]=v;return;}v^=basis[i];}}
 bool grow(Bits&support,Bits s,int k,bool right){
   ++nodes;
   int g=s.low();
   if(g<0){if(!inSpan(support)){cout<<" witness weight "<<k<<":";for(int q=0;q<n;q++)if(support.has(q))cout<<" "<<q;cout<<endl;return true;}return false;}
   if(k+(s.weight()+c-1)/c>W)return false;
   for(int q:check[g])if((!right||q>=N)&&!support.has(q)){
     support.flip(q);Bits t=s;t^=col[q];
     if(grow(support,t,k+1,right))return true;
     support.flip(q);
   }
   return false;
 }
 bool run(int w){W=w;nodes=0;for(int q:{0,N}){Bits u;u.flip(q);if(grow(u,col[q],1,q==N))return true;}return false;}
 Search(Code a):n(2*a.l*a.m),N(n/2),c(a.A.size()),col(n),basis(n),check(N){
   auto shift=[&](int i,Mono p,int sign){int r=i/a.m,t=i%a.m;return ((r+sign*p.first+a.l)%a.l)*a.m+(t+sign*p.second+a.m)%a.m;};
   vector<Bits> hx(N);
   for(int i=0;i<N;i++){
     Bits z;
     for(auto p:a.A){int q=shift(i,p,1);hx[i].flip(q);col[q].flip(i);check[i].push_back(q);z.flip(N+shift(i,p,-1));}
     for(auto p:a.B){int q=N+shift(i,p,1);hx[i].flip(q);col[q].flip(i);check[i].push_back(q);z.flip(shift(i,p,-1));}
     Bits s;for(int q=0;q<n;q++)if(z.has(q))s^=col[q]; // full columns not filled yet; verify after build below
     add(z);
   }
   int rz=0;for(auto b:basis)if(!b.zero()){++rz;Bits s;for(int q=0;q<n;q++)if(b.has(q))s^=col[q];assert(s.zero());}
   auto stab=basis;basis.assign(n,Bits{});for(auto h:hx)add(h);
   int rx=0;for(auto b:basis)rx+=!b.zero();basis=stab;
   cout<<"n="<<n<<" predicted k="<<n-rx-rz<<" ranks="<<rx<<","<<rz<<endl;assert(n-rx-rz==a.k);
 }
};
int main(){for(auto a:codes){Search s(a);assert(!s.run(a.d-1));cout<<"lower bound radius="<<a.d-1<<" searched nodes="<<s.nodes<<endl;assert(s.run(a.d));cout<<"distance="<<a.d<<" PASS (upper witness found in "<<s.nodes<<" nodes)"<<endl;}}
