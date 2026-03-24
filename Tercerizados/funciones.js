function RUN()
{
if(typeof mesh==="object")
{
	
J=JSON.parse(sessionStorage.getItem("obj"));

/*------------------------------------[ NIVEL 1 RETO 1]----------------------------------------------*/
if(J.lvl==1 && J.reto==1)
{
if(scene.getObjectByProperty("unico","ojos").material.nameid=="gato" && scene.getObjectByProperty("name","color").material.nameid=="amarillo" && scene.getObjectByProperty("unico","cabello1").material.nameid=="gata"){
    obj={lvl:2,reto:1};
    sessionStorage.setItem("obj",JSON.stringify(obj));
	$("#imprimir").show();
	scene3();
}	
}
/*------------------------------------[ NIVEL 2 RETO 1]----------------------------------------------*/

if(J.lvl==2 && J.reto==1)
{	
if(scene.getObjectByProperty("unico","accesorio_ojos").material.nameid=="leer" && scene.getObjectByProperty("name","color").material.nameid=="cafe" && scene.getObjectByProperty("unico","accesorio_bigote").material.nameid=="barba"){
    obj={lvl:2,reto:2};
    sessionStorage.setItem("obj",JSON.stringify(obj));
	scene4();
}}
/*------------------------------------[ NIVEL 2 RETO 2]----------------------------------------------*/
if(J.lvl==2 && J.reto==2)
{
if(scene.getObjectByProperty("unico","accesorio_mano").material.nameid=="relog" && scene.getObjectByProperty("name","color").material.nameid=="violeta"){
    obj={lvl:3,reto:1};
    sessionStorage.setItem("obj",JSON.stringify(obj));
	scene5();
}}

/*------------------------------------[ NIVEL 3 RETO 1]----------------------------------------------*/
if(J.lvl==3 && J.reto==1)
{
if(scene.getObjectByProperty("unico","accesorio_head").material.nameid=="gorra_fea" && scene.getObjectByProperty("name","color").material.nameid=="verde"){
    obj={lvl:3,reto:2};
    sessionStorage.setItem("obj",JSON.stringify(obj));
	scene6();
}}

/*------------------------------------[ NIVEL 3 RETO 2]----------------------------------------------*/
if(J.lvl==3 && J.reto==2)
{
if(scene.getObjectByProperty("unico","nariz").material.nameid=="triton" && scene.getObjectByProperty("name","color").material.nameid=="verde" && scene.getObjectByProperty("unico","orejas").material.nameid=="puntudas" && scene.getObjectByProperty("unico","cabello1").material.nameid=="escamas"){
    obj={lvl:"finalizado",reto:"finalizado"};
    sessionStorage.setItem("obj",JSON.stringify(obj));
	
	
	document.getElementById("s5_finaliza").play();


$('#r1 strong').html("<center>¡FELICITACIONES! <br><p>¡Haz logrado terminar todos los retos!</p><p>Descubre tu recompensa dandole click en el regalo. <br><img onclick=\"DRAGUI_ACTIVE();\"  src='textures/regalo.png'></center></p>");
$('#r1').show(1000);
		
}}

}/*si existe accesorio_mano*/
setTimeout("RUN()",800);
}

function ArrayMaterial(path,format,id)
{
if(typeof id=="undefined"){id="vacio";}	
var materials = [];
materials.push(new THREE.MeshLambertMaterial({ map:textureLoader.load(path + 'px' + format)})); // arriba
materials.push(new THREE.MeshLambertMaterial({ map:textureLoader.load(path + 'nx' + format)})); // arriba
materials.push(new THREE.MeshLambertMaterial({ map:textureLoader.load(path + 'py' + format)})); // arriba
materials.push(new THREE.MeshLambertMaterial({ map:textureLoader.load(path + 'ny' + format)})); // abajo
materials.push(new THREE.MeshLambertMaterial({ map:textureLoader.load(path + 'pz' + format)})); // frente
materials.push(new THREE.MeshLambertMaterial({ map:textureLoader.load(path + 'nz' + format)})); // detras
a=new THREE.MeshFaceMaterial(materials); 
a.nameid=id;
a.img=path;
return a;
}

