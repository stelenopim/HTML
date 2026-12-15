import React, { useRef, useState } from "react";
import { SiteHeader, type NavItem } from "../components/SiteHeader";
import { GlassPanel, asset } from "../components/Surfaces";
import "./Home.css";
import "./Portfolio.css";

const NAV: NavItem[] = [
  {href:"#inicio",label:"Início"},{href:"#trajetoria",label:"Nossa história"},{href:"#marcas",label:"Marcas"},
  {href:"#colecoes",label:"Coleções"},{href:"#franquias",label:"Experiências"},{href:"#horizonte",label:"25 anos"},
  {href:"#galeria",label:"Galeria"},
];

const VISUALS = [
 {file:"portfolio-marcas.jpg",title:"Grupo Estrela do Mar · Portfólio de marcas",category:"Grupo"},
 {file:"identidade-original.jpg",title:"Estrela do Mar · O símbolo de origem",category:"Grupo"},
 {file:"grupo.jpg",title:"Grupo Estrela do Mar · Identidade corporativa",category:"Grupo"},
 {file:"grupo-25-anos.jpg",title:"25 anos · Identidades que nos unem",category:"Grupo"},
 {file:"rebranding.jpg",title:"Estrela do Mar · Universo visual",category:"Moda"},
 {file:"mare-eletrica.jpg",title:"Maré Elétrica",category:"Moda"},
 {file:"sal-de-dende.jpg",title:"Sal de Dendê",category:"Moda"},
 {file:"latitude-solar.jpg",title:"Latitude Solar",category:"Moda"},
 {file:"ecommerce.jpg",title:"Estrela do Mar · Experiência digital",category:"Varejo"},
 {file:"quiosque.jpg",title:"Estrela do Mar · Quiosque",category:"Varejo"},
 {file:"conceito-loja.jpg",title:"Estrela do Mar · Loja de destino",category:"Varejo"},
 {file:"corrente-surf.jpg",title:"Corrente Surf · Esporte e oceano",category:"Experiências"},
 {file:"casa-da-mare.jpg",title:"Casa da Maré · Gastronomia",category:"Experiências"},
 {file:"patio-estrela-do-mar.jpg",title:"Pátio Estrela do Mar",category:"Experiências"},
 {file:"orla-cerimonial.jpg",title:"Orla Cerimonial · Ateliê e celebrações",category:"Experiências"},
 {file:"orla-editorial.jpg",title:"Orla Cerimonial · A sua história, em cada detalhe",category:"Experiências"},
 {file:"ecossistema-expansao.jpg",title:"Expansão do ecossistema · Franquias e experiências",category:"Varejo"},
 {file:"estrelinha-familia.jpg",title:"Estrelinha do Mar · Verão em família",category:"Moda"},
 {file:"estrelinha-identidade.jpg",title:"Estrelinha do Mar · Identidade, produtos e loja",category:"Moda"},
 {file:"mare-intima.jpg",title:"Maré Íntima · Coleções, boutique e detalhes",category:"Moda"},
 {file:"sal-de-dende-produtos.jpg",title:"Sal de Dendê · Coordenação de peças e estampas",category:"Moda"},
 {file:"corrente-pranchas.jpg",title:"Corrente Surf · Pranchas e acabamento",category:"Experiências"},
 {file:"orla-atelie.jpg",title:"Orla Cerimonial · O trabalho do ateliê",category:"Experiências"},
] as const;
const src=(file:string)=>asset("portfolio/"+file);

