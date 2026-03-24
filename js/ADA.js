//var cuerpo=new Array(2);
//var peloCont;
var ancho,largo;
//var pelo,rostro;
//var framesDisponibles=[3,2];
var loader;
//var images;
var globalCont = new createjs.Container();
var stage;
//var shape;
var colorCuerpo=[],colorCuerpoDragui=[]; 
//var capa=0;
var cargado=false,cargado2=false;
var figura=0;
var backsound;
var CBanterior=0;
var result = [];
var niveles = [];
var numNivel=1;
var perfect=false;
//var shines=[]
var timerShine;
var cronos;
var auxTuto=0,auxReto=0,auxPista=0;
//var desfa=0;
var cambio = false,cambio2=false;
var libertad=false;
var activeSound=false;
function inicial(){
        var manifest = [{src:"musica/0_INICIO.mp3", id:"background"}];
        var loaderin = new createjs.LoadQueue(false);
        createjs.Sound.alternateExtensions = ["mp3"];
        loaderin.installPlugin(createjs.Sound);
        loaderin.addEventListener("fileload", handleFileLoad);
        loaderin.addEventListener("complete", sonido);   
        loaderin.loadManifest(manifest);
        }
function sonido(){
    if(!activeSound)
    {
        if(figura===0)backSound = createjs.Sound.play("background",{loop: -1});
        if(figura===1)backSound = createjs.Sound.play("backdragui",{loop: -1});
    activeSound=true;
    }
    else
          {backSound.stop();
            activeSound=false;
    }
}

function handleFileLoad(evt) {
        console.log("loaded: " + evt.item.id);
        
        if(evt.item.id==='pieza15')
        {
            cargado=true;
            document.getElementById("cierrareto").style.display='inline-block';
        }
    }

function init() {
    if(!cargado){
        ancho=obtenerWidth();
        largo=obtenerHeight();
        canvas = document.getElementById('demoCanvas');
        canvas.setAttribute('width',ancho);
        canvas.setAttribute('height',largo);
        stage = new createjs.Stage(canvas);

        var manifest = [
            {src:"musica/2_PISTAS.mp3", id:"pistas"},
            {src:"musica/3_RETO.mp3", id:"retos"},
            {src:"musica/4_PIEZA.mp3", id:"piezas"},
            {src:"musica/5_finaliza.mp3", id:"finaliza"},
            {src:"musica/CARVAJAL_SONIDO_BOTON_TUTORIAL_ASCENDENTE.mp3", id:"tuto1"},
            {src:"musica/CARVAJAL_SONIDO_BOTON_TUTORIAL_DESCENDENTE.mp3", id:"tuto2"},
            {src:"musica/BRILLO_ESTRELLAS.mp3", id:"estrellas"},
            
            {src:"perspectiva/Sprites_cuerpos_Colorbase.png", id:"pieza1"},
            {src:"perspectiva/Sprites_cuerpos_Cabello.png", id:"pieza2"},
            {src:"perspectiva/Sprites_rostro_perspectiva_Ojos.png", id:"pieza3"},
            {src:"perspectiva/Sprites_rostro_nariz_perspectiva.png", id:"pieza9"},
            {src:"perspectiva/Sprites_cuerpos_pantalones_perspectivas.png", id:"pieza5"},
            {src:"perspectiva/Sprites_cuerpos_Camisas_perspectivas.png", id:"pieza6"},
            {src:"perspectiva/Sprites_cuerpo_Perspectiva_Formacuerpo.png", id:"pieza7"},
            {src:"perspectiva/Sprites_rostro_perspectiva_orejas.png", id:"pieza8"},
            {src:"perspectiva/Sprites_rostro_boca_perspectiva.png", id:"pieza4"},
            {src:"perspectiva/Sprites_rostro_bigote_perspectiva.png", id:"pieza10"},
            {src:"perspectiva/Sprites_Accesorios.png", id:"pieza11"},
            {src:"perspectiva/Sprites_Accesorios_Capa.png", id:"pieza12"},
            {src:"perspectiva/Sprites_Accesorios_Reloj.png", id:"pieza13"},
            {src:"perspectiva/Sprites_rostro_gafas_perspectiva.png", id:"pieza14"},
            {src:"texturas/accesorios/7.png", id:"pieza15"},
            {src:"texturas/accesorios/7.png", id:"pieza16"}
        ];
        loader = new createjs.LoadQueue(false);
        createjs.Sound.alternateExtensions = ["mp3"];
        loader.installPlugin(createjs.Sound);
        loader.addEventListener("fileload", handleFileLoad);
        loader.addEventListener("complete", after);   
        loader.loadManifest(manifest);
        cargado=true;
        document.getElementById("loading").style.display="inline-block";
        }
        else
            again();

}


function brillos(){
    var i =0;
    var x=0,y=0;
    createjs.Sound.play("estrellas");
    document.getElementById("brillos").style.display="inline-block";
    clearInterval(timerShine);
    timerShine=setInterval(function(){
        var cadAux=""+x+"px "+y+"px";
        
        document.getElementById("brillos").style.backgroundPosition=""+cadAux+"";
        if(x === -954){
            x=0;
            y -= 211;
        }
        else
            x -= 318;
        if(x===-954  && y===-1055){
            document.getElementById("brillos").style.display="none";
            clearInterval(timerShine);
        }
        i += 1;
    },100);
}


