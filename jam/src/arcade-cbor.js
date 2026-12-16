// Match the Psy compiler's definite-length CBOR records in Rust field order.
// Only used on locally generated structures, never on community-provided code.
const fields=new Map()
const encoder=new TextEncoder()
export function encodeCircuit(circuit){
  const bytes=[]
  function field(type,n){
    if(!Number.isSafeInteger(n)||n<0)throw Error('Invalid circuit constant.')
    const h=type<<5
    if(n<24)return bytes.push(h+n)
    const size=n<=255?1:n<=65535?2:n<=4294967295?4:8
    bytes.push(h+(size===1?24:size===2?25:size===4?26:27))
    for(let s=size-1;s>=0;s--)bytes.push(Math.floor(n/256**s)&255)
  }
  function encode(value){
    if(typeof value==='number')return field(0,value)
    if(typeof value==='string'){
      let b=fields.get(value)
      if(!b){b=encoder.encode(value);if(fields.size<128)fields.set(value,b)}
      field(3,b.length)
      bytes.push(...b)
    }else if(Array.isArray(value)){
      field(4,value.length)
      for(const v of value)encode(v)
    }else if(value && typeof value==='object'){
      const names=Object.keys(value)
      field(5,names.length)
      for(const name of names){encode(name);encode(value[name])}
    }else throw Error('Bad compiler record.')
  }
  encode(circuit)
  return Uint8Array.from(bytes)
}
