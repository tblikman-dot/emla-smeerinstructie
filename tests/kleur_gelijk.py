# Trekt huid en paars naar een vast doel (mediaan L,a,b). Vorm, reliëf en uitsnede blijven gelijk.
import sys,numpy as np
from PIL import Image, ImageFilter
from kleur_meten import lab,soort
HUID=np.array([72.5,25.5,37.0]); PAARS=np.array([60.0,50.0,-24.0])
def rgb(L):
    fy=(L[...,0]+16)/116; f=np.stack([fy+L[...,1]/500,fy,fy-L[...,2]/200],-1)
    x=np.where(f>6/29,f**3,(f-16/116)/7.787)*np.array([.95047,1,1.08883])
    r=np.clip(x@np.array([[3.2406,-1.5372,-.4986],[-.9689,1.8758,.0415],[.0557,-.2040,1.0570]]).T,0,1)
    return np.clip(np.where(r>.0031308,1.055*r**(1/2.4)-.055,12.92*r)*255,0,255).round().astype('uint8')
def glad(m,r): return np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(r))).astype(float)/255
def doe(inn,uit):
    im=Image.open(inn).convert('RGB'); L=lab(np.asarray(im).astype(float)); h,p=soort(L)
    mh,mp=np.median(L[h],0),np.median(L[p],0)
    C=np.hypot(L[...,1],L[...,2]); lichaam=np.clip(C/14,0,1)        # wit en schaduw blijven wit
    ph=glad(p,1.2); hh=glad(h,1.2); t=ph+hh+1e-6; wp=(ph/t)[...,None]; w=lichaam[...,None]
    ks=np.clip(np.hypot(*HUID[1:])/np.hypot(*mh[1:]),.8,1.25)
    kp=np.clip(np.hypot(*PAARS[1:])/np.hypot(*mp[1:]),.7,1.5)
    def naar(m,d,k):
        o=L.copy(); o[...,0]+=d[0]-m[0]; o[...,1:]=d[1:]+(L[...,1:]-m[1:])*k; return o
    n=naar(mh,HUID,ks)*(1-wp)+naar(mp,PAARS,kp)*wp
    n=L+(n-L)*w
    Image.fromarray(rgb(n)).save(uit,quality=88,method=6)
if __name__=='__main__':
    for f in sys.argv[2:]: doe(f,sys.argv[1]+'/'+f.split('/')[-1])