function after(){
    resize();
    colorCuerpo= new Array(17);
    for(var i = 0; i < 16;i += 1){
        var cadAux = "pieza"+(i+1);
//        console.log(loader.getResult(cadAux));
        var ancho=0, alto=0;
        if(i===0){//cuerpo
            ancho=3019/8;
            alto=451;
        }
        if(i===2){//ojos
            ancho=3848/8;
            alto=237;
        }
        if(i===1){//cabello
            ancho=3372/9;
            alto=448;
        }
        if(i===8){//nariz
            ancho=1032/8;
            alto=102;
        }
        if(i===4){//pantalones
            ancho=1446/6;
            alto=81;
        }
        if(i===5){//camisas
            ancho=1446/6;
            alto=129;
        }
        if(i===6){//forma
            ancho=1590/6;
            alto=184;
        }
        if(i===7){//orejas
            ancho=3774/6;
            alto=223;
        }
        if(i===3){//boca
            ancho=2408/7;
            alto=188;
        }
        if(i===9){//bigote
            ancho=726/3;
            alto=206;
        }
        if(i===10){//accesorios1
            ancho=1634/4;
            alto=208;
        }
        if(i===11){//capa
            ancho=123/1;
            alto=119;
        }
        if(i===12){//reloj
            ancho=44/1;
            alto=28;
        }
        if(i===13){//gafas
            ancho=1002/2;
            alto=238;
        }
        if(i===14){//collar
            ancho=115;
            alto=89;
        }
        

        
        var sprite = new createjs.SpriteSheet({
            images: [loader.getResult(cadAux)],
            frames: {
                width: ancho,
                height: alto,
                regX: 0,
                regY: 0
            },
            animations: {
                walk: [0, 3, "colorPapel"]
            }
        });
    colorCuerpo[i] = new createjs.Sprite(sprite);
    colorCuerpo[i].scaleX=colorCuerpo[i].scaleY=0.7;
    colorCuerpo[i].y=70;
    globalCont.addChildAt(colorCuerpo[i],i);
    colorCuerpo[i].alpha=0;
    }
    stage.addChild(globalCont);
    colorCuerpo[2].scaleX=colorCuerpo[2].scaleY=0.28;//ojos
    colorCuerpo[2].x=124;
    colorCuerpo[2].y=131;
    colorCuerpo[8].scaleX=colorCuerpo[8].scaleY=0.5;//nariz
    colorCuerpo[8].x=161;
    colorCuerpo[8].y=155;
    colorCuerpo[4].x=45;
    colorCuerpo[4].y=330;
    colorCuerpo[5].x=45;
    colorCuerpo[5].y=245;
    colorCuerpo[6].scaleX=colorCuerpo[6].scaleY=0.73;///por revisar sprite
    colorCuerpo[6].x=69;
    colorCuerpo[6].y=250;
    colorCuerpo[7].scaleX=colorCuerpo[7].scaleY=0.36; //por revisar sprite
    colorCuerpo[7].x=83;
    colorCuerpo[7].y=48;
    colorCuerpo[3].scaleX=colorCuerpo[3].scaleY=0.25; //boca
    colorCuerpo[3].x=150;
    colorCuerpo[3].y=190;
    colorCuerpo[9].scaleX=colorCuerpo[9].scaleY=0.5;
    colorCuerpo[9].x=135;
    colorCuerpo[9].y=187;
    colorCuerpo[10].scaleX=colorCuerpo[10].scaleY=0.64;
    colorCuerpo[10].x=95;
    colorCuerpo[10].y=10;

    colorCuerpo[11].x=-40;
    colorCuerpo[11].y=260;
    colorCuerpo[12].x=74;
    colorCuerpo[12].y=300;

    colorCuerpo[13].scaleX=0.27;
    colorCuerpo[13].scaleY=0.29;
    colorCuerpo[13].x=125;
    colorCuerpo[13].y=142;

    colorCuerpo[14].scaleX=0.33;
    colorCuerpo[14].scaleY=0.33;
    colorCuerpo[14].x=150;
    colorCuerpo[14].y=245;
    figura=0;
    createjs.Ticker.addEventListener("tick", stage);
    result = new Array(17);
    niveles = new Array(17);
    
    document.getElementById("oculto").style.display="inline-block";
    document.getElementById("libre").style.display="none";
    document.getElementById("PaperRetos").style.display="inline-block";
    document.getElementById("PaperDragui").style.display="none";
    document.getElementById("loading").style.display="none";
    niveles = [4,4,5,4,0,0,4,0,5,0,0,0,0,0,0,0];
    result = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
    createjs.Ticker.setFPS(26);
    changeColor(7,0);
    result = [7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];
    stage.update();
    loader.removeEventListener("complete", after);
    var manifest = [
            {src:"musica/6_regalo.mp3", id:"regalo"},
            {src:"musica/8_IMPRIMIR.mp3", id:"imprimir"},
            {src:"musica/7_reinicio.mp3", id:"reinicio"},
            {src:"musica/CARVAJAL SONIDO ABIERTO DE REGALO.mp3", id:"abrirregalo"},
            {src:"musica/CARVAJAL SONIDO AMBIENTE JUEGO DRAGUI.mp3", id:"backdragui"},
        ];
        loader = new createjs.LoadQueue(false);
        loader.addEventListener("fileload", handleFileLoad);
        loader.loadManifest(manifest);
        globalCont.x=40;
        if(window.innerWidth<500){
            globalCont.scaleX=globalCont.scaleY=0.5;
        }
    

    //convertir();
    //desbloqueado();

}