function ArrayMaterial2(path,format,id)
{
if(typeof id=="undefined"){id="vacio";}	
var materials = [];
materials.push(new THREE.MeshLambertMaterial({ map:textureLoader.load(path + 'x' + format)})); // arriba
materials.push(new THREE.MeshLambertMaterial({ map:textureLoader.load(path + 'x' + format)})); // arriba
materials.push(new THREE.MeshLambertMaterial({ map:textureLoader.load(path + 'x' + format)})); // arriba
materials.push(new THREE.MeshLambertMaterial({ map:textureLoader.load(path + 'x' + format)})); // abajo
materials.push(new THREE.MeshLambertMaterial({ map:textureLoader.load(path + 'x' + format)})); // frente
materials.push(new THREE.MeshLambertMaterial({ map:textureLoader.load(path + 'x' + format)})); // detras
a=new THREE.MeshFaceMaterial(materials); 
a.nameid=id;
a.img=path;
return a;
}

function Arreglo(path,format,id)
{	
if(typeof id=="undefined"){id="vacio";}
var A = [
	path + 'px' + format, path + 'nx' + format,
	path + 'py' + format, path + 'ny' + format,
	path + 'nz' + format, path + 'nz' + format
];

var txt=textureLoaderCube.load(A);
txt.nameid=id;
txt.img=path;
return txt;
}	


function PlaneTexture(url,id)
{
if(typeof id=="undefined"){id="vacio";}

var mat = new THREE.MeshPhongMaterial();
if(typeof LOADERS[url]=="object")
{
mat.map =LOADERS[url];
}
else
{
mat.map = textureLoader.load(url);
}
mat.transparent = true;
mat.side = THREE.DoubleSide;
mat.depthWrite = false;
mat.nameid=id;
mat.img=url;
return mat;
}

function PlaneTextureRepeat(url,uno,dos,id)
{
if(typeof id=="undefined"){id="vacio";}
var mat = new THREE.MeshPhongMaterial();
var txt=textureLoader.load(url);

txt.wrapS =txt.wrapT = THREE.RepeatWrapping;
txt.repeat.set(uno,dos );

mat.map =txt;

mat.transparent = true;
mat.side = THREE.DoubleSide;
mat.depthWrite = false;
mat.nameid=id;
mat.img=url;
return mat;
}


function onWindowResize() {
			 w=window.innerWidth;
			 h=window.innerHeight;
				camera.aspect = w /h;
				camera.updateProjectionMatrix();

				renderer.setSize( window.innerWidth, window.innerHeight );

			}
var si=true;			
function stoping()
{
if(si)
{
	for (var i = 1; i < 99999; i++){window.clearInterval(i);}
	document.getElementById("InicioPlay").pause();
	clearInterval(InicioPLay);
	si=false;
}
else
{
si=true;
Playing();
}
}
function Playing(){InicioPLay=setInterval(function(){document.getElementById("InicioPlay").play();},100);}
var obj={};
function PlayingButton()
{
document.getElementById("InicioPlayButton").play();
obj={lvl:1,reto:1};
sessionStorage.setItem("obj",JSON.stringify(obj));
scene2();
RUN();
}

function scene2()
{

document.getElementById("main").style.display="inherit";
document.getElementById("mainf").style.display="inherit";
document.getElementById("contoler").style.display="inherit"; 

scene.remove(scene.getObjectByProperty("unico","titulo"));	
scene.remove(scene.getObjectByProperty("unico","inicio"));
scene.remove(scene.getObjectByProperty("unico","dragui"));
if(w>h){ww=w;hh=h;}
else{hh=w;ww=h;}

fondo= new THREE.Mesh( new THREE.PlaneGeometry(ww,hh,1), PlaneTexture("textures/fondo.png") );
fondo.position.z=0;
scene.add(fondo);

r1= new THREE.Mesh( new THREE.PlaneGeometry(8,2,1), PlaneTexture("textures/r1.png") );
r1.position.set(20,11,380);
r1.unico="r1";
r1.ejecutar=function(){document.getElementById("s3_RETO").play();$('#r1 strong').html("Estas  caminando  por  el  bosque  y  te  encuentras  a  la  señora  gata,  perdida  y  asustada,  para ayudarla a volver a su casa deberás decorar el paper toy de cómo crees que se ve la señora Gata");$('#r1').show(1000);}
scene.add(r1);
objects.push(r1); 	

pistas= new THREE.Mesh( new THREE.PlaneGeometry(8,2,1), PlaneTexture("textures/pistas.png") );
pistas.position.set(11,11,380);
pistas.unico="p1";
pistas.ejecutar=function(){document.getElementById("PistasPlay").play();$('#r1 strong').html("PSSSS... La señora Gata tiene un bello pelaje amarillo con ojos felinos verdes");$('#r1').show(1000);}
scene.add(pistas);
objects.push(pistas);


}


