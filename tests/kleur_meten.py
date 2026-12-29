import sys,glob,numpy as np
from PIL import Image
def lab(a):
    a=a/255.; a=np.where(a>.04045,((a+.055)/1.055)**2.4,a/12.92)
    x=a@np.array([[.4124,.3576,.1805],[.2126,.7152,.0722],[.0193,.1192,.9505]]).T/np.array([.95047,1,1.08883])
    f=np.where(x>.008856,np.cbrt(x),7.787*x+16/116)
    return np.stack([116*f[...,1]-16,500*(f[...,0]-f[...,1]),200*(f[...,1]-f[...,2])],-1)
def soort(L):
    c=np.hypot(L[...,1],L[...,2]); pa=(L[...,2]<2)&(c>14); hu=(L[...,2]>=6)&(c>14); return hu,pa
if __name__=='__main__':
    for f in sys.argv[1:]:
        L=lab(np.asarray(Image.open(f).convert('RGB')).astype(float)); h,p=soort(L)
        g=lambda m:' '.join('%6.1f'%v for v in np.median(L[m],0)) if m.sum()>200 else '-'
        print('%-30s huid %s | paars %s'%(f.split('/')[-1],g(h),g(p)))
