
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, user-scalable=no, minimum-scale=1.0, maximum-scale=1.0">
<style>
@font-face {
	/*<button style="font-family:'palameciatitling' !important;">Reto 1</button>*/
  font-family: 'FuturaHandwritten';
  font-style: normal;
  font-weight: 400;
  src: url(font/FuturaHandwritten.ttf);
}
@font-face {
  font-family: 'titulos';
  font-style: normal;
  font-weight: 400;
  src: url(font/palameciatitling.ttf);
}
.button {
    background: rgb(255, 213, 0);
    color: rgba(51,51,51,1);
    padding: 5px;
    width: 100px;
    font-family: "FuturaHandwritten";
    border-radius: 0px 50px 50px 0px;
    border: solid 1px #FDB501;
}
*{ font-family:'FuturaHandwritten';   
   -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none; 
}
button,img{ cursor:pointer;}button:hover,img:hover{ opacity:0.8;} body {margin: 0px;background-color: #000000;overflow: hidden;}canvas{ position:fixed; left:0%; top:0%;}.button{
	background:rgba(255,255,0,1);
	color:rgba(51,51,51,1);
	padding:5px;
	width:100px;
	font-family:"FuturaHandwritten";
	border-radius:0px 50px 50px 0px;
	border:solid 1px #FFCC00;
	
	}