function scene3()
{

scene.getObjectByProperty("unico","r1").material=PlaneTexture("textures/r2.png");
scene.getObjectByProperty("unico","r1").ejecutar=function(){document.getElementById("s3_RETO").play();$('#r1 strong').html("El  señor  Mono  tiene  mucha  hambre  y  quisiera  poder  comer  un  gran  pastel de  banana,  para ayudarlo  con  su  problema  deberás  decorar  el  paper  toy  de  cómo  crees  que  se  ve  el viejo  señor mono");$('#r1').show(1000);}


scene.getObjectByProperty("unico","p1").ejecutar=function(){document.getElementById("PistasPlay").play();$('#r1 strong').html("PSSSS..El señor Mono tiene un pelaje café oscuro, un bigote con barba y gafas de leer");$('#r1').show(1000);}

scene.getObjectByProperty("unico","r1").ejecutar();
}


function scene4()
{

scene.getObjectByProperty("unico","r1").material=PlaneTexture("textures/r2.png");
scene.getObjectByProperty("unico","r1").ejecutar=function(){document.getElementById("s3_RETO").play();$('#r1 strong').html("La señora Osa necesita tu ayuda para enviarle un paquete de miel a sus hijos que viven en otra ciudad,  para  ayudarla  a  recolectar  la  miel  que  necesita  deberás  decorar  el  paper toy  de  cómo crees que se ve la señora Osa");$('#r1').show(1000);}


scene.getObjectByProperty("unico","p1").ejecutar=function(){document.getElementById("PistasPlay").play();$('#r1 strong').html("PSSSS..La señora Osa tiene un pelaje violeta y un reloj");$('#r1').show(1000);}

scene.getObjectByProperty("unico","r1").ejecutar();
}


function scene5()
{

scene.getObjectByProperty("unico","r1").material=PlaneTexture("textures/r3.png");
scene.getObjectByProperty("unico","r1").ejecutar=function(){document.getElementById("s3_RETO").play();$('#r1 strong').html("El  joven  cachorro  Perrito  quiere  que lo  acompañes  a  comer  un  delicioso  helado,  para  acompañarlo primero debes decorar su paper toy de la manera que crees que se ve el joven Perrito");$('#r1').show(1000);}


scene.getObjectByProperty("unico","p1").ejecutar=function(){document.getElementById("PistasPlay").play();$('#r1 strong').html("PSSSS..Perrito no es un perro normal y su color de pelaje es verde, además siempre anda con esa fea gorra puesta");$('#r1').show(1000);}

scene.getObjectByProperty("unico","r1").ejecutar();
}