function siguienteNivel(){
    document.getElementById("menuSup").style.display="none";
    numNivel += 1;
    createjs.Tween.removeTweens(globalCont);
    Reinicio();
    colorCuerpo[0].gotoAndStop(0);
    if(numNivel === 2){
        auxPista=5;
        niveles = [1,1,3,0,0,0,1,2,3,0,0,0,0,0,0,0];
    }
    if(numNivel === 3){
        auxPista=10;
        niveles = [6,6,6,5,0,0,5,3,6,0,0,0,0,0,0,0];//osa
    }
    if(numNivel === 4){
        auxPista=15;
        niveles = [2,0,7,6,0,0,3,4,7,0,0,0,0,0,0,0];//perrito
    }
    if(numNivel === 5){
        auxPista=20;
        niveles =   [2,2,4,3,0,0,2,5,4,0,0,0,0,0,0,0];//triton
    }
    auxReto += 1;
    cuentabien=0;
    perfect=false;
    result=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
    if(numNivel === 2)
        document.getElementById("botonretoimg").src="botones/r2.png";
    if(numNivel === 3)
        document.getElementById("botonretoimg").src="botones/r3.png";
    if(numNivel === 4)
        document.getElementById("botonretoimg").src="botones/r4.png";
    if(numNivel === 5)
        document.getElementById("botonretoimg").src="botones/r5.png";
    document.getElementById("Entregado").style.display = "none";
    retos();
    result=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];
    stage.update();
}


function movimiento(){
    
    perfect=false;
    document.getElementById("validame").className = "download";
    document.getElementById("imprimeme").className = "download";
    document.getElementById("validame").style.opacity = "0.5";
    var cuentabien=0;
    if(numNivel === 1){
        for(var i=0 ; i<15;i += 1){
            if(i !== 4&&i !== 5&&i !== 9&&i !== 10&&i !== 11&&i !== 12&&i !== 13&&i !== 14&&i !== 15){

            if(niveles[i] === result[i])
                cuentabien+=1;
            console.log("cb"+cuentabien);
            }
        }
        if(cuentabien === 7)
            {perfect=true;
                shake();}
    }else
    if(numNivel === 2){       
        for(var i=0 ; i<15;i += 1){
            if(i !== 4&&i !== 5&&i !== 3&&i !== 10&&i !== 11&&i !== 12&&i !== 14&&i !== 15){
                if(niveles[i] === result[i])
                    cuentabien+=1;
            }
        if(cuentabien === 8)
            {
                perfect=true;
                shake();
            }
        }
    }
    else
    if(numNivel === 3){
             /*
                //cuerpo//ojos//cabello//boca//pantalones//camisas//forma//orejas//nariz//bigote//accesorios1//capa//reloj//gafas//cabello humano
            */
        for(var i=0 ; i<15;i += 1){
            if(i !== 4&&i !== 5&&i !== 9&&i !== 11&&i !== 10&&i !== 13&&i !== 14&&i !== 15){
                if(niveles[i] === result[i])
                    cuentabien+=1;}
        
        if(cuentabien === 8)
            {perfect=true;
                shake();}
            }
    }
    else
    if(numNivel === 4){
        for(var i=0 ; i<15;i += 1){
            if(i !== 4&&i !== 5&&i !== 9&&i !== 11&&i !== 12&&i !== 13&&i !== 14&&i !== 15){
                if(niveles[i] === result[i])
                    cuentabien+=1;}
        
        if(cuentabien === 8)
            {perfect=true;
                shake();}
            }
    }
    else
    if(numNivel === 5){
        for(var i=0 ; i<15;i += 1){
            if(i !== 4&&i !== 5&&i !== 9&&i !== 10&&i !== 11&&i !== 12&&i !== 13&&i !== 14&&i !== 15){
                if(niveles[i] === result[i])
                    cuentabien+=1;}
        
        if(cuentabien === 7)
            {perfect=true;
                shake();}
            }
    }

if(CBanterior<cuentabien){
    console.log("entra");
    var anchoPantalla=window.innerWidth;
    var largoPantalla=window.innerHeight;
    if(anchoPantalla > 720){
    document.getElementById("mibrillo").style.left="48%";
    document.getElementById("mibrillo").style.top="20%";}
    else{
        document.getElementById("mibrillo").style.left="26%";
        document.getElementById("mibrillo").style.top="20%";
    }
    
    brillos();
}
CBanterior=cuentabien;
//console.log(cuentabien);
}

function validar(){
    if(perfect){
        document.getElementById("validame").className = "download";
        document.getElementById("imprimeme").className = "download";
        document.getElementById(ayudaMenu).style.display="none";

        siguienteNivel();
    }
}

