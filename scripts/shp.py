import struct
def read_dbf(path):
    with open(path,'rb') as f:
        hdr=f.read(32); n=struct.unpack('<I',hdr[4:8])[0]; hl=struct.unpack('<H',hdr[8:10])[0]; rl=struct.unpack('<H',hdr[10:12])[0]
        fields=[]
        while True:
            b=f.read(32)
            if b[0]==0x0D: break
            name=b[:11].split(b'\x00')[0].decode('latin1'); typ=chr(b[11]); ln=b[16]
            fields.append((name,typ,ln))
        f.seek(hl); rows=[]
        for i in range(n):
            r=f.read(rl); pos=1; d={}
            for name,typ,ln in fields:
                v=r[pos:pos+ln].decode('utf-8','replace').strip(); pos+=ln
                d[name]=v
            rows.append(d)
    return fields,rows
def read_shp(path):
    out=[]
    with open(path,'rb') as f:
        f.seek(100)
        while True:
            h=f.read(8)
            if len(h)<8: break
            num,clen=struct.unpack('>2i',h); body=f.read(clen*2)
            st=struct.unpack('<i',body[:4])[0]
            if st==0: out.append(None); continue
            bbox=struct.unpack('<4d',body[4:36]); np_,npt=struct.unpack('<2i',body[36:44])
            parts=list(struct.unpack('<%di'%np_,body[44:44+4*np_])); o=44+4*np_
            pts=[struct.unpack('<2d',body[o+16*i:o+16*i+16]) for i in range(npt)]
            rings=[pts[parts[i]:(parts[i+1] if i+1<np_ else npt)] for i in range(np_)]
            out.append({'bbox':bbox,'rings':rings})
    return out