function scene6()
{

scene.getObjectByProperty("unico","r1").material=PlaneTexture("textures/r3.png");
scene.getObjectByProperty("unico","r1").ejecutar=function(){document.getElementById("s3_RETO").play();$('#r1 strong').html("El Señor Tritón es  una criatura que vive sola en el rio y quiere  tener mas amigos, para ayudarlo deberás decorar un paper toy de la forma en la que crees que se ven los tritones, además de esto deberás lograrlo en menos de 45 segundos o tendrás que empezar de nuevo");$('#r1').show(1000);}


scene.getObjectByProperty("unico","p1").ejecutar=function(){document.getElementById("PistasPlay").play();$('#r1 strong').html("PSSSS..Los tritones tienen cuerpos verdes escamosos con narices planas y orejas puntudas");$('#r1').show(1000);}

scene.getObjectByProperty("unico","r1").ejecutar();
}
function DRAGUI_ACTIVE()
{
scene.remove(mesh);	
scene.remove(scene.getObjectByProperty("unico","titulo"));	
scene.remove(scene.getObjectByProperty("unico","inicio"));
scene.remove(scene.getObjectByProperty("unico","dragui"));
fondo= new THREE.Mesh( new THREE.PlaneGeometry(w,h,1), PlaneTexture("textures/fondo.png") );
fondo.position.z=0;
scene.add(fondo);	
$("#main").remove();
$("#opciones").show()
$("#mainf").remove();
$("#contoler").remove(); 
$("#reinicio").show();

mehs=DRAGUI();
scene.add(mehs);
mehs.position.set(0,30,200);
mesh.rotation.y=Math.PI*0.10;
mesh.scale.set(0.3,0.3,0.3);
$("#reinicio").show();
$("#imprimir").show();
$("#opciones .humano").hide();
$("#opciones .dragui").show();
}
function DRAGUI()
{

/*<body>*/
/*--------------------------malla-------------------------------*/
var geometry = new THREE.BoxGeometry(10,10,10);
var material = new THREE.MeshBasicMaterial({transparent:true,opacity:0.1} );
mesh = new THREE.Mesh( geometry, material );

var WCara=180;
var hCara=120;
/*--------------------------Head-------------------------------*/
var HeadGeometry = new THREE.BoxGeometry(WCara,hCara,WCara);
var cubeMaterial=ArrayMaterial("dragui/generalDragui/",".png");
var caras= new THREE.Mesh(HeadGeometry,cubeMaterial);
mesh.add(caras);

var Planegeometry = new THREE.PlaneGeometry(WCara,hCara+40,1);
var car= new THREE.Mesh( Planegeometry, PlaneTexture("dragui/cara.png") );
car.position.set(0,0,(WCara/2)+0.5);
caras.add(car);

var Planegeometry = new THREE.PlaneGeometry(WCara,hCara,1);
var cuernos= new THREE.Mesh( Planegeometry, PlaneTexture("dragui/cuernos/11.png") );
cuernos.position.set(0,119,(WCara/2)+0.5);
cuernos.unico="cuernos";
caras.add(cuernos);



/*--------------------------TORSO-------------------------------*/
var TorsoGeometry = new THREE.BoxGeometry(WCara-(WCara*0.30),hCara+(WCara*0.80),WCara-(WCara*0.50));
var cubeMaterial=ArrayMaterial("dragui/generalDragui/",".png");
var Torso= new THREE.Mesh(TorsoGeometry,cubeMaterial);
Torso.name="color";
Torso.position.y-=hCara;
mesh.add(Torso);

/*--------------------------PATAS-------------------------------*/
var PatasGeometry = new THREE.BoxGeometry(WCara+(WCara*0.30),hCara+(WCara*0.20),WCara+(WCara*0.50));
var cubeMaterial=ArrayMaterial("dragui/generalDragui/",".png");
var Patas= new THREE.Mesh(PatasGeometry,cubeMaterial);
Patas.name="color";
Patas.position.y-=hCara+(WCara*0.20)+50;
Torso.add(Patas);

var Planegeometry = new THREE.PlaneGeometry(WCara+(WCara*0.30),hCara+(WCara*0.20),1);
var barriga= new THREE.Mesh( Planegeometry, PlaneTexture("dragui/barriga/0.png") );
barriga.position.set(0,0,(WCara/2)+50);
barriga.unico="barriga";
Patas.add(barriga);

var Planegeometry = new THREE.PlaneGeometry(WCara+(WCara*0.30),hCara+(WCara*0.20),1);
var barriga2= new THREE.Mesh( Planegeometry, PlaneTexture("dragui/barriga/barriga.png") );
barriga2.position.set(0,0,(WCara/2)+50);
Patas.add(barriga2);


var Planegeometry = new THREE.PlaneGeometry(WCara,hCara,1);
var cuernos2= new THREE.Mesh( Planegeometry, PlaneTexture("dragui/cuernos/0.png") );
cuernos2.position.set(-200,50,(WCara/2)+15);
cuernos2.unico="cuernos2";
Patas.add(cuernos2);


var Planegeometry = new THREE.PlaneGeometry(WCara,hCara,1);
var cola= new THREE.Mesh( Planegeometry, PlaneTexture("dragui/cola.png") );
cola.position.set(-200,50,(WCara/2)+10);
cola.unico="cola";
Patas.add(cola);

return mesh;
}
function MODELO()
{

/*<body>*/
/*--------------------------malla-------------------------------*/
var geometry = new THREE.BoxGeometry(10,10,10);
var material = new THREE.MeshBasicMaterial({transparent:true,opacity:0.1} );
mesh = new THREE.Mesh( geometry, material );

var WCara=180;
var hCara=150;
/*--------------------------Head-------------------------------*/
var HeadGeometry = new THREE.BoxGeometry(WCara,hCara,WCara);
var cubeMaterial=ArrayMaterial("textures/general/",".jpg");
var caras= new THREE.Mesh(HeadGeometry,cubeMaterial);
caras.name="color";
mesh.add(caras);


/*-------------------------ojos-------------------------------*/

var Planegeometry = new THREE.PlaneGeometry(WCara,hCara,1);
var ojos= new THREE.Mesh( Planegeometry, PlaneTexture("textures/ojos/0.png") );
ojos.position.set(0,0,(WCara/2)+0.5);
ojos.unico="ojos";
caras.add(ojos);

var accesorio_ojos= new THREE.Mesh( Planegeometry, PlaneTexture("textures/ojos/0.png") );
accesorio_ojos.position.set(0,0,(WCara/2)+0.5);
accesorio_ojos.unico="accesorio_ojos";
caras.add(accesorio_ojos);

var Planegeometry = new THREE.PlaneGeometry(40,40,1);
var accesorio_mono= new THREE.Mesh( Planegeometry, PlaneTexture("textures/accesorios/0.png") );
accesorio_mono.position.set(80,80,(WCara/2)+0.5);
accesorio_mono.unico="accesorio_mono";
caras.add(accesorio_mono);

var Planegeometry = new THREE.PlaneGeometry(WCara+100,hCara+100,1);
var orejas= new THREE.Mesh( Planegeometry, PlaneTexture("textures/orejas/0.png") );
orejas.position.set(-8,0,89);
orejas.unico="orejas";
caras.add(orejas);









var Planegeometry = new THREE.PlaneGeometry(WCara+100,hCara+80,1);
var accesorio_head= new THREE.Mesh( Planegeometry, PlaneTexture("textures/accesorios/0.png") );
accesorio_head.position.set(0,80,101);
accesorio_head.unico="accesorio_head";
caras.add(accesorio_head);

/*-------------------------NaRIZ-------------------------------*/

var Planegeometry = new THREE.PlaneGeometry(WCara,hCara,1);
var nariz= new THREE.Mesh( Planegeometry, PlaneTexture("textures/nariz/0.png") );
nariz.position.set(0,0,(WCara/2)+0.5);
nariz.unico="nariz";
caras.add(nariz);

/*-------------------------[  BOCA  ]------------------------------*/

var Planegeometry = new THREE.PlaneGeometry(WCara,hCara,1);
var boca= new THREE.Mesh( Planegeometry, PlaneTexture("textures/bocas/0.png") );
boca.position.set(0,0,(WCara/2)+0.4);
boca.unico="boca";
caras.add(boca);

/*-------------------------[ BIGOTE ]-------------------------------*/
var Planegeometry = new THREE.PlaneGeometry(WCara,hCara,1);
var accesorio_bigote= new THREE.Mesh( Planegeometry, PlaneTexture("textures/bigote/0.png") );
accesorio_bigote.position.set(0,0,(WCara/2)+0.3);
accesorio_bigote.unico="accesorio_bigote";
caras.add(accesorio_bigote);







var Planegeometry = new THREE.PlaneGeometry(WCara,hCara,1);
var CabelloHead= new THREE.Mesh( Planegeometry, PlaneTextureRepeat("textures/cabello/0.png",5,5) );
CabelloHead.position.set(((WCara/2)*-1),0,0);
CabelloHead.unico="cabello4";
CabelloHead.rotation.y=Math.PI*0.50;
caras.add(CabelloHead);



var Planegeometry = new THREE.PlaneGeometry((WCara-5),hCara,1);
var CabelloHead3= new THREE.Mesh( Planegeometry, PlaneTextureRepeat("textures/cabello/0.png",5,6) );
CabelloHead3.unico="cabello3";
CabelloHead3.position.set(0,0,101);
caras.add(CabelloHead3);





/*--------------------------torso------------------------------*/
var torsoGeometry = new THREE.BoxGeometry(150,150,100);
var cubeMaterial=ArrayMaterial("textures/general/",".jpg");
var torso= new THREE.Mesh(torsoGeometry,cubeMaterial);
torso.position.y=-155;
torso.name="color";
mesh.add(torso);


var Planegeometry = new THREE.PlaneGeometry(150,150,1);
var accesorio_espalda= new THREE.Mesh( Planegeometry, PlaneTexture("textures/accesorios/0.png") );
accesorio_espalda.position.set(0,0,0);
accesorio_espalda.unico="accesorio_espalda";
torso.add(accesorio_espalda);

var Planegeometry = new THREE.PlaneGeometry(150,100,1);
var ropa= new THREE.Mesh( Planegeometry, PlaneTexture("textures/ropa/0.png") );
ropa.position.set(0,25,50);
ropa.unico="ropa1";
torso.add(ropa);

var Planegeometry = new THREE.PlaneGeometry(100,100,1);
var ropa2= new THREE.Mesh( Planegeometry, PlaneTexture("textures/ropa/0.png") );
ropa2.position.set(-75.05,25,0);
ropa2.rotation.y=Math.PI*0.50;
ropa2.unico="ropa2";
torso.add(ropa2);



var Planegeometry = new THREE.PlaneGeometry(150,50,1);
var pantalon= new THREE.Mesh( Planegeometry, PlaneTexture("textures/pantalon/0.png") );
pantalon.position.set(0,-50,50);
pantalon.unico="pantalon1";
torso.add(pantalon);


var Planegeometry = new THREE.PlaneGeometry(120,50,1);
var pantalon2= new THREE.Mesh( Planegeometry, PlaneTexture("textures/pantalon/0.png") );
pantalon2.position.set(-75.05,-50,0);
pantalon2.rotation.y=Math.PI*0.50;
pantalon2.unico="pantalon2";
torso.add(pantalon2);



var Planegeometry = new THREE.PlaneGeometry(100,150,1);
var CabelloTorso= new THREE.Mesh( Planegeometry, PlaneTextureRepeat("textures/cabello/0.png",5,5) );
CabelloTorso.position.set(-80,0,0);
CabelloTorso.unico="cabello2";
CabelloTorso.rotation.y=Math.PI*0.50;
torso.add(CabelloTorso);



var Planegeometry = new THREE.PlaneGeometry(150,150,1);
var CabelloTorso2= new THREE.Mesh( Planegeometry, PlaneTextureRepeat("textures/cabello/cara/0.png",5,5) );
CabelloTorso2.position.set(-20,0,80);
CabelloTorso2.unico="cabello1";
torso.add(CabelloTorso2);



/*--------------------------Brazos------------------------------*/
var Planegeometry = new THREE.PlaneGeometry(300,150,1);
var Brazos= new THREE.Mesh( Planegeometry, PlaneTexture("textures/formas/0.png") );
Brazos.position.set(0,0,50);
Brazos.unico="formas";
torso.add(Brazos);


var Planegeometry = new THREE.PlaneGeometry(60,50,1);
var accesorio_mano= new THREE.Mesh( Planegeometry, PlaneTexture("textures/accesorios/0.png") );
accesorio_mano.position.set(-111,-10,20);
accesorio_mano.unico="accesorio_mano";
Brazos.add(accesorio_mano);




/*</body>*/

return mesh;
}

