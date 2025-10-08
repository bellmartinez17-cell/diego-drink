import React, { useState } from "react";
const PRODUCTS = {"gaseosas":[{"id":1,"title":"Coca-Cola 2.25L","price":4500,"desc":"Gaseosa clásica 2.25 litros"},{"id":2,"title":"Sprite 1.5L","price":3200,"desc":"Lima-limón refrescante"},{"id":3,"title":"Pepsi 2.25L","price":4200,"desc":"Sabor original"},{"id":4,"title":"Fanta 1.5L","price":3000,"desc":"Naranja burbujeante"},{"id":5,"title":"7Up 1.5L","price":3100,"desc":"Ligera y fresca"},{"id":6,"title":"Gaseosa zero 2L","price":3800,"desc":"Sin azúcar"},{"id":7,"title":"Gaseosa sabor cola 500ml","price":1200,"desc":"Formato personal"},{"id":8,"title":"Gaseosa variedad pack x6 500ml","price":7000,"desc":"Pack surtido x6"}],"alcohol":[{"id":11,"title":"Cerveza Quilmes 1L","price":5500,"desc":"Cerveza rubia fría"},{"id":12,"title":"Vino Malbec 750ml","price":25999,"desc":"Malbec argentino"},{"id":13,"title":"Vodka 750ml","price":34999,"desc":"Vodka puro"},{"id":14,"title":"Whisky blended 750ml","price":89999,"desc":"Blended premium"},{"id":15,"title":"Cerveza IPA 473ml","price":6999,"desc":"IPA artesanal"},{"id":16,"title":"Vino Tinto reserva 1L","price":29999,"desc":"Reserva limitada"},{"id":17,"title":"Vino blanco 750ml","price":19999,"desc":"Fresco y afrutado"},{"id":18,"title":"Aperitivo 750ml","price":15999,"desc":"Perfecto para tragos"}],"energizantes":[{"id":21,"title":"Red Bull 250ml","price":7000,"desc":"Energizante clásico"},{"id":22,"title":"Monster 500ml","price":6500,"desc":"Sabor intenso"},{"id":23,"title":"Speed Energy 500ml","price":5900,"desc":"Energía prolongada"},{"id":24,"title":"Energizante natural 330ml","price":5200,"desc":"Con guaraná natural"},{"id":25,"title":"Combo energizantes x4","price":23999,"desc":"Pack ahorro x4"},{"id":26,"title":"Energizante sugar-free 250ml","price":6800,"desc":"Sin azúcar"},{"id":27,"title":"Energizante lata 355ml","price":4200,"desc":"Formato estándar"},{"id":28,"title":"Shot energizante 60ml","price":1900,"desc":"Pequeño potente"}],"hielo":[{"id":31,"title":"Bulto hielo 10kg","price":6999,"desc":"Ideal para fiestas"},{"id":32,"title":"Bolsas hielo 1kg","price":1200,"desc":"Prácticas por unidad"},{"id":33,"title":"Hielo picado 3kg","price":3500,"desc":"Listo para cocteles"},{"id":34,"title":"Hielo seco 1kg","price":10999,"desc":"Efecto especial"},{"id":35,"title":"Pack hielo 5 bolsas","price":4999,"desc":"5 x 1kg"},{"id":36,"title":"Hielo en cubo 2kg","price":2200,"desc":"Perfecto para bebidas"},{"id":37,"title":"Hielo para enfriar 8kg","price":5899,"desc":"Bulto grande"},{"id":38,"title":"Mini bolsa hielo 500g","price":750,"desc":"Formato pequeño"}]};

