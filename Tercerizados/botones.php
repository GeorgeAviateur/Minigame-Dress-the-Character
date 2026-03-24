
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
.botones
{
    background: url(textures/fondo.jpg);
	margin:5px;
    color: white;
    font-family: 'titulos' !important;
    text-shadow: 0.5px 1px 0px rgb(62, 140, 8);
    border: solid #3E8C08 4px;
    border-radius: 40px;
    width: 180px;
    font-size: 30px;
    height: 60px;
    background: #B7F248 !important;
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
.list button{ background:none; border:rgba(102,102,102,1) solid 2px;}
</style>
</head>
<body>


	</body>
</html>


<div style="position:fixed; display:; background:rgba(51,51,51,1); top:0%; height:100%; width:100%; z-index:10000;">
<button  class="botones" type="button">RETO 1</button>
<button  class="botones" type="button">RETO 2</button>
<button  class="botones" type="button">RETO 3</button>
<button  class="botones" type="button">PISTAS</button>
<button  class="botones" type="button">INICIAR</button>
</div>