function Changeropa(color,id)
{
if(typeof id=="undefined"){id="vacio";}		
scene.getObjectByProperty("unico","ropa1").material=PlaneTexture("textures/ropa/"+color+".png",id);
scene.getObjectByProperty("unico","ropa2").material=PlaneTexture("textures/ropa/"+color+color+".png",id);
}


function Changepantalon(color,id)
{
if(typeof id=="undefined"){id="vacio";}		
scene.getObjectByProperty("unico","pantalon1").material=PlaneTexture("textures/pantalon/"+color+".png",id);
scene.getObjectByProperty("unico","pantalon2").material=PlaneTexture("textures/pantalon/"+color+color+".png",id);
}

function ChangeColor(color)
{
document.getElementById("s4_PIEZA").play();	
for(i=0;i<mehs.children.length;i++)
{
if(mehs.children[i].name=="color")
{	
mehs.children[i].material=ArrayMaterial("textures/colores/"+color+"/",".jpg",color);
}

if(mehs.children[i].children.length>0)
{
	
for(bx=0;bx<mehs.children[i].children.length;bx++)
{
if(mehs.children[i].children[bx].name=="color")
{
mehs.children[i].children[bx].material=ArrayMaterial("textures/colores/"+color+"/",".jpg",color);
}
}

}

}


}