function changeColor(value,index){
    colorCuerpo[index].alpha=1;
    createjs.Sound.play("piezas");
    if(figura===0){
    if(index===7){
        if(value===0||value===3){
            colorCuerpo[7].x=79;
            colorCuerpo[7].y=48;
        }
        if(value===1||value===2||value===5){
            colorCuerpo[7].x=69;
            colorCuerpo[7].y=120;
        }
        if(value===4){
            colorCuerpo[7].x=76;
            colorCuerpo[7].y=120;
        }
    }
    if(index===2){
        colorCuerpo[2].scaleX=colorCuerpo[2].scaleY=0.23;//ojos
        colorCuerpo[2].x=140;
        colorCuerpo[2].y=140;
        if(value===2){
           colorCuerpo[2].scaleX=colorCuerpo[2].scaleY=0.28;//ojos
           colorCuerpo[2].x=124;
            colorCuerpo[2].y=130;
        }
       
    }



    if(index===6){
        if(value===0){
            colorCuerpo[6].x=69;
        }
        if(value===1){
            colorCuerpo[6].x=78;
        }
        if(value===2){
            colorCuerpo[6].x=68;
        }
        if(value===3){
            colorCuerpo[6].x=73;
        }
        if(value===4){
            colorCuerpo[6].x=82;
            
        }
        if(value===5){
            colorCuerpo[6].x=69;
            
        }
    }

    if(index===9){
        if(value===0){
            colorCuerpo[9].scaleX=colorCuerpo[9].scaleY=0.5;
            colorCuerpo[9].x=135;
            colorCuerpo[9].y=187;
        }
        if(value===1){
            colorCuerpo[9].scaleX=0.3;
            colorCuerpo[9].scaleY=0.3;
            colorCuerpo[9].x=158;
            colorCuerpo[9].y=180;
        }
        if(value===2){
            colorCuerpo[9].scaleX=colorCuerpo[9].scaleY=0.5;
            colorCuerpo[9].x=135;
            colorCuerpo[9].y=167;
        }
    }

    if(index===10){
        if(value===0){
        colorCuerpo[10].x=95;
        colorCuerpo[10].y=10;
        colorCuerpo[10].scaleX=colorCuerpo[10].scaleY=0.64;
        }
        if(value===1){
        colorCuerpo[10].x=110;
        colorCuerpo[10].y=25;
        colorCuerpo[10].scaleX=colorCuerpo[10].scaleY=0.64;
        }
        if(value===2){
        colorCuerpo[10].x=52;
        colorCuerpo[10].y=-10;
        colorCuerpo[10].scaleX=colorCuerpo[10].scaleY=0.64;
        }
        if(value===3){
        colorCuerpo[10].x=140;
        colorCuerpo[10].y=-10;
        colorCuerpo[10].scaleY=0.7;colorCuerpo[10].scaleX=0.3;
        }

    }
}
    colorCuerpo[index].gotoAndStop(value);
    result[index]=value;
    movimiento();
}
var ayudaMenu="colorCuerpo";
function abre(id){
    document.getElementById(ayudaMenu).style.display="none";
    document.getElementById(id).style.display="inline-block";
    document.getElementById("menuSup").style.display="inline-block";
    ayudaMenu=id;
}

function obtenerWidth() {
    var ele = document.getElementById("padreCanvas");
    var offSetWidth = ele.offsetWidth;
    return offSetWidth;
}
function obtenerHeight() {
    var ele = document.getElementById("padreCanvas");
    var offSetWidth = ele.offsetHeight;
    return offSetWidth;
}

function saltaTuto(){
    cambiaFondo();
    auxTuto=0;
}
function escenarioTuto(){
    document.getElementById("titulo").style.display='none';
    document.getElementById("tutorial").style.display='inline-block';
    adelante();
}
var textTuto = [
"Bienvenido a Papelador, decora los personajes como quieras.",
"Lee atentamente la descripción de cada personaje, si tienes dudas, puedes consultar las pistas. ",
"Prueba con todas las partes disponibles para que superes cada uno de los retos.",
"Al superar el juego, descubrirás el personaje secreto.",
"En cualquier momento, podrás imprimir el personaje que creaste, ármalo y compártelo."
];

var reto = ["Estas caminando por el bosque y te encuentras a la señora Gata, perdida y asustada, para ayudarla a volver a su casa deberás decorar el personaje de cómo crees que se ve la señora Gata",
"El señor Mono tiene mucha hambre y quisiera poder comer un gran pastel de banana, para ayudarlo con su problema deberás decorar el personaje de cómo crees que se ve el viejo señor mono",
"La señora Osa necesita tu ayuda para enviarle un paquete de miel a sus hijos que viven en otra ciudad, para ayudarla a recolectar la miel que necesita deberás decorar el personaje de cómo crees que se ve la señora Osa",
"El joven cachorro Perrito quiere que lo acompañes a comer un delicioso helado, para acompañarlo primero debes decorar su personaje de la manera que crees que se ve el joven Perrito",
"El Señor Tritón es una criatura que vive sola en el rio y quiere tener más amigos, para ayudarlo deberás decorar un personaje de la forma en la que crees que se ven los tritones, además de esto deberás lograrlo en menos de 45 segundos o tendrás que empezar de nuevo"];