function FullImage({file,caption,priority=false,onOpen}:{file:string;caption?:string;priority?:boolean;onOpen:(file:string)=>void}){
 const title=VISUALS.find(v=>v.file===file)?.title||caption||file;
 const [failed,setFailed]=useState(false);
 return <figure className="ed-figure">
  <button className="ed-image-button" type="button" aria-label={"Ampliar "+title} onClick={()=>onOpen(file)}>
    {failed?<span className="ed-image-error">{title} · imagem indisponível</span>:<img src={src(file)} alt={title} loading={priority?"eager":"lazy"} fetchPriority={priority?"high":undefined} decoding="async" onError={()=>setFailed(true)}/>}
    <span className="ed-expand" aria-hidden="true">↗</span>
  </button>
  {caption&&<figcaption>{caption}</figcaption>}
 </figure>;
}
function Heading({n,title,description}:{n:string;title:string;description?:string}){
 return <header className="ed-heading"><div><p className="ed-kicker">{n}</p><h2>{title}</h2></div>{description&&<p>{description}</p>}</header>;
}
function Chapter({id,title,kicker,body,files,reverse=false,onOpen,children}:{id?:string;title:string;kicker:string;body:string;files:string[];reverse?:boolean;onOpen:(file:string)=>void;children?:React.ReactNode}){
 return <article id={id} className={"ed-chapter"+(reverse?" reverse":"")}>
  <div className="ed-chapter-visual">{files.map(f=><FullImage key={f} file={f} onOpen={onOpen}/>)}</div>
  <GlassPanel className="ed-copy-glass"><div className="ed-chapter-copy"><p className="ed-kicker">{kicker}</p><h3>{title}</h3><p>{body}</p>{children}</div></GlassPanel>
 </article>;
}
const phases=[
 ["01–05","A força da origem","Identidade, coleções, presença digital e os primeiros formatos de varejo. Desenvolvimento de produto e experiência de marca."],
 ["06–10","Novas gerações","Ampliação do universo de moda com Estrelinha do Mar e Maré Íntima, integração dos canais e estruturação da rede."],
 ["11–15","Uma vida junto ao mar","Corrente Surf, Casa da Maré e Pátio Estrela do Mar. O encontro entre esporte, gastronomia e convivência."],
 ["16–20","Experiências que permanecem","Orla Cerimonial, celebrações, novos destinos e amadurecimento do ecossistema de experiências."],
 ["21–25","Identidades que nos unem","Consolidação da arquitetura de marcas, continuidade, inovação e expansão seletiva."],
];
export const Portfolio:React.FC=()=>{
 const [filter,setFilter]=useState("Complementos");
 const [selected,setSelected]=useState<string|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const opener=useRef<HTMLElement|null>(null);
 function open(file:string){opener.current=document.activeElement as HTMLElement;setSelected(file);dialog.current?.showModal();}
 function close(){dialog.current?.close();}
 const selectedTitle=VISUALS.find(v=>v.file===selected)?.title;
 return <>
 <a className="skip" href="#conteudo">Pular para o conteúdo</a>
 <SiteHeader items={NAV} current="inicio" label="Seções do portfólio"/>
 <main className="feed portfolio editorial" id="conteudo">
  <section id="inicio" className="ed-hero">
   <div className="ed-masthead"><span>GRUPO ESTRELA DO MAR</span><span>PORTFÓLIO INSTITUCIONAL</span></div>
   <FullImage file="portfolio-marcas.jpg" priority onOpen={open}/>
   <div className="ed-intro"><div><p className="ed-kicker">Um grupo. Múltiplas identidades.</p><h1>Marcas com identidade.<br/>Um grupo em movimento.</h1></div><p>Do vestir ao celebrar, um universo que leva a essência do mar a diferentes momentos da vida. Moda, esporte, gastronomia, convivência e experiências que se encontram sob a mesma estrela.</p></div>
   <div className="ed-actions"><a className="ed-button" href="#marcas">Conheça nossas marcas ↘</a><a className="ed-button secondary" href="#colecoes">Explore as coleções</a></div>
   <div className="ed-signature">ESTRELA DO MAR <i/> ESTRELINHA DO MAR <i/> MARÉ ÍNTIMA <i/> CORRENTE <i/> CASA DA MARÉ <i/> PÁTIO <i/> ORLA</div>
  </section>
  <section id="trajetoria" className="ed-section">
   <Heading n="01 / Nossa história" title="A estrela que nos une." description="Da primeira expressão da moda praia à linguagem de um grupo de marcas. Uma identidade que atravessa produtos, espaços e experiências."/>
   <div className="ed-origin"><FullImage file="identidade-original.jpg" caption="A essência da marca · estrela-do-mar e tipografia verde-petróleo" onOpen={open}/><FullImage file="grupo.jpg" caption="Grupo Estrela do Mar · Identidade corporativa" onOpen={open}/></div>
   <div className="ed-quote"><span>“</span><blockquote>A mesma maré.<br/>Cada um do seu jeito.</blockquote><p>Estrela do Mar · Maré Elétrica</p></div>
   <GlassPanel className="ed-copy-glass"><div className="ed-chapter-copy"><p className="ed-kicker">Identidade institucional</p><h3>Um grupo. Múltiplas identidades.</h3><p>Azul marinho profundo, marfim calcário, laranja queimado e prata acetinado compõem uma linguagem de continuidade e pertencimento. Uma assinatura corporativa que respeita a personalidade de cada marca.</p></div></GlassPanel>
  </section>
  <section id="marcas" className="ed-section">
   <Heading n="02 / Nossas marcas" title="Sete universos, uma essência." description="Cada marca tem sua própria expressão, reunida pelo mesmo olhar para o litoral, a liberdade e os momentos que merecem ser vividos."/>
   <Chapter title="Estrela do Mar" kicker="01 · Moda praia & resortwear" body="Estampas que carregam o movimento das ondas, cores que celebram o verão e peças que acompanham diferentes corpos, estilos e ocasiões. Maiôs, biquínis, saídas, camisas, bermudas e acessórios." files={["rebranding.jpg"]} onOpen={open}><a className="ed-link" href="#colecoes">Descubra as coleções ↘</a></Chapter>
   <div className="ed-duo">
    <GlassPanel className="ed-mini"><article><div className="ed-mini-photo"><FullImage file="estrelinha-identidade.jpg" onOpen={open}/></div><div className="ed-mini-copy"><p className="ed-kicker">02 · Moda infantil</p><h3>Estrelinha do Mar</h3><p>O verão na perspectiva de quem está descobrindo o mundo. Estrelas, ondas e cores em macacões, camisetas, bermudas, chapéus e mochilas. Azul intenso, laranja, amarelo e turquesa traduzem a alegria de viver o mar em família.</p></div></article></GlassPanel>
    <GlassPanel className="ed-mini"><article><div className="ed-mini-photo"><FullImage file="mare-intima.jpg" onOpen={open}/></div><div className="ed-mini-copy"><p className="ed-kicker">03 · Moda íntima</p><h3>Maré Íntima</h3><p>Uma dimensão delicada do vestir: lingerie, peças leves e texturas que valorizam o conforto. Renda, tons de coral, marfim e acabamento cuidadoso compõem uma expressão íntima do litoral.</p></div></article></GlassPanel>
   </div>
   <Chapter title="Corrente Surf" kicker="04 · Esporte & movimento" body="O oceano em sua forma mais dinâmica. Pranchas, roupas técnicas, bermudas, mochilas e acessórios em uma linguagem que combina performance, natureza e identidade." files={["corrente-surf.jpg"]} reverse onOpen={open}><div className="ed-detail"><FullImage file="corrente-pranchas.jpg" caption="Pranchas · design e identidade em movimento" onOpen={open}/></div></Chapter>
   <Chapter title="Casa da Maré" kicker="05 · Gastronomia & hospitalidade" body="Sabores do litoral, encontros à mesa e uma arquitetura acolhedora. Madeira, luz natural, aromas e texturas traduzem o espírito da casa." files={["casa-da-mare.jpg"]} onOpen={open}/>
   <Chapter title="Pátio Estrela do Mar" kicker="06 · Convivência & experiências" body="Um destino a céu aberto: alamedas de lojas, cafés, lounges, encontros e celebrações. A experiência do grupo se estende para além do produto e convida a viver o lugar." files={["patio-estrela-do-mar.jpg"]} reverse onOpen={open}/>
   <Chapter title="Orla Cerimonial" kicker="07 · Ateliê, coleções & celebrações" body="A sua história, em cada detalhe. Vestidos e trajes, trabalhos de ateliê, materiais delicados e celebrações junto ao mar compõem um universo de elegância e cuidado." files={["orla-cerimonial.jpg"]} onOpen={open}><div className="ed-detail"><FullImage file="orla-atelie.jpg" caption="Ateliê · textura, bordado e delicadeza" onOpen={open}/></div></Chapter>
  </section>
  <section id="colecoes" className="ed-section">
   <Heading n="03 / Estrela do Mar" title="O verão em três movimentos." description="Cada coleção traduz uma atmosfera do litoral brasileiro, com estampas próprias, contrastes cromáticos e peças para viver o verão de diferentes maneiras."/>
   <div className="ed-collections">
    <article><FullImage file="mare-eletrica.jpg" onOpen={open}/><p className="ed-kicker">Coleção 01</p><h3>Maré Elétrica</h3><p>Cor em movimento. Formas orgânicas, energia gráfica e liberdade de expressão.</p></article>
    <article><FullImage file="sal-de-dende.jpg" onOpen={open}/><p className="ed-kicker">Coleção 02</p><h3>Sal de Dendê</h3><p>O calor brasileiro em laranja, amarelo, verde-petróleo e geometria tropical.</p></article>
    <article><FullImage file="latitude-solar.jpg" onOpen={open}/><p className="ed-kicker">Coleção 03</p><h3>Latitude Solar</h3><p>Ondas cromáticas e ritmos de verão, do azul intenso ao lima, vinho e terracota.</p></article>
   </div>
   <div className="ed-product-spread"><FullImage file="sal-de-dende-produtos.jpg" onOpen={open}/><div><p className="ed-kicker">Sal de Dendê · Em detalhe</p><h3>Da estampa à peça.</h3><p>Geometria, contraste, materiais e acessórios coordenados. Uma coleção que carrega a mesma linguagem do tecido à experiência de vestir.</p></div></div>
   <Chapter title="Compre por estampa" kicker="Experiência digital" body="As coleções se encontram em um universo digital que aproxima novidades, moda feminina, masculina e acessórios. Um percurso visual entre o editorial e o produto, em desktop e mobile." files={["ecommerce.jpg"]} onOpen={open}/>
  </section>
  <section id="franquias" className="ed-section">
   <Heading n="04 / Varejo & experiências" title="O encontro entre marca e lugar." description="Da descoberta de uma coleção ao encontro à mesa, diferentes formatos de presença física e digital conectam as marcas e seus públicos."/>
   <FullImage file="ecossistema-expansao.jpg" caption="O ecossistema em expansão · varejo, digital e hospitalidade" onOpen={open}/>
   <div className="ed-origin"><FullImage file="quiosque.jpg" caption="Quiosque · cor, modularidade e proximidade" onOpen={open}/><FullImage file="conceito-loja.jpg" caption="Loja de destino · moda e experiência costeira" onOpen={open}/></div>
   <GlassPanel className="ed-copy-glass"><div className="ed-service"><div><p className="ed-kicker">Varejo</p><h3>Lojas & quiosques</h3><p>Estampas, exposição de produtos e uma experiência de atendimento alinhada ao universo Estrela do Mar.</p></div><div><p className="ed-kicker">Experiências</p><h3>Destinos & encontros</h3><p>Corrente, Casa da Maré, Pátio e Orla conectam a cultura do mar à vida cotidiana.</p></div><div><p className="ed-kicker">Franquias</p><h3>Uma rede de identidades</h3><p>Formatos complementares, consistência de marca, relacionamento e expansão responsável.</p></div></div></GlassPanel>
  </section>
  <section id="horizonte" className="ed-section">
   <Heading n="05 / Identidades que nos unem" title="25 anos. O horizonte de uma jornada." description="Cinco ciclos de evolução conectam a origem do grupo à construção de um ecossistema de longo prazo."/>
   <div className="ed-horizon"><FullImage file="grupo-25-anos.jpg" onOpen={open}/><div className="ed-timeline">{phases.map(([year,title,body])=><GlassPanel key={year} className="ed-phase"><article><span>{year}</span><div><h3>{title}</h3><p>{body}</p></div></article></GlassPanel>)}</div></div>
  </section>
  <section id="galeria" className="ed-section">
   <Heading n="06 / Arquivo visual" title="O universo Estrela do Mar." description="Explore os materiais complementares ou consulte o arquivo completo por categoria. Abra qualquer imagem para visualizar a composição integral."/>
   <div className="ed-filters" aria-label="Filtrar galeria">{["Complementos","Todas","Grupo","Moda","Varejo","Experiências"].map(x=><button type="button" key={x} aria-pressed={filter===x} onClick={()=>setFilter(x)}>{x}</button>)}</div>
   <div className="ed-gallery">{VISUALS.filter(x=>filter==="Todas"||(filter==="Complementos"?["estrelinha-familia.jpg","orla-editorial.jpg"].includes(x.file):x.category===filter)).map(v=><FullImage key={v.file} file={v.file} caption={v.title} onOpen={open}/>)}</div>
  </section>
  <footer className="ed-footer"><GlassPanel className="ed-copy-glass"><div className="ed-footer-content"><p className="ed-kicker">GRUPO ESTRELA DO MAR</p><h2>O futuro nasce do mar.</h2><p>Moda, encontros e experiências. Identidades que nos unem.</p><div className="ed-actions"><a className="ed-button secondary" href="#inicio">Voltar ao início ↑</a><button type="button" className="ed-button secondary" onClick={()=>window.print()}>Imprimir portfólio</button></div><p className="ed-disclaimer">Demonstração institucional ilustrativa · As imagens e a trajetória de 25 anos apresentam um cenário de marca, não um registro de operações comerciais ou oferta de franquia.</p></div></GlassPanel></footer>
 </main>
 <dialog ref={dialog} className="ed-lightbox" aria-label={selectedTitle||"Imagem ampliada"} onClick={e=>{if(e.target===e.currentTarget)close()}} onClose={()=>{setSelected(null);opener.current?.focus()}}>
  <div className="ed-lightbox-head"><strong>{selectedTitle}</strong><button type="button" autoFocus onClick={close}>Fechar ×</button></div>
  {selected&&<img key={selected} src={src(selected)} alt={selectedTitle||"Imagem do portfólio"}/>}
 </dialog>
 </>;
};