function ChangeColorD(color)
{
document.getElementById("s4_PIEZA").play();	
for(i=0;i<mehs.children.length;i++)
{
if(mehs.children[i].name=="color")
{	
mehs.children[i].material=ArrayMaterial2("dragui/colores/"+color+"/",".png",color);
}

if(mehs.children[i].children.length>0)
{
	
for(bx=0;bx<mehs.children[i].children.length;bx++)
{
if(mehs.children[i].children[bx].name=="color")
{
mehs.children[i].children[bx].material=ArrayMaterial2("dragui/colores/"+color+"/",".png",color);
}
}

}

}


}

/*r*/function ChangeOjos(ojo,id)
{
if(typeof id=="undefined"){id="vacio";}	
document.getElementById("s4_PIEZA").play();	
scene.getObjectByProperty("unico","ojos").material=PlaneTexture("textures/ojos/"+ojo+".png",id);
}

function Changebocas(boca,id)
{
if(typeof id=="undefined"){id="vacio";}	
document.getElementById("s4_PIEZA").play();	
scene.getObjectByProperty("unico","boca").material=PlaneTexture("textures/bocas/"+boca+".png",id);
}

function Changenariz(nariz,id)
{
if(typeof id=="undefined"){id="vacio";}	
document.getElementById("s4_PIEZA").play();	
scene.getObjectByProperty("unico","nariz").material=PlaneTexture("textures/nariz/"+nariz+".png",id);
}