var pista = [
    "Pista: La señora Gata tiene un bello pelaje amarillo",//0
    "Pista: La señora Gata tiene un color base amarillo",
    "Pista: La señora Gata tiene una pequeña nariz rosa",
    "Pista: La señora Gata tiene ojos felinos verdes",
    "Pista: La señora Gata tiene una cola esponjosa y unos brazos amarillos",

    "Pista: El señor Mono tiene un pelaje café oscuro",//5
    "Pista: El señor Mono tiene una base café",
    "Pista: El señor Mono tiene unos ojos grandes, redondos y amarillos",
    "Pista: El señor Mono tiene un bigote con barba blanca y gafas de leer",
    "Pista: El señor Mono tiene una cola café y brazos cafés",

    "Pista: La señora Osa tiene un pelaje violeta",//10
    "Pista: La señora Osa tiene ojos grandes y cafés",
    "Pista: La señora Osa tiene una base violeta",
    "Pista: La señora Osa tiene una pequeña cola y brazos violetas",
    "Pista: La señora Osa tiene un reloj",

    "Pista: Perrito no es un perro normal y su color de pelaje es verde",//15
    "Pista: Perrito tiene un color base verde",
    "Pista: Perrito siempre anda con esa fea gorra puesta",
    "Pista: Perrito tiene ojos cafés grandes y una gran nariz negra",
    "Pista: Perrito tiene una cola y brazos verdes",

    "Pista: El señor Tritón tiene una piel escamosa",//20
    "Pista: El señor Tritón tiene un cuerpo de color base verde",
    "Pista: El señor Tritón tiene una nariz plana",
    "Pista: El señor Tritón tiene una orejas verdes y puntiagudas",
    "Pista: El señor Tritón tiene unos largos brazos verdes y con dedos puntiagudos"];


function adelante(){
    if(auxTuto > 4)
        cambiaFondo();
    else
        {
            if(cambio2){
                cambio2 = false;
                auxTuto +=1;
            }
            document.getElementById("textoTuto").innerHTML=''+textTuto[auxTuto];
            auxTuto +=1;
            //createjs.Sound.play("tuto1");
            cambio = true;
        }

    }
function atras(){
    if(cambio){
        cambio = false;
        auxTuto -=1;
    }
    if(auxTuto >0){
        auxTuto -=1;
        document.getElementById("textoTuto").innerHTML=''+textTuto[auxTuto];
        cambio2 = true;
        
    }
    //createjs.Sound.play("tuto1");
}


function retos(){
        document.getElementById("backreto").style.display='inline-block';
        
        createjs.Sound.play("retos");


    if(auxReto==5){
        document.getElementById("reto").innerHTML='<div class="textFin">¡FELICITACIONES!</div>     <div class="textFin">¡Has logrado terminar todos los retos!</div>     <div class="textFin">Descubre tu recompensa dando click en el regalo</div>     <img id ="regalo" src="botones/boton_regalo_encendido.png">';
        document.getElementById("reto").onclick=function (){regalo();};
        document.getElementById("cierrareto").style.display='none';
        createjs.Sound.play("regalo");
    }
    else
        document.getElementById("reto").innerHTML=''+reto[auxReto];

}

function cambiaFondo(){
    document.getElementById("tutorial").style.display='none';
    document.getElementById("juego").style.display='inline-block';
    if(libertad)
        libre();
    else
    retos();

    init();
}

function closereto(){
    document.getElementById("backreto").style.display='none';
    document.getElementById("herra").style.display='inline-block';
    
    if(numNivel === 5){cronometro();}
}
function pistas(){
    document.getElementById("backpista").style.display='inline-block';
    
    document.getElementById("pista").innerHTML=''+pista[auxPista];
    createjs.Sound.play("pistas");
}
function closepista(){
    document.getElementById("backpista").style.display='none';
    document.getElementById("selectorPista").style.visibility="visible";
    
}
function pistaAd(value){
        var auxiliar=["uno","dos","tres","cuatro","cinco"];

    for (var i = 0 ; i< auxiliar.length; i += 1){
        document.getElementById(auxiliar[i]).setAttribute("style","-webkit-filter:brightness(100%)");
        document.getElementById(auxiliar[i]).setAttribute("style","-moz-filter:brightness(100%)");
        document.getElementById(auxiliar[i]).setAttribute("style","-ms-filter:brightness(100%)");
        document.getElementById(auxiliar[i]).setAttribute("style","-o-filter:brightness(100%)");
        document.getElementById(auxiliar[i]).setAttribute("style","filter:brightness(100%)");
    }

            if(numNivel === 1)
                auxPista=0;
            if(numNivel === 2)
                auxPista=5;
            if(numNivel === 3)
                auxPista=10;
            if(numNivel === 4)
                auxPista=15;
            if(numNivel === 5)
                auxPista=20;

            auxPista += value;
        document.getElementById(auxiliar[value]).setAttribute("style","filter:brightness(70%)");
            document.getElementById("pista").innerHTML=''+pista[auxPista];
      
    
}
function pistaAt(){
    if(numNivel === 1){
        if(auxPista-1 !== 0){
            auxPista -= 1;
            document.getElementById("pista").innerHTML=''+pista[auxPista];
        }
    }
    if(numNivel === 2){
        if(auxPista-1 !== 4){
            auxPista -= 1;
            document.getElementById("pista").innerHTML=''+pista[auxPista];
        }
    }
    if(numNivel === 3){
        if(auxPista-1 !== 9){
            auxPista -= 1;
            document.getElementById("pista").innerHTML=''+pista[auxPista];
        }
    }
    if(numNivel === 4){
        if(auxPista-1 !== 14){
            auxPista -= 1;
            document.getElementById("pista").innerHTML=''+pista[auxPista];
        }
    }
    if(numNivel === 5){
        if(auxPista-1 !== 19){
            auxPista -= 1;
            document.getElementById("pista").innerHTML=''+pista[auxPista];
        }
    }
}