#color_base button{ margin-top:5px;}	
.list button{ background:#FFF; border:rgba(102,102,102,1) solid 2px;border-radius:15px;}
</style>
<?php echo '<script src="three.js"></script>';?>
<script src="funciones.js"></script>
<?php
/*<script src="DeviceOrientationControls.js"></script>*/
echo '
<script src="mouse.js"></script>
<script src="js/jquery.js"></script>';
?>
</head>
<body>
<div id="container"></div>

		<script>
	

			var camera, scene, renderer,nube1,nube2,raycaster, intersects,container;
			var mesh;
			var girar=false;
			var textureLoaderCube = new THREE.CubeTextureLoader();
			var textureLoader = new THREE.TextureLoader();
			var LOADERS=
{
"textures/orejas/0.png":textureLoader.load("textures/orejas/0.png"),
"textures/orejas/1.png":textureLoader.load("textures/orejas/1.png"),
"textures/orejas/2.png":textureLoader.load("textures/orejas/2.png"),
"textures/orejas/3.png":textureLoader.load("textures/orejas/3.png"),
"textures/orejas/4.png":textureLoader.load("textures/orejas/4.png"),
"textures/orejas/5.png":textureLoader.load("textures/orejas/5.png"),
"textures/orejas/6.png":textureLoader.load("textures/orejas/6.png"),

"textures/accesorios/0.png":textureLoader.load("textures/accesorios/0.png"),
"textures/accesorios/1.png":textureLoader.load("textures/accesorios/1.png"),
"textures/accesorios/2.png":textureLoader.load("textures/accesorios/2.png"),
"textures/accesorios/3.png":textureLoader.load("textures/accesorios/3.png"),
"textures/accesorios/4.png":textureLoader.load("textures/accesorios/4.png"),
"textures/accesorios/5.png":textureLoader.load("textures/accesorios/5.png"),

"textures/bigote/1.png":textureLoader.load("textures/bigote/1.png"),
"textures/bigote/2.png":textureLoader.load("textures/bigote/2.png"),
"textures/bigote/3.png":textureLoader.load("textures/bigote/3.png"),
"textures/bigote/4.png":textureLoader.load("textures/bigote/4.png"),

"textures/bocas/1.png":textureLoader.load("textures/bocas/1.png"),
"textures/bocas/2.png":textureLoader.load("textures/bocas/2.png"),
"textures/bocas/3.png":textureLoader.load("textures/bocas/3.png"),
"textures/bocas/4.png":textureLoader.load("textures/bocas/4.png"),
"textures/bocas/5.png":textureLoader.load("textures/bocas/5.png"),
"textures/bocas/6.png":textureLoader.load("textures/bocas/6.png"),

"textures/cabello/cara/1.png":textureLoader.load("textures/cabello/cara/1.png"),
"textures/cabello/cara/2.png":textureLoader.load("textures/cabello/cara/2.png"),
"textures/cabello/cara/3.png":textureLoader.load("textures/cabello/cara/3.png"),
"textures/cabello/cara/4.png":textureLoader.load("textures/cabello/cara/4.png"),
"textures/cabello/cara/5.png":textureLoader.load("textures/cabello/cara/5.png"),
"textures/cabello/cara/6.png":textureLoader.load("textures/cabello/cara/6.png"),
"textures/cabello/cara/7.png":textureLoader.load("textures/cabello/cara/7.png"),

"textures/cabello/torso/1.png":textureLoader.load("textures/cabello/torso/1.png"),
"textures/cabello/torso/2.png":textureLoader.load("textures/cabello/torso/2.png"),
"textures/cabello/torso/3.png":textureLoader.load("textures/cabello/torso/3.png"),
"textures/cabello/torso/4.png":textureLoader.load("textures/cabello/torso/4.png"),
"textures/cabello/torso/5.png":textureLoader.load("textures/cabello/torso/5.png"),
"textures/cabello/torso/6.png":textureLoader.load("textures/cabello/torso/6.png"),
"textures/cabello/torso/7.png":textureLoader.load("textures/cabello/torso/7.png"),




"textures/nariz/1.png":textureLoader.load("textures/nariz/1.png"),
"textures/nariz/2.png":textureLoader.load("textures/nariz/2.png"),
"textures/nariz/3.png":textureLoader.load("textures/nariz/3.png"),
"textures/nariz/4.png":textureLoader.load("textures/nariz/4.png"),
"textures/nariz/5.png":textureLoader.load("textures/nariz/5.png"),
"textures/nariz/6.png":textureLoader.load("textures/nariz/6.png"),
"textures/nariz/7.png":textureLoader.load("textures/nariz/7.png"),
"textures/nariz/8.png":textureLoader.load("textures/nariz/8.png"),

"textures/ojos/1.png":textureLoader.load("textures/ojos/1.png"),
"textures/ojos/2.png":textureLoader.load("textures/ojos/2.png"),
"textures/ojos/3.png":textureLoader.load("textures/ojos/3.png"),
"textures/ojos/4.png":textureLoader.load("textures/ojos/4.png"),
"textures/ojos/5.png":textureLoader.load("textures/ojos/5.png"),
"textures/ojos/6.png":textureLoader.load("textures/ojos/6.png"),
"textures/ojos/7.png":textureLoader.load("textures/ojos/7.png"),
"textures/ojos/8.png":textureLoader.load("textures/ojos/8.png"),
"textures/ojos/9.png":textureLoader.load("textures/ojos/9.png"),
"textures/ojos/10.png":textureLoader.load("textures/ojos/10.png"),

"textures/formas/1.png":textureLoader.load("textures/formas/1.png"),
"textures/formas/2.png":textureLoader.load("textures/formas/2.png"),
"textures/formas/3.png":textureLoader.load("textures/formas/3.png"),
"textures/formas/4.png":textureLoader.load("textures/formas/4.png"),
"textures/formas/5.png":textureLoader.load("textures/formas/5.png"),
"textures/formas/6.png":textureLoader.load("textures/formas/6.png"),

"dragui/barriga/1.png":textureLoader.load("dragui/barriga/11.png"),
"dragui/barriga/2.png":textureLoader.load("dragui/barriga/22.png"),
"dragui/barriga/3.png":textureLoader.load("dragui/barriga/33.png"),
"dragui/barriga/4.png":textureLoader.load("dragui/barriga/44.png"),
"dragui/barriga/5.png":textureLoader.load("dragui/barriga/55.png"),
"dragui/barriga/6.png":textureLoader.load("dragui/barriga/66.png"),
"dragui/barriga/0.png":textureLoader.load("dragui/barriga/00.png"),

};
			var objects=[];
			var InicioPLay;
			var w=window.innerWidth;
			var h=window.innerHeight;
			var controls;
 


function init() {
container = document.getElementById( 'container' );	
camera = new THREE.PerspectiveCamera( 70, w / h, 1, 10000 );
camera.position.z = 400;
//controls = new THREE.DeviceOrientationControls( camera );

scene = new THREE.Scene();






/*--------------------------bigote-------------------------------*/

var Planegeometry = new THREE.PlaneGeometry(400,400,1);
var plane = new THREE.Mesh( Planegeometry, PlaneTexture("textures/titulo.png") );
plane.position.set(-200,150,0);
plane.unico="titulo";
scene.add( plane );




       

var textureCielo=Arreglo("textures/cielo/",".png");
var cubeMaterial= new THREE.MeshBasicMaterial( { color: 0xffffff, envMap: textureCielo } );
cielo = new THREE.Mesh( new THREE.BoxGeometry( 10000, 10000, 10000, 7, 7, 7 ), cubeMaterial);
cielo.scale.x = - 1;
cielo.unico='cielo';
scene.add( cielo );




var nubesgeometry = new THREE.PlaneGeometry(1500,1500,1);
nube1= new THREE.Mesh( nubesgeometry, PlaneTexture("textures/nubes.png") );
nube1.position.z=-400;
scene.add(nube1);


nube2= new THREE.Mesh( nubesgeometry, PlaneTexture("textures/nubes.png") );
nube2.position.z=-400;
nube2.position.x=1500;
scene.add(nube2);


var Planegeometry = new THREE.PlaneGeometry(100,100,1);
var plane = new THREE.Mesh( Planegeometry, PlaneTexture("textures/dragui.png") );
plane.position.z=300;
plane.position.x=30;
plane.unico="dragui";
plane.rotation.z=-Math.PI*0.15;
scene.add( plane );  

var buttonGeometry= new THREE.PlaneGeometry(60,20,1);
button= new THREE.Mesh( buttonGeometry, PlaneTexture("textures/button.png") );
button.position.set(-50,-10,300);
button.ejecutar=function(){Playing();PlayingButton();}
button.unico="inicio";
scene.add(button);
objects.push(button);

	var ambient = new THREE.AmbientLight(0xffffff);
	scene.add(ambient);

				
renderer = new THREE.WebGLRenderer( { antialias: true } );
renderer.setPixelRatio( window.devicePixelRatio );
renderer.shadowMap.Enabled = true;
renderer.shadowMap.Type = THREE.PCFSoftShadowMap;
renderer.setSize( window.innerWidth, window.innerHeight );
container.appendChild( renderer.domElement );

raycaster = new THREE.Raycaster();
mouse = new THREE.Vector2();

 document.addEventListener( 'mousemove', onDocumentMouseMove, false );
 document.addEventListener( 'touchstart',onDocumentClick, false );
 document.addEventListener( 'touchmove', onDocumentMouseMove, false );
 document.addEventListener('click',onDocumentClick, false );
 document.addEventListener( 'resize', onWindowResize, false );
 $("#sonido").show();
 
 
//DRAGUI_ACTIVE();
stoping();


}

			

function animate() {requestAnimationFrame( animate );render();}
                
function render() {



			
if(girar){mesh.rotation.y += 0.01;}
			
if(nube1.position.x<-1500){nube1.position.x=1000;}
if(nube2.position.x<-1500){nube2.position.x=1000;}
nube1.position.x-=1;
nube2.position.x-=1;
renderer.render( scene, camera );

}

</script>

<script>
window.onload=function(){
            Playing();
			init();
			animate();
};
		</script>
<audio style="display:none;"  id="InicioPlay" preload="auto"><source src="musica/0_INICIO.mp3" type="audio/mp3"></audio>
<audio style="display:none;" id="InicioPlayButton" preload="auto"><source src="musica/1_INICIO.mp3" type="audio/mp3"></audio>
<audio style="display:none;"  id="PistasPlay" preload="auto"><source src="musica/2_PISTAS.mp3" type="audio/mp3"></audio>
<audio style="display:none;" id="s3_RETO" preload="auto"><source src="musica/3_RETO.mp3" type="audio/mp3"></audio>
<audio style="display:none;" id="s4_PIEZA" preload="auto"><source src="musica/4_PIEZA.mp3" type="audio/mp3"></audio>
<audio style="display:none;" id="s5_finaliza" preload="auto"><source src="musica/5_finaliza.mp3" type="audio/mp3"></audio>
<audio style="display:none;"  id="s7_reinicio" preload="auto"><source src="musica/7_reinicio.mp3" type="audio/mp3"></audio>
<audio style="display:none;"  id="s8_IMPRIMIR" preload="auto"><source src="musica/8_IMPRIMIR.mp3" type="audio/mp3"></audio>


<?php

for($i=1;$i<=10;$i++)
{
echo '<audio style="display:none;"  id="sr'.$i.'" preload="auto"><source src="musica/r'.$i.'.mp3" type="audio/mp3"></audio>';
}
?>


<script>
document.getElementById('InicioPlay').volume=0.3;
</script>

<!---
<button type="button" onClick="if(girar){girar=false}else{girar=true}" style="position:fixed; background:rgba(0,204,255,1); color:rgba(255,255,255,1); border:none; padding:20px; left:0%; top:0%;" >Girar</button>--->

<div id="mainf" style="width:100%; height:100%;display:none; position:fixed; overflow:auto; max-height:100%; max-width:100%; left:0%; background:url(textures/fondo.jpg); padding:0; margin:0; z-index:100; top:0%;"></div>


<div style=" position:fixed; left:30%; top:25%;display:none; z-index:200; padding:5px; width:30%;    font-family: cursive; font-size:18px; border:solid 5px #006E74; border-radius:50px; overflow:auto; max-height:100%; max-width:100%; background:url(textures/tuto.png); padding:0; margin:0; " align="center" id="main">
<p>&nbsp;</p>Bienvenido a Papelador,<br>decora los paper toys<br>de la manera que quieras<p>&nbsp;</p>
</div>

<div id="contoler" style=" position:fixed; display:none; left:30%; bottom:10%; padding:5px; width:30%; padding:0; margin:0; z-index:300;">
<center>
<img onClick="text(0)" src="textures/bl.png">
<img onClick="text(1)" src="textures/br.png"></center>
</div>
<script>
var v=1;

function text(o)
{

switch(o)
{
case 0:
v-=1;
break;
case 1:
v+=1;
break;
}
if(v>3){ v=2;}
if(v<1){ v=1;}

switch(v)
{
case 1: document.getElementById("main").innerHTML='<p>&nbsp;</p>Bienvenido a Papelador,<br>decora los paper toys<br>de la manera que quieras<p>&nbsp;</p>';break;
case 2: document.getElementById("main").innerHTML='<p>&nbsp;</p>prueba las diferentes partes y completa los retos para poder descargar todos los paper toys que quieras, ademas descubre el paper toy secreto luego de completar todos los retos.<p>&nbsp;</p>';break;

case 3:
$("#main").remove();
$("#mainf").remove();
$("#contoler").remove(); 
$("#opciones").show();
$("#reinicio").show();

mehs=MODELO();
scene.add(mehs);
mehs.position.set(0,30,200);
mesh.rotation.y=Math.PI*0.20;
mesh.rotation.x=-Math.PI*0.05;
mesh.scale.set(0.3,0.3,0.3);
$("#reinicio").show();
$("#imprimir").show();
break;
}

}
</script>







<div id="r1" style="position:fixed; display:none; left:0%; top:0%; background:rgba(0,0,0,0.5); min-width:100%; min-height:100%; z-index:500;">


<p>&nbsp;</p>
<p>&nbsp;</p>

<center>
<table style="width:30%;">
<tr>
<td>
<div style="padding:5px; width:100%; font-family: cursive; font-size:18px; border:solid 5px #006E74; border-radius:50px; overflow:auto; max-height:100%; text-align:justify;  max-width:100%; background:url(textures/tuto.png); padding:5; margin:0; " align="center">
<p>&nbsp;</p><strong></strong><p>&nbsp;</p>
</div><button onClick="$('#r1').hide(1000);" type="button" style=" padding:10px; float:right; margin-top:-40px; font-size:18px; width: 50px; border-radius:50px; background:rgba(255,0,51,1); color:rgba(255,255,255,1); border:rgba(202,0,0,1) solid 5px; font-weight:bold;">X</button>
</td>
</table>
</center>
</div>









<div id="opciones" style="position:fixed;left:0%; display:none; display:none; top:0%; z-index:80; height:100%; max-height:100%; overflow:auto;">
<p>&nbsp;</p>
<div class="humano">
<button onMouseOver="document.getElementById('sr1').play()" onClick="$('.list').hide();$('#color_base').show(1000);" type="button" class="button">Color Base</button><br>
<button onMouseOver="document.getElementById('sr2').play()"  onClick="$('.list').hide();$('#ojos').show(1000);" type="button" class="button">Ojos</button><br>
<button onMouseOver="document.getElementById('sr3').play()" onClick="$('.list').hide();$('#cabello').show(1000);" type="button" class="button">Cabello</button><br>
<button onMouseOver="document.getElementById('sr4').play()" onClick="$('.list').hide();$('#nariz').show(1000);" type="button" class="button">Nariz</button><br>
<button onMouseOver="document.getElementById('sr5').play()"  onClick="$('.list').hide();$('#ropa').show(1000);" type="button" class="button">Ropa</button><br>
<button onMouseOver="document.getElementById('sr6').play()" onClick="$('.list').hide();$('#formas').show(1000);"type="button" class="button">forma</button><br>
<button onMouseOver="document.getElementById('sr7').play()" onClick="$('.list').hide();$('#orejas').show(1000);" type="button" class="button">Orejas</button><br>
<button onMouseOver="document.getElementById('sr8').play()" onClick="$('.list').hide();$('#bocas').show(1000);"  type="button" class="button">Boca</button><br>
<button onMouseOver="document.getElementById('sr9').play()" onClick="$('.list').hide();$('#bigote').show(1000);" type="button" class="button">Bigote</button><br>
<button onMouseOver="document.getElementById('sr10').play()"  onClick="$('.list').hide();$('#accesorios').show(1000);" type="button" class="button">Accesorios</button><br>
</div>

<div class="dragui" style="display:none">
<button onMouseOver="document.getElementById('sr1').play()"  onClick="$('.list').hide();$('#color_base_dragui').show(1000);" type="button" class="button">Color Base</button><br>

<button onMouseOver="document.getElementById('sr2').play()"  onClick="$('.list').hide();$('#manchas').show(1000);" type="button" class="button">Machas</button><br>

<button onMouseOver="document.getElementById('sr3').play()"  onClick="$('.list').hide();$('#cuernos').show(1000);" type="button" class="button">Cuernos</button><br>

<button onMouseOver="document.getElementById('sr4').play()"  onClick="$('.list').hide();$('#barriga').show(1000);" type="button" class="button">Barriga</button><br>

<button onMouseOver="document.getElementById('sr5').play()"  onClick="$('.list').hide();$('#accesorios_dragui').show(1000);" type="button" class="button">Accesorios</button><br>

</div>
</div>

<div id="opciones_list" style="position:fixed; max-width:100%; width:100%; bottom:0%; background:rgba(255,255,255,0.2); right:0%;z-index:500; height:auto; overflow:auto; padding:0px 10px;">

<div id="color_base_dragui" class="list" style="display:none;" align="center">
<button onClick="ChangeColorD('amarillo')" type="button" style="background:rgb(244, 213, 27); width:60px; height:60px; padding:15px;border:none;">&nbsp;</button>
<button onClick="ChangeColorD('azul')" type="button" style="background:rgb(100, 225, 255); width:60px; height:60px;padding:15px;border:none;">&nbsp;</button>
<button onClick="ChangeColorD('violeta')" type="button" style="background:rgb(222, 78, 235);width:60px; height:60px; padding:15px;border:none;">&nbsp;</button>
<button onClick="ChangeColorD('rojo')" type="button" style="background:rgb(190, 4, 17); width:60px; height:60px;padding:15px;border:none;">&nbsp;</button>
<button onClick="ChangeColorD('verde')" type="button" style="background:rgb(35, 226, 35); width:60px; height:60px;padding:15px;border:none;">&nbsp;</button>
<button onClick="ChangeColorD('cafe')" type="button" style="background:rgb(153, 101, 51); width:60px; height:60px;padding:15px;border:none;">&nbsp;</button>
<button onClick="ChangeColorD('durazno')" type="button" style="background:rgb(247, 219, 197);width:60px; height:60px; padding:15px;border:none;">&nbsp;</button>
</div>
<div id="cuernos" class="list" style="display:none"  align="center">
<button onClick="Changecuernos(1);" type="button"><img width="60px" height="60px" src="dragui/cuernos/1.png"></button>
<button onClick="Changecuernos(2);" type="button"><img width="60px" height="60px" src="dragui/cuernos/2.png"></button>
<button onClick="Changecuernos(3);" type="button"><img width="60px" height="60px" src="dragui/cuernos/3.png"></button>
<button onClick="Changecuernos(4);" type="button"><img width="60px" height="60px" src="dragui/cuernos/4.png"></button>
<button onClick="Changecuernos(5);" type="button"><img width="60px" height="60px" src="dragui/cuernos/5.png"></button>
<button onClick="Changecuernos(6);" type="button"><img width="60px" height="60px" src="dragui/cuernos/6.png"></button>
<button onClick="Changecuernos(0);" type="button"><img width="60px" height="60px" src="textures/remove.png"></button>
</div>

<div id="barriga" class="list" style="display:none"  align="center">
<button onClick="ChangeBarriga(1);" type="button"><img width="60px" height="60px" src="dragui/barriga/1.png"></button>
<button onClick="ChangeBarriga(2);" type="button"><img width="60px" height="60px" src="dragui/barriga/2.png"></button>
<button onClick="ChangeBarriga(3);" type="button"><img width="60px" height="60px" src="dragui/barriga/3.png"></button>
<button onClick="ChangeBarriga(4);" type="button"><img width="60px" height="60px" src="dragui/barriga/4.png"></button>
<button onClick="ChangeBarriga(5);" type="button"><img width="60px" height="60px" src="dragui/barriga/5.png"></button>
<button onClick="ChangeBarriga(6);" type="button"><img width="60px" height="60px" src="dragui/barriga/6.png"></button>
<button onClick="ChangeBarriga(0);" type="button"><img width="60px" height="60px" src="textures/remove.png"></button>
</div>

<div id="color_base" class="list" style="display:none;" align="center">
<button onClick="ChangeColor('amarillo')" type="button" style="background:rgb(244, 213, 27); width:60px; height:60px; padding:15px;border:none;">&nbsp;</button>
<button onClick="ChangeColor('azul')" type="button" style="background:rgb(100, 225, 255); width:60px; height:60px;padding:15px;border:none;">&nbsp;</button>
<button onClick="ChangeColor('violeta')" type="button" style="background:rgb(222, 78, 235);width:60px; height:60px; padding:15px;border:none;">&nbsp;</button>
<button onClick="ChangeColor('rojo')" type="button" style="background:rgb(190, 4, 17); width:60px; height:60px;padding:15px;border:none;">&nbsp;</button>
<button onClick="ChangeColor('verde')" type="button" style="background:rgb(35, 226, 35); width:60px; height:60px;padding:15px;border:none;">&nbsp;</button>
<button onClick="ChangeColor('cafe')" type="button" style="background:rgb(153, 101, 51); width:60px; height:60px;padding:15px;border:none;">&nbsp;</button>
<button onClick="ChangeColor('durazno')" type="button" style="background:rgb(247, 219, 197);width:60px; height:60px; padding:15px;border:none;">&nbsp;</button>
</div>

<div id="ojos" class="list" style="display:none" align="center">
<button onClick="ChangeOjos(1,'gato');" type="button"><img src="textures/ojos/11.png"></button>
<button onClick="ChangeOjos(2);" type="button"><img src="textures/ojos/22.png"></button>
<button onClick="ChangeOjos(3);" type="button"><img src="textures/ojos/33.png"></button>
<button onClick="ChangeOjos(4);" type="button"><img src="textures/ojos/44.png"></button>
<button onClick="ChangeOjos(5);" type="button"><img src="textures/ojos/55.png"></button>
<button onClick="ChangeOjos(6);" type="button"><img src="textures/ojos/66.png"></button>
<button onClick="ChangeOjos(7);" type="button"><img src="textures/ojos/77.png"></button>
<button onClick="ChangeOjos(8);" type="button"><img src="textures/ojos/88.png"></button>
<button onClick="ChangeOjos(0);" type="button"><img width="60px" height="60px" src="textures/remove.png"></button>
</div>


<div id="accesorios" class="list" style="display:none"  align="center">

<button onClick="Changeaccesorios('head',1,'');" type="button"><img width="60px" height="60px" src="textures/accesorios/11.png"></button>
<button onClick="Changeaccesorios('head',4,'gorra_fea');" type="button"><img width="60px" height="60px"  src="textures/accesorios/44.png"></button>

<button onClick="Changeaccesorios('espalda',5,'');" type="button"><img width="60px" height="60px" src="textures/accesorios/55.png"></button>

<button onClick="Changeaccesorios('accesorio_mono',3,'');" type="button"><img width="60px" height="60px" src="textures/accesorios/33.png"></button>

<button onClick="Changeaccesorios('mano',2,'relog');" type="button"><img width="60px" height="60px"  src="textures/accesorios/22.png"></button>
<button onClick="Changeaccesorios('ojos',9,'')" type="button"><img width="60px" height="60px" src="textures/ojos/99.png"></button>
<button onClick="Changeaccesorios('ojos',10,'leer')" type="button"><img width="60px" height="60px" src="textures/ojos/1010.png"></button>
<button onClick="Changeaccesorios('all',0);" type="button"><img width="60px" height="60px" src="textures/remove.png"></button>
</div>


<div id="bigote" class="list" style="display:none"  align="center">
<button onClick="Changeaccesorios('bigote',1,'barba')" type="button"><img width="60px" height="60px" src="textures/bigote/11.png"></button>
<button onClick="Changeaccesorios('bigote',2,'')" type="button"><img width="60px" height="60px" src="textures/bigote/22.png"></button>

<button onClick="Changeaccesorios('bigote',3,'')" type="button"><img width="60px" height="60px" src="textures/bigote/33.png"></button>

<button onClick="Changeaccesorios('bigote',4,'')" type="button"><img width="60px" height="60px" src="textures/bigote/44.png"></button>
<button onClick="Changeaccesorios('bigote',0);" type="button"><img width="60px" height="60px" src="textures/remove.png"></button>
</div>





<div id="bocas" class="list" style="display:none"  align="center">
<button onClick="Changebocas(1);" type="button"><img width="60px" height="60px" src="textures/bocas/11.png"></button>
<button onClick="Changebocas(2);" type="button"><img width="60px" height="60px" src="textures/bocas/22.png"></button>
<button onClick="Changebocas(3);" type="button"><img width="60px" height="60px" src="textures/bocas/33.png"></button>
<button onClick="Changebocas(4);" type="button"><img width="60px" height="60px" src="textures/bocas/44.png"></button>
<button onClick="Changebocas(5);" type="button"><img width="60px" height="60px" src="textures/bocas/55.png"></button>
<button onClick="Changebocas(6);" type="button"><img width="60px" height="60px" src="textures/bocas/66.png"></button>
<button onClick="Changebocas(7);" type="button"><img width="60px" height="60px" src="textures/bocas/77.png"></button>
<button onClick="Changebocas(0);" type="button"><img width="60px" height="60px" src="textures/remove.png"></button>
</div>


<div id="nariz" class="list" style="display:none"  align="center">
<button onClick="Changenariz(1,'');" type="button"><img width="60px" height="60px" src="textures/nariz/11.png"></button>
<button onClick="Changenariz(2);" type="button"><img width="60px" height="60px" src="textures/nariz/22.png"></button>
<button onClick="Changenariz(3);" type="button"><img width="60px" height="60px" src="textures/nariz/33.png"></button>
<button onClick="Changenariz(4,'triton');" type="button"><img width="60px" height="60px" src="textures/nariz/44.png"></button>
<button onClick="Changenariz(5);" type="button"><img width="60px" height="60px" src="textures/nariz/55.png"></button>
<button onClick="Changenariz(6);" type="button"><img width="60px" height="60px" src="textures/nariz/66.png"></button>
<button onClick="Changenariz(7);" type="button"><img width="60px" height="60px" src="textures/nariz/77.png"></button>
<button onClick="Changenariz(8);" type="button"><img width="60px" height="60px" src="textures/nariz/88.png"></button>
<button onClick="Changenariz(0);" type="button"><img width="60px" height="60px" src="textures/remove.png"></button>
</div>


<div id="orejas" class="list" style="display:none"  align="center">
<button onClick="Changeorejas(1,'puntudas');" type="button"><img width="60px" height="60px" src="textures/orejas/11.png"></button>
<button onClick="Changeorejas(2);" type="button"><img width="60px" height="60px" src="textures/orejas/22.png"></button>
<button onClick="Changeorejas(3);" type="button"><img width="60px" height="60px" src="textures/orejas/33.png"></button>
<button onClick="Changeorejas(4);" type="button"><img width="60px" height="60px" src="textures/orejas/44.png"></button>
<button onClick="Changeorejas(5);" type="button"><img width="60px" height="60px" src="textures/orejas/55.png"></button>
<button onClick="Changeorejas(6);" type="button"><img width="60px" height="60px" src="textures/orejas/66.png"></button>
<button onClick="Changeorejas(0);" type="button"><img width="60px" height="60px" src="textures/remove.png"></button>

</div>


<div id="ropa" class="list" style="display:none"  align="center">
<button onClick="Changeropa(1,'');" type="button"><img width="60px" height="60px" src="textures/ropa/1.png"></button>
<button onClick="Changeropa(2);" type="button"><img width="60px" height="60px" src="textures/ropa/2.png"></button>
<button onClick="Changeropa(3);" type="button"><img width="60px" height="60px" src="textures/ropa/3.png"></button>
<button onClick="Changeropa(4);" type="button"><img width="60px" height="60px" src="textures/ropa/4.png"></button>
<button onClick="Changeropa(5);" type="button"><img width="60px" height="60px" src="textures/ropa/5.png"></button>
<button onClick="Changeropa(6);" type="button"><img width="60px" height="60px" src="textures/ropa/6.png"></button>


<button onClick="Changepantalon(1);" type="button"><img width="60px" height="60px" src="textures/pantalon/1.png"></button>
<button onClick="Changepantalon(2);" type="button"><img width="60px" height="60px" src="textures/pantalon/2.png"></button>
<button onClick="Changepantalon(3);" type="button"><img width="60px" height="60px" src="textures/pantalon/3.png"></button>
<button onClick="Changepantalon(4);" type="button"><img width="60px" height="60px" src="textures/pantalon/4.png"></button>
<button onClick="Changepantalon(5);" type="button"><img width="60px" height="60px" src="textures/pantalon/5.png"></button>
<button onClick="Changepantalon(6);" type="button"><img width="60px" height="60px" src="textures/pantalon/6.png"></button>
<button onClick="Changepantalon(0);Changeropa(0);" type="button"><img width="60px" height="60px" src="textures/remove.png"></button>

</div>


<div id="formas" class="list" style="display:none"  align="center">
<button onClick="Changeformas(1);" type="button"><img width="60px" height="60px" src="textures/formas/1.png"></button>
<button onClick="Changeformas(2);" type="button"><img width="60px" height="60px" src="textures/formas/2.png"></button>
<button onClick="Changeformas(3);" type="button"><img width="60px" height="60px" src="textures/formas/3.png"></button>
<button onClick="Changeformas(4);" type="button"><img width="60px" height="60px" src="textures/formas/4.png"></button>
<button onClick="Changeformas(5);" type="button"><img width="60px" height="60px" src="textures/formas/5.png"></button>
<button onClick="Changeformas(6);" type="button"><img width="60px" height="60px" src="textures/formas/6.png"></button>
<button onClick="Changeformas(0);" type="button"><img width="60px" height="60px" src="textures/remove.png"></button>
</div>





<div id="cabello" class="list" style="display:none"  align="center">
<button onClick="Changecabello(1,'escamas');" type="button"><img width="60px" height="60px" src="textures/cabello/1.png"></button>
<button onClick="Changecabello(2,'gata');" type="button"><img width="60px" height="60px" src="textures/cabello/2.png"></button>
<button onClick="Changecabello(3);" type="button"><img width="60px" height="60px" src="textures/cabello/3.png"></button>
<button onClick="Changecabello(4);" type="button"><img width="60px" height="60px" src="textures/cabello/4.png"></button>
<button onClick="Changecabello(5);" type="button"><img width="60px" height="60px" src="textures/cabello/5.png"></button>
<button onClick="Changecabello(6);" type="button"><img width="60px" height="60px" src="textures/cabello/6.png"></button>
<button onClick="Changecabello(0);" type="button"><img width="60px" height="60px" src="textures/remove.png"></button>
</div>

</div>


<img id="sonido" onClick="document.getElementById('s4_PIEZA').play();stoping();" style="  position:fixed; display:none;  bottom:70%; z-index:100;  right:1%;" width="50px" height="50px" src="boton_sonido.png">

<img id="imprimir" onClick="Imprimir()" onClick="document.getElementById('s8_IMPRIMIR').play();" style=" position:fixed;display:none; bottom:50%;  z-index:100; right:1%;" width="50px" height="50px" src="boton_imprimir.png">

<img id="reinicio" onClick="Reinicio();" style="  position:fixed; bottom:60%; z-index:100;display:none;  right:1%;" width="50px" height="50px" src="boton_reinicio.png">



	</body>
</html>

<form id="formpapertoy" action="imprimir.php" method="post" target="_blank"></form>