function Changeorejas(orejas,id)
{
if(typeof id=="undefined"){id="vacio";}	
document.getElementById("s4_PIEZA").play();	
scene.getObjectByProperty("unico","orejas").material=PlaneTexture("textures/orejas/"+orejas+".png",id);
}

function Changeformas(forma)
{
if(typeof id=="undefined"){id="vacio";}	
document.getElementById("s4_PIEZA").play();	
scene.getObjectByProperty("unico","formas").material=PlaneTexture("textures/formas/"+forma+".png",id);
}
function ChangeBarriga(forma)
{
if(typeof id=="undefined"){id="vacio";}	
document.getElementById("s4_PIEZA").play();	
scene.getObjectByProperty("unico","barriga").material=PlaneTexture("dragui/barriga/"+forma+forma+".png",id);
}
function Changecuernos(forma)
{
if(typeof id=="undefined"){id="vacio";}	
document.getElementById("s4_PIEZA").play();	
scene.getObjectByProperty("unico","cuernos").material=PlaneTexture("dragui/cuernos/"+forma+forma+".png",id);
scene.getObjectByProperty("unico","cuernos2").material=PlaneTexture("dragui/cuernos/"+forma+forma+forma+".png",id);
}

function Changecabello(forma,id)
{
if(typeof id=="undefined"){id="vacio";}	
document.getElementById("s4_PIEZA").play();	

scene.getObjectByProperty("unico","cabello1").material=PlaneTexture("textures/cabello/torso/"+forma+".png",5,5,id);
scene.getObjectByProperty("unico","cabello2").material=PlaneTexture("textures/cabello/torso/"+forma+".png",5,5,id);

scene.getObjectByProperty("unico","cabello3").material=PlaneTexture("textures/cabello/cara/"+forma+".png",5,6,id);
scene.getObjectByProperty("unico","cabello4").material=PlaneTexture("textures/cabello/cara/"+forma+".png",5,5,id);
}