function Reinicio(){
    if(figura===0){
        if(numNivel === 1)
            niveles = [4,4,5,4,0,0,4,0,5,0,0,0,0,0,0,0];
        if(numNivel === 2)
            niveles = [1,1,3,0,0,0,1,2,3,0,0,0,0,0,0,0];
        if(numNivel === 3)
            niveles = [6,6,6,5,0,0,5,3,6,0,0,0,0,0,0,0];//osa
        if(numNivel === 4)
            niveles = [2,0,7,6,0,0,3,4,7,0,0,0,0,0,0,0];//perrito
        if(numNivel === 5)
            niveles =   [2,2,4,3,0,0,2,5,4,0,0,0,0,0,0,0];//triton

        result = [0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];
        for(var i=1 ; i<16;i += 1){
            colorCuerpo[i].alpha=0;
        }
        CBanterior=0;
    }
    if(figura===1){
        result = [0,0,0,0,0,0,0,0,0,0,0,0,0,0];
            for(var i=1 ; i<5;i += 1){
                colorCuerpoDragui[i].alpha=0;
            }
        changeDragui(0,0);
        changeDragui(0,6);
        changeDragui(0,7);
        changeDragui(0,5);
        changeDragui(0,8);
        colorCuerpoDragui[7].x=150;
    colorCuerpoDragui[7].y=60;
    colorCuerpoDragui[0].gotoAndStop(0);

    }
}
function Regreso(){
    document.getElementById("juego").style.display='none';
    auxTuto=auxReto=auxPista=0;
    document.getElementById("titulo").style.display='inline-block';
    niveles = [4,4,4,4,0,0,4,0,3,0,0,0,0,0];
    result = [0,0,0,0,0,0,0,0,0,0,0,0,0,0];
    numNivel=1;
    if(figura===0){
    for(var i=0; i<13;i += 1){
        colorCuerpo[i].alpha=0;
    }
    }
    document.getElementById(ayudaMenu).style.display="none";
    
    
}
function shake(){
    document.getElementById("validame").className = "tada";
    document.getElementById("imprimeme").className = "tada";
    document.getElementById("validame").style.opacity = "1";
    createjs.Tween.get(globalCont,{loop:true})
        .to({y:globalCont.y+10},1000)
        .to({y:globalCont.y-10},2000)
        .to({y:globalCont.y},1000);
    timeWell();
    document.getElementById("Entregado").style.display = "inline-block";
    document.getElementById("Entregado").style.animation = "terminada 2s 1";
    document.getElementById("Entregado").style.WebkitAnimation = "terminada 2s 1";
    createjs.Sound.play("finaliza");
}
function regalo(){
    document.getElementById("backreto").style.display='none';
    document.getElementById("NuevoDragui").style.display='inline-block';

    document.getElementById("botondragui").style.zIndex='14';
    document.getElementById("imagendragui").style.zIndex='13';

    document.getElementById("padreCanvas").style.visibility='hidden';
    document.getElementById("menuIz").style.visibility='hidden';
    document.getElementById("menuAlto").style.visibility='hidden';
    document.getElementById("container").style.visibility='hidden';

    createjs.Sound.play("abrirregalo");
}
function desbloqueado(){

    document.getElementById("cierrareto").style.display='inline-block';
    document.getElementById("herra").style.display='inline-block';
    document.getElementById("PaperDragui").style.display="inline-block";
    document.getElementById("PaperRetos").style.display="none";
    document.getElementById("botonpista").style.display="none";
    document.getElementById("botonreto").style.display="none";
    document.getElementById("validame").style.display="none";
    document.getElementById("oculto").style.display="none";
    document.getElementById("libre").style.display="none";
    document.getElementById("gift").src="botones/boton_regalo_encendido.png";
    document.getElementById("oculto").onclick=function (){desbloqueado()};
    document.getElementById("PaperDragui").style.display="inline-block";
    document.getElementById("PaperRetos").style.display="none";
    figura=1;
    closereto();
    if(!cargado2){
        var manifest = [
            {src:"perspectiva/dragui/DraguiPerspectiva_CB.png", id:"piezaD1"},
            {src:"perspectiva/dragui/DraguiPerspectiva_Manchas.png", id:"piezaD2"},
            {src:"perspectiva/dragui/DraguiPerspectiva_Cuernos.png", id:"piezaD3"},
            {src:"perspectiva/dragui/DraguiPerspectiva_Cuernos_Cola.png", id:"piezaD4"},
            {src:"perspectiva/dragui/DraguiPerspectiva_Barriga.png", id:"piezaD5"},
            {src:"perspectiva/dragui/DraguiPerspectiva_CB_Brazos.png", id:"piezaD6"},
            {src:"perspectiva/dragui/DraguiPerspectiva_Rostro_no_Cambia_Color.png", id:"piezaD7"},
            {src:"perspectiva/dragui/DraguiPerspectiva_dibujo_Constante.png", id:"piezaD8"},
            {src:"perspectiva/dragui/DraguiPerspectiva_CB_Pies.png", id:"piezaD9"},
        ];
        loader.removeEventListener("complete", after);
        loader.addEventListener("fileload", handleFileLoad);
        loader.addEventListener("complete", afterDragui);
        loader.loadManifest(manifest);
        cargado2=true;
        document.getElementById("loading").style.display="inline-block";
        }
        else
            afterDragui();
}

