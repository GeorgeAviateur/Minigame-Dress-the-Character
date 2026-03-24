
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
return txt;
}	
function PlaneTexture(url,id)
{
if(typeof id=="undefined"){id="vacio";}
var mat = new THREE.MeshPhongMaterial();
mat.map = textureLoader.load(url);
mat.transparent = true;
mat.side = THREE.DoubleSide;
mat.depthWrite = false;
mat.nameid=id;
return mat;
}

function PlaneTextureRepeat(url,uno,dos)
{
var mat = new THREE.MeshPhongMaterial();
var txt=textureLoader.load(url);

txt.wrapS =txt.wrapT = THREE.RepeatWrapping;
txt.repeat.set(uno,dos );

mat.map =txt;

mat.transparent = true;
mat.side = THREE.DoubleSide;
mat.depthWrite = false;
return mat;
}


function onWindowResize() {
			 w=window.innerWidth;
			 h=window.innerHeight;
				camera.aspect = w /h;
				camera.updateProjectionMatrix();

				renderer.setSize( window.innerWidth, window.innerHeight );

			}
			



function MODELO()
{

/*<body>*/
/*--------------------------malla-------------------------------*/
var geometry = new THREE.BoxGeometry(10,10,10);
var material = new THREE.MeshBasicMaterial({transparent:true,opacity:0.1} );
mesh = new THREE.Mesh( geometry, material );

/*--------------------------Head-------------------------------*/
var HeadGeometry = new THREE.BoxGeometry(200,180,200);
var cubeMaterial=ArrayMaterial("textures/general/",".jpg");
var caras= new THREE.Mesh(HeadGeometry,cubeMaterial);
caras.name="color";
mesh.add(caras);


/*-------------------------ojos-------------------------------*/









/*--------------------------torso------------------------------*/
var torsoGeometry = new THREE.BoxGeometry(180,180,100);
var cubeMaterial=ArrayMaterial("textures/general/",".jpg");
var torso= new THREE.Mesh(torsoGeometry,cubeMaterial);
torso.position.y=-135;
torso.name="color";
mesh.add(torso);









/*</body>*/

return mesh;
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


function ChangeOjos(ojo,id)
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
function Imprimir()
{

}