export default function App(){
  const CATS = [{id:"gaseosas",name:"Gaseosas"},{id:"alcohol",name:"Bebidas Alcohólicas"},{id:"energizantes",name:"Energizantes"},{id:"hielo",name:"Hielo"}];
  const [cat,setCat] = useState("gaseosas");
  const [cart,setCart] = useState([]);
  const [checkoutOpen,setCheckoutOpen] = useState(false);
  const [customer,setCustomer] = useState({name:"",phone:"",address:"",payment:"transfer"});

  const add = (p)=>{ setCart(c=>{ const ex = c.find(x=>x.id===p.id); if(ex) return c.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x); return [...c,{...p,qty:1}]; }); };
  const removeItem = (id)=> setCart(c=>c.filter(x=>x.id!==id));
  const updateQty = (id,qty)=> setCart(c=>c.map(x=>x.id===id?{...x,qty:qty}:x));
  const subtotal = cart.reduce((s,i)=>s + i.price * i.qty,0);
  const shipping = cart.length ? (subtotal>=50000?0:2500) : 0;
  const total = subtotal + shipping;

  const handleConfirm = (e)=>{ e.preventDefault(); if(!customer.name||!customer.phone||!customer.address){ alert("Completá los datos de envío"); return; } const order = {id:Math.floor(Math.random()*999999),customer,items:cart,total}; alert("Pedido creado (demo)\\nID: "+order.id+"\\nTotal AR$ "+order.total+"\\nMétodo: "+(customer.payment==="transfer"?"Transferencia":"Débito automático")); setCart([]); setCheckoutOpen(false); setCustomer({name:"",phone:"",address:"",payment:"transfer"}); };

  return (
    <div>
      <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:18,borderBottom:"1px solid rgba(255,255,255,0.03)"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <svg width="48" height="48" viewBox="0 0 64 64"><rect x="0" y="8" width="8" height="48" rx="2" fill="#2BDEB0"/><path d="M14 8 L28 56 L36 8" fill="none" stroke="#2BDEB0" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <div><div style={{fontSize:20,fontWeight:800}}>Diego Drink</div><div style={{fontSize:12,color:"#9aa0a0"}}>Abierto 24 hs — Envíos Córdoba Capital</div></div>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          {CATS.map(c=>(<button key={c.id} onClick={()=>setCat(c.id)} style={{padding:"8px 12px",borderRadius:8,background:cat===c.id?"#2BDEB0":"transparent",border:"none",color:cat===c.id?"#041014":"#cbd5db"}}>{c.name}</button>))}
          <button onClick={()=>setCheckoutOpen(true)} className="btn" style={{marginLeft:12}}>Carrito ({cart.reduce((s,i)=>s+i.qty,0)})</button>
        </div>
      </header>

      <main style={{padding:18}}>
        <section style={{marginBottom:18}}>
          <div style={{background:"#071011",padding:18,borderRadius:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div><h1 style={{margin:0}}>Catálogo — {CATS.find(x=>x.id===cat).name}</h1><p style={{color:"#9aa0a0"}}>Envío gratis en compras mayores a AR$ 50.000 • Entregas 24 hs en Córdoba Capital</p></div>
            <div style={{textAlign:"right"}}><div style={{fontSize:14,color:"#9aa0a0"}}>Horario</div><div style={{fontWeight:800}}>Abierto 24 hs</div></div>
          </div>
        </section>

        <section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:16}}>
          {PRODUCTS[cat].map(p=>(
            <article key={p.id} className="card">
              <div style={{height:160,background:"#0b1011",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:12}}>Imagen</div>
              <h3 style={{margin:"6px 0"}}>{p.title}</h3>
              <p style={{color:"#9aa0a0",marginBottom:12}}>{p.desc}</p>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div className="price">AR$ {p.price.toLocaleString()}</div>
                <div style={{display:"flex",gap:8}}>
                  <button onClick={()=>add(p)} style={{padding:"8px 12px",borderRadius:8,border:"1px solid rgba(255,255,255,0.04)",background:"transparent",color:"#cbd5db"}}>Agregar</button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      {checkoutOpen && (
        <div style={{position:"fixed",inset:0,display:"flex",zIndex:60}}>
          <div onClick={()=>setCheckoutOpen(false)} style={{flex:1,background:"rgba(0,0,0,0.35)"}}></div>
          <aside style={{width:420,background:"#070909",padding:18,overflow:"auto"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <h2>Tu carrito</h2>
              <button onClick={()=>setCheckoutOpen(false)} style={{background:"transparent",border:"none",color:"#9aa0a0"}}>Cerrar</button>
            </div>
            {cart.length===0 ? <div style={{color:"#9aa0a0"}}>No hay productos en el carrito.</div> : (
              <div style={{display:"grid",gap:12}}>
                {cart.map(item=>(
                  <div key={item.id} style={{display:"flex",gap:12,alignItems:"center",border:"1px solid rgba(255,255,255,0.03)",padding:12,borderRadius:8}}>
                    <div style={{width:56,height:56,background:"#0b1011",borderRadius:8}}></div>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:700}}>{item.title}</div>
                      <div style={{color:"#9aa0a0"}}>AR$ {item.price.toLocaleString()}</div>
                    </div>
                    <div style={{display:"flex",gap:8,alignItems:"center"}}>
                      <input type="number" value={item.qty} min={1} onChange={(e)=>updateQty(item.id,Number(e.target.value))} style={{width:56,padding:6}} />
                      <button onClick={()=>removeItem(item.id)} style={{background:"transparent",border:"none",color:"#ef4444"}}>Eliminar</button>
                    </div>
                  </div>
                ))}

                <div style={{borderTop:"1px solid rgba(255,255,255,0.03)",paddingTop:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",color:"#9aa0a0"}}>Subtotal <strong>AR$ {subtotal.toLocaleString()}</strong></div>
                  <div style={{display:"flex",justifyContent:"space-between",color:"#9aa0a0"}}>Envío <strong>{shipping===0?"GRATIS":"AR$ "+shipping.toLocaleString()}</strong></div>
                  <div style={{display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:18,color:"#b8872b"}}>Total <span>AR$ {total.toLocaleString()}</span></div>

                  <form onSubmit={handleConfirm} style={{display:"grid",gap:8,marginTop:12}}>
                    <input required placeholder="Nombre" value={customer.name} onChange={(e)=>setCustomer(s=>({...s,name:e.target.value}))} style={{padding:8,borderRadius:6,border:"1px solid rgba(255,255,255,0.03)",background:"transparent",color:"#e6e6e6"}} />
                    <input required placeholder="Teléfono (WhatsApp)" value={customer.phone} onChange={(e)=>setCustomer(s=>({...s,phone:e.target.value}))} style={{padding:8,borderRadius:6,border:"1px solid rgba(255,255,255,0.03)",background:"transparent",color:"#e6e6e6"}} />
                    <input required placeholder="Dirección (Córdoba Capital)" value={customer.address} onChange={(e)=>setCustomer(s=>({...s,address:e.target.value}))} style={{padding:8,borderRadius:6,border:"1px solid rgba(255,255,255,0.03)",background:"transparent",color:"#e6e6e6"}} />

                    <div style={{display:"flex",gap:8}}>
                      <label style={{flex:1,padding:8,borderRadius:6,border:"1px solid rgba(255,255,255,0.03)",background:customer.payment==="transfer"?"#2BDEB0":"transparent",color:customer.payment==="transfer"?"#041014":"#cbd5db"}}>
                        <input type="radio" name="payment" checked={customer.payment==="transfer"} onChange={()=>setCustomer(s=>({...s,payment:"transfer"}))} /> Transferencia / Depósito
                      </label>
                      <label style={{flex:1,padding:8,borderRadius:6,border:"1px solid rgba(255,255,255,0.03)",background:customer.payment==="debit"?"#2BDEB0":"transparent",color:customer.payment==="debit"?"#041014":"#cbd5db"}}>
                        <input type="radio" name="payment" checked={customer.payment==="debit"} onChange={()=>setCustomer(s=>({...s,payment:"debit"}))} /> Débito automático
                      </label>
                    </div>

                    {customer.payment==="transfer" && (
                      <div style={{padding:12,borderRadius:8,border:"1px solid rgba(255,255,255,0.03)",background:"#071011",color:"#9aa0a0"}}>
                        <div style={{fontWeight:700,color:"#b8872b"}}>Instrucciones (depósito / transferencia)</div>
                        <div style={{marginTop:6}}>Banco: Banco Ejemplo | CBU: 0000000000000000000000 | A nombre de: Diego Drink</div>
                        <div style={{fontSize:12,marginTop:8,color:"#7f8c8c"}}>Enviá comprobante por WhatsApp al +54 351 288 6026 indicando tu ID de orden.</div>
                      </div>
                    )}

                    {customer.payment==="debit" && (
                      <div style={{padding:12,borderRadius:8,border:"1px solid rgba(255,255,255,0.03)",background:"#071011",color:"#9aa0a0"}}>
                        <div style={{fontWeight:700,color:"#b8872b"}}>Débito automático (simulado)</div>
                        <div style={{marginTop:6}}>Se procesará un cargo automático (esta es una demo, integrar pasarela real para producción).</div>
                      </div>
                    )}

                    <div style={{display:"flex",gap:8}}>
                      <button type="button" onClick={()=>setCheckoutOpen(false)} style={{flex:1,padding:10,borderRadius:8,border:"1px solid rgba(255,255,255,0.03)",background:"transparent",color:"#cbd5db"}}>Seguir comprando</button>
                      <button type="submit" style={{flex:1,padding:10,borderRadius:8,background:"#2BDEB0",color:"#041014",border:"none"}}>Confirmar pedido</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
            <div style={{marginTop:12,fontSize:12,color:"#7f8c8c"}}>Términos: Envíos dentro de Córdoba Capital. Precios sujetos a disponibilidad. Demo.</div>
          </aside>
        </div>
      )}

      <a className="whatsapp" href="https://wa.me/543512886026" target="_blank" rel="noopener noreferrer">WhatsApp</a>

      <footer style={{padding:18,borderTop:"1px solid rgba(255,255,255,0.03)",marginTop:24,textAlign:"center",color:"#7f8c8c"}}>© {new Date().getFullYear()} Diego Drink — Abierto 24 hs</footer>
    </div>
  );
}