function afterDragui(){
    libertad = true;
    document.getElementById("loading").style.display="none";
    document.getElementById("NuevoDragui").style.display='none';
    document.getElementById("padreCanvas").style.visibility='visible';
    document.getElementById("menuIz").style.visibility='visible';
    document.getElementById("menuAlto").style.visibility='visible';
    document.getElementById("container").style.visibility='visible';

    document.getElementById("botonretoimg").src="botones/Aviso_Libre.png";
    document.getElementById("botonretoimg").style.display="inline-block";
    document.getElementById("botonreto").style.display="inline-block";
    document.getElementById("botonreto").style.margin="auto";
    document.getElementById("botonreto").style.cursor="default";
    document.getElementById("botonreto").onclick=function(){};
    document.getElementById("final").style.float="none";

    document.getElementById("botonpista").style.float="none";
    document.getElementById("botonpista").style.margin="auto";
    document.getElementById("botonpista").style.display="none";

    document.getElementById("container").style.background="url('texturas/fondo.png')no-repeat fixed center center";
    document.getElementById("container").style.backgroundSize="cover";
    colorCuerpoDragui= new Array(5);
    globalCont.removeAllChildren();
    for(var i = 0; i < 9;i += 1){
        var cadAux = "piezaD"+(i+1);
        //console.log(loader.getResult(cadAux));
        var ancho=0, alto=0;
        if(i===0){//color
            ancho=2318/7;
            alto=299;
        }
        if(i===1){//manchas
            ancho=588/6;
            alto=119;
        }
        if(i===2){//cuernos cabeza
            ancho=192/6;
            alto=47;
        }
        if(i===3){//cuernoscola
            ancho=606/6;
            alto=49;
        }
        if(i===4){//barriga
            ancho=780/6;
            alto=103;
        }
        if(i===5){//brazos
            ancho=2260/7;
            alto=134;
        }
        if(i===6){//rostro no cambia
            ancho=135/1;
            alto=90;
        }
        if(i===7){//rostro constante
            ancho=137/1;
            alto=325;
        }
        if(i===8){//pies
            ancho=1553/7;
            alto=54;
        }
        var sprite = new createjs.SpriteSheet({
            images: [loader.getResult(cadAux)],
            frames: {
                width: ancho,
                height: alto,
                regX: 0,
                regY: 0
            },
            animations: {
                walk: [0, 3, "colorPapel"]
            }
        });
    colorCuerpoDragui[i] = new createjs.Sprite(sprite);
    colorCuerpoDragui[i].scaleX=colorCuerpoDragui[i].scaleY=0.8;
    colorCuerpoDragui[i].y=90;
    globalCont.addChildAt(colorCuerpoDragui[i],i);
    colorCuerpoDragui[i].alpha=0;
    }
    colorCuerpoDragui[1].x=145;
    colorCuerpoDragui[1].y=120;
    
    colorCuerpoDragui[3].x=23;
    colorCuerpoDragui[3].y=225;

    colorCuerpoDragui[4].scaleX=colorCuerpoDragui[4].scaleY=0.85;
    colorCuerpoDragui[4].x=145;
    colorCuerpoDragui[4].y=235;

    colorCuerpoDragui[5].scaleX=colorCuerpoDragui[5].scaleY=0.85;
    colorCuerpoDragui[5].x=25;

    colorCuerpoDragui[2].x=170;
    colorCuerpoDragui[2].y=10;
    colorCuerpoDragui[6].x=130;
    colorCuerpoDragui[6].y=28;

    colorCuerpoDragui[7].x=150;
    colorCuerpoDragui[7].y=60;
    
    colorCuerpoDragui[8].x=110;
    colorCuerpoDragui[8].y=305;
    document.getElementById("libre").style.display="inline-block";
    stage.update();
    result = new Array(16);
    niveles = new Array(16);

    changeDragui(2,0);
    changeDragui(1,2);
    changeDragui(1,3);
    changeDragui(1,4);
    changeDragui(1,6);
    changeDragui(0,7);
    changeDragui(2,5);
    changeDragui(2,8);
    colorCuerpoDragui[7].x=150;
    colorCuerpoDragui[7].y=60;
    result = [0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];
}