function Changeaccesorios(type,o,id)
{
if(typeof id=="undefined"){id="vacio";}	
document.getElementById("s4_PIEZA").play();	
switch(type)
{
case "ojos":scene.getObjectByProperty("unico","accesorio_ojos").material=PlaneTexture("textures/ojos/"+o+".png",id); break;
case "bigote":scene.getObjectByProperty("unico","accesorio_bigote").material=PlaneTexture("textures/bigote/"+o+".png",id);break;
case "mano":scene.getObjectByProperty("unico","accesorio_mano").material=PlaneTexture("textures/accesorios/"+o+".png",id);break;
case "head":scene.getObjectByProperty("unico","accesorio_head").material=PlaneTexture("textures/accesorios/"+o+".png",id); break;
case "accesorio_mono":scene.getObjectByProperty("unico","accesorio_mono").material=PlaneTexture("textures/accesorios/"+o+".png",id); break;
case "espalda":scene.getObjectByProperty("unico","accesorio_espalda").material=PlaneTexture("textures/accesorios/"+o+".png",id); break;
case "all":

scene.getObjectByProperty("unico","accesorio_ojos").material=PlaneTexture("textures/ojos/0.png",id); 
scene.getObjectByProperty("unico","accesorio_mano").material=PlaneTexture("textures/accesorios/0.png",id);
scene.getObjectByProperty("unico","accesorio_head").material=PlaneTexture("textures/accesorios/0.png",id); 
scene.getObjectByProperty("unico","accesorio_mono").material=PlaneTexture("textures/accesorios/0.png",id);
scene.getObjectByProperty("unico","accesorio_espalda").material=PlaneTexture("textures/accesorios/0.png",id);

break;
}
}

function Reinicio()
{
document.getElementById("s7_reinicio").play();
scene.remove(mesh);	
mehs=MODELO();
scene.add(mehs);
mehs.position.set(0,30,200);
mesh.rotation.y=Math.PI*0.20;
mesh.rotation.x=-Math.PI*0.05;
mesh.scale.set(0.3,0.3,0.3);
}
var UNA=true;
function Imprimir()
{	
if(typeof mesh=="object")
{

$("#formpapertoy").empty();
$("#formpapertoy").append('<input type="hidden" name="ojos" value="'+scene.getObjectByProperty("unico","ojos").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="nariz" value="'+scene.getObjectByProperty("unico","nariz").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="boca" value="'+scene.getObjectByProperty("unico","boca").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="color" value="'+scene.getObjectByProperty("name","color").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="cabello" value="'+scene.getObjectByProperty("unico","cabello1").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="bigote" value="'+scene.getObjectByProperty("unico","accesorio_bigote").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="orejas" value="'+scene.getObjectByProperty("unico","orejas").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="mono" value="'+scene.getObjectByProperty("unico","accesorio_mono").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="formas" value="'+scene.getObjectByProperty("unico","formas").material.img+'">');

$("#formpapertoy").append('<input type="hidden" name="head" value="'+scene.getObjectByProperty("unico","accesorio_head").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="accesorio_ojos" value="'+scene.getObjectByProperty("unico","accesorio_ojos").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="accesorio_mano" value="'+scene.getObjectByProperty("unico","accesorio_mano").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="accesorio_espalda" value="'+scene.getObjectByProperty("unico","accesorio_espalda").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="ropa1" value="'+scene.getObjectByProperty("unico","ropa1").material.img+'">');
$("#formpapertoy").append('<input type="hidden" name="pantalon1" value="'+scene.getObjectByProperty("unico","pantalon1").material.img+'">');
$("#formpapertoy").submit();
}
if(UNA)
{orejas
UNA=false;
setTimeout(function(){document.getElementById("s3_RETO").play();$('#r1 strong').html("Estas  caminando  por  el  bosque  y  te  encuentras  a  la  señora  gata,  perdida  y  asustada,  para ayudarla a volver a su casa deberás decorar el paper toy de cómo crees que se ve la señora Gata");$('#r1').show(1000);},2000);
}

}