function libre(){
    
    globalCont.removeAllChildren();

    //after();
    for(var i = 0; i < 15;i += 1){
        globalCont.addChildAt(colorCuerpo[i],i);
        colorCuerpo[i].alpha=0;
    }
    colorCuerpo[0].alpha=1;
    colorCuerpo[2].scaleX=colorCuerpo[2].scaleY=0.28;//ojos
    colorCuerpo[2].x=124;
    colorCuerpo[2].y=130;
    colorCuerpo[8].scaleX=colorCuerpo[8].scaleY=0.5;//nariz
    colorCuerpo[8].x=161;
    colorCuerpo[8].y=160;
    colorCuerpo[4].x=45;
    colorCuerpo[4].y=330;
    colorCuerpo[5].x=45;
    colorCuerpo[5].y=245;
    colorCuerpo[6].scaleX=colorCuerpo[6].scaleY=0.73;///por revisar sprite
    colorCuerpo[6].x=69;
    colorCuerpo[6].y=250;
    colorCuerpo[7].scaleX=colorCuerpo[7].scaleY=0.36; //por revisar sprite
    colorCuerpo[7].x=83;
    colorCuerpo[7].y=48;
    colorCuerpo[3].scaleX=colorCuerpo[3].scaleY=0.3; //boca
    colorCuerpo[3].x=140;
    colorCuerpo[3].y=185;
    colorCuerpo[9].scaleX=colorCuerpo[9].scaleY=0.5;
    colorCuerpo[9].x=135;
    colorCuerpo[9].y=187;
    colorCuerpo[10].scaleX=colorCuerpo[10].scaleY=0.64;
    colorCuerpo[10].x=95;
    colorCuerpo[10].y=10;

    colorCuerpo[11].x=-40;
    colorCuerpo[11].y=260;
    colorCuerpo[12].x=74;
    colorCuerpo[12].y=300;

    colorCuerpo[13].scaleX=0.33;
    colorCuerpo[13].scaleY=0.33;
    colorCuerpo[13].x=113;
    colorCuerpo[13].y=130;
    figura=0;

    document.getElementById("oculto").style.display="inline-block";
    document.getElementById("libre").style.display="none";
    document.getElementById("PaperRetos").style.display="inline-block";
    document.getElementById("PaperDragui").style.display="none";
    niveles=[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12];
    document.getElementById("validame").style.display="none";
}

function changeDragui(value,index){
    colorCuerpoDragui[index].alpha=1;
    colorCuerpoDragui[index].gotoAndStop(value);

    result[index]=value;
    colorCuerpoDragui[7].x=150;
    movimiento();

}


function advertencia(value){
    document.getElementById("backpista").style.display='inline-block';
    if(value === 1){
        document.getElementById("pista").innerHTML='Este personaje secreto puedes desbloquearlo al terminar todos los retos';
        document.getElementById("selectorPista").style.visibility="hidden";
    }
}



function setValue()
{
// lo convierte a cadena
var arv = result.toString();
var fig = figura.toString();
document.getElementById("pasar").value = arv;
document.getElementById("pasar2").value = fig;

// y como ya lo llevas oculto en el formulario, asi para a el script php
}
function removeEl(index){
    
    createjs.Sound.play("piezas");
    
    if(index===4&&figura===0){
        colorCuerpo[4].alpha=0;
        colorCuerpo[5].alpha=0;
        result[4]=-1;
        result[5]=-1;
    }
    if(index===10){
        colorCuerpo[10].alpha=0;
        colorCuerpo[11].alpha=0;
        colorCuerpo[12].alpha=0;
        colorCuerpo[13].alpha=0;
        colorCuerpo[14].alpha=0;
        result[10]=-1;
        result[11]=-1;
        result[12]=-1;
        result[13]=-1;
        result[14]=-1;
    }
    else
    if(index===12){
        colorCuerpoDragui[2].alpha=0;
        colorCuerpoDragui[3].alpha=0;
        result[2]=-1;
        result[3]=-1;
    }
    if(index===11){
        colorCuerpoDragui[1].alpha=0;
        result[1]=-1;
    }
    else
    {colorCuerpo[index].alpha=0;
    result[index]=-1;}

    movimiento();
}

function cronometro(){
    var min=0,seg=45;
    document.getElementById("Cronometro").style.display="inline-block";
    cronos = setInterval(function(){
        document.getElementById("Hora").innerHTML=seg;
        if(seg === 0 && min !== 0){
            min -= 1;
            seg = 60;
        }
        else
            if(min === 0 && seg ===0){clearInterval(cronos);timeOver();}
        else
            seg -= 1;
    },1000);
}
function timeWell(){
    clearInterval(cronos);
    document.getElementById("Cronometro").style.display="none";
}

function timeOver(){
    document.getElementById("reto").innerHTML='<div class="textFin"> :( se termino el tiempo </div><div class="textFin">Volver a intentar</div><img id ="regalo" src="botones/Reloj.png">';
    document.getElementById("backreto").style.display='inline-block';
    document.getElementById("cierrareto").style.display='none';
    document.getElementById("reto").onclick=function (){
        numNivel -= 1;
        auxReto -= 1;
        auxPista -=1;
        document.getElementById("Cronometro").style.display="none";
        siguienteNivel();document.getElementById("cierrareto").style.display='inline-block';};
}

function again(){
    colorCuerpo[0].alpha=1;
    document.getElementById("juego").style.display='inline-block';
    auxTuto=auxReto=auxPista=0;
    document.getElementById("titulo").style.display='none';
}

function cambioMenu(value){
    if(value % 2 ===0){
        document.getElementById("item"+(value-1)).style.display='none';
        document.getElementById("item"+value).style.display='inline-block';
        }
        else
            document.getElementById("item"+(value+1)).style.display='none';
            document.getElementById("item"+value).style.display='inline-block';
}

window.onresize = resize();
function resize(event) {
    var anchoPantalla=window.innerWidth;
    var largoPantalla=window.innerHeight;
    if(largoPantalla <440)
        globalCont.scaleY = globalCont.scaleX = 0.6;
    else
        globalCont.scaleY = globalCont.scaleX = 1;
}
function resize() {
    var anchoPantalla=window.innerWidth;
    var largoPantalla=window.innerHeight;
    if(largoPantalla <440)
        globalCont.scaleY = globalCont.scaleX = 0.6;
    else
        globalCont.scaleY = globalCont.scaleX = 1;